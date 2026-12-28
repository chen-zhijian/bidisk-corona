# R326. Physical partitions for arbitrary singular vectors

27 December 2026, endpoint. Conditional working proof. The physical label in this argument is allowed to depend on the requested observations. There is no hypothesis on the marginals or on conditional norms of the error. One input is a lower-moment comparison at the centers. Another is that on a long path one can discard all but the last few intervals **in the norm of the transformed martingale**, before making pointwise comparisons.

## 1. Results

Work under \(s=S_z(m,\delta)\le1\), with \(F\in A^{1\times m},\ A=A(\mathbb D^2)\), \(\delta\le |F|\le1\) on the closed bidisk. Let \(\mu\) be any probability with density bounded above and below by positive constants against normalized product Haar, without uniform bounds. Put \(\mathcal H=\overline A^{L^2(\mu)}\). Let \(p=z,w\) or \(zw\). Use the pure shift, \(W=\mathcal H\ominus p\mathcal H\), and the notation \(x\leftrightarrow X\in H^2(W)\), \(M_g\leftrightarrow A_g\) of [R002 (P1)–(P10)](2026-12-26-physical-projections.md). We allow an extra finite Hilbert space in \(x\), with identities on this space understood. On any sequences with
\[
               \|x\|\le1,\qquad \|h\|=\|M_F^*x\|\to0              \tag{WP1}
\]
the conclusions below hold uniformly as indicated. Nonvanishing vectors in (WP1) would imply failure. Write \(M_g^*x\) for the array of component adjoints of an algebra row \(g\) on \(x\). Use Hilbert norms on arrays throughout, except for explicit absolute sums.

Let \(a\) be a disk algebra row of norm at most one, with arbitrary moving length. There is a measurable disk point \(b=b(\zeta,\omega)\) such that
\[
             \|M_{a(p)}^*x-\overline{a(b)}\otimes x\|_2=o(1).
                                                                    \tag{WP2}
\]
As always the disk point can be chosen for any fixed finite list by stacking. More is true.

Take a finite smooth partition \(\chi=(\chi_j)\) of the disk into nonnegative weights summing to one, constant as a vector on some collar of the unit circle. The collar and the number of labels may vary. Assume that outside \(E\) this is a single coordinate vector, that \(E\) is contained in a union of Whitney boxes with packing constant \(C\) as in [098 (11)](../../output/pdf/bidisk-corona-2026-12-24/notes/098-the-slice-endpoint-and-constant-disk-limits.tex), and
\[
     \sum_j|\nabla\chi_j|\le C/d,\qquad
     \sum_j|\nabla^2\chi_j|\le C/d^2,\qquad d(t)=1-|t| .
\]
With uniform constants there are algebra functions \(B_j\), fixed by the data \(F,p,\chi\) before choosing the singular vectors, satisfying
\[
 \sum B_j=1,\qquad \sup\sum|B_j|\le C',\qquad
 Y_j\leftrightarrow M_{B_j}^*x,\quad
 \sum_j\left(\|Y_j(0)\|^2+
      \int\ell\|Y_j'-\chi_j X'\|^2\,dA_0\right)=o(1),
 \quad \ell=\log(1/|t|^2),\quad dA_0=dx_1\,dx_2/\pi .             \tag{WP3}
\]
In addition, \(b\) in (WP2) and a physical label \(J\) can be chosen together so that
\[
  \|(M_{B_j}^*x)_j-e_J\otimes x\|_2=o(1),\qquad
                        \chi_J(b)>1/2 .                          \tag{WP4}
\]
The second requirement can be imposed everywhere. The collar contains at least one available label. These assertions are for arbitrary changes of rank and degree, at fixed packing and derivative constants. One label and point work on a whole singular array with the **sum** of the squared errors tending to zero. This includes an array of observations of \(x\) by adjoint multipliers with **uniformly bounded stacked action**, also after amplification by the identity on the parent row space, by adding those observations to \(x\) and rescaling. For growing arrays, separate norm bounds on each operator would not suffice.

