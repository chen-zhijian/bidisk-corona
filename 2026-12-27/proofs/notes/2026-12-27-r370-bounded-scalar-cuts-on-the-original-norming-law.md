# R370. Bounded scalar cuts on the original norming law

27 December 2026, endpoint. Working proof. Under \(S_z\le1\), the delayed masks of [R306 §2](2026-12-27-r306-separated-fourier-rectangles-for-the-singular-tests.md) give bounded scalar cuts directly on **arbitrary probabilities on the closed bidisk** with small dual test. There is no need to change the parent or replace the measure by one with finitely many nonzero Fourier coefficients. We obtain a positive decomposition with relative first-norm tests for every piece. This is an alternative to [R369](2026-12-27-r369-bounded-columns-and-nearly-disjoint-witnesses-on-the-same-law.md) for fixed lists, with a different error in the relative tests. We also give a sufficient condition and a concentration obstruction for obtaining bounded scalars by holomorphic functions on the column ball.

## 1. Partitions with bounded analytic weights

Fix \(m,\delta\), use \(A=A(\mathbb D^2)\), and take algebra parents \(\delta\le |F|\le1\) on the closed bidisk. Use Euclidean norms, full mass for variation, and
\[
     D_F(\nu)=\sup_{\|G\|_\infty\le1}
                       \left|\int FG\,d\nu\right|\qquad(G\in A^m).
\]
Assume \(S_z(m,\delta)\le1\). Fix integers \(q\ge2,\ l\ge1,\ J\ge1\) and \(0<\epsilon<1/4\). For all sufficiently small \(\max_{a\le l}D_F(\nu^a)\), the following holds for any \(l\) probabilities \(\nu^a\) on the closed bidisk with the **same** parent. For each law prescribe up to \(J\) Borel functions \(h\) with \(\|h\|_{2,\nu^a}\le1\), taking values in arbitrary finite-dimensional Hilbert spaces. The threshold depends only on the fixed data, including the list counts, independently of the functions and their output dimensions.

There is one Borel partition \(E_1,\ldots,E_q\) and one list of scalar analytic polynomials \(W_1,\ldots,W_q\) with
\[
 \begin{gathered}
   \sum_j W_j=1,\qquad w_j=\Re W_j>0,\qquad
          |\Im W_j|\le\epsilon w_j,\qquad
          \sum_j |W_j|\le\sqrt{1+\epsilon^2}
               \quad\text{on the closed bidisk},\\
   \int W_j\,d\nu^1=1/q,\qquad
   \sum_j\|W_j-1_{E_j}\|_{2,\nu^a}\le\epsilon,\\
   \left\|q\int_{E_j}h\,d\nu^a-\int h\,d\nu^a\right\|\le\epsilon .
 \end{gathered}                                                   \tag{BCN1}
\]
The last line also holds for \(h=1\). Only one law has the exact complex mean normalization. Biasing the weights slightly into the positive half-plane is useful for the relative estimates below.

For a law \(\nu=\nu^a\) suppose in addition that
\[
     \left|\int FG\,d\nu\right|\le\lambda\int|G|\,d\nu
                 \qquad (G\in A^m),\qquad 0<\lambda\le1 .        \tag{BCN2}
\]
For example [R367 (ARN1)](2026-12-27-r367-large-nearly-real-subspaces-of-every-norming-law.md) applies to the exact norming laws, with \(\lambda=1/K(F)\), by [R099 (EN1)–(EN2)](2026-12-26-exact-norming-law-and-defects.md). Put
\[
   p_j=\int w_j\,d\nu,\qquad
   \sigma_j=p_j^{-1}w_j\nu,\qquad
   v_j=W_j/\|W_j\|_{2,\nu},\qquad \tau_j=|v_j|^2\nu .
\]
Then \(\sum_j p_j\sigma_j=\nu\) exactly. For either choice \(\xi_j=\sigma_j,\tau_j\) one may also require
\[
 \begin{split}
  \|v_j\|_\infty&\le(1+\epsilon)\sqrt q,\qquad
            \|v_j-\sqrt q\,1_{E_j}\|_{2,\nu}\le\epsilon,\\
  \|\xi_j-q1_{E_j}\nu\|_{\rm TV}&\le\epsilon,\qquad
        \left\|\int h\,d\xi_j-\int h\,d\nu\right\|\le\epsilon,\\
  \left|\int FG\,d\xi_j\right|&\le(\lambda+\epsilon)
                                    \int |G|\,d\xi_j\quad(G\in A^m),\\
  \inf_{FG=1}\int |G|\,d\xi_j&\ge (1-\epsilon)/\lambda .
 \end{split}                                                     \tag{BCN3}
\]
In the third line for \(\sigma_j\) and \(FG\) real up to a constant phase \(\nu\)-almost everywhere, the factor can be taken to be \(\lambda\sqrt{1+\epsilon^2}\). The same conclusions for \(\sigma_j\) hold for convex mixtures by linearity and the triangle inequality, as regards these tests and the inverse cost. This does not give relative error \(o(\lambda)\) for unrestricted outputs.

