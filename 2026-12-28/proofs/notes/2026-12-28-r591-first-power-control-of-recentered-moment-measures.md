# R591. First-power control of recentered moment measures

28 December 2026. Endpoint. Working proof in the coordinates and larger algebra of R589. We give a second application of the direction estimate there. Its weight can now be the size of a small residual measure at the observed scale. Merely repeating (AD2) with a different measure at every position and scale would be invalid.

## 1. Estimates with a moving center

Take the gap and upper bound of R590 and any finite vector measure \(U\) annihilating \(\mathcal A_D\), \(D>1\). Use the observations
\[
               V=(F^{\otimes j}\otimes U)_{0\le j\le l},
                           \qquad l\ge3 \text{ fixed}.
\]
All tensor spaces have Euclidean norms. In this note \(N\) ranges over dyadic indices, \(Q=Q_{N,B}\) for \(B\) from R589 with \(c_0=3\), and \(V_N,M_N,E_N,e_N\) refer to this \(V\) as in R590. Constants may depend on the fixed data including \(l\), independently of the dimension of \(U\).

There is a bounded Lipschitz choice \(b=b(e_N)\) on unit directions such that
\[
 \begin{split}
 |b|&\ge c &&(M_N>0,\ E_N\le c_1 M_N),\\
 |(K_N*((F-b)\otimes F^{\otimes j}\otimes U))(x)|
                 &\le C\sqrt{M_NE_N} &&(0\le j<l).               \tag{FMV1}
 \end{split}
\]
The center here and in each convolution below is held fixed at the observing \(N,x\). It is never inserted as a function of the variable of integration. Indeed, for \(E_N/M_N\) small, the proof of (CS5) gives \(V_N=(f_N^{\otimes j}\otimes U_N)_j+O(\sqrt{M_NE_N})\), \(|U_N|\ge c M_N,\ |f_N|\ge c\), without the wedge hypothesis. Take the quotient contracting block one with the adjoint of block zero divided by its squared length, with a smooth cutoff where the latter length on the sphere is small. This gives \(b=f_N+O(\sqrt{E_N/M_N})\) there, proving (FMV1). Elsewhere use \(|V_N|\le M_N\).

Fix an integer \(2\le k<l\) and put
\[
 \begin{split}
 A_b V &= W^b =
 \left(F^{\otimes j}\otimes (F-b)^{\otimes k}\otimes U\right)_{0\le j\le l-k},\\
 w_N&=A_b V_N,\qquad
 Z_N(x)=\int Q(x-y)|A_b V_{BN}(y)|\,dm(y),\qquad
                         D_N=Z_N-|w_N| .
 \end{split}
\]
Here \(A_b\) is a fixed linear combination of blocks and tensor permutations for each \(b\), with uniformly bounded coefficients and first derivatives on bounded center sets. In particular \(W^b\) annihilates the larger algebra. Then
\[
 \boxed{\qquad
       \sum_N\int D_N\,dm\le C\|U\|,\qquad
       \sum_N\int Z_N^2/M_N\,dm\le C\|U\|.
       \qquad}                                                   \tag{FMV2}
\]
We use zero ratios when the denominators vanish. The first estimate controls the angular square changes for \(W^b\) with the **first power of its own size**. The second still has the ambient weight. These statements do not imply summability of \(Z_N\).

## 2. Proof of the recentering estimate

By (FMV1) and expansion of \(k-1\) factors,
\[
                |w_N|\le C\sqrt{M_NE_N}.
\]
Also
\[
 \int Q(x-y)|V_{BN}(y)|\, |e_{BN}(y)-e_N(x)|^2\,dm(y)
                                                   =2 E_N(x).    \tag{FMV3}
\]
Writing \(A_b e_{BN}=A_b e_N+A_b(e_{BN}-e_N)\) and integrating norms shows \(Z_N\le C\sqrt{M_NE_N}\). For the first term use \(|V_N|\ge M_N/2\) to divide in the estimate on \(w_N\), and the boundedness of \(A_b\) otherwise. This proves the second estimate of (FMV2) by (AD2).

