# R265. Arbitrary widths on a moving set of roots and inside its clusters

27 December 2026, approximation. Working proof combining the weak inverses of [P01 (5)–(6)](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex), the angular differences of [R261](2026-12-27-r261-moving-poisson-laws-without-a-width-list.md), and the small targets of [R144](2026-12-26-transfer-between-root-scales.md). The measured law need not have analytic moments. The reference roots have them.

## 1. Two statements

Write \(\pi_{u,L}\) for the Poisson probability at \((1-1/L)u\) when \(u\in\mathbb T,\ 1\le L<\infty\), and for the point mass at \(u\) when \(L=\infty\). All torus laws below have first marginal Haar. Fix \(m,\delta\), assume \(\delta\le |F|\le1\) on the closed bidisk for the algebra row of length \(m\). Use Euclidean norms and normalized Haar. Fix constants \(b,B,C\ge1\).

Let \(d\ge1\) be an integer. Take the \(D\) roots \(u_i(z)\) of a monic polynomial in the second variable with bounded analytic coefficients in \(z\), whose roots are in the closed disk inside, and distinct and unimodular at almost every first boundary coordinate. Assume at most \(b\) roots per equal half-open \(d\)-cell there. In particular \(D\le bd\). No individual analytic labeling is assumed. On each fiber distribute a probability over the labels \(i\), giving each mass at most \(B/d\). All selections of laws and labels are measurable.

* **Single level.** At label \(i\), allow any probability mixture of the \(\pi_{u_i,L}\), including dependence on \(z,i\). For every \(\epsilon>0\) one has
\[
       \exists G\in A(\mathbb D^2)^m,\quad
       \|G\|_\infty\le K,\qquad \|1-FG\|_{L^2(\mu)}\le\epsilon. \tag{AC1}
\]
The constant depends only on \(m,\delta,b,B,C,\epsilon\), independent of the number of roots, scales, and distribution of widths.
* **Two levels.** For integers \(d\le T\le R\), allow each label \(i\) to split into children \(v\) with \({\rm dist}(v,u_i)\le C/T\). Each child carries one \(\pi_{v,L}\), with arbitrary individual \(L\) and weight at most \(BT/(dR)\) in the whole conditional probability. Assume at most \(b\) children in total in each equal \(R\)-cell, counting labels. No analytic dependence of the children is required. Then (AC1) holds with the same allowed dependencies. If the children themselves form a set of reference roots as above, one may use **arbitrary mixtures of widths at each child**.

A root can carry zero mass. The budget is chosen before \(d,T,R,D\), the law and the parent. In particular the hypotheses permit \(R/T\) children per group up to fixed factors, with \(R/T\) unbounded.

## 2. Weak tuple inverses with angular corrections

Use a generic algebra row \(P\) with fixed gap and upper bound one. We construct a Laurent column \(Q\) with norm at most \(K_\tau\) and negative degree at most \(K_\tau d\), and such that
\[
     \|1-PQ\|_{L^2(\pi_{u_i,L})}\le\tau\qquad
                          (L\ge A_\tau d) .                    \tag{AC2}
\]
This is at every root on each good fiber. In the two-level application \(P\) is polynomial of degree at most \(2k\) in \(w\), \(1\le k\le c_\tau T\). There (AC2) holds with \(\pi_{v,L}\) in place of \(\pi_{u_i,L}\) for *every* \(v\) within \(C/T\) of \(u_i\), provided \(T\ge A_\tau d\). The constants can be chosen before the scales.

Apply (MP2) to the coordinate columns of \(P\). In matrix notation
\[
    E(w,t)=P(t)-P(w)V(w,t),\quad \|V\|_\infty\le L_\theta,
       \quad\|E\|_\infty\le C_0,\quad
       \|E(\cdot,u)\|_{L^2(\pi_{u,L})}\le\theta                 \tag{AC3}
\]
where \(C_0\) is independent of \(\theta\). The last assertion follows by the same proof with \(t=u\) fixed, since the ratio now has radius \(1-1/L\) and obeys the identical density bound. For polynomial \(P\) take the polynomial itself in (MP3), so only scales up to \(2k\) occur and
\[
                |E(w,u)|\le C_1\min(1,k\,{\rm dist}(w,u)).
\]
Here and below constants with subscripts may depend on the fixed gap, length, \(b,B,C\). If \(L\le T\), the kernel at \(v\) is bounded by a fixed multiple of that at \(u_i\). For \(L>T\), the last display costs at most \(C_2(k/T+\sqrt{k/T})\) in norm at \(v\), by integrating the squared truncated distance, including \(L=\infty\). Thus (AC3) holds at the children with an arbitrarily small prescribed error by choosing \(\theta,c_\tau\) small. Neither parameter changes \(C_0\).

