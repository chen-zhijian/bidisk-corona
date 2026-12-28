# Scalar filters without a common parent row

26 December 2026. Endpoint track. A comparison example for
[Moving fibers, (19)–(20)](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex).
No failure hypothesis. All errors below tend to zero as the integer
\(n\to\infty\).

## 1. What can hold simultaneously

There are strictly positive trigonometric polynomial densities
on the torus, giving probabilities \(\mu\), with the following
properties for each of \(p=z,w,zw\) on the **same** probability.
The marginal of \(p\) is Haar. Use the pure Wold model for \(M_p\),
let \(X\) represent 1, write \(d_b=\|X(b)\|^2\), and use
\(d\mu_b=P_b(p)\,d\mu\). Then \(d_b\) depends only on \(|b|\),
\(d_0=o(1)\), \(d_\zeta=1\) everywhere on the circle.
For each \(b\in\mathbb D\) there is a scalar \(Q_b\) in the
bidisk algebra, and a scalar \(E_b\) on the torus, with
\[
 \begin{split}
   &1-Q_b\in(p-b)A,\qquad
             \|Q_b-1/2\|_\infty\le1/2+o(1),\\
   &\operatorname*{ess\,sup}_\zeta
          \mathbb E_\mu(|E_b|^2\mid p=\zeta)=o(1),\qquad
             \int (Q_b-E_b)g\,d\mu=0\quad(g\in A).              \tag{SF1}
 \end{split}
\]
Here \(A=A(\mathbb D^2)\). The first norm bound can even be
replaced by \(\sup\operatorname{dist}(Q_b,[0,1])=o(1)\).
**All** conclusions in (20) hold with these filters and centers,
including the estimate for every multiplier in the unit ball.
The errors are uniform in the center, and the total rise of \(d_b\)
is \(1-o(1)\).

There is no assertion of a common \(F\) as in (19) and columns
\(G_b\) giving these filters. In particular (SF1) is a set of
separate annihilation estimates. In (19) a single error row can
be used **simultaneously** against every column. The example tests
arguments which keep only (SF1), the shift structure and (20).

## 2. A regular density with widely separated frequencies

Take \(n\ge 3,\ L=n^{12},\ R=n^2,\ \lambda=n^{-3}\). Write
\[
  f_L(u)=1+2\sum_{l=1}^L(1-l/(L+1))u^l,\quad
  c_L=\|f_L-1\|_{L^2(\mathbb T)}\asymp\sqrt L,\quad
  h_L=(f_L-1)/c_L .
\]
The real part of \(f_L\) is nonnegative, by the Fejér kernel.
On \(\mathbb T\), \(|h_L(u)|\le C/(\sqrt L|1-u|)\), by
summation by parts. Thus
\[
     \int_{|1-u|>R/L}|h_L|^2\,dm\le C/R .                      \tag{SF2}
\]
Choose integers \(N_1\ge1,\ N_{j+1}/N_j\ge n^{40}\) and put
\[
  p_j=z^{N_j}w^{(j+2)N_j},\quad
  x=\frac{1+\sum_{j=1}^n f_L(p_j)}
            {\sqrt{(1+n)^2+n c_L^2}},\qquad
                        d\mu=|x|^2\,dm_2 .
\]
The polynomial \(x\) has positive real part on the closed bidisk,
so multiplication by \(x\) identifies the weighted analytic space
unitarily with ordinary product \(H^2\). In that space the vector
representing 1 is \(x\). In particular if \(p=z\) or \(w\), the
wandering space consists of functions of the other variable. At
\(p=zw\) it consists of the span, with closure, of monomials with
at least one exponent zero.

In each case write \(p_j=p^{a_j} u^{d_j}\) using respectively
\(u=w,z,w\). The three pairs of exponents are
\[
     (N_j,(j+2)N_j),\quad ((j+2)N_j,N_j),\quad
                                      (N_j,(j+1)N_j).
\]
The change \((z,w)\mapsto(p,u)\) preserves Haar on the torus.
The \(u\)-frequencies \(l d_j,\ 1\le l\le L\), are distinct,
so at every fixed \(|p|=1\) the norm of \(x\) in \(L^2(dm(u))\)
is one. This proves all the marginal statements. The Wold
function \(X(b)\) is obtained by replacing \(p^{l a_j}\) by
\(b^{l a_j}\) in this expression for \(x\), because
\(u^{l d_j}\) is wandering. Thus \(d_b\) is radial,
\(d_0=(1+n)^2/((1+n)^2+n c_L^2)=o(1)\), and \(d_\zeta=1\).
The nonconstant contribution from any fixed \(j\) has squared
norm at most \(1/n\). In particular any one octave carries
\(O(1/n)\) energy by separation.

## 3. The filters

Fix \(b\), and put \(t=-\log|b|\) with \(t=+\infty\) at 0.
Classify \(j\) as low if \(L a_j t\le n^{-6}\) and high if
\(a_j t\ge n\). By the spacing, at most one index is neither.
If there are low indices let
\(D=1+L\max_{\rm low}a_j\), so \(D t\le 2n^{-6}\).
Put \(v=(\bar b/|b|)^D p^D\) and set
\[
     c_b(p)=\frac{v(1-\alpha |b|^D)}
                         {|b|^D(1-\alpha v)},\qquad
                                 \alpha=1-1/n .
\]
This has value 1 at \(b\), is divisible by \(p^D\), and takes
values in the disk of diameter \([0,1]\) up to \(O(1/n)\).
Indeed \((1-\alpha)v/(1-\alpha v)\) maps the closed disk onto
the disk with diameter \([-(1-\alpha)/(1+\alpha),1]\) and
the extra normalizing factor is \(1+O(n^{-5})\).
If no index is low, put \(c_b=1\) and include the constant of
\(x\) in the error below.

