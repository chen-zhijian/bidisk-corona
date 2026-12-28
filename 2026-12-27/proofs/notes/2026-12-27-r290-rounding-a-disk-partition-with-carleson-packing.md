# R290. Rounding a disk partition with Carleson packing

27 December 2026, endpoint. Working proof of a disk lemma for [R281 §1 (LE1)](2026-12-27-r281-iterating-the-scalar-level-extension.md). We adapt the choice of labels in [R285 §3 (CD5)](2026-12-27-r285-adaptive-coordinate-depth-on-lacunary-pairs.md) and the treatment of vertical edges in [006 §9 (19)–(20)](../../output/pdf/bidisk-corona-2026-12-24/notes/006-bidisk-theorem-D.tex).

## 1. Statement

Write \(y(s)=1-|s|\), let \(d(s,t)=|s-t|/|1-\bar t s|\), and put \(D(t,r)=\{s:d(s,t)<r\}\). For a circular arc \(J\) of normalized length \(|J|\) write \(S(J)\) for its box of depth \(|J|\), taking the full disk for the full circle. Use ordinary area \(dA\) and supports relative to the open disk.

Let \((\theta_j)\) be a countable locally finite smooth nonnegative partition of unity on the disk, with at most \(B\) overlapping supports. Assume
\[
 \sum_j|\nabla\theta_j(s)|\le\sigma(s),\qquad y(s)\sigma(s)\le K,\qquad
             \int_{S(J)}\sigma\,dA\le K|J|                        \tag{RP1}
\]
for every arc \(J\), with a Borel density and \(B,K\ge1\). Fix any \(0<r<1\). There is a smooth nonnegative partition of unity \((\omega_j)\) with the same index set, allowing zero labels, and a relatively closed set \(E\subset\mathbb D\) such that
\[
 \begin{aligned}
 &\operatorname{supp}\omega_j\subset
       \{\theta_j\ge 5/(16B)\}\subset\{\theta_j>1/(4B)\},\\
 &\text{at every }s\notin E\text{ exactly one }\omega_j(s)=1,\\
 &\sum_j|\nabla\omega_j(s)|\le C\mathbf1_E(s)/y(s),\qquad
              \int_{S(J)}\frac{\mathbf1_E}{y}\,dA\le C|J| .
 \end{aligned}                                                     \tag{RP2}
\]
In particular local finiteness and the original overlap bound persist, and the rounded partition satisfies (LE1). There is a countable set \(\Lambda\subset\mathbb D\) with
\[
 E\subset\bigcup_{\lambda\in\Lambda}D(\lambda,r),\qquad
 d(\lambda,\mu)\ge r/8\quad(\lambda\ne\mu),\qquad
 \sum_{\lambda\in\Lambda\cap S(J)}y(\lambda)\le C|J| .             \tag{RP3}
\]
All constants depend only on \(B,K,r\). No positive gap between the largest two original weights is assumed.

## 2. Exceptional boxes and changes of label

