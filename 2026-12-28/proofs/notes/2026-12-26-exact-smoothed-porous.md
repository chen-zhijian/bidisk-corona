# Exact division with a smoothed porous law and a Haar background

26 December 2026, approximation and endpoint tracks. Part II.
Use [centered bands](2026-12-26-centered-fiber-bands.md) (CB)
including the notation, (CB1)–(CB8), and its references.
We use the physical slot rule of
[XP](2026-12-26-exact-porous-division.md),
the labels of [FE2](2026-12-26-fine-angular-extension.md),
and (LN4)–(LN5) of [LN](2026-12-26-local-angular-norms.md).
The original row \(F\in A(\mathbb D^2)^{1\times m}\) satisfies
\(\delta\le |F|\le1\) on the closed bidisk.

## 1. Result

Use any probability \(\nu\) on a compact \(a_0\)-porous subset
\(E\) of the unit circle. Write \(m_0\) for normalized Haar and
\(\sigma_t=P_t*\nu\), where \(P_t\) is the Poisson kernel at
\(1-t\) and \(\sigma_0=\nu\). Given an angular measure \(W\),
the norm \(\|\cdot\|_W\) uses independent angular variable \(x\)
of law \(W\) and Haar \(z\), and uniform roots \(w^d=\varphi(z)x\),
where \(\varphi\) is any disk inner function and \(d\ge1\).
The Hilbert space \(\mathcal H_W\) is the closure of the bidisk
algebra in this norm. In particular \(m_0\) in the angular variable
gives product Haar measure. We claim
\[
 \boxed{\begin{gathered}
  0\le t\le1,\qquad W=m_0+\sigma_t,\qquad
  h=\sum_{0\le r<d}w^r h_r(z),\quad
               \sum_r\|h_r\|_{H^2_z}^2\le1\\
  \Longrightarrow\quad
   G\in\mathcal H_W^m,\qquad F G=h,\qquad
                  \|G\|_W\le C_{m,\delta,a_0}.
 \end{gathered}}                                                \tag{SP1}
\]
The column can depend on \(t\) and \(\nu\). There is no bound
assumed for any norm of the positive density. In particular the
quadratic approximation error of target \(1\) has infimum zero
for a single budget, uniformly in the displayed parameters.
This includes a Haar background with the same column.

Assume \(\varphi\) nonconstant and \(0<t\le1\) first. Use polynomial
\(h_r\). Take \(T\) the largest dyadic integer \(\le1/t\).
If \(T\) is bounded in terms of the fixed parameters, ordinary
product Hardy division gives the result by density comparison.
Otherwise \(1/2<Tt\le1\). The main assertion needed is the existence
of a product Hardy bivector \(B_*\) such that
\[
       \|B_*\|_{m_0}\le C,\qquad
                  \|P_{<T}(V-D B_*)\|_{\sigma_t}\le C,           \tag{SP2}
\]
where \(V\) is (CB1) and \(D=\iota_F\).
Indeed \(V-D B_*\) is a product Hardy solution of the exact
equation. Retain \(U=P_{<T}(V-D B_*)\), a physical column. Its
\(W\)-norm is bounded, and \(g=h-FU\) is physical, has bounded
\(W\)-norm and starts in slots \(\ge T\). Use (LN4) with \(s=2\)
and \(a=t\) on \(W\) to divide \(g\) exactly. This is legitimate
since \(W\) is a sum of laws of widths at least \(t\), and for
this fixed \(t\) its norm is equivalent to the product norm.
Adding the resulting column to \(U\) proves (SP1).

## 2. The two terms at each scale

