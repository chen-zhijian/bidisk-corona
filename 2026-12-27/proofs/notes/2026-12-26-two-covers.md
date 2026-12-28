# Two finite covers with different local choices of coordinate

26 December 2026. Working proof, using the disk tools in [021],
the product Koszul estimate from [036, Lemma 3] and
[the exterior formula](2026-12-26-concentrated-weights.md),
[IG](2026-12-26-inner-graph-widths.md) and
[BC](2026-12-26-local-critical-values.md).

## The equation and a pointwise bound in every exterior degree

Take two nonconstant finite Blaschke products \(a(z),b(w)\).
For a bidisk algebra row with \(\delta\le |F|\le1\) put
\[
    A(t)=F(\mathcal Z_a(t)\otimes I,I\otimes\mathcal W_b(t)),
    \qquad E=K_a\otimes K_b,\quad t\in\mathbb D.                 \tag{TC1}
\]
The matrices are multiplication by the indicated variables in
the respective Wold frames. For every \(t\), the Koszul complex
of \(A(t)\) on \(E\) is exact. In exterior degrees zero and one
there is a right inverse on cycles of norm \(C_*(\delta)\)
independent of the cover degrees and row length.
The differential has norm at most one in each exterior degree.

Indeed on \(H^2(\mathbb D^2)\), if \(Dh=0\) for \(D=\iota_F\),
a lift is
\[
 H_z\wedge h + D P^w_{<0}(B\wedge h)
             =H_w\wedge h-DP^w_{\ge0}(B\wedge h),
\]
with the notation of [036, (5)]. The two expressions have
respectively nonnegative \(z\) and \(w\) indices, because
\(B\wedge h\) has no strictly negative pair. Applying \(D\)
gives \(h\). Wedging by a bivector on arbitrary exterior degree may cost
a dimension factor. We need only
degrees zero and one below, for which wedging by a bivector
has norm at most its Hilbert norm (a one-vector wedge can be
placed on the left). Accordingly use \(C_*(\delta)\) for
degrees zero and one, and \(C_*(m,\delta)\) in other degrees.

Here is the quotient argument with this convention. If the
complex has this bound on the relevant degrees, and \(T\) is an
isometry commuting with the entries, pass to the quotient by
its range, using the orthogonal quotient norm. A quotient cycle
has a minimal lift \(u\) with \(Du=Tv\), where \(Dv=0\),
\(\|v\|\le\|u\|\). For degree zero use \(v=0\).
Solve \(Dx=v\), then solve \(Dy=u-Tx\). The class of \(y\)
is the required lift at cost at most \(C(1+C)\). Both quotient
and differential here act degree by degree. Apply this first to
multiplication by \(\beta_t\circ a\), then by \(\beta_t\circ b\),
still an isometry on the remaining product since it acts on the
other variable. The two orthogonal quotients identify with
\(E\) through the normalized reproducing kernels in the two
Wold variables as in [021, p. 5]. Compression of the differential
gives exactly (TC1), proving the bound with the indicated degree
convention.

In particular a holomorphic right inverse for \(A\) can be glued
from bounded local ones on labels of a partition (8) of [021].
In a disk coordinate, if \(A\Psi=P\) for an analytic matrix \(P\)
and \(L=\partial_{\bar t}\Psi\), then \(AL=0\). Solve
\(\iota_A H=L\) by the minimal Hilbert lift on degree-one cycles,
a measurable operator of norm at most \(C_*(\delta)\) on cycles.
For instance it is given by the pointwise limit of regularized
pseudoinverses. Apply [021, p. 9] to
\(\partial_{\bar t}V=H\) and take \(\Psi-\iota_A V\).
The correction uses no pointwise commuting inverse for (TC1).

## A finite sequence of subdivisions

A region consists of two domains \(T\subset T^+\) in the parameter
disk with finitely many constraints
\[
     |p_j(t)-c_j|<s_j,\qquad |p_j(t)-c_j|<2s_j,                  \tag{TC2}
\]
respectively, where \(p_j\) are scalar Schur functions and
\(0<s_*\le s_j<1/16\). Use a connected component for the first
list and the containing component for the second. Initially
both are the whole disk. A state also records two components
\(X\) of \(a^{-1}(T^+)\), \(Y\) of \(b^{-1}(T^+)\).
All domains here are simply connected by the maximum principle
applied to each constraint on a Jordan curve. Each component
in the source maps properly onto \(T^+\) by its respective
finite product. At \(t\in T\), the pseudohyperbolic disk of
radius \(s_*/4\) lies in \(T^+\) by Schwarz–Pick and connectedness.

The following stopping and subdivision rules suffice.

* Stop if \(T\) lies in a pseudohyperbolic disk of radius
  \(r_0=1/(8C_*)\) (enlarge \(C_*\) to at least one).
