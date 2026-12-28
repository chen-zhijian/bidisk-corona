# R382. Exact delays for Blaschke products of moving powers

27 December 2026, endpoint. Working proof. The shifted powers in [R232 §3](2026-12-26-recursive-inner-tests-and-an-exactness-obstruction.md) already show that uniform exact doubling for **all** finite Blaschke products implies the full theorem. We classify a family with two independent unbounded degrees, quantify the obstruction for small nonzero shifts and show what happens if one supplies a preceding power. At the non-strict endpoint we obtain a sharp last-coefficient formula. The input on constant limits for undelayed division is in [098](../../output/pdf/bidisk-corona-2026-12-24/notes/098-the-slice-endpoint-and-constant-disk-limits.tex) and [R002 after (P10)](2026-12-26-physical-projections.md). Here an actual lift with a nonconstant target is needed even at the zero branch.

## 1. A class and a criterion

Use \(A=A(\mathbb D^2)\), fixed \(m,\delta\), Euclidean norms, all \(F\in A^{1\times m}\) with \(\delta\le |F|\le1\) on the closed bidisk, and \(s=S_z\). Suppose \(s\ge1\), since otherwise all the lifts hold by uniform inversion with last coefficient zero. For \(a\in\mathbb D\) write \(\beta_a(u)=(u-a)/(1-\bar a u)\).

Let \(\mathscr B\) be a nonempty family of nonconstant finite Blaschke products. Denote by \(\mathcal C\) the set of constants that are locally uniform limits on the open disk of \(B_j\circ\alpha_j\), \(B_j\in\mathscr B\), with \(\alpha_j\) arbitrary disk automorphisms. The set is compact by a diagonal argument and contains a unimodular value by using one fixed product and automorphisms tending to a boundary point. Assume
\[
                     d=\min_{c\in\mathcal C}|c|>0.               \tag{EDP1}
\]
There is no condition on limits of arbitrary powers of these products. In particular the condition holds for all products of bounded degree by passage to limits of individual automorphisms. The interpolation argument below works for unbounded degrees.

Take \(M\ge2\) fixed and \(L=M-1\). Use
\[
 p=\omega\,\phi(z)^n\psi(w)^l,\quad n,l\ge0,\quad n+l>0,\quad
 |\omega|=1,\qquad I=p^k B(p),\quad k\ge0,\quad B\in\mathscr B ,
\]
with arbitrary disk automorphisms \(\phi,\psi\). Define
\[
       A_0(B,k)=
       \begin{cases}
          |B(0)|^{-L},& k=0,\ B(0)\ne0,\\
          1,&\text{otherwise}.
       \end{cases}
\]
Then
\[
 \boxed{\quad I=F G+I^M H,\qquad
            \|G\|_\infty+\|H\|_\infty\le C A_0(B,k).\quad}       \tag{EDP2}
\]
Both coefficients are in \(A\). The constant depends only on \(m,\delta,M,\mathscr B\), with no dependence on the exponents, including \(k\), or on the choice of product in the family. If \(s=1\), for every \(\epsilon>0\) the bounds can be taken to be
\[
      \|G\|\le C_\epsilon A_0(B,k),\qquad
      \|H\|\le(1+\epsilon)\max\{d^{-L},A_0(B,k)\}.               \tag{EDP3}
\]
Unspecified norms are uniform norms.

Consequently the subfamily \(k\ge1\) always has a common finite budget. For \(k=0\), under hypothetical failure of uniform inversion, the necessary and sufficient condition for a common budget is
\[
                 a=\inf\big(\{1\}\cup
                      \{|B(0)|:B\in\mathscr B,\ B(0)\ne0\}\big)>0 .
                                                                    \tag{EDP4}
\]
Here one must allow all independent \(p=z^n\) for each \(B\). Under failure and \(s=1\), for \(k=0\) the sharp value of
\[
     \lim_{K\to\infty}\sup_{F,p,B}
       \inf\{\|H\|:\ I=FG+I^M H,\ \|G\|\le K\}
\]
is \(\max(d^{-L},a^{-L})\), including infinity. With the supremum instead over **all** \(k\ge1\) as well as \(F,p,B\), the sharp value is \(d^{-L}\). Both assertions already hold on the single axis \(p=z^n\). The costs of the two blocks should be distinguished since (EDP3) allows a growing budget in the first block when \(a=0\).

## 2. Exact division with \(p\) still present

