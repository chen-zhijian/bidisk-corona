# R507. An exact jet cost on one cyclic half of a square grid

28 December 2026. Endpoint. The grid consists of a truncated first-coordinate shift and equally spaced angular phases. This test uses the full parent gap for every length. It is independent of the scalar distance argument in R504–506. There is a lossless minimax reduction to one scalar vector on each ray, allowing **arbitrary jets** in those vectors. The complementary half is also cyclic after reversal. Compare R467, where the angular weights were independent of the shift variable.

## 1. The finite target and the limit

Let \(F\in A^{1\times m}\) with \(A=A(\mathbb D^2)\), \(\delta\le |F|\le1\) on the closed bidisk. Write \(M=M(F)\) for the least upper cost (infimum) of algebra columns solving \(FG=1\). For \(p\ge2\) let \(n=p-1\), let \(\lambda_i\) run over all \(p\)-th roots of unity, and put
\[
   D=\operatorname{diag}(\lambda_i),\quad
   \mathcal H=\mathcal P_{<n}(\mathbb C^p),\quad
   Z=S\otimes I,\qquad W=S\otimes D .
\]
Here \(\mathcal P_{<n}\) is Hardy space truncated to \(1,t,\ldots,t^{n-1}\) and \(S\) is multiplication by \(t\) truncated there. Thus \(f(Z,W)\) acts diagonally in the ray index by truncated multiplication by \(f_i(t)=f(t,\lambda_i t)\). Use the norm of a column from \(\mathcal H\) to \(\mathcal H^m\). Define
\[
 L_p=\min\{\|G(Z,W)\|:\deg G<n,\quad
                     FG=1\bmod (z,w)^n\}.                       \tag{JG1}
\]
The degree is total. The congruence means exactly \(F(Z,W)G(Z,W)=I\). Indeed each homogeneous piece of degree \(l<n\) is determined by \(p\) evaluations of a polynomial of degree at most \(l\) at the \(\lambda_i\). The minimum exists by injectivity in finite dimension and individual solvability. Then
\[
                          \lim_{p\to\infty} L_p=M.              \tag{JG2}
\]
An individual inverse gives \(L_p\le M\). To prove the reverse limit inequality take minimizers on a subsequence attaining the lower limit. For \(l<n\) all sampled values of the homogeneous coefficient \(G_l(1,\lambda_i)\) have norm at most \(L_p\), by using the constant input. Discrete Fourier inversion bounds each vector coefficient by \(L_p\). Pass diagonally to limits in all fixed degrees. This gives a holomorphic column \(G\) on the open bidisk by absolute convergence on compact subdisks, with \(FG=1\). For any unit \(\lambda\) choose nodes tending to it. Every fixed truncation of multiplication by \(G(t,\lambda t)\) has norm at most \(\liminf L_p\), by passing that truncation to the limit. Applying to polynomial inputs and taking increasing truncations bounds its full Hardy multiplier norm. Testing the adjoint on reproducing kernels bounds its pointwise norm by the same number. The maximum principle on all equal-radius tori proves this bound throughout the bidisk. To get algebra solutions, use \(G(rz,rw)\) divided by its pairing with \(F(z,w)\). That pairing tends to one uniformly by continuity of \(F\). This proves (JG2) at the unchanged gap without a monotonicity assertion.

## 2. One generating vector suffices

For \(a=(a_i)\in\mathcal H\) with \(a_i(0)\ne0\) for every \(i\), let
\[
 Y_a=\{g(Z,W)a:g\in A\},\qquad R_a=F(Z|Y_a,W|Y_a).
\]
The restrictions commute and preserve the polynomial calculus. The map from jets of degree \(<n\) onto \(Y_a\) is injective since each \(a_i\) is invertible modulo \(t^n\). Then
\[
 \boxed{\quad
 L_p=\sup_a\frac{\min\{\|u\|:u\in Y_a^m,\ R_a u=a\}}{\|a\|}
     =\sup_a\frac{1}{\min_{\|x\|=1,\ x\in Y_a}\|R_a^*x\|}.
 \quad}                                                       \tag{JG3}
\]
Each supremum is unchanged if the \(a_i\) are jets of individually invertible disk algebra functions. Indeed any scalar jet with nonzero constant has such a lift by exponentiating the jet of a local logarithm.

