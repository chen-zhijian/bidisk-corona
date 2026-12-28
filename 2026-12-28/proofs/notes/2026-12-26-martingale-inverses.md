# A martingale correction for moving directions

26 December 2026. A sufficient condition for uniform quadratic
approximation with no bound on the number of branches. The argument
uses the disk corona theorem, elementary martingale orthogonality and
(11) of the live supplement. It does not assume \(S_z\le1\).
A concrete family of direction sets is given separately.

## 1. Directions and the analytic constraint

Write \(\mathcal A=A(\mathbb D^2)\) and \(F\in\mathcal A^{1\times m}\),
\(\delta\le|F|\le1\) on the closed bidisk. Let \(\varphi\) be inner
on the disk, and let \(\nu\) be a probability on finitely many unit
numbers \(u\). Send \(dm(z)d\nu(u)\) to \((z,w)=(z,\varphi(z)u)\)
using boundary values, and call the resulting measure \(\mu\).
Then \(\mu\in\mathcal P_z\), since the conditional moments at \(w^k\)
are constant multiples of \(\varphi^k\). Put
\[
 A(z,u)=F(z,\varphi(z)u),\qquad
 \mathcal E=H^2_z(L^2(\nu)),\qquad
 \mathcal H=\overline{\mathcal A}^{\,L^2(\mu)}
                   \subset\mathcal E
\]
with the inclusion given by this same pullback. If \(\varphi\) is
constant, disk inverses at the finitely many points can be interpolated
in \(w\) and their coefficients approximated in \(H^2_z\), so an
exact inverse in \(\mathcal H^m\) of uniform norm already exists.
Assume it is nonconstant. The Wold decomposition in the \(z\)-variable
has slots \(\varphi^n K_\varphi\), \(n\ge0\), where
\(K_\varphi=H^2\ominus\varphi H^2\). Purity follows by point evaluation
inside the disk. Let \(P_{<N}\) and \(P_{\ge N}\) be the two associated
projections. In slot \(n\) the allowed angular functions in \(\mathcal H\)
are exactly the restrictions to the support of \(\nu\) of
\(\operatorname{span}(1,u,\ldots,u^n)\), tensored with \(K_\varphi\).
Indeed \(w^k g(z)\) has the factor \(u^k\varphi^k\), and all of
\(u^k\varphi^k H^2_z\) is in the closure by polynomial approximation.
This description requires no bound on norms of interpolation coefficients.

Use finite nested partitions \(\mathscr P_0,\ldots,\mathscr P_d\)
of the directions, starting with one cell and ending in singletons.
Zero mass cells are omitted. Write \(E_j\) for conditional expectation
in \(u\) at level \(j\), \(\Delta_j=E_j-E_{j-1}\), and let
\(a_{j-1}\) be the largest diameter of a cell at level \(j-1\).
No measurability in an extra parameter is needed. Choose one disk
corona column \(Y(z,u)\) on each branch, with
\[
                    A Y=1,\qquad \|Y\|_\infty\le K=K_{\delta,m}.
\]
This is an ambient column in \(\mathcal E^m\). Put \(Y_j=E_jY\)
and \(v_j=Y_j-Y_{j-1}\) for \(1\le j\le d\).

## 2. An exact ambient inverse and small low slots

Use \(\iota_A(X\wedge V)=(A X)V-(A V)X\), and define
\[
 B=\sum_{j=1}^d Y_{j-1}\wedge v_j,\qquad G=Y-\iota_A B .
\]
The summands defining \(B\) are orthogonal martingale differences
in the angular variable at each boundary \(z\). Hence
\[
    A G=1,\qquad \|G\|_{\mathcal E^m}\le K+K^2,\qquad
            \sum_j\|v_j\|_{\mathcal E^m}^2\le K^2 .               \tag{M2}
\]
These are independent of the depth. The following expansion retains
the factor \(A\) in its actual bidisk algebra form:
\[
 \begin{split}
  G&=(2-A Y_0)Y_0+\sum_{j=1}^d H_j,\\
  H_j&=\big(2-A(Y_j+Y_{j-1})\big)v_j .                           \tag{M3}
 \end{split}
\]
Indeed telescope \((2-A Y_j)Y_j\) while subtracting
\(\iota_A(Y_{j-1}\wedge v_j)\) at each step. The terminal
\((2-A Y_d)Y_d\) is \(Y\). Without the wedge correction the
mixed term in this identity would have a different form.

