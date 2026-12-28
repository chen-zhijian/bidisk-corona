# R504. Scalar disk distances for a single operator observation

28 December 2026. Endpoint. This is an unconditional test at the original gap and length. The auxiliary functions must all use one linear operator. The proof of equality uses only smoothing, exterior contraction and a scalar weight. The last part proves a bound on a subclass independently of the number of terms.

## 1. A scalar test, including the condition at higher lengths

Use a row \(F\) of length \(m\ge2\) with \(\delta\le|F|\le1\) on the closed bidisk. Write \(A\) for the bidisk algebra, \(B=A(\mathbb D_w)\), \(B_j=B(\bigwedge^j\mathbb C^m)\), \(A_j\) similarly, and \(X_j=C(\mathbb T_z,B_j)\). Use the usual Hilbert norms on exterior powers. Write \(d=\iota_F\) for contraction by \(F\), also on each fiber at \(z\). Thus \(d^2=0,\ \|d\|\le1\), and
\[
                    d(J\wedge U)=(FJ)U-J\wedge dU
\]
for a column \(J\). Write \(K=K(m,\delta)\) for a disk algebra inverse bound with slack. Choose \(G\in X_1\) with \(FG=1,\ \|G\|\le K\) by local division starting from a frozen \(z\) and a partition of unity in the boundary parameter \(z\). Choose **any** individual algebra inverse \(J\) of \(F\), with no uniform assumption. Set
\[
                R=G\wedge J\in X_2,\qquad dR=J-G .
\]

Use linear contractions \(T:B_2\to A(\mathbb D_z)\), denoting evaluation by \(T_z(v)=(Tv)(z)\). Impose
\[
             T_z(d_z U)=0\qquad(U\in B_3,\ |z|\le1).          \tag{SO1}
\]
For \(m=2\) there is no condition and these are just contractions between the two scalar disk algebras. Put
\[
 \begin{split}
 \mathcal D(F,G)
     &=\sup_T \operatorname{dist}_{C(\mathbb T_z)}
                    \big(z\mapsto T_z(R_z), A(\mathbb D_z)\big),\\
 \mathcal D(F,G)
     &=\operatorname{dist}_{X_2}\big(R,A_2+dX_3\big),\qquad
     M(F)-K\le\mathcal D(F,G)\le K M(F).                         \tag{SO2}
 \end{split}
\]
In particular a uniform upper bound for this **scalar** distance for all the operators suffices. We can restrict the supremum to \(T_z\) norm-continuous into the dual on the closed disk. Constants do not depend on degrees. At \(m=2\) one can even take finite-rank \(T\) with \(T_z\) polynomial in \(z\), as checked below.

All operators give continuous functions on continuous sections by their common norm bound and weak continuity on each fixed input. On analytic sections the result is analytic by polynomial approximation. They kill \(dX_3\). This proves one inequality for the distance equality. A change of inverse \(J\) by an analytic kernel column \(V\) changes \(R\) by \(J\wedge V+(G-J)\wedge V\). The second term is killed by \(d\), hence is \(d\) of its wedge on the left with \(J\). Thus both distances are independent of \(J\). Taking near-minimal \(J\) gives the upper bound. For \(U\in A_2,\ W\in X_3\), \(J-dU\) is an algebra inverse, and equals \(G+d(R-U-dW)\). This gives the lower bound.

## 2. Keeping (SO1) through dual smoothing

Take a functional \(\Lambda\) on \(X_2\) of norm at most one annihilating \(A_2+dX_3\). Smooth just its first circle by the degree \(n\) Fejér kernel \(k_n\). In detail let
\[
       \ell_n(t)(v)=\Lambda\big(z\mapsto k_n(t\bar z)v\big).
\]
Then \(\int \ell_n(t)(V_t)\,dm(t)\to\Lambda(V)\) for every \(V\in X_2\), and is bounded by \(\|V\|\). The dual-valued polynomial \(\ell_n\) has only strictly positive powers of \(t\), since constant and negative powers use nonnegative powers of \(z\) in \(\Lambda\). Moreover
\[
       \int\|\ell_n(t)\|\,dm(t)\le1,\qquad
       \int\|\ell_n(t)d_t\|\,dm(t)\le
             \sup_{|z|=1}\int k_n(t\bar z)\|F_t-F_z\|_B\,dm(t)=o(1).
                                                                  \tag{SO3}
\]
Here and below the norm in \(B\) for a row includes its Euclidean norm. For the latter integral test against continuous unit-ball sections of \(B_3\). Inside \(\Lambda\) replace \(d_t\) by \(d_t-d_z\), since the \(d_z\) term is annihilated. Both estimates use that the integral of norms of a continuous dual-valued function is the supremum of the real pairing against continuous unit-ball sections. Local near-norming vectors and a partition of unity prove this fact.

