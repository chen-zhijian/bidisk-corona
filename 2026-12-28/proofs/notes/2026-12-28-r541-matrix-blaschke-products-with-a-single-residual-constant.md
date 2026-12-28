# R541. Matrix Blaschke products with a single residual constant

28 December 2026. Endpoint. Working proof. Use the setting and notation of R540 throughout. We prove that the subspace \(\mathcal V(E)\) reduces arbitrary moving diagonal disk automorphisms, allowing arbitrary changing numerical bases. This gives a product bound independent of the length in the order of limits below.

## 1. Consequence for singular spaces

Take fixed finite \(k\) and at each test let \(B\) be a word of \(k\) diagonal matrices \(\operatorname{diag}(\beta_{b_j})\) in the shift variable interspersed with arbitrary constant unitaries on \(E\). Dimensions and points can vary without bound. Under (MP1),
\[
        \|T_B x\|\ge (1-b^2)^{1/2}\|x\|,\qquad x\in K(E).         \tag{MW1}
\]
Indeed \(\mathcal V(E)\) reduces the numerical unitaries by definition. For each diagonal factor the kernel of its adjoint is contained in \(\mathcal V(E)\), and multiplication is isometric. Once reduction is proved, it follows that each factor acts unitarily on \(\mathcal V(E)^\perp\). Thus (MW1) follows from (MP4).

For R540 (MP2) the lower bound is \(1/s\), even when \(s>1\). In that case the restriction on \(K(E)\) is onto as well. For a single diagonal factor, use R366 (DAG1) with \(P=1\), separately in each coordinate, to obtain a uniformly bounded diagonal multiplier of algebra entries \(H\) with \(T_H T_B=I\) on \(K(E)\). The adjoints commute for this factor and \(T_H\) preserves the singular space by commutation with the constraint. Hence each factor is invertible on the singular space, and
\[
        \boxed{\ \|(T_B|_{K(E)})^{-1}\|\le s.\ }                 \tag{MW2}
\]
For the proof of reduction we use two estimates, one on matrices and one on the disk.

## 2. A matrix estimate

Use Schatten norms \(\|\cdot\|_{S_p}\) and entrywise multiplication \(\odot\). Suppose \(m_{ji}\) acts as a Schur multiplier of norm at most \(A\ge1\) on \(S_{4/3}\), also true for its conjugate. For every numerical contraction \(U\) and \(0<\eta<1\) there is a numerical matrix \(R\) such that
\[
  \|R\|\le C A^4\eta^{-3},\qquad
  \max_i\|(m\odot U-R)e_i\|_2\le\eta .                           \tag{MW3}
\]
To see this, let \(X\) be any test matrix. Group its nonzero columns by length in \([a,2a)\), with \(a=2^h\), projection \(E_h\), count \(n_h\). Group its positive singular values in \([\lambda,2\lambda)\), \(\lambda=2^g\), left projection \(P_g\), rank \(r_g\). The block \(Y=P_g X E_h\) has rank at most \(r_g\) and \(\|Y\|_{S_2}\le2\sqrt{n_h}\min(a,\lambda)\). After Schur multiplication its rank is at most \(n_h\). Therefore
\[
\begin{split}
 \|m\odot Y\|_{S_1}
 &\le n_h^{1/4} A r_g^{1/4}\|Y\|_{S_2}\\
 &\le 2A(n_h a)^{3/4}(r_g\lambda)^{1/4}
               (a/\lambda)^{1/4}\min(1,\lambda/a).
\end{split}
\]
For each \(h-g\) sum by Hölder, then sum the geometric factors over all differences. This gives
\[
  \|m\odot X\|_{S_1}\le C A
    \left(\sum_i\|Xe_i\|\right)^{3/4}\|X\|_{S_1}^{1/4}
  \le \eta\sum_i\|Xe_i\|+ C' A^4\eta^{-3}\|X\|_{S_1}.
\]
Apply the estimate with the conjugate mask to the trace pairing with \(U\). Separation from the sum of the two norm balls in (MW3) proves (MW3).