* Stop if \(a\) has no critical point in \(X\), or if \(b\)
  has none in \(Y\). The choice of side may vary by state.
* Otherwise choose a new \(p,s\) as in (TC2), possibly depending
  on the state. Require the same rules to succeed for every
  \(c\in p(T)\), each component of \(T\cap\{|p-c|<s\}\) and the
  containing component of \(T^+\cap\{|p-c|<2s\}\), with all
  pairs of new source components lying in \(X,Y\).
  Only nonempty domains are used.

If the number of subdivisions along any path is at most \(d\),
then
\[
       A(t)U(t)=I_E,\qquad \|U\|_{H^\infty}\le C(\delta,s_*,d).
                                                                    \tag{TC3}
\]
This gives (IG5) with \(q=a,\ B=b\), and also in the opposite
order, by (IG6) and disk lifting. It allows the full arbitrary
width conclusions of IG for such a pair. There is no claim of a
bound independent of \(d\) or \(s_*\).

## Proof of the subdivision rule

Use \(P_X(t),P_Y(t)\) for the spectral projections onto the roots
over \(t\) in the two components. Put \(P=P_X\otimes P_Y\).
We prove on \(T\) a holomorphic solution
\[
          AU=P,\qquad U=(I_m\otimes P)UP.                        \tag{TC4}
\]
The projections are holomorphic by local spectral contours, and
the estimates (BC3)–(BC4) apply to the entire list of components
over \(T^+\), using radius \(s_*/4\). For all pairs both square
estimates follow by tensoring the individual analysis and
synthesis operators. In particular their constants depend only
on \(s_*\).

For the small disk stop take a full right inverse at the center
and use the Neumann correction as in [021, (6)]. Here \(A\)
is an analytic contraction by the pointwise compression above.
Compress the resulting column by \(P\) as in (TC4), using
commutation of \(P\) with every entry of \(A\).

For the second stop suppose \(a\) unramified in \(X\).
The proper map \(a:X\to T^+\) is a conformal isomorphism by
simple connectivity. Write \(x\) for its inverse. On the
simply connected domain \(Y\) solve
\[
                     F(x(b(w)),w)h(w)=1
\]
by disk division with the uniform scalar corona bound. For
\(t\in T\), use the corresponding column of functions of
\(\mathcal W_b(t)\) with the germ of \(h\) at roots in \(Y\)
and zero at all other roots, including multiplicities. This is
holomorphic in \(t\) by local functional calculus. Its norm is
uniformly bounded by disk interpolation on
\(\{\rho(b(w),t)<s_*/4\}\) as in (BC3), prescribing \(h\) on
the part in \(Y\), zero elsewhere. The resulting column tensored
with \(P_X(t)\) solves (TC4). Indeed \(x(b(w))\) equals \(x(t)\)
modulo \(b(w)-t\) near each root in \(Y\). Thus substitution
at multiple roots uses the whole jet and the equation holds.
The case of \(b\) unramified interchanges the two variables.

At a subdivision use [021, (8)] on the new \(p\) in a conformal
disk coordinate of \(T\), with oscillation \(<s/2\). For a label
take \(c\) to be a point in its image. On each component of the
resulting enlarged neighborhood \(\{|p-c|<s\}\cap T\) the
inductive columns for all the new source pairs sum to a solution
of \(AU=P\). This follows from additivity of spectral projections,
and the norm is bounded by (TC4) and the two tensor square
estimates, independently of the number of pairs. Glue these
local choices by the degree-one correction after (TC1), then
compress by \(P\). This proves (TC4) with a constant depending
only on the stated data and remaining depth. At the initial
state it proves (TC3).

For example take angularly separated regions for the two
critical value sets, with Euclidean distance at least \(h>0\).
The first subdivision with \(p(t)=t,\ 4s<h\) always leads to
a regular side. Either list may be extremely dense within its
own region. The next section tests what happens if the difficult
regions coincide.

## A family defeating every fixed subdivision budget

Write \(H=1/100\), \(h_j=2^{-j}H\). In the parameter disk take
the points
\[
 u_{jk}=(1-h_j)e^{i(k+1/2)h_j},\qquad
        0\le j\le J,\quad 0\le k<2^j.                          \tag{TC5}
\]
There is a finite Blaschke product \(a_J\) with a distinguished
sheet off disjoint radial slits from each of these points to the
circle, with every slit starting at a simple branch point incident
to the distinguished sheet. To construct it, take a main disk and
one auxiliary disk for each slit. Cut the main disk at all the
slits, each auxiliary disk only at its own slit, and identify the
opposite banks crosswise by equality of the target coordinate.
The angles of the slits are distinct. Use the square root of the
centered target coordinate at the tip of each slit. These charts
give a connected surface with a finite proper holomorphic map to
the disk. Properness follows also from the finite covering by
ordinary or two-sheeted local models above small compact disks.
The surface is simply connected. For example, trim all sheets to
a closed concentric disk containing every tip in its interior.
With \(n\) slits the Euler characteristic is \((n+1)-n=1\) by
lifting a triangulation with the tips as vertices. The compact
connected orientable surface has nonempty boundary and hence is
a disk by surface classification. Any loop is in one such
truncation. By uniformization the open surface is a disk, since
the bounded nonconstant projection rules out the plane and sphere.
The proper disk map in this coordinate is a finite Blaschke
product. Indeed divide out its finitely many zeros and use that
the modulus tends uniformly to one at the boundary, applying the
maximum principle to the zero-free quotient and its reciprocal.

