# Concentrated moving directions and polynomial remainders

26 December 2026. Research draft for the approximation track.
Use \(A=A(\mathbb D^2)\), \(F\in A^{1\times m}\) and the Euclidean bounds
\(\delta\le |F|\le1\) on the closed **bidisk**. Throughout, \(\varphi\)
is inner in the first variable. Write \(d\ge1\). Neither the degrees
of the data nor \(d\) enter the bounds below.
References (C2), (C7) are from [the preceding draft](2026-12-26-concentrated-weights.md).
The input from [021] is the dimension-independent disk interpolation lemma
at the end of Section 4 in the [dated collection](../../output/pdf/bidisk-corona-2026-12-24/proof-map.md).
The proofs concern classes of weights. They do not give an estimate for
all the weights in (3) of the [live supplement](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex).

## 1. Finite fibers inside a few arcs

Fix \(L\ge1,C\ge1\). Let \(u_1,\ldots,u_d\) be distinct unit numbers
contained in the union of \(L\) disks of radius \(C/d\) centered at
\(v_1,\ldots,v_L\) in the closed unit disk. Set
\(\lambda_j(z)=u_j\varphi(z)\). For every probability on \(\mathbb T^2\)
with Haar first marginal and these conditional support points, there
is an exact inverse in the closure of \(A^m\) in its \(L^2\) norm.
Its trace is bounded by \(K_{m,\delta,C,L}\) on all the branches.
The conditional weights can be arbitrary measurable probabilities.
For membership in \(\mathcal P_z\) one still needs analytic moments,
which hold for constant weights. The statement includes completely
unequal masses and arbitrarily many points in a single arc of width \(1/d\).

In fact there is a column \(Y(z,w)\) polynomial in \(w\) with bounded
analytic coefficients in \(z\) such that
\[
  F(z,\lambda_j(z))Y(z,\lambda_j(z))=1,\qquad
  \sup_{z\in\mathbb D,\,j\le d}|Y(z,\lambda_j(z))|\le K_{m,\delta,C,L}.
 \tag{H1}
\]
There is no bound here on the coefficient norms independent of the nodes.
The statement for constant unimodular \(\varphi\) follows directly by
interpolating disk inverses in \(w\) at the fixed nodes. In the proof
assume \(\varphi\) nonconstant.

For each \(v_l\) take a bounded disk inverse \(V_l(z)\) of
\(F(z,v_l\varphi(z))\). Starting from zero iterate the update
\(G\mapsto G+(1-FG)V_l\). The resulting \(G\) and \(1-FG\)
are bounded by a constant \(M=M_{m,\delta,L}\) and the residual vanishes
on all \(w=v_l\varphi(z)\). The functions used have a continuous \(w\)
variable for each \(z\). Put \(b=\varphi^d\).
On \(|b(z)|<e^{-A_0}\) one has
\[
 |1-FG|(z,u_j\varphi(z))
       \le M\,\frac{|\varphi(z)|\, C/d}{1-|\varphi(z)|}
       \le M C/A_0 .
 \tag{H2}
\]
Use the disk derivative bound along the segment to a center, and
\(d(e^{A_0/d}-1)\ge A_0\). Choose \(A_0>2MC\) once and for all.
There the column \(G/(FG)\) on the branches is uniformly bounded.

Use [021, Section 4] to extend each of these local columns modulo \(b\)
to a bounded analytic column \(Z_j\) on the whole disk. More precisely,
for data \(U\) bounded analytic on \(\{|b|<a\}\), that construction gives
\(Z\) of norm \(\le C_a\sup\|U\|\), with \(Z-U=bV\) on \(|b|<a/4\),
where \(V\) is bounded there. The stated divisibility, also for singular
inner factors, follows from the formula \(\theta U-bV\) with cutoff one
on this smaller set. It is important to have more than equality on the
zero set. All finite-dimensional normed spaces have the same constants.
For each branch let \(F_j=F(z,\lambda_j(z))\) and take any disk inverse
\(D_j\) of \(F_j\) of uniformly bounded norm. Then
\(Y_j=Z_j+(1-F_j Z_j)D_j\) is an exact bounded inverse and still agrees
with the local column modulo \(b\) on the smaller set.