Fix a large order \(l\) specified in Section 4, \(k=l+1\).
Take a sufficiently large dyadic starting scale \(b_0\ge k+1\)
depending only on fixed parameters. Assume \(T\ge128 b_0\), and
write \(L_*=T/128\). For \(b_0\le b\le L_*\) dyadic, let
\(Q_b=P_{[64b,128b)}\). These projections partition the slots
\([64b_0,T)\). The following algebraic cancellation explains
the construction. Define at \(v\in E\)
\[
 \begin{split}
 E_b(v)&=Q_b(A\wedge V_b)(v),\\
 J_b(v)&=R_b(v)-P_{<64b}(A\wedge D R_b)(v)
 \end{split}                                                     \tag{SP3}
\]
with the finite-slot convention in CB and \(V_b=V-D R^{[b]}\).
Then
\[
 \begin{split}
 \sum_{b=b_0}^{L_*}(E_b+J_b)
  &= R^{[L_*]}-R^{[b_0/2]}
      +P_{<T}(A\wedge V_{L_*})
      -P_{<64b_0}(A\wedge V_{b_0/2}).                           \tag{SP4}
 \end{split}
\]
All sums of scales here are dyadic. In fact insert
\(V_b=V_{L_*}+\sum_{b<c\le L_*}D R_c\) in the first sum.
For each \(c\), the coefficients of \(A\wedge D R_c\)
are \(P_{[64b_0,64c)}-P_{<64c}=-P_{<64b_0}\).
This proves (SP4), first for finite \(A_i\) and then by (CB7)–(CB8).
In particular the left side minus \(R^{[L_*]}(v)\) has bounded
\(L^2_\nu\) norm. Use (CB6)–(CB7) with \(2^j\ge L_*\) and
(CB5) for the first projected term, the same argument at fixed
scale for the second, and (CB4) for the fixed initial sum.

To explain how \(J_b\) enters, at level \(j\) and cell \(I\)
define fields on the whole angular circle by
\[
 \begin{aligned}
   E_{b,I}&=Q_b(A_{j,I}\wedge V_b),\\
   Z_{b,I}&=P_{<64b}(A_{j,I}\wedge R_b),\\
   C_{b,I}&=P_{\ge64b}(R_b-D Z_{b,I}),\\
   J_{b,I}&=R_b-P_{<64b}(R_b-D Z_{b,I}).
 \end{aligned}                                                   \tag{SP5}
\]
Then
\[
       D C_{b,I}=D J_{b,I}                                      \tag{SP6}
\]
because \(C_{b,I}=J_{b,I}-D Z_{b,I}\).
This replacement is made only after removing the scalar angular
labels. It removes all high angular frequencies of the outer
row in \(C_{b,I}\) before comparing angles.

We record the bounds, for \(v\in I\) on the support,
\[
 \begin{split}
  \sup_x\big(|E_{b,I}|_x+|C_{b,I}|_x+|J_{b,I}|_x\big)
                                  &\le C_l M_{j,I},\\
  |E_b-E_{b,I}|_v+|J_b-J_{b,I}|_v&\le C_l(b2^{-j})^l .           \tag{SP7}
 \end{split}
\]
Use (CB4)–(CB7), \(D\) contractive, and (CB8) for the second
comparison in the last line. The slot projection on \(Z_{b,I}\)
can be inserted in that comparison since \(D\) does not lower
slots. The fields \(E_{b,I},J_{b,I}\) are Hilbert-valued
trigonometric polynomials of degree at most \(128b+k\), even
though \(J_{b,I}\) includes the entire \(R_b\). Indeed all terms
of (SP5) have angular powers \(q\ge-2b\) and satisfy \(n\ge q-k\)
in slot \(n\). In \(R_b\) the powers are at most zero. Thus changes
of angle of \(E_{b,I},J_{b,I}\) have norm at most
\(C_l M_{j,I}\min(1,b\operatorname{dist}(x,v))\) by Bernstein.
Here \(\operatorname{dist}\) is shortest angular distance.
All estimates are in the fixed root basis. For \(C_{b,I}\)
the high angular powers need no such estimate.

## 3. Converting the fields to physical bivectors

At scale \(b\), let \(M=2^j\ge b\), and use the level \(j\)
cells of XP with positive mass. We need the labels in (FE2) with
powers in \([2b+k+1,8b]\). For clarity take \(c=4b/M\le1\)
and use the same construction for the degree budget \(cM\),
but increase its leading monomial by \(2b+k\) powers, starting
with (FE2) for a fixed lower exponent. In the local interpolation
problem divide the prescribed data by the extra monomial as
part of the window. Its reciprocal remains bounded on and inside
the small contour, whose distance to the unit circle is \(O(1/M)\),
since \(2b+k\le3b\le3M\). On the circle it changes no modulus.
Thus the same estimates and constants as in (FE2) apply, with
lower power at least \(2b+k+1\) and upper power at most \(8b\).
The derivative bound follows as there, also directly by the
product rule for the extra monomial. In particular, for
\(C_l c^{-2/\beta}\le K\le M/16\),
\[
 \begin{split}
 |L_I(x)-1_I(x)|&\le C_l e^{-\alpha cK^\beta}
                      (1+M\operatorname{dist}(x,v_I))^{-3}
                                                    \quad(x\in E),\\
 |L_I(x)|+M^{-1}|L_I'(x)|&\le C_l e^{C_l K}
                      (1+M\operatorname{dist}(x,v_I))^{-3}
                                             \quad(x\in\mathbb T).
 \end{split}                                                     \tag{SP8}
\]
Use representatives \(v_I\in I\). The sum of the decays is
bounded by \(C(1+M\operatorname{dist}(x,E))^{-2}\) by separation.

