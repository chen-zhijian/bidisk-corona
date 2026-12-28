# Simultaneous extremality for the two coordinates

26 December 2026. Conditional endpoint analysis. Keep the fixed
parent gap and length and all conventions of
[Extremal targets](2026-12-26-extremal-targets.md).
Write \(U=M_z,\ V=M_w,\ T=U^*,\ S=V^*\), and assume
\(s=S_z>1,\ r=s^{-1},\ d^2=1-r^2\).
Every unit singular sequence \(\|M_F^*x\|\to0\) satisfies
\(\liminf\|TSx\|\ge r^2\), by the one-coordinate estimate twice.
Here assume the additional equality
\[
                             \|TSx\|\longrightarrow r^2.         \tag{JS1}
\]
Existence of such sequences is **not** deduced from \(s>1\).
In the coefficient formulation of [098, §2], (JS1) can occur
exactly when the coefficient for \(zw\) is \(s^2\).

## 1. The orbit

In the singular space \(\mathcal K\) of any Hilbert ultraproduct,
the restrictions of \(T,S\) commute and are invertible with
inverse powers bounded by \(s\) for every fixed positive power,
by (D3) of [Power chains](2026-12-26-power-chains.md).
In this section equality means equality in that space.
For all \(i,j\in\mathbb Z\),
\[
           \|T^i S^j x\|=r^{\mathbf1_{i>0}+\mathbf1_{j>0}}.      \tag{JS2}
\]
For nonnegative exponents squeeze by contraction, the lower
bounds for fixed powers and (JS1). In particular both single
steps have norm \(r\). For nonpositive exponents use
\(T^{i-1}S^{j-1}(TSx)\) for the upper bound one and
contractivity for the lower bound. In the mixed cases use
one inverse power on the already computed two-positive case
for the upper bound and monotonicity for the lower bound.

The orbit vectors are pairwise orthogonal. For two distinct
first indices shift both until the larger is at zero. At
that point the next \(T\) achieves the lower bound on one
vector and preserves the norm of the other. Pairing with
\(T^*T\) on \(\mathcal K\) gives both \(r^2\) and \(1\)
times their original inner product. This proves orthogonality
at that step. Across every step with two distinct first
indices at least one norm is preserved, so the inner product
is unchanged. Equal first indices are handled with \(S\).
The closed span reduces both restrictions, since each step
is an eigenvector equality for the corresponding square
modulus and the orbit extends in both directions.

The negative quadrant is the actual ambient forward orbit,
\[
                   T^{-a}S^{-b}x=U^a V^b x,\qquad a,b\ge0 .
\]
Indeed applying \(T^aS^b\) to the left gives \(x\) with no
norm loss. The adjoint in the ambient ultraproduct is
\(U^aV^b\). It follows that
\(\tau=|x|^2\sigma\) tends weakly to product Haar, and that
every fixed \(U^a V^b x\) is singular. These are ordinary
sequence statements because the argument works in every
free ultraproduct, or on every subsequence.

## 2. Three wandering vectors

Use (11) of [Moving fibers](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex)
at \(n=0\) in each coordinate with a common slowly growing
\(D\), slack tending to zero and a common \(r_j\to r\),
to obtain Schur functions \(H\in z^D\mathcal A\),
\(K\in w^D\mathcal A\) with
\[
                 H=r_j(1-FG_z),\qquad K=r_j(1-FG_w).           \tag{JS3}
\]
For every fixed orbit vector the two adjoints act as \(rI\)
up to a norm error tending to zero, with the power and slack
chosen slowly. More precisely it suffices to enforce this on
every fixed forward shift by a diagonal choice, and then use
commutation of adjoints and (JS2). The same choice can be
made with arbitrarily slowly growing upper budgets.

For a unit singular orbit vector \(y\) extremal in \(z\)
we have \(Hy=UTy/r+o(1)\), since \(Hy\in U\mathcal H\),
\(\|Hy\|\le1\), and its pairing with \(UTy/r\) tends to
one. Similarly for \(K\) and \(w\). Applying this to
\(x\) and \(Sx/r\), using forward commutation, gives
\[
 Hx=UTx/r+o(1),\quad Kx=VSx/r+o(1),\quad
 HKx=UVTSx/r^2+o(1).
\]
Thus the three wandering vectors satisfy
\[
 \begin{split}
 u_z&=(I-UT)x=(1-r_j H)x+o(1),\\
 u_w&=(I-VS)x=(1-r_j K)x+o(1),\\
 u_p&=(I-UVTS)x=(1-r_j^2 HK)x+o(1),\qquad p=zw .               \tag{JS4}
 \end{split}
\]
Both \(H,K\) are asymptotically unimodular in \(L^2(\tau)\)
in the sense that the integrals of \(1-|H|^2,1-|K|^2\)
tend to zero. For all fixed \(a,b\in\mathbb Z\) and
\(i,j\ge0\) one also has
\[
          \int z^a w^b H^i K^j\,d\tau
               \longrightarrow r^{i+j}\mathbf1_{a=b=0}.        \tag{JS5}
\]
Clear negative powers by shifting both sides of the pairing
and apply (JS3) to the test vector in the second entry.

Define \(\nu_\alpha=|u_\alpha|^2\sigma/\|u_\alpha\|^2\)
for \(\alpha=z,w,p\). Each annihilates \(\alpha\mathcal A\).
The first two squared normalizations tend to \(d^2\), and
the third tends to \(1-r^4\). For example
\(\int H K\,d\nu_p=0\) exactly and
\(\int H\,d\nu_p,\int K\,d\nu_p\to r/(1+r^2)\)
by (JS4)–(JS5). No independence of \(H,K\) under \(\tau\)
is asserted. In particular (JS5) does not compute moments
with one of their exponents negative and the other positive.

