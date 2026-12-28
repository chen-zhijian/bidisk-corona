# R327. One physical pair for all bounded length words in moving monomials

27 December 2026, endpoint. Conditional working proof. We use the simultaneous physical partition result of [R326](2026-12-27-r326-physical-partitions-for-arbitrary-singular-vectors.md) and prove the modifications for moving powers. The order of choices in (APM2) is important. We obtain **radial** points, with radii free to depend on the physical pair, law, row and singular vector. Neither the Brownian history nor a prescribed tie rule is used to define them.

## 1. Assertion

Assume \(s=S_z(m,\delta)\le1\). Use any sequence of the following data, with \(m,\delta\) fixed.

* \(A=A(\mathbb D^2)\), \(F\in A^{1\times m}\), \(\delta\le |F|\le1\) on the closed bidisk.
* \(\mu\) a probability on \(\mathbb T^2\) of density bounded above and below by positive constants against normalized product Haar. The bounds may vary arbitrarily. Write \(\mathcal H=\overline A^{L^2(\mu)}\).
* \(x\) in \(\mathcal H\) with an optional finite Hilbert multiplicity, \(\|x\|\le1\), \(\|T_F x\|\to0\). We write \(T_g x=(M_{g_j}^*x)_j=P_{\mathcal H}(\overline g\otimes x)\) componentwise for a vector of symbols, using Hilbert norms and suppressing the identity on the multiplicity. Such a bounded array with vanishing \(T_F\) norm is called singular.

For \(d\ge1\) let \(\mathcal W_d\) consist of the vector functions
\[
 g(z,w)=A_l(p_l)\cdots A_1(p_1)v,\quad l\le d,\qquad
 p_i=z^{a_i}w^{b_i},\quad a_i,b_i\in\mathbb Z_{\ge0},\quad a_i+b_i>0 .
                                                               \tag{APM1}
\]
The disk functions \(A_i\) are contractive matrices in operator norm between arbitrary finite Hilbert spaces, with \(|v|\le1\). All dimensions, symbols and exponents may move. First take disk algebra matrices.

There exist positive Borel functions \(r,t\) of \((\zeta,\omega)\) at each test, chosen **before** all symbols, such that for every fixed \(d\)
\[
 \boxed{\quad
 \sup_{g\in\mathcal W_d}
   \left\|T_g x-
     \overline{g(\zeta e^{-r},\omega e^{-t})}\otimes x\right\|_2=o(1).
 \quad}                                                        \tag{APM2}
\]
One can take \(0<r,t\le1\). The same statement holds for \(H^\infty\) disk matrices using Hardy boundary values. In particular at \(x=1\) it applies to the three families of [R322 (JSP10)](2026-12-27-r322-joint-projections-at-stopped-labels.md), all at once, even allowing arbitrary postcomposition of every moving monomial by disk contractions as further tests.

Here is the method. Each observation will have a dyadic interval label or a zero label and will ask for an interval of allowed values of \(a r+b t\). We verify that for every **fixed** number of words, two minima from their labels satisfy the interval requirements except on a set of vanishing \(|x|^2\)-mass. This verification keeps the individual labels fixed as more words are added. For a finite probability on arbitrarily many words, take a fixed number of independent samples. An extra word can strictly lower one of the two minima with probability at most two divided by the enlarged sample size. Finally finite separation and an atomless approximation give one pair for the entire ball.

## 2. Physical partition operators for a moving monomial

