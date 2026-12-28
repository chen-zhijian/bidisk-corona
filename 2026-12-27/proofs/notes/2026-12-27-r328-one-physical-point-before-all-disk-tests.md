# R328. One physical disk point before all the disk tests

27 December 2026, endpoint track. Conditional working proof. We use the Wold model of [R002](2026-12-26-physical-projections.md), the small norm-gradient estimate of [R040](2026-12-26-normalized-energy.md) and the lower moment comparison of [R326](2026-12-27-r326-physical-partitions-for-arbitrary-singular-vectors.md). The order of choices differs from R326. A single measurable map works for the whole unit ball of disk rows and on all contracting adjoint translates of the given singular array. There is also a finite probability kernel on disk points with analytic approximations in total variation. An adaptive Blaschke test shows a limitation of these particular maps.

## 1. Statement

Assume \(s=S_z(m,\delta)\le1\) at fixed \(m,\delta\). Take parents \(F\in A^{1\times m}\), \(A=A(\mathbb D^2)\), with \(\delta\le |F|\le1\) on the **closed bidisk**. Use probabilities \(d\mu=\rho\,dm_2\) on the distinguished boundary with \(\rho,\rho^{-1}\) essentially bounded for each test, with no uniform bounds. Put \(\mathcal H=\overline A^{L^2(\mu)}\), and select \(p=z,w\) or \(zw\). Along any sequence take
\[
   x\in\mathcal H\otimes E,\qquad
   \|x\|\le1,\qquad \|M_F^*x\|\longrightarrow0                    \tag{UP1}
\]
with any finite Hilbert space \(E\), allowed to vary. Identities on auxiliary spaces are implicit. As in R002, nonvanishing singular sequences require failure. No marginal or conditional norm assumption is used.

For any bidisk algebra matrix contraction \(h:\mathcal D\to E\), write \(y_h=M_h^*x\), with \(\mathcal D\) of any finite dimension. The case \(h=I\) gives \(x\). There are physical maps \(b_*:\mathbb T^2\to\mathbb D\) of finite range, chosen from the data in (UP1) and \(p\), **before** \(h\) and before the disk row \(a\), such that
\[
  \boxed{\quad
    \sup_{h,a}\|M_{a(p)}^*y_h-\overline{a(b_*)}\otimes y_h\|_2
                      \longrightarrow0 .
    \quad}                                                       \tag{UP2}
\]
The supremum includes all finite lengths and all disk algebra rows of pointwise Euclidean norm at most one. It also allows bounded holomorphic disk rows with the same bound, interpreted by their boundary multipliers. For a scalar row \(h=(h_\ell)\) of the same length as \(a\), acting on the \(E\) components separately, we also have
\[
   \left\| M_{\sum_\ell a_\ell(p) h_\ell}^*x
            -\sum_\ell\overline{a_\ell(b_*)} M_{h_\ell}^*x\right\|_2=o(1)
                                                                    \tag{UP3}
\]
uniformly under the two unit bounds. No trace contraction of a growing tensor error is used.

We include the smooth partitions \(\chi\) of [R326 (WP3)](2026-12-27-r326-physical-partitions-for-arbitrary-singular-vectors.md). They have nonnegative entries summing to one, are constant as a vector on a collar of the circle, equal a coordinate vector off a packed union of Whitney boxes, and satisfy
\(\sum|\nabla\chi_j|\le C/(1-|b|)\), \(\sum|\nabla^2\chi_j|\le C/(1-|b|)^2\), with fixed derivative and packing bounds. The number of entries and collar may vary. Use the algebra rows \(B\) constructed in that result. Write
\[
       (g,\Phi)=(a(p),\bar a)\quad\text{or}\quad (B,\chi).
\]
Then (UP2) holds with \(M_g^*y_h\) and \(\Phi(b_*)\otimes y_h\), uniformly in both classes. In particular the point for disk rows need not be changed on specifying a partition. The maps work for every fixed bound in the hypotheses on the partitions.

More precisely there are points \(b_j\in\mathbb D\) in a finite list, nonnegative probabilities \(\lambda_j(t)\) summing to one at each torus point \(t\), and \(L_j\in A\), satisfying
\[
 \begin{split}
      &\sum_j L_j=1,\qquad
           \sup_t\sum_j |L_j(t)-\lambda_j(t)|=o(1),\\
      &\sup_{h,g}\int\sum_j\lambda_j(t)
        |(M_g^*y_h)(t)-\Phi(b_j)\otimes y_h(t)|^2\,d\mu(t)=o(1).
 \end{split}                                                       \tag{UP4}
\]
In \(\sup_{h,g}\) the partition bounds are fixed. One can take \(b_*(t)\) among these same points. The approximations in (UP2) and (UP4) are in the joint Hilbert norm. The supremum is outside the integral. For the maps we construct and the disk automorphisms \(\beta_b(v)=(v-b)/(1-\bar b v)\), we will have
\[
   \left\|\,t\longmapsto
      (M_{\beta_{b_*(t)}(p)}^* x)(t)
            -\overline{\beta_{b_*(t)}(p(t))}\,x(t)\right\|_2=o(1).
                                                                    \tag{UP5}
\]
Here one first computes a list of ordinary adjoints, then selects an output at the physical point. Since \(\beta_b(b)=0\), the corresponding adaptive evaluation formula would miss \(\|x\|+o(1)\) in norm. We do not assert this for every possible map satisfying (UP2).

