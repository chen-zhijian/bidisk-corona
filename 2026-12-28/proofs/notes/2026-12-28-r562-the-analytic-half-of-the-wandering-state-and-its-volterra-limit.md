# R562. The analytic half of the wandering state and its Volterra limit

28 December 2026. Endpoint. A necessary operator limit under \(S_z\le1\) and failure, with a proof in Hilbert–Schmidt norm along the whole disk path. The ordered labels are those of R180. The derivative and the approximation by a stochastic integral only require small directional covariance.

## 1. Statement

Take the regular tests of P01 (19)–(20), with strictly positive trigonometric polynomial density as in R180, \(m,\delta\) fixed. The first marginal is Haar, the error has conditional second norm \(\le\rho\to0\), \(W\) is the wandering space of \(M_z\), \(X\) the Wold function of \(1\). It is a vector polynomial for each such law, by orthogonality of \(1\) to \(z^n\mathcal H\) above the density degree. We use \(x(b)=\|X(b)\|^2,\ x(0)=o(1),\ x(\zeta)=1\) on the circle. Write \(J_\zeta:W\to L^2(\mu_\zeta)\) for the physical isometry taking constant wandering vectors to their fiber realizations. All Hilbert–Schmidt norms are denoted by a subscript \(2\) on operators. Define
\[
     P(t)=X(t)X(t)^*,\qquad
     H(b)=\widehat P(0)+2\sum_{n\ge1}\widehat P(n)b^n ,
                   \qquad |b|\le1 .
\]
This is an analytic operator polynomial with nonnegative real part, \(H(0)\ge0\). It has trace one. With \(dA=dx\,dy/\pi,\ \ell(b)=\log(1/|b|^2)\),
\[
       \|H(0)\|_2=o(1),\qquad
       \boxed{\quad\int\ell\|H'-2X'X^*\|_2^2dA=o(1).\quad}      \tag{VL1}
\]

Take disk Brownian motion \(b_s\) of generator \(\partial\bar\partial\) from zero, with exit \(T\), \(\zeta=b_T\). Use the label \(U(\zeta,w)\) of R180 (OSF6), exactly uniform on the unit interval given \(\zeta\). For \(0\le a\le1\) let \(K_a^\zeta\) be the integral operator on \(L^2(\mu_\zeta)\) with kernel
\[
                      2\mathbf1_{\{U(\zeta,v)<U(\zeta,w)\le a\}},
\]
with output variable \(w\), input \(v\). Then
\[
 \boxed{\quad
   \mathbb E\sup_{0\le s\le T}
     \|J_\zeta H(b_s)J_\zeta^*-K_{x(b_s)}^\zeta\|_2^2=o(1).
       \quad}                                                    \tag{VL2}
\]
The same terminal identification \(J_\zeta\) is used throughout a path. This states convergence to twice the Volterra integral on the prefix, with zero action on the orthogonal complement of functions of the label. In particular the limiting squared norm at exit is 2. Operator norm convergence along a randomly sampled path follows as well. No uniformly small trace-norm error is asserted.

## 2. Small covariance and the energy identity

Define the positive covariance
\[
        C(b)=\Re H(b)-X(b)X(b)^*
              =\mathbb E_b[(X-X(b))(X-X(b))^*].
\]
Here \(\mathbb E_b\) denotes Poisson averaging and \(\Re\) on operators is the Hermitian part. We have \(\operatorname{tr}C=1-x\) and
\[
          \kappa:=\sup_b\|C(b)\|_{\rm op}=o(1).                  \tag{VL3}
\]
Indeed in the last line of P01 (20) take the scalar disk contraction \(g(z)=v^*(X(z)-X(b))/2\) for any unit vector \(v\), and pair with \(v\). The estimate is uniform. Also \(\|C(b)\|_2^2\le\kappa\), giving the first assertion of (VL1).

