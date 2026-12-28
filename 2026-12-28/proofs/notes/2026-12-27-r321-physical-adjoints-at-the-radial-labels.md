# R321. Physical adjoints at the radial labels

27 December 2026, endpoint. Conditional working proof under hypothetical failure and \(s=S_z(m,\delta)\le1\) for the same class. The main conclusions (RSP1) and (RSP2) identify the actual projected vector for **all moving disk contractions**, with separate analytic realizations for the stopped value and its conjugate. With a specific choice of labels, (RSP17) also identifies their action on all projections of bounded coanalytic rows. They extend to two-variable rows under the explicit oscillation test (RSP3). No such test is assumed available for arbitrary parents.

## 1. Setting and results

Fix the length \(m\) and \(0<\delta<1\). Write \(A=A(\mathbb D^2)\), use Euclidean norms, normalized Haar measures and a sequence of rows \(F\in A^{1\times m}\) with \(\delta\le |F|\le1\) on the **closed bidisk**. Use the regular tests (19) of [P01](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex) as in [R180](2026-12-26-order-on-conditional-fiber-samples.md). Thus \(\mu\) has strictly positive trigonometric polynomial density, \(d\mu=dm(\zeta)d\mu_\zeta(\omega)\) with Haar first marginal, and there are error rows \(E\) with
\[
 \operatorname*{ess\,sup}_{\zeta}
    \left(\int |E|^2d\mu_\zeta\right)^{1/2}\le\rho\to0,\qquad
 \int (F-E)G\,d\mu=0\quad(G\in A^m).
\]
Let \(H=\overline A^{\,L^2(\mu)}\), with orthogonal projection \(P_H\) applied componentwise. Conjugation below is entrywise, with row or column orientation understood. The first Wold model sends \(1\) to \(X\in H^2(W)\), \(W=H\ominus zH\), and \(x(b)=\|X(b)\|^2\). As in R180 (OSF3), \(X\) is a polynomial for each test, \(0\le x\le1\), \(x|_{\mathbb T}=1\), \(x(0)=o(1)\). Take **the original** \(U(\zeta,\omega)\) of R180 (OSF6), uniform on \([0,1]\) given \(\zeta\).

Use ordinary planar Brownian motion \(B\) from 0, stopped at exit \(T\), with \(\zeta=B_T\), then draw \(\omega\) from \(\mu_\zeta\). In particular \(U\) is uniform given the entire path. Define
\[
 \sigma_t=\inf\{s\le T:x(B_s)\ge t\},\qquad b_t=B_{\sigma_t},
 \qquad p_t(\zeta)=\zeta\min\{r\in[0,1]:x(r\zeta)\ge t\}.
\]
Use \(0\) for the two points when \(t\le x(0)\), and take \(\sigma_1=T,\ p_1(\zeta)=\zeta\). Continuity gives Borel choices, for example by the running maximum. Write \(p=p_U(\zeta)\). The depth \(1-|p|\) is positive almost surely.

For any moving disk algebra row \(a\) of **arbitrary finite length** with \(\|a\|_\infty\le1\),
\[
 \boxed{\quad
 \|P_H\overline{a(\zeta)}-\overline{a(p)}\|_{L^2(\mu)}^2
       +\mathbb E|a(b_U)-a(p)|^2=o(1).
 \quad}                                                        \tag{RSP1}
\]
All errors are uniform over this ball including the length. The conclusion also holds for \(H^\infty\) rows, using Hardy boundary values. There are rows \(L^+,L^-\) in the bidisk algebra with
\[
 \begin{split}
  &\|L^+\|_\infty,\ \|L^-\|_\infty\le1+o(1),\qquad
     \|L^--\overline{L^+}\|_\infty=o(1),\\
  &\|L^+-a(p)\|_{L^2(\mu)}
      +\|L^--\overline{a(p)}\|_{L^2(\mu)}=o(1).
 \end{split}                                                   \tag{RSP2}
\]
Uniform norms here may be taken on the entire closed bidisk. The near-conjugacy bound passes inside by product Poisson integration. There is no column norm estimate lifting either row through \(F\).

For the two-coordinate extension assume (19) in both directions as in [R191](2026-12-26-two-stopped-coordinates.md). Use \(V,y,c_t,q_t(\omega),q=q_V(\omega)\) for the second label, profile, Brownian and radial objects. Draw the two Brownian paths independently given the physical pair, conditioned on their respective exits. In each direction the one-coordinate law above is unchanged. The two labels need not be independent.

Take any moving bidisk algebra row \(g\), again of arbitrary finite length and norm at most one. For the first direction set \(f(b)=g(b,\cdot)\) in the normed space of disk algebra rows with supremum norm, and write
\[
 \begin{split}
  t_j&=j/k,\qquad
  D_j(f)=\sup_{\sigma_{t_j}\le u,v\le \sigma_{t_{j+1}}}
                       \|f(B_u)-f(B_v)\|,\quad 0\le j<k,\\
  \Omega_k^z(g)&=\frac1k\sum_{j=0}^{k-1}\mathbb E D_j(f)^2,\qquad
  \lim_{k\to\infty}\limsup_{\rm tests}
        \big(\Omega_k^z(g)+\Omega_k^w(g)\big)=0 .
 \end{split}                                                   \tag{RSP3}
\]
Use \(g(\cdot,c)\) and the second path for \(\Omega_k^w\). Under (RSP3),
\[
 \boxed{\quad
 \|P_H\overline{g(\zeta,\omega)}-\overline{g(p,q)}\|_{L^2(\mu)}^2
       +\mathbb E|g(b_U,c_V)-g(p,q)|^2=o(1).
 \quad}                                                        \tag{RSP4}
\]
Also (RSP2) holds with \(g(p,q)\) in place of \(a(p)\). The statements are uniform on any classes satisfying the last limit in (RSP3) with supremum over the classes inside the test limit.

