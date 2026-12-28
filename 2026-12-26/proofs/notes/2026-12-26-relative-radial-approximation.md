# Relative radial approximation with arbitrary test laws

26 December 2026. Unconditional. This combines the decomposition
(AS1) of [Angular sum](2026-12-26-angular-sum-on-any-analytic-graph.md)
with (W1) of [Moving factors](2026-12-26-moving-products.md).
The only gap is on the parent row \(F\in A^{1\times m}\),
\(\delta\le |F|\le1\) on the closed bidisk, \(A=A(\mathbb D^2)\).
No graph moments or density bounds are needed.

## 1. A pointwise estimate

Take at most \(b\) disk algebra contractions \(t_j(z),p_l(z)\)
in total, possibly none. On the torus let
\[
 d=\min\big(\{1\}\cup\{|w-t_j(z)|\}_j
                     \cup\{|1-wp_l(z)|\}_l\big),\qquad
 h(u)=\min(u,1/u),\quad h(0)=0 .
\]
For each dyadic \(n=1,2,4,\ldots\) choose an integer
\(1\le L_n\le k n\), where \(k\ge1\) is an integer. Write
\[
 W=\sum_{n=1,2,4,\ldots} h(nd)
           |F(z,w)-F(z,e^{-1/L_n}w)|.
\]
For every \(\xi>0\) there is one column \(J\in A^{m\times1}\)
with
\[
 \boxed{\qquad
       \|J\|_\infty\le C_b(1+\log(k+2))^\gamma,\qquad
       |1-FJ|\le C_b W+\xi\quad\text{on }\mathbb T^2 .
       \qquad}                                                 \tag{RR1}
\]
The constants depend also on \(m,\delta\), with \(0<\gamma<1\)
from (11) of [Moving fibers](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex).
The term \(\xi\) includes all terminal errors. The series
converges pointwise and is bounded by an absolute constant.

For each \(t_j\), take a disk algebra inverse \(U_j(z)\)
of \(F(z,t_j(z))\) with the common disk bound, and put
\(D^j=1-FU_j\). By (AS1), to arbitrary uniform accuracy,
\(D^j=\sum_n D^j_n\), with the first index renamed \(1\)
from \(0\) there. For \(n\ge2\), \(D^j_n\in w^n A\).
For each \(p_l\), use the identity with a dyadic terminal \(M\):
\[
  1=(1-B_2(u_l))+
      \sum_{2\le n<M}\big(B_n(u_l)-B_{2n}(u_l)\big)+B_M(u_l),
 \quad u_l=wp_l(z),\quad B_n(v)=n^{-1}\sum_{i=n}^{2n-1}v^i .
\]
All sums over scales are dyadic. With index \(1\) for the
initial term, each nonterminal array satisfies
\[
 |D^j_n|\le C h(n d_j),\qquad
        d_j=|w-t_j|\ \text{or}\ |1-wp_l|
\]
also for the second type. This follows from the geometric sum
and telescoping powers, using \(d_j\le2\) at the initial term.
For the terminal we have \(|B_M|\le1,\ B_M\in w^M A\).
Use an extra constant array with its only term \(1\) at \(n=1\)
and \(d_j=1\). Take \(M\) larger than all the first-type
decompositions.

Expand the product of all the nonterminal sums. Let \(a_n\)
be the sum of products with largest index \(n\). Then
\[
                 |a_n|\le C_b h(nd),\qquad
              a_n\in w^n A\quad(n\ge2).                         \tag{RR2}
\]
Indeed when \(nd\le1\), sum the array attaining \(d\) up
to \(n\) using the small-argument bound and sum all the other
arrays absolutely. When \(nd>1\), sum over the choice of
an array attaining \(n\). Its term costs at most \(C/(nd)\).
Group every product with a terminal into \(T\in w^M A\),
\(\|T\|_\infty\le C_b\). There is \(U\) of common bound with
\(1-FU=\prod_j D^j\), by telescoping the first-type product.
Thus \(1=FU+\sum_n a_n+T\) to arbitrary prescribed uniform
accuracy, including when either list is empty.

