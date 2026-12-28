# R408. Exterior defect and the three-entry first projection

27 December 2026. Endpoint. Working proof conditional on failure only. In length three the transverse part of a kernel matrix gives an analytic vector by taking a trace and subtracting a matrix action. The exterior estimate of [R400 (ECD7)](2026-12-27-r400-uniform-division-of-exterior-products-of-near-inverses.md) makes its first projection small against **every second norm test**. Keeping the last square in [R404 (LAP8)](2026-12-27-r404-a-logarithmic-penalty-and-the-series-of-alternating-projections.md) then improves the leading bound in [R403 (FKM1)](2026-12-27-r403-growing-direction-bounds-and-a-finite-kernel-minimization.md) to \(3-2\sqrt2\) for the entire column. We also give the corresponding projected subspace for the linear representation in R402.

## 1. Finite estimates

Use the original exact laws of [R398 §1](2026-12-27-r398-two-perturbations-and-the-first-projection.md) on the selected parents of [R199](2026-12-26-stability-under-analytic-row-perturbations.md), with **\(m=3\)**. Thus \(\delta-o(1)\le |F|\le1\) on the closed bidisk, \(\lambda\to0\) is the reciprocal algebra cost,
\[
 l=1+\log(1/\lambda),\qquad q=l(1+\log l)^2,\qquad b=\lambda q .
\]
On the exact law \(\nu\), let \(X=\overline{A(\mathbb D^2)}^{L^2(\nu)}\), \(J f=P_X\bar f\), \(B=J^2|_X=P_XP_{\bar X}|_X\). Here \(B\) is a positive contraction. The normalized minimizing column satisfies \(M_F^*1=\lambda g,\ Fg=\lambda,\ |g|=1\) almost everywhere. Use the pointwise projections
\[
 P=gg^*,\quad Q=d d^*,\quad
 d=(F^*-\lambda g)/\sqrt{|F|^2-\lambda^2},\quad \Pi=I-P-Q.
\]
All three have rank one. Norms are second norms, with Hilbert–Schmidt norms squared for integrated matrix estimates. A global bound \(D\) means a second norm limit of bidisk algebra functions bounded by \(D\) on the closed bidisk, using operator norm there. Products with \(g\) are bounded multiplier actions. All inner products are first-argument linear.

Let \(H\) be a three by three analytic matrix with global bound \(D\ge1\), \(\|H\|\le2\). Set
\[
 \begin{split}
 L&=\log(1/(bD^2)),\qquad \tau=C_0/L,\qquad \eta=e^{-L/2},\\
 \mathcal D(W)&=g\,\operatorname{tr}(\Pi W)-\Pi Wg,\qquad
                         \rho_H=\mathcal D(H^*).
 \end{split}
\]
For all sufficiently large \(L\), with constants depending only on the starting class, we have
\[
 \boxed{\begin{split}
 &2\sum_{j\ge1}(1+\tau)^{-j}\|J^j(Hg)\|^2
      +\|(I-P_X)\rho_H\|^2\\
 &\quad+\left\langle B(B+\eta I)^{-1}P_X\rho_H,P_X\rho_H\right\rangle
            \ \le\ \|H\Pi\|^2+C_1/L .
 \end{split}}                                                       \tag{EDP1}
\]
In particular, for every scalar \(h\) of second norm at most one and global bound \(D\) as above,
\[
 \boxed{\qquad \|J(hg)\|^2
      \le (3-2\sqrt2)\|h\|^2+C\big(L^{-1}+\|\Im h\|\big) .\qquad}   \tag{EDP2}
\]
One may rotate \(h\) by a constant phase. Taking \(h=1\) gives a bound \(3-2\sqrt2+O(1/\log(1/b))\) on the **sum** of all three first projection squares. In R404 (LAP2) the same constant was multiplied by \(\|I\|^2-\|Q\|^2=2\) on this test. The small-error and summed partition comparisons of R403 (FKM8)–(FKM9) therefore also hold in length three with leading constant \(3-2\sqrt2\) and logarithmic error exponent \(-1\). Indeed use (EDP2) on the same normalized functions there, with the same sign discard and errors.

## 2. Keeping algebra kernel columns

