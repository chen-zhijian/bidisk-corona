# An extremal vector at every center

26 December 2026. Approximation. Assume \(s=S_z>1\), write
\(r=1/s,\ d=\sqrt{1-r^2}\). Take an extremal sequence as in
[Moving fibers, Proposition 3](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex)
with the \(z\)-shift pure. Thus with the original fixed \(m,\delta\)
and \(\delta\le |F|\le1\) on the closed bidisk,
\(\|x\|=1,\ \epsilon=\|M_F^*x\|\to0,\ \|M_z^*x\|\to r\).
Regular weights suffice for these tests as in [096, §§17–18] and
[098, Proposition 1] of the dated collection. We work in the flat
Wold model in the first variable. All norms on values are ordinary
Hilbert norms. The multiplicity may vary.

## 1. A common lift of an adjoint action

Write \(A_g\) for the multiplier symbol of an algebra matrix \(g\)
in the Wold model, \(A=A_F\), \(x\leftrightarrow X\), and
\(e=X(0)/\|X(0)\|\). Thus \(X(0)=d_x e,\ d_x\to d\). For
every \(b\in\mathbb D\), \(A_g(b)=g(b,S(b))\) for scalar \(g\),
where \(S=A_w\); use polynomial approximation and contractivity.
For functions of \(w\) alone the matrix disk algebra calculus at \(S(b)\)
is contractive as well, by evaluation of their Wold symbols. Thus (HM3)
of [Harmonic metrics](2026-12-26-harmonic-metrics-on-dual-tests.md)
holds with ordinary adjoints here. Indeed the same disk inverse and
exterior multiplication identities apply in this calculus.

Choose \(r_j\uparrow r\) (convergence from below suffices) and
Schur functions \(v_b\) for **all** centers, with
\[
       v_b=F G_b,\quad v_b(b,w)=r_j,\qquad
       \|G_b\|_\infty\le K_j,\qquad K_j\epsilon\to0 .             \tag{EC1}
\]
For each fixed slack use the definition of \(S_z\) after a disk
automorphism. With \(h_b=r_j(1-FG_b^{\,0})\) in the Schur ball
and vanishing at \(z=b\), take \(v_b=(r_j-h_b)/(1-r_j h_b)\).
The extra column factor \(r_j/(1-r_jh_b)\) is bounded in terms
of \(r\). Pass to zero slack slowly. Take \(K_j\ge1\).
At zero write \(h=h_0,\ v=v_0,\ V=A_v,\ D=V e\). Then
\[
       \|D\|_\infty\le1,\quad D(0)=r_j e,\qquad
       \left\| D-\frac{e-d X}{r_j}\right\|_{H^2}=o(1),\qquad
                  \|D\|_{H^2}\to1.                             \tag{EC2}
\]
In fact \(M_h^* x=r_j x+o(1)\), by taking the initial budget
in (EC1) to include the columns \(G_b^{\,0}\).
Now \(A_h X\) is perpendicular to the constants, so pairing
with \((X-d_x e)/r\) gives
\(A_h X=(X-d_x e)/r+o(1)\) in \(H^2\). Hence
\(X=d(I-r_j A_h)^{-1}e+o(1)\) by the uniform inverse bound.
Use \(I-r_j V=(1-r_j^2)(I-r_j A_h)^{-1}\). Squaring the norm in
(EC2) gives the last conclusion.

For \(P_b\) denoting Poisson average, there is a bounded vector
field \(R\) on the disk and a nonnegative harmonic error \(\eta\)
with \(\|\eta^*\|_2=o(1)\) for the nontangential maximal function
of any fixed aperture, such that **simultaneously**, for every
\(b\in\mathbb D\) and every Schur row \(g=F G\) with
\(\|G\|_\infty\le K_j\), one has
\[
 \left\|P_b(A_g^*D)-A_g(b)^*R(b)\right\|\le C\eta(b),\qquad
             \|V(b)^* R(b)-e\|\le C\eta(b).                    \tag{EC3}
\]
Constants here and below depend only on the fixed parameters,
including \(r\). No count of the centers or columns is involved.

