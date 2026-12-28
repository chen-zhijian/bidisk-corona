# R306. Separated Fourier rectangles for the singular tests

27 December 2026, endpoint. Conditional working proof under \(S_z(m,\delta)\le1\) and failure at that same pair. This is a frequency version of the change of test in [R228](2026-12-26-dyadic-rectangles-before-and-after-each-label.md). Its compression and its orders differ from [R302](2026-12-27-r302-ordered-conditional-samples-on-alternating-trees.md). The two variables in one sample need not have Haar marginals. We give the argument directly with [P01 (11), (16)](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex).

## 1. Statement

Let \(F\) be a sequence of algebra rows with \(\delta\le |F|\le1\) on the **closed bidisk** and let \(\mu\) be probabilities with trigonometric polynomial densities and
\[
  d=\sup_{\|G\|_\infty\le1}\left|\int FG\,d\mu\right|\to0
                                                           \tag{SFR1}
\]
for algebra columns. Under failure such examples exist by norming an inverse as in [R190 §4](2026-12-26-fourier-mass-on-algebraic-curves.md) and smoothing, or by (19) of P01. Keep each parent unchanged. For any **fixed** \(k\ge2\) there are finite positive measures \(\sigma_{ij}\), \(1\le i,j\le k\), summing to a probability \(\sigma\), and integers
\[
  0=L_1<D_1<L_2<D_2<\cdots<L_k<D_k,\qquad
              D_i/L_{i+1}=o(1)\quad (i<k),                       \tag{SFR2}
\]
and independently chosen \(L'_j,D'_j\) for \(w\), with the following properties.

