# A sharp coefficient for delayed division on moving root graphs

26 December 2026. Both tracks. Use (11) of
[Moving fibers](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex)
and the matrix estimate [021, Theorem A](../../output/pdf/bidisk-corona-2026-12-24/notes/021-matrix-inverses-on-branched-covers.tex).
This result is unconditional on either endpoint. It concerns
the original parent \(F\in A^{1\times m},\ \delta\le|F|\le1\)
on the closed bidisk, and \(s=S_z\). Put \(A=A(\mathbb D^2)\).
Fix \(b\ge1,\ c>0,\ L\ge0\) with \(b,L\) integers. Let
\(d_i\ge1\) be arbitrary integers, \(t_i(z)\) disk algebra
contractions, and set
\[
       g=\prod_{i=1}^b (w^{d_i}-t_i(z)),\qquad
       I=\overline{gA},\qquad h\ge c\max_i d_i
\]
with \(h\) an integer. The orders, parameters and collisions
are unrestricted. Then for every \(\epsilon>0\)
\[
 \boxed{\quad w^h(1-Q)=FG,\qquad Q\in w^{Lh}g A,\qquad
   \|Q\|_\infty\le s+\epsilon,\qquad
   \|G\|_\infty\le C_{\epsilon,c,b,L,m,\delta} .\quad}           \tag{RG1}
\]
Here sharp refers to the same upper coefficient \(s\) as for
division of **one** on ordinary graphs. Attainment of this
upper coefficient on power targets when \(s>1\) is not claimed.
There is no bound on the factor remaining after division by
\(g\). In particular no gap or separation of the graph data
is required. The result is about a **power target**. Even
\(t_i=0\) cautions against dropping it.

## 1. A difference with a bounded lift on a full root graph

For a single pair \(d,t\) let \(S_d(v)\) be the shift matrix
of [021], with wrap coefficient \(v\). Use Theorem A there
to obtain a bounded analytic block column \(Y(z)\) solving
\(F(z,S_d(t))Y=I_d\), uniformly in the order and map. The
disk algebra version follows by dilation and correction by
the inverse of the pairing, and a unimodular constant \(t\)
by first taking interior values and a normal family limit.
See also [Branched variation, Section 3](2026-12-26-branched-variation.md).
No commutation of \(Y\) with the shift is used.

For a scalar matrix \(X\), or entrywise for a block column,
write
\[
      T_d X=\frac1d\sum_{0\le j,k<d} w^{d+j-k} X_{jk}.
\]
This has norm at most the matrix norm on the circle by the
two unit Fourier vectors, also for block columns. It maps
\(I_d\) to \(w^d\). The contraction calculus for
\(S_d(v)\) follows by unitary diagonalization on \(|v|=1\)
and the maximum principle. Thus
\[
              H(z,w,v)=T_d\big(F(z,S_d(v))Y(z)\big)
\]
is in the tridisk algebra with a common bound. At \(v=t\)
its value is \(w^d\). At \(v=w^d\) the row
\((1,w,\ldots,w^{d-1})\) is a left eigenrow of \(S_d(v)\)
with eigenvalue \(w\). Consequently
\[
        D^i=w^{d_i}-F U_i
           = H_i(z,w,t_i(z))-H_i(z,w,w^{d_i}),\qquad
                   U_i=T_{d_i}Y_i .                             \tag{RG2}
\]
This is a bounded analytic **difference**, not just the
vanishing of a function on the set of roots. In particular
\(D^i\in\overline{(w^{d_i}-t_i)A}\) by polynomial approximation
in \(v\), with multiplicities included. Put
\(D_*=\prod_i D^i\in I,\ p=\sum_i d_i\); then
\[
                w^p=F U+D_*,\qquad
                \|U\|_\infty+\|D_*\|_\infty\le C_b              \tag{RG3}
\]
by the product difference identity.

## 2. Different orders and one angular decomposition