For the easier inequalities, \(G(Z,W)|Y_a\) for an admissible column gives a right inverse of norm at most \(L_p\) when \(G\) minimizes (JG1). The least right inverse norm of a surjective matrix is the reciprocal least singular value of its adjoint, by orthogonal restriction off the kernel. This dominates the cost for the single target.

For the reverse bound, minimize \(\max_{\|v\|=1}\|G(Z,W)v\|^2\) on the affine space of admissible jets. At a minimizer \(G_0\) there exist finitely many maximizing unit vectors and convex weights such that \(G_0\) minimizes the corresponding weighted sum of squares. To see this, restrict the real differentials of the active quadratics to the translation space. If their compact convex hull omits zero, a direction is strictly negative on a neighborhood of the active set. A sufficiently small step decreases the maximum since the complement has a strictly smaller maximum initially and the quadratic remainders are uniform. This contradiction gives the finite convex combination with zero differential, sufficient by convexity.

Absorb the square roots of the weights into vectors \(v_j=(v_{ij})_i\). For every admissible \(G\),
\[
          L_p^2\le\sum_{j,i}\|P_{<n}(G_i v_{ij})\|_2^2,\qquad
                       \sum_{j,i}\|v_{ij}\|_2^2=1 .             \tag{JG4}
\]
For each \(i\) take a zero-free outer factor \(b_i\) of the strictly positive trigonometric polynomial \(\epsilon/p+\sum_j|v_{ij}|^2\), so its squared boundary modulus equals this polynomial. Equivalently exponentiate the analytic lift of half its logarithm, real at zero. Then \((v_{ij}/b_i)_j\) is a disk column contraction. Set \(a_i=P_{<n} b_i\). Since all multiplications are analytic,
\[
       \sum_j\|P_{<n}(G_i v_{ij})\|_2^2
                       \le\|P_{<n}(G_i a_i)\|_2^2,\qquad
       \|a\|^2\le1+\epsilon .                                   \tag{JG5}
\]
The first inequality uses that the truncated output of \(G_i b_i\) suffices before multiplying by the column, even when \(G_i\) is a column itself. The direction matters. Every solution of \(R_a u=a\) is \(G(Z,W)a\) for some admissible jet by injectivity, so (JG4)–(JG5) give the lower bound \(L_p/\sqrt{1+\epsilon}\) in the first supremum. Let \(\epsilon\) decrease to zero.

## 3. Reversal

Write \(b_i=1/a_i\bmod t^n\) and let \(\mathcal J\) be the antiunitary on \(\mathcal H\) given on the circle by
\[
            (\mathcal J v)_i=\bar\lambda_i t^{n-1}\overline{v_i}.
\]
Then
\[
        \mathcal H\ominus Y_a=\mathcal J Y_b,\qquad
             f(Z,W)\mathcal J=\mathcal J f(Z,W)^* .             \tag{JG6}
\]
Indeed the inner product of \(g(Z,W)a\) against \(\mathcal J h(Z,W)b\), linear in the first variable, equals
\[
       [t^{n-1}]\sum_i\lambda_i g_i(t)h_i(t).
\]
The coefficient before the extra phase is a polynomial of degree at most \(n-1=p-2\) in \(\lambda_i\), so the sum vanishes. Each subspace has dimension \(n(n+1)/2=np/2\). The intertwining follows from reversal of the scalar truncated shift and conjugation of each scalar phase. Thus upon projecting back to the complementary half, multiplication by the column \(F^{\mathsf T}\) there is antiunitarily equivalent to \(R_b^*\). Equations (JG2)–(JG3) test exactly the lower bound on these projected columns, with no change in constant.

This does not give a uniform bound on either half. The analytic variation of the \(a_i\) permits very different subspace angles than constant angular weights. The next test is to keep the hidden inner matrix implementing the invariant half, and examine the analytic continuation of the powers of the second coordinate through zero.
