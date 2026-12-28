# R580. One permutation cycle and a perfect matching

28 December 2026. Endpoint. Working proof. There is a discrete test of the **full** cost with only one type of two-coordinate operation. We avoid any inference that orthogonal projections at different edges commute.

## 1. Exact test

Let \(N\) be even and \(S_N e_i=e_{i+1\bmod N}\). Let \(\tau\) be a perfect matching of its indices, also denoting by \(\tau\) the permutation matrix interchanging the two endpoints of every matched pair. Form
\[
 C_\tau(t)=S_N\left(\frac{I+\tau}2+t\frac{I-\tau}2\right),
 \qquad
 K_p(F;\tau)=
 \left(\inf_{\|x\|_{H^2(\mathbb C^N)}=1}
         \|M_{F(t,C_\tau(t)^p)}^*x\|\right)^{-1}.               \tag{PMT1}
\]
For every fixed admissible parent \(F\) of any length and \(p\ge2\), with \(L_p\) of R507 (JG1),
\[
             L_p\le\sup_{N,\tau} K_p(F;\tau)\le C_F,\qquad
             C_F=\lim_{p\to\infty}\sup_{N,\tau} K_p(F;\tau).      \tag{PMT2}
\]
The lower bound works even if for this \(p\) every matched distance must be divisible by an arbitrarily prescribed multiple \(L\) of \(p^2\), with \(L\mid N\). One can in particular make every matched cyclic distance as large as desired. No restriction on the size needed for \(N\) is asserted.

The upper bound holds since \(C_\tau\) is unitary on the circle, by evaluating any algebra inverse in the same calculus. The limit then follows from the lower bound by R507 (JG2). Consequently a uniform Hardy lower bound for \(F(t,C_\tau(t))\) with **first power** for all parents of the given class is already equivalent to the uniform corona theorem for that class. Indeed \(F(t,w^p)\) is in the same class on the whole closed bidisk. At a fixed parent the power is retained in (PMT2).

## 2. An exact finite cycle with one rank-one projection per edge

Start from any \(p\)-by-\(p\) matrix \(B\) of R508 (PM1). Write \(T_P(t)=I-P+tP\). Then
\[
             B(t)=U T_{P_{p-1}}(t)\cdots T_{P_0}(t),
                   \qquad U^p=I,                               \tag{PMT3}
\]
where \(U=B(1)\) and all \(P_i\) project orthogonally onto lines. To see this, \(\det B\) is a unimodular constant times \(t^p\) by the power identity. Take any line of the kernel at zero, divide off its factor on the right, and repeat. Each division is analytic since the pole in \(T_P^{-1}=I-P+t^{-1}P\) cancels. The determinant order drops by one, and the new matrix is polynomial inner. At order zero it and its analytic inverse are contractive in the disk, hence it is a constant unitary.

Use a cycle of \(p^2\) layers with fiber \(\mathbb C^p\) and, on edge \(bp+j\) to the next layer, put \(T_{P_j}\), except that at \(j=p-1\) put \(U T_{P_j}\). All layers are indexed starting at zero. The resulting inner matrix \(W(t)\) has \(W^p\) on layers divisible by \(p\) equal to the cyclic shift of \(p\) layers with common weight \(B(t)\). These layers reduce \(W^p\), and within them the constant-in-layer subspace reduces it with restriction \(B(t)\). These reducing spaces are fixed in \(t\). Thus the Hardy cost of \(F(t,W^p)\) is at least \(K(B)\) of R508.

By constant unitary changes of basis on the layers remove every \(U\), conjugating \(P_j\) to \(U^{-b}P_j U^b\) on edge \(bp+j\): take old coordinates equal to \(U^b\) times new there. The last edge is consistent because \(U^p=I\). We have only factors \(T_P\) on the edges. Write \(q=p^2\).

## 3. Simultaneous approximation by matchings

For any finite list of orthogonal projections \(P_i\) on a fixed \(\mathbb C^d\), there are even sizes \(D\), isometries \(J:\mathbb C^d\to\mathbb C^D\), and perfect matchings \(\tau_i\) on the **same** \(D\) indices such that
\[
               \max_i\|\tau_i J-J(I-2P_i)\|\to0.               \tag{PMT4}
\]
Here the sequence depends only on the finite list. Use rotation-invariant probability on the complex unit sphere and the isometry \(v\mapsto\sqrt d\,\langle v,u\rangle\) into its second norm (linear in \(v\)). Reflection \(R_i=I-2P_i\) acts on these functions by the change \(u\mapsto R_i u\). The isometry follows by unitary invariance and trace.