Interpolate the values \(Y_j(z)\) at \(u_j\) by
\(\sum_{k<d} A_k(z)u^k\). The fixed Vandermonde matrix is invertible.
Each \(A_k/\varphi^k\) is bounded analytic. To see the assertion near
\(\varphi=0\), first note that \(FG(z,0)\) is uniformly close to 1
when \(|\varphi(z)|\) is small, by vanishing of \(1-FG\) at a center.
Hence \(G/(FG)\) has a uniformly bounded Taylor expansion in a
fixed small \(w\)-disk there, in the sense of a uniform geometric
coefficient bound. The Taylor polynomial through degree \(d-1\)
evaluated at \(w=u_j\varphi(z)\) agrees with \(Y_j\) modulo
\(\varphi^d\) with bounded analytic remainder on a sufficiently small
sublevel. Apply the fixed interpolation matrix. The factors of
\(\varphi^k\) follow, with all divisions bounded away from that
sublevel as well. This gives (H1) with \(Y=\sum_{k<d}(A_k/\varphi^k)w^k\).
Boundary passage uses the finitely many coefficients and uniform
polynomial approximation of \(F\). The column belongs to the indicated
\(L^2\) closure by approximation of the coefficients in \(H^2_z\).

## 2. A finite-dimensional version with a constraint on the Taylor coefficients

Let \(E\) be a Hilbert space of dimension \(d\), \(S\) a contraction,
and \(E_0\subset E_1\subset\cdots\subset E_{d-1}=E\) a flag with
\(S E_i\subset E_{i+1}\) for \(i<d-1\). Put \(E_{-1}=0\),
\(V_i=E_i\ominus E_{i-1}\). Define the closed subspace
\[
     \mathcal M=\bigoplus_{i=0}^{d-1}\varphi^i H^2_z(V_i)
            \subset H^2_z(E),\qquad
     R(z)=F(z,\varphi(z)S).
\]
The entries of \(R\) preserve this subspace by polynomial approximation.
Write \(D=\iota_R\) for the exterior differential with these commuting
entries. The flag is used in each exterior degree.

Suppose there is a normal contraction \(S_0\) with at most \(L\)
different eigenvalues and
\[
                        \|S-S_0\|\le C/d .                      \tag{H3}
\]
Then \(D\) has a bounded analytic homotopy preserving \(\mathcal M\),
of norm at most \(K_{m,\delta,C,L}\). The bound is for the full
\(H^2_z(E)\) norm. No compatibility of \(S_0\) with the flag is assumed.

### The unconstrained homotopy

