# R322. Joint projections at stopped labels

27 December 2026, endpoint. Conditional working proof. Assume failure of the uniform inverse bound at fixed length \(m\) and gap \(\delta\) together with \(S_z(m,\delta)\le1\). The scalar joint projection formula holds for sums of products of two moving disk vectors with uniformly bounded Hilbert norms, in arbitrary dimensions. A conditional construction shows why extending the formula to all bounded operator products would require more precise control of the labels. Even a **scalar disk contraction of \(zw\)** can fail the formula for the R180 labels with the indicated choice of mesh.

## 1. Setting and projection identity

Use the regular simultaneous tests of [R191](2026-12-26-two-stopped-coordinates.md) and [P01 (19)–(20)](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex). Thus \(A=A(\mathbb D^2)\), the rows \(F\in A^{1\times m}\) satisfy \(\delta\le |F|\le1\) on the **closed bidisk**, and \(\mu\) has strictly positive trigonometric polynomial density against normalized Haar measure and both marginals Haar. The row error \(E\) satisfies \(\int(F-E)G\,d\mu=0\) for all \(G\in A^m\), with conditional second norms tending uniformly to zero in both directions. Write \(H=\overline A^{L^2(\mu)}\) and \(P\) for its orthogonal projection, also componentwise. In particular
\[
                   \|PF^*\|_2\le\|E\|_2=o(1).
\]

Use [R180 (OSF3)–(OSF6), (OSF10)–(OSF11)](2026-12-26-order-on-conditional-fiber-samples.md) on both axes. Given the physical pair \((\zeta,\omega)\), sample conditionally independent disk Brownian paths from zero given the respective exits, as in (TSC1). The physical label \(U\) is exactly uniform given \(\zeta\), hence independent of the entire first path. Likewise \(V\) is independent of the second path. Neither independence is assumed for the pair of paths. Let \(b_t,c_t\) be the first hits of the two continuous Wold profiles \(x,y\) at level \(t\), using the initial point for levels at or below the initial profile and the exit at 1. These evaluations are jointly measurable by the first passage construction using the continuous running maximum. The points \(b_U,c_V\) need not occur at stopping times. Only deterministic levels are used in stopping arguments.

For a **fixed** equal grid of size \(k\), on each label box
\[
        D=\{u_-<U\le u_+,\ v_-<V\le v_+\}
\]
use \(a=b_{u_-},\ b=b_{u_+},\ d=c_{v_-},\ c=c_{v_+}\), as in [R192 (ITR1)–(ITR2)](2026-12-26-interior-tests-on-label-rectangles.md). For a moving algebra row \(g\) of arbitrary finite length with \(\|g\|_\infty\le1\) write
\[
 g_0=g(\zeta,\omega),\quad g_+=g(b,c),\quad g_-=g(a,d),
 \quad g_\circ=g(b_U,c_V),\qquad Y=Pg_0^*.
\]
The second norm uses the full joint law. Allow any column \(L\) given on each box by a measurable function \(L_D\) of the two **lower** histories through \(a,d\), with pointwise Hilbert norm at most one. Use bounded representatives on the whole history space. Then
\[
 \boxed{\quad
 \|g_+^*-L\|_2^2=\|Y-L\|_2^2+\|g_+^*-Y\|_2^2+o_k(1).
 \quad}                                                        \tag{JSP1}
\]
Here \(o_k(1)\) tends to zero along the singular tests with \(k\) fixed, uniformly in the row, dimension and permitted column. The same conclusion holds with \(g_+\) replaced by either \(g(b,\omega)\) or \(g(\zeta,c)\). For \(F\), choosing \(L=F_-^*\) gives for every fixed grid
\[
             \|F_+-F_-\|_2^2
             =\|F_+\|_2^2+\|F_-\|_2^2+o_k(1)
             \ \ge\ 2\delta^2-o_k(1).                           \tag{JSP2}
\]
For this last conclusion alone, (ITR2) with the lower column suffices.

## 2. Proof of the identity