## 3. Conditional orthogonality in every fixed finite band

Disintegrate \(\nu_z\) over its Haar first marginal. In
\(L^2((\nu_z)_\zeta)\) the family
\[
               w^i\ (i\ge0),\qquad \bar w^k K\ (k\ge1)          \tag{JS6}
\]
has Gram matrix tending to the identity entrywise in
\(L^2(dm(\zeta))\), for each fixed finite selection.
Interchange the variables and use \(H\) for \(\nu_w\).

In fact the functions in (JS6) multiplied by \(u_z\) are
within \(o(1)\) in \(L^2(\sigma)\) of
\[
 (I-UT)V^i x,\qquad (I-UT) S^k x/r ,
\]
respectively. For the first identity use (JS3) and the
\(z\)-extremality of \(V^i x\). For the second use
\(V^k S^k x=VSx+o(1)\) by nested projections and (JS2),
and the \(z\)-extremality of \(S^k x/r\). These comparison
vectors are in the first wandering space and have limiting
Gram matrix \(d^2 I\) by (JS2) and orthogonality. Their
pairings as measures in \(z\) are exactly their inner products
times Haar, by orthogonality to every positive shift and
conjugation. The approximation of the products is in total
variation by Cauchy–Schwarz. This gives \(L^1\) convergence
for the original conditional pairings and then \(L^2\)
by the pointwise bound one. For example every fixed
nonzero conditional moment of \(w\) tends to zero in this
stronger sense. The density with respect to \(\sigma\)
need not be uniformly bounded.

The proof does not require \(UT\) to commute with \(VS\),
and gives no joint wandering assertion for
\((1-rH)(1-rK)x\).

## 4. Two parameters in the quadratic test

With a sufficiently slow \(N=N_j\to\infty\), use (JS3) at
\(D=4N\) and a budget \(B_j\to\infty\) such that
\[
 B_j\|M_F^*U^{3N}V^{3N}x\|\to0,\qquad
                 \|G_z\|_\infty+\|G_w\|_\infty=o(B_j).
\]
For any fixed \(N\), the shifted null condition holds by (JS2).
Choose \(N\), the slack, and the budgets stepwise, requiring at
each stage the necessary null estimates for the finite shifts
up to \(3N\). Also require that integration against \(\tau\)
and product Haar agree within \(o(1)\) on the unit supremum
ball of trigonometric polynomials of bidegree \((2N,2N)\).
This last requirement is possible in each fixed dimension
by weak convergence. These choices can be made simultaneously.

Let \(P(z,w,\lambda,\gamma)\) have Laurent bandwidth at most
\(N\) in each of \(z,w\), with bidisk algebra coefficients in
the last two variables, of arbitrary finite row length. Require
norm at most one on \(\mathbb T^2\times\overline{\mathbb D}^2\).
Then uniformly in this class
\[
 \begin{split}
 &\inf_{\substack{J\in(zw)^{-2N}\mathcal A^{m\times q}\\
                \|J\|_{L^2(\nu_p;{\rm HS})}\le B_j}}
                   \|P(z,w,H,K)-FJ\|_{L^2(\nu_p)}^2\\
 &\hspace{30mm}=(1-r^4)\int_{\mathbb T^2}
                   |P(z,w,r,r)|^2\,dm^2+o(1).                  \tag{JS7}
 \end{split}
\]
The same asymptotic holds with a supremum budget instead.
To prove this put \(a=P(z,w,r_j,r_j)\). A feasible residual is
\[
                      R=\frac{(1-r_j^4)a}{1-r_j^2 HK}.
\]
Indeed subtract the rational expression with \(\lambda,\gamma\)
in place of \(H,K\) from \(P\). It vanishes at \((r_j,r_j)\).
Telescope in the two variables and take the two divided
differences there, bounded by \(C_s\) on the closed bidisk
using the maximum principle in each divided variable. Substitute
(JS3). The resulting lift \(J_*\) has both exponents at least
\(-N\) and Hilbert–Schmidt supremum \(o(B_j)\).

For \(R_*=(1-r_j^4)a x/u_p\), zero on \(\{u_p=0\}\), one has
\(\|R-R_*\|_{L^2(\nu_p)}=o(1)\) by (JS4). Also
\(\int_{\{u_p=0\}}|x|^2\,d\sigma=o(1)\), since the factor
\(1-r_j^2 HK\) is bounded away from zero. Therefore
\[
 \|R_*\|^2_{\nu_p}
      =(1-r^4)\int |a|^2\,d\tau+o(1)
      =(1-r^4)\int |P(z,w,r,r)|^2\,dm^2+o(1)
\]
using the bandwidth choice for \(|a|^2\) and Cauchy estimates
on a compact bidisk. The pairing with a feasible lift has
the formula
\[
 \langle FJ,R_*\rangle_{\nu_p}
  =\frac{1-r_j^4}{\|u_p\|^2}
       \langle F (zw)^{3N} J a^*u_p,\ U^{3N}V^{3N}x\rangle_\sigma .
\]
The column after \(F\) is analytic in the Hilbert space and
has norm at most \(\|u_p\|B_j\). Apply this estimate to
\(J_*-J\), with twice the budget, and expand the residual
about \(R_*\). The cross term against \(R-R_*\) is also
\(o(1)\) when paired with \(R_*\). This proves (JS7).
Using \(R\) in the growing-budget pairing without an error
rate would not be justified.

These computations require the joint equality (JS1), and the
moving bandwidth in (JS7) is selected after the sequence.
There is no estimate here at a prescribed escape rate.

