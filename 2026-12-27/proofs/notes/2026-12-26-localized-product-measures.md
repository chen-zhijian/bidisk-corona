# Local product measures and exact weighted division at a prescribed scale

26 December 2026. Approximation track. Earlier (Z1)–(Z6) addressed
angular Poisson mixtures. Here the measure before smoothing can be
**any** probability on the distinguished boundary. Only one
coordinate is smoothed. Use \(A=A(\mathbb D^2)\), normalized Haar
\(m_1\) on each circle, \(\mathcal H_\mu=\overline A^{L^2(\mu)}\).
Use the row \(F\in A^{1\times m}\) with \(\delta\le|F|\le1\)
on the whole closed bidisk. Denote its Koszul differential by
\(D_F=\iota_F\). Constants may depend on \(\delta,m\).

## 1. The high power estimate

For any probability \(\sigma\) on the torus let
\[
 \mu_\eta=P_{1-\eta}^z*\sigma,\qquad 0<\eta\le1 ,
\]
where the convolution is in \(z\) only, using the positive
Poisson kernel. Mixtures of widths at least \(\eta\) are included
since Poisson radii multiply. For every integer \(n\ge0\) and
every exterior cycle \(h\) in \(\mathcal H_{\mu_\eta}\) there is
a solution, linear on cycles, to
\[
 \boxed{D_F Y=z^n h,\qquad
   \|Y\|_{\mu_\eta}\le
   C\left(1+\frac1{(n+1)\eta}\right)\|h\|_{\mu_\eta}.}           \tag{LM1}
\]
All exterior components use the same space, and degree zero
means ordinary scalar targets. A uniform bound in particular
holds if \((n+1)\eta\ge1\). The statement interchanges \(z,w\).

We first recall the product input. For every finite positive
measure \(\lambda\) on the second circle, one can solve cycles
for \(m_1\times\lambda\) at cost \(C\). Its analytic space is
\(H^2_z\otimes\mathcal H_\lambda\). Apply the Wold decomposition
to the isometry of multiplication by \(w\) on the second
factor. The pure summand gives ordinary product Hardy division
with identity multiplicity by [036, Lemma 3] and its two-projection
formula, as in Section 2 of
[Concentrated weights](2026-12-26-concentrated-weights.md).
For the unitary summand use the spectral theorem. A measurable
uniform disk inverse of \(F(z,\omega)\) for \(\omega\in\mathbb T\)
is obtained by choosing finitely many centers, taking bounded
disk inverses there and dividing on the corresponding pieces
by the scalar pairings, bounded below by \(1/2\) by continuity.
Wedging with this inverse solves cycles. The product solution
can be taken linear by orthogonal selection modulo the closed
kernel.

### Analytic analysis and synthesis factors

Put \(M=n+1,\ \zeta_i=\exp(2\pi\mathrm i i/M)\), \(0\le i<M\).
There are analytic polynomials \(a_i,b_i\) of degree at most
\(n\) with
\[
 \sum_i a_i b_i=z^n,\qquad
 |a_i(z)|=|b_i(z)|\le C(1+M|z-\zeta_i|)^{-3}
               \quad (z\in\mathbb T).                           \tag{LM2}
\]
Indeed take \(k=\lfloor n/3\rfloor+1\), and normalize the
polynomials \([(1+\cdots+t^{k-1})/k]^3\), with \(t=z/\zeta_i\),
by the same positive factor to give \(\sum|a_i|^2=1\).
The sum before normalization is constant by the \(M\)-root
average and degree \(<M\). It is at least one by evaluating
at a node. The geometric sum bound gives the decay since
\(k\ge M/3\). Put \(b_i(z)=z^n\overline{a_i(z)}\) on the circle.
The identity then holds as polynomials. For \(n=0\) this uses
a single pair of constants.

Write
\[
 d\mu_\eta(z,w)=dm_1(z)\,d\lambda_z(w),\qquad
 d\lambda_z(w)=\int_{\xi\in\mathbb T}P_{1-\eta}(z\bar\xi)
                                                  d\sigma(\xi,w)
\]
in the kernel sense, without assuming that these finite
measures in \(w\) have densities. Let \(\lambda_i=\lambda_{\zeta_i}\).
By the triangle inequality for the Poisson denominator, both
measure comparisons between \(\lambda_z,\lambda_i\) have factor
\((1+|z-\zeta_i|/\eta)^2\). In particular if \(M\eta\ge1\),
letting \(u_i=1+M|z-\zeta_i|\), this factor is at most \(u_i^2\).
All the analytic closures are identified as sets for the
individual test by the global two-sided comparisons with the
product of \(m_1\) and the \(w\)-marginal. These comparisons
need not be uniform.

