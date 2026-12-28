# Dyadic rectangles before and after each label

26 December 2026. Endpoint. Conditional on \(S_z\le1\)
and regular (19) in both coordinates at the original parent
with both marginals Haar. Combine
[Interior tests](2026-12-26-interior-tests-on-label-rectangles.md)
with [Radial and dyadic levels](2026-12-26-radial-and-dyadic-projection-levels.md).
All limits initially hold for fixed finite grids. The
dyadic partitions can have arbitrarily many cells even
for a fixed grid.

## 1. A measure constant on deterministic rectangles

Take fixed finite interval partitions of the labels, with
\(D=\{U\in I,\ V\in J\}\), \(I=(a,b]\), \(J=(d,c]\).
Use \(\mathcal D^z_s,\mathcal D^w_t\) of (RDP3),
and denote by \(R_{s,t}(\zeta,\omega)\) the product
cell. Level zero uses the entire circle. For each \(I\)
ending below one choose a late level \(r_I\in(b,1)\),
and for each \(J\) ending below one choose
\(l_J\in(c,1)\). Use the terminal level 1 otherwise,
meaning no averaging on that coordinate.

There are positive subprobabilities \(\sigma_D\) on
the torus with the following properties:
\[
 \begin{split}
   \sigma_D(1)&=\mu(D),\\
   \sum_J(\sigma_{I,J})_z&=|I|m,\qquad
   \sum_I(\sigma_{I,J})_w=|J|m.                                \tag{DRA1}
 \end{split}
\]
Subscripts \(z,w\) denote marginals. The measure on
each late cell of \((r_I,l_J)\) is constant relative to
Haar product whenever both late levels are interior.
With just one interior late level, that coordinate is
conditionally uniform in its late arc even given the
other variable.

For any early levels \(s<a,\ t<d\), allowing zero
also when the corresponding left endpoint is zero,
\[
 \boxed{\quad
 \sup_{\{g_B\}}
  \left|\int g_{R_{s,t}}\,d(\sigma_D-\mathbf1_D\mu)\right|=o(1),
 \qquad
       \sum_{B\in\mathcal D_s^z\times\mathcal D_t^w}
                   D_F(\sigma_D|_B)=o(1).
 \quad}                                                         \tag{DRA2}
\]
Here \(g_B\) ranges independently over the scalar unit
ball of the bidisk algebra on each early rectangle.
The argument of \(g_{R_{s,t}}\) is the physical pair,
and \(D_F(\lambda)=\sup_{\|G\|_\infty\le1}|\int FG\,d\lambda|\)
for algebra columns. In particular the early rectangle
probabilities agree in total variation. Taking just the
root gives the uniform analytic comparison and the dual
test at the same parent. The sum of all \(\sigma_D\)
has both marginals exactly Haar.

### Construction and proof

On \(D\) take the independent Poisson restarts of
(ITR6) at the two upper hits, using an unchanged exit
at a terminal level. Denote this sublaw by \(\theta_D\).
The upper level index on each coordinate is independent
of its own path by conditional uniformity of the label.
Thus the two marginal sums in (DRA1) hold for these
sublaws. Now average on the two late partitions,
conditionally independently given the cells, to obtain
\(\sigma_D\). The marginal sums are still exact, since
the first grid is common to an entire row of boxes and
the second to an entire column. By (RDP6),
\[
                     \|\theta_D-\sigma_D\|_{\rm TV}=o(1).       \tag{DRA3}
\]
Indeed use the unrestricted ordinary hit law on each
axis as a majorant before restriction to \(D\), and
take the sum of the two errors. Variation norms have
no factor \(1/2\).

For (DRA2), predict the early cells from the histories
at the lower hits, using (RDP4) and the arc prediction
following it. The error probability is \(o(1)\) both
for the physical pair and for the two restarted exits.
For the latter statement, on each axis the unrestricted
ordinary path through the upper hit followed by an
independent Poisson exit still has the ordinary law
of the earlier history and exit. Restricting to \(D\)
costs no more than the unrestricted error. In the root
case nothing needs to be predicted. For the functions
of the predicted cells apply (ITR1) and then the Poisson
evaluation at both upper hits. This proves the comparison
for \(\theta_D\), and (DRA3) transfers it. Apply (ITR2)
with independent unit columns including phases on the
predicted cells to get the second assertion. These
bounds use a single joint prediction error, with no
factor depending on the number of cells.

