# R543. Ordered analytic separation by diagonal disk functions

28 December 2026. Endpoint. Working proof. We give a second proof of the separation behind R540. This time the analytic matrix is uniformly approximable in operator norm by sums of bounded-length products of diagonal disk automorphisms and constant matrices. This guarantees compatibility with (FP1) in the other variable. The proof includes the summed error estimate. Merely making the error small on individual kernels would not justify this passage.

## 1. Statement

Fix an accuracy \(\epsilon>0\). Use (MP5) of R540 with any fixed grid constant \(A\), one shift with coefficient space \(W\), and any finite auxiliary spaces. The index \(i\) runs over distinct points, and \(U_i:E_i\to E\) have \(\sum_i U_i U_i^*\le I\). With deletion of total coefficient energy at most \(\epsilon^2\), we can partition the remaining labels into clusters of uniformly bounded size and find an analytic disk algebra contraction \(L:E'\to E\), with \(E'=\bigoplus_c E\) and copies \(I_c:E\to E'\), such that for the retained sums
\[
  v=\sum_i k_{a_i} U_i v_i,\qquad
  v'=\sum_i k_{a_i} I_{c(i)} U_i v_i,\qquad \sum_i\|v_i\|^2\le1 ,
\]
where \(I_W\) is implicit,
\[
       |\|v'\|^2-\|v\|^2|\le\epsilon^2,\qquad
       \|M_L^* v-v'\|+\|M_L v'-v\|\le\epsilon .               \tag{OS1}
\]
The deletion can use the \(v_i\). After it and the partition are fixed (OS1) works for all remaining coefficients as above. At every further tolerance \(e>0\), \(L\) is approximable to \(e\) uniformly by sums of products of numerical matrices and diagonal disk automorphisms. The count of summands, lengths and bounds on numerical factors depend only on \(\epsilon,A,e\), allowing arbitrary finite auxiliary dimensions. No interpolation assumption on the points is made.

## 2. Scales, clusters and disk functions

Take a large integer \(N\), to tend to infinity at fixed \(\epsilon,A\). In the deletion scheme of R540 §2 use strip gaps \(100N\) in a period \(H=\lceil C_\epsilon N\rceil\), and angular gaps \(2^{12N}2^{-l_0}\) in each remaining run starting at strip \(l_0\). Use arcs of length comparable to \(C_\epsilon 2^{12N}2^{-l_0}\) or the full circle as in that proof. Here \(C_\epsilon\) is sufficiently large to make the discarded energy at most \(\epsilon^2\). The weight arguments of R540 show that (MP6) holds with right side \(o_N(1)\), independently of the coefficients. The cardinality of each cluster is bounded in terms of \(N,\epsilon,A\). Order clusters **finer runs first**, arbitrarily within a run. Write \(c(i)\) for the cluster of \(i\). Use
\[
 \tau=2^{-N},\quad M=2^{2N},\quad r_i=\min(1,2^{6N}2^{-l_i}),
 \quad p_i(t)=\frac{r_i}{1-(1-r_i)e^{-i\arg a_i}t},
 \qquad d_i(t)=\tau+M(1-p_i(t)),
\]
where \(2^{-l_i-1}<1-|a_i|\le2^{-l_i}\). Use any angle at zero. Then
\[
 \Re d_i\ge\tau,\quad |d_i|\le \tau+2M,\quad |d_i(a_i)|\le2\tau,\quad
         \Re d_j(a_i)\ge M/2\quad(c(j)<c(i)).                  \tag{OS2}
\]
Indeed at its own point \(1-p_i\) is at most \(2^{-6N}\). In an earlier run the numerator \(r_j\) is at most \(2^{6N-100N}2^{-l_i}\). For earlier clusters in the same run the angular gap controls the denominator, since the angular gap is at least \(2^{12N}2^{-l_0}\) and \(r_j\le2^{6N}2^{-l_0}\). Such clusters only occur when the circle was actually split, so the radii in that case are close to one.

## 3. The analytic contraction

Put \(J=\bigoplus_i E_i,\ U=[U_i]:J\to E,\ Q=[I_{c(i)}U_i]:J\to E'\). Both are contractions. Write \(U_c\) for the block row of a cluster. In cluster blocks let \(\Delta\) be the lower triangle of \(U^*U\), **including the entire block diagonal**, so
\[
              \Delta+\Delta^*=U^*U+Q^*Q .
\]
No bound on \(\|\Delta\|\) is used. With \(D(t)=\operatorname{diag}(d_i(t) I_{E_i})\) define
\[
                 L(t)=U(\Delta^*+D(t))^{-1}Q^*.                \tag{OS3}
\]
For \(y=(\Delta+D(t)^*)^{-1}U^* x\) the identity
\[
        \|x-Uy\|^2+\|Qy\|^2+2\sum_i\Re d_i(t)\|y_i\|^2=\|x\|^2
                                                                    \tag{OS4}
\]
proves contractivity. The inverse in (OS3) has norm at most \(1/\tau\) by accretivity, including on the boundary. To check the asserted approximation of \(L\), take \(c>0\) large enough that \(\|D-cI\|_\infty/c<1\) uniformly, for example \(c=2(\tau+2M)^2/\tau\) by (OS2). Expand around the numerical inverse \((\Delta^*+cI)^{-1}\), of norm at most \(1/c\), by the geometric series. The scalar \(p_i\) is a bounded linear combination of a constant and a disk automorphism with uniformly bounded coefficients, by multiplying out its denominator. Thus the truncations have the required form, with accuracy bounds independent of dimensions.

At \(t=a_i,\ x=U_i e,\ \|e\|\le1\), earlier clusters have \(\|y_{<c(i)}\|\le M^{-1/2}\) by (OS2)–(OS4), and \(\|y\|\le(2\tau)^{-1/2}\). The \(i\)-th row of the equation gives
\[
 U_i^*(x-U_{c(i)}y_{c(i)})
       =U_i^*U_{<c(i)}y_{<c(i)}+\overline{d_i(a_i)}\,y_i .
\]
Consequently \(\Re\langle x,U_{c(i)}y_{c(i)}\rangle\ge
\|x\|^2-C(M^{-1/2}+\sqrt\tau)\). As \(\|Qy\|\le\|x\|\), this gives
\[
                 \|L(a_i)^* U_i-I_{c(i)}U_i\|\le C2^{-N/4}.     \tag{OS5}
\]

## 4. The sum over all scales

At one strip the kernel synthesis inequality
\[
     \left\|\sum_{l_i=l} k_{a_i} x_i\right\|^2
                                \le C_A\sum_{l_i=l}\|x_i\|^2
\]
holds with any Hilbert coefficients. Indeed the disks of radius \(2^{-l-3}\) about the points have bounded overlap depending on \(A\). Use submean for the normalized evaluations, integrate over a shell of thickness \(O(2^{-l})\), and use the radial Hardy norm. By (OS5) and the kernel formula for adjoints, denoting by \(v_n,v'_n\) the contributions from one retained run \(n\),
\[
          \sum_n\|M_L^* v_n-v'_n\|^2\le C_A H 2^{-N/2}.         \tag{OS6}
\]
A direct sum of norms over the runs would lose their number. We give the additional estimate.

At each gap between successive runs cut the nonnegative Fourier indices at scale \(J=2^l\) with \(l\) at the middle of the gap rounded down. Use a fixed real smooth low cutoff \(P_J\) with values \(\phi(k/J)\), equal to one below \(J\), zero above \(2J\), between zero and one, nonincreasing. Use all intervening gaps even if some retained runs are empty. Take the differences of consecutive cutoffs, including the bottom and top end pieces, to get a nonnegative partition \(\Pi_n\) indexed by runs. Only finitely many cuts are needed at each test, and \(\tfrac12 I\le\sum_n\Pi_n^2\le I\) since at most two entries overlap. Use only the runs intersecting the strip range after deletion, extending the end cutoffs to cover all frequencies.

For the kernel in its own run the squared mass beyond the upper transition and below the lower one, including both transition regions, is \(O(2^{-45N})\) by the geometric coefficients. Indeed low frequencies through \(2J\) cost at most \(C J2^{-l_i}\), and the tail above \(J\) costs at most \(\exp(-cJ2^{-l_i})\) when \(J\) is the upper cut. Using contractivity of \(U,Q\) after applying scalar cutoffs to the input slots, we have
\[
       \sum_n(\|\Pi_n v-v_n\|^2+\|\Pi_n v'-v'_n\|^2)
                                                   \le C2^{-45N}.
\]
We claim
\[
  \sum_n\|[\Pi_n,M_L^*] f\|^2=o_N(1)\|f\|^2                     \tag{OS7}
\]
uniformly, with the cutoffs on the appropriate spaces. For a scalar gate,
\[
       \|[P_J,M_{p_i}]\|_{S_2}^2\le C\min(Jr_i,(Jr_i)^{-1}).
\]
In fact the sum of squares of the cutoff differences for offset \(k>0\) is at most \(C\min(k^2/J,J)\). Multiply by \(r_i^2(1-r_i)^{2k}\) and sum. A gate with \(r_i=1\) commutes. For any other gate the distance in dyadic levels of \(1/r_i\) from every middle cut is at least \(43N\) for large \(N\). Hence the sum of these bounds over the cuts is at most \(C2^{-43N}\) per gate, also for adjoints. Taking the diagonal sum gives squared commutator bounds at most \(C M^2 2^{-43N}\|f\|^2\) summed over \(J\) for \(M_D^*\). The commutator formula for an inverse in (OS3) costs at most \(\tau^{-4}\) in this squared estimate, because the inverse acting first on the input is common to all cuts. Numerical matrices commute with all cutoffs. Taking differences proves (OS7).

By (OS6)–(OS7) and the partition lower bound, \(\|M_L^*v-v'\|=o_N(1)\). The off-cluster estimate in R540 §3 gives the squared norm comparison in (OS1) with error \(o_N(1)\). Finally expand \(\|M_L v'-v\|^2\) using contractivity and the preceding pairing bound. This proves (OS1) upon choosing \(N\) sufficiently large.

## 5. Remaining issue

By R542 (FP1), multiplication by each approximant preserves the orthogonal complement for the other coordinate, as does multiplication by \(L\) by norm closure. The same holds for appropriately sized rectangular maps by extending with zeros and using numerical coordinate maps. This property by itself does not give a kernel model for the new compressed adjoint. The proof of (OS6) used actual disk kernel vectors and (OS7) used Fourier cutoffs in the original shift. To repeat the estimate there one must justify either a replacement of these two estimates or a transfer of the model to the compression. The alternating matrix word bound remains open.