Set \(D_I=E_{b,I}+C_{b,I}\), where this letter with a subscript
is a bivector. Its slots start at \(64b\) and its powers satisfy
\(-2b\le q\le n+k\). Split \(D_I=D_I^-+D_I^+\) by a smooth
angular cutoff retaining \(|q|\le8b\) with support at \(|q|\le16b\)
and its complement. Both suprema in the fiber norm are bounded
by \(C_l M_{j,I}\) by the uniform kernel bound and (SP7).
For a threshold \(H_b\ge1\), put
\[
 B_b=\sum_{I:\ M_{j,I}\le H_b}
                   (L_I D_I^-+\overline{L_I}D_I^+).              \tag{SP9}
\]
Every term is physical. In the first part its new powers are
between zero and \(24b\le n\), and in the other the old power is
at least \(8b\) and decreases by at least \(k+1\) and at most
\(8b\). The angular rule applies to all slots, and truncation
in slots gives product Hardy membership by \(L^2\) convergence.

Couple \(v\sim\nu,\ x=v e^{i\theta}\) with independent \(\theta\)
of Poisson width \(t\). Use \(\|\cdot\|_{\rm pair}\) for the
\(L^2\) norm of the fixed fiber vectors in this coupling. If
\(I(v)\) is the level \(j\) cell, then
\[
 \begin{split}
 \|B_b\|_{m_0}&\le C_l H_b e^{C_l K} M^{-\lambda/2},\\
 \|B_b(x)-D_{I(v)}(x)\|_{\rm pair}
    &\le C_l\{H_b(e^{-\alpha cK^\beta}
                     +e^{C_l K}\sqrt{Mt})+H_b^{-1}\}.             \tag{SP10}
 \end{split}
\]
Here \(\lambda>0\) is the porosity exponent in (LN5), decreased
to below one if necessary. For the first bound use the squared
decay after (SP8) and integrate over the circle by (LN5).
For the second, compare labels at \(v\) with cell indicators
and then move from \(v\) to \(x\). Summing the derivative bounds
and also the absolute bounds in (SP8) costs
\(C_l e^{C_l K}\min(1,M|\theta|)\) in this change. Its square
integral is bounded by \(C_l e^{2 C_l K} Mt\) by the Poisson
kernel estimate \(P_t(e^{i\theta})\le C t/(t^2+\theta^2)\)
on \([-\pi,\pi]\). The omitted cells cost at most \(C_l/H_b\)
in norm using (SP7) and the fourth moment in (CB5). This last
step is why no lower bound for a cell mass is needed. The split
recombines exactly on replacing each of the two labels by
\(1_I(v)\).

By applying \(D_x=\iota_{F(z,w_x)}\) to the second bound,
using (SP6) pointwise at \(x\), and then (SP7) and Bernstein,
we conclude
\[
 \begin{split}
 \|D_x B_b(x)-D_x(E_b(v)+J_b(v))\|_{\rm pair}
 \le C_l\{ H_b(e^{-\alpha cK^\beta}+e^{C_l K}\sqrt{Mt})
              +H_b^{-1}+\sqrt{bt}+(b/M)^l\}.                  \tag{SP11}
 \end{split}
\]
In this expression the vectors at \(v\) are carried to \(x\)
by keeping their root coefficients fixed. The operator \(D_x\)
on those coefficients is a contraction and cannot lower slots.
The estimate for the change of \(E_{b,I(v)},J_{b,I(v)}\)
uses the second moment from (CB5) and independence of \(\theta\).
No estimate of \(D_x-D_v\) is used.

## 4. Summation and proof

