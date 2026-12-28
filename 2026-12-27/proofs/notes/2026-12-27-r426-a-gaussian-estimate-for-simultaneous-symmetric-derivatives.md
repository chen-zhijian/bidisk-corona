# R426. A Gaussian estimate for simultaneous symmetric derivatives

27 December 2026. Endpoint. Working proof conditional on failure. We give a bound on the original bidisk for a simultaneous system whose relative weights **increase** like the square root of the order. This uses commutation, and the normal direction of the row saves one full dimension. The bound applies on every law. It yields a near-isometric holomorphic family at small relative radius and a factorial gain for tensors. For large relative radii the polynomial bound of [R409](2026-12-27-r409-holomorphic-shift-families-and-inverse-costs-of-every-tensor-power.md) is preferable for the individual tensor costs.

## 1. System and result

Use the selected bidisk algebra rows of [R199 §1](2026-12-26-stability-under-analytic-row-perturbations.md) with fixed length \(m\ge2\), closed bidisk gap \(\delta-o(1)>0\), upper bound one and inverse cost \(M\to\infty\). Set
\[
   \lambda=M^{-1},\qquad q=(1+\log M)(1+\log(1+\log M))^2,
         \qquad b=\lambda q.
\]
All numerical vector norms are Euclidean, matrix and tensor norms are square sums in ordered slots. Write \(E_i=\operatorname{Sym}^i\mathbb C^m\), \(E_0=\mathbb C\), and \(P_i\) for orthogonal symmetrization on \(i\) slots. For integer \(k\ge1\), \(t\ge1\), consider algebra arrays with
\[
 \begin{gathered}
 Y_i\in A(\mathbb D^2)\otimes\mathbb C^m\otimes E_i,\qquad
 FY_0=1,\quad
 FY_i=\lambda\sqrt{i/t}\ P_i Y_{i-1}\quad (1\le i\le k).
 \end{gathered}                                                     \tag{GSD1}
\]
The new slot of \(Y_i\) is distinguished. Only the remaining \(i\) slots are symmetric. The symmetrization on the right is essential. This is a different constraint from the ordered one of [R417](2026-12-27-r417-ordered-derivatives-and-simultaneous-estimates-on-a-bidisk-law.md).

On a tail with constants depending only on the starting class, put
\[
 D=1-\frac{m-1}{t}-C b\sqrt{(k+m)/t}.
\]
Whenever \(D>0\), the following bound holds:
\[
 \boxed{\qquad
   \inf_{\text{(GSD1)}}\ \left\|\left(\sum_{i=0}^k |Y_i|^2\right)^{1/2}
               \right\|_\infty \le M/\sqrt D .
          \qquad}                                                 \tag{GSD2}
\]
In particular on this range, for the algebra inverse cost \(M_{k+1}\) of \(F^{\otimes(k+1)}\),
\[
                  M_{k+1}\le M^{k+1}\sqrt{\frac{t^k}{k!\,D}} .      \tag{GSD3}
\]
Indeed contract (GSD1) successively by copies of \(F\), which does not see symmetrization. The column \(M^k\sqrt{t^k/k!}\,P_{k+1}Y_k\) is an inverse.

## 2. A family of inequalities on any law

Fix any torus probability \(\mu\). Denote \(X=\overline{A(\mathbb D^2)}^{L^2(\mu)}\) and \(P=P_X\), acting also on arrays. Write \(T=M_F^*/\lambda:X\longrightarrow X^m\). It is the compression of multiplication by \(F^*/\lambda\). For every \(w\in\mathbb C^m\) and \(a\in X\),
\[
            \|(T-w)a\|^2\ge (1-C b |w|)\|a\|^2.                  \tag{GSD4}
\]
Here \(w\) acts by the constant column. For \(b|w|\) small apply the descent comparison in R199 §1 at the algebra displacement \(-\lambda w^*\). Testing by a near-minimal algebra inverse of the shifted row gives the lower bound for its multiplier adjoint. Increase \(C\) to make the right side nonpositive outside this range. In particular no choice of inverse depending measurably on \(w\) is needed.

