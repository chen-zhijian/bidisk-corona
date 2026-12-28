# R332. Product kernels for bounded words and all adjoint translates

27 December 2026, endpoint. Conditional working proof combining [R327](2026-12-27-r327-one-physical-pair-for-all-bounded-words.md) with [R328](2026-12-27-r328-one-physical-point-before-all-disk-tests.md). The two kernels are constructed together. We do not claim that arbitrary kernels satisfying the one-variable estimates of R328 can be paired this way.

## 1. Statement

Assume \(s=S_z(m,\delta)\le1\). Use \(A=A(\mathbb D^2)\), \(\delta\le|F|\le1\) on the closed bidisk for \(F\in A^{1\times m}\) with fixed \(m,\delta\). The probability \(d\mu=\rho\,dm_2\) has \(\rho,\rho^{-1}\) essentially bounded individually. In \(\mathcal H=\overline A^{L^2(\mu)}\) take an array \(x\in\mathcal H\otimes E\) with \(\|x\|\le1\) and \(\|M_F^*x\|\to0\). Write \(u=(\zeta,\omega)\in\mathbb T^2\). As in R328 use \(y_h=M_h^*x\) for any algebra matrix contraction \(h:\mathcal D\to E\), including \(h=I\). All auxiliary Hilbert dimensions are finite and may vary. For a scalar row \(g\), \(T_g\) denotes the column of its component adjoints.

Use the following observations \((g,\Phi)\), with \(\|\Phi\|_\infty\le1\).

1. For any fixed \(d\) take all words \(g\in\mathcal W_d\) of R327 (APM1) and \(\Phi=\bar g\). Thus \(g=A_l(p_l)\cdots A_1(p_1)v\) with \(l\le d\), \(|v|\le1\), arbitrary disk matrix contractions and arbitrary moving monomials \(p_i=z^{a_i}w^{b_i}\), \(a_i,b_i\ge0\) integral, \(a_i+b_i>0\). First take disk algebra matrices.
2. Also allow \(p=z,w,zw\), and \(g=B,\ \Phi=\chi\circ p\) for the algebra row \(B\) and smooth disk probability partition \(\chi\) of [R326 (WP3)](2026-12-27-r326-physical-partitions-for-arbitrary-singular-vectors.md). Use fixed derivative and packing bounds, with varying collar and number of labels. In particular \(\|B\|_\infty\) has a fixed bound. This inclusion gives the one-coordinate partition tests of R328 as well.

There are finite lists \(c_i,d_j\in\mathbb D\) and probability weights \(\lambda_i(u),\gamma_j(u)\) with algebra approximations \(L_i,H_j\) satisfying
\[
 \sum_i L_i=\sum_j H_j=1,\qquad
 \sup_{u\in\mathbb T^2}\left(\sum_i|\lambda_i-L_i|
                    +\sum_j|\gamma_j-H_j|\right)=o(1).            \tag{PK1}
\]
They are chosen before all the observations and translates, so that for every fixed set of bounds above
\[
 \boxed{\quad
  \sup_{h,g}\int\sum_{i,j}\lambda_i\gamma_j
     |T_g y_h-\Phi(c_i,d_j)\otimes y_h|^2d\mu=o(1).
 \quad}                                                        \tag{PK2}
\]
In particular if \((c,d),(c',d')\) are independent given \(u\) from this product, then
\[
  \sup_{h,g}\int |y_h|^2\,
    \mathbb E_u|\Phi(c,d)-\Phi(c',d')|^2\,d\mu=o(1).               \tag{PK3}
\]
The estimate holds also on changing only one of the two centers.

There is a **single radial pair** \(P_*(u)=(\zeta e^{-r_*},\omega e^{-t_*})\) with Borel \(0<r_*,t_*\le1\), of finite range in the two depths at each test, such that
\[
      \sup_{h,g}\|T_g y_h-\Phi(P_*)\otimes y_h\|_2=o(1).
                                                                    \tag{PK4}
\]
In the word case we also have, uniformly over scalar algebra rows \(a\) of norm at most one and the same length as \(g\),
\[
   \left\|M_{\sum_j a_jg_j}^*x-
             \sum_j\overline{g_j(P_*)}M_{a_j}^*x\right\|_2=o(1).
                                                                    \tag{PK5}
\]
All the analytic contractions here can also use bounded holomorphic data with the same bounds, leaving the R326 lifts as given. Supremums are outside the integral. In particular (PK3) makes no pointwise supremum assertion. The labels depend on the initial \(x\).

