# Directional projections at two centers

26 December 2026. Endpoint. Use (FSP1) of
[One fixed subspace](2026-12-26-one-fixed-subspace-for-all-pairs-of-centers.md)
and (EAI2) of
[Energy comparison](2026-12-26-energy-comparison-over-all-adaptive-intervals.md).
The first part holds for every torus probability. The
operator estimate in the second part uses only an analytic
function close to a real interval. The application in the
last part is conditional on (19) and the non-strict endpoint.

## 1. Directions before and after dualization

In the metric \(P_b(z)P_c(w)\mu\) put
\[
 U=\beta_b(z),\quad V=\beta_c(w),\quad
 S=H\ominus_{bc} UH,\qquad T=H\ominus_{bc} VH .
\]
For \(W_z=H\ominus zH,\ W_w=H\ominus wH\) in the
original metric we have
\[
 S=(1-\bar c w)W_z,\quad T=(1-\bar b z)W_w,\qquad
 K=S\oplus UT=T\oplus VS.                                      \tag{DPC1}
\]
This follows by multiplication by the outer factors in
(FSP2) and single-coordinate pole cancellation.

For \(f\in H\) let \(X(b,c)=L_{b,c}f\). For a physical
array \(a\in L^2(\mu)\) orthogonal to \(zwH\) entrywise,
let \(Z(b,c)=P_H^{bc}a\), with projection in the tilted
metric. These are \(K\)-valued, respectively holomorphic
and anti-holomorphic. For differences ending at \(b,c\)
and varying just the indicated coordinate,
\[
 \begin{array}{ll}
     \Delta_b X\in VS, &\Delta_c X\in UT,\\
     \Delta_b Z\in S,  &\Delta_c Z\in T.
 \end{array}                                                     \tag{DPC2}
\]
Indeed in (FSP2) the difference in
\((z-b)D_b(T_z)\) takes values in \(W_z\), since its
image under \(T_z\) is independent of \(b\). This proves
the first entry using \((w-c)W_z=VS\). Also
\[
 Z=(1-\bar b z)(1-\bar c w)
           P_H\left(\frac a{(1-\bar b z)(1-\bar c w)}\right).
\]
Here \(P_H\) is the original projection, and
\(T_zP_H=P_H M_{\bar z}\). Hence
\(T_z[Z/(1-\bar c w)]=P_H[\bar z a/(1-\bar c w)]\)
is independent of \(b\). The remaining entries follow
by exchange. The argument applies as well to \(G^*a\)
with \(G\) analytic, since \(G zwH\subset zwH\).
Its tilted projection is the adjoint analytic multiplier
on \(H\) in that metric applied to \(Z\).

In particular **for every analytic matrix multiplier**,
\[
  \langle G\Delta_b X,\Delta_c Z\rangle_{bc}=
  \langle G\Delta_c X,\Delta_b Z\rangle_{bc}=0.                  \tag{DPC3}
\]
The same-direction term, for
\(\Delta_bX=(w-c)y,\ \Delta_bZ=(1-\bar c w)v\), is
\[
 \langle G\Delta_b X,\Delta_b Z\rangle_{bc}
       =(1-|c|^2)\langle A_{GV}(b)y,v\rangle_{W_z}.              \tag{DPC4}
\]
Here \(A_g(b)\) is the compression of \(g\) to \(W_z\)
in the metric \(P_b\mu\). The inner product on \(W_z\)
is unchanged by \(P_b\), since \(z^n W_z\perp W_z\)
for all \(n>0\). Our conventions use a linear first
argument. Complex conjugation of the multiplier in
(DPC3) would generally invalidate the assertion.

## 2. A uniform operator estimate

Use any of the tilted metrics, or any positive finite
physical law. Write \(P\) for the projection on any
closed subspace invariant under \(A\), or a difference of
two such projections for nested subspaces. Allow finite
arrays with entrywise projections. If \(t\in A\) is
within \(\eta\) of \([0,1]\) and \(G\) is an analytic
matrix contraction with
\(\|tG^*-H_0\|_\infty\le d\) for an analytic matrix
\(H_0\), then
\[
     \|[P,M_t]\|\le4\eta,\qquad
     \|[P,M_G]M_t\|+\|[P,M_{G^*}]M_t\|
                           \le C(\eta+d).                       \tag{DPC5}
\]
For a rectangular array the commutator uses the
appropriate entrywise projection on each side.
Indeed \(tG\) is analytic and differs from \(H_0^*\)
by at most \(d+2\eta\), so both off-diagonal blocks
for an invariant space are bounded by \(d+2\eta\),
one of them zero. The adjoint estimate and the first
commutator now give the claim by expanding products.

