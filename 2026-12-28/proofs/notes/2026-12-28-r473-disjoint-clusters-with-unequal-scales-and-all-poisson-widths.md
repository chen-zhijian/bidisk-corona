# R473. Disjoint clusters with unequal scales and all Poisson widths

28 December 2026. Endpoint. Working proof. We combine [R472 (DAG3)](2026-12-28-r472-gluing-exact-division-on-disjoint-angular-arcs.md) with the finite graph method. All estimates concern exact Hilbert space division, including nonconstant targets.

## 1. Statement

Use the row, nonconstant inner function \(I\), integer \(D\), uniform lift \(w^D=x I(z)\), independent Haar \(z\), spaces \(\mathcal X\) and angular Haar \(m\) of R472. Take pairwise disjoint arcs \(J_i\) of lengths \(r_i\) in turns, finite or countable and with shared endpoints allowed. In \(\tfrac18 J_i\) take at most \(b\) centers \(u_{ij}\) with no minimum separation inside a cluster. Let \(\pi_{u,d}\) denote the Poisson probability at \((1-d)u\), \(0<d\le1\), with \(\pi_{u,0}=\delta_u\). For arbitrary positive measures on \([0,1]\) take
\[
       \lambda=m+\sum_{i,j}\int \pi_{u_{ij},d}\,d\alpha_{ij}(d),
         \qquad\sum_j\|\alpha_{ij}\|\le B r_i,\quad B\ge1 .       \tag{DCW1}
\]
Then for each Koszul cycle \(h\) in the corresponding exterior degree over \(\mathcal X(\lambda)\),
\[
   \partial G=h,\qquad \|G\|_\lambda\le C_{m_0,\delta,b,B}\|h\|_\lambda,
               \qquad\partial=\iota_F .                         \tag{DCW2}
\]
Here \(m_0\) is the row length, and scalar \(h\) are arbitrary. One can choose the minimum norm solution, linear in \(h\). The bound has no dependence on the number of clusters, their relative lengths, the mixing measures, \(I\) or \(D\). Each positive-width Poisson parameter can also be displaced within a fixed aperture \(|a-u|\le L(1-|a|)\), at cost depending on \(L\), by comparison with the radial law of the same depth. Indeed both denominators are comparable to \(d+|x-u|\) before squaring.

## 2. Local input in exterior degrees

We need [R051 (GW2)](2026-12-26-all-graph-widths.md) for angular laws consisting of Haar plus mixtures at at most \(b\) centers. Its proof applies in every exterior degree as follows. First use polynomial \(F\) and polynomial cycles. At \(q_j(z)=u_j I(z)\) use the full analytic homotopy \(S_j\) of [R001 (C7)](2026-12-26-concentrated-weights.md) for the grouped differential \(\partial(q_j)\). Starting at \(h_0=h\), use the grouped variable \(y=w^D\), and at every \(y\) set
\[
   U_j=S_j(z)h_{j-1},\quad
   h_j=(h_{j-1}-\partial(y)U_j)/(y-q_j),\qquad
                    Q_j=\prod_{\ell\le j}(y-q_\ell).
\]
The numerator vanishes at \(q_j\) since \(h_{j-1}(q_j)\) is a cycle. Polynomial division in \(y\) gives bounded analytic coefficients in \(z\), and the new target is again a cycle by \(\partial^2=0\). The root norms of \(Q_{j-1}U_j\) and \(Q_j h_j\) are bounded by \(C\) times that of \(Q_{j-1}h_{j-1}\) on the torus. At the last stage \(k\le b\) use
\[
       \sum_{j\le k}Q_{j-1}U_j+Q_k\mathcal T h_k,
\]
with \(Q_0=1\) and [R013 (U1)](2026-12-26-paraproduct-weights.md) on cycles. For a component of positive depth, \(|Q_k|^2\) times the density is a positive sum of the allowed products by (GW4a), or the direct factors for Haar. The product is bounded by \(C_b\) by (GW5). The last summand vanishes on the atoms. Thus the norm, telescoping identity and simultaneous closure argument of R051 §3 all hold unchanged.

