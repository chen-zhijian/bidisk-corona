# R283. What finite orders of disk observations cannot separate

27 December 2026, endpoint. Working proof. This gives a negative answer to the fixed-complexity separation test in [R281 §7](2026-12-27-r281-iterating-the-scalar-level-extension.md), even allowing the full recursive definition there, arbitrary branching, and arbitrary admissible disk partitions. We use the diagonal example of [006 §13 (26)](../../output/pdf/bidisk-corona-2026-12-24/notes/006-bidisk-theorem-D.tex). Its finite sums yield rows with a uniform explicit inverse. We do not rule out the local holomorphic solution hypothesis in R281 (LE3).

## 1. Stability of a leaf along the diagonal

Use R281 (LE1)–(LE2), with common bounds on orders, depths and the recursive families, as well as the partition constants \(B,K\). On the bidisk define compact product disks
\[
 D_R(u)=\{(z,w):\max(|\phi_u(z)|,|\phi_u(w)|)\le R\},
                  \qquad 0<R<1,\quad u\in\mathbb D .
\]
For any sequence of such trees there is a subsequence with the following property. For almost every \(\xi\in\mathbb T\), for every fixed \(r\) sufficiently close to 1 (depending on \(\xi,R\)), all sufficiently late trees of the subsequence (depending on \(\xi,R,r\)) have a single leaf containing the entire \(D_R(r\xi)\). In fact one can require
\[
          \theta_\lambda(p)\ge 1/(2B)
       \quad\text{on }D_R(r\xi)\text{ at each node on the path}.    \tag{DS1}
\]
The leaf may depend on \(r,\xi\) and the tree. The subsequence will work simultaneously for all fixed \(R<1\). The order of the limits matters. A single tree at a chosen index can resolve a prescribed thin annulus into many small boxes.

## 2. Limits of disk partitions