Use \(p=z^a w^b\) as in (APM1), \(U=M_p,\ T=U^*,\ E=UT\). Use the Wold identification \(u\leftrightarrow X\in H^2(W)\), \(W=\ker T\), and \(M_g\leftrightarrow A_g\) relative to this \(p\). The power shift is pure by equivalence of the individual Hardy norms. Put \(dA_0=dx_1dx_2/\pi,\ \ell(q)=\log(1/|q|^2)\). We refer to \(\ell\|X'\|^2dA_0\) as derivative energy.

Use a smooth finite partition \(\chi=(\chi_j)\) as in R326 §1, constant on a collar and pure off a packed family of boxes, with the two derivative bounds there. There exist bounded linear operators \(D_j\) and \(D_0=I-E\) on \(\mathcal H\), using 0 as a separate inactive label. They depend on \(p,\chi,F,\mu\) before choosing the singular array \(u\). The column operator \(D=(D_j)_{j\ge0}\) has norm bounded in terms of the fixed data and partition bounds alone. On any singular array \(u\) one has
\[
 \begin{split}
 &(D_j u)_j\ \text{singular},\qquad
 \|(D_j T_g u-T_g D_j u)_j\|=o(1),\\
 &\exists\,J:\quad \|(D_j u)_j-e_J\otimes u\|_2=o(1)
 \end{split}                                                     \tag{APM3}
\]
for arbitrary contraction rows \(g\in A\) and a measurable physical label \(J\), common to the entire array. For \(x_+=Eu\leftrightarrow X\), \(Y_j\leftrightarrow D_j u\), one has
\[
       \sum_{j\ne0}\left(\|Y_j(0)\|^2+
        \int\ell\|Y_j'-\chi_j X'\|^2dA_0\right)=o(1).            \tag{APM4}
\]

We give the details because an undelayed slice identity for a moving monomial would be a stronger input.

### 2.1. Active and inactive parts

Use [R002 (P7)–(P14)](2026-12-26-physical-projections.md) and [R231 §2 and (MDA7)](2026-12-26-moving-monomial-actions-and-delayed-slices.md). The latter gives
\[
 p Q_q=F G_q,\qquad 1-Q_q\in(p-q)A,\qquad
       \|G_q\|_\infty\le K_\alpha,\qquad
       \operatorname{dist}(Q_q,[0,1])\le\alpha                \tag{APM5}
\]
for any fixed \(\alpha>0\), all \(q\in\mathbb D\). Indeed apply the polynomial compression of [P01 (16)](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex) fixing zero and one to the residual \(\beta_q(p) H_0\) of (MDA7). Subtract from one and use divisibility by \(1-\beta_q(p)H_0\). The resulting polynomial factor is uniformly bounded at this fixed slack. In particular only \(p Q_q\) was divided by \(F\).

Here are the precise consequences of R231 used below. For singular \(u\) the Wold coefficients of \(Tu\) vanish in every fixed finite range by (MDA1). For \(Tu\) the maximal estimate (P7), derivative formula (P9)–(P10) for disk rows, and vanishing of derivative energy on uniformly packed Whitney boxes in [098 (11)–(12)](../../output/pdf/bidisk-corona-2026-12-24/notes/098-the-slice-endpoint-and-constant-disk-limits.tex) hold by R231 §2. For (P7), if \(u\leftrightarrow Z\) and \(Tu\leftrightarrow X_0\), on the circle \(X_0^*=q(Z^*-Z(0)^*)\), so the delayed filter in (APM5) gives the required analytic term with the extra analytic summand \(-qZ(0)^* A_Q\). The same estimates apply to arrays by summing Hilbert squares. For a scalar assertion with a uniform trivial quadratic bound, normalize components with \(\|T_F u_i\|\le\sqrt{\|T_F u\|}\|u_i\|\) and use the trivial bound on the others, of total squared norm at most \(\|T_F u\|\). A zero error implies \(u=0\) by individual invertibility. For the maximal assertion the trivial second-norm bound follows from the Hardy maximal estimates on the two terms in (P7).

In particular \(U^j Tu\) is singular for each fixed \(j\ge1\), and \(T_g E u=E T_g u+o(1)\) even for arbitrary row contractions. Indeed (P7) on the circle of radius \(1/2\) implies every fixed Fourier slot of \(A_g^*X_0\) is small, including the negative slots, since \(X_0\) is small there. This proves the first claim with \(g=F\), and the second by the slot \(-1\) and invariance of \(\ker T\) under \(T_g\). Thus \(x_+=Eu\) and \(y=U x_+\) both have singular preimages under \(T\), namely \(y,U y\), so all the preceding estimates for \(Tu\) apply to them. Also
\[
                       T_g U E u= U E T_g u+o(1)
\]
by applying the commutation of \(E\) to \(y\) and using \(T T_g y=T_g E u\).

The projection \(E\) acts as a physical bit on any singular array. Apply (P11) first to \(T_{z^a}u\) via the coordinate shift formula \(T_{z^a}u=\bar\zeta^a\mathbf1_L u+o(1)\), then to \(T_{w^b}\) on this singular output, using the identity for zero powers. Multiplying by \(p\) gives \(Eu=\mathbf1_{L\cap L'}u+o(1)\). In (P11) the common choice on a growing array follows by its proof with the common filters, summing (P4)–(P5) before the majority vote, or by the same calculation on the Hilbert-valued array directly.

### 2.2. A delayed lift

Use fixed slack in (APM5) and form \(v_j\) by the same disk kernel as R326 §2 with these \(G_q\). They can be chosen smooth near the compact support of the derivatives. For \(1-Q_{q_0}=\beta_{q_0}(p)k\), vary the Blaschke factor and correct \(G\) by an individual inverse column times \(p(\beta_{q_0}(p)-\beta_q(p))k\), using slack and a smooth partition of unity. Set
\[
  B_j=p\chi_j(p)-Fv_j(p),\qquad D_j u=T_{B_j}U E u\quad(j\ne0)
\]
with diagonal substitution as in R326. Then \(B_j\in A,\ \sup\sum|B_j|\le C,\ \sum B_j=p\). The diagonal cancellation and symbol formula follow exactly by subtracting the Cauchy potential in R326 §2, now with numerator \(p(1-Q_q)\), divisible by \(p-q\). In particular
\[
 A_{B_j}(q)=q\chi_j(q)I-A_F(q)V_j(q),\qquad
 \bar\partial V_j(q)=A_{G_q}(q)\bar\partial\chi_j(q).
\]
These formulas and the absolute kernel bound give the column bound for \(D\). Singularity of its output follows from that of \(y\), commutation with the algebra adjoints and the column bound for \((T_{B_j})_j\). The commutation estimate in (APM3) follows from §2.1.

Write \(y\leftrightarrow Z=qX,\ h=T_F y\) in Wold coordinates, \(L=Z^* A_F-h^*\) on the circle with analytic extension, \(R=Z^*A_F-L\) in the disk. Let \(H_j\) be the Poisson extension of \(Z^*A_{B_j}\). The counterpart of (WP5) is
\[
 \begin{split}
 C_j &= \chi_j X^*-L V_j-H_j,\\
 \bar\partial C_j
     &= \chi_j X'^*-Y_j'^*+
        (\bar\partial\chi_j)\big((1-|q|^2)X^*+R A_{G_q}(q)\big).
 \end{split}                                                     \tag{APM6}
\]
Indeed \(A_F(q)A_{G_q}(q)=q I\). By (P7) for \(y\) the nontangential maximal functions of \(R\) and \((Z^* A_{B_j}-H_j)_j\) have vanishing second norms. This holds also for \((1-|q|^2)X\), by compact convergence to zero on each fixed subdisk and the uniform Hardy maximal bound outside. Since \(qZ^*=|q|^2 X^*\), these estimates give the same bound on the array \(C\). At zero use \(H_j(0)=Y_j(0)^*\) and (P7) with \(Z(0)=0\).

For clarity the Green estimate of R326 §2 applies with \(R\) in its majorants replaced by \(\|R\|+(1-|q|^2)\|X\|\). The last term in (APM6) has norm bounded by a constant times this majorant times \(\sigma=\sum|\nabla\chi_j|\). Its squared integral against \(\ell\,dA_0\) tends to zero since \(\ell\sigma^2dA_0\) is Carleson. On differentiating once more, integrate that whole term by parts, giving \(o(1)\) times the weighted gradient norm of \(C\) plus \(o(1)\) from the weight derivative, using \(\sigma\,dA_0/|q|\) Carleson. The other mixed term with \((\partial\chi_j)X'^*\) is \(o(1)\) by the first Carleson estimate. Use \(\ell_R=\log(R^2/|q|^2)\) on each smaller disk of radius \(R\) in this calculation and increase the radii after absorption. This proves (APM4).

### 2.3. Physical labels

The proof of R326 §§3–4 applies to \(x_+\) with derivative transform \(\chi\) alone. To verify the filter input, choose \(\alpha\) in (APM5) tending to zero so slowly that \(K_\alpha\|T_F y\|\to0\). At a center \(q\) write \(B=A_{Q_q}\). Then \(B(q)=I\), \(\|B-B^*\|\le2\alpha\) on the circle by the fiber isometry, and the wandering estimate before (WP7) holds with this same \(Q_q\). The required boundary identity is now
\[
       X^* B= Z^* A_F A_{G_q}=L A_{G_q}+h^* A_{G_q}.
\]
The first equality uses \(y=U x_+\) and \(p Q_q=F G_q\). Hence the recentered Riesz proof of (WP7) works with \(h=T_F y\), which suffices for (WP8)–(WP12). The physical fiber isometry used there follows from the shift pairing for all integer powers of \(p\), exactly as in R002 §2. The pushforward of product Haar by a nonconstant monomial is Haar. The estimates apply to arrays and \(X(0)=o(1)\) by §2.1. Formula (APM4) is the derivative input for (WP13), and the sum of squared active output norms is \(\|x_+\|^2+o(1)\) by packing. Thus \((D_j u)_{j\ne0}=e_{J_+}\otimes x_++o(1)\) physically. Combine with the bit for \(Eu\), using label 0 on its complement, to finish (APM3). In particular, all operators in (APM3) were fixed using **fixed** slack before this last comparison.

## 3. Reading angular information from derivative energy

We give an elementary auxiliary estimate. For \(X\in H^2(W)\), a Borel angular set \(L\), and \(h\) the Poisson extension of \(\mathbf1_L\), one has
\[
 \int_L\|X(\xi)\|^2dm(\xi)
  \le \|X(0)\|^2+
      C\|X\|_2
      \left(\int \ell\, h^{1/2}\|X'\|^2dA_0\right)^{1/2}.
                                                               \tag{APM7}
\]
For a proof use Green on \(|q|<R\) for \((h+\tau)^{3/2}\|X\|^2\), \(0<\tau<1\). The positive term from the power of the harmonic function controls
\[
       I_R=\int_{|q|<R}\ell_R
              (h+\tau)^{-1/2}|\nabla h|^2\|X\|^2 dA_0.
\]
The mixed term is bounded by \(C I_R^{1/2}\|X\|_2\) by Cauchy–Schwarz and Green for \(X\). The circular means are \(O(\|X\|_2^2)\), so \(I_R\le C\|X\|_2^2\). Apply Green to \(h\|X\|^2\). Its mixed term is bounded by
\(C I_R^{1/2}(\int\ell (h+\tau)^{1/2}\|X'\|^2 dA_0)^{1/2}\), and its derivative energy term is bounded by the right side of (APM7) without the constant term. Increase \(R\) to one using \(H^2\) convergence of \(X\) and bounded radial convergence of \(h\) almost everywhere, then decrease \(\tau\) to zero. This gives (APM7). In physical variables its left side equals \(\int_{\{p\in L\}} |u|^2d\mu\) when \(X\) represents \(u\).

## 4. Partitions with radial intervals

Fix a tolerance \(0<\eta<1/4\) and a disk algebra vector contraction \(f\). We construct a partition usable in §2 with the following additional structure. Use angular coordinates in turns, \(y=1-|q|\), dyadic intervals \(I\) of length \(H_I\le1/4\) and boxes \(I\times(H_I/2,H_I]\), with an arbitrary endpoint convention.

There is a packed collection of marked dyadic intervals including all intervals of length \(1/4\). Give each box the label of its smallest marked ancestor, including itself. Certain marked intervals are declared bad, with both children marked, so such a label only occurs in its own box. For each good label \(I\) fix \(|c_I|\le1\) such that throughout all boxes labeled by it,
\[
                           |f(q)-c_I|\le\eta .                   \tag{APM8}
\]
These statements follow from [006 §9 (20)–(21)](../../output/pdf/bidisk-corona-2026-12-24/notes/006-bidisk-theorem-D.tex) with a small change of coordinates and labeling. Here are details. Mark the tops of length \(1/4\), then stop successively when the Hilbert boundary mean \(m_J\) differs by more than \(h=\eta/100\) from the last stopped mean. The stopped intervals are packed by martingale orthogonality. Declare a box bad if the oscillation on the angular interval times depths \([hH_I,H_I]\) exceeds \(h\). A segment gives a point with derivative norm \(\ge c h/H_I\), and the submean estimate on a disk of radius \(c' hH_I\) charges at least \(c_h H_I\) in \((1-|q|)|f'|^2dA_0\) on a fixed enlargement. These enlargements have bounded overlap depending on \(h\), so the bad intervals are packed by the disk energy estimate (P8) of R002. Mark them and both children in addition to the original stops. For every good marked label use the mean at its most recent original stop. On a good box the angular mean at depth \(hH_I\) differs from its boundary mean by \(O(h)\) with absolute constant at most 2. Indeed integrate \(f(q)dq/q\) around the annular rectangle, bounding the radial sides by \(2\log(1/(1-hH_I))\) before dividing by \(2\pi H_I\). Oscillation and the original stopping rule give (APM8) also on all good boxes retaining this label.

Smooth the label indicators as in [R290 (RP6)](2026-12-27-r290-rounding-a-disk-partition-with-carleson-packing.md), using a small fixed multiple of \(1-|q|^2\) as radius and a dummy label on the core \(y>1/4\). Truncate on a sufficiently thin boundary collar by a smooth radial transition over one octave to a dummy label. There are then only finitely many labels. Choose the collar for the particular active input so that the derivative energy in the modified outer region is negligible. This is possible separately at each node below, to any prescribed positive accuracy. Derivative sums of order \(j=1,2\) are bounded by \(C_j/y^j\) by differentiating the kernel and cutoff.

We specify the packing and the geometry that will be used. Take the core, bad boxes, the top edge at depth \(H_I\) and both vertical sides of every marked tent \(I\times(0,H_I]\), and the transition octave. For any fixed \(M\) their neighborhoods in boxes of comparable depths and within \(M\) times the local depth angularly are packed. One may also enlarge depths by any fixed factor depending on \(M\). For the vertical sides use the grid argument in R290 §3. Over a testing interval of size \(s\), sides from marks of length at most \(C_M s\) cost \(O_M(H_I)\) each, summed by packing on an enlarged interval. The longer marks contribute only boundedly many distinct dyadic rays in the enlargement, each costing \(O_M(s)\). Tops and boxes follow directly by packing, and one whole octave is uniformly packed. The smoothed partition is a single unchanged label off such a packed set and the outer dummy collar. On the collar beyond the transition it is also pure.

For \(\xi\in I\) let \(H'_I(\xi)\) be the largest length of a proper marked descendant of \(I\) containing \(\xi\), using zero if none. If a point \(q\) is outside the enlarged packed set, has a good label \(I\) of weight one, and \(y\le H_I\), then
\[
  \operatorname{dist}_{\mathbb T}(\xi,\arg q/(2\pi))\le M y
    \quad\Longrightarrow\quad
              \xi\in I,\qquad H'_I(\xi)\le y .                  \tag{APM9}
\]
Here we identify angles with turns. Indeed the indicated short arc crosses no marked side of height at least \(y\). The point has no proper descendant mark containing it at that depth. Also on a ray \(\xi\in I\) the **original** labeling, before smoothing or truncating, is \(I\) throughout \(H'_I(\xi)<y<H_I\). Hence (APM8) holds for the original symbol along this entire radial interval, including the part that might later be truncated. The core and bad labels have negligible active output mass by (APM4) and packing, and the same holds for the dummy collar by its choice.

## 5. Individual word trees and their simultaneous refinements

All errors below tend to zero for fixed tolerance \(\eta\), fixed maximum word length and fixed number of trees under consideration, uniformly over the data in these classes. We spell out two bookkeeping rules.

First, a uniform conclusion for singular arrays, with a trivial bound \(C\|u\|\) on its norm error, applies with **summed squared errors** to any finite moving collection of arrays \(u_i\) with \(\sum\|u_i\|^2=O(1),\ \sum\|T_Fu_i\|^2=o(1)\), even if the monomials, symbols and partitions differ by index. Use the normalization argument in §2.1 with the total error norm. Equivalently, a bounded conclusion failing in sum gives a subsequence of normalized singular inputs violating it. The same argument applies to one-sided nonnegative excesses with a trivial bound. In using existence assertions one may minimize the norm error up to any vanishing excess in the total squared sum. For a finite physical label output choose a pointwise closest coordinate vector times the input, resolving ties by enumeration. This minimizes the squared error.

Second, for every word construct a separate tree of singular arrays \(u_\nu\), starting at \(x\) and the initial vector \(v\) in (APM1). At level \(i\) let \(v_{\rm in}\) be the constant inherited along that branch and observe the disk vector
\[
                        f(q)=A_i(q)v_{\rm in}.
\]
Use §4 at \(p_i\), truncating so the total discarded active energy across the generation tends to zero. For example make each tail less than the squared norm of its input times an arbitrary common positive null sequence, treating zero inputs separately. Split \(u_\nu\) into \(u_{\nu j}=D_j u_\nu\). The next constant is \(f(0)\) at label 0, \(c_I\) for a good label, and zero at a bad or dummy label. The finite trees may have arbitrary branching. Take the common physical label of (APM3) on the array \((u_\nu,T_g u_\nu)\) for the **whole** word \(g\). Use these labels successively to partition the physical torus into sets \(E_\nu\) at each generation. Commutation in (APM3) and the first rule prove
\[
 \begin{split}
   &\sum_\nu\big(\|u_\nu-\mathbf1_{E_\nu}x\|_2^2
      +\|T_g u_\nu-\mathbf1_{E_\nu} T_g x\|_2^2\big)=o(1),\\
   &\sum_\nu\|T_F u_\nu\|^2=o(1),\qquad
                  \sum_\nu\|u_\nu\|^2=\|x\|^2+o(1).
 \end{split}                                                     \tag{APM10}
\]
Indeed \((T_g u_\nu)_\nu\) stays singular by adjoint commutation and contraction. Replacing the input by its physically restricted target *after* a physical label approximation preserves the previous total squared error because the labels are disjoint. This avoids multiplying a tolerance \(\eta\) by the column bounds of §2. Exceptional paths visiting any bad or dummy label have vanishing \(|x|^2\)-mass by (APM4), §4 and (APM10).

### 5.1. Consistency on common leaves

For a fixed number of separately constructed trees there are singular arrays \(u_\lambda\) on the joint leaves \(E_\lambda\) given by the intersections of their physical sets, such that
\[
 \sum_\lambda\|u_\lambda-\mathbf1_{E_\lambda}x\|_2^2=o(1),
 \qquad \sum_\lambda\|T_F u_\lambda\|^2=o(1) .                   \tag{APM11}
\]
In addition, at every stage along the joint leaves, using the operator \(D^\nu\) and the outgoing index \(j=j(\lambda)\) of the relevant original node,
\[
             \sum_\lambda\|D^\nu u_\lambda-
                            e_{j(\lambda)}\otimes u_\lambda\|^2=o(1).
                                                                    \tag{APM12}
\]
For a single tree one can use exactly its \(u_\lambda\) from (APM10).

Here are details that allow the individual physical labels to remain unchanged. Refine intersections one tree at a time and one generation at a time. At a node \(\nu\) of the next split group the current arrays \(v_\rho\) whose sets \(L_\rho\) partition \(E_\nu\), with \(v_\rho=\mathbf1_{L_\rho}x\) up to vanishing summed squared error and with vanishing summed squared singularity errors. Apply (APM3) to
\[
                     u_\nu\ \oplus\ (v_\rho)_{\rho}
\]
using the **original** operators of this node. In the original \(u_\nu\) component the new common physical label agrees with the original one up to vanishing \(|u_\nu|^2\)-mass, in sum over the nodes. This follows by comparing both coordinate approximations to \(D^\nu u_\nu\), since distinct coordinate vectors have squared distance two. The disagreement therefore has vanishing \(\sum_\rho |v_\rho|^2\)-mass in the same sum, by (APM10) and the current approximation to \(\mathbf1_{L_\rho}x\). Thus \(D^\nu_j v_\rho\) gives the desired refinement with the original physical labels and stays singular in sum. The induction starts with \(x\). Finally repeat this comparison without refining, using **all final arrays below each original node** as the \(v_\rho\)'s. Their targets already lie on the assigned outgoing physical labels. This proves (APM12) and applies also to the single original tree. Operators need not be recomputed for the extra arrays or moved across a long product.

### 5.2. What an individual assigned label implies

For assertions at joint leaves we can work on normalized singular sequences of leaf vectors satisfying (APM12) individually with \(o(1)\) error. Indeed the number of stages is fixed. Discard leaves with any relative norm error larger than a slowly decreasing threshold, of total squared mass \(o(1)\), by (APM11)–(APM12). Any violation of a uniform conclusion on the others supplies a normalized sequence. Also omit bad or dummy paths as allowed by (APM10)–(APM11).

Write \(u\) for such a normalized vector. At an inactive label \(Eu=o(1)\), and
\[
           \|T_{f(p)}u-\overline{f(0)}\otimes u\|=o(1)
\]
by division of \(f-f(0)\) by the disk variable, of quotient norm at most two. At a good active label \(I\), \(u-Eu=o(1)\) by the inactive component in (APM12). In Wold coordinates \(Eu\leftrightarrow X\), (APM4), (APM12) and Green give
\[
       \|X(0)\|^2+\int \ell |1-\chi_I|^2\|X'\|^2 dA_0=o(1).
                                                                    \tag{APM13}
\]
By §4 and packing, all but vanishing derivative energy lies on the original label \(I\), with \(y/H_I\to0\) in this energy measure. For the ratio assertion, any fixed lower bound on \(y/H_I\) places the labeled boxes in a fixed enlargement of the marked top edge. The core and transition cost \(o(1)\), and \(\chi_I=0\) on the outer dummy collar. R231's active (P10) for \(f-c_I\) and for the power \(q^{1/H_I}\) therefore yields
\[
       \|T_{f(p)}u-\bar c_I\otimes u\|\le\eta+o(1),
         \qquad \|T_p^{1/H_I}u\|=1-o(1).                        \tag{APM14}
\]
The reciprocal lengths are integers.

For a single word let \(c_g(\zeta,\omega)\) be its physically selected final constant. Telescope the matrix product at each original leaf, using frozen preceding inputs and keeping later factors unchanged. Multiplication of a vector symbol by a later matrix contraction acts on the corresponding array of adjoints by the adjoint of the multiplier of its transpose, a contraction also in the presence of the auxiliary identity. Thus the norm cost on the normalized leaf is at most \(d\eta+o(1)\) by (APM14) and the inactive conclusion. On discarded leaves use cost at most two times the norm. Returning to (APM10) gives
\[
                    \|T_g x-\overline{c_g}\otimes x\|_2
                               \le d\eta+o(1).                   \tag{APM15}
\]
This estimate is for each original tree before forming any joint leaves.

## 6. Two minima work for every fixed finite list

For every word define two physical numbers \(R_g,S_g\) by taking the minima along its own selected path
\[
 R_g=\min\big(\{1\}\cup\{H_I/(2a_i):\ I\text{ good active at }i,\ a_i>0\}\big),
\qquad
 S_g=\min\big(\{1\}\cup\{H_I/(2b_i):\ I\text{ good active at }i,\ b_i>0\}\big).
                                                                    \tag{APM16}
\]
For any fixed number of words take \(r_*=\min_g R_g,\ t_*=\min_g S_g\). Then outside a set of \(|x|^2d\mu\)-measure \(o(1)\),
\[
        |g(\zeta e^{-r_*},\omega e^{-t_*})-c_g(\zeta,\omega)|
                      \le d\eta\qquad\text{for every listed }g.
                                                                    \tag{APM17}
\]
The exceptional mass is uniform for that fixed count, with no condition on the exponents or their ratios.

Work on a normalized joint leaf as in §5.2. The two minima are constant there. For any fixed \(C\), on such sequences
\[
 \begin{split}
    \|T_{z^A w^B}u\|=1-o(1)
       \quad\text{whenever}\quad
    0\le A\le C/r_*,\qquad 0\le B\le C/t_*                     \tag{APM18}
 \end{split}
\]
for integer \(A,B\). Indeed if \(r_*<1\) is attained at \(I,i\), (APM14) and contraction imply \(\|T_{z^{a_i/H_I}}u\|=1-o(1)\). By the coordinate octave estimate (P3) this persists up to any fixed multiple of that exponent, and \(1/r_*=2a_i/H_I\). When \(r_*=1\) use vanishing of the fixed initial coordinate slots by (P3). The same holds for the other coordinate. To combine them, the coordinate range projection \(E_B=M_{w^B}T_{w^B}\) nearly fixes \(u\) and by (P14) nearly commutes there with \(T_{z^A}\). Consequently \(\|E_B T_{z^A}u\|=1-o(1)\), which gives (APM18). Zero exponents use the identity.

At any observation put \(\Delta=a_i r_*+b_i t_*>0\). At an inactive label \(\Delta\to\infty\) on normalized sequences, since otherwise (APM18) contradicts \(\|T_{p_i}u\|=o(1)\). Thus the observation differs from \(f(0)\) by at most \(2e^{-\Delta}\le\eta\) eventually. At a good active label \(I\) we have
\[
               0<\Delta\le H_I,\qquad
          \|T_{p_i}^{\lfloor1/\Delta\rfloor}u\|=1-o(1)
\]
by (APM16), (APM18). Applying the active (P10) again, \(y/\Delta\to0\) in derivative energy for \(X\) representing \(Eu\) at this observation. Indeed on \(y\ge c\Delta\) the squared power modulus is at most \(e^{-c}\) as \(\Delta\le1/4\).

Use the bad angular set
\[
       L=(\mathbb T\setminus I)\cup
                   \{\xi\in I:H'_I(\xi)\ge\Delta/2\}.
\]
For each fixed \(M\ge1\), outside derivative energy \(o_M(1)\), (APM13), packing and \(y/\Delta\to0\) allow use of (APM9) with \(y<\Delta/2\). Thus the angular distance from the center angle to \(L\) is at least \(M y\), and its Poisson probability is at most \(C/M\), by integrating the circle kernel. By (APM7), first taking sequence limits and then \(M\to\infty\), we have
\[
                   \int_{\{p_i\in L\}}|u|^2d\mu=o(1)
\]
since \(u-Eu=o(1)\). For the other angles, \(H'_I(p_i)<\Delta/2\) and
\[
            H'_I(p_i)<1-e^{-\Delta}<H_I .
\]
Here \(p_i\) in the angle conditions means the physical boundary argument of \(p_i(\zeta,\omega)\). This proves (APM8) for the chosen radial point. Null sets at dyadic endpoints have zero physical mass by absolute continuity. Summing back over leaves via (APM11) and over the fixed list of stages proves the observation estimates simultaneously outside vanishing mass. Telescoping the evaluated products gives (APM17).

## 7. One pair before the supremum

### 7.1. Arbitrary mixtures

Give a finite list of words of depth at most \(d\) arbitrary probability weights. Use their separate trees as above. Take \(k\ge1\) independent words with these probabilities and put \(r,t\) equal to their two minima. For an independent extra word \(g\), at each fixed physical point the probability that \(R_g<r\) or \(S_g<t\) is at most \(2/(k+1)\). For each coordinate only one sample can be the strict minimum, and ties cause no change. Otherwise the pair is unchanged by adjoining \(g\) to the list. Applying (APM17) to the enlarged list, uniformly for fixed \(k,d,\eta\), and integrating over the draws, gives
\[
        \mathbb E\int |g(\zeta e^{-r},\omega e^{-t})-c_g|^2
                            |x|^2d\mu
            \le d^2\eta^2+8/(k+1)+o(1).
\]
Use (APM15) and the triangle inequality in the joint second norm. Some choice of the first \(k\) words then gives a Borel pair with weighted mean **squared** loss at most
\[
          \left(d\eta+\sqrt{d^2\eta^2+8/(k+1)}+o(1)\right)^2,
 \qquad
  L_g(\zeta,\omega;r,t)=
      |T_g x-\overline{g(\zeta e^{-r},\omega e^{-t})}\otimes x|^2 .
                                                                    \tag{APM19}
\]
Fixing \(d\), increasing \(k\) and decreasing \(\eta\) after sequence limits proves
\[
     \sup_{\text{finite probabilities }\pi\text{ on }\mathcal W_d}
         \inf_{0<r,t\le1}\int\sum_g\pi(g)L_g\,d\mu=o(1).        \tag{APM20}
\]
Here the infimum uses Borel functions of the physical point. Neither the proof nor the little-oh depends on the size of the support of \(\pi\).

### 7.2. Compact radii and finite approximation at a fixed test

We justify the remaining order exchange. The constants and finite nets of this subsection may depend arbitrarily on the **individual** test. For every vector contraction \(g\) analytic in the bidisk algebra, put \(g_\tau(z,w)=g(e^{-\tau}z,e^{-\tau}w)\). Then
\[
       \lim_{\tau\downarrow0}
               \sup_g\|T_g x-T_{g_\tau}x\|_2=0.                 \tag{APM21}
\]
Indeed write \(d\mu=\rho\,dm_2\) with \(0<c\le\rho\le C\). Under unweighted Hardy identification the scalar positive metric operator \(P_+ M_\rho|_{H^2}\) is invertible with inverse norm at most \(1/c\), and
\[
             T_g x=(P_+M_\rho|_{H^2})^{-1}
                         P_+(\overline g\otimes(\rho x)).
\]
Here \(P_+\) retains nonnegative indices in both coordinates and the formula is componentwise. Approximate \(\rho x\) by a fixed trigonometric vector polynomial in unweighted second norm. The output error is uniformly bounded by \(\sqrt C/c\) times this approximation error. For the polynomial only finitely many Taylor coefficients of \(g\) are used and their Euclidean norms are at most one. This proves (APM21).

For (APM1) the dilation \(g_\tau\) stays in the class, by dilating the \(i\)-th matrix argument by \(e^{-(a_i+b_i)\tau}\). Apply (APM20) to the mixture of dilated words. By (APM21) the original words can therefore be tested on the compact radius rectangle \([\tau,1+\tau]^2\), adding only arbitrarily small error for each test. To retain the cap 1 in the assertion, replace larger coordinates by 1. Along either such radial segment Cauchy's estimate bounds the variation of every bidisk vector contraction by \(C_0\tau\), with absolute \(C_0\), since that coordinate has modulus at most \(e^{-1}\). Thus (APM20) holds on a common compact rectangle \(K=[\tau,1]^2\), taking \(\tau>0\) sufficiently small for each test with \(\tau\to0\).

For each such test the scalar losses \(L_g\) are totally bounded in \(L^1(\mu;C(K))\) despite changing matrix dimensions. Approximate \(T_g x\) as in (APM21), and approximate the evaluated \(g\) uniformly on \(K\) by finite Taylor sums using \(\sum_{i,j\ge0} e^{-(i+j)\tau}<\infty\). The vector errors in the second norm of the supremum over \(K\) are uniformly small. Passing to squared norms costs uniformly little by Cauchy–Schwarz, since both original terms have second norm of their suprema at most one. The resulting losses are linear combinations of finitely many fixed scalar functions in \(L^1(\mu;C(K))\) with bounded coefficients. Indeed the only dependence on \(g\) in these squared norms is through the Gram matrix of its finitely many Taylor coefficient vectors, each of norm at most one. This proves the assertion.

### 7.3. Purification

At each test take a finite net of actual losses with mesh tending to zero. Form the vectors of integrals of these net losses over all Borel maps into \(K\). Their closed convex hull has a point with all entries at most the left side of (APM20) restricted to \(K\), plus an arbitrarily small positive error. Otherwise separate the hull from the lower orthant with that upper corner. The separating normal has nonnegative entries and normalizes to probability weights, contradicting (APM20) with its actual per-test supremum. The hull is compact because every entry lies in \([0,4]\).

Approximate the point by a finite convex combination of vectors of maps. The measure \(\mu\) is atomless. Approximate all the finitely many scalar costs for the net and these maps by simple functions on one finite Borel partition, with the sum of the first-norm errors arbitrarily small. On each part select the respective maps on Borel subparts of measures proportional to the combination weights. This preserves exactly the integrals of the simple costs in the mixture, up to the prescribed approximation for the actual costs. Hence one Borel map suffices for the net, and then for the entire class by its net norm. This proves (APM2) for each \(d\). Since the classes increase with \(d\), choosing a sufficiently slowly increasing depth on the sequence gives the asserted common pair for every fixed \(d\).

Finally, on each individual regular test, replace all \(H^\infty\) disk factors by radial dilations and pass to the limit. The boundary values converge almost everywhere since each nonconstant monomial pushes Haar to Haar and the list in each word is finite. Bounded convergence against \(|x|^2d\mu\), contraction of projection and pointwise convergence at the interior evaluation points suffice. The bound for the whole algebra ball on that test passes unchanged to each such word.

## 8. Consequence, checks and limits

Suppose in addition \(\|x\|=1\). For each fixed \(d,C\) let \(\mathcal V_{d,C}\) consist of finite sums \(G=\sum_i \lambda_i g_i\), \(g_i\in\mathcal W_d\) of output length \(m\), \(\sum_i|\lambda_i|\le C\). There is no bound on the number of terms or the number of monomials used across the sum. With \(P=(\zeta e^{-r},\omega e^{-t})\) from (APM2),
\[
 \liminf_{\rm tests}\ \inf_{G\in\mathcal V_{d,C}}
 \left(\|(F-G)x\|_{L^2(\mu)}
       +\|(F(P)-G(P))\otimes x\|_{L^2(\mu)}\right)\ \ge\ \delta .
                                                               \tag{APM22}
\]
Here \((F-G)x\) uses the same tensor convention. Indeed the projection error in (APM2) for \(G\) is at most \(C\) times the supremum for words by the triangle inequality. Use \(|F(P)|\ge\delta\), \(\|T_Fx\|=o(1)\), and \(\|T_{F-G}x\|\le\|(F-G)x\|_2\). In particular the asymptotic uniform distance to each such class is at least \(\delta/2\). A uniform approximation theorem at a fixed smaller error would exclude normalized singular sequences under the non-strict hypothesis.

Several checks clarify the proof.

* At \(|x|^2d\mu\)-typical points one has \(r,t\to0\) in measure, since (APM2) at \(z,w\) and (P3) give \(\int(1-e^{-2r})|x|^2d\mu,\int(1-e^{-2t})|x|^2d\mu=o(1)\). At moving powers these moments need not vanish. In fact testing \(z^n\) and using (P11) forces \(e^{-nr}\) to agree with the corresponding physical high bit in weighted second norm, uniformly in \(n\), and similarly for the other coordinate.
* Pure powers, mixed monomials of very different degrees, and exponents tending to infinity are included in (APM18). Treating every \(p\) as if its first Wold slot vanished would miss the inactive label. A mixed constraint obtained from \(a r+b t\) uses both coordinate projections and (P14).
* Distinct angular scales belonging to the same label need not form a single annulus globally. The interval in §4 is on the **physical ray**, with its lower endpoint dependent on the exit. The energy estimate (APM7) is used before integrating over sample lists. It avoids summing an error over individual exit angles.
* In (APM19) the list size needed to control an exceptional mass is fixed before sequence limits. Sampling is applied to whole words. One cannot simply stack an arbitrary probability of words as a block matrix word in a fixed order of all monomials, since the number of distinct directions could grow with the support.
* There is no prescribed conditional distribution of the two radii. The examples in R322 rule out some particular label choices. They are compatible with (APM2). The separate construction in [R328](2026-12-27-r328-one-physical-point-before-all-disk-tests.md) gives a disk point for a single parameter also on all contracting adjoint translates of the input. Our argument does not show that the same radial pair in (APM2) works on all such translates. A prescribed finite list of singular vectors can be included by stacking and rescaling. A choice of word depending on the physical point is outside the supremum in (APM2).

One next test is whether (APM22) can be contradicted by approximation only for the two weighted laws appearing there, with fixed \(d,C\) and total error below \(\delta\). The first unresolved step is such an approximation of the arbitrary parent on a common pair of laws. Neither it nor an unrestricted quadratic estimate or strict endpoint conclusion follows here.