First \(D\) has a bounded analytic homotopy \(T\) on the unconstrained
space, independently of (H3). We spell out the input.
Use the row \(F'(z,u)=F(z,\varphi(z)u)\), which satisfies the same
bidisk bounds. Uniform product Hardy exactness in all exterior
degrees follows from Section 2 of the preceding draft. For bounded
holomorphic rows one can also use scalar radial dilations and weak
compactness via the boundary fields in [036].
For a unitary summand of \(S\), apply the disk corona theorem
separately to each eigenvalue. On the remaining finite-dimensional
summand \(S^{*n}\to0\). The isometry
\[
         v\longmapsto \sum_{n\ge0}u^n (I-SS^*)^{1/2} S^{*n}v
\]
intertwines \(S^*\) with the backward shift. Its range is the
orthogonal complement of a shift-invariant subspace \(\mathcal J\).
On \(\mathcal J\) the shift is a pure isometry, so its Wold description
identifies it with a vector-valued Hardy shift. Thus on the full space
and on \(H^2_z(\mathcal J)\) the product complex for \(F'\) solves cycles
uniformly, including arbitrary identity multiplicities. On the quotient
it is the complex of \(R\). This follows first for polynomials in \(u\),
then by approximation of \(F\) in the bidisk algebra before substitution.
For a quotient cycle lift with equal norm. Its differential lands in the
subcomplex, so solve there and subtract the solution to get a full
cycle of comparable norm. Solve this cycle upstairs and pass to the
quotient, omitting the first correction in degree zero. The top degree
follows by exactness in the same argument. The disk multiplier induction
in the proof of (C7) gives \(DT+TD=I\) with an analytic \(T(z)\) of
uniform norm. This construction need not preserve the flag.

### A local correction

Take the same \(G\) as in Section 1 with centers the eigenvalues
of \(S_0\). On \(|b|<e^{-A_0}\), \(b=\varphi^d\), the operator
\(B=(FG)(z,\varphi(z)S)\) is within \(1/2\) of the identity for \(A_0\)
large enough depending only on \(M,C\). Here is a bound that costs
only one power of \(1-|\varphi|\). For the scalar function
\(a(w)=(1-FG)(z,w)\) test \(a\big(\varphi(S_0+t(S-S_0))\big)\)
on the complex disk in \(t\) of radius
\((1-|\varphi|)/(|\varphi|\|S-S_0\|)\), with the constant cases
interpreted directly. The matrix argument has norm below one,
so the function has norm at most \(M\) by von Neumann's inequality.
It vanishes at zero. The radius is at least \(A_0/C\), and Schwarz's
lemma gives \(\|I-B\|\le MC/A_0\). No sum over the eigenvalues is needed.

Let \(U\) be wedging by \(G(z,\varphi S)B^{-1}\). Its coefficients
commute with \(R\) and \(DU+UD=I\) on the sublevel.
Use the same interpolation lemma with \(b\) to produce a bounded
analytic degree-one operator \(Z\) on the disk agreeing with \(U\)
modulo \(b\) on the smaller sublevel. For a homogeneous operator of
degree \(j\), put \(\partial_D X=DX-(-1)^j XD\). Set
\[
                        H=Z+T(I-\partial_D Z).
 \tag{H4}
\]
The factor in parentheses is closed for \(\partial_D\), hence
\(\partial_D H=I\). The correction is divisible by \(b\) on the
smaller sublevel because \(\partial_D U=I\).

Finally \(H\) preserves \(\mathcal M\). On the small sublevel
near \(\varphi=0\), \(G/(FG)\) has the Taylor expansion used in
Section 1. In the block \(V_j\to V_i\) the powers \(S^k\) with
\(k<i-j\) vanish. Thus the block of \(U\), and then that of \(H\),
is divisible by \(\varphi^{i-j}\) for \(i>j\), with bounded quotient.
Off the small sublevel boundedness of each quotient is automatic for
the individual data. The operator bound for \(H\) itself uses only the
uniform estimates above. If \(\varphi\) is a unimodular constant,
the constraint is empty.

More generally (H4) only needs a local bounded homotopy for
\(|\varphi|^d<a\) whose blocks are divisible as above near \(\varphi=0\).
The geometric condition (H3) is sufficient, not necessary.

## 3. An unbounded number of denominator factors

Let \(\eta_1,\ldots,\eta_d\) lie in the open disk, allowing multiplicities.
Assume that the points are contained in \(L\) disks of radius \(C/d\)
with centers in the closed disk, and that
\[
                  \sum_{j=1}^d(1-|\eta_j|^2)\le C/d .             \tag{H5}
\]
For \(p(u)=\prod_j(u-\eta_j)\) put
\[
 P(z,w)=\prod_j(w-\eta_j\varphi(z)),\qquad
 W(\zeta,w)=c/|P(\zeta,w)|^2,\quad
       c^{-1}=\int_{\mathbb T}|p(u)|^{-2}dm(u).
 \tag{H6}
\]
The resulting probability is in \(\mathcal P_z\), since at each
boundary \(\zeta\) the second variable is \(\varphi(\zeta)u\)
with fixed law \(d\lambda(u)=c|p(u)|^{-2}dm(u)\).
The following bound holds for all degrees of the product complex.
For \(D_F=\iota_F\) and \(D_F h=0\) there is a solution
\[
                D_F g=h,\qquad
                \|g\|_{L^2(W)}\le K_{m,\delta,C,L}\|h\|_{L^2(W)}
 \tag{H7}
\]
in the analytic weighted space. Its elements are the ordinary Hardy
functions for each individual choice, since \(W,1/W\) are bounded
for that choice. The estimate has no cost per factor.

### The quotient norm and the subspace

Take \(E=\operatorname{span}\{1,u,\ldots,u^{d-1}\}\) in \(H^2(\lambda)\).
This is the orthogonal complement of \(pH^2\) there, since
\(a/p\) has strictly negative Fourier powers for \(\deg a<d\)
and the subspace has codimension \(d\). This also follows by
polynomial division and closedness, as \(\|pf\|_\lambda=\sqrt c\,\|f\|_2\).
The compression \(S\) of multiplication by \(u\) to \(E\) is the
contraction that multiplies by \(u\) modulo \(p\). Take \(E_k\)
to be polynomials of degree \(\le k\). The flag condition holds.

For \(h\) in the weighted analytic space, put
\[
       Jh(\zeta,u)=P_E\big(h(\zeta,\varphi(\zeta)u)\big)
\]
where \(P_E\) is orthogonal projection in the \(u\) variable.
The map is contractive to \(H^2_z(E)\), with image exactly \(\mathcal M\)
of Section 2. For monomials in \(w\) the images are
\(\varphi^k P_E u^k\). They belong to the indicated subspace
by the flag, and the powers \(k<d\) already span the subspace over
\(H^2_z\), by the constant triangular change of basis.
More precisely the degree \(<d\) polynomials in \(w\) with \(H^2_z\)
coefficients map isometrically onto \(\mathcal M\), by the substitution
on the circle. This subspace is orthogonal to \(P H^2(\mathbb D^2)\)
in the weighted norm. Their sum is closed as multiplication by \(P\)
has norm exactly \(\sqrt c\) times the product Hardy norm, and the sum
contains every polynomial by monic division with bounded analytic
coefficients. This proves \(\ker J=P H^2\) and gives a linear isometric
choice of lifts. The quotient complex is exactly the one with
\(R(z)=F(z,\varphi(z)S)\) acting on \(\mathcal M\), by the polynomial
rule and uniform approximation of the parent row.

### Verifying (H3)

The eigenvalues of \(S\) are the \(\eta_j\) with their multiplicities,
by the monic polynomial remainder description. In an orthonormal
Schur triangular basis, each entry \(s_{ij}\) above the diagonal satisfies
\[
             |s_{ij}|^2\le(1-|\eta_i|^2)(1-|\eta_j|^2)
\]
after ordering by that basis. Indeed compress to the two coordinate
vectors and use the determinant of \(I-A^*A\) for this triangular
two-by-two contraction \(A\). Therefore the strictly upper triangular
part has Hilbert–Schmidt norm \(\le\sum_j(1-|\eta_j|^2)\).
Replace the diagonal entries by their respective centers and discard
the strictly upper part. This gives (H3) with \(2C\).

Apply Section 2 to the quotient cycle \(Jh\), lift its solution
isometrically to a polynomial \(g_0\) in \(w\), and write
\(h-D_F g_0=P f\). This is a cycle and
\(\sqrt c\|f\|_2=\|h-D_F g_0\|_{L^2(W)}\).
Use the ordinary product cycle bound to solve \(D_F g_1=f\)
and take \(g=g_0+P g_1\). The factor \(\sqrt c\) cancels.
This proves (H7) with the asserted uniformity.

## 4. Transfer to the semigroup test

For weights \(\rho\) obeying (C1) and the frequency and normalization
conditions of (C2), suppose \(\rho\le A_1 W\) with \(W\) as in (H6).
Then the infimum in (3) of the live supplement is zero with a single
budget depending only on \(m,\delta,C,L,A_1\) and the constant of (C1).
Indeed use (H7) on input 1, weighted norm comparison, and (C2).
The row is unrestricted beyond the original parent hypotheses.

For explicit admissible densities let \(\varphi=z^b\), \(b\ge1\).
The continuous positive function \(c|p(u)|^{-2}\) has mean one.
Choose a positive Fejér approximation \(f\) so close uniformly that
\[
            \tfrac12 c|p(u)|^{-2}\le f(u)\le2c|p(u)|^{-2}.
\]
Then \(\rho=f(w\bar z^b)\) has the required mixed moments.
Take \(N\) sufficiently large for the degree and upper and lower
bounds in the \(N^{1/3}\) envelope of (C2), for this particular density.
No such lower bound on \(N\) enters the final budget.
The examples may have arbitrarily many different directions and
arbitrarily high multiplicity.

For a direct check of escape from (10), take \(d\ge2\) and
\(\eta_1=\cdots=\eta_d=r_d=1-d^{-2}\).
These points satisfy (H5) with \(C=2\).
Inside \(|t|\le d^{-3}\) the function
\(|e^{it}-r_d|^{-2d}\) is at least
\(d^{4d}(1+d^{-2})^{-d}\), by the bound
\(|e^{it}-r_d|^2\le d^{-4}+t^2\).
Outside \(|t|<d^{-1}\) it is at most \((C_0d^2)^d\)
by the reverse angular estimate. Thus normalized mass in
\(|t|\le d^{-1}\) tends to one. The trigonometric approximations
retain a fixed positive proportion of it. Choose \(N\) so large
that the grid splits, uniformly in rotation, at most a negligible
mass across the ends of this arc and the Riemann sum for the arc
has error \(o(1)\), for example error at most \(1/d\) for that density.
There are \(O(N/d+1)\) cells meeting the arc. The cells among them
with mass at most \(M/N\) contribute only \(O(M/d+M/N)\).
Consequently for every fixed \(M\) some members have a positive
absolute amount of mass in cells violating this cutoff, as required.

**Scope.** The geometric concentration assumptions (H3), (H5)
are substantial. The construction does not give the estimate for
an arbitrary distribution of the roots. Section 2 reduces a wider
version to a local homotopy preserving the indicated divisibilities
on a sublevel of \(\varphi^d\) with fixed positive radius.

