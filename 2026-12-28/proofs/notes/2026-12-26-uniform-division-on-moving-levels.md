# Uniform division on moving levels

26 December 2026, approximation track. This is a character
version of a power test, using the disk corona theorem and
scalar disk interpolation. This gives
a class of two-variable inner functions substantially larger than
the monomials in [Conditional inverses](2026-12-26-monomial-conditional-inverses.md).
No endpoint bound \(S_z\le1\) is assumed.

Let \(A=A(\mathbb D^2)\) and fix \(m,\delta\) for
\(F\in A^{1\times m},\ \delta\le |F|\le1\) on the closed bidisk.
Every uniform bound below is over **all** these parent rows.
Write \(\beta_c(u)=(c-u)/(1-\bar c u)\) for \(|c|<1\).
Allow a nonempty family \(\mathscr P\) of scalar Schur functions
in \(A\). Consider the following requirement, separately for
each \(0<a<1\):
\[
     F G+\beta_c(P)Y=1,\qquad \|G\|_\infty,\|Y\|_\infty\le K_a
       \quad(P\in\mathscr P,\quad a\le |c|<1).                  \tag{UL1}
\]
Columns and the last coefficient can be taken in the algebra.
For each fixed instance a bounded analytic identity can be
dilated and corrected by uniform continuity of the data, with
at most a factor two in the budget.

## 1. A character test including arbitrary powers

Condition (UL1) is equivalent to the following test. For any
sequences \(F_j,P_j\) and **any** integers \(n_j\ge1\), every
character \(\chi\) of \(\ell^\infty(A)\) that annihilates the
entries of \((F_j)\) satisfies
\[
                  |\chi((P_j^{n_j}))|\in\{0,1\}.                \tag{UL2}
\]
An equivalent condition is uniform inversion of
\(P^n-\lambda\) modulo \(F\) on every compact annulus
of levels in the open punctured disk, for all \(n\ge1\). Here inverse modulo \(F\)
means an identity as in (UL1) with the displayed function
in place of \(\beta_c(P)\), bounding **both** coefficients.

First consider (UL1) **for the family of all powers**
\[
                        \mathscr P^{\rm pow}
                  =\{P^n:P\in\mathscr P,\ n\ge1\}.
\]
Then (UL2) is equivalent to this strengthened requirement.
Indeed if \(\chi((P_j^{n_j}))=\lambda\) in the open punctured
disk, apply the strengthened identity at that fixed level.

Conversely (UL2) gives a uniform inverse modulo \(F\) for
\(P^n-\lambda\) on **every** compact annulus in the open punctured
disk. Otherwise choose a sequence with budgets diverging.
The ideal generated in \(\ell^\infty(A)\) by the parent entries
and \((P_j^{n_j}-\lambda_j)\) is proper, and a character killing
it contradicts (UL2). The scalar sequence \((\lambda_j)\) has
character value in the same closed annulus, by compactness or
by inversion off it. For \(|c|\ge a\) choose
\(l=\lceil1/(-\log |c|)\rceil\) when \(|c|>e^{-1}\), otherwise
\(l=1\). Now \(\min(a,e^{-2})\le|c|^l\le e^{-1}\) and
\[
         u^l-c^l=\beta_c(u)D_{l,c}(u),
                     \qquad \|D_{l,c}\|_{A(\mathbb D)}\le2 .    \tag{UL3}
\]
The quotient is analytic after removing \(u=c\) and the boundary
estimate follows from unimodularity. Apply the annulus result to
\(P^{nl}-c^l\). This proves (UL1) simultaneously for the whole
power family. No limit of a resolvent with \(|c|\uparrow1\)
has been taken.

In fact (UL1) alone, with no power closure, already implies
(UL2). If \(P_j^{n_j}\) has character value \(\lambda\) of
interior nonzero modulus, the functions
\(H_j=\beta_\lambda(P_j^{n_j})\) factor into the products of
\(\beta_b(P_j)\) over all \(n_j\)-th roots \(b\) of \(\lambda\),
up to unimodular constants. These roots have separation products
\[
 \prod_{d\ne b}\rho(b,d)=
   \frac{n_j |b|^{n_j-1}(1-|b|^2)}{1-|\lambda|^2}
        \ge |\lambda| ,
\]
where the other roots are \(d\). We used the finite geometric
sum bound in the last inequality. All have modulus at least
\(|\lambda|\). The interpolation lemma below combines the
uniform inverses from (UL1) into an inverse for \(H_j\),
a contradiction. This finishes the equivalence. Varying powers
are important in this argument.

## 2. The interpolation lemma

