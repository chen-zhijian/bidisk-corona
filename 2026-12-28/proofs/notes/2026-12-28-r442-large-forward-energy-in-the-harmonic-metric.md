# R442. Large forward energy in the harmonic metric

28 December 2026. Endpoint. This checks a possible route to [R002 (P15)](2026-12-26-physical-projections.md) through [R161 (HM4)–(HM6)](2026-12-26-harmonic-metrics-on-dual-tests.md). There are two different integrals. The example concerns the second one below.

## 1. Statement

Use a row \(F\in A^{1\times m}\), \(A=A(\mathbb D^2)\), with \(\delta\le |F|\le1\) on the closed bidisk. Use regular probabilities with continuous strictly positive density and first marginal normalized Haar. Write \(dA_0=dx\,dy/\pi,\ \ell(b)=\log(1/|b|^2)\). The [P01 (19)](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex) error is
\[
       \int (F-E_0)g\,d\mu=0\quad(g\in A^m),\qquad
       \operatorname*{ess\,sup}_{\zeta}\|E_0\|_{2,\mu_\zeta}
                                  \le \rho .
\]
The R002 target at equality concerns \(\int\ell\|A_F'D_F^*\|^2dA_0\) with **Wold** symbols and discrepancy. Instead use \(x=1\) and the **harmonic** Toeplitz metric of R161. Let \(A_b\) be multiplication by \(F(b,\cdot)\) on \(H_b=H^2_w\) with weight \(P_b^z\mu\) in the second coordinate. Use \(G\) for the Gram operator, \(\#\) for the metric adjoint, \(B=G^{-1}\partial G,\ L=\partial+B\) and
\[
 h=\mathcal M_F^*1,\quad
 Y|_{\mathbb T}=A_\zeta^\#1-h,\quad \partial(GY)=0,\quad
 V=(A_b A_b^\#)^{-1} A_b Y,\qquad \Delta=Y-A_b^\# V .
\]
Here \(h\) uses the full analytic closure. Define
\[
      \mathcal I_H(F,\mu)=
         \int_{\mathbb D}\ell\|LV\|_{H_b}^2\,dA_0 .
\]
The tempting estimate is that \(\mathcal I_H\) is small when the full adjoint is small. The following opposite conclusion uses the same row class.

**Conditional obstruction.** Given any sequence of these P01 tests with \(\rho\to0\), and any finite numbers \(D_j\uparrow\infty\), there is another sequence of regular P01 tests, still at **the original length and gap**, with \(\rho'\to0\) and
\[
                        \mathcal I_H(F'_j,\mu'_j)>D_j .           \tag{HFE1}
\]
One may take strictly positive trigonometric polynomial densities. Only the first marginal is required to be Haar. Each \(F'_j\) is a composition of the corresponding \(F_j\) on a tail. Thus under \(S_z\le1\) the conclusions of P01 (20) still apply. This conditional statement gives no failing row. An unconditional calculation below already gives divergence with small Koszul defect and a fixed nonzero first adjoint.

For the formula to be used pointwise, note
\[
       LV=(A_bA_b^\#)^{-1}
           (\partial A_b+B A_b-A_b B)\Delta .                   \tag{HFE2}
\]
Indeed \(A_b\Delta=0,\ L\Delta=-A_b^\# LV\), by the product rule for the metric adjoint and \(LY=0\). This also recovers the sign of (HM6) on writing \(\Delta=JU\). All inverses here are bounded uniformly for the class by the frozen disk inverse. R161 (HM2) controls the adjoint of the operator in parentheses on dual sections.

## 2. A diagonal summand

First fix one row \(F\) whose direction is nonconstant. Choose an interior center \(v\), \(|v_i|<1/4\), and coordinate direction \(e_l\) such that
\[
       R(t)=F(v+t e_l),\qquad a=R(0),\quad d=R'(0),\quad
       d_\perp^*=(I-a^*a/|a|^2)d^*\ne0 .
\]
Such a choice exists, since vanishing of all the first order minors on the smaller bidisk would give locally constant projective direction by taking component ratios. Analytic continuation would give fixed direction throughout. Rows of fixed direction admit an algebra inverse of norm at most \(1/\delta\), so are excluded on a tail by (19).

For large \(n\), put \(s=1-n^{-1/2}\), \(\alpha=(\log n)^{-1/8}\), and use
\[
       F_0(z,w)=R(\alpha(z+w^n)), \qquad
       d\mu_0=P_{s\zeta}(w)\,dm(\zeta)dm(w).
\]
This is individually regular. At \(b\) the fiber measure is \(P_u\,dm\), \(u=sb\), by the Poisson formula. It represents evaluation at \(u\), with norm-one evaluation vector \(1\). The boundary torus probability represents evaluation at \((0,0)\) on \(A\), hence \(h_0=a^*1\). Directly,
\[
       Y_0=(F_0(b,u)^*-a^*)1 .
\]
Indeed the boundary values are right, and \(G1\) is anti-analytic by the moments of \(P_u\). In particular \(Y_0\), \(\Delta_0\) and the Koszul defect \(J^\#Y_0\) all have norm \(O_F(\alpha)\) uniformly. With \(A_b\) now for \(F_0\), \(\|A_b-a\|\le C_F\alpha\); thus the orthogonal projection \(I-A_b^\#(A_bA_b^\#)^{-1}A_b\) differs by \(O_F(\alpha)\) from \(I-a^*a/|a|^2\). Consequently
\[
        \Delta_0(u)=\alpha\bar b\,d_\perp^*
                         +O_F(\alpha s^n+\alpha^2) .             \tag{HFE3}
\]
All constants in this section may depend on the fixed row and center.

For \(\beta_u(w)=(w-u)/(1-\bar u w)\),
\[
 \partial_b\log P_u(w)=\frac{s\overline{\beta_u(w)}}{1-|u|^2},
 \qquad
 B y=\frac{s}{1-|u|^2}\frac{y-y(u)}{\beta_u} .
\]
The second formula follows by compression, since multiplication by \(\beta_u\) is isometric with range the kernel of evaluation at \(u\). In particular
\[
    [B,A_b]\Delta_0=\frac{s}{1-|u|^2}
         \frac{F_0(b,w)-F_0(b,u)}{\beta_u(w)}\,\Delta_0(u).
\]
The numerator row difference equals \(\alpha(w^n-u^n)(d+O_F(\alpha))\), by the integral of the derivative on a segment. Its scalar factor \((w^n-u^n)/\beta_u\) has squared norm \(1-|u|^{2n}\). Since \(d d_\perp^*=\|d_\perp^*\|^2>0\), (HFE3) gives norm at least \(c_F\alpha^2/(1-|u|^2)\) for the commutator term on \(|b|\ge1/2\) for large \(n\). The other term \((\partial A_b)\Delta_0\) costs \(O_F(\alpha^2)\). On \(r_0\le|b|\le s\) with \(r_0<1\) fixed sufficiently close to one, \(1-|u|^2\le2(1-|b|^2)\). As \(A_bA_b^\#\le I\), (HFE2) gives
\[
    \int_{r_0\le|b|\le s}\ell\|LV_0\|_{H_b}^2dA_0
                    \ge c'_F\alpha^4\log n\longrightarrow\infty .  \tag{HFE4}
\]
Here \(\int_{r_0^2}^{s^2}-\log t\,dt/(1-t)^2\gtrsim\log n\). This computation alone has \(\|h_0\|=|a|\ge\delta\).

## 3. Realizing the sum by composition

Fix one original regular test, a mass \(0<\xi<1\) and then \(n\) so large that (HFE4) exceeds \(2(D+1)/\xi\) and \(|v_i|+2\alpha\le1/2\). Take real \(r,t\uparrow1\) with \(1-t=o(1-r)\) and put
\[
       p(w)=(1+\beta_r(w))/2,\qquad
       \Phi(z,w)=(1-p(w))(z,w)+p(w)^2
                     \big[v+\alpha(z+\beta_t(w)^n)e_l\big].
\]
This maps the closed bidisk into itself since \(|1-p|^2+|p|^2\le1\) implies \(|1-p|+|p|^2/2\le1\). Use the row \(F'=F\circ\Phi\) and probability
\[
       \mu'=(1-\xi)\mu+\xi(\mathrm{id},\beta_t^{-1})_*\mu_0 .
\]
They have the prescribed gap, upper bound and marginal. In the original variables \(p\to0\) off \(w=1\); in the second variables \(p(\beta_t^{-1}(w))\to1\) off \(w=-1\), by the formula for composed real automorphisms. Thus in these two sets of variables the row converges to \(F,F_0\), respectively, a.e. in \(w\) uniformly in \(z\) on the closed disk. The derivatives in the first variable converge on compact subdisks by Cauchy's formula.

To see (19), prescribe the measure \((F'-E')\mu'=(1-\xi)(F-E_0)\mu\). On the two summands the error is the conditional average of \(E_0+F'-F\) and \(F'\) in their respective variables. By Jensen the conditional second norm is at most \(\rho+o(1)+\sqrt\xi\), uniformly a.e. in \(\zeta\), by the bounded density of the fixed original law and the stated uniform convergence in \(z\) for a.e. \(w\).

We justify passage of (HFE2) to the sum. Embed each mixed \(H_b\) isometrically as the closed analytic graph of
\(f\mapsto(f,f\circ\beta_t^{-1})\) in the direct sum of the two fixed fiber spaces with weights \(1-\xi,\xi\). Use the same convention on the full analytic closures on the torus. In either case the orthogonal graph projections converge strongly to the identity. Indeed for polynomial inputs \(f,g\) take \((1-p)f+p(g\circ\beta_t)\), with the first variable unchanged. The two components converge by dominated convergence. Density and contractivity prove the assertion for all inputs. All such tests are in the analytic closures and both summand densities are fixed at this step.

In the direct sums the full multiplication operators and their adjoints converge strongly to the two limiting multiplications and their adjoints, by dominated convergence and compression of the ambient operators. On a fixed interior fiber the same is true for their first derivatives. Compressing to the graphs does not change the strong limits. In particular \(h'\) converges to the sum vector \((h,h_0)\). At fixed \(b\), \(Y'(b)\) is obtained by taking the ambient field \(F'^*-h'\) on the two summands, averaging conditionally in \(z\) at fixed \(w\) for the laws tilted by \(P_b\), and projecting to the analytic fiber graph. This follows by pairing the Poisson integral of \(GY\) with each analytic fiber test. The averaging maps are fixed bounded maps from the original ambient second norms at this \(b\). Thus \(Y'(b)\) converges to \((Y(b),Y_0(b))\). Likewise the mixed \(B\) is the compression of the two fixed connections, by differentiating the Gram forms on fixed graph vectors. The inverses of \(A_bA_b^\#\) on the graphs converge strongly after extending the positive operators by the identity off the graphs, by the common lower bound. These facts prove convergence in (HFE2) at every interior \(b\).

Fatou on the fixed annulus of (HFE4) gives liminf at least \(\xi\) times that integral, so a sufficiently late finite choice gives energy there greater than \(D+1\). There is no simultaneous limit of \(n\) and the two automorphisms.

## 4. Regularization and scope

At this fixed choice approximate the continuous positive density by product Fejér convolution. The approximations preserve the first marginal, are positive trigonometric polynomials, and converge uniformly in relative error. Keep the annihilating measure \((F'-E')\mu'\) fixed, changing its density to define the new error. The conditional second norm changes by \(o(1)\), by the uniform ratios and the bound on \(F'\). On fixed ambient spaces the Gram forms converge in operator norm, as do their derivatives at each interior \(b\). Weighted analytic projections converge in operator norm by the formula \((P M_\rho|_H)^{-1}P M_\rho\) on the unweighted spaces for a fixed positive lower bound, with \(P\) the unweighted projection. The Poisson formula for \(GY\) and (HFE2) give convergence at each interior \(b\), so Fatou again preserves a strict bound \(>D\). Let \(\xi_j\downarrow0\) and take each approximation sufficiently late for error at most \(\rho_j+2\sqrt{\xi_j}\). This proves (HFE1).

The example does not concern a bound after removal of small mass, a signed pairing, or the actual Wold integral in (P15). A direct alternative is to apply Green in Wold coordinates to the component perpendicular to the pointwise Koszul range and test its coupling to \(X'\), avoiding the norm of the entire derivative in (HFE2).