## 2. Reaching the last bin on a measure without a degree bound

We spell out the end of the ordered family, which is where [R306 (SFR5)–(SFR7)](2026-12-27-r306-separated-fourier-rectangles-for-the-singular-tests.md) used the degree of the density. Fix any sequence with \(d=D_F(\nu)\to0\). Each individual \(d>0\) by testing an algebra inverse. Use the masks of (SFR5) with the fixed delay factor two. In detail, the [power transfer](2026-12-24-power-transfer.md) in [P01 (11), (16)](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex) gives for each accuracy \(\eta>0\)
\[
   Q_n\in z^{2n}A,\quad z^n(1-Q_n)=F J_n,\quad
   \|J_n\|_\infty\le C_\eta,\qquad
   \operatorname{dist}(Q_n,[0,1])\le\eta
                           \qquad(n\ge1).                        \tag{BCN4}
\]
Indeed take \(D=3n\) in (11), remove \(z^n\) from the delayed residual only, and apply a polynomial fixing 0 and 1 and taking the disk of radius \(1+\xi_\eta\) within \(\eta\) of the segment. Such a polynomial is obtained by uniform approximation of \(1-(1-t)^\theta\) for small \(\theta>0\) on the unit disk, correcting endpoint values and enlarging the disk with slack. One can approximate first by radial dilation. The factorization of \(1-P(t)\) by \(1-t\) gives the new column. The same argument at \(n=0,\ D=1\) gives \(Q_*\in z A\) with \(1-Q_*=FJ_*\) and the same bounds. All range constraints hold on the closed bidisk by convexity. Choose \(\eta\downarrow0\) sufficiently slowly that \(d C_\eta\to0\).

