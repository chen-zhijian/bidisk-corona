# Two-coordinate residuals on the normalized class

26 December 2026. Approximation and endpoint tracks. This is a
conditional calculation for \(\mathscr C\) of
[Point coefficients](2026-12-26-point-coefficients.md). Assume
its common limiting uniform coefficient is \(s>1\).
Write \(r=1/s,\ d^2=1-r^2\) with \(d>0\).
All gaps are for the closed bidisk and all probabilities below
are on its distinguished boundary.

## 1. Simultaneous saturation in the two directions

Let \(L_j\to\infty\) and let \(F_j\) in the class and
\(\nu_j\in\mathcal P_0\) satisfy
\(b_{L_j}(F_j,\nu_j)\to d\), possible by (PC1)–(PC2).
In the following suppress \(j\). Work in
\(\mathcal H=\overline{A}^{L^2(\nu)}\). Choose the minimum
residual \(R_*=1-FG_*\) for the closed quadratic ball of
radius \(L=L_j\) in \(\mathcal H^m\). The infimum agrees with
the algebra one by approximation and scaling. The ball has
weakly compact image, so the minimum exists, and the nearest
point inequality gives
\[
               \|M_F^*R_*\|\le L^{-1}.                          \tag{QR1}
\]
Indeed \(L\|M_F^*R_*\|\le\Re\langle FG_*,R_*\rangle
=\Re\langle1,R_*\rangle-\|R_*\|^2\le1\).
Use inner products linear in their first variable.

Take **any** \(B_j\to\infty,\ B_j=o(L_j)\).
By (PC1) there are \(r_j\uparrow r\) (nondecreasing suffices)
and \(G\in A^m\) such that
\[
 1-FG=h/r_j,\qquad h\in zw A,\quad\|h\|_\infty\le1,\qquad
                    \|G\|_\infty=o(B_j).                        \tag{QR2}
\]
Use a slow diagonal. For \(R=(1-r_j^2)/(1-r_j h)\) we have
\(1-R=FG/(1-r_j h)\) and \(\|R\|^2\le1-r_j^2\) by (PC2).
Thus
\[
 \|R_*-R\|_2=o(1),\qquad \int(1-|h|^2)d\nu=o(1),\qquad
     x=R_*/d=d/(1-r_j h)+o_{L^2}(1),\quad \|x\|\to1.            \tag{QR3}
\]
Use the nearest point inequality again, and the exact defect
\[
 1-r_j^2-\|R\|^2
    =(1-r_j^2)r_j^2\int (1-|h|^2)|1-r_j h|^{-2}d\nu .
\]
In particular the image measures of \(h\) tend weakly to Haar
on the circle, since all positive moments vanish. Any other
point-constrained Schur choices in (QR2), even without product
divisibility, give the same \(h\) up to \(o_{L^2}(1)\), by the
first relation and the Lipschitz inverse of the displayed
fractional map on its image.

For \(\mu=z,w,zw\) let \(T_\mu=M_\mu^*\) and
\(h_\mu=h/\mu\). As \(1\perp\mu\mathcal H\), we have
\[
     T_\mu x=r h_\mu x+o(1),\quad \|T_\mu x\|\to r,\quad
     (I-M_\mu T_\mu)x=d\,1+o(1).                                \tag{QR4}
\]
In fact \(x-d=r_j h x+o(1)\) by (QR3). All three vectors
\(h_\mu x\) are asymptotically singular by (QR1), (QR4)
and commutation. These relations give a common first defect
for the three shifts. They differ from the joint hypothesis
in [Joint saturation](2026-12-26-joint-saturation.md), where
the product adjoint has length tending to \(r^2\) and the
underlying class of rows is larger.

## 2. A formula with arbitrarily many independent shifts

