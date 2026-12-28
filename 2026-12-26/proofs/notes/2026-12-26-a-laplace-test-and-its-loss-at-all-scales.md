# A Laplace test and its loss at all scales

26 December 2026. Both tracks. This concerns in particular
the analytic real-part factor from
[Two independent parameters](2026-12-26-two-independent-poisson-parameters.md).
We give a sufficient test for a strict quadratic estimate and
a counterexample to a uniform lower bound for one natural
choice of the test. The example itself permits bounded-budget
exact weighted division in the Hilbert completion.

## 1. An analytic multiplier test

Take any positive continuous probability density \(q\) on
\(\mathbb T^2\), \(P\) the unweighted bidisk Hardy projection.
Set
\[
 \mathcal L(q)=\sup\left\{\sum_j\|P(q\bar b_j)\|_2^2:
   b_j\in A(\mathbb D^2),\quad q\sum_j |b_j|^2\le1\right\}       \tag{LT1}
\]
using finite lists. Then \(0\le\mathcal L(q)\le1\).
For a row \(F\) of length \(m\) with
\(\delta\le|F|\le1\) on the closed bidisk there is an absolute
budget depending only on the corona parameters such that
\[
     b_{K_0}(F,q\,dm_2)^2\le 1-\mathcal L(q),\qquad
     \mathcal L(q)\le K_0^2\|M_F^*1\|_{q}^2 .                  \tag{LT2}
\]
The adjoint here is in the analytic closure for the weight.

