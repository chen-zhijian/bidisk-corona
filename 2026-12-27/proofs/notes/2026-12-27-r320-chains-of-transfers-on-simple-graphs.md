# R320. Chains of transfers on simple graphs

27 December 2026, endpoint. Working proof under hypothetical failure, extending the mixed-frequency construction of R318 and the division argument of [R316](2026-12-27-r316-division-on-marked-graphs-without-the-endpoint-assumption.md). A single family exhibits transmission of a loss along paths of any fixed length, including in simple graphs with cycles. The marked calculation requires no hypothesis on \(s=S_z(m,\delta)\). Only the identification with physical orders uses \(s\le1\).

## 1. The finite rule

Take a fixed finite simple bipartite graph with \(h\) edges, one circle variable at each vertex, type \(z\) on one side and \(w\) on the other. Each edge \(f\) has two marks \(i_f,j_f\in\{1,\ldots,k\}\), used at the respective endpoints. Give each possible pair of marks a direction, either \(z\to w,\ w\to z\), or none. A directed edge will pass an available positive power from its input (tail) to its output (head). The table may vary with \(k\). First use assignments with distinct marks at each vertex.

To test an edge \(e\), start at each of its endpoints with \(e\) designated as parent. Apply the following procedure.

* At a visited vertex \(v\), if the parent loses to another edge at \(v\), declare a loss.
* Otherwise follow **each** edge other than the parent whose output is \(v\), going backwards to its input, with that edge as the new parent.

An edge survives if no loss is reachable. This can be implemented as a search on pairs (vertex, parent), retaining each pair only once. Write \(W^\to\) for the survivors. Thus \(W^\to\) is contained in the matching of strict winners. On a tree, requiring every parent to win, even beyond the vertices visited, is sufficient for survival as in [R302 (OTR1)](2026-12-27-r302-ordered-conditional-samples-on-alternating-trees.md). When all arrows go from \(w\) to \(z\) the visits from the first endpoint go just one step, as in R318.

Use normalized Haar measures and Euclidean norms. Fix an original sequence of algebra rows \(F_*\) with \(\delta\le|F_*|\le1\) throughout the **closed bidisk** and inverse cost \(1/\lambda\to\infty\). There are composed parents \(F\) with the same gap and length, inverse cost \((1+o(1))/\lambda\), and strictly positive trigonometric polynomial cell densities \(\tilde\rho_{ij}\) with both marginals Haar. Use the law with density proportional to \(\prod_f\tilde\rho_{i_f j_f}\). For this section call an assignment regular if its first indices are all distinct and its second indices are all distinct, including on disjoint edges.

For any nonempty fixed subset \(S\) of edges write \(a=|S|\), \(F_S=\bigotimes_{e\in S}F_e\) and
\(d_b=|S\cap W^\to|\) for the assignment \(b\). As \(k\to\infty\) on a slow diagonal, the following estimates hold uniformly on the regular assignments. Denote normalized expectation by \(\mathbb E_b\). For a single analytic column \(G\) in all the variables, common to these assignments, we can achieve
\[
 \|G\|_\infty\le(1+o(1))C^a,\qquad
 \|\lambda^{-d_b}F_S G-c_b\|_{L^p(\mathbb E_b)}=o(1)
                                      \qquad(1\le p<\infty),       \tag{CTG1}
\]
where \(C=C(m,\delta)\ge1\) bounds the frozen disk inverses as in R316 and \(|c_b|\le1\) can be prescribed arbitrarily. Conversely, on the algebra unit ball of \(L^q(\mathbb E_b)\), \(1<q<\infty\), or the uniform unit ball,
\[
                |\mathbb E_b F_S G|\le(1+o(1))\lambda^{d_b}.     \tag{CTG2}
\]
In particular (CTG1)–(CTG2) determine the exponent even when several tested edges survive.

## 2. Mixed harmonics and choices

