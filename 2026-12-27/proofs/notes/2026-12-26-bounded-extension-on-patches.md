# A uniform ambient bound for approximation on angular patches

26 December 2026. Working proof. We use (FV1) in the
arbitrary-marginal form of [Homogeneous moment estimates](2026-12-26-homogeneous-moment-estimates.md),
Sections 1–3, with its proof in
[Finitely many conditional values](2026-12-26-finitely-many-conditional-values.md).
Throughout \(A=A(\mathbb D^2)\) and \(F\in A^{1\times m}\)
has \(\delta\le |F|\le1\) throughout the closed bidisk.
There are no analytic moment assumptions on the laws here.

## 1. An ambient bound

Given any fixed \(d\ge1\) and tolerance \(\epsilon>0\),
there are \(a>0\) and \(K<\infty\), depending only on
\(m,\delta,d,\epsilon\), with the following property.
For every torus probability \(\sigma\), write
\[
   e_d(F,\sigma)=\inf_{v_1,\ldots,v_d}
         \int \min_{i\le d}|F(z,w)-v_i(z)|\,d\sigma(z,w)
\]
using measurable centers of norm at most one.
This is the integrated conditional infimum in (FV1), by
selection from a countable dense subset within arbitrary
slack. Then
\[
  e_d(F,\sigma)\le a\quad\Longrightarrow\quad
    \exists\,G\in A^m:\quad
      \|G\|_{\infty,\overline{\mathbb D}^2}\le K,\qquad
      \|1-FG\|_{L^2(\sigma)}\le\epsilon .                       \tag{BP1}
\]
The bound on the column concerns the whole bidisk.

To prove this, let \(b>0,K_0\) be the threshold and
quadratic budget of (FV1) in its arbitrary-marginal form,
at tolerance \(\epsilon/8\). Set \(a=b/3\) and choose
\(0<t<1/2\) with \(2t\le b/3\). For **every** other
probability \(\lambda\) on the torus, the law
\(\kappa=(1-t)\sigma+t\lambda\) satisfies
\(e_d(F,\kappa)\le(1-t)a+2t<b\), using the same centers
as for \(\sigma\) with arbitrary slack. Hence there is
an algebra column satisfying
\[
        \int |1-FG|^2d\sigma\le\epsilon^2/8,\qquad
        \int |G|^2d\lambda\le(K_0+1)^2/t .
\]
Here we allowed slack by asking for error \(\epsilon/4\)
on \(\kappa\). Put \(\lambda_0=t\epsilon^2/(8(K_0+1)^2)\).
The sum of these two left sides with weight \(\lambda_0\)
on the second is at most \(\epsilon^2/4\). Convex minimax
gives a single \(G\) for which it is at most \(\epsilon^2/2\)
for every \(\lambda\). Explicitly, use a finite subcover
from continuity with strict slack below \(\epsilon^2/2\).
The compact convex set of vectors of the finite cost list
over \(\lambda\) is disjoint from the closed orthant where
all costs are \(\ge\epsilon^2/2\). A separating nonnegative
normal, normalized to sum one, gives weights. Take the
weighted sum of the columns, using convexity of both squares.
Dirac measures and the maximum principle prove (BP1).
The proof also works for the supremum over probabilities
supported on a fixed compact set with a common covering
property, by using the pair of probabilities as the
compact convex variable.

## 2. Localizing in the second angle

Let \(R\ge1\) and let \(I_j\) be the \(R\) equal half-open
arcs of the second circle. For a probability \(\nu\), set
\[
     e_{d,R}(F,\nu)=\inf_{v_{ji}}
          \int\sum_j{\bf1}_{I_j}(w)\min_{i\le d}
                          |F(z,w)-v_{ji}(z)|\,d\nu .            \tag{BP2}
\]
For each fixed \(d,\epsilon>0\) (integer \(d\ge1\)) there
are \(a>0\), \(C<\infty\) depending on \(m,\delta,d,\epsilon\)
such that \(e_{d,R}(F,\nu)\le a\) implies the existence of a
Laurent column
\[
    Q\in w^{-L} A^m,\quad L\le C R,\qquad
    \|Q\|_{\infty,\mathbb T^2}\le C,\qquad
             \|1-FQ\|_{L^2(\nu)}\le\epsilon .                  \tag{BP3}
\]
The number of cells is unrestricted. No degree or separation
condition on \(F\) is used.

For the proof, take \(0<\epsilon\le1\).
Enlarge each \(I_j\) to the union \(E_j\) with its two
neighbors, with no repetitions if \(R\le2\). Apply (BP1)
at \(3d,\epsilon/8\), obtaining \(a_0,K\). The sum of
the unnormalized covering errors over these patches
is at most \(3 e_{d,R}(F,\nu)\), using the original
centers in their respective cells. Therefore patches
of positive mass for which the normalized restricted
law has error \(e_{3d}>a_0\) have sum of masses at most
\(3a/a_0\). On these patches and on null patches take
\(G_j=0\). On the others take the column from (BP1).
With a nonnegative normalized Fejér kernel \(\Phi_L\)
of degree \(\le L\) let
\[
        \psi_j={\bf1}_{I_j}*\Phi_L,\qquad Q=\sum_j\psi_j G_j .
\]
The weights sum to one, so \(\|Q\|_\infty\le K\)
on the torus. For every \(w\),
\(\sum_{j:w\notin E_j}\psi_j(w)\le C_1 R/L\), because the
unenlarged arcs then have distance at least \(2\pi/R\)
and the kernel has tail \(O(1/(L t))\) outside radius \(t\).
When \(R\le 3\) the outside sum is zero. Squared convexity
and \(\psi_j\le1\) thus give
\[
     \int |1-FQ|^2d\nu\le
           3(\epsilon/8)^2+3a/a_0+C_1(1+K)^2 R/L .
\]
Choose \(a\) sufficiently small and \(L=\lceil C_2 R\rceil\)
with \(C_2\) sufficiently large, after \(K\) is fixed.
This proves (BP3). The partition and the zero choices
avoid needing a bound on the conditional density
of the bad patches.

## 3. Consequence for high powers

At the same threshold one can divide \(w^R\) approximately
with a globally bounded analytic column, with constants
adjusted for the desired tolerance:
\[
  e_{d,R}(F,\nu)\le a'\ \Longrightarrow\
   \exists\,Y\in A^m:\quad\|Y\|_\infty\le C',\qquad
                 \|w^R-FY\|_{L^2(\nu)}\le\epsilon .             \tag{BP4}
\]
Indeed use the exchanged version of (11) of
[Moving fibers](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex)
with fixed slack. It gives a fixed bound \(C_0\) on \(H\)
when \(w^R=FX+w^L H\) for \(L>R\), and a bound on \(X\)
depending only on the fixed ratio bound for \(L/R\).
Apply (BP3) at tolerance \(\epsilon/(1+C_0)\) first,
increasing \(L\) above \(R\) if necessary, and take
\(Y=X+w^L H Q\). The power here is needed to compensate
for the negative frequencies. It cannot be suppressed
in (BP4) by formal cancellation.
