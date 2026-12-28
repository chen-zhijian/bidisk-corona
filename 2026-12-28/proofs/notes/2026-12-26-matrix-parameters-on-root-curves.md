# Uniform division with a matrix parameter on root curves

26 December 2026. Working proof. This extends the scalar parameter
in [021, Theorem A](../../output/pdf/bidisk-corona-2026-12-24/notes/021-matrix-inverses-on-branched-covers.tex).
The dimension \(k\) of the parameter is fixed. The number of roots
\(d\) is unrestricted. No analytic labeling of the eigenvalues of
the parameter is required. Use the Euclidean norm on column spaces
and operator norms on maps between them.

## 1. Statement and fixed ingredients

Let \(F\in A(\mathbb D^2)^{1\times m}\) have
\(\delta\le |F|\le1\) on the closed bidisk. Given an analytic
contraction \(Q(z)\) on \(\mathbb C^k\), write
\[
 S_d(Q)(v_0,\ldots,v_{d-1})=(Qv_{d-1},v_0,\ldots,v_{d-2}),
 \qquad A(z)=F(z,S_d(Q(z))) .
\]
For \(d=1\) this means \(S_1(Q)=Q\).
There is an analytic column of operators \(Y\) such that
\[
           A Y=I_{kd},\qquad
                \sup_{z\in\mathbb D}\|Y(z)\|\le C(\delta,k).
                                                                  \tag{MP1}
\]
The estimate is independent of \(d\) and of the finite row length.
The column need not commute with \(S_d(Q)\). The proof also gives
the assertion for bounded analytic \(F\) and pointwise strict \(Q\)
by dilation and compactness in the fixed matrix sizes, with no
boundary calculus required in that case.

Here are the ingredients with their precise uses.