For an algebra row, choose polynomial rows tending uniformly to it with gaps at least \(\delta/2\) and norms at most one by a slight normalization. Given a cycle \(h\), first write \(h=\partial v\) in the space using any individual algebra inverse wedged with \(h\). Take polynomial \(v_l\to v\), and for the polynomial differentials use \(h_l=\partial_l v_l\). These are polynomial cycles converging to \(h\). Bounded solutions have a weakly convergent subsequence giving division with the stated bound by norm convergence of the differentials. This does not introduce the individual inverse norm into the estimate.

## 3. A common weight for the tails

First take finitely many arcs. For each depth \(d\ge r_i\) keep its density in a weight \(W\) starting with 1. For \(0<d<r_i\) put instead the density of
\[
                          (d/r_i)\pi_{u_{ij},r_i}
\]
into \(W\), with the original mixing coefficients. At \(d=0\) add nothing to \(W\). Let \(\nu_i\) be the restriction to \(\tfrac14 J_i\) of the original mixture with \(d<r_i\), including the atoms. Then
\[
                 \lambda\asymp Wm+\sum_i\nu_i.                   \tag{DCW3}
\]
Indeed the density of \(\pi_{u,d}\) for \(d>0\) is comparable to \(d/(d^2+{\rm dist}(x,u)^2)\). The replacement is bounded above by a constant times the original density everywhere and below by a fixed multiple off \(\tfrac14 J_i\), where the distance is at least \(r_i/16\). These comparisons can be summed, even when the tails overlap.

The weight \(W\) is bounded for this finite family. On \(\tfrac34 J_i\) each contribution from the same cluster is comparable to its value at the midpoint by depth \(\ge r_i\). Each other center lies outside \(J_i\), so its distance on the smaller arc varies by a bounded ratio. This proves the local comparison in (DAG2), taking \(c_i\) the midpoint value of \(W\).

For the projection in (DAG2) use \(g=P_+ f\) for trigonometric \(f\) on the angular circle. As in [R469 (AIB2)](2026-12-28-r469-angular-interpolation-and-a-common-background-operator.md), centered analytic and conjugate analytic parts are orthogonal under Poisson averaging, giving
\[
       \int |g|^2 dP_a\le \int |f|^2 dP_a+|g(a)|^2.
\]
Every surviving parameter for \(J_i\) has depth at least \(r_i\) with angle in \(J_i\), so \(|g(a)|\le C\inf_{t\in J_i}M_{\rm HL}(|g|)(t)\) by the concentric arc estimate (also at \(a=0\)). Its cluster has total coefficient at most \(B r_i\). Sum the extra terms using disjointness to get \(\le CB\|g\|_m^2\le CB\|f\|_{Wm}^2\). This proves (DAG2) uniformly by density.

## 4. Application and limit

In \(m+c_i^{-1}\nu_i\) restore the discarded part of that cluster's original narrow mixture, scaled by \(c_i^{-1}\). Its density off \(\tfrac14 J_i\) is at most \(CB/c_i\) by the mass bound and distance from the centers, with no atoms there. Thus the local law is comparable to a full one from §2, uniformly in \(i\). Equivalence of measures gives the same closures with comparable norms. Apply R472 (DAG3) using \(\|\nu_i\|\le B r_i\) and (DCW3) to get (DCW2).

For countably many arcs first solve on each increasing finite prefix for the given cycle restricted there. All spaces embed into \(\mathcal X(m)\) by the slot description [R471 (DRA3)](2026-12-28-r471-exact-division-with-different-resolution-thresholds-at-the-angles.md). Pass to a weak limit in \(\mathcal X(m)\). For each fixed prefix the tail of solutions is bounded there by the same \(C\|h\|_\lambda\), and a further weak subsequence must give this same Haar limit. Thus its squared slot sums satisfy the common bound for every prefix. Monotone convergence and (DRA3) give membership and the bound on the full law. The equation follows from the Haar identity and injectivity. This proves the result.

The mass restriction in (DCW1) remains significant. For example a large number \(l\) of equal atoms inside an arc of length \(o(1/l)\) cannot be split into disjoint clusters of bounded count and lengths at least \(1/(Bl)\) per nonempty cluster with all their centers in the inner eighths. Pairwise distance between distinct such cores is at least a fixed multiple of \(1/(Bl)\). A useful next test is to deal with an arbitrarily dense population inside one short arc while preserving the background estimate.