For a dyadic subinterval \(I\) of \((0,H)\) of length \(h=h_j\)
and \(j+L\le J\), put
\[
    R(I,L)=\{t:\arg t\in I,\quad
                       2^{-L-1}h<1-|t|<2h\}.                   \tag{TC6}
\]
Use open intervals. The tips at levels \(j,\ldots,j+L\) inside
this angle interval all belong to this rectangle. Coarser slits
run at its edges or outside, while deeper ones miss it.
The distinguished part over the rectangle minus slits is
connected, since inside the rectangle all slits can be passed
toward the interior of the disk. Adjoining their tips preserves
connectedness. Call this set of points on the cover \(M(I,L)\).
Under inclusion of such rectangles by dyadic descent and
\(j'+L'\le j+L\), the smaller distinguished set is contained in
the larger. In particular any component containing the larger
one contains the critical points of the smaller one as well.

For each \(L'\ge1,\ s_*>0\) there is \(L>L'\), independent of
\(I\), such that for every scalar Schur \(p\), some dyadic
descendant \(I'\) of positive relative generation at most
\(L-L'\) has
\[
                  \operatorname{osc}_{R(I',L')}p<s_* .          \tag{TC7}
\]
To verify this, center at \(v=(1-h)e^{i\,\mathrm{mid}(I)}\)
and use the coefficient integral (BC8) in that coordinate,
equivalently
\[
      \int (1-\rho(v,t)^2)|p'(t)|^2\,dA(t)\le C .
\]
If the oscillation on a rectangle of width \(h'=|I'|\) is at
least \(s_*\), a path of length at most \(C h'\) in the
rectangle gives a derivative at least \(c s_*/h'\). On a disk
of radius \(2^{-L'-4} h'\) at that point the integral of
\(|p'|^2\) is at least \(c(L')s_*^2\) by the mean inequality.
There \(1-\rho(v,t)^2\ge c(L') h'/h\) by the explicit formula.
These disks have overlap \(O_{L'}(1)\) over all the rectangles
in question, since depth determines width up to a fixed factor
and each generation has disjoint angle intervals before
enlargement. If every rectangle failed (TC7), summing the costs
would give \(c(L')s_*^2(L-L')\le C(L')\). Choose \(L\) larger.

Start with \(L_0=1\), and choose \(L_{r+1}\) from (TC7) with
\(L'=L_r\). For any fixed \(s_*,d\), take \(J\ge L_d\) and set
\(a=b=a_J\). At the root, both components contain the distinguished
set of \(R((0,H),L_d)\). Suppose \(r>0\) steps remain and a
rectangle of parameter \(L_r\) lies in \(T\) with both source
components containing its distinguished sets. A proposed new
\(p\) has a subrectangle (TC7) with parameter \(L_{r-1}\).
For \(c\) its value at an interior point the entire subrectangle
lies in one component of the required smaller constraint.
Choose both source components containing the distinguished parts
over it. They lie in the previous components by nesting.
At every stage a critical point remains in each component, and
the target rectangle cannot fit inside a disk of radius \(r_0\).
For example along a common radius compare depths \(h,h/2\);
their pseudohyperbolic distance is at least \(1/3\), whereas a
disk of radius \(1/8\) has diameter at most \(1/4\). This gives
a path defeating both stopping rules after \(d\) steps.

The same obstruction applies to any **fixed** (BC1) constants
for these covers. Indeed one first uses \(p_0,s\) in (TC2).
Next choose \(p_X\) from (BC1) and a sufficiently small fixed
second radius depending on \(\delta,\epsilon\). The dichotomy
in BC applies on the enlarged target component of oscillation
at most four times that radius. Either the smaller domain is
in a frozen disk or the new source component in \(X\) is
unramified. Thus (BC1) would yield depth two with a uniform
lower bound on radii, contrary to the construction for large
\(J\). Rotating one copy by \(\pi\) in the target therefore
also gives examples covered by (TC3) for separated critical
values, even though neither side separately has uniform (BC1).

This counterexample concerns the method of subdivision only.
It does not assert any growth of the actual inverse cost for
\(a=b=a_J\).