Take independent centered complex Gaussian coordinates \(z_j\) with density \((\pi t)^{-1}e^{-|z_j|^2/t}\) in the plane. In what follows \(\|\cdot\|\) includes the Gaussian integral as well as the law. For a holomorphic \(X\)-valued polynomial \(a(z)\) of degree at most \(k\), put
\[
 w=\bar z/t,\qquad
 V=(T-\partial)a,\qquad U=(\partial-w)a,\qquad
            \partial=(\partial_{z_1},\ldots,\partial_{z_m})^t.
\]
Each component of \(U\) is orthogonal in \(z\) to every holomorphic polynomial, and for almost every base point,
\[
      \mathbb E_z\, U U^* = t^{-1} I_m\ \mathbb E_z |a|^2 .        \tag{GSD5}
\]
Indeed integration by parts gives \((\partial_{z_j}-\bar z_j/t)^*=-\partial_{\bar z_j}\) on polynomials. Apply this adjoint to holomorphic tests and to \(U_i\). Thus \(\|U\|^2=m\|a\|^2/t\).

Use the gap and the pointwise rank-one projection \(Q=F^*F/|F|^2\). Correct the test by
\[
             h=\lambda P(F U/|F|^2).
\]
This is analytic in the base in the sense of \(X\). We have
\[
  Th=P Q U,\qquad \|h\|\le C_\delta\lambda\|U\|,
   \qquad \|U-Th\|^2\le (m-1)\|a\|^2/t .                         \tag{GSD6}
\]
For the identity use \(P F^* P=P F^*\) by analyticity of \(F\). For the bound use \(U-Th=P(I-Q)U\) and (GSD5). Both \(h\) and \(Th\) retain orthogonality to holomorphic polynomials in \(z\). So does \(w h\), by moving that conjugate coordinate to the test. Consequently
\[
          \|(T-w)(a-h)\|^2=\|V\|^2+\|U-Th+wh\|^2 .
\]

For completeness, on holomorphic polynomials of degree at most \(k\), multiplication by \(|w|\) has norm at most \(\sqrt{(k+m)/t}\), as follows by integrating monomials. On \(U\) we need only
\[
                  \||w|U\|\le C_m \sqrt{(k+m)/t}\ \|U\|.
\]
To check this, decompose \(a\) into monomials \(z^\alpha\) and apply \(\partial_j-\bar z_j/t\) to each. For a fixed \(j\) the outputs from different \(\alpha\)'s are orthogonal even after radial weighting, by the separate rotations. In coordinates other than \(j\) the mean of \(|z_i|^2/t\) under the squared output is \(\alpha_i+1\). In coordinate \(j\) the output for exponent \(n\) is \(z_j^{n-1}(n-|z_j|^2/t)\), with the continuous interpretation at \(n=0\). Its mean of \(s=|z_j|^2/t\) is \(n+2\), by integrating \(s^{n-1}(n-s)^2 e^{-s}\), also valid at zero exponent. Thus the squared bound holds even with \((k+m+1)/t\). It follows by the base compression that \(\||w|h\|\le C_{m,\delta}\lambda\sqrt{(k+m)/t}\ \|U\|\).

Assume \(b\sqrt{(k+m)/t}\le1\), as we may when \(D>0\). Integrate (GSD4) with input \(a-h\). By orthogonality \(\|a-h\|^2\ge\|a\|^2\), and
\(\int |w|\,|a-h|^2\le C_{m,\delta}\sqrt{(k+m)/t}\,\|a\|^2\)
by Cauchy–Schwarz. The last term \(wh\) on the output costs \(O_{m,\delta}(\lambda\sqrt{(k+m)/t})\|a\|^2\) in the squared estimate by (GSD6) and \(t\ge1\). We obtain
\[
                         \|V\|^2\ge D\|a\|^2.                     \tag{GSD7}
\]
Keeping the full uncorrected \(U\) would give \(m\) in place of \(m-1\).