To see this, split the boundary value
\(A^* X=L+H\) into strictly negative and nonnegative frequencies.
Then \(\|H\|_2=\epsilon\); use the anti-analytic extension of \(L\).
Let \(J\) be the second Koszul multiplier. Since \(J^*L\) is
anti-analytic and is \(-J^*H\) on the boundary, it follows that
\[
  W=(A A^*)^{-1}A L,\qquad
           \|L(b)-A(b)^*W(b)\|\le C P_b\|H\| .
\]
Here the distance estimate uses (HM3). In particular for
\(g=FG\) as above
\[
       \|P_b(A_g^* X)-A_g(b)^* W(b)\|
                       \le C K_j P_b\|H\|,
\]
using the anti-analytic product \(A_G^* L\).
Put \(\widehat R=(e-d W)/r_j\) and take
\[
 \eta(b)=P_b\!\left(K_j\|H\|+
          \|D-(e-dX)/r_j\|+\|(I-V^*V)e\|\right).
\]
The last boundary summand has square at most \(1-\|D\|^2\).
Thus \(\|\eta^*\|_2=o(1)\) by (EC2) and the Poisson maximal
inequality. This proves (EC3) with \(\widehat R\), using \(v\)
itself for the second assertion. Replace it by
\[
                 R(b)=(AA^*)^{-1}A(b)P_b(A^*D)
\]
with every unmarked factor evaluated at \(b\).
Taking \(g=F\) shows \(\|R-\widehat R\|\le C\eta\), and
\(\|R\|_\infty\le C\). In this proof the growing \(K_j\)
multiplies only the **original** adjoint error; (EC2) has no
asserted rate relative to \(K_j\).

## 2. The scalar constraint and local rigidity

Suppress the argument \(b\) on interior vectors. For every \(g\) in
(EC3) and constant vector \(u\) in the input space of \(A_g\),
\[
  |\langle R-D,A_g(b)u\rangle|
   \le \sqrt{1-\|D\|^2}\sqrt{\|u\|^2-\|A_g(b)u\|^2}
                      + C\eta(b)\|u\| .                         \tag{EC4}
\]
This is conditional Cauchy–Schwarz applied to \(D-D(b)\) and
\(A_g u-A_g(b)u\), using analyticity to compute both means.
In (EC4) take \(g=v_b\), so \(A_g(b)=r_j I\).
Also \(|\langle R,D\rangle-1|\le C\eta(b)\) by (EC3).
Writing \(a=\|D\|^2\) gives
\[
 \boxed{\quad
    r_j^2\|R-D\|^2\le (1-r_j^2)(1-a)+C\eta(b),\qquad
    a+r_j^2\|R\|^2\le 1+r_j^2+C\eta(b),\qquad
                         a\ge r_j^2-C\eta(b).\quad}              \tag{EC5}
\]
For the first inequality square where \(\eta\le1\), using
boundedness elsewhere. The second follows by expansion. For the
last, \(a\|R\|^2\ge1-C\eta\), hence
\((r_j^2-a)(1-a)\le C\eta\), and \(1-a\ge1-r^2\) if \(a<r_j^2\).
In particular the vector lower bound holds on entire nontangential
cones off exceptional sets of measure tending to zero. It is a
lower bound on the image of \(e\), not a singular value bound on \(V\).

There is also a local estimate. Write
\(\phi_b(t)=(b+t)/(1+\bar b t)\). For any fixed \(0<q<1\),
\[
 \int_{\mathbb T}
  \left(\|D(\phi_b(qt))-D(b)\|^2+
        r_j^2\|R(\phi_b(qt))-R(b)\|^2\right)dm(t)
    \le 1+r_j^2-a-r_j^2\|R\|^2+C_q\eta(b).                     \tag{EC6}
\]
Indeed \(\partial L=0\), and differentiation of \(W\) gives
\[
  \partial W=(AA^*)^{-1}A'(L-A^* W),\qquad
        (1-|b|^2)\|\partial\widehat R(b)\|\le C\eta(b)
\]
by the operator Cauchy estimate. On the recentered \(q\)-disk
use Harnack's inequality for \(\eta\). Cauchy–Green for the
conjugate of \(\widehat R\circ\phi_b\) at zero, with integrable
kernel \(1/|t|\), bounds its mean discrepancy by \(C_q\eta(b)\).
One may apply the scalar identity against each unit vector.
The same bound follows for \(R\) by (EC3)'s construction.
Average the second bound of (EC5), expand the squares, and use
boundedness of \(R\). The resulting constant is independent of \(b\).
The right side in (EC6) is \(o(1)\) whenever
\(\eta(b)\to0\) and \(a-r_j^2\to0\), or when
\(\eta(b)\to0\) and \(a\to1\), by Cauchy–Schwarz and (EC3).
In particular this holds at zero. An \(o(1)\) mean on one
fixed circle controls \(D\) on smaller disks by analyticity.

These estimates permit a total change across many hyperbolic
disks. Even the bound on \(\partial\widehat R\) does not give
a finite uniform integral after division by the boundary
distance and squaring with the Green weight. The proof uses
\(s>1\) throughout; it does not address strictness when \(s=1\).