Let \(D\) be the least dyadic integer at least
\(\max(h,\max_i d_i)\), \(D_i\) the least dyadic integer
at least \(d_i\), and \(\alpha_i=D/D_i\). Thus
\(D/2<\alpha_i d_i\le D,\ D/h\le2\max(1,1/c)\).
On the torus write
\[
      v_i=t_i/w^{d_i},\qquad
      d=\min(1,\min_i\alpha_i|1-v_i|).
\]
Indices \(n,k,l\) below are dyadic starting at one.
Apply (AS1) of [Angular sum](2026-12-26-angular-sum-on-any-analytic-graph.md)
to (RG2) in its last variable, evaluating at \(w^{d_i},t_i\).
For each factor, group the initial block and all blocks
\(k\le\alpha_i\) as \(n=1\), then use \(k=\alpha_i n\)
for \(n\ge2\). The first group is bounded by
\(C\min(1,\alpha_i |1-v_i|)\) by geometric summation.
The later groups are bounded by \(C h_0(n\alpha_i|1-v_i|)\)
where \(h_0(x)=\min(x,1/x),\ h_0(0)=0\), and are divisible
by \(w^{d_i\alpha_i n}\). Form products grouped by largest
\(n\). As in (SGR4) of [Graph unions](2026-12-26-sharp-cost-on-unions-of-graphs.md)
we have, to arbitrary prescribed uniform accuracy, finite sums
\[
     D_*\simeq\sum_n D_n,\qquad |D_n|\le C_b h_0(nd),\qquad
                   D_n\in w^{nD/2}A\quad(n\ge2).                \tag{RG4}
\]
If the cap 1 attains the minimum and \(n=1\) the constant
bound suffices. No divisibility is needed for the first group.

In (SGR2) replace each \(Y_n(v_i)\) by \(Y_{\alpha_i n}(v_i)\)
for \(n\ge1\), retaining zero for the predecessor of \(1\).
Let the new product differences be \(\Theta_n\). Then
\[
 \begin{gathered}
     \sum_n\Theta_n(v)=\mathbf1_{d>0},\qquad
     \sum_n|\Theta_n(v)|\le1+C_b/J,\qquad
                |\Theta_n(v)|\le C_{J,b}h_0(nd),\\
     w^{MnD}\Theta_n(v)\in g A,\qquad M=b\,2^{J-1}.             \tag{RG5}
 \end{gathered}
\]
Indeed grouping the first increments preserves their monotone
real parts and the \(O(1/J)\) total absolute imaginary part.
For decay use the same estimates after the individual
rescaling, and the constant estimate at \(n=1,d=1\).
For the last inclusion the total negative power needed is at
most \(\sum_i 2^{J-1}\alpha_i n d_i\le MnD\).
Factoring out \(1-v_i\) from each polynomial in the difference
reduces its degree by one in that variable, allowing the
\(w^{-d_i}\) in \(1-v_i=(w^{d_i}-t_i)/w^{d_i}\).

## 3. A small absolute error with the sharp norm

Choose \(K>M+L+1\). Use (11) in \(w\) with exponents \(nD\)
and \((K+1)nD\) to get
\[
   q_n\in w^{KnD} A,\quad \|q_n\|_\infty\le s+\xi,\quad
   w^{nD}(1-q_n)=F G_n,\quad \sup_n\|G_n\|_\infty\le C_{K,\xi}.
\]
Take \(q_n=0\) eventually at each row by the individual
high-power lift of [Power chains](2026-12-26-power-chains.md).
The finite sum
\[
       Q_0=\sum_n\Theta_n(v)q_n\in w^{Lh}g A,\qquad
              \|Q_0\|_\infty\le(1+C_b/J)(s+\xi)                 \tag{RG6}
\]
therefore has the required angular and divisibility bounds.

