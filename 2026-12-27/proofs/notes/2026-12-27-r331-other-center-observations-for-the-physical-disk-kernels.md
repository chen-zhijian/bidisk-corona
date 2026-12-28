# R331. An obstruction for observations chosen at the other disk center

27 December 2026, endpoint. Conditional working proof under **hypothetical failure and \(s=S_z(m,\delta)\le1\)**. We address the question at the end of [R328](2026-12-27-r328-one-physical-point-before-all-disk-tests.md). Even two of its actual analytic kernels, with the same grid ratio in the two directions, can give error tending to one when the disk contraction is chosen as a holomorphic function of the **other** sampled center. One disk polynomial of \(zw\) suffices. The examples use the freedom to let the relative grid step go to zero slowly. No obstruction to all possible choices follows.

## 1. Result

Use \(A=A(\mathbb D^2)\), Euclidean norms and normalized Haar measures. There are parent rows \(F\in A^{1\times m}\) with \(\delta\le |F|\le1\) on the **closed bidisk**, positive trigonometric polynomial probability densities for \(\mu\) giving simultaneous regular tests in both directions as in [P01 (19)](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex), and \(x=1\) with
\(\|T_F1\|\to0\). Here \(\mathcal H=\overline A^{L^2(\mu)}\) and \(T_g1=P_{\mathcal H}\bar g\), componentwise for rows. Both marginals are Haar. Use the two finite probability kernels of R328 (UP4), with centers \(b_j,c_l\), weights \(\lambda_j^z,\lambda_l^w\), and analytic approximants \(L_j^z,L_l^w\). We also choose physical maps taking values among their respective centers, as in (UP2)–(UP5).

There are scalar polynomial contractions \(G(z,w)=f(zw)\), \(\|f\|_{A(\mathbb D)}\le1\), such that
\[
 \begin{split}
   &\|T_G1\|_2\le\|G\|_{L^2(\mu)}\to0,\qquad
            \|G(\zeta,c)\|_2+\|T_{G(\cdot,c)}1\|_2=o(1),\\
   &\|1-G(b,c)\|_2=o(1),\qquad
          \|T_{G(\cdot,c)}1-\overline{G(b,c)}\|_2\to1 .
 \end{split}                                                    \tag{OCX1}
\]
In this formula the physical pair \((\zeta,\omega)\) has law \(\mu\). The points \(b,c\) are either the two physical maps, or sampled with the two indicated conditional marginals at the physical point, including the product law. Any coupling works. In \(T_{G(\cdot,c)}1\) first form ordinary adjoints of the disk polynomials \(G(z,c_l)\), then use the output at the selected index. We obtain the corresponding discrepancy for analytic averages in §6. Moreover \(G\) can be included as an extra component of a singular parent row, with an explicit change in the row length and gap. All uses of \(s\le1\) are at the original parameters. In §8 we also give an obstruction for the singular parent itself with **unchanged** parameters. That part uses a change of the second kernel probabilities of uniformly vanishing total variation.

## 2. The scales and the test laws

Take an even integer \(k\ge6\), fixed initially. Use these relative grid steps and squared heights
\[
       \eta=1/k,\qquad t_j=(1+\eta)^{-2j},\qquad
              N=\min\{j\ge1:t_j\le\eta^2\}.
\]
Partition \([0,1]\) by the endpoints \(0,t_N,t_{N-1},\ldots,t_1,1\). Call the successive intervals bands, in increasing order. Split each band into \(k\) equal cells. Use the cell endpoints and weights
\[
            0=q_0<q_1<\cdots<q_h=1,\qquad
                h=k(N+1),\qquad \pi_i=q_i-q_{i-1}.
\]
We first take sequence limits with all of this fixed, writing \(o_k(1)\). Only later do we choose a diagonal as \(k\to\infty\).

We specify the observation polynomial now to fix all concentration tolerances. Let \(t=1-1/k,\ R=k^2\). Use the polynomial contraction
\[
  \Phi_k(v)=\frac{1+t}{2(1+t^R)}(1-v)\sum_{r=0}^{R-1}(tv)^r,
       \qquad \Phi_k(1)=0,\qquad \Phi_k(0)\longrightarrow1 .
\]
Indeed \(\sup_{|v|\le1}|(1-v)/(1-tv)|=2/(1+t)\), by the boundary formula, and \(|1-(tv)^R|\le1+t^R\). Let \(\gamma_i=\exp(2\pi\mathrm i(i-1)/h)\). For integers \(a_i\ge0\) to be specified, set
\[
       \sigma_i(u)=\frac1h\sum_{\ell=0}^{h-1}(\bar\gamma_i u)^\ell,
       \qquad g(u)=\sum_{i=1}^h
           \sigma_i(u)^2\Phi_k((\bar\gamma_i u)^{a_i}).
\]
By discrete Fourier isometry \(\sum|\sigma_i(u)|^2\le1\) on the closed disk, hence \(g\) is a contraction there. One can take any \(0\le a_i\le l_i\) in the concentration argument below.

Use the diagonal cells of [R322 §5.1](2026-12-27-r322-joint-projections-at-stopped-labels.md), based on [R307 §2](2026-12-27-r307-prescribing-the-joint-law-of-the-two-orders.md). Make two modifications. Use the probabilities \(\pi_i\) in the mixture. Also take **all second-coordinate lower degrees larger than all first-coordinate upper degrees by a factor tending to infinity**. We verify the relevant construction to keep the two scale requirements distinct.