We use this for masks of the form
\[
             m_{ji}=\int_{\mathbb T} g_j(t)\,d\mu_i(t),           \tag{MW4}
\]
where \(\|\mu_i\|_{\rm TV}\le1\) and \(\|g_j\|_\infty+\operatorname{Var}(g_j)\le A_0\) on the circle. The multiplier bound is \(C A_0\) independently of both index sets, with repetitions allowed. First take point evaluations in the columns. With angles cut at zero, a continuous function of bounded variation is its initial constant plus the integral of threshold indicators against its derivative measure. Independent choices of thresholds in the rows express the mask as an average of masks of nested column supports, with bounded row multipliers. A mask of nested column supports is bounded by \(\sqrt2\) on \(S_4\). In fact if \(Y\) is \(X\) so masked, each entry of \(Y^*Y\) equals the corresponding entry of \(Y^*X\) or \(X^*Y\) according to the smaller support. Thus
\[
        \|Y\|_{S_4}^4\le2\|Y^*X\|_{S_2}^2
                    \le2\|Y\|_{S_4}^2\|X\|_{S_4}^2 .
\]
Duality gives \(S_{4/3}\). Independent point choices and phases in the columns give (MW4) for complex measures. Continuous \(g_j\) suffice here.

## 3. Smooth frequency bands

Here are details of a Parseval frame \((f_h)\) for disk Hardy space. Include \(1\) as a separate low label. For \(d=1,2,4,\ldots\), take real smooth \(\chi\) compactly supported in \((1/2,2)\) with \(\sum_d \chi(n/d)^2=1\) at positive integers \(n\). For example normalize a smooth bump positive on \([2^{-1/2},2^{1/2}]\) by the square root of its full dyadic sum of squares. For \(0\le j<8d\) put
\[
   f_{d,j}(t)=(8d)^{-1/2}\sum_n\chi(n/d)e^{-in\theta_j}t^n ,
            \qquad\theta_j=2\pi j/(8d).
\]
Finite Fourier orthogonality gives the Parseval assertion, in particular the synthesis map is a contraction. Write \(h=(d,j)\). For \(r=1\) and \(r=e^{1/d}\),
\[
     |f_h(r e^{i\theta})|\le C_N\sqrt d
           (1+d\operatorname{dist}(\theta,\theta_j))^{-N}.       \tag{MW5}
\]
This follows by \(N\) finite differences of the coefficients, whose absolute sum after differencing is \(O_N(d^{1/2-N})\).

In (MP3) the closed span is unchanged on replacing kernels by these frame vectors. For one direction, with \(u=1-|a|\), the absolute frame coefficient of \(k_a\) has bound
\[
       C_N\sqrt{du}\,e^{-cdu}
         (1+d\operatorname{dist}(\arg a,\theta_j))^{-N}.
\]
For \(|a|\ge1/2\) this follows as in (MW5), absorbing powers of \(1+du\) in the exponential. For \(|a|<1/2\) use geometric decay on the band to absorb the angular factor. Thus the sum of absolute coefficients over all bands and angles is uniformly bounded. Conversely with \(r=e^{-1/d}\),
\[
       f_h(t)=\int f_h(e^{i\theta}/r)
                k_{r e^{i\theta}}(t)\,\frac{dm_1(\theta)}{\sqrt{1-r^2}},
\]
where \(m_1\) is Haar probability. The coefficient measure has uniformly bounded variation by (MW5). Approximate by finite sums in Hardy norm with the same bound up to an arbitrarily small addition. The low label is \(k_0\). For clarity, a replacement \(\sum_l c_{il}g_{il}\) with \(\sum_l |c_{il}|\le C\) in each input slot is permitted in (MP3). Use separate slots \((i,l)\), putting \(\sqrt{|c_{il}|}\) on the vectors and the other square root and phase on the numerical map back to slot \(i\). Both bounds grow by at most \(\sqrt C\). Approximation errors are measured before \(U\), in squared sum.

