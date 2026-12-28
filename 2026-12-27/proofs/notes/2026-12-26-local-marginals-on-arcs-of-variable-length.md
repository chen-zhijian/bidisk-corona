# Local marginal estimates on arcs of variable length

26 December 2026. Both tracks. The data can have arbitrary
degrees. There is no assumption on \(S_z\) and no delay cost
in the local result. We use the same pointwise dual hypothesis
as in [Sector estimates](2026-12-26-sector-estimates-for-delayed-marginals.md),
with \(\epsilon\le1\). Write \(m_1\) for normalized circle
measure and \(|I|=m_1(I)\).

## 1. A simultaneous localization lemma

Let \(\sigma\) be a circle probability. There is a positive
measure \(\Omega\) of mass at most an absolute constant, the
same for all the experiments below. Consider an arc \(I\)
of length at most \(1/8\) and a complex measure \(\rho_I\)
satisfying
\[
 \widehat\rho_I(-k)=0\quad(k\ge1),\qquad
 |\rho_I|\le K\sigma,\qquad
 |\rho_I-\sigma|\le d\,\sigma\quad\text{on }I,\qquad K\ge1 .
\]
For every even \(p\ge2\) with \(pd\le c_0\), for an absolute
\(c_0>0\), one has \(\sigma=g\,dm_1\) on \(\tfrac12 I\) and
\[
 |I|^{1-1/p}\|g\|_{L^p(\frac12 I)}
                       \le C K\,\Omega(\bar I).                 \tag{LMA1}
\]
Moreover on the angular interval for \(\tfrac12 I\) there is
a real analytic \(R_I\) with
\[
 \begin{split}
 \sup |R_I^{(k)}|&\le C K\,\Omega(\bar I) |I|^{-1}
                                      k!(C/|I|)^k\quad(k\ge0),\\
 |I|^{1-1/p}\|g-R_I\|_{L^p(\frac12 I)}
                         &\le C p d K\,\Omega(\bar I).          \tag{LMA2}
 \end{split}
\]
No compatibility of the different \(\rho_I\) is required.
For a collection with overlap of the **closed** arcs at most
\(A_0\), and Borel \(L_I\subset \tfrac12 I\) with
\(|L_I|\le\eta |I|\), this gives
\[
        \boxed{\quad\sum_I\sigma(L_I)
                   \le C A_0 K\,\eta^{1-1/p}.\quad}              \tag{LMA3}
\]
The scaled local errors in (LMA2) sum to at most
\(C p d K A_0\). A sum of ordinary Poisson tails of masses
at the different scales need not have a scale-free bound.
The common majorant in this argument uses analyticity.

### Proof

Convolve all measures with a common nonnegative smooth
approximate identity supported in an arc tending to zero.
First work with one smoothing order. Denote the smooth densities
of the images of \(\sigma,\rho_I\) by \(g,G\). The latter
is analytic, and \(|G|\le K g\). For each fixed arc and all
large orders one has \(|G-g|\le d g\) on \(\tfrac78 I\).
Write \(M\) for the Hardy–Littlewood maximal operator on the
circle and \(W=(M\sqrt g)^2\). Then
\[
             \sup_{0<r<1}|G(rt)|\le C K W(t),\qquad
                       \int W\,dm_1\le C .                     \tag{LMA4}
\]
Indeed apply subharmonicity to \(|G|^{1/2}\) and sum the
Poisson upper bounds over concentric dyadic arcs. For the
second inequality the weak first norm estimate for \(M\)
follows by covering a compact subset of a level set with
finitely many qualifying arcs, selecting disjoint ones in
decreasing length and tripling. Apply this estimate at height
\(s/2\) to \(\sqrt g\,\mathbf1_{\sqrt g>s/2}\) and integrate
with density \(2s\,ds\) to obtain the second norm estimate.
All bounds apply to the same \(W\).

For \(1/2\le a<b\le7/8\) take a real smooth cutoff between
zero and one equal to one on \(\tfrac{a+b}2 I\), supported
in \(bI\). Let \(B\) be the analytic function whose boundary
imaginary part is the cutoff times \(\Im G\), with purely
imaginary constant. By the binomial argument of (SEM4),
\[
           \sup_{0<r\le1}\|B(r\,\cdot)\|_p
                \le C p d\|g\|_{L^p(bI)} .                    \tag{LMA5}
\]
The boundary values are smooth by the Fourier series.
In angular strip coordinates \(t=e^{2\pi i x}\), extend
\(H=G-B\) by Schwarz reflection across the real interval
\(\tfrac{a+b}2 I\), since \(H\) is real there.