Use [R307 §§2–3](2026-12-27-r307-prescribing-the-joint-law-of-the-two-orders.md) with (MG3)–(MG5) of R316. Put \(L=\max(2,\lceil\log(k+1)\rceil)\), and use a modulation
\[
   R_f=L^{-1}+(1-L^{-1})\mathcal F_{L-1}(Z_f),\qquad
               Z_f=t_{\rm out}^{-C_f}t_{\rm in}^{n_f},           \tag{CTG3}
\]
where \(\mathcal F_{L-1}\) is the normalized Fejér kernel of degree \(L-1\), and each \(t\) is the corresponding vertex variable. For an undirected entry put \(R_f=1\). The exponents depend only on the cell, with the following choices. Use \(D_{v,f},L_{v,f}\) for the old degree and lower shift bound of (JL8) in the axis at vertex \(v\) with the mark of \(f\). In this notation \(L\) without subscripts is only the Fejér parameter.

Before the final shear \(\pi_T\), old density degrees on the two axes are bounded by \(M(d_i+1),M(d'_j+1)\) for **both** the probability and row densities, by the common convolution and bracket bounds. Take the pre-shear harmonic \(t_{\rm out}^{-D_f^0}t_{\rm in}^{B_f}\) with \(B_f\) four times \(M(d_i+2)\) or \(M(d'_j+2)\) on the input axis. Take the positive integers \(D_f^0\) for the different directed cells arbitrarily large successively, starting well above all pre-shear degrees and all \(B_f\). After the common shear
\[
       C_f=T D_f^0-B_f,\quad n_f=T B_f-D_f^0,\qquad
                   3D_{{\rm in},f}<n_f<4D_{{\rm in},f}.        \tag{CTG4}
\]
Choose \(T\) sufficiently large after the entire list. We may require \(C_f\) larger than \(100hL\) times every old degree bound and every \(n_g\), and larger than \(100hL\) times each previous \(C_g\). Each \(n_f\) is smaller than the next input shift bound whenever there is a next mark. Require all separated earlier degree bounds times \(10hL\) to be negligible relative to the next shift bound, first fixing \(k,h\). Increase \(T\) to keep every final probability degree below \(T^2-1\).

Write \(\rho_f,V_f\) for the old final cell data. Use the new pair
\[
             \tilde\rho_f=R_f\rho_f,\qquad \tilde V_f=R_f V_f .
\]
Every added term has strictly mixed signs. Its positive frequency exceeds the corresponding shift bound because the positive addition is at least \(3D_{v,f}\) and the old absolute degree is at most \(D_{v,f}\). Thus Haar marginals and the support condition on \(\tilde V_f\) in (JL1) persist. The probability degree condition in (JL1) is lost. The old error \(E_f=F-V_f/\rho_f\) is unchanged. On each new cell we still have
\[
      \|E_f/\lambda-Y_*^*\|_p=o(1),\quad \|Y_*\|_\infty\le1+o(1),
                    \quad FY_*=\lambda,                         \tag{CTG5}
\]
by [R312 (SG1)](2026-12-27-r312-shared-circle-variables-on-simple-graphs.md) and \(R_f\le L\), taking the input limit first for each grid. Here \(Y_*\) is the normalized composed inverse. The conditional errors for the single-edge law on both axes tend to zero by (JL2). Testing (CTG5) on any inverse gives the claimed cost comparison. Since all nonzero powers of \(Z_f\) have zero integral under the old density, on each directed new cell we have
\[
              \int|1-Z_f|^2\tilde\rho_f\,dm_2
                       =2[1-(1-1/L)^2]\le4/L .                 \tag{CTG6}
\]

## 3. Marginals on a graph with cycles

For every regular assignment and each fixed edge \(e\), uniformly in its two endpoint values,
\[
          \int\prod_{f\ne e} \tilde\rho_f\,dm_{\rm others}
                              =1+o(1).                           \tag{CTG7}
\]
In fact expand all modulation polynomials into harmonics, whose total absolute coefficient sum in the product is at most \(L^h\). In each integral replace by 1 the old density factors with neither endpoint fixed. By the proof of (SG2) the cost per replacement is at most \(a_0 B^h\), where \(B\) bounds the old densities and \(a_0\) their maximum centered operator norm. The modulation characters split by vertex and do not affect this bound. Take \(h L^h a_0 B^h\to0\). The remaining old densities form two stars with distinct outside endpoints, by simplicity and bipartiteness.

