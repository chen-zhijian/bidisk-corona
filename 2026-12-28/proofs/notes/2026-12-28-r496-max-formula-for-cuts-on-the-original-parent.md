# R496. A maximum formula for cuts on the original parent

28 December 2026. Endpoint. Conditional on \(S_z\le1\) and failure, we compute the normalized exact lifting norm on the cells of finitely many nearly real cuts. The family can use both axes. Even a cell with ties in the costs of the positive factors has a positive test that recovers its own cost to leading order. We give a dimension-free inequality specifying a remaining error for growing lists.

## 1. Norms and the finite formula

Use the fixed class of R495 and a sequence \(M=L(1)\to\infty\). Extend \(L\) to algebra columns \(U\) of arbitrary length by using one analytic \(m\)-column per component, and the supremum Hilbert–Schmidt norm of the resulting array. Then \(L(U)\le M\|U\|\) by multiplication by an inverse. Also \(L(HU)\le\|H\|L(U)\) for an algebra matrix \(H\) acting on the list of components, using its supremum operator norm. For a scalar \(H\), \(L(HU)\le L(H)\|U\|\) as well.

Take any fixed finite list \(e_1,\ldots,e_d\) with
\[
             \max_i \operatorname{dist}(e_i,[0,1])=o(1),
                 \qquad \max_i L(e_i(1-e_i))=o(M)               \tag{MCF1}
\]
where the first bound is uniform on the closed bidisk. For subsets \(I\subset\{1,\ldots,d\}\), write
\[
              p_I=\prod_{i\in I}e_i\prod_{i\notin I}(1-e_i).
\]
Then \(\sum_I p_I=1,\ \sum_I |p_I|\le1+o(1)\), and \(L(p_Ip_J)=o(M)\) for \(I\ne J\) by a differing factor. Hence \(L(p_I(1-p_I))=o(M)\). For uniformly bounded algebra columns \(U_I\) of common arbitrary moving length,
\[
       \boxed{\quad L\Big(\sum_I p_I U_I\Big)
                          =\max_I L(p_I U_I)+o(M).\quad}         \tag{MCF2}
\]
For the lower bound multiply the sum by \(p_J\), use the cross estimates and \(\|p_J\|\le1+o(1)\). For the upper bound lift \(p_I U_I\) separately within unit slack. Multiply each lift again by \(p_I\) and add. The pointwise absolute sum gives the maximum bound up to \(o(M)\). The error targets \(p_I(1-p_I) U_I\) have total cost \(o(M)\). No sum over the output dimension occurs.

For constants \(u_I\) in the varying Hilbert space, \(L(p_I u_I)=|u_I|L(p_I)\) by a constant unit functional in the reverse direction. The formula also applies to evaluating any fixed scalar polynomial at the cuts by reducing to its values on the Boolean vertices. Indeed \(e_i^n-e_i\) has a bounded multiple of \(e_i(1-e_i)\) as a factor for fixed \(n\ge1\). The assertion extends to fixed continuous functions of the real vertices implemented by any fixed polynomial interpolation. A choice of degree increasing with the parent requires its own estimate.

## 2. Which weights can be computed from inner targets?

Take a fixed number of moving inner \(B_i\) with
\[
                    e_i\in B_i A,\qquad
                    L(B_i(1-e_i))=o(M)                          \tag{MCF3}
\]
and the interval condition in (MCF1). These imply its second condition since \(\|e_i/B_i\|=\|e_i\|\). R495 §2 provides such data for products of any fixed number of powers of disk automorphisms. Use there the nearly real form from R438 on each factor. Multiplying a bounded number of such cuts preserves convergence to the interval.

Put \(B_D=\prod_{i\in D}B_i,\ E_D=\prod_{i\in D}e_i\), with empty products one. We have
\[
               L(B_D)=L(E_D)+o(M)
                     =\max_{I\supset D} L(p_I)+o(M).              \tag{MCF4}
\]
First \(L(E_D)\le(1+o(1))L(B_D)\) by actual divisibility. Next \(L(B_D(1-E_D))=o(M)\) by telescoping against (MCF3), and \(L(B_D E_D)\le L(E_D)\). Finally use \(E_D=\sum_{I\supset D}p_I\). Consequently, if the costs of every immediate strict enlargement of \(D\) are separated below \(L(B_D)\) by a fixed positive fraction of \(M\), then \(L(p_D)=L(B_D)+o(M)\). For ties (MCF4) alone does not determine \(L(p_D)\).

