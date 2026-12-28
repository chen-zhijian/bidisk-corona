# R302. Ordered conditional samples on alternating trees

27 December 2026. Endpoint. Conditional working proof. Assume \(S_z(m,\delta)\le1\) and the common two-axis tests of [R191](2026-12-26-two-stopped-coordinates.md), as required under failure. Rows have the original gap on the closed bidisk. Both marginals of the strictly positive polynomial test laws \(\mu\) are Haar. In each direction we have (19) of [P01](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex). In particular, with one error row \(E\) of second norm \(o(1)\) we have \(\int(F-E)G\,d\mu=0\) for every algebra column. We use the stronger conditional estimates in (19) to invoke [R180](2026-12-26-order-on-conditional-fiber-samples.md) in both directions.

## 1. Orders and conclusions

On a **fixed finite bipartite tree** use one circle variable \(\xi_v\) per vertex, of type \(z\) or \(w\). Draw one with Haar law, then draw neighbors outwards by the corresponding conditional distributions of \(\mu\), independently given their predecessors. Denote the joint law by \(\Pi\). Relative to product Haar its density is the product of the edge densities, so it is independent of the initial vertex and has edge marginals \(\mu\). Write \(L_{v,e}\) for the label of the sample across edge \(e\) at vertex \(v\), i.e. \(U\) for \(v\) of type \(z\) and \(V\) for type \(w\). The labels at a vertex are independent uniforms conditional on its variable. No independence across vertices is needed.

Root the tree at an **edge** \(e_0\). At each vertex \(v\) the edge toward the root is its parent edge \(p(v)\), equal to \(e_0\) at either endpoint. All remaining incident edges are child edges. Let \(\mathcal O\) be the event that the parent edge is latest at each vertex, i.e. its label there strictly exceeds every child label there. Write \(F_0\) for the row evaluated at the root edge. Then
\[
  \sup_{\|G\|_{L^2(\Pi)}\le1}
           \left|\int_{\mathcal O} F_0G\,d\Pi\right|=o(1) .     \tag{OTR1}
\]
Columns are analytic in **all** variables in the algebra or its second norm closure. One may insert any fixed continuous function of all labels or any fixed step function on finitely many label boxes. In particular the product density on a path may alternate between the two disintegrations an arbitrary fixed number of times.

Alternatively root at a **vertex** \(o\), dropping the order condition there and keeping the parent rule elsewhere. Write \(\mathcal O_o\) for this event and
\(M_o=\max_{e\ni o} L_{o,e}\), zero if no children. If \(o\) has type \(z\) and \(a\) is any moving algebra contraction of **all** the tree variables, the realization \(U^0\) in [R188 (RSS1)](2026-12-26-the-range-on-every-stopped-slice.md) satisfies
\[
       \int_{\mathcal O_o}
          (\Re U^0(\xi_o,a)-M_o)_+\,d\Pi=o(1).                  \tag{OTR2}
\]
Use the symmetric formula with \(V^0(a,\xi_o)\) for type \(w\). This gives a comparison for substitutions of unbounded degree. The branch order below \(o\) matters in the proof.

## 2. One stop per vertex

At a vertex with children impose a fixed rational cut \(0<t_v<1\), requiring all child labels there at most \(t_v\), and the parent label greater than \(t_v\) when a parent is present. At a vertex without children omit the cut, except that a vertex root can always have a cut. Denote the resulting event by \(C\). Independently given all the variables, draw at each cut the appropriate Brownian hit \(b_v\) of level \(t_v\) conditional on exit \(\xi_v\). The joint law is
\[
             d\Lambda=d\Pi\prod_v P_{b_v}(\xi_v)\,d\beta_{t_v}(b_v)
\]
with the product over cuts and the disk model appropriate to the type. Each kernel has mass one by (OSF4). For a vertex root with cut put
\(D_o=(\xi_o-b_o)/(1-\bar b_o\xi_o)\).
For measurable algebra tests depending on **all the hits**, of joint second norm at most one, we claim
\[
 \begin{array}{ll}
    \displaystyle\int_C F_0 G\,d\Lambda=o(1) &\text{for an edge root},\\[2mm]
    \displaystyle\int_C D_o G\,d\Lambda=o(1) &\text{for a vertex root with cut}.
 \end{array}                                                    \tag{OTR3}
\]
The second formula uses scalar tests. No uniform pointwise bound on a conditional budget is imposed.

For each cut use its wandering function \(W_{b_v}\) (called \(V_b\) in R180) and its filter \(Q_{b_v}\). On the parent edge replace the late indicator by \(1-Q_{b_v}\). On each child edge replace the early indicator by \(\bar W_{b_v}\), evaluated in the model based at \(v\). Each individual replacement on the physical edge and its one hit has second norm error \(o(1)\) by (OSF3), (OSF6) and the comparison in §5 of R180. The late factors are bounded by three. Each early factor has squared integral \(t_v\) over its child variable with its physical conditional law for fixed hit and almost every parent variable. All choices can be made jointly measurable as there.

