# A polynomial budget for conditional points

26 December 2026. Approximation. A quantitative working
proof using a finite list of frozen disk inverses. This
treats conditional **points in the second variable**.
The earlier qualitative result for a bounded number of
row values is a different assertion. The estimates below
have no degree dependence in either variable. The norm
bound is on the entire closed bidisk.

## 1. Statement and a measure inequality

Write \(A=A(\mathbb D^2)\) and fix \(F\in A^{1\times m}\)
with \(\delta\le|F|\le1\) on the closed bidisk. Constants
denoted by \(C_\delta\) can depend on \(m,\delta\).
Let \(\nu\) be any torus probability, with arbitrary first
marginal. Assume a measurable list of at most \(d\ge1\)
points on the second circle for each first coordinate
captures all but total mass \(r\) of \(\nu\). For
\(0<\epsilon<1\) put
\[
    K=C_\delta\left(\frac{d}{\epsilon}
                       \log\frac{e d}{\epsilon}\right)^2 .
\]
With the constant sufficiently large, one has
\[
  r\le K^{-2}\quad\Longrightarrow\quad
     \exists G\in A^m,\qquad \|G\|_\infty\le K,\qquad
              \|1-FG\|_{L^2(\nu)}\le\epsilon .                 \tag{PB1}
\]
If \(E\) is a compact set with at most \(d\) points
on each fiber, one may instead require the residual
uniformly \(\le\epsilon\) on \(E\), with the same budget.

We prove the following inequality. Let \(Y\) be a scalar
complex measure of variation at most one on the torus,
whose variation off such a list is at most \(u\). Let \(D\)
be a row measure of variation \(v\), with
\[
                    \int (dY F-dD)G=0\qquad(G\in A^m).
\]
Take \(0<s\le1/(2d)\), \(\xi=(s/100)^2\). Then
\[
 \left|\int dY\right|\le
    C_\delta\left[v+s d\log(e d/s)
                        \left(2+\frac{v+u}{\xi}\right)\right].  \tag{PB2}
\]
The \(s\) in this proof is only a small scalar.

For the implication, separate \(1\) from \(F\) times
the ambient ball of radius \(K\), in \(L^2(\nu)\) if the
infimum exceeds \(\epsilon/2\). There is a unit dual
functional \(Y=\bar y\nu\) with
\(\Re\int dY>\epsilon/2\) and the norm of
\(G\mapsto\int dY FG\) on \(A^m\) at most \(1/K\).
Extend this functional to continuous torus columns to
obtain \(D\) with \(v\le1/K\). We have \(u\le\sqrt r\).
For the compact variant use separation in \(C(E)\) and
a measure \(Y\) supported there, with \(u=0\). Such finite
fibers admit measurable lists, for instance by ordering
the finitely many points by argument, using compact
projection on closed subarcs and countable exhaustion
of open subarcs. Take
\(s=c_\delta\epsilon/(d\log(e d/\epsilon))\) in (PB2),
first choosing \(c_\delta\) small, then the constant in
\(K\) large enough that \(1/K\le\xi\) and \(v\) is small
compared to \(\epsilon\). The right hand side is strictly
below \(\epsilon/2\). Approximation of the infimum with
slack gives (PB1).

## 2. Bounded analytic entries

As in Section 2 of
[Homogeneous moment estimates](2026-12-26-homogeneous-moment-estimates.md),
for every algebra column \(G\) the projection of
\((dY F-dD)G\) to the first circle is an \(H^1\) density
vanishing at zero, by annihilation and the one-variable
F. and M. Riesz theorem. Disintegrate the two measures
over the absolutely continuous and singular parts of the
sum of their first projected variations. Write \(Y_\zeta,D_\zeta\)
for the conditional measures of the absolutely continuous
part including its density relative to Haar \(dm(\zeta)\).
Do the same for the singular part relative to a common
singular base. The projection vanishes on that part
simultaneously for a countable dense set of disk algebra
columns in \(w\), hence for all such columns. A disk
algebra inverse of \(F(\zeta,\cdot)\) of norm \(\le M\)
gives a contribution \(\le Mv\) to \(|\int dY|\) there.
Here and below \(M\ge1\) depends only on the length and
gap, by the one-variable corona theorem and radial
approximation with scalar correction.

