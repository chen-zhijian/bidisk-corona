# A graph residual in terms of the slice coefficient

26 December 2026. Approximation and endpoint. Fix \(m,\delta\)
and write \(A=A(\mathbb D^2)\). Use the full class of rows
\(F\) in \(A^{1\times m}\) with \(\delta\le |F|\le1\)
on the closed bidisk. Write \(s=S_z=S_w\), including \(s=0\)
if uniform inversion holds. The power assertion used here is
\(S_{w^N}=s\) for each fixed \(N\), from (11) of
[Moving fibers](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex).
No estimate uniform in \(N\) on the budget is used in this note.

## 1. A family with a bounded column for a high power

Choose \(C_*\) large enough depending only on \(m,\delta\).
Use pairs \((F,h)\), integer \(h\ge1\), satisfying
\[
                FL=z^h,\qquad \|L\|_\infty\le C_*               \tag{GR1}
\]
for some algebra column. This includes all parents polynomial
in \(z\) of degree at most \(h\), by the Bernstein inequality
and [Frequency variation, (V1)](2026-12-26-frequency-variation.md).
More importantly **each fixed parent** qualifies for all
sufficiently large \(h\). Indeed fix any individual algebra
inverse \(J\) of \(F\) by the maximal ideal theorem. Take
a polynomial \(P\) uniformly close to \(F\), with
\(\delta/2\le |P|\le2\). By (V1) get \(P L_0=z^h\) and
\(\|L_0\|_\infty\le C_0=C_0(\delta/2,2,m)\) for
\(h\ge\max(1,\deg_z P)\). Then
\[
              L=L_0+J(P-F)L_0
\]
works, with bound \(C_0+1\) if the approximation was sufficiently
accurate for this \(J\). Increase \(C_*\) to cover both bounds.
The gap on the tested row stays \(\delta\). There is no use
of density of polynomials within the exact closed gap class.

Fix \(0<\eta<1\), write \(t=z^h\), and set
\(I_{h,\eta}=(t-\eta w)A\). This is the ideal of all functions
vanishing on \((z,w)=(\eta^{1/h}v,v^h)\), \(|v|\le1\).
Indeed for each fixed \(w\) the roots in \(z\) are inside
the unit disk, simple unless \(w=0\). At \(w=0\), vanishing
to order \(h\) follows by substituting \(w=z^h/\eta\) near
zero. Thus the quotient is disk analytic in \(z\) for each
\(w\). On \(|z|=1\) division is continuous for all \(|w|\le1\)
and analytic in \(w\) inside. The Cauchy integral in \(z\)
and the maximum principle give the required algebra quotient.

With (GR1) imposed define
\[
 s_\eta=\lim_{K\to\infty}\sup_{(F,h)}
  \inf_{\|G\|_\infty\le K,\ 1-FG\in I_{h,\eta}}\|1-FG\|_\infty .
\]
Then
\[
                         \boxed{\ s_\eta=s/\eta.\ }             \tag{GR2}
\]
This concerns the norm of the **residual**, with the budget
taken to infinity. It differs from the graph inverse norm
\(L(\eta)\) of [Disk lift](2026-12-26-disk-lift-on-a-scaled-power-graph.md),
where all \(h\) are allowed.

## 2. The uniform upper bound

Fix \(N\ge1,\ \epsilon>0\). Choose \(G_0\) of common budget
depending on \(N,\epsilon,m,\delta\) such that
\(R=1-FG_0=w^N A_0\), \(\|R\|_\infty\le s+\epsilon\).
On the torus put \(u=t/w\), and form
\[
    \Phi=R(1-u/\eta)\sum_{j=0}^{N-1}(\eta u)^j .
\]
This is an algebra function because no power of \(u\) exceeds
\(N\). It belongs to \(I_{h,\eta}\), and \(\Phi=R+tQ\)
with \(Q\in A\). On the torus
\[
  \left|\frac{1-u/\eta}{1-\eta u}\right|=\eta^{-1},\qquad
  \|\Phi\|_\infty\le(s+\epsilon)(1+\eta^N)/\eta,\qquad
  \|Q\|_\infty\le\|\Phi\|_\infty+\|R\|_\infty .
\]
Now \(1-\Phi=F(G_0-LQ)\). This is a common budget independent
of the row and \(h\). First take the budget limit, then
\(\epsilon\downarrow0,\ N\to\infty\). This proves \(s_\eta\le s/\eta\).

## 3. Recovering the full slice with the original gap

Choose \(M>s_\eta\), with a common budget \(K\) giving graph
residuals of norm at most \(M\). For each fixed \(F\), let \(h\)
go to infinity in (GR1). Pass to a locally uniformly convergent
subsequence of the columns with limit \(G\) of norm at most
\(K\). For every fixed \(|w|<1\) the residual \(R_h\) is
divisible in the disk by the finite Blaschke product
\((z^h-\eta w)/(1-\eta\bar w z^h)\). Hence
\[
      |R_h(z,w)|\le M
        \left|\frac{z^h-\eta w}{1-\eta\bar w z^h}\right|,
      \qquad |1-FG|(z,w)\le M\eta |w| .
\]
For \(0<r<1\) dilate \(G\) in both variables and then add
\(J(z,w)(1-F(z,0)G(rz,0))\). The correction gives the exact
\(w=0\) constraint. Its norm tends to zero for each fixed
row, since \(F\) is uniformly continuous on the closed bidisk
and the bound on \(G\) is \(K\). The residual of the dilated
column before correction has norm at most \(M\eta+o(1)\)
by the same continuity. For each fixed positive slack the
resulting budget is common although \(r\) can depend on the
row. This proves \(s\le\eta M\), giving (GR2).
In particular the lower estimate still works if the allowed
set of exponents is any unbounded subset of the positive integers.

