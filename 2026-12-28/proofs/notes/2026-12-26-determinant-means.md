# A mean inequality for analytic matrices of unrestricted size

26 December 2026. Approximation track. This extends the argument in
[Finitely many conditional values](2026-12-26-finitely-many-conditional-values.md)
in a different direction. The determinant estimates below allow the
matrix sizes to grow without bound. They still require control of the
large minors on the boundary.

## 1. Analytic data

Consider a sequence with vector \(v\) and square matrix \(H\) of
bounded analytic functions in the disk. The size \(n\) can vary.
Assume \(v(0)=0,\ H(0)=0\), and a fixed bound \(M\ge1\) for **each
entry**. Write \(D_k(t)\) for the largest absolute \(k\)-minor of
\(H(t)\), with \(D_0=1,\ D_k=0\) beyond the size. Use the same
definitions on boundary values.

Suppose there are nonnegative boundary functions \(e\le M\),
\(\int e\,dm=o(1)\), and scalar functions \(g\) on the disk and
on its circle bounded by \(M\). No regularity of the interior
assignment \(g\) is required. Use \(E=P[e]\) in the disk and set
\(E=e\) on the circle. For every fixed \(k\ge0\) and all index
sets \(I,J\) of size \(k\), assume throughout the disk and almost
everywhere on the circle
\[
 \left|\det\begin{pmatrix} H_{I,J}&v_I\\ v_J^{\mathsf T}&g\end{pmatrix}\right|
                           \le D_{k+1}+C_k E.                    \tag{DM1}
\]
The constants \(C_k\) may depend on \(k\), independently of the
test. In particular (DM1) holds if the last row and column are
simultaneously within \(O(E)\) entrywise of some row and column
of \(H\), including the corner. A repeated row or column makes
that determinant zero. Symmetry is not required.

For each boundary point suppose
\[
                D_k\le B_k + C'_k e,\qquad 0\le B_k\le M_k
                                                           \tag{DM2}
\]
with measurable majorants, \(B_0=1\), and fixed finite constants
at each \(k\). Assume the following two bounds:
* For every sufficiently small \(a>0\) there is \(N=N(a)\ge1\)
  with \(B_N\le a^N\) everywhere up to null sets, uniformly along
  the sequence.
* With this choice,
\[
 \liminf_{a\downarrow0} a \limsup_{\text{tests}}
        \int \log\max_{0\le k<N} (B_k/a^k)\,dm=0 .              \tag{DM3}
\]

Then
\[
                       \boxed{\ \int g\,dm=o(1).\ }             \tag{DM4}
\]
One may use a subsequence of \(a\downarrow0\) in both assumptions.
Only boundary \(g\) occurs in the conclusion.

## 2. Proof