Uniformly for all \(b\in\mathbb D\) one has
\[
       p=F X_b+p\,\beta_b(p)Y_b,\qquad
                       \|X_b\|+\|Y_b\|\le C .                   \tag{EDP5}
\]
Indeed \(p=F X+p^2 Y\) at uniform cost follows by multiplying the two coordinate doubled-power identities of [R353 (EOC1)](2026-12-27-r353-exponential-weights-at-many-ordered-cuts.md), omitting absent powers. Automorphisms are absorbed by change of variables in the parent and a phase is harmless. For \(|b|\) small, move \(p(p-\beta_b(p))Y\) to the left and divide by \(1-(p-\beta_b(p))Y\), using \(\sup_{|u|\le1}|u-\beta_b(u)|\le2|b|/(1-|b|)\). For levels bounded away from zero use [R107 (UL1)–(UL3), §3](2026-12-26-uniform-division-on-moving-levels.md) for the product of two moving powers of automorphisms and multiply the identity by \(p\). At \(s=1\) we shall also use [R231 (MDA7)](2026-12-26-moving-monomial-actions-and-delayed-slices.md), which gives (EDP5) with \(\|Y_b\|\le1+\xi\) at a common budget for every fixed \(\xi>0\).

For every fixed complex \(\lambda\) of modulus less than \(d\) we have
\[
        p=F V+p\,(B(p)-\lambda) W,\qquad
                   \|V\|+\|W\|\le C_\lambda .                   \tag{EDP6}
\]
In fact \(\beta_\lambda\circ B\) has no locally uniform zero limit after recentering. As in R107 §3, there exist \(r<1,\eta>0\) such that each pseudohyperbolic disk of radius \(r\) contains a point \(y\) with \(|\beta_\lambda(B(y))|\ge\eta\). Otherwise move the centers to zero with radii tending to one and thresholds to zero. For a disk centered at \(x\) this gives, summing the zeros \(b_i\) with multiplicity,
\[
   \sum_i(1-|\beta_{b_i}(x)|^2)
         \le \frac{1+r}{1-r}\sum_i(1-|\beta_{b_i}(y)|^2)
         \le 2\frac{1+r}{1-r}\log(1/\eta).
\]
Color the zeros by finitely many colors so that two of one color have pseudohyperbolic distance at least \(1/2\). The bound controls the number of neighbors including repeated zeros, so the number of colors is uniform. In each group the separation products are bounded below since \(-\log t\le C(1-t^2)\) for \(t\ge1/2\).

For such a group let \(U=\prod_i\beta_{b_i}\). Use the disk algebra interpolation functions \(l_i\) of R107 §2 with \(\sum_i|l_i|\le C\), \(l_i(b_j)=\delta_{ij}\). The construction there first uses bounded disk interpolation for signs, then dilation and finite correction, averaging against signs and squaring. For this group (EDP5) yields
\[
 p-F\sum_i l_i(p)X_{b_i}
  =p\,U(p)\left[
    \left(\frac{1-\sum_i l_i}{U}\right)(p)
       +\sum_i \left(\frac{l_i}{\prod_{j\ne i}\beta_{b_j}}\right)(p)
                            Y_{b_i}\right].
\]
The quotients are analytic in the disk algebra by the node equalities, and the bound on the absolute sum follows on the circle and hence throughout. If \(p=FV+pU_1 W,\ p=FV'+pU_2 W'\), substitute the second into the last term of the first, giving the column \(V+U_1 W V'\) and coefficient \(W W'\) for \(pU_1 U_2\). Thus all colors cost a common constant. Absorb the phase of the product and divide the coefficient by \(1-\bar\lambda B(p)\) to obtain (EDP6).

Taking \(\lambda=0\) and iterating \(L\) times gives
\[
        p=F V_++p B(p)^L H_+,\qquad
                  \|V_+\|+\|H_+\|\le C .                       \tag{EDP7}
\]
We will improve \(\|H_+\|\) in §4. Nothing in this argument cancels \(p\).

## 3. The exact zeroth branch

For \(k\ge1\), use \(p^k=F X+p^{Mk}Y\) at uniform cost by the coordinate transfers of (EOC1) with fixed ratio \(M\). At \(s=1\) take \(\|Y\|\le1+\xi\) by using sufficiently small slack on each axis. Multiplying by \(B(p)\), then using (EDP7), gives the explicit solution
\[
        G=B(p)X+p^{Mk-1} B(p)Y V_+,\qquad
                     H=Y H_+ .
\]
Here and below adjust the two slacks downwards when needed for (EDP3).