On the absolutely continuous part let \(u_\zeta\) be
the variation of \(Y_\zeta\) off the list. Use a zero-free
outer function \(O\) of boundary modulus
\[
  1+\|Y_\zeta\|+(\|D_\zeta\|+u_\zeta)/\xi,\qquad
         \|O\|_{H^1}\le2+(v+u)/\xi .
\]
Here the norms are variations. Divide each analytic
density by \(O\), writing \(L(G)\) for the resulting
analytic scalar function. Then \(L(G)(0)=0\),
\(\|L(G)\|_\infty\le\|G\|_\infty\), and
\(\|L(G)\|_\infty\le\xi\|G\|_\infty\) when \(FG=0\).
The first bound follows also from the boundary integral
\[
        L(G)(\zeta)=O(\zeta)^{-1}
             \int (dY_\zeta F(\zeta,\cdot)-dD_\zeta)G(\zeta,\cdot).
                                                                    \tag{PB3}
\]
Since \(L\) commutes with multiplication by \(z\), at
\(t\in\mathbb D\) one may freeze \(G\) to \(G(t,\cdot)\),
by factoring \(z-t\) in the difference.

Choose a finite list \(U_1,\ldots,U_n\) of unit-ball
disk algebra columns in \(w\) so that at **every**
\(t\in\overline{\mathbb D}\), some \(r=r(t)\) satisfies
\[
                   \|1-M F(t,\cdot)U_r\|_\infty\le\xi .
\]
Use the normalized frozen inverses and a finite subcover
by continuity of \(F\). There is no restriction on \(n\).
Consider the bounded analytic entries
\[
       v_i=L(U_i),\qquad H_{ij}=L(U_i(FU_j)).
\]
Boldface is suppressed for the column \(v_i\); the earlier
\(v\) denoting variation is used only in scalar estimates.
All entries vanish at zero. Since \(F\) kills
\(U_i(FU_j)-U_j(FU_i)\), we have
\[
 |H_{ij}-H_{ji}|\le2\xi,\quad
 |v_i-M H_{ir}|\le\xi,\quad |v_i-M H_{ri}|\le(1+2M)\xi.         \tag{PB4}
\]
Use freezing for the second bound. These statements hold
also on almost every boundary fiber by (PB3). There
\[
       \left|M v_r-\frac{\int dY_\zeta}{O(\zeta)}\right|
                                               \le(1+M)\xi.     \tag{PB5}
\]
At a given point the same \(r\) works for every \(i\).

## 3. A determinant bound and the choice of a minor

For \(k=2d\) every \(k\)-minor satisfies
\[
                     |\det H_{I,J}|\le (s/2)^k .               \tag{PB6}
\]
If \(n<2d\) there are no such minors. On the boundary,
write the matrix as the integral of a column times a row,
each entry of the factors of modulus at most one, against
\(\mu=(|Y_\zeta|+|D_\zeta|)/|O(\zeta)|\). For the column
use the normalized integrand of (PB3) acting on the \(U_i\);
the row consists of \(FU_j\). The mass is at most one
and the mass outside the list is at most \(\xi\).
In the determinant integral, antisymmetrizing the \(k\)
variables gives the product of the two determinants
divided by \(k!\), by multilinearity. The integrand is zero
if any two variables coincide. Thus at least \(k-d\)
variables must be outside the list. By Hadamard's inequality
and the union bound the determinant is at most
\[
      \frac{k^k}{k!}\,2^k\xi^{k-d}
             \le(2e\sqrt{\xi})^k\le (s/2)^k .
\]
The analytic maximum principle gives (PB6) throughout.

