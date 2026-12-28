# A common product for moving graph values

26 December 2026. Both tracks. This gives a degree-independent gain
in (CM1) of [Several graphs](2026-12-26-strict-loss-for-crossing-several-moving-graphs.md).
We use (DG1) and the array argument in (DG8) of
[Degree-independent gap](2026-12-26-a-degree-independent-gap-after-the-budget-limit.md).
The first variable factor is still a one-variable Blaschke product.

Take \(A=A(\mathbb D^2)\), \(\delta\le|F|\le1\) on the
closed bidisk, row length \(m\). For \(D,b\ge1\) use
\[
       I=p(z)A,\qquad
       J=\overline{\prod_{i=1}^b(w-a_i(z))\,A},\qquad L=pJ
\]
with \(1\le\deg p\le D\) and arbitrary disk algebra contractions
\(a_i\). Write \(S_{D;b}^{\rm gr}, B_{D;b}^{\rm gr}\) for the
uniform residual and quadratic coefficients of this class
as in [Graph residual](2026-12-26-graph-residual-and-slice-coefficient.md).
Suppose \(s=S_z>1,\ r=1/s\). Define \(t_0>0\) by (DG11) at
level one, and set
\[
  C=\frac{2(1+2r)}{1-r},\quad A_0=r(1+r)(C+2),\qquad
  t_*=\frac{t_0}{\sqrt{1+(A_0^2+2rA_0)/r^4}} .
\]
Then
\[
 \boxed{\quad s\le\sup_{D,b}S_{D;b}^{\rm gr}
       \le s^2/\sqrt{1+t_*^2}<s^2,\qquad
       \sup_{D,b}(B_{D;b}^{\rm gr})^2\le1-r^4(1+t_*^2).\quad}   \tag{GP1}
\]
Both suprema are taken **after** the individual budget limits.
In particular, this permits arbitrary changes in the graph maps
at each budget, with the count fixed. The bound stays at the
original gap and row length.

## 1. A common change in the second coordinate

Use arbitrary singular unit sequences \(x\) in the analytic
closures \(\mathcal H=\overline A^{L^2(\sigma)}\) of torus
probabilities, so \(\|M_F^*x\|\to0\). All projections onto
ideals below refer to their Hilbert closures. Put \(Q=1-P\)
with subscripts, \(T=M_p^*,\ e=Q_I x,\ y=Tx\). Pass to limits
\[
   \|y\|\to\alpha,\quad \|P_J x\|\to\beta,\quad
   \|P_L x\|=\|P_J y\|\to\gamma,\quad
                  t=\sqrt{\gamma^2/r^4-1}.
\]
As in (CL6) of [Crossing a graph](2026-12-26-strict-loss-bound-for-crossing-a-graph.md),
\(\alpha,\beta\ge r,\ \max(\alpha,\beta)\le\gamma/r\).
The cost input is (SGR1) of
[Unions of graphs](2026-12-26-sharp-cost-on-unions-of-graphs.md).
Identically unimodular graphs can be deleted as in the first
section of [Several graphs](2026-12-26-strict-loss-for-crossing-several-moving-graphs.md),
since their atoms have vanishing singular mass and are reducing.
If all are deleted then \(\gamma\ge r\), which suffices by
\(t_*\le t_0\le\sqrt{r^{-2}-1}\) from (DG1). Pass to a
subsequence with fixed positive remaining count, again called \(b\).

