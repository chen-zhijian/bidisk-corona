# R572. Uniform measure on a set for the relative norming test

28 December 2026. Endpoint. Working proof, all row lengths. The restriction to a single analytic square has a finite weighted budget obstruction in R570. We now keep the relative dual bound exactly up to a prescribed slack, using a different class of laws. The new frequencies have opposite signs.

## 1. Exact realization with missing strips

Use probability Haar measure \(m_2\) on the torus. Let \(\rho>0\) be a trigonometric polynomial of mean 1 and \(B>\max\rho\). Given \(D\ge1,\ 0<\eta<1\), put
\[
 \mathcal M=\{(j,k):jk<0,\ \min(|j|,|k|)\ge D,\
                        |j+k|\le\eta(|j|+|k|)\}.
\]
There is a measurable set \(E\) of Haar measure \(1/B\) satisfying
\[
 B\mathbf1_E=\rho(1+u),\qquad
 \operatorname{supp}\widehat u,\quad
 \operatorname{supp}\widehat{\rho u}\ \subset\mathcal M .        \tag{US1}
\]
One may require the support conclusion for \(Vu\) for every trigonometric polynomial \(V\) up to any prescribed bidegree as well. In particular the two densities have identical integrals against every algebra function, and identical marginals. If \(\rho\) represents the origin, or annihilates \(zA\), the new law has exactly the same property.

For proof, start with \(p_0=1,\ b=B/\rho>1\). Given \(0<p_j<b\) strictly everywhere with \(p_j\) a real trigonometric polynomial, choose another real trigonometric polynomial \(v_j\) strictly between one third and two thirds of \(\min(p_j,b-p_j)\) by uniform approximation. Set
\[
             p_{j+1}=p_j+v_j\Re((z\bar w)^{N_j}).
\]
Choose \(N_j\) last. The two shifted supports can be placed disjointly away from all preceding ones and each other, so far out that every prescribed finite translation still lies in \(\mathcal M\). The bounds persist. Orthogonality gives \(\sum_j\|v_j\|_2^2/2\le\|b\|_\infty^2\). Thus \(p_j\to p\) in \(L^2\), and \(\min(p,b-p)=0\) almost everywhere by the choice of \(v_j\). Now \(p=b\mathbf1_E\) and \(u=p-1\) has the claimed support. Multiplication by \(\rho\) proves the assertion, including the mass from the zero coefficient. The proof is the two-sided version of the construction of R569 §4, in a different cone.

## 2. Relative pairing with an arbitrarily small support

For any fixed row \(F\in A^{1\times m}\), \(\delta\le |F|\le1\) on the closed bidisk, write \(M_F\) for its algebra inverse cost and \(\lambda=1/M_F\). Then
\[
 \boxed{\quad
 \inf_{m_2(E)>0}\ \sup_{J\in A^m,\ \int_E|J|>0}
       \frac{|\int_E FJ\,dm_2|}{\int_E |J|\,dm_2}=\lambda .\quad} \tag{US2}
\]
For every \(\epsilon>0\) there is \(B_0(F,\epsilon)<\infty\) such that for **each** real \(B>B_0\) there is a set as in (US1) of measure \(1/B\) with quotient at most \(\lambda+\epsilon\). Here \(\rho\) can be fixed before \(B,D,\eta\). The same error field can be used for all those choices.

For the upper bound start at the exact R099 (EN1)–(EN2) law. Product Poisson smoothing as in R570 §3 gives a positive continuous density \(s\) satisfying the relative bound with \(\lambda+\epsilon/3\). Extend \(J\mapsto\int FJs\,dm_2\) by Hahn–Banach in the first norm with that density. This gives a row \(V\) with \(\|V\|_\infty\le\lambda+\epsilon/3\) such that \((F-V)s\) annihilates all algebra columns. Convolve \(s\) and \((F-V)s\) with a common sufficiently high product Fejér kernel to obtain trigonometric polynomials \(\rho,H\). Then \(\rho>0\) has mean 1, \(H\) has no frequencies with both coordinates nonpositive, and
\[
                         \|F-H/\rho\|_\infty\le\lambda+\epsilon. \tag{US3}
\]
Indeed the smoothed \(Vs\) is bounded in modulus by \((\lambda+\epsilon/3)\rho\), and the smoothed \(Fs\) converges uniformly to \(Fs\) with \(\rho\to s\) uniformly and \(\min s>0\).

Use (US1) preserving the mixed support of \(Hu\). For \(d\sigma=B\mathbf1_E dm_2\) we have
\[
                 \int (H/\rho) J\,d\sigma
                     =\int H(1+u)J\,dm_2=0,\qquad J\in A^m .
\]
The unshifted term vanishes by the missing quadrant and the remainder by the two strict signs. This is the step needed for **relative** control. Equality of analytic moments of two probabilities alone would give no comparison of \(\int |J|\). Take \(B_0=\max\rho\). The opposite inequality in (US2) uses actual algebra inverses with arbitrarily small cost slack on each set.

## 3. Consequences for the norm and for the relaxed moment test

For \(1\le p<\infty\),
\[
 \sup_{m_2(E)=1/B}\ \inf_{J\in A^m,\ FJ=1}
         \big(B\int_E|J|^pdm_2\big)^{1/p}\longrightarrow M_F
                                                  \quad(B\to\infty). \tag{US4}
\]
Use (US2) on a solution, then Hölder, and the uniform inverse for the reverse. The lower bound is simultaneous for all the indicated exponents. For any \(0<r<1\), put \(d\nu=((1-r^2)+r^2 B\mathbf1_E)dm_2\). This meets the original quadratic tolerance on \(zA\) by Cauchy–Schwarz on the second measure. For sets given by (US2) and every column of second norm at most \(K\) in \(\nu\),
\[
           \int |1-FJ|^2\,d\nu
              \ge r^2\big(1-(\lambda+\epsilon)K/r\big)_+^2 .    \tag{US5}
\]
Indeed its first norm on \(B\mathbf1_E dm_2\) is at most \(K/r\). For a uniform budget one can omit the division by \(r\) inside the positive part. Thus strict uniform improvement below \(1/4\) at \(r=1/2\) on just these two-valued densities, even at a fixed weighted second norm budget, implies full inversion. One may take \(B\) arbitrarily large per row, including after specifying any finite budget. No bound uniform in \(F\) for \(B_0\) enters.

## 4. A separate check and a limitation

The same relative pairing with the same \(H/\rho\) follows for the singular probability \(\rho\,d\mu_N\) where \(\mu_N\) gives equal weight to \(w=\xi z\), \(\xi^N=1\), with \(z\) Haar. Indeed the only nonconstant Fourier modes of \(\mu_N\) are multiples of \((N,-N)\). Take \(N\) larger than the degrees of \(H,\rho\); all shifted copies of \(H\) miss the forbidden quadrant. This checks the sign convention in (US1). The singular law need not have constant density along each ray.

The construction of \(E\) gives no openness, product structure, or bounds on the number of components of its sections. It permits high frequencies in arbitrarily thin opposite-sign cones in addition to the fixed low frequencies of \(\rho\). The next question is whether the same sets can preserve entire Hilbert space adjoint tests for the approximation threshold, where one must handle columns that move with the support.
