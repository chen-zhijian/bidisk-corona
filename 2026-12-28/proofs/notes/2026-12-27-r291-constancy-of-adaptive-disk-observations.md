# R291. Constancy of adaptive disk observations off the closure of evaluations

27 December 2026, endpoint. Working proof. The word rigid below is shorthand for the property in [R287 §5](2026-12-27-r287-connected-lifts-detected-by-a-summable-family.md), always on compact connected sets. Use [R281 (LE1)–(LE7)](2026-12-27-r281-iterating-the-scalar-level-extension.md), the disk results [006 §9](../../output/pdf/bidisk-corona-2026-12-24/notes/006-bidisk-theorem-D.tex), and [R290 (RP1)–(RP7)](2026-12-27-r290-rounding-a-disk-partition-with-carleson-packing.md). We use the classical scalar disk interpolation theorem as in [R107 §2](2026-12-26-uniform-division-on-moving-levels.md). The proof below uses no description of Gleason parts.

## 1. Result

Let \(X\) be a countable disjoint union of full bidisks and
\[
       U_X=M(H^\infty(X))\setminus\overline{\{\text{point evaluations}\}} .
\]
Let \(C\subset U_X\) be nonempty, compact and connected. Use on every copy a tree of disk partitions as in R281 with common bounds on depth, orders, partitions and the recursive tests (LE2).

There is an enlarged union \(X'\) of copies labeled by paths, allowing repetitions, with a compact connected set \(C'\subset U_{X'}\) projecting onto \(C\). Each character of \(C'\) lifts to the bounded holomorphic algebra on the disjoint union of the corresponding open leaf sets. A lift means that restricting this character of the smaller domains to the ambient functions gives back the specified character. Individual lifts to the open sets need not constitute a connected family.

It follows that every uniformly bounded family of scalar functions admitting these trees at each fixed oscillation tolerance is uniformly rigid. In fact, if a bounded \(f\) has oscillation at most \(\epsilon\) on each leaf, choose one scalar value per nonempty leaf from the range on it, and zero on empty leaves. This defines a bounded function on \(X'\), constant on each copy. Every such function has the same character value on \(C'\), by uniform approximation by finite-range functions and connectedness. On the restricted domains the pullback of \(f\) is within \(\epsilon\) of this function. Hence
\[
                        \operatorname{diam}\widehat f(C)\le2\epsilon .
                                                                   \tag{CO1}
\]
In particular the terminal functions of R286 are rigid. R287 (CL4)–(CL5) give a second route through nested sums. We will also use the lift itself to keep adaptive parameters chosen at different nodes.

## 2. Interpolating sets and exceptional regions

Write \(X_1\) for the corresponding disjoint union of single disks, indexed by the copies of \(X\). A query \(p\) defines the homomorphism \(H\mapsto H(p)\) from \(H^\infty(X_1)\) to \(H^\infty(X)\), with the index unchanged. Denote its map on characters by \(p_*\). All disk functions and Blaschke products in this notation may differ from copy to copy. Call a list of distinct nodes on each disk uniformly interpolating when the separation products are bounded below by a common positive number. The empty list is allowed, with Blaschke product one.

Use R290 to round the partition on the query disk into weights \(\omega_j\), with a common bound \(B\) for the original overlap. Off a closed set \(E\) they choose exactly one label, locally constantly. Its original weight \(\theta_j\) is at least \(5/(16B)\). In \(X_1\), the set \(E\) is covered by disks of a fixed pseudohyperbolic radius \(R<1\) with centers satisfying (RP3). Every character in the closure of the evaluations of \(E\) annihilates some Blaschke product on uniformly interpolating lists.

Indeed along a net of points \(s\) tending to the character, choose covering centers \(\lambda\) and pass to a subnet with \(\phi_\lambda(s)\to t,\ |t|\le R\). Move every center to \(\phi_\lambda^{-1}(t)\). Depths change by bounded factors and displacement is bounded by a constant times the former depth. Packing persists by enlarging boxes about the same midpoint as in R290 §3, counting repetitions. Each new point has only a bounded number of neighbors at distance \(<1/2\) in the same copy, by packing in a box of length comparable to its depth. Greedy coloring gives finitely many lists separated within each color by \(1/2\). The proof of (RP7) gives uniform interpolation for each color. Take a subnet in one color. The points now have pseudohyperbolic distance tending to zero from those nodes, so the Blaschke product for that color has character value zero.

For any uniformly interpolating list \((v_j)\) with product \(B_0\), there are disk functions \(l_j\) satisfying
\[
 l_j(v_i)=\mathbf1_{i=j},\quad \sum_j |l_j|^{1/2}\le L,\quad
       1-\sum_j l_j=B_0 H,\qquad
                  \phi_{v_j} l_j=B_0 H_j                         \tag{CO2}
\]
with uniform bounds on \(H,H_j\). Interpolate all signs on each finite initial set, take the first sign coefficients and then their fourth powers. Bessel's inequality gives the asserted bound as in R107 §2. Take a diagonal Montel limit, retaining interpolation at all the nodes and the bound on all finite partial sums. The sums define holomorphic functions by local normality and pointwise convergence. Divide by finite partial Blaschke products with no norm loss and pass to the limit for the quotient bounds. Pad lists by zero functions using dummy nodes, say zero, without including these nodes in the product.

## 3. Passing to a smaller region in the parameter

Keep a pair \(Y\Subset_* Y^+\) of old domains in \(X\) given by the uniformly controlled restrictions of R281 §2. Empty lists are allowed. Let every character of \(C\) have a lift to \(H^\infty(Y)\). We may replace the larger domain by an intermediate \(Y_1\), leaving a positive uniform gap on both sides.

We need the following observation for an individual such \(\chi\). Suppose \(O\subset X_1\) is open and \(f_i\in H^\infty(X_1)\), \(1\le i\le k\), satisfy
\[
 \chi(f_i(p))=0,\qquad
     \max_i |f_i(s)|\ge b>0\quad(s\notin O).                     \tag{CO3}
\]
Then \(\chi\) lifts to \(H^\infty(Y_1\cap\{p\in O\})\). This holds for every query parameter in R281, regardless of whether it is already known rigid.

Indeed if no lift exists, restrictions of some finite list from \(\ker\chi\) generate the unit ideal on these smaller regions by the maximal ideal theorem. Append the \(f_i(p)\) to this list. On the parameter disk take a disk partition with oscillation \(<b/4\) for each \(f_i\) by 006 (20), after common normalization. If on a positive label set some value of some \(|f_i|\) is \(\ge b/2\), use its reciprocal throughout that cell. Otherwise the cell is in \(O\), where the earlier inverse works on \(Y_1\). By R281 §5 removing this partition on \(p\) gives a bounded inverse on \(Y\) using the old margins, a contradiction. If \(O=X_1\), the lift follows just by restriction from \(Y_1\) to \(Y\).

## 4. When the exceptional region is avoided

Suppose \(p_*C\) misses the closure of evaluations of \(E\). Put \(O=X_1\setminus E\). For every \(\chi\in C\), (CO3) holds for some list, possibly depending on \(\chi\), by compactness and the character topology. Thus \(\chi\) lifts to the bounded holomorphic algebra on
\(Z=Y_1\cap\{p\in O\}\).
Map \(Z\) into the enlarged ambient union \(X'=X\times\mathbb N\) by sending each point to the copy with the unique label chosen by \(\omega\). This is locally an inclusion. All lifts of a fixed \(\chi\) to \(Z\) give **the same character on \(H^\infty(X')\)**.