Exactly correct the constraint using
\[
     \ell'_n(t)(v)=\ell_n(t)\big(v-d_t(J_t\wedge v)\big)
                          =\ell_n(t)(J_t\wedge d_t v).
\]
This is dual-norm analytic and continuous on the closed disk, vanishes at zero and kills \(d_tB_3\). It differs in integrated norm from \(\ell_n\) by at most \(\|J\|o(1)=o(1)\) by (SO3). Here the row and its possibly very expensive inverse are fixed **before** the smoothing limit.

Take an invertible scalar disk algebra function \(h_n\) with
\[
          |h_n(t)|\ge\|\ell'_n(t)\|,\qquad \int|h_n|\,dm\le1+o(1).
\]
For instance approximate the logarithm of the norm plus a small positive floor, meaning \(\log(\|\ell'_n\|+1/n)\), from above by a real trigonometric polynomial and exponentiate an analytic polynomial with that real part. Now \(T_t=\ell'_n(t)/(t h_n(t))\) gives an allowed contraction, removing the singularity at zero. Thus
\[
 \left|\int\ell'_n(t)(R_t)\,dm(t)\right|
       \le\|h_n\|_1\,\mathcal D(F,G)
\]
because \(t h_n(t)\) annihilates the disk algebra. Pass to the limit and take the Hahn–Banach supremum. This proves (SO2). For pairs no correction is required, and the resulting \(T\) has finite rank. Apply Fejér means on its output to retain the contraction and get polynomial dependence, converging in operator norm for this finite-rank map.

## 3. A subclass and a larger necessary test for pairs

Consider finitely many disk algebra maps \(\psi_i\) from the closed disk into itself, with analytic covectors \(a_i(z)\) on \(\bigwedge^2\mathbb C^m\), continuous to the boundary, and
\[
       T_z(v)=\sum_i a_i(z)\big(v(\psi_i(z))\big),\qquad
                         \sup_{|z|\le1}\sum_i|a_i(z)|\le L .   \tag{SO4}
\]
Suppose (SO1) holds. Then
\[
  \operatorname{dist}\big(z\mapsto T_z(R_z), A(\mathbb D_z)\big)
                                                    \le 2K^2 L . \tag{SO5}
\]
First group identical maps. At any interior point where the remaining values are distinct, polynomials of \(w\) separate those points. Thus the individual \(a_i(z)\) kill the image of contraction by \(F(z,\psi_i(z))\) in degree three. By continuity this holds everywhere since the interior collisions of distinct maps are isolated. For each \(i\) choose an analytic disk inverse \(U_i\) of this restricted row with norm at most \(K\). Abbreviate the restrictions of \(G,J\) by \(G_i,J_i\) on the boundary. Subtract the analytic term obtained by replacing \(G_i\) by \(U_i\) in the observation. The difference inside \(a_i\) is
\[
     (G_i-U_i)\wedge(J_i-U_i)+(G_i-U_i)\wedge U_i .
\]
The first term is in the kernel of contraction and thus in its degree-three image by wedging with \(U_i\). The second has norm at most \(2K^2\), proving (SO5). All disk inverses here are selected on the actual restricted rows, whose gaps follow from the full bidisk gap.

For pairs, more is true of this particular \(R\), identified with a scalar function. For every pair of disk algebra contractions \(\phi,\psi\) with \(\phi\) unimodular on the circle,
\[
           \operatorname{dist}\big(t\mapsto R(\phi(t),\psi(t)),
                                     A(\mathbb D_t)\big)\le 2K^2 .  \tag{SO6}
\]
Use the same calculation on this disk. The first term is identically zero by the one-dimensional kernel. No extension of \(G\) into the first disk is used. The graph case in (SO4) uses just \(\phi(t)=t\).

The open issue is whether observations of the form (SO4), or a larger family including (SO6), control the whole distance in (SO2) on these particular exterior products. For pairs, a related problem for arbitrary \(R\in C(\mathbb T_z,B)\) asks if these tests control distance to the bidisk algebra without using any row. One must distinguish the graph case from the tests with general first coordinate.