## 2. Martingales and hypotheses on the observations

Use the Wold identification \(\mathcal H=H^2(W)\) for \(M_p\) and \(x\leftrightarrow X\in H^2(W\otimes E)\). The shift is pure by equivalence with the ordinary Hardy norm. Write \(d\mu(t)=dm(\xi)d\mu_\xi(t)\) over \(p(t)=\xi\), including the marginal density in the fiber measure, so the latter need not be a probability. By the pairing identity of R002 §2 the physical wandering functions give an isometry \(I_\xi:W\to L^2(\mu_\xi)\) for almost every \(\xi\). Use a countable orthonormal basis, then extend, including all auxiliary indices. Thus \(I_\xi X(\xi)=x\) on the fiber. For \(V_b=I_\xi X(b)\) one can use the power series in \(b\), locally uniformly convergent for almost every physical point by square summability of its physical coefficients there.

Use planar Brownian motion \(Z_s\) of generator \(\Delta/2\) from zero stopped at exit \(T\), with \(\xi=Z_T\). Write \(\mathbb E\) for path expectation. Pair a path with the above terminal fiber measure when taking physical integrals, denoted by \(\mathbb E_{\rm ph}\). Equivalently, disintegrate paths given \(\xi=p(t)\) and then use \(d\mu(t)\). Put
\[
    X_s=X(Z_s),\quad H_s=\|X_s\|,\quad H_s^*=\sup_{v\le s}H_v,\quad
    A_s=2\int_0^{s\wedge T}\|X'(Z_v)\|^2\,dv .
\]
Hardy martingales here have continuous versions through exit with their ordinary boundary values at the exit point. Indeed the harmonic extension at a pre-exit stop is the conditional mean of the terminal value. Exhaust by concentric disks and use convergence in second norm and the maximal inequality. The same argument applies in any exponent greater than one used below. In particular \(\|H_T^*\|_{L^2}\le2\).

We use \(H_0=o(1)\) by R002 (P3). For \(\ell(b)=\log(1/|b|^2)\), \(dA_0=dx_1dx_2/\pi\), R040 (NE2) gives \(\int\ell|\nabla\|X\||^2dA_0=o(1)\). Its hypotheses are those of [R039](2026-12-26-directional-energy.md). The latter proof works on the Hilbert sum using R002 (P7) for the amplified vector, by the same Hölder estimate on constant unit directions, as in R326 §2. Alternatively, the squared gradient of the norm of a list is bounded by the sum of squared gradients of its component norms. A componentwise bound of this kind, or the squared error in (P3), (P9), sums uniformly. For total adjoint error \(\epsilon\to0\) discard components with error greater than \(\sqrt\epsilon\) times their norm, of total squared norm at most \(\epsilon\). Use the trivial Green and contraction bounds there and normalize the others. One can increase \(\epsilon\) by a positive null sequence.

It follows that
\[
 \begin{gathered}
     H_s=H_0+M_s+D_s,\qquad D_s\ \text{increasing},\qquad
     \mathbb E[M]_T=o(1),\qquad \|H_T^*-H_T\|_2=o(1),\\
     H_s^2=H_0^2+A_s+2\int_0^{s\wedge T} H_v\,dM_v .
 \end{gathered}                                                  \tag{UP6}
\]
Indeed take the real martingale with integrand \(\nabla\|X\|\) against the two real coordinates, setting it to zero at zeros. Brownian occupation gives \(\mathbb E[M]_T=\frac12\int\ell|\nabla\|X\||^2dA_0\). Smooth by \((\|X\|^2+\kappa)^{1/2}\), a subharmonic function. The gradient converges with domination by \(\|\nabla X\|\), whose squared occupation integral is finite. Thus the martingale terms converge in maximal second norm and the increasing remainders have an increasing limit through exit, taking a subsequence for uniform convergence. Doob gives the maximal estimate by monotonicity of \(D\). The last identity follows by Itô applied directly to \(\|X\|^2\), since its gradient is \(2\|X\|\nabla\|X\|\), also at zeros. All identities may first be localized before exit.

For \(M_g^*x\leftrightarrow Y\) the inputs R002 (P9) and R326 (WP3) are
\[
       \|Y(0)\|^2+\int\ell
           \|Y'(b)-\Phi(b)\otimes X'(b)\|^2dA_0(b)=o(1).
                                                                    \tag{UP7}
\]
Use disk algebra rows for now. Consequently \(Y(\xi)\) differs by \(o(1)\) in path second norm from \(\int_0^T\Phi(Z_s)\otimes dX_s\), by Itô isometry and occupation. The factor 2 in \(A_s\) accounts for both real directions.

