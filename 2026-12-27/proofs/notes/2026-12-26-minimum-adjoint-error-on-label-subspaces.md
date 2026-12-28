# Minimum adjoint error on label subspaces

26 December 2026. The first construction needs only failure
of the uniform inverse bound. The assertions involving the
labels or slice filters also assume \(S_z(m,\delta)\le1\).
Use \(\lambda(F)\) for the reciprocal of the infimum
algebra inverse norm of the parent. This quantity is
positive for each fixed algebra row with the stated gap.
As usual norms in the fibers are Euclidean.

## 1. A regular relative normalization

Under failure one can choose regular simultaneous tests
(19) with the following additional properties. Put
\(\lambda=\lambda(F)\to0\). There are algebra columns \(g\)
and error rows \(E\) with
\[
 \begin{gathered}
   Fg=\lambda,\quad\|g\|_\infty\le1+o(1),\quad
        \int (F-E)G\,d\mu=0\quad(G\in A^m),\\
   \operatorname*{ess\,sup}_\zeta
    \left\{ \|E^*/\lambda-g\|_{L^2(\mu_\zeta)}
      +\||g|^2-1\|_{L^1(\mu_\zeta)}\right\}=o(1),               \tag{MAS1}
 \end{gathered}
\]
and the same assertion on the other axis. In particular
the errors in (19) are at most \((1+o(1))\lambda\).

Indeed in Section 4 of
[Fourier mass](2026-12-26-fourier-mass-on-algebraic-curves.md)
take an old row \(F_0\) with \(\lambda_0\to0\), and any
\(g_0\) with \(F_0 g_0=\lambda_0,\ \|g_0\|_\infty\le1+o(1)\).
Choose smoothing and all subsequent errors arbitrarily
small relative to \(\lambda_0^2\) at each old input.
Use exponent two and include the continuous complex
function \((F_0-R/P)g_0 P\) along with the error square
when choosing the finite list of approximations in that
construction. Its integral is exactly \(\lambda_0\)
because \(R\) annihilates all analytic columns. Thus the
new \(F=F_0\circ\Pi,\ g'=g_0\circ\Pi\) have, uniformly
on each axis,
\[
      \int |E|^2d\mu_\zeta\le(1+o(1))\lambda_0^2,\qquad
      \int Eg'\,d\mu_\zeta=\lambda_0+o(\lambda_0).
\]
Also \(\lambda_0\le\lambda(F)\le\|E\|_2\) by pullback of
inverses and the dual test, respectively. Expanding the
conditional squared distance between \(E^*/\lambda_0\)
and \(g'\) gives \(o(1)\). The conditional second norm
of \(g'\) tends to one uniformly and the pointwise upper
bound gives the absolute first norm assertion. Replace
\(g'\) by \(g=(\lambda/\lambda_0)g'\). This proves (MAS1)
while retaining the same fixed parent length and gap.

## 2. A relative estimate for any multiplier

Use the Hilbert space \(\mathcal H=\overline A^{\,L^2(\mu)}\).
Write \(P\) for its orthogonal projection in \(L^2(\mu)\),
also entrywise on columns. From (MAS1)
\[
     M_F^*1=P E^*=\lambda (g+o_{L^2}(1)),\qquad
       \|M_F^*v\|\ge\lambda\|v\|\quad(v\in\mathcal H).
\]
The second assertion uses inverses approaching the infimum.
For any bounded algebra functions \(a\) of norm at most one,
put \(v_a=M_a^*1=P\bar a\). Commutation of adjoints gives
\[
    \lambda^{-1}M_F^*v_a=P(\bar a g)+o_{L^2}(1),\qquad
    \|v_a\|^2\le\lambda^{-2}\|M_F^*v_a\|^2
                         \le\int |a|^2d\mu+o(1).                \tag{MAS2}
\]
Thus an analytic multiplier whose conjugate is within
\(o(1)\) in second norm of the analytic space saturates
both inequalities additively. If \(\|v_a\|\) stays
bounded below this is relative saturation of the minimum
singular value, with error \(o(\lambda)\) in norm.

In particular use the analytic realizations of the joint
labels from (OSF10) and (TSC1). For any fixed continuous
function \(f(U,V)\) or a bounded step function on a fixed
finite rectangle grid, there exist \(v_f\in\mathcal H\)
with
\[
         \|v_f-f(U,V)\|_2+
          \|\lambda^{-1}M_F^*v_f-g f(U,V)\|_2=o(1).             \tag{MAS3}
\]
Take \(a\) approximating \(\bar f\) with bounded norm
and use (MAS2) after rescaling. Both \(f\) and \(\bar f\)
can be approximated by bounded polynomials of the two
real labels in second norm, uniformly over the joint
laws by conditional uniformity for the individual labels.
Substitute the analytic realizations on a sufficiently
slow diagonal. The product \(g f(U,V)\) is itself within
\(o(1)\) of the analytic column space since the \(g\)'s
are uniformly bounded. This proves (MAS3) including the
second assertion there. Projecting an arbitrary second
norm approximant to \(f\) and dividing its adjoint error
by \(\lambda\) would not justify this relative conclusion.

For the \(k\) equal intervals of \(U\) alone, the
\(\sqrt k\)-normalized indicators are orthonormal, for
every test. For each fixed \(k\), (MAS3) gives a
\(k\)-dimensional subspace \(L\subset\mathcal H\)
such that
\[
        \lambda\|v\|\le\|M_F^*v\|\le(1+o_k(1))\lambda\|v\|
                                         \qquad(v\in L).         \tag{MAS4}
\]
Indeed use the corresponding finite list and its Gram
matrices, with \(\int_{U\in I} |g|^2d\mu=|I|+o(1)\)
by (MAS1). The allowed dimension therefore tends to
infinity on a slow diagonal. For a fixed box of positive
liminf mass one can also use the probability
\(|v_f|^2\mu/\|v_f\|^2\), where \(f\) is its indicator.
This is within \(o(1)\) in variation of the conditional
law on the box, and the adjoint error at 1 for this
new law lies between \(\lambda\) and \((1+o(1))\lambda\).
Multiplication by \(v_f/\|v_f\|\) identifies its analytic
closure isometrically with a subspace of \(\mathcal H\),
so compression gives the upper bound. Marginals of this
new law need not be Haar.