To see this take any bounded holomorphic family \(h=(h_j)\) on the enlarged ambient union. On the old ambient union set
\[
      A(x)=\sum_j\omega_j(p(x))h_j(x),\qquad
      D(v,x)=\sum_j\partial_{\bar v}\omega_j(v)h_j(x).
\]
Use the matching disk for each ambient index. The derivative data are supported on \(E\) in the first argument. Choose the list from (CO3) for \(\chi\), and on \(E\) write \(D=\sum_i f_i(v)D_i\) by dividing by the first \(f_i\) of modulus at least \(b\), setting other data zero. Set all \(D_i\) zero off \(E\). These are Borel in \(v\), holomorphic in \(x\) and bounded by \(b^{-1}\|h\|\) times the admissible derivative density in R290. Use (LE4) of R281 on the whole ambient domain to obtain \(V_i\) with
\(\bar\partial V_i=D_i(p(x),x)d\bar p\). Thus
\[
                 H=A-\sum_i f_i(p)V_i\in H^\infty(X).            \tag{CO4}
\]
On \(Z\) each \(V_i\) is bounded holomorphic and \(A\) equals the designated \(h_j\). Every lift therefore gives \(\chi(H)\) on \(h\), proving uniqueness. No character was evaluated on a nonholomorphic function.