At each node postcompose its parameter \(p\) by \(\phi_{p(0,0)}\) and precompose the partition by the inverse automorphism. The new parameter is zero at \((0,0)\). Positive-order parameters retain (LE2) with the original bounds since output automorphisms preserve pseudohyperbolic distances, and the coordinate parameters are unchanged. For an automorphism \(\alpha\) the new density \(|\alpha'|\sigma\circ\alpha\) satisfies (LE1) with an absolute multiple of the old constant. Indeed for a positive measure \(\mu\) on the disk the box condition is comparable to
\[
       \sup_{b\in\mathbb D}\int|\phi_b'(v)|\,d\mu(v)<\infty .
\]
The kernel is bounded below by \(c/|I|\) on a box by taking \(b\) below its midpoint at depth \(|I|\). In the other direction sum over rings \(|1-\bar b v|\asymp 2^j(1-|b|)\), each contained in a box of comparable length or the full disk. This integral condition is invariant under the indicated change of area density by the chain rule. The pointwise bound follows from \((1-|s|^2)|\alpha'(s)|=1-|\alpha(s)|^2\).

Write \(\Theta\) for the vector of labels of a disk partition, in \(\ell^1\). For a sequence of partitions reindex labels in order of first positive value on a fixed countable dense sequence of points, ordering ties arbitrarily and padding by zero. At the first \(k\) points only the first \(Bk\) labels can be nonzero. Local equicontinuity in \(\ell^1\) follows from the derivative bound of (LE1). Thus a subsequence converges uniformly on compact sets in \(\ell^1\) by diagonal extraction and finite nets. Write \(\Theta=(\theta_s)_{s\ge1}\) now for a limit, which is locally Lipschitz, nonnegative, has sum one and at most \(B\) positive entries at each point. In addition to the local Lipschitz bound with size \(C K/(1-|v|)\), it satisfies
\[
     \sum_s \int_{\mathbb T}\sup_{0\le r<1}\theta_s(r\zeta)\,dm(\zeta)
                      \le 1+C K .                                \tag{DS2}
\]
For each approximant integrate the radial derivative from zero. Radii below \(1/2\) use the pointwise bound and radii above use the total area integral. Pass to the limit on finite label sets and compact radial intervals, then increase both.

For each fixed \(0<R<1,\ \epsilon>0\) mark points \(v\) at which the oscillation of \(\Theta\) on the closed pseudohyperbolic disk of radius \(R\) about \(v\) exceeds \(\epsilon\), using the \(\ell^1\) distance. Cover the disk by dyadic Whitney boxes, angular length \(h=2^{-j}\) and depth between \(h/2\) and \(h\). Mark a box if it contains a marked point. Then
\[
                    \sum_{\text{marked boxes}} h<\infty.          \tag{DS3}
\]
Indeed the testing disk in a box lies within Euclidean distance \(C_R h\) of the box and at boundary distance between \(c_R h\) and \(C_R h\). The segment between any two points in that disk has the same bounds up to fixed constants by convexity of the disk. For each marked box choose two witnesses. On every finite selection of such boxes sufficiently late approximants have difference at least \(\epsilon/2\) at each pair. Their local Lipschitz bound preserves at least \(\epsilon/4\) along parallel translates of the segment by perpendicular distances at most \(c(R,\epsilon,K)h\). Integrating their derivative sum on that strip costs at least \(c' h\). The enlarged boxes have bounded overlap by depth and angular distance. The common bound on the area integral gives (DS3) on all finite selections, hence in the limit.

## 3. Following an analytic disk

Let \(u:\mathbb D\to\mathbb D\) be holomorphic, \(u(0)=0\). For almost every \(\xi\), the following hold for the limit partition.

1. Only finitely many indices \(s\) have \(\theta_s(u(r\xi))\ge1/B\) at any \(0\le r<1\).
2. Along radii for which \(|u(r\xi)|\to1\), the oscillation in (DS3) tends to zero for every fixed \(R<1\).

Here is a common proof that includes tangential approaches. For open boundary sets \(A_i\) of summable lengths let \(P[A_i]\) be their harmonic measures in the disk. The set of \(\xi\) for which \(\sup_r P[A_i](u(r\xi))>c\) has measure at most \(C m(A_i)/c\). In fact the composed function is positive harmonic of mass \(m(A_i)\) at zero. This weak estimate follows by the Poisson formula on circles of radius \(s<1\), on which the density has that same integral. On \(r<s\) the kernels are bounded by a constant times the centered maximal averaging operator by summing on doubled arcs. The latter has the weak bound by selecting disjoint arcs in a finite cover in decreasing order of length, whose triples cover the original centers. Let \(s\uparrow1\). Thus for almost every \(\xi\) only finitely many of the events occur.

For the first claim take \(A_s=\{\zeta:\sup_r\theta_s(r\zeta)>1/(2B)\}\), summable by (DS2). If \(\theta_s(v)\ge1/B\), the set \(A_s\) contains an arc of length \(c(B,K)(1-|v|)\) about its angle by the Lipschitz estimate, giving \(P[A_s](v)\ge c'(B,K)>0\). At zero the entire circle works. For the second claim take one arc per marked box, a fixed enlargement of its base, so that harmonic measure is bounded below throughout the box. Apply (DS3) and the same estimate. Take a countable sequence \(R\uparrow1,\epsilon\downarrow0\) to obtain the simultaneous conclusions.

## 4. Induction on the order

We prove (DS1) by induction on the highest order allowed for queried parameters. At a single node in a sequence, normalize as in Section 2 and pass to locally uniform limits of the parameter and the partition, denoted \(P\) and \(\Theta\). Indeed Montel gives a limit \(P\) taking values in the open disk since \(P(0,0)=0\). At order zero \(P\) is a coordinate along a subsequence and its absolute oscillation on \(D_R(r\xi)\) tends to zero.

For a positive-order sequence suppose (DS1) proved for all trees with strictly smaller orders. Then
\[
             \operatorname{osc}_{D_R(r\xi)} P\longrightarrow0
                  \quad(r\uparrow1)\quad\text{for a.e. }\xi.      \tag{DS4}
\]
To verify this, for each rational complex \(t\) in the open disk and each \(a=1/k,\ k\ge2\), take the lower trees in (LE2) for the normalized sequence. Extract a diagonal subsequence for the countably many uses of (DS1). For almost every angle and each such test, sufficiently near the boundary each **fixed** product disk in the assertion lies in one leaf for all sufficiently late members of this subsequence. For the limit function \(P\), on each such disk either \(|\phi_t(P)|\le a\) throughout or \(|\phi_t(P)|\ge c(a)\) throughout. This follows by passing to an infinite sublist with one of the alternatives, for that fixed disk.

If (DS4) fails, take radii tending to one witnessing failure and with \(P(r\xi,r\xi)\to y\) in the closed disk. By Schwarz applied on a disk through the center and any given point,
\[
  P(D_R(r\xi))\subset
        \{v:|\phi_{P(r\xi,r\xi)}(v)|\le R\}.                      \tag{DS5}
\]
Such a source disk is obtained after coordinate automorphisms by linear scaling. Thus \(|y|=1\) is impossible. For interior \(y\), take \(a\) small and then rational \(t\) with \(|\phi_t(y)|<c(a)/2\). Only the first alternative can hold for the selected radii eventually. It gives diameter at most \(4a\) since \(|v-t|\le2|\phi_t(v)|\), again a contradiction. This proves (DS4).

Apply Section 3 with \(u(\lambda)=P(\lambda,\lambda)\). Equations (DS4)–(DS5) imply that the oscillation of \(\Theta(P)\) on \(D_R(r\xi)\) tends to zero. Indeed use (DS4) and uniform continuity on compact subsets when the center stays in a compact disk, and use (DS5) and the second assertion of Section 3 when its modulus tends to one. These cases exhaust subsequences by compactness. Moreover by the first assertion only finitely many labels are needed to choose a value at least \(1/B\) at the successive centers.

For a tree, relabel at the first node and pass to subsequences for all its countably many child sequences, then do this at every successive depth. Missing nodes are padded by constant partitions on a coordinate. We may always diagonalize because there are only countably many finite label paths, and (DS4) for any one limit is a statement about that limit. Work outside the union of all the null sets in Sections 3–4. At the root, a label of size at least \(1/B\) at the center for the limit has size at least \(3/(4B)\) on the entire product disk for all sufficiently large \(r\). Only finitely many children can be chosen in this way. Apply the same reasoning to that finite set, raising the radius threshold if necessary. At fixed depth this takes finitely many steps, even though there is no uniform bound on the number of retained children as \(\xi\) varies. For each fixed \(r\) above the resulting threshold the product disk is compact. The original composed labels on the selected path converge uniformly there, proving (DS1). The proof starts at order zero by the coordinate case of (DS4) and thus closes the induction. Countably many \(R\)'s tending to one suffice.

## 5. An explicit row and the obstruction

Write \(N_j=64^j\) and use the polynomials
\[
 f_n(z,w)=\frac16\sum_{j=1}^n
       \frac{(z^{N_j}-w^{N_j})^2}{N_j(z-w)} .                     \tag{DS6}
\]
As in 006 §13, for \(s=|z-w|>0\) the terms before division by six are bounded by \(\min(N_js,4/(N_js))\), whose sum is at most \(5\cdot64/63\). Thus \(|f_n|\le1\) on the closed bidisk and \(f_n(u,u)=0\). For \(j\le n,\ N=N_j,\ u=(1-1/N)\xi\), we have
\[
                   |\partial_1 f_n(u,u)|\ge N/60 .                \tag{DS7}
\]
Indeed \(6\partial_1 f_n(u,u)=\sum_{k\le n}N_k u^{2N_k-2}\). The \(j\)-th term has modulus at least \(Ne^{-2}\) by \(\log(1-1/N)\ge-1/(N-1)\). Earlier terms sum in modulus to at most \(N/63\) and later ones to at most \(N\sum_{l\ge1}64^l\exp(-2\cdot64^l+2/N)<N/1000\). The bound is uniform in the angle and final index.

Let \(\rho=10^{-3},\ b=\rho/200\). The disk function \(\tau\mapsto f_n(u+\tau/N,u)\) has derivative at zero of modulus at least \(1/60\), constant coefficient zero and all other coefficients of modulus at most one. On \(|\tau|=\rho\), the tail after the linear term has modulus at most \(\rho^2/(1-\rho)<\rho/60-b\). By Rouché every value of modulus at most \(b\) occurs inside that circle. These input points are in \(D_{1/2}(u)\) by the formula for \(\phi_u\). Consequently
\[
                    \{|v|\le b\}\subset f_n(D_{1/2}(u))
                      \qquad(j\le n).                             \tag{DS8}
\]

Now take
\[
       F_n=\tfrac13(f_n, f_n^2-b^2),\qquad
       G_n=\frac3{b^2}(f_n,-1)^t .                                \tag{DS9}
\]
The Euclidean norm of \(F_n\) lies between \(\delta=b^2/6\) and one on the **closed bidisk**, by considering \(|f_n|\ge b^2/2\) and its complement. Also \(F_n G_n=1,\ \|G_n\|_\infty\le3\sqrt2/b^2\).

For any proposed family of trees with common bounds as in Section 1, for all sufficiently large \(n\) every tree in the family has a leaf on which
\[
     \text{for every unit }v\in\mathbb C^2,\qquad
                   F_n(x)v=0\text{ for some }x\text{ in the leaf}. \tag{DS10}
\]
Otherwise take a sequence of violating trees with \(n\to\infty\). Apply (DS1) with \(R=1/2\), choose a good angle, then a **fixed** \(j\) large enough to meet the radial threshold at \(r=1-1/N_j\). Eventually \(n\ge j\) and the leaf in (DS1) contains the product disk in (DS8). For any \(v\), the polynomial \(v_1 y+v_2(y^2-b^2)\) has a zero in \(|y|\le b\), since for \(v_2\ne0\) the product of the roots is \(-b^2\), and otherwise zero itself is a root. This proves (DS10). The same proof works when requiring labels on the obstructing disk to exceed \(1/(4B)\).

In particular one cannot prove (LE3) for general rows by choosing a single constant direction for the reciprocal separately on each leaf at any fixed complexity. This also excludes the sufficient small oscillation condition for the other entry after a constant unitary change, since that condition would yield such a direction. The functions \(f_n\) alone cannot satisfy (LE2) uniformly at any fixed order. For the target \(t=0,\ a=b/2\), the leaf containing (DS8) violates both alternatives, irrespective of the positive lower constant.

## 6. Remaining possibilities

The above proof takes limits only on compact subsets before going toward the boundary. It gives no rate as a function of the depths. It does not control a holomorphic column that can vary across the retained disk. Indeed (DS9) already supplies one. In the example the nonconstant variation is carried by a sum with bounded pointwise sums of \(p\)-th powers, \(0<p<1\), as in [006 §14 (28)](../../output/pdf/bidisk-corona-2026-12-24/notes/006-bidisk-theorem-D.tex). Such sums allow a different selection argument. A next test is whether arbitrary normalized Schur entries admit a decomposition into a finite-order part and terms of that summability type, or whether one can force persistent variation even after those terms are selected. Neither an obstruction to uniform division nor a proof of the unrestricted estimate follows here.
