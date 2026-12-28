# R542. A fourth-power test for the amplified orthogonal complement

28 December 2026. Endpoint. Working proof. The common subspace of R540–R541 admits a singular-value test. We use it to pass through multipliers in the other coordinate. This is a one-sided conclusion. An arbitrary matrix contraction in the other variable need not satisfy the Schatten bounds used below.

## 1. The assertion

Let \(\mathcal H\) carry a pure shift \(Z\), represented as multiplication by \(t\) on \(H^2(W)\). An isometry \(V\) commutes with \(Z\), with no double commutation hypothesis. Work in the ultraproduct of such tests with moving finite auxiliary space \(E\). Use \(\mathcal V_Z(E)\) of R540 (MP3) and
\[
                      \mathcal D_Z(E)=\mathcal V_Z(E)^\perp.
\]
For any moving list of disk points indexed by an orthonormal basis of \(E\), we have
\[
     \boxed{\quad \operatorname{diag}(\beta_{b_j}(V))
                   \,\mathcal D_Z(E)\subset\mathcal D_Z(E).\quad} \tag{FP1}
\]
This applies to \(Z=M_z,V=M_w\) and the reverse on the analytic closures of regular measures. Only the forward action is asserted in (FP1).

Identify vectors of \(\mathcal H\otimes E\) with Hilbert–Schmidt matrices \(X:\bar E\to\mathcal H\) with columns the components. Write \(X_g=X P_g\) with \(P_g\) the right singular projection of \(X\) for \([\lambda_g,2\lambda_g)\), \(\lambda_g=2^g\), and \(r_g=\operatorname{rank}P_g\). For \(f\in H^2\) put \(X[f]=(f^*\otimes I_W)X\). Use the frame \(f_h\) in R541 §3. For bounded sequences in Hilbert norm the test is
\[
 X\in\mathcal D_Z(E)
 \quad\Longleftrightarrow\quad
          \sum_g\lambda_g^{-2}\sum_h
                    \|X_g[f_h]\|_{S_4}^4=o(1).                 \tag{FP2}
\]
Smallness here and below is along the ultrafilter. The condition is independent of representative, as will follow from the equivalence.

## 2. Necessity and a synthesis test

The supremum of the absolute pairing with one frame version of (MP3), with both bounds one, has square
\[
             \sup_{\substack{L_h\ge0\\\sum_h L_h\le I}}
                       \sum_h\operatorname{tr}(X[f_h]^*X[f_h]L_h).
                                                                    \tag{FP3}
\]
Indeed group the repeated labels. Their numerical coefficient maps have products with their adjoints summing to at most identity (on the conjugate space take conjugates). For fixed such maps maximize in the coefficient vectors by Hilbert duality. Conversely use square roots. Finite label sets suffice by approximation. This supremum tends to zero exactly on \(\mathcal D_Z(E)\), by the frame equivalence of R541 and the freedom to select a near extremizer in each test. Take
\[
              L_h=\sum_g(4\lambda_g^2)^{-1}
                               X_g[f_h]^*X_g[f_h].
\]
The right projections are disjoint and the frame is Parseval, so \(\sum_h L_h\le I\). The value in (FP3) is one fourth of the sum in (FP2). This proves necessity.

For sufficiency we prove a more flexible fact. Let \(Y=\sum_g Y_g\) in the same space, with finitely many terms per test, and suppose for \(p=4,4/3\)
\[
   \sum_g r_g\lambda_g^2=O(1),\qquad
   \|Y_g\|_{S_p}\le C r_g^{1/p}\lambda_g,\qquad
   \sum_g\lambda_g^{-2}\sum_h\|Y_g[f_h]\|_{S_4}^4=o(1).           \tag{FP4}
\]
Assume \(Y\) bounded in Hilbert norm. Then \(Y\in\mathcal D_Z(E)\). For a frame stack with both bounds one, first arrange orthogonality of coefficient vectors with the same label as in R541 §5. Group those vectors by length in \([a,2a)\), \(a=2^l\), count \(n_l\). The corresponding stack \(B_l\) has rank at most \(n_l\), operator norm at most \(2a\) as a matrix. Indeed before frame synthesis the distinct labels are orthogonal and repetitions use orthogonal vectors. Thus
\[
    |\operatorname{tr}(B_l^*Y_g)|\le
       C\lambda_g a\min(r_g^{3/4} n_l^{1/4},r_g^{1/4}n_l^{3/4}).
\]
The two bounds in that order are
\[
  C(r_g\lambda_g^2)^{3/4}(n_l a^2)^{1/4}(a/\lambda_g)^{1/2},
 \qquad C(r_g\lambda_g^2)^{1/4}(n_l a^2)^{3/4}(\lambda_g/a)^{1/2}.
\]
Use the second for \(l>g\), the first for \(l\le g\). By Hölder on each offset the large offsets cost a geometric tail uniformly. On a fixed offset, pair before frame synthesis. At label \(h\) the corresponding part of \(B_l\) before synthesis has \(S_{4/3}\) norm at most \(2a\, n_{lh}^{3/4}\), where \(n_{lh}\) is its count. Thus
\[
 |\operatorname{tr}(B_l^*Y_g)|\le
     2\Big(\lambda_g^{-2}\sum_h\|Y_g[f_h]\|_{S_4}^4\Big)^{1/4}
             (n_l a^2)^{3/4}(\lambda_g/a)^{1/2}.
\]
Sum on this fixed offset and use (FP4), then let the offset cutoff grow. This proves the synthesis test and also sufficiency in (FP2) on taking \(Y_g=X_g\).

