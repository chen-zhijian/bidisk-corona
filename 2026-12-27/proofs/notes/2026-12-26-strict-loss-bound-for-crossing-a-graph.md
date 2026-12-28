# A strict loss bound for crossing a graph

26 December 2026. Both tracks. This excludes the hypothesis (JS1)
of [Joint saturation](2026-12-26-joint-saturation.md). It does
not exclude \(S_z>1\). We work at the original gap and length,
with no enlargement of the parent.

Let \(A=A(\mathbb D^2)\), \(F\in A^{1\times m}\),
\(\delta\le |F|\le1\) throughout the closed bidisk. Use the
residual and quadratic coefficients from (GR3) of
[Graph residual](2026-12-26-graph-residual-and-slice-coefficient.md).
Let \(D\) be fixed, \(p=p(z)\) any finite Blaschke product
of degree between one and \(D\), and \(a\) any disk algebra
contraction. Set
\[
         I=p A,\qquad J=\overline{(w-a(z))A},\qquad L=pJ .
\]
These are closed ideals, since \(p\) is inner. Use the entire
family of \(L\) above as the constraint on the residual.
If \(s=S_z>1\), write \(r=1/s,\ d=\sqrt{1-r^2}\).
There exists \(t_0=t_0(m,\delta,D,r)>0\) such that
\[
 \boxed{\quad s\le S_{\{L\}}\le
       \frac{s^2}{\sqrt{1+t_0^2}}<s^2,\qquad
 B_{\{L\}}^2\le1-r^4(1+t_0^2)<1-r^4 .\quad}                   \tag{CL1}
\]
In particular this holds for \(zw A\) alone with \(D=1\).
The limiting coefficient for the product cannot equal the
product of the two individual limiting coefficients when
\(s>1\). In contrast, when \(s=1\) the product coefficient
is one by multiplication and the inclusion of ideals.

## 1. A finite-dimensional estimate in a disk shift

For any probability \(\sigma\) on the torus, write
\(\mathcal H=\overline A^{L^2(\sigma)}\), \(Z=M_z\) and
\(W=\ker Z^*\). In the pure part \(H^2(W)\) of \(Z\), let
\(E\subset W\) have dimension at most \(D\). For \(y\) in
\(H^2(E)\) one has
\[
             \|M_F^* y\|\ge C_D^{-1}\|y\|,\qquad
                            C_D=C(D,m,\delta)<\infty .          \tag{CL2}
\]
Indeed compress multipliers to the pure part, a contractive
homomorphism since the unitary part is invariant under all
multipliers. Denote the operator-valued analytic symbols in the
shift model by \(A_g(t)\). For each \(t\in\mathbb D\) a disk
algebra inverse of \(F(t,w)\) with norm at most \(C_{m,\delta}\)
exists by disk corona and dilation with correction. Its product
with \(F\) differs from one by a multiple of \(z-t\), by
division in the algebra at this fixed \(t\). Evaluation gives
\(A_F(t)A_G(t)=1\) for that inverse. Thus \(P_E A_F(t)\)
has adjoint bounded below uniformly on \(E\), at every \(t\).