We need a bound on oscillations of \(\Phi(Z_s)\) which is independent of the stops. This process has norm at most one and is the sum of a martingale and a continuous process of finite variation. Let \(C_s\) be the sum of the trace bracket of that martingale and the total variation of the other part through \(s\). At all stopping times \(S\le T\),
\[
             \mathbb E[C_T-C_S\mid\mathcal F_S]\le C'.             \tag{UP8}
\]
For the disk row this follows by its martingale norm. For \(\chi\), Itô bounds \(dC_s\) by a constant times \(\mathbf1_{\mathcal E}(Z_s)(1-|Z_s|)^{-2}ds\) on a packed union \(\mathcal E\) of boxes. Here the derivatives vanish where \(\chi\) is locally constant, and one can enlarge boxes by fixed neighbors. As in R326 §4, the expected remaining integral is uniformly bounded. In detail the Green weight from \(u\) is a constant times \(\log(1/|\beta_u(v)|^2)dA_0(v)\). On \(|\beta_u|\le1/2\) change to this automorphism coordinate and use comparability of depths. Else the logarithm is bounded by \(C(1-|u|)(1-|v|)/|1-\bar u v|^2\). The measure \(\mathbf1_{\mathcal E}(v)dA_0(v)/(1-|v|)\) has bounded Carleson norm by packing. Summing over rings \(|1-\bar u v|\asymp2^k(1-|u|)\) costs \(O(2^{-k})\) each. This proves (UP8) by the strong Markov property.

## 3. A single grid of increasing heights

Fix \(0<\eta<1/4\). Choose \(r_0>H_0\) tending to zero and put \(r_i=(1+\eta)^i r_0\), \(i\ge0\). Let \(\tau_i\) be the first hit of \(H_s=r_i\), or \(T\) if none. We call \(i\) hit only on \(\tau_i<T\), put \(c_i=Z_{\tau_i}\) there, and set \(c_i=0\) otherwise. There are finitely many hits almost surely in each test, with no uniform count. We have, for every fixed \(a>0\),
\[
       \sum_{i\ {\rm hit}}r_i^a\le C_a\eta^{-1}(H_T^*)^a.         \tag{UP9}
\]
Write \(\Delta_i\) for the increment from \(\tau_i\) to \(\tau_{i+1}\). Set
\[
      S_\Phi=\sum_{i\ {\rm hit}}\Phi(c_i)\otimes\Delta_i X .
\]
The coefficients are known at their left stops. Uniformly in the observations,
\[
  \limsup_{\rm tests}\mathbb E\|Y(\xi)-S_\Phi\|^2\le C\eta,
       \qquad \|S_\Phi\|\le C\eta^{-1} H_T^* .                    \tag{UP10}
\]
The pathwise bound uses \(\|\Delta_i X\|\le(2+\eta)r_i\). For the first bound, the omitted initial stochastic integral through \(\tau_0\) has squared mean at most \(r_0^2\) by optional isometry. On a hit interval let
\(d_i=\sup_{\tau_i\le s\le\tau_{i+1}}\|\Phi(Z_s)-\Phi(c_i)\|\), taking zero on no hit. The remaining discretization error has squared mean bounded by \(\mathbb E\sum_i d_i^2\Delta_i A\). We claim
\[
       \mathbb E\sum_i r_i^2 d_i^2\le C,\qquad
       \mathbb E\sum_i
          \left|\int_{\tau_i}^{\tau_{i+1}}H_v\,dM_v\right|=o_\eta(1).
                                                                    \tag{UP11}
\]
For the first assertion use the stopped maximal second norm inequality for the martingale part. For the variation part use \(d_i\le2\), bounding its contribution by a constant times the first power of its variation. More explicitly, for \(u,v\ge0\), \(\min(2,u+v)^2\le2u^2+4v\). This bounds the sum by
\[
      C\,\mathbb E\int_0^T (H_s^*)^2\,dC_s
          \le C C'\,\mathbb E(H_T^*)^2 .
\]
Indeed \(H_s^*\ge r_i\) on the interval. Integrate the layers of \((H_s^*)^2\) and use (UP8) after first reaching each level, with continuity of \(C_s\). For the other assertion use the first-moment Burkholder–Davis–Gundy inequality on each interval and \(H_s\le(1+\eta)r_i\) there. The result is bounded by
\[
     C\,\mathbb E\sum_{i\ {\rm hit}}r_i(\Delta_i[M])^{1/2}
       \le C(\mathbb E\sum_{i\ {\rm hit}}r_i^2)^{1/2}
                         (\mathbb E[M]_T)^{1/2}=o_\eta(1).
\]
These estimates also justify summation by first taking finitely many stops. Now \(\Delta_i H^2\le3\eta r_i^2\) on each hit interval, including a terminal one. By (UP6), (UP11) and \(d_i\le2\), the discretization costs at most \(C\eta+o_\eta(1)\) in squared mean. Use (UP7) to get (UP10). In particular the grid did not depend on \(\Phi\).