Let \(k=0,\ I=B(p)\). Write
\[
    p(1-q)=F X_0,\qquad q=p Y_0
\]
using (EDP5) at zero. Define \(a_0=B(0)^{-L}\) if \(B(0)\ne0\), and \(a_0=0\) if \(B(0)=0\). The disk algebra function
\[
              J(u)=\frac{B(u)-a_0 B(u)^M}{u}
\]
has a removable singularity and norm at most \(1+|a_0|\). Let \(g_0,g_1\) be analytic on a disk of radius greater than the bound for \(\|q\|\), with \(g_0+g_1=1,\ g_1(0)=0,\ g_0(1)=0\). Write \(g_0(v)=(1-v)L_0(v),\ g_1(v)=v L_1(v)\). Then take
\[
 \begin{split}
 H&=a_0 g_0(q)+g_1(q)H_+,\\
 G&=L_0(q)J(p)X_0+L_1(q)Y_0 B(p)V_+ .                          \tag{EDP8}
 \end{split}
\]
Indeed the first term of \(I-I^M H\) after splitting by the weights is \(g_0(q)pJ(p)\). The second is \(L_1(q)Y_0 B(p)p(1-B(p)^L H_+)\). This proves the identity. Taking \(g_1(v)=v\) proves (EDP2). A refinement for one-axis powers at \(s>1\) uses any \(S>s\), with \(\|Y_0\|<S\) by (EOC1). Set \(g_0(v)=(1-v)/(1-v/S^2)\), of norm at most \(S\) on \(|v|\le S\) by the disk automorphism formula. Thus for \(k=0\)
\[
          \|H\|\le S |a_0|+C_S,\qquad
                       \|G\|\le C_S A_0(B,0).
\]

For \(s=1\), given any \(\tau>0\) one can choose \(\xi>0\) so that \(\|q\|\le1+\xi\) and
\[
             \sup_{|v|\le1+\xi}(|g_0(v)|+|g_1(v)|)\le1+\tau .
\]
For example take
\[
      g_1(v)=\frac{(1-r v)^{-a}-1}{(1-r)^{-a}-1}
\]
with \(0<a<1\) small, \(0<r<1\) close to one, in that order. On \(|v|\le1\) the ratio \((1-r)^a(1-rv)^{-a}\) has modulus at most one and argument of magnitude at most \(a\pi/2\). It lies uniformly close to the segment \([0,1]\), and the additional affine adjustment in \(g_1\) costs \(o(1)\) as \(r\uparrow1\) for fixed \(a\). Use strict slack, then continuity to choose \(\xi\), also requiring \(r(1+\xi)<1\). The divided factors \(L_i\) have fixed finite norms on this larger disk. With \(\|H_+\|\le d^{-L}+\tau\) from the next section, (EDP8) now proves (EDP3) for sufficiently small \(\tau\). The bound on the first block may depend on the fixed family and tolerance.

## 4. Sharp coefficient on the range of the moving power

Assume \(s=1\). We establish (EDP7) with \(\|H_+\|\le d^{-L}+\tau\) for arbitrary \(\tau>0\). In the analytic closures of the bidisk algebra for regular torus probabilities, use singular sequences of bounded vectors with \(\|M_F^*x\|\to0\). Regular means the densities are bounded above and below by positive constants for each individual test. Then
\[
       \|M_p^* x\|^2\le d^{-2L}
                      \|M_{p B(p)^L}^* x\|^2+o(1).              \tag{EDP9}
\]
Indeed take a free Hilbert space ultraproduct along any putative violation and restrict to the common singular space \(\mathcal K=\ker(M_F^*)_{\mathcal U}\). Adjoints of uniformly bounded analytic multipliers preserve it by commutation. Denote their conjugate-linear representation by \(\pi\). By R231 §§2–3, (MDA1) for these monomials implies that \(T=\pi(p)\) is zero on one summand and unitary on the other, \(\mathcal E\). That summand is reducing for the adjoint actions. The actions of all moving disk algebra contractions of \(p\), in particular \(R=\pi(B(p))\), are normal there. These applications are on the original parent singular spaces. Regularity provides the pure shift model as in R231.

For each **fixed** \(|\lambda|<d\), applying (EDP6) to adjoints on \(\mathcal K\) gives \(T=T(R-\bar\lambda)\pi(W)\), since \(V\) is uniformly bounded. On \(\mathcal E\) this makes \(R-\bar\lambda\) invertible by commutation. Thus \(\sigma(R|_{\mathcal E})\subset\{|v|\ge d\}\). No simultaneous bound as \(|\lambda|\uparrow d\) is required. By normality \(\|R^L T x\|\ge d^L\|T x\|\), proving (EDP9).