For **every** \(N\ge1\),
\[
            \|P_{<N} H_j\|_{\mathcal E^m}
               \le C K N a_{j-1}\|v_j\|_{\mathcal E^m}.           \tag{M4}
\]
To prove this use, for \(s=j,j-1\),
\[
 1-A(z,u)Y_s(z,u)
   =\mathop{\mathrm{avg}}_{t\in\mathscr P_s(u)}
                (A(z,t)-A(z,u))Y(z,t)
\]
with the conditional probabilities. In the projection applied to
this expression times \(v_j(z,u)\), one may replace \(F(z,w)\)
by its de la Vallée Poussin cutoff in \(w\) equal to one on
frequencies below \(N\) and vanishing above \(2N\). The omitted
difference is divisible by \(\varphi^N\) as a bounded analytic
function of \(z\) after either substitution. The retained polynomial
has norm at most an absolute constant and its \(w\)-derivative
has norm at most \(C N\) by Bernstein. Take the conditional average
of the norm bound and apply the orthogonal projection. This gives
(M4) first at fixed \(u\), then integrated. In particular (M4) uses
the diameter of the **parent**, which may exceed that of the child.

If instead one has any nested data with the exact congruence
\(A(\cdot,t)-A(\cdot,u)\in\varphi^{N_j} H^\infty\)
in each parent at step \(j\), then \(P_{<N_j}H_j=0\).
When the row itself is adapted in this exact sense and the \(N_j\)
increase, (M3) gives a uniformly bounded \(H^2\) inverse that is
adapted to the same filtration of jets. In fact before slot \(N_j\),
only terms indexed \(i<j\) and products with the corresponding
prefix of \(A\) enter, and are constant on each parent. This exact
abstract observation does not identify the polynomial flag of
\(\mathcal H\) with an arbitrary filtration.

## 3. A sufficient condition on the cost of polynomial labels

Consider a family of such measures, with finite depth varying
arbitrarily. Suppose that for each \(0<\tau<1\) there are integers
\(L_j\ge1\) and polynomials \(b_{j,I}(u)\) of degree at most \(L_j\)
for the cells \(I\) at level \(j\). They may vary with the measure.
Require, for all scalar labels \(c_I\),
\[
 \left\|\sum_{I\in\mathscr P_j}(b_{j,I}-\mathbf1_I)c_I
     \right\|_{L^2(\nu)}
       \le \tau\,2^{-j}\left(\sum_{I\in\mathscr P_j}
                              \nu(I)|c_I|^2\right)^{1/2}.         \tag{M5}
\]
Require also that for each fixed \(\tau\)
\[
 \sup_{\rm family,\ j\le J}L_j<\infty\quad(J<\infty),\qquad
 \lim_{J\to\infty}\sup_{\rm family}
                \sum_{j>J} L_j^2 a_{j-1}^2=0 .                 \tag{M6}
\]
Empty levels are omitted. The constants and sequence of tail bounds
in (M6) must be common, independently of the number of leaves.
The conjugate polynomials have (M5) as well, by conjugating labels.
The inequalities apply also to fixed finite-dimensional vector and
matrix labels with the Hilbert or Hilbert–Schmidt norm, by summing
squares of scalar inequalities.

**Claim.** For every \(\varepsilon>0\) there is a common budget
\(C_\varepsilon\) such that
\[
             b_{C_\varepsilon}(F,\mu)\le\varepsilon              \tag{M7}
\]
uniformly over this family, the inner function and the parent data.
No bound on the individual polynomial lifts in supremum norm is used.

### Proof of the claim

We first approximate \(w^M G\) in the ambient norm by an element
of \(\mathcal H^m\), with one common \(M\) for a chosen accuracy.
All powers of \(w\) on the pullback are \(\varphi^M u^M\).
The first term in (M3) belongs to \(\mathcal H^m\), since \(Y_0\)
depends only on \(z\), and \(\mathcal H\) is invariant under
algebra multipliers.