Put \(h=c(b-a)|I|\) with a sufficiently small absolute \(c\).
At \(x\) in \(aI\) the disk of radius \(2h\) is in this
reflection region. By the area mean estimate and reflection
one has, for every point within distance \(h/2\) of \(x\),
\[
 |H|\le \frac{C K}{h}\int_I W\,dm_1+
   \frac{C}{h^2}\int_0^{2h}\int_{x-2h}^{x+2h}
                  |B(e^{2\pi i(y+iv)})|\,dy\,dv .
\]
Here and below the analytic functions on the left are
written in strip coordinates. For the second term use
the triangle inequality for integrals in \(L^p(dx)\),
first for translates and then for the heights. Its norm
as a function of \(x\) is at most \(C p d\|g\|_{L^p(bI)}\).
There is **no** factor \((b-a)^{-1}\) on this term.
Compare \(g\) with \(G=H+B\) on \(aI\). For
\(X(a)=|I|^{1-1/p}\|g\|_{L^p(aI)}\) this gives
\[
              X(a)\le\frac{C K}{b-a}\int_I W\,dm_1
                                 + C p d\,X(b).
\]
Start at \(a=3/4\) and use successive values
\(7/8-2^{-j}/8,\ j=0,1,\ldots\). Take \(c_0\) so small that
\(C p d\le1/4\). Since the smooth \(g\) is bounded for
each fixed order, the remainder tends to zero. This proves
the estimate even on \(\tfrac34 I\).

Use the preceding reflection once more, with \(a=1/2\),
\(b=3/4\). The double integral after the factor \(C/h^2\)
is pointwise at most \(C h^{-1/p}p d\|g\|_{L^p(bI)}\)
by Hölder at each height and (LMA5). Thus \(H\) is bounded
on a complex neighborhood of the half interval of width
\(c' |I|\) by \(C K |I|^{-1}\int_I W\).
Its restriction \(R_I\) satisfies (LMA2) by Cauchy's
formula and \(|g-G|\le d g\), (LMA5).

Choose a common subsequence along which \(W\,dm_1\) converges
weakly to \(\Omega\), using (LMA4). For each experiment,
the upper limit of \(\int_I W\) is at most \(\Omega(\bar I)\).
Weak compactness in \(L^p\) on \(\tfrac34 I\) identifies
the local density by continuous tests supported there.
Local uniform compactness of the \(H\)'s on the smaller
neighborhood and lower semicontinuity prove (LMA2).
Further subsequences for an individual experiment do not
change \(\Omega\). This proves the simultaneous assertion.
If \(\sigma\) already has a density \(g\), one can take
\(\Omega=(M\sqrt g)^2dm_1\), by first norm convergence of
the smoothed densities and second norm continuity of the
maximal operator on their square roots.

## 2. Local inverses, with no regular dependence required

Let \(D\in A\) be inner and \(u\ge0\) continuous with
\(Du\in A,\ \int u\,d\mu>0\). Take the normalized tilt
\(\nu\) from Sector estimates and \(\sigma=D_*\nu\).
For each arc allow a different \(Y_I\in A^m\),
\(\|Y_I\|_\infty\le B_0,\ B_0\ge1\). It suffices that
\[
   \mathbb E_\nu\big(|1-FY_I|\mid D=t\big)\le\tau
                              \quad\sigma\text{-a.e. on }I .    \tag{LMA6}
\]
Then (LMA1)–(LMA3) hold with \(K=2B_0\) and
\(d=\tau+\epsilon B_0\). Indeed
\(\rho_I=D_*((F-E)Y_I\nu)\) satisfies the hypotheses, since
\(D^k u\) is analytic on the torus for \(k\ge1\).
The estimates also hold if only the absolute value of the
conditional mean residual in (LMA6) is bounded by \(\tau\).

For \(D=\beta_b(z)\) the disk corona bound gives a common
\(B_0\), depending only on the parent gap and length,
for a solution frozen at any one value of this coordinate.
If the oscillation of the row on the corresponding arc,
uniformly in the other variable, is at most \(\tau/B_0\),
(LMA6) follows. Continuity gives such arcs locally at every
point, with radii depending on the individual input.
Consequently the marginal is absolutely continuous for
all sufficiently small \(\epsilon\), without a polynomial
degree assumption. For each fixed \(p\) as above one also
has a global \(L^p\) density by a finite cover, without a
uniform global norm claim from that cover.

For \(D=z\) and degree at most \(N\ge1\) in \(z\),
Bernstein gives (LMA6) for frozen inverses on arcs of
length \(c\tau/(B_0 N)\). A bounded-overlap enlargement
and (LMA2) show that for translations \(|s|\le c'\tau/(B_0 N)\),
in turns,
\[
 \int |g(t e^{2\pi i s})-g(t)|\,dm_1(t)
          \le C_{B_0}\left(\tau+\epsilon B_0+
                                            N|s|/\tau\right).  \tag{LMA7}
\]
Use \(p=2\), cover by quarter arcs, apply the derivative
bound for \(k=1\) to the middle term through \(R_I\), and
use (LMA2) on the two errors. Choose \(\tau,\epsilon\)
small enough for the hypothesis on \(d\).
The same proof works on variable arcs with a fixed
fractional shift on each and bounded overlap of the
enlargements. There is no sum over the number of distinct
lengths in (LMA3) or this argument.

These results control a single marginal at a time. Even
exactly Haar marginals can coexist with a law on an
increasing graph. No estimate here controls the masses
inside all conditional cells of (3).

