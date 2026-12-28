# Fixed ratios for many conditional laws

26 December 2026. Approximation. The factor \(1/a_i\)
in (SC1) of
[Summing separated conditional corrections](2026-12-26-summing-separated-conditional-corrections.md)
can be removed in the atomic case. This uses two changes,
a variation estimate for the product and a summation by
frequency shells. The required ratio can still depend on
the tolerance.

## 1. A form allowing different test and reference measures

Use the parent rows and normalization of (SC2).
Let \(a_i>0,\ \sum a_i\le1,\ d_{i+1}\ge Ld_i\).
For each \(i\) let \(\sigma_i\in\mathcal P_z\) have at
most \(b d_i\) conditional atoms and be supported on them,
and let \(\nu_i\) have first marginal Haar and its first
\(d_i-1\) conditional moments zero. The reference law
\(\sigma_i\) need not have that gap.
Set
\[
     t_i=\sum_k 2^{-|i-k|}a_k,\qquad
       t_i\ge a_i,\quad\sum t_i\le3,\quad
                    1/2\le t_{i+1}/t_i\le2.                   \tag{FR1}
\]
These numbers may be computed before passing to a
subcollection, for which one uses the original indices
and ratios. More generally it suffices that the sequence
\(d_i/t_i\) increase by factors of at least 4,
that \(t_i\ge a_i\), and \(\sum t_i\le 3\).

Suppose, at fixed \(\tau>0\), that there are Laurent columns
\(Q_i\in w^{-r_i} A^m,\ r_i\le C_\tau d_i,\ \|Q_i\|_\infty
\le C_\tau,\ \|1-FQ_i\|_{\nu_i}\le\tau\).
If \(\eta\in(0,1/4)\) and for some fixed \(\rho>0\)
\[
 \nu_i\{(z,w):\sigma_{i,z}(I(w,c t_i/d_i))<\rho/d_i\}
          \le\eta^2,\qquad c=\min(1/10,\eta^2\rho/8),           \tag{FR2}
\]
then for every \(\xi>0\) there is an analytic column \(G\)
with the estimates
\[
 \begin{split}
  \|G\|_\infty&\le C_\xi+C C_\tau C_0,\\
  \|1-FG\|_\infty&\le R_\tau=C_0(1+C C_\tau),\\
  \|1-FG\|_{m_2}&\le \xi+C C_\tau C_0\sqrt\eta,\\
  \left(\sum_i a_i\|1-FG\|_{\nu_i}^2\right)^{1/2}
      &\le C_0\tau+C C_\tau C_0\sqrt{\eta+b/L}
                 +C_{\eta,\rho,\tau}\xi .                       \tag{FR3}
 \end{split}
\]
Here \(L\ge8\), constants \(C\) are absolute after fixing
the smooth cutoff, and any desired slack allows \(G\in A^m\).
In particular the bound \(R_\tau\) is independent of
\(\eta,\rho,\xi,L\) and the number of laws.

For \(\sigma_i=\nu_i\) with at most \(b\) atoms per
\(d_i\)-cell the \(Q_i\) follow from (BP3) as in (SC7).
In (FR2) take \(\rho=\eta^2/(2b)\).
Choosing \(\tau,\eta\) small, then \(L\) large **independently
of all \(a_i\)**, and finally \(\xi\) small gives (SC2)
for these fixed ratios.

## 2. Products of the masks

Use \(H_i\) from Section 2 of (SC4) with reference
\(\sigma_i\) and \(C_i=H_i/(H_i+(\eta t_i)^{-1})\).
Take the same positive polynomial averages at radii
\(1-c t_i/d_i\), obtaining \(A_i\) of degrees
\(N_i\le C_{\eta,\rho}d_i/t_i\).
By (FR2) the estimates (SC4) hold on \(\nu_i\), with
\(t_i\) in place of \(a_i\) in the constant term.
Retain \(b_i=1-A_i,\ B_i=\prod_{k<i}b_k,\ S_i=B_i A_i^2\).

On each fiber \(b_k\) is a convex average of rational
functions in \(v=\bar w\) of degree \(\le b d_k\), bounded
by one on the closed disk and holomorphic across it.
Indeed \(H_k\) is a sum of at most that many simple
fractions with common denominator of that degree. The
fraction defining \(1-C_k\), radial evaluation and rotation
preserve the bound on the degree. Consequently \(B_i\)
is a convex average of such functions \(R\) of degree
\(D_i\le b\sum_{k<i}d_k\), using independent rotations.
Each has \(R(0)=\prod_{k<i}(b_k)_0\ge1-3\eta\).

For a conditional law \(\nu_{i,z}\), an arc \(I\) has
mass at most \(C(m(I)+1/d_i)\), by integrating a centered
Fejér kernel of degree \(d_i-1\) and covering the arc by
arcs of length \(1/d_i\). For \(f=1-\Re R\in[0,2]\)
each upper level set is either empty, the whole circle,
or a union of at most \(2D_i\) arcs, by clearing the
strictly positive squared denominator. Thus by integration
over levels, for \(i>1\) (with a constant \(R\) handled
directly),
\[
         \int f\,d\nu_{i,z}
             \le C\int f\,dm+C D_i/d_i\le C(\eta+b/L).
\]
It follows that
\(\|1-B_i\|_{\nu_i}^2\le 2\int(1-\Re B_i)d\nu_i
\le C(\eta+b/L)\), also true for \(B_1=1\).
Now (SC5)–(SC6) hold with error \(C\sqrt{\eta+b/L}\).
Using only the degree after polynomial smoothing would
have lost the factor \(1/t_k\).

## 3. The overlapping frequencies

Use (SC7) with smooth cutoffs of size
\(M_i=\lceil C_{\eta,\rho,\tau}' d_i/t_i\rceil\).
The constant can be chosen so that \(M_i\) has successive
ratios at least two and
\(M_i\ge r_i+2N_i+\sum_{k<i}N_k\).
Only the \(L^2\) summation (SC9) remains to check.

Write \(H^{[j]}\) for the part of \(H=1-FU\) at powers
\(2^j\le k<2^{j+1}\) of \(w,\ j\ge0\), and
\(u_j=\|H^{[j]}\|_{m_2}\). Separate \(k<d_i\) at cost
\(\xi\) for each \(i\). In each shell meeting
\([d_i,2M_i)\), partition its remaining powers into
blocks of length \(\le d_i\), apply conditional
orthonormality on each and Cauchy–Schwarz over blocks.
The cost in norm, including \(\sqrt{a_i}\), is at most
\[
        C\sqrt{a_i\,2^j/d_i}\,u_j
                    \le C_{\eta,\rho,\tau}\sqrt{2^j/M_i}\,u_j .
\]
As \(2^j<2M_i\), these last coefficients have bounded
row sums. They have bounded column sums by the geometric
increase of the \(M_i\). Two applications of Cauchy–Schwarz,
or the matrix Schur test, give
\[
            \sum_i a_i\|T_i H\|_{\nu_i}^2
                                \le C_{\eta,\rho,\tau}\xi^2.    \tag{FR4}
\]
This avoids a logarithm in the smallest weight. All
other estimates are as in (SC7)–(SC9), with the Haar
bound using \(\sum_i(A_i)_0\le3\eta\). For the supremum
of the residual, bound \(H\) by \(C_0\), \(H-T_iH\)
by \(C C_0\) and use (SC5). This proves (FR3).

The error \(b/L\) here comes from overlaps with previous
rational masks on the new conditional support. Neither
the proof nor the statement gives (SC2) for an arbitrary
prescribed small ratio such as two.