For each ordered distinct tuple \(I\) use the bounded tensor column \(g_I\) in P01 (5) for \(P\), with \((\bigotimes_{i\in I}P(u_i))g_I=1\) and \(\|g_I\|\le C_3^{|I|}\). The proof in (5)–(6) applies to this monic covering, independent of the measuring law. Form \(U_I\) by telescoping
\[
        P(w)U_I=1-\left(\bigotimes_{i\in I} E(w,u_i)\right)g_I.
\]
Replace the factors \(P(u_i)\) by \(E(w,u_i)\) one at a time, extracting \(P(w)V(w,u_i)\) in each difference. This gives \(\|U_I\|\le L_\theta C_4^{|I|}\) after increasing \(L_\theta\ge1\).

Use the polynomials
\[
 \chi_i=\left(d^{-1}\sum_{r=0}^{d-1}(u_i/w)^r\right)^2,\qquad
 \sum_i|\chi_i|\le C_b,\qquad
 |1-\chi_i|\le C_5\min(1,d\,{\rm dist}(w,u_i)).
\]
The middle bound follows from the cell count and the squared geometric sum. Start with the finite expression
\[
        \sum_{I\ne\varnothing}\frac{U_I}{|I|!}
              \prod_{i\in I}\chi_i\prod_{j\notin I}(1-\chi_j),   \tag{AC4}
\]
over ordered tuples. Expand the last product and retain only total degrees at most \(J\) in the \(\chi\)'s to define \(Q\). Its norm is bounded by \(L_\theta\exp((1+C_4)C_b)\). Its negative degree is at most \(2Jd\). The error in the **pairing** from truncation is bounded by \(\sum_{l>J}(C_6 C_b)^l/l!\) independently of \(L_\theta\), since \(|PU_I|\le 1+(C_0 C_3)^{|I|}\). The factorial estimate comes by summing over the union of the selected and additional labels, then over its subsets.

In the full expression the weights including the empty choice sum to one. Fix \(i\). The sum in absolute value of the residual terms for tuples omitting \(i\), including the empty tuple, is at most \(C_7|1-\chi_i|\). For tuples containing \(i\) it is at most \(C_7 |E(w,u_i)|\). Both estimates follow by the same product expansion using the sum bound for \(|\chi_j|\). On the indicated kernels the first factor has norm at most \(C_8(A_\tau^{-1/2}+A_\tau^{-1})\), by the displacement tail and, for children, \(d/T\le1/A_\tau\). These estimates prove (AC2) by choosing \(J,A_\tau\) large and \(\theta,c_\tau\) small.

For analyticity, symmetric polynomials of labels outside \(I\) are polynomials in the full elementary symmetric functions and selected labels by division of generating polynomials at zero. Every other free algebra factor in (AC4) can be uniformly approximated by polynomials before summation. The sums against \(g_I\) are bounded analytic in \(z\) by (5). Thus \(w^{2Jd}Q\) is a uniform boundary limit, with essential supremum in \(z\) and supremum in \(w\), of polynomials in \(w\) with bounded analytic coefficients in \(z\). Approximation here is for each fixed covering and finite data. The uniform norm of the result comes from (AC4), without a bound on the individual coefficient expansions.

## 3. Correcting a target of small product energy

Use a generic number of cells \(r\ge1\), parameter \(0<\alpha\le1\) and at most \(b\) centers per cell with mass at most \(B/(\alpha r)\) each. First take the single-level setting with \(r\) in place of \(d\) and this enlarged mass bound. Allow also the shifted version of (AC2) with center displacements \(\le C/T,\ T\ge A_\tau r\) and the indicated polynomial row restriction. Let the target \(h\) have \(\|h\|_\infty\le2\) and \(\int |h|^4dm_2\le A\alpha\), polynomial in \(w\) with bounded analytic coefficients in \(z\). For every \(\epsilon>0\) we obtain
\[
   \|G\|_\infty\le K_\epsilon,\qquad
                 \|h-PG\|_{L^2(\mu)}\le\epsilon                 \tag{AC5}
\]
with additional dependence on \(A\). The shifted restrictions are chosen in terms of this tolerance. The unshifted result also holds for arbitrary measurable centers without a covering, provided there is only one width per center.