Since \(\partial\bar\partial C=-X'X'^*\) and \(C=0\) at exit, Green's identity for \(\|C\|_2^2\) gives
\[
       2\int\ell\|\partial C\|_2^2dA
          =2\int\ell X'^* C X'dA-\|C(0)\|_2^2\le2\kappa,
\]
using \(\int\ell\|X'\|^2=1-x(0)\). Now \(2\partial C=H'-2X'X^*\), proving (VL1). This derivation applies after recentering, with the pole of the Green function moved, since (VL3) is uniform and the boundary norm is unchanged.

For the path proof write \(Z_s=X(b_s)\), \(dR_s=\|X'(b_s)\|^2ds\), with all processes stopped at exit. The stochastic integral below is entrywise with predictable integrand \(Z_s^*\) on the right. By the analytic Itô isometry, the occupation formula with density \(\ell\,dA\) and the second-mean maximal inequality,
\[
   \mathbb E\sup_{s\le T}
       \left\|H(b_s)-2\int_0^s dZ_v\,Z_v^*\right\|_2^2=o(1).    \tag{VL4}
\]
Indeed the expected squared terminal norm of the difference after subtracting the initial value is the integral in (VL1). All calculations take place in the finite span of the coefficients of \(X\) for each individual test.

## 3. First passages approximate the integral

Fix \(k\ge2\). Let \(\tau_j\) be the first hitting time of \(x=j/k\), \(1\le j<k\), on a tail with \(x(0)<1/k\). Use \(\tau_0=0,\ \tau_k=T\), and \(Z_j^\circ=Z_{\tau_j}\). The endpoint increments \(D_j=Z_{j+1}^\circ-Z_j^\circ\) satisfy
\[
          \mathbb E\|D_j\|^4\le C(k^{-2}+\kappa).               \tag{VL5}
\]
For any vector chosen at \(\tau_j\) of norm at most one, the second moment of its pairing with \(D_j\), conditionally at that time, is at most \(\kappa\), by conditional Jensen from the terminal value and (VL3). Apply this to \(Z_j^\circ\), and use
\[
       \|D_j\|^2=x(b_{\tau_{j+1}})-x(b_{\tau_j})
                                    -2\Re (Z_j^\circ)^*D_j.
\]
The level difference is in \([0,1/k]\). The last level uses the actual terminal value of \(X\).

Write \(M_k=\max_j\sup_{\tau_j\le s\le\tau_{j+1}}\|Z_s-Z_j^\circ\|\). Doob's fourth moment inequality and (VL5) give \(\mathbb E M_k^4\le C(k^{-1}+k\kappa)\). Replacing \(Z_v^*\) by \((Z_j^\circ)^*\) in the integrand of (VL4) on that interval costs at most \(C(k^{-1}+k\kappa)\) in expected squared supremum. Indeed the isometry and Doob reduce it to the sum of
\[
       \mathbb E\int_{\tau_j}^{\tau_{j+1}}
                     \|Z_v-Z_j^\circ\|^2dR_v
                     \le \tfrac12\mathbb E\|D_j\|^4 .
\]
Use Itô on the fourth power of the norm of the difference. Its drift is at least twice the integrand, since the squared norm has drift \(dR\). Thus at the hits there is a simultaneous approximation by the partial sums
\[
                      2\sum_{i<j}D_i (Z_i^\circ)^* .
\]
Between hits the extra summand has norm at most \(2M_k\); also the difference between \(x(b_s)\) and \(j/k\) is at most \(2M_k+x(0)\). None of these estimates assumes monotonicity between hits.

## 4. Physical identification

For fixed \(k\), R180 (OSF6) gives, simultaneously for the listed \(j\),
\[
       J_\zeta Z_j^\circ=\mathbf1_{\{U\le j/k\}}+o_{L^2}(1)
\]
in the law of the path and a terminal conditional sample. This includes zero by \(x(0)=o(1)\) and one by \(J_\zeta X(\zeta)=1\). The indicators are real, so the conjugation convention in (OSF6) is immaterial. All the fiber norms are bounded by one. The rank-one norm formula now identifies the partial sums, in expected squared Hilbert–Schmidt norm, with kernels
\[
        2\sum_{i<j}\mathbf1_{\{i/k<U(\zeta,w)\le(i+1)/k\}}
                                  \mathbf1_{\{U(\zeta,v)\le i/k\}} .
\]
For any partial sum the squared error from \(K_{j/k}^\zeta\) is at most \(2/k\), the contribution of ties in a cell. Also \(\|K_a^\zeta-K_c^\zeta\|_2^2=2|a^2-c^2|\). Insert the estimates of §3 and first pass along the tests with \(k\) fixed, then send \(k\) to infinity. This proves (VL2).

As a check, \(\int\|H(\zeta)\|_2^2dm=2-\|H(0)\|_2^2\) by Parseval, since \(\operatorname{tr}P^2=1\). There is no contradiction with \(\operatorname{tr}H=1\); the Volterra operator need not be of trace class. Changing the sign in the analytic Fourier projection would reverse the order in the kernel. The use of \(dZ\,Z^*\) in (VL4) fixes this orientation independently.

A next test is the action of the **operator** Hardy projection on general kernels of the labels, including multiplication on the input by the actual row. It is essential to distinguish compression to the analytic fiber from a multiplier acting on the full physical fiber.