Suppose \(t(z,c)=0\). For **all matrix polynomials**
\(G=G(V)\) of degree at most \(n\ge1\), of uniform norm
at most one, we may take
\[
                         d\le C\eta\log(n+1).                    \tag{DPC6}
\]
In fact write \(t\) in the \(V\) variable, leaving \(z\)
fixed. Its constant term is zero and its coefficients
of orders \(1,\dots,n-1\) are \(2i\) times those of
its imaginary part. Thus the partial polynomial \(p\)
of orders below \(n\) has norm at most
\(C\eta\log(n+1)\), by integrating the absolute geometric
sum bounded by \(\min(n,C/|\theta|)\) for
\(-\pi<\theta<\pi\). Its coefficients are analytic in
\(z\). Use \(H_0=((t-p)/V^n)(V^n G^*)\) on the torus.
Both factors extend analytically. A corresponding statement
holds for \(t\) divisible by an arbitrary algebra inner
\(D\) and \(DG^*\) analytic, with \(d=0\). All these
bounds hold in operator norm without summing over
degrees, paths, matrix dimensions or physical points.

## 3. Consequences for an interval on one coordinate

Use the joint observations of (APH1), with the same
second center \(c\) at two nested stops \(i,j\), and
first centers \(b_i,b_j\). Take \(b=b_j\) in (DPC1).
Use \(X=L1,\ a=(F-E)^*\) and the corrected \(Z\)
of part 1, so that (EAI2) still holds by contraction.
Write \(t=1-R_c^{\rm slice}\) for the near-real filter
vanishing on \(w=c\), and \(\eta\) for its tube width.
In the joint second norm,
\[
 \begin{split}
 dX&=X_j-X_i=q_i-q_j+o(1),\\
 dX&=q_i dX+o(1)=t dX+o(1),\\
 q_i dZ&=P_K^{bc}F^* dX+o(1),\qquad dZ=Z_j-Z_i.                \tag{DPC7}
 \end{split}
\]
Indeed (APH3) and the indicator approximation give
the first multiplier assertion. The second follows since
\(q_i=(1-Q^{\rm slice}_{b_i})t\), so \(t=1+o(1)\)
in second norm on the earlier event, and \(dX\) is
approximated by a bounded indicator there.

For any \(y\in K\), multiplication by \(t\) sends
\(UT\) into \(UVH\), and sends \(H\) into \(VH\).
It commutes up to \(O(\eta)\) with each projection
in (DPC1), by (DPC5). Consequently
\[
             {\rm dist}_{bc}(t y,S)+{\rm dist}_{bc}(t y,VS)
                          \le C\eta\|y\|_{bc}.                 \tag{DPC8}
\]
For instance the projection of \(t y\) onto \(UT\) is
\(t P_{UT}y+O(\eta)\|y\|\), whose main term is orthogonal
to \(K\). Its \(K^\perp\) component is bounded by the
commutator with \(P_K\). Projection onto \(T\) vanishes.
These estimates persist in the joint norm.

Thus \(dX\) and \(q_i dZ\) lie within \(o(1)\) of
both spaces, using (DPC7) and commutation with \(t\)
for the latter. For any \(n\) with
\(\eta\log(n+1)=o(1)\), multiplying either vector
by \(G(V)\) **or by its adjoint** retains both conclusions
uniformly for the contractions of (DPC6), even chosen
measurably at the later stop. In particular the compressed
\(V^n\) and its adjoint both preserve their norms up to
\(o(1)\). This uses (DPC5) separately for \(S\) and \(VS\)
together with \(t\) acting as the identity on the vector.
The estimates exchanged in the two axes hold as well.

The control is on an initial segment depending on the
width. An arbitrary disk inverse frozen in the first
coordinate need not have that degree in \(V\). No
conclusion here extends it to all analytic multipliers
of the other coordinate.
