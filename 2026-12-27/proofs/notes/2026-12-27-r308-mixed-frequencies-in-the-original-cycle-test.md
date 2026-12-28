# R308. Mixed frequencies in the original cycle test

27 December 2026, endpoint. Conditional working proof. Assume \(S_z(m,\delta)\le1\) and failure of a uniform inverse bound at that **same** pair \(m,\delta\). This concerns the independent-sample test of [R306 (SFR10)–(SFR11)](2026-12-27-r306-separated-fourier-rectangles-for-the-singular-tests.md) applied to the original singular law, before its replacement by positive Fourier rectangles. We construct examples where even the first two-sample cycle gives a large pairing. All changes of parent are by analytic substitutions in the closed bidisk. Neither the length nor the lower bound is weakened.

The inputs are [P01 (11), (16), (19)](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex), the initial test package of [R190 (FAC3), §4](2026-12-26-fourier-mass-on-algebraic-curves.md) and the disk phase estimate of [R189 (WR5)](2026-12-26-weak-correlation-on-every-root-rectangle.md). We give the estimates for the masks, changes of variables and perturbations below.

## 1. Result

Write \(A=A(\mathbb D^2)\), with normalized Haar measures \(dm,dm_2\). Use rows \(F\in A^{1\times m}\) with \(\delta\le |F|\le1\) on the closed bidisk. The laws \(\mu=\rho\,dm_2\) have strictly positive trigonometric polynomial densities, both marginals Haar and trigonometric polynomial rows \(V\) annihilating \(A^m\) by bilinear integration against Haar. Put \(E=F-V/\rho\). We require
\[
 \max\left\{\sup_z\int |E(z,w)|^2\rho(z,w)\,dm(w),
            \sup_w\int |E(z,w)|^2\rho(z,w)\,dm(z)\right\}=o(1). \tag{MRC1}
\]
In particular with \(H=\overline A^{L^2(\mu)}\), multiplication by the row satisfies
\(\|M_F^*1\|_{H^m}\le\|E\|_{L^2(\mu)}=o(1)\).
Write
\[
 T_\rho g(z)=\int g(w)\rho(z,w)\,dm(w),\qquad
 Pg=\int g\,dm.
\]
The centered conditional operator is \(T_\rho-P\) between unweighted circle second norms. The norm \(\mathcal S^q\) is the \(\ell^q\) norm of its singular values.

For a common moving positive integer \(n\), let \(p_z,p_w\) be the high indicators at \(n\) from §2. On two independent samples \(x_a=(z_a,w_a)\), \(a=1,2\), use
\[
 \mathcal O=\{p_z(x_1)=p_w(x_1)=1,\quad
                 p_z(x_2)=p_w(x_2)=0\}.
\]
There are tests satisfying (MRC1) such that the four single-sample cells each have mass \(1/4+o(1)\), and Laurent polynomial columns \(G\) with
\[
 \begin{split}
 &\|G\|_{L^2(\mu^{\otimes2})}\le1,\qquad
       a_1+a_2\ge0,\quad b_1+b_2\ge0
     \quad\text{for every power }z_1^{a_1}z_2^{a_2}w_1^{b_1}w_2^{b_2},\\
 &\liminf\left|\int_{\mathcal O}F(x_1)G\,d\mu^{\otimes2}\right|
                                     \ge\frac{\delta^2}{256m}.   \tag{MRC2}
 \end{split}
\]
We give three versions, with different laws.

1. One monomial of modulus one suffices, and both sums of powers are zero.
2. Both sums can still be zero with \(\|T_\rho-P\|_{\mathcal S^q}\to0\) for every fixed \(q>4\), in particular with centered operator norm tending to zero. Here the test uses a growing number of monomials under one second-norm budget.
3. With both sums strictly positive one can have \(\|G\|_\infty\le1\) and \(\|T_\rho-P\|_{\mathcal S^q}\to0\) for every fixed \(q>2\).

Section 3 also gives a change of parent and law making the bin table asymptotically a product for every fixed number of equal bins. This is useful separately for the law replacement in R306.

## 2. Masks and their stability