Take \(0<a<1\) and fix \(N\) first. At interior and boundary points
put \(L=\max_{k<N} D_k/a^k\). It is at least 1 and at most a fixed
finite number for this \(N,a\). By Poisson majorization of individual
minors we have \(D_N\le a^N+C'_N E\) throughout. For a nonzero
minor \(\Delta=\det H_{I,J}\) of order \(0\le k<N\), put
\[
      R_\Delta=v_J^{\mathsf T}H_{I,J}^{-1}v_I,\qquad
      l_\Delta=|\Delta|/a^k ,
\]
with \(R_\varnothing=0,\ \Delta_\varnothing=1\).
By (DM1) and the bordered determinant identity,
\[
         |g-R_\Delta|\le 2a+C(a,N)E
                           \quad\text{if }l_\Delta\ge L/2.       \tag{DM5}
\]
Use \(D_{k+1}\le a^{k+1}L\) except for the last order, where the
extra term is covered by \(C(a,N)E\). This estimate is independent
of the number of active minors.

Choose \(s>0\) so that \(C(a,N)s<a\), and a complex \(\lambda\)
of modulus one. On the open set \(E<s\) in the disk put
\[
       U=\max_{l_\Delta>L/2}
         \big\{\Re(\lambda R_\Delta)+12a\log l_\Delta\big\}.
\]
It is continuous and subharmonic. Indeed each eligible term is
harmonic where defined. At a switch \(l_\Delta=L/2\), it is
strictly dominated by a term attaining \(L\), since
\(12\log2>6\) and (DM5) holds for both. The comparison persists
on a neighborhood. Thus locally only a fixed finite maximum is
needed. In particular
\[
     |U-\Re(\lambda g)-12a\log L|\le 3a\qquad(E<s).              \tag{DM6}
\]
At zero, when \(E(0)<s\), only the empty minor is active and
\(U(0)=0\).

Take \(A_0>M+1\) sufficiently large that \(|U|\le A_0\) where
defined, uniformly for these fixed \(a,N\). Use
\(\max(U,-2A_0+4A_0 E/s)\) on \(E<s\), and just the second term
elsewhere. This is bounded and subharmonic by the same collar
argument as for (FV1). At almost every boundary point with \(e<s\)
the radial upper limit of the first term is bounded by
\(\Re(\lambda g)+3a+12a\log L\) using **boundary** \(g\).
In fact the finite collection of minors has radial limits and
each term that can remain active has boundary \(l_\Delta\ge L/2\),
so apply boundary (DM5). This argument does not take limits of
the interior \(g\). When \(e=s\) the second term already dominates
all first terms in the limit. The radial upper limit of the glued
function is therefore at most
\[
              \Re(\lambda g)+3a+12a\log L+4A_0 e/s .
\]
Apply the sub-mean inequality and bounded reverse Fatou. By (DM2),
\(\log L\le\log\max_{k<N}(B_k/a^k)+C'(a,N)e\) at the boundary.
Thus for each sign of either real coordinate the limiting absolute
mean is bounded by \(3a+12a\limsup\int\log\max(B_k/a^k)\).
Use (DM3) after the limit along the tests. This proves (DM4).

## 3. A sufficient condition allowing unbounded rank

For summable nonnegative weights \(r=(r_i)\) write \(e_k(r)\)
for their elementary symmetric sum of order \(k\). A sufficient
condition for the two majorant hypotheses, including (DM3), is
\[
             B_k=k^k e_k(r),\qquad
                   \sum_i\sqrt{r_i}\le L_0<\infty              \tag{DM7}
\]
for \(k\ge1\), with weights allowed to depend measurably on the
test and boundary point. Fixed exponential factors in \(k\) can
be absorbed into \(r\).

Here are details at the endpoint exponent \(1/2\). Rearrange
\(r_i\) in decreasing order. They lie in the compact set
\[
 {\cal R}=\{r_1\ge r_2\ge\cdots\ge0:\ \sum_i\sqrt{r_i}\le L_0\}
                  \subset\ell^1 .
\]
Indeed \(r_i\le L_0^2/i^2\); use coordinate compactness and uniform
summability. For positive \(t\) and \(k\ge1\),
\[
       t^k e_k(r)\le \prod_i(1+t r_i)
                  \le \exp\left(C\sqrt t\sum_i\sqrt{r_i}\right).
\]
Taking \(t=k^2\) yields \(B_k\le(A/k)^k\) for some fixed \(A\).
For **each fixed** \(r\), dominated convergence also gives
\(\sum_i\log(1+t r_i)=o(\sqrt t)\) as \(t\to\infty\).
Taking \(t=L k^2\) for arbitrarily large fixed \(L\) now gives
\(k B_k^{1/k}\to0\).

Choose \(N>A/a\). The function
\[
              P_a(r)=a\log\sup_{k\ge0} B_k/a^k
\]
is continuous on \({\cal R}\), since the supremum is a maximum
over \(k<N\) and the symmetric sums are continuous in \(\ell^1\).
It is bounded uniformly by \(\sup_{x>0} x\log(A/x)\) or zero,
using \(x=ak\). For each fixed \(r\) it tends to zero, by the
stronger root estimate, splitting at a fixed large \(k\).
For a sequence of tests take **any** subsequence on which a real
coordinate of the mean of \(g\) converges, and pass further so
the distributions of \(r\) on the circle converge weakly on
\({\cal R}\). The same subsequence works for every fixed \(a\).
Bounded convergence against the limit distribution gives (DM3)
on that subsequence. This proves (DM4) on the original sequence
by contradiction. This subsequence step matters: the pointwise
limit of \(P_a\) has not been asserted to be uniform on \({\cal R}\).
