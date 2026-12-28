# An auxiliary row on large product disks

26 December 2026. Working proof drawing on
[the auxiliary disk](2026-12-26-auxiliary-disk.md),
[adaptive splitting](2026-12-26-adaptive-localization.md) and
[the unrestricted length disk estimate](2026-12-26-disk-rows-of-unbounded-length.md).
In particular (A1)–(A3), (I1)–(I4) and (DR2) are inputs.
We extend the sharp auxiliary coefficient criterion from disk
rows to a class of bidisk rows. The parent and auxiliary
families are chosen independently.

## Form of approximation

Let \(\mathscr J\) be a nonempty family of bidisk algebra rows
\(J\) with \(\sup|J|\le1\) and arbitrary finite lengths. Identify
a row with its transpose when it is used as an output vector.
Assume that at each fixed accuracy \(\epsilon>0\), every \(J\)
has a uniform approximation to within \(\epsilon\) by a sum of
products
\[
             T_l(p_l)\cdots T_1(p_1)v,\qquad p_i=z\ \text{or }w.
                                                                    \tag{PD1}
\]
Use a bounded number of terms and factors, and bounded norms of
the disk algebra matrices \(T_i\) and input vectors \(v\).
The bounds may depend on \(\epsilon\), while the dimensions
of the finite Hilbert spaces may vary arbitrarily. Constants
can be incorporated by constant matrices. In particular no
degree bound on a disk function occurring in (PD1) is imposed.

Write \(D(x,R)=\{u:\rho(u,x)<R\}\) and set
\[
 r=\lim_{R\uparrow1}\inf_{\substack{J\in\mathscr J\\ x,y\in\mathbb D}}
         \ \sup_{D(x,R)\times D(y,R)} |J| .
                                                                    \tag{PD2}
\]
Use a fixed length \(m\) and gap \(\delta\) for the **whole parent
row** \(F\), with \(\delta\le|F|\le1\) on the closed bidisk.
Let \(\mathcal S\) be the infimum of \(s\) for which some \(K<\infty\)
works, independently of \(F,J\), in the algebra equation
\[
              FG+JY=1,\qquad \|G\|_\infty\le K,\qquad
                                      \|Y\|_\infty\le s.         \tag{PD3}
\]
Then \(r>0\) implies \(\mathcal S<\infty\) unconditionally. Under
failure of uniform division for the parents,
\[
 \boxed{\quad
  \mathcal S\ge1/r,\qquad \mathcal S<\infty\ \Longleftrightarrow\
    r>0,\qquad S_z\le1\ \Longrightarrow\ \mathcal S=1/r .
       \quad}                                                     \tag{PD4}
\]
Use \(1/0=\infty\). The lower bound holds without (PD1), under
the stated failure assumption. As usual an infimum at a sharp
coefficient means the existence of a finite primary budget at
each fixed **positive** slack.

## Freezing finitely many disk observations

For fixed accuracy, rescale (PD1) so the matrices and starting
vectors are contractions, with bounded outside scalar factors.
Freeze each product in order. Given the preceding frozen vector
\(v_{i-1}\), the next disk observation is
\(b_i(p_i)=T_i(p_i)v_{i-1}\). Its label \(v_i\) is some value
of \(b_i\) in the open disk. Collect all the differences
\(b_i-v_i\), by variable, into two rows \(B(z),C(w)\). Thus
their joint norm is bounded by a constant depending only on
the fixed accuracy. Use zero rows for absent groups. If \(J^0\)
is the final constant sum, then
\[
 J=J^0+E+[B,C]L,\qquad
      \|E\|_\infty\le\epsilon,\qquad \|L\|_\infty\le C_\epsilon .
                                                                    \tag{PD5}
\]
This follows by telescoping with the remaining matrices after
each difference. Transposes preserve Euclidean operator norms
also between different Hilbert dimensions. In particular
\[
 \|M_J^*u-(J^0)^*\otimes u\|
       \le\epsilon\|u\|+C_\epsilon\|M_{[B,C]}^*u\|              \tag{PD6}
\]
on **every** analytic Hilbert space in the weighted tests.
No cost per entry of \(J\) is involved.

