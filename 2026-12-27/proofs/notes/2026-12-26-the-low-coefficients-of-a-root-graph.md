# The low coefficients of a root graph

26 December 2026. Approximation and endpoint. The first comparison
is unconditional. Fix the length and gap, use \(A=A(\mathbb D^2)\)
and \(\delta\le|F|\le1\) on the closed bidisk. Let \(d\ge1\),
\(t=t(z)\) be any disk algebra contraction, and put
\(g=w^d-t,\ I=\overline{gA}\).
Define three costs by infima of the maximum of the displayed
column and scalar norms in the algebra:
\[
 \begin{array}{ll}
  C_g:& \|G\|_\infty\quad\text{subject to }1-FG\in I,\\
  C_{d,t}:& 1=FG+w^d U+t V,\\
  C_d:& 1=FG+w^d U.
 \end{array}
\]
In the first line only \(G\) is charged. Then
\[
              \boxed{\quad C_g\asymp_{\delta,m} C_{d,t}.\quad} \tag{LCG1}
\]
In particular for \(t=\eta z^l,\ 0<a\le\eta\le1\), the
comparison is with \(C_{d,z^l}\) up to constants depending
also on \(a\). There is no dependence on the two powers,
relative size, separation from the unit circle or phase.

## 1. Unconditional proof

By (RG2) of [Root graphs](2026-12-26-sharp-delayed-division-on-root-graphs.md)
there is a uniformly bounded \(J\) with \(w^d-FJ\in I\).
Then \(t-FJ\in I\) too, proving the bound on \(C_g\) from
the second equation by substitution. Conversely for any
\(0<\xi<1\) there exists an integer \(k\ge c_\xi d,\ k\le d\),
such that each \(R\in I\) has a decomposition
\[
              R=t V+w^k W,\quad
       \|V\|_\infty\le(1+\xi)\|R\|_\infty,\qquad
       \|W\|_\infty\le(2+\xi)\|R\|_\infty .                      \tag{LCG2}
\]
To see this let \(j=\lfloor\xi d/4\rfloor,\ k=j+1\),
and let \(\mathcal S\) in the \(w\) variable have coefficients
one through \(j\), decreasing linearly to zero at \(d\)
and zero thereafter. It is \(d/(d-j)\) times the Fejér
multiplier \((1-|n|/d)_+\) minus \(j/(d-j)\) times the one
at \(j\), omitting the second when \(j=0\). Thus the norm
is at most \((d+j)/(d-j)\le1+\xi\).

For \(R=(w^d-t)P\) one has
\(\mathcal S R=-t\,\mathcal S P\). For fixed \(z\) the
function \((1-\overline{t(z)}w^d)P(z,w)\) has norm on the
circle equal to that of \(R(z,\cdot)\). Its image under
\(\mathcal S\) is exactly \(\mathcal S P\). This proves the
bound on \(V=-\mathcal S P\), with no analytic conjugate used
in the definition of \(V\). The estimate also gives convergence
of these columns on a uniformly Cauchy sequence of such \(R\)'s.
Use the remainder \(R-\mathcal S R\) for the second term.
This proves (LCG2), including \(t=0\) and the full closure.

Replace \(w^k\) using (11) with upper exponent \(d\), or
use the identity at \(k=d\). The ratio is bounded at fixed
\(\xi\). For \(R=1-FG\), \(C_g\ge1\) by evaluation at any
point of the graph, and this proves the other bound in (LCG1).

It also follows that in the quotient of [Power chains](2026-12-26-power-chains.md)
the classes of uniformly bounded sequences \(R\in I\) form
exactly the ideal
\[
                         [w^d]\mathcal R+[t]\mathcal R .         \tag{LCG3}
\]
Use (LCG2) in one direction and the two differences involving
\(J\) in the other. The assertion concerns the image of the
bounded sequences in the closed ideals, not multiplication
by the single class \([g]\) alone.

## 2. Exact possibilities at the non-strict endpoint

