# Moment rectangles and contraction tangents

26 December 2026. Consequences of the rational inner realization in
[A finite rectangle](2026-12-26-a-finite-rectangle-test.md).
Notation \(M,D\) is from
[First mixed moment](2026-12-26-the-first-mixed-moment.md).
We use inner products linear in the first argument.

## 1. Matching every moment in a rectangle

Let \(N,e\ge0,\ h=N+1\). The Fourier moments
\[
      c_{kj}=\int \bar z^k w^j d\nu,\qquad
                 0\le k\le N,\quad 0\le j\le e,\qquad
                 \nu\in\mathcal P_z
\]
are precisely the projections
\[
    c_{kj}=\langle v_{N,0},v_{N-k,j}\rangle,\qquad
        \|v_{00}\|=\|v_{N,0}\|=1,\quad\text{(FR1)}.               \tag{MR1}
\]
This is a finite semidefinite representation, including
all other frequencies of the symmetric rectangle by conjugation
and the condition \(\nu\perp z\mathcal A\). In particular it
does not require that the law be Jensen.

For necessity take \(v_{ij}=T_z^i T_w^j z^N\) in the analytic
closure of the law. Then \(T_z 1=0\), as required for the zero
edge. For sufficiency the defect identity in (FR5) gives
\(Dv_{i0}=0\) for \(i<N\), since the norms stay one. Thus
\(\mathcal J v_{00}=z^N\xi\) with \(\xi=Dv_{N,0}\) a unit
vector. Use (FR7) with this \(\xi\), irrespective of the
original value of \(p=\|Dv_{00}\|\). The two adjoint intertwining
relations give exactly (MR1). The rational inner dimension is
at most \((N+1)(e+1)-N\) and the state dimension at most
\((N+1)e\). The first saving uses the \(N\) zero columns
of the defect matrix. A single such law matches all moments
in the rectangle exactly.

## 2. The first derivative

Let \(p(w)=\sum_{j=0}^d p_j w^j,\ d\ge1\). For a contraction
\(T\) put \(D_T=(I-T^*T)^{1/2}\). There is an explicit
maximum with matrix size at most \(2d-1\):
\[
 \boxed{\displaystyle
 M(p)=\max_{T,\,\|x\|=1}
   \left\|\sum_{k+l<d}p_{k+l+1}
      (D_T T^l x)\,(D_{T^*}T^{*k}x)^*\right\|_1 .}              \tag{MR2}
\]
Here \(k,l\ge0\) and the norm inside the maximum is trace
norm. In particular the maximum is attained by the spectral
law of a rational inner matrix of order at most \(2d-1\).

Indeed \(M(p)\) is the maximum of
\[
         |\langle [z]p(W(z))x,x\rangle|
\]
over Schur matrices \(W\) and unit vectors. The inclusion of the
original moments follows from (MR1) with \(N=1,e=d\).
For any Schur matrix, compress to
\(\operatorname{span}\{T^l x,T^{*k}x:0\le l,k<d\}\)
where \(T=W(0)\). The compressed matrix is Schur, its first
derivative is the compression of the first derivative, and the
displayed scalar coefficient is unchanged by the explicit
product rule. It remains to check the reverse inclusion for
the maximum.

The possible \(V=W'(0)\) at a fixed \(T\) are exactly
\(D_{T^*} C D_T\) for contractions \(C\). Necessity follows by
compressing multiplication by \(W\) to two coefficients, giving
\(\|Tx\|^2+\|Vx+Ty\|^2\le\|x\|^2+\|y\|^2\).
For strict \(T\), maximize over \(y\) to get
\(\|D_{T^*}^{-1} Vx\|^2\le\|D_T x\|^2\). For the general case
apply the strict result to \(rW\) and take a convergent subsequence
of contractions as \(r\uparrow1\). For sufficiency use
\[
       W(z)=T+zD_{T^*} C(I+zT^* C)^{-1}D_T .                     \tag{MR3}
\]
The unitary
\(\begin{pmatrix}T&D_{T^*}\\D_T&-T^*\end{pmatrix}\)
sends \((v,z C u)\) to \((W(z)v,u)\) with
\(u=(I+zT^* C)^{-1}D_T v\). Compare norms. For unitary
\(C\) this gives boundary unitarity away from finitely many
possible exceptional points, and a rational inner matrix.

The product rule pairs \(C\) in trace duality with the matrix
in (MR2). The maximum is its trace norm and a unitary \(C\)
attains it, also at deficient rank by extension of the polar
factor. Now (FR7) gives the reverse inclusion for the maximum.
Compactness holds at the indicated fixed size by zero padding.

For comparison, the matrices having columns \(D_T T^l x\) and
\(D_{T^*}T^{*k} x\) each have Hilbert–Schmidt norm at most one,
by telescoping. Thus the right side of (MR2) is at most
\(\|(p_{k+l+1})_{0\le k,l<d}\|\), with out-of-range entries
zero. The latter is \(D(p)\), by factoring \(H^1_0\) functions
as \(w u v\) with \(u,v\in H^2\) and product of norms equal
to the first norm. The same \(T,x\) must produce **both**
families in (MR2). The upper bound from freely choosing them
is generally strict by (FM1).