Suppose first that (PD3) has no common finite budget. Choose a
sequence with joint costs diverging. For this fixed approximation
accuracy take all the observations above by (A3), applied to
the initial row \([F,J]\), so the costs for
\([F,J,B(z),C(w)]\) still diverge. The number of observations
is fixed before the sequence limit. Branch lengths can be
padded by zero or identity steps. Both rows \(B,C\) must
individually admit arbitrarily large disks of small norm along
that same sequence. More precisely there are
\(R_j\uparrow1,\ x_j,y_j\in\mathbb D\) with
\[
        \sup_{D(x_j,R_j)}|B|+\sup_{D(y_j,R_j)}|C|=o(1).
                                                                    \tag{PD7}
\]
Otherwise some subsequence and one of the two rows have a
fixed positive lower bound for the supremum on every disk of
a fixed radius \(R<1\). The quantitative unconditional part of
(DR2) gives a uniform inverse already for the parent and that
disk row, after a fixed rescaling. To get simultaneous disks
use the individual conclusions for each fixed radius and
tolerance and then diagonalize.

Also \(\limsup |J^0|\le 2\epsilon\). Otherwise (PD5) gives a
uniform inverse of \(J\) on the product
\(\{|B|<a\}\times\{|C|<a\}\) for a sufficiently small fixed
\(a>0\), by using \((J^0)^*/(J(J^0)^*)\). Apply (A2) twice,
first in \(w\) with \(z\) restricted and then in \(z\) with
\(w\) unrestricted, yielding a uniform inverse for \([J,B,C]\).
This contradicts the selected divergence. On (PD7) the norm of
\(J\) is therefore at most \(3\epsilon+o(1)\) by (PD5).
This shows \(r\le3\epsilon\) at every accuracy, proving
unconditional finiteness for \(r>0\).

## The two sharp inequalities

For the lower bound choose radii \(R_j\uparrow1\) and
\(J_j,x_j,y_j\) such that the supremum in (PD2)
is at most \(r+o(1)\). Recenter by independent disk
automorphisms in the two variables and use any **fixed**
parent precomposed by the inverse change. In (PD3) return to
the centered coordinates and take a normal limit of the
fixed-length columns \(G\). The residual \(1-FG\) for that
bounded analytic column has norm at most \(sr\) on the entire
open bidisk. No convergence of the varying auxiliary columns
is used. If \(sr<1\), Neumann inversion and passage by dilation
to algebra solutions give a uniform inverse of every parent,
contrary to failure.

Now assume \(S_z\le1\) and \(r>0\). By the Hilbert criterion
used in (DR2), including the smoothing there, it suffices to
show
\[
          \liminf\|M_J^*u\|\ge r
     \quad\text{if }\|u\|=1,\quad \|M_F^*u\|\to0                 \tag{PD8}
\]
on regular weighted tests. Suppose a subsequence has adjoint
norms at most \(r-\xi\), \(\xi>0\). Take fixed
\(0<\epsilon<\xi/4\) in (PD1). For these observations the
splitting (I1)–(I4) supplies vectors on all leaves, preserving
total squared norm and the squared norm after applying \(M_J^*\)
up to \(o(1)\). This uses the forward intertwining for rows of
arbitrary finite length. The sum of squared parent errors is
\(o(1)\), and the summed squared errors for the observation
rows are \(O_\epsilon(\eta^2)+o(1)\) at splitting tolerance
\(\eta\). First fix the number of observations by \(\epsilon\),
then take \(\eta\) to zero slowly along a subsequence.
Consequently there is a normalized leaf \(v\) with
\[
    \|M_F^*v\|+\|M_{[B,C]}^*v\|\to0,\qquad
                        \|M_J^*v\|\le r-\xi/2.                 \tag{PD9}
\]
Indeed discard leaves where the relative squared errors exceed
a slowly decreasing threshold. The lost total squared mass tends
to zero. On the remaining leaves use the weighted average of
the squared \(J\)-norms. Here \(B,C\) refer to the observation
rows of the chosen leaf.

By (PD6), \(|J^0|\le r-\xi/2+\epsilon+o(1)\). On the other hand
(PD9) precludes a common inverse for the parent together with
either observation row, also on every subsequence. Thus (PD7)
holds for these labels, and (PD5) gives
\(r\le r-\xi/2+2\epsilon\), a contradiction. This proves (PD8)
and completes (PD4). The argument also gives, for every such
singular test,
\[
 \liminf\|M_J^*u\|\ \ge\
 \lim_{R\uparrow1}\inf_{\substack{J\in\mathscr J\\x,y\in\mathbb D}}
                \sup_{D(x,R)\times D(y,R)}|J|.
\]
For rows of varying dimension the right side is defined by
norms on disks and does not require compactness in any fixed
coefficient space.

A failure of uniform parent division would therefore forbid a
class (PD1) with \(r>0\) lying in the parent ideals with uniform
coefficient bounds. This does not yet produce such a class.
