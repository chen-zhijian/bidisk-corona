# R266. Many simultaneous copies of the weighted spectral test

27 December 2026, approximation. Working proof. The finite matrix in [R132](2026-12-26-reciprocal-semigroup-matrices.md) admits a test by any prescribed growing singular-value index below the envelope, on the actual wandering space. A second statement transfers the entire scalar spectral distribution for a fixed torus problem to a rectangle of targets in operator norm. This uses the power substitution in [R178](2026-12-26-local-laurent-budgets-on-the-semigroup.md), without requiring divisibility of \(N\) by a substitution degree.

## 1. Statements

Use [P01 (3)](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex) with \(L(N)=N^{1/4}\), fixed length \(m\), and \(\delta\le |F|\le1\) on the whole closed bidisk. For \(c=N(N-1)\), let \(S\) be the truncated shift below \(c\), \(p=\rho\circ\gamma_N=|a|^2\) with \(a\) the outer polynomial, and \(X_a=a(S)\operatorname{span}\{t^j:j\in\Gamma_N,\ j<c\}\). Put
\[
 R=(F\circ\gamma_N)(S)|_{X_a^m},\quad Z=S^N|_{X_a},\quad
 W=\ker Z^*,\quad P_h=\mathbf1_{[0,h^2]}(RR^*).
\]
For every integer sequence \(1\le q=q(N)=o(N^{1/4})\), with singular values in decreasing order and zero padding,
\[
 \boxed{\displaystyle
 B_z=\lim_{h\downarrow0}\liminf_{N\to\infty}
       \sup_{F,\rho} s_q(P_h|_W)
    =\lim_{h\downarrow0}\limsup_{N\to\infty}
       \sup_{F,\rho} s_q(P_h|_W).}                              \tag{SC1}
\]
These are suprema over the original admissible tests. There is also a finite-budget version with
\(e_K(v)=\inf_{\|x\|\le K}\|v-Rx\|\) and \(B_z(K)\) the worst \(L^2\) error at budget \(K\) before the limit,
\[
 B_z(K)=\lim_{N\to\infty}\sup_{F,\rho}
       \sup_{\substack{Y\subset W\\\dim Y=q}}
         \inf_{v\in Y,\ \|v\|=1}e_K(v).                         \tag{SC2}
\]
An empty subspace choice has value zero. There is no increase of the budget in (SC2).

## 2. A uniform upper estimate on the wandering space

For any unit \(v\in W\) the law \((\gamma_N)_*(|v|^2dm)\) belongs to \(\mathcal P_z\). Indeed multiplying \(v\) by an algebra test restricted to the curve and truncating below \(c\) preserves \(X_a\), and multiplying also by \(t^N\) gives a vector in \(Z X_a\). The discarded terms are orthogonal to \(v\). Test the finite problem by the componentwise truncation of \(v(G\circ\gamma_N)\), for any feasible column \(G\) on this new law. This gives
\[
                    e_K(v)\le B_z(K),\qquad
              \|P_h v\|\le B_z(K)+hK.                          \tag{SC3}
\]
No polynomial density is needed for the new law. These bounds prove both upper estimates.

## 3. Simultaneous transfer at unchanged budget

Fix torus data \(F_*,\lambda_*=\rho_*dm_2\in\mathcal P_z\) with the given parent gap, \(\rho_*\) a strictly positive trigonometric polynomial. Set
\[
 F=F_*(z^q,w^q),\quad \rho=\rho_*(z^q,w^q),\quad
 {\cal C}_q=\operatorname{span}\{z^i w^j:0\le i,j<q\},\quad
            V_N H=a(H\circ\gamma_N).
\]
Use the Haar norm on \({\cal C}_q\). These lifted data are admissible for all sufficiently large \(N\), since the power substitutions preserve the closed-bidisk gap and the moment condition by averaging over rotations. All required degrees are \(o(N^{1/4})\), and the density bounds are fixed. The map \(V_N\) takes values in \(X_a\) without truncation since \(\deg a+(2N+1)q<c\) eventually. It is isometric. Indeed the integral of \(|H|^2\rho\) on the curve equals its torus integral by the degree bound, and rotation averaging kills the off-diagonal terms.

