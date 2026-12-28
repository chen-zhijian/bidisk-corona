# Disk rows of unbounded length as auxiliary generators

26 December 2026. The parent \(F\in A(\mathbb D^2)^{1\times m}\)
satisfies \(\delta\le|F|\le1\) on the entire closed bidisk
throughout. The length of a disk row \(b\) below can vary through
**all finite integers**. The class \(F\) and the family of
auxiliary rows are chosen independently.

## 1. Exact finiteness criterion

Let \(\mathscr B\) be a nonempty family of disk algebra rows
with \(\|b\|_\infty\le1\) in Euclidean norm. Write
\[
 r=\lim_{R\uparrow1}\ \inf_{b\in\mathscr B,\ x\in\mathbb D}
            \sup_{u\in D(x,R)} |b(u)|,\qquad
 D(x,R)=\{u:\rho(u,x)<R\}
\]
using disk pseudohyperbolic distance. This is a monotone
limit. For \(p=z,w,zw\), denote by \(\mathcal S\) the infimum
of constants \(s\) such that for some finite \(K\) one has
\[
             FG+b(p)Y=1,\qquad
         \|G\|_\infty\le K,\quad \|Y\|_\infty\le s               \tag{DR1}
\]
with algebra columns for every \(F,b\) as above.
If \(r>0\), then \(\mathcal S<\infty\), **without** assuming
the non-strict endpoint. More precisely, under failure of
uniform division by the parents alone,
\[
      \mathcal S\ge1/r,\qquad
      \mathcal S<\infty\ \Longleftrightarrow\ r>0,\qquad
       S_z\le1\ \Longrightarrow\ \mathcal S=1/r.                \tag{DR2}
\]
Use \(1/0=+\infty\). The scalar finiteness criterion for
\(b(zw)\) is in [008, Theorem D and (12)](../../output/pdf/bidisk-corona-2026-12-24/notes/008-corona-estimates.tex).
For the sharp formula at fixed length compare [098, §7](../../output/pdf/bidisk-corona-2026-12-24/notes/098-the-slice-endpoint-and-constant-disk-limits.tex)
and (P10) in [Physical projections](2026-12-26-physical-projections.md).

The unconditional upper bound has this quantitative form. If
\[
    0<R<1,\quad 0<\epsilon<1,\qquad
    \sup_{D(x,R)} |b|\ge\epsilon\quad\text{for all }x,b,         \tag{DR3}
\]
then \(K,s\) can depend only on \(m,\delta,R,\epsilon\).
It also holds for \(p=P\) in any family of Schur functions
satisfying [Uniform division on moving levels, (UL1)](2026-12-26-uniform-division-on-moving-levels.md)
down to \(a=0\), with additional dependence on that one level
bound. The proof uses a product of disk interpolation factors
whose modulus is dominated by a constant times \(|b|\).

## 2. A product of interpolation factors dominated by the row

For each \(b\) satisfying (DR3) there is a finite Blaschke
product \(B\), possibly constant, with
\[
                  |B(u)|\le C_{R,\epsilon}|b(u)|                \tag{DR4}
\]
on the disk. Its zeros with multiplicity split into a bounded
number of finite sets with separation products bounded below,
all bounds independent of the length and degrees.

