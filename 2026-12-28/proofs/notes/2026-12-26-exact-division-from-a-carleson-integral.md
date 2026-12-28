# Exact division from a Carleson integral

26 December 2026. Both tracks. Keep the parent
\(F\in A^{1\times m}\), \(A=A(\mathbb D^2)\), with
\(\delta\le |F|\le1\) on the closed bidisk. The results up
to the last paragraph do not require \(S_z\le1\).
All disk areas below are normalized by \(\pi\).

## 1. A sufficient condition for an exact identity

Take \(q,f\in A\) of norm at most one. Write
\(q_*(z)=\min_{|w|\le1}|q(z,w)|\) and
\(f^*(z)=\max_{|w|\le1}|f(z,w)|\). For some \(0<r<1\)
assume \(q_*\ge r\) on the unit circle and set
\[
  d\mu(z)=\mathbf1_{\{q_*(z)<r\}}\,
                     \frac{f^*(z)}{1-|z|}\,dA(z),
  \qquad M=\sup_I \mu(S_I)/|I|<\infty .                         \tag{ECI1}
\]
Here \(I\) ranges over all circle arcs of normalized length
\(|I|\), including the whole circle, and \(S_I\) has angular
base \(I\) and radial depth \(|I|\). Then
\[
       f=FG+qL,\qquad G,L\text{ in the algebra},\qquad
       \|G\|_\infty+\|L\|_\infty\le C_{m,\delta,r}(1+M).         \tag{ECI2}
\]

First choose a smooth column \(V\) in \(z\) with values in
the disk algebra in \(w\), satisfying
\[
       F V=1,\qquad |V|+(1-|z|)|\bar\partial_z V|\le C_{m,\delta}.
\]
At each \(z_0\) use the disk corona theorem and dilation with
correction to choose a disk algebra inverse. Divide that column
by its product with \(F(z,\cdot)\) on
\(|z-z_0|\le c(1-|z_0|)\), where the product has modulus at
least \(1/2\) by Cauchy's estimate, for sufficiently small
fixed \(c\). Patch using a smooth partition of unity on
these disks with bounded overlap and derivatives
\(O(1/(1-|z|))\). Such a partition follows by subdividing
the annuli \(2^{-j-1}<1-|z|\le2^{-j}\) into squares of
side comparable to \(c 2^{-j}/20\), using enlarged smooth
cutoffs and dividing by their sum. Use any fixed regular
cover for the central subdisk.

Choose a smooth \(0\le\chi(z)\le1\) equal to one on
\(q_*\le r/3\), supported in \(q_*<2r/3\), with
\(|\bar\partial\chi|\le C_r/(1-|z|)\). Use the same
partition with sufficiently small \(c\), adding the
functions whose centers have \(q_*<r/2\). Cauchy's estimate
controls the oscillation uniformly also after taking the
minimum. This support is compact in the disk. Put
\[
  D=(F,q),\quad Y=f(\chi V,(1-\chi)/q)^{\mathsf T},
      \quad W=(V,0)^{\mathsf T}.
\]
Here the tuples in the last two expressions denote stacked
columns and the last entry of \(Y\) is zero in a neighborhood
of every zero of \(q\). We have \(D Y=f,\ D W=1\).
The skew matrix
\[
      \Omega=(\bar\partial Y) W^{\mathsf T}
                     - W(\bar\partial Y)^{\mathsf T}
\]
satisfies \(\Omega D^{\mathsf T}=\bar\partial Y\);
its norm in the \(w\)-disk algebra is bounded by
\(C_{m,\delta,r}\,d\mu/dA\). It has compact support in \(z\).

