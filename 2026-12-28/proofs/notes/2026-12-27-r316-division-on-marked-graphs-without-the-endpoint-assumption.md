# R316. Division on the marked graphs without the endpoint assumption

27 December 2026, endpoint. Working proof conditional on **failure alone** at fixed \(m,\delta\). We refine the choice of the composed parents of [R307](2026-12-27-r307-prescribing-the-joint-law-of-the-two-orders.md). This permits one bounded analytic column for all assignments of the marks. It gives the exponent of the norm of the testing functional even for products with losing edges and directed cycles. We use two features of the construction before dispersion, concentration near prescribed points and the scale of variation on the corresponding arcs. The latter plays the role of the slow arc in [R314 (IP5)](2026-12-27-r314-why-separated-laws-can-require-a-change-of-parent.md).

## 1. Estimates with a common column

Use probability Haar measures and Euclidean norms. Start with any sequence of bidisk algebra rows \(F_*\) satisfying \(\delta\le |F_*|\le1\) on the **closed bidisk** and with inverse costs \(1/\lambda\to\infty\). Fix \(C=C(m,\delta)\ge1\) bounding the disk algebra inverse norms of all frozen slices (allow slack to obtain an actual inverse, as in R314 §4). For any fixed grid size \(k\) choose the rows \(F\), positive polynomial densities \(\rho_{ij}\) with both marginals Haar and all the other data of R307 (JL1)–(JL3). Additional choices will be made below.

Use a finite simple bipartite graph of \(h\) edges, with the shared circle variables and laws of [R312 (SG2)](2026-12-27-r312-shared-circle-variables-on-simple-graphs.md). For an assignment \(b=((i_e,j_e))_e\) let \(\mathbb E_b\) denote expectation under normalized product density \(\prod_e \rho_{i_e j_e}\). A **loss** at an endpoint means some other incident mark on that axis is strictly larger. Let \(A_b\) consist of all edges having **no loss**. If there is a unique highest mark at each vertex of positive degree then \(A_b=W_b\), the set of strict winners as defined in R312. For arbitrary ties a strict winner is still in \(A_b\).

Fix a nonempty edge subset \(S\), \(a=|S|\), and the row \(F_S=\bigotimes_{e\in S}F_e\). Write \(d_b=|S\cap A_b|\). There is a **single** algebra column \(G\) in the vertex variables such that
\[
 \|G\|_\infty\le C^a(1+o(1)),\qquad
 \max_b\|\lambda^{-d_b}F_S G-1\|_{L^p(\mathbb E_b)}=o(1)
                      \qquad (1\le p<\infty).                  \tag{MG1}
\]
One may prescribe an arbitrary scalar of modulus at most one on the right instead of 1, independently for each assignment, with the same bound and a single column for the table. The norm constant has no dependence on \(k,h\). The starting index and the choices of rows and laws can depend on them. No physical order comparison is assumed here.

In particular, when each vertex has a unique maximum, for the norm \(D_{b,q}\) of \(G\mapsto\mathbb E_b F_S G\) on algebra columns with full \(L^q(\mathbb E_b)\) norm at most one, \(1<q<\infty\), or on the uniform unit ball, we get
\[
 (1-o(1))C^{-a}\lambda^{d_b}\le D_{b,q}
                   \le (1+o(1))\lambda^{d_b}.                 \tag{MG2}
\]
For the upper bound contract the nonwinning tested rows into the column and apply (SG4) on the remaining matching. At exponent zero use Hölder alone. If \(S\) contains only strict winners, the sharper constant in (SG5) applies. For a general assignment with ties the upper exponent here is only the number of **strict** winners in \(S\).

## 2. Additional choices in R307

For a fixed input, fixed grid and fixed finite accuracy requests, write
\[
 F=F_1(X,Y),\quad F_1(u,v)=F_*(\phi(u),\psi(v)),\quad
 (X,Y)=\Pi\circ\pi_T
\]
as in (JL6) and R307 §3. In particular, before the final shear \(\pi_T=(z^T w,zw^T)\),
\(\Pi=(z^M w^J D,z^J w^M D^H)\) with \(D\) a rational inner function holomorphic past the closed bidisk. In this section \(Y\) denotes the second coordinate of this map. Set \(L_i=TM l_i\), \(L'_j=TM l'_j\) as in (JL8).

