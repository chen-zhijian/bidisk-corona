# Trace class slices and uniform bidisk division

26 December 2026. Working proof. The output dimension of a row
is any finite integer. Use Euclidean norms. We first supply
examples for [the product criterion](2026-12-26-auxiliary-rows-on-product-disks.md)
(PD1)–(PD4). Then we allow one arbitrary scalar entry in a row
to be inverted, obtaining a full bound in this subclass without
an endpoint hypothesis. For **fixed** row length this rational
slice consequence already follows from [006, §§51–52](../../output/pdf/bidisk-corona-2026-12-24/notes/006-bidisk-theorem-D.tex).
The argument here keeps constants independent of length and
also treats the sharp auxiliary coefficient.

## A Hilbert space factorization in three steps

For a bidisk algebra row of norm at most one write
\[
    J(z,w)^t=\sum_{n\ge0} f_n(z)w^n,\qquad f_n(z)\in\mathbb C^h.
\]
Suppose, uniformly over the family, that for every \(z\in\mathbb D\)
and \(N\ge1\) the block matrix
\[
   H_N(z)=\big(f_{i+j+1}(z)\big)_{0\le i,j<N}:
      \mathbb C^N\longrightarrow\mathbb C^h\otimes\mathbb C^N,
      \qquad \|H_N(z)\|_{S_1}\le L                                   \tag{TS1}
\]
has bounded trace norm (the sum of singular values). The same
bounds on the circle are equivalent, by continuity and the
maximum principle applied to finite matrices. Then (PD1) holds
with **two** terms, at most three factors \(z,w,z\) per term,
and bounds depending only on \(L\), even as the requested
accuracy tends to zero.

Indeed use the product Fejér means of \(J\). They tend uniformly
to \(J\) for each individual row. They preserve (TS1) by convexity,
since rotating \(w\) multiplies \(H_N\) by scalar and diagonal
unitaries and rotating \(z\) reparametrizes the slice. For a
polynomial mean of \(w\)-degree at most \(N\) the entries outside
\(H_N\) are zero. We use \(J,f_n\) for this polynomial and its
coefficients in the following computation, with \(N\ge1\).

Set \(H=H_N\). One has a disk algebra factorization \(H=XY\)
with \(Y\) square of size \(N\), and
\[
                 \|X\|_{\rm HS}^2\le L,\qquad
                 \|Y\|_{\rm HS}^2\le L+1                              \tag{TS2}
\]
uniformly on the closed disk. On the circle approximate
\(|H|+I/(2N)\), with \(|H|=(H^*H)^{1/2}\), by a Hermitian
trigonometric polynomial \(G\) in operator norm to within
\(1/(4N)\). Factor \(G=Y^*Y\) with \(Y,Y^{-1}\) rational
and analytic on the closed disk. To see this directly, triangular
elimination uses the positive scalar rational pivot as \(|s|^2\).
Its zeros and poles occur in reflected pairs with multiplicity,
including the pair \(0,\infty\), because the pivot equals its
reflected conjugate as a rational function. Take one side of
each pair and fix the positive factor on the circle. Divide the
off-diagonal part of the first row by \(\bar s\) there and
continue with the positive rational Schur complement. The
resulting rational factor has no circle poles or determinant
zeros. Multiply by scalar Blaschke factors on the left to
remove all interior poles. At an interior determinant zero
use a constant left unitary to make the first row vanish at
that point, and divide this row by the corresponding simple
Blaschke factor. This preserves the boundary Gram matrix,
keeps analyticity, and lowers the interior zero count by one.
This proves the factorization. For \(X=HY^{-1}\),
\[
   {\rm tr}(X^*X)={\rm tr}(|H|^2G^{-1})\le {\rm tr}(|H|),
                \qquad {\rm tr}(Y^*Y)\le L+1 .
\]
Here \(G\ge |H|+I/(4N)\) and inversion reverses the positive
order. The maximum principle for the Hilbert-Schmidt norm
gives (TS2) inside.

Next take the matrix \(T(w)_{ij}=w^{i+j+1}/(i+j+1)\) for
\(0\le i,j<N\). Its operator norm is at most \(4\) on the
closed disk. For the Schur test with weights \((j+1)^{-1/2}\),
sum over \(j\le i\) and \(j>i\) separately. Each part of the
weighted row sum is at most \(2(i+1)^{-1/2}\), and symmetry
gives the column bound. Now
\[
 (J^t-f_0)_\alpha
       =\sum_{i,j,k} X_{(\alpha,i),k}(z)\,T(w)_{ij}\,Y_{k,j}(z).
                                                                      \tag{TS3}
\]
For each \(1\le n\le N\) there are \(n\) pairs with \(i+j+1=n\).
This accounts for the denominator. Flatten \(Y\) to a column
with indices \(k,j\), act by \(T\) separately for each \(k\),
then by the reshaping of \(X\) with column index \(k,i\).
The operator norm of this last matrix is at most its
Hilbert-Schmidt norm. The other term \(f_0\) is a disk column of
norm at most one. This proves the assertion about (PD1),
with no claim of a uniform degree for the Fejér approximation.