Here are the measure estimates. Call widths \(L\ge A_\tau r\) narrow. Their combined conditional mass per \(r\)-cell is at most \(C_9/(\alpha r)\). For nearby centers use their mass bound and for centers \(j\) cells away, outside a fixed neighborhood, the kernel mass on the cell is \(O(j^{-2})\), including the shift. The broad part has density \(p\) with
\[
                          \|p\|_{L^2(m_2)}\le C_\tau/\sqrt\alpha .
\]
Spread each center mass uniformly on its \(r\)-cell, obtaining a function \(q\) of integral at most one and supremum \(\le C_{10}/\alpha\). For \(g\ge0\), the kernel mean of \(g\) at a broad label is at most \(C_\tau {\cal M}_w g\) at every point of its reference cell. This follows by summing the kernel over doubled arcs, because distances from the kernel center to that cell are \(O_\tau(1/L)\). Thus \(\int g p\le C_\tau\int q {\cal M}_w g\), and the circle maximal theorem gives the assertion.

In the unshifted case of arbitrary measurable centers take the patches of [R149](2026-12-26-bounded-extension-on-patches.md) (BP3). For each cell use (MP1) on the **whole** narrow probabilities whose centers lie in that cell or its two neighbors, with their original weights and normalization. There are at most \(3b\) per fiber and the sum of the patch masses is at most three. Use zero on empty patches. Blend by the convolutions of cell indicators with a Fejér kernel of degree \(D_0=\lceil C_\tau r\rceil\). For a sample within distance \(1/r\) of its center the total weight of irrelevant patches is \(\le C r/D_0\), by the kernel tail. The remaining samples have narrow mass at most \(C/A_\tau\). By convexity of the squared error, first fixing the patch tolerance, then \(D_0/r\) and \(A_\tau\) large in terms of the resulting patch bound, we get
\[
     \|1-PQ\|_{L^2(\mu_{\rm narrow})}\le \tau,\qquad
                 \|Q\|_\infty\le K_\tau,\quad Q\in w^{-D_0}A^m .
\]
This substitutes for (AC2) in that case. For the other cases take \(D_0=2Jr\) in (AC2).

Use [R143](2026-12-26-scaled-tuple-approximation.md) (ST1) to get \(X\) with \(\|X\|_\infty\le C_\xi,\ H=h-PX,\ \|H\|_\infty\le C_{11},\ \|H\|_2\le \xi\sqrt\alpha\), adjusting the input tolerance for \(A\). We can take \(X\) polynomial in \(w\) by Fejér smoothing with slack, since \(h\) has finite degree and the commutator with \(P\) goes to zero uniformly for fixed data. Put
\[
 G=X+Q(H-{\cal T}H),\qquad h-PG=H(1-PQ)+PQ\,{\cal T}H
\]
using a smooth cutoff preserving through \(D_0\), zero from \(2D_0\), of bounded convolution norm. All negative powers cancel. In the narrow law the first term costs \(C_{11}\tau\). The second costs \(C_\tau\xi\), since for a polynomial \(p_0\) of degree at most \(2D_0\) the sum of the \(r\) cell suprema of \(|p_0|^2\) is at most \(C(r+D_0)\int |p_0|^2dm\) by variation and Bernstein. Apply the narrow cell mass bound to \({\cal T}H\). On the broad law the **squared** error costs at most
\[
 \|p\|_2\|h-PG\|_\infty\|h-PG\|_2\le C_\tau\xi .
\]
Choose \(\tau\) then \(\xi\). The ambient bound is \(C_\xi+C K_\tau\). Approximate by polynomials in \(w\) with bounded analytic \(z\)-coefficients as in Section 2 and dilate the coefficients in \(z\) for algebra columns, with slack. Convergence on a common full set of first coordinates is uniform in the second coordinate for each finite polynomial. This proves (AC5), and with \(\alpha=1,h=1\) gives the single-level assertion.

## 4. A transition that keeps the broad samples

Take the two-level data. With \(k=\lfloor c T\rfloor\), form the smooth truncation \(F_k\) and row \((F_k,w^k)\) of (TR4) in R144. The normalized gap is fixed, since \(|F-F_k|\le C_{12}|w|^k\) in the closed bidisk. Apply the shifted version of (AC5) with \(r=d,\alpha=1,h=1\) to this normalized row, using slack. The constants \(c>0\) sufficiently small and \(A_\tau\) sufficiently large are now fixed. Assume \(T/d\ge \max(A_\tau,8/c)\). Undoing the normalization gives algebra columns \(U,V_0\) bounded by a fixed \(K_0\), with
\[
   1-FU=E_0+w^k b_0,\qquad
   \|E_0\|_{L^2(\mu)}\le\epsilon/3,\qquad
   b_0=V_0+(F_k-F)U/w^k,\quad \|b_0\|_\infty\le C_{13}K_0 .   \tag{AC6}
\]
All quotients are analytic. For smaller \(T/d\) apply the unshifted (AC5) to the children with \(r=R,\alpha=d/T\) directly on \(h=1\), increasing \(A\) by the fixed threshold.