The **whole product** replacement has second norm error \(o(1)\). Work from the leaves toward the root, processing all replacements at a given vertex before going to its parent. For an edge root process its two endpoints last in either order. In a telescoping error term, discard all bounded factors at a fixed cost and keep the one difference and the already inserted early factors. All inserted early factors point from a vertex to one of its children. None has the edge of the difference, and none points from a strict ancestor into the subtree being processed. In particular on the root edge itself neither endpoint ever inserts an early factor. Integrate squared factors from the outer leaves inwards. After integrating its descendants one may remove a child hit by its mass-one identity, then integrate the child variable using the conditional squared integral at most one. This leaves just the single-edge error after integrating unrelated variables. For a difference on a child edge remove its descendants first, retaining that child variable. This proves the assertion without a fourth moment of any wandering function. The same integration gives an absolute bound depending only on the tree for the second norm of the replacement product \(J\).

For fixed hits eliminate all vertices except the root edge or vertex from the outside in. For a polynomial test the conditional integration of a child variable against the conjugate wandering function on its incoming edge gives an analytic coefficient at the parent, since
\[
      \int u^l\overline{W_b(\xi,u)}\,d\mu_\xi(u)
                        =X(b)^*A_{u^l}(\xi)X(\xi),\quad l\ge0 . \tag{OTR4}
\]
Here and below the coordinates in the notation are exchanged when needed. At the child itself the factor
\(P_c(\xi_{\rm child})(1-Q_c)\) from its own cut extends analytically in both edge variables by cancellation of the pole at \(c\), as in (OSF11). It is an algebra function for the fixed hit. If the child has no cut this factor is one. Thus it may be included **before** taking (OTR4). One justification using only second norms is to work throughout in the analytic closure for the reduced tree. Multiplication by a fixed canceled factor is bounded there. The map in (OTR4) is contractive between the full and reduced second norms by conditional Cauchy–Schwarz, and the bounded analytic coefficients of the remaining parent variable are approximable there by polynomials because its marginal is Haar. Fixed hits have bounded positive Poisson densities, with bounds allowed to depend on the test and the hit. This proves elimination by density.

For an edge root both remaining Poisson factors, if present, cancel against their own late factors. The result pairs to zero against \(F-E\) by (19). In the original joint integral the \(E\) term costs at most \(\|G\|_2\|EJ\|_2=o(1)\), since conditional on the root edge the squared product has bounded integral by the same leaf estimate. For a vertex root the remaining factor \(P_{b_o}D_o\) annihilates analytic functions on the circle by Poisson evaluation. These calculations prove (OTR3) after averaging. All products with the original test are integrable by the second norm estimates. 

To insert the deterministic label factors stated after (OTR1), first approximate continuous functions by polynomials and use the simultaneous bounded analytic realizations (OSF10) on each physical edge, whose marginal is unchanged in \(\Lambda\). For a box use continuous approximants in second mean, since every individual label has exactly uniform distribution. The errors on the original indicator integrals are bounded by Cauchy–Schwarz. Consequently finite unions and intersections of admissible cuts can be handled by subdividing into disjoint boxes, retaining one set of cuts for each piece and using the extra indicators as multipliers. A grid of mesh \(1/k\) misses at most \(O_{\rm tree}(1/k)\) of the ordered event by conditional independence at each vertex. First pass to the test limit for fixed \(k\), then increase \(k\). This proves (OTR1). For the vertex version the same procedure keeps a prescribed root cut \(t\), its hit and the original dependence of \(G\) on this hit, while exhausting all other order conditions.

## 3. Substitution and comparison

Take a bounded algebra function \(g\) of all variables, with \(\|\Im g\|_\infty=o(1)\), and write \(g_b\) for substitution of \(b=b_o\) only into the root variable. By the vertex version with cut \(t\),
\[
 \int_{\mathcal O_o\cap\{M_o\le t\}} |g-g_b|^2\,d\Lambda=o(1).     \tag{OTR5}
\]
Indeed use \(G=(g-g_b)^2/D_o\), an algebra function for each hit by division, uniformly bounded on the torus, and \(|u|^2=\Re u^2+2(\Im u)^2\). Only the root hit law need be retained here. Taking \(g=U^0(\xi_o,a)\), (RSS1) bounds \(\Re g_b\) by \(t\) up to an error tending to zero in first mean, since the hit marginal is \(\beta_t\) and the bound holds on the whole second disk. Use fixed upper grid endpoints for \(M_o\), the global upper bound \(1+o(1)\) on the last bin, and refine the grid after the limit. This proves (OTR2), including \(M_o=0\).