## Rational slices and torus norm

In particular it is enough that for each fixed \(z\in\mathbb D\)
the slice \(J(z,\cdot)\) have a common scalar denominator \(q\)
and vector numerator \(p\) of degrees at most \(d\), with \(q(0)\ne0\).
There is **no** restriction on dependence in \(z\) beyond that
of the given bidisk algebra row. In each slice, multiplying by
\(q\) expresses each column of the infinite Hankel matrix with
index \(j\ge d\) as a linear combination of the preceding \(d\)
columns, since then \(i+j+1>d\). The operator norm of every
section is at most one by compressing multiplication by \(J^t\)
from the modes \(w^{-1-j}\) to the modes \(w^i\). Thus
\[
                         L=d\quad\text{suffices}.                  \tag{TS4}
\]
No continuity of a choice of \(p,q\), uniform pole separation,
or bound on \(h\) is required.

In (PD2) the value \(r=1\) holds for the family of rational
algebra rows \(J=P/Q\) with common scalar denominator and
all bidegrees at most \((d_1,d_2)\) fixed, where \(Q\) is
zero-free on the open bidisk and \(|J|=1\) on the distinguished
boundary. Indeed independent disk automorphisms in \(z,w\)
preserve these conditions after clearing denominators to the
given bidegrees. Normalize the scalar denominator polynomial
to have coefficient norm one. On the torus \(|P|=|Q|\), so
Parseval gives total squared coefficient norm one for \(P\).
By a constant unitary and padding or discarding zero entries
we can use at most \((d_1+1)(d_2+1)\) output dimensions, the
number of vector coefficients. Take a convergent coefficient
subsequence of any recentered sequence. The limiting \(Q\)
is nonzero as a polynomial and zero-free in the open bidisk by
Hurwitz along lines. The limiting quotient is contractive there
and has supremum one by radial approach to any point of the
torus where \(Q\ne0\). This rules out a fixed deficit on
centered product disks with radii tending to one. Hence by
(PD4) these rows give a uniformly finite auxiliary cost, sharp
at one under failure and \(S_z\le1\). This includes stable
scalar reflections and their postautomorphisms. A fixed degree
in **one** variable alone cannot give \(r=1\), as the family
\(z^n\) shows.

## One unrestricted generator

Let \(R=[g,J]\) have norm at most one and lower bound
\(\delta>0\) on the closed bidisk. Here \(g\) is any single
algebra function. Suppose \(J\) has (PD1) even just at one
fixed accuracy \(\epsilon<\delta/2\). Then
\[
          RG=1,\qquad \|G\|_\infty\le C                               \tag{TS5}
\]
in the algebra, with \(C\) depending only on the approximation
bounds, \(\epsilon\) and \(\delta\). In particular under (TS1)
one may use \(C=C(\delta,L)\). This is independent of the row
length and does not use an endpoint hypothesis.

To prove it use (PD5) with any frozen labels. Fix \(a>0\) so
small that \(b=\epsilon+\sqrt2\,a C_\epsilon<\delta/2\).
On the product \(\{|B|<a\}\times\{|C|<a\}\) one has
\(|J-J^0|\le b\). If \(|J^0|\ge\delta/2\), invert \(J\) by
the constant direction \((J^0)^*/|J^0|\), with reciprocal
cost at most \(1/(\delta/2-b)\). Otherwise
\(|g|^2\ge\delta^2-(\delta/2+b)^2>0\) and use \(1/g\).
Applying (A2) in each variable gives a uniform inverse for
\([R,B,C]\). Undo each observation in reverse order by (A1),
using the uniform bound for every label at that step.
Finally dilate and divide by the resulting scalar pairing
to obtain algebra coefficients with, for example, twice
the preceding bound.

For the weighted semigroup test this supplies a zero residual
with a single budget for all the weights and all \(N\) whenever
the **parent** obeys (TS5)'s hypotheses. Restrict that parent
inverse by \(t\mapsto(t^N,t^{N+1})\). The range is in the
uniform closure of the semigroup polynomials and the bound
survives every probability weight. There is no implication
from bounded degree of a tested density to (TS1) for the
parent. The unrestricted problem remains.
