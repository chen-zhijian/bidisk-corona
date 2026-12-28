# R391. Uniform graph differences with one critical factor

27 December 2026. Endpoint. Working proof. A small oscillation partition of the **normalized model evaluation** gives injective charts of a Blaschke product. The charts can be highly disconnected. An estimate on changes of labels pays for them by the size of the evaluation. On each chart we retain an independent disk variable in the error. This gives the angular decomposition of [R384 (ASC2)–(ASC3)](2026-12-27-r384-additive-scalar-division-on-finite-blaschke-covers.md) with no matrix cost.

## 1. Statement

Fix \(m,\delta\), let \(A=A(\mathbb D^2)\), and take \(F\in A^{1\times m}\) with \(\delta\le |F|\le1\) on the closed bidisk, using Euclidean norms. Write \(x\) for either axis, \(y\) for the other. Take an arbitrary finite Blaschke product \(B(x)\) of degree \(d\ge1\) and any disk algebra contraction \(t(y)\). Use the notation of [R381 (NED1)–(NED2)](2026-12-27-r381-degree-free-division-for-the-inner-derivative.md)
\[
 B'=CO,\quad E=(e_1,\ldots,e_d)/\sqrt O,\quad
 L=|E|^2,\quad h=(1-|x|^2)|B'|/(1-|B|^2),\quad |C|=hL .
\]
Here \(C=C_B\) is the inner derivative factor, \(O\) zero-free on the closed disk, and the \(e_i\) form an orthonormal basis of \(H^2\ominus BH^2\). Thus \(0<L\le1,\ 0\le h\le1\). For each instance \(L\) is smooth and positive on the closed disk, with boundary value one.

**Claim.** Given \(0<p\le1\) and \(f\in A\) with \(|f(x,y)|\le L(x)^p\), there exist \(G\in A^m\) and \(H\in A(\mathbb D^3)\), polynomial in the last variable, such that
\[
 \boxed{\begin{aligned}
 f(x,y)&=F(x,y)G(x,y)+H(x,y,t(y))-H(x,y,B(x)),\\
 \|G\|_\infty+\|H\|_\infty&\le c_{m,\delta}p^{-2}.
 \end{aligned}}                                                   \tag{UGD1}
\]
The degree of the last polynomial can depend on the data. The difference is in \((B-t)A\), with no uniform norm required on the quotient. In particular **take \(p=1,\ f=C\)**. There are no restrictions on either the critical points or the critical values. We give consequences for unweighted targets and commuting matrix inverses in §8.

The argument preceding the algebra approximation also works componentwise for Hilbert-valued targets with a common bound on their norm. Only the scalar version is needed here.

## 2. Disk estimates

Use ordinary area \(dA\), pseudohyperbolic distance \(\rho\) and tent \(S_I\) over an arc \(I\) of normalized length \(|I|\), with depth \(|I|\). Call a nonnegative Borel density \(\sigma\) admissible at cost \(K\ge1\) if
\[
        (1-|x|)\sigma(x)\le K,\qquad
        \int_{S_I}\sigma\,dA\le K|I|
\]
including the whole disk. Use [006 §9 (19)–(22)](../../output/pdf/bidisk-corona-2026-12-24/notes/006-bidisk-theorem-D.tex) and [R281 §2 (LE4)](2026-12-27-r281-iterating-the-scalar-level-extension.md). We recall precisely what is needed.

* The Jones kernel \(K_\sigma(z,s)\) satisfies \(\bar\partial_z K_\sigma=\delta_s\) and \(\int |K_\sigma(z,s)|\sigma(s)dA(s)\le cK\). For Borel \(D(s,u)\) holomorphic in further variables \(u\) on a fixed open set and bounded by \(A_0\sigma(s)\), integration of \(K_\sigma(q(u),s)D(s,u)\) gives a continuous bounded function with distributional \(\bar\partial\) equal to \(D(q(u),u)d\bar q\) for a holomorphic disk parameter \(q\). This includes a constant interior \(q\), in which case the integral is holomorphic. If \(\sigma\) has compact support, (22) also gives a bounded holomorphic continuation of the kernel in \(z\) throughout a collar of the unit circle, uniformly in \(s\) on that support, with collar and bound allowed to depend on the support and cost. In fact the Cauchy pole, the other denominator and all poles in the defining exponent then stay away from a sufficiently small collar.
* At any fixed \(0<\eta<1\), if \(Y\) is bounded holomorphic on \(\{y:\rho(t(y),s)<\eta\}\), \(s\in\mathbb D\), there exists a disk column \(Y_s\), bounded holomorphic with norm at most \(c_\eta\|Y\|\), satisfying
\[
 |Y_s(y)-Y(y)|\le c_\eta\|Y\|\rho(t(y),s)
                \quad\text{if }\rho(t(y),s)<\eta/4 .              \tag{UGD2}
\]
Indeed apply (20) of 006 to \(\phi_s(t)=(t-s)/(1-\bar s t)\) at oscillation \(\eta/8\), and sum the partition labels meeting \(|\phi_s(t)|<\eta/3\). This cutoff \(\chi\) is one on that open set and zero for \(|\phi_s(t)|\ge\eta/2\), with admissible gradient. Solve \(\bar\partial U=(\bar\partial\chi)Y/\phi_s(t)\) by the disk kernel with zero extension of the data off the transition, and use \(Y_s=\chi Y-\phi_s(t)U\). This is the interpolation argument of [A021 §4](../../output/pdf/bidisk-corona-2026-12-24/notes/021-matrix-inverses-on-branched-covers.tex). For a Borel family on these tubes with a common input bound use that bound in (UGD2). One can choose \(Y_s\) jointly Borel. As in R281 §2, impose (UGD2) on a countable dense set of \(y\)'s in the compact metrizable Montel ball of candidates, with a constraint only when the point is in the smaller tube. Feasibility in a fixed compact subset is Borel by testing all finite systems and computing the minimum violation on each by a countable dense set in that compact subset. Choose successively the first feasible member of finite closed covers of decreasing mesh, retaining all earlier choices. The limit gives the required selection, with the full tube inequalities by continuity.