Apply product division to \(a_i h\) with measure
\(m_1\times\lambda_i\), giving \(Y_i\). Using
\(\sup_z\sum_i u_i^{-2}\le C\), we have
\[
 \sum_i\|Y_i\|_{m_1\times\lambda_i}^2
      \le C\sum_i\|a_i h\|_{m_1\times\lambda_i}^2
      \le C'\|h\|_{\mu_\eta}^2 .
\]
For \(Y=\sum_i b_iY_i\), the pointwise bound
\[
    |Y|^2\le\left(\sum_i u_i^2|b_i|^2\right)
                            \left(\sum_i u_i^{-2}|Y_i|^2\right)
\]
gives \(\|Y\|_{\mu_\eta}^2\le C\sum_i\|Y_i\|_{m_1\times\lambda_i}^2\).
By (LM2) its differential is \(z^n h\).
This proves (LM1) at high powers. If \(M\eta<1\), first
increase the width to \(1/M\). The two-sided measure comparison
between the widths has factor at most \(C/(M\eta)\) by the
explicit kernels. Passing the input to this width and the
output back costs that factor in total, proving (LM1).

## 2. Sublogarithmic cost for arbitrary targets at degree zero

For the scalar-target equation, let \(\gamma\in(0,1)\) be an
exponent permitted in (11) of
[Moving fibers](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex)
at fixed positive slack. For all \(n,\eta\) and scalar
\(h\in\mathcal H_{\mu_\eta}\), one has
\[
 FY=z^n h,\qquad
 \|Y\|_{\mu_\eta}\le C_\gamma
 \left(1+\log\left(1+\frac1{(n+1)\eta}\right)\right)^\gamma
                                                   \|h\|_{\mu_\eta}.
                                                                    \tag{LM3}
\]
When \(M\eta<1\), use \(D=\lceil1/\eta\rceil>n\),
\(FG+z^D H=z^n\) from (11). Multiply by \(h\) and solve
the remaining term \(z^D Hh\) at uniform cost by (LM1).
The high case already satisfies the displayed bound. Under
\(S_z\le1\), (11) allows **each** fixed \(\gamma>0\) with
its own constant, so the same is true here. In particular the
whole operator cost on a smoothed test has this control in
terms of the one smoothing width, with no degree restriction
on \(F\) or on the second variable.

## 3. Finite bandwidth in one coordinate

Let \(d\sigma(z,w)=p(z,w)\,dm_1(z)d\lambda(w)\) be a probability,
where \(p\) is nonnegative and polynomial of degree at most
\(d\) in the first circle for almost every \(w\), with measurable
coefficients. No lower bound or finite bandwidth is required in
the second variable. Then
\[
 \begin{split}
  FY=z^n h,\qquad
  \|Y\|_{\sigma}\le C_\gamma
    \left(1+\log(1+(d+1)/(n+1))\right)^\gamma
    \|h\|_{P_{1-1/(d+1)}^z*\sigma} .                           \tag{LM4}
 \end{split}
\]
The input belongs to the displayed smoothed analytic space
and \(Y\in\mathcal H_\sigma^m\). In particular bounded algebra
targets can use their supremum norm, including \(h=1\).
Indeed \(\sigma\le C(P_{1-1/(d+1)}^z*\sigma)\) as measures.
For this last assertion convolve in \(z\) with a smooth
Fourier cutoff equal to one through \(d\) and zero past
\(2(d+1)\). Its absolute kernel is bounded by
\(C(d+1)(1+(d+1)|1-z|)^{-2}\), by two summations by parts.
This is dominated by a constant times the stated Poisson
kernel, and the cutoff reproduces \(p\). Now restrict (LM3).
The argument does not replace the input norm in (LM4) by
\(\|h\|_\sigma\), which could be much smaller near zeros.

For a bounded column \(J\) with \(1-FJ=z^n h\), the norm
of a solution for 1 is at most \(\|J\|_\infty\) plus the
right side of (LM4). For example if \(F-F(0,w)\) is divisible
by \(z^n\) with \(n\ge1\), take \(J\) to be a disk algebra
inverse on that axis. Then \(\|J\|_\infty,\|h\|_\infty\)
are uniformly bounded by the disk theorem and division by
the inner power on the boundary. Thus the cost for 1 stays
uniform if \(d+1\le C_0(n+1)\), no matter how high or how
concentrated the other frequencies are. Equivalently arbitrary
accuracy is available with a single quadratic budget by
approximation in the analytic closure. Under the sampling
assumption of (C2) in the first note, or its version with
variables interchanged, the resulting small errors transfer
to (3) with the fixed extra cost in that estimate.