In particular one may take
\[
           g(z,w)=\sum_{\ell=1}^{d}a_\ell(z)e_\ell(w),
   \qquad \sup_z |a(z)|,\ \sup_w |e(w)|\le1                     \tag{RSP5}
\]
for arbitrarily fast growing \(d\). More generally it suffices that each slice map \(f\) above satisfy
\(\|f(b)-f(b')\|\le\nu(\|a(b)-a(b')\|)\) for some moving disk algebra contraction \(a\) with Hilbert values, with a common modulus \(\nu(h)\to0\) at 0. Indeed \(\sum_j\mathbb E D_j(a)^2\le16\) by applying Doob's second norm inequality to the increments of the bounded Hilbert martingale \(a(B_s)\) on the successive stopped intervals. Their endpoint squared means sum to at most one by orthogonality. Split at any fixed oscillation threshold and then lower it. In (RSP5) one can take \(\nu(h)=h\) by Cauchy–Schwarz. This same martingale estimate applies to \(f=a\) in (RSP1) without any second-coordinate assumptions.

## 2. A deterministic comparison on the whole cone at a typical label

Here \(f\) is an analytic disk contraction with values in a normed space, continuous on the closed disk. Use just the first direction of (RSP3), with the corresponding \(D_j(f)\). Write \(d_b=1-|b|\). For each fixed \(M\ge1\) we prove
\[
 \lim_{\lambda\downarrow0}\limsup_{\rm tests}
 \int_{\mathbb T}\int_0^1
   \sup_{\substack{b\in\mathbb D,\ |\zeta-b|\le M d_b\\
                             |x(b)-t|\le\lambda}}
      \|f(b)-f(p_t(\zeta))\|^2\,dt\,dm(\zeta)=0.                 \tag{RSP6}
\]
Empty suprema are zero. Measurability follows by exhausting the open disk by compact disks, or by taking countable dense points after an arbitrarily small enlargement of both inequalities. The point is that a level set can extend over a very long interval of depths. Comparing just two centers of comparable depths would not suffice.

We use two original estimates. By [R182 (LE2)](2026-12-26-labels-and-derivative-energy.md) the pathwise supremum over \(u\le v\le T\) of \((x(B_u)-x(B_v))_+\) tends to zero in probability. By [R227 (RDP2)](2026-12-26-radial-and-dyadic-projection-levels.md), for each fixed \(R<1\),
\[
  e_R(\zeta)=\sup_{0\le r<1}\sup_{\varrho(c,r\zeta)\le R}
                    |x(c)-x(r\zeta)|,\qquad \int e_R\,dm=o(1)
\]
where \(\varrho\) is pseudohyperbolic distance. Thus any fixed number of points in a cone of fixed aperture, at depths within a fixed ratio, have profile differences \(O(e_R(\zeta))\) with some fixed \(R<1\). For example \(|c-\zeta|\le C d_c\) gives \(|1-\bar c(1-d_c)\zeta|\le(C+1)d_c\), hence \(1-\varrho(c,(1-d_c)\zeta)^2\ge(C+1)^{-2}\), and radial points at comparable depths have bounded hyperbolic distance.

We detail the probability comparison. Fix \(0<\epsilon<1\) and choose \(0<\alpha<1/8\) sufficiently small that changing a point \(a\) by at most \(\alpha d_a\) changes \(f\) in norm by at most \(\epsilon/8\). This follows from Cauchy's estimate on the segment and is uniform in the target space. Suppose \(|\zeta-a|\le M d_a\), \(|a|\ge1/2\), and put \(p_*=(1-h)\zeta\), \(0<h\le d_a/4\). Conditional on the exit \(\zeta\), there is probability at least \(\gamma(M,\alpha)>0\) that the first hits of the two circles of radii \(|a|,1-h\) are respectively within \(\alpha d_a,\alpha h\) of \(a,p_*\). Indeed for \(r=|a|,\ l=1-h\) the conditional density at \(r\xi,l\eta\) relative to \(dm(\xi)dm(\eta)\) is
\[
                         P_{r\xi/l}(\eta)P_{l\eta}(\zeta).
\]
This follows from the first-hit laws and the Markov property. On the indicated arcs the first numerator \(1-r^2/l^2\) is at least a fixed multiple of \(d_a\), its denominator is \(O_M(d_a^2)\), and the second factor is at least a constant times \(1/h\). The two arc lengths are bounded below by constant multiples of \(\alpha d_a,\alpha h\). The formula is valid at **all** such radii for almost every exit in one version of the conditional path law. First impose the formulas for every rational pair. For continuous paths the first-hit times of positive radii are left-continuous in the radius, by monotonicity and continuity of the path up to the first hit. Approximate any pair from below and test weak convergence against continuous functions. This also justifies choices depending on the exit.