Moreover \(V_N\operatorname{span}\{1,w,\ldots,w^{q-1}\}\subset W\). For these targets testing \(t^N a\) times a semigroup monomial against \(a w^j\) reduces to integrating \(z^{1+b}w^{l-j}\rho\) on the curve with \(b,l\ge0\). Since the lower frequencies exceed \(-N\) in each variable, only the origin can contribute from the resonance lattice \(\mathbb Z(N+1,-N)\). The torus mean is zero by rotation averaging, since a multiple of \(q\) strictly above \(-q\) is nonnegative and the first power remains positive.

For every fixed \(K>0\) we claim
\[
 \sup_{\|H\|_2=1,\ H\in{\cal C}_q}
       |e_K(V_N H)-b_K(F_*,\lambda_*)|\longrightarrow0.         \tag{SC4}
\]
For the upper bound take a fixed feasible polynomial column \(G_*\) with slack and error arbitrarily near the infimum. Use the finite truncation of \(a H G_*(z^q,w^q)\) on the curve. Its norm is at most \(K\) by the same integral calculation as for \(H\). For the residual \(H(1-F_*G_*)(z^q,w^q)\), first approximate the fixed residual uniformly by a polynomial. Its lifted weighted norm after multiplication by \(H\) then agrees with its base norm for all sufficiently large \(N\). The approximation cost is uniform since \(\|V_N H\|=1\). Quotient contraction proves the upper bound.

For the lower bound take \(x\in X_a^m,\ \|x\|\le K\) and its lift \(g=x/a\in H_{\Gamma_N}^m\). This is the exact norm lift in (RM1), since \(a\) is invertible in the disk algebra and \(t^c H^2\subset H_{\Gamma_N}\). With \(f=F\circ\gamma_N\) we have
\[
       H\circ\gamma_N-fg=\frac{V_N H-Rx}{a}+y,\qquad y\in t^cH^2.
\]
Apply the transfer operator \(\mathcal J\) of P01 Theorem 1 with product Fejér kernel \(\Phi_D\) of degree \(D=\lfloor N/4\rfloor\), integrating against **unweighted** curve Haar. The crucial point is
\[
                  \mathcal J y=0,\qquad (2N+1)D<c              \tag{SC5}
\]
for large \(N\), since every retained coefficient probes only a Fourier index of absolute value \(\le (2N+1)D\). No inverse on this discarded tail is needed.

Write \(\lambda=\rho\,dm_2\). The frequency argument of P01 makes \(\mathcal J g\) analytic. Jensen gives
\(\|\mathcal J u\|_\lambda\le(1+o(1))\|u\|_{L^2(p)}\)
for arbitrary inputs \(u\), and
\[
      \|F\mathcal Jg-\mathcal J(fg)\|_\lambda=o(1)K.
\]
Indeed the kernel mass of an increment outside angular radius \(\eta/q\) in either coordinate is \(O(q/(D\eta))\). Inside, apply uniform continuity of the fixed \(\rho_*,F_*\) at scale \(2\eta\), using the fixed positive lower bound on \(\rho_*\) in the two Jensen estimates. Take \(N\to\infty\), then \(\eta\downarrow0\). Also \(\mathcal J(H\circ\gamma_N)\) is just the product Fejér mean of \(H\) by absence of aliases, so its difference from \(H\) costs \(O_{\rho_*}(q/D)\) in \(\lambda\)-norm by Parseval. Using (SC5) and rescaling the budget to \(K\) gives an algebra column \(J\) such that
\[
               \|J\|_\lambda\le K,\qquad
             \|H-FJ\|_\lambda\le\|V_N H-Rx\|+o(1).
\]
All error terms are uniform over the target sphere and ball at this fixed budget.

Write \(H=\sum h_{ij}z^i w^j\), and split \(J\) into its \(q^2\) residue classes \(z^i w^j J_{ij}(z^q,w^q)\). By orthogonality the sums of the squared norms of the base columns and of the residuals \(h_{ij}-F_*J_{ij}\) are the respective lifted squares. Thus \(\sum\bar h_{ij}J_{ij}\) is feasible at base budget \(K\) with error at most the lifted error by Cauchy–Schwarz. This proves (SC4).