For example the rounded partitions in [R290 (RP2)–(RP6)](2026-12-27-r290-rounding-a-disk-partition-with-carleson-packing.md) have the derivative estimates, the second by another differentiation of the smoothing kernel in (RP6). Their exceptional disks meet a packed family of Whitney boxes since each meets boundedly many boxes of comparable depth and (RP3) holds. For a countable partition one may first restrict to a compact subdisk, making a radial transition in the next octave to one extra dummy label which is then used on the collar. Only finitely many old labels occur there. The transition adds bounded packing. For any given finite array one can choose the subdisk so that the integral of \(\ell\|X'\|^2\) outside it is arbitrarily small. By (WP3)–(WP4) the dummy label then has negligible squared mass. This truncation is used only when the partition itself is to be chosen for the array.

## 2. Algebra lifts and the derivative formula

Use \(Q_t=F G_t\) with \(1-Q_t\in(p-t)A\) and a fixed uniform bound for \(G_t\) from R002 (P2). Only fixed slack is needed in this section. Choose these columns smoothly on a neighborhood of the compact support of \(\bar\partial\chi\). Locally vary the Blaschke factor in the residual and correct by a fixed algebra inverse as in (P2), then use a smooth partition of unity. For each individual test the quotients by \(p-t\) are uniformly bounded there. For instance division on the torus costs at most the reciprocal distance of the parameter compactum to the circle.

Take the disk solution operator in [R281 (LE4)](2026-12-27-r281-iterating-the-scalar-level-extension.md), now with normalized area in the integral and kernel rescaled accordingly. Put
\[
 v_j(u)=\int K(u,t)G_t\,\bar\partial\chi_j(t)\,dA_0(t)\in A^m,
 \qquad
 B_j(\mathbf z)=\chi_j(p(\mathbf z))-F(\mathbf z)v_j(p(\mathbf z))(\mathbf z).
\]
Indeed \(\sum|\bar\partial\chi_j|\) is an admissible density by packing, so \(\sup_u\sum\|v_j(u)\|_A\le C'\), \(\sum v_j=0\), and \(\bar\partial v_j=G_u\bar\partial\chi_j\). The solutions are smooth inside, continuous up to the boundary for these individual compactly supported data. Equivalently use the Jones kernel with density supported in the indicated compact set, whose exponential factors then extend across the circle in the first variable.

For precision about the shift symbol, put \(\mathcal B_j(u)=\chi_j(u)-Fv_j(u)\) as an \(A\)-valued function. It has \(\bar\partial\mathcal B_j(u)=(1-Q_u)\bar\partial\chi_j(u)\). Subtract its ordinary Cauchy potential with kernel \(1/(u-t)\) and area \(dA_0(t)\) to leave a holomorphic \(A\)-valued function continuous on the closed disk. Diagonal substitution \(u=p\) in the holomorphic remainder gives an algebra function with symbol at \(b\) equal to evaluation of its shift symbol there after setting \(u=b\), by polynomial approximation in \(u\). In the potential the diagonal gives the integral of \((1-Q_t)/(p-t)\) against \(\bar\partial\chi_j\), an algebra function by cancellation. At symbol point \(b\) it has the same substitution property by \(A_p(b)=bI\), ignoring \(t=b\) of area zero. Consequently
\[
   A_{B_j}(b)=\chi_j(b)I-A_F(b)V_j(b),\qquad
   V_j(b)=A_{v_j(b)}(b),\qquad
   \bar\partial V_j(b)=A_{G_b}(b)\bar\partial\chi_j(b).
\]
This proves the first two bounds of (WP3), with no differentiability charge for the moving family \(G_b\).

Write \(H_j=\mathbb E_b[X^* A_{B_j}]\) for Poisson extension from the circle and \(L=X^* A_F-h^*\) for the analytic function defined by this boundary formula. Put
\[
          D_j=\chi_j X^*-L V_j-H_j,\qquad
          R=X^* A_F-L .
\]
Both \((D_j)_j\) and \(R\) have nontangential maximal functions of second norm \(o(1)\). For \(R\) use (P7) with \(F\), and the maximal estimate for \(h\). For \(D\) use (P7) on the whole scaled row \(B\) and add \(R V_j\). The array estimates follow directly by summing (P7) in the auxiliary space or by the same Hölder bound with its Hilbert norm. With \(Y_j\) as in (WP3),
\[
       \bar\partial D_j=\chi_j X'^*-Y_j'^*+T_j,\qquad
       T_j=(\bar\partial\chi_j) R A_{G_b}(b) .                   \tag{WP5}
\]
Here \(H_j\) has anti-analytic part \(Y_j^*\), up to allocation of the constant. We used \(A_F(b)A_{G_b}(b)=I\). At zero \(H_j(0)=Y_j(0)^*\), so the constant estimate follows from (P7) and \(X(0)=o(1)\) in (P3).

Use Green as in R002 (P8)–(P9) on radius \(r<1\), with weight \(\ell_r=\log(r^2/|b|^2)\). In the term with \(\partial\bar\partial D\) the contribution \((\partial\chi)X'^*\) paired with \(D\) has absolute weighted integral \(o(1)\) by Cauchy–Schwarz, Green for \(X\) and the Carleson estimate for \(\ell(\sum|\nabla\chi_j|)^2dA_0\). The latter follows from packing near the boundary and integrability in the core. For \(\partial T\) integrate by parts using \(\ell_r=0\) on the outer circle. The inner boundary tends to zero since \(a|\log a|\to0\) as the inner radius \(a\downarrow0\). With \(\sigma=\sum|\nabla\chi_j|\), the two resulting terms are bounded by
\[
 C\left(\int\ell\sigma^2\|R\|^2dA_0\right)^{1/2}
       \left(\int_{|b|<r}\ell_r\|\nabla D\|^2dA_0\right)^{1/2}
 + C\int \frac{\sigma}{|b|}\|R\|\|D\|\,dA_0 .
\]
The first coefficient is \(o(1)\), the last term \(o(1)\) by the maximal bounds and the Carleson estimate for \(\sigma\,dA_0/|b|\). For these embeddings use tents over the level sets of the maximal function. The circular second means of \(D\) are \(o(1)\) uniformly. Green and absorption therefore give \(\int\ell\|\nabla D\|^2dA_0=o(1)\) by increasing \(r\) to one. The \(T\) term in (WP5) has vanishing weighted second norm. This proves (WP3). In particular
\[
             \sum_j\|M_{B_j}^*x\|^2=\|x\|^2+o(1)                \tag{WP6}
\]
by 098 (12), since \(\sum\chi_j^2=1\) off the packed set. The same packing estimate on arrays follows by normalization on components with \(\|h_i\|\le\sqrt{\|h\|}\|x_i\|\), since the remaining components carry total squared mass at most \(\|h\|\) if \(\|h\|>0\). The zero-error case is immediate by individual invertibility. The same normalization applies to R002 (P9) for disk rows.

## 3. A summable comparison at stopped centers

Here the filters \(Q_b=F G_b\) are chosen afresh and have distance at most \(\eta\) from the real interval \([0,1]\) everywhere, \(Q_b=1\) modulo \((p-b)A\), \(\|G_b\|\le K_\eta\). This follows from (P2) by polynomial compression as in [P01 (16)](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex), applied to \(1-Q_b\) and fixing the two endpoints, with initial slack sufficiently small. Take \(\eta\to0\) so slowly that \(K_\eta\|h\|\to0\). Choices can be Borel by the local correction above. Let \(\widetilde v\) denote the physical wandering function for \(v\in W\), with auxiliary spaces allowed. The fiber isometry of R002 §2 says that conditionally at \(p=\xi\), with the fiber measure **including** the marginal density relative to \(dm(\xi)\), the map \(v\mapsto\widetilde v\) is an isometry and takes \(X(\xi)\) to \(x\). This holds simultaneously on a countable dense set and extends by continuity. Multiplication by \(Q_b\) on this fiber restricts on that subspace to \(A_{Q_b}(\xi)\). Indeed apply Wold intertwining to constant vectors and the fiber isometry. Interpret the assertions for each fixed \(b\) almost everywhere in \(\xi\), which suffices under a subsequent Poisson law. In particular, writing \(B=A_{Q_b}\),
\[
 \|B-B^*\|\le2\eta\ \text{a.e.},\qquad
 \int P_b(p)|1-Q_b|^2|\widetilde v|^2d\mu\le C\eta\|v\|^2 .
\]
The latter follows from \(|1-Q_b|^2\le\Re(1-Q_b)+C\eta\) and \(B(b)=I\).

Put \(q=3/2\), \(u_b(f)=(\mathbb E_b\|f\|^q)^{1/q}\) on angular boundary functions, \(d_b=\|X(b)\|\) in this section. Then
\[
 \left(\mathbb E_b\|B X-X(b)\|^q\right)^{1/q}
             \le C\big(\eta u_b(X)+K_\eta u_b(h)\big)=:e_b.     \tag{WP7}
\]
Indeed \(B^*X=(L A_{G_b})^*+A_{G_b}^*h\) on the circle. Recenter at \(b\) by an automorphism. The positive nonconstant Riesz projection annihilates the first term on the right, and on \(BX\) gives \(BX-X(b)\) in the recentered variables. Use its \(L^q\) bound and the preceding estimate for \(B-B^*\). The Hilbert version with absolute constant follows from the scalar Riesz inequality by random signs and the Khintchine inequalities on finite-dimensional truncations, then approximation.

Write \(V_b=\widetilde{X(b)}\). For every \(0<\alpha<1/4\) choose a measurable bit \(c_b\) minimizing \(|V_b-c_b x|\) pointwise. We have
\[
 \int P_b(p)|V_b-c_b x|^2d\mu
    \le C\big(\alpha^{-2}\eta d_b^2+
          \alpha^2 d_b^2+ d_b^{2-q} e_b^q\big).                \tag{WP8}
\]
To see this, on \(|1-Q_b|>\alpha\) use bit zero and the wandering estimate. On its complement use bit one, where
\(|V_b-x|\le 2|Q_b x-V_b|+2\alpha |V_b|\).
The zero bit is still available. At fixed \(\xi\), the integral of the minimum squared error on this complement is at most both \(d_b^2\) and \(C\|B(\xi)X(\xi)-X(b)\|^2+C\alpha^2 d_b^2\) using the fiber norm. Use \(\min(d_b^2,t^2)\le d_b^{2-q}t^q\) and integrate. This avoids summing the conditional second moments of \(x\) along a path.

Let \(Z_s\) be planar Brownian motion from zero until exit \(T\). With Haar exit \(\xi\), sample the physical pair on its fiber at \(p=\xi\) using the preceding fiber measure. Thus expectations of physical quantities include the marginal density, and the law of the path alone for unweighted estimates is ordinary Brownian motion. Use \(\mathbb E\) for ordinary path means and \(\mathbb E_{\rm ph}\) when the physical sampling is included. In particular, for any path-dependent \(W\)-vector \(v\), \(\mathbb E_{\rm ph}|\widetilde v|^2=\mathbb E\|v\|^2\), also with any path restriction. Measurable realizations follow from finite sums and the isometry.

Suppose
\[
       0=S_0<S_1<\cdots<S_{N-1}<S_N=T
\]
are successive stops, with \(N\) random, and at **every** stopping time before exit the conditional expected number of remaining interior stops, including a possible present one, is bounded by \(D_0\). Write \(b_j=Z_{S_j}\). For a continuous Hilbert martingale \(M_s\) closed by its square-integrable terminal value,
\[
 \mathbb E\sum_{j<N}\|M_{S_j}\|^2\le 4D_0\,\mathbb E\|M_T\|^2,\qquad
 \mathbb E\sum_{j<N}u_{b_j}(f)^2\le C D_0\|f\|_2^2 .             \tag{WP9}
\]
Indeed stop on first reaching each height, use the conditional count bound, and integrate layers using Doob's inequality. For the second inequality use the Poisson martingale with terminal value \(\|f(\xi)\|^q\), and Doob with exponent \(2/q>1\). This applies to limits at exit by the usual stopped Hardy martingale representation.

Taking \(V_j=V_{b_j}\), \(c_j=c_{b_j}\) for \(j<N\), set \(V_N=x,c_N=1\). By the strong Markov property, (WP8), (WP9), Hölder on the sum and then \(\alpha\downarrow0\),
\[
     \mathbb E_{\rm ph}\sum_{j=0}^{N}|V_j-c_j x|^2=o(1),\qquad
     \mathbb E_{\rm ph}\sum_{j=0}^N c_j|x|^2=O_{D_0}(1).        \tag{WP10}
\]
The bits need not be functions of the path alone. They have negligible drops, since
\[
 \mathbb E_{\rm ph}\sum_{j<N}
        \langle V_j,V_j-V_{j+1}\rangle
    =\mathbb E\sum_{j<N}
        \langle X(b_j),X(b_j)-X(b_{j+1})\rangle=0 .
\]
For the martingale sum use optional sampling on each \(\{S_j<T\}\), with stops extended by \(T\), and (WP9) for absolute integrability. Replace the \(V\)'s by \(c x\) using (WP10) and Cauchy–Schwarz. Hence
\[
   \mathbb E_{\rm ph}\big[|x|^2(c_0+\sum_{j<N}c_j(1-c_{j+1}))\big]
                       =o(1),                                   \tag{WP11}
\]
where \(X(0)=o(1)\) was also used.

## 4. The last intervals and a physical choice

Take \(\Phi=(\overline a,\chi)\) and let \(\mathcal Y\) be the Wold representative of the corresponding adjoint array in (WP2)–(WP3). By R002 (P9) and (WP3),
\[
 \|\mathcal Y(0)\|^2+\int\ell\|\mathcal Y'-\Phi\otimes X'\|^2dA_0=o(1).
\]
For fixed \(\epsilon>0\), starting at zero take a new stop whenever \(\Phi\) first moves by \(\epsilon\) from its last stopped value. Terminate at exit. Continuity gives finite counts almost surely. The conditional count bound in §3 holds with \(D_0=C(1+\epsilon^{-2})\). Here are details for this uniform assertion.

For the analytic part the conditional expected sum of squared increments from any starting point is at most one by martingale orthogonality. For \(\chi\) use Itô's formula for \(|\chi-\chi(b_j)|^2\) on each successive interval. Its Laplacian in absolute value is bounded by \(C\mathbf1_{\mathcal E}d^{-2}\), where \(\mathcal E\) denotes the packed union of boxes, enlarged if needed by neighbors. The conditional expected integral of this density along a path from any \(u\) to exit is uniformly bounded. Indeed by the disk Green formula integrate against \(C\log(1/|\phi_u(t)|^2)dA_0(t)\), with \(\phi_u(t)=(t-u)/(1-\bar u t)\). On \(|\phi_u|\le1/2\) change variables and use comparability of depths. Else use
\(\log(1/|\phi_u|^2)\le C(1-|u|^2)d(t)/|1-\bar u t|^2\) and the Carleson bound on \(\mathbf1_{\mathcal E}dA_0/d\), summing geometric rings as in R290 (RP7). These estimates apply first to a bounded number of stops and then by increasing that bound. Starting at any intervening stopping time, charge the first unfinished interval by one stop and apply the estimates to the remaining ones. This proves the count bound.

Consider the Hilbert martingale
\[
     M_s=\int_0^s \Phi(b_{j(v)})\otimes dX(Z_v),\qquad
                         S_{j(v)}< v\le S_{j(v)+1}.
\]
It has uniformly bounded second norm. By the isometry for stochastic integrals and Green for the disk from zero,
\[
 \|\mathcal Y(\xi)-M_T\|_{L^2(\text{path})}\le \epsilon+o(1).
\]
In fact integrating \(D(Z_s)dZ_s\) up to exit has squared norm \(\int\ell\|D\|^2dA_0\) for a square-integrable integrand of this form, by the Brownian occupation formula with the two real coordinates. Use the derivative comparison for \(D=\mathcal Y'-\Phi\otimes X'\), then the oscillation bound on each interval against \(dX\). The Hardy martingale identities follow by radial exhaustion and second-norm convergence.

One cannot add the absolute errors of (WP10) over every earlier interval. Instead let \(J_0=(N-k)_+\) for a fixed integer \(k\ge1\). By conditioning at the individual \(S_j\), (WP9) gives
\[
 \mathbb E\|M_{S_{J_0}}\|^2\le
   \sum_{j\ge1}\mathbb E[\mathbf1_{\{j<N\}}\|M_{S_j}\|^2
                        \Pr(N-j\ge k\mid\mathcal F_{S_j})]
           \le C D_0^2/k .                                      \tag{WP12}
\]
Here \(M_0=0\), and \(N-j\) on the indicated event counts interior stops including the present one. No stopping property of \(S_{J_0}\) is used. On the remaining at most \(k\) intervals, pass to the physical realization and replace
\[
   \sum_{J_0\le j<N}\Phi(b_j)\otimes(V_{j+1}-V_j)
     \quad\text{by}\quad
   \sum_{J_0\le j<N}\Phi(b_j)\otimes(c_{j+1}-c_j)x .
\]
The second-norm cost is \(o_{\epsilon,k}(1)\) by (WP10). Except on a set of vanishing \(|x|^2\)-mass by (WP11), the full sequence of bits has exactly one upward jump and no drops. For fixed \(k\) the last sum has magnitude at most \(C k|x|\) on the exceptional set. If the unique jump occurred before the retained intervals, then at least \(k\) bits were one, which costs at most \(C_{D_0}/k\) in \(|x|^2\)-mass by (WP10). We conclude, first increasing \(k\) and then decreasing \(\epsilon\) after sequence limits, that
\[
 \int\inf_{b\in\mathbb D}
       |\widetilde{\mathcal Y(\xi)}-\Phi(b)\otimes x|^2d\mu=o(1).
                                                                    \tag{WP13}
\]
Indeed every retained jump uses an interior starting point. Where there is no retained jump one may use the origin and the stated exceptional estimates. The infimum on the left is physical, so the auxiliary path can be integrated out.

Select \(b\) within vanishing additive error in the integrand using a countable dense subset. This gives (WP2). From (WP6) and (WP13), \(\int(1-\|\chi(b)\|^2)|x|^2d\mu=o(1)\). The largest weight dominates the sum of squares. Choose the first largest label and on the exceptional set where its weight is at most \(1/2\) change to a collar point and label. This gives (WP4), since the squared distance of a probability vector to a largest coordinate vector is at most twice one minus twice its largest weight.

## 5. Scope

The construction gives a physical point for prescribed moving data. It does not interchange the choice of \(b\) with the supremum over all moving symbols. The stopping rule changes with the symbols. In particular it is compatible with the counterexamples for coarse ties in [R322 (JSP10)–(JSP17)](2026-12-27-r322-joint-projections-at-stopped-labels.md). Nor does a small second-norm error on \(x\) alone control its product with an arbitrary analytic vector in a second-norm ball. To use the physical comparisons simultaneously on further adjoint translates, include them in (WP1) before the choice of the bits. A next test is to iterate (WP3)–(WP4) with different partitions on different branches, taking care that earlier data can still be read on the last physical array. Strictness and unrestricted quadratic approximation remain open.