For a finite set of points \(b_i\in\mathbb D\) with separation
products at least \(\gamma>0\), use scalar disk algebra functions
\(l_i\) with \(l_i(b_j)=\delta_{ij}\) and
\(\sup_{\mathbb D}\sum_i |l_i|\le C_\gamma\).
Here is a construction using the classical Carleson interpolation
theorem with uniform bound depending only on the separation
product. Interpolate all choices of signs, project onto the
first sign coordinates by averaging and use Bessel's inequality
in the signs. The resulting functions interpolate the individual
labels and have sum of squares bounded by the squared interpolation
constant. Square each function. To use disk algebra before
averaging, take radial dilations of the finite list of interpolants
and correct the finitely many value errors with the ordinary
Lagrange polynomials. Arbitrarily small cost suffices for the fixed
list. Empty products are one.

If \(FG_i+\beta_{b_i}(P)Y_i=1\) with bounds \(K\), put
\(B=\prod_i\beta_{b_i}\), \(G=\sum_i l_i(P)G_i\). Then
\[
  1-FG=B(P)\left[
     \left(\frac{1-\sum_i l_i}{B}\right)(P)
      +\sum_i\left(\frac{l_i}{\prod_{j\ne i}\beta_{b_j}}\right)(P) Y_i
                    \right].                                   \tag{UL4}
\]
All the displayed one-variable quotients are in the disk algebra.
The sum of the moduli of the quotients in the second term is at
most \(C_\gamma\) by the boundary bound and subharmonicity.
Thus both coefficients cost at most \(1+(1+K)C_\gamma\).
For a bounded number of such products multiply the identities
modulo \(F\). In detail if \(1-FG=BY,\ 1-FH=CZ\) then
\(1-F(G+BY H)=BC YZ\). This handles repetitions in different
groups, including a factor with a multiple zero.

## 3. Closure and examples

The families \(P=z,w\) satisfy (UL1) even with \(a=0\).
For instance choose a disk inverse \(G_c(w)\) of \(F(c,w)\);
dividing \(1-FG_c\) by \(\beta_c(z)\) preserves its supremum
norm on the torus. The same holds after disk automorphisms
of either input, which may vary freely between members.
By (UL2) a product of a **fixed** number of families satisfying
(UL1) again satisfies it, also with arbitrary independent
positive powers and unimodular factors. Thus \(zw\) has (UL1).
At zero and all sufficiently small levels the same conclusion
holds for \(zw\) by multiplying the two identities at zero
and using a geometric series for the perturbation \(zw-c\).

Let \(\mathscr B\) be any family of nonconstant finite
Blaschke products such that
\[
  b_j^{n_j}\circ\phi_j\ \text{has no constant limit of modulus
  strictly between zero and one},\qquad
   b_j\in\mathscr B,\ n_j\ge1,\ \phi_j\in{\rm Aut}(\mathbb D).    \tag{UL5}
\]
Limits mean locally uniform convergence in the open disk.
Then \(b(z)\) and \(b(w)\) satisfy (UL1) uniformly in this
family. More generally the same is true of
\[
                             b(P)
\]
if \(P\) has (UL1) and \(b(0)=0\), or without this latter
condition if \(P\) has (UL1) down to \(a=0\).

Indeed fix a compact annulus of levels \(\lambda\) in the open
punctured disk. The finite Blaschke products
\(U=\beta_\lambda(b^n)\) uniformly have no zero constant
rescaled limit by (UL5), passing to a convergent subsequence of
levels. Consequently there exist \(R<1,\epsilon>0\) independent
of \(U\) so that every disk \(D(x,R)\) in the pseudohyperbolic
metric contains \(y\) with \(|U(y)|\ge\epsilon\). Otherwise
take the radii to one, the thresholds to zero, and move the
centers to zero. The scalar argument of
[008, §7, (12)](../../output/pdf/bidisk-corona-2026-12-24/notes/008-corona-estimates.tex)
gives a bounded number of interpolating groups with a common
separation product. Explicitly, writing the zeros with multiplicity,
\[
 \sum_\alpha(1-\rho(x,\alpha)^2)
      \le \frac{1+R}{1-R}\sum_\alpha(1-\rho(y,\alpha)^2)
      \le 2\frac{1+R}{1-R}\log(1/\epsilon).
\]
Color the zeros so that any two in one group are at least
\(1/2\) apart, using the uniform bound on the number of
neighbors. In each color sum
\(-\log t\le C(1-t^2)\) for the remaining distances.
If \(b(0)=0\) every zero has modulus at least \(|\lambda|\),
by Schwarz's lemma. Now (UL4) proves uniform division modulo
\(F\) for \(U(P)\) and hence also \(b(P)^n-\lambda\), as
\(|\lambda|\) is bounded away from one. Apply (UL3).
These rules iterate at any fixed finite depth.

The converse for \(b(z)\) holds under failure of uniform
division. If (UL5) fails, pass to a subsequence with interior
nonzero limit \(\lambda\). By (UL1) for the power family one has
uniform division for \(\beta_\lambda(b_j^{n_j})\) in the last
entry. Compose in the first variable with \(\phi_j\), using
a parent precomposed with \(\phi_j^{-1}\) so that the parent
after composition is an arbitrary fixed admissible row.
Montel limits give a common inverse bound on that row, a
contradiction. Only a finite parent length is used here.