## 4. Summed filter errors on comparable heights

Use the filters from R326 §3,
\[
 Q_b=FG_b,\qquad 1-Q_b\in (p-b)A,\qquad
 \|G_b\|_\infty\le K_e,\qquad \operatorname{dist}(Q_b,[0,1])\le e .
\]
They follow from R002 (P2) by [P01 (16)](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex) with slack. The polynomial can be applied to \(1-Q_b\) fixing both endpoints, taking one minus the output. The new column bound is uniform for fixed accuracy by polynomial division. Use Borel choices from local corrections and a countable partition of the disk, and let \(e\downarrow0\) so slowly that \(K_e\|M_F^*x\|\to0\). Put \(s_b=\operatorname{clip}_{[0,1]}\Re Q_b\), \(q_b=\mathbf1_{\{s_b\ge1/2\}}\). For every constant wandering vector \(v\),
\[
 \int P_b(p)(1-s_b)|I_\xi v|^2d\mu
       \le C e\|v\|^2 .                                          \tag{UP12}
\]
Indeed the integral with \(1-\Re Q_b\) is zero since \(A_{Q_b}(b)=I\) in the shift model, and clipping costs at most \(e\). This also controls \(1-q_b\) and \(|1-Q_b|^2\), up to absolute factors and an additional \(O(e)\|v\|^2\).

On a hit write \(s_i=s_{c_i},\ q_i=q_{c_i},\ V_i=V_{c_i}\). On no hit set \(s_i=q_i=1,\ V_i=x\). Use \(H=H_T=\|X(\xi)\|\). For every fixed \(R\ge1\) we have
\[
   \mathbb E_{\rm ph}\sum_{i\ {\rm hit},\ H\le R r_i}
       \left(|V_i-q_i x|^2+|s_i-q_i|^2|x|^2
                        +q_i(1-q_{i+1})|x|^2\right)=o_{\eta,R}(1).
                                                                    \tag{UP13}
\]
This is a simultaneous estimate on a potentially long list. The restriction on the terminal norm is essential to the following proof.

Let \(q=3/2\), let \(h_F\) be the Wold function of \(M_F^*x\), and put \(u_b(f)=(\int P_b\|f\|^qdm)^{1/q}\). By R326 (WP7),
\[
 \left(\int P_b(\xi)\|Q_bx-V_b\|_{L^2(\mu_\xi)}^qdm(\xi)\right)^{1/q}
          \le C(e\,u_b(X)+K_e u_b(h_F))=:e_b .
\]
For clarity, in the shift model \(B=A_{Q_b}\) satisfies \(\|B-B^*\|\le2e\) on the circle by compression on the fibers. With \(L=X^*A_F-h_F^*\) analytic one has \(B^*X=(L A_{G_b})^*+A_{G_b}^*h_F\). Recenter at \(b\) and take the Riesz projection onto strictly positive indices. On \(BX\) this subtracts \(X(b)\), and on the coanalytic term it gives zero. The vector \(L^q\) inequality gives the displayed bound. All terms are in the amplified model when \(E\) is present. Doob applied to the Poisson martingales of \(\|f\|^q\) in exponent \(2/q\) gives
\(\|\sup_{s<T}e_{Z_s}\|_2=o(1)\).

Given a hit, the exit law is \(P_{c_i}dm\). On \(H\le Rr_i\), the fiber second norm of \(Q_{c_i} x-V_i\) is at most \((2R+1)r_i\). Thus the sum of its squared errors there, in expectation, is bounded by
\[
 C_R\mathbb E\sum_{i\ {\rm hit}}r_i^{2-q} e_{c_i}^q
 \le C_{\eta,R}\|H_T^*\|_2^{2-q}\|\sup_{s<T} e_{Z_s}\|_2^q=o_{\eta,R}(1)
\]
by (UP9) and Hölder. Replacing \(Q_{c_i}\) by \(s_i\) costs \(O_{\eta,R}(e^2)\) in squared error. Also \(\mathbb E_{\rm ph}\sum_{i\ {\rm hit}}(1-s_i)|V_i|^2=O_\eta(e)\) by (UP12) and (UP9). Consequently \(s_i(1-s_i)x\) has vanishing summed squared norm on the stated restriction by writing it as \((1-s_i)(s_i x-V_i)+(1-s_i)V_i\). Since \(|s_i-q_i|\le2s_i(1-s_i)\), the first two claims follow. For the last, replace \(q_i x\) by \(V_i\). If \(i+1\) is hit, condition through this later stop and apply (UP12) to the now fixed wandering vector \(X(c_i)\), dropping the terminal restriction in the nonnegative bound. Otherwise \(1-q_{i+1}=0\). Summation costs \(O_\eta(e)\).

## 5. An analytic kernel on a fixed window

