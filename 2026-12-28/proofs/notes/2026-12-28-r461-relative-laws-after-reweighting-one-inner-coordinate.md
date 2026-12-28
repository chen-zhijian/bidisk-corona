# R461. Relative laws after reweighting one inner coordinate

28 December 2026. Endpoint, working proof. The basic conditional inverse is [R087 (MC1)](2026-12-26-monomial-conditional-inverses.md). Here its base probability may instead annihilate \(zA\) when the inner function has a \(z\) factor. The new conclusion concerns arbitrary reweighting, including singular parts and some perturbations of the conditional distributions. It is an exclusion for a relative norming law and does not give uniform bidisk inversion.

## 1. The conditional input and the slice law

Let \(A=A(\mathbb D^2)\), \(F\in A^{1\times m}\), \(0<\delta\le |F|\le1\) on the closed bidisk, with Euclidean norms. Write \(dm\) for normalized circle measure. Let \(P\in A\) be inner and nonconstant. Use any of the following inputs.

* Take an origin representing probability \(\mu\), \(P(0,0)=0\), and a family of \(P\)'s satisfying [R107 (UL1)](2026-12-26-uniform-division-on-moving-levels.md). In particular one may take all the monomials of disk automorphisms in R087.
* Take \(\mu\in\mathcal P_z\), a torus probability annihilating \(zA\), and \(P\in zA\) in a family satisfying (UL1). In particular one may take \(P=z^a w^b,\ a\ge1,\ b\ge0\), with no degree bound. The axes can be exchanged.
* More generally suppose that \(\mu\) annihilates \(PA\), that (UL1) holds, and that one has a column \(J_0\in A^m\) with \(\|J_0\|_\infty\le C_0,\ \int FJ_0\,d\mu=1\). Increase \(C_0\) to at least one. The preceding cases qualify, using a constant column at the origin or a disk algebra inverse to \(F(0,\cdot)\), respectively. For the latter, dilate a bounded analytic disk inverse and correct its pairing by uniform continuity.

The image \(P_*\mu\) is Haar. Write \(\mu_t\) for conditional probabilities on \(P=t\), and \(X_\mu=\overline A^{L^2(\mu)}\). Under these assumptions there is \(Y\in X_\mu^m\) with
\[
 \int FY\,d\mu_t=1,\qquad \int|Y|^2d\mu_t\le C^2
                       \quad\text{for a.e. }t .                 \tag{RIC1}
\]
Only \(C_0\) and the (UL1) bound for \(|c|\ge1/(4C_0)\) enter the uniform constant, in addition to length and gap.

To see the change near the zero level in R087, put \(W=\ker M_P^*\) on \(X_\mu\), \(e=1\in W\). Compress multipliers to the pure part \(H^2(W)\) and denote the resulting analytic symbols by \(A_g\). The unitary part is invariant, so this compression is multiplicative, contractive also for matrices, and \(A_P(t)=tI\). The row \(L=e^*A_F\) is a contraction. Conditional means of analytic elements have no negative coefficients by the \(PA\) moments, and the nonnegative coefficients come from pairing against \(P^j e\). Hence \(L(0)D_0=1\) for \(D_0\) the constant coefficient of the pure projection of \(J_0\), of norm \(\le C_0\). For \(|t|\le1/(4C_0)\) the geometric sum gives \(\|L(t)\|\ge1/(2C_0)\). For larger moduli, evaluate (UL1) at \(c=t\) in this homomorphism to obtain \(\|L(t)\|\ge1/K_{1/(4C_0)}\). Apply the Hilbert row disk corona theorem to \(L\). The pure column for its bounded right inverse gives (RIC1) since the squared conditional norm equals the boundary squared Wold norm by comparison of all Fourier coefficients. The unitary part need not be zero.

## 2. Arbitrary change of the marginal