## 4. Arbitrary numbers of zeros

A sufficient condition for (UL5) is the following geometric
condition, with no dependence on the total degree. For every
source automorphism, among the transformed zeros of each member,
some angular interval of length at least \(\eta>0\) contains
no zero of modulus at least \(r_0<1\). Both constants must be
uniform. Indeed if a subsequence converges to a constant of
modulus \(0<c<1\), all the transformed zeros \(\alpha\)
escape every compact subdisk, counted with multiplicity
including the power. The measures
\[
              \sum_\alpha\log(1/|\alpha|)\,
                                        \delta_{\alpha/|\alpha|}
\]
have mass tending to \(\log(1/c)\). For \(u\) in a fixed compact
subdisk,
\[
  \frac{\log(1/\rho(u,\alpha))}{\log(1/|\alpha|)}
       =\frac{1-|u|^2}{|u-\alpha/|\alpha||^2}+o(1)
\]
uniformly as \(|\alpha|\to1\), by the disk automorphism formula.
Thus each weak limit has constant Poisson integral and must be
\(\log(1/c)\) times Haar. A subsequence of the empty arcs misses
the same smaller open arc, a contradiction.

For example, allow all the zeros in a fixed hyperbolic
neighborhood of the hyperbolic convex hull of a uniformly porous
closed boundary set. Both the set and multiplicities can vary.
Here porosity means every boundary arc contains a subarc of
length at least a fixed fraction of that arc missing the set.
Every image of the set under a disk automorphism has a gap of
uniformly positive length. For an automorphism taking \(a\)
to zero, apply porosity on an arc of length \(1-|a|\) in radians
centered at \(a/|a|\), with arbitrary center if \(a=0\).
The boundary derivative is at least \(c_0/(1-|a|)\) there for
an absolute \(c_0>0\). The image of the hull lies on the far
side of the geodesic joining the endpoints of a fixed-size
subgap. Over the middle third of this gap, points sufficiently
near the unit circle are outside the fixed neighborhood of this
half-plane, uniformly by rotation. To see this last fact directly,
a sequence of points tending to a middle boundary point and
another at bounded hyperbolic distance have the same Euclidean
limit, which is impossible in the closed far half-plane.
This proves the angular condition. It includes a bounded number
of hyperbolic geodesics with arbitrary endpoints and all zeros
on or uniformly close to them, by taking the finite endpoint set.
A single zero can be treated by any geodesic through it.

The geometric restriction cannot just be omitted in (UL1)
under failure. Take \(b_j=\beta_a(u^{N_j})\) for \(0<a<1\)
and \(N_j\to\infty\). These are products of an increasing
number of automorphisms and converge to \(a\) locally uniformly.
Even \(P_j=w b_j(z)\) cannot have (UL1) under failure. For
any fixed parent, precompose its second variable by the inverse
of automorphisms \(\psi_j\) tending locally uniformly to 1.
Compose the identities back by \(\psi_j\), so
\(P_j(z,\psi_j(w))\to a\), and take normal limits at level \(a\).

## 5. Conditional inverses for the actual laws

Suppose now that \(P\) ranges over algebra inner functions satisfying
(UL1) with \(P(0,0)=0\). For every origin probability
\(\nu\) and every parent, there is a column \(Y\) in the
analytic closure in \(L^2(\nu)\) with
\[
   \mathbb E_\nu[FY\mid P]=1,\qquad
              \mathbb E_\nu[|Y|^2\mid P]\le C^2 .                \tag{UL6}
\]
The constant depends only on the parent class and the single
bound \(K_{\delta/4}\). No number of atoms or regularity of the
law enters. Indeed \(P_*\nu\) is Haar, \(M_P\) is an isometry,
and \(1\in\ker M_P^*\). On its pure part use the notation of
[Conditional inverses](2026-12-26-monomial-conditional-inverses.md),
\(L(t)=e^* A_F(t)\) with \(e=1\). At \(|t|\le\delta/4\)
one has \(\|L(t)\|\ge\delta/2\) by the value at zero and
the geometric sum for the higher Taylor coefficients. At
\(\delta/4\le|t|<1\) apply (UL1) with \(c=t\) in the pure-part
homomorphism and evaluate at \(t\). This gives
\(\|L(t)\|\ge1/K_{\delta/4}\). The Hilbert-row disk corona
theorem solves \(L D=1\) with uniform column bound. The Wold
image of \(D\) has exactly the two conditional properties
in (UL6), by comparison of Fourier coefficients.

Consequently (MC3)–(MC6) there hold for this whole class of
inner functions with the new common constant. In particular
approximate null vectors of norm one under origin laws stay
a fixed positive distance from **all** measurable profiles
of any one of these functions, even if the function and the
orders of its factors depend on the law. The argument does not
exclude approximation by long sums of distinct profiles.