All statements here are exact in the weighted analytic
closures. The unrestricted constant target with unbounded
ratios \(d/(n+1)\), or with no control on the scale of a
general measure, remains open.

## 4. Direct sampling without a positive lower bound

Here is a stronger transfer than the last application of (C2).
Fix any probability \(\tau\) on the curve
\((z,w)=(t^N,t^{N+1}),\ N\ge2\). Given \(w\), let
\(\zeta_i(w)\), \(1\le i\le N+1\), be the \((N+1)\)-st roots
of \(w^N\). Write \(\lambda\) for the second marginal and
\(\alpha_i(w)\) for the conditional masses at these roots.
All labels can be made measurable by a choice of argument.
For \(1/(N+1)\le\eta\le1\) suppose there is a smoothed
probability \(\mu_\eta=P_{1-\eta}^z*\sigma\) as above, with
the same second marginal and conditional densities \(v_w(z)\)
in \(z\), such that
\[
       (N+1)\alpha_i(w)\le A_0 v_w(\zeta_i(w))
                       \quad(\lambda\text{-a.e.},\ \text{all }i). \tag{LM5}
\]
Use the continuous version of the Poisson convolution in each
fiber. One can always use \(\eta=1/(N+1),\sigma=\tau,A_0=1\)
by retaining just the atom itself in the convolution.

If \(H\in A\) is a scalar target of first degree at most
\(N+1\) in \(z\) and \(FY=H\) in
\(\mathcal H_{\mu_\eta}\) at cost \(K\), there is a solution
on \(\mathcal H_\tau\) of cost
\[
                    C_{m,\delta}\sqrt{A_0}\,(\|H\|_{\mu_\eta}+K).
                                                                    \tag{LM6}
\]
To check this use the cutoff \(T\) in the **first** variable
retaining modes of modulus \(\le N+1\) and supported through
\(2(N+1)\) as in (C2), with decay of order five. By (LM5)
and the Poisson denominator comparison,
\[
 \sum_i\alpha_i(w)|L_{N+1}(\zeta_i/u)|
   \le C A_0 v_w(u)
       \sum_i (1+(N+1)|u-\zeta_i|)^{-3}
   \le C' A_0 v_w(u).
\]
Jensen with the absolute kernel gives
\(\|TQ\|_\tau\le C\sqrt{A_0}\|Q\|_{\mu_\eta}\) for algebra
functions. For higher degrees
\(\|H\|_\tau\) need not be controlled by \(\|H\|_{\mu_\eta}\)
for general \(H\). The condition **\(TH=H\)** holds in
particular for \(1\) or for \(z^n\) with
\(n\le N+1\). For arbitrary \(H\in A\) add
\(C_{m,\delta}\|H\|_\tau\) to the right side.

Indeed approximate \(Y\) by algebra columns \(J\), put
\(e=T(H-FJ)\) and \(k=H-F(TJ)-e\). Then \(k\in z^{N+2}A\)
by the retained frequencies. Its image on the curve vanishes
past the conductor. Adding the product of this image with
an ordinary uniformly bounded disk inverse of the restricted
row to the restriction of \(TJ\) gives a semigroup column
with residual the restriction of \(e\). Its norm is at most
\(C_{m,\delta}(\|H\|_\tau+\|TJ\|_\tau+\|e\|_\tau)\).
Pass to a weak subsequence in the analytic closure. The cost
then satisfies the stated estimates, by the sampling bound.
The disk inverse requires the original bidisk gap, and the
conductor argument makes the corrected column a member of
the semigroup algebra before the weak limit.

In particular take the polynomial density of Section 3 with
\(d\le N\), normalized so that \(\int p(z,w)dm_1(z)=1\)
almost everywhere. Use the curve probability given by
\(\alpha_i(w)=p(\zeta_i(w),w)/(N+1)\), valid by exact
quadrature. The cutoff majorant in Section 3 proves (LM5)
with \(\eta=1/(d+1)\) and an absolute \(A_0\). Thus the
bounds of (LM4) for \(h=1,\ 0\le n\le N+1\), and its
constant-target corollary for rows agreeing to order \(n\)
on an axis, hold directly on the curve. For larger \(n\)
the monomial target follows at uniform cost from the ordinary
disk inverse and the conductor. A general density can use
its actual second marginal and corresponding normalized
conditionals. No variation, positivity from below, or degree
hypothesis on the second coordinate enters this transfer.
There is a version with coordinates reversed, using the
other grid size \(N\) and taking \(d<N\).