The box designation can also be recovered up to a
probability \(o(1)\) under \(\sum_D\sigma_D\). Use
\(U^0,V^0\) of (TSC4), clipping their real parts to
the unit interval, then use the given box partition.
For the original pair the recovery follows by uniformity
of individual labels and their second norm approximations.
Use (ITR7) and (DRA3) for the new pair. This does not
assert variation agreement between \(\sigma_D\)
and the old \(\mathbf1_D\mu\).

## 2. Point values at further levels

Fix a box \(D\) with both upper endpoints interior. For
\(r_I\le s<1,\ l_J\le t<1\), write \(E_{s,t}\) for
averaging with respect to Haar on the product cells,
and \(C_{s,t}g\) for the step function taking the
value \(g(z_{I'},w_{J'})\) on each cell \(I'\times J'\),
using the dyadic centers of (RDP3). The averaging is
also conditional expectation under \(\sigma_D\) on
positive cells by construction. Take any fixed list
of \(2k+1\) pairs of interior levels increasing strictly
in both coordinates, beginning at the two late levels.
Use \(E_j,C_j\) for these operators in order, starting
with \(j=0\). Uniformly on scalar or finite vector
analytic functions of norm at most one,
\[
 \boxed{\quad
 \sum_{i=1}^k\int |C_{2i-1}g-E_{2i-1}g|^2d\sigma_D
                              \le C\,\mu(D)+o_k(1).
       \quad}                                                   \tag{DRA4}
\]
The same estimate holds for independent choices of
unit analytic functions on each **initial** cell,
evaluating the function assigned there at the later
centers of its descendants. The functions must be fixed
across the list. Here \(C\) is absolute, and the limit
with subscript \(k\) holds for a fixed list before
increasing its length. No degree bound occurs.

### Proof of the sampling estimate

Write \(p,q,h\) for the preceding, current and following
pairs of levels of one of the triples in (DRA4).
Let \(B_p,B_q\) be the corresponding rectangles at a
random point of the sublaw \(\sigma_D\). Each marginal
is dominated by Haar by (DRA1). Thus by (RDP4) the
later side lengths divided by the corresponding earlier
ones tend to zero in probability. The point is outside
relative boundary strips of width \(\eta\) in the earlier
partitions except on mass at most \(4\eta\). It follows
that the product Poisson law \(\Pi_q\) from the centers
of \(B_q\) has mass \(o(1)\) outside \(B_p\) in first
mean. Use the Poisson tail estimate in each coordinate
and then \(\eta\downarrow0\).

For any function bounded by one on \(B_p\), the integral
over \(B_p\) against \(\Pi_q\) changes by \(o(1)\) in
first mean when the function is replaced by its Haar
averages on the \(h\) rectangles. To see this, restrict
first to the \(h\) rectangles meeting the product of
the arcs enlarged by \(M\) times the respective side
lengths of \(B_q\). Off this list the product Poisson
mass is \(O(1/M)\). On this list, (RDP5) in each
coordinate says that both ratios of fine to current
side lengths tend uniformly to zero in probability.
The logarithmic derivatives of the two kernels are
bounded by a constant divided by the corresponding
current length, so the relative oscillation of the
density on all listed cells tends to zero in probability.
The total variation estimate follows by boundedness
of the integrated absolute error and then \(M\to\infty\).
All these first mean errors are also \(o(1)\) in squared
mean because the quantities are uniformly bounded.