In a difference \(H_j\), treat
\[
             2v_j,\qquad v_j(Y_j+Y_{j-1})^{\mathsf T}
\]
as the two labels in the expression \(2v_j-
(v_j(Y_j+Y_{j-1})^{\mathsf T}) A^{\mathsf T}\).
They are constant, as functions of \(u\), on each cell at level
\(j\) and have total \(L^2\) norm at most \(C(1+K)\|v_j\|\).
At any boundary \(z\), replacing them by their interpolation using
(M5), or its conjugate version for the basis functions alone, costs
at most the indicated relative factor in their \(L^2(\nu)\) norm.
All coefficients so obtained remain analytic in \(z\), since
the interpolation bases depend only on \(u\).

Fix a level \(J\), and take \(M\ge1\) at least as large as every
\(L_j\) with \(j\le J\) in the entire family. For \(j\le J\)
use the negative-power label polynomials
\(\overline{b_{j,I}(u)}\). After multiplication by \(w^M\)
each monomial in a label has the form
\(\varphi^M u^{M-k} f(z)\), \(0\le k\le L_j\le M\);
it belongs to \(\mathcal H\), and so does its product with \(A\).
Thus \(w^M H_j\) is approximated in the required subspace at cost
\(C(1+K)\tau 2^{-j}\|v_j\|\).

For \(j>J\) set \(L=L_j,\ N=4L\) and discard \(P_{<N}H_j\)
at the cost of (M4). In the remaining portion, split the factor
\(F\) by the same smooth \(w\) cutoff at \(L\). The low part has
degree at most \(2L\), and the high part is divisible by \(w^L\).
Both have norm at most an absolute constant. Use positive-power
labels for the standalone \(2v_j\) and for the matrix multiplying
the low part. Use negative-power labels for the matrix multiplying
the high part. Finally apply \(P_{\ge N}\) to the resulting sum.
This is an approximation to \(P_{\ge N}H_j\) at cost
\(C(1+K)\tau 2^{-j}\|v_j\|\), by (M5) and contraction of the projection.

To see membership in \(\mathcal H\), the positive terms have
angular degrees \(0,\ldots,3L\) and only slots \(n\ge4L\) left.
In the negative-label terms, a \(w^a\) power with \(a\ge L\)
and a label \(u^{-k}\) with \(k\le L\) give
\(\varphi^a u^{a-k} f(z)\); every slot already has \(n\ge a\).
One may first approximate the high part by polynomials retaining
the factor \(w^L\), with uniform convergence for this particular
row and level. Projection respects the slot constraint. Multiplying
these approximations by \(w^M\) preserves membership and the norm.

It follows, by (M2) and Cauchy–Schwarz, that
\[
 \operatorname{dist}_{\mathcal E^m}(w^M G,\mathcal H^m)
      \le C_K\left(\tau+
          \left(\sum_{j>J} L_j^2 a_{j-1}^2\right)^{1/2}\right).   \tag{M8}
\]
The factor on the right is chosen arbitrarily small by first fixing
\(\tau\), then \(J\), then \(M\). Near-minimizing approximants \(V\)
have norm at most \(K+K^2+1\) by (M2). Since \(AG=1\),
\(\|w^M-FV\|_{L^2(\mu)}\) is at most the same approximation cost.

Use (11) with the coordinates interchanged, lower exponent zero,
upper exponent \(M\), and tolerance one:
\[
       F X+w^M H=1,\quad \|H\|_\infty\le s+1,\qquad
             \|X\|_\infty\le C(1+\log(M+2))^\gamma .
\]
Here \(s=S_z=S_w\) by the symmetry of the parent class, with no
assumption that \(s\le1\). Then \(X+H V\in\mathcal H^m\)
has a uniform budget and residual at most \(s+1\) times the approximation
cost. Choose that cost below \(\varepsilon/(2(s+1))\), and use
polynomial approximation in \(\mathcal H^m\), with one unit of
budget slack, to obtain (M7). This completes the proof.

Uniformity in (M5) and (M6) is substantive. For a near-uniform grid
the degrees needed to fit all labels can already be of the same
order as the reciprocal of the parent diameter. No claim is made
that the partitions can be chosen for arbitrary measures.