For a deterministic interval of levels \(l,\ldots,u\), let
\[
      d_i^0=\prod_{k=l}^i(1-s_k),\qquad l\le i\le u .
\]
For each path and physical point use mass \(1-d_l^0\) at 0, mass \(d_i^0-d_{i+1}^0\) at \(c_i\) for \(l\le i<u\), and mass \(d_u^0\) at \(c_u\). These are nonnegative and sum to one. In particular a coefficient at a hit \(i\) is at most \(1-s_i\), and no center is required from a missing hit. Average this kernel over paths given \(\xi=p(t)\) to obtain \(K_{l,u}(t,db)\).

Replace each \(s_i\) at a hit by \(Q_{c_i}\), retaining 1 at a missing hit. The same formula defines a complex kernel \(\mathcal L_{l,u}\) of mass one. For \(u-l+1\le N\) its total variation distance, using the full variation norm, satisfies
\[
     \operatorname*{ess\,sup}_t
       \|\mathcal L_{l,u}(t,\cdot)-K_{l,u}(t,\cdot)\|_{\rm TV}
                        \le C_N e .                              \tag{UP14}
\]
Telescope products of at most \(N\) uniformly bounded factors. For every bounded Borel \(f\) on \(\mathbb D\), \(\mathcal L_{l,u} f\) is a bounded analytic boundary multiplier on the bidisk. To see this, each nonconstant product extends up to some last hit \(j\), is zero if \(j\) is missing, and is multiplied by \(f(c_i)\) with \(i\le j\) or by \(f(0)\). Its conditional expectation given the exit point is obtained by integrating the history through \(j\), restricted to that hit, with factor \(P_{c_j}(p)\). In that product
\[
   P_c(p)(1-Q_c)
      =\frac{(1-|c|^2)p}{(p-c)(1-\bar c p)}(1-Q_c)\ \in A
                       \qquad(c=c_j)
\]
on the torus by cancellation. This uses the last factor in the product, even in a term multiplied by a value from an earlier hit. With \(|c_j|\le1-\gamma\) the integral is in the separable algebra by bounded Borel integration. Remove the truncation by dominated convergence in Haar second norm, since the hit subprobability integrated against \(P_{c_j}(\xi)\) has density at most one relative to \(dm(\xi)\). Indeed it gives the law of exits on the event of a hit. Hence the limit has only nonnegative Fourier indices and is bounded. This argument uses one common path in each product. Arbitrary terminal restrictions could invalidate the pole cancellation.

## 6. Gluing the windows without selecting a terminal scale inside the analytic integral

We need windows around the terminal height \(H\), which is generally unbounded across tests. Let \(D\) be analytic in \(H^2(\mathbb D)\) with \(\Re D=H+r_0\) on the circle and real value at zero. This is the Herglotz integral of that boundary function, with \(\|D\|_2\le2\|H+r_0\|_2\). In particular \(|D|\ge H\) almost everywhere. For \(0<\alpha<1/4\), \(n\in\mathbb Z\), let
\[
    W_n(v)=\frac{v}{v+\exp(n)}-\frac{v}{v+\exp(n+1)},\quad
    w_n=W_n(|D|^\alpha),\quad \theta_n=W_n(D^\alpha).
\]
Use the principal power. The \(w_n\) are nonnegative and sum to one, the analytic \(\theta_n\) sum to one, and
\[
      |\theta_n-w_n|\le C\alpha w_n,\qquad
      \sum_{|n-\alpha\log|D||>J} w_n\le C\exp(-J) .                \tag{UP15}
\]
Indeed \(W_n(v)=(\exp(n+1)-\exp(n))v/((v+\exp(n))(v+\exp(n+1)))\). Changing the argument from zero by at most \(\pi\alpha/2\) changes each factor by relative \(O(\alpha)\), uniformly in its magnitude. The tail bound follows by telescoping. All statements hold for the boundary values almost everywhere.

Take \(\alpha=\eta\), \(C_0=\eta^{-3}\), \(J=6\log(1/\eta)\), \(B_0=C_0\exp(J/\alpha)\). For each \(n\) take the deterministic window of all levels in
\[
        \eta^3\exp(n/\alpha)/B_0\ \le r_i\le\
                               4B_0\exp(n/\alpha).
\]
Its length is bounded by a number \(N_\eta\) independent of the test and \(n\). Use the unit mass at zero for an empty window. Set \(K=\sum_n w_n K_{l(n),u(n)}\) and \(\mathcal L=\sum_n\theta_n\mathcal L_{l(n),u(n)}\), with the weights evaluated at \(p(t)\). They have mass one, \(K\) is positive, and
\[
 \operatorname*{ess\,sup}_t\|\mathcal L(t,\cdot)-K(t,\cdot)\|_{\rm TV}
                \le C\eta+C_{N_\eta}e .                         \tag{UP16}
\]
For any bounded Borel \(f\), the function \(\mathcal L f\) is again a bounded analytic boundary multiplier, by the absolute pointwise bound on the series and Haar second norm convergence. Notice that the weights are inserted **after** the history integration of §5.