Here is the boundary estimate for a skew solution of
\(\bar\partial U=\Omega\), to specify all vector norms.
Use the following form of the exponential Cauchy kernel:
\[
 \begin{split}
 B_u(z)&=(1+\bar u z)/(1-\bar u z),\quad d\nu=d\mu/(1+M),\\
 K(z,\xi)&=\frac1{z-\xi}
       \left(\frac{1-|\xi|^2}{1-\bar\xi z}\right)^2
       \exp\!\int_{|u|\ge|\xi|}
                   ( B_u(\xi)-B_u(z))\,d\nu(u),\\
 U(z)&=\int K(z,\xi)\Omega(\xi)\,dA(\xi).                       \tag{ECI3}
 \end{split}
\]
One may restrict \(\nu\) to a compact concentric disk covering
the support of \(\Omega\). The analytic factor at \(z=\xi\)
is one. The Cauchy fundamental solution with our normalized
area gives the equation in distributions. The integral is
continuous up to the boundary, with values in the disk
algebra, by local integrability of \(1/|z-\xi|\) and compact
support. The positive real part in the exponent has integral
bounded by an absolute constant. In fact on \(|u|\ge|\xi|\)
the numerator \(1-|u\xi|^2\) of \(\Re B_u(\xi)\) is at
most \(4(1-|\xi|)\). Sum the Carleson box estimates on
successive doubled arcs about the direction of \(\xi\),
starting at depth \(1-|\xi|\), using the denominator
\(|1-\bar u\xi|^2\). The central case is bounded by total
mass. On \(|z|=1\) the absolute value of the prefactor is
at most \(2\Re B_\xi(z)\). Thus, for fixed such \(z\), use
\(d\lambda(u)=\Re B_u(z)\,d\nu(u)\) to bound
\[
  \|U(z)\|\le C(1+M)
     \int \exp(-\lambda\{|u|\ge|\xi|\})\,d\lambda(\xi)
                      \le C(1+M).
\]
The last estimate integrates the exponential against its
radial tail distribution, which is continuous here.
The column \(Y-U D^{\mathsf T}\) is analytic in \(z\)
by the equation and in \(w\) by construction. It belongs
to the bidisk algebra, solves the identity by skew symmetry,
and has the asserted bound by the maximum principle.
This proves (ECI2).

## 2. A geometric test allowing arbitrary multiplicities

Let \(b\) range over nonconstant finite Blaschke products
with the following uniform restriction. After **any** disk
automorphism is applied to the zeros, there is an angular
interval of normalized length at least \(\eta>0\) missing
all transformed zeros of modulus at least \(r_0<1\). This
is the angular condition of
[Uniform levels, §4](2026-12-26-uniform-division-on-moving-levels.md).
It includes arbitrary zeros within a fixed hyperbolic
distance of the hyperbolic convex hull of a uniformly
porous set. The multiplicities are immaterial.

For \(D\ge n\ge1\) the Carleson constant in (ECI1) for
\(q=b^D,\ f=b^n,\ r=1/2\) satisfies
\[
             M\le C_{\eta,r_0}(1+\log(D/n)).                   \tag{ECI4}
\]
We give the details to cover moving degrees and centers.
On every arc \(I\), of normalized length \(l\), a subarc
\(J\subset I\) of length at least \(c_0 l\) has the property
\[
       -\log |b((1-t)\zeta)|\asymp
                  (t/l)\,A_I,\quad
          \zeta\in J,\quad 0<t\le c_1 l,                       \tag{ECI5}
\]
where \(A_I>0\), and all constants except \(A_I\) depend
only on \(\eta,r_0\). Indeed move the point of depth
\(\epsilon l\) below the midpoint of \(I\) to zero by
\(\phi\), with \(\epsilon\) small compared to \(\eta\).
The complement of \(I\) has image of length \(O(\epsilon)\)
by the integral of the Poisson kernel. Inside the empty
angular interval for the transformed zeros take a fixed-size
subinterval in \(\phi(I)\) with a fixed positive margin
from the two ends of the empty interval. Its inverse image
has length at least \(c_0 l\) by the derivative bound
\(2/(\epsilon l)\). The same derivative bound in the disk
keeps \(\phi((1-t)\zeta)\) a fixed positive Euclidean
distance from every transformed zero \(\alpha\), for small
enough \(c_1\), including those of modulus below \(r_0\).
For \(v=\phi((1-t)\zeta)\) one has
\(1-|v|^2\asymp t/l\) by the automorphism formula, since
the direction lies in \(I\). Now
\[
       -\log\rho(v,\alpha)\asymp1-\rho(v,\alpha)^2
                   \asymp(t/l)(1-|\alpha|^2).
\]
Sum with multiplicity, taking \(A_I=\sum(1-|\alpha|^2)\).