First the physical conditional mean \(\ell=\mathbb E[L\mid\zeta,\omega]\) admits columns \(H_L\in A^{\dim L}\) with
\[
           \|H_L\|_\infty\le1+o_k(1),\qquad
           \|\ell-H_L\|_2=o_k(1).                                \tag{JSP3}
\]
The same assertion applies separately to the conjugate. For a single box integrate with respect to the two separate stopped path laws \(\lambda,\kappa\) of (TSC1), denoting the lower histories by \(h,h'\). Form the boundary column
\[
 T_D=\int L_D(h,h')\,P_a(\zeta)(1-Q_a(\zeta,\omega))\,
                  P_d(\omega)(1-R_d(\zeta,\omega))\,d\lambda(h)d\kappa(h').
\]
Here \(Q_a,R_d\) are the slice filters of (TSC2) chosen uniformly within \(o(1)\) of \([0,1]\) as in (OSF11). At a zero lower level use the entire corresponding factor equal to 1. The products \(P_a(1-Q_a),P_d(1-R_d)\) extend to the algebra by cancellation, since \(Q_a(a,w)=R_d(z,d)=1\). The nonzero lower hits are in compact subsets of the open disk for each late individual test. Thus the Borel choices give Bochner integrals in the separable algebra, with no common compactness required. The uniform norm of \(T_D\) is at most \(1+o(1)\) by the two mass-one identities (OSF4).

With both filter complements replaced by 1 the integral is the conditional mean of \(L_D\) given the physical pair, by (TSC1). On \(D\) the second-norm difference tends to zero by conditional Jensen. Indeed the two filters approximate the respective prefixes \(\mathbf1_{\{U\le u_-\}},\mathbf1_{\{V\le v_-\}}\) in joint second norm by (OSF6) and the comparisons preceding (OSF11). Each prefix vanishes on the box and the factors are uniformly bounded. The separate laws in this integral are reference laws with the displayed Poisson factors. Unconditional independence of the two histories would generally be false.

To assemble the boxes, take the analytic first-axis prefix approximants \(R_{i/k}^{z}\) of (OSF11) with \(R_1^z=1\), and put
\[
      W_i^z=R_{i/k}^{z}\prod_{\ell<i}(1-R_{\ell/k}^{z}),\qquad 1\le i\le k.
\]
They approximate the cell indicators in second norm, sum to 1 and have \(\sum_i |W_i^z|\le1+o_k(1)\) uniformly. The last bound follows by moving the finitely many inputs to the real segment, where the weights are nonnegative and sum to 1. Use the analogous \(W_j^w\). The sum of \(W_i^zW_j^w T_D\) gives (JSP3), with all errors independent of dimension.

Next, for any physical \(h\in H^{\dim L}\) of second norm at most one,
\[
 \mathbb E\,g_+h=\mathbb E\,g_0h+o_k(1),\qquad
 \mathbb E\,g_+L=\mathbb E\,g_0L+o_k(1).                          \tag{JSP4}
\]
For the first assertion take algebra columns and then use density. Apply the last three lines of (TSC2) on each box as in (ITR1), with the single and mixed differences of \(g\) **multiplied by \(h(z,w)\) left at the physical arguments**. In the first direction the scalar test at \((b,d)\) is
\[
                \frac{g(z,w)-g(b,w)}{(z-b)/(1-\bar b z)}h(z,w).
\]
Use the second direction at \((a,c)\) and the mixed difference divided by both Blaschke factors at \((b,c)\). The global second norms are at most \(2,2,4\) by divisibility and the original physical marginal. The second assertion uses \(L_D\) in place of \(h\) on that box, measurable at every required pair of stops. A terminal upper point makes the corresponding difference zero. At lower level zero the event lost by using the initial profile has mass \(o(1)\), and bounded row differences and Cauchy–Schwarz suffice. These comparisons give (JSP4) also for either single upper substitution.

On the whole law \(\mathbb E\,g_0 h=\mathbb E\,Y^*h\) by projection. For \(L\), (JSP3) gives
\[
      \mathbb E\,g_0 L=\mathbb E\, g_0 H_L+o_k(1)
       =\mathbb E\,Y^* H_L+o_k(1)=\mathbb E\,Y^* L+o_k(1).
\]
In particular taking \(h=Y\) in (JSP4) shows that the cross term between \(g_+^*-Y\) and \(Y-L\) tends to zero. This proves (JSP1). Projection was used only after summing the boxes.

## 3. Arbitrarily long Hilbert vectors and bounded families

A sufficient condition for \(\|Pg_0^*-g_\circ^*\|_2\to0\) is
\[
   \lim_{k\to\infty}\limsup_{\rm tests}
       \big(\|g_+-g_-\|_2+\|g_\circ-g_-\|_2\big)=0.              \tag{JSP5}
\]
Indeed take \(L=g_-^*\) in (JSP1) and use the triangle inequality. Both \(g_\circ^*\) and its conjugate then admit physical algebra approximants of supremum norm at most \(1+o(1)\) and second-norm error \(o(1)\). For this, \(g_-^*\) is close to \(Y\) in the iterated limit, hence close to its own physical conditional mean by minimality. Apply (JSP3) also to its conjugate and choose a slow diagonal. All conclusions apply after rescaling by a common constant.

For any moving disk algebra contraction \(v\) taking values in a finite Hilbert space, optional sampling gives
\[
 \mathbb E\|v(b)-v(a)\|^2=
  \frac1k\sum_{i=1}^k
       \mathbb E\|v(b_{i/k})-v(b_{(i-1)/k})\|^2\le\frac1k.        \tag{JSP6}
\]
Here \(U\) is independent of the entire first path, and the martingale has squared terminal norm at most one in expectation. The bound with \(b_U\) in place of \(b\) follows by integrating over deterministic levels in each interval and applying the same martingale inequality up to its upper endpoint. The second direction is identical.

Consequently (JSP5) holds for any bounded algebra output with a fixed modulus of continuity in a fixed number of such disk vectors, on their actual ranges, uniformly over the sequence. Indeed use (JSP6), Chebyshev and boundedness for the exceptional set. For a multilinear contraction of \(l\) vectors the two terms in (JSP5) separately cost at most \(l/\sqrt k\) by telescoping. In particular for two disk algebra columns \(u,v\) of norm at most one of the same arbitrary finite dimension \(d\),
\[
 \boxed{\quad
 \left\|P\overline{\sum_{j=1}^d u_j(\zeta)v_j(\omega)}
         -\overline{\sum_{j=1}^d u_j(b_U)v_j(c_V)}\right\|_2=o(1).
 \quad}                                                         \tag{JSP7}
\]
There is no dependence on \(d\) or on either degree. The transpose pairing is bilinear. Tensor products into a Hilbert space are also allowed. In the scalar case \(d=1\) this gives the product of the two separate stopped actions directly. No multiplication of two merely second-norm approximations is needed.

For moving disk matrix contractions \(A\), the assertion on every **fixed input direction per test** follows from (JSP6) applied to the resulting vector, uniformly in the choice of that unit direction. A Hilbert–Schmidt bound allows the whole matrix with that norm. More generally a factor in a bounded product may be tested in operator norm if
\[
       \lim_{k\to\infty}\limsup_{\rm tests}
        \frac1k\sum_i\mathbb E
        \|A(b_{i/k})-A(b_{(i-1)/k})\|_{\rm op}^2=0.
\]
For intermediate deterministic levels the estimate follows by conditional Jensen for the squared operator norm. Telescoping then applies to a fixed number of such factors acting on a Hilbert vector. The output in (JSP1) is still measured in Hilbert norm.

The obstruction from (JSP2) is quantitative. For any uniformly bounded approximating rows \(g\) satisfying just the first term of (JSP5), (JSP4) and (JSP3) with the lower \(g_-^*\) give \(\mathbb E F_+g_+^*\to0\) in the iterated limit. Thus
\[
   \liminf_{\rm tests}\|F-g\|_\infty^2\ \ge\
      \delta^2+\liminf_{k\to\infty}\liminf_{\rm tests}\|g_+\|_2^2.
                                                                    \tag{JSP8}
\]
In particular a common approximation to accuracy strictly below \(\delta\) of this type would exclude the assumed failure. Extending the stopped formula itself to arbitrary scalar bidisk contractions would also exclude it, by applying the formula to each of the fixed \(m\) entries of \(F\).

## 4. A growing family with the supremum inside the expectation

Even on one axis the operator norm inside the second mean poses an obstruction. Use any of the radial Wold constructions of [R307 §§1–4](2026-12-27-r307-prescribing-the-joint-law-of-the-two-orders.md). For late tests \(x(0)=o(1)\) and \(x(r)=\sum_l p_l r^{2l}\) with \(p_l\ge0,\ \sum_l p_l=1\). For \(1/4\le t\le3/4\) let \(r_t\) be the unique positive level radius. Then \(r_{1/4}\ge1/3\) eventually, by \(x(r)\le x(0)+r^2\), and \(r_{3/4}<1\).

Conditional on the physical pair, the hit \(b_U\) has the law on the circle of radius \(r_U\) weighted by \(P_{b_U}(\zeta)\) on this interval of labels. This follows by taking the conditional path law for the given exit. Equivalently disintegrate first at deterministic \(t\), then use the independence of \(U\) and the first path and the dependence of the sampled path on the physical pair only through \(\zeta\). Thus
\[
 \mathbb E[b_U^n\mid\zeta,\omega]=r_U^{2n}\zeta^n,\qquad
 \operatorname{Var}(b_U^n\mid\zeta,\omega)=r_U^{2n}-r_U^{4n}.
\]
Take the matrix \(A(z)=\operatorname{diag}(z,\ldots,z^D)\), with
\(D=\lceil1/(-\log r_{3/4})\rceil\). On the indicated event the physical index \(n=\lceil1/(-\log r_U)\rceil\) satisfies \(e^{-1}/3\le r_U^n\le e^{-1}\). For **every** physical matrix \(Y_0\),
\[
 \mathbb E\|A(b_U)^*-Y_0\|_{\rm op}^2
        \ge \tfrac12(e^{-1}/3)^2(1-e^{-2}).                       \tag{JSP9}
\]
Use its selected diagonal entry and the conditional variance. This includes the matrix of componentwise projections. It distinguishes the uniform direction estimate in §3 from a pointwise supremum over a growing family.

## 5. Scalar and vector obstructions with the actual R180 tie rule

There exist simultaneous regular tests under the same failure hypothesis and choices of the R180 labels, with moving algebra contractions \(g\) of each of the following forms,
\[
 \begin{array}{ll}
 \text{(i)} & g(z,w)=f(zw),\qquad f\in A(\mathbb D),\quad \|f\|_\infty\le1,\\
 \text{(ii)} & g(z,w)=u(w)^t A(z)u(w),\\
 \text{(iii)} & g(z,w)^t=B(z)u(w).
 \end{array}                                                     \tag{JSP10}
\]
Here \(u\) is a disk column contraction, \(A,B\) disk matrix contractions in operator norm, \(t\) denotes transpose, and the dimensions may grow. In each case
\[
       \|P g_0^*\|_2\longrightarrow0,\qquad
       \liminf\|g_\circ\|_2^2\ge 1/8.                            \tag{JSP11}
\]
The same tests also allow other choices of these symbols for which
\[
   \|P g_0^*-g_0^*\|_2\to0,\quad \|g_0\|_2\to1,\qquad
               \liminf\|P g_0^*-g_\circ^*\|_2^2\ge1/4.            \tag{JSP12}
\]
These are conditional obstructions to the proposed extension for unspecified R180 labels. They use the latitude in how slowly the finite lists in R180 are refined. The rows and laws vary together. No obstruction is claimed for a finer prescription tying each label to the frequencies of a prescribed symbol.

### 5.1. The test family

Fix an even integer \(h\) and take the diagonal mixture of \(h\) cells of equal mass as in R307. In this section limits with \(h\) fixed are taken first. We give the modifications to that construction in detail. They keep both marginals Haar in **every** cell and make the two original concentration points visible by a single monomial. We do not require the small centered kernel norm (JL3).

Use the initial parents \(F_*\), inverse costs \(C_*\to\infty\), \(\lambda=C_*^{-1}\), and the construction through the end of R307 §2, at exponent 2 and slack \(\gamma=o(\lambda)\). The two lists of centers can be taken identical,
\[
  \xi_i=\xi'_i=\exp(\pi\mathrm i(i-1)/h),\qquad
                \gamma_i=\xi_i\xi'_i,\qquad i=1,\ldots,h .
\]
Thus \(\gamma_i\) are the \(h\)-th roots of unity. Use common lists
\(1\le l_1<d_1<l_2<\cdots<l_h<d_h\), \(d_i/l_{i+1}\to0\), on both axes. At each position choose the common lower bound after both preceding upper bounds, then the two localizing automorphisms, then an upper bound sufficient for both Fejér rotations. Increasing that degree sufficiently preserves the required estimates by concentration of the Fejér kernels. Require also that the rotated points converge in probability to the specified centers by making the localizing parameters and then the rotation errors sufficiently small. The positive uniform admixture at the end of R307 §2 tends to zero.

Explicitly the resulting row \(F_1\) obeys the same closed-bidisk gap and upper bound. The diagonal pairs of polynomial densities \(P_i,R_i\), probability and row respectively, have degrees at most \(d_i\) in each coordinate. The spectral support of \(R_i\) has first or second index strictly above \(l_i\), and
\[
      \|F_1-R_i/P_i\|_{L^2(P_i dm_2)}\le\lambda+3\gamma/4 .
\]
Under \(P_i dm_2\) the two coordinates tend in probability to \((\xi_i,\xi_i')\). These facts use the localized automorphisms and the modulation in (JL5)–(JL7), before the auxiliary flattening in R307 §3.

For each \(i\) approximate \(|F_1-R_i/P_i|^2P_i\) uniformly by a trigonometric polynomial \(S_i\) with error far below \((\lambda+\gamma)^2-(\lambda+3\gamma/4)^2\), say less than one third of this difference. Take integers \(M\), then \(T\), large for all these fixed polynomials, and put
\[
 \begin{split}
    \pi_N(z,w)&=(z^N w,zw^N),\qquad
    \Pi=\pi_M\circ\pi_T=(z^{A_0}w^{B_0},z^{B_0}w^{A_0}),\\
    A_0&=TM+1,\qquad B_0=T+M,\qquad J=A_0+B_0=(M+1)(T+1).
 \end{split}
\]
Set \(F=F_1\circ\Pi,\ \rho_i=P_i\circ\Pi,\ V_i=R_i\circ\Pi\) and
\(D_i=Jd_i,\ L_i=Jl_i\). Endow the physical pair with the average law of the \(\rho_i\,dm_2\), retaining the cell index \(I\) as an extra random variable. The composition is a surjective torus homomorphism preserving Haar measure. Under cell \(i\), \((\zeta\omega)^J\to\gamma_i\) in probability.

To verify the frequency assertions, let \(d_*\) bound both degrees of all the old polynomials, including the \(S_i\). Choose \(2 B_0(d_*+1)<J\) and \(D_h<T^2-1\) by taking \(M\) and then \(T\) sufficiently large. An old nonconstant frequency \((a,b)\) goes to
\[
      (Ja+B_0(b-a),\ Jb+B_0(a-b)).
\]
Each coordinate has absolute value at least \(B_0\), using the other term when the corresponding old index vanishes. A positive index above \(l_i\) becomes an index above \(L_i\). Thus the degree and support assertions of (JL1) hold, and every \(\rho_i\) has both marginals Haar. The comparison with \(S_i\circ\Pi\) gives (JL2) at bound \(\lambda+\gamma\) by integrating in either direction. The mixture is a simultaneous regular test by Jensen and the unshifted annihilation. All powers defining \(\Pi\) are positive, preserving the closed-bidisk hypothesis.

We can and do take \(T\) large enough that in each cell the conditional distribution function of the normalized argument of either exit, given the other, differs uniformly from the uniform distribution function by \(o_h(1)\). Integrating a nonconstant frequency over any initial arc in either direction costs at most \(1/(\pi B_0)\). The finite sum of absolute coefficients of \(P_i\) was fixed before \(T\). For the same reason the joint distribution of the two normalized arguments in each cell tends weakly to uniform product measure, or one may use the conditional distribution estimate and the exact Haar marginal.

### 5.2. Radial profiles and the tie rule

The first Wold profile of the mixture is \(x(r)=\sum_{l\ge0}p_l r^{2l}\) with \(p_l=\|X_l\|^2,\ \sum p_l=1\), and likewise in the other direction. Indeed the final composition with \(\pi_T\) preserves the translations \((z,w)\mapsto(\alpha z,\alpha^{-T}w)\) for \(\alpha^{T^2-1}=1\). As in R307 §3 the expansion of 1 terminates at degree \(D_h<T^2-1\), and the distinct characters make the coefficient vectors orthogonal. The exchanged translations give the second direction.

For \(i<h\), write \(e_i=\mathbf1_{\{I\le i\}}\). For every \(D_i<n\le L_{i+1}\),
\[
  \left\|e_i-\sum_{l<n}z^l X_l\right\|_2=o_h(1),\qquad
                      \sum_{l<n}p_l=i/h+o_h(1).                 \tag{JSP13}
\]
Here the first identity uses the physical wandering functions and the enlarged space with the cell index. Indeed \(e_i\perp z^n H\) by the degree bound. Use the analytic masks \(q_n\in z^n A\) of [R306 (SFR5)](2026-12-27-r306-separated-fourier-rectangles-for-the-singular-tests.md), with \(z^n(1-q_n)=FJ_n\), range within \(o(1)\) of \([0,1]\), and \((\lambda+\gamma)\sup_n\|J_n\|_\infty=o(1)\). These parameters can be taken sufficiently slowly by their uniformity in \(n\). The mean of \(q_n\) on each early cell vanishes by degree. On every later cell the mean of \(1-q_n\) tends to zero by the shifted annihilation and error estimate. Hence \(1-q_n=e_i+o_{L^2}(1)\). Projection onto \((z^n H)^\perp\) proves (JSP13), as in (JL9). The second direction is identical.

For \(i<h\) let
\[
   N_i=\lfloor\sqrt{d_i l_{i+1}}\rfloor,\qquad n_i=J N_i.
\]
Eventually \(D_i<n_i<L_{i+1}\), \(D_i/n_i,n_i/L_{i+1}\to0\). Splitting the series at \(D_i,L_{i+1}\) in (JSP13) yields for every fixed \(\alpha>0\)
\[
        x(\exp(-\alpha/n_i)),\ y(\exp(-\alpha/n_i))
                                  \ \longrightarrow\ i/h .       \tag{JSP14}
\]
The low frequencies have multiplier uniformly near 1, the intervening block has vanishing mass and the high frequencies have multiplier uniformly near zero. By monotonicity, for any fixed \(\eta>0\), uniformly for \(t\le i/h-\eta\) we have \(|b_t|^{n_i}\to0\), and uniformly for \(t\ge i/h+\eta\) we have \(|b_t|^{n_i}\to1\). Use large and small fixed \(\alpha\) respectively, and then let \(\alpha\) go to the corresponding limit. The same applies to \(c_t\).

Use the R180 construction on the **coarser list** \(2/h,4/h,\ldots,(h-2)/h\), with the stated argument tie rule. At a listed level \(t=i/h\), its nested set \(C_t\) from R180 §3 differs from \(\{I\le i\}\) by \(o_h(1)\) in probability on the enlarged law. Here is the check. At the exact radius \(r_t\) with \(x(r_t)=t\), the sum
\[
     \sum_l p_l\,|r_t^{2l}-\mathbf1_{\{l\le D_i\}}|
\]
is \(o_h(1)\). First use radius \(\exp(-1/n_i)\) and the three blocks in (JSP14). Moving to \(r_t\) costs at most \(|x(\exp(-1/n_i))-t|\) by monotonicity of every term. As in R307 §4, conditional Poisson averaging of the wandering vector at this hit gives \(\sum_l r_t^{2l}z^l X_l\). The orthogonality of the shifted terms and (JSP13) identify it with \(e_i\) up to vanishing second-norm error. The physical set \(C_t\) agrees to vanishing error by (OSF5) and the rounding and nesting in R180. Use the same argument for the other coordinate.

Write \(\theta\) for normalized argument in \([0,1)\). On either cell \(I=2a-1,2a\) the tie rule gives, in probability at fixed \(h\),
\[
     U=\frac{2a-2}{h}+\frac2h\theta(\omega)+o_h(1),\qquad
     V=\frac{2a-2}{h}+\frac2h\theta(\zeta)+o_h(1).                \tag{JSP15}
\]
Indeed the coarse block of index \(a\) assigned by the first-coordinate nested sets has symmetric difference of mass \(o_h(1)\) with the two indicated cells. Conditional on \(\zeta\) that difference has first mean \(o_h(1)\), uniformly bounding the error of all its initial-arc masses. The earlier blocks have total conditional mass \((2a-2)/h+o_{L^1}(1)\) by the same comparison and the exact Haar marginal of every cell. The initial-arc masses for the two genuine cells sum to \(2\theta/h+o_h(1)\) by §5.1. This is precisely the rank in the R180 definition of \(U\). The calculation for \(V\) uses the other marginal. The two displayed arguments have asymptotically independent uniform laws given any fixed cell by §5.1. Formula (JSP15) does not assert independence of \(U,V\) unconditionally.

### 5.3. Bounded symbols

Write \(t=(zw)^J\) and define a selector column by
\[
         s_i(z,w)=\frac1h\sum_{l=0}^{h-1}(\bar\gamma_i t)^l .
\]
It satisfies \(\sum_i|s_i|^2\le1\) by the discrete Fourier isometry. At the physical sample, \(\|s-e_I^{\rm vec}\|_2=o_h(1)\) by §5.1, where \(e_I^{\rm vec}\) denotes the \(I\)-th coordinate vector. In particular \(P\overline s\) is close to \(e_I^{\rm vec}\) in the enlarged space. Indeed \(\overline s\) is close to the analytic \(s\) there. Along the slow diagonal below we also have
\[
                         s(b_U,c_V)=e_I^{\rm vec}+o_{L^2}(1).
                                                                    \tag{JSP16}
\]
To see this, let
\[
 u(w)=h^{-1/2}(w^{Jl})_{0\le l<h},\quad
 C(z)=\mathcal D\,\operatorname{diag}(z^{Jl})_{0\le l<h},
 \qquad \mathcal D_{il}=h^{-1/2}\bar\gamma_i^l.
\]
Then \(s=C(z)u(w)\). Although \(C\) is an operator contraction, variation in its first argument here is controlled by the Hilbert vector \(u(z)\), since
\[
       \|(C(z)-C(z'))u(w)\|\le\|u(z)-u(z')\|.
\]
Variation in the second argument costs at most \(\|u(w)-u(w')\|\). Thus (JSP5) holds on **every** such diagonal by (JSP6), proving (JSP16). The radial version follows as well from [R321 (RSP3)–(RSP4)](2026-12-27-r321-physical-adjoints-at-the-radial-labels.md) applied to this selector, using the same slice estimates.

For (JSP11) put \(N_h=d_h+1,\ n_h=JN_h\), using the other \(N_i,n_i\) from §5.2. Construct the three symbols in (JSP10) as
\[
       g^{(1)}=\sum_i s_i^2(zw)^{n_i},\qquad
       g^{(2)}=\sum_i s_i^2 z^{n_i},\qquad
       (g^{(3)})^t=\operatorname{diag}(z^{n_i})s .               \tag{JSP17}
\]
The first is a disk polynomial in \(zw\) of norm at most one on the disk by the selector norm bound. The second uses \(A(z)=C(z)^t\operatorname{diag}(z^{n_i})C(z)\) and the third \(B(z)=\operatorname{diag}(z^{n_i})C(z)\), both contractive. On the physical law they differ in second norm by \(o_h(1)\) from \((\zeta\omega)^{n_I},\ \zeta^{n_I},\ e_I^{\rm vec}\zeta^{n_I}\) respectively, with orientations understood. Each of these idealized rows integrates to zero against **all** algebra columns by \(n_i>D_i\) in the first direction of the corresponding cell. The second-norm error on the enlarged law controls the supremum over columns of physical second norm one by Cauchy–Schwarz. This proves the projection assertion of (JSP11).

On an odd cell \(I=i=2a-1\), consider
\[
                U>i/h+\eta,\qquad V>i/h+\eta .
\]
For \(0<\eta<1/h\), the probability conditional on this cell tends to \((1/2-h\eta/2)^2\) by (JSP15). On this event both powers \(|b_U|^{n_i},|c_V|^{n_i}\) tend uniformly to one by (JSP14). By (JSP16) the measured norms of the three symbols differ by vanishing second mean along the diagonal from the norms obtained by keeping only the selected monomial. For either scalar sum this uses \(\sum_i|s_i^2-(e_I^{\rm vec})_i^2|\le2\|s-e_I^{\rm vec}\|\). Summing over the odd cells gives the lower bound \(1/8\) in (JSP11) by taking \(h\eta\to0\).

For (JSP12) in (JSP17) replace every \(n_i\) by \(m_i=n_{i-1}\) for \(i\ge2\), and put \(m_1=0\). All norm and factorization assertions are unchanged. On cell \(i\) with \(i\ge2\), the mask \(q_{m_i}\) from (JSP13) tends to one in second norm on that cell, and so does its second-direction counterpart \(q'_{m_i}\), since \(m_i\le L_i\). Define \(q_0=q'_0=1\). The physical conjugates of the idealized monomials on cell \(i\) are therefore approximated by the algebra functions
\[
         z^{-m_i}q_{m_i},\qquad
                   z^{-m_i}q_{m_i}\, w^{-m_i}q'_{m_i}
\]
as appropriate. Divisibility makes these analytic and their norms are uniformly bounded. Multiply the respective functions by \(s_i\) and sum for the scalar outputs, or use them as the \(i\)-th entries after multiplication by \(s_i\) for the vector output. At fixed \(h\) these algebra approximants converge in second mean to the physical conjugates by the selector estimates. This proves the two physical assertions in (JSP12). On even cells \(I=i=2a\), the event \(U<(i-1)/h-\eta\) has limiting conditional probability \(1/2-h\eta/2\). There \(|b_U|^{m_i}\) tends uniformly to zero by (JSP14). This suffices even for the mixed monomial. The selected physical monomials have modulus one, so (JSP16) and the physical assertions give squared discrepancy at least \(1/4\) in the limit.

For the precise diagonal take \(h=2j!\) with \(j\to\infty\), and \(\eta=1/h^2\) in the two event estimates. The coarse lists in §5.2 are nested and include every fixed rational level eventually, hence can be successive initial segments of a rational enumeration in R180. For each \(h\) take the test index sufficiently far out for the finitely many comparisons in R180 on that list, the concentration and frequency estimates, the physical approximations in both constructions, and the event probabilities and power bounds above, all with summed errors tending to zero. This ensures (OSF6) at every fixed rational on the diagonal. Equations (JSP1)–(JSP7) therefore apply to that sequence by taking their own fixed grid \(k\) **after** the diagonal is defined. In particular the selector comparison (JSP16) does not apply a fixed-grid error estimate at \(k=h\). Replacing \(b_U,c_V\) by their radial counterparts in R321 gives (JSP11)–(JSP12) verbatim, since (JSP14) concerns radii and the selector admits the radial comparison.

## 6. Scope and remaining question

The first identity of (JSP4) and the lower-hit integral in (JSP3) agree with the independent arguments of R321 (RSP9)–(RSP12). Here allowing arbitrary lower histories and testing the cross term gives (JSP1) with the actual joint second norms. Condition (JSP5) only tests actual endpoint and intermediate increments, with no supremum over the unobserved variable. R321 also gives the radial version and, for its special rearranged labels, the multiplication rule (RSP17). The examples above use the original argument tie rule. They do not refute (RSP17) or any assertion for all finer choices.

The normality of moving disk functions of monomials in [R231 (MDA6)](2026-12-26-moving-monomial-actions-and-delayed-slices.md) does not identify their physical action with evaluation at the product of the two independently chosen coordinate hits. Likewise [the auxiliary product criterion (PD1)–(PD8)](2026-12-26-auxiliary-rows-on-product-disks.md) concerns lower bounds on adjoint norms in terms of large product disks. The symbols in (JSP11) have no uniform positive gap. The conditional examples exploit an unresolved order **within** each small label interval, even though every fixed prefix comparison holds.

A next test is to choose the order inside each such interval by simultaneous comparison against delayed masks at the actual symbol frequencies, and ask for one choice valid for all moving disk contractions of \(zw\). The need for such a comparison cannot be discharged by (OSF6) at fixed rational levels alone. No assertion of existence of a failure sequence, a strict endpoint estimate or a solution of the full corona problem follows.