We claim
\[
   \limsup_{\rm tests}\sup_g
       \int\!\!\int |(M_g^*x)(t)-\Phi(b)\otimes x(t)|^2
                                    K(t,db)\,d\mu(t)\le C\eta .    \tag{UP17}
\]
The constant depends only on the fixed observation bounds. By (UP10) and the fiber isometry we can compare \(\Phi(b)\otimes x\) with \(I_\xi S_\Phi\) on the actual path using the original positive masses of §5 and the weights \(w_n\). The squared cost of this preliminary change is \(O(\eta)+o_\eta(1)\), because all these probabilities sum to one for each path and physical point.

Call the path and \(n\) good if
\[
 H\ge r_0/\eta^3,\qquad H_T^*\le2H,\qquad
 |D|\le C_0H,\qquad |n-\alpha\log|D||\le J .
\]
On the complement the squared comparison cost, after integrating the physical fiber and summing the weights, is in expectation at most
\[
       C\eta^{-2}\big(C_0^{-2}+\exp(-J)\big)+o_\eta(1).
\]
Indeed the pathwise squared bound is \(C\eta^{-2}(H_T^*)^2\) by (UP10) and the fiber norms. One may replace \((H_T^*)^2\) in this bound by \(2H^2\) at an additional expected cost \(o_\eta(1)\) by (UP6). On \(H_T^*>2H\), use \(H\le H_T^*-H\) as well. On \(|D|>C_0H\), integrate \(|D|^2/C_0^2\), and use (UP15) for the last exception.

On a good pair \(\exp(n/\alpha)\) lies in \([H/B_0,B_0H]\). Its window is nonempty with
\[
       \eta^3 H/B_0^2\le r_l\le2\eta^3 H,\qquad r_u>2H .
\]
Indeed the first selected level either is \(r_0\) or is within factor \(1+\eta\) of the lower bound defining the window, and the last is within that factor of the upper bound. Thus \(l\) is hit and \(u\) is missing. Dropping the intervals strictly before \(l\) in \(S_\Phi\) costs \(C\eta^{-1}r_l\le C\eta^2 H\) in fiber norm, by the geometric series. The remaining terms are
\[
         \sum_{i=l}^{u-1}\Phi(c_i)\otimes (V_{i+1}-V_i) .
\]
Replace \(V_i\) by \(q_i x\) in this expression, and \(s_i\) by \(q_i\) in the probabilities of §5. The first replacement has squared mean \(o_\eta(1)\) by (UP13) with \(R=B_0^2/\eta^3\), using the window length bound and \(\sum w_n=1\). The second changes the mean squared comparison with the new expression by \(o_\eta(1)\). Indeed the pointwise squared cost is bounded by \((N_\eta+1)^2 |x|^2\) and total variation of the change is at most \(C_{N_\eta}\sum_{i=l}^u |s_i-q_i|\). Use Cauchy–Schwarz and (UP13). A level appearing in several windows is counted with total weight at most one.

By (UP13) a drop of the bits in this window has vanishing \(|x|^2\) mass after weighting. Without a drop and with \(q_l=0\) the signed sum is exactly the selected value times \(x\), since \(q_u=1\) and the probabilities select the left endpoint of the unique change. With \(q_l=1\) and no drop the signed sum is zero, and the selected value is \(\Phi(0)\). Its squared cost is bounded in weighted mean by \(C\eta^6+o_\eta(1)\), since the fiber integral of \(q_l|x|^2\) is at most \(2r_l^2+2\|q_lx-V_l\|_{\rm fiber}^2\) and we can use (UP13) once more. This proves (UP17), with no bound on the total number of dyadic scales visited.

There is another estimate for this same kernel. Let \(\Pi_b=I-M_{\beta_b(p)} M_{\beta_b(p)}^*\). The reproducing kernel formula in the Wold space gives
\[
   (\Pi_b x)(t)=\frac{1-|b|^2}{1-\bar b\,p(t)}V_b(t),\qquad
   \int\!\!\int |(\Pi_b x)(t)|^2 K(t,db)d\mu(t)=o_\eta(1).         \tag{UP18}
\]
For the estimate the scalar factor has modulus at most two. The dummy mass costs at most \(H_0^2\). The total coefficient of a hit \(i\) in the positive path construction is at most \(1-s_i\), since the weights sum to one. Apply (UP12) and (UP9) as in (UP13). This estimate uses the actual positive kernel, without replacing its selections by unfiltered stops.

## 7. A finite list and polynomial coefficients

Pass to \(\eta\downarrow0\) sufficiently slowly in (UP16)–(UP18), taking the sequence limit first for each \(\eta\). Use integer bounds increasing slowly for the partition hypotheses. Thus all three errors tend to zero. We explain the harmless individual-test reductions in order to get literal algebra coefficients and finitely many possible centers.