We verify the hypothesis needed for the exterior estimate. For an algebra direction \(H\), construct the three kernel columns of (LAP4)–(LAP8) from its rows, with the sign of R404 and \(\beta=1/2\). Denote the resulting matrix by \(Z\). On dividing \(H\) by two if needed, applying the estimates and rescaling, we have
\[
 \begin{split}
 &FZ=0,\qquad \|Z\|\le C,\qquad
               \text{global bound of }Z\le C D e^{L/2},\\
 &2\sum_{j\ge1}(1+\tau)^{-j}\|J^j(Hg)\|^2
             +\|\Pi(Z-H^*)\|^2
             \le\|H\Pi\|^2+C/L .
 \end{split}                                                       \tag{EDP3}
\]
The bound \(D\) is allowed also for each scaled row, with \(L\) unchanged. The square retained here is exactly the third term on the left of (LAP8), since the Hilbert minimization of R404 §4 uses only its first two terms.

At the individual parent we can approximate \(Z\) in second norm by **algebra kernel matrices** of the same stated bound up to an absolute factor. To see this, choose the perturbed inverses of [R398 (TEP3)](2026-12-27-r398-two-perturbations-and-the-first-projection.md) in the algebra for algebra input rows, using the strict cost slack there. In the notation of R404 §2 each scale column is
\[
          -V_i+g h_0 B_{i,-2},\qquad F V_i=\lambda h_0 B_{i,-2},
\]
where \(h_0\) is the corresponding scaled input row. Take algebra columns \(g_a\) of bound two with \(F g_a=\lambda\) and \(g_a\to g\) in second norm. Such columns are obtained from a minimizing sequence since \(\int g^*g_a=1\) and their uniform norms can tend to one. Substitute \(g_a\) for \(g\) in these kernel columns, keeping the same perturbed solutions. The identity with \(F\) remains exact, the bound is \(O(D e^{L/2})\), and the finite averages converge in second norm. In particular no correction at cost \(\lambda^{-1}\) is used on arbitrary approximants.

For each column \(Z_j\) of \(Z\) and any two indices \(i,k\),
\[
    \left\| J\big(g_i (Z_j)_k-g_k (Z_j)_i\big)\right\|
           \le C bD e^{L/2}\le C e^{-L/2}.                       \tag{EDP4}
\]
Indeed use the algebra approximants in (ECD2) with \(m=3\), the exact kernel column in the first slot, an appropriate coordinate vector in the second slot and \(g_a\) in the last. A lift through \(F\) costs at most \(C qD e^{L/2}\). Applying its multiplier adjoint to \(M_F^*1\) costs an additional factor \(\lambda\). This is the argument of (ECD7), valid also on a closed bidisk exact law by the multiplier calculation itself. The products converge in second norm at each fixed parent, and \(bD e^{L/2}=D^{-1}e^{-L/2}\). Thus (EDP4) is a norm bound, including tests with no global bound.

## 3. The analytic vector and the missing spectral cost

Put
\[
                      e=g\,\operatorname{tr}Z-Zg\in X^3 .
\]
Each entry is a sum of the minors in (EDP4), so \(\|J e\|\le C e^{-L/2}\). Pointwise
\[
 \begin{split}
 e-\mathcal D(Z)&=g\,\operatorname{tr}(QZ)-QZg,\\
 \|\Pi W\|_{\mathrm{HS}}^2
   &=|\mathcal D(W)|^2+\|\Pi WQ\|_{\mathrm{HS}}^2
                          \quad\text{for every matrix }W .
 \end{split}                                                       \tag{EDP5}
\]
In the first line the \(P\) terms cancel. In the second, the two summands in \(\mathcal D(W)\) are orthogonal and \(\Pi W\Pi=\operatorname{tr}(\Pi W)\Pi\) since \(\Pi\) has rank one. Split the input space into \(P,\Pi,Q\) to get the equality. These formulas and \(\|QZ\|\le C_\delta\lambda\|Z\|\) imply
\[
      \|\Pi(Z-H^*)\|^2\ge\|e-\rho_H\|^2-O(\lambda).
\]
All error pairings use only bounded second norms.

For any vector \(w\in X^3\), the minimum over \(x\in X^3\) of
\(\|w-x\|^2+\eta^{-1}\|Jx\|^2\) is
\(\langle B(B+\eta I)^{-1}w,w\rangle\). The minimizer is \(\eta(B+\eta I)^{-1}w\), by \(\|Jx\|^2=\langle Bx,x\rangle\). Apply this calculation with \(w=P_X\rho_H,\ x=e\). The added term is at most \(C e^{-L/2}\) by (EDP4). Including the component perpendicular to \(X^3\), and using (EDP3), proves (EDP1) for algebra \(H\). To pass to global limits use algebra approximants of bound \(D\) and second norm at most three on a tail, scaling the preceding argument by three where needed. At fixed parent the series defines a bounded quadratic form since \(\tau>0\). Every other term is continuous in second norm. This order avoids an assumption about lifting arbitrary global kernel matrices.