If a nonzero harmonic has an output at an outside vertex, take there the largest \(C_f\) of these harmonics. Regularity makes the directed cells distinct. By (CTG4) and the choice of the \(C_f\)'s that frequency dominates all other harmonics there and the possible single old density degree. The integral is zero. Hence any nonzero harmonic still contributing must have output fixed and input outside. At that input the edge itself is the only incident edge to a fixed endpoint. No other active harmonic can touch the input, and \(n_f>D_{{\rm in},f}\) kills the term. Thus only zero harmonics remain. The stars integrate to 1. This proves (CTG7), and in particular each edge marginal has density ratio \(1+o(1)\) to its own modified law after normalization. This argument does not require a small operator norm of the centered **modified** individual densities.

## 4. Testing on survivors

For a surviving edge \(e\), the visits in §1 form two disjoint rooted trees with the endpoints of \(e\) as roots. Moreover the sets of visited vertices for distinct survivors are disjoint. Indeed every arriving parent must be the unique highest edge at the vertex. Start all the searches at once, processing each reached vertex once, and consider a first attempted second arrival. At a root the only possible arriving edge is the root edge itself, excluded at its other endpoint. At a nonroot it must be the same directed edge from the same preceding vertex, which has already been processed by that operation. Neither is possible. Edges of the ambient graph other than the traversed ones may still join visited vertices.

Contract all tested rows on nonsurvivors into the analytic column. We claim that in the integral one can successively replace \(F_e\) by \(E_e\) on every remaining edge, exactly. Fix such a replacement. The difference inserts \(\tilde V_e\) in place of the row times its density. The other previously inserted errors do not involve any of the visited variables of this search. Freeze variables outside this search, and use an analytic polynomial column first.

Expand the modulations on edges other than \(e\). For a term contributing to the integral, on every traversed edge \(f\) from a child \(u\) to its predecessor \(v\) the harmonic \(Z_f^\ell\) must have \(\ell\le0\). Prove this from the leaves upward. At \(u\) each edge other than the parent that has output \(u\) leads to a child already treated, so contributes frequency at least \(-D_{u,g}\) there. For each edge \(g\) with input \(u\) the lower bound is \(-(1+4L)D_{u,g}\) by (CTG4), and undirected edges have the old bound. These edges all have earlier marks than \(f\) at \(u\). Their total negative allowance is less than \(L_{u,f}\). If \(\ell>0\), the contribution of \(f\) at \(u\) is at least \(n_f-D_{u,f}>2D_{u,f}\), which forces zero integral in \(u\). This proves the induction. The argument rules out Fourier terms without treating any discarded term as a positive measure.

