# R510. Stable radial estimates from angular interpolation

28 December 2026. Endpoint. The target here is to retain useful information from R509 (EP5) when unselected rays have positive mass. We obtain an estimate for the radial **measures**, valid even for singular probabilities and arbitrary angular sets. There is also a high-coefficient estimate for a specified enlarged weight. The cost of angular interpolation is included.

## 1. A single-circle calculation

Use normalized angular measure \(dm\). For finite positive measures on the circle write
\[
 d_H(\nu,\xi)=\|\sqrt{d\nu/d\omega}-\sqrt{d\xi/d\omega}\|_{2,\omega}
\]
with any common dominating measure. This definition is independent of the choice by the chain rule and has the triangle inequality. Let
\[
 B_d(\nu)=\sup_{H\in A(\mathbb D),\ \int |H|^2d\nu\le1}
                  \left|\int t^d H\,d\nu\right| .
\]
For any integer \(d\ge0\),
\[
 \min_{\deg P<d}d_H(\nu,|P|^2dm)\le B_d(\nu).                    \tag{SA1}
\]
Use just the zero polynomial when \(d=0\). If \(\nu=|c|^2dm\) with \(c\) a polynomial without zeros in the open disk, then
\[
                B_d(\nu)=\|P_{\ge d}c\|_2 .                    \tag{SA2}
\]
Indeed \(cH\) is dense in Hardy space as \(H\) varies. For example \(c(t)/c(rt)\to1\) in \(L^2\) as \(r\uparrow1\), by the root factorization and the uniform bound \(2\) for each factor \((1-u)/(1-ru)\), \(|u|\le1\). Pair with \(c\) after the shift \(t^d\). Taking the first \(d\) coefficients and using the modulus inequality proves (SA1) here.

Averages of rotations of \(\nu\) have \(B_d\) no larger, by the rotation identity and Cauchy–Schwarz. Convolve with positive approximate identities of trigonometric polynomial type, adding a vanishing positive constant if needed (for \(d>0\) this does not increase \(B_d\)). Factor by pairing the reciprocal conjugate roots as in R509. The approximating polynomials of degree below \(d\) have bounded coefficient norm, hence a convergent subsequence. For weak convergence of finite measures the squared distance is lower semicontinuous. Indeed it equals the supremum over positive continuous \(u\) of
\[
           \int (1-u)d\nu+\int(1-1/u)d\xi.
\]
Pointwise optimization gives equality with positive measurable functions, first clipped to \([1/L,L]\) and then with \(L\to\infty\). Approximation in \(L^1(\nu+\xi)\) by continuous functions with the same clipping gives the formula. This proves (SA1) including the singular case. The minimum exists by finite-dimensional compactness of bounded sublevels.

## 2. Stability for a bounded relative law

Let \(F\in A(\mathbb D^2)^{1\times m}\) with \(\delta\le |F|\le1\) on the closed bidisk. Assume the torus probability \(\mu\) satisfies
\[
               |\int FV\,d\mu|\le h\int|V|\,d\mu
                \quad(V\in A(\mathbb D^2)^m),\qquad 0\le h\le1 .
\]
Use coordinates \(t=z,\eta=w/z\). For distinct selected angles \(\lambda_i\), let \(\mu_i\) be the measure in \(t\) at exactly \(\eta=\lambda_i\), with its actual mass, and \(\mu_*\) the rest. For each \(i\) let \(\ell_i\) be an analytic polynomial of degree at most \(d\) taking the value 1 at \(\lambda_i\) and 0 at the other selected angles. Set
\[
 R_i(E)=\int_{t\in E}|\ell_i(\eta)|d\mu_*,\qquad
 \nu_i=\mu_i+R_i,\quad
 L=\sup_{|\eta|=1}\sum_i|\ell_i(\eta)| .
\]
With \(K\ge1\) a disk inverse bound at this length and gap, we have
\[
 \begin{split}
 B_d(\nu_i)^2&\le K^2 h^2\mu_i(\mathbb T)
                     +(1+K+Kh)^2R_i(\mathbb T),                 \tag{SA3}\\
 \left(\sum_i\min_{\deg P_i<d}d_H(\mu_i,|P_i|^2dm)^2\right)^{1/2}
       &\le Kh+(2+K+Kh)\sqrt{L\mu_*(\mathbb T^2)} .             \tag{SA4}
 \end{split}
\]
To prove this let \(U_i\) solve \(F(t,\lambda_i t)U_i(t)=1\) in the disk algebra at bound \(K\). Use the bidisk column
\[
             z^d\ell_i(w/z)H(z)U_i(z).
\]
Its pairing on the selected rays integrates to \(\int t^d H\,d\mu_i\). Subtract the other rays, then add \(\int t^d H\,dR_i\). The resulting absolute bound is
\(Kh\int|H|d\mu_i+(1+K+Kh)\int|H|dR_i\).
Apply Cauchy–Schwarz on the disjoint sum. For (SA4) use (SA1), the triangle inequality and \(d_H(\mu_i,\nu_i)^2\le R_i(\mathbb T)\). Also \(\sum_i R_i(\mathbb T)\le L\mu_*(\mathbb T^2)\). If the original law is from R509, each \(\nu_i\) has a trigonometric polynomial density, so (SA3) bounds the high coefficients of its outer factor by (SA2).

For \(q\ge1\) angles with mutual circular distances at least \(\kappa/q\), one can take \(d\le C_\kappa q,\ L\le C_\kappa\). Use the polynomials
\[
        H_i(\eta)=\left(N^{-1}\sum_{j=0}^{N-1}(\bar\lambda_i\eta)^j\right)^2
\]
with \(N=\lceil C(1+1/\kappa)q\rceil\). In circular distance \(x\) to \(\lambda_i\), their moduli are at most \(\min(1,\pi^2/(Nx)^2)\). Summing by distance gives a uniform bound for the sum and an off-diagonal row sum below \(1/2\) at every node for \(C\) large. Multiply the row \((H_i)\) on the right by the inverse evaluation matrix, of maximum absolute row sum at most two. This proves the assertion. Without separation the exact Lagrange polynomials always give \(d=q-1\), with \(L\) retained.

## 3. Test of a stronger interpretation

Small added mass alone does not give continuity of polynomial outer factors in \(H^2\). For example take a nonnegative continuous bump \(g_j\) on an arc of length tending to zero, with \(\int g_j dm=1\), and approximate \(e^{-2g_j}\) by a positive trigonometric polynomial \(u_j\le1\) with relative error at most \(1/j\) (use positive approximate identities). Then \(u_j dm\to dm\) in total variation, but the outer polynomial with value positive at zero has constant coefficient \(\exp(\tfrac12\int\log u_j dm)\to e^{-1}\) by the root formula. Its squared tail beyond the constant tends to \(1-e^{-2}\). The added density \(1-u_j\) has vanishing mass. This tests the proposed continuity step only. It does not furnish a small-\(h\) parent.

The bounds still allow low-degree radial concentrations depending on the selected count, and \(L\) can be large. The next test is to quantify simultaneous angular averaging with the actual oscillation of the parent and use the exact degrees of delayed moment extremizers.
