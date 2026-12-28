# R307. Prescribing the joint law of the two orders

27 December 2026, endpoint. Conditional working proof. Sections 1–3 assume failure for the fixed length and gap. The Brownian comparison also assumes \(s=S_z(m,\delta)\le1\). Use Euclidean norms and normalized Haar measure. Write \(A=A(\mathbb D^2)\). We use [R190 §§2, 4](2026-12-26-fourier-mass-on-algebraic-curves.md), [P01 (19), (20)](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex), [R180 (OSF6)](2026-12-26-order-on-conditional-fiber-samples.md) and [R306 (SFR5)](2026-12-27-r306-separated-fourier-rectangles-for-the-singular-tests.md).

## 1. Conditional statements

Let \(F_*\in A^{1\times m}\) run through a sequence with
\(\delta\le |F_*|\le1\) on the **closed bidisk** and infimum inverse costs \(C_*\to\infty\). Every new row \(F\) below is obtained by composing \(F_*\) with a holomorphic self-map of the bidisk continuous on the closure and mapping it into the closed bidisk. The same inequalities hold and \(C_F\le C_*\). Put \(\lambda=1/C_*\).

For fixed \(k\ge2\) there are common rows \(F\) and \(k^2\) **probability** densities \(\rho_{ij}>0\) and row densities \(V_{ij}\), all densities trigonometric polynomials, with both marginals of every \(\rho_{ij}\) exactly Haar. They obey
\[
\begin{gathered}
  1\le L_1<D_1<L_2<D_2<\cdots<L_k<D_k,\qquad
          \max_{i<k} D_i/L_{i+1}\to0,\\
 \deg\rho_{ij}\le(D_i,D'_j),\qquad
 \operatorname{supp}\widehat V_{ij}\subset
               \{(a,b): a>L_i\ \text{or}\ b>L'_j\}.              \tag{JL1}
\end{gathered}
\]
Use another such list with primes on the second axis. Thus \(V_{ij}\) annihilates \(z^{-L_i}w^{-L'_j}A^m\) by bilinear integration against Haar. In **each** direction we have
\[
 \sup_z \|F-V_{ij}/\rho_{ij}\|_{L^r(\rho_{ij}(z,\cdot)dm)}
                 \le \lambda+o(\lambda)                         \tag{JL2}
\]
and symmetrically, with \(r\ge2\) allowed to tend to infinity through finite values. Every convex combination with the same weights on the two lists satisfies (JL2) by Jensen and the ordinary unshifted annihilation. In particular \(C_F/C_*\to1\), by pairing with inverses. The laws are singular tests as in (19). They are not asserted to belong to \(\mathcal P_z\).

We can impose two additional conditions.

* The coefficient vectors \(X_l\) of the Wold polynomial representing 1 for either coordinate of **any** mixture are pairwise orthogonal within that model. Thus \(x(b)=\|X(b)\|^2\) is radial.
* Write \(B=\max_{ij}\|\rho_{ij}\|_\infty\) and let \(a\) be the maximum of the \(L^2(dm)\) operator norms of the integral kernels \(\rho_{ij}-1\). Then
\[
                       a B^h\to0\qquad (h=1,2,\dots).            \tag{JL3}
\]

Now take \(s\le1\), and any probability \(\mathcal C\) on the unit square with uniform marginals. Use as weights \(p_{ij}\) its masses on the successive equal \(k\)-by-\(k\) grid. On adjoining the mixture index \((i,j)\), the two physical order labels \(U,V\) of R180 satisfy
\[
         |U-i/k|+|V-j/k|\le 2/k
                 \quad\text{except with probability }o(1)        \tag{JL4}
\]
for fixed \(k\). In particular by a slow diagonal with \(k\to\infty\) their joint distribution tends weakly to \(\mathcal C\). This works for the rational comparisons of R180 and also for the global frequency order of R306. For \(\mathcal C\) given by \((t,1-t)\) the probability that one of two independent draws strictly wins both orders tends to zero. For \((t,t)\) the first draw wins both with limiting probability \(1/2\).

The parent may change with the grid. This result does not determine the joint law of a preassigned sequence of parents and tests.

## 2. Localizing copies and shifting the annihilators

Fix one parent, grid and exponent, additive slack \(\gamma>0\) in (JL2) and ratio bound \(D_i/L_{i+1}<\eta\) for \(0<\eta<1\). Ultimately take \(\gamma=o(\lambda)\) and \(\eta\downarrow0\). From the norming argument of R190 §4 take a probability \(\sigma\) and a row \(v\) of norm one \(\sigma\)-almost everywhere such that
\[
                     (F_*-\lambda v)d\sigma
                      \ \text{annihilates } A^m.                \tag{JL5}
\]
Indeed extend a norm-one functional on the quotient by the kernel of \(F_*\), realizing \(C_*\) on the inverse coset, to continuous boundary columns and write it as \(v\,d\sigma\). Take inverses \(Y_n\) of norms tending to \(C_*\). Then \(vY_n\to C_*\) in second mean, by the mean and upper bound on its modulus. Testing \(G-Y_n F_*G\) proves (JL5).

Choose distinct points \(\xi_i\) on the first circle and independently \(\xi'_j\) on the second. In each coordinate take disjoint open arcs around its points. Choose peaks
\(b_i(z)=((1+\bar\xi_i z)/2)^d\) of modulus below \(\epsilon/k\) off their respective arcs on the circle, and similarly \(b'_j\). The tolerance \(\epsilon>0\) is small using continuity of \(F_*\). Take automorphisms
\[
       \alpha_i(u)=\xi_i\frac{1-\tau_i+\omega u}{1+(1-\tau_i)\omega u},
                       \qquad 0<\tau_i<1 .
\]
Choose the rotation so that \(-\bar\omega\) is not a first marginal atom of \(\sigma\). Use \(\beta_j(v')\) with analogous choices on the other axis. Thus \(\alpha_i\to\xi_i\) in marginal probability as \(\tau_i\downarrow0\). Put
\[
        \phi(z)=\frac{\sum_i b_i(z)\alpha_i^{-1}(z)}{1+\epsilon},
 \qquad \psi(w)=\frac{\sum_j b'_j(w)\beta_j^{-1}(w)}{1+\epsilon},
 \qquad F_1=F_*(\phi,\psi).                                     \tag{JL6}
\]
These are disk contractions by the circle bound on each map. Near \(\xi_i\) where \(|b_i-1|<\epsilon\) inside its arc,
\(|\phi(z)-\alpha_i^{-1}(z)|\le3\epsilon\) on the circle, independently of **all other** automorphisms.

Choose unscaled lower and upper integer bounds \(l_i,d_i\) successively. Choose \(l_1\ge1\), then \(\tau_1\) sufficiently small, then \(d_1>l_1\) sufficiently large. At every following position choose
\(l_i>10(d_{i-1}+1)/\eta\) before \(\tau_i,d_i\). Make independent choices in the other coordinate. Here is the condition at a position. Let \((u,v')\) have law \(\sigma\), \(Z=\alpha_i(u)\), \(W=\beta_j(v')\). Let \(\theta,\theta'\) be independent random rotations with Fejér kernels of degrees \(d_i,d'_j\), also independent of the original sample. Require
\[
 \| F_1(\theta Z,\theta'W)-F_*(u,v')\|_r<\gamma/4,\qquad
 \|(\bar\xi_i Z)^{l_i}(\bar\xi'_j W)^{l'_j}-1\|_r<\gamma/4.      \tag{JL7}
\]
Choose \(4\epsilon\) small enough for the modulus of continuity in both variables to give error below \(\gamma/8\). Choose the exceptional probabilities sufficiently small using the bound 2 and the fixed finite \(r\). For given \(l_i\), concentration puts \(Z\) inside a smaller neighborhood of the peak and makes \((\bar\xi_i Z)^{l_i}\) close to one outside this exceptional set. Then choose \(d_i\) so that \(\theta Z\) remains in the peak neighborhood and \(|\alpha_i^{-1}(\theta Z)-u|<\epsilon\) with the required probability, by uniform continuity of this fixed inverse automorphism. Treat the other variable separately and use the union bound. No later \(l,\tau,d\) is required to choose an earlier upper degree.

Let \(P_{ij}\) be the density of \((\theta Z,\theta'W)\). Form \(R_{ij}\) on the same output by weighting the input by
\[
            (\bar\xi_i Z)^{l_i}(\bar\xi'_j W)^{l'_j}
                        (F_*(u,v')-\lambda v(u,v')).
\]
Both densities have degrees at most \((d_i,d'_j)\) by convolution. Before rotation the unmodulated row measure annihilates \(A^m\) by composition in (JL5). The modulation translates its spectrum, and rotation averaging only multiplies Fourier coefficients. Thus every frequency of \(R_{ij}\) has \(a>l_i\) or \(b>l'_j\). Conditional Jensen and (JL7), separating the term \(\lambda v\) of unchanged norm, give
\[
            \|F_1-R_{ij}/P_{ij}\|_{L^r(P_{ij})}
                                     \le\lambda+\gamma/2 .
\]
For strict positivity mix a sufficiently small amount of the pair \((1,0)\) into every pair of densities, keeping this bound with \(3\gamma/4\) in place of \(\gamma/2\), by convexity. Retain the same notation.

## 3. Making the errors conditional and the Wold norms radial

Apply a simultaneous version of R190 §4. We include the choices because the separation ratios and the order in (JL3) matter. For each cell uniformly approximate
\(|F_1-R_{ij}/P_{ij}|^r P_{ij}\) by a trigonometric polynomial \(S_{ij}\) to an error \(\kappa\) so small that adding \(3\kappa\) to \((\lambda+3\gamma/4)^r\) keeps it below \((\lambda+\gamma)^r\). Choose an integer \(H\ge1\) with \(a+Hb\ne0\) for the union of the nonzero frequencies of \(P,R,S\) in all cells.

Use R190 §2 (FAC4)–(FAC5) with degree one on the fixed list of these nonzero integers \(a+Hb\). It supplies an algebra contraction \(D\), unimodular on the torus, and trigonometric \(W_j\) uniformly approximating \(D^j\), with \(W_0=1\), \(W_{-j}=\bar W_j\). For \(j\ne0\) the sum of absolute coefficients on **any** affine line is arbitrarily small, simultaneously with the approximation error. The proof takes products of powers of a fixed Blaschke factor on integer monomials, truncates the one-variable powers at a fixed multiple of the exponent and selects their monomial directions injectively on the resulting box. A line pulls back within that box to a set lying in an affine line, by the three-point determinant condition. Thus \(O(n)\) coefficients each of size \(O(n^{-h/3})\) suffice with fixed \(h>3\).

For large integers \(J,M\) use
\[
 \Pi=(z^M w^J D,z^J w^M D^H),\qquad
 [T]=\sum_{a,b}\widehat T(a,b)z^{Ma+Jb}w^{Ja+Mb} W_{a+Hb}.
\]
For each of the fixed polynomials this is uniformly close to \(T\circ\Pi\), to arbitrary accuracy chosen **before** \(J,M\). First choose \(J\) larger than both degrees of all \(W\)'s. Then choose \(M\) so large that \(J\) times the largest old absolute index plus the maximum auxiliary degree is less than \(M/2\). Every nonconstant input character gives output frequencies nonzero in **both** coordinates, also when one input coordinate is zero. Thus \([P]\) has both marginals Haar and \([S]\) integrates in either variable exactly to its old constant. Positivity and the slice error bounds with row \(F_1\circ\Pi\) follow by uniform approximation with the fixed old positive minima, using \([P],[R]\) and the choice of \(\kappa\). The new first degrees of the cell densities are at most \(M(d_i+1)\), similarly for the second degrees. Each frequency of \([R]\) has first index at least \(M(l_i+1/2)\) or second index at least \(M(l'_j+1/2)\).

Finally compose this row and all transformed densities with
\(\pi_T=(z^T w,zw^T)\), for an integer \(T\) arbitrarily large for the fixed transformed data. Denote the outputs by \(F,\rho_{ij},V_{ij}\). All nonconstant transformed frequencies in \([P],[R],[S]\) still have both coordinates nonzero. The preceding **uniform** comparison with the error polynomials survives composition. This proves (JL2) since the constant terms of \([S]\) are unchanged. With
\[
             L_i=TM l_i,\qquad D_i=TM(d_i+2)                     \tag{JL8}
\]
and the primed counterparts, (JL1) holds by taking \(T\) sufficiently large to absorb the cross terms, using the margins \(M/2\) and \(M\). In both axes take the maximum new degree of any probability density below \(T^2-1\) as well. The line bound for the nonconstant coefficients survives the invertible real linear change of frequencies. For the centered integral kernel, every absolute row and column sum of the Fourier matrix is bounded by this line bound. The Schur test gives the required small operator norm. Throughout, \(B\) is at most \(1+\max\|P_{ij}\|_\infty\), fixed **before** choosing the line bound. Taking this bound sufficiently small for each finite initial list of exponents gives (JL3).

For any mixture the translations \((z,w)\mapsto(\alpha z,\alpha^{-T}w)\), \(\alpha^{T^2-1}=1\), leave its density invariant. They act unitarily in the analytic closure, preserve 1 and the first wandering subspace, and conjugate the shift to \(\alpha\) times itself. Its Wold expansion \(1=\sum z^l X_l\) terminates at the first degree by testing against monomials above that degree, as in [R083 §1](2026-12-26-rescaling-a-projection-level.md). The shift is pure by equivalence with the ordinary Hardy norm for this individual test. By uniqueness each \(X_l\) transforms by \(\alpha^{-l}\). The characters are distinct, so the coefficients are orthogonal. Interchange coordinates to get the other assertion.

## 4. Identifying the physical labels

Assume \(s\le1\) from here. Fix a grid and mixture as in §1. Write \(\mu\) for its physical law, \(\widehat\mu\) for the joint law with the cell index, and \(\mathcal H=\overline A^{L^2(\mu)}\), viewed also on the enlarged space. Fix \(1\le a<k\) and let \(e=\mathbf 1_{\{i\le a\}}\), \(t=a/k\). For **every** \(D_a<n\le L_{a+1}\),
\[
       e\perp z^n\mathcal H,\qquad
       \|1-e-q_n\|_{L^2(\widehat\mu)}=o(1),\qquad
       \left\|e-\sum_{l<n}z^l X_l\right\|_2=o(1).               \tag{JL9}
\]
Indeed the perpendicularity follows from the exact degree of each early law. Use (SFR5) with the parameters increasing slowly enough that \((\lambda+\gamma)\sup_n\|J_n\|_\infty=o(1)\). On every early cell the mean of \(q_n\) is zero by its delay. On every later cell the mean of \(1-q_n=z^{-n}FJ_n\) tends to zero by (JL1)–(JL2). Uniform distance to the real segment turns these statements into the second-norm assertion. Since \(q_n\in z^n\mathcal H\), projecting 1 onto the orthogonal complement of \(z^n\mathcal H\) in the enlarged space proves the last assertion. All errors are uniform over that gap in indices.

Put \(b_l=\|X_l\|^2\), \(\sum b_l=1\). Thus both partial sums through \(D_a\) and through \(L_{a+1}-1\) of \(b_l\) tend to \(t\). Take \(r_0=\exp(-1/\sqrt{D_a L_{a+1}})\). Then
\[
       \sum_l b_l |r_0^{2l}-\mathbf1_{\{l\le D_a\}}|=o(1).
\]
The low block uses \(D_a/L_{a+1}\to0\), the middle block has vanishing mass and the high block has exponentially small multiplier. By §3, \(x(b)=\sum_l b_l|b|^{2l}\). The level \(t\) is attained on a circle of radius \(r_t\) for all sufficiently late tests since \(x(0)=o(1)\) by (20) and \(x(1)=1\). Replacing \(r_0\) by \(r_t\) costs only \(|x(r_0)-t|=o(1)\) in this sum by monotonicity of all the summands \(r^{2l}\).

For the Brownian first hit \(b\) of level \(t\), its law is uniform on that circle, and conditional on terminal point \((z,w)\) it is weighted by \(P_b(z)\) as in (OSF4). The physical wandering vector for \(X(b)\) is \(\sum b^l X_l\), with \(X_l\) here denoting the physical wandering functions. Therefore its conditional mean is exactly \(\sum r_t^{2l}z^l X_l\), by the Poisson formula. By (OSF6) this mean differs from \(\mathbf1_{\{U\le t\}}\) in second norm by \(o(1)\). Use complex conjugation of that comparison if necessary. By orthogonality of the shifted wandering summands, the preceding weighted sum bound and (JL9) it differs from \(e\) in second norm by \(o(1)\) as well. This proves
\[
            \mathbf1_{\{U\le a/k\}}=\mathbf1_{\{i\le a\}}
                         +o_{L^2(\widehat\mu)}(1).               \tag{JL10}
\]
The primed comparison is identical. Summing the finitely many error probabilities proves (JL4).

For the first-crossing quantiles of R306, the high indicators at indices in (JL9) agree with \(1-e\) up to vanishing mass. The high indicator at the R306 crossing has this same asymptotic mass \(1-t\), and the two are nested up to \(o(1)\) by (SFR6) in whichever order their indices occur. Thus the crossing agrees too. For other admissible arrays with slow budgets use the mixed version of (SFR6), obtained by the identical cancellation between two arrays. This applies to the orders on this mixture before any further change of the law.

## 5. Diagonal and limits

One may take \(k\) through successive factorials. For each fixed \(k\) all of its grid comparisons use rational levels, and R180 constructs the physical labels using any increasing finite lists of rational levels with sufficiently slow refinement. Include the grid levels and the first \(k\) terms of a fixed enumeration at this stage. The estimates for each finite list in R180 hold along the fixed-grid sequence. Choose the sequence indices sufficiently far out that the total comparison errors on this finite family tend to zero, the total probabilities of mismatches in (JL10) in both axes tend to zero, and the preceding bounds through exponent \(h=k\) in (JL3) hold with error tending to zero. This yields the same fixed rational comparisons (OSF6) on the diagonal, hence the order statements of R180 there. Alternatively any other labels satisfying (OSF6) there differ by \(o(1)\) in probability by comparison on arbitrarily fine **fixed** rational grids. Sampling \(\mathcal C\) conditionally on the same cell shows the asserted weak convergence by (JL4). For two independent samples ties in either marginal have limiting probability zero, so the strict comparisons have the asserted limits.

In particular the conditional obstruction in §1 persists for arbitrary small centered correlations, with simultaneous shifts and second-norm budgets on the actual cell laws. Conversely one can choose a favorable joint law, for example the increasing diagonal, when testing a universal implication of failure. The next test is to use (JL3) to pass to simple graphs with physically shared variables and check the conditional second norms after fixing both ends of an edge. There is no proof here of failure, of the unrestricted estimate, or of a strict gain.