Indeed take \(f_j=P(q\bar b_j)\) and denote the sum in
(LT1) by \(E\) for this list. Use the unweighted bidisk
\(H^2\) theorem of
[Treil and Wick, Theorem 0.2, p. 5](https://arxiv.org/pdf/math/0409494#page=5)
with scalar output, decreasing the fixed gap if necessary
to meet the normalization. Solve \(F g_j=f_j\) with
\(\sum\|g_j\|_2^2\le K_0^2 E\). The analytic column
\(G=\sum_j b_j g_j\) satisfies
\[
       \|G\|_q^2\le K_0^2 E,\quad
       \|FG\|_q^2\le E,\qquad \int FG q\,dm_2=E .
\]
These are pointwise Cauchy–Schwarz and the projection identity.
Expanding the residual and pairing with the adjoint give
(LT2). Density of polynomial columns with a small rescaling
justifies use of algebra infima.

For comparison, if \(q=|a|^2\) with \(a,1/a\in A\), then
\(b_1=1/a\) gives \(\mathcal L(q)=1\). In the opposite
direction, for \(q=P_t(z\bar w),\ 0<t<1\), a representing
density for the origin, \(P(q\bar b_j)\) is the constant
\(\overline{b_j(0,0)}\). Restrict the list to the analytic
diagonal \(z=w\) and evaluate at zero. This gives
\(\mathcal L(q)\le(1-t)/(1+t)\), attained by a constant.
Thus (LT1) cannot have a positive uniform lower bound on
all the laws of (3).

## 2. A specific continuous list

Now suppose \(q=\Re H>0\) for \(H\in A\), \(H(0,0)=1\).
For \(t>0\) put \(b_t=\sqrt2 e^{-tH}\). We have
\[
 q\int_0^\infty |b_t|^2\,dt=1,\qquad
 E(H)=\int_0^\infty\|P(\sqrt2 q e^{-t\bar H})\|_2^2\,dt
                             \le \mathcal L(q).                 \tag{LT3}
\]
To see the inequality take finite Riemann sums on bounded
intervals with square-root length factors, then rescale by
a factor tending to one to enforce (LT1). The integrands are
continuous in the uniform norm on each such interval.
Increase the upper endpoint using positivity. The total
energy without projection is exactly one.

There exist analytic polynomials \(H_j\) in \(zw\) alone
with \(H_j(0)=1,\ \Re H_j>0\) on the closed bidisk and
\[
                 E(H_j)\to0,\qquad \mathcal L(\Re H_j)=1.       \tag{LT4}
\]
Thus the entire analytic Laplace list can lose asymptotically
all its useful energy. This conclusion concerns its projection,
even though the pointwise squared partition in (LT3) is exact.

## 3. Proof of (LT4)

Use a disk variable \(\zeta\) and substitute \(\zeta=zw\)
at the end. Haar norms and the projection onto the nonnegative
frequencies of this variable are preserved by the substitution.
Start with the unbounded disk functions
\[
     H_\alpha(\zeta)=
       \left(\frac{1+\zeta}{1-\zeta}\right)^\alpha,\qquad
        3/4\le\alpha<1,\qquad
        c=\cos(\pi\alpha/2),\quad T=\tan(\pi\alpha/2).
\]
Use the principal power. The real part has mean one and the
imaginary constant at zero is zero. Indeed for a fixed
\(\alpha<1\) the radial boundary functions converge in first
norm by the integrable majorant \(C_\alpha|\theta|^{-\alpha}\)
on \(-\pi<\theta<\pi\), as the radius increases to one.
It suffices first to prove \(E(H_\alpha)\to0\) for the
boundary formula in (LT3).

Use \(\zeta=(x-i)/(x+i)\) for real \(x\), with the unitary
change \(f\mapsto f((x-i)/(x+i))/(\sqrt\pi(x+i))\) into
\(L^2(\mathbb R,dx)\). The analytic disk Hardy space maps
into nonnegative Fourier frequencies for the transform
with kernel \(e^{-i x\xi}\). Indeed the images of the
nonnegative powers are linear combinations of
\((x+i)^{-k}\), \(k\ge1\), which are inverse transforms of
functions supported on the positive half-line by the Laplace
integral. This inclusion suffices for the upper bound.

On this line \(H_\alpha=(-i x)^\alpha\) and \(q=c|x|^\alpha\).
After the unitary change the vector in (LT3) becomes
\[
 f_t(x)=\sqrt{2/\pi}\,
  \frac{c|x|^\alpha}{x+i}
       \exp[-ct|x|^\alpha(1+iT\,\operatorname{sgn} x)].
\]
Its total squared norm in \(x,t\) is one. Discard \(t>1/c\).
The discarded squared norm is
\[
          \frac{c}{\pi}\int_{\mathbb R}
              \frac{|x|^\alpha e^{-2|x|^\alpha}}{1+x^2}\,dx
                         =O(c).
\]
For \(0<t\le1/c\) replace \(x+i\) by \(x\) in the denominator,
denoting the result by \(g_t\). The integrated squared error is
\[
      \frac{c}{\pi}\int_{\mathbb R}
        \frac{|x|^\alpha(1-e^{-2|x|^\alpha})}{x^2(1+x^2)}\,dx
                         =O(c).                                \tag{LT5}
\]
Both constants are uniform for the stated \(\alpha\):
at zero the second integrand after removing the prefactor
is \(O(|x|^{2\alpha-2})\), and at infinity it is
\(O(|x|^{\alpha-4})\). The finite time cutoff is important.

For every remaining \(t\), up to scalar multiplication and
positive dilation by \((ct)^{1/\alpha}\), \(g_t\) is
\[
   G_\alpha(y)=\operatorname{sgn}(y)|y|^{\alpha-1}e^{-|y|^\alpha}
                  e^{-iT\operatorname{sgn}(y)|y|^\alpha}.
\]
Consequently the fraction of its squared norm in nonnegative
frequencies is independent of \(t\). This fraction tends to
zero. In fact \(T\to\infty,\ (1-\alpha)T\to2/\pi\), and
\[
  e^{iTy}G_\alpha(y)\ \longrightarrow\
      \operatorname{sgn}(y)e^{-|y|}
                   \exp\big((2i/\pi)y\log|y|\big)
                       \quad\text{strongly in }L^2(\mathbb R).  \tag{LT6}
\]
Pointwise convergence off zero follows by expanding
\(|y|^\alpha\) at \(\alpha=1\). For domination use
\(|y|^{-1/4}\) near zero and \(e^{-|y|^{3/4}}\) at infinity.
The limit is nonzero. By Plancherel the frequency mass of
\(G_\alpha\) on \([0,\infty)\) equals that of the modulated
function on \([T,\infty)\), which tends to zero by strong
convergence. Integrate this common fraction over the cutoff
times using the bounded integrated norm from (LT5). Restore
the discarded errors by the triangle inequality. This proves
\(E(H_\alpha)\to0\).

Finally for fixed \(\alpha\) the vectors in (LT3) for radial
dilates converge strongly in \(L^2(dm\,dt)\) to those for
\(H_\alpha\). They converge almost everywhere and all squared
norms equal one, including the limit. For instance use local
weak convergence by the uniform second norm bound and almost
everywhere convergence on finite measure sets, then density
and equality of norms. The same reasoning or uniform
approximation with positive real part applies to Taylor
polynomials of each fixed dilate, preserving the constant
term. Projection is contractive throughout. Choose the radii
and degrees separately for each \(\alpha\) and then substitute
\(zw\). Each strictly positive trigonometric polynomial in
that single variable is \(|a|^2\) with \(a,1/a\) in the
disk algebra by exterior-root factorization. Thus
\(\mathcal L=1\), as asserted in (LT4). The example has both
marginals Haar. It does not decide whether the optimized
\(\mathcal L\) stays positive on the whole real-part class.