Start with parents \(F_*\) with inverse costs tending to infinity, put \(\lambda\) equal to the reciprocal cost and take \(\gamma=o(\lambda)\) positive. In R307 (JL5)–(JL7) at exponent 2 use the same list of distinct centers \(\xi_i=\exp(\pi\mathrm i(i-1)/h)\) on both axes. Use the two degree lists
\[
  l_1<d_1<\cdots<l_h<d_h,\qquad l'_1<d'_1<\cdots<l'_h<d'_h,
 \qquad l_1\to\infty,\quad
  \max_{i<h}d_i/l_{i+1}\to0,\qquad d_h/l'_1\to0 .
\]
One chooses the first list completely before the second. The inverse-automorphism peak maps of (JL6) have the required approximation near each assigned center independently of every other automorphism. The choice of \(\epsilon\) there uses only the modulus of continuity of the original parent and the slack. Thus the marginal tolerances of (JL7) can be imposed one axis at a time, choosing each lower degree before its automorphism and the upper degree afterwards. Require that the rotated coordinates converge in probability to the respective centers, also after the vanishing positive admixture. Impose in addition
\[
     \|g(uv)\|_{L^2(P_i\,dm_2(u,v))}\le \lambda^2
                            \qquad(1\le i\le h)
\]
for all the indicated choices of exponents. Indeed at fixed \(k\), \(\sigma(\gamma_i)=e_i\) and \(\Phi_k(1)=0\). Make \(|uv-\gamma_i|\) and \(l_i|uv-\gamma_i|\) as small as needed in probability, since \(|(\bar\gamma_i uv)^a-1|\le l_i|uv-\gamma_i|\) for \(a\le l_i\). This uses only the coordinate tolerances at the individual positions after choosing \(l_i\), with \(l'_i\ge l_i\). Continuity, the uniform bound one and the free size of the positive admixture prove the additional requirement. This gives a common \(F_1\), positive polynomial probabilities \(P_i\), and row densities \(R_i\), both densities of degrees at most \((d_i,d'_i)\), with
\[
 \operatorname{supp}\widehat R_i
           \subset\{(a,b): a>l_i\ \text{or}\ b>l'_i\},\qquad
   \|F_1-R_i/P_i\|_{L^2(P_i dm_2)}\le\lambda+3\gamma/4 .
\]
These are the conclusions of R307 §2 before flattening. The composition producing \(F_1\) preserves the parent bounds.

As in R322 §5.1 approximate \(|F_1-R_i/P_i|^2P_i\) by trigonometric polynomials to uniform accuracy less than one third of the difference between \((\lambda+\gamma)^2\) and \((\lambda+3\gamma/4)^2\). Take
\[
              a_1=0,\qquad
              a_i=\lfloor\sqrt{(d_{i-1}+1)l_i}\rfloor
                                  \quad(2\le i\le h).
\]
Let \(d_*\) bound all the old degrees including the approximations and all the polynomials \(|g(uv)|^2P_i(u,v)\). Use
\[
 \pi_D(z,w)=(z^D w,zw^D),\quad \Pi=\pi_M\circ\pi_T,\qquad
         J=(M+1)(T+1),\quad B=M+T .
\]
Choose \(M\) and then \(T\) large enough that
\(4B(d_*+1)<J,\ J(d_*+1)<T^2-1\). The old frequency \((a,b)\) becomes
\[
                     (Ja+B(b-a),\ Jb+B(a-b)).
\]
Thus both new coordinates are nonzero for any old nonzero frequency in these lists. A positive index above \(l_i\) or \(l'_i\) remains above \(Jl_i\) or \(Jl'_i\) respectively. For
\[
 \rho_i=P_i\circ\Pi,\qquad V_i=R_i\circ\Pi,\qquad F=F_1\circ\Pi,
 \quad D_i=J(d_i+1),\quad L_i=Jl_i
\]
and the analogous primed degrees, we have
\[
 \begin{split}
   &\deg\rho_i\le(D_i,D'_i),\quad
      \operatorname{supp}\widehat V_i\subset
               \{(a,b):a>L_i\ \text{or}\ b>L'_i\},\\
   &\rho_i dm_2\ \text{has both marginals Haar},\qquad
     (\zeta\omega)^J\longrightarrow\gamma_i=\xi_i^2
                       \quad\text{in probability on cell }i .
 \end{split}                                                     \tag{OCX2}
\]
The \(+1\) in the upper degrees allows for the other axis having much larger degree. The composition preserves Haar since it is a surjective torus homomorphism. The conditional second norm of \(F-V_i/\rho_i\) is at most \(\lambda+\gamma\) in each direction by integrating the comparison polynomials, whose nonconstant terms now vanish on either marginal integration. Define \(G=g((zw)^J)\). Since the product of the two coordinates of \(\Pi\) equals \((zw)^J\), the same integration argument applied to \(|g(uv)|^2P_i(u,v)\) proves that in **both** directions the conditional second norm of \(G\) on each cell is at most \(\lambda^2\). Use
\[
                  d\mu=\sum_i\pi_i\rho_i\,dm_2
\]
and retain the index \(I\) in an enlarged law. Jensen gives the two conditional bounds for the mixture with error \(F-\sum_i\pi_i V_i/\sum_i\pi_i\rho_i\). The frequency assertion gives annihilation against analytic columns, proving all the stated parent and test properties.

## 3. Gaps, powers and radial profiles

For \(1\le i<h\) put \(n_i=J a_{i+1}\) and put \(n_0=0,\ m_i=n_{i-1}=Ja_i\). Thus \(n_i/\sqrt{D_iL_{i+1}}\to 1\) for every \(i\ge1\) here. Let \(P_n\) be projection onto \(\mathcal H\ominus z^n\mathcal H\). For all \(D_i<n\le L_{i+1}\),
\[
       P_n 1=\mathbf1_{\{I\le i\}}+o_k(1),\qquad
       T_{z^n}1=\bar\zeta^n\mathbf1_{\{I>i\}}+o_k(1)              \tag{OCX3}
\]
in enlarged second norm. For \(0\le n\le L_1\) use the second formula with \(i=0\). Also \(T_{w^n}1=\bar\omega^n+o_k(1)\) up to \(L'_1\). The estimates are uniform over each indicated range.

Indeed use the masks \(Q_n\in z^n A\) of [R306 (SFR5)](2026-12-27-r306-separated-fourier-rectangles-for-the-singular-tests.md), \(z^n(1-Q_n)=FJ_n\), at slack tending to zero with \((\lambda+\gamma)\sup_n\|J_n\|_\infty=o(1)\), and \(Q_0=1\). Their ranges approach \([0,1]\) uniformly. On the early cells the mean of \(Q_n\) vanishes by degree, on the later cells the mean of \(1-Q_n\) tends to zero by (OCX2) and the error bound. Thus \(Q_n=\mathbf1_{\{I>i\}}+o_k(1)\) in second norm. The early indicator is orthogonal to \(z^n\mathcal H\), so projecting onto this subspace gives (OCX3), using \((1-P_n)1=z^n T_{z^n}1\). For powers up to the initial lower degree there are no early cells. The same argument works with \(w\) and masks \(Q'_n\).

Let \(X\) be the Wold function of 1 at \(z\). Then
\[
          \|X(b)\|^2=x_z(|b|)=\sum_{\ell=0}^{D_h}p_\ell |b|^{2\ell},
            \qquad p_\ell=\|X_\ell\|^2,\quad \sum p_\ell=1 .     \tag{OCX4}
\]
The truncation follows from the degree and the orthogonality of coefficient vectors from invariance under \((\zeta,\omega)\mapsto(\alpha\zeta,\alpha^{-T}\omega)\), \(\alpha^{T^2-1}=1\). These transformations preserve \(\pi_T\), hence the density and the wandering space. The coefficients of 1 have distinct characters \(\alpha^{-\ell}\) since \(D_h<T^2-1\). This is the same argument as R307 §3. Also \(x_z(0)=o_k(1)\) and the profile is eventually strictly increasing by (OCX3).

By (OCX3) the mass below \(D_i+1\) and below \(L_{i+1}\) both tend to \(q_i\). Thus for fixed \(a>0\), since \(D_i/n_i,n_i/L_{i+1}\to0\),
\[
             x_z(\exp(-a/n_i))\longrightarrow q_i .              \tag{OCX5}
\]
In particular for a fixed gap \(\epsilon>0\), \(|b|^{n_i}\to0\) uniformly where \(x_z(|b|)\le q_i-\epsilon\). Use monotonicity and then increase \(a\). For the unique radius with \(x_z(R_*)=q_i\), we also have
\[
                 \sum_{\ell<n_i} R_*^{2\ell}p_\ell=q_i+o_k(1).
                                                                    \tag{OCX6}
\]
Indeed at \(R_0=\exp(-1/n_i)\) this follows by the three frequency blocks just used. The change in the truncated sum is bounded by \(|x_z(R_*)-x_z(R_0)|\) since all summands move in the same direction.

## 4. Where the first kernel places its points

Run the construction of R328 §§3–7 with relative step \(\eta=1/k\) on both axes. In the first direction take \(r_0\) in that construction of the form \((1+\eta)^{-j_0}\), \(j_0>N\), with \(r_0>\|X(0)\|\) and \(r_0\to0\) in the fixed \(k\) limits. This is possible by (OCX3)–(OCX4). The positive kernel before finite reduction selects zero or a hit of one of these heights. Each level \(t_j,\ 1\le j\le N\), is a squared height. The terminal squared height is one and there is no interior hit with squared height one. A key fact of R328 §5 survives window averaging. The pathwise mass on a given hit \(b\) is bounded by \(1-s_b\), where \(s_b\) is the clipped filter there. In each window a mass at that hit contains this factor and the positive window weights sum to one.

Fix such a level \(t_j=q_i\) at the end of a cell \(i<h\). Write \(R_*\) for the unique radius in (OCX6). The Brownian hit \(b\) is the first hit of radius \(R_*\), hence uniform on that circle, with conditional exit law \(P_b dm\). Use the wandering realization \(V_b\) of \(X(b)\) as in R328. Under physical path averaging, including the index,
\[
                    \|V_b-\mathbf1_{\{I\le i\}}\|_2=o_k(1).
                                                                    \tag{OCX7}
\]
Indeed the squared norm of \(V_b\) is \(q_i\) in this average by the fiber isometry. Conditional averaging given the physical pair gives \(\sum_\ell R_*^{2\ell}\zeta^\ell X_\ell\) with the physical wandering functions understood, by the Poisson formula. Its pairing with \(P_{n_i}1\) is the left side of (OCX6), and \(\|P_{n_i}1\|^2=q_i+o_k(1)\). Now use (OCX3). No label selection has yet been made in this calculation.

By (UP12) and the strong Markov property,
\[
       \mathbb E_{\rm ph}\big[(1-s_b)|V_b|^2\big]\le C e q_i ,
\]
where \(e\to0\) is the filter tolerance in R328. Thus by (OCX7) the selected mass at this height and on \(\{I\le i\}\) tends to zero. This holds in sum over the fixed \(N\) levels. In particular, apart from probability \(o_k(1)\), a cell in a band above the bottom band receives only centers whose squared heights are at most the **lower** endpoint of that band. Indeed any grid height at or above the upper endpoint would be covered by the preceding bound, and the only possible upper endpoint outside this list is one, which is missing. The zero center has squared height \(x_z(0)<t_N\) eventually.

Discard the bottom band of mass \(t_N\), and the first cell of every band, of total mass \(1/k\). On each remaining cell \(i\) the lower endpoint of its band is strictly below \(q_{i-1}\) by a gap fixed at this \(k\). Thus by (OCX5)
\[
                  \int |b|^{2m_I}\,d\mathbb P
                       \le t_N+1/k+o_k(1).                     \tag{OCX8}
\]
The law in this formula uses the enlarged physical sample and the first kernel at that physical pair. For \(m_I=0\) the integrand is one.

This estimate can be retained through the fixed-test reductions of R328. For moving the centers outside the compactum to zero the integrand cannot increase. For rounding the remaining centers use uniform continuity of the finite list of powers at each test. For smoothing the coefficients by Fejér means use first-norm convergence of the probabilities against \(\mu\), since all these costs are bounded by one. For purification use (UP22) itself, allowing a factor two in (OCX8). Here are the details. For each \(i\) put \(s_i=\sigma_i((zw)^J)\) and \(E_i=\mathbf1_{\{I=i\}}\). By (OCX2), \(s_i,\overline{s_i}\) both tend to \(E_i\) in enlarged second norm at fixed \(k\). Thus \(T_{s_i}1\) does too, by comparison with the analytic \(s_i\), and \(|T_{s_i}1|^2=E_i+o_{L^1}(1)\). In (UP22) take \(h=s_i\) and center data \(f_j=|b_j|^{m_i}\), writing \(\lambda^z f=\sum_j \lambda_j^z f_j\). By uniform boundedness of the squared differences we can use \(E_i\) in place of \(|T_{s_i}1|^2\) there at cost \(o_k(1)\). Hence with \(b_*\) the physical selection,
\[
 \begin{split}
 \mathbb E E_i |b_*|^{2m_i}
    &\le2\mathbb E E_i
        \big((|b_*|^{m_i}-\lambda^z f)^2+(\lambda^z f)^2\big)\\
    &\le 2\mathbb E E_i \sum_j\lambda_j^z f_j^2+o_k(1)
 \end{split}
\]
by the variance identity. Take the arbitrary individual-test accuracy in (UP22) tending to zero at fixed \(k\). This uses no added costs in the selection prior to specifying the observation. Summing over the fixed cells proves the asserted version of (OCX8).

Use a slow diagonal, with \(k\) tending to infinity through even integers. For fixed partition bounds the errors of (UP16)–(UP18) in R328 have limiting upper bounds \(O(\eta)\) in total variation or squared mean as stated there. In making the diagonal use integer bounds on the partition hypotheses increasing sufficiently slowly, so their constants times \(\eta\) tend to zero. Choose the filter tolerances along the individual tests after fixing \(k\), so the \(o_k(1)\)'s, including all the finite sums below, go to zero on the diagonal. Finite reductions and purification may have any prescribed vanishing additional errors. Then (UP2)–(UP5) hold on both axes, and (OCX8) gives
\[
                          |b|^{m_I}\longrightarrow0
                                 \quad\text{in second mean}.    \tag{OCX9}
\]
The second kernel or second map need only satisfy its disk row estimates in (UP4) or (UP2) at \(x=1\). The error in (OCX9) is marginal in the first center.

## 5. A holomorphic choice of the observation

For a disk coordinate \(v\) equal to \(z\) or \(w\), write \(\xi\) for its physical exit and \(a\) for its chosen center. Consider the row
\(u_D(v)=(v^j)_{0\le j\le D}/\sqrt{D+1}\). If \(D\) is at most the corresponding first lower degree \(L_1\) or \(L'_1\), (OCX3) and the uniform disk row conclusion of R328 imply
\[
             \mathbb E\max_{0\le j\le D}|\xi^j-a^j|^2=o(1).
                                                                    \tag{OCX10}
\]
Indeed the expectation of the **average** squared discrepancy tends to zero by applying (UP2) or (UP4) to \(u_D\), with the uniform error of (OCX3) on the range. The maximum is bounded pointwise by an absolute constant times the average. For \(j\ge D/2\) write \(j=l+(j-l)\), bound the discrepancy by the sum of the two discrepancies and average the square over \(0\le l\le j\). For \(j<D/2\), use
\[
        |\xi^j-a^j|\le |\xi^{l+j}-a^{l+j}|+|\xi^l-a^l|,
                    \qquad 0\le l\le D-j ,
\]
using \(|\xi|=1\). This proves the bound even for rapidly increasing \(D\).

Write
\[
 s_i(z,w)=\sigma_i((zw)^J),\qquad
 \psi_i(z,w)=\Phi_k\big(\bar\gamma_i^{a_i}(zw)^{m_i}\big),\qquad
 G(z,w)=\sum_i s_i(z,w)^2\psi_i(z,w).                          \tag{OCX11}
\]
The constant \(\psi_1\) is zero. We have
\[
       s(\zeta,\omega),\quad s(\zeta,c),\quad s(b,c)
                       \quad=\quad e_I+o_{L^2}(1)                \tag{OCX12}
\]
where \(e_I\) is the \(I\)-th coordinate vector. The first claim follows from (OCX2) at fixed \(k\), then the diagonal. For the other two use (OCX10) through \((h-1)J\) in both directions and apply Fourier isometry to the vector of powers of the product. The required inequalities of degrees hold by \(l_1\to\infty\) at fixed \(k\).

For each of the three inputs, replacing the squared selector by \(e_I\) costs \(o(1)\) in second norm in (OCX11), by
\(\sum_i|s_i^2-(e_I)_i^2|\le 2\|s-e_I\|\). By §2 the first input gives \(G(\zeta,\omega)=o_{L^2}(1)\). The sum of the absolute coefficients of \(\Phi_k\) is at most two. Indeed before multiplying by the positive prefactor at most one, the constant is one and all higher coefficients are nonpositive with sum minus one. Thus
\[
 \begin{split}
   \max_i|\psi_i(\zeta,c)-\psi_i(\zeta,\omega)|
      &\le 2\max_{0\le n\le R m_h}|c^n-\omega^n|,\\
   |\psi_I(b,c)-\Phi_k(0)| &\le2 |b|^{m_I}.
 \end{split}
\]
The first bound tends to zero in second norm by (OCX10), since \(R m_h\le L'_1\) eventually at fixed \(k\). This is the use of the very large second-coordinate lower degrees. The coefficient estimate avoids a factor from the derivative of \(\Phi_k\) near one. The second bound tends to zero in second norm by (OCX9). Thus \(G(\zeta,c)=o_{L^2}(1)\) and \(G(b,c)=1+o_{L^2}(1)\).

For the separately computed adjoints, write
\[
       G(z,v)=\sum_{i=1}^h\sum_{\ell=0}^{2h-2}
                    \sum_{r=0}^{R}
                 A_{i\ell r}(zv)^{r m_i+J\ell},
       \qquad \sum_{\ell,r}|A_{i\ell r}|\le2 .
\]
Here the first index groups the summands \(s_i^2\psi_i\) as written, with the entire \(i=1\) summand taken to be zero. For \(i>1\) and \(r>0\), all the indicated exponents lie in \((D_{i-1},L_i]\) eventually at fixed \(k\), by the gap ratios. Those with \(r=0\) lie in \([0,L_1]\). The adjoint \(T_{G(\cdot,v)}1\) has a version polynomial in \(\bar v\) with measurable coefficients. Define
\[
 B_i(\zeta,v,I)=
 \begin{cases}
       \psi_i(\zeta,v),&i\le I,\\
       \Phi_k(0),&i>I .
 \end{cases}
\]
By (OCX3),
\[
  \left\|\sup_{|v|\le1}
     \left|T_{G(\cdot,v)}1-
       \sum_{i=1}^h\overline{s_i(\zeta,v)^2 B_i(\zeta,v,I)}\right|
                                    \right\|_2=o(1).             \tag{OCX13}
\]
Indeed all constant-in-\(\Phi_k\) contributions survive, while each positive power from \(i>1\) carries the indicator \(I\ge i\). Each power error is multiplied by a coefficient of absolute value at most \(|A_{i\ell r}|\). The sum of the second norms is \(o_k(1)\) at fixed \(k\) and was included in the diagonal. This is a finite expansion estimate for this particular symbol. The main term has modulus at most one everywhere. Substituting \(v=c\), (OCX12) reduces the main term to \(\overline{\psi_I(\zeta,c)}+o_{L^2}(1)\), which tends to zero. This proves (OCX1).

All estimates used only the relevant marginal kernels. In applying them to a coupling at the physical pair, one can attach \(I\) by its conditional probabilities independently of the coupling. The final quantities in (OCX1) do not involve \(I\).

## 6. Analytic averages and a singular row

For the finite analytic coefficients of (UP4) define
\[
       H(z,w)=\sum_l L_l^w(z,w)G(z,c_l),\qquad
       J_0(z,w)=\sum_{j,l}L_j^z(z,w)L_l^w(z,w)G(b_j,c_l).
\]
Both functions are in \(A\), of norm at most \(1+o(1)\) by (UP4) on the boundary and maximum modulus. Then
\[
 \begin{split}
    &\|H\|_2+\|J_0-1\|_2=o(1),\quad
                  \|T_H1\|_2+\|T_{J_0}1-1\|_2=o(1),\\
    &\left\|\sum_l\overline{L_l^w}\ T_{G(\cdot,c_l)}1\right\|_2=o(1).
 \end{split}                                                     \tag{OCX14}
\]
In the first line replace the complex lists by the probabilities at uniform cost \(o(1)\) and use Jensen and (OCX1) with the product coupling, then contraction of projection. In the second line the replacement cost is bounded in second norm by \(o(1)\|\sup_{|v|\le1}|T_{G(\cdot,v)}1|\|_2=o(1)\) by (OCX13). Use Jensen again. This argument does not commute a physical choice of center through the adjoint.

Fix \(0<\alpha<1\) and put \(\beta=\sqrt{1-\alpha^2}\). The augmented row
\[
          \widetilde F=(\alpha F,\beta G)\in A^{1\times (m+1)}
\]
has \(\alpha\delta\le|\widetilde F|\le1\) throughout the closed bidisk. It satisfies
\[
  \|T_{\widetilde F}1\|_2\to0,\quad
  \liminf\|T_{\widetilde F}1-\overline{\widetilde F(b,c)}\|_2\ge\beta,
  \quad
  \liminf\|T_{\widetilde F(\cdot,c)}1
                     -\overline{\widetilde F(b,c)}\|_2\ge\beta .  \tag{OCX15}
\]
Use the last component in (OCX1) for both lower bounds. In fact the annihilating row density \((\alpha\sum\pi_i V_i,0)\) gives simultaneous regular tests of conditional cost at most
\[
                  \big(\alpha^2(\lambda+\gamma)^2+
                     \beta^2\lambda^4\big)^{1/2}
                          =\alpha\lambda+o(\lambda)
\]
by §2. Thus even the infimum inverse cost of this row is asymptotic to \(1/(\alpha\lambda)\). The lower bound follows by integration against any inverse, the upper by composing inverses of the original \(F_*\), dividing by \(\alpha\) and adjoining zero.

This enlargement is a statement about the **same maps and kernels**. Their one-coordinate conclusions in (UP2)–(UP5) concern the physical space, singular vector and observations. We obtained them using \(F\) at the original length and gap. The filters and partition columns, if viewed as products with \(\widetilde F\), can still use the first \(m\) entries with costs multiplied by \(1/\alpha\). We do not infer a non-strict slice bound for the entire enlarged class, and do not produce a discrepancy in a component of the original \(F\) itself.

## 7. A third center

Let \(a\) be **any** physical point or kernel for \(p=zw\) satisfying the disk assertion of (UP2) or (UP4) here at \(x=1\). Couple it in any way with the two choices above, preserving the stated conditional marginals. Then in joint second norm
\[
            f(a)\longrightarrow0,\qquad f(bc)\longrightarrow1,
       \qquad
     \left|\frac{a-bc}{1-\overline{bc}\,a}\right|\longrightarrow1 .
                                                                  \tag{OCX16}
\]
Indeed \(T_G1\to0\) gives the first assertion by testing the mixed center with \(f\), and (OCX1) gives the second. By Schwarz–Pick the last quantity is at least the pseudohyperbolic distance of \(f(a)\) from \(f(bc)\), which tends to one in probability. Boundedness gives second-norm convergence. Thus coupling with even a carefully chosen third kernel cannot put the product of these two centers near a valid mixed center in that metric.

## 8. A parent at the original parameters

We now make a further choice of the examples in §§2–4. We prove an obstruction with the observation \(F_{\rm new}(\cdot,c)\) given by the **actual singular parent** of length \(m\) and gap \(\delta\). We will use one specific variant of the second kernel, replacing its probabilities by the normalized absolute values of its analytic coefficients. This preserves all of (UP2)–(UP5) here. For these kernels with any coupling at the physical pair, and also for a joint physical selection satisfying (UP2)–(UP5) in both axes, we will obtain
\[
  \liminf\left\|T_{F_{\rm new}(\cdot,c)}1
                -\overline{F_{\rm new}(b,c)}\right\|_2
                                  \ \ge\ \delta .              \tag{OCX17}
\]
The formula does not require any bound on the adaptive output before comparison.

### 8.1. A finite choice of parents

For each original \(F_*\) choose points \(A_d\in\mathbb D^2\), \(1\le d\le 2m+1\), and nonnegative weights \(\theta_d\) summing to one with
\[
                    \left|\sum_d\theta_d F_*(A_d)\right|\le2\lambda .
\]
Indeed the nearest point to zero of the real convex hull of the compact image of the closed bidisk has norm at most \(\lambda\). If its norm were \(a>\lambda\), the unit column in its adjoint direction would pair with \(F_*\) to give a scalar with real part at least \(a\), by the minimizing property along line segments. Division by this scalar gives inverse cost at most \(1/a<1/\lambda\), a contradiction. A convex combination in real dimension \(2m\) needs at most \(2m+1\) points, by eliminating affine dependencies, and the points can be moved into the open bidisk by continuity. Allow repetitions or zero weights.

For each \(d\), let \(\kappa_d\) be the product of disk automorphisms taking \(A_d\) to zero. Define
\[
   p(u)=\sum_i \sigma_i(u)^2(\bar\gamma_i u)^{a_i},\qquad
   P(z,w)=p((zw)^J),\qquad
   Y(z,w)=(\phi(\Pi_1(z,w)),\psi(\Pi_2(z,w)))
\]
where \(\phi,\psi\) are the maps of R307 (JL6), so that the earlier \(F\) is \(F_*(Y)\). We use \(p\) only for this polynomial here. By the selector estimate \(\|p\|_\infty\le1\). Take
\[
   F_d^{\rm new}(z,w)=F_*\!\left(
      \kappa_d^{-1}\big(P(z,w)\,\kappa_d(Y(z,w))\big)\right).
                                                                    \tag{OCX18}
\]
These are algebra rows of the same length with unchanged closed-bidisk bounds. Fix a tolerance \(0<\tau<1\), before the lists of degrees in §2, sufficiently small that for all \(d\) and every point \(y\) of the closed bidisk,
\[
    \left|F_*\big(\kappa_d^{-1}(v\kappa_d(y))\big)-F_*(y)\right|
            \le\lambda^2
         \qquad (|v|\le1,\ |v-1|\le\tau).
\]
This is uniform continuity for the **individual** original parent and the fixed finite list of automorphisms. We may take \(\tau\) as small as desired. Require
\[
        \mathbb P_{\mu}\{|1-P(\zeta,\omega)|>\tau/2\}
                       \le\lambda^4,\qquad
                \frac{(d_h+1)h}{l'_1}=o_k(\tau).
                                                                    \tag{OCX19}
\]
For the first condition impose the probability bound in every cell on the original \((u,v)\) with \(p(uv)\). This works just as for \(g(uv)\) in §2 since \(\sigma(\gamma_i)=e_i\) and \((\bar\gamma_i\gamma_i)^{a_i}=1\). The second condition is available when starting the second list. For each \(d\) the global second-norm distance to \(F\) is then at most \(3\lambda^2\). Include trigonometric approximations to the finitely many old squared differences weighted by \(P_i\) in the definition of \(d_*\), to uniform error below \(\lambda^4\). The old differences are obtained from (OCX18) before applying \(\Pi\), using \(p(uv)\). Thus the same argument as for (OCX2) gives conditional second-norm distances at most \(4\lambda^2\). In particular the same annihilators preserve the regular tests with \(\lambda+o(\lambda)\) cost, and \(\|T_{F_d^{\rm new}}1\|\to0\).

For **each** parent take the kernels as above using the same grid, with that parent's own filters. For the second direction also use the modification in §8.2 below. We claim, for the resulting choices, that
\[
     \|F_d^{\rm new}(\zeta,c)-F(\zeta,c)\|_2=o(1),
     \qquad
     \|F_d^{\rm new}(b,c)-F_*(A_d)\|_2=o(1).                      \tag{OCX20}
\]
Here the estimates (OCX3)–(OCX10) are unchanged. The gaps and the heights concern only the physical law, the monomial adjoints and the Wold model for 1. Estimate (UP12) works for each parent and (UP4) is preserved by the modification.

For the first claim note a pointwise consequence of (OCX10). If
\(\max_{n\le D}|c^n-\omega^n|\le1/2\) and \(D\ge1\), then \(|c-\omega|\le1/D\). Indeed for \(u=c/\omega\) we have
\[
    |1-u|\left|\sum_{l=0}^{D-1}u^l\right|
              =|1-u^D|\le1/2,\qquad
       \Re\sum_{l=0}^{D-1}u^l\ge D/2.
\]
Use \(D=L'_1\). The exceptional probability tends to zero. The sum of absolute coefficients of \(p\) is at most \(h\) and its degree at most \(2h+d_h\). Thus outside that exception
\[
        |P(\zeta,c)-P(\zeta,\omega)|
                \le h(2h+d_h)J/L'_1=o_k(\tau).
\]
Take this less than \(\tau/2\) on the diagonal. Now (OCX19) and the choice of \(\tau\) give the first estimate. In particular the precision needed to evaluate a moving \(F_*\) is obtained by degree separation, without using any rate in (UP4).

For the second estimate, (OCX9) and (OCX12) give \(\|P(b,c)\|_2=o(1)\). For any \(\|y\|_{\ell^\infty}\le1\) the disk row \(v\mapsto F_*(\kappa_d^{-1}(vy))\) is a contraction. Its change from the value at zero has norm at most \(2|v|\), by applying the Schwarz lemma to half this difference. This proves the desired estimate uniformly even if \(A_d\) approaches the boundary.

### 8.2. Comparing the kernels and changing the probabilities

We give the details for the \(w\) direction. For all \(d\) construct the second kernels of R328 on the same path space, with the same heights, cutoffs, rounding net and Fejér order for all these tests. All this is possible since the physical law and \(x=1\) are the same. All fixed-\(k\) estimates through this section can be included in the slow diagonal since the number of parents is bounded by \(2m+1\). Before rounding, the Brownian hit locations coincide, as the Wold function does not depend on the parent. For either direction the Wold profile is radial by (OCX4) with the corresponding degrees. In particular \(H_T=1\) and \(H_T^*=1\). In (UP15) the Herglotz function is the constant \(1+r_0\), so the sets of window weights are identical and deterministic.

Let \((\lambda_{d,l},L_{d,l})\) be the original second probability and analytic coefficients after rounding and smoothing. We have
\[
       \int\sum_l|\lambda_{d,l}-\lambda_{1,l}|\,d\mu=o(1),
      \qquad \sup_{d,t}\sum_l |L_{d,l}(t)-\lambda_{d,l}(t)|=o(1).
                                                                    \tag{OCX21}
\]
For the first bound fix \(k\) and use finitely many of the windows indexed by the integers in R328 §6. The discarded total weight can be made arbitrarily small at this \(k\), uniformly in the tests by (UP15) since \(1\le1+r_0\le2\). The selected windows have bounded length and their grid heights have a fixed positive lower bound at fixed window list and \(k\). Hence (UP13) applies to every hit in these windows, taking its parameter \(R\) larger than the reciprocal of this lower bound. On the common space each clipped filter \(s_i\) differs from the **same** physical wandering realization \(V_i\) by \(o_k(1)\) in second mean since \(x=1\). Missing hits use one for all parents. Telescope the products of bounded factors in R328 §5 and take conditional expectations to conclude convergence of the pairwise differences of the probability kernels to zero in integrated total variation. Remove the window truncation. A common rounding map preserves the bound, and we can use a common smoothing order so the change is arbitrarily small in integrated total variation at the individual test. Include this fixed-\(k\) convergence in the diagonal. The second bound is (UP4).

Suppress \(d\) temporarily, and put
\[
             Z=\sum_l |L_l|,\qquad \lambda'_l=|L_l|/Z.
\]
Then \(1\le Z\le1+o(1)\) uniformly, since \(\sum L_l=1\). Both (OCX21) and (UP4) persist with these probabilities. For (UP4) expand the weighted square about the analytic mean in (UP21), bounding the changes of the bounded evaluation functions by total variation against \(|y_h|^2\). Equivalently the cost of comparison of the old and new evaluations in a maximal coupling has squared mean at most \(4\sup_t \sum_l|\lambda'_l-\lambda_l|\), since \(\|y_h\|_2\le1\). No bound on an adaptive adjoint output is used here.

To see that we can also retain (UP5), we check
\[
             \int\sum_l |L_l|\,|\Pi_{c_l}1|^2\,d\mu=o(1)           \tag{OCX22}
\]
with \(\Pi_c\) as in R328 (UP18) at \(w\). Before finite reduction use the variation measure of the complex kernel. At a path and window of length at most \(N_\eta\), replacing the clipped filters in the positive path masses by the analytic filters changes each mass by at most \(C_{N_\eta}e\), by the telescoping bound of (UP14). The window weights are the positive \(w_n\) of (UP15), constant in this case. Thus to the original integral in (UP18) it suffices to add
\[
  C_{N_\eta} e
    \sum_n w_n\,\mathbb E_{\rm ph}
          \left(|\Pi_0 1|^2+
                \sum_{\substack{i\ \mathrm{hit}\\ i\ \mathrm{in\ window}\ n}}
                                  |\Pi_{c_i}1|^2\right).
\]
This bound follows by taking absolute values before conditional averaging. For a hit of height \(r_i\) the formula in (UP18) and the fiber isometry bound its expected contribution by \(4 r_i^2\le4\) using the conditional exit law. There are at most \(N_\eta\) terms per window. The added cost tends to zero at fixed \(k\). For moving the outer centers to zero, their entire contribution after the move is at most \((1+o(1))\|\Pi_0 1\|^2=o(1)\) by the uniform total variation bound. On the compact remainder use the same dominated convergence as in R328 §7. Finally for the finite list the Fejér approximation may be taken accurate also against the integrable \(|\Pi_{c_l}1|^2\) in the absolute coefficient difference, by bounded convergence in measure. This proves (OCX22) and the corresponding estimate with \(\lambda'_l\). Use (UP22) with the new probabilities and the same fixed-test compactness argument to obtain (UP2)–(UP5).

### 8.3. An integral test for the observed adjoint

Use the product of the first probabilities \(\lambda^z_{d,j}\) and the adjusted second probabilities \(\lambda'_{d,l}\). For parent \(d\) denote by \(\mathcal D_d\) the joint second norm in (OCX17), before the lower limit. We claim
\[
 \left|\int\sum_l L_{d,l}(t)F_d^{\rm new}(\zeta,c_l)\,d\mu(t)
      -\int\sum_{j,l}\lambda^z_{d,j}(t)L_{d,l}(t)
                   F_d^{\rm new}(b_j,c_l)\,d\mu(t)\right|
                                   \le (1+o(1))\mathcal D_d .             \tag{OCX23}
\]
Here \(t=(\zeta,\omega)\), and the first centers can depend on the parent. Pair the adjoint discrepancy with \(\lambda^z_{d,j}\overline{L_{d,l}}\) in the sum and integral. Sum over \(j\) in the first term. Since \(L_{d,l}\in A\), orthogonal projection gives
\[
       \int \overline{L_{d,l}}\,T_{F_d^{\rm new}(\cdot,c_l)}1\,d\mu
             =\int \overline{L_{d,l} F_d^{\rm new}(\zeta,c_l)}\,d\mu .
\]
This proves the identity behind (OCX23) after conjugation. Weighted Cauchy–Schwarz costs at most \(\|Z\|_\infty\), since \(\sum_l |L_{d,l}|^2/\lambda'_{d,l}=Z^2\), omitting zero terms. Using the original probabilities here on the strength of a uniform **absolute** total variation error alone would be unjustified.

Both integrands on the left of (OCX23) now involve only bounded evaluations. Replace the analytic coefficients there by \(\lambda'_{d,l}\) at cost \(o(1)\). The second integral differs from \(F_*(A_d)\) by \(o(1)\) by (OCX20). The first integrals for all \(d\) differ from the same row \(v=\int\sum_l\lambda'_{1,l} F(\zeta,c_l)\,d\mu\) by \(o(1)\), by the first part of (OCX20) and (OCX21) applied to the common bounded \(F(\zeta,c_l)\). Since \(|v|\le1\),
\[
             \sum_d \theta_d |v-F_*(A_d)|^2
                        \ \ge\ \delta^2-4\lambda .
\]
Take \(d\) maximizing the distance on the left. Then (OCX23) proves (OCX17) with the product measure. For any coupling the second-norm distance from \(T_{F_d^{\rm new}(\cdot,c)}1\) to \(\overline{F_*(A_d)}\) depends only on the second marginal. By (OCX20) it differs from the norm in (OCX17) by \(o(1)\) uniformly in that coupling, so the same conclusion follows.

For a deterministic selection use (UP22) simultaneously for both marginals, splitting the atoms using the probabilities of the pairs \((j,l)\). Include also the finitely many integrable functions
\[
     \left|T_{F_{\rm new}(\cdot,c_l)}1(t)
                   -\overline{F_{\rm new}(b_j,c_l)}\right|^2
\]
among the costs in this individual-test splitting. The new squared discrepancy differs by \(o(1)\) from the product-kernel discrepancy. These additional costs depend on the input parent. Both uniform one-coordinate conclusions still hold for the selected maps. The power estimate for the first selection in §4 also holds by the same argument there.

## 9. Scope

The construction uses a common geometric step for the two directions. The first grid is coarse relative to finer cells prescribed in the singular test laws. The other-coordinate observation selects its power using the joint monomial \((zw)^J\). The first grid places too little mass at radii reaching that power on its selected cell. The exponent in the second coordinate lies below the earliest second-coordinate cutoff, so the second map still represents all these powers. Bounding the observations by one, allowing analytic dependence on the other center and requiring the corresponding adjoint to be small do not rectify the discrepancy for these kernels. The extra argument in §8 uses a specified reweighting for the test with a gapped parent. The polynomial example in (OCX1) needs no such change.

In [R327 (APM2)](2026-12-27-r327-one-physical-pair-for-all-bounded-words.md) the two radii can be chosen freely to give simultaneous estimates including moving functions of \(zw\). There is no prescribed grid or analytic approximation to the two marginal kernels in that conclusion. A next test is to seek a joint kernel with analytic approximations in total variation as in (UP4) and with the mixed monomial property of R327. One can also ask whether the kernel choice can take the original parent into account sufficiently finely to control its own observed slices. The unrestricted quadratic approximation problem, strictness and the full theorem remain open.
