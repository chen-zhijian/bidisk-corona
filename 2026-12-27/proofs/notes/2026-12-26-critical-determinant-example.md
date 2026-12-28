# A critical example for determinant means

26 December 2026. Approximation and endpoint tracks. We show why
[Determinant means](2026-12-26-determinant-means.md) needs a
restriction such as (DM3), even with almost nonnegative entries,
analytic scalar tests, and actual moment matrices. The example is
independent of the bidisk construction in
[Scalar filters](2026-12-26-scalar-filters-without-a-common-row.md).

## 1. The threshold \(k^{-k}\)

There are finite symmetric analytic matrices \(H\), vectors \(v\)
and a nonnegative radial subharmonic scalar \(g\), varying with
\(n\to\infty\), with these properties:
\[
 \begin{split}
 &H(0)=0,\quad v(0)=0,\quad g(0)=0,\quad g|_{\mathbb T}=1,\\
 &D_k(z)\le k^{-k}\quad (k\ge1,\ |z|\le1),\\
 &\inf_{|\zeta|=1}D_k(\zeta)\longrightarrow k^{-k}
                        \quad\text{for every fixed }k\ge1.      \tag{CD1}
 \end{split}
\]
Here \(D_k\) is the largest modulus of any minor of order \(k\).
The data satisfy (DM1) with \(E=1/n\), uniformly on the closed disk,
and have entry bounds one. In fact they are moments on a uniform
probability with \(n\) atoms, of functions \(q_i(z,l)\), analytic
in \(z\), such that \(|q_i|\le1\) and
\(\operatorname{dist}(q_i,[0,1])\le C/n\). All nonempty finite
product moments are analytic and vanish at 0. The entries are
\(v_i=\mathbb E q_i,\ H_{ij}=\mathbb E q_i q_j\). At each \(z\)
one of the \(q_i\)'s is within \(O(1/n)\) of an indicator in
supremum norm, and on the circle the chosen one is that close
to **one on the whole probability space**.

Thus the conclusion (DM4) is false with (DM3) replaced by the
mere uniform bound \(D_k\le k^{-k}\), even with the extra structure
just specified. This is a counterexample for abstract mean estimates,
not for a bidisk row satisfying the corona hypothesis.

## 2. Construction

For \(n\ge2\) put \(P(u)=1-(1-u)^{1/n}\) on the closed disk
with the principal branch. Its Taylor coefficients of positive
order are nonnegative and sum to one, so \(|P(u)|\le1\).
Since \(|1-u|\le2\) and \(|\arg(1-u)|\le\pi/2\) off the zero,
its distance to \([0,1]\) is \(O(1/n)\), and \(|P(u)|\le C/n\)
for \(|u|\le1/2\). Set \(\Delta=n^{-3n}\), choose a finite
\(\Delta/4\)-net \(\Omega\) on the circle, and choose increasing
positive integers \(N_1,\ldots,N_n\) with
\(N_{j+1}/N_j\ge10/\Delta\). On the uniform labels \(l=1,\ldots,n\)
use indices \(i=(j,\omega)\) with \(1\le j\le n,\ \omega\in\Omega\),
and add the identically zero test. Put
\[
     a_i=P(\bar\omega z^{N_j}),\qquad
     q_i=a_i\mathbf1_{\{l\le j\}},\qquad
     g(z)=\frac1n\sum_{j=1}^n |z|^{2N_j}.
\]
For the zero index use \(j=0,\ a_i=0\). Write \(j_i\) for the
level in index \(i\).

At \(z\) take the last \(j\) such that \(|z|^{N_j}\ge1-\Delta/2\),
or zero if there is none. In the first case choose \(s\) with this
level and direction within \(\Delta/4\) of the phase of \(z^{N_j}\),
so \(|a_s-1|\le\Delta^{1/n}=n^{-3}\). In the second case use the
zero index. For every level \(k\ge j+2\),
\(|z|^{N_k}\le \exp(-5)<1/2\), by the spacing, and hence all its
\(a_i\) are \(O(1/n)\). Also the sum of \(|z|^{2N_k}\) over
\(k\ge j+2\) is bounded by an absolute constant by geometric
decay. Thus
\[
 \left|g-\frac jn\right|\le C/n,\qquad
       |v_s-g|\le C/n,\qquad |H_{is}-v_i|\le C/n\quad\text{for all }i.
                                                                    \tag{CD2}
\]
For the last inequality use
\(H_{is}=a_i a_s\min(j_i,j)/n\). The one possible intervening
level \(j+1\) costs at most \(1/n\) in the minimum. This proves
(DM1) by expanding a determinant of each fixed order, since
the last row, column and corner can be replaced by index \(s\)
with entry errors \(O(1/n)\). The same estimate works for any
fixed order of higher moments with the index \(s\) appended,
provided the original moment is nonempty.

## 3. Computing the minors

For any two lists of \(k\) indices remove the factors \(a_i\)
from the rows and columns. The remaining matrix is the cross
Gram matrix of two lists of initial interval indicators. By
Cauchy–Schwarz on exterior powers its determinant is bounded
by the geometric mean of the two Gram determinants. For one
list sorted by level, taking successive differences gives the
Gram determinant
\[
                     \prod_{i=1}^k (j_i-j_{i-1})/n,\quad j_0=0 ,
\]
where the product is of the \(k\) successive fractions.
This is at most \(k^{-k}\) by the arithmetic-geometric mean.
On the circle take the same row and column list with
\(j_i=\lfloor in/k\rfloor\) and independently choose the net
directions so \(|1-a_i|\le n^{-3}\). This proves (CD1).

In particular \(B_k=k^{-k}\) is a valid majorant, with \(B_0=1\).
For \(N>1/a\) the quantity
\(a\log\max_{0\le k<N} B_k/a^k\) tends to \(1/e\) as
\(a\downarrow0\), by maximizing \(x\log(1/x)\) at \(x=ak\).
The same lower bound after taking the test limit is forced for
any valid majorants in (DM2) under the terminal bound \(B_N\le a^N\).
Indeed (CD1) first forces \(N\ge 1/a\) for each fixed \(a\).
Then use the boundary lower bound for the fixed
\(k=\lfloor 1/(ea)\rfloor\) and let the test index tend to infinity.
So the proposed threshold fails precisely where the scalar
submean penalty can have a nonvanishing limiting cost.