Consequently
\[
  C_q g-E_p g =
     \int_{B_p}(E_hg-E_pg)\,d\Pi_q+o_{L^2(\sigma_D)}(1).         \tag{DRA5}
\]
This uses analytic Poisson evaluation of the function
assigned at the initial rectangle, which contains \(B_p\).
The integral on the right has absolute value bounded by
\(C M_z M_w(\mathbf1_{B_p}|E_hg-E_pg|)\) at the random
point, where the two uncentered one-variable maximal
operators use Haar measure. Indeed decompose the kernels
into angular annuli of doubling radius starting with
the side lengths of \(B_q\). The annular upper bounds
are summable multiples of averages on arcs containing
the point. Equivalently the product averages are bounded
by the iterated maximal operator. Its Haar second norm
is bounded by the one-dimensional second norm estimate
applied twice by Fubini. Apply this bound **separately
on each \(B_p\)** after extending by zero, multiplying
by the constant density there, and sum to obtain
\[
  \|C_qg-E_qg\|_{L^2(\sigma_D)}^2
            \le C\|E_hg-E_pg\|_{L^2(\sigma_D)}^2+o(1).
\]
We also used contraction of conditional expectations
to bound \(\|E_qg-E_pg\|\). The martingale differences
on the intervals \([2i-2,2i]\) are orthogonal, and
the input has squared norm at most \(\mu(D)\). This
proves (DRA4).

## 3. A gap and a dual test in this finite model

For \(g=F\), every \(C_{2i-1}F\) has Euclidean norm
at least \(\delta\), by the bidisk gap. Thus one may
choose a single pair \(j\) of levels from the odd list
such that
\[
       \int (\delta-|E_j F|)_+^2d\sigma_D
                   \le C\mu(D)/k+o_k(1).                       \tag{DRA6}
\]
Moreover \(E_j F\) has mean of norm \(o(1)\) in the
following sense on **every early grid as in (DRA2)**:
\[
                  \sum_{B\ {\rm early}}
                   \left|\int_B E_j F\,d\sigma_D\right|=o(1).
\]
Use nesting and the constant column tests in (DRA2).
The chosen index can depend on the box. It can be
chosen within any fixed open interval of levels
strictly after the two late levels in each coordinate.

For the full algebra tests keep the uniform mixture of
odd indices. For independent analytic unit columns \(G_B\)
on the early grid,
\[
 \left|\frac1k\sum_{i=1}^k
       \int C_{2i-1}(F G_{R_{s,t}})\,d\sigma_D\right|
               \le C\mu(D)/\sqrt k +o_k(1).                    \tag{DRA7}
\]
Here one evaluates the column of the early cell at the
same dyadic center pair as the row. Apply (DRA4) to
the product and use Cauchy–Schwarz and (DRA2). The
choices are the same across the list of indices.
Thus one can have both a small dual norm and the
original pointwise gap on an interior finite measure.
A sufficiently slow diagonal of finite grids and list
lengths retains these conclusions, with errors summed
over each grid before passing to the next one.

The conditional means in (DRA6) can gain size on a
small interval of **profile** levels between the early
and late grids. The argument does not bound that gain.
Uniform density on a cell after the label gives no
uniform density on its ancestors before the label.
This is the remaining obstacle to using these averages
directly for strictness.

### Checks of the two input computations

On 200 polynomial tests in the disk models \(w=z^r\),
\(r=1,2,3,5,12\), with 1024 boundary points, (DPC2) for
the first coordinate and (DPC3)–(DPC4) gave absolute
errors below \(10^{-12}\). The tilted dual projection
uses the **full** Hardy projection before multiplying
back the two outer denominators. Truncating at index
\(r\) before this multiplication gives spurious
nonzero cross terms. On 300 random pairs of centers
of moduli below 0.987, quadrature on 32768 points
checked (RDP7), the normalizer and change of variable
(the last with relative scale one plus maximum density)
within \(10^{-11}\). For the radial model
\(X_k(z)=k^{-1/2}(z^{2^j})_{0\le j<k}\) the ratio
of depths at profiles 0.75 and 0.25 decreased from
about 0.100 at \(k=6\) to \(3.81\cdot10^{-6}\) at
\(k=36\). This tests the scale mechanism without
constructing any failing corona row.