We use the ordinary one-disk corona bound \(M_{m,\delta}\) on simply connected proper plane domains by conformal change of variable. For inversion only in \(y\), at a fixed \(x\), we can choose a disk inverse \(V(x,y)\) of \(F(x,y)\) jointly Borel, holomorphic in \(y\) with common bound \(2M_{m,\delta}\). For example use a countable cover of the \(x\)-disk by small disks on which a frozen inverse divided by its pairing works, and use the first covering disk. Cauchy's estimate allows a fixed sufficiently small multiple of the depth at the center as radius.

## 3. A weighted packing estimate

Set \(q=p/3\) and
\[
  \mu=L^{q-1}|E'|^2+L^{q-2}|C'|^2,\qquad
  U=\left(L^q/q,\ L^{q-1/2}E,\ L^{q-1} C\right).
\]
The following bounds use absolute constants independent of the dimension.
\[
 \begin{gathered}
 \mu\le\Delta\Psi,\qquad 0\le\Psi\le c q^{-2},\\
 |\nabla U|^2+|\Delta U|\le c\mu,\qquad
 |\nabla L^{q/2}|^2\le c q^2\mu .
 \end{gathered}                                                    \tag{UGD3}
\]
In fact \(\Delta L=4|E'|^2,\ |\partial L|^2\le L|E'|^2\), hence \(\Delta L^q\ge4q^2 L^{q-1}|E'|^2\). By the product rule and \(|C|\le L\),
\[
   \Delta(L^{q-2}|C|^2)
        \ge 2L^{q-2}|C'|^2-c L^{q-1}|E'|^2.
\]
Here the mixed term is bounded in absolute value by \(c L^{q-3/2}|E'||C'|\) and absorbed by the two squares. Take \(\Psi=c_0 q^{-2} L^q+L^{q-2}|C|^2\) with large absolute \(c_0\). Differentiating the three entries of \(U\) gives the other bounds since \(L^q\le1\) and the division by \(q\) is canceled on differentiation.

Thus \((1-|x|)\mu(x)dA(x)\) is Carleson at cost \(c q^{-2}\) by the bounded subharmonic estimate in R381 §2. We also use disk Brownian motion \(X\) from any interior point, stopped on the circle at time \(\tau\), with generator \(\Delta/2\). For \(0<a\le1\) the expected number of disjoint time intervals with \(U(X)\)-increments of norm at least \(a\), even if chosen after seeing the path, is at most
\[
                             c q^{-2} a^{-2}.                     \tag{UGD4}
\]
Indeed \(\mathbb E\int_0^\tau\mu(X_u)du\le c q^{-2}\) by (UGD3) and the stopped mean formula. Mark time zero and successively the first displacement \(a/3\) from the last marked value of \(U\), ending at exit. Apply the same formula to the squared displacement from the starting value on each stopped segment. Its Laplacian before the stop is bounded above by \(c\mu\), since the displacement there is at most \(a/3\). This argument only uses derivatives of \(U\), so its possible size \(1/q\) causes no loss. Sum first up to a fixed number of stops and then pass to the limit. Each completed displacement costs \(a^2/9\) and each interval in the claim contains at least one completed mark after its left endpoint and through its right endpoint. These applications are valid directly for each instance since the functions are smooth up to the circle and the exit time has finite expectation.

Write \(x=(1-v)e^{2\pi i u}\) with \(v\) the depth. For dyadic intervals \(I\) in turns of length \(l\le1/16\), let
\[
 Q_I=I\times[l/2,l],\quad
 T_I=4I\times[l/8,2l],\quad T_I^+=6I\times[l/16,3l].
\]
Enlargements have the same angular center, with circular convention. Take \(x_I\) at the midpoint and depth \(3l/4\), write \(\ell_I=L(x_I),\ R_I=\sup_{T_I}L\). Use closures for oscillation, assigning boundaries arbitrarily for partitions up to null sets. Fix \(e=10^{-5}\), \(\eta=e/100\). Call \(I\) good if
\[
       h(x_I)\ge3/4,\qquad
       \operatorname{osc}_{T_I} E\le\eta\sqrt{\ell_I},\qquad
       \operatorname{osc}_{T_I} C\le\eta\ell_I .
\]
Otherwise call it bad. For bad \(I\),
\[
                      \int_{T_I^+}\mu\,dA\ge c R_I^q.              \tag{UGD5}
\]
To prove this suppose the integral is below \(\kappa R_I^q\), for a small absolute \(\kappa\). On the enlarged rectangle the root mean square fluctuation of \(L^{q/2}\) from its average is at most \(c q\sqrt{\kappa}\,R_I^{q/2}\) by scaled Poincaré and (UGD3). Polar and planar areas are comparable and all dimensions of the rectangle are comparable to \(l\). Its average is at most \((1+c q\sqrt{\kappa})R_I^{q/2}\) by comparison with the average over \(T_I\). On an intermediate rectangle still surrounding \(T_I\) with margins comparable to \(l\), the submean inequality for \(L^{q/2}\) on disks of radius \(c'l\) gives the same upper bound with a larger absolute constant. Thus \(L\le\exp(c''\sqrt{\kappa})R_I\) there. Using the definition of \(\mu\) and submean on the holomorphic derivatives now gives
\[
          l\sup_{T_I}|E'|\le c\sqrt{\kappa R_I},\qquad
          l\sup_{T_I}|C'|\le c\sqrt{\kappa}\,R_I .
\]
Consequently \(\ell_I\ge R_I/2\) and both oscillation tests hold for sufficiently small \(\kappa\). Also (NED2) yields
\[
  1-h(x_I)^2=(1-|x_I|^2)^2\Delta\log L(x_I)/4
             \le (1-|x_I|^2)^2 |E'(x_I)|^2/\ell_I\le c\kappa .
\]
This proves (UGD5). The \(T_I^+\) have bounded overlap, so the bad intervals inside a dyadic \(J\) satisfy \(\sum R_I^p |I|\le c q^{-2}|J|\), using \(R_I^p\le R_I^q\) and the Carleson estimate on an enlarged tent.

**Marking rule.** Mark the starting intervals of length \(1/16\). At every subsequent interval \(I\) let \(P\) be the most recent marked proper ancestor. Mark \(I\) if either \(P\) or \(I\) is bad, or if
\[
 |E(x_I)-E(x_P)|>e\sqrt{\ell_P}
        \quad\text{or}\quad |C(x_I)-C(x_P)|> e\ell_P.
\]
Give \(Q_I\) the label of the most recent mark including itself. In particular a bad label owns just one box. Then
\[
           \sum_{\substack{I\subset J\\I\ {\rm marked}}}
                          R_I^p |I|\le c q^{-2}|J|                \tag{UGD6}
\]
for every dyadic \(J\), including \(I=J\) in the sum. Indeed the first marks within \(J\) are disjoint. The bad marks were handled above. The good children of a bad mark \(P\) also cost at most \(2R_P^p |P|\) in total since their centers \(x_I\) are in \(T_P\) and \(R_I\le2\ell_I\) for good \(I\).

For the remaining pairs \(P,I\) of consecutive marks, both good inside \(J\), one has
\[
          |U(a)-U(b)|\ge c_1\ell_I^q
                         \qquad(a\in Q_P,\ b\in Q_I)             \tag{UGD7}
\]
with absolute \(0<c_1<1\). Here is a direct check. If \(|\log(L(a)/L(b))|\ge e/20\), the first entry of \(U\) differs by at least \(c e\max(L(a)^q,L(b)^q)\), using \((1-\exp(-qe/20))/q\ge e/40\). Otherwise the ratio is within \(\exp(e/20)\) in either direction. Goodness makes \(\sqrt{L(a)/\ell_P}\) and \(\sqrt{L(b)/\ell_I}\) within \(\eta\) of one. The failed center comparison gives either \(|E(a)-E(b)|\ge0.9e\sqrt{L(b)}\) or \(|C(a)-C(b)|\ge0.9e L(b)\). Rescaling the \(a\)-entry by \((L(a)/L(b))^{q-1/2}\) or \((L(a)/L(b))^{q-1}\) respectively costs at most \(0.1e\) in these normalized units. This proves (UGD7).

For \(|J|\le1/16\) start Brownian motion at \(x_J\). Read the first hits of circles of depths \(3l/4\) in decreasing dyadic order of \(l\) from \(|J|\) down. For the pair \(P,I\), ask that the two corresponding hit angles belong to the middle halves of \(P,I\) respectively and that the final exit angle belongs to \(I\). This event has probability at least \(c|I|/|J|\). For example from the hit over \(P\) to the deeper circle the Poisson density on the subarc over \(I\) is bounded below by \(c/|P|\), since the radii differ by at least \(3|P|/8\) and the distances involved are at most \(c'|P|\). Use the same bound from \(J\) to \(P\) if different, the exit bound from \(I\), and the strong Markov property. Almost surely the successful intervals \(I\) are nested because of the exit condition. Since their \(P\)'s are the immediately preceding marks, the corresponding time segments have disjoint interiors.

Group the events by \(2^{-j-1}<\ell_I^q\le2^{-j}\), \(j\ge0\). By (UGD4),(UGD7), the expected successful count in this group is at most \(c q^{-2}2^{2j}\). Also \(R_I^p\le c\ell_I^p\le c2^{-3j}\) by goodness and \(p=3q\). Multiply by these weights, use the probability lower bound and sum the geometric series to prove (UGD6). For a larger \(J\) sum over the starting intervals. This proof controls the actual weighted sum over all scales.

## 4. A partition with individually controlled labels

We give details as two different gradient estimates are used. First smooth the indicators of the label sets from §3 by a common smooth nonnegative mollifier of integral one and radius \(c v\) at depth \(v\) in the periodic \((u,v)\) plane, with \(c>0\) a small absolute constant. For \(v<1/32\) the resulting labels sum to one, and a point in a smoothed support lies in \(T_I\) for some box \(Q_I\) of that label. The overlap is bounded absolutely since only a bounded number of comparable boxes can meet the smoothing disk. The gradient sum is at most \(c'/v\) by differentiation of the mollifier.

For every **individual** label \(P\), its gradient is admissible with an absolute constant. Indeed before smoothing its cell is the tent of \(P\) minus the tents of the next marks, which have disjoint base intervals. The gradient can only occur near the tops and the vertical sides of these tents or the parent tent, in neighborhoods of width \(O(c v)\). For a testing arc of length \(s\), the integral of \(1/v\) on these neighborhoods inside the testing tent is \(O(s)\). Each top and each pair of sides belonging to a base of length \(l\le 2s\) costs \(O(l)\) by integration in \(v\), and the relevant disjoint bases of such lengths lie in a fixed enlargement of the testing arc. Longer bases give only sides, with a bounded number of distinct endpoints in that enlargement since the dyadic endpoints are on a common grid of spacing at least \(2s\). Each such side costs \(O(s)\). This is the edge argument of [R290 §3](2026-12-27-r290-rounding-a-disk-partition-with-carleson-packing.md).

Multiply the smoothed labels by a fixed radial cutoff equal to one through depth \(1/64\) and zero from \(1/32\) onward. In addition multiply by a cutoff equal to zero through depth \(\tau_0\) and one from \(2\tau_0\) onward, with derivative \(O(1/\tau_0)\), for an instance-dependent \(0<\tau_0<1/512\). Thus each label is compactly supported, and only finitely many are needed. The cutoff gradient costs are admissible uniformly, also after summation by the partition identity. Denote the resulting functions by \(\theta_P\). Each gradient remains admissible at absolute cost, and
\[
                L^p\sum_P |\nabla\theta_P|
                     \quad\text{is admissible at cost }c q^{-2}. \tag{UGD8}
\]
Indeed throughout the support for a good \(P\), \(E,C\) differ from their values at \(x_P\) by at most \(2e\sqrt{\ell_P},2e\ell_P\) respectively by the labeling rule and goodness on \(T_I\). Thus \(L\le2\ell_P\). For bad \(P\) one has \(L\le R_P\). Each label is supported in a fixed enlargement of its own tent. For \(|P|\le 8s\) use the individual estimate on the full support and sum \(c R_P^p|P|\) by (UGD6) on a fixed enlargement of the testing interval, covered by a bounded number of comparable dyadic intervals or the full circle. For \(|P|>8s\) only a bounded number of such labels can occur in the testing tent. Indeed all boxes contributing to the smoothing there have length at most \(3s\) and meet a fixed enlargement of the arc. Group these boxes by their dyadic ancestors of a common length in \([3s,6s]\), or at the starting length if smaller. There are boundedly many groups. In each group a label from strictly above that length must be the most recent mark at the ancestor, since a newer mark replaces it throughout that newer tent. Use the individual estimate directly. The pointwise part follows from the gradient sum bound.

On the complementary central region and on each bad label use a further smooth bounded-overlap grid partition, in the bad case at mesh \(c_\delta |P|\), with derivative sum bounded by \(C_{m,\delta}/|P|\). On each resulting support there is a bounded holomorphic inverse of \(F\) on a neighborhood in \(x\) times the whole \(y\)-disk, by a frozen disk inverse and division by its pairing. In fact the bad support is within \(T_P\), at comparable depth, so use the last paragraph of §2, choosing the mesh sufficiently small. These refinements preserve the weighted estimate by (UGD5), each bad support costing at most \(C_{m,\delta} R_P^p|P|\) in total and meeting a testing tent only for \(|P|\le 8s\). The central region has depth bounded below. On the complementary outer strip \(v\le2\tau_0\) use the same construction at mesh \(c\tau_0\) with gradient sum \(O(1/\tau_0)\). Choose \(\tau_0\) small enough for the frozen inverses there by uniform continuity of this individual \(F\) on the closed bidisk. Such a strip density is admissible uniformly. Here and in the central region multiply the corresponding partitions by the missing complementary radial weights. Grid partitions can be made by smooth compactly supported translates normalized by their sum.

This gives a finite smooth partition \((\theta_i)\) of the open disk with overlap at most \(N=N(m,\delta)\) and the estimate (UGD8) at cost \(c_{m,\delta}q^{-2}\). Its good labels still have their individual absolute gradient estimate. Put \(b=1/(8N)\). Reweight by
\[
               \omega_i=\psi(\theta_i)/\sum_j\psi(\theta_j),
\]
where \(0\le\psi\le1\) is smooth, zero through \(2b\) and one from \(4b\) onward. The denominator is at least one. Thus (UGD8) holds for the new weights with the permitted constants, and their supports are inside \(\{\theta_i>b\}\).

## 5. Injectivity and transport of cutoffs

Consider a good original label \(\theta=\theta_P\), \(a=x_P\), \(\ell=L(a)\). Set
\[
 \mathcal U=\{x: |E(x)-E(a)|<4e\sqrt\ell,\ 
                      |C(x)-C(a)|<4e\ell\}.
\]
By §4 the support is compactly contained in \(\mathcal U\). Throughout this set \(h>2/3\) by \(|C|=hL\) and \(h(a)\ge3/4\). From the model reproducing kernel, for \(x,x'\in\mathcal U\),
\[
 \frac{1-\rho(x,x')^2}{1-\rho(B(x),B(x'))^2}
    =\frac{|\langle E(x),E(x')\rangle|^2}{L(x)L(x')}
       \ \ge\ 0.95.                                               \tag{UGD9}
\]
Indeed the unnormalized kernel is \((1-B(x)\overline{B(x')})/(1-x\bar x')\). The two unit evaluation vectors are each within \(9e\) of \(E(a)/\sqrt\ell\).

Thus \(B\) is injective throughout \(\mathcal U\). If \(B(x)=B(x')\), then \(\rho(x,x')\le\sqrt{0.05}\). For distinct points with this equality, the Schur function \(\phi_{B(x)}\circ B\) has both zeros, hence after removing the two Blaschke factors it remains contractive. Differentiating at \(x\) gives \(h(x)\le\rho(x,x')\), impossible. Also there are no critical points here. Write \(V=B(\mathcal U)\) and \(\lambda:V\to\mathcal U\) for the holomorphic inverse.

Every component of \(\mathcal U\) is simply connected by the maximum principle on Jordan interiors applied to the two defining holomorphic differences. Hence the same holds for \(V\). Every component of \(t^{-1}(V)\) is simply connected as well. For a Jordan curve in it the image is a closed curve in a single simply connected component of \(V\), with winding number zero about every point outside that component. Apply the argument principle to \(t\) minus such a point to exclude it throughout the interior. One can use polygonal Jordan curves for this criterion. Constant maps give either the disk or the empty set.

Define \(\Theta(s)=\theta(\lambda(s))\) on \(V\) and extend by zero. It is smooth with compact support, and \(|\nabla\Theta|\) is admissible with a uniform cost. The pointwise bound follows from
\[
       (1-|B(x)|^2)|\nabla\Theta(B(x))|
                  =(1-|x|^2)|\nabla\theta(x)|/h(x).
\]
For \(s_0=B(x_0)\in V\), change variables by the injective map and use (UGD9) to get
\[
 \begin{split}
 \int_{\mathbb D}\frac{1-\rho(s,s_0)^2}{1-|s|^2}
                      |\nabla\Theta(s)|\,dA(s)
 &=\int_{\mathcal U}
       \frac{1-\rho(B(x),B(x_0))^2}{1-|x|^2}\,
                          h(x)|\nabla\theta(x)|\,dA(x)\\
 &\le c\int_{\mathbb D}\frac{1-\rho(x,x_0)^2}{1-|x|^2}
                          |\nabla\theta(x)|\,dA(x)\le c'.
 \end{split}                                                       \tag{UGD10}
\]
The last estimate is the individual tent bound summed on doubling boxes about the direction of \(x_0\), starting at depth \(1-|x_0|\), since the kernel is \((1-|x_0|^2)/|1-\bar x_0 x|^2\). To test a dyadic tent \(S_J\) take maximal dyadic \(I\subset J\) whose top Whitney box \(Q_I\) meets \(V\), using the same half-depth definition at all lengths through one. Their tents cover \(V\cap S_J\) up to null sets. For \(s_0\) in the intersection, the testing kernel in (UGD10) is at least \(c/|I|\) on \(S_I\). Sum over the disjoint bases and cover general arcs by comparable dyadic arcs. This proves the assertion using only tests centered in \(V\).

## 6. A local graph solution retaining the image variable

For each good label we seek bounded holomorphic functions \(G_i(x,y)\), \(D_i(x,y,v)\) on \(\{\theta_i(x)>b\}\) times the remaining disks, with
\[
       F(x,y)G_i(x,y)=1+D_i(x,y,B(x)),\qquad
       D_i(x,y,t(y))=0.                                           \tag{UGD11}
\]
The norm bounds will depend only on \(m,\delta\). We also arrange that \(D_i\) continues in \(v\) through the whole unit circle with some bound uniform over its other variables for this particular label. For exact disk labels take the inverse from §4 and \(D_i=0\).

Use \(V,\lambda,\Theta\) of §5 for the good label. Take smooth cutoffs \(\chi_1,\chi_2\) in the image disk, smooth functions of \(\Theta\). The first is zero for \(\Theta\le b/8\) and one for \(\Theta\ge b/4\), the second zero for \(\Theta\le b/2\) and one for \(\Theta\ge3b/4\), with values in \([0,1]\). Their gradient densities are admissible uniformly and compactly supported. Let \(K_1,K_2\) be the corresponding Jones kernels. Distinct ranges of \(\Theta\) with gaps at least \(b/12\) are separated in \(\rho\) by a fixed \(\eta_0>0\), by integrating the pointwise gradient bound on short segments as in R281 §2. In particular there are uniform small pseudohyperbolic neighborhoods available within the larger level sets in what follows.

First suppose \(t\) has values in the open disk. On \(t^{-1}(V)\) choose a common bounded holomorphic inverse
\[
                    F(\lambda(t(y)),y)\,Y(y)=1
\]
by the disk theorem on each component, using §5. For \(s\) on the support of \(\bar\partial\chi_1\), \(Y\) is defined on a tube \(\rho(t(y),s)<\eta\) with fixed \(\eta>0\), since there \(\Theta(s)\ge b/8\). Choose \(Y_s\) by (UGD2), including measurability. Put
\[
       R(s,z,a)=\frac{z-a}{s-a}\frac{1-|s|^2}{1-\bar s z},
             \qquad |R(s,z,a)|\le\frac4{\rho(s,a)}               \tag{UGD12}
\]
for \(s\in\mathbb D,\ z,a\in\overline{\mathbb D},\ s\ne a\). The bound follows by \(|z-a|\le|z-s|+|s-a|\), \(|z-s|\le|1-\bar s z|\) and \(|1-\bar s a|\ge1-|s|\). The value is one at \(z=s\) and zero at \(z=a\).

On \(W=\{v:\Theta(v)>b/3\}\) define
\[
 Z(y,v)=\chi_1(t(y))Y(y)
     -\int K_1(t(y),s)\,\partial_{\bar s}\chi_1(s)
                      R(s,t(y),v)Y_s(y)\,dA(s).
\]
Use zero extension of the cutoff product. This is uniformly bounded by separation and §2. It is holomorphic in \(v\), and also in \(y\) since the integral has precisely the derivative of the cutoff product by (LE4), \(R(s,s,v)=1\) and \(Y_s(y)=Y(y)\) when \(t(y)=s\) in the transition. Thus it is jointly holomorphic. For \(t(y)\in W\) the integral vanishes upon taking \(v=t(y)\), so \(Z(y,t(y))=Y(y)\). Consequently
\[
      \Xi(y,v)=F(\lambda(v),y)Z(y,v)-1,\qquad v\in W,
\]
vanishes at \(v=t(y)\) whenever defined there. If \(t\) is a unimodular constant, instead take \(Z=0,\ \Xi=-1\) on \(W\), with the same vacuous vanishing condition.

For \(s\) on the support of \(\bar\partial\chi_2\),
\[
                          |\Xi(y,s)|\le c_{m,\delta}\rho(s,t(y)).
                                                                    \tag{UGD13}
\]
Indeed a uniform disk around \(s\) in the pseudohyperbolic metric lies in \(W\). If \(t(y)\) is in its concentric half disk, apply Schwarz's lemma in that disk in the variable \(v\) using the zero at \(t(y)\). Otherwise boundedness suffices, including for the unimodular constant. The quotient \(\Xi(y,s)/(s-t(y))\) extends holomorphically in \(y\) at coincidence by taking the divided difference of \(\Xi(y,v)\) in \(v\) between \(s\) and \(t(y)\). Use the derivative in \(v\) at coincidence, including for constant \(t=s\). It stays bounded by \(c_{m,\delta}/|1-\bar s t(y)|\), by (UGD13) or the Cauchy estimate in the uniform disk.

On \(\theta_i(x)>b\) put \(G_i(x,y)=Z(y,B(x))\), and for all \(v\in\mathbb D\) set
\[
 \begin{split}
 D_i(x,y,v)={}&\chi_2(v)\Xi(y,v)\\
   &-\int K_2(v,s)\,\partial_{\bar s}\chi_2(s)\,
        R(s,v,B(x))R(s,v,t(y))\Xi(y,s)\,dA(s).
 \end{split}                                                       \tag{UGD14}
\]
Use zero extension again and the divided difference just specified in the second factor times \(\Xi\). This choice is Borel and holomorphic in \(x,y\) for fixed \(s,v\). The first factor is uniformly bounded by the gap \(\Theta(B(x))>b\) from the transition. The second times \(\Xi\) is uniformly bounded by (UGD12)–(UGD13), also at coincidence by the divided difference bound. Thus (UGD14) is bounded. The integral cancels the cutoff derivative in \(v\) since both factors are one at \(v=s\) except possibly at the single point \(s=t(y)\) for fixed \(y\). This proves holomorphy, using also (LE4). The integral vanishes at \(v=B(x)\) and at \(v=t(y)\), directly from the two numerators, with the value at any isolated pole of the integration kernel immaterial. This proves (UGD11). Near the unit circle \(\chi_2=0\), and the compact support property of \(K_2\)'s density from §2 gives the asserted continuation of (UGD14). The rational factors introduce no new poles in a sufficiently small collar, with bounds there uniform in \(x,y\) for this label by the separations, the divided difference estimate and compactness of the integration support. This also justifies evaluation for \(|t|=1\) constant.

## 7. Global correction and algebra approximation

Take
\[
        G_0=f\sum_i\omega_i G_i,\qquad D_0=f\sum_i\omega_i D_i .
\]
These are uniformly bounded and satisfy \(FG_0=f+D_0(x,y,B(x))\), \(D_0(x,y,t(y))=0\). Their \(\partial_{\bar x}\) derivatives \(u,d_0\) are bounded by an admissible density \(\sigma(x)\) at cost \(c_{m,\delta}p^{-2}\) by (UGD8), since \(|f|\le L^p\). They are holomorphic in the other variables, and at \(x=a\) satisfy
\[
    F(a,y)u(a,y)=d_0(a,y,B(a)),\qquad d_0(a,y,t(y))=0.
\]
Choose the measurable inverse \(V(a,y)\) of \(F(a,y)\) from §2. Suppressing the common variable \(y\), define data depending holomorphically on the output point by
\[
 \begin{split}
 \widetilde u(a,x)&=V(a)d_0(a,B(x))+
          (F(x)V(a))u(a)-V(a)(F(x)u(a)),\\
 \widetilde d(a,x,v)&=(F(x)V(a))d_0(a,v).
 \end{split}                                                       \tag{UGD15}
\]
They match \(u,d_0\) at \(x=a\), are bounded by \(c_{m,\delta}\sigma(a)\), and satisfy identically
\[
        F(x)\widetilde u(a,x)=\widetilde d(a,x,B(x)),\qquad
                        \widetilde d(a,x,t(y))=0.
\]
Subtract from \(G_0,D_0\) the integrals of these respective data against \(K_\sigma(x,a)dA(a)\). The outputs \(G,D\) are bounded holomorphic by (LE4), with norms at most \(c_{m,\delta}p^{-2}\), satisfying
\[
                 f=FG+D(x,y,t(y))-D(x,y,B(x)).
\]
For a fixed instance \(D\) retains a bounded continuation in its last variable through the circle, uniformly in \(x,y\). Indeed there are only finitely many labels, the data \(d_0\) on a common collar have a bound by an instance-dependent constant times the same \(\sigma\) (take a multiple of \(L^p\sum_i|\nabla\omega_i|\)), and the completing kernel in \(x\) is independent of that variable.

Dilate \(G,D\) simultaneously in all variables by \(r\uparrow1\). The error in the displayed identity with undilated \(f,F,t,B\) tends to zero uniformly. For the two compositions compare \(r t(y)\) with \(t(ry)\) and \(r B(x)\) with \(B(rx)\), using uniform continuity of the disk data and the uniform last-variable derivative bound on the closed disk for this instance. All first two arguments inside the dilated functions stay at \(rx,ry\) in these comparisons. Approximate the dilated \(D\) uniformly by a polynomial in the last variable with algebra coefficients. Choose the dilation and approximation sufficiently close so the remaining algebra error can be corrected by adding to the column the error times an individual algebra inverse of \(F\), at cost at most one. Such an inverse exists since the maximal ideal space of the bidisk algebra is the closed bidisk and the parent has a closed gap. This proves (UGD1) with the stated order of choices.

## 8. Consequences and limits

**Angular terms.** With \(f=C\) the representation is \(C=FG+D\), and one has a finite exact decomposition over positive dyadic \(k\),
\[
 D=\sum_k D_k,\qquad D_k\in (B-t)A\cap B^{r_k}A,\qquad
 |D_k|\le c_{m,\delta}\min(ka,(ka)^{-1})
                  \quad\text{on the torus},                       \tag{UGD16}
\]
where \(r_1=0,\ r_k=k\) otherwise, \(a=|1-t/B|\), and the bound means zero at zero. Use [R168 (AS1)–(AS2)](2026-12-26-angular-sum-on-any-analytic-graph.md) on the polynomial \(H\) in the third variable with \(x,y\) as parameters, take the appropriate sign, and substitute \(v=B(x)\). The index zero becomes one using \(a\le2\). Each term before substitution is a polynomial in \(v,t\) after clearing its negative powers and vanishes identically on \(v=t\), giving literal divisibility. This also works for a larger power of \(C\) by multiplication.

**Eliminating the matrix costs in ordered lifts.** The following deductions use the stated results and proofs of the cited drafts, and do not require strengthening their scalar comparison steps.

* In [R389 (GBC1)–(GBC2)](2026-12-27-r389-growing-unions-of-graphs-on-finite-covers.md) replace the factor \(K\) throughout the column estimates by one. Indeed apply (UGD1),(UGD16) multiplied by \(C^{M-1}\) in R389 §3 to each \(t_i\). The individual bounds for \(X_i\) and \(D_{ik}\) there now have a common constant depending only on \(m,\delta\). Neither \(G\) nor \(D_k\) has any dependence on the angular indices used in the ordered cuts other than \(k\) in \(D_k\). Thus (GBC5) costs \(c\Lambda\) and the propagated term of (GBC8) costs \(c_{h_*,T_0}[\log(2b_x)]^\beta\). The common critical power, its final scalar transfer and all residual comparisons are unchanged. In particular the (GBC1) budget is \(c_{\epsilon,\gamma}[\log(2bd)]^\gamma\) for **every** finite cover.
* In [R392 (DCP2)](2026-12-27-r392-different-covers-parameter-disks-and-high-orders.md) the same replacement works. Use (UGD1) for \(F(x,A_j(\tau))\), the single cover \(B_j(x^{a_j})\) and \(t_j(\tau)\). The critical factor is exactly \(x^{a_j-1}C_j(x^{a_j})\) up to phase. Multiply by the same \(L_j\) in R392 §2 and compose the last variable of our \(H\) with \(B_j\). This gives (DCP3) for every root \(\lambda\) with one common choice at each \(j\), at constant cost. The composed function is still in the tridisk algebra, so the common polynomial approximation and grouping in (DCP4) apply. No independent selections on roots are introduced. Hence the term from (DCP6) is \(c\Lambda\), with no changes to the descent or terminal comparison.

In these references \(p\) counts orientations, separately from the exponent of (UGD1). Both improvements keep the precise residual and divisibility statements and use the same exponents in the respective drafts.

**Scalar targets of size one.** Put
\[
       D_*=\sup_{x\in\mathbb D}
                    \sum_{b:C(b)=0}(1-\rho(x,b)^2),
\]
with multiplicities. For \(\|f\|_\infty\le1\) one has (UGD1) with cost
\[
                         c_{m,\delta}(1+D_*)^2 .                \tag{UGD17}
\]
Indeed use \(p=1/(1+D_*)\). By [R385 (BMA12)](2026-12-27-r385-optimal-averaging-into-the-model-commutant.md), \(L^p\) is bounded below by an absolute constant. Rescale \(f\) and apply (UGD1). Thus bounded packing of critical **points** alone suffices here regardless of critical **values**. The same conclusion follows with \(1+\log(1/\inf L)\) in place of \(1+D_*\) by choosing its reciprocal for \(p\).

**Commuting analytic right inverses.** Let \(s=S_z=S_w\ge1\), \(\gamma>1-(2/\pi)\arcsin(1/s)\). For \(W(y)=S_B(t(y))\) from A021, the row \(F(W(y),y)\) admits an analytic operator right inverse with blocks commuting with \(W(y)\) and norm at most
\[
          c_{m,\delta,\gamma}\min\{(1+D_*)^2,[\log(2d)]^\gamma\}.
                                                                    \tag{UGD18}
\]
For \(s<1\) take a uniform scalar inverse. In the algebra case, evaluate (UGD17) for \(f=1\) at \(x=W(y)\). Alternatively use [R366 (DAG1)](2026-12-27-r366-analytic-weights-for-arbitrary-blaschke-delays.md) with \(P=1,\ Q=C\), slack one. It gives \(1=F X+C Y\), with \(\|Y\|\le s+1,\ \|X\|\le c_{m,\delta,\gamma}[\log(2d)]^\gamma\) since \(\deg C=d-1\), taking \(X=0\) when \(C\) is constant. Insert (UGD1) for \(C\) and evaluate the column \(X+YG\). In both constructions \(B(W)=tI\) kills the difference, and complete contractivity bounds the column in operator norm. Commutation holds because every block uses the scalar functional calculus of \(W\). This construction uses the parent row throughout. It gives no universal left-module conversion of an arbitrary noncommuting solution as tested in R385.

As in [R383 §1](2026-12-27-r383-logarithmic-matrix-inverses-on-all-finite-blaschke-covers.md), allow a bounded holomorphic parent with the open-bidisk bounds and a holomorphic map \(t:\mathbb D\to\mathbb D\). Apply the algebra estimates to \(F(r x,r y)\) and \(t(ry)\). Take normal limits of the bounded operator columns for this fixed finite \(d,m\). On compact \(y\)-sets the spectra of \(S_B(t(ry))\) stay in a compact subdisk for \(r\) close to one, by the spectral identity and the properness of \(B\). Thus the rows converge there by the matrix Cauchy integral on a larger circle inside the disk, using locally uniform convergence of the symbols and continuity of the resolvent. The inverse equations and commutations pass to the limit. Here the exponent improvement over (LCV1) for small enough \(\gamma<1\) uses the fixed class \(m,\delta\), without asserting uniformity as \(m\) grows.

**Remaining gap.** For \(B=x^d,\ t=0\), (UGD1) with \(f=C\) controls division of \(x^{d-1}\) modulo \(x^d\). It does not remove \(x^{d-1}\) from that equation. In (UGD17) the packing parameter is \(d-1\), and the unrestricted estimate at \(f=1\) from the scalar transfer still grows with \(d\). Uniform scalar graph division for \(f=1\) even on this sequence would give the full inverse bound by normal limits as \(d\to\infty\) and radial correction. No such conclusion, nor exclusion of equality at \(s=1\), has been established here.

One next test is whether (UGD1) holds with uniform budget for a scalar \(f\) of modulus at most one satisfying the weighted bound only where \(h\) is small. The proof above uses it also on good-to-good transitions in (UGD6). Those terms require a new estimate or a different way of gluing, even if one keeps the bound on every bad box.