Now return to the edge root \((z,w)\), here denoting its actual variables. Remove the root edge and take any algebra contraction \(a\) of the variables in the component of \(z\), including \(z\) itself. On \(\mathcal O\), put \(d=|w-a|\), \(h(x)=\min(x,1/x)\) for \(x>0\), \(h(0)=0\). For dyadic \(n\ge1\) take the arrays of [R172 (AT5)](2026-12-26-analytic-substitution-on-singular-laws.md) for this original parent, with delay \(K n\), fixed \(K\ge8\), and the slack tending to zero sufficiently slowly relative to the error in (OTR1). Then
\[
      \Pi(\mathcal O\cap\{d=0\})+
         \int_{\mathcal O}\sum_n h(nd)|1-q_n(z,w)|\,d\Pi=o(1).  \tag{OTR6}
\]
This includes the star comparison in [R181 (AK6)](2026-12-26-distance-from-analytic-kernels-and-earlier-samples.md), with a slow choice adapted to the tree. There is a symmetric statement for the other component. No extra parent row or moment assumption on the substituted law is needed.

Here are the details of the application of R172. Its (DL1) follows on the restricted measure from (OTR1). The proofs of (AT6), (AT7) and (AT2) use just the fixed \((z,w)\) arrays and uniform-norm analytic columns after adjoining extra variables. In particular they work directly on this subprobability. For (AT6) the positive masks \(\theta_{n/B}(a/w)\) from [R171 (DL5)](2026-12-26-localization-at-the-distance-to-a-graph.md) multiply \(q_n(1-q_l)\) or \(q_l(1-q_n)\), \(l=n,2n\). The negative powers and the delayed lift of the complementary factor consume at most \(4n\) powers and the masks have uniformly summable moduli. The same positivity, adjacent-scale comparison and two dyadic tails as there give an indicator \(P\), zero at \(d=0\), with
\[
        \int_{\mathcal O}\sum_n h(nd)|q_n-P|\,d\Pi=o(1).
\]
The sum \(\sum_n\theta_n(a/w)q_n\) approximates \(P\) in first mean on the event by (AT7), with bounded analytic finite truncations. By [R168 (AS1)](2026-12-26-angular-sum-on-any-analytic-graph.md) the difference \(U^0(z,w)-U^0(z,a)\) splits to arbitrary uniform precision into \(D_n\) divisible by \(w^{r_n}\), \(r_1=0,\ r_n=n\) otherwise, and \(|D_n|\le C h(nd)\) (the first bound also works for \(1<d\le2\) by increasing \(C\)). The auxiliary variables enter by substitution only. Inserting \(q_n\) in this sum changes its pairing against \(1-P\) on \(\mathcal O\) by \(o(1)\). Indeed replace \(P\) by a bounded truncation on the bounded difference, then use (OTR1) with the column \(\sum J_n D_n/w^{r_n}\) times the complementary truncation, of norm at most \(C'\sup_n\|J_n\|_\infty\). The inserted sum pairs to \(o(1)\) by the indicator estimate. Thus
\[
        \int_{\mathcal O}(1-P)\Re(U^0(z,w)-U^0(z,a))\,d\Pi=o(1).
\]
By (OTR2) on the \(z\)-component and the unchanged component marginal, the difference in this integral is at least \(U(z,w)-M_z\) up to an error with vanishing first mean on \(\mathcal O\). Here \(M_z\) is the maximum child label at the root endpoint \(z\). For fixed \(\eta>0\), the mass on \(\mathcal O\) with this positive gap below \(\eta\) is at most \(\eta\) by conditional uniformity given \(z\) and the child samples there, discarding the other restrictions. Hence \(\int_{\mathcal O}(1-P)\,d\Pi=o(1)\). This gives (OTR6).

As in (AK7), for any fixed nonnegative integer \(M\),
\[
        \sup_{(H_n)}\sum_n
          \left|\int_{\mathcal O} F_0 H_n\,d\Pi\right|=o(1),
 \qquad w^{Mn}H_n\in A_{\rm tree}^m,\quad
                 \int\sum_n |H_n|^2/h(nd)\,d\Pi\le1 .            \tag{OTR7}
\]
Use finite lists and zero numerator at zero weight. Insert the \(q_n\) for \(K\ge\max(8,M)\) and apply Cauchy–Schwarz with (OTR6). The inserted sum with arbitrary phases is analytic with bounded second norm by \(\sum h(nd)\le C\). Apply (OTR1).

## 4. Limits of the conclusion

Every depth and branching count here is fixed before the test limit. At a star the order has probability the reciprocal of the number of edges. For a general tree the order can depend on the joint label law, so no product formula for the mass was used. The contraction in (OTR6) does not see the opposite component. A cycle would have no leaf at which to use (OTR4). The result does not establish strictness. A next test is to use the vertex comparison on paths to constrain the two labels of a cross pair, accounting for which incident edge is later at each internal vertex.