## 4. Any family of ideals, including the graph ideals

Let \(\mathscr C\) be a nonempty collection of pairs \((F,I)\),
where \(F\) is as above and \(I\) is a proper closed ideal of
\(A\). Let \(S_{\mathscr C}\) use the definition of \(s_\eta\)
with these pairs and ideals. Let \(B_{\mathscr C}\) be
\[
    \lim_{K\to\infty}\sup_{(F,I),\ \nu\in\mathcal P_I}
            b_K(F,\nu),\qquad
    \mathcal P_I=\{\nu\text{ a torus probability}:
                           \int I\,d\nu=0\}.
\]
Here \(b_K\) uses the quadratic column budget \(K\), without
any ideal constraint on the residual. For each probability
\(\sigma\) write \(\mathcal H_\sigma=\overline A^{L^2(\sigma)}\)
and let \(P_I\) denote projection onto
\(\overline I^{L^2(\sigma)}\). Under failure of a uniform
inverse on this collection,
\[
 \begin{split}
   1/S_{\mathscr C}
      &=\inf\liminf\|P_I x\|,\qquad
     B_{\mathscr C}=\sup\limsup\|(1-P_I)x\|,\\
   B_{\mathscr C}^2&=1-S_{\mathscr C}^{-2}.                     \tag{GR3}
 \end{split}
\]
Allow \(S_{\mathscr C}=+\infty\). The sequences on the first
line vary \((F,I),\sigma\) and unit \(x\in\mathcal H_\sigma\)
with \(\|M_F^*x\|\to0\). If uniform inversion holds both
coefficients are zero.

To prove this, adapt [098, §2] with the subspace projection.
The singular sequences exist under failure by its usual
separation argument, also reproduced below with no ideal term.
For \(R=1-FG\in I\) we have
\(\|M_R^*x\|\le\|R\|_\infty\|P_Ix\|\) since \(M_R\)
maps into the closed subspace. Thus \(S_{\mathscr C}\)
is at least the reciprocal of the infimum. Conversely,
whenever \(a>0\) times that infimum exceeds one there is
a common \(L>0\) with
\[
                 I_{\mathcal H_\sigma}\le
                 L^2 M_F M_F^*+a^2 P_I .
\]
Otherwise use \(L=j\) and violating unit vectors. The row
operator with entries \(L M_F\) and \(a\) times inclusion
of the subspace has a right inverse of norm at most one,
by applying its adjoint times the inverse of the displayed
right hand side. Apply to \(1\) to solve \(FG+R=1\)
with \(R\in\overline I\),
\(\|G\|_2^2/L^2+\|R\|_2^2/a^2\le1\).
Approximate in the two closures by algebra columns and members
of \(I\), correcting any error by a fixed individual inverse
of \(F\). Thus for each \(\sigma\) the infimum of the integral
of \(|G|^2/L^2+|R|^2/a^2\) over the exact algebra solutions
is at most one. The continuous real majorants of these
integrands form a convex set. If for any \(\epsilon>0\)
it missed the open convex set of functions strictly below
\(1+\epsilon\), separation and upward closure would give
a probability contradicting this infimum. We obtain common
uniform bounds \(L\sqrt{1+\epsilon},a\sqrt{1+\epsilon}\)
and the first equality follows. Omitting the subspace and
the residual gives the asserted existence of singular
sequences in case of failure.

For the quadratic coefficient put \(v=(1-P_I)x\).
If \(v\ne0\), then \(\nu=|v|^2\sigma/\|v\|^2\)
belongs to \(\mathcal P_I\) since \(Iv\subset\overline I\).
Multiply every competitor for \(\nu\) by \(v/\|v\|\)
and pair its residual with \(x\). This gives
\(b_K(F,\nu)\ge\|v\|-K\|M_F^*x\|\).
For the reverse inequality use Hilbert space separation
of \(1\) from the image of the ball of radius \(K\) under
\(M_F\) in \(\mathcal H_\nu\). The distance equals
\[
       \sup_{\|y\|\le1}
           \big(\Re\langle1,y\rangle-K\|M_F^*y\|\big).
\]
Density and rescaling give the same distance for algebra
columns. Since \(1\perp I\) for this measure, the first
term is bounded by \(\|(1-P_I)y\|\). When the limiting
distance is positive, select almost worst pairs and laws,
and unit vectors by homogeneity, as \(K\to\infty\).
They are singular sequences, as required. A zero limiting
distance needs no reverse argument. The last equality of
(GR3) follows by orthogonality.

## 5. Weighted meaning of the graph computation

Let \(b_\eta\) denote the quadratic coefficient for
(GR1) and \(\nu\in\mathcal P_{I_{h,\eta}}\).
The pairs include all rows, hence failure is the same as
for the full class. Under failure,
\[
 \boxed{\quad b_\eta^2=1-\eta^2/s^2
             =1-\eta^2+\eta^2 B_z^2.\quad}                     \tag{GR4}
\]
In particular the graph error has a strictly positive
baseline \(\sqrt{1-\eta^2}\) even if \(s=1\).
An upper bound by that number for a single fixed \(\eta\)
gives the non-strict endpoint. A strictly smaller upper
bound gives the full uniform inverse. Uniform inversion
itself gives \(b_\eta=0\), outside the failure formula.
The limit as \(\eta\uparrow1\) is \(B_z\) in both cases,
after taking the budget limit at each fixed \(\eta\).
No uniform estimate in \(\eta\) on any of these budgets
has been inferred.