For \(H=hI\), the target is \(\rho_H=\bar h g\), while \(Hg=hg\). The sum of the last two terms on the left in (EDP1) is the quadratic form of a positive contraction on the whole second norm space. Replacing \(\bar h g\) by \(hg\) costs at most \(4\|\Im h\|\). In the spectral measure of \(B\) at \(hg\) the full left side after replacement has integrand
\[
                 f(x)=\frac{2x}{1+\tau-x}+\frac{x}{x+\eta},
                     \qquad 0\le x\le1 .
\]
For \(x>0\),
\[
   \frac{x}{f(x)}=(1+\tau+\eta)\frac{u(1-u)}{1+u},
                      \qquad u=\frac{x+\eta}{1+\tau+\eta}.
\]
The maximum of \(u(1-u)/(1+u)\) on \([0,1]\) is \(3-2\sqrt2\) at \(u=\sqrt2-1\). At zero \(x\le (1+\tau+\eta)(3-2\sqrt2) f(x)\) holds as well. Integrating gives (EDP2). Keeping the exact difference
\[
  3-2\sqrt2-\frac{u(1-u)}{1+u}
                      =\frac{(u-(\sqrt2-1))^2}{1+u}
\]
also yields a quantitative constraint on spectral mass away from the maximizing value, weighted by \(f\).

## 4. The linear map and its projected subspace

Use the Hilbert ultraproduct \(\mathcal X\) and the enlarged analytic space \(\mathcal H\) of [R403 §6](2026-12-27-r403-growing-direction-bounds-and-a-finite-kernel-minimization.md). In particular the generators are of bounded second norm and admit global bounds \(D\ge1\) with \(bD^2\to0\). Within the enlarged kernel space take the closed linear span \(\mathcal S_a\) generated by sequences whose entries come from matrices with **algebra kernel approximants** of those bounds at each individual parent. Define the closed subspace
\[
 \mathcal E=\overline{\{\,g\,\operatorname{tr}T-Tg:T\in\mathcal S_a\,\}}
         \ \subset\
 \mathcal H^3\cap(\overline{\mathcal X}^{\,3})^\perp\cap\ker Q .      \tag{EDP6}
\]
Here \(\overline{\mathcal X}\) inside the orthogonal complement denotes the conjugate space. The set being closed on the left is linear. For the inclusion, multiplication by \(g\) preserves \(\mathcal H\). On generators the estimate behind (EDP4) costs \(C bD=o(1)\), so all the minors have zero \(J\) in the limit. Also \(QT=0\) there. Extend by continuity. The space is invariant under multiplication by scalar sequences of a common global bound. For this last assertion multiply approximating algebra kernel matrices by approximating algebra scalars before passing to the closures.

The full representation [R402 (KTR3)](2026-12-27-r402-representing-a-first-projection-by-an-analytic-kernel-matrix.md) holds with its range in \(\mathcal S_a\). Indeed for a generating direction use (EDP3) with the exponent \(1/4\) in place of \(1/2\) in the global bound, allowed by R404 (LAP4). The pre-minimization conclusion of (LAP4) gives the exact limiting projection equation and energy bound (KTR4). The squared global bound of the output times \(b\) is \(O(e^{-L/2})\). To handle a global input at each index, approximate it by an algebra direction within vanishing second norm with the same global bound. All limiting equations are unchanged because the outputs have bounded second norm. Section 2 above gives the required algebra kernel approximants. The linear choice and adjoint argument of R402 §2 now applies in these closed spaces.

For \(u\in\mathcal X^3\) write \(T=T(u)\) for the linear representative in (KTR3) and \(A=T^*g\). Then
\[
 \begin{split}
 e(u)&=g\,\operatorname{tr}T-Tg\in\mathcal E,\\
 \|e(u)\|^2
     &\le \|\Pi T\|^2
      \le \tfrac12\|(I-P_{\mathcal X})\bar u\|^2
             -2\| A-\tfrac12(I-P_{\mathcal X})\bar u\|^2,\\
 \int h\,u^t g &= \langle e(u),g\bar h\rangle
                                      \quad(h\in\mathcal H).
 \end{split}                                                       \tag{EDP7}
\]
The first norm estimate is (EDP5). For the second use \(A\perp\mathcal X^3\) and \(\|\Pi T\|^2+2\|A\|^2\le 2\Re\langle A,\bar u\rangle\) from (KTR3). For the last equation test (KTR3) by \(hI\), then use \(\int h\,g^*Tg=0\), which follows from \(A\perp\mathcal X^3\) and \(hg\in\mathcal X^3\). Only two second norm factors occur in each integral.