For \(n\ge2\), use (11) in \(w\) with exponents \(n,n+L_n\),
slack one, and (V1) of [Frequency variation](2026-12-26-frequency-variation.md):
\[
       F G_n+w^{n+L_n}H_n=w^n,\qquad
       F(z,e^{-1/L_n}w)V_n=w^{L_n}.
\]
The radial row retains the gap and has \(w\)-derivative
bounded by \(C L_n\) by Cauchy's estimate. The columns
\(V_n\) and functions \(H_n\) have fixed bounds and
\(\|G_n\|_\infty\le C(1+\log(k+2))^\gamma\).
For \(n=1\) use exponents \(0,L_1\) in the first equation.
With \(r_n=n\) for \(n\ge2,\ r_1=0\), set
\[
 C_n=(a_n/w^{r_n})G_n+a_n H_n V_n,\qquad
       a_n-FC_n=a_n H_n(F(z,e^{-1/L_n}w)-F)V_n .
\]
The torus sum of the column norms is bounded by the budget
in (RR1), by (RR2). Treat \(T\) by the same argument at \(M\)
with smoothing exponent \(M\), irrespective of the schedule
in \(W\). Its error is arbitrarily small by continuity for
the particular parent as \(M\to\infty\), after fixing the
first-type approximations. This proves (RR1).

## 2. Consequences and quantifiers

Let \(\nu\) run over any family of probabilities paired with
the parents. The schedules and lists can depend on the pair.
If, for fixed \(b\),
\[
     \lim_{k\to\infty}\ \sup_{(F,\nu)}
              \inf_{\text{lists and schedules}}\|W\|_{L^2(\nu)}=0,
                                                                  \tag{RR3}
\]
then the quadratic error tends uniformly to zero with the budget.
The column even has the uniform norm budget in (RR1). For fixed
lists and schedules it works for **all** laws at once with
their own bounds. In particular this gives (3) on any such
subfamily of the semigroup tests by composition with
\(v\mapsto(v^N,v^{N+1})\). The composed column is in the
closed semigroup algebra by polynomial approximation.
The uniform norm version of (RR3), or just one uniform
bound strictly below \(1/C_b\), gives exact uniform division
by dividing by the resulting pairing.

One sufficient condition uses the relative radial modulus
\[
 \Omega_j=\sup_{0\le u\le d/j}
                     |F(z,w)-F(z,e^{-u}w)|.
\]
With \(L_n=kn\), \(0<\lambda\le1\),
\[
                 W\le C(\lambda+\Omega_{k\lambda}) .             \tag{RR4}
\]
Sum the terms \(nd<\lambda\) geometrically and on the others
use \(1/(kn)\le d/(k\lambda)\). Thus uniform convergence of
this modulus in measure under the actual laws suffices, by
boundedness. This includes arbitrary concentration at \(d=0\).
The assumption in (Q1) of [Graph variation](2026-12-26-graph-variation.md)
implies the uniform modulus condition. The latter can also
hold with no common bound in (Q1) for any fixed number of
graphs. For example take \(F=(1/2,w^q/(2\log(q+2)))\) for
integers \(q\ge1\). The tail in \(q\) has small amplitude
and each initial finite segment is uniformly continuous.
At a fixed \(z\) a bounded number of centers cannot approach
all \(w\) on the circle, where the derivative norm grows
like \(q/\log q\). For the second type use
\(|1-wp|=|\bar w-p|\) on the circle. Radial limits in \(w\)
give the same obstruction to the interior derivative bound.
The example has an elementary inverse.

If unit tests \(x\in\mathcal H_\sigma\) satisfy
\(\|M_F^* x\|\to0\), let \(\mu=|x|^2\sigma\).
Integrating (RR1) against \(\mu\) yields, for every fixed
\(b\) and \(k\),
\[
       \liminf\ \inf_{\text{lists and schedules}}
                         \int W\,d\mu\ge 1/C_b .                \tag{RR5}
\]
Indeed \(|\int FJ\,d\mu|\le\|J\|_\infty\|M_F^*x\|\).
The same conclusion holds for moving \(k\) provided
\((1+\log(k+2))^\gamma\|M_F^*x\|\to0\).
This imposes relative oscillation at arbitrarily large
fixed multiples of the reciprocal distance scale on every
singular sequence. A positive lower bound on an integral
does not force the full mass to oscillate. Neither (RR3)
for all admissible laws nor any strict endpoint follows.