For \(u=z,w\), the same \(S_z\) bound applies by symmetry. Use the arrays of R306 (SFR5)
\[
 q_{u,n}\in u^{Bn}A,\qquad u^n(1-q_{u,n})=FJ_{u,n},\qquad
 \sup_{u,n}\operatorname{dist}(q_{u,n},[0,1])
        +\|E\|_{L^2(\mu)}\sup_{u,n}\|J_{u,n}\|_\infty=o(1),       \tag{MRC3}
\]
where \(B\ge1\) may tend to infinity sufficiently slowly, and distances are uniform on the torus. For fixed \(B\) and tolerance, P01 (11) gives the delayed residual by taking powers \(n,(B+1)n\). Apply the polynomial in P01 (16) after removal of \(u^n\), using \(h(0)=0,\ h(1)=1\) and divisibility of \(1-h(t)\) by \(1-t\). The ellipse bound there gives arbitrary small distance to the segment, with lift bound independent of the parent and \(n\). Then take the tolerances and \(B\) slowly.

Set \(p_{u,n}=\mathbf1_{\Re q_{u,n}>1/2}\) and
\(W_{u,n}=P_{H\ominus u^nH}1\). We have uniformly
\[
       q_{u,n}=p_{u,n}+o_{L^2(\mu)}(1),\qquad
       1-q_{u,n}=W_{u,n}+o_{L^2(\mu)}(1).                        \tag{MRC4}
\]
Indeed \(q(1-q)=FJ(q/u^n)\) has integral \(o(1)\), as \(q/u^n\) is uniformly bounded. Its distance to the nonnegative real axis tends to zero uniformly, so its absolute first mean tends to zero. This gives the first assertion by proximity to \([0,1]\). For \(g\in H\) of norm at most one, \(\int (1-q)u^n g\,d\mu=o(1)\) by (MRC3) and the row adjoint bound, using density. The imaginary part of \(q\) is uniformly small. Thus the projection of \(1-q\) into \(u^nH\) has vanishing norm. Since \(q\in u^nH\), the other projection is precisely \(W_{u,n}\). This proves the second assertion and shows independence of the particular sharp array in second mean.

At \(n=1\) we also have \(q_{u,1}\to1\) in second mean. Use the undelayed version of (11), (16) to get \(q_*\in u A,\ 1-q_*=FJ_*\), with the same proximity and slow cost. Its integral tends to one, hence \(q_*\to1\) in second mean. The integral of \(q_*(1-q_{u,1})\) tends to zero by cancellation of \(u\), proving the assertion. In particular on the starting laws with subscript zero we can choose \(h_u\in A\) such that
\[
             \|h_u\|_\infty\le2,\qquad
             \|1-u h_u\|_{L^2(\rho_0\,dm_2)}=o(1).              \tag{MRC5}
\]

## 3. Placing the masks on separate angular arcs

Choose the initial package \(F_0,\rho_0,V_0\) as in (MRC1), with \(\|T_{\rho_0}-P\|_{\mathcal S^q}\to0\) for every fixed \(q>2\). Here is a verification using the proof of R190 (FAC3) at exponent two. One phase suffices since we do not require the full curve condition.

For a parent \(F_*\) of large least inverse cost \(C\), norm the inverse coset modulo \(\ker F_*\) in \(A^m\) by a norm-one functional taking value \(C\) there. Individual inverses exist by the maximal ideal space of the bidisk algebra. Extend the functional to continuous columns on the distinguished boundary and represent it as integration against \(v\,d\sigma\) with \(|v|=1\) almost everywhere and \(\sigma\) a probability. Take inverses \(Y_i\) of norms decreasing to \(C\). Since \(\int vY_i\,d\sigma=C\), we have \(\int|vY_i-C|^2\,d\sigma\le\|Y_i\|_\infty^2-C^2\to0\). The functional vanishes on \(G-Y_i F_*G\) for every algebra column \(G\). Letting \(i\to\infty\) proves that \((F_*-v/C)d\sigma\) annihilates the analytic columns.

Smooth \(\sigma\) and the annihilating row measure by the same strictly positive product trigonometric approximate identity, getting a polynomial density \(p>0\) and polynomial row \(v_*\). Annihilation persists under rotations. With \(C\to\infty\) and sufficiently fine smoothing,
\(\int |F_*-v_*/p|^2p\,dm_2=o(1)\).
Indeed \(v_*/p\) is the conditional average of \(F_*-v/C\) at the old point given its randomly rotated point, so conditional Jensen and uniform continuity of the individual \(F_*\) give the bound. Take a real trigonometric polynomial \(S\) uniformly approximating \(|F_*-v_*/p|^2p\) within a prescribed vanishing tolerance.