In particular the matrix version and the scalar version satisfy
\[
 \begin{split}
 2\sum_{j\ge1}\|J^j(Hg)\|^2+\operatorname{dist}(\rho_H,\mathcal E)^2
       &\le \|H\Pi\|^2\qquad (H\in\mathcal H^{3\times3}),\\
 2\sum_{j\ge1}\|J^j(hg)\|^2
       &\le \|P_{\mathcal E}(g\bar h)\|^2
                                      \qquad (h\in\mathcal H).
 \end{split}                                                       \tag{EDP8}
\]
For the first assertion one can use (EDP3) directly with the exponent \(1/4\) as above, retaining the distance to its actual \(e\in\mathcal E\) by (EDP5). Take the limit first on finite partial sums, extend by continuity from generators, then increase the number of terms. The second assertion is the first at \(H=hI\). It follows also by duality from (EDP7) and the spectral calculation of R404 §4. For example \(g\bar h\perp\mathcal E\) if \(h=g_i\) for a coordinate \(i\). On a generating \(T\) the pairing uses \(\int g_i\operatorname{tr}T\), zero by (SAP2) at cost \(O(bD)\), and \(\int g_i\,g^*Tg=0\). This checks the vanishing conclusion independently against [R398 (TEP1)](2026-12-27-r398-two-perturbations-and-the-first-projection.md).

## 5. Rigidity at the new numerical bound

Work in the limiting spaces. Let \(U=Jg,\ y=\bar U,\ p=\|U\|^2\), and let \(h_+=\mathbf1_{(0,1]}(B)g\), \(w=\|h_+\|^2\) for the limiting \(B=J^2\) on \(\mathcal X\). Thus \(g-h_+\) belongs to the kernel of the **limiting** \(J\). No commutation of a discontinuous spectral cutoff with the ultralimit is required. By (EDP6), \(\mathcal E\) lies in this kernel. If \(w>0\), (EDP8) at \(h=1\), then Jensen on the positive spectral mass of \(g\), give
\[
      1-w\ge\|P_{\mathcal E}g\|^2
              \ge 2\sum_{j\ge1}\|J^j g\|^2
              \ge\frac{2wp}{w-p}.
\]
Here \(p<w\) by finiteness of the series. Thus \(p\le w(1-w)/(1+w)\), recovering (EDP2) at the limit. If \(w=0\) then \(p=0\).

Put \(\gamma=\sqrt2-1\). Equality \(p=\gamma^2\) requires
\[
 \begin{gathered}
   w=\gamma,\qquad B h_+=\gamma h_+,\qquad
   P_{\mathcal E}g=g-h_+,\qquad h_+\in\mathcal H^3,\\
   e(U)=\frac{\gamma^2}{1-\gamma}(g-h_+),\qquad
   T(U)^*g=(y-\gamma h_+)/2,\qquad \Pi T(U)Q=0 .
 \end{gathered}                                                    \tag{EDP9}
\]
Indeed strict convexity of \(x/(1-x)\) gives the single positive spectral value. Saturation of the first comparison gives \(g-h_+\in\mathcal E\). Now \(P_{\mathcal X}y=\gamma h_+\). By (EDP7),
\[
 \gamma^4=|\langle e(U),g\rangle|^2
     \le (1-\gamma)\|e(U)\|^2
     \le (1-\gamma)\| (I-P_{\mathcal X})y\|^2/2
     =(1-\gamma)^2\gamma^2/2=\gamma^4 .
\]
This gives equality in both norm inequalities of (EDP7) and in the projection Cauchy–Schwarz inequality, proving the second line of (EDP9).

These are restrictions at a new numerical extremum. Failure does not by itself require attaining it. For instance the scalar inequality in \(p,w\) still allows arbitrarily small positive \(p\). One next test is to apply (EDP7) to inputs \(J(hg)\) simultaneously over analytic \(h\) and use invariance of \(\mathcal E\) under bounded multipliers to constrain the projection of \(g\bar h\). For a limiting spectral projection of \(g\), one must justify any membership in \(\mathcal H\) used in a product. The proof of \(h_+\in\mathcal H^3\) above uses equality. No vanishing theorem at first degree or solution of the full problem is claimed.
