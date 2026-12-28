# Ambient approximation for product probabilities

26 December 2026. Approximation. An outer function
decomposition in each variable transfers the bounded
product Haar approximation to **arbitrary product
probabilities**. In particular a single bounded column
gives small error against a fixed second-coordinate law
at every first coordinate. The residual has an ambient
bound independent of the requested accuracy.

## 1. Result

Write \(A=A(\mathbb D^2)\). Let \(F\in A^{1\times m}\)
satisfy \(\delta\le |F|\le1\) on the closed bidisk.
Fix \(4\le p<\infty\). For each \(M\ge2\) and each
circle probability \(\nu\) there is \(G\in A^m\) with
\[
 \|G\|_\infty\le C M,\quad \|1-FG\|_\infty\le C,\quad
     \sup_{\zeta\in\mathbb T}
       \|1-F(\zeta,\cdot)G(\zeta,\cdot)\|_{L^2(\nu)}
                              \le C_p M^{-p/2}.                 \tag{AP1}
\]
Here \(C,C_p\) can depend on the parent gap and length.
There is no dependence on \(\nu\). The exchanged assertion
can be required at the same time for another fixed law,
by multiplying the residuals. The columns combine as
\(G_1+(1-FG_1)G_2\), so the budget is still \(O(M)\).

For example for any \(k\) fixed vertical or horizontal
slices, all in one orientation, use the equal law on
their coordinates to obtain uniform error
\(C_p\sqrt k M^{-p/2}\) on the union. Both orientations
can again be combined. The whole-torus residual bound does
not change with the number of slices.

We use (ST1) of
[Scaled tuple approximation](2026-12-26-scaled-tuple-approximation.md)
in the following form. For every analytic \(h\) bounded
by four there is an analytic \(P\) with
\[
 \|P\|_\infty\le C M,\quad \|h-FP\|_\infty\le C,\quad
      \|h-FP\|_{L^2(m_2)}
                    \le C_p M^{-p/2}\|h\|_{L^p(m_2)}^{p/2}.     \tag{AP2}
\]
Indeed the proof there using the simultaneous splitting
of Appendix A of
[Moving fibers](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex)
works with the unweighted product solution of (LP1) in
[Higher integrability](2026-12-26-lp-paraproduct-weights.md).
The squared measurable error on \(|U|>M\) is at most
\(C M^{-p}\int |U|^p dm_2\), since
\(|U|^2/M^2+|FU|^2\le17 |U|^p/M^p\) there. This gives
(AP2), including constants independent of \(p\) in the
first two estimates. Only \(p=4\) is needed for the
existence result.

## 2. A one-variable partition with two square estimates

Let \(f\ge1\) be integrable on the circle. For \(j\in\mathbb Z\)
use the outer functions \(A_j\) positive at zero of modulus
\(\min(1,2^j/f)\). Define
\[
 d_j=|1-A_j|+|1-A_{j-1}|,\qquad
              \sum_j 2^j\int d_j^2\,dm\le C\int f\,dm .         \tag{AP3}
\]
In fact \(\int |1-A_j|^2\le2(1-A_j(0))
\le2\int\log^+(f/2^j)\). Sum the geometric series with
the logarithmic factor pointwise, then integrate.