First move centers outside a sufficiently large compact subdisk to 0, then round the remaining ones on a sufficiently fine finite net. Push both kernels forward by the same Borel map. This preserves (UP16), mass one, positivity for \(K\) and analyticity for \(\mathcal L\). In (UP17) use the triangle inequality in joint second norm for the change in \(\Phi(b)\otimes x\). The omitted \(|x|^2\)-weighted \(K\)-mass tends to zero for each test and all the disk rows have a common modulus on the compactum by Cauchy. The partitions have such a modulus by their derivative bound. For (UP18) the omitted mass now at 0 costs at most \(H_0^2\). On each compact subdisk \(\Pi_bx(t)\) is continuous in \(b\) almost everywhere with an \(L^2(\mu)\) majorant by the power series of \(V_b\). Thus the rounding costs arbitrarily little by dominated convergence. All these errors can be taken to vanish along the tests.

For these finitely many coefficients convolve both lists in the physical variables with the same product Fejér kernel. The complex list becomes analytic polynomials \(L_j\), the real list becomes continuous probabilities \(\lambda_j\), both sums remain one and (UP16) holds now in the uniform norm on the torus. At each test take the convolution order high enough that
\[
      \int\sum_j |\lambda_j-\lambda_j^{\rm old}|
               \big(|x|^2+|\Pi_{b_j} x|^2\big)\,d\mu
\]
is arbitrarily small. This is possible by bounded approximation in measure and integrability of the fixed finite list. It preserves (UP18). In (UP17) one may couple the two probabilities at each physical point with common mass \(\sum_j\min(\lambda_j,\lambda_j^{\rm old})\), comparing their selected \(\Phi\) values only on the unmatched mass. This proves
\[
 \begin{split}
   &\sup_g\int\sum_j\lambda_j
                  |M_g^*x-\Phi(b_j)\otimes x|^2\,d\mu=o(1),\\
   &\int\sum_j\lambda_j|\Pi_{b_j}x|^2\,d\mu=o(1).
 \end{split}                                                     \tag{UP19}
\]
The first line of (UP4) holds for these lists.

## 8. Transfer to all adjoint translates

For a bounded list \(f=(f_j)_j\) of scalar or Hilbert values write
\(\lambda f=\sum_j\lambda_j f_j\), \(L f=\sum_j L_j f_j\). Their uniform difference is at most \(o(1)\max_j\|f_j\|\), also in arbitrary finite rank. For \(f_j=\Phi(b_j)\), put
\[
      v=\lambda(|f|^2)-|\lambda f|^2,\qquad
      V=L(|f|^2)-(L\bar f)^{\mathsf T}(L f).
\]
Here \(|f|^2\) denotes the list of squared norms, and the second product is bilinear. Thus \(0\le v\le1\), \(V\in A\), and \(\|V-v\|_\infty=o(1)\). The variance identity and (UP19) give
\[
       \|M_g^*x-(Lf)\otimes x\|_2=o(1),\qquad
       \int v |x|^2d\mu=o(1).
\]
In particular \(\|V x\|_2=o(1)\), since \(v^2\le v\). Multiplication by \(V\) on \(\mathcal H\) differs in operator norm from its adjoint by \(o(1)\) by compression. Its adjoint commutes through \(M_h^*\), with identity amplifications. Hence
\[
       \sup_h\|V y_h\|_2=o(1),\qquad \sup_h\int v|y_h|^2d\mu=o(1)
                                                                    \tag{UP20}
\]
by Cauchy–Schwarz. Likewise multiplication by the column \(L f\) differs from the component adjoints of the row \(L\bar f\) by \(o(1)\) in operator norm, since \(L\bar f=\overline{Lf}+o(1)\) uniformly in Euclidean norm. Apply \(M_h^*\) to the preceding vector approximation, commute the adjoints of \(L\bar f\) past it and change back to multiplication. This gives
\[
              \sup_{h,g}\|M_g^* y_h-(L f)\otimes y_h\|_2=o(1).
                                                                    \tag{UP21}
\]
Together with (UP20) and the variance formula this proves (UP4).

For (UP3) apply \((u_\ell)\mapsto\sum_\ell M_{h_\ell}^*u_\ell\) to the approximation on \(x\). This is a contraction by adjunction of the multiplier column \(h\). Commute the component adjoints of \(L\bar f\) through, and replace them by multiplication using the compressed **row** error on \((M_{h_\ell}^*x)_\ell\). Its operator norm is at most the same uniform Euclidean error. This gives (UP3) with \(L f\) in place of the selected conjugate row, before the selection below.

## 9. One physical selection

We use atomlessness and a compactness fact only for a **fixed individual test**. The scalar densities
\[
         \mathcal B=\{\,|y_h|^2:\ h\text{ as in §1}\,\}
\]
are totally bounded in \(L^1(\mu)\), even with output lengths unbounded. Indeed \(y_h=P_{\mathcal H}(h^*x)\) in the physical space. Approximate \(\rho x\) in \(L^2(dm_2)\) by an \(E\)-valued trigonometric polynomial \(P\). The change on using \(P_{\mathcal H}(h^*P/\rho)\) is uniformly small in \(L^2(\mu)\), by the lower bound on \(\rho\) for this test. When pairing against analytic polynomials the density cancels. The nonnegative quadrant of Fourier indices of \(h^*P\) is confined to a fixed finite rectangle since \(h^*\) has only nonpositive indices in each variable. Thus each component of the new vector lies in the same finite-dimensional span of \(P_{\mathcal H}(z^k w^l/\rho)\) for indices in that rectangle. With a fixed orthonormal basis of this span, its squared pointwise norm is a linear combination of finitely many products of basis functions and their conjugates with bounded coefficients by Cauchy–Schwarz, independent of output rank. These products are in \(L^1(\mu)\), and the change of the squared norm is uniformly small there. This proves total boundedness.