At either root \(v\) this same bound on the other edges gives total negative allowance less than \(L_{v,e}\). Hence the shifted support condition on \(\tilde V_e\) kills every term. This proves the replacement by uniform approximation and then by continuity in the full second norm, or any fixed finite \(q>1\). Indeed all densities are strictly positive and continuous at each fixed input and the other inserted errors are bounded there. After all replacements the absolute integral on the unit ball is bounded by
\[
              \prod_{e\in S\cap W^\to}
                       \|E_e\|_{L^{d_b q'}(\mathbb E_b)}
                      \le (1+o(1))\lambda^{d_b}
\]
when \(d_b>0\), by Hölder, (CTG5), (CTG7), with \(q'=1\) for the uniform unit ball. For \(d_b=0\) the bound is one directly. This proves (CTG2).

## 5. Sending a power along a path

Let \(N\) be the least \(C_f\) in the cell list when there are directed entries. In either choice of first variable \(t\) on a tested edge, we can arrange a Laurent column \(A_t\) with
\[
      t^N A_t\in A^m,\qquad \|A_t\|_\infty\le C,\qquad
                       \|FA_t-1\|_\infty=o(1).                  \tag{CTG8}
\]
As in [R318 (TSE10)](2026-12-27-r318-sharp-single-edge-error-on-trees.md), choose an angular tolerance \(\alpha>0\) for the pre-shear row \(F^0\) at accuracy \(\tau\to0\). Impose \(1/(\alpha\min_f D_f^0)\le\tau\) before choosing \(T\). In the final variables take a piecewise constant field of frozen disk inverses in the other variable, with error \(\le C\tau\) by continuity, and its Fejér mean of degree \(N\) in \(t\). For angular differences at most \(\alpha/(2T)\), the variation of \(F\) is at most \(\tau\), and the remaining kernel mass is \(O(T/(\alpha N))=O(\tau)\). This proves (CTG8).

On a regular assignment and for a tested edge with a loss already at an endpoint use the analytic column of (MG6) in R316. The norm is at most \(C\) and the pairing is \(1+o(1)\) in every fixed finite mean by (CTG7), (MG3), (MG5), imposing the old errors arbitrarily small for each fixed \(L\).

For a loss reachable only after one or more steps choose a shortest such path from an endpoint \(x_0\), proceeding to \(x_1,\ldots,x_r\) with edge \(f_j\) of output \(x_{j-1}\) and input \(x_j\). At \(x_r\) some edge \(g\) is later than \(f_r\). Use the column
\[
      A_{x_0}\left(\prod_{j=1}^r\overline{Z_{f_j}}\right) H_g ,
      \qquad
      H_g=
      \begin{cases}
       (\bar\xi_{i_g} X_g)^{l_{i_g}}& x_r\text{ of type }z,\\
       (\bar\xi'_{j_g} Y_g)^{l'_{j_g}}& x_r\text{ of type }w .
      \end{cases}                                               \tag{CTG9}
\]
Here \(X_g,Y_g\) are evaluated on edge \(g\) as in R316. At \(x_0\) we gain \(C_{f_1}\ge N\), at an intermediate visit we gain \(C_{f_{j+1}}>n_{f_j}\), and the final power in \(H_g\) is at least \(L_{x_r,g}>n_{f_r}\). These cancellations are valid even with repeated vertices, since the nonnegative net allowances for separate visits add. The column is analytic with norm at most \(C\). The path uses at most \(2h\) steps by the finite search rule. By (CTG6)–(CTG8) and (MG3), the second norm of the pairing error is at most \(2r(1+o(1))/\sqrt L+o(1)\). The uniform bound then suffices for every fixed finite mean.

For each tested survivor use \(Y_*\), whose pairing is exactly \(\lambda\). Take the tensor product over the tested edges. Multiply by the prescribed scalar and glue the columns by the sum in (MG7), putting the assignment columns zero on nonregular assignments. Indeed the full sum of absolute peak weights is at most \((1+\varepsilon)^{2h}\), and on a regular assignment its individual weight differs from one by \(O_h(L^{1/p}\varepsilon)\) in \(p\)-th mean by (CTG7) and (MG3). Require \(\varepsilon=o(\lambda^h/L)\) at a finite exponent tending to infinity. Subtracting the absolute weight of this assignment bounds the cost of all other terms even after dividing by \(\lambda^{d_b}\). This proves (CTG1).

## 6. Mixtures and actual comparisons

Take any grid weights \(p_{ij}\) with all row and column sums \(1/k\), and the single-pair density \(\tilde\rho=\sum_{ij}p_{ij}\tilde\rho_{ij}\). The graph law is the normalized product of these densities. By expansion this amounts to drawing independent marks of law \(p\) and reweighting by the product masses. On regular assignments these masses are \(1+o(1)\) by (CTG7). The other assignments have original probability at most \(h(h-1)/k\) by the union bound. Their masses are at most \(L^h(1+o(1))\) by (SG2) on the **old** densities, with no distinctness assumption there. Thus the total mass tends to one, and the new mark probabilities differ from the independent probabilities by \(o(1)\) in total variation.

At any fixed budget \(K\ge2C^a\), for either the full uniform norm or the second norm on this whole graph law, we obtain
\[
         \inf_G \mathbb E|1-F_S G|^2
                = \Pr_{\rm independent}(S\cap W^\to\ne\varnothing)+o(1).
                                                                 \tag{CTG10}
\]
Put nonregular assignments aside, with any convention for the event on them. For the upper bound take \(c_b=\mathbf1_{\{d_b=0\}}\) in (CTG1), using the uniform bound on all other assignments. For the lower bound expand the square just on regular assignments with \(d_b>0\). The integrated linear term is \(O(\lambda K)\) by (CTG2) at \(q=2\) and Cauchy–Schwarz over assignments, and closure follows by continuity. This lower bound holds for every finite fixed \(K\).

Assume additionally \(s\le1\). For each fixed \(k\), [R313 §4](2026-12-27-r313-zero-sums-for-physical-order-masks.md) applies to the present single-pair mixture. In detail:

* By conditional Jensen the row error of the mixture using the sum of the corresponding row densities has both conditional second norms \(o(1)\), since each modulation is at most \(L\) for this fixed grid and (JL2) holds. The mixture has both marginals Haar and the exact row annihilation. The high masks reading the old later cells at each cut \(D_i<n\le L_{i+1}\) still do so in second mean by domination by \(L\). Choose the lift budget slowly with its product with \(\sqrt L\,(\lambda+o(\lambda))\) tending to zero.
* Therefore (ZSM7) gives the early indicator by the wandering partial sum through \(n-1\) for the new law, even though the old degree bound at that cut is lost. The new law is invariant under the rotations of order \(T^2-1\) in R313 because all modulations were formed before the shear, and both new degrees are smaller than that order. The orthogonality and radial hitting argument there gives (ZSM8) at all grid cuts, whose early probabilities are still \(i/k,j/k\).
* Diagonalize with total probability of bin mismatch on the enlarged single-edge law tending to zero, summing over **all** cuts first. Thus even directions chosen by a changing table are recovered by the bins of the actual labels \(U,V\) of R180. Equation (CTG7) and the negligible exceptional mass transfer that assertion to each edge. Graph probabilities in (CTG10) can equivalently be computed with these physical bins and directions. At any fixed \(K\) the integrated linear error on a mismatched event is \(o(1)\) by Cauchy–Schwarz. No error relative to \(\lambda\) is asserted for this identification.

## 7. A path check

Test the end edge of a path of \(h\ge2\) edges. Use uniform \(p_{ij}=k^{-2}\), with direction \(z\to w\) for even first marks and \(w\to z\) otherwise. In the limit the comparisons are independent fair bits, as are the directions, independently of the comparisons. Indeed the first mark divided by \(k\) and its parity converge jointly to an independent uniform and fair bit by the two Riemann sums. Different edges are independent and the two ends of an edge use independent label coordinates. Each comparison uses its own two coordinates. Ties disappear.

Thus the limiting probability \(P_h\) in (CTG10) satisfies
\[
                P_2=1/2,\qquad P_h=(1+P_{h-1})/4
                          \quad(h\ge3).
\]
At the first vertex of degree two the tested edge must win. Given that, with probability \(1/2\) the next edge points away and the search stops successfully. Otherwise one has to survive the shorter path. The limit as \(h\to\infty\) is \(1/3\), with the law limit taken first at each fixed length. As a separate finite check for \(h=2,\ldots,9\), enumerate binary strings of length \(2h-3\), with \(h-1\) comparison bits followed by \(h-2\) continuation bits. Fail at a zero comparison, stop successfully at the last positive comparison or at a zero continuation following a positive comparison. The success counts were \(1,3,11,43,171,683,2731,10923\), agreeing with \(2^{2h-3}P_h\).

A loss occurring only at the last comparison has positive probability \(2^{-(2h-3)}\) for each such \(h\). Hence these tests exhibit arbitrarily long chains. The event of R302 requiring every comparison has probability \(2^{-(h-1)}\), and the local winning event has probability \(1/2\). No claim is made that (CTG10) is the least possible error over all regular tests on a path. A next test is to allow both directions on one cell. Simply multiplying modulations with small input and large output exponents in opposite directions creates a negative-negative frequency, invalidating the row support argument. The one-pair estimate and strictness remain open.