The proof first constructs the product for \(x\) alone. We need both upper and lower bounds on the radial depths from R327. An additional sampling argument gives the upper bounds for two **independently** chosen lists. The lower bound for their union persists at the crossed depths. Analytic realizations of the discrete choices then allow transfer to every \(y_h\).

## 2. Realizing an individual node by probabilities

A finite probability list \(m_j\) on the physical torus will be used together with \(l_j\in A,\ \sum l_j=1\). Its uniform error is \(\sup_u\sum|m_j-l_j|\). All the realizations in this section have vanishing uniform error. We always sum absolute values here, regardless of the number of outputs.

Take the moving monomial \(p\) and the node operators \(D_0=I-E_p,\ (D_j)_{j\ne0}\) of R327 (APM3)–(APM4), where \(U=M_p,\ T=U^*,\ E_p=UT\). Take an incoming singular array \(v\) of norm at most one. Let \(J(u)\) be any physical label with
\[
                  \|(D_jv)_j-e_J\otimes v\|_2=o(1).
\]
We claim there is a realization as above with
\[
                     \int(1-m_J)|v|^2d\mu=o(1).                 \tag{PK6}
\]
We need a construction uniform even when the powers in \(p\) vary.

First, for any such \(p,v\) there is \(R_p\in p A\) and \(s_p=\operatorname{clip}_{[0,1]}\Re R_p\) such that
\[
        \|R_p-s_p\|_\infty=o(1),\qquad
                       \|s_p v-E_p v\|_2=o(1).                  \tag{PK7}
\]
Indeed use R327 (APM5) at zero, \(pQ=FG,\ 1-Q\in p A\), with \(Q\) uniformly within \(\alpha\) of \([0,1]\). That input follows from [R231 (MDA7)](2026-12-26-moving-monomial-actions-and-delayed-slices.md) by polynomial compression. Put \(R_p=1-Q\). By R327 §2.1 \(w=U E_pv\) is singular, so
\[
                 M_Q^*E_pv=M_{pQ}^*w=M_G^*M_F^*w=o(1)
\]
in norm, taking \(\alpha\to0\) sufficiently slowly. On \((I-E_p)v\) the adjoint of \(R_p\) vanishes exactly. Multiplication by \(R_p\) is within \(2\alpha\) of its adjoint by compression, proving (PK7). This argument gives actual divisibility by the full monomial. There is no undelayed division of \(Q\) by \(F\).

Now write \(v_+=E_pv\). For the smooth partition \(\psi\) defining the node, the active operators admit probability weights \(m_j^+\), \(j\ne0\), with analytic approximations as above and
\[
          \|(m_j^+v_+-D_jv)_{j\ne0}\|_2=o(1).                  \tag{PK8}
\]
Here are the details of applying R328 to this moving shift.

