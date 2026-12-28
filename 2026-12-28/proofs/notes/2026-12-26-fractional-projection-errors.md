# Fractional estimates for the projection errors

26 December 2026. Endpoint track. Assume the non-strict slice endpoint
\(s=S_z\le1\) for the fixed gap and row length. Conditional on this
hypothesis we improve the dependence on the starting vector in
[Physical projections](2026-12-26-physical-projections.md), Section 2.
The improvement allows summation over stopping levels of arbitrary
height. It uses the disk of values for the scalar lifts from (P2).

## 1. A scalar submean estimate

Fix \(1/2<p<1\), and set \(r=2p>1,\ r'=r/(r-1)\). With the principal argument for
\(-z\) off the positive \(z\)-axis, put
\[
            W(z)=\Re((-z)^p),\qquad c_p=-\cos(\pi p)>0.
\]
At \(t\ge0\) take \(W(t)=-c_p t^p\). This is continuous and
subharmonic in the plane. Indeed it is harmonic off the ray and
locally the maximum of the two harmonic continuations at each
positive point, as the derivative in the upward normal direction
on the upper side is \(p t^{p-1}\sin(\pi p)>0\) and the lower
derivative is its negative. The origin is removable. The function
is globally Hölder of order \(p\), by homogeneity and a Lipschitz
bound on the annulus with radii \(1/2\) and 2.

Let \(a\in H^1\), \(b\in\mathbb D\), \(t\ge0\) and let \(T\) be
a nonnegative boundary function in \(L^p\). Then
\[
   \mathbb E_b T^p\ \le\
   t^p+C_p\left(|a(b)-t|^p+\mathbb E_b|a-T|^p\right).             \tag{FP1}
\]
Here \(\mathbb E_b\) is the average for normalized Poisson measure
at \(b\). Apply submean to \(W(a)\) and use the Hölder estimate at
\(b\) and at the boundary. Radial passage follows from the Hardy
bound and \(p<1\). The sign of \(\cos(\pi p)\) is essential.

## 2. The projections

Use (P1), with first coordinate \(z\) or second coordinate \(w\)
as the shift. Write \(\sigma\) for the regular base probability,
\(x\leftrightarrow X\) for a unit vector, \(A=A_F\), and
\(h=P_+(A^*X)\), with \(\|h\|_2\to0\) on the sequence of tests.
For the first coordinate, write
\[
   \|u\|_\zeta^2=\int |u(\zeta,w)|^2\,d\sigma_\zeta^0(w),\qquad
   d\sigma=dm(\zeta)\,d\sigma_\zeta^0(w).
\]
The fiber measures in this convention include the density of the
first marginal. Thus \(\|x\|_\zeta=\|X(\zeta)\|\) and a wandering
function \(v\) has \(\|v\|_\zeta=\|v\|\) a.e. Use the exchanged
convention for the other shift. Put \(d_b=\|X(b)\|^2\) and let
\(V_b\) be the wandering function with constant Wold vector \(X(b)\).

For each \(0<\eta<1/10\) we can take algebra columns \(G_b\) and
\(Q_b=FG_b\) of (P2) with the following bounds, for some
\(K=K_\eta\ge1\):
\[
   Q_b(b,w)=1,\quad \operatorname{dist}(Q_b,[0,1])\le\eta,\quad
                     \|G_b\|_\infty\le K.                       \tag{FP2}
\]
The middle bound holds on the whole closed bidisk. In fact start
with \(q=FG\), \(\|q-1/2\|\le1/2+e\) as in (P2). Replace \(q\) by
\[
       P(q)=\frac{(q+\lambda)^\alpha-\lambda^\alpha}
                   {(1+\lambda)^\alpha-\lambda^\alpha}.
\]
Take \(0<\alpha<1\) small compared with \(\eta\), then
\(\lambda>0\) sufficiently small at that exponent, and
\(0<e<\lambda/2\). The argument of the power is bounded by
\(\pi\alpha/2\), its modulus by \((1+e+\lambda)^\alpha\),
and the subtracted number tends to zero for fixed \(\alpha\).
Use \(P(q)/q\), analytic near the value disk, on the column.
This preserves the two values at 0 and 1. Borel choices suffice,
as in (P2).

Let \(\eta\to0\) slowly enough that \(K_\eta\|h\|_2\le\eta\).
For \(b\in\mathbb D\) write
\[
 U_b^r=\mathbb E_b\big[\|X\|^r+(K_\eta/\eta)^r\|h\|^r\big],
 \qquad q_b=\mathbf1_{\{\Re Q_b\ge1/2\}} .
\]
Then with constants depending only on \(p\), uniformly in the
center and in the tests,
\[
 \boxed{\quad
 \mathbb E_b\left[
   \|q_b x-V_b\|_\zeta^r+\|(Q_b-q_b)x\|_\zeta^r\right]
                         \le C_p\eta^{p^2/r'} U_b^r .\quad}          \tag{FP3}
\]
Also, for every wandering function \(v\),
\[
              \mathbb E_b\|(1-q_b)v\|_\zeta^2
                                  \le C\eta\|v\|^2.              \tag{FP4}
\]
The main point is that \(U_b\) is obtained from a power **below**
two. For Brownian paths from 0 with exit point \(\zeta\),
\[
        \mathbb E\sup_{b\ \mathrm{on\ path}}U_b^2\le C_p           \tag{FP5}
\]
by Doob's inequality with exponent \(2/r>1\). The same estimate
holds for the nontangential maximal function with a fixed aperture
by the scalar maximal inequality. Neither bound has an entropy
factor from the marginal.

## 3. Proof

Write \(B=A_{Q_b},\ Z=B X,\ L=X^* A-h^*\) on the boundary, so
\(L\in H^2\) and \(L(0)=0\). Put \(L_Q=L A_{G_b}\),
\(a=L_Q X\in H^1\). For any unit wandering vector \(v\) the scalar
inequality \(|1-Q_b|^2\le\Re(1-Q_b)+C\eta\), together with
\(B(b)=I\) and the fiber pairing, gives
\[
         \mathbb E_b\|(I-B)v\|^2\le C\eta .
\]
This gives (FP4). Also \(\|(I-B)v\|\le3\) a.e. Put
\(r'=r/(r-1)>2\). From
\[
    L_Q(b)-X(b)^*
       =\mathbb E_b\big[X^*(B-I)-h^* A_{G_b}\big]
\]
and Hölder on each \(v\),
\[
     \|L_Q(b)-X(b)^*\|\le C_p\eta^{1/r'}U_b .
\]
Thus \(|a(b)-d_b|\le C_p\eta^{1/r'}U_b^2\) since \(\|X(b)\|\le U_b\).

On the boundary let \(T\) be the integral of \(|x|^2\) times
\(\Re Q_b\) clipped to \([0,1]\), with fiber measure
\(\sigma_\zeta^0\). Let \(J=\|Z\|^2\), the fiber integral of
\(|x|^2 |Q_b|^2\). We have
\[
 \begin{split}
     |a-T|&\le C\eta \|X\|^2+K_\eta\|h\|\|X\|,\\
     J&\le T+C\eta\|X\|^2,\qquad
     \|(Q_b-q_b)x\|_\zeta^2
                 \le C(T-J+C'\eta\|X\|^2).
 \end{split}                                                     \tag{FP6}
\]
These are scalar estimates at values within \(\eta\) of the
interval, using \(\min(t,1-t)^2\le t(1-t)\) there for \(0\le t\le1\).
In particular \(\mathbb E_b |a-T|^p\le C\eta^p U_b^r\).
Since \(Z(b)=X(b)\), the convexity bound on its \(r\)-moment is
in the opposite direction to the bound (FP1) on \(T^p\).

Put \(T_+=T+C''\eta\|X\|^2\) with the constant large enough
for both estimates in (FP6), and \(u=\eta^{p/r'}\).
By (FP1) and the elementary bound \((a+b)^p\le a^p+b^p\)
for nonnegative scalars,
\[
  d_b^p\le \mathbb E_b J^p\le \mathbb E_b T_+^p
                              \le d_b^p+C_p u U_b^r .
\]
For \(0\le J\le T_+\),
\(p(T_+-J)\le T_+^{1-p}(T_+^p-J^p)\).
Raise to \(p\) and use Hölder to get
\(\mathbb E_b (T_+-J)^p\le C_p u^p U_b^r\).
This proves the second estimate in (FP3).

The first follows using uniform convexity in the following
elementary form. For vectors \(y,v\) in a Hilbert space,
\[
  \|y\|^r-\|v\|^r-r\|v\|^{r-2}\Re\langle y-v,v\rangle
       \ \ge\ c_r(\|v\|+\|y\|)^{r-2}\|y-v\|^2 .
\]
Use the real Hessian on the segment, with the zero cases by
continuity. Put \(v=X(b)\), \(y=Z(\zeta)\) and take the Poisson
mean. The linear term integrates to zero. Hölder with exponents
\(2/r,2/(2-r)\) now gives
\(\mathbb E_b\|Z-X(b)\|^r\le C_p u^{r/2} U_b^r\).
The fiber pairing identifies that norm with
\(\|Q_b x-V_b\|_\zeta\). Use \(r/2=p\) and the triangle inequality
to finish (FP3).

No maximal estimate for the full second moments in (P4)–(P5)
is used here. In particular the proof never replaces a maximal
operator acting on \(L^1\) by a strong \(L^1\) bound.