Fix \(k\ge4\), and restrict to \(t\in(t_j,t_{j+1}]\), \(1\le j\le k-2\), with \(\lambda<1/(16k)\). Outside a Haar exceptional set of size \(o(1)\) for fixed \(k,M\), all admissible \(b\) and \(p_t\) have modulus at least \(1/2\), since \(x(0)=o(1)\) and the profile on \(|b|\le1/2\) is uniformly small by the same \(e_R\) bound at 0. Put
\[
                     h=\tfrac14\min(d_b,d_{p_t}),\qquad
                     p_*=(1-h)\zeta.
\]
The profile of \(p_*\) is close to \(t\) by comparison with the shallower of \(b,p_t\), that is, the one with **smaller** depth. Each of the three points and its indicated \(\alpha\)-neighborhood have profiles within \(1/(4k)\) of \(t\) after enlarging the exceptional set by \(o(1)\). Indeed only fixed depth ratios are used for this claim, with \(p_*\) compared to the point of smaller depth, and each neighborhood compared to its own center. All these exclusions can be made simultaneously by \(e_R\).

If \(\|f(b)-f(p_t)\|>\epsilon\), at least one of these two points, say \(a\), differs in value from \(p_*\) by more than \(\epsilon/2\). By the two-circle estimate, with conditional probability at least \(\gamma(M,\alpha)\) there are path values differing by at least \(\epsilon/4\) with both profiles within \(1/(4k)\) of \(t\). On the event of maximum path decrease less than \(1/(4k)\), both times lie between \(\sigma_{t_{j-1}}\) and \(\sigma_{t_{j+2}}\) by continuity and the first-hit rule. Thus the indicator of a bad supremum at that exit and \(t\), multiplied by \(\gamma(M,\alpha)\), is at most the conditional probability of the exceptional path decrease plus that of
\[
               D_{j-1}(f)+D_j(f)+D_{j+1}(f)\ge\epsilon/4 .
\]
No path is selected after observing a bad center. This conditional upper bound is common to all candidates. Integrating over exits and levels gives a bad-set bound
\[
    \frac2k+o_{k,M,\epsilon}(1)+
       \frac{C}{\gamma(M,\alpha)\epsilon^2 k}
                                   \sum_{j=0}^{k-1}\mathbb E D_j(f)^2 .
\]
First take the test limit at fixed \(k\), then take \(\lambda\) to zero and \(k\) arbitrarily large. Boundedness proves (RSP6).

Given a first profile hit \(b_t\), the exit has Poisson law \(P_{b_t}dm\) for \(t<1\). The probability that \(|\zeta-b_t|>M d_{b_t}\) is \(O(1/M)\) uniformly. Integrate in \(t\), discard \(t\le x(0)\), use (RSP6) and then let \(M\to\infty\). We obtain
\[
                  \mathbb E\|f(b_U)-f(p)\|^2=o(1).              \tag{RSP7}
\]
Here uniformity of \(U\) given the entire path is essential. In the simultaneous setting use (RSP7) separately for both slice maps and the triangle inequality. The square of the change on moving either coordinate is bounded by the corresponding squared **supremum** norm difference, regardless of the other variable. This proves the Brownian comparisons in (RSP1) and (RSP4). By the same argument the radial choice may be replaced in these formulas by any measurable choice having profile error \(o(1)\) in probability and tight ratio \(|\zeta-b|/d_b\), including choices depending on the physical pair or extra randomness. For example the first integer radius at which the running radial maximum reaches \(U\) in [R309 (RLM1)](2026-12-27-r309-radial-labels-and-simultaneous-delayed-masks.md) works, since the successive positive depths \(1/n\) have ratios at most two, and the last radius is then within this depth ratio of \(p\) except on \(U\le x(0)\).

## 3. Upper hits identify the projected functional

For fixed \(k\), in the simultaneous case use \(I_i=(t_i,t_{i+1}]\) and \(D=\{U\in I_i,V\in I_j\}\). Write \(a_-,b_+\) for the first-coordinate hits of \(t_i,t_{i+1}\) and \(d_-,c_+\) for the second-coordinate hits of \(t_j,t_{j+1}\). Define \(g_k^+=g(b_+,c_+)\), \(g_k^-=g(a_-,d_-)\) on this box, and \(g_*=g(p,q)\). For the disk case use just \(D=\{U\in I_i\}\), \(g_k^+=a(b_+), g_k^-=a(a_-), g_*=a(p)\). Terms involving a missing coordinate below are omitted. From (RSP7) and the definition of (RSP3),
\[
          \lim_{k\to\infty}\limsup_{\rm tests}
               \mathbb E\big(|g_k^+-g_*|^2+|g_k^--g_*|^2\big)=0 .
                                                                    \tag{RSP8}
\]
For instance the first-direction comparison between the moving hit and either endpoint of its grid cell costs at most \(\sum_i\mathbb E D_i(f)^2/k\) in squared mean by conditioning on the first path.

Without (RSP3), for each **fixed** grid and every moving row contraction,
\[
    \sup_{\substack{G\in A^d\\\|G\|_{L^2(\mu)}\le1}}
          \left|\mathbb E\big[(g(\zeta,\omega)-g_k^+)G(\zeta,\omega)\big]\right|
                 =o_k(1),                                        \tag{RSP9}
\]
where \(d\) is the output length and in the disk case the input row means \(a(\zeta)\). The subscript \(k\) denotes the test limit with \(k\) held fixed.