* The pure shift, fiber isometry, small fixed initial slots, maximal (P7) and packing estimate on \(v_+\) apply by R327 §§2.1 and 2.3. In particular \(v_+=Tw\) with a singular preimage. The proof of [R039](2026-12-26-directional-energy.md) uses the disk-row instance of that maximal bound, compact convergence to zero, and packed-box smallness. These also hold in this model. Hence [R040 (NE2)](2026-12-26-normalized-energy.md) and R328 (UP6) hold for the Wold function of \(v_+\). Equivalently, apply R039–R040 to components and sum by the normalization argument of R327 §2.1 with the **preimage** errors. The squared norm-gradient is bounded by the sum of the component squared norm-gradients.
* The observation derivative comparison R328 (UP7) is exactly R327 (APM4) with \(Y\) corresponding to \((D_jv)_{j\ne0}\) and \(\Phi=\psi\). R328 (UP8) is a disk estimate for the partition alone. For the recentered lower-moment comparison in R328 §4, use (APM5) at each center and the boundary identity \(X^* A_Q=Z^*A_F A_G\) of R327 §2.3 for \(v_+\leftrightarrow X,\ w\leftrightarrow Z\). The error is controlled with \(M_F^*w\) as there. Borel choices are obtained by the local corrections of R327 §2.2.
* R328 §§3–7 now give a finite probability kernel on disk points with analytic approximations in full variation, and first line of (UP19) with output \((D_jv)_{j\ne0}\) and target \(\psi\otimes v_+\). In the pole cancellation only \(1-Q_q\in(p-q)A\) is needed. The estimates do not use a multiplier formula for the output beyond the derivative comparison. Average the coordinates of \(\psi\) against the kernel to obtain \(m^+\), and use the same averages on the analytic approximants. Positivity and unit sum of \(\psi\) preserve the full variation bound. Jensen proves (PK8).

Set \(m_0=1-s_p,\ m_j=s_p m_j^+\) for \(j\ne0\). Use the corresponding analytic expressions with \(R_p\) and the analytic list for \(m^+\). The sum is one and the uniform error tends to zero. By (PK7)–(PK8), \(m\otimes v\) is within \(o(1)\) of \((D_j v)_j\). Comparison to \(e_J\otimes v\) and Cauchy–Schwarz give (PK6).

The two constructions above also hold in summed weighted error for a moving finite forest at one generation, with \(\sum\|v\|^2=O(1)\), \(\sum\|M_F^*v\|^2=o(1)\) and, when needed, summed squared label errors \(o(1)\). The **maximum** uniform error of the probability lists may be taken to be \(o(1)\). Indeed discard inputs with any relative error exceeding a slowly decreasing threshold, of total squared norm \(o(1)\), using exact constant probability lists there. For (PK7) alone use \(R_p=s_p=0\) on discarded inputs. On the remaining normalized inputs use uniform sequential convergence, since otherwise a choice of one offending input per test would contradict (PK6) or (PK7). In using (PK6) for a prescribed \(J\), its relative error is among those controlled.

For a tree of fixed depth with R327 (APM10) take products of these probabilities down paths. At every physical point they sum to one on the leaves. Replacing them by their analytic approximants also preserves the sum. The uniform error is \(o(1)\), by telescoping with a factor at most \(1+o(1)\) per generation in absolute sum. Write \(\Lambda_\lambda\) for the leaf probabilities and \(E_\lambda\) for the original leaf events. We have
\[
        \int\sum_\lambda|\Lambda_\lambda-\mathbf1_{E_\lambda}|
                           |x|^2d\mu=o(1).                     \tag{PK9}
\]
Indeed half the sum is the probability of missing the assigned path. Bound it by the sum along that path of \(1-m_J\). Use (PK6) and replace each incoming squared density by \(\mathbf1_{E_\nu}|x|^2\) with vanishing summed first-norm cost by (APM10). For any fixed number of trees, multiply these lists to represent their joint intersections, with the same two bounds. This is a product of probabilities at the physical point and requires no operator commutation among the different node splittings.

## 3. Crossed radial pairs

Fix the observation bounds, an accuracy \(0<\eta<1/4\) and a list length \(k\). For every observation make its individual tree and leaf constants as in R327 §§4–5. Denote the physical vector target by \(C_g(u)\), using the conjugate of the selected final constant for a word. The individual bounds are
\[
          \|T_gx-C_g\otimes x\|_2\le d\eta+o(1),
                     \qquad |C_g|\le1 .                         \tag{PK10}
\]
Use its two depth requirements \(R_g,S_g\) of (APM16).