For \(n\le2m'\), \(m'\ge1\), the analytic product \(Q_{m'}(1-Q_n)\) is a parent pairing of cost at most \((1+\eta)C_\eta\), by cancellation on the torus and the maximum principle. Thus its integral has modulus \(o(1)\). Its distance to \([0,1]\) is \(O(\eta)\), so its absolute first mean is \(o(1)\). The bounds are uniform in both indices. With \(H_n=1_{\{\Re Q_n>1/2\}}\), the diagonal case gives
\[
 \sup_n\|H_n-Q_n\|_{2,\nu}=o(1),\qquad
 \sup_{n\le2m'}\int H_{m'}(1-H_n)\,d\nu=o(1).
                                                                  \tag{BCN5}
\]
For the diagonal project to the real segment and use \(\min(u,1-u)\le2u(1-u)\) on it. Also \(\int H_1\,d\nu=1-o(1)\), by first applying the estimate to \(1-Q_*\), then to \(Q_*(1-Q_1)\). Adjacent masses differ by \(o(1)\) by the two orders in (BCN5).

For each parent and each \(\kappa>0\) there is a column \(L\) on \(\mathbb T\times\overline{\mathbb D}\), Laurent polynomial in \(z\) with coefficients in the disk algebra in \(w\), satisfying
\[
           \|L\|_\infty\le C_{m,\delta},\qquad
           \|1-FL\|_\infty\le\kappa
                   \quad\text{on }\mathbb T\times\overline{\mathbb D}.
\]
This is the one-variable inverse construction used after P01 (18). At each \(z=\zeta\in\mathbb T\) use the ordinary disk corona theorem at the fixed gap for \(F(\zeta,\cdot)\). Disk-algebra solutions with a common bound follow by dilating the bounded holomorphic solutions until the pairing differs from 1 by less than \(1/2\), then dividing by the pairing. By continuity of \(F\), each such solution works to error \(\kappa/2\) in an arc about its point. Combine a finite subcover by a nonnegative continuous partition of unity in \(z\). Positive Fejér averaging in \(z\) keeps the bound and approximates that fixed continuous column uniformly, giving the claim. The Laurent degree is unrestricted.

Take \(\kappa=d\), with degree \(D\) in the negative direction. For \(2n\ge D\) the column \(Q_n L\) belongs to \(A^m\). Both \(Q_n L\) and \(Q_n-F(Q_n L)\) are bounded throughout the closed bidisk by their torus bounds. In particular
\[
            \left|\int Q_n\,d\nu\right|
             \le (1+\eta)(C_{m,\delta}d+d)\quad(2n\ge D).        \tag{BCN6}
\]
No Laurent expression was evaluated at an interior zero of \(z\). This proves \(\int H_n\,d\nu=o(1)\) at the upper end for the original law. The degree can depend on the parent and \(d\). Neither the mask budget nor the first-mean error needs to depend on that degree.

## 3. Balancing prescribed functions and controlling the whole range

Use \(\nu=l^{-1}\sum_{a=1}^l\nu^a\) in §2, so that \(D_F(\nu)\le\max_aD_F(\nu^a)\) and \(\nu^a\le l\nu\). Work first with a fixed large integer \(b\). For \(1\le i<b\) use the first index \(n_i\) where \(\int H_{n_i}\,d\nu\le1-i/b\). By (BCN5)–(BCN6) it exists, the mass there is \(1-i/b+o(1)\), and the indices are strictly increasing eventually. The first zero in that list, or \(b\) if none, gives a partition into \(D_i\) of masses \(1/b+o(1)\). Indeed all inversions of the ordered bits have total error probability \(o_b(1)\) by (BCN5). Define
\[
         A_i=(1-Q_{n_i})\prod_{s<i} Q_{n_s}\quad(i<b),\qquad
         A_b=\prod_{s<b} Q_{n_s}.
\]
The sum is exactly 1. Replacing the \(Q\)'s by \(H\)'s gives the indicators exactly, even on inverted lists. Thus \(\sum_i\|A_i-1_{D_i}\|_{2,\nu^a}=o_b(1)\) for each law. Replacing them instead by the nearest real segment values gives **nonnegative weights summing to one everywhere**, with total absolute discrepancy \(O_b(\eta)\) by telescoping. This uniform estimate would need extra justification for unbounded \(b\).

Assign each bin independently and uniformly to one of the \(q\) colors, writing \(E_j\) for the resulting unions. For each prescribed \(h\), including 1, and each color,
\[
 \mathbb E\left\|q\int_{E_j}h\,d\nu^a-\int h\,d\nu^a\right\|^2
      =(q-1)\sum_i\left\|\int_{D_i}h\,d\nu^a\right\|^2
      \le(q-1)\max_i\nu^a(D_i)
      \le(q-1)l(1/b+o_b(1)).
\]
Use independence of assignments and Cauchy–Schwarz on each bin. By increasing the fixed \(b\) before the sequence limit, the sum over all colors, laws and tests is as small as desired. Choose a deterministic coloring with that bound. Let \(T_j\) be the corresponding sums of \(A_i\). They inherit the summed errors and the uniform comparison with a probability vector.

Here are details of the small bias, exact normalization and polynomial step. Use an auxiliary \(0<\alpha<1/4\). In the coloring and comparison arrange that \(|\int T_j\,d\nu^1-1/q|\le\alpha^3/q\), the uniform discrepancy from a probability vector in first norm is at most \(\alpha^3/q\), and the summed second-norm errors and balance errors are at most \(\alpha^3/(4q)\), tightening the coloring bound as necessary. Replace \(T_j\) by polynomials summing to one within arbitrarily small uniform error, assigning the last polynomial by subtraction. Allow a factor two in the errors. Denote the new list by \(P_j\) and use
\[
       W_j=(1-\alpha)P_j+\frac1q-(1-\alpha)\int P_j\,d\nu^1 .
\]
Then \(\sum_j W_j=1,\ \int W_j\,d\nu^1=1/q\),
\(\Re W_j\ge(\alpha-4\alpha^3)/q\) and \(|\Im W_j|\le4\alpha^3/q\). In particular, \(|\Im W_j|\le t\,\Re W_j\) with \(t=4\alpha^2/(1-4\alpha^2)\). All summed second-norm errors tend to zero with \(\alpha\) at fixed \(q,l,J\). This proves (BCN1) at arbitrarily small slack. A failure of a uniform threshold on \(D_F\) would give a sequence contradicting this construction.

## 4. Relative first norms and the inverse cost

For clarity take the sector slope \(t\) and the errors in (BCN1) as small as necessary at fixed \(q,\epsilon\). For any law in the list, \(p_j\to1/q\), \(\|W_j\|_{2,\nu}^2\to1/q\), and the densities of \(\sigma_j,\tau_j\) approach \(q1_{E_j}\) in second norm, uniformly for these choices. This uses the uniform upper bound on \(W_j\) and the second-norm errors in (BCN1). In particular the estimates on the normalized polynomials, variation and prescribed functions in (BCN3) follow, also for the Hilbert-valued functions by Cauchy–Schwarz.

For \(\sigma_j\) choose a phase \(e^{i\theta}\) so that the rotated integral of \(FG\) against \(\sigma_j\) is nonnegative real. Take real parts in (BCN2) with \(W_j e^{i\theta}G\) and use \(|\Im W_j|\le t w_j\) to get
\[
   \left|\int FG\,d\sigma_j\right|
     \le\lambda\sqrt{1+t^2}\int |G|\,d\sigma_j
                   +t\int |\Im(e^{i\theta}FG)|\,d\sigma_j .      \tag{BCN7}
\]
For a common real line of outputs one may choose the phase to make all outputs real. Taking \(FG=1\) gives the inverse lower bound. For general outputs use \(|F|\le1\). For \(\tau_j\) use
\[
      |\,|v_j|^2-v_j^2|\le2t|v_j|^2,\qquad
      \left|\int FG v_j^2\,d\nu\right|\le\lambda\int|G|\,d\tau_j .
\]
This gives the first-norm constant \(\lambda+2t\) and inverse lower bound \((1-2t)/\lambda\), using \(|\int v_j^2\,d\nu|\ge1-2t\). Choosing parameters with strict slack proves (BCN3).

For the special case \(\lambda=1/K(F)\) one can take \(\sqrt{\lambda^2+t^2(1-\lambda^2)}\) in place of \(\lambda+\epsilon\) for \(\sigma_j\). Indeed the minimizer argument of R099 works unchanged on the closed bidisk for a law satisfying (BCN2) at that value. The infimum of \(\int |g|^2\,d\nu\) for \(Fg=\lambda\) is one by (BCN2) and uniform near-minimizers. The infimum is unchanged in the analytic closure by approximation and correction with a fixed algebra inverse. Orthogonal minimization gives a limit \(g\) in second norm of the uniform near-minimizers, with \(|g|=1\) almost everywhere and \(Fg=\lambda\). Equivalently Hahn–Banach in first norm gives a row \(E\) of essential supremum at most \(\lambda\) such that \(\int(F-E)G\,d\nu=0\) for all algebra columns. Equality on \(g\) by approximation forces \(E=\lambda g^*\) almost everywhere. Thus \((F-E)E^*=0\). In the pairing with \(w_j G\) subtract the null term \((F-E)W_j G\). The resulting row relative to \(w_j\,d\nu\) is
\[
                E-i\frac{\Im W_j}{w_j}(F-E)
\]
and its squared length is at most \(\lambda^2+t^2(1-\lambda^2)\) pointwise. This proves the refinement. No rate \(t=o(\lambda)\) follows from the order of choices in §2.

## 5. A sufficient rate for postcomposition on a Hilbert ball

This section is independent of the delay argument. It explains a scale at which a bounded scalar conversion of a given column would retain the large list sizes in R369. Assume only a common algebra column \(B\) of length \(d\) and sup norm at most one, on the \(l\) laws. Along a sequence put
\[
       V=\max_a\left\|\int BB^*\,d\nu^a\right\|,\qquad
       \Delta=\max_a\int |1-B^{\mathsf T}B|\,d\nu^a .
\]
Suppose
\[
                  V\to0,\qquad d\Delta\to0.                     \tag{BCN8}
\]
For each fixed \(q,l,\epsilon\) there is \(c>0\) such that (BCN1) holds eventually for up to \(\exp(c/V)\) prescribed Hilbert-valued second-norm tests per law. No smallness of the dual test or hypothesis on \(S_z\) is needed here. If \(B\) is polynomial, the \(W_j\) may be taken to be polynomials in the entries of \(B\), satisfying their pointwise bounds on the entire closed complex unit ball of inputs to those polynomials. For general \(B\) use also uniform polynomial approximation on the bidisk. Under (BCN2) the conclusions of §4 apply unchanged.

For a real unit vector \(u\) and \(0<r<1\) use
\[
       H_{r,u}(x)=
         \frac{r u^{\mathsf T}x}
          {\sqrt{1-r^2(x^{\mathsf T}x-(u^{\mathsf T}x)^2)}} .    \tag{BCN9}
\]
This is holomorphic on a neighborhood of the closed unit ball, with the principal square root. By real orthogonal change of basis,
\(|x^{\mathsf T}x-(u^{\mathsf T}x)^2|\le |x|^2-|u^{\mathsf T}x|^2\).
Thus the denominator has modulus at least the numerator's modulus on that ball. Uniform polynomial approximation there follows from the binomial series at fixed \(r\).

Write \(U=\Re B\). Then for every law
\[
         \int(1-|U|^2+|\Im B|^2)\,d\nu^a\le\Delta,\qquad
         \left\|\int UU^{\mathsf T}\,d\nu^a\right\|\le V .
\]
In particular \(d\to\infty\) by trace. Take a standard real Gaussian \(g\) in dimension \(d\), \(u=g/|g|\), and \(r=1-d^{-2}\). Put \(X=g^{\mathsf T}U\), with the convention that its sign is positive at zero. Then
\[
   \max_a\mathbb E_g\int
           |H_{r,u}(B)-\operatorname{sgn} X|^2\,d\nu^a\to0.    \tag{BCN10}
\]
Indeed \(A_0=\sqrt d\,r u^{\mathsf T}B\) differs from \(X\) by a quantity tending to zero in joint probability, by \(|g|/\sqrt d\to1\), bounded second moments of \(X\) and the second moment of \(g^{\mathsf T}\Im B\) tending to zero. Also \(D_0=d(1-r^2 B^{\mathsf T}B)\to0\) in first mean by (BCN8). At each point \(X\) has law \(|U|Z\) with \(Z\) standard normal, so the probabilities of \(|X|\le h\) and \(|X|\ge h^{-1}\) are uniformly small in the limit as \(h\downarrow0\). On the intervening compact real intervals use continuity of \(A_0/\sqrt{D_0+A_0^2}\) about \(A_0=X,\ D_0=0\). The quotient is (BCN9) and has modulus at most one. This proves (BCN10).

For completeness consider \(k\) independent copies \(g_b\), using the signs to form \(2^k\) words. Group the words into \(q\) classes with sizes differing by at most one. Their probabilities under an independent standard normal \(k\)-vector \(Z_k\) differ from \(1/q\) by at most \(2^{-k}\). The corresponding events for \(X=(g_b^{\mathsf T}U)_{b\le k}\) define \(E_j\). We verify simultaneous balance. Approximate the indicators of these sign classes on \(\mathbb R^k\) by smooth profiles \(f_j\) with values in \([0,1]\), with error bounded by a smooth \(0\le e\le1\) identically one near the coordinate hyperplanes. We can require \(\mathbb E e(Z_k)\) arbitrarily small. Use smooth steps in each coordinate, multiply them or their complements according to each word and sum in each class. Take \(e\) supported in slightly larger strips around the hyperplanes. Fix these profiles before the sequence limit.

For \(f=f_j\) or \(e\), \(L=\operatorname{Lip}(f)\), and a test \(h\) for \(\nu=\nu^a\), put \(\Phi(g_1,\ldots,g_k)=\int h f(X)\,d\nu\). Its expectation is within \(L\mathbb E|Z_k|\sqrt{\Delta}\) of \((\int h\,d\nu)\mathbb E f(Z_k)\) by Cauchy–Schwarz. Its real Jacobian has Hilbert–Schmidt norm at most \(L\sqrt V\). In fact for every real coordinate \(h_i\) of the output, using realification if necessary, the \(b\)-th derivative block is
\[
        \int h_i(\partial_b f)(X) U\,d\nu .
\]
Its squared norm is at most \(V\int|h_i|^2|(\partial_b f)(X)|^2d\nu\) by the covariance inequality. Sum over both indices. Consequently
\[
          \mathbb E\|\Phi-\mathbb E\Phi\|^2
                      \le(\pi^2/8)L^2 V .
\]
Indeed compare two independent copies along the Gaussian rotation in [R367 §4](2026-12-27-r367-large-nearly-real-subspaces-of-every-norming-law.md). At each time the velocity is independent standard normal given the rotated input, so its image has conditional second moment equal to the squared Hilbert–Schmidt norm. Cauchy–Schwarz over time \([0,\pi/2]\) and the factor one half for independent differences give the estimate. The scalar function \(\|\Phi-\mathbb E\Phi\|\) is \(L\sqrt V\)-Lipschitz. By the Gaussian exponential estimate there, for fixed \(\zeta>0\) the probability of its exceeding \(\zeta\) is at most \(2\exp(-c_{\zeta,L}/V)\) eventually, with a positive constant for nonconstant profiles. Take a union bound over the lists, profiles and laws, including the test 1, choosing \(c\) strictly smaller than all these finitely many exponents. The event of simultaneous success has probability tending to one.

On this event the error in replacing \(1_{E_j}\) by \(f_j(X)\) against any prescribed test in its law is at most \((\int e(X)d\nu)^{1/2}\). This is bounded by \((\mathbb E e(Z_k)+\zeta+o(1))^{1/2}\). Thus the balance errors can be made arbitrarily small, first fixing \(k\) large, then the strip widths small, then \(\zeta\) small. For the same \(k\) use (BCN10) and Markov's inequality on the sum of the \(kl\) errors to choose a realization with simultaneous balance and small sign errors on all laws.

Replace each positive sign bit by \(P((1+H_{r,u_b})/2)\) with the segment polynomial \(P\) of §2, and its complement by one minus that function. Since \(P\) fixes zero and one and is now fixed, the bit errors still tend to zero in second norm. The functions lie uniformly as close to the segment as prescribed. Products and sums over the fixed words give analytic weights summing to one, with arbitrarily small uniform discrepancy from a probability vector on the entire ball, and with arbitrarily small second-norm errors from the indicators. Now apply the polynomial approximation, bias and normalization of §3. Every tolerance used to choose \(k\), the profiles and \(c\) depends only on \(q,l,\epsilon\). This proves the assertion.

## 6. Sharp obstruction for this postcomposition rule

Let \(\omega\) be uniform on the real unit sphere in dimension \(d\ge3\), and \(0<R<1\). For every holomorphic \(H\) on the open complex unit ball with \(\|H\|_\infty\le M\),
\[
        \operatorname{Var} H(R\omega)
                    \le \frac{\pi^2 M^2 R^2}{8(d-2)(1-R^2)} .    \tag{BCN11}
\]
Variance is the mean squared distance to the mean. Moreover if \(I\) is any zero-one random variable on the same probability space, with \(b\le\mathbb E I\le1-b,\ 0<b\le1/2\), then
\[
         \mathbb E |H(R\omega)-I|^2
                \ge c_b\min\left(1,\frac{(d-2)(1-R^2)}{M^2R^2}\right)
                         \qquad (M>0) .                          \tag{BCN12}
\]
Thus \(d(1-R^2)\to0\) is necessary for bounded holomorphic conversion to balanced sharp cuts, even with no tests beyond 1. In the model \(B=R\omega\) the covariance norm is \(R^2/d\) and \(\Delta=1-R^2\), so this is exactly the sufficient scale in §5. All probabilistic calculations of that section apply to this random vector without needing any ambient physical algebra.

To verify both inequalities let \(g,g'\) be independent standard real Gaussians in dimension \(d\), and \(g_s=g\cos s+g'\sin s\) for \(0\le s\le\pi/2\). They are linearly independent almost surely, so the normalized path \(\omega_s=g_s/|g_s|\) is smooth. Its derivative is the real tangential projection of \(\dot g_s\) divided by \(|g_s|\). At \(R\omega_s\) every complex unit direction orthogonal to \(\omega_s\) has a disk of parameter radius \(\sqrt{1-R^2}\) inside the ball. The complex derivative restricted to this subspace has norm at most \(M/\sqrt{1-R^2}\) by Cauchy's inequality. Its values on a real orthonormal tangential basis have sum of squared moduli at most \(M^2/(1-R^2)\), since the same basis is complex orthonormal in the complex tangential space and the derivative is a scalar complex linear functional. Conditioned on \(g_s\), the velocity \(\dot g_s\) is an independent standard normal. It follows that
\[
   \mathbb E\bigg[\left|\frac{d}{ds} H(R\omega_s)\right|^2
                                     \ \bigg|\ g_s\bigg]
                    \le\frac{R^2M^2}{(1-R^2)|g_s|^2}.
\]
The radius is independent of the direction and \(\mathbb E|g_s|^{-2}=1/(d-2)\) by polar integration. Apply Cauchy–Schwarz over the interval and halve the expected squared difference of the independent endpoints to get (BCN11).

For (BCN12) fix a smooth function \(0\le f\le1\) on \(\mathbb C\) equal to zero within distance \(1/4\) of zero and to one within distance \(1/4\) of one, with bounded gradient \(L\). The preceding derivative argument for \(f(H(R\omega_s))\) gives (BCN11) times
\[
      L^2\,\mathbb P\{\operatorname{dist}(H(R\omega),\{0,1\})>1/4\}
                 \le16 L^2 \mathbb E |H(R\omega)-I|^2
\]
on the right, since the derivative vanishes on the two closed disks. The same probability bounds \(\mathbb E |f(H(R\omega))-I|^2\). If \(\mathbb E |H(R\omega)-I|^2<b(1-b)/64\), the triangle inequality after centering gives \(\operatorname{Var} f(H(R\omega))\ge b(1-b)/4\). Otherwise the desired lower bound is already a constant. This proves (BCN12).

The order of (BCN11) combined with the trivial \(M^2\) is attained up to constants for \(R\ge1/2\). Take \(M=1\) and (BCN9) with \(r=1,\ u=e_1\), which is holomorphic and contractive on the open ball. Its value is \(R\omega_1/\sqrt{1-R^2+R^2\omega_1^2}\) with mean zero. The identities \(\mathbb E\omega_1^2=1/d,\ \mathbb E\omega_1^4=3/[d(d+2)]\) follow from Gaussian moments and independence of radius. Cauchy–Schwarz gives \(\mathbb P\{\omega_1^2\ge1/(2d)\}\ge1/12\), so the variance is at least \(c/(1+d(1-R^2))\).

## 7. Realization on the physical bidisk

The obstruction persists with polynomial columns of two variables. For instance take \(R^2=1-d^{-1/2}\) or \(R^2=1-1/d\). In each dimension choose a finite list \(x_1,\ldots,x_q\) on the real sphere, repetitions allowed, whose uniform law couples to the sphere with mean distance at most \(d^{-4}\). A finite fine net with a nearest-point assignment and rational rounding of its masses suffices. We realize columns \(B\) of norm at most \(R\) with a coupling
\[
                     \mathbb E |B-R\omega|=O(d^{-4}).            \tag{BCN13}
\]
In particular \(V\le R^2/d+O(d^{-4})\), \(\Delta=1-R^2+O(d^{-4})\) and \(\Re\int B^{\mathsf T}B\ge R^2-O(d^{-4})\), by the difference inequalities for bounded quadratic forms. Throughout the ball of radius \(R\), Cauchy's inequality on disks of radius \(1-R\) gives Lipschitz bound \(M/(1-R)\) for every \(H\) of §6. Thus in the coupling
\[
            \mathbb E|H(B)-H(R\omega)|^2
                      \le 2M^2\,O(d^{-4})/(1-R).
\]
For bounded \(M\) this tends to zero in both examples. The first gives vanishing variance for **every** such postcomposition, uniformly. Both exclude balanced cuts with errors tending to zero by (BCN12). Any physical indicator can be retained in the coupling, by coupling conditionally at each finite bin in the constructions below.

* **General laws.** Use uniform mass at distinct \((\zeta_j,1)\) on the torus. Write \(p_j(z)=((1+\bar\zeta_j z)/2)^N\). On disjoint small arcs about the \(\zeta_j\), at most one peak exceeds an arbitrarily small fixed tolerance when \(N\) is sufficiently large. Outside those arcs all peaks tend uniformly to zero. Thus for any \(\kappa>0\) the column \(B=R\sum_j x_j p_j/(1+\kappa)\) has norm at most \(R\) for \(N\) large enough and is within \(O(\kappa)\) of \(R x_j\) on the \(j\)-th atom. Take \(\kappa\le d^{-4}\). This law cannot satisfy (BCN2) for \(\lambda<\delta\), by a scalar interpolation polynomial supported on one atom of the list times a constant unit column attaining the row norm there.
* **Norming hypotheses, conditional on existence.** Assume \(S_z\le1\) and any sequence of probabilities and parents satisfying (BCN2) with \(\lambda_*\to0\), including exact norming laws if available. In dimension \(d\), after fixing the finite list above, apply (BCN1) on one original law, with error \(\epsilon_d\le d^{-4}\) and number of colors \(q\) as in that list. This works on a sufficiently late tail since \(D_F\le\lambda_*\). Set
\[
                B=\frac{R}{\sqrt{1+\epsilon_d^2}}\sum_j x_j W_j .
\]
It is a polynomial column, has sup norm at most \(R\), and is within \(O(\epsilon_d)\) in first mean of \(R\sum_j x_j1_{E_j}\) by (BCN1). The bin masses have summed discrepancy at most \(\epsilon_d\) from uniform. Coupling the common mass on matching indices and the remainder arbitrarily gives (BCN13) by composition of couplings. The imaginary part of \(B\) is even bounded uniformly by \(\epsilon_d\). Take \(d\to\infty\) slowly, or pass to a subsequence. This gives the qualitative obstruction on the **same physical laws**, even though the direct scalar construction of §§1–4 succeeds there.

The second example also fits the numerical covariance inequality of R369 at a suitably enlarged first-norm constant. Given fixed \(c,\gamma>0\), take \(\lambda=(c/\log(d/2))^\gamma\) and go far enough that \(\lambda_*\le\lambda\le1\). Then (BCN2) holds at \(\lambda\), and \(V\le2/d=\exp(-c\lambda^{-1/\gamma})\) for large \(d\). This comparison uses the freedom to enlarge the constant in the hypothesis. We do not obtain that rate at the **optimal** \(\lambda_*\) of an exact norming law. Neither example rules out another choice of the column, or scalar maps bounded only on the physical range of the chosen column.

## 8. Remaining questions

The missing step for using §5 at the full list sizes of R369 is a rate on \(d\Delta\) simultaneous with the very small covariance, or a construction exploiting the actual range in two variables. R369 gives \(\Delta\le\sqrt{2\epsilon}\) by contractivity but leaves the column length unrestricted after choosing \(\epsilon\). The fixed-list argument of §§1–4 avoids the length entirely. Its choice of the sector slope precedes the final smallness threshold for \(D_F\). A further test is to bound the cost of that slope in (BCN4) sharply enough to keep the first-norm constant comparable to the initial \(\lambda\) for all outputs. No unconditional uniform inverse or exclusion of equality under failure follows here.