Use also \(u\in[0,1]\), put
\(X_j=(1-u)A_{j-1}+u A_j\), and write
\[
         h_j=1-X_j,\qquad
         b_j=30(A_j-A_{j-1}) X_j^2(1-X_j).
\]
Integrate over \(u\) with Lebesgue measure. If
\(P_0'=30x^2(1-x)^2,\ P_0(0)=0\), then \(P_0(1)=1\)
and
\[
      \int_0^1 b_j h_j\,du=P_0(A_j)-P_0(A_{j-1}),\qquad
                        \sum_j\int_0^1 b_j h_j\,du=1.           \tag{AP4}
\]
The sum is understood by consecutive partial sums.
At the upper endpoint \(A_j\to1\) a.e. by (AP3), and
at the lower endpoint \(A_j\to0\) uniformly. The partial
sums are bounded by an absolute constant.

With suprema over \(u\), put \(B_j=\sup|b_j|\),
\(\mathcal B=\sum B_j\). We have
\[
 \sum_j 2^{-j} B_j^2 \le C/f,\qquad
        \int f\mathcal B^2\,dm\le C\int f\,dm .                  \tag{AP5}
\]
Indeed
\(B_j\le C d_j^2\min(1,2^j/f)^2,\ d_j\le4\).
Sum the geometric series below and above \(2^j=f\)
for the first inequality. For the second use
\[
  \mathcal B^2
      \le\left(\sum 2^j d_j^2\right)
          \left(C\sum 2^{-j}d_j^2\min(1,2^j/f)^4\right)
      \le(C/f)\sum 2^j d_j^2 .
\]
Then (AP3) gives (AP5). Neither a uniform pointwise
bound on \(\mathcal B\) nor a choice of outer phase
for which the \(A_j\) are monotone is used.

## 3. Product measures and three budgets

First take an absolutely continuous product probability
\(\lambda\otimes\nu\), with density \(a(z)c(w)\)
against \(m_2\). Let \(Y=y a c\,dm_2\),
\(\|y\|_{L^2(\lambda\otimes\nu)}\le1\), and let \(E,D\)
be respectively scalar and row measures of variation
at most one. Suppose
\[
         F(Y+\alpha E)-(\alpha/M)D\ \text{annihilates }A^m,
                 \qquad \alpha=C_p'M^{-p/2},                   \tag{AP6}
\]
where \(C_p'\ge1\) dominates the last constant of (AP2).
We prove
\[
                 \left|\int(dY+\alpha\,dE)\right|\le C\alpha .  \tag{AP7}
\]
The variant with any of the measures smaller is included.
For now let all three have densities and also denote the
densities by \(Y,E,D\).

Apply (AP3)–(AP5) in \(z\) to
\[
      f=1+a+\int(|E|+|D|)\,dm(w)
\]
and in \(w\) to
\(g=1+c+\int(|E|+|D|)\,dm(z)\). The integrals of both
are at most four. Use primes for the second set of
functions and a separate parameter \(u'\). For each
\(j,k,u,u'\), take \(P\) of (AP2) for \(h=h_j h'_k\).
Multiplying the annihilator in (AP6) by \(b_j b'_k P\)
is allowed by radial approximation and absolute
continuity. Thus
\[
 \begin{split}
 \left|\int b_j b'_k h_j h'_k (Y+\alpha E)\,dm_2\right|
 &\le C_p M^{-p/2}\,\|b_j b'_k Y\|_2
                   \|h_j\|_p^{p/2}\|h'_k\|_p^{p/2}\\
 &\quad +C\alpha \int |b_j b'_k|(|E|+|D|)\,dm_2 .
 \end{split}
\]
The last term sums to at most \(C\alpha\) by (AP5)
and \(2\mathcal B\mathcal B'\le \mathcal B^2+(\mathcal B')^2\),
using the two marginal bounds. For the first term we have
\[
 \begin{split}
   \sum_{j,k} 2^{-j-k}\|B_j B'_k Y\|_2^2
     &\le C\int \frac{|Y|^2}{f g}\,dm_2
             \le C\int |y|^2 a c\,dm_2\le C,\\
   \sum_{j,k}2^{j+k}\|h_j\|_p^p\|h'_k\|_p^p
     &\le C_p'' .
 \end{split}
\]
The second estimate follows from \(|h_j|\le d_j\le4\)
and (AP3), and likewise in \(w\). Thus Cauchy–Schwarz
sums the first term to \(\le C\alpha\) by increasing
\(C_p'\) to include \(\sqrt{C_p''}\).
Integrate the resulting scalar inequalities over the
two auxiliary parameters. There is no measurability
requirement for a choice of \(P\). Use (AP4) on finite
rectangles and dominated convergence on the left. This
proves (AP7).

For singular \(E,D\) or singular product factors, convolve
all measures on the torus by a product Poisson approximate
identity \(L_r\). The convolution of the product probability
is again a product probability, and the conditional
Cauchy–Schwarz inequality gives
\[
    \int\frac{|L_r*Y|^2}{L_r*(\lambda\otimes\nu)}\,dm_2\le1 .
\]
The convolved annihilator still annihilates \(A^m\).
The difference between convolving before and after
multiplication by \(F\) has variation \(o(1)\) for fixed
data by uniform continuity. Absorb it into the convolved
\(D\) at cost \(o(1)\) in variation for fixed \(M,p\).
The argument works unchanged with a variation bound
of two for \(D\), adjusting absolute constants. Since
convolution preserves the integrals, (AP7) follows.

For clarity the separation here is in
\[
 L^2(\lambda\otimes\nu)\ \oplus\ C(\mathbb T^2)\
                          \oplus\ C(\mathbb T^2)^m .
\]
Take the distance from \((1,1,0)\) to the linear
subspace of \((FG,FG,G)\), with the three norms divided
respectively by \(\alpha,1,M\), and the maximum over
components. Every unit functional annihilating the
subspace, multiplied by \(\alpha\), has the components
\(Y,\alpha E,-(\alpha/M)D\) of (AP6).
Thus (AP7) gives distance \(\le C\).
Approximate the infimum with slack. This supplies one
column with the two ambient bounds of (AP1) and error
\(\le C\alpha\) in \(\lambda\otimes\nu\).

## 4. One column for all first coordinates

With \(\nu\) fixed, vary \(\lambda\) over the compact
convex set of all first circle probabilities.
The ambient constraints on \(G\) are convex and common
to all \(\lambda\). The squared error is convex in
\(G\), continuous affine in \(\lambda\). With slack,
an open cover of the probabilities gives a finite list
of candidate columns. The compact convex set of their
integrated squared-error vectors is disjoint from the
closed orthant on which every component exceeds or
equals the slack threshold. Separating gives nonnegative
coefficients of sum one, with the corresponding average
of squared errors uniformly below that threshold.
Take the same convex combination of columns and test
Dirac masses. This proves (AP1).

The law \(\nu\) in (AP1) is fixed before the column
is chosen. Interchanging those quantifiers would give
the full uniform corona estimate. The result here
does not permit arbitrary dependence of that law on
the first coordinate.