At each \(K\), fixed torus data as above attain arbitrarily close to \(B_z(K)\) by the positive polynomial convolution in P01 Theorem 1. Fix such data before sending \(N\) to infinity. The \(q\)-dimensional subspace in \(W\) gives (SC2) by (SC4) and (SC3). Since \(e_{1/h}(v)\le\|P_hv\|\) on the unit sphere by inversion above \(h\), the singular-value minimax principle gives the lower bound in (SC1). This order of the limits avoids a uniformity claim as \(K\to\infty\) in (SC4).

## 4. A spectral strengthening

For the fixed base pair of Section 3 let \(R_*\) be row multiplication on the analytic closure in \(L^2(\lambda_*)\), and \(\sigma_*\) the spectral probability of \(R_* R_*^*\) at \(1\). For every continuous function \(\phi\) on \([0,1]\),
\[
 \left\|V_N^*\phi(RR^*)V_N-
                 \left(\int\phi\,d\sigma_*\right)I_{{\cal C}_q}\right\|
                   \longrightarrow0.                          \tag{SC6}
\]
The same holds for \(\mathbf1_{[0,h^2]}\) at any \(0<h<1\) with \(\sigma_*(\{h^2\})=0\).

Indeed for \(\lambda_0>0\) minimize \(\|v-Rx\|^2+\lambda_0\|x\|^2\). The value is the quadratic form of \(\lambda_0(\lambda_0+RR^*)^{-1}\) by the normal equation, also in the base Hilbert space. Equivalently minimize \(e_K(v)^2+\lambda_0 K^2\) over \(0\le K\le1/\sqrt{\lambda_0}\), using \(x=0\) for comparison. The base error is \(b_K\) by density with slack. All the error functions are one-Lipschitz in \(K\) by radial rescaling and row contraction, so a fixed finite net in that interval suffices in (SC4), including the trivial value at zero. This gives (SC6) for these resolvents by the uniform bound on the quadratic forms. The uniform closure of their linear span with constants is an algebra by partial fractions and taking limits at repeated parameters. It separates points, so is dense by Stone–Weierstrass. Continuous upper and lower approximations give the assertion for the projection at a continuity point.

For example take any \(h_j\downarrow0\) with \(h_j<1/2\). For each \(j\) choose a base pair within \(1/j\) of \(B_z(1/h_j)\). Pick a continuity threshold \(h'_j\in[h_j,2h_j]\) for that pair. Its base projected norm is at least \(B_z(1/h_j)-1/j\) and at most \(B_z(h_j^{-1/2})+2\sqrt{h_j}\) by the same ball estimates. Taking \(N_j\) sufficiently large for (SC6) gives
\[
        \|V_{N_j}^*P_{h'_j} V_{N_j}-B_z^2 I\|\longrightarrow0 .
\]
This uses the whole rectangle of dimension \(q(N_j)^2\), of which the first column of \(q(N_j)\) targets belongs to \(W\). Under \(B_z>0\) it forces a simultaneous obstruction for every linear combination, with no selection of singular vectors by individual monomials.

## 5. Numerical check

The deterministic [NumPy calculation](2026-12-27-r266-check.py) forms the shifted outer basis explicitly. It uses \(q=2,\ \rho=|1+0.22(w/z)^2|^2/(1+0.22^2)\) on the torus and \(F=(z^2-0.38,z^2w^2-0.54)/2.1\). Subtracting \(w^2 F_1\) from \(F_2\) gives a closed-bidisk gap at least \(0.16/(2.1\sqrt2)\). The degrees, density bounds and conditional moments are admissible for every listed \(N\). For \(N=16,17,23,31,40\) the isometry and wandering errors were below \(3\cdot10^{-16}\). For \(\phi(x)=0.015/(0.015+x)\), the operator distances to the respective normalized traces times the identity were approximately \(1.39\cdot10^{-3},1.39\cdot10^{-3},7.54\cdot10^{-5},1.39\cdot10^{-6},9.43\cdot10^{-9}\). This checks the implementation on one fixed pair. It does not estimate any supremum.

## 6. Remaining issue

An upper bound tending to zero on the \(q(N)\)-th singular value in (SC1) would suffice even if the first few directions were exceptional. For example, a uniform estimate \(o(q(N))\) on \({\rm tr}(P_W P_h P_W)\) in the two successive limits would suffice. The argument supplies no such estimate. Amplification retains an arbitrarily chosen fixed problem through long stretches of \(N\), and cannot by itself exclude positive \(B_z\).