Fix these data. Choose a positive integer \(h\) with \(a+hb\ne0\) for every nonzero frequency \((a,b)\) of \(p,v_*,S\). Let \(D_t=b_r(zw)^t\) for \(0<r<1\) fixed, with \(b_r(v)=(v-r)/(1-rv)\). On the torus approximate each of the finitely many \(D_t^{a+hb}\) by a trigonometric polynomial \(Q_{a+hb}(zw)\) within \(1/t\), with \(Q_0=1\) and conjugate choices for negative powers. By the disk estimate proved in §4.3 below, all coefficients for nonzero powers tend uniformly to zero, using \(t|a+hb|\) there. Set
\[
 \Pi=(z^M w^J D_t,\ z^J w^M D_t^h),\qquad
 [U]=\sum_{a,b}\widehat U(a,b)
       z^{Ma+Jb} w^{Ja+Mb}Q_{a+hb}(zw).
\]
Choose \(J\) larger than every degree of the \(Q\)'s, then \(M\) larger than \(J\) times all old absolute indices plus those degrees. Every nonconstant term has both indices nonzero. Any positive old index remains positive in that coordinate. Thus \(\rho_0=[p]\) has Haar marginals, \(V_0=[v_*]\) annihilates analytic columns, and \([S]\) integrates to the old mean along either coordinate. The three brackets approximate their compositions with \(\Pi\) uniformly as \(t\to\infty\) with the old data fixed. In particular \(\rho_0>0\) eventually and for \(F_0=F_*\circ\Pi\), \(|F_0-V_0/\rho_0|^2\rho_0\) differs from \([S]\) uniformly by at most the initial approximation tolerance plus \(o_t(1)\). This gives (MRC1) by taking \(t\) sufficiently large at each input. The closed-bidisk bounds persist under \(\Pi\).

The kernel of each nonconstant summand of \([p]\) has operator norm at most its old coefficient modulus times \(\max_i|\widehat Q_{a+hb}(i)|\), since the modes of \(zw\) connect distinct input modes to distinct output modes and the other powers just shift indices. Thus \(\|T_{\rho_0}-P\|\) tends to zero at fixed old input. The Hilbert–Schmidt norm stays bounded for that input by uniform approximation. The inequality \(\|T\|_{\mathcal S^q}^q\le\|T\|^{q-2}\|T\|_{\mathcal S^2}^2\) and a diagonal choice down to \(q=2+1/l\) at step \(l\) give the stated simultaneous conclusion. We do not need a uniform upper bound on the old densities.

Fix \(k\ge2\). Divide the circle into \(k\) disjoint equal open arcs \(A_j\) up to endpoints, numbered in order of increasing frequency. Use the same partition on both axes. We will obtain cut indices \(n_1<\cdots<n_{k-1}\) such that
\[
      p_{u,n_i}(z,w)=\sum_{j>i}\mathbf1_{A_j}(u)+o_{L^2(\mu)}(1)
                \quad (u=z,w,\ 1\le i<k).                      \tag{MRC6}
\]
All fixed-index assertions below use the sequence of initial inputs. Constants in the construction may depend on the individual input. We use \(k=2\) for (MRC2).

Take smooth \(0\le\chi_j\le1\) supported in \(A_j\) and equal to one off narrow boundary strips there. Their excluded total length tends to zero. Choose \(c\ge1\) tending to infinity and integers \(N_j\ge 2c\) with large successive ratios, specified below. Set \(r_j=1-c/N_j\) and
\[
 B_j(z)=\prod_{\xi^{N_j}=1,\ \xi\in A_j} b_{r_j\xi}(z),\qquad
 b_a(z)=\frac{z-a}{1-\bar a z},\qquad
 \pi(z)=z\prod_{j=1}^k B_j(z).
\]
This finite Blaschke product fixes zero and preserves Haar by testing all characters. Put
\[
  F=F_0(\pi(z),\pi(w)),\qquad
  \rho_*=\rho_0(\pi(z),\pi(w)),\qquad
  V_*=V_0(\pi(z),\pi(w)).
\]
The new row satisfies the original closed-bidisk bounds, the marginals are Haar, and the conditional second-norm errors are bounded by the old ones. Every monomial of \(V_0\) has a strictly positive power in at least one coordinate. In that coordinate its pullback still has only strictly positive powers, so \(V_*\) still annihilates \(A^m\). If \(C_\pi\) is composition by \(\pi\) on circle second norms, an isometry fixing constants, then
\[
              T_{\rho_*}-P=C_\pi(T_{\rho_0}-P)C_\pi^* .
\]
This follows by testing separated functions of the two coordinates, or by expansion of \(\rho_0\). It preserves the nonzero singular values.