For clarity the passage from (EDP9) to an exact algebra lift has two steps. For each \(e>0\), there is \(K_e<\infty\) so that, writing \(D=p B(p)^L\), one has
\[
       M_pM_p^*\le K_e^2 M_FM_F^*
                     +d^{-2L}M_D M_D^*+e^2\,1
\]
uniformly over regular laws. Otherwise use violating unit vectors with budgets tending to infinity and contradict (EDP9). Write the right side as \(C C^*\) using the three scaled blocks. The vector \(C^*(C C^*)^{-1}M_p1\) has norm at most one by the inequality. Approximating in the analytic closure by algebra functions, with all approximation error returned to the last block, gives infimum at most one for the integral of
\[
       |V|^2/K_e^2+d^{2L}|Y|^2+|E|^2/e^2,\qquad p=FV+D Y+E .
\]
For arbitrary laws use R231 §1 and [R232 §1](2026-12-26-recursive-inner-tests-and-an-exactness-obstruction.md). With the data fixed, convolve by a probability density supported in a shrinking neighborhood of the identity, adding a vanishing positive Haar part. Some rotation in that neighborhood attains integrated cost at most \(1+o(1)\) against the original law by averaging. Rotating back the data changes the equation by \(o(1)\) in the second norm by uniform continuity and the integrated budgets. Return that difference to \(E\), proving the same infimum for every law. The convex set of continuous majorants of these costs is upward closed. Separation from the open set strictly below \(1+e\) would give a positive probability contradicting those infima. Consequently one algebra identity has pointwise cost at most \(1+e\).

Finally use \(p=F X_0+p^2 Y_0\) with fixed uniform bounds. Put \(Z=B(p)^L Y\). Then
\[
       p(1-Z)=F X_0(1-Z)+pY_0(FV+E).
\]
Move \(pY_0 E\) to the left and divide by \(1-Y_0 E\). Since \(\|E\|\le e\sqrt{1+e}\) and the bound for \(Y_0\) precedes \(e\), the new last coefficient is \(Y/(1-Y_0E)\) with norm at most \(d^{-L}+\tau\) for \(e\) sufficiently small. This completes (EDP7) at the sharp upper bound. Simply discarding the additive error in (EDP9) would be invalid.

## 5. Necessity and checks

Assume failure of the uniform inverse bound. For any subfamily permitting a nonzero constant \(c\) as a locally uniform limit of \(I_j\circ\alpha_j\) on one axis, the limiting last-coefficient bound is at least \(|c|^{-L}\). In fact a smaller common bound with finite common column budget would give after composition and Montel limits for every fixed parent
\[
                         c=F G+c^M H.
\]
Use the parent precomposed by the inverse automorphism in the varying equations. Now \(\|c^L H\|<1\) with uniform slack, so \(G/[c(1-c^L H)]\) is a common bounded holomorphic inverse. Dilation and correction uses uniform continuity of each individual parent, increasing the bound by at most a factor two, a contradiction. The same argument gives a lower bound \(|c|^{-L}-1\) for any common column budget alone, since \(\|H\|\le1+\|G\|\) by the torus modulus of \(I\).

For \(k=0\) every nonzero \(B(0)\) occurs by fixing \(B\) and taking \(p=z^n,\ n\to\infty\). Every \(c\in\mathcal C\) occurs by taking \(p=z\). For \(k\ge1\) one can use just \(k=1,\ p=z\) to obtain a constant of modulus \(|c|\) for each \(c\in\mathcal C\). Indeed, given \(B_j\circ\alpha_j\to c\), first compose also on the right by a fixed automorphism \(\gamma_i\) tending to a boundary point as \(i\to\infty\). If \(\alpha_j\) itself has a boundary constant limit on a subsequence, the additional composition is unnecessary. Otherwise pass to a subsequence converging to a disk automorphism \(\alpha\), using compactness of its parameter and phase. Choose \(j(i)\) sufficiently large for \(B_{j(i)}\circ\alpha_{j(i)}\circ\gamma_i\) to approximate \(c\) and \(\alpha_{j(i)}\circ\gamma_i\) to approximate \(\alpha\circ\gamma_i\) to \(1/i\) on the disk of radius \(1-1/i\). The latter maps converge to a unimodular constant. This gives the desired modulus for the normalized limits of \(z B_j(z)\). These lower bounds and (EDP3) prove the formulas of §1.

Two examples specify the scope.