For \(r_0=1-1/L\) use the positive-real-part kernel
\(K(u)=(1+r_0 u)/(1-r_0 u)\) and put
\[
     B(p,u)=\lambda\sum_{\rm high}K(p^{a_j}u^{d_j}),
     \qquad A_0(p,u)=\frac{1}{1+B(p,u)} .
\]
The function \(A_0\) has values in the disk of diameter \([0,1]\).
Moreover \(\|B(b,\cdot)\|_\infty\le Cn\lambda\), including
\(b=0\), since all high powers are at most \(e^{-n}\) there.

Use the holomorphic map from (FP2) in
[Fractional projection errors](2026-12-26-fractional-projection-errors.md),
with parameters independent of \(b\), denoting it by \(P\).
Set
\[
      Q_b=P(c_b(p))\,\frac{P(A_0(p,u))}{P(A_0(b,u))}.            \tag{SF3}
\]
First take \(P\) fixed with sufficiently small tolerance,
\(P(0)=0,\ P(1)=1\). For all large \(n\) the formula is in the
bidisk algebra and well-defined even as a function on the closed
\((p,u)\) bidisk. Its denominator tends uniformly to 1, the
two factors before division take values as close to \([0,1]\)
as the prescribed tolerance, and it equals one at \(p=b\).
Divisibility follows in the \((p,u)\) algebra, hence also in
the original coordinates. With low indices the result remains
divisible by \(p^D\). All bounds on \(P\) and its derivative
used at fixed tolerance are finite on a neighborhood of the
value disk. Take the tolerance to zero sufficiently slowly after
the fixed-tolerance estimates below.

## 4. The separate annihilators

For each high index, uniformly at fixed \(|p|=1\),
\[
  \int_{\mathbb T}|A_0|^2 |h_L(p_j)|^2\,dm(u)
       \le C\left(\frac{(1+R^2)^2}{\lambda^2 L^2}
                         +\frac1R\right).                       \tag{SF4}
\]
In fact where \(|1-p_j|\le R/L\), the Poisson kernel
\(\Re K(p_j)\ge c L/(1+R^2)\), so the single positive real
part in the sum bounds \(|A_0|\) by \(C(1+R^2)/(\lambda L)\).
On the complementary set use (SF2), since \(p_j\) has uniform
distribution in \(u\) at fixed \(|p|=1\).
The right side is \(O(n^{-2})\). Since \(P(0)=0\), (SF4)
holds for \(Q_b\) in place of \(A_0\) with a constant depending
only on the tolerance.

Let \(y\) consist of the nonconstant low terms of \(x\) and
its constant term if the low list is nonempty. Otherwise take
\(y=0\). Uniformly at fixed \(|p|=1\),
\[
                   \|Q_b(x-y)\|_{L^2(dm(u))}=o(1).              \tag{SF5}
\]
Indeed the sum of the norms of the high terms costs at most
\(C_P n/(\sqrt n\,n)\) by (SF4). The single possible intermediate
term costs \(C_P/\sqrt n\) and the constant, if included in the
error, costs \(C_P\sqrt{d_0}\). This permits the slow diagonal
choice of the tolerance in (SF3).

Put \(E_b=Q_b\,\overline{(x-y)/x}\).
The conditional estimate of (SF1) follows from (SF5) and the
Haar \(p\)-marginal. Also
\[
                (Q_b-E_b)d\mu=Q_b x\bar y\,dm_2 .
\]
When \(y\ne0\), the polynomial \(y\) has degree strictly below
\(D\) in \(z\) for \(p=z,zw\), or in \(w\) for \(p=w\).
Divisibility by \(p^D\) therefore proves annihilation of the
original bidisk algebra, even at \(p=zw\). When \(y=0\) the
measure vanishes. This proves (SF1).

To deduce (20), for each filter separately take the wandering
row functional
\[
      L_b(\zeta)v=\mathbb E_\mu[(Q_b-E_b)v\mid p=\zeta] .
\]
It is analytic, vanishes at 0 by annihilation, and differs from
\(X^*A_{Q_b}\) on the circle in operator norm by \(o(1)\) via
conditional Cauchy–Schwarz. Conditional pairing in the Wold
model follows by testing all integer powers of \(p\).
Use \(A_{Q_b}(b)=I\) and repeat the inequalities (P4)–(P6) of
[Physical projections](2026-12-26-physical-projections.md) with
this row in place of \(L_Q\). Explicitly, if
\(a=\int Q_b\,d\mu_b,\ J=\int|Q_b|^2\,d\mu_b\), then
\[
   d_b\le J\le\Re a+o(1),\quad
   a=L_b(b)X(b)+o(1),\quad
   \|L_b(b)\|\le\sqrt J+o(1).
\]
Thus \(J=d_b+o(1),\ a=d_b+o(1)\) and
\(\mathbb E_b\|A_{Q_b}X-X(b)\|^2=o(1)\).
The interval bound gives the indicator estimate. For a unit
wandering vector \(v\), \(\mathbb E_b\|(I-A_{Q_b})v\|^2=o(1)\)
by the scalar disk bound. Commute the multiplier \(A_g\) with
\(A_{Q_b}\) to replace \(\mathbb E_b X^*A_g v\) by
\(L_b(b)A_g(b)v+o(1)\) for every \(\|g\|_\infty\le1\).
Use \(\|L_b(b)-X(b)^*\|=o(1)\), by expanding the square.
This completes all the asserted comparisons.

In particular, even actual scalar bidisk filters, a regular
probability with both Haar marginals, and all the separate
estimates (SF1) allow full growth at the endpoint of the scale
interval. This is no counterexample to the corona theorem.