## 3. Replacing the fourth-power frame test by point evaluations

Use the measure \(\Lambda\) with one atom of mass one at zero plus the circular measures \(d\,dm_1\) at radii \(e^{-1/d}\) for dyadic \(d\ge1\). Then for any finite-column \(X\)
\[
       \sum_h\|X[f_h]\|_{S_4}^4
                 \asymp\int\|X[k_a]\|_{S_4}^4\,d\Lambda(a).     \tag{FP5}
\]
In one direction use the frame synthesis expansion of \(k_a\). Between a frame scale \(d\) and evaluation scale \(D\), its coefficient bound from R541 is
\[
 C_N\sqrt{d/D}\,e^{-c d/D}
                (1+d\operatorname{dist}(\theta,\theta_j))^{-N}.
\]
The absolute row sum is at most \(C\sqrt{d/D}e^{-cd/D}\). The absolute column integral is at most \(C\sqrt{D/d}e^{-cd/D}\). The fourth-norm bound is the row bound to the power \(3/4\) times the column bound to \(1/4\), by weighted Hölder. This gives \(C(d/D)^{1/4} e^{-cd/D}\), summable in the offset. For the constant label the coefficient is \(O(D^{-1/2})\), with fourth norm \(O(D^{-1/4})\) there. Evaluation at zero is just the constant. For the reverse direction use the integral representation of each \(f_{d,j}\) in R541 §3 at the same scale. With respect to \(d\,dm_1\) the absolute kernel is bounded by \(C_N(1+d\operatorname{dist}(\theta,\theta_j))^{-N}\) by (MW5). Both sums or integrals are bounded, proving the reverse. These estimates work with any norm in the integrands.

## 4. Passing through the other isometry

For a contraction \(L\) on a Hilbert space the columnwise transformation \(x_j\mapsto\beta_{b_j}(L)x_j\) is uniformly bounded in \(S_4\) and \(S_{4/3}\), for arbitrary finite lists. Indeed dilate \(L\) to a unitary for nonnegative powers. For completeness the isometry on the space enlarged by infinitely many copies of the defect space sends \((x,d_1,d_2,\dots)\) to \((Lx,(I-L^*L)^{1/2}x,d_1,\dots)\), with the evident defect-space interpretation. Add negative copies of the isometry's wandering space to get a unitary. Polynomial approximation gives the compression for the disk functions. In a spectral representation of the unitary the transformation is multiplication of column \(j\) by \(\beta_{b_j}(t)\). Approximate by common finite spectral partitions for the finite list. This is a transposed evaluation mask as in R541 (MW4), with row repetitions inside each spectral subspace after choosing bases. Transposition and duality give the two required bounds. Compression and the original isometric inclusion cost one.

In the shift representation \(V\) is an analytic multiplier with contractive symbol \(L(a)\), by commutation with \(Z\) and restriction of \(V^*\) to each kernel eigenspace. For each \(X_g\) form \(Y_g\) by the columnwise action in (FP1). The global Schatten estimates in (FP4) follow from the preceding paragraph. Moreover the normalized evaluations of \(Y_g\) are obtained from \(X_g[k_a]\) by the same action for \(L(a)\). Hence (FP5) and (FP2) give the last estimate of (FP4). The total is bounded because the original diagonal action is isometric. The synthesis test proves (FP1).

## 5. What this gives on the singular space

Write \(D_Z=P_{\mathcal D_Z(E)}\). Then \(D_Z T=D_Z T D_Z\) for adjoints \(T\) of the factors of (FP1) and of R541, including numerical unitaries. For the bidisk singular spaces put the equivalent norm \(\|x\|_Z=\|D_Z x\|\) on \(K(E)\); (MP4) gives \(\|x\|/s\le\|x\|_Z\le\|x\|\). In this norm every diagonal \(z\)-factor is unitary, and every diagonal \(w\)-factor is a contraction. A pure \(w\)-word has inverse norm at most \(s^2\) here by (MW2) and the two norm comparisons. In the original norm pure words in either one variable have inverse bound \(s\).

For alternating words, (FP1) does not give reduction by the other variable. For instance with \(Z=M_t\) on ordinary Hardy space and \(V=Z^N\) for \(N\to\infty\), the constant belongs to \(\mathcal V_Z\) and \(t^N\) belongs to \(\mathcal D_Z\) in the scalar ultraproduct by (MP3), since \(\sup_a\sqrt{1-|a|^2}|a|^N\to0\). Thus \(V^*\) does not preserve \(\mathcal D_Z\) in general. The next question is whether another projection, which removes the remaining defects inside \(\mathcal D_Z\), still has a uniform lower bound on the image of the singular space. This question is open here.