* With all \(B=\beta_b\) one has \(d=1\). For \(I=\beta_b(z^n)\), \(b\ne0\), the upper column cost is \(C|b|^{1-M}\) without assuming \(s=1\). Under failure the lower bound for any common column budget over \(n\) is \(|b|^{1-M}-1\). At \(s=1\) the last coefficient can simultaneously have norm at most \((1+\epsilon)|b|^{1-M}\) at that order of column cost with a constant depending on \(\epsilon\). At \(b=0\) both costs are bounded. Inserting even one preceding factor \(z^n\) gives bounded costs for all shifts together. This distinction is consistent with (RIT5).
* For \(B_j(u)=\beta_{1/2}(u^j)\) one has \(d=1/2\). Indeed the only possible constant limits of powers of automorphisms have modulus zero or one. At the origin their hyperbolically normalized derivative is
\[
      \frac{j r^{j-1}(1-r^2)}{1-r^{2j}}\ge r^j,\qquad
                       r=|\alpha(0)| ,
\]
  so convergence to an interior constant forces the value to tend to zero. The value zero is obtained using the identity and \(j\to\infty\). Thus \(I=z^{kn}\beta_{1/2}(z^{nj})\) admits an exact degree-independent lift uniformly in \(j,n,k\). Even in the subfamily \(k\ge1\) the sharp last bound at \(s=1\) under failure is \(2^{M-1}\). In particular preceding powers do not always yield a near-unit last coefficient.

The same diagonal composition gives an independent test of (EDP7). Under failure, (EDP1) is **necessary and sufficient** for uniform finite costs in (EDP7) as \(B,p\) vary independently. Sufficiency is §2. For necessity take \(p=z\), and make its limit a unimodular constant \(\zeta\) while \(B_j\circ\alpha_j\to c\) as above, allowing \(c=0\). One gets \(\zeta=F V+\zeta c^L H_+\) in the limit. At \(c=0\) this implies uniform division. Otherwise the lower bound for the last coefficient is \(|c|^{-L}\). This also verifies sharpness of §4. This necessity concerns the lift of \(p\), and cannot be imposed merely because the target \(I\) has a factor \(p\).

## 6. A test for sharpening a given exact lift

Here is a separate consequence for an arbitrary nonempty family \(\mathscr I\) of one-axis nonconstant finite Blaschke products, with \(s=1\) under failure. Assume **some** uniform finite costs in \(I=F X+I^2 Y\), with the same class of parents as above. Put
\[
 D_*=\inf\{|c|: c\ne0,\ I_j\circ\alpha_j\longrightarrow c
       \text{ locally uniformly},\
       I_j\in\mathscr I,\ \alpha_j\in{\rm Aut}(\mathbb D)\}.
\]
Then \(D_*>0\) and for each fixed \(M\ge2\)
\[
   \lim_{K\to\infty}\sup_{F,I\in\mathscr I}
      \inf_{\substack{I=FG+I^M H\\ \|G\|\le K}}\|H\|
                       =D_*^{1-M}.                               \tag{EDP10}
\]
Here \(F\) ranges over parents independently of \(I\). The lower bound and positivity follow from §5, first using \(M=2\) for positivity. For the upper bound apply R002 (P10) and the packing argument immediately following it to the disk substitutions \(I,I^M\) in the coordinate shift. For every sequence of regular unit singular tests the two squared adjoint norms are the integrals of \(|I|^2,|I|^{2M}\), up to \(o(1)\), against the same derivative energy of total mass at most one. The mass outside the preimage by \(I\) of any fixed neighborhood of the compact set of constant limits tends to zero. Indeed recentering outside that neighborhood gives a fixed positive lower bound on the integral of \(|I'|^2\) on a disk of fixed pseudohyperbolic radius by normal families. Choosing one point per bad Whitney box then gives a packed set by the Carleson bound on \((1-|z|^2)|I'|^2dA\), as in R002 after (P10). On the constant limits, including zero,
\[
                  |c|^2-D_*^{2-2M}|c|^{2M}\le0 .
\]
Shrink the fixed neighborhoods after the sequence limit. This proves (EDP9) with \(I,I^M,D_*\) in place of \(p,p B(p)^L,d\). Apply the two steps after (EDP9), using the assumed lift of \(I\) at doubled powers for exact correction. This proves (EDP10).

The exact lift hypothesis is essential to this method. The sequence \(I_j=\beta_{1/j}(z^{N_j})\) from (RIT5) under failure has \(D_*=1\), yet no common doubling budget. Indeed a constant limit along \(j\to\infty\) is a limit of powers of automorphisms since the shift tends uniformly to the identity, and for bounded \(j\) use bounded degree. Thus no interior nonzero constant occurs. The criterion in (EDP4) detects the nonzero values at zero even when those values themselves tend to zero. The unrestricted theorem remains open.