Include the empty minor with determinant one. At each
point put
\[
 q_{I,J}=s^{-k}|\det H_{I,J}|,\quad
 Q=\max_{0\le k\le 2d,I,J}q_{I,J},\quad
 B=1+2d\log(2d/s).
\]
Thus \(1\le Q\le e^B\) by the entry bounds. Call a
minor eligible when \(q_{I,J}\ge Q/e\). By (PB6)
every eligible minor has \(k<2d\) (for \(d=1\),
\(2^{-2}<e^{-1}\)). On an eligible minor \(A_*=H_{I,J}\)
define
\[
              g_{I,J}=v_J^{\mathsf T}A_*^{-1}v_I ,
\]
with zero for the empty minor. The transpose is bilinear.
At every interior point, and a.e. on the boundary,
\[
                     |g_{I,J}-M v_r|\le C_\delta s              \tag{PB7}
\]
simultaneously on all eligible minors.

Here are the estimates. By Cramer's rule the entries of
\(A_*^{-1}H_{I,r}\) and of \(H_{r,J}A_*^{-1}\) are at
most \(e\) in modulus by replacement of a column or row.
Every entry of \(A_*^{-1}\) has modulus at most \(e/s\)
by the cofactors. By adjoining row and column \(r\),
\[
           |H_{rr}-H_{r,J}A_*^{-1} H_{I,r}|\le e s .
\]
A repeated row or column gives zero in the numerator
here. For the empty minor this simply bounds \(H_{rr}\).
Replace \(v_J^{\mathsf T}\) by \(M H_{r,J}\) and \(v_I\)
by \(M H_{I,r}\). By (PB4), the two linear errors and
the mixed error together are bounded by
\(C_\delta(k\xi+k^2\xi^2/s)\le C_\delta s\).
Finally \(M^2 H_{rr}\) differs from \(M v_r\) by at most
\(M\xi\). This proves (PB7).

## 4. A single subharmonic maximum

Let \(|\lambda|=1\). On the disk form the maximum over
eligible minors of
\[
        \Re(\lambda O\,g_{I,J})+
                  A_0 s B\, |O|\, q_{I,J}^{1/B} .              \tag{PB8}
\]
The constant \(A_0\) is fixed sufficiently large in terms
of the comparison in (PB7). Near an eligible minor's
point of use, that term is subharmonic since its first
term is harmonic and the second is a positive multiple
of the modulus of a holomorphic function times an absolute
power of a nonvanishing holomorphic function. At the
switching surface \(q_{I,J}=Q/e\), a maximizing determinant
has bonus larger by
\[
      A_0 s B |O| Q^{1/B}(1-e^{-1/B})
                                          \ge (A_0/2)s |O|.
\]
This dominates the possible real-part difference from
(PB7), with strict slack. The finite maximum is thus locally
a maximum of subharmonic functions with no downward jump,
including at changes of rank. Denote it by \(U\).
It has \(U(0)=A_0 s B |O(0)|\ge0\). We used the scale of
all minors together, without inductively degrading the
tolerance at every rank.

Since \(|U(t)|\le C_\delta (1+sB)|O(t)|\), radial means
pass to the boundary by \(H^1\) uniform integrability
of \(O\) and the boundary version of the same strict
comparisons. In particular there is no choice of a limiting
pivot to be made at a tie. From (PB5)–(PB8) we obtain
\[
       0\le\Re\left(\lambda\int\int dY_\zeta\,dm(\zeta)\right)
                         + C_\delta s B\,\|O\|_{H^1}.
\]
Choose the phase and add the singular contribution.
This proves (PB2), hence (PB1).

No general covering of arbitrary weights by a polynomial
budget is proved. For example the sufficient tail in
(PB1) is of order \(d^{-4}\) up to logarithms at fixed
tolerance, which does not cover arbitrary decay.