There is a Borel partition \(D_j\) with
\[
 \begin{split}
    &\sup_{h,\ \max\|f_j\|\le1}
     \left|\int\sum_j(\mathbf1_{D_j}-\lambda_j)
                   |f_j-\lambda f|^2 |y_h|^2d\mu\right|=o(1),\\
    &\left|\int\sum_j(\mathbf1_{D_j}-\lambda_j)
                               |\Pi_{b_j}x|^2 d\mu\right|=o(1).
 \end{split}                                                       \tag{UP22}
\]
In fact at each test one can attain arbitrary positive accuracy. The functions \(|f_j-\lambda f|^2\) are uniformly bounded in a fixed finite-dimensional span of \(1,\lambda_k,\lambda_k\lambda_l\), by expansion into scalar Gram entries bounded by one. Their products with \(\mathcal B\) therefore form a totally bounded set in \(L^1(\mu)\). Include the finitely many functions \(|\Pi_{b_j}x|^2\) as well. Approximate a finite net of all these functions by simple functions on one common finite partition. On each atom \(D\), split it measurably in masses \(\int_D\lambda_j d\mu\), possible since \(\mu\) is atomless. This integrates every simple approximant exactly in the difference for each \(j\). Choose the approximation errors after the number of centers is fixed, to make their sum as small as required. Null sets may be changed to give a Borel partition.

Set \(b_*=b_j\) on \(D_j\). By (UP20) and (UP22),
\[
             \sup_{h,g}\int|\Phi(b_*)-L f|^2 |y_h|^2d\mu=o(1).
\]
Use (UP21) to prove (UP2) and its partition version. For (UP3) the last replacement follows by Cauchy–Schwarz pointwise, using the translates \((M_{h_\ell}^*x)_\ell\) given by the row with entries \(h_\ell I_E\). Disk \(H^\infty\) rows now follow by radial dilation in each test with all other data fixed. The maps and kernel are unchanged. Interior values converge at each of the finitely many centers, and the boundary multipliers and their physical adjoints converge on every fixed vector by bounded convergence and absolute continuity over the \(p\)-circle. Thus the suprema obey the same bounds. The same argument with bidisk dilations and absolute continuity relative to product Haar allows bounded holomorphic matrix contractions for \(h\) in (UP2)–(UP4), first taking each fixed finite matrix.

For the partition observations one also has
\[
       \sup_{h,\chi}\int(1-|\chi(b_*)|^2)|y_h|^2d\mu=o(1).
\]
Indeed \(\|M_F^*y_h\|\le\|M_F^*x\|\) by adjoint commutation. Apply R326 (WP6) to the whole array \(y_h\) and the same row \(B\), which is chosen independently of the singular vector, then use (UP2) for the partition. One may round to the coordinate of largest weight in this mean, since the squared distance to that coordinate vector is at most \(2(1-\max_j\chi_j)\le2(1-|\chi|^2)\). We do not change the point on ties.

Finally by (UP19) and the second part of (UP22) we have \(\int\sum_j\mathbf1_{D_j}|\Pi_{b_j}x|^2d\mu=o(1)\). On the torus,
\[
    M_{\beta_{b_j}(p)}^* x=\overline{\beta_{b_j}(p)}(x-\Pi_{b_j}x)
\]
since multiplication by this inner function is an isometry. This proves (UP5), including its asserted discrepancy for adaptive evaluation. The same discrepancy holds in the randomized kernel mean by (UP19).

## 10. Scope and next test

The probabilities in (UP4) have total mass one, and taking a different bounded scalar datum at every center still gives an analytic combination via \(L\) with norm at most \(1+o(1)\). The variance argument transferred an evaluation formula only for the specified observations. For instance, (UP5) prevents using the disk estimate after choosing a different disk contraction at each center, even a single Blaschke factor vanishing at that center. The choice of map in (UP2) can depend on \(x\). A finite list may be stacked, with the resulting errors controlled in the sum of squares under (UP1).

For \(z\) and \(w\) separately take the two kernels for the same \(x\). A next test is to control a bidisk row via their product using only changes in one coordinate with the observation allowed to depend on the **other** center. This is different from the failed same-center choice in (UP5). A uniform formula \(M_F^*x\simeq\overline{F(b_*^z,b_*^w)}\otimes x\) for all parents and normalized singular tests would already contradict the closed-bidisk gap. We do not have the required estimates on such dependent observations. Strictness and the unrestricted quadratic approximation problem remain open.
