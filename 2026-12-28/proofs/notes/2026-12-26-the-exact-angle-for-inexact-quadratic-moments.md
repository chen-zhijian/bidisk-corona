# The exact angle for inexact quadratic moments

26 December 2026. Approximation. Use an individual algebra
row \(F\) with a right inverse, norm at most one, and any
proper closed ideal \(I\) of the bidisk algebra \(A\). In
particular the parent may have the original length and gap
on the entire closed bidisk. All laws are probabilities on
the distinguished boundary.

## 1. A finite-budget formula

For a law \(\rho\) write \(H_\rho=\overline A^{L^2(\rho)}\),
\(Q_\rho\) for orthogonal projection onto \(\overline I^{L^2(\rho)}\)
in \(H_\rho\), \(P_\rho=1-Q_\rho\), and
\[
 u_\rho=\|P_\rho 1\|^2,\qquad p_\rho=\|M_F^*1\|^2 .
\]
Here \(M_F\) denotes row multiplication on \(H_\rho\).
Use \(0\le r\le1\), and permit
\[
 \mathcal L_{I,r}^{(2)}=
 \{\nu:\ |\int h\,d\nu|\le r\|h\|_{2,\nu}\ \ (h\in I)\}
              =\{\nu:\ \|Q_\nu1\|\le r\}.
\]
This differs from (FNM1) of
[First norm budgets](2026-12-26-first-norm-budgets-and-inexact-moments.md).
At \(r=0\) it is the same exact moment condition.
Put
\[
 \Phi_r(u)=\begin{cases}
  \sqrt{(1-r^2)u}+r\sqrt{1-u},&0\le u\le 1-r^2,\\
  1,&1-r^2\le u\le1 .
 \end{cases}
\]
For every \(K>0\),
\[
 \boxed{\quad
 \sup_{\nu\in\mathcal L_{I,r}^{(2)}} b_K(F,\nu)
          =\max_\rho\big(\Phi_r(u_\rho)-K\sqrt{p_\rho}\big)_+ .
       \quad}                                                  \tag{AQM1}
\]
The budget in \(b_K\) is a second norm budget in the current
law. The maximum on the right is over **all** probabilities.
At \(r=0\) this is (PGI7) of
[Penalties for general ideals](2026-12-26-penalties-for-general-ideals.md).
At \(r=1\) it is the unrestricted formula.

For the upper bound, second norm separation of the image of
the closed ball gives
\[
 b_K(F,\nu)=\sup_{\|y\|=1,\ y\in H_\nu}
             (|\langle1,y\rangle|-K\|M_F^*y\|)_+ .
\]
Indeed one may take the closed ball in the analytic completion
by density and scaling. Take \(\rho=|y|^2\nu\). Multiplication
by \(y\) is an isometry \(H_\rho\to H_\nu\) intertwining the
algebra, with the ideal closure going into the ideal closure.
Consequently
\[
 \|M_F^*y\|_{H_\nu^m}\ge\sqrt{p_\rho},\qquad
             \|P_\nu y\|\le\sqrt{u_\rho}.
\]
The latter follows by subtracting the image of \(Q_\rho1\).
Use Cauchy–Schwarz on the two orthogonal summands of
\(\langle1,y\rangle\). The largest possible upper bound
for \(\|Q_\nu1\|\le r,\ \|P_\nu y\|\le\sqrt{u_\rho}\) is
\(\Phi_r(u_\rho)\), by taking the smallest allowed angle
between the two pairs of component norms. This proves the
upper estimate.

## 2. Realizing the optimal angle

For completeness, the lower bound needs a boundedness property
of the maximizer. The function \(u_\rho\) is concave upper
semicontinuous, by the infimum of \(\int |1-h|^2d\rho\)
over \(h\in I\). The function \(p_\rho\) is convex lower
semicontinuous by the supremum of \(\int(2\Re FG-|G|^2)d\rho\)
over algebra columns. It is bounded below by the reciprocal
squared norm of any individual inverse. Since \(\Phi_r\) is
continuous nondecreasing, there is a maximizing \(\rho\) in
(AQM1). Assume the maximum is positive and write \(u=u_\rho\),
\(p=p_\rho\). If \(u\ge1-r^2\), use \(\nu=\rho,\ y=1\).
Otherwise \(r<1\) and \(u>0\). Indeed, at \(u=0\), mixing a
fraction \(s\downarrow0\) of any exact-moment probability
increases the first term by at least \(c_r\sqrt s-O(s)\),
while the cost increases by at most \(O(s)\). Existence of
such probabilities is recalled in Section 4 of the linked
penalty note.