For the disk case let \(W_b\) denote the physical wandering function of the constant vector \(X(b)\). On each interval multiply \(G\) by the analytic realization of \(\mathbf1_D\) from R180 (OSF10)–(OSF11), with bounded supremum norm and error \(o(1)\) in second norm. Insert \(\mathbf1_{\{U\le t_{i+1}\}}\) before this replacement. For an interior upper level replace this latter indicator by \(\overline{W_{b_+}}\) using R180 (OSF6). Both changes cost \(o(1)\) by Cauchy–Schwarz with the global budget, doing the bounded replacement first. Conditional on the upper hit, the pairing of \(\overline{W_{b_+}}\) against the analytic function
\((a(z)-a(b_+))G\) times the analytic realization is zero under \(P_{b_+}\,d\mu\). Indeed Poisson evaluation of the conditional Wold pairing with a constant vector evaluates the other factor at \(b_+\) in the model, where the scalar disk differences vanish. At upper level 1 the original difference is zero.

For the simultaneous case use the proof of [R192 (ITR1)](2026-12-26-interior-tests-on-label-rectangles.md) with a change important for (RSP9). Take differences **only of \(g\)** and multiply the quotients by the unchanged physical column \(G\). For the first single difference use
\[
       \frac{g(z,w)-g(b_+,w)}{\beta_{b_+}(z)}\,G(z,w),
       \qquad \beta_b(z)=\frac{z-b}{1-\bar b z},
\]
in the second line of R191 (TSC2) at \((b_+,d_-)\), with the box indicator as label weight. For the other single difference use the third line at \((a_-,c_+)\). For the mixed difference
\[
 g(z,w)-g(b_+,w)-g(z,c_+)+g(b_+,c_+)
\]
use the last line at \((b_+,c_+)\) after division by both Blaschke factors and multiplication by \(G\). All quotients are analytic for fixed histories by the slice zeros. The row quotients have norm at most 2 or 4 by the torus formula. Consequently the scalar products with \(G\) meet the required **joint second norm** budget after division by 2 or 4, since each history law has physical marginal \(\mu\). There is no sum over the row length. At a lower zero level the extra exclusion due to positive initial profile costs \(o(1)\) by conditional uniformity and Cauchy–Schwarz. Omit any difference in a coordinate whose upper hit is terminal. For every remaining difference the relevant indicator in (TSC2) equals one on the box apart from the stated initial exclusion. Add the two single differences and subtract the mixed one, then sum over the fixed grid. This proves (RSP9).

By (RSP8)–(RSP9) and density, in either setting
\[
           \left\|P_H\overline{g(\zeta,\omega)}
                       -P_H\overline{g_*}\right\|_2=o(1).       \tag{RSP10}
\]
We still need to justify removing the projection on the second term.

## 4. Lower hits give bounded analytic realizations

Use the first-direction filters \(Q_b\) of R180 §5, with \(Q_b(b,w)=1\) and range uniformly within \(o(1)\) of \([0,1]\), and second-direction filters \(R_c\) in the simultaneous case. At a lower level \(t_i>0\) let \(\beta_i\) be the distribution of \(a_-\) in the first coordinate and define
\[
                 K_b(z,w)=P_b(\zeta)(1-Q_b(z,w))
                  \quad(z=\zeta\in\mathbb T).
\]
Use the distinct notation \(\beta_i\) for the hit law only in this section. For \(i=0\) take \(\beta_0=\delta_0,\ K_0=1\). For fixed \(b\) the rational expression \(P_b(\zeta)=(1-|b|^2)\zeta/((\zeta-b)(1-\bar b\zeta))\) shows that \(K_b\) extends to \(A\) by pole cancellation. For the second coordinate use laws \(\gamma_j\) and factors \(J_c=P_c(\omega)(1-R_c(z,w))\), similarly at 0. For an arbitrary bounded Borel row \(h(b,c)\) of norm at most one put
\[
     T_{ij}(h)=\int K_b J_c\,h(b,c)\,d\beta_i(b)d\gamma_j(c).
                                                                    \tag{RSP11}
\]
In one direction use \(T_i(h)\) with \(K_b\) alone. Use the Borel filter choices in R180. These are integrals in the separable algebra for each test, since each fixed interior level hit set is compact in the open disk for that test. By R180 (OSF4) the separate Poisson integrals of the two hit laws equal 1 pointwise on the torus. It follows uniformly that
\[
      \|T_{ij}(h)\|_\infty\le1+o(1),\qquad
      \|T_{ij}(\bar h)-\overline{T_{ij}(h)}\|_\infty=o(1).
\]
The product measure in (RSP11) is the product of the **unweighted marginal hit laws**. The two Poisson factors inside the integrand implement the conditional path sampling given the physical pair in R191 (TSC1).