Partition the sphere into finitely many measurable cells of diameter at most \(\epsilon\), with positive masses \(w_a\), up to null sets, and fix a representative \(u_a\) in each. Make \(D_a\) copies of \(u_a\), where \(\sum D_a=D\), \(D\) is even and \(D_a\) is a floor or ceiling of \(D w_a\). Use the map with coordinate \(\sqrt{d/D}\,\langle v,u_a\rangle\) on each copy. Its Gram matrix tends to identity as \(\epsilon\to0\) and \(D\) is taken sufficiently large for each partition, by the sphere integral and the uniform Lipschitz bound at fixed \(d\).

For each \(i\) use the symmetric table \(w_{ab}=\Pr\{u\text{ in }a,\ R_i u\text{ in }b\}\), with row sums \(w_a\). Between distinct cells match \(\lfloor D w_{ab}\rfloor\) pairs, counting each unordered pair of cells once. Within a cell use the largest even number of copies no greater than \(D w_{aa}\) and match them in pairs. The number used from \(a\) is at most \(\lfloor D w_a\rfloor\). The total remaining is even and bounded by a constant times the square of the number of cells. Pair those copies arbitrarily. At every prescribed pair, the representatives satisfy \(\|R_i u_a-u_b\|\le2\epsilon\), and at the leftover pairs use 2. This proves (PMT4) for the approximate isometry. Correcting by the inverse square root of its Gram matrix changes it by \(o(1)\), so the conclusion holds for isometries. The common map is unaffected by the separate choices of the matchings.

Apply this with \(d=p\) to the \(q\) edges of §2. Replace each \(T_{P_i}\) by \(T_{(I-\tau_i)/2}\), obtaining a cycle \(\widetilde W\) on \(q\) layers with fiber \(\mathbb C^D\). The layerwise isometry \(J_q\) approximately intertwines the two inner matrices **and their adjoints** uniformly on the circle, by (PMT4) and self-adjointness of the projections. The same holds for the \(p\)-th powers and for \(F\) evaluated there, by polynomial approximation at fixed \(p,F\). The circle estimates pass to the Hardy adjoints by projection, since \(J_q\) is constant. Testing on \(J_q x\) for any unit Hardy input \(x\) gives in the limit a lower bound on the supremum of these costs by the cost before replacement. Increasing dimension causes no loss in the approximation of \(F\), by boundary unitarity.

## 4. One cycle in place of parallel shifts

The forward permutation in \(\widetilde W\) has \(D\) cycles of length \(q\). Fix \(D\) and take a length \(R\) divisible by \(L\), tending to infinity. On layers \(0,\ldots,R-1\) repeat the matchings with period \(q\). The forward permutation preserves the fiber index until the final edge, where it increments this index modulo \(D\) on returning to layer zero. In the enumeration \(aR+j\) with \(a\) the fiber index and \(j\) the layer, it is exactly \(S_{DR}\), and every matched distance is divisible by \(R\). The matchings always act **before** the forward step.

With no increment at the final edge, periodic repetition of a vector from the \(q\) layers, normalized by \(\sqrt{q/R}\), gives an exact reducing copy of \(\widetilde W\). With the increment it gives an approximate one. The errors in either intertwining on this copy have operator norm at most \(2\sqrt{q/R}\) on the circle, since only one layer contributes. As in §3 this suffices for the Hardy adjoints with fixed parent and power. Taking \(R\to\infty\), then the approximation in §3 arbitrarily fine, then taking the supremum over \(B\) in R508 (PM4) proves (PMT2).

## 5. Checks and direction

At \(t=1\) the two-coordinate factor is identity and at \(t=-1\) it interchanges a pair. At \(t=0\) it averages the two coordinates. It acts by 1 on their sum and by \(t\) on their difference. The absolute values of the two entries in a row can have sum greater than 1 on the circle; an argument by scalar stochastic domination throughout the disk would therefore need a further estimate. The reduction uses only the linear Hilbert action, and does not purport to approximate noncommuting reflections in norm by commuting ones. The next test is to distinguish the effects of successive matchings by the geometry of their pairs, and to check what counts of the noncommuting steps allow uniform division.
