# R480. Normality of coercive sums with growing length

28 December 2026. Endpoint. Conditional working proof. The common denominator raised at the end of [R479](2026-12-28-r479-lifting-a-column-of-square-roots-at-the-sector-boundary.md) can be removed on a dense domain. The essential estimate is a lower bound on the real part of a quadratic expression. In the simplest case one can take sums of arbitrarily many analytic functions in a fixed sector of angle strictly less than a half-plane, with no upper bound on their sizes or on the sum.

## 1. Result

Use R479 §1 with the same parents, regular laws, singular Hilbert spaces and two orientations. A parameter \(p\in A=A(\mathbb D^2)\), \(|p|\le1\), satisfies the normality hypothesis here if every moving disk algebra Schur substitution in \(p\) acts normally on every singular space \(K\) of that section. A family satisfies the hypothesis if it holds for every moving selection. Write \(p(u)=(1-u)/(1+u)\) for \(\Re u\ge0\). It is understood that these data are sequences, with arbitrary subsequences allowed.

Let \(u_1,\ldots,u_J\in A\) have \(\Re u_j\ge0\) on the closed bidisk and let the family \(p(u_j)\) satisfy the hypothesis. There is **no** uniform upper bound on the norms of the \(u_j\) or on their number. Put \(b=(\sqrt{u_j})_j\) with principal roots. Suppose \(M\in A^{J\times J}\) has uniformly bounded operator norm, and its action \(C_M=M_{M^{\mathsf T}}^*\) restricted to \(K(J)\) commutes with \(\pi(h)^{[J]*}\) for every moving scalar algebra contraction \(h\) in every test. The brackets indicate a common amplification before ultraproduct passage. This condition holds for constant matrices and for bounded analytic diagonal matrices whose entries have normal action for every moving selection. For the latter use [R339 (UAL6)](2026-12-27-r339-universal-analytic-lifts-of-normal-adjoints.md) and commutation of the approximants, or normal intertwining. It holds also for bounded-length products and fixed sums of these types, with bounded operator norms for the factors.

Then for a fixed \(c>0\)
\[
 \boxed{\quad v=b^{\mathsf T} M b,\qquad
           \Re v\ge c\sum_j |u_j|\quad\text{on }\overline{\mathbb D}^2
      \quad\Longrightarrow\quad p(v)\text{ satisfies the hypothesis}.\quad} \tag{CNS1}
\]
One can use the boundary alone for the lower inequality if all the other assumptions are in place, by separate subharmonicity. Examples include \(M=I\) if each \(\Re u_j\ge c|u_j|\). The terms can even have real part zero on boundary sets when the displayed inequality holds for the aggregate. R479 only gave normality of the unnormalized sum under a uniform absolute size bound. Here the result allows arbitrary subsequent disk operations. Neither statement asserts that an arbitrary \(M\) has the commutation property.

We first show that the restricted action of \(1/(1+\lambda v)\) is normal, for every positive numerical \(\lambda\) varying by index. Absorb \(\lambda\) into the \(u_j\), adjoin the constant term \(u_0=1\), and append an identity block to \(M\). In the proof write \(b,M\) for these new data. Set
\[
       V=b^{\mathsf T} M b,\qquad
   1\le |b|^2,\qquad c_0|b|^2\le\Re V\le |V|\le C_0|b|^2 ,      \tag{CNS2}
\]
with fixed \(c_0>0,C_0<\infty\). Thus \(V=1+\lambda v\) and \(|\arg V|\le\theta<\pi/2\). The affine changes of each \(u_j\) with positive scale and nonnegative real shift are disk algebra substitutions in the Cayley coordinate. We may take \(\Re u_j>0\) even on the boundary, by adding sufficiently small positive constants at each individual index so that both \(|b|^2\) and \(V\) change uniformly by \(o(1)\). This is possible by continuity for each finite list. Keep (CNS2) with fixed smaller and larger constants. The action of \(1/V\) is unchanged in the limit. We retain the index \(0\) in all arrays.

