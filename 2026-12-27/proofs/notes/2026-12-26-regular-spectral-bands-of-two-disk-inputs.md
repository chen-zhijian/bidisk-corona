# Regular spectral bands of two disk inputs

26 December 2026. Both tracks. This is a statement about a given
singular space and the same parent row throughout. All matrix
sizes used to split the space may vary, without a bound.

Use the ultraproduct of the analytic Hilbert spaces \(H_j\) for a
fixed free ultrafilter. Denote the kernel of
\((M_{F_j}^*)_{\mathcal U}\) by \(K\), with the fixed row length
and gap of the preceding notes. Write \(\pi(a)\) for the adjoint
multiplication by a bounded analytic sequence, restricted to \(K\).
This is a conjugate-linear homomorphism. The word central means
commuting with all these actions and their Hilbert adjoints.
For members of this algebra centrality is equivalent to normality
by Fuglede's theorem. Allow \(K=0\). A family of multipliers is
central here if every moving selection is central.

## 1. An amplification lemma

Let \(\mathcal B_j\) be uniformly bounded nonempty sets of
multipliers. If every moving selection acts normally on \(K\),
then every diagonal selection with any finite number \(d_j\)
of entries acts normally on
\[
 K_d=\ker\big((I_{d_j}\otimes M_{F_j}^*)_{\mathcal U}\big)
                  \subset (H_j^{d_j})_{\mathcal U}.             \tag{RSB1}
\]
To prove this take \(L_{j,n}=(I+n M_{F_j}M_{F_j}^*)^{-1}\).
On the ultraproduct at fixed \(n\) these operators decrease
strongly as \(n\to\infty\) to the projection onto \(K\), and
likewise for the repetitions on the larger space. This follows
from the spectral theorem since the finite-\(n\) inverse commutes
with taking the ultraproduct.

For unit vectors \(v\) and \(b\in\mathcal B_j\) put
\[
 d_{j,n}(v,b)=
        \|L_{j,n}M_b v\|^2-\|M_b^*v\|^2 .
\]
For every fixed \(n\) the uniform lower limit on singular
vectors is nonnegative, by the norm equality of a normal
operator and its adjoint applied to the same vector. More
precisely, for each \(\epsilon>0\) there is an adjoint-error
threshold \(\eta>0\) such that \(d_{j,n}\ge-\epsilon\)
for all unit inputs with \(\|M_{F_j}^*v\|\le\eta\) and all
\(b\) on an ultrafilter-large set of indices. Otherwise
diagonally select errors tending to zero along the ultrafilter.
The same statement holds for \(d_{j,n}\le\epsilon\) for **some**
fixed \(n\). If it failed, choose \(n_j\to_{\mathcal U}\infty\)
and singular unit inputs with \(d_{j,n_j}>\epsilon\).
Monotonicity gives the violation in the limit for every fixed
\(n\), contrary to the same norm equality after strong
convergence. In these two selections use decreasing finite
intersections of the violation sets, cutting the chosen
integer off at \(j\), and put the vector zero off their union.

For an input of \(K_d\), normalize its components separately.
Those failing a fixed error threshold have total squared norm
tending to zero, by the definition of \(K_d\). Sum the preceding
bounds with weights the squared component norms. First use the
lower bound for each fixed \(n\), then the upper bound for one
\(n\) for each tolerance and monotonicity thereafter. This proves
the required norm equality on \(K_d\) and hence (RSB1).
In particular the diagonal selection intertwines both repeated
\(\pi_d(g)\) and \(\pi_d(g)^*\). All multiplier commutations
before taking adjoints of restricted actions are exact.

A useful consequence concerns \(b_i\), \(1\le i\le d_j\),
such that **every signed sum** is uniformly bounded and central.
Then the row and column built out of the actions \(\pi(b_i)\)
intertwine all repeated \(\pi(g)\) and \(\pi(g)^*\), in the
appropriate directions between \(K\) and \(K_d\). Indeed take
the larger diagonal selection indexed by all sign vectors,
using normalized counting measure. The embeddings of constants
and of first sign functions \(y\mapsto\sum_i\epsilon_i y_i\)
are isometries. These constant matrices and their adjoints
preserve the respective singular spaces, and intertwine in
both directions. Compress the diagonal operator between those
two embeddings in either order and use (RSB1).                (RSB2)

This argument also proves closure of central families under
moving scalar combinations of uniformly bounded total absolute
coefficient, by compressing a diagonal between constant scalar
columns with entries of moduli the square roots of the weights.
One cannot replace the large singular space by the ordinary
direct sum of fixed copies of \(K\) in this proof.

## 2. Interpolating levels

Let \(u,v\) be moving scalar bidisk algebra contractions.
Assume that **all moving disk algebra contractions** of \(u\),
and separately of \(v\), act centrally. For instance under
\(S_z\le1\) this holds on regular laws for arbitrary disk
contractions of the bases in (RIT3) of
[Recursive inner tests](2026-12-26-recursive-inner-tests-and-an-exactness-obstruction.md).