Assume \(S_z(m,\delta)\le1\). For an arbitrary nonempty
collection \(\mathscr C\) of pairs \(F,I\) with
\[
                g=w^d-\eta z^l,\qquad d,l\ge1,\qquad 0\le\eta\le1
\]
use the convention of [Graph residual, (GR3)](2026-12-26-graph-residual-and-slice-coefficient.md).
Phases can be removed by rotations. First, uniform full
inversion on this collection gives \(S_{\mathscr C}=B_{\mathscr C}=0\).
Otherwise:
* If \(\sup C_{d,\eta z^l}=\infty\), then \(S_{\mathscr C}=\infty\)
  and \(B_{\mathscr C}=1\).
* If \(\sup C_{d,\eta z^l}<\infty\), put
\[
  \eta_*=\sup\{\beta\in[0,1]:
        \ \sup_{\mathscr C:\,\eta<\beta} C_d<\infty\},
\]
  counting an empty supremum of costs as zero. Then \(\eta_*>0\)
  and
\[
       \boxed{\quad S_{\mathscr C}=1/\eta_*,
                   \qquad B_{\mathscr C}=\sqrt{1-\eta_*^2}.
                  \quad}                                      \tag{LCG4}
\]
For a fixed \(0<\eta\le1\) this gives \(S=1\) if \(C_d\)
is uniformly bounded and \(S=1/\eta\) otherwise in the
second case. In the first case the assertion is immediate
from (LCG1) and (GR3). In the second, a common bound \(K\)
on solutions of the second equation implies a common bound
on \(C_d\) for \(\eta<1/(2K)\) by dividing by
\(1-\eta z^l V\), proving strict positivity.

Here is the proof of (LCG4). Use the singular vectors of
(GR3), \(\|x\|=1,\ \|M_F^*x\|\to0\), and the orthogonal
decomposition up to \(o(1)\) of (PG1) in
[Moving graphs](2026-12-26-projection-on-moving-power-graphs.md)
with \(t=w^d,\ v=z^l\) in that notation. The first digit
is high (1) or low (0) in \(w^d\), the second in \(z^l\).
All four pieces are singular. The simultaneous low part
\(x_{00}\) is \(o(1)\) by the bounded equation defining
\(C_{d,\eta z^l}\), applied in adjoint form to \(x_{00}\).
Likewise both low-\(w\) parts are \(o(1)\) whenever \(C_d\)
is uniformly bounded. In that situation (RG9) gives
\(\|R_g x\|=o(1)\), with \(R_g\) projection onto \(\ker M_g^*\).

For \(\eta\) converging to \(\eta_0<1\), (PG3) gives
\[
                  \|R_g x\|^2=(1-\eta^2)\|x_{01}\|^2+o(1).
\]
For \(\eta\to1\), (RG9) removes the whole high-\(w\) part
and (PG4) removes \(x_{01}\), giving the same formula.
If \(\eta_0<\eta_*\) then \(C_d\) is bounded along the tail
by definition. Taking subsequences and applying (GR3)
therefore gives \(B_{\mathscr C}^2\le1-\eta_*^2\).

When \(\eta_*<1\), for each \(\eta_*<\beta\le1\) the
subcollection with \(\eta<\beta\) has unbounded \(C_d\).
There are unit tests there with
\[
                   \|M_F^*x\|+\|M_{w^d}^*x\|\to0.              \tag{LCG5}
\]
Indeed apply the separation proof of (GR3) without the ideal
term to the augmented row \((F,w^d)\). The individual
inverse of \(F\) permits the exact column correction.
This needs only boundedness of this row and its individual
inverses. No new endpoint hypothesis or normalization of
the augmented row is involved. The high-\(w\) part is now
\(o(1)\) and so is \(x_{00}\) by the common rectangular
cost. Thus \(\|x_{01}\|\to1\). The same formulas give
\(B_{\mathscr C}^2\ge1-\beta^2\). Send \(\beta\downarrow\eta_*\).
If \(\eta_*=1\) this lower inequality is automatic.
The uniform residual coefficient follows from (GR3).

In particular (LCG4) includes (OC1) after exchanging coordinates
and using the one-power equation in the other coordinate with
a uniform budget for \(\eta\ge a>0\). The classification
identifies the joint low obstruction in terms of a uniform
boundedness problem. It does not supply such a bound on
arbitrary families. If both exponents can tend to infinity
for every fixed parent, a common rectangular bound would
already imply full inversion by Montel and dilation.