In the remaining case put
\[
 A_0=\sqrt{(1-r^2)/u},\qquad d=r/\sqrt{1-u},\qquad
    \theta=1-d/A_0>0,\qquad t=(A_0-d)\sqrt p/K .
\]
Here \(2\Phi_r'(u)=A_0-d>0\). For every law \(\rho'\),
compare to \((1-s)\rho+s\rho'\). By monotonicity and the
two convexity directions, the objective at the mixture
is at least its value computed on the linear interpolations
of \(u,p\). Taking the right derivative of the latter at zero
shows that \(\rho\) maximizes \(u_{\rho'}-p_{\rho'}/t\).
This step does not assert joint concavity of the objective.

Write \(\lambda^2=1-u+p/t\). By (PGI3) this equals \(1/C(t)\),
where
\[
                C(t)=\inf_{1-FY\in I}
                      \|\,|1-FY|^2+t|Y|^2\,\|_\infty .
\]
In using (PGI3), the infimum over unit vectors and laws is
attained by a constant for some law, so optimizing our
constant-vector expression suffices. We claim for this
particular maximizing law that
\[
                         \|Q_\rho1\|_\infty\le\lambda .         \tag{AQM2}
\]
Indeed take feasible \(Y_n\) with costs tending to \(C(t)\)
and \(R_n=1-FY_n\). The vector
\((\sqrt t\,Y_n,R_n)\) has scalar product one with
\((M_F^*1/\sqrt t,Q_\rho1)\) of norm \(\lambda\).
The squared norms of the former are at most \(C(t)+o(1)\).
They therefore converge strongly as vectors to
\(C(t)(M_F^*1/\sqrt t,Q_\rho1)\). Passing to an almost
everywhere convergent subsequence proves (AQM2).
In particular this argument includes \(C(t)\le1\).

Since \(K\sqrt p<\Phi_r(u)=A_0u+d(1-u)\),
\[
       \lambda^2=1-u+\frac{K\sqrt p}{A_0-d}
                     <\frac{A_0}{A_0-d}=\frac1\theta .
\]
It follows that \(v=A_0P_\rho1+dQ_\rho1=A_0(1-\theta Q_\rho1)\)
is invertible as a bounded multiplier on both \(H_\rho\) and
its ideal closure. In fact \(Q_\rho1\) is bounded and lies
in the ideal closure, hence is a multiplier by approximation
on algebra vectors, and \(\theta\lambda<1\) allows a geometric
series. Also \(\|v\|_2=1\).
Multiplication by \(v\) is now a **surjective** isometry
from the analytic space of \(\nu=|v|^2\rho\) onto \(H_\rho\),
carrying ideal closure onto ideal closure. To see surjectivity
use equality of the two analytic spaces as sets by the bounded
positive change of density and the multiplier inverse. Thus
\[
 \|Q_\nu1\|=\|Q_\rho v\|=r,\qquad
 |\langle1,1/v\rangle_\nu|=\Phi_r(u),\qquad
          \|M_F^*(1/v)\|_{H_\nu^m}=\sqrt p.
\]
The unit vector \(1/v\) proves the lower bound in (AQM1).

## 3. One consequence for any sequence of laws

Suppose a family of parents and ideals has vanishing limiting
worst \(b_K\) on the exact moment laws. For a sequence of
arbitrary probabilities \(\nu_j\) with
\(\|Q_{\nu_j}1\|\to r\),
\[
             \lim_{K\to\infty}\limsup_j b_K(F_j,\nu_j)\le r .   \tag{AQM3}
\]
Indeed in (AQM1) a positive term requires \(p_\rho\le K^{-2}\).
For such a law (PGI7) at budget \(\sqrt K\) gives
\(\sqrt{u_\rho}\le \sup_{\tau\in\mathcal P_I}
 b_{\sqrt K}(F,\tau)+1/\sqrt K\). Apply continuity, using
a slightly larger moment tolerance if necessary. The two-center
laws of (SRB3) have the reverse bound in (SRB4) when
\(\epsilon_j\to0\), with \(r=\lim\|M_D^*1\|\) where the
ideal is \(D A\). Thus those examples saturate (AQM3)
under \(S_z\le1\), consistently with (SRB7) in
[Sharp rectangles](2026-12-26-sharp-rectangle-bounds-for-product-ideals.md).

The quadratic moment allowance and a first norm moment allowance
need not lead to the same limiting problem. The next note gives
the exact limiting formula also for other residual powers.