For clarity about the packing step, on each dyadic
descendant \(K\) of \(I\), including \(I\), let \(a_K\)
be the supremum of
\(|b|^n\mathbf1_{\{|b|^D<1/2\}}\) in its region of depths
\((|K|/2,|K|]\) above \(K\). Each \(a_K\le1\).
For rays in the middle half of \(J\), all sufficiently
deep such regions along the ray are over \(J\) and in
the depth range of (ECI5). Only a fixed number precede
them. The latter regions have
\[
        a_K\le e^{-c n A_I |K|/l}
                  \mathbf1_{\{D A_I |K|/l\ge c'\}} .
\]
The geometric scales with \(n A_I |K|/l\ge1\) give a
summable exponential tail. The remaining possible scales
number \(O(1+\log(D/n))\). Thus on a fixed positive
fraction of every arc the sum of the nonnegative \(a_K\)
along the ray is bounded by \(B=C(1+\log(D/n))\).
Stop at the first partial sum exceeding \(B\). The stopped
arcs have total length at most \((1-c_0/2)|I|\), and the
overshoot is at most one. Iterate from their children,
using the same assertion on each new arc. The integral
of the ray sums is at most \(2(B+1)|I|/c_0\). Each region
contributes at most a constant times \(a_K |K|\) to
\(\mu\). This proves (ECI4) on arbitrary arcs.

## 3. Power transfer

In particular (MDA3) of
[Moving monomial actions](2026-12-26-moving-monomial-actions-and-delayed-slices.md)
holds **unconditionally** for \(p=b(z)\) or \(b(w)\) in
this geometric family. It passes to any fixed number of
products with independent powers by multiplying the
identities. For all these \(p\) there are constants
\(C<\infty,\ 0<\gamma<1\) with
\[
  p^n=F G+p^D H,\quad \|H\|_\infty\le C,\quad
  \|G\|_\infty\le C(1+\log(D/n))^\gamma,\quad D\ge n\ge1 .       \tag{ECI6}
\]

Here is a short proof from (MDA3) alone. Write
\(P_a=p^a H_a,\ p^a(1-P_a)=F G_a\) with uniform budgets.
For \(a\le b\), \(P_b(1-P_a)\) has a bounded lift through
\(F\), using \(p^{b-a} H_b G_a\). For \(a\le b\le2a\),
multiply \(p^a=F G_a+p^{2a}H_a\) by \(H_a(1-P_b)\)
to get a bounded lift of \(P_a(1-P_b)\), hence one for
\(P_a-P_b\). For \(a\le b\le c\) take lifts \(J_{ab}\)
and \(J_{bc}\) of the two consecutive differences. Put
\(v=\lambda(2P_b-1)\) with small fixed \(\lambda>0\).
The column
\[
           \frac{(1-v)J_{ab}+(1+v)J_{bc}}{1+\lambda}
\]
lifts \(P_a-P_c\) up to a scalar with a uniformly bounded
lift. Indeed, multiplying the discrepancy by \(1+\lambda\)
gives \(2\lambda[P_b(P_a-P_b)+(1-P_b)(P_b-P_c)]\),
a sum of differences of the bounded cases above.
The norm multiplier on the larger input is at most
\(q_0=2\sqrt{1+\lambda^2(2\sup\|P_b\|+1)^2}/(1+\lambda)<2\).
Take \(\lambda\) small so \(q_0>1\). Balance the recursion
by the number of intervals of \(n,2n,4n,\ldots,D\), using
\(D\) as the last point without overshooting. This gives
exponent \(\log_2 q_0\). Finish with
\(G=G_n+p^n J_{nD},\ H=p^n H_D\).

Finally suppose \(S_z\le1\). Then (UL5) for the above
products in one disk input follows from the angular
condition for each such input **before** multiplication.
Use (RIT3) of
[Recursive inner tests](2026-12-26-recursive-inner-tests-and-an-exactness-obstruction.md)
on each input and then multiply, giving (MDA1) for the
combined product. With (MDA3) this gives exact (MDA2)
at all levels. In (ECI6) one can take
\(\|H\|_\infty\le1+\varepsilon\) and **any** \(\gamma>0\),
with \(C\) depending also on both parameters. Indeed take
the \(P_a\) above from exact (MDA2) at level zero, with
slack small enough for (16) in
[Moving fibers](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex).
Use (17)–(18) there on the same positive-index chain.
Every exact lift and all bounds required by that recursion
were checked above. No claim is made for \(n=0\) with this
family. A large power at the origin already explains why
that change would be consequential.