## 3. Passing to simultaneous algebra solutions

Write \(a(z)=\sum_{i=0}^k Z_i^t z^{\otimes i}/\sqrt{i!\,t^i}\) with \(Z_i\in X\otimes E_i\). This is an isometric identification by Gaussian monomial integration. Differentiation acts by \(\sqrt{i/t}\) times the inclusion \(E_i\hookrightarrow\mathbb C^m\otimes E_{i-1}\) at positive level \(i\). Thus (GSD7) reads
\[
  \sum_{i=0}^k \left\|T Z_i-\sqrt{(i+1)/t}\ Z_{i+1}\right\|^2
                     \ge D\sum_{i=0}^k \|Z_i\|^2,\qquad Z_{k+1}=0.
\]
The map on the left before squaring is the adjoint of the system operator in (GSD1) divided by \(\lambda\). Its lower bound proves existence in \(X\) for **all** right sides, at norm cost at most \(M/\sqrt D\) times the second norm of the right side. In particular use \(1\) at level zero and zero otherwise.

On each fixed law approximate this solution by algebra arrays, correcting all equation errors successively by multiplication by a fixed algebra inverse, as in R417 §1. The correction tends to zero in second norm at this fixed finite system. To pass to the uniform norm, the continuous real functions pointwise majorizing \(\sum |Y_i|^2\) for some feasible algebra array form a convex upper set on the torus. If the uniform infimum exceeded \(M/\sqrt D\), separate the set from the open lower set strictly below an intermediate squared constant. The separator is positive and normalizes to a probability, contradicting the second norm bound. The maximum principle transfers the uniform array estimate to the closed bidisk, proving (GSD2).

## 4. Evaluation as a holomorphic family

Let \(R\ge0\) and
\[
        \omega=R (tR^2)^{k/2}/\sqrt{k!\,D}<1 .
\]
On the Euclidean ball \(|u|\le R\), the infimum joint norm of algebra-valued holomorphic solutions of \((F-\lambda u^t)H(u)=1\) on a neighborhood of the ball is at most
\[
             \frac{M\exp(tR^2/2)}{\sqrt D(1-\omega)}.             \tag{GSD8}
\]
Indeed use arrays arbitrarily close to the bound in (GSD2) and put
\[
         H_0(u)=\sum_{i=0}^k\frac{t^{i/2}}{\sqrt{i!}}\,
                            Y_i[u^{\otimes i}],
\]
contracting the last \(i\) slots bilinearly. Cauchy–Schwarz gives the exponential factor, and (GSD1) telescopes leaving only
\(-\lambda t^{k/2}u^tY_k[u^{\otimes k}]/\sqrt{k!}\)
as error in the pairing. Its norm is at most \(\omega\) plus arbitrarily small slack. Divide by the pairing in the algebra using a geometric series, valid on a neighborhood by strictness. In particular the same construction applies to analytic algebra substitutions that land in this ball.

For fixed \(R>0,\ t>m-1\), take \(k\to\infty\) slowly with \(b\sqrt{k}\to0\). The upper limit of the cost divided by \(M\) is at most
\(\exp(tR^2/2)/\sqrt{1-(m-1)/t}\).
For small fixed \(R\) choose \(t=\sqrt{m-1}/R\), giving \(1+\sqrt{m-1}\,R+O_m(R^2)\) as \(R\downarrow0\) after the sequence limit. This uses only the bidisk and constant shifts for (GSD4). At large \(R\) the exponential bound need not be competitive with R409.

These estimates concern relative shifts of physical size \(\lambda R\). They do not permit sending \(R\) to infinity while keeping the cost near \(M\). A next test is to vary the Gaussian variance with the order, or use a non-Gaussian weight, and to keep the gain from the non-normal analytic directions in (GSD6). Such a gain would need a uniform estimate on every law in the separation argument. The present estimates do not establish strictness.