Let \(B_j\) be finite Blaschke products with simple zeros
\(a_i\) whose separation products are bounded below by a
common \(\gamma>0\). On \(K\) use the central orthogonal
projection
\[
                      E=\mathbf1_{\{0\}}(|\pi(B(u))|).
\]
For any moving bidisk algebra contractions \(h\), the actions
\(\pi(h(u,v))E\) commute with every \(\pi(g)\) and its
adjoint. For a fixed finite row \(h\) satisfying
\(\delta'\le |h|\le1\) throughout the **input bidisk** one has
\[
    \delta'^2 E\le
          E\sum_l\pi(h_l(u,v))^*\pi(h_l(u,v))E\le E.            \tag{RSB3}
\]
This uses the gap of the row as a function of the two inputs,
which need not follow from a gap just on their joint image.

Choose scalar disk algebra \(l_i\) with \(l_i(a_k)=\delta_{ik}\)
and \(\sum_i|l_i|\le C_\gamma\), by (UL4) in
[Uniform levels](2026-12-26-uniform-division-on-moving-levels.md).
Empty zero lists give zero projection, so omit them. Let
\(J:K\to K_d\) be the column of actions of \(l_i(u)\), and
\(J':K_d\to K\) their row. By (RSB2) both intertwine in
both senses and are bounded by \(C_\gamma\). On \(E K\),
\(J'J=I\), since \(1-\sum_i l_i^2\) is divisible by \(B\)
with bounded quotient. In particular \(P=J^*J\) commutes
with all actions and adjoints and \(P\ge C_\gamma^{-2}I\)
on this reducing subspace, which it preserves by normality
of \(\pi(B(u))\).

Write \(H_l=\pi(h_l(u,v))\) and \(D_l\) for the larger
diagonal action with entries \(h_l(a_i,v)\). Then
\[
             J H_l E=D_l J E.                                  \tag{RSB4}
\]
Indeed the functions
\[
     l_i(t)\,(h_l(t,s)-h_l(a_i,s))/B(t)
\]
are analytic in the bidisk algebra by the removable zeros,
and the sum of their moduli is at most \(2C_\gamma\) by the
torus bound and maximum principle. Thus their column of
adjoint actions is bounded uniformly, before and after
restriction, and the error in (RSB4) factors through
\(\pi(B(u)) E\). By (RSB1), each \(D_l\) commutes with
all repeated actions and their adjoints. It follows from
\(H_l E=J'D_l J E\) that the stated commutations hold.

The family of all moving disk functions of \(v\) acts on
the larger space also for individually chosen functions at
each diagonal entry. By (RSB1) these actions generate an
abelian \(C^*\)-algebra. At each character the values of
the row \(D_l\) have norm at least \(\delta'\). Otherwise
subtract the conjugates of those values from the disk rows
\(h(a_i,\cdot)\). The resulting rows have a common strictly
positive gap, so the one-variable corona theorem with dilation
and correction gives a bounded diagonal inverse, contradicting
the character. Therefore \(\sum D_l^*D_l\ge\delta'^2 I\).
Apply this bound to \(Jx,\ x\in EK\), and use (RSB4).
The resulting inequality has metric \(P\) on both sides.
Replace \(x\) by the inverse square root of that metric on
\(EK\) applied to \(x\), using commutation, to obtain (RSB3).
The upper bound follows from the original contraction.

## 3. A moving power at any interior modulus

More generally both conclusions hold with
\[
            E=\mathbf1_{(0,1)}(|\pi(u^n)|)                      \tag{RSB5}
\]
for **any** moving \(n\ge1\), or with the variables exchanged.
Here the spectral projections need only belong to the von
Neumann algebra. Commutation with every analytic action and
its adjoint suffices.

First restrict to the spectral annulus
\(a\le|\pi(u^n)|\le1-a,\ 0<a<1/2\). Partition it into
finitely many disjoint Borel pieces of diameter \(\tau\),
choosing on each a conjugate center \(c\) so the distance
to \(\bar c\) is at most \(\tau\), \(a\le|c|\le1-a\).
Use \(B(t)=\beta_c(t^n)\) with
\(\beta_c(t)=(t-c)/(1-\bar c t)\) on this piece. The roots
are uniformly interpolating with separation product at
least \(a\), by the geometric sum calculation preceding
(UL4). On the piece \(\|\pi(B(u))\|\le\tau/a\). All
bounds for the interpolation functions above depend only
on \(a\). Thus \(J'J=I+O_a(\tau)\) on the piece,
\(P\ge(2C_a)^{-2}I\) there for small \(\tau\), and
(RSB4) holds with operator error \(O_a(\tau)\). The
products \(J'D_l J\) commute with all actions and their
adjoints. This proves the commutation conclusion up to
\(O_a(\tau)\) for contractions tested on that piece.
Likewise the lower bound in (RSB3) has error \(O_{a,m'}(\tau)\)
for row length \(m'\), since both norms in (RSB4) are
bounded and the inverse square root of the metric is bounded.
All pieces reduce the actions, so the errors on the full
annulus are bounded by their maximum. Decrease \(\tau\)
to zero, then decrease \(a\) to zero by strong convergence.
No estimate at \(c=0\) or \(|c|=1\) is required.

These results hold for all such moving powers at once.
Let \(E_0\) be the complement of the join of the projections
(RSB5) for either variable and all moving powers, together
with all the zero projections of Section 2 on either input.
Any commutator of \(\pi(h(u,v))\) with an adjoint action,
and any spectral defect in the lower bound (RSB3), is
supported on \(E_0\). There every power of either input
is a normal partial isometry. In particular if the inputs
are inner, for every singular vector sequence representing
a vector in \(E_0 K\) the differences of (MDA1) vanish in
the ultralimit, uniformly over powers. To see this choose
the maximizing powers up to a vanishing error. On the
subspace where the action of an input vanishes, the calculus
reduces to the other disk by subtracting \(h(0,\cdot)\) or
\(h(\cdot,0)\) and dividing by that input. Thus only the
part where both first powers are unitary can obstruct (RSB3).

In particular the two-variable conclusion applies to every
moving disk function of \(uv\) on every interior spectral
band of a moving power of \(uv\). A product of two commuting
normal partial isometries with commuting adjoints is again
a normal partial isometry. The dispersed subspace left by
this argument need not be zero. The all-law hypothesis of
(MDA1) has not been proved for that subspace by localization.