We specify the modification for a partition observation \((B,\chi\circ p)\). In the disk mark the dyadic boxes of the packed exceptional family for \(\chi\), enlarging by neighbors of comparable depth if required, and mark both children of each such interval as well as the top intervals. Call the exceptional boxes bad. A label inherited from a good marked ancestor gives one constant coordinate vector for \(\chi\) on all boxes retaining it. Indeed each such box is pure, and the chain to the ancestor consists of pure boxes joined along common edges, so continuity fixes the same value. The packed family may use the grid of R327 §4 since changes to comparable boxes have bounded multiplicity. Smooth and truncate **these new labels** as in that section, using them to form a one-step tree. This does not truncate \(\chi\) in the target. Take the output \(T_B x\) as the additional array in (APM10), rescaled by the fixed bound as needed.

For \(p=z,w,zw\) the inactive part has vanishing squared mass by [R002 (P3)](2026-12-26-physical-projections.md). Bad and dummy paths have vanishing mass as in R327. At a normalized good active leaf \(v\), (APM13) for the new label concentrates the derivative energy of \(E_pv\) on the original labeled boxes up to vanishing energy by packing. Since \(v-E_pv=o(1)\) on these leaves, Green gives the same concentration for \(v\). Now (WP3) for the requested \(\chi,B\) gives \(T_Bv=C\otimes v+o(1)\) with that label's pure value \(C\), by Green and the small initial slot. This proves (PK10) for these observations. The active power assertion of (APM14) uses only the geometric location of the energy and still holds. Use (APM16) with this one monomial and the new labels. As for words, the original tree and its labels remain fixed when extra trees are considered.

For a list \(A_1\) of \(k\) observations write \(r_{A_1}=\min_{g\in A_1}R_g\) and \(t_{A_1}=\min_{g\in A_1}S_g\), functions of the physical point. Repetition is allowed. Use any two such lists \(A_1,A_2\) and an extra observation \(g\). Then, up to exceptional \(|x|^2d\mu\)-mass \(o(1)\),
\[
   r_{A_1}\le R_g,\quad t_{A_2}\le S_g
   \quad\Longrightarrow\quad
   |\Phi(\zeta e^{-r_{A_1}},\omega e^{-t_{A_2}})-C_g|
                                    \le d\eta .
                                                                    \tag{PK11}
\]
Errors here and below are uniform for fixed \(k,\eta\) and observation bounds. To prove this, form joint leaves of both lists **and \(g\)** by R327 (APM11)–(APM12). In brief, comparing the original input and the refined incoming arrays together in (APM3) forces the same outgoing label on their common physical support up to vanishing mass. Iterating gives the intersections with the original labels unchanged. At the end compare all the refined arrays below each original node with its original input once more. This gives (APM12) for every stage, including a repeated observation. Passing to normalized good leaves uses only a fixed number of relative error tests.