* At each \(z\), \(S_d(Q(z))\) is a contraction. The disk inequality
  for matrix polynomials gives \(\|A(z)\|\le1\). A disk inverse
  of \(F(z,\cdot)\), evaluated at the contraction, gives a
  **pointwise** right inverse \(D\) of norm \(\le C_\delta\)
  commuting entrywise with \(A\). Use algebra inverses by dilation
  and scalar correction. The disk assertion also follows from
  [Treil and Wick, Theorem 0.1](https://arxiv.org/pdf/math/0409494#page=4),
  with scalar output, \(p=\infty\) and gap lowered if necessary.
* For \(Q=0\) of size one, the row
  \(F(z,S_d(0))\) has a bounded analytic inverse column of norm
  \(\le C_\delta\) by [021, §3]. The required input is
  [Treil and Wick, Theorem 0.2](https://arxiv.org/pdf/math/0409494#page=5)
  for the bidisk with \(p=2\), scalar output and gap
  \(\min(\delta,e^{-1/2})\). Compress the adjoint estimate to the
  first \(d\) slots in \(w\), invariant for all the adjoints,
  then use the disk lifting proof in [021, §3].
* For a bounded analytic row of matrices with **output dimension
  at most \(k\)** on a simply connected subdomain of the disk,
  a bounded operator norm and bounded pointwise inverses give a
  uniformly bounded analytic inverse column. Apply the Riemann
  mapping theorem and Treil and Wick, Theorem 0.1 above after
  scaling, to the individual constant basis vectors. The column
  bound can pay a factor \(\sqrt k\).
* The disk partition and \(\bar\partial\) solution of [021, §4,
  (8) and the following pages] give the gluing step below. We use
  operator norms in that solution. Its integral estimate is
  independent of the dimension of the data.

## 2. A uniform local assertion for each fixed center

Fix a contraction \(Q_0\) of size \(k\). There is a neighborhood
of \(Q_0\) in matrix norm for which the following works on **every**
simply connected subdomain \(\Omega\subset\mathbb D\) with
\(Q(\Omega)\) in that neighborhood. All bounds and the neighborhood
may depend on \(Q_0,\delta,k\), but not on \(F,m,d,\Omega\).

Separate the zero eigenvalue of \(Q_0\), if any, by a small circle.
The Riesz projection \(P(Q)\) onto this cluster is holomorphic
near \(Q_0\). Put \(P_0=P(Q_0)\). The map
\[
          P(Q)P_0+(I-P(Q))(I-P_0)
\]
is close to \(I\) and carries each old spectral subspace to the
corresponding new one. Compose it with a fixed identification
of a Hilbert direct sum with the old splitting. This gives a
bounded holomorphic similarity with bounded inverse taking the
parameter into blocks \(Q_{\rm sm}\oplus Q_{\rm nz}\). Absent
blocks are omitted. At the center choose orthonormal bases
within each old spectral subspace, retaining a contraction
on each restriction. Apply the similarity in each of the
\(d\) slots at no extra norm cost. The same similarity in
each input copy reduces the entire row into the corresponding
blocks. Spectral calculus at noncontractive similar blocks below
is understood by this similarity, or by polynomial approximation
before conjugation.

### The cluster at zero

At the center \(Q_{\rm sm}^0\) is nilpotent. Put it in upper
triangular form by a constant unitary. Order the slots by
triangular index first. Then \(F(z,S_d(Q_{\rm sm}^0))\) is
upper block triangular with diagonal rows \(F(z,S_d(0))\).
Every off-diagonal block row has norm at most one by the
contraction at the center. Use the second ingredient successively
from the last block to the first to get a bounded analytic right
inverse with cost depending only on \(\delta,k\).

For a uniform perturbation estimate use the analytic row
\(R(z,t)=F(z,S_d(t))\) of norm at most one for \(|t|<1\).
Evaluation of its scalar entries at \(Q_{\rm sm}\), with the
tensor order chosen by slots, gives the desired row on this
block. This identity holds on polynomials and passes to their
limit. Choose a neighborhood where the spectra of the small
blocks are inside \(|t|<1/4\) and their resolvents on
\(|t|=1/2\) are bounded by a fixed constant. The Cauchy integral
for evaluation, with integrand
\(R(z,t)\otimes(tI-Q_{\rm sm})^{-1}\), gives by the resolvent identity
\[
  \|R(z,Q_{\rm sm})-R(z,Q_{\rm sm}^0)\|
                      \le C(Q_0,k)\|Q_{\rm sm}-Q_{\rm sm}^0\| . \tag{MP2}
\]
Shrink the neighborhood so the product of this error and the
center inverse norm is below \(1/2\). Correct on the right by
a Neumann series. The estimate is independent of the size \(d\)
of the matrix entries of \(R\).

### The nonzero spectrum

Take disjoint small disks about the distinct nonzero eigenvalues
at the center with closures missing zero. On their union choose
a logarithm, separately on each disk. The local holomorphic
matrix logarithm \(L=\log Q_{\rm nz}\) is bounded on a sufficiently
small neighborhood even at repeated eigenvalues, by fixed
resolvent contours. Put \(T=e^{L/d}\). Then
\[
      T^d=Q_{\rm nz},\qquad \max_{|j|\le d}\|T^j\|\le e^{\|L\|}.
                                                                  \tag{MP3}
\]
Conjugate \(S_d(Q_{\rm nz})\) by
\({\rm diag}(I,T^{-1},\ldots,T^{-(d-1)})\), taking the inverse
on the left. The result is the cyclic permutation with every
nonzero block equal to \(T\). The scalar Fourier matrix now
gives the direct sum of the \(d\) blocks \(\omega T\),
\(\omega^d=1\).

After these similarities the row is an analytic direct sum of
rows with output dimension at most \(k\). The norms and pointwise
right inverse norms are bounded independently of \(d,m\).
Indeed conjugate the original row and the pointwise inverse
from Section 1 and compress both to each diagonal block, using
the diagonal form of the row. No contractive estimate for \(T\)
itself has been assumed. Apply the third ingredient to each block
on \(\Omega\) and take the orthogonal direct sum. Its norm is
the largest of the block bounds. Transform back by the bounded
analytic similarities. This finishes the local assertion.

## 3. Joining the local inverses

The closed set of \(k\)-dimensional contractions is compact.
Take a finite cover by the neighborhoods just proved and its
Lebesgue number \(\eta>0\) in operator norm. All local constants
are now bounded in terms of \(\delta,k\). For the \(k^2\) scalar
entries of \(Q\) take the disk partitions of [021, (8)] with
oscillations below \(h<\eta/(8k)\), scaling the entries by a
fixed factor first if necessary. Take products of the partitions.
The sum is one, supports are locally finite, and the sum
\(\sigma\) of the absolute gradients obeys
\[
     (1-|z|)\sigma(z)\le C,\qquad
         \int_{Q_I}\sigma\,dA\le C|I|                          \tag{MP4}
\]
by the product rule and nonnegativity. Here \(Q_I\) is the usual
Carleson box of a circle arc \(I\), with normalized lengths.

Around the image of a point of each nonempty support take an
entrywise polydisk of radii \(2h\). The preimage contains the
support and its image in the contractions has diameter below
\(\eta\). Each connected component of the preimage is simply
connected by the maximum principle applied to each entry on
Jordan curves. Choose the local inverse on each component
separately and patch with the smooth partition. This gives a
bounded smooth column \(\Psi\) with \(A\Psi=I\),
\(L=\partial_{\bar z}\Psi,\ AL=0,\ \|L\|\le C\sigma\).

For clarity the correction uses a measurable pointwise inverse
\(D\) as in Section 1. Such a choice follows by evaluating one
frozen disk solution on \(S_d(Q(z))\) near each center and correcting
by the inverse of its pairing, then using a countable subcover.
All the entries still commute with the entries of \(A\).
Put \(H_{ij}=D_i L_j-D_j L_i\) for \(i<j\), and use skew extension.
The contraction \((\iota_A H)_j=\sum_i A_i H_{ij}\) gives
\(\iota_A H=L,\ A\iota_A=0\). The column estimates are
\(\|H\|\le\sqrt2\|D\|\|L\|\), \(\|\iota_A\|\le\sqrt2\|A\|\)
as in [021, (9)]. Solve \(\partial_{\bar z}V=H\) with
\(\|V\|_\infty\le C(\delta,k)\) by (MP4) and the integral
in [021, §4]. Now \(\Psi-\iota_A V\) is distributionally
holomorphic, bounded and a right inverse. This proves (MP1).

## 4. Arbitrary conditional probabilities on a fixed number of root sets

Take any law \(\mu\) of \((z,t)\) on the two-torus, with \(z\)
Haar and at most \(k\) conditional points of \(t\) for a.e. \(z\).
No analytic dependence of the conditional points or masses is
required. Form \(\nu\) on \((z,w)\) by taking all \(d\) roots of
\(w^d=t\) with equal conditional weights. For the analytic
closures there is a linear solution
\[
       F G=h,\qquad
       \|G\|_{L^2(\nu)}\le C(\delta,k)\|h\|_{L^2(\nu)}
                         \quad(h\in\mathcal H_\nu).              \tag{MP5}
\]

Indeed the \(d\) residue classes identify \(\mathcal H_\nu\)
isometrically with \(\mathcal H_\mu^d\) by
\(\sum_{j<d}w^j h_j(z,w^d)\), first on polynomials.
Multiplication by \(w\) becomes \(S_d(M_t)\). Decompose
\(M_z\) on \(\mathcal H_\mu\) into its pure and unitary parts,
in that order. The unitary part \(\bigcap_{j\ge0}z^j\mathcal H_\mu\)
is invariant under \(M_t\). Thus \(M_t\) and the grouped row
are lower block triangular, with the same order on the repeated
summands. The multiplicity of the pure part is at most \(k\).
In fact any orthonormal list of wandering vectors has conditional
Gram matrix equal to the identity a.e., by orthogonality to all
positive shifts in both orders and uniqueness of circle Fourier
coefficients. The conditional space has dimension at most \(k\).

On the pure part \(M_z\) is the vector Hardy shift and the
diagonal compression of \(M_t\) is multiplication by an analytic
contraction \(Q(z)\), by the shift commutant description.
Use (MP1) for the diagonal row there. On the unitary part,
the restriction of \(M_t\) commutes with the unitary and its
inverse. The spectral theorem gives the diagonal row by
\(F(\zeta,S_d(T_\zeta))\) on the fibers, with \(T_\zeta\) a
contraction. Take measurable disk inverses of \(F(\zeta,\cdot)\)
of bounded norm as in Section 3, now using scalar parameter
\(\zeta\) on the circle, and evaluate them at \(S_d(T_\zeta)\).
This gives a bounded inverse on that part. Solve first on the
pure part, then subtract its contribution on the unitary part
and solve there. The off-diagonal row costs at most one because
the original row acts by multiplication. This proves (MP5),
including the possibility of a zero pure or unitary part.

In particular \(\mathcal P_z\) is not needed for this assertion.
For target 1 the estimate also holds under domination by a fixed
multiple of such a law, with the square root of the domination
factor in the bound. Take the same solution and approximating
polynomials. For the semigroup measure this covers domination
by a bounded number of uniform cosets of a common cyclic subgroup
on each conditional fiber, with arbitrary measurable positions
and total weights and a common subgroup order \(d\).
The argument does not cover unbounded \(k\) with a common budget.