For any finite family of rational disk packets \(\psi_j(w)\)
with \(\sum|\psi_j|^2=1\) on the circle and a common bounded-degree
Blaschke completion \(q'\bar\psi_j\in A(\mathbb D)\),
\[
   \limsup\left(\sum_j\|\psi_j e-Q_I\psi_j x\|^2\right)^{1/2}
                                                 \le (1+r)t .    \tag{GP2}
\]
To check the use of (DG8) for this \(J\), choose
\(K'=q' B\in q' J\) Schur with \(M_{K'}^* x=rx+o(1)\),
using (SGR1) with the extra constant graphs of \(q'\) and
a sufficiently slowly increasing budget. Multiplication by
\(q'\) is isometric in the algebra, hence \(B\in J\) is Schur.
For \(f=M_B^* x/r\) we have \(M_{q'}^* f=x+o(1)\),
\(\|f\|\le\|P_Jx\|/r,\ \|Tf\|\le\|P_Jy\|/r\).
Consequently \(\limsup\|f-q'x\|\le t,\ \limsup\|Tf-q'y\|\le rt\).
Apply the column of adjoints of \(q'\bar\psi_j\), contractive
by the squared partition. Their action on \(q'x,q'y\)
gives exactly \(\psi_j x,\psi_j y\). Commutation with \(T\)
gives (GP2) since \(Q_I=1-M_pT\).

Write \(\lambda_k\) for the zeros of \(p\), with multiplicity.
Form the single finite Blaschke product
\[
 q(w)=\prod_{i,k}
  \frac{w-a_i(\lambda_k)}{1-\overline{a_i(\lambda_k)}w},
         \qquad c_i(z)=q(a_i(z)).
\]
All the centers are interior by the deletion above. Then
\[
                     c_i\in p A(\mathbb D)
                           \quad(1\le i\le b).                  \tag{GP3}
\]
Indeed every zero of \(p\) appears to at least its multiplicity
after composition, also when some centers coincide. There is
no separation hypothesis. Identically zero compositions qualify
as well.

## 2. A contraction with small error on the first defect

For every \(\varepsilon>0\) choose a Schur polynomial \(R\)
of degree \(n\ge1\) with \(R(1)=0,\ R(0)>0\) and
\(2(1-R(0)^b)\le\varepsilon^2\). One choice is
\[
        R(t)=\frac{1+\rho}{2(1+\rho^n)}(1-t)
                          \sum_{l=0}^{n-1}(\rho t)^l .
\]
Use \(\|(1-t)/(1-\rho t)\|_\infty=2/(1+\rho)\),
choose \(0<\rho<1\) close to one and then \(n\) large.
On \(\mathbb T^2\) set
\[
  \Theta_\xi(z)=\prod_{i=1}^b R(c_i(z)/\xi),\quad |\xi|=1,
  \qquad \Theta(z,w)=\Theta_{q(w)}(z),\quad h=1-\Theta,\quad N=bn .
\]
Thus \(\|h\|_\infty\le2,\ q^N\Theta\in J\) with norm at
most one. Indeed each factor after clearing its denominator
is divisible by \(q(w)-q(a_i(z))\), itself a multiple of
\(w-a_i(z)\) by rational division. Only the cleared product
has to be analytic in both variables.

For every \(g\in Q_I\mathcal H\) and every \(\xi\in\mathbb T\)
we have the exact identity and estimate
\[
 \langle \Theta_\xi g,g\rangle=R(0)^b\|g\|^2,\qquad
               \|(1-\Theta_\xi)g\|\le\varepsilon\|g\| .        \tag{GP4}
\]
This follows because \(\Theta_\xi-R(0)^b\in I\) by (GP3)
and the multiplier is a contraction.

Use the finite packets
\(\psi_\xi(w)=M^{-1}\sum_{j=0}^{M-1}(\bar\xi q(w))^j\),
\(\xi^M=1\). They satisfy (GP2) with \(q'=q^{M-1}\).
For our fixed polynomial and count choose \(M\) so large that
\[
   \sup_{z,w}\sum_{\xi^M=1}|\psi_\xi(w)|^2
                 |\Theta(z,w)-\Theta_\xi(z)|^2\le\varepsilon^2
\]
on the torus. This follows from the uniform derivative in the
circle variable for fixed \(R,b\) and the geometric sum,
independently of the varying \(q,c_i\). The array norm of
\((h\psi_\xi e)_\xi\) is \(\|h e\|\). Replace the multiplier
by \(1-\Theta_\xi\) at cost at most \(\varepsilon\), then
replace \(\psi_\xi e\) by \(Q_I\psi_\xi x\) at limiting
cost at most \(2(1+r)t\). By (GP4) the result has norm
at most \(\varepsilon\). Thus
\[
                 \limsup\|h e\|\le 2(1+r)t+2\varepsilon .       \tag{GP5}
\]

## 3. Comparison with the product of two disk factors

Use the Schur function \(H=p A_1\) of (CL5). By (CL7),
\(\limsup\|e-(1-rH)x\|\le rt,\ \limsup\|y-rA_1x\|\le rt\).
Since \(|1-rH|\ge1-r\), (GP5) gives
\[
  \limsup\|h x\|\le Ct+2\varepsilon/(1-r),\qquad
  \limsup\|h y\|\le r(C+2)t+2r\varepsilon/(1-r).                \tag{GP6}
\]
Let \(P'\) project onto \(q^N\mathcal H\). For every
\(v\in\mathcal H\),
\[
                   \|P'v\|\le\|P_J v\|+\|h v\| .
\]
Indeed pair with \(q^N f\) for unit \(f\) and split it as
\(q^N\Theta f+q^N h f\). The first summand lies in the
Hilbert closure of \(J\) and has norm at most one. Move the
physical multiplier \(h\) to the other side in the second.

Choose another Schur residual \(K''\in q^N J\) by (SGR1)
with \(M_{K''}^*y=ry+o(1)\) by commutation. Set \(g=rK''y\).
This vector is in **both** projection ranges and
\[
  \limsup\|P_J y-g\|^2\le\gamma^2-r^2\alpha^2\le r^2t^2.
\]
Use the preceding comparison on \(v=y-g\), with
\(\|h v\|\le(1+r)\|h y\|\). The common vector cancels
in the difference of the two squared norms. Thus with
\(D_\varepsilon=A_0 t+2r(1+r)\varepsilon/(1-r)\),
\[
 \begin{split}
  \limsup\|P'y\|^2-\gamma^2
   &=\limsup\big(\|P'(y-g)\|^2-\|P_J(y-g)\|^2\big)\\
   &\le 2rtD_\varepsilon+D_\varepsilon^2 .                     \tag{GP7}
 \end{split}
\]
Now \(\|P'y\|=\|P_{pq^N A}x\|\), so its lower limit squared
is at least \(r^4(1+t_0^2)\) by (DG1). For fixed
\(D,b,\varepsilon\) all degrees used here are bounded before
taking any budget limits. We may therefore decrease
\(\varepsilon\) to zero in this **numerical** inequality,
using the same \(t_0\) for each exponent. This proves
\(r^4 t_0^2\le(r^4+2r A_0+A_0^2)t^2\), hence \(t\ge t_*\).
Apply (GR3) and use the instance \(zw A\subset z A\) for
the lower bound in (GP1).

For \(s=1\), inclusion and multiplication of residuals give
one for the limiting supremum. Under uniform inversion all
these limiting coefficients vanish. This argument still gives
no strictness at the endpoint and no uniform budget over all
graph counts or degrees.