It remains to approximate \(w^k\) to any fixed tolerance \(\gamma>0\) before multiplication by \(b_0\). Set \(a=\lfloor k/2\rfloor,\ l=k-a\), so \(a,l\asymp_c T\). Take \(Y_a\) in [R258](2026-12-26-uniform-local-errors-for-a-delayed-target.md) (UL1) with residual \(Z=w^a-FY_a\) uniformly bounded. For each \(L\le T\) the norm of \(Z\) against \(\pi_{v,L}\) can be made arbitrarily small uniformly by increasing the budget in (UL1). Indeed for \(L\ge a+1\) compare the kernels at cost \(O_c(1)\), and for smaller \(L\) use Poisson convolution from radius \(1-1/(a+1)\).

For the other widths use the construction of [R146](2026-12-26-moment-cutoffs-for-high-powers.md) (HC1) with the **reference measure** \(d^{-1}\sum_i\delta_{u_i}\) of mass \(D/d\le b\). Its positive moments are bounded analytic by the monic polynomial. Explicitly set
\[
 H_0(z,x)=d^{-1}\sum_i(1+u_i x)/(1-u_i x),\quad
 M=\beta T/d,\qquad
 h=w^l\,\Phi_{l-1}*_{w}
        \left[\frac{H_0(z,\bar w)}{H_0(z,\bar w)+M}\right],
\]
where convolution acts only on the bracket, with boundary values taken in the independent disk variable \(x\). The positive real part follows on each good fiber and inside by Poisson integration. Thus \(h\) is a polynomial in \(w\) with analytic coefficients, \(\|h\|_\infty\le1\), and
\(\int |h|^4dm_2\le (D/d)/(M+D/d)\le b(d/T)/\beta\).
For \({\rm dist}(w,u_i)\le C'/T\), (HC1)'s Fejér comparison gives
\[
 |w^l-h|^2 \le
 \frac{C_{14}M}{M+\Re H_0(z,(1-1/l)\bar w)}
                   \le C_{c,C'}\beta .                         \tag{AC7}
\]
The single reference atom contributes \(\gtrsim_{c,C'} T/d\) to the real part. Under every child law with \(L>T\), including a point, the complementary probability is \(\le C_{15}/(C'-C)\) for \(C'>C\). First take \(C'\) large and then \(\beta\) small. Together with the broad estimate for \(Z\), this makes \(\|Z(w^l-h)\|_{L^2(\mu)}\le\gamma/2\).

Apply the unshifted (AC5) to the children with \(r=R,\alpha=d/T,\ A=b/\beta\) to get an algebra column \(G_1\) solving for \(h\) within \(\gamma/[2(1+\|Z\|_\infty)]\), using the fixed upper bound on \(\|Z\|_\infty\). Then
\[
     w^k-F(w^l Y_a+ZG_1)=Z(w^l-h)+Z(h-FG_1).
\]
The right side costs \(\le\gamma\). Take \(\gamma=\epsilon/[3(1+C_{13}K_0)]\) and add the column times \(b_0\) in (AC6). All constants are fixed in the stated order. This proves (AC1).

## 5. Sampling and limitations

Apply this to [R263](2026-12-27-r263-two-scales-of-concentrated-fiber-mass.md) with either \(a=0\) or \(a=1\). Use \(d=n,\ T=n^2,\ R=n^3\), parents given by the roots of \(w^n=z^{an}\), and the \(n^2\) indicated children. The separation gives an absolute cell count at the child scale. Take \(L=M\) at each child, and include a Haar part of any weight by splitting each child into two labels with widths \(M,1\) and doubling the cell count. The sampled kernel estimate of R263 Section 3 holds fiberwise also when the centers rotate. The right side is dominated by an absolute constant times the conditional density of the mixture with equal Haar and broadened parts. Apply (AC1) at the adjusted tolerance and the last sampling and conductor correction of [R262](2026-12-27-r262-broadened-laws-at-every-dyadic-scale.md), Section 5. This solves the sampled approximation uniformly on both examples in spite of (TC3).

The weak tuple step used a genuine monic covering and bounded local counts. Arbitrary measurable centers without a covering in (AC5) use only one Poisson probability per center, or a fixed finite number by increasing the count. The transition proof chooses its finer tolerance after fixing \(K_0\). It gives no budget independent of arbitrarily many transitions, and the root hypotheses have not been obtained for arbitrary densities in P01 (3).
