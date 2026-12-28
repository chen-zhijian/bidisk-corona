# R470. Exact common division at many rotating centers

28 December 2026. Endpoint. Working proof. This uses [R469](2026-12-28-r469-angular-interpolation-and-a-common-background-operator.md) and the simultaneous operators of [R051 (GW2)–(GW8)](2026-12-26-all-graph-widths.md). It gives **exact** division for every Hardy target on this class, with a Haar background. Neither a bound for an unrestricted number of scales of center packing nor a supremum-norm bound for the inverse is claimed.

## 1. Result

Take integers \(n,D\ge1\), a disk inner function \(I\) (unimodular constants allowed), \(u_i\in\mathbb T\) with at most \(b\) entries per equal \(n\)-cell, and \(B,b\ge1\). Use normalized Haar \(m\). At each first boundary point \(z\) use the coordinate \(s=w^D\overline{I(z)}\) and the measures \(\mu_z\) of R469 (AIB1), lifted uniformly to the \(D\) roots. Thus each fiber has a Haar background of mass one and at each \(u_i\) an arbitrary mixture of Poisson laws including an atom, with total mass there at most \(B/n\). For example \(I(z)=z,\ D=1\) includes a positive background and many rotating lines. Write
\[
          d\mu=dm(z)d\mu_z(w),\qquad
          X_\mu=\overline{A(\mathbb D^2)}^{L^2(\mu)} .
\]
Take all measurable assignments, including dependence on \(z\), without any moment hypothesis. For an algebra row \(F\) of length \(m_0\) and closed-bidisk bounds \(\delta\le|F|\le1\), there is a **common** linear division operator on algebra targets such that
\[
  \boxed{\quad F T h=h,\qquad
     \|(Th)(z,\cdot)\|_{\mu_z}\le C\|h(z,\cdot)\|_{\mu_z}
   \quad\text{for a.e. }z\text{ and all assignments at that point}.\quad}
                                                                   \tag{ECD1}
\]
Here \(C=C(m_0,\delta,b,B)\) is independent of \(I,n,D\), the number, spacing and widths of centers, and the assignments. A fixed target has a single product Hardy representative and traces on all the specified graphs. The column is in the completion of the algebra under \(\sup_\mu\|\,\cdot\,\|_\mu\). Each map extends by continuity to \(X_\mu\) at the same cost. On the simultaneous completion it has compatible extensions. These statements retain a Haar term on **both** sides. A target of norm one for a measure without the background need not have bounded Haar norm.

## 2. Local input

Partition into clusters \(C_\ell\) by R469 §3. For each cluster use the operator \(T_\ell\) of R051 with the at most \(2b\) Schur functions \(q_i(z)=u_i I(z)\) there, and root power \(D\). On polynomial targets it solves exactly and has the following pointwise estimates with the same representative, for a.e. \(z\):
\[
 \|T_\ell f\|_{m} \le C\|f\|_{m},\qquad
 \|T_\ell f\|_{\pi_{u_i,T}}\le C\|f\|_{\pi_{u_i,T}}
                     \quad(u_i\in C_\ell,\ 1\le T\le\infty).    \tag{ECD2}
\]
The measures in the last expression are the uniform lifts on \(w\). R051 permits arbitrary mixtures. Only single graph components and Haar are used here.

We detail the dependence on that input. In R051 §3 for a polynomial row the matrices from [A021 Theorem A](../../output/pdf/bidisk-corona-2026-12-24/notes/021-matrix-inverses-on-branched-covers.tex) invert the grouped row \(F(z,S_D(q_i(z)))\) analytically in \(z\) with a uniform column norm. No commutation of those inverses with the cyclic shift is used. For a constant unimodular \(q_i\) use the finite Fourier basis and disk inverses. After multiplication by the accumulated factors \(w^D-q_i\), (GW6) is an estimate of root mean squares at fixed \(z,w^D\), by the unitary root representation. The final product operator in (GW7) uses [R013 (U4)–(U9)](2026-12-26-paraproduct-weights.md), which bounds products of a fixed number of squared differences, uniformly in their degrees. The mixed differences there divide into shifts at most the input frequency plus one, controlled by differentiating the smooth amplitude, and a larger shift removed by induction with cost at most two from its coefficient weight. The passage through (U6) uses decreasing weights. For the single Poisson law here use (GW4a) with boundary center, so the resulting positive sum still uses at most \(2b\) factors. The last term vanishes on the graph, with convergence in the common norm by (GW5). The Neumann correction (GW8) for the actual row uses a polynomial approximation at fixed slack determined only by the bound for \(2b\) factors. Thus (ECD2) uses the **fiber estimates for general inputs** in R051 §§3–4, not merely the constant-target assertion (GW3).

