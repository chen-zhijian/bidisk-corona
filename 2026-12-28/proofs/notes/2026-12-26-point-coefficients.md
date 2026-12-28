# Point coefficients and exact equalities on a normalized class

26 December 2026. Approximation and endpoint. Use (CT1)–(CT6)
of [Cone transfer](2026-12-26-cone-transfer.md). The algebra is
\(A=A(\mathbb D^2)\) and all gaps concern the full closed bidisk.

## 1. Equality before taking any budget limit

Fix \(m\) and \(0<\delta<1\) and use **only** the class
\[
 \mathscr C=\{F\in A^{1\times m}:\ \min |F|>\delta,\quad
         \|F\|_\infty\le1,\quad F-F(0,0)\in zw A^{1\times m}\}.
\]
The axis value can vary, or may be prescribed. For either choice,
use a nonempty class. For this class,
\[
 \begin{split}
 B_{0,K}=B_{z,K}=B_{w,K}=B_{zw,K},\\
 S_{0,K}=S_{z,K}=S_{w,K}=S_{zw,K} .                       \tag{PC1}
 \end{split}
\]
These are worst errors, for **each** \(K>0\), with the origin,
first coordinate, second coordinate and product conventions of
(CT6). For the reverse inequalities one can restrict the point
test to polynomials with both nonconstant exponents above any
fixed bound, and the polynomials can be required to be in
\(A(z^D,w^D)\) for any prescribed integer \(D\ge1\).

Indeed the slack \(\min|F|-\delta>0\) can be used separately for
each row, both for Fejér approximation and for (CT1), without
(CT4) and with unchanged axis values. The estimate (CT5) has an
arbitrarily small \(\eta K\) loss at fixed \(K\). For the extra
powers, dilate both variables by the map \((z^D,w^D)\) and lift
the probability uniformly to the fibers. Kernel averaging now
gives **equality** of the individual quadratic infima at every
budget. The same is true for the point constrained uniform
infimum. The gap and point value are unchanged. This proves
(PC1), including if a uniform infimum is infinite.

There is a corresponding reduction of the original semigroup
test. For classes with arbitrary gaps and lengths one can use,
in the right side of (CT6), the strict class above with a still
smaller gap. In applying the proof of [Moving fibers, Theorem 1](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex)
one can then restrict to smooth positive origin densities with
both projections Haar and all nonconstant mixed frequencies of
absolute indices at least \(D\) in **both** coordinates. Here are
details of the approximation of the measures. First approximate
any given origin probability by product Fejér convolution with
an arbitrarily small Haar mixture. For fixed \(F,K\), \(b_K\)
is **upper** semicontinuous under weak convergence, which by
itself does not imply the required lower bound. Instead, rotate
the polynomial competitors for the averaged law back to the
original law and average these rotated columns. Jensen gives
the budget inequality. For the error term involving changes of
\(F\), Cauchy–Schwarz in the rotation parameter gives the bound
\(K(\mathbb E_\gamma\|F\circ\gamma-F\|_\infty^2)^{1/2}\),
which tends to zero. Here the Haar mixture is included in the
rotation distribution. The resulting law is in \(\mathcal P_0\)
by rotation invariance of the defining moment condition.
Now dilate by \(D\) and use the finite covering equality. On
taking \(N\) sufficiently large, the averaged lifted density
satisfies every fixed divergent envelope in the semigroup
test. For clarity, the restricted torus law here is the parent
density, not the law on the semigroup curve. All degree choices
can depend on \(F,K\) and the desired accuracy. The required
budget must be uniform. A lower bound on the parent problem
passes to the curve by the lower approximation direction in
the proof of that theorem. No control of concentration from
above independent of degree is asserted.

## 2. Point projection for an arbitrary family

Here this part does not require constant axes. For any nonempty
family of rows of fixed length with \(\delta\le |F|\le1\), let
\(s_0=\lim_K S_{0,K},\ b_0=\lim_K B_{0,K}\) with the point
convention. The quadratic columns need only have norm \(\le K\)
in \(L^2(\nu)\), with \(\nu\in\mathcal P_0\). Then
\[
 b_0\le\sqrt{1-\inf_F|F(0,0)|^2},\qquad
 \text{under failure of a uniform inverse on the family,}\quad
 b_0^2=1-s_0^{-2},\quad 1\le s_0\le1/\inf_F|F(0,0)| .        \tag{PC2}
\]
A uniform inverse gives \(s_0=b_0=0\).
For the first inequality use the constant column \(F(0,0)^*\),
expand the square and use representation at zero. Using instead
\(F(0,0)^*/|F(0,0)|^2\) gives a finite uniform point bound. A
uniform residual strictly below one gives an inverse by the
geometric series.

Here is a proof of the nontrivial relation in (PC2), adapting
[096, §§8–9]. Take \(b_0<b<1\). For any \(\nu\in\mathcal P_0\)
choose \(G\) with common quadratic budget \(K\) and
\(R=1-FG\) of quadratic norm less than \(b\). Set
\(c=R(0,0)=\int R\,d\nu\). Then \(J=G/(1-c)\) has budget
\(K'=K/(1-b)\), has the point constraint, and satisfies
\[
 \|1-FJ\|_2^2\le (b^2-|c|^2)/|1-c|^2\le b^2/(1-b^2)=a^2 .
\]
For an arbitrary probability \(\sigma\) on the torus, set
\(u=1-P_{\mathcal L}1\) where \(\mathcal L\) is the closure of
the ideal of algebra functions vanishing at the origin in
\(L^2(\sigma)\), and \(l=\|u\|\). If \(l>0\), then
\(|u|^2\sigma/l^2\in\mathcal P_0\) since \(gu\in\mathcal L\)
for every \(g\) in the point ideal. Choose \(J\) for this
probability, or use any point solution if \(l=0\).
Approximate \(u\) by algebra functions of value one at zero
and multiply by \(J\). The resulting point constrained columns
converge to \(uJ\) in \(L^2(\sigma)\), of norm at most \(K'\),
and \(\|1-FuJ\|\le\sqrt{1-l^2}+al\le\sqrt{1+a^2}\).
Consequently for any \(\lambda>0\) the infimum of
\(\int(|1-FJ|^2+\lambda|J|^2)d\sigma\) over point constrained
algebra columns is at most \(1+a^2+\lambda(K')^2\).
Finite-cover convex minimax on the compact probability space
as in [096] yields a single point constrained column with this
pointwise bound up to any fixed positive slack. This gives a
uniform budget at fixed \(\lambda\) and slack. Taking the
budget limit before removing the penalties gives
\(s_0\le1/\sqrt{1-b_0^2}\).

Conversely take \(s'>s_0\ge1\) and a uniformly bounded column
with \(1-FG=s'h,\ \|h\|_\infty\le1,\ h(0,0)=0\).
Set \(r'=1/s'\). The residual for \(G/(1-r'h)\) is
\((1-(r')^2)/(1-r'h)\), with a common column budget. Its
squared mean under every origin probability is at most
\(1-(r')^2\) by integrating
\(\Re(1+r'h)/(1-r'h)\). This proves (PC2).

In particular one can investigate the two endpoints on
\(\mathscr C\) using only point probabilities. For the all-gap,
all-length question the reduction is bidirectional by (CT4)
and (CT6). Neither a fixed-parameter reduction for general rows
with unchanged gap nor any passage from \(s_0=1\) to strictness
is implied.