For each fixed box \(D\) one has
\[
 \left\|\mathbf1_D
    \big(T_{ij}(h)-\mathbb E[h(a_-,d_-)\mid\zeta,\omega]\big)\right\|_2
         =o_k(1).                                               \tag{RSP12}
\]
Indeed replace each nontrivial \(1-Q_b\) by \(\mathbf1_{\{U>t_i\}}\) and \(1-R_c\) by \(\mathbf1_{\{V>t_j\}}\) in the conditional integral. The errors in joint second norm tend to zero by (OSF3), (OSF6) and the filter estimate in the proof of (OSF11), using just the one-coordinate marginal for each. The unchanged factors are bounded after the Poisson weights have been put into the sampling law. Conditional Jensen proves (RSP12), since the two new indicators equal one on \(D\). In particular, this argument uses no lower bound on the mass of a box.

Take bounded analytic weights \(\psi_i\) approximating \(\mathbf1_{\{U\in I_i\}}\) in second norm with
\[
 \sup_{\mathbb T^2}\sum_i|\psi_i|\le1+o_k(1),\qquad
 \sup_{\mathbb T^2}\sum_i|\Im\psi_i|=o_k(1).
\]
To obtain these, first take continuous real functions in \([0,1]\) supported inside the respective intervals away from their endpoints, equal to one off arbitrarily short endpoint strips in each interval. Approximate on \([0,1]\) by real polynomials, then insert \(U^0\) from (OSF10). For each fixed approximation the range and second norm controls follow from (OSF10) and the exact uniform law of \(U\). Shrink the strips and polynomial error sufficiently slowly at fixed \(k\). Use \(\phi_j\) in the second direction in the same way.

Set \(L_k^+=\sum_{i,j}\psi_i\phi_j T_{ij}(g)\) and \(L_k^-=\sum_{i,j}\psi_i\phi_j T_{ij}(\bar g)\), taking only first-direction terms in the disk case. They satisfy the first line of (RSP2) at fixed \(k\). By (RSP12) and the bounded coefficients,
\[
             \|L_k^+-\mathbb E[g_k^-\mid\zeta,\omega]\|_2=o_k(1),
\]
and likewise for the conjugate. Use conditional Jensen and (RSP8) and take \(k\to\infty\) on a sufficiently slow diagonal. This proves (RSP2), including the two-coordinate version. In particular \(\|(I-P_H)\overline{g_*}\|_2=o(1)\). Together with (RSP10) this proves (RSP1) and (RSP4).

For an \(H^\infty\) row in (RSP1), at each test first approximate it by a radial dilation in the disk algebra. The error tends to zero in Haar second norm on the boundary and in second norm at both sampled interior points by bounded convergence, since \(U<1\) almost surely. Choose all errors \(o(1)\) along the tests. This proves the assertion including (RSP2), with no change to the labels. The same proof works for values in a separable Hilbert space by finite-rank truncation before dilation.

## 5. The full first-coordinate Wold process

For (RSP1), let \(Y=P_+(\bar a\otimes X)\) be the Wold function of \(P_H\overline{a(\zeta)}\). For almost every \(\zeta\) let \(I_\zeta v\in L^2(\mu_\zeta)\) be the physical wandering function of \(v\in W\), on the span of the coefficients of \(X\). This is an isometry by shift orthogonality as in R180 (OSF3). On this common finite span all pairings hold simultaneously, and componentwise \(I_\zeta Y(\zeta)=P_H\overline{a(\zeta)}\) on the fiber, since \(Y\) is a polynomial with coefficients in that span in each component. For every moving finite disk row as in (RSP1),
\[
 \boxed{\quad
  \mathbb E\sup_{s\le T}
   \left\|I_\zeta Y(B_s)
      -\mathbf1_{\{U\le x(B_s)\}}\,\overline{a(p)}\right\|_{L^2(\mu_\zeta)}^2
                =o(1).
 \quad}                                                        \tag{RSP13}
\]
The supremum is **outside** the fiber norm. The comparison with \(\overline{a(b_U)}\) holds in the same sense by (RSP7). In particular, uniformly over moving finite disk rows,
\[
 \mathbb E\sup_{s\le T}
   \left|\,\|Y(B_s)\|^2-
               \int_0^{x(B_s)} |a(p_t(\zeta))|^2dt\right|=o(1).
                                                                    \tag{RSP14}
\]
This follows from conditional uniformity, Cauchy–Schwarz and the maximal second norm bound on \(Y(B_s)\).

For proof put \(X_s=X(B_{s\wedge T})\), \(\tau_i=\sigma_{t_i}\), and form the martingale
\[
    S_s=\sum_{i=0}^{k-1}\overline{a(b_{t_i})}\otimes
                       (X_{s\wedge\tau_{i+1}}-X_{s\wedge\tau_i}).
\]
The increments carry coefficients measurable at their left stops. At \(T\) use (OSF6) on the grid and \(I_\zeta X(\zeta)=1,\ x(0)=o(1)\) at the ends. Thus \(I_\zeta S_T\) differs in joint second norm from \(\overline{g_k^-}\) by \(o_k(1)\). Equations (RSP1) and (RSP8) and the isometries give
\[
       \lim_{k\to\infty}\limsup_{\rm tests}
                 \mathbb E\sup_{s\le T}\|Y(B_s)-S_s\|^2=0
\]
by Doob's inequality. No future information enters the martingale coefficients.