Put \(s_b=\min(\log_2 b,\log_2(T/b))\) and \(u_b=1+s_b\).
Let \(0<\beta<1\) be as in (FE2), \(\omega=\beta/8\).
Choose \(l\omega\ge3\) and set
\[
    H_b=u_b^3,\qquad M=2^{\lceil\log_2(8b u_b^\omega)\rceil},
       \quad c=4b/M,\qquad K=K_0+\lfloor\tau s_b\rfloor .
\]
Take \(\tau>0\) small enough that
\(C_l\tau<\min(1,\lambda)(\log 2)/4\) for all exponential costs
in (SP10)–(SP11). Then \(c^{-2/\beta}\le C u_b^{1/4}\),
so \(K_0\) sufficiently large gives the lower threshold in (SP8).
Choose \(b_0\) sufficiently large to ensure \(K\le M/16\)
using \(s_b\le\log_2 b\). The constants depend on fixed parameters
alone. Each value of \(s_b\) occurs at most twice. The first
exponential error in (SP11) decays as
\(C_l u_b^3\exp(-c_l u_b^{\beta-\omega})\) with a positive
constant in the exponent. The terms \(H_b^{-1},(b/M)^l\)
are \(O(u_b^{-3})\). The Haar estimate is summable by
\(M\ge b\ge2^{s_b}\). Finally \(Mt\le16 u_b^\omega 2^{-s_b}\).
This makes the remaining exponential costs summable too.

Take \(B_*=\sum_{b_0\le b\le L_*} B_b\). The Haar estimate
of (SP2) follows. By (SP4) and (SP11),
\[
               \|D_x B_*(x)-D_x R^{[L_*]}(v)\|_{\rm pair}\le C.
\]
Each \(R_b\) is a Hilbert-valued angular polynomial of degree
at most \(2b\), with supremum bounded by (CB3)–(CB4).
Consequently the norm of
\(R^{[L_*]}(v)-R^{[L_*]}(x)\) is at most
\(C\sum_{b\le L_*}\sqrt{bt}\le C\) in the coupling.
Since \(T=128 L_*\), (CB6) gives
\(\sup_x|P_{<T}V_{L_*}|_x\le C\). The identity
\(V=V_{L_*}+D R^{[L_*]}\) proves the second part of (SP2).
Section 1 now proves (SP1) for positive widths.

For \(t=0\) let \(t_i\downarrow0\). The product Hardy representatives
of the solutions are bounded by (SP1), so pass to a weakly convergent
subsequence there. The limit solves the product equation. On
each fixed finite set of slots the angular fields are polynomials
with coefficients in a fixed Hilbert space. The norm squared on
these slots for \(m_0+\sigma_{t_i}\) differs from that for
\(m_0+\nu\) by \(o(1)\), by convergence of finitely many scalar
moments and the uniform product norm bound. The latter fixed norm
is weakly lower semicontinuous. Increase the slot cutoff to get
a bounded common representative by orthogonality and truncation.
Its product equation holds on the singular law as well. Indeed
the low slots of the product use only the low slots of the input
and are polynomials in the angle, so equality for Haar gives
equality at every angle for each such projection. This also follows
by physical polynomial approximation, since the Haar component
uniquely determines every finite slot. Thus (SP1) holds at zero
width.

If \(\varphi\) is constant, the positive laws are product weights
in \(w\) only. Conjugate product Hardy division by an invertible
outer factor of the \(w\)-weight to obtain the same bound.
At width zero the singular \(w\)-support is compact of Haar
measure zero by porosity. The common closure is the direct sum
of product Hardy space and the singular closure. One verification
is to use polynomials uniformly bounded by 2, tending to 1 on
this compact set and to zero in Haar \(L^2\). To construct them,
choose smooth functions \(0\le u_i\le1\) equal to 1 near the set,
with \(\int u_i\,dm\to0\), and analytic \(f_i\) having real part
\(u_i\) and real value at zero. Then
\(1-\exp(-a_i f_i)\) does this for \(a_i\to\infty\) sufficiently
slowly, since \(\|f_i\|_2\le2\|u_i\|_2\) and
\(|1-e^{-a_i f_i}|\le a_i|f_i|\). Approximate these continuous
analytic functions uniformly by polynomials, with a harmless
rescaling. Multiplying any polynomial by the sequence separates
the two components, proving the direct sum. Use (XP1) on the
singular component and ordinary division on the product one.

Finally projection off the kernel gives a linear minimum-norm
solution for polynomial targets in the first root block. Density
and completeness yield all \(h_r\in H^2_z\). No uniform sup norm
estimate or conclusion for unrestricted \(\mathcal P_z\) follows
from this proof.