The disk matrix corona estimate of
[Treil and Wick, Theorem 0.1, pp. 4–5](https://arxiv.org/pdf/math/0409494#page=4)
at exponent two supplies a solution of
\(P_E A_F f=y\) with \(\|f\|\le C_D\|y\|\). Its input
space may be infinite dimensional. Decrease the pointwise
lower bound if necessary for the theorem's normalization.
Pair with \(y\) to get (CL2). Hence any unit singular sequence
\(x\), meaning \(\|M_F^*x\|\to0\), has
\[
       \liminf\operatorname{dist}(x,H^2(E))
                    \ \ge c_D=(1+C_D^2)^{-1/2}.                \tag{CL3}
\]
Use the orthogonal projection of \(x\) and contractivity.
The subspaces and probabilities can move with the sequence.

In particular (CL3) applies to all disk profiles \(f(z)e\)
with \(e\in\ker M_p^*\) for the same \(p\) as in the theorem.
The unitary part of \(Z\) gives no contribution to this kernel,
since multiplication by a finite Blaschke product there is
unitary. On the pure part the kernel is
\((H^2\ominus p H^2)\otimes W\), and the scalar model space
has dimension \(\deg p\). The latter follows successively
from a single Blaschke factor and the orthogonal decomposition
for a product of inner functions. Expanding \(e\) in that
finite basis gives at most \(D\) coefficient vectors in \(W\).
Take their span for \(E\). No dimension bound on \(W\) is used.

## 2. Projections from the three constraints

Use \(P_I,P_J,P_L\) for projection onto the respective
\(L^2(\sigma)\) closures of the ideals, and \(Q_I=1-P_I\),
\(Q_J=1-P_J\). With \(U=M_p,\ T=U^*\),
\[
                   P_I=UT,\qquad P_L=U P_J T.                  \tag{CL4}
\]
Consider an arbitrary unit singular sequence, passing to a
subsequence with limits
\[
          \alpha=\lim\|Tx\|,\qquad \beta=\lim\|P_Jx\|,
                \qquad \gamma=\lim\|P_L x\|.
\]
The single-ideal costs are at most \(s\) by
[Unions of graphs, (SGR1)](2026-12-26-sharp-cost-on-unions-of-graphs.md),
using constant graphs for \(I\) with the variables exchanged.
Indeed the Blaschke denominators are units for the individual
ideals, regardless of their separate norms. Choose Schur
functions
\[
   H=r_j(1-FG_1)\in I,\qquad K=r_j(1-FG_2)\in J,
                    \qquad r_j\to r,                           \tag{CL5}
\]
with column budgets increasing sufficiently slowly that their
products with the singular errors tend to zero. Thus \(M_H^*\)
and \(M_K^*\) act as \(r\) up to \(o(1)\) on both \(x\) and
\(Tx\), using commutation. The letters \(H,K\) here denote
scalar functions, not Hilbert spaces.

We have
\[
       \alpha,\beta\ge r,\qquad
                 \gamma\ge r\max\{\alpha,\beta\}.               \tag{CL6}
\]
The first bounds follow from the individual projections.
For the second, \(M_H\) maps the closure of \(J\) into that
of \(L\), with norm at most one. Thus
\(\|P_J M_H^*x\|\le\|P_L x\|\). Exchange \(H,J\) with
\(K,I\) for the other bound. This avoids any commutation
assumption on the two projections.

Put \(t=(\gamma^2/r^4-1)^{1/2}\) and \(y=(H/p)x\). The
quotient is in the Schur ball since \(p\) is inner. All
estimates in the next display are limsup bounds:
\[
 \begin{split}
 \|y-Tx/r\| &\le t,\\
 \|Q_I x-(1-rH)x\|,\quad\|Q_J x-(1-rK)x\|&\le r t,\\
 \|Q_J (Tx/r)-(1-rK)Tx/r\|&\le r t .                          \tag{CL7}
 \end{split}
\]
For the first, \(\langle y,Tx\rangle=\langle Hx,x\rangle
\to r\) and \(\|y\|\le1\), so the upper bound squared is
\(\alpha^2/r^2-1\le t^2\). For the second line expand
\(\|P_I x-rHx\|^2\) and its \(J\) version. The upper bounds
are \(\alpha^2-r^2\) and \(\beta^2-r^2\). For the last one,
use \(K Tx\) in the closure of \(J\) and
\(\langle K Tx,Tx\rangle=r\|Tx\|^2+o(1)\). The squared
upper bound is \(\gamma^2/r^2-\alpha^2\le r^2 t^2\).

## 3. Freezing just one factor on the graph

Let \(b(z)=(H/p)(z,a(z))\), a disk algebra contraction.
The difference \(H/p-b\) belongs to \(J\), by polynomial
approximation and subtraction of each polynomial trace. Write
\(u=Q_J x\). Then, exactly,
\[
                       Q_J y=Q_J b u .
\]
By (CL7) and \(\|u\|\le d+o(1)\),
\[
 \begin{split}
 \limsup\|b u-Q_J y\|^2
 &\le\limsup(\|u\|^2-\|Q_J y\|^2)
                \le r^2t^2+2dt .                              \tag{CL8}
 \end{split}
\]
Indeed \(\|Q_J y\|\ge\|Q_J Tx/r\|-\|y-Tx/r\|\), with the
first norm tending to
\(\sqrt{(\alpha^2-\gamma^2)/r^2}\ge\sqrt{(d^2-r^2 t^2)_+}\).
Squaring the positive part gives (CL8).

The operator \(Q_J-(1-rK)=r M_K-P_J\) has norm at most
\(1+r\), so (CL7) gives
\(\limsup\|Q_J y-(1-rK)y\|\le(1+2r)t\).
Use (CL8) and \(u=(1-rK)x\) up to error \(rt\) in limsup.
Since \(|1-rK|\ge1-r\),
\[
            (1-r)\limsup\|y-bx\|
                    \le (1+3r)t+\sqrt{r^2t^2+2dt}.             \tag{CL9}
\]
Thus \(x\) approximates the disk profile
\((1-r p b)^{-1}Q_I x\). More precisely, (CL7),(CL9)
and (CL3) give
\[
     c_D(1-r)^2/r
                  \le (2+2r)t+\sqrt{r^2t^2+2dt}
                  \le (2+3r)t+\sqrt{2dt}.                     \tag{CL10}
\]
To see the first inequality, multiply the profile error
by \(1-rpb\), and bound its norm by the sum of the
second-line \(I\) error of (CL7) and \(r\|y-bx\|\).
The profile lies in the subspace for (CL3) since
\(Q_I x\in\ker T\). In particular the zero-loss comparison
\(t=0\) is impossible.

Take \(t_0\) to be the positive root of
\((2+3r)t_0+\sqrt{2dt_0}=c_D(1-r)^2/r\).
All singular sequences obey
\(\liminf\|P_L x\|\ge r^2\sqrt{1+t_0^2}\), by taking a
subsequence realizing the lower limit first. Apply (GR3)
to conclude (CL1), with the lower bound \(s\) also following
from the inclusion of the instance \(zw A\subset z A\).

The argument gives a strict gap in the product estimate at
the **same** length and lower bound. As \(r\uparrow1\) the
displayed gain tends to zero. It cannot by itself rule out
\(s=1\) under failure, or give \(B_z=0\).