We show that \(w^h(1-Q_0)=FV+E\) with \(\|E\|_\infty\le\eta\)
for any \(\eta>0\) and a common column bound. First (11)
with exponents \(h,p+2D\), followed by (RG3), gives
\[
                     w^h=F X+w^{2D} H D_*
\]
with common bounds because \((p+2D)/h\) is bounded.
In (RG4) take the terms \(B_n=w^{2D} H D_n\). They have
summable pointwise bounds \(C h_0(nd)\) and belong to
\(w^{r_n}A\) with \(r_n=nD/2\) for \(n\ge2,\ r_1=D\).
Choose a large dyadic \(B\), then \(K'>(M+1)B\).
Use (11) at \(r_n,r_n+K'nD\) with slack one for factors
\(p_n'\in w^{K'nD}A\) such that
\(w^{r_n}(1-p_n')\) has a common lift. Replacing the sum
of \(B_n\) by \(\sum_n B_n p_n'\) costs a uniformly bounded
multiple of \(F\), using the pointwise sum.

Exactly as in (SGR5), expand
\[
         (1-Q_0)\sum_n B_n p_n'
                  =\sum_{n,l} B_n p_n'\Theta_l(v)(1-q_l).
\]
The terms with \(l\le B n\) are \(F\) times analytic columns,
since \(K'nD\ge(M+1)lD\), and their pointwise sum of norms
has a common bound. The tail has uniform norm at most
\(C_{J,b,\xi}(1+\log B)/B\), by the two estimates
\(h_0(nd),h_0(ld)\). First choose \(B\) sufficiently large
and take the (RG4) approximation sufficiently accurate for
the desired \(\eta\). The lift budget is finite and common.
This proves the asserted small absolute error.

## 4. Correction respecting the power and product ideal

A small absolute error alone would not solve (RG1). Apply
(11) at \(h,p+(L+2)h\) and then (RG3), obtaining
\[
              w^h=F X_1+w^{2h} H_1,\qquad
                    H_1\in w^{Lh} I
\]
with common bounds. Indeed \(H_1=w^{Lh}H' D_*\) with
\(\|H'\|\le s+1\). Multiply this equation by \(1-Q_0\)
and substitute \(w^h(1-Q_0)=FV+E\) in the last summand:
\[
   w^h(1-Q_0-H_1 E)
          =F\{X_1(1-Q_0)+w^h H_1 V\}.                          \tag{RG7}
\]
Choose \(J\) large, \(\xi\) small, and then \(\eta\) small.
The corrected \(Q=Q_0+H_1 E\) has the required norm with
slack to spare and belongs to \(w^{Lh} I\). Replace it
by a sufficiently accurate member of \(w^{Lh}g A\) at each
individual parent and correct the uniformly small additional
pairing error by an individual inverse of \(F\). The individual
accuracy may be chosen so the column bound increases by at
most one. This proves (RG1).

## 5. Weighted and projection consequences

For each \(\tau>0\) one algebra column \(T\) of common
uniform budget satisfies
\[
   \boxed{\quad
       \sup_{\nu\in\mathcal P_I}
              \|w^h-FT\|_{L^2(\nu)}\le B_z+\tau .\quad}          \tag{RG8}
\]
Here \(\nu\) ranges over torus probabilities annihilating \(I\).
If uniform inversion holds this is immediate. Otherwise \(s\ge1\)
and \(B_z^2=1-s^{-2}\) by the slice formula. Choose \(R>s\)
and (RG1) with \(\|Q\|\le R\). For a polynomial \(P\)
with \(P(1)=1\), \(w^h(1-P(Q))\) has a uniform lift by
factoring \(1-P\) by \(1-v\). Since all positive powers
of \(Q\) have zero integral against \(\nu\), the harmonic
majorant of \(|P|^2\) on the radius-\(R\) disk gives
\[
          \int |P(Q)|^2\,d\nu\le\int_\mathbb T |P(Rv)|^2\,dm(v).
\]
Take \(P(v)=\sum_{j=0}^k R^{-2j}v^j/\sum_{j=0}^k R^{-2j}\).
The bound is \(1/\sum_{j=0}^k R^{-2j}\), tending to
\(1-R^{-2}\). Choose \(R\) close enough to \(s\) and then
\(k\) large. The budget is fixed before the measure.
The argument also applies to the undelayed case (SGR6).

If \(S_z\le1\), let \(x\) be a bounded singular test on any
\(\mathcal H_\sigma,\ \|M_F^*x\|\to0\). Denote by \(R_g\)
the projection onto \(\ker M_g^*\) and by \(E_h^w\)
the projection onto \(w^h\mathcal H_\sigma\). Then
\[
                         \|R_g E_h^w x\|=o(1).                 \tag{RG9}
\]
Choose \(L=1\), and compose \(Q\) of (RG1) with the polynomial
in (16), taking slacks slowly. Then (RG1) still holds,
\(Q\in w^h g A,\ {\rm dist}(Q,[0,1])=o(1)\), and the
column norm times \(\|M_F^*x\|\) tends to zero.
As in (PG2), \(E_h^w M_Q^*x=E_h^w x+o(1)\) and
\(\|M_Q^*x\|\le(1+o(1))\|E_h^w x\|\). Hence
\(E_h^w x=M_Q^*x+o(1)=Qx+o(1)\) by the small imaginary
part. Since \(Qx\in g\mathcal H_\sigma\), (RG9) follows.
For \(w^d=z^l\) this removes both high parts by symmetry,
including the unresolved single phase of (PG5) on their
intersection. It leaves the simultaneous low part.

Finally, if \(1=F U+w^h V\) with common bounds, then
\(1-Q=F\{U(1-Q)+G V\}\) by (RG1). In this case (RG8) holds
with target one and the residual coefficient for the exact
graph condition is at most \(s\). A common lift modulo
\(w^h\) for arbitrary moving \(h\) is not assumed.

A numerical check of the two algebraic identities in (RG2) used
random complex matrix columns and random three-entry rows of degree
\(2d\), \(d=1,2,3,5,17,61\). On five radii including \(0\) and \(1\),
the maximum scalarization error, also checking \(T_d I=w^d\),
was less than \(3\cdot10^{-15}\). This checks the indexing in the
finite identity, not the analytic matrix bound of [021].