## 2. The domain of the two actions

Fix a test and write
\[
       g=1/V,\quad A_1=\pi(g),\quad a_t=(1+tV)^{-1},\quad
       C_t=C_{a_t b},\qquad E_t=D_{a_t b}^*,\qquad t>0 .
\]
The columns have bounded supremum norm for fixed \(t\) by (CNS2). Thus these maps are defined on the full singular space, with values in \(K(J+1)\). The following identity uses the same analytic scalar in the two columns:
\[
              E_t^* C_M C_t=\pi(V a_t^2)
                                 = A_1(A_1+tI)^{-2}.            \tag{CNS3}
\]
Indeed the first formula is adjoint multiplication of the arrays in reverse order, with \(b^{\mathsf T}M^{\mathsf T}b=b^{\mathsf T}M b\). The second follows by analytic scalar multiplication, since \((g+t)^{-1}\) has norm at most \(1/t\).

For \(x\in K\), let \(\nu_x\) be the weak ultralimit of the pushforwards of \(|x|^2\mu\) by \(V\), in the closed sector of (CNS2) with infinity adjoined, retaining the lower bound \(|V|\ge c_0\). This finite positive measure has mass \(\|x\|^2\) and is independent of representative. Every integral below first uses continuous bounded scalar functions of this variable with \(t>0\) fixed. Put
\[
             I_t(x)=\int\frac{|v'|}{|1+t v'|^2}\,d\nu_x(v'),
\]
using zero at infinity. The physical norm bounds and (CNS3) give
\[
 \begin{split}
    \max(\|C_t x\|,\|E_t x\|)&\le c_0^{-1/2}\sqrt{I_t(x)},\\
    \cos\theta\, I_t(x)&\le
           \Re\langle E_t x,C_M C_t x\rangle
                        \le C_0\|E_t x\|\|C_t x\| .              \tag{CNS4}
 \end{split}
\]
For the first inequality both actions are compressions in pairings with singular vectors of the corresponding physical multipliers by the conjugate column or by the column. For the second, the argument of \(v'/(1+t v')^2\) is between \(-|\arg v'|\) and \(|\arg v'|\), since \(\arg(1+t v')\) lies between zero and \(\arg v'\). This is where the square of the **analytic** factor is useful. Increase \(C_0\) to dominate \(\|M\|\) if needed.

Consequently
\[
 \mathcal D=\{x:\sup_{t>0} I_t(x)<\infty\}
      =\{x:\sup_t\|C_t x\|<\infty\}
      =\{x:\sup_t\|E_t x\|<\infty\}.                             \tag{CNS5}
\]
For the reverse bounds cancel \(\sqrt{I_t}\) in (CNS4) when nonzero. This is a linear space invariant under every \(\pi(h)\) by the \(C_t\) description and under every \(\pi(h)^*\) by the \(E_t\) description. These use the exact intertwinings \(C_t\pi(h)=\pi(h)^{[J+1]}C_t\) and \(E_t\pi(h)^*=\pi(h)^{[J+1]*} E_t\).

On this space both maps have strong limits \(\mathcal C x,\mathcal E x\) as \(t\downarrow0\). Indeed, monotone convergence gives
\(\int_{v'\ne\infty}|v'|\,d\nu_x<\infty\).
The squared norms of differences are bounded by
\[
             c_0^{-1}\int |v'|\,|a_t(v')-a_s(v')|^2\,d\nu_x ,
\]
where \(a_t(v')=(1+tv')^{-1}\), and the integrand is zero at infinity for \(s,t>0\). This tends to zero by dominated convergence. Also \(A_1 K\subset\mathcal D\), because \(C_t A_1=C_{a_t b g}\) has bounded norm uniformly in \(t\), by (CNS2). All these assertions precede any possible identification of the two limiting orientations.

## 3. Comparison on the domain

Use the scale columns \(l,k,a\), spectral variable \(\tau\), and the two maps denoted \(V,W\) in R479 (SBL2), here renamed \(V_0,W_0\) to avoid conflict with (CNS2). Their construction and all norm and approximation statements in R479 §2 use only the individual Cayley hypothesis and the decay of the scale functions, with no uniform bound on the \(u_j\) needed. The same is true of (SBL7), since the finite lists at each test may include all size labels required there. We claim that the same unitary \(U\) of (SBL8) gives
\[
                       W_0\mathcal E x=U V_0\mathcal C x
                                         \quad(x\in\mathcal D). \tag{CNS6}
\]

For a fixed \(L,\eta\) test the left side of (SBL4) with \(C_t,E_t\) in place of \(C_b,D_b^*\). The integrand of (SBL5) contains
\[
 e^n\big(\bar a_t\bar f_L-a_t f_L\big)
       =e^n\bar a_t(\bar f_L-f_L)+e^n(\bar a_t-a_t)f_L .
\]
For the first term use precisely (SBL6)–(SBL7) with the factor \(\bar a_t x\) in place of \(x\). Analyticity of this physical factor is not used in those estimates. Its required squared norm weighted by \(\sum_j|u_j|\) is bounded in the ultralimit by \(I_t(x)/c_0\). Thus the first term in the pairing has modulus at most \(C_\eta\sqrt{I_t(x)/L}\|y\|\), adjusting constants for (CNS2). For the second use
\[
              \sum_{j,n} e^{2n}|f_L(r_{jn})|^2
                \le C_L\sum_j |u_j| ,
\]
since \(e^n f_L(r_{jn})=b_j l(r_{jn}) h_L(r_{jn})\). Its contribution is bounded by
\[
 C'_L\|y\|
      \left(\int |v'|\,|\overline{a_t(v')}-a_t(v')|^2
                                               \,d\nu_x\right)^{1/2}.
\]
For fixed \(t\) the integrand extends with zero at infinity. For \(x\in\mathcal D\) this tends to zero as \(t\downarrow0\), by the finite-part integrability just proved. Take this limit **before** increasing \(L\). Now (SBL4) holds on the given \(x\) with the extra factor \((\sup_t I_t(x))^{1/2}\) in the bound. Let \(L\to\infty\) on the annulus, then \(\eta\to0\), proving (CNS6).

By (SBL2) and the argument of R479 §4 there is a bounded operator \(Q\) on \(K(J+1)\) such that
\[
                 \mathcal E x=Q\mathcal C x,\qquad
                 \mathcal C x=Q^*\mathcal E x
                                     \quad(x\in\mathcal D).
\]
Indeed \(Q=(V_0^*V_0)^{-1} W_0^* U V_0\), and \(Q,Q^*\) are operator norm limits of analytic scalar diagonal actions. Thus both commute with the common amplifications of \(\pi(h)\) and their adjoints. It follows that **both** \(\mathcal E,\mathcal C\) intertwine each \(\pi(h)\) and its adjoint on \(\mathcal D\). For example use \(\mathcal C=Q^*\mathcal E\) for the adjoint, and the given \(E_t\) intertwining, using (CNS5) on the changed input. This step does not claim that \(\mathcal C,\mathcal E\) are bounded on \(K\).

## 4. The resolvent and normality

The operator \(A_1\) is accretive by its physical multiplier pairing. Hence \(\ker A_1=\ker A_1^*\). Indeed either kernel is in the kernel of the positive real part, giving both equations. Put \(K_1=(\ker A_1)^\perp=\overline{\operatorname{ran}A_1}\). We have
\[
              \pi(a_t)=A_1(A_1+tI)^{-1}
                    \longrightarrow P_{K_1}\quad\text{strongly}.
\]
This is clear on the kernel and follows on the range by
\((I-\pi(a_t))A_1=t\pi(a_t)\), with \(\|\pi(a_t)\|\le1\). In particular \(K_1\) reduces every \(\pi(h)\), since this orthogonal projection commutes with them. For \(x\in K_1\), taking real parts of the pairing against \(x\) shows that \(\nu_x\) has no mass at infinity. In fact \(a_t\) tends to one at finite arguments and stays zero at infinity. Thus on \(\mathcal D\cap K_1\) the form
\[
          \mathfrak b(x,z)=\langle\mathcal E x,C_M\mathcal C z\rangle
\]
satisfies \(\Re\mathfrak b(x,x)\ge c_0\cos\theta\,\|x\|^2\) by (CNS4) and the lower bound on \(|V|\). The commutation hypothesis on \(C_M\) and §3 give
\[
               \mathfrak b(x,\pi(h)^* z)=\mathfrak b(\pi(h)x,z).
\]

For \(y\in K_1\) the vector \(z=A_1 y\) belongs to \(\mathcal D\cap K_1\). It is the unique solution there of
\[
           \mathfrak b(x,z)=\langle x,y\rangle
                       \quad\text{for all }x\in\mathcal D\cap K_1 . \tag{CNS7}
\]
Existence follows from (CNS3), since
\(\pi(V a_t^2) A_1=\pi(a_t)^2\to P_{K_1}\) strongly, and uniqueness follows by testing the difference against itself. The preceding intertwining now gives
\(\pi(h)^* A_1 y=A_1\pi(h)^* y\) by the same uniqueness for datum \(\pi(h)^*y\). On the kernel it holds by reduction. Taking \(h=g\) after constant rescaling proves normality of \(A_1\).

## 5. All normalizations and checks

Return to \(v\) of (CNS1). For \(\alpha>0,\ d\in\mathbb R\), both allowed to move, the normalized functions needed are
\[
                           \frac{\alpha}{\alpha+v-id}.
\]
When \(|d|/\alpha\) is bounded these equal \(G/(1-i(d/\alpha)G)\) with \(G=(1+v/\alpha)^{-1}\). The reciprocal of the new denominator is bounded by \(1+|d|/\alpha\) by direct division. Hence their action is normal by the just proved result and inversion of a normal operator commuting with its adjoint. When \(|d|/\alpha\to\infty\) the functions tend uniformly to zero by the fixed sector bound on \(v\). For example if \(|v|\ge |d|/2\) use \(\Re v\ge (c/\|M\|_\infty)|v|\), with \(M=0\) trivial, and otherwise use the imaginary part. The same alternatives hold along any ultrafilter. Disk automorphisms of \(p(v)\) are, up to rotation, twice these normalized functions minus one, by the half-plane change of variable. Apply R337 (NS1) in every test to conclude (CNS1). This also works for parameters taking the value one at boundary points.

For a direct check of (CNS4) with all orientations explicit, the square norm on the right of the physical comparison uses \(|1+tV|^{-2}\), whereas the analytic function in (CNS3) uses \((1+tV)^{-2}\). Their real-part comparison works uniformly **only because** the input stays in a strict sector. For \(V=1+iR,\ t=R^{-2}\), the ratio \(\Re(V a_t^2)/(|V||a_t|^2)\to0\). Separately, the two constants \(u_1=1+iR,\ u_2=1-iR\) have sum 2 in a strict sector but \(\sum|u_j|\to\infty\). Thus a sector bound on just the sum does not give the pointwise domination used above. Neither example is an obstruction to normality, since the examples are constants.

As a consequence, if two nonzero sums \(v,w\) of the indicated types have the hypothesis, one can use their individual Cayley maps in any of the bounded length operations of R338 §6, or iterate (CNS1) to a fixed depth. The proof carries no bound on such depth. The main missing case is a growing sum of positive-real-part inputs with unrestricted imaginary cancellation. One source is a Clark integral of many disk graphs, with terms \((1+y q_j(x))/(1-y q_j(x))\). For a next test, try to use the accretive real energy itself by changing from square-root columns to pairs of analytic defect factors, or obtain a representation with a common sector before applying (CNS1). A result for derived parameters alone still needs a proof transferring the physical parent gap, and the full theorem remains unresolved.