Write \(b'=b(e_{BN}(y))\) and \(d=|e_{BN}(y)-e_N(x)|\). Expand the \(k\) centered factors about \(b'\) to compare \(A_b\) and \(A_{b'}\). Terms with at least two differences cost \(C d^2|V_{BN}(y)|\) since \(b\) is Lipschitz. In the terms linear in the difference, at least one centered factor remains because \(k\ge2\). Thus
\[
 \begin{split}
    |(A_b-A_{b'})V_{BN}(y)|
       &\le C(d\,R_{BN}(y)+d^2|V_{BN}(y)|),\\
 R_J&=\sum_{i=0}^{l-1}
       |(K_J*((F-b(e_J))\otimes F^{\otimes i}\otimes U))|,\\
                    R_J^2/|V_J|&\le C E_J.                      \tag{FMV4}
 \end{split}
\]
The middle expression follows the frozen convention. For the last line use (FMV1) when \(|V_J|\ge M_J/2\) and \(R_J\le C|V_J|\) otherwise. Using (FMV3), Cauchy–Schwarz and (AD2) gives
\[
  \sum_N\iint Q(x-y)|(A_b-A_{b'})V_{BN}(y)|\,dm(y)dm(x)
                                                    \le C\|U\| . \tag{FMV5}
\]
Consequently \(\int D_N\) is bounded above by
\(\int |w_{BN}|-\int |w_N|\) plus the indicated error for this \(N\). Sum over each residue class of \(\log_2 N\) modulo \(\log_2 B\). The terminal norms are bounded by \(C\|U\|\), and each \(D_N\ge0\) by positivity and the transition identity. This proves the first part of (FMV2). The argument with \(k=1\) would leave a term \(d|V_{BN}|\) without the factor \(R_{BN}/|V_{BN}|\).

## 3. A second use of simultaneous scalarization

Let \(\mathcal L_N\) be as in R589 with \(c_0=3\). At each \(N,x\) there is a single functional \(a^b\) of norm \(\le C\) such that
\[
       |K_N*(T W^b)-a^b(T)w_N|
                        \le C\|T\|_\infty\sqrt{Z_ND_N}
                                 \qquad(T\in\mathcal L_N).      \tag{FMV6}
\]
Indeed apply (AD3) to \(W^b\) at this one point. The selection of \(b\) is allowed after fixing \(N,x\). Formula (FMV2) supplies the estimate that is uniform over these pointwise choices. For instance the sum of the integrals of the squared errors in (FMV6) divided by \(Z_N\) for any measurable choice of unit tests is at most \(C\|U\|\). The explicit kernel of (AD5) provides measurable choices of the functionals. The same estimate holds for a fixed number of such tests or components.

Since \(l-k\ge1\), on \(D_N\le c_2 Z_N,\ Z_N>0\), the block of order zero of \(w_N\) has norm at least \(c Z_N\). The row \(b_1=(a^b(F_i))_i\) has length at least \(c\), and
\[
     w_N=\big(b_1^{\otimes j}\otimes (w_N)_0\big)_j
                                      +O(\sqrt{Z_ND_N}).          \tag{FMV7}
\]
This follows by repeating the proof of (FMV1) with the new functional and (AD6). The lower bound is relative to \(Z_N\) even on sets where \(Z_N/M_N\) is arbitrarily small. No equality between the rows \(b\) and \(b_1\) has been used.

## 4. A scalar consequence at exponent \(4/3\)

Use \(U=(\mu,\nu)\) of (CS1), and \(J_N,T_N,h\) of (CS8). For \(2\le k<l\), choose the following bounded coefficients as functions of the observed vector. On the region of (FMV1) with small \(E_N/M_N\), take the column \(p=b^*/|b|^2\) in row notation. For \(w_N\) with \(D_N/Z_N\) small take \(p_1=b_1^*/|b_1|^2\), with \(b_1\) from (FMV7). The latter row can equally be taken from the block quotient defining (FMV1) applied to \(w_N\), since the perturbation is \(O(\sqrt{D_N/Z_N})\). Make both choices using smooth cutoffs on the respective spheres to keep them bounded, equal to the formula when the indicated ratios are sufficiently small. On zero vectors set the respective column to zero. Define pointwise
\[
 \begin{split}
 r&=1-Fp,\qquad
 P(F)=p\sum_{j=0}^{k-1}r^j+r^k p_1,\\
                       S_N&=(K_N*(P(F)\cdot\mu))(x) .
 \end{split}
\]
This last operation is a bounded linear combination of the first \(k+1\) blocks with the two columns held fixed inside the convolution. Then
\[
 \boxed{\qquad
   \sum_N\int
         \frac{(|T_N-S_N|-C h M_N)_+^{4/3}}{M_N^{1/3}}\,dm
                                                          \le C .\qquad} \tag{FMV8}
\]
In particular on arbitrary selected sets of total \(M_N\) mass \(L<\infty\), the sum of integrated errors is at most \(C L^{1/4}+C hL\). The single-center estimate (CS8) has \(L^{1/2}\) in place of \(L^{1/4}\) for its real scalar.

To check (FMV8), first dispose of \(E_N\ge c_1 M_N\) at total cost \(O(1)\), using \(|T_N|+|S_N|\le C M_N\) and (AD2). On the remaining region \(pb=1\) in the sense of scalar contraction, so \(r^k\) is exactly the contraction of \((F-b)^{\otimes k}\) with \((-p)^{\otimes k}\). The determinant identity gives
\[
     T_N-S_N
       =K_N*((1-FP(F))J_N\cdot\mu)+O(h M_N)
       =K_N*((1-Fp_1)J_N\cdot r^k\mu)+O(h M_N).                 \tag{FMV9}
\]
For the first equality replace \(P(F)\cdot\mu\) by \((FJ_N)P(F)\cdot\mu\) after smoothing, valid by the same delay as (CS8). The difference of the two cross products uses \(h\nu\) and minors with delay \(\le N\), estimated by (AD3). All multiplier norms here are uniform for fixed \(k\).

For the remaining term, if \(D_N\ge c_2 Z_N\), the crude bound from (FMV6) is \(C Z_N\le C'\sqrt{Z_ND_N}\). Otherwise use (FMV6) with \(J_N\) on both blocks of orders zero and one in \(W^b\). Formula (FMV7) with the block quotient gives a factor \(1-b_1 p_1=0\) in the leading term. The error is at most \(C\sqrt{Z_ND_N}\), including the case \(Z_N=0\) by (FMV6). Thus Hölder and (FMV2) bound the remaining sum by
\[
       C\left(\sum_N\int Z_N^2/M_N\right)^{1/3}
        \left(\sum_N\int D_N\right)^{2/3}.
\]
This proves (FMV8). For \(k=3\) the first term of \(P\) is exactly the fixed-anchor polynomial of (CS6).

The uniformity in the centers is important for continuing. A test is to repeat the estimate with residuals \((F-b_1)^{\otimes k_1}\otimes (F-b)^{\otimes k}\otimes U\). There is a moving first center inside the data for the second. Its replacement across a transition is controlled in first norm by (FMV5), but the possible small denominator at the second center must still be handled. Even (FMV8) by itself loses a positive power of \(L\).