As in [R183 (CLL2)](2026-12-26-changing-the-law-of-the-label.md), for each fixed left grid point,
\[
  \mathbb E\sup_{\tau_i\le s\le T}
       |\langle X_s,X_{\tau_i}\rangle-t_i|^2=o_k(1).
\]
Indeed the terminal assertion follows by integrating the fiber comparison (OSF6) against 1, and the pairing is a martingale from \(\tau_i\) on with that direction frozen. At zero use \(x(0)=o(1)\). Since \(x(B_s)\le t_{i+1}\) through the next hit, expansion of the squared distance gives
\[
    \mathbb E\max_i\sup_{\tau_i\le s\le\tau_{i+1}}
                   \|X_s-X_{\tau_i}\|^2\le 1/k+o_k(1).
\]
The maximum of the finitely many pairing errors costs \(o_k(1)\), and the deterministic \(1/k\) term is taken only once. The same bound applies to \(S_s-S_{\tau_i}\) on these intervals. For fixed \(k\), \(I_\zeta S_{\tau_i}\) differs from \(\mathbf1_{\{U\le t_i\}}\overline{g_k^-}\) by \(o_k(1)\) in joint second norm even with maximum over the grid outside the fiber norm, by (OSF6). Finally the maximum of \(|x(B_s)-t_i|\) on the indicated intervals has expectation at most \(1/k+o_k(1)\) by (LE2). Conditional uniformity makes this a bound for the squared fiber error on changing the threshold against a bounded row. Use (RSP8) and let \(k\) increase. This proves (RSP13).

An independent normalization check is [R002 (P9)](2026-12-26-physical-projections.md) on the vector 1. In fact the terminal comparison with \(S_T\) gives this case directly. By Itô isometry the error on replacing the step coefficients in \(S_T\) by \(\overline{a(B_s)}\) in the stochastic integral against \(dX_s\) has squared mean at most
\[
  \mathbb E\sum_i D_i(a)^2 (A_{\tau_{i+1}}-A_{\tau_i}),
       \qquad A_s=2\int_0^{s\wedge T}\|X'(B_v)\|^2dv .
\]
By R182 (LE2) each increment equals \(1/k+o_k(1)\) in first mean, so the bound is at most \(16/k+o_k(1)\). For \(H^\infty\) data this calculation may first use radial dilation or use the bounded analytic martingale with its terminal value. The Green formula for planar Brownian motion with generator \(\Delta/2\) now gives
\[
 \|Y(0)\|^2+\int_{\mathbb D}
      \log(1/|b|^2)\|Y'(b)-\overline{a(b)}\otimes X'(b)\|^2\,dA_0(b)=o(1),
\]
with \(dA_0\) Euclidean area divided by \(\pi\). The factor 2 in \(A_s\) counts both real directions. This recovery of (P9) uses the regular hypotheses and the vector 1. The original (P9) holds in greater generality.

## 6. Consequences

For a scalar row \(g\) covered by (RSP1) or (RSP4), take \(L^\pm\) above. Because \(M_{L^-}=M_{L^+}^*+o(1)\) in operator norm on \(H\) by compression, \(M_{L^-}\) commutes up to \(o(1)\) in operator norm with every moving scalar multiplier adjoint of norm at most one from the algebra unit ball. Therefore for **any** bidisk algebra contraction \(h\),
\[
          \|P_H(\overline{gh})-L^- P_H\bar h\|_2=o(1).          \tag{RSP15}
\]
Indeed use \(M_h^*P_H\bar g=P_H(\overline{gh})\), (RSP2) and the projection conclusion on 1, then commute. The multiplier on the right is the bounded analytic realization. Mere second norm closeness to \(\overline{g_*}\) does not automatically permit its replacement against possibly unbounded \(P_H\bar h\).

For a sequence of rows \(g\) of the same length as \(F\) satisfying (RSP3) with a fixed finite norm bound, rescaling (RSP4) yields
\[
 \delta\le \|F(p,q)-g(p,q)\|_{L^2(\mu)}
                  +\|F-g\|_{L^2(\mu)}+o(1).                    \tag{RSP16}
\]
Indeed (19) gives \(\|P_H\bar F\|_2\le\rho\), so the norm of \(g(p,q)\) is at most the second term plus \(o(1)\). Apply the original pointwise gap at \((p,q)\). In particular, approximating the parent only on the boundary test is insufficient for this argument unless one controls the interior discrepancy as well.

## 7. Multiplication on other projected vectors

There is an extension of (RSP15) to actual physical multiplication. For this extension choose a particular version of the R180 labels once, independent of every row tested below. Let \(u\) be \(\Re U^0\) clipped to \([0,1]\), and let \(U'\) be its conditional rank given \(\zeta\), sorting ties by the argument of \(\omega\) as in R180 §3. Similarly use \(V'\) in the second direction. Write \(p'=p_{U'}(\zeta),\ q'=q_{V'}(\omega)\) and put \(g_*'=g(p',q')\) or \(a(p')\) in the first disk alone.