We also need (ECD2) on finite sums of products of \(H^2_z\) functions and algebra functions, including analytic polynomials in \(w\) with \(H^2_z\) coefficients. Such sums admit polynomial approximation in \(L^2_z(C(\mathbb T_w))\). For a fixed input of this kind take approximants with summable differences in that norm. Their output differences are summable in the simultaneous completion of the cluster by (ECD2), and for almost every \(z\) they converge in each fiber norm with the same estimates, by summability of the input suprema there. The limit in Haar gives the representative for all finite widths by absolute continuity, and the values on the finite list of graphs are the graph limits. This proves the indicated extension. Multiplication by a fixed bounded analytic coefficient of \(z\) in an input of this type preserves the class.

## 3. The formula

Take the polynomials \(\chi_\ell\) and \(L\) in (AIB4). Put
\[
 \begin{split}
       P_\ell(z,w)&=w^{LD}\chi_\ell(I(z)/w^D),\\
       M&=2LD,\qquad P_0=w^M-\sum_\ell P_\ell^2 .
 \end{split}                                                       \tag{ECD3}
\]
Use positive indices for clusters. These are physical polynomials in \(w\) with bounded analytic coefficients in \(z\), since the powers fully cancel. Their moduli on each torus fiber equal those of the masks and of the remainder \(R\) of R469. For \(h\in A\) let
\[
    V_< = P^w_{[0,M)} T_0 h,\qquad r=w^{-M}(h-F V_<),
                                                                  \tag{ECD4}
\]
where \(T_0\) is (AIB7). The identity \(h=F T_0 h\) in product Hardy space shows that the numerator has its first \(M\) coefficients zero. In particular \(r\) is analytic. It is also of the input class in §2. Indeed for \(g\in A\) its \(M\)-th backward shift in \(w\) lies in \(A\), by subtracting the initial Taylor polynomial and dividing by \(w^M\), or by boundedness for fixed \(M\) on polynomial approximations. Apply that shift to \(h\) and to each of the finitely many products \(w^j F_l\) multiplied by the corresponding \(H^2_z\) coefficient of \(V_<\). Thus (ECD4) holds for all \(w\) at almost every \(z\), including the graph values. By (AIB2), (AIB7) and \(|F|\le1\),
\[
        \|V_<\|_{\mu_z}+\|r\|_{\mu_z}\le C\|h\|_{\mu_z}.         \tag{ECD5}
\]
This argument produces a divisible residual regardless of how the target is distributed among the two coordinate frequencies.

Use
\[
     \boxed{\quad
       T h= V_< + P_0 T_0 r+
                  \sum_\ell P_\ell T_\ell (P_\ell r).\quad}       \tag{ECD6}
\]
In product Hardy space the pairing is \(FV_<+w^M r=h\). For a graph point in cluster \(\ell\), take the remainder term and all other cluster terms to be zero. The same equation follows there from \(P_\ell^2=w^M\) at the point and (ECD2). All multipliers are taken at the actual boundary argument. The same row occurs in every solve.

## 4. The summation