Smooth \(\rho_*,V_*\) by a common product Fejér convolution to get trigonometric polynomials \(\rho,V\). The smoothing degree is chosen after \(\pi\), sufficiently large that \(\|\rho/\rho_*-1\|_\infty=o(1)\), the conditional errors in (MRC1) still tend to zero, and \(\|\rho-\rho_*\|_\infty=o(1)\). This is possible by continuity and the individual positive minimum. The marginals and annihilation remain exact. Smoothing the density corresponds to multiplying its Fourier matrix on both sides by diagonal contractions fixing constants. The centered Schatten bounds are retained.

### 3.1. Two frequency estimates

On \(\operatorname{supp}\chi_j\), every factor associated with roots outside \(A_j\) has angular phase derivative bounded by \(C_\chi(1-r)\) for a root of radius \(r\), using
\((1-r^2)/|e^{it}-r\xi|^2\) and the distance to those roots. The constants may depend on the strips and \(k\). Each entire group outside the arc therefore costs \(O_\chi(c)\). For the \(j\)-th group complete the product over all \(N_j\)-th roots, writing \(C_j\) for the omitted product. The complete product is \(b_{r_j^{N_j}}(z^{N_j})\) up to a unimodular factor. Its uniform distance to that factor times \(z^{N_j}\) is \(O(e^{-c})\), since \(r_j^{N_j}\le e^{-c}\).

