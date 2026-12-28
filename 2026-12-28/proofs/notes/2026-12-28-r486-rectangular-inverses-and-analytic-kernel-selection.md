# R486. Rectangular inverses and analytic kernel selection

28 December 2026, endpoint. This gives an equivalence and a necessary condition under failure. The physical choices of kernel vectors in §3 are measurable. The analytic selection problem remains open.

## 1. A chain with bounded lifts

Use the whole closed bidisk gap \(\delta\le |F|\le1\) for a row of fixed length \(m\) in the bidisk algebra \(A\). A lift of a scalar \(f\) is a column \(J\) with \(FJ=f\). For a matrix a lift is a sum \(\sum F_l J_l\) with the \(J_l\) of the same shape and analytic. Use supremum Euclidean operator norms and allow constants depending on \(m,\delta\).

For each such row there is a finite list of length \(d\) with
\[
 e_1=1,\quad e_d=0,\quad \sup_i\|e_i\|_\infty\le C,\qquad
 e_i(1-e_j)\ (i\ge j),\quad e_i-e_{i+1}
          \quad\text{having lifts of norm at most } C.             \tag{RI1}
\]
If \(s=S_z(m,\delta)\le1\), for each fixed \(0<\eta<1/8\) we can impose
\[
 \sup_i\operatorname{dist}(e_i,[0,1])\le\eta,\qquad
 \sup_i |e_i-e_{i+1}|\le\eta                                      \tag{RI2}
\]
everywhere, with the bound for lifts now allowed to depend on \(\eta\).

Indeed take the \(P_a\) in R352 §2 at \(a=0,1,2,4,\ldots,N\) with \(N\) a sufficiently large power of two. Here \(P_0=1\) and for \(a>0\),
\(P_a=z^aH_a,\ z^a(1-P_a)=FG_a\) with both coefficients bounded by P01 (11) at a bounded ratio. The ordered products have lifts \(z^{i-j}H_iG_j\) with \(G_0=0\). For \(a<c\le2(a+1)\) write \(z^a=FX+z^c Y\) with bounded coefficients by the same source. Then \(P_a(1-P_c)=F H_a(X(1-P_c)+Y G_c)\) with \(H_0=1\). Subtract \(P_c(1-P_a)\). The same proof uses R438 (NRB3) to keep every \(P_a\) in the interval neighborhood under the additional hypothesis.

Append zero. To justify this step, \(z^N\) has a uniformly bounded lift for all sufficiently large \(N\) by [R016 (V1)](2026-12-26-frequency-variation.md). For general \(F\), choose one algebra inverse \(U\) and a polynomial \(F_0\) with uniform error below \(\min(\delta/2,1/\|U\|)\). Apply (V1) to \(F_0\) with \(N\ge\|\partial_z F_0\|_\infty+1\) to get \(F_0T=z^N\), then use \(T+U(F_0-F)T\). Multiply by \(H_N\). For the second part extend the ends constantly, take forward moving averages over \(\lceil4/\eta\rceil\) successive positions and retain both constant end values. The products in the averages in the wrong order have index differences at most this fixed length and reduce to ordered products by telescoping adjacent differences. The norms in (RI2) follow by convexity and cancellation.

## 2. A uniform matrix identity

Form the \(d\)-by-\((d+1)\) matrix \(B\) with just \(e_i,-(1-e_i)\) in columns \(i,i+1\) of row \(i\). Then
\[
 \boxed{\quad I_d-B B^T=\sum_l F_l R_l,\qquad
      I_{d+1}-B^T B=\sum_l F_l S_l,\qquad
      \|B\|_\infty+\max_l(\|R_l\|_\infty+\|S_l\|_\infty)\le C .\quad}    \tag{RI3}
\]
These are ordinary transposes. The first difference has diagonal \(2e_i(1-e_i)\) and upper diagonal \((1-e_i)e_{i+1}\). The second has upper diagonal \(e_i(1-e_i)\) and interior diagonal \(1-e_i^2-(1-e_{i-1})^2\), equal to \(2e_{i-1}(1-e_{i-1})+(e_{i-1}-e_i)(e_{i-1}+e_i)\). Both outside diagonal entries are zero. The matrices are symmetric tridiagonal, so entrywise bounds of the lifts suffice. Under (RI2), \(\|B\|_\infty\le1+3\eta,\ \|B^T-B^*\|_\infty\le4\eta\), by the row and column sums of absolute values.

For clarity, for any sequence of parents and any sizes \(n\) take the algebra of bounded sequences of analytic \(n\)-by-\(n\) matrices modulo the ideal of sums \(\sum F_l J_l\) with uniformly bounded analytic matrices. One may also take the norm closure of that ideal. Uniform inversion for this class is equivalent to direct finiteness of all these quotients, meaning \(XY=1\) implies \(YX=1\). The forward direction gives zero quotients. Under failure take costs \(M=C_F\to\infty\), use \(n=d+1\) and append a zero row to \(B\) to make \(T\). In either quotient \(T^T T=1\) and \(TT^T=1-P\) for a constant last-coordinate projection of rank one in each size. The projection is nonzero even in the closed quotient since approximation within \(1/2\) in its last entry would give a uniform inverse by division. This also proves necessity if testing only the indicated bidiagonal matrices with a final zero row and their transposes. Unnormalized trace gives only \(1=\sum_l F_l(\operatorname{tr} S_l-\operatorname{tr} R_l)\), at cost \(O(d)\).

## 3. A quantitative constraint on analytic selection

Let \(\sigma\) be an exact norming probability from [R099 (EN1)–(EN2)](2026-12-26-exact-norming-law-and-defects.md), \(X=\overline A^{L^2(\sigma)}\), \(h=1/M\). For \(K\in X^{d+1}\), write \(P_X\) componentwise. Then
\[
 \boxed{\quad \|P_X\overline K\|_2\le
              \|B\|_\infty\|BK\|_2+C h\|K\|_2 .\quad}                 \tag{RI4}
\]
Test the second equality of (RI3) on \(K\) against \(J^T\) with \(J\in A^{d+1}\) of \(L^2\) norm one. Apply \(|\int FU\,d\sigma|\le h\int |U|\,d\sigma\) from (EN2) and \(|g|=1\) to the column with entries \(J^T S_l K\), first for algebra \(K\). The surviving term pairs \(BJ\) with \(BK\) bilinearly. Take the supremum and use density. Extra Hilbert columns with summed squared norms are allowed by squaring the component estimates and using the triangle inequality.

For example \(K_j=\prod_{i<j} e_i\prod_{i\ge j}(1-e_i)\) gives an analytic kernel vector, possibly vanishing at some points. Its projected conjugate must be small relative to its norm under failure. A uniform positive lower bound on that ratio for some nonzero analytic exact kernel vector on each norming law would suffice. More generally for unit analytic \(K\),
\[
    1\le\|K-\overline K\|_2+\|B\|_\infty\|BK\|_2+C h .                 \tag{RI5}
\]
There is always a measurable complex unit vector in the physical kernel, for instance by normalizing the first nonzero column of the orthogonal kernel projection obtained by the limit of \((I+tB^*B)^{-1}\) as \(t\to\infty\). Under (RI2) the real part matrix has a real measurable unit kernel vector giving error at most \(2\eta\) for \(B\). Thus (RI5) quantifies a required distance to the analytic space under failure. Taking an arbitrary measurable choice as an input of (RI4) would lose the norming identity. The lift constants in (RI2) are fixed before taking \(h\to0\).