## 4. Matrices of the elementary disk actions

Let \(A_b=M_{\beta_b}\) or \(M_{\beta_b}^*\). In the Parseval frame its analysis times operator times synthesis matrix is
\[
          m_b(h',h)=f_{h'}^* A_b f_h .
\]
Uniformly in \(b\), this matrix is approximable in operator norm to any positive accuracy by keeping a fixed set of pairs \((h',h)\) with bounded incidence at both ends. We verify the two tails separately.

* For frequency bands of scales \(d,d'\) differing by a factor at least eight, put \(D=\max(d,d')\), \(d_*=\min(d,d')\). The monomial entries between them are bounded by \(C/D\), since nonconstant coefficients of \(\beta_b\) have moduli \((1-|b|^2)|b|^{n-1}\) at degree \(n\) and here \(n\ge D/4\). Zero entries cause no problem. The block norm is at most \(C\sqrt{d_*/D}\) by Hilbert–Schmidt, also after frame analysis and synthesis on those bands. Include the constant as an extra scale-one band. Sum over the large scale offsets, taking a supremum at each offset.
* For a fixed remaining scale offset, (MW5) on the circle and \(|\beta_b|=1\) bound entries by \(C_N(1+d_*\operatorname{dist}(\theta_j,\theta_{j'}))^{-N}\), with constants allowed to depend on the offset. The bound follows by splitting the circle according to which center is farther. For the adjoint interchange the labels. The tails of row and column sums tend uniformly to zero on deleting pairs at bounded angular distance in these units and estimating the rest. Low-label pairs at the retained offsets are finite in number. This proves the assertion by the Schur test.

The retained pairs are a bounded union of partial matchings, by greedy coloring of a graph of bounded degree. For one matching write \(h'=\pi(h)\). The entries \(m_{b_j}(\pi(h),h)\), with the row \(j\) now an auxiliary coordinate, are of the form (MW4), using \(\beta_{b_j}\) or its conjugate and densities \(\bar f_{\pi(h)}f_h\). The variation is \(2\pi\), and the total variations of the column measures are at most one.

## 5. Reduction

Use a stack (MP3) with frame vectors \(f_{h(i)}\). Within each group of identical labels, a unitary change on the input slots absorbed into \(U\) makes the vectors \(w_i\) orthogonal within that group, by diagonalizing their Gram matrix. Apply the diagonal action \(A_{b_j}\) on output coordinate \(j\). The input is the synthesis of the frame coefficients obtained by putting \(U_{ji}w_i\) at \((j,h(i))\) and summing repetitions. Their squared norm sum is at most one. The finite-incidence replacement of §4, used separately for each \(j\), makes arbitrarily small error in the output by contractive synthesis and uniformity.

On each matching restrict to the participating input labels. The output is the synthesis at labels \(\pi(h(i))\) with numerical matrix
\[
                   m_{b_j}(\pi(h(i)),h(i))\,U_{ji}.
\]
Replace that matrix by \(R\) of (MW3). The error before synthesis has squared norm at most
\[
               \sum_i\|w_i\|^2\|((m\odot U)-R)e_i\|^2\le\eta^2
\]
because the matching is injective and equal-label vectors are orthogonal. The new output is in \(\mathcal V(E)\) in the ultraproduct, with a bound allowed to depend on \(\eta\). There are a fixed finite number of matchings at each chosen accuracy. Let \(\eta\) tend to zero first, then improve the incidence approximation. This proves invariance for both actions, hence reduction and (MW1)–(MW2).

## 6. Scope

The proof gives the same subspace for any fixed number of factors. It does not place a moving word of unbounded length in the conclusion. For example if \(x\) is a unit singular vector with most of its Hardy coefficients below a moving \(N\), \(T_{z^N}x\) can be arbitrarily small. The constraint for the next step is to extract an estimate at fixed accuracy before choosing a growing word, or to use the common reducing subspace to obtain one similarity for a larger class of operators. No conclusion on \(s=1\), strictness, or the full problem follows just by allowing every fixed word.