On such a leaf let \(r_0,t_0\) be the two minima of this enlarged list. For an observation of \(g\) at \(p_i=z^a w^b\), set
\[
     \Delta_0=a r_0+b t_0,\qquad
     \Delta=a r_{A_1}+b t_{A_2}\ge\Delta_0 .
\]
By R327 (APM18), at an inactive label \(\Delta_0\to\infty\), so the word factor on the crossed pair still gives a change at most \(\eta\) from its value at zero eventually. At a good active label \(I\) with dyadic length \(H_I\), the two hypotheses of (PK11) imply \(\Delta\le H_I\), since each coordinate contributes at most \(H_I/2\). The angular conclusion in R327 §6 applied at \(\Delta_0\) gives, except on vanishing leaf mass,
\[
       p_i(\zeta,\omega)\in I,\qquad H'_I(p_i(\zeta,\omega))<\Delta_0/2 .
\]
Here \(H'_I\) is the largest length of a proper marked descendant on the indicated ray, or zero. Specifically (APM18) implies near preservation up to power \(\lfloor1/\Delta_0\rfloor\), so the derivative energy at depth \(\gtrsim\Delta_0\) tends to zero by the active disk norm formula. Equations (APM9) and (APM7) then exclude the bad angular set, first at fixed aperture and then as the aperture increases. This uses the active power conclusion, valid also for the new partition trees. Consequently
\[
     H'_I(p_i(\zeta,\omega))<1-e^{-\Delta}<H_I .
\]
The whole radial interval has the original label. Use (APM8) and telescope for words, or the pure value of \(\chi\) there for partitions. Summing over joint leaves proves (PK11). In particular simply crossing two pairs which separately satisfy a final value estimate would not be enough. The lower interval bound came from the enlarged list.

For a fixed \(J\ge2\) we also need the following on each list's own joint leaves \(\lambda\). With \(r_\lambda,t_\lambda\) its two constant minima and \(v_\lambda\) the arrays of (APM11), one has
\[
 \sum_\lambda\left(
   \|(I-E_{z^{N_\lambda}})v_\lambda\|^2+
   \|(I-E_{w^{M_\lambda}})v_\lambda\|^2\right)=o(1),
 \quad N_\lambda=\lceil J/r_\lambda\rceil,\quad
       M_\lambda=\lceil J/t_\lambda\rceil .                     \tag{PK12}
\]
This is (APM18) on normalized leaves with constant \(J+1\). We recall why there is no ratio restriction. The minimum \(r_\lambda<1\) gives almost preserved power \(z^{a/H_I}\) from its attaining node via (APM14) and contraction, and \(a/H_I=1/(2r_\lambda)\). The octave estimate (P3) allows any fixed multiple, and fixed slots suffice at \(r_\lambda=1\). The other coordinate is the same. For the joint estimate (APM18) used above the two powers can be combined by (P14).

## 4. Compactness and the finite game

We first arrange a compact rectangle of depths **independent of the size of the finite game**. At each test choose \(0<\tau<1/4\), tending to zero, such that
\[
         \|T_{z^{\lfloor1/\tau\rfloor}}x\|
           +\|T_{w^{\lfloor1/\tau\rfloor}}x\|=o(1)
\]
by purity of the individual shifts. Then for every fixed list size,
\[
   \int_{\{r_{A_1}<\tau\ \text{or}\ t_{A_1}<\tau\}} |x|^2d\mu=o(1).
                                                                    \tag{PK13}
\]
Indeed on leaves with \(r_\lambda<\tau\), preservation as in (PK12) holds for \(z^{\lfloor1/\tau\rfloor}\). In the sequential construction of the joint leaves by (APM11) the total squared norm of this adjoint applied to all \(v_\lambda\) is \(o(1)\). At each generation commute it through the splitting column by (APM3) in summed squares, and use the fixed column bound on the preceding errors. The depth is bounded and the adjoint is the same on every leaf at this step. Thus these leaves have total squared mass \(o(1)\). Use (APM11) for their physical targets and repeat for \(w\). This proves (PK13). We henceforth clamp \(r,t\) from below at \(\tau\) when evaluating a pair or constructing a kernel. It costs \(o(1)\) in the estimates for bounded observations on \(x\), and only decreases the powers used in (PK12).

For this individual test the scalar losses
\[
   (r,t)\longmapsto
       |T_g x-\Phi(\zeta e^{-r},\omega e^{-t})\otimes x|^2
\]
are totally bounded in \(L^1(\mu;C([\tau,1]^2))\). For words this is R327 §7.2. For both classes one can argue as follows. The function of the angles and depths given by \(\Phi\) has norm at most one and a common modulus on this compact set by Cauchy or the stated derivative bound, so it is uniformly approximated by interpolation on a finite grid using scalar continuous weights and finitely many constant vectors of norm at most one. For \(T_g x=P_{\mathcal H}(\bar g\otimes x)\) approximate \(\rho x\) by a trigonometric polynomial as in (APM21). The resulting array lies in a common finite-dimensional scalar function space tensored with its varying coefficient space, and has bounded second norm. Indeed the nonnegative frequencies after multiplication by \(\bar g\) lie in a fixed finite rectangle, and one applies the fixed inverse metric operator. Squaring the approximants leaves only bounded scalar Gram entries of the coefficient vectors times fixed scalar functions. The uniform approximation in first norm of the supremum follows by Cauchy–Schwarz. This proves total boundedness.

Take a finite net of actual observations for these losses, with vanishing mesh. Build a separate tree once for every net member. Uniformity of (PK9)–(PK13) is for each fixed count of trees drawn from the net, independent of its cardinality. For a \(k\)-tuple \(A_1\) of net members and a member \(g\) put
\[
    b(A_1,g)=\int
      (\mathbf1_{\{r_{A_1}>R_g\}}+\mathbf1_{\{t_{A_1}>S_g\}})
                                              |x|^2d\mu ,
\]
using the original minima before clamping. There is a probability \(\pi\) on the tuples with
\[
                    \max_g\mathbb E_\pi b(A_1,g)\le 2/(k+1).
                                                                    \tag{PK14}
\]
In fact given any probability on net members take \(k+1\) independent draws, the last playing the role of \(g\). At each physical point the last can be a strict minimum with probability at most \(1/(k+1)\) in each coordinate by symmetry, since ties do not count. Thus some first tuple achieves the bound averaged against that probability. Finite minimax gives (PK14), or separate the convex hull of the tuple loss vectors from the lower orthant with that upper corner. A separating normal would have nonnegative entries and normalize to a contradictory probability.

Draw \(A_1,A_2\) **independently** from \(\pi\) and use the first depth from the first, second depth from the second, clamped as above. Denote the pair by \(P\). The total expected upper violation for a fixed net member is still at most \(2/(k+1)\), since each depth has the same marginal as in (PK14). The lower interval estimate is already included in (PK11) for every deterministic pair of tuples. By (PK10), (PK11), (PK13) and the triangle inequality,
\[
 \sup_g\left(\mathbb E\int |T_gx-\Phi(P)\otimes x|^2d\mu\right)^{1/2}
        \le d\eta+\sqrt{d^2\eta^2+8/(k+1)}+o(1) .                \tag{PK15}
\]
Pass from net members to every observation using the common compact depth rectangle and the net in the loss norm. The two depths therefore have product law given \(u\), with a uniform estimate for the full class.

## 5. Analytic realizations of the product

First replace the physical depth choice for each tuple by the leaf probabilities of (PK9), using the clamped depths of its leaves. Keep the two tuple draws and the two leaf choices independent given \(u\). The change in the squared integrated discrepancy from the old evaluated \(\Phi\) to the new one, times \(x\), is \(o(1)\) by (PK9) and boundedness of \(\Phi\). Thus (PK15) remains valid. For each tuple and leaf use (PK7) and (PK12) on \(v_\lambda\), with \(p=z^{N_\lambda}\) or \(w^{M_\lambda}\) at the clamped depths. The realizations \(s_\lambda,R_\lambda\) in the first direction satisfy
\[
   R_\lambda\in z^{N_\lambda}A,\qquad
   \max_\lambda\|R_\lambda-s_\lambda\|_\infty=o(1),\qquad
   \int\sum_\lambda\Lambda_\lambda(1-s_\lambda)|x|^2d\mu=o(1).
                                                                    \tag{PK16}
\]
For the last assertion, \(\sum_\lambda\|(1-s_\lambda)v_\lambda\|^2=o(1)\) by the preceding estimates. Use Cauchy–Schwarz to get first powers, then (APM11) and (PK9) to replace \(|v_\lambda|^2\) by \(\Lambda_\lambda|x|^2\) in summed first norm. Likewise in the second direction. The choices may differ by tuple. The maximum uniform error and the integrated error can be made small uniformly **over tuples** by the sequential argument of §2, using the uniform joint-leaf estimates. No sum of these errors over the size of the net is taken.

To encode the angle, let \(F_N\) be the Fejér kernel of degree \(N\), of Haar integral one. At a first-direction leaf with clamped depth \(r\), replace \(\zeta e^{-r}\) by the probability
\[
   s_\lambda(u)\int_{\mathbb T} F_{N_\lambda}(\bar\zeta\xi)
                        \,\delta_{\xi e^{-r}}\,dm(\xi)
                       +(1-s_\lambda(u))\delta_0 .                \tag{PK17}
\]
In the second direction use \(\omega,t,M_\lambda\). Average in the corresponding leaf probabilities and tuple probabilities to form the two marginals, still using a product. Replacing \(s_\lambda\) by \(R_\lambda\) and \(\Lambda_\lambda\) by its analytic list gives a complex kernel of mass one within \(o(1)\) of each marginal in full variation uniformly on the torus. Indeed in (PK17) the error is at most \(2\|R_\lambda-s_\lambda\|_\infty\), and the signed leaf lists have uniformly bounded absolute sum. The Fejér factor is nonnegative of integral one. For every bounded Borel datum of the center the complex average belongs to \(A\). Integration against that factor produces a trigonometric polynomial of degree at most \(N_\lambda\) in \(\zeta\), and \(R_\lambda\in z^{N_\lambda}A\) cancels all its negative powers. The other direction is identical. This is the point of full divisibility in (PK7).

The expected squared change in the evaluations at a non-dummy replacement in one coordinate, with the other coordinate arbitrary, is bounded by \(C/J\), uniformly in the observations. In fact for an angular displacement \(|v|\le\pi\) the change in norm is at most \(C\min(1,|v|/r)\) by Cauchy for words, and by the derivative bound for partitions, using \(1-e^{-r}\ge r/2\). For \(p=zw\) the depth in the product is no smaller, and a coordinate rotation rotates the product by that angle. Integrating the square against \(F_N\le C\min(N+1,1/((N+1)v^2))\) gives \(C/((N+1)r)\le C/J\). The first-coordinate dummy contribution integrated against \(|x|^2\) is \(o(1)\) by (PK16), and likewise for the second.

The circles used in each test are finite in number and lie in the compact disk of radius \(e^{-\tau}\). Round each marginal's centers to a common finite grid on its circles, retaining zero. Use the same rounding on the complex kernel. Since the observations have a common modulus on this compact bidisk for this test, take the rounding error uniformly negligible. This gives finite probabilities and analytic lists as in (PK1). We have proved the estimate at \(y_h=x\) in (PK2), with the right side of (PK15) plus \(C/\sqrt J+o(1)\) for the second norm. All the little-oh estimates so far take the test limit at fixed observation bounds, \(k,J,\eta\). Increase \(k,J\) and decrease \(\eta\) after this limit, taking a slow diagonal also for increasing integer bounds on the depth and partition controls. The errors in (PK1) and in the squared integral for \(x\) therefore tend to zero. The resulting kernels are chosen once.

## 6. Transfer and a physical pair

For completeness, put \(m_{ij}=\lambda_i\gamma_j,\ l_{ij}=L_iH_j,\ f_{ij}=\Phi(c_i,d_j)\). These are a probability, a mass-one analytic list with vanishing uniform full variation error, and a list of vectors of norm at most one. Write \(mf,lf\) for the corresponding averages. As in R328 §8, the estimate on \(x\) gives
\[
   \|T_g x-(lf)\otimes x\|_2=o(1),\qquad
   \int V |x|^2d\mu=o(1),\qquad V=m(|f|^2)-|mf|^2 .
\]
Here \(0\le V\le1\) and \(V\) differs uniformly by \(o(1)\) from the analytic function \(V^0=l(|f|^2)-(l\bar f)^{\mathsf T}(lf)\). Thus \(\|V^0 x\|_2=o(1)\). The multiplier by \(V^0\) is within \(o(1)\) in operator norm of its adjoint by compression. Commute that adjoint past \(M_h^*\) to see \(\int V|y_h|^2d\mu=o(1)\) uniformly. The same argument for the column \(lf\), using the row \(l\bar f\), proves
\[
                   \sup_{h,g}\|T_g y_h-(lf)\otimes y_h\|_2=o(1).
                                                                    \tag{PK18}
\]
Indeed \(M_h^*\) commutes with the component adjoints in \(T_g\), and multiplication by \(lf\) differs by \(o(1)\) in operator norm from the column of adjoints associated with \(l\bar f\). This holds after every identity amplification. The variance identity proves (PK2), and the triangle inequality with the common \(T_gy_h\) proves (PK3).

We also need the clamped radial choices from the **leaf probabilities**, before the angular replacements. For the first direction define
\[
          e_z(u)=\mathbb E_{A_1\sim\pi}
                            \sum_\lambda\Lambda_\lambda(1-s_\lambda)
\]
using that tuple's first-coordinate data. It is in \([0,1]\), has \(\int e_z |x|^2d\mu=o(1)\) by (PK16), and is within \(o(1)\) uniformly of an algebra function by the analytic lists and (PK16). Applying the scalar argument for \(V\) gives \(\sup_h\int e_z |y_h|^2d\mu=o(1)\). The same is true of \(e_w\). The uniform angular and grid errors in §5 therefore give, with \(P\) sampled from those clamped radial choices independently at \(u\),
\[
             \sup_{h,g}\int\mathbb E_u
                  |\Phi(P)-lf|^2 |y_h|^2 d\mu=o(1).             \tag{PK19}
\]
Indeed (PK2) and (PK18) give this for the gridded angular samples, and (PK17) couples them to the radial choices.

One deterministic radial selection suffices. At each test these choices have only finitely many depth pairs \((r_q,t_q)\), with probabilities \(m_q(u)\). The scalar functions
\[
       |\Phi(\zeta e^{-r_q},\omega e^{-t_q})-lf|^2 |y_h|^2
\]
are totally bounded in \(L^1(\mu)\) for this test. The first factor belongs to a totally bounded family in uniform norm by the same interpolation and Gram argument as in §4, since \(lf\) uses just finitely many fixed scalar coefficient functions with bounded vector data. The second factors are totally bounded in first norm by R328 §9. Explicitly the approximation by a trigonometric polynomial for \(\rho x\) confines each component of the projected approximation to a fixed finite-dimensional scalar space, even when \(h\) has varying output rank. Squared norms only involve bounded Gram coefficients. Approximate a finite net for the displayed functions by simple functions on a common partition. Split each atom \(D\) into Borel pieces in masses \(\int_D m_qd\mu\) by atomlessness, and use the associated depths on each piece. This preserves the weighted integrals of the simple functions, and all the displayed integrals to arbitrary accuracy in sum over \(q\), since tolerances can be chosen after the finite count. Thus (PK19) holds with a deterministic \(P_*\). Combining with (PK18) proves (PK4).

For (PK5), apply the contraction \((u_j)\mapsto\sum M_{a_j}^*u_j\) to the approximation for \(T_g x\). Commute the component adjoints of \(l\bar f\) through and use the compressed row error to return to multiplication by the components of \(lf\), as in R328 (UP3). The last change to \(\Phi(P_*)\) uses deterministic (PK19) with the translate \((M_{a_j}^*x)_j\) of total norm at most one. Thus no trace estimate depending on the rank is used.

The disk matrices, translating matrices and contracting rows may now be radially dilated to give the bounded holomorphic extension in §1. For each test take the limit for the finite collection of symbols in any individual request. The monomials push Haar to Haar and \(\mu\) is absolutely continuous, so boundary multipliers and their adjoints converge strongly on fixed vectors by bounded convergence and compression. Interior values converge at the selected points. The bounds for the whole algebra class pass unchanged.

## 7. Checks and limits

The mixed exponent case needed the active and inactive distinction in R327. In particular (PK7) used the singular preimage \(U E_pv\) and the exact delayed equation. Treating all first slots as small would give an incorrect high mask for large powers. The crossing argument used the upper requirements from the **individual** tree of \(g\), and lower ones from the union of \(2k+1\) trees. It never asks for a bound on a joint refinement of the entire net. Full variation in (PK1) comes from probabilities, including at internal nodes of unbounded branching.

Equations (PK2)–(PK4) also hold for sums of words of a common output length with a fixed bound on the absolute coefficient sum, by the triangle inequality. They do not justify observation choices depending arbitrarily on the centers. A stronger test would estimate the difference between \(T_F x\) and the product evaluations \(\bar F(c_i,d_j)\otimes x\) in (PK2) strictly below \(\delta\) in second norm for every normalized singular sequence, with the original unrestricted parents. The gap would then give a contradiction. Even vanishing variation alone as in (PK3) would still require identifying the concentrated output with the adjoint. Neither step is shown for unrestricted parents. The strict endpoint and the unrestricted approximation question remain open.