Use \(s=(1-y)e^{2\pi i u}\) with \(u\) in turns and \(0<y\le1/4\). For a dyadic interval \(I\) of length \(h\le1/4\), use the closed box
\[
                   Q_I=\overline I\times[h/2,h].
\]
Use half-open angular intervals for the dyadic tree. Call \(I\) bad if at least one \(\theta_j\) has oscillation greater than \(1/(8B)\) on \(Q_I\). For every such \(I\),
\[
                     h\le C(B,K)\int_{Q_I}\sigma\,dA.            \tag{RP4}
\]
In fact the pullback \(f\) of the offending \(\theta_j\) is \(C K/h\)-Lipschitz on this rectangle by (RP1). At some point it differs from its rectangle mean by more than \(1/(16B)\). The difference is at least \(1/(32B)\) on an intersection with a disk of radius \(c h/(BK)\) about that point, of area at least \(c' h^2/(BK)^2\) in \(du\,dy\). On the other hand
\[
      \int_{Q_I}|f-f_{Q_I}|\,du\,dy
        \le C h\int_{Q_I}(|\partial_u f|+|\partial_y f|)\,du\,dy
        \le C h\int_{Q_I}\sigma\,dA .
\]
The first inequality follows by averaging the difference between two points over both points, integrating the derivatives along the two axis-parallel segments between them. The second uses \(dA=2\pi(1-y)\,du\,dy\). This proves (RP4), including when the large oscillation occurs at an edge. Since box interiors are disjoint, the bad intervals satisfy
\[
        \sum_{I\subseteq I_0,\ I\ {\rm bad}} |I|
                       \le C(B,K)|I_0|                            \tag{RP5}
\]
for each dyadic \(I_0\) of length at most \(1/4\).

Assign a label \(L_I\) to **every** box, including bad boxes, using its center in the \((u,y)\) coordinates. At depth \(h=1/4\) choose a largest label at the center, breaking ties by enumeration. At a child keep the parent label if its value at the new center is at least \(1/(2B)\). Otherwise choose a largest label there. Mark the starting intervals and each interval where the label is changed. At a marked interval the new label has center value at least \(1/B\).

The marked intervals satisfy (RP5) as well. Fix \(u\in I_0\) away from dyadic endpoints and follow the chain below and including \(I_0\). Between two consecutive marked intervals on it that are both good, the previous chosen label falls from at least \(1/B-1/(8B)\) to at most \(1/(2B)+1/(8B)\) along this ray at the respective center heights \(3h/4\). This uses the rule at the later mark and the oscillation bound at both boxes. The decrease costs at least \(1/(4B)\) in the radial integral of \(\sigma\). The charged radial segments have disjoint interiors. A consecutive pair with either endpoint bad is charged to a bad box, at most twice per box. Thus the number of marks on this chain is at most
\[
  1+2\#\{I\text{ bad on the chain}\}
      +4B\int_0^{|I_0|}\sigma((1-y)e^{2\pi i u})\,dy .
\]
Integrating in \(u\) over \(I_0\), using (RP1), (RP5) and the area comparison, gives the asserted bound. One may work first with finite chains and take monotone limits.

## 3. A closed set containing the interfaces

Let \(S\) be the union of two collections of closed sets in the disk.

* the compact core \(y\ge1/4\) and the closed bad boxes \(Q_I\),
* for each marked interval of length \(h\), its top \(\overline I\times\{h\}\) and the two segments \(\partial I\times(0,h]\).

The union is locally finite in the open disk, hence relatively closed. Outside \(S\) there is a locally constant choice of a single label, obtained from the most recent marked interval. More precisely, the marked tents \(\overline I\times(0,|I|]\) containing a point outside \(S\) are nested and finite, and their membership is locally constant there. Use the label of the smallest one. At points interior to the boxes this is \(L_I\) on \(Q_I\), so the corresponding \(\theta_{L_I}\) is at least \(1/(2B)-1/(8B)=3/(8B)\). The bound persists throughout the complement of \(S\) by local constancy and continuity.

Choose a maximal \(r/8\)-separated subset \(\Lambda\) of \(S\) in \(d\). Such a set exists by maximality under inclusion and is countable by separability. We prove the packing in (RP3). Points of this set with depths in \([h/2,h]\) have pairwise Euclidean distances at least \(rh/16\), since \(|1-\bar t s|\ge1-|s|\). Hence a box \(Q_I\), a top of length \(h\), or a segment at one angle between depths \(h/2\) and \(h\) contains at most \(C(r)\) points. The core contains at most \(C(r)\) points in all, and can contribute to \(S(J)\) only for \(|J|\ge1/4\).

Write \(s_0=|J|\). Bad boxes and marked tops contributing to \(S(J)\) have \(h\le2s_0\) and angular closures meeting \(J\). For either list the sum of their \(h\)'s is \(O_{B,K}(s_0)\). Indeed take dyadic intervals at the largest available length \(h_*\le\min(2s_0,1/4)\) whose closures meet \(J\), and use (RP5) within each. Their total length is at most \(s_0+2h_*\). This controls the contribution from boxes and tops.

Each angular endpoint segment of length \(h\le2s_0\) contributes \(O_r(h)\) by summing over the depth ranges \([2^{-k-1}h,2^{-k}h]\), \(k\ge0\). The preceding packing argument applies to the corresponding marked intervals. For \(h>2s_0\), **count distinct angular endpoints first**. All these dyadic endpoints lie on one grid of spacing greater than \(2s_0\), using the smallest dyadic length greater than \(2s_0\) if such marked lengths occur. Only a bounded number of these grid points lie in \(J\). Along each ray the union inside \(S(J)\) has depths at most \(s_0\), hence contributes \(O_r(s_0)\) by the same geometric sum. Counting a long segment separately at every ancestral scale could lose a logarithmic factor. This proves the packing.

Put
\[
                       E=\{s:d(s,S)\le r/4\}.
\]
This is relatively closed. The triangle inequality in \(d\) and maximality of \(\Lambda\) give the covering in (RP3). A disk \(D(\lambda,r)\) has area at most \(C_r y(\lambda)^2\) and depths comparable to \(y(\lambda)\), since \(|s-\lambda|\le2r y(\lambda)/(1-r)\) there and the same estimate holds with \(s,\lambda\) interchanged. If it meets \(S(J)\), its center lies in a box above a concentric enlargement of \(J\) by a factor depending only on \(r\), using the full disk if necessary. Indeed the center depth is \(O_r(|J|)\), and when both radii are at least \(1/2\) the angular displacement is \(O_r(|J|)\) as well. If either radius is smaller, \(|J|\) is bounded below in terms of \(r\). Summing the integrals of \(1/y\) over the covering disks by (RP3) proves the integral bound in (RP2).

## 4. Smoothing

Let \(P\) be the Borel vector equal to the selected unit coordinate vector off \(S\). On \(S\) use
\[
          P_j=\frac{(\theta_j-1/(2B))_+}
                        {\sum_i(\theta_i-1/(2B))_+}.
\]
The denominator is at least \(1/(2B)\). Thus \(P\) is nonnegative, sums to one, and \(P_j(t)>0\) always implies \(\theta_j(t)\ge3/(8B)\).

Take a nonnegative smooth bump \(\eta\) supported in the open unit disk with area integral one. Choose \(\alpha>0\) so small that \(2\alpha<r/4\) and \(2K\alpha/(1-2\alpha)\le1/(16B)\). With \(R(s)=\alpha(1-|s|^2)\), put
\[
 \omega_j(s)=\int_{\mathbb D}
        R(s)^{-2}\eta\left(\frac{t-s}{R(s)}\right)P_j(t)\,dA(t). \tag{RP6}
\]
The kernel has integral one and support in \(|t-s|\le2\alpha y(s)\), inside the disk. This gives a smooth nonnegative partition. On that support the segment gradient bound in (RP1) gives \(|\theta_j(t)-\theta_j(s)|\le1/(16B)\). Consequently \(\omega_j(s)>0\) implies \(\theta_j(s)\ge5/(16B)\), which persists on the support. This proves local finiteness and the overlap claim.

The kernel's integrated absolute gradient in \(s\) is \(O(1/R(s))\) by differentiation, since \(|\nabla R|\le 2\alpha\). Summing after integration against \(P_j\) gives \(\sum|\nabla\omega_j(s)|\le C_\alpha/y(s)\). Off \(E\), the entire Euclidean averaging disk misses \(S\), because \(d(s,t)\le |t-s|/y(s)\le2\alpha\). On that connected disk \(P\) is one constant unit vector, so the rounded weights are locally constant there as functions of the center off \(E\). This proves the remaining claims of (RP2).

## 5. A disk function detecting the exceptional region

The centers in (RP3) satisfy
\[
   \sup_{s\in\mathbb D}\sum_{\lambda\in\Lambda}
       \big(1-d(s,\lambda)^2\big)\le C,\qquad
   \inf_{\lambda\in\Lambda}\prod_{\mu\in\Lambda,\ \mu\ne\lambda}
                      d(\lambda,\mu)\ge c>0.                      \tag{RP7}
\]
For the first bound use \(h=y(s)\) and sum on rings
\(2^j h\le |1-\bar\lambda s|<2^{j+1}h\), \(j\ge0\). Each ring is in a box of length \(O(2^j h)\), taking the full circle when \(2^j h\) is bounded below by a suitable absolute constant. Indeed \(y(\lambda)\le |1-\bar\lambda s|\), and \(|s-\lambda|\le |1-\bar\lambda s|\) controls the angle when both radii exceed \(1/2\). Since
\[
           1-d(s,\lambda)^2
        =\frac{(1-|s|^2)(1-|\lambda|^2)}{|1-\bar\lambda s|^2},
\]
(RP3) bounds the ring sum by \(C2^{-j}\). For the product apply \(-\log x\le C_r(1-x^2)\) on \([r/8,1]\).

Thus the Blaschke product \(b_\Lambda\) with these simple zeros, which exists by (RP3) on the full circle, satisfies \(|b_\Lambda|\le r\) on \(E\). For every fixed \(0<\rho<1\), it has modulus at least \(c(B,K,r,\rho)>0\) off \(\bigcup_{\lambda\in\Lambda}D(\lambda,\rho)\), by the same logarithm estimate on \([\rho,1]\). In particular the disk partition can be rounded while confining all transitions to this controlled system of disks.

The result applies separately at every query of an (LE1) tree with the stated uniform controls. Packing is proved in the disk of the query parameter. No packing estimate on its inverse image in the bidisk, or on a sum over arbitrarily many different queries, is implied. Such a transfer would need a separate argument.