Work on one good \(z\)-fiber and use the notation of R469. All quantities below except the fixed operators may be tested at arbitrary assignments there. The background term has
\[
                \|P_0 T_0 r\|_\mu^2
                     \le C\|T_0 r\|_{Wm}^2\le C\|r\|_{Wm}^2
\]
by (AIB5), boundedness of the remainder and \(W\ge1\); here \(\mu\) in fiber estimates means \(\mu_z\). Put \(g_\ell=T_\ell(P_\ell r)\), \(c_\ell=W(a_\ell)\). By (ECD2) on Haar and on the designated cluster,
\[
 \begin{split}
 \sum_\ell\big(c_\ell\|g_\ell\|_m^2+
                    \|g_\ell\|_{\sigma_\ell'}^2\big)
 &\le C\sum_\ell\big(c_\ell\|P_\ell r\|_m^2+
                    \|P_\ell r\|_{\sigma_\ell'}^2\big)\\
 &\le C\|r\|_\mu^2 . 
 \end{split}                                                       \tag{ECD7}
\]
The second line uses (AIB6) for the Haar inputs and uniform mask bounds on each designated cluster. In the output, by weighted Cauchy–Schwarz and (AIB6),
\[
         W\left|\sum_\ell P_\ell g_\ell\right|^2
                      \le C\sum_\ell c_\ell |g_\ell|^2 .
\]
For each \(\sigma_\ell'\) retain the \(\ell\)-th term separately and bound the squared norm of the other terms pointwise by
\[
                \left(\sum_{j\ne\ell}|P_j|^2\right)
                                      \sum_j|g_j|^2 .
\]
On the atoms the other terms have specified zero values. Integrating and summing uses (AIB5), paying at most \(C\sum_j\|g_j\|_m^2\). The designated terms are already paid in (ECD7). Together with (ECD5) this proves (ECD1), with no factor from the number of clusters.

## 5. Verification of the simultaneous closure

For fixed finite data the broad part satisfies \(W\le C_{b,B} n\) for all assignments. The map \(u\mapsto P_0 u\) from product Hardy space into the simultaneous completion is bounded for these data by (AIB5) and this broad bound. Indeed first use polynomial \(u\), approximating the finitely many \(H^\infty_z\) coefficients of the product by polynomials in \(H^2_z\). The uniform fiber masses make this an approximation in the required norm. Then use product Hardy convergence. Its graph traces are zero. In the same way \(u\mapsto P_\ell u\) acts from the R051 completion for cluster \(\ell\) to the full one. The costs on its own cluster follow from the local norm, the costs on all other narrow components from (AIB5), and the remaining cost from Haar with the individual broad bound. Apply first to approximating polynomials, then pass to the limit. The zero values chosen on other graphs in §3 are therefore forced by these limits. These arguments also cover \(V_<\) directly. The individual broad bound is used only to identify the closure, never to estimate the norm in (ECD1).

This proves the claimed compatibility on algebra targets and extension by completion. In particular \(h=1\) has an exact solution at uniformly bounded Hilbert cost, since every fiber mass is at most \(1+bB\), and can be approximated by algebra columns simultaneously in the indicated norms. No uniform supremum budget for those approximants is implicit.

## 6. Remaining restriction

The mass and packing use one value of \(n\) and the center functions are constant rotations of the same \(I\). If arbitrary inner functions replace those rotations, polynomial interpolation with coefficients analytic in \(z\) need not be possible. For example two graphs meeting at an interior point with nonzero second coordinate cannot take the distinct prescribed values of (ECD3) there by analytic continuation. For several packing scales a higher delay can also destroy the low-frequency sampling bound at earlier scales. A next test is to keep the earlier graphs exactly solved while adding later scales, or to choose different cutoffs at the different centers.

For the collision test take \(D=1,\ 0<a<1\) and the two functions \(q_1(z)=(a+z)/(1+az),\ q_2(z)=(a-z)/(1-az)\). Their boundary values are separated by a positive constant by injectivity of the automorphism and compactness. If an analytic polynomial in \(w\) with bounded analytic coefficients of \(z\) took the value \(q_1^{LD}\) at the first graph and zero at the second a.e. on the boundary, the same identities in \(z\) would hold inside. At \(z=0\) they contradict \(a^{LD}>0\). This only rules out that interpolation step. The two graphs themselves are within R051.
