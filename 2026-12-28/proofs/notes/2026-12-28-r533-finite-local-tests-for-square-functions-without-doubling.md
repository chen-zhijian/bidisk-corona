# R533. Finite local tests for square functions without doubling

28 December 2026. Endpoint. We keep the Fourier support (EP1) and remove all regularity requirements on the measure in a square function estimate with an additional term. This term uses only those bands and positions failing one of finitely many relative mass tests. The list is uniform over the laws once the angle and the schedule of mass thresholds are fixed. The proof is nonconstructive.

## 1. Statement

Fix \(0<\kappa<1/\sqrt2\) and \(a>2\). Use dyadic \(L\ge1\), maximum angular distance, and set
\[
       K_{L,a}(x)=L^2(1+L d(x,1))^{-a},\quad
       W_L=K_{L,a}*\mu,\qquad n_L=L^{-2}W_L .
\]
Here \(\mu\) is any torus probability with nonconstant frequencies in (EP1). In angular coordinates let \(\mu^{\rm per}\) be its periodic lift to the plane, assigning to each fundamental domain the torus mass, with boundary points counted once. Let \(B_j\) be an enumeration of all bounded open squares with rational centers and rational positive radii on \(\mathbb R^2\), and choose **any** numbers \(\epsilon_j>0\). For each integer \(s\) define
\[
      E_L(s)=\left\{x:\ \exists j\le s,\quad
       \mu^{\rm per}(x+L^{-1} B_j)<\epsilon_j n_L(x)\right\}.
\]
There exist finite \(s,C\) depending only on these choices, \(\kappa,a\), and the analytic cutoff of R527, such that
\[
 \boxed{\quad
    \sum_L\int |T_L f|^2 W_L\,dm
     \le C\left[\|f\|_{L^2(\mu)}^2+
                  \sum_L\int_{E_L(s)} |T_L f|^2 W_L\,dm\right]
           \quad}                                                 \tag{FT1}
\]
for every analytic polynomial \(f\). The statement gives no explicit maximum index \(s\). Thresholds may be taken as small as desired in advance, with changes to \(s,C\). For example one can make every test pass for laws in a given full-support doubling class if \(a\) exceeds its doubling growth exponent, by annuli and comparison of balls. The estimate also holds for columns and data smooth through a larger bidisk by summation and rapid convergence. Neither direction of (LA3) is assumed here.

## 2. Relative tests for the small function

Use the periodized test notation \(\phi_{x,L}\) and \(\phi_0\) of R532 §2. For any smooth compactly supported \(\phi\) put
\[
 R_{\phi,L} f(x)=\frac{1}{n_L(x)^2}
         \int\left[
          \phi_{x,L}(y)\int(\phi_0)_{x,L}\,d\mu
          -(\phi_0)_{x,L}(y)\int\phi_{x,L}\,d\mu
                  \right] f(y)\,d\mu(y).
\]
The second reference average may vanish. We claim
\[
         \sum_L\int |R_{\phi,L} f|^2 W_L\,dm
                       \le C_{\phi,a}\|f\|_{L^2(\mu)}^2.         \tag{FT2}
\]
The kernels relative to \(\mu\) have integral zero, support at distance \(O_\phi(1/L)\) and absolute bounds \(C_\phi/n_L(x)\), with one derivative in the input variable costing a further \(L\). Indeed every fixed multiple of the scale has mass at most \(C_\phi n_L\). The same is true for the periodic repetitions within the fixed test supports, including small \(L\). As in (DC3), the block \(R_{\phi,L}R_{\phi,J}^*\) for \(L\ge J\) has kernel relative to \(W_J\,dm\) bounded by
\[
       C_\phi (J/L)\frac{J^2}{W_J(y)}
                               \mathbf1_{d(x,y)\le C_\phi/J}.
\]
The integral in \(y\) against \(W_J\,dm\) is \(O_\phi(J/L)\). For the integral in \(x\) against \(W_L\,dm\) use
\[
                 K_{J,a}*W_L\le C_a W_J \qquad(L\ge J).          \tag{FT3}
\]
Indeed \(K_{J,a}*K_{L,a}\le C_a K_{J,a}\). For distance \(\le1/J\) use the larger-scale spatial supremum \(J^2\) and the first norm of the other kernel. At larger distances split according to which of the two distances is at least half the given distance, using \(a>2\). This proves the second integral bound. Block summation proves (FT2). The ordinary supremum estimate (DC4) with \(W_J\,dm\) on both sides follows by its same proof and (FT3), without any doubling requirement.

## 3. Contradiction and rescaling

If (FT1) fails, let \(s=i\to\infty\) and choose polynomials \(f_i\) and laws \(\mu_i\) with left side one and both terms in brackets tending to zero. Use \(A,B\) in (DC5) with product reference measure now \(W_L(x)dm(x)\) at scale \(L\). For the error \(E\) of that selection use the sum with \(R_{\phi_j,L}\) instead of \(D_{\phi_j,L}\). The smooth tests here are a countable dense family as in R532, separate from the squares in the statement. Equations (FT2)–(FT3) give the same bounds. The probability of \(x\in E_L(i)\) under the density \(A\) tends to zero, hence the simultaneous selection (DC5) can impose \(x_i\notin E_{L_i}(i)\) as well.

Use \(\nu_i\) as in R532 §4, normalized by \(n_{L_i}(x_i)\), and the same \(P_i\), subtracting also the original constant coefficient of \(f_i\) if nonzero. The rescaled measures have
\[
                \nu_i(B(0,R))\le C(1+R)^{a+2}
\]
for all \(R\), directly from the kernel definition and the number of period copies. Every fixed \(B_j\) has mass at least \(\epsilon_j\) for all \(i\ge j\). Thus every weak limit on compactly supported tests has full support, by using smaller squares with closure in any prescribed open set. In this proof \(L_i\) need not tend to infinity. The periodic lifts are defined on the whole plane even at bounded scales. The tempered estimates for \(P_i\) in R532 §4 use only the pointwise supremum bounds of the selection, so they hold unchanged. In particular \((T_1 P)(0)=1\) in the limit.

The kernel in (FT2) gives for each fixed smooth test from the dense list
\[
      \langle P_i\nu_i,\phi\rangle\langle\nu_i,\phi_0\rangle
       -\langle P_i\nu_i,\phi_0\rangle\langle\nu_i,\phi\rangle
                   \longrightarrow0 .
\]
Here both normalized integrals use precisely \(n_{L_i}(x_i)\). As in R532 §5, transversality allows passage to products, and the limit has \(\langle\nu,\phi_0\rangle>0\). Thus \((P-c)\nu=0\) for a constant \(c\), contradicting R531 (TI1). This proves (FT1).

In applying this to the exact division problem, the unbounded contribution at a failing box for a bounded function can be replaced by the mass of the box, using the uniform first norm of the band kernel. Controlling the **second norm** of the sum of the positive terms in (EP8) and (EP9) still requires localization across scales. This is the next test.