For the ordered list in R495 §3, put \(e_0=1,\ e_{k+1}=0\). Only initial segments have possibly nonnegligible cell cost. Indeed \(e_j(1-e_i)\) for \(j>i\) has lift of cost \(o(M)\) by divisibility by \(B_i\) of \(e_j\). The cell for the initial segment of length \(i\) equals \(e_i-e_{i+1}\) up to a scalar of cost \(o(M)\), by expanding in cells. For the principal union \(e_i\) the cost is \(L(B_i)+o(M)\), which follows by the same argument as (MCF4) on the singleton. Since successive limits \(t_i\) are strictly decreasing, the maximum on the tail starting at \(i\) must come from this initial segment. For arbitrary bounded numerical vectors \(u_i\) we obtain
\[
       \frac1M L\Big(\sum_{i=0}^k(e_i-e_{i+1})u_i\Big)
                      =\max_{0\le i\le k} t_i |u_i|+o(1).        \tag{MCF5}
\]
In particular these differences can each require a fixed positive fraction of the original cost despite all the small ordered cross terms. This uses the original units of \(F\).

## 3. Positive tests for cells, and the aggregate error

For any nonzero scalar \(p\) (not necessarily inner), the proof of (ITC2) gives a probability \(\mu_p\) for which
\[
       L(p)\left|\int U\,d\mu_p\right|\le\int|J|\,d\mu_p
                 \quad(FJ=pU),\qquad
                        d(\mu_p)\le\|p\|/L(p).
\]
For \(p=p_I,\ L(p_I)\ge c M\) with \(c>0\) fixed, this gives
\[
 \int|1-p_I|\,d\mu_p=o(1),\qquad
 \int|p_J|\,d\mu_p=o(1)\ (J\ne I),\qquad
              d(\mu_p)L(p_I)\longrightarrow 1 .               \tag{MCF6}
\]
Indeed take \(U=1-p\), using the small defect cost. The bound on \(\sum|p_J|\) gives both absolute conclusions, using \(\int|1-p|^2\le 1+\|p\|^2-2\Re\int p\). Then \(d(\mu_p)L(p)\ge|\int p|\) by testing lifts. This supplies another proof of the lower bound in (MCF2) for constant vectors, by applying an appropriate constant unit functional before integration. It also separates the cells in variation, with no hypothesis about strict comparisons of inner costs.

For a finite partition \(p_i\in A,\ \sum_i p_i=1\) of any length, numerical or analytic vector coefficients \(U_i\), let
\[
      A_0=\sup\sum_i|p_i|,\qquad
      E=\sum_i L(p_i(1-p_i)),\quad
      D=\max_i\sum_{j\ne i}L(p_i p_j),\quad R=\max_i\|U_i\|.
\]
Writing \(T=\sum_i p_i U_i\), the two elementary inequalities behind the proof give
\[
       L(T)\le A_0\max_i L(p_i U_i)+R E,\qquad
       \max_i L(p_i U_i)\le A_0 L(T)+2 R D .                    \tag{MCF7}
\]
For the second use \(p_i T-p_i U_i=\sum_{j\ne i}p_i p_j(U_j-U_i)\). In the first \(RE\) may be replaced by \(L(\sum_i p_i(1-p_i)U_i)\). In particular for a partition with individually cheap lifts of norm at most \(K\),
\[
                    M\le A_0 K+L\Big(1-\sum_i p_i^2\Big).
\]
For the reverse selectors \(p_i=w_i\) of R493 (RS3) with \(\psi_{i+1}=1-q_{i+1}(e_{i+1})\), the factor \(1-e_{i+1}\) is paid for by \(G_{i+1}\). Individual budgets need bounds on the other factors as well. The finite formula cannot simply be applied to every member of an arbitrarily long chain and then passed to the limit. Neither \(A_0\) nor the aggregate defect is controlled that way. A next test is to bound the aggregate using the shared parent or localize one expensive cell via a radial dilation with bounded loss.