For every measurable \(0\le\tau\in L^1(dm)\) the **same** \(Y\) belongs to the analytic closure in \(L^2(\tau(P)\mu)\). In fact take \(J_n\in A^m\) tending to \(Y\) in \(L^2(\mu)\). Put \(d_n(t)=(\int|J_n|^2d\mu_t)^{1/2}\), \(C\ge1\) as in (RIC1), and take the outer function \(O_n\), positive at zero, of modulus \(\min(1,2C/d_n)\) with value one when \(d_n=0\). Then
\[
 \int\log^+(d_n/(2C))\,dm\longrightarrow0,\qquad
 \|1-O_n\|_2^2\le 2(1-O_n(0))\longrightarrow0.
\]
Indeed \(d_n\) tends in second norm to a function bounded by \(C\), and \(\log^+(d_n/(2C))\le(d_n-C)_+/C\). Thus \(O_n(P)J_n\to Y\) in \(L^2(\mu)\) by (RIC1), with conditional second norms at most \(2C\). Truncate \(\tau\) at a fixed height and then let the height tend to infinity, using the conditional bound \(3C\) for the difference. This proves convergence in the reweighted norm. At fixed \(n\) use radial approximation of \(O_n\) and dominated convergence in the finite law to recover algebra columns. This step uses no uniform control of \(\|J_n\|_\infty\).

Suppose now that a probability \(\sigma\) satisfies
\[
 \left|\int FJ\,d\sigma\right|\le h\int |J|\,d\sigma
                                     \qquad (J\in A^m).          \tag{RIC2}
\]
This includes exact relative norming at \(h=1/C_F\) by R099. When \(d\sigma=\tau(P)d\mu\), (RIC1) immediately gives \(h\ge1/C\). More generally take
\[
 d\sigma=u\,\tau(P)d\mu,\quad u\ge0,\quad \int u\,d\mu_t=1,\quad
 \int |u-1|^2\tau(P)d\mu\le\epsilon^2,\qquad \int\tau\,dm=1.
\]
The conditional normalization need only hold for \(\tau\,dm\)-a.e. \(t\). The approximation just proved also converges in \(L^1(\sigma)\) by Cauchy–Schwarz. Consequently
\[
                 1-C\epsilon\le h C(1+\epsilon).                \tag{RIC3}
\]
The order here is approximation for the given weight, followed by passage through the relative inequality. In particular (RIC3) gives a uniform obstruction even for unbounded weights.

## 3. A singular marginal is excluded separately

For **every** nonconstant algebra inner \(P\), any probability satisfying (RIC2) whose \(P\)-image has a nonzero singular part forces \(h\ge c(m,\delta)>0\). There is no (UL1) assumption here.

Indeed Hahn–Banach in \(L^1(\sigma)^m\) gives a row \(E\) with \(|E|\le h\) and \((F-E)\sigma\) annihilating all algebra columns. For each column \(J\), push \((F-E)J\sigma\) forward by \(P\). All its nonnegative analytic moments vanish, so it is absolutely continuous by the F. and M. Riesz theorem. By separability the conditional laws \(\sigma_t\) satisfy
\[
                \int(F-E)J\,d\sigma_t=0\quad(J\in A^m)
\]
simultaneously at almost every point of the singular part, with \(|E|\le h\) conditionally.

For clarity, the restriction algebra on the boundary level \(P=t\) permits uniform disk inversion in this last identity. Each \(w\)-slice at \(\zeta\in\mathbb T\) is continuous inner, hence a finite Blaschke product or a unimodular constant. Its winding number is constant in \(\zeta\). If positive, \(\max_\zeta |P(\zeta,0)|<1\), so on the level
\[
          \bar w=\frac{(P(z,w)-P(z,0))/w}{t-P(z,0)}
\]
is the restriction of an algebra function. If the winding number is zero all slices are constant, so \(P\) is independent of \(w\) and the exchanged argument supplies \(\bar z\). In the first case disintegrate further over \(w\). Testing by arbitrary trigonometric polynomials in \(w\) on the level gives the annihilator identity for almost every \(w\), simultaneously for a countable dense family of disk columns in \(z\) and hence for all of them. Use the bounded disk algebra inverse for \(F(\cdot,w)\). The other case is identical after exchange. This proves the claimed lower bound, however small the singular mass.

## 4. Limitation

The weighting in §2 preserves one system of conditional probabilities, up to the stated second norm perturbation. A sum \(\sum_i\tau_i(P)\mu_i\) with different base laws and different marginal profiles does not preserve it in general. The columns in (RIC1) for different bases cannot simply be summed. A different test is to retain product Haar as the base, allowing two independent analytic coordinates and seeking ambient approximation in place of a conditional mean.