Consequently on the circle
\[
 \chi_j\pi=z^{N_j}g_j+O(e^{-c}),\qquad
       \|g'_j\|_\infty\le C_{\chi,k}(1+c),\qquad
 \|P_{<n}(\chi_j\pi)\|_2
       \le C e^{-c}+\frac{C_{\chi,k}(1+c)}{N_j-n}
                                \quad(n<N_j).                   \tag{MRC7}
\]
Here \(g_j\) is \(\chi_j z\prod_{\ell\ne j}B_\ell/C_j\) times the unimodular factor, the derivative is angular and \(P_{<n}\) keeps all circle frequencies below \(n\), including the negative ones. The last estimate is Parseval applied to \(g'_j\). The full group has phase derivative bounded by \(C N_j\) by the same complete-product formula. Positivity of the individual phase derivatives gives that bound on the \(j\)-th partial product. Thus for \(u=z,w\),
\[
 \|\partial_{\arg u}(\chi_j(u)\rho_*)\|_\infty
                       \le C_{\chi,k,\rho_0}(1+c+N_j).           \tag{MRC8}
\]
Large root counts on other arcs do not enter these derivative bounds.

For each initial input choose the strips, then \(c\), then \(N_1\), then successively \(n_i\) sufficiently large compared with \(C_{\chi,k,\rho_0}(1+c+N_i)\), followed by \(N_{i+1}\) sufficiently large compared with \(n_i+C_{\chi,k}(1+c)\). The ratios can exceed any prescribed finite factors for that input. The errors in (MRC7) at \(n=n_i,\ j>i\) and the bounds in (MRC8) divided by \(n_i\) for \(j\le i\) can thereby be made \(o(1)\).

### 3.2. Proof of the mask statement

For \(j>i\) use (MRC5) on the old law and pull back. In \(L^2(\rho\,dm_2)\),
\[
 \chi_j(u)
    =P_{\ge n_i}(\chi_j\pi)(u)\ h_u(\pi(z),\pi(w))+o(1).
\]
Indeed the pullback error is controlled by relative smoothing accuracy, and the removed part by (MRC7), the Haar marginal and \(\|h_u\|_\infty\le2\). The right side without the error belongs to \(u^{n_i}H\), by polynomial approximation of the circle projection in its second norm and multiplication by the bounded algebra function. Pairing with \(W_{u,n_i}\) and using (MRC4) gives
\(\int\chi_j(u)(1-p_{u,n_i})\,d\mu=o(1)\).

For \(j\le i\) we have \(\int\chi_j(u)q_{u,n_i}\rho\,dm_2=o(1)\). Replace \(\rho\) by \(\rho_*\) with uniform \(o(1)\) error in the density. Only powers at most \(-n_i\) of \(\chi_j\rho_*\) in the \(u\) coordinate enter the integral since \(q_{u,n_i}\in u^{Bn_i}A\). Their Haar second norm tends to zero by (MRC8) and Parseval. The mask is uniformly bounded. Equation (MRC4) now gives \(\int\chi_j(u)p_{u,n_i}\,d\mu=o(1)\). The excluded strips cost vanishing mass by the Haar marginals. This proves (MRC6).

The product table follows from the centered operator bound, since
\[
            \mu(A_j\times A_l)=1/k^2+o(1).                      \tag{MRC9}
\]
For use in R306 one can take these cuts directly in place of the first-crossing quantiles there. They have the required masses and can be separated by ratios exceeding \(B\) in (MRC3), chosen slowly using a prior upper bound on the conditional errors with slack for smoothing. The fixed-factor comparisons of R306 (SFR6) hold for these cuts as well. Thus its cell smoothing retains the product masses for this changed parent.

## 4. Inserting very high mixed frequencies

Use \(k=2\), \(n=n_1\), \(H_+=A_2\times A_2\), \(H_-=A_1\times A_1\). Up to this point \(\rho,V,\mu\) are the objects of §3. The final laws in (MRC2) will be denoted by \(\widetilde\mu=\widetilde\rho\,dm_2\). Choose a coordinate \(f=F_j\) with
\[
          \int_{H_+}|f|^2\,d\mu
                 \ge \delta^2\mu(H_+)/m
                 =\delta^2/(4m)+o(1).
\]
Take continuous cutoffs \(0\le u_\pm\le1\) supported inside \(H_\pm\), agreeing with their indicators except within strips of vanishing marginal measure. Approximate \(u_+\bar f,\ u_-\) by trigonometric polynomials \(T_+,T_-\) to uniform error \(o(1)\), using the same product Fejér averaging so that \(|T_+|+|T_-|\le1\). Set \(T=T_++T_-\). Then
\[
   A_+=\int_{H_+} f T\,d\mu=\int_{H_+}|f|^2\,d\mu+o(1),\qquad
   A_-=\int_{H_-}\bar T\,d\mu=1/4+o(1).                         \tag{MRC10}
\]
The same holds using only \(T_+\) in the first integral and only \(T_-\) in the second.

All changes below are of the form
\[
      \widetilde\rho=\rho R,\quad \widetilde V=V R,\quad
      R=1+\sum_{\gamma}z^{D a_\gamma}w^{D b_\gamma}R_\gamma,
      \qquad a_\gamma b_\gamma<0.                              \tag{MRC11}
\]
Here \(R\) is strictly positive, the integers and trigonometric polynomials \(R_\gamma\) in the finite sum are fixed before choosing \(D\), and \(D\) is taken as large as needed for that individual test. No uniform upper bound on \(R\) over the sequence is required.

* For \(D\) large all shifted terms in \(\widetilde\rho,\widetilde V\) have strictly mixed signs in the two Fourier coordinates, so both Haar marginals and analytic annihilation are exact. The new error is exactly \(E\). The changes to the two conditional integrals in (MRC1) tend uniformly to zero as \(D\to\infty\) with the other data fixed. Indeed approximate each continuous coefficient \(|E|^2\rho R_\gamma\) uniformly by a trigonometric polynomial. The shifted polynomial integrates to zero in either coordinate for large \(D\). The finite sum of approximation errors can be prescribed arbitrarily small.
* Against each fixed integrable function, \(\widetilde\rho\) converges weakly in this testing sense to \(\rho\) as \(D\to\infty\), by the Riemann–Lebesgue lemma. In particular the integrals measuring each error of (MRC6) squared can be preserved up to \(o(1)\). Use the same masks for \(F\), making the errors in (MRC1) small enough to keep (MRC3), since its costs are already fixed for the individual input. They then have (MRC4) for the new law as well. Other sharp arrays at these thresholds have the same indicators up to \(o(1)\) in mass by comparison with the new \(W_{u,n}\). The masses in (MRC9) persist.
* Consequently for a unit second-norm test on the **new** product law, replacing \(\mathcal O\) by the event \(x_1\in H_+,\ x_2\in H_-\) costs \(o(1)\) by Cauchy–Schwarz. This remains true for tests of growing supremum norm.

All limits in \(D\) below are taken in this finite-data sense, with the resulting inequalities imposed to arbitrarily small errors before proceeding to the next input.

### 4.1. A single monomial

Put \(Z=z^D w^{-D}\), \(R=1+\tfrac12\Re(ZT)\) and
\(G=e_j\overline{Z(x_1)}Z(x_2)\). The new density is positive, and the test has modulus one and both power sums zero. By independence the deterministic rectangle pairing is
\[
  \left(\int_{H_+} f\bar Z\,d\widetilde\mu\right)
  \left(\int_{H_-} Z\,d\widetilde\mu\right)
                      =\tfrac1{16}A_+ A_-+o(1).
\]
Indeed only the term without a fast phase survives in each factor, with coefficient \(1/4\). This proves the claimed constant by (MRC10). This version necessarily has a large conditional correlation. The second factor tends to \(1/16\), whereas its product-of-marginals analogue tends to zero. The test in that factor separates as \(\mathbf1_{A_1}(z)z^D\) times \(\mathbf1_{A_1}(w)w^{-D}\).

### 4.2. Both sums zero with small centered operator norm

For an integer \(l\ge2\) put \(\eta=l^{-1/4}\) and use
\[
 Z_s=(z/w)^{D5^s}\quad(1\le s\le l),\qquad
 R=\prod_{s=1}^l\left(1+\eta\,\Re(Z_s T)\right).
                                                                    \tag{MRC12}
\]
Every factor is positive. In the expansion, each digit vector \(\varepsilon\in\{-1,0,1\}^l\) gives the phase \((z/w)^{D b(\varepsilon)}\), \(b(\varepsilon)=\sum_s\varepsilon_s5^s\), and coefficient
\[
      (\eta/2)^{d(\varepsilon)}T^{d_+}\bar T^{d_-},
\]
where \(d_\pm\) count the two nonzero signs and \(d=d_++d_-\). The integers \(b(\varepsilon)\) are distinct since at the highest differing digit the lower differences have sum in modulus at most \(2\sum_{i<s}5^i<5^s\). This proves (MRC11).

For sufficiently large \(D\) the Fourier matrices of the density terms for different digit vectors have disjoint sets of row indices and disjoint sets of column indices. Indeed their unshifted widths are finite for fixed \(l,T,\rho\), and both translations separate by at least \(D\). In the operator convention the input Fourier indices may have their signs reversed, which preserves disjointness. Thus the nonzero digit vectors give orthogonal input and output blocks. The operator attached to \(\rho T^{d_+}\bar T^{d_-}\) has norm at most one, since its absolute kernel is bounded by \(\rho\), which is doubly stochastic. Its squared Hilbert–Schmidt norm is at most \(\|\rho\|_2^2\) with Haar norm. Frequency translations are unitary on each side. Therefore
\[
 \|T_{\widetilde\rho}-T_\rho\|\le\eta/2,\qquad
 \|T_{\widetilde\rho}-T_\rho\|_{\mathcal S^q}^{q}
    \le\|\rho\|_2^2\left((1+2(\eta/2)^q)^l-1\right)
                    \quad(q\ge2).                               \tag{MRC13}
\]
For the second inequality use the operator and Hilbert–Schmidt estimates on the unscaled blocks and sum their \(q\)-th powers including the scaling. For fixed \(q>4\) the right side tends to zero with \(l\) for each old input. Choose \(l\) sufficiently large at input number \(a\) for \(q=4+1/a\), and then choose \(D\). This gives the asserted centered bounds by §3 and monotonicity of Schatten norms.

Use
\[
             G_0=\frac{e_j}{\sqrt l}\sum_{s=1}^l
                               \overline{Z_s(x_1)}Z_s(x_2).
\]
Each pair of power sums is zero. For \(s\ne t\),
\[
          \int\bar Z_s Z_t\,d\widetilde\mu
                       =(\eta/2)^2\int |T|^2\,d\mu .
\]
The unique resonant digit vector has a plus at \(s\) and a minus at \(t\), and every other term integrates to zero exactly for large \(D\) by finite Fourier support. Independence yields
\[
 \|G_0\|_2^2
      =1+\frac1l\sum_{s\ne t}
                  \left|\int\bar Z_s Z_t\,d\widetilde\mu\right|^2
      \le1+(l-1)\eta^4/16\le17/16 .
\]
Set \(G=G_0/2\). For each \(s\), the two one-sample factors of the rectangle pairing for the unscaled monomial tend as \(D\to\infty\) to \((\eta/2)A_+\) and \((\eta/2)A_-\), respectively. The corresponding single nonzero digit is the unique resonant choice. The remaining finite terms tend to zero by the Riemann–Lebesgue lemma, also with the indicators present. Require the errors in the two factors to be at most \(l^{-2}\) simultaneously, for the already fixed \(l\). The summed pairing is then
\[
          \frac{\sqrt l\,\eta^2}{8} A_+ A_-+o(1)
                      =\frac18 A_+ A_-+o(1).
\]
This implies (MRC2) and in fact gives twice its lower bound. Neither the input norm estimate nor the event replacement charges a separate budget per monomial.

**Finite numerical check of the indexing only.** For the separate scalar model \(\rho=T=1\), \(l=2,\ldots,6\), start with coefficient one at zero. At step \(s\) retain the old coefficients and add copies shifted by \(\pm5^s\) with multiplier \(\eta/2\). The resulting tables had \(3^l\) distinct entries. Summing the squared coefficients at \(5^s-5^t\) over \(s,t\) and dividing by \(l\) agreed with \(1+(l-1)/(16l)\) within \(9\cdot10^{-16}\) in double precision. This checks the expansion and normalization independently of the singular-law assumptions.

### 4.3. Strictly positive sums and small Schatten norms down to every \(q>2\)

We need analytic polynomials \(P_t\) on one circle with
\[
     \|P_t\|_\infty\le1,\qquad
     \min_{\mathbb T}|P_t|\longrightarrow1,\qquad
     \max_i|\widehat P_t(i)|\longrightarrow0.                    \tag{MRC14}
\]
For completeness, take the \(t\)-th power of \(b_r\) at a fixed \(0<r<1\), then a sufficiently accurate Fejér mean, with uniform error at most \(1/t\). For the power, write \(b_r(e^{i\theta})=e^{i\psi(\theta)}\), where \(\psi'=(1-r^2)/(1-2r\cos\theta+r^2)\). Off fixed small neighborhoods of \(0,\pi,2\pi\), the derivative is strictly monotone on each of two intervals with \(|\psi''|\) bounded below there. The part where \(|t\psi'-i|\le\sqrt t\) has length \(O(t^{-1/2})\) on each, uniformly in the integer \(i\). On the remaining pieces integrate the phase \(t\psi(\theta)-i\theta\) by parts, using monotonicity of the reciprocal derivative for the same bound. Shrink the excluded neighborhoods after taking \(t\to\infty\). This proves the last assertion as in R189 (WR5). Fejér means preserve the upper bound and analyticity.

Let \(D>\deg P_t\) and set
\[
 Z_+=z^D w^{-2D}P_t(zw),\qquad Z_-=z^{2D}w^{-D}P_t(zw),
 \quad R=1+\tfrac12\Re(Z_+T_++Z_-T_-),\qquad
 G=e_j\overline{Z_+(x_1)}Z_-(x_2).
\]
The bound \(|T_+|+|T_-|\le1\) gives \(R\ge1/2\), and (MRC11) applies after fixing \(t\). Every power sum of \(G\) in either axis is \(D+i_2-i_1>0\) for two exponents of \(P_t\). Its supremum norm is at most one.

The kernel \(P_t(zw)\) has operator norm \(\max_i|\widehat P_t(i)|\) since its Fourier matrix sends distinct input modes to distinct output modes with these coefficients. The conjugate kernel has the same bound. Multiplication by a character shifts the input and output indices. Consequently the operator of \(\widetilde\rho-\rho\) has norm at most
\[
        C\left(\sum_{\pm}\sum_{a,b}
                    |\widehat{\rho T_\pm}(a,b)|\right)
                    \max_i|\widehat P_t(i)|.
\]
The sum in parentheses is finite before \(t\) is chosen. The Hilbert–Schmidt norm is at most \(\|\rho\|_2\). Use the same interpolation and diagonal choice as at the beginning of §3, now with \(q=2+1/a\) at input \(a\), taking \(t\) sufficiently large and \(D\) last.

The pairing factors as in §4.1. Only the matching phase in each modulation contributes in the limit in \(D\), giving
\[
 \frac1{16}
 \left(\int_{H_+} f T_+ |P_t(zw)|^2\,d\mu\right)
 \left(\int_{H_-} \bar T_- |P_t(zw)|^2\,d\mu\right)+o(1).
\]
The two distinct phase centers prevent any other cancellation, since all unshifted polynomials are fixed as \(D\to\infty\). By (MRC14) and (MRC10) this proves (MRC2) for the third version.

## 5. A limitation of the zero-sum method

In the third version the smallness can include
\[
       \|T_{\widetilde\rho}-P\|\,\|\widetilde\rho\|_\infty^h\to0
                  \qquad(h=1,2,\ldots),                         \tag{MRC15}
\]
as in [R307 (JL3)](2026-12-27-r307-prescribing-the-joint-law-of-the-two-orders.md). Indeed in the initial dispersion the bound \(1+\|p\|_\infty\) on \(\|\rho_0\|_\infty\) can be fixed before choosing \(t\). Carry it through the Blaschke products and smoothing, then allow another factor \(3/2\) in §4.3. Both choices of spreading parameter can give an operator error smaller than any prescribed tolerance for this upper bound. Use a diagonal over \(h\).

There is a direct reason why §4.2 cannot give (MRC15) together with its fixed angular low cell. Return to notation \(\mu=\rho\,dm_2\) for any sequence satisfying (MRC1), (MRC3)–(MRC4), with \(n\to\infty\). Suppose \(a=\|T_\rho-P\|\), \(C=\|\rho\|_\infty\) obey \(a\sqrt C\to0\). Assume also that the simultaneous low event differs in mass by \(o(1)\) in symmetric difference from a fixed product set \(L=L_z\times L_w\). Then the pairing in (MRC2) tends to zero uniformly when **both power sums are zero**. No product form is needed for the simultaneous high event \(H'\).

In fact the balanced tests here have the form \(G=g(y)\), \(y=x_2/x_1\) componentwise. The low event can first be replaced by \(L\) at cost \(o(1)\). With
\(\alpha=F\mathbf1_{H'}\rho,\ \beta=\mathbf1_L\rho\)
the ratio density and the row to be integrated against \(g\) are
\[
       d(y)=\int\rho(x)\rho(xy)\,dm_2(x),\qquad
       h(y)=\int\alpha(x)\beta(xy)\,dm_2(x).
\]
For Fourier convention \(\widehat f(t)=\int x^{-t}f(x)\,dm_2(x)\), their coefficients are \(|\widehat\rho(t)|^2\) and \(\widehat\alpha(-t)\widehat\beta(t)\). Every nonconstant coefficient of \(\rho\) has modulus at most \(a\), so
\[
             \|d-1\|_2^2\le a^2\|\rho\|_2^2\le a^2 C=o(1).
\]
Also \(\sup_t|\widehat\beta(t)-\widehat{\mathbf1_L}(t)|\le a\) by the product representation and the definition of \(a\). Thus replacing \(\beta\) by \(\mathbf1_L\) in \(h\) costs at most \(a\|\alpha\|_2\le a\sqrt C=o(1)\) in Haar second norm. For each fixed frequency \(t\), \(\widehat\alpha(-t)=o(1)\), since the high indicator may be replaced by \(q_{z,n}q_{w,n}\) up to \(o(1)\) in first mean under \(\mu\), and their delays cancel any fixed negative indices. The resulting analytic row pairing is \(o(1)\) by (MRC1). As \(|\widehat\alpha|\le1\) and \(\widehat{\mathbf1_L}\in\ell^2\) is fixed, dominated convergence gives \(\|h\|_2=o(1)\). Now \(|h|\le d\), so
\[
     \int |h|^2/d\,dm_2
           \le 2\|h\|_2^2+\int_{\{d<1/2\}}d\,dm_2=o(1),
\]
using \(\|d-1\|_2=o(1)\). Cauchy–Schwarz with \(\int|g|^2 d\,dm_2\le1\) proves the assertion. This explains the distinction between the two power conditions in the presence of the additional bound. It does not give such a restriction for arbitrary moving low events.

## 6. Scope

The changes in §4 insert information at mixed frequencies of both signs, above any previously specified finite cutoff. The single-coordinate leaf test cannot use these frequencies in both samples at once. The cycle test can. Vanishing centered conditional operator norm still permits this phenomenon, including the case of zero total powers. The proof of §4.2 gives no vanishing \(\mathcal S^4\) bound for that case. The stronger Schatten assertion of §4.3 uses strictly positive power sums. We do not impose R190's entire algebraic-curve Fourier mass condition on the final law.

There is no conflict with R306 (SFR11). Its low cells have undergone a positive smoothing that limits their degrees separately in both coordinates. That step can remove the mixed frequencies used here. Section 3 offers angular control of the masks before that smoothing. R307 gives a separate construction with prescribed joint order law. A next test is whether a product table on the **smoothed** laws allows the crossed cells to be controlled using several independent samples and the separated degrees. These deductions are conditional on failure and the non-strict endpoint. They establish neither failure nor a strict endpoint estimate.