Take \(g\) as in (RSP4) or a disk algebra row as in (RSP1), and **any** moving bidisk algebra row \(h\) of norm at most one. Both lengths may grow freely. Then
\[
 \begin{split}
       &Y_h^{\rm ph}=P_H\bar h,\qquad d\nu_h=|Y_h^{\rm ph}|^2d\mu,\\
       &\boxed{\quad
        \|P_H\overline{g\otimes h}
                      -\overline{g_*'}\otimes Y_h^{\rm ph}\|_2=o(1).
        \quad}
 \end{split}                                                    \tag{RSP17}
\]
When the lengths agree the formula also holds for contraction of the indices, with \(\sum_\ell g_\ell h_\ell\) on the left and \(\sum_\ell\overline{(g_*')_\ell}(Y_h^{\rm ph})_\ell\) as target. We prove this separately from taking a trace of the tensor error. If only the first-coordinate test is available, use the disk version for \(g\). No oscillation control on \(h\) enters.

### Conditional second norms

For a function \(v\) on the torus write
\[
          \|v\|_{4,2}=
  \left(\int\left(\int |v|^2d\mu_\zeta\right)^2dm(\zeta)\right)^{1/4}.
\]
We have \(\|P_H v\|_{4,2}\le C\|v\|_{4,2}\), uniformly for vector functions. Indeed choose a countable orthonormal basis of \(W\). Its wandering functions are orthonormal on almost every fiber by shift orthogonality. The Wold boundary function of \(P_H v\) is the nonnegative Riesz projection of the list of fiber pairings against that basis, by testing the Fourier coefficients on the shifts. This list has norm at most the conditional second norm of \(v\). Conversely the fiber norm of an analytic vector equals the norm of its Wold boundary function almost everywhere by the same shift calculation. The scalar Riesz projection bound on fourth norms follows for example from the Hilbert transform square identity in [R319 §1](2026-12-27-r319-the-negative-powers-after-conditional-averaging.md). Its Hilbert-valued extension follows by testing finite coordinate sums against independent random signs. Their expected fourth powers lie between the squared sum of squares and three times that number by expansion. Then pass to the limit. In particular \(\|Y_h^{\rm ph}\|_{4,2}\le C\).

If \(\theta\in A\) is uniformly bounded with \(\|\Im\theta\|_\infty=o(1)\), then uniformly in \(h\)
\[
     \|\theta Y_h^{\rm ph}-P_H(\bar h\,\theta)\|_2=o(1),
       \qquad \|\theta\|_{L^2(\nu_h)}\le\|\theta\|_{L^2(\mu)}+o(1).
                                                                    \tag{RSP18}
\]
Indeed \(M_\theta\) differs from its adjoint by \(o(1)\) in operator norm and the adjoints commute, with the same bounds componentwise on Hilbert sums. This also applies to differences of two such approximants.

By atomlessness \(U'\) is uniform given \(\zeta\). Moreover the conditional distribution functions of \(u\) are within \(o(1)\) of the uniform distribution function in supremum distance in Haar first mean. For a fixed \(\eta>0\) the distance is at most \(\eta+\mu_\zeta\{|u-U|>\eta\}\) by conditional uniformity of \(U\), and (OSF10) controls the average. This distance also bounds \(|U'-u|\) on the whole fiber, since the rank lies between the left and right distribution values. Consequently \(U'-U=o(1)\) in \(L^2(\mu)\), preserving (OSF6), and \(\|U'-u\|_{L^2(\nu_h)}=o(1)\) by the mixed norm bound. The latter conclusion was not inferred from \(\mu\)-closeness alone.

By (RSP18) for fixed real polynomials in \(U^0\) the pushforwards of \(\nu_h\) by \(u\) are asymptotically dominated on each fixed continuous nonnegative test by Lebesgue measure. Indeed approximate its square root by a real polynomial and use (OSF10). This gives the same domination on fixed intervals by continuous majorization and also for \(U'\). Hence the functions \(\psi_i\) in §4 can be chosen to approximate \(\mathbf1_{\{U'\in I_i\}}\) in second norm for **both** \(\mu\) and \(\nu_h\), uniformly in \(h\), by the same continuous cutoff argument. The conclusions hold in the other direction when used. In particular for every \(0\le v(\zeta)\le1\), even moving, at each fixed \(k\)
\[
             \int v(\zeta)\mathbf1_{\{U'\in I_i\}}d\nu_h
             \le C |I_i|\,\|v\|_{L^2(dm)}+o_k(1).               \tag{RSP19}
\]
Replace the indicator by \(|\psi_i|^2\) and use (RSP18) to replace \(\psi_i Y_h^{\rm ph}\) by \(P_H(\bar h\,\psi_i)\) in squared integrals. Apply Cauchy–Schwarz in \(\zeta\) and the fourth norm estimate. The bound follows from \(\|\psi_i\|_{4,2}^2=|I_i|+o_k(1)\), since the conditional squared norms of the indicators are exactly \(|I_i|\), and the bounded approximants converge in joint second norm.

### The weighted lower-hit comparison

We claim that with the same slow choices in §4, possibly slowed for the weighted label approximations,
\[
             \sup_{h}\|L^--\overline{g_*'}\|_{L^2(\nu_h)}=o(1).
                                                                    \tag{RSP20}
\]
For fixed \(k\) first restrict to the primed box \(D'=\{U'\in I_i,V'\in I_j\}\). In (RSP11) we may drop \(1-Q_b\) from the conditional expectation on this box with error tending to zero in \(L^2(\nu_h)\). Indeed the absolute error is at most a constant times
\[
       \int P_b(\zeta)|Q_b|\,d\beta_i(b)
            \ \le\ \Re R_{t_i}+o(1),
\]
where \(R_{t_i}=\int P_b Q_b\,d\beta_i(b)\) is the analytic first-coordinate prefix from R180 (OSF11), and the inequality uses uniform distance to \([0,1]\). At zero no factor is needed. This prefix tends to zero on \(\{U'\in I_i\}\) in weighted second norm. In fact multiply it by \(\psi_i\), use (RSP18) on the product and (OSF11) on \(\mu\), then remove \(\psi_i\) using its weighted approximation. The same holds for the second factor. This argument estimates the errors after conditional integration and does not assume (OSF6) for an independently reweighted path law.

It remains to compare the unfiltered conditional expectation of the lower values with the target. For the first direction put
\[
      v_i(\zeta)=\mathbb E\left[
        \sup_{t\in I_i}\|f(b_{t_i})-f(p_t(\zeta))\|^2
                                      \ \middle|\ \zeta\right] .
\]
These are bounded by 4. We have
\[
     \lim_{k\to\infty}\limsup_{\rm tests}
                 \frac1k\sum_i\int v_i\,dm=0.                  \tag{RSP21}
\]
Indeed the first and last cells cost at most \(8/k\). For any other cell and late tests, outside a conditional-hit event of total probability \(O(1/M)\) for that cell, \(b_{t_i}\) is in the cone of aperture \(M\). For **every** \(s\in I_i\), both it and all \(p_t,\ t\in I_i\), are candidates in (RSP6) at \((\zeta,s)\) with \(\lambda=1/k\). Thus the supremum of squared differences is bounded by four times the supremum there. Average over \(s\in I_i\), sum with weights \(1/k\), use (RSP6) at fixed \(M\), then increase \(M\). The suprema here can use rational levels and endpoints by left continuity of the first radii at positive levels below one, adjoining 1 separately.

On the primed box, conditional Jensen and the slice norms bound the squared discrepancy by \(2v_i(\zeta)+2v_j^{\,w}(\omega)\), using only the first term in one direction. Sum out the other label and apply (RSP19) to \(v_i/4\) and its counterpart. Since \(v_i^2\le4v_i\), Cauchy–Schwarz in \(i\) and (RSP21) give vanishing error in the indicated order. Combining this with the weighted label approximations proves (RSP20).

Finally, acting by the adjoints for \(h\) on \(P_H\bar g\), replace this latter vector by \(L^-\) using (RSP1) or (RSP4) and (RSP2). Replace \(L^-\) by the adjoint row action of \(L^+\) on 1, commute through the adjoints for \(h\), then replace the adjoint row action by multiplication by \(L^-\) on \(Y_h^{\rm ph}\). Both replacements cost \(o(1)\) in operator norm by uniform near-conjugacy. For the tensor statement the operators are amplified by identities. For the contracted statement the first operation is \((u_\ell)\mapsto\sum_\ell M_{h_\ell}^*u_\ell\), a contraction since it is the adjoint of multiplication by the column \(h\). After commutation use the analogous contraction estimate for the error row. Thus the constants are independent of both lengths. The final physical replacement follows from (RSP20) in either case by pointwise Euclidean bounds. This proves (RSP17). We have not shown this weighted assertion for every ordering that differs on a small set of the original law.

### The weighted derivative measure

For a moving disk algebra row \(a\) of arbitrary finite length and norm at most one, let \(Z_h\) be the first Wold representative of \(Y_h^{\rm ph}\). Then
\[
   \int |a(p')|^2\,d\nu_h
    =\int_{\mathbb D} |a(b)|^2 \log(1/|b|^2)
                             \|Z_h'(b)\|^2\,dA_0(b)+o(1).        \tag{RSP22}
\]
Indeed use the norm in the tensor version of (RSP17) and apply R002 (P10) to each component of \(Y_h^{\rm ph}\). To justify summation, the sum of their squared norms is at most 1 and the sum of their squared row-adjoint errors is at most \(\rho^2\), by adjoint commutation, contractivity of the row \(h\), and (19). Components with error greater than \(\sqrt{\rho}\) times their norm have total squared norm at most \(\rho\). Both sides of (P10) on those components are bounded by this quantity in total, by contraction and Green's identity. On the remaining nonzero components normalize and use the uniform \(o(1)\) in R002 for singular unit vectors, then restore their squared norms. One can first enlarge \(\rho\) by a positive null sequence if needed. In particular the result also holds for moving cross pairings of two disk rows of matching lengths by polarization. No assertion of total variation convergence of these interior measures is implicit.

## 8. Limitation

The obstruction for the original row is concrete. By R192 (ITR4) with a fixed disk inverse bound \(K_0\) for the frozen rows, each of \(\Omega_k^z(F),\Omega_k^w(F)\) has test liminf at least \(K_0^{-2}\) for every fixed grid. For the first direction sum that estimate over boxes, majorize the squared first change by \(D_i(F(\cdot,\cdot))^2\) in the first slice norm, sum out \(V\) and use uniformity of \(U\) given the first path. The second direction is the same. Thus (RSP3) cannot simply be applied to a putative failure row. A remaining test is to find rows with small slice oscillations at the two sampled laws whose two errors in (RSP16) sum to strictly less than \(\delta\), or to control projected rows directly without the slice supremum. Neither step is proved here. The uniform approximation and strict endpoint questions remain open.