We may impose, for the single-edge law \(\rho_{ij}dm_2\),
\[
 \begin{split}
 &X\in z^{TM}A,\quad Y\in w^{TM}A,\qquad
 \|(\bar\xi_i X)^{l_i}-1\|_p+
             \|(\bar\xi'_j Y)^{l'_j}-1\|_p=o(1),\\
 &\big\|B_i(X) B'_j(Y)-1\big\|_p\le \varepsilon,\qquad
 \sum_{u,v}|B_u(X)B'_v(Y)|\le(1+\varepsilon)^2
                                      \quad\text{on the torus}. \tag{MG3}
 \end{split}
\]
Here the \(\xi_i,\xi'_j\) are the arc centers in R307, \(B_i,B'_j\) are the disk peaks denoted there by \(b_i,b'_j\), and \(\varepsilon>0\) can be arbitrarily small for the given input. We can also demand that on cell \(i,j\) the sum of the absolute values of all the other peak products has \(p\)-norm at most \(4\varepsilon\), by the last two estimates for \(\varepsilon<1\). All these finite accuracy choices can be made for one arbitrarily large finite \(p\) at each input.

There are positive numbers \(\kappa_i,\kappa'_j\) and arcs \(I_i,I'_j\) about the corresponding centers such that, with probability \(1-o(1)\) on that cell, \(X\in I_i,\ Y\in I'_j\). On this event,
\[
 \begin{split}
 &\sup_{|\theta|\le\kappa_i/(TM)}
         |F(e^{\mathrm i\theta}z,w)-F(z,w)|=o(1),\\
 &\sup_{|\theta|\le\kappa'_j/(TM)}
         |F(z,e^{\mathrm i\theta}w)-F(z,w)|=o(1),\\
 &\min_{i<k} l_{i+1}\kappa_i\to\infty,\qquad
                 \min_{j<k} l'_{j+1}\kappa'_j\to\infty .        \tag{MG4}
 \end{split}
\]
The following details ensure the order of the choices.

1. Fix all the peaks before the automorphisms, making the off-arc bounds and the slack in (JL6) as small as needed, also for the original tolerances of (JL7). For a given \(l_i\), choose a small fixed arc \(I_i\) about \(\xi_i\) with closure inside its peak arc. There \(B_i\) and \((\bar\xi_i u)^{l_i}\) are as close to 1 as desired, by continuity. Take \(\tau_i\) small and then \(d_i\) large so that the rotated point \(\theta Z\) of R307 lies in a still smaller arc with arbitrarily high probability. Retain (JL7). This uses concentration as \(\tau_i\downarrow0\) and then Fejér convergence. Treat the primed list independently.
2. On the larger peak arc the sum of the terms other than \(B_i\alpha_i^{-1}\) in the numerator of (JL6) is uniformly small on the circle, independently of the later automorphisms. Thus we can choose \(0<\kappa_i<1\) so that the oscillation of \(\phi\) at angular distances at most \(4\kappa_i\) starting in \(I_i\) is sufficiently small for the uniform continuity of the fixed \(F_*\). Use continuity of the single known term, the distance to the arc boundary and the small off-arc error chosen in step 1. The desired oscillation error tends to zero. Choose \(l_{i+1}\) sufficiently large **after** this choice and \(d_i\), imposing both the separation of R307 and the last line of (MG4). The second axis is independent.
3. The positive admixture in R307 can be arbitrarily small. To transfer concentration to \(X,Y\) choose continuous cutoffs on the old torus equal to one on the smaller arcs and supported in \(I_i,I'_j\). Include uniform trigonometric approximations to their products with the old probability densities \(P_{ij}\) in the finite list used for dispersion. Indeed the integral of such a product at \(\Pi\) differs arbitrarily little from the old integral. Its polynomial approximation after composition is uniformly close to its bracket polynomial, whose constant coefficient is exactly the old mean by the frequency choices in R307 §3. Replacing \(P_{ij}\circ\Pi\) by \([P_{ij}]\) also costs arbitrarily little. The final shear preserves Haar integrals. This proves the required concentration, at accuracy as small as needed even for the \(p\)-th powers in (MG3). The divisibilities in (MG3) follow from the monomials.
4. The angular Lipschitz constants of \(X,Y\) in their own variables are at most \(3TM\), and those in their opposite variables can be bounded by \(\eta TM\) with \(\eta>0\) arbitrarily small. Indeed before the shear the two diagonal derivative bounds are \(M+O(1)\), and the off-diagonal bounds are \(O(1)\), with the constants depending only on \(J,D,H\) already chosen. Apply the chain rule, choosing \(M\) and then \(T\) large. These are circle-valued maps on the torus, so integration along an arc gives the angular bounds. Require \(\eta\) smaller than every \(\kappa_i,\kappa'_j\). The choices of step 2 now give (MG4), including the effect on the other axis.

These steps are compatible with (JL1)–(JL3), including any fixed initial list of exponents in (JL3). The size of an upper bound for the old densities is known before requiring any line dispersion.

## 3. A column for a loss

For \(i<k\) take \(n=L_{i+1}\). There exists \(R_i\in z^{-n} A^m\) on the torus such that
\[
 \|R_i\|_\infty\le C,\qquad
           \|F R_i-1\|_{L^p(\rho_{ij})}=o(1)\quad(1\le j\le k). \tag{MG5}
\]
Indeed take a piecewise constant field in the angle \(\zeta\) of disk algebra inverses in \(w\), using a finite partition by sufficiently short arcs for the fixed final row \(F\). At each \(\zeta\) the chosen column \(J_\zeta\) satisfies \(\|J_\zeta\|\le C\), \(\|F(\zeta,\cdot)J_\zeta-1\|_\infty=o(1)\) by uniform continuity. Let \(R_i\) be its Fejér mean of degree \(n\) in that angle. The kernel is positive and normalized. On the event of (MG4), compare \(F(z,w)\) and \(F(\zeta,w)\) inside the integral. The part at angular distance at most \(\kappa_i/(TM)\) costs \(o(1)\) and the remaining mass is \(O(1/(l_{i+1}\kappa_i))=o(1)\) by the Fejér kernel bound. Use the constant bound \(1+C\) for the error on the exceptional event. This proves (MG5) for every fixed \(p\), with arbitrary finite accuracy possible for each prescribed \(p\). The primed version interchanges variables.

For a prescribed assignment and a tested edge \(e\) losing in the first coordinate to edge \(f\), with \(i=i_e<i_f\), take the column
\[
             R_i(z_e,w_e)\,(\bar\xi_{i_f}X(z_f,w_f))^{l_{i_f}} .
                                                                    \tag{MG6}
\]
The common variable \(z_e=z_f\) has delay at least \(L_{i_f}\ge n\) in the second factor. Thus (MG6) belongs to the graph algebra and has norm at most \(C\). Its pairing with \(F_e\) tends to one in every fixed \(L^p(\mathbb E_b)\) by (MG3), (MG5) and the marginal comparison (SG2). At a loss in the second coordinate use the primed data. Each loss can be assigned independently to either available endpoint and any later competitor. Products remain analytic even if edges supply powers for one another.

For an edge with no loss, take \(\lambda\) times the composition of an original algebra inverse within a factor \(1+o(1)\) of the infimum. Its pairing is identically \(\lambda\) and its norm at most \(1+o(1)\). Tensor the columns over \(S\) to get \(G_b\). The pairing divided by \(\lambda^{d_b}\) is exactly the product of the losing pairings, so it tends to 1 in \(p\)-th mean without a rate requirement on (MG5).

## 4. Getting rid of dependence on the assignment

For scalars \(|c_b|\le1\) put
\[
 U_b=\prod_e B_{i_e}(X_e) B'_{j_e}(Y_e),\qquad
                        G=\sum_b c_b U_b G_b .                  \tag{MG7}
\]
On the full graph torus the sum of absolute weights is at most \((1+\varepsilon)^{2h}\). On assignment \(b\), \(\|U_b-1\|_p=O_h(\varepsilon)\) by (MG3) and (SG2), and the \(p\)-norm of the sum of the other absolute weights is \(O_h(\varepsilon)\) by subtracting \(|U_b|\) from the full bound. We may take \(\varepsilon=o(\lambda^a)\), at an exponent tending to infinity. After division by \(\lambda^{d_b}\) the unwanted terms are still \(o(1)\) in each fixed \(p\)-th mean. This proves (MG1) with the prescribed scalars and hence (MG2). No unbounded sums of inverse norms occur.

## 5. Uniform budgets and limitations

For any fixed finite list of graphs and grids all required accuracies can be imposed at once for a given grid by taking the most stringent finitely many choices. For slowly increasing \(h,k\) and fixed \(a\) one can take a diagonal, with a common budget \(2C^a\). Set \(c_b=1\) when \(S\cap A_b=\emptyset\) and zero otherwise. If the assignment law puts \(o(1)\) mass on ties at the maximum, we get
\[
             F_S G=\mathbf1_{\{S\cap W_b=\emptyset\}}
                              +o_{L^2}(1).                       \tag{MG8}
\]
Here one may mix the normalized laws arbitrarily. Also one may normalize a mixture of the unnormalized laws, by (SG2) and the diagonal. At any fixed budget the reverse lower bound for integrated squared error is the probability of a tested strict winner minus \(o(1)\), by contracting into one specified winner at each such assignment, applying (SG4) with \(q=2\), and using Cauchy–Schwarz on the mixture. Thus the budget \(2C^a\) suffices to achieve that limiting error on these special marked laws. For instance on a star of \(h\) edges with independent uniform first marks take \(k\gg h^2\). A single tested edge has squared error \(1/h+o(1)\) at budget \(2C\). No assumption on \(s\) was needed.

When \(s\le1\) one can also impose (JL10) and use the physical comparisons of [R315](2026-12-27-r315-division-on-losing-edges-and-the-exact-limiting-error.md) at absolute accuracy by the usual diagonal. The present construction does not give its uniform distance to the real segment on the whole torus. The relative assertion (MG1) is for the prescribed marks only.

A difficulty in using the star estimate on the old pair is visible already in (MG6). Integrating the competitor against its conditional law can supply a function close to one on the boundary in second mean, while the analytic power delay used to cancel \(z^{-n}\) is lost. A next test is to estimate conditioning of the columns on successive subalgebras of the sampled graph and the size of this loss in the Fourier gaps. Neither division on the original single pair nor strictness is proved.