The characters of \(H^\infty(Z)\) projecting into \(C\) form a compact set. Their image \(C'\) in the enlarged ambient spectrum is compact and projects bijectively onto \(C\) by uniqueness and existence. Hence \(C'\) is connected. It lies in \(U_{X'}\) by projection. Each of its members lifts to the union of the new smaller domains
\[
            Y_1\cap\{\theta_j(p)>1/(4B)\}
\]
in the corresponding copies by the map from \(Z\) and the original weight guarantee. For the new larger domains use \(Y^+\) with \(\theta_j(p)>0\). The uniform margins needed at the next step persist.

## 5. When interpolation selects a level

For a coordinate \(p\) and \(\chi\in U_X\), no \(B_0\) as in (CO2) can have \(\chi(B_0(p))=0\). Indeed there exists a finite bounded row \(F\) with a positive uniform gap on \(X\) whose entries are annihilated by \(\chi\), by separation from the compact closure of evaluations. Solve on the slices \(p=v_j\) by the disk corona theorem with a common bound. The sum of these columns with coefficients \(l_j(p)\) is bounded holomorphic and solves on every such slice. The error is divisible by \(B_0(p)\) with a bounded quotient by one-variable Blaschke division as in (CO2). This contradicts \(\chi(F)=0\) and \(\chi(B_0(p))=0\). Thus Section 4 alone proves the lifting assertion for all trees of coordinate queries, by iteration.

Now induct on the highest allowed order. Assume the lifting assertion for entire trees of strictly lower orders. It has the following consequence for the next parameter \(p\), including when different copies and targets \(v\in\mathbb D\) are used. If \(\widehat Q\) vanishes somewhere on a compact connected set inside \(U_X\), for \(Q=\phi_v(p)\), then
\[
                  \widehat Q=0\quad\text{on the whole set}.       \tag{CO5}
\]
For any \(a>0\) small use the lower trees of (LE2) and their connected lift. The two alternatives there can be labeled by a single binary function on the new copies, choosing one in cases of overlap. This function is constant on the lifted continuum as a character value, being idempotent. If it selects the lower bound \(|Q|\ge c(a)\), then \(Q\) is nonzero at every lifted character by its bounded reciprocal on those leaf sets, extending by zero on the other copies. This is impossible. Thus the values have modulus at most \(a\) throughout, using the restriction lifts and the same binary function. Let \(a\downarrow0\). The same reasoning applies to any enlargement by countably many copies. Orders varying among copies can be handled by the finite partition into order classes at that node. The continuum chooses one class because the characteristic functions are idempotents. We can omit the other copies, since restricting to the chosen class gives a homeomorphism on the corresponding clopen piece of the spectrum and retains the old lifts. Coordinates were already handled separately.

Suppose now there exist \(\chi\in C\) and an interpolating \(B_0\) with \(\chi(B_0(p))=0\), as occurs when \(p_* C\) meets the exceptional closure. On \(X'=X\times\mathbb N\) take \(a=(l_j(p))\). By (CO2), \(\chi(\sum l_j(p))=1\), and the family has the small-term tail (CL5). Thus some lift \(\psi\) has \(\psi(a)\ne0\) by R286 (NS4), or (CL1) and the sublinear bound for the logarithm. Put \(Q=(\phi_{v_j}(p))\). Equation (CO2) forces \(\psi(Q)=0\). The lift ignores the dummy indices since \(a\) vanishes there. In particular \(\psi(a)=1\) since \(l_j-1\) on the actual indices is divisible by \(\phi_{v_j}\) with a uniform bound.

Take the component at \(\psi\) inside
\(\pi^{-1}(C)\cap\{|\widehat a|\ge1/2\}\).
It lies in \(U_{X'}\). Equation (CO5) gives \(\widehat Q=0\) on it, so \(\widehat a=1\) throughout by the same division. By R287 (CL2) this component projects onto \(C\). Use it for \(C'\). R287 §2 ensures each of its characters has a lift to the old smaller domains on the enlarged union, since \(\widehat a\ne0\).

In this case also the projection of \(C'\) onto \(C\) is a homeomorphism. For any bounded ambient family \(h=(h_j)\), set \(H=\sum_k l_k(p)h_k\) on \(X\). On actual indices \(H-h_j\) is divisible by \(\phi_{v_j}(p)\) with a uniform quotient bound. For the other terms, every finite sum \(\sum_{k\ne j}\alpha_k l_k\), \(|\alpha_k|\le1\), vanishes at \(v_j\) and has norm at most \(L^2\). Divide by the single factor and take the supremum over phases to bound the absolute sum of quotients by \(L^2\), also at \(v_j\). For the remaining term use \(l_j-1\) as above. Thus \(\psi'(h)=(\pi\psi')(H)\) for every \(\psi'\in C'\), proving injectivity and hence the assertion by compactness.

For each new copy choose an original label \(\lambda(j)\) with \(\theta_{\lambda(j)}(v_j)\ge1/B\). Repetitions are allowed and the chosen labels depend only on the index of the copy. By (LE1) there is a common \(r>0\) such that
\[
         |\phi_{v_j}(p)|<r\quad\Longrightarrow\quad
                       \theta_{\lambda(j)}(p)>1/(4B).
\]
Apply Section 3 in the enlarged union with the disk functions \(\phi_{v_j}\) and these open disks. It gives lifts to \(Y_1\) intersected with the indicated tubes. In particular the same paired domains as at the end of Section 4 are available with the chosen labels.

## 6. Conclusion

Apply Sections 4–5 down the tree, retaining old lists of restrictions and leaving uniform positive margins after each of the boundedly many stages. The proof of (CO5) calls only previously proved lower-order assertions on full ambient copies. Section 3 uses the independently proved scalar extension estimates of R281 with all order bounds fixed. The choice of a branch in Section 5 therefore has no circular dependence on the lifting theorem at the current order. The final smaller domains are contained in their open leaf sets, giving the result by restriction.

In particular this gives rigidity for the families in R282 with absolute estimates, and also for every disk Schur postcomposition of any parameter already admitted by (LE2), by 006 (20). It gives no such assertion for arbitrary holomorphic functions of two previously admitted parameters. A further question is whether **normalized** rigidity, obtained for every moving disk automorphism of a scalar function, can replace (LE2) in new constructions. The interpolation argument only needs (CO5). The other case uses (LE5) in Section 3, and removal of that requirement would need a new proof.