First \(|b|\ge\epsilon\) on the boundary. Indeed as \(x\)
tends to a boundary point the disk \(D(x,R)\) converges to it
in Euclidean diameter. Thus the region \(|b|\le\epsilon/2\)
is compact in the disk for each row. Take a maximal
\(1/4\)-separated set of centers \(x_i\) in this region.
It is finite and the closed disks of radius \(1/4\) cover the
region. One has
\[
       \sup_{a\in\mathbb D}\sum_i(1-\rho(a,x_i)^2)
                                      \le C_{R,\epsilon}.        \tag{DR5}
\]
To verify this choose \(R_1\in(\max(R,1/4),1)\). At each
\(x_i\) there is a point \(y_i\) within radius \(R\) with
\(|b(y_i)|\ge 3\epsilon/4\). Move \(x_i\) to zero.
The two values differ by at least \(\epsilon/4\). The
derivative submean estimate on the segment gives
\(\int_{D(x_i,R_1)}|b'|^2 dA\ge c(R,R_1,\epsilon)>0\)
by conformal invariance, also in vector norm. These enlarged
disks have bounded overlap by separation, using the invariant
area \(dA/(1-|u|^2)^2\). On each enlarged disk the quantity
\(1-\rho(a,u)^2\) is comparable to \(1-\rho(a,x_i)^2\)
by the disk automorphism formula. Finally
\[
 \int_{\mathbb D}(1-\rho(a,u)^2)|b'(u)|^2\,dA(u)
       \le\int_{\mathbb D}\log(1/\rho(a,u)^2)|b'(u)|^2\,dA(u)
       \le1
\]
by Green's formula after the change moving \(a\) to zero,
with normalized area. This proves (DR5).

At each center take the scalar contraction
\(q_i(u)=b(u)b(y_i)^*/|b(y_i)|\). Include in \(B\) all its
zeros in \(D(x_i,R_1)\), repeated according to multiplicity
and repeated again if selected by another disk.
There are boundedly many per center. In fact the
pseudohyperbolic distances to \(y_i\) are at most
\((R+R_1)/(1+R R_1)<1\), and the product is at least
\(|q_i(y_i)|\) by division by the corresponding finite
Blaschke product \(B_i\). The quotient \(q_i/B_i\) is Schur,
zero-free on \(D(x_i,R_1)\) and bounded below at \(y_i\).
Harnack's inequality for the negative logarithm of its
modulus bounds it below uniformly on the closed radius
\(1/4\) disk. There \(|B|\le|B_i|\le C |q_i|\le C |b|\).
Use \(|b|\ge\epsilon/2\) off the covered region. This proves
(DR4). By bounded multiplicity per center and the same
distance comparison, the zeros satisfy (DR5) with another
constant. Coloring at distance \(1/2\) as in (UL5) gives
the required separation products.

## 3. Disk ideal membership with uniform Hilbert bounds

For completeness the weaker fourth-power form of the disk
ideal estimate needed here has a short direct proof. If
\(B,b\) are contractions as above with \(|B|\le C|b|\), then
\[
               b H=B^4,\qquad \|H\|_\infty\le C'(C)             \tag{DR6}
\]
for a bounded analytic column in the disk. This is a special
case, with a nonoptimal exponent, of the circle of results
on Wolff's ideal theorem. See for background
[Holloway and Trent, pp. 1–2](https://arxiv.org/pdf/1304.2918#page=1).
We spell out why the bound needed here does not grow with length.

First dilate the data and append to \(b\) a small constant
to avoid zeros, so \(\|b\|_\infty\le2\). Work with these
smooth data, writing
\[
 q=b^*/|b|^2,\qquad
 \Omega=B^4\big(q(\bar\partial q)^{\mathsf T}
                     -(\bar\partial q)q^{\mathsf T}\big).
\]
This is a skew symmetric matrix,
\(\Omega b^{\mathsf T}=-B^4\bar\partial q\). With the
Hilbert–Schmidt norm one has
\[
 \|\Omega\|\le C_1|b'|,\qquad
 \|\partial\Omega\|\le C_1\big(|b'|^2+|B'||b'|\big).             \tag{DR7}
\]
Indeed the first derivatives of \(q\) cost at most
\(C_2|b'|/|b|^2\), the mixed derivative at most
\(C_2|b'|^2/|b|^3\), by analyticity. Each rank-one product
has Hilbert–Schmidt norm the product of Euclidean norms.

Let \(U_0\) be a smooth skew symmetric solution of
\(\bar\partial U_0=\Omega\) on the closed disk, for instance
by the Cauchy transform of a smooth extension with compact
support. Its boundary distance to analytic matrices in
\(L^\infty\) with Hilbert–Schmidt norm is at most \(C_3(C)\).
To verify this test against an analytic matrix polynomial \(g\)
with zero constant and boundary first norm one, using the
bilinear entrywise pairing. Factor \(g=u v\) with scalar
\(u\), matrix \(v\), both of Hardy second norm one. This
uses the scalar outer factor with \(|u|^2=\|g\|\) and the
disk Smirnov maximum principle, or first use
\(|u|^2=\|g\|+\eta\) and let \(\eta\) decrease. By Green the
pairing is bounded by the integral of
\[
           \|g'\|\|\Omega\|+\|g\|\|\partial\Omega\|
\]
against \(\log(1/|t|^2)dA\). The estimate (DR7),
Cauchy–Schwarz and
\[
 \int |b'|^2 \|x\|^2\log(1/|t|^2)dA\le16\|x\|_{H^2}^2
\]
give the required bound, and the same for \(B'\).
The last inequality follows by differentiating the tensor
product \(b\otimes x\) and using Green for the factors.
Use \(x=u,v\) and \(g'=u'v+u v'\).
By Hahn–Banach there is a bounded boundary matrix of this
norm inducing the same functional on the test polynomials.
Its difference from \(U_0\) has no negative frequencies.
Take the analytic extension of the difference and subtract
it from \(U_0\) with the corresponding sign so as to get
\(U\) with \(\bar\partial U=\Omega\) and the desired boundary
bound. Apply skew symmetrization, a contraction. Then
\(H=B^4 q+U b^{\mathsf T}\) is analytic, \(bH=B^4\),
and its boundary norm is at most a constant depending only
on \(C\). For each fixed regularization it is bounded in the
open disk, so the boundary estimate holds throughout.
Drop the extra entry by a normal limit as the appended
constant tends to zero and the dilation tends to one.
This proves (DR6) for each row with the same bound.

By (UL4) and the uniform level hypothesis, \(B(p)\) has an
inverse modulo \(F\) with both coefficient bounds uniform.
The same holds for its fourth power by multiplication.
Insert (DR6) at \(p\) to obtain (DR1), first with bounded
analytic coefficients and then in the algebra by simultaneous
dilation and scalar correction. This proves the unconditional
upper bound.

## 4. The lower bound and the conditional sharp formula

Assume failure of uniform division at the parent length and gap.
For \(p=z,w,zw\), choose \(R_j\uparrow1,\ b_j\in\mathscr B\),
\(x_j\in\mathbb D\) with
\(\sup_{D(x_j,R_j)}|b_j|\le r+o(1)\). Choose a bidisk
automorphism \(\Phi_j\) with \(p(\Phi_j(0))=x_j\).
By Schwarz–Pick on radial disks, \(p(\Phi_j(z,w))\) lies
in \(D(x_j,R_j)\) whenever \(\max(|z|,|w|)<R_j\).
If \(s r<1\) is feasible in (DR1), take an arbitrary fixed
parent, use it precomposed by \(\Phi_j^{-1}\) and compose
the identity back. Extract normal limits of the **fixed**
length columns \(G_j\circ\Phi_j\). No compactness of
\(Y_j\circ\Phi_j\) is asserted. The scalar residual for the
limit column has norm at most \(s r\) on the entire open
bidisk, giving a uniform inverse by a geometric series and
dilation. This contradiction proves the lower bound and the
finiteness criterion.

Finally assume \(S_z\le1\) as well. The Hilbert-space test
[098, Proposition 1] applies to the family \(b(p)\) of
variable lengths since it uses a fixed pair at the minimax
step, with pointwise combined squared column norms.
The norming tests can be taken with regular measures by
smoothing. For detail, in a strict violation of the Hilbert
operator bound at parameters \(L,s\), approximate the witness
\(x\) in the analytic closure by a polynomial. For convolution
by a torus approximate identity (positive with a small Haar
part), norms of this polynomial converge. The adjoint norm
of the combined row on the polynomial has limsup bounded by
its original adjoint norm. Indeed pair it with a column of
unit smoothed norm, rotate that column back inside the
average and use Cauchy–Schwarz on the averaged squared norms.
The rotation errors of the fixed polynomial and the fixed
combined row have mean square tending to zero in supremum
norm. The violation therefore persists, separately for every
instance.

For any regular unit witnesses with \(\|M_F^*x\|\to0\),
write \(X\) for the Wold function in the \(p\) direction,
\(\lambda=\log(1/|t|^2)\|X'(t)\|^2dA(t)\).
By (P3),(P10) of [Physical projections](2026-12-26-physical-projections.md)
the total mass is \(1-o(1)\) and
\[
        \|M_{b(p)}^* x\|^2=\int |b(t)|^2d\lambda(t)+o(1).
\]
The estimates there are uniform over finite Hilbert rows.
For any \(\epsilon>0\), fix \(R\) so that
\(\sup_{D(t,R)}|b|\ge r-\epsilon\) for every \(b,t\).
Where \(|b(t)|<r-2\epsilon\), the oscillation on this disk is
at least \(\epsilon\). This set has \(\lambda\)-mass \(o(1)\)
by [098, Lemma 2 and §9]. The packing proof uses the vector
derivative squared as in (DR5), with no dimension loss.
Thus the liminf of the adjoint norms is at least \(r\),
on letting \(\epsilon\downarrow0\) after taking the sequence
limit. This gives the last assertion of (DR2).

The criterion identifies when an auxiliary disk row of even
very large length suffices. Under failure there is no deduction
that the original parent admits such a row in its uniformly
bounded ideal. That missing condition is essential.