* The density of \(\sigma_{ij}\) is a nonnegative trigonometric polynomial with degrees at most \((D_i,D'_j)\). Masses \(p_{ij}\) have each row sum and each column sum \(1/k+o(1)\). The joint table is not specified.
* We have
\[
 \sup_{\|g\|_\infty\le1,\ g\in A}\left|\int g\,d(\sigma-\mu)\right|=o(1),
 \qquad
 \sup_{\substack{\|G\|_\infty\le1\\ z^{L_i}w^{L'_j}G\in A^m}}
                    \left|\int FG\,d\sigma_{ij}\right|=o(1).     \tag{SFR3}
\]
  The shifts are simultaneous. There are measurable labels recovering the cell from its physical sample with total error probability \(o(1)\). The labels can be tested by bounded algebra functions close to real indicators in second mean.
* With a probability \(\Lambda\ge(1-o(1))\sigma\) and \(\|\Lambda-\sigma\|_{\rm TV}=o(1)\) we have
\[
 \sup_{\substack{\|G\|_{L^2(\Lambda)}\le1\\ z^{L_i}w^{L'_j}G\in A^m}}
                   \left|\int FG\,d\sigma_{ij}\right|=o(1).      \tag{SFR4}
\]
  Here \(\Lambda\) is common to the cells. It may have additional frequencies. This extra measure in the budget is important.

All statements hold along one sequence with \(k\to\infty\) sufficiently slowly, even with the errors in the fixed-grid assertions multiplied by any prescribed finite function of \(k\). In particular the sum of the errors over all cells tends to zero with that choice. There is no rate relative to the degrees.

## 2. Global thresholds on the original law

In one coordinate choose for each \(n\ge1\) analytic masks
\[
  q_n\in z^{B n} A,\qquad z^n(1-q_n)=FJ_n,\qquad
  \sup_n\operatorname{dist}(q_n,[0,1])+d\sup_n\|J_n\|_\infty=o(1),
                   \qquad B\to\infty .                           \tag{SFR5}
\]
The distance is uniform on the torus. For each fixed integer \(B\) and designated accuracy use first the polynomial of (16), then (11) with \(D=(B+1)n\) and sufficiently small slack. Apply the polynomial to the residual after removing \(z^n\), factoring \(1-h(v)\) by \(1-v\). This uses costs depending on the two fixed parameters, uniformly in \(n,F\). Take the parameters slowly since \(d\to0\). Use the same parameters in either direction. Set \(q_0=1\).

For \(n\le Bm,\ m,n\ge1\), the product \(q_m(1-q_n)\) is a row pairing with a column of norm at most \(2\sup\|J_n\|_\infty\), by cancellation. It is within \(o(1)\) of the real segment. Thus
\[
          \int|q_m(1-q_n)|\,d\mu=o(1)                           \tag{SFR6}
\]
uniformly over these indices. The diagonal case proves that \(q_n\) is within \(o(1)\) in second norm of the indicator \(H_n=\mathbf1_{\Re q_n>1/2}\). For example first project onto the real segment and use \(\min(t,1-t)\le2t(1-t)\). The indicators are decreasing up to \(o(1)\) in mass, with symmetric difference of mass \(o(1)\) for indices within factor \(B\). Also \(H_1=1\) up to \(o(1)\) in mass. Indeed one may construct a comparison \(q_*\in zA\) with \(1-q_*=FJ_*\), the same range and slow budget properties by (11) at \(n=0\). It is close to one in first mean by (SFR1), and \(q_*(1-q_1)\) has vanishing first mean as above. Finally for \(Bn\) larger than the first degree of the density, \(\int q_n\,d\mu=0\), so \(\int H_n\,d\mu=o(1)\). Both extreme assertions have symmetric versions.

For each \(i<k\) let \(N_i\) be the first positive integer for which \(\mu(H_{N_i})\le1-i/k\). Then \(\mu(H_{N_i})=1-i/k+o(1)\) by the adjacent-index estimate. The ratios \(N_{i+1}/N_i\) exceed \(B\) eventually. Choose \(L_{i+1}=\lfloor\sqrt B\rfloor N_i\) and \(D_i=\lceil B^{1/4}\rceil N_i\). At the last upper endpoint take any \(N_k>L_k\) with \(B N_k\) above the degree, and define \(D_k\) in the same way. Use primes for the other coordinate. Let \(I_i\) indicate the first index where \(H_{N_i}\) is zero, with the last bin taking the remainder. Then
\[
          I_i=q_{L_i}(1-q_{N_i})+o_{L^2(\mu)}(1).               \tag{SFR7}
\]
This follows from the finitely many nesting and comparison estimates, with \(L_1=0\). In particular \(I_i q_{N_i}=o_{L^2}(1)\), \(I_i(1-q_{L_i})=o_{L^2}(1)\). Each product \(I_i I'_j\) is approximated in second mean by the product \(A_{ij}\) of the two analytic right sides, bounded in uniform norm and within uniform \(o(1)\) of \([0,1]\). Define \(\nu_{ij}=I_i I'_j\mu\). Its mass table satisfies the required marginal bounds.

## 3. Smoothing without losing the negative shifts

Write \(\mathcal B_{ij}=z^{-L_i}w^{-L'_j} A\) with the uniform norm on the torus. The notation records the allowed negative powers. First the shifted row pairing in (SFR3) holds for \(\nu_{ij}\). Replace its weight by
\(A_{ij}q_{L_i}q'_{L'_j}\) in first mean. The two high factors cancel all the allowed negative powers and (SFR1) applies. Moreover
\[
 \sup_{\substack{g\in\mathcal B_{ij},\ \|g\|_\infty\le1\\
                \text{all first indices of }g\ \ge N_i}}
               \left|\int g\,d\nu_{ij}\right|=o(1),              \tag{SFR8}
\]
and likewise in the other coordinate. In this case replace the weight by
\(A_{ij}q'_{L'_j}(1-q_{N_i})\), use \(z^{N_i}(1-q_{N_i})=FJ_{N_i}\), and apply (SFR1). The cost is at most a fixed multiple of \(d\sup_n\|J_n\|_\infty\) plus a vanishing error. The Fourier support divisibility assertions follow by uniform polynomial approximation or Fejér means after shifting.

Let \(T_D\) be positive Fejér averaging of degree \(D\) in the first variable. Uniformly on the unit ball of \(\mathcal B_{ij}\),
\[
              \left|\int (I-T_{D_i})g\,d\nu_{ij}\right|=o(1).
\]
Indeed split \(g\) by a smooth cutoff equal to one through absolute frequency \(N_i\) and zero from \(2N_i\), with bounded convolution norm. The high part and its Fejér average satisfy (SFR8), since \(L_i<N_i\). For the low part the uniform error tends to zero by the circle Bernstein inequality and \(D_i/N_i\to\infty\). Explicitly split the Fejér integral at angular distance \((D_i N_i)^{-1/2}\), bounding translation on the inside by \(C\sqrt{N_i/D_i}\) and the kernel mass outside by that same order. The other variable is just a parameter. Now use the analogous proof in \(w\) and the contraction of Fejér averaging on the shifted spaces. With
\[
        \sigma_{ij}=T_{D_i}T'_{D'_j}\nu_{ij}
\]
we obtain the stronger comparison
\[
  \sup_{g\in\mathcal B_{ij},\,\|g\|_\infty\le1}
       \left|\int g\,d(\sigma_{ij}-\nu_{ij})\right|=o(1).         \tag{SFR9}
\]
Apply this to \(FG\) and to analytic tests to obtain (SFR3). Positivity and degree bounds are immediate. For every \(a,b\), the analytic function \(A_{ab}\) has second mean distance \(o(1)\) from the scalar \(\mathbf1_{(a,b)=(i,j)}\) on \(\sigma_{ij}\). Apply (SFR9) to the **square** of the difference and use the uniform imaginary-part bound. Maximizing the real parts with fixed tie breaking recovers a cell as asserted. No variation comparison between \(\nu_{ij}\) and \(\sigma_{ij}\) is needed.

For (SFR4), use Hahn–Banach on the shifted column subspace for each pairing, and represent it on continuous columns by a vector measure of variation at most the corresponding error \(e_{ij}\) of (SFR3). Add the variations to \(\sigma\) and normalize by \(1+\sum e_{ij}\) to form \(\Lambda\). Cauchy–Schwarz gives the bound \(\sqrt{e_{ij}(1+\sum e_{ab})}\). This also proves the diagonal assertion by fixing each grid and all required tolerances before taking the sequence index sufficiently large.

## 4. Balanced powers on independent pairs

On \(h\) independent pairs use Laurent polynomials in \((z_l,w_l)_{1\le l\le h}\) whose monomials satisfy
\[
                \sum_l a_l\ge0,\qquad\sum_l b_l\ge0              \tag{SFR10}
\]
for the respective powers. There is no bound on any degree in absolute value. Thus one can use arbitrary continuous functions of the phase ratios, together with analytic functions of the first pair. For fixed \(h\), consider the unnormalized joint measure corresponding to the first sample having **strictly larger bin indices in both axes** than every other sample,
\[
      \Theta=\sum_{i,j}\sigma_{ij}\otimes
               \left(\sum_{a<i,\, b<j}\sigma_{ab}\right)^{\otimes(h-1)}.
\]
For \(h=1\) use \(\Theta=\sigma\). We have
\[
  \sup_{\|G\|_{L^2(\Lambda^{\otimes h})}\le1}
                  \left|\int F(z_1,w_1)G\,d\Theta\right|=o(1)    \tag{SFR11}
\]
over columns with (SFR10) and their analytic-in-the-common-rotations closure in this second norm.

Indeed integrate the last \(h-1\) pairs first in each summand. Each surviving power there in \(z_l\) is at most \(D_{i-1}\), in \(w_l\) at most \(D'_{j-1}\), **regardless of the sign or size in the other coordinate**. Hence the first pair has powers at least \(-(h-1)D_{i-1},-(h-1)D'_{j-1}\), which are allowed in (SFR4) by (SFR2). Empty inner sums cost nothing for \(h>1\). The second norm in \(\Lambda\) after integration is at most \((1+o(1))^{(h-1)/2}\) by Cauchy–Schwarz and domination. Apply (SFR4) and sum over the fixed cells, or use the slow diagonal. Density proves the closure assertion, since \(\Theta\le\sigma^{\otimes h}\). This proof also permits the two sums in (SFR10) to use different subsets containing the first pair. In each axis compare only with the indices of those other pairs in its sum. Extra constraints on other variables can be discarded. Fixed positive coefficients on the included powers are allowed by the same calculation with fixed ratios.

Equivalently for a fixed finite graph take **independent pairs on edges**, allow constraints on summed powers incident to each vertex, and impose only the comparisons at the two ends of a specified edge carrying the row. Cycles and parallel edges are permitted. These are independent samples with a shared phase action, not the shared physical variables of R302. To read (SFR11) as a labeled event on \(\Lambda^{\otimes h}\), use the recovered labels in §3. The corresponding restricted measure differs from \(\Theta\) in variation by \(o(1)\), and both have bounded densities relative to \(\Lambda^{\otimes h}\). Thus the difference costs \(o(1)\) in the asserted second-norm test. None of the comparisons concerns the original unmodified product law.

## 5. Remaining issue

For two parallel edges, dominance of the first in **both** indices can have vanishing probability for an oppositely ordered mass table. For separate arms, using disjoint extra pairs in the two sums, the conditional probability is the product of the corresponding marginal probabilities raised to the arm counts. For one extra on each arm the limiting mean is at least \(1/6\) as \(k\to\infty\), since for uniform \(U,V\) one has \(\mathbb E UV\ge1/6\) by \(\mathbb E(U+V-1)^2\ge0\). Here one can spread each bin uniformly over its interval after correcting vanishing marginal discrepancies, or apply the same square inequality to the lower bin endpoints and use their first two moments. This lower bound does not by itself contradict (SFR11).

A next test is to exploit the arbitrary dependence on the phase ratios after the finite positive smoothing. One must retain the inequalities in both coordinates. On crossed cells, releasing a negative power in one coordinate can require a shift in the other sample beyond its whole degree. No strict gain or unrestricted approximation follows here.