Make the additional power substitution \((z^D,w^D)\) on the
row and lift the measure uniformly, for arbitrary \(D=D_j\ge1\).
Use tildes for pullbacks and for the lifted law. Take any
collection \(I\) of integer pairs \((p,q)\) in
\((-D,D)^2\), distinct modulo \(D\mathbb Z^2\). Take
one-variable disk algebra functions \(P_i\) with
\(\sum_{i\in I}\|P_i\|_\infty^2\le1\). Consider the target
\[
             Y=\sum_{i=(p,q)\in I} z^p w^q P_i(\widetilde h).
\]
Put \(I_+=I\cap\mathbb Z_{\ge0}^2\) and \(I_-=I\setminus I_+\).
Then
\[
 \boxed{\begin{aligned}
 \inf_{\|J\|_{L^2(\widetilde\nu)}\le B_j}
       \|Y-\widetilde F J\|_{L^2(\widetilde\nu)}^2
   &=d^2\sum_{i\in I_+}|P_i(r)|^2\\
   &\quad+\sum_{i\in I_-}
      \left(|P_i(0)|^2+d^2
         \left|\frac{P_i(r)-P_i(0)}{r}\right|^2\right)+o(1).
 \end{aligned}}                                                 \tag{QR5}
\]
The infimum is over **analytic algebra columns**. The error
is uniform in \(D,I,P_i\). The target itself is analytic
if \(P_i(0)=0\) for \(i\in I_-\). A negative shift in both
coordinates incurs only one factor \(1/r^2\) in the analytic
case. There is no assumption on the rate of \(D_j\).

To prove this use the orthogonal decomposition of the lifted
analytic space into \(z^a w^b\widetilde{\mathcal H}\),
\(0\le a,b<D\), by independent root averaging and density.
Multiplication by \(\widetilde F\) respects the labels. Reducing
each label modulo \(D\), the component of \(Y\) in the old
torus variables becomes \(P_i(h)\) if \(i\in I_+\) and
\[
       \bar\mu P_i(0)+h_\mu Q_i(h),\qquad
 Q_i(t)=(P_i(t)-P_i(0))/t,\qquad
       \mu=z^{1_{p<0}}w^{1_{q<0}}
\]
if \(i\in I_-\). The first summand here is perpendicular to
\(\mathcal H\) by origin representation. For \(i\in I_+\)
put \(Q_i=P_i,\ c_i=1\), and for \(i\in I_-\) put
\(c_i=h_\mu\). In all cases \(\|Q_i\|_\infty\le2\|P_i\|_\infty\).
It remains to approximate \(c_iQ_i(h)\).

Let \(a_i=Q_i(r_j)\). The residuals \(c_i a_i R\) are feasible
with total quadratic column norm \(o(B_j)\). Indeed
\[
 \frac{Q_i(t)-a_i(1-r_j^2)/(1-r_jt)}{r_j-t}
\]
has a removable singularity at \(r_j\), and is bounded by
\(C_s\|P_i\|_\infty\) by the maximum principle. Multiply its
value at \(h\) by \(c_i r_jG\) to get the column. The summed
squared norms of these residuals are \(d^2\sum|a_i|^2+o(1)\)
by (QR3). Replacing \(r_j\) by \(r\) in the evaluation costs
\(o(1)\) by Cauchy on a compact subdisk.

For the lower bound replace \(c_iR\) by \(R_*\) in positive
labels and by \(T_\mu R_*/r\) in the other labels. By (QR3)–(QR4)
the resulting vector of residuals after multiplication by
\(a_i\) differs by \(o(1)\) in the direct sum. Its adjoint
image has norm at most \(C_s/L_j\) by (QR1). Pair against the
difference of the feasible column and a competing column of
norm at most \(B_j\). This gives an \(o(1)\) cross term against
the replaced residuals. One can restrict to competitors with
bounded residual norm since the target has norm at most one.
The difference of their **images** thus has bounded norm and
the replacement itself costs \(o(1)\), with no factor \(B_j\)
multiplying the error in (QR3). This proves (QR5).

This is a necessary behavior under \(s>1\). The additional
power substitution is explicit and is essential to the
independent-label assertion. The calculation does not
exclude such extremizers.
