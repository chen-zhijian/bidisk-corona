# R447. Sharp transfer at a prescribed degree ratio

28 December 2026, approximation. Working proof. For any finite Blaschke denominator one may select an inner target of a smaller prescribed degree. The bound in the first column then uses the **ratio** of degrees. Two details matter. A group outside the patch is replaced by powers at a bounded number of centers. The small Carleson estimate for patching the last coefficient uses only that coefficient's size.

## 1. Statement

Use the bidisk algebra \(A\), Euclidean norms, fixed \(m\ge1,\ 0<\delta<1\) and rows \(F\in A^{1\times m}\) with \(\delta\le |F|\le1\) on the **closed bidisk**. Write \(s=S_z(m,\delta)\ge1\), and fix
\[
       \gamma>1-\frac2\pi\arcsin(1/s),\qquad \epsilon>0.
\]
For every finite Blaschke product \(Q(z)\) of degree \(n\ge1\) and integer \(0\le d<n\), there is a finite Blaschke product \(P(z)\) of degree at most \(d\), independent of the individual row, for which every row admits
\[
 \boxed{\quad P=FG+QH,\qquad \|H\|_\infty\le s+\epsilon,\qquad
   \|G\|_\infty\le C_{\epsilon,\gamma,m,\delta}
       [1+\log(1+n/(d+1))]^\gamma .\quad}                       \tag{DR1}
\]
The coefficients are in the algebra. Degree zero is allowed. One may obtain degree exactly \(d\) by multiplying the equation by an inner factor. At \(s<1\) uniform inversion is already available. No divisibility of the column by the target is claimed. In particular (DR1) does not give uniform inversion by division by \(P\).

The inputs are the \(P=1\) case of [R366 (DAG1)](2026-12-27-r366-analytic-weights-for-arbitrary-blaschke-delays.md), and the smooth slice inverse and linear Cauchy solver from [R233 §1](2026-12-26-exact-division-from-a-carleson-integral.md). We give the geometry including constants up to absolute factors. All dyadic arcs use normalized lengths, and all zeros are counted with multiplicity. Write
\[
 t_z=1-|z|,\quad \phi_a(z)=(z-a)/(1-\bar a z),\quad
 D_a(z)=1-|\phi_a(z)|^2,\quad D(z)=\sum_{a:Q(a)=0}D_a(z).
\]

## 2. Selecting finitely many arcs

Fix an integer \(K\ge1\). For a dyadic arc \(I\), write \(l_I=|I|\), \(\xi_I\) for its midpoint on the circle, \(x_I=(1-l_I)\xi_I\). Use boxes \(S_I\) with angle in \(I\) and \(0<t_z\le l_I\), and tiles \(S_I\setminus\bigcup_{\text{children }J}S_J\). Use half-open arcs and assign zero to the root tile. For any fixed \(Q\) only finitely many tiles contain zeros.

Mark every \(I\) with \(D(x_I)>K\). The number of these marks is at most \(C n/K\). Indeed, on the arc \(I\)
\[
       D(x_I)\le C l_I W(\xi),\qquad
       W(\xi)=\sum_a (1-|a|^2)/|1-\bar a\xi|^2 .
\]
Use \(|\xi-x_I|\le(1+\pi)l_I\) and \(|1-\bar a x_I|\ge l_I\). At each boundary point sum \(1/l_I\) over the marked arcs containing it. The geometric sum is at most \(C W(\xi)/K\). Integrating proves the count since \(\int W\,dm=n\). Finiteness also follows from boundedness of \(W\) for fixed \(Q\).

Select all marked arcs and perform this additional bottom-up selection. Maintain the count of zeros of each box outside its already selected strict descendant boxes. Select the arc if the count is at least \(K\), or if both child trees already contain a selected arc. Once selected, the box passes zero free zeros to its parent. Include the root at the end. Call the set \(\mathcal J\). The count-triggered selections use disjoint batches of at least \(K\) actual zeros. The other new selections before adding the root are branch nodes of the compressed selected tree and number at most the number of its leaves. Consequently
\[
                      |\mathcal J|\le 1+C n/K.                   \tag{DR2}
\]
Any box has at most two maximal selected **strict** descendant boxes, since two incomparable ones in a child tree would cause selection of their lowest common ancestor. Outside those maximal boxes the free count is below \(K\) if the arc itself is unselected. At a selected arc the free count is at most \(2K\) plus the number in its own tile. Indeed each child passes fewer than \(K\) zeros.

For each \(I\in\mathcal J\) take a smooth \(0\le\chi_I\le1\) equal to one on \(|z-\xi_I|\le 8l_I\), zero for \(|z-\xi_I|\ge16l_I\), with gradient bounded by \(C/l_I\). In particular the root cutoff is one. Order by increasing lengths, arbitrarily at a tie, and put
\[
           \theta_I=\chi_I\prod_{J<I}(1-\chi_J).
\]
These form a nonnegative partition of unity. Differentiating or using the recursion for the remaining mass gives
\[
       \sum_I|\bar\partial\theta_I|
           \le 2\sum_I|\bar\partial\chi_I|.
\]
For a derivative falling on one factor, the sum of later partition weights conditional on surviving that factor is at most one. Whenever \(\theta_I\ne0\), the point is outside the closed \(8l_J\) neighborhoods of all strictly smaller selected arcs \(J\).

## 3. Local equations

Use an absolute constant \(C_0\) sufficiently large. If \(D(x_I)>C_0 K\), then wherever \(\theta_I\ne0\) one has \(l_I/2<t_z\le16l_I\). For if \(t_z\le l_I/2\), the dyadic arc \(J\) of length \(l_I/2\) in the direction of \(z\) satisfies \(|z-\xi_J|\le (1+\pi)l_J\) and \(|x_J-x_I|\le C l_I\). Thus \(D(x_J)\ge cD(x_I)>K\) by the formula for \(D_a\). This forces \(\chi_J=1\), a contradiction. For these large values of \(D\) use the local solution \((V,0)\), where
\[
           F V=1,\qquad |V|+t_z|\bar\partial V|\le C_{m,\delta}
\]
from R233, smooth in the interior in \(z\) and disk algebra valued in \(w\). Only a compact subdisk occurs in these terms for the individual tree.

For \(D(x_I)\le C_0 K\) we construct a product \(Q_I\) of degree \(\le C K\) such that \(Q_I/Q\) is holomorphic near the support of \(\theta_I\) in the closed disk and has modulus at most one there. Take all dyadic arcs \(U\) of length \(l_I\) whose angular base meets \(\{|\xi-\xi_I|\le128 l_I\}\). Their number is absolutely bounded. Partition the zeros as follows.

* Outside their boxes, retain all zeros with \(|a-\xi_I|\le64 l_I\). These have \(t_a>l_I\) (otherwise their direction would be on those bases). There are at most \(C K\) of them since \(D_a(x_I)\ge c>0\). The remaining exterior group has \(|a-\xi_I|>64l_I\).
* In each such \(U\), set aside the groups in its maximal selected strict descendant boxes \(S_J\), and retain all remaining zeros. The retained count is at most \(C K\). Indeed \(D(x_U)\le C D(x_I)\) by center comparison, every zero in the tile of \(U\) contributes at least an absolute constant there, and §2 applies.
* Each set-aside \(J\) satisfies \(D(x_J)\le C K\). If it is a child of \(U\) use center comparison. Otherwise its parent is unselected, hence has potential at most \(K\), and the same comparison applies.

Use all retained factors in \(Q_I\). For the exterior group use the factor \(\phi_{x_I}^{\lceil C_1 K\rceil}\). For each set-aside group use \(\phi_{x_J}^{\lceil C_1 K\rceil}\). Only a bounded number of powers have been used. We verify the modulus claim for sufficiently large absolute \(C_1\).

For the exterior group and \(|z-\xi_I|\le16 l_I\), one has \(|\phi_a(z)|\ge c\) and
\[
                    D_a(z)\le C D_{x_I}(z) D_a(x_I).
\]
Indeed \(|1-\bar a z|\ge |a-z|\ge(3/4)|a-\xi_I|\), while \(|1-\bar a x_I|\le C|a-\xi_I|\) and \(|1-\bar x_I z|\le C l_I\). Also \(|1-\bar a z|\le |a-z|+2t_a\) gives the first bound. In each set-aside group \(|a-\xi_J|\le(1+\pi)l_J\), and on the support in question \(|z-\xi_J|\ge8 l_J\). Now \(|1-\bar a z|\ge c|z-\xi_J|\), \(|1-\bar a x_J|\le C l_J,\ |1-\bar x_J z|\le C|z-\xi_J|\). These give the same two estimates with \(J\) in place of \(I\). Thus for either group, using its index \(B=I\) or \(J\),
\[
       \sum_{\rm group}-\log|\phi_a(z)|
           \le C K D_{x_B}(z)
           \le -2 C K\log|\phi_{x_B}(z)|.
\]
This proves the claim, including cancellation of every retained zero with its full multiplicity. The omitted zeros are separated from the support. The quotient times the smooth cutoff extends by zero wherever that quotient has a remaining pole.

By R366 with target one and slack \(\epsilon/2\), solve \(1=F G_I+Q_I H_I\) at bounds
\[
        \|G_I\|\le C_{\epsilon,\gamma} [1+\log(1+K)]^\gamma,
        \qquad\|H_I\|\le s+\epsilon/2 .
\]
If \(Q_I\) is constant use its inverse in the last block. The local equation for \((F,Q)\) thus has solution \((G_I,(Q_I/Q)H_I)\) with the same bounds on the support. In particular derivatives of the possibly large quotient off this support will never be estimated.

## 4. A small Carleson bound for arbitrary selected families

This step uses only finiteness of \(\mathcal J\). For a positive integer \(L\) put
\[
   P=\prod_{I\in\mathcal J}\phi_{x_I}^L,\qquad
   g(z)=\sum_{I\in\mathcal J}\frac{{\bf1}_{\{|z-\xi_I|\le16l_I\}}}{l_I}.
\]
The measure \(|P|g\,dA\) has Carleson norm at most \(\eta_L\to0\), uniformly over the family. One may use
\[
                        \eta_L=C\log(e+L)/L .                  \tag{DR3}
\]
Here \(dA\) is normalized area and the norm is the supremum of mass on \(S_A\) divided by \(|A|\) over all arcs \(A\). It suffices to use dyadic testing boxes, since any arc is covered by at most two dyadic arcs of a single length at most twice its own and at least its own.

For a tile indexed by \(T\), set
\[
              b_T=\frac1{l_T}\sum_{\substack{J\in\mathcal J\\J\subseteq T}}l_J .
\]
On that tile \(\sum_{I\in\mathcal J}D_{x_I}(z)\ge c b_T\), by the lower bound \(D_{x_J}(z)\ge c l_J/l_T\) for \(J\subseteq T\). Index a term contributing to \(g\) by \(l_I=2^j l_T\). Only \(j\ge-5\) can occur. For fixed \(j\) at most an absolute number of \(I\)'s occur, and \(D_{x_I}(z)\ge c 2^{-j}\) on the corresponding intersection. These follow directly from the angular distance \(O(l_I)\) and \(t_z\asymp l_T\), enlarging constants for the five negative indices. Thus this part of the integral on that tile is at most
\[
                 C 2^{-j} l_T e^{-c L 2^{-j}} e^{-c L b_T}.    \tag{DR4}
\]
Use \(|P|\le\exp[-(L/2)\sum_I D_{x_I}]\). We sum only over tiles meeting a contributing neighborhood at that index \(j\).

In a fixed dyadic testing box \(S_A\), for \(u\ge0\), the sum of \(l_T\) for these tiles with \(b_T\le u\) is at most
\[
                         C(1+j_+ +u)|A|.                        \tag{DR5}
\]
To see this take maximal arcs \(T_0\subseteq A\) with \(b_{T_0}\le u\). Each tested tile is below one of them, including possible equality. The first \(j_++1\) levels under \(T_0\) cost at most \((1+j_+)l_{T_0}\). On further levels \(l_I<l_{T_0}\). Each \(I\subseteq T_0\) contributes tiles at just one length \(l_T=2^{-j}l_I\) with total base length at most \(C l_I\), using \(j\ge-5\). Summed over such \(I\) this costs \(C u l_{T_0}\). The remaining \(I\)'s are disjoint from \(T_0\), and only tiles within \(C l_I\) of an endpoint of \(T_0\) contribute, costing at most \(C l_I\) **in total at each length**. Sum the geometric series, then sum over the disjoint maximal arcs.

Integration of (DR5) against \(cL e^{-c L u}\,du\) controls the weighted sum in (DR4). Finally
\[
       \sum_{j\ge-5}2^{-j}(1+j_+) e^{-c L 2^{-j}}
                               \le C\log(e+L)/L
\]
by splitting at \(2^j=L\). This proves (DR3). In particular it is not assumed that the original selected boxes themselves have bounded packing.

## 5. Patching the two coefficients at separate costs

Let \(D_*=(F,Q)\), and let \(Y\) be \(P\) times the \(\theta_I\)-average of the local columns of §3. Then \(D_*Y=P\) and the bounds for its first and last blocks are \(C_{\epsilon,\gamma} B_K\) and \(s+\epsilon/2\), where \(B_K=[1+\log(1+K)]^\gamma\). In the open disk in \(z\) its \(\bar\partial\) derivative is bounded blockwise by
\[
          C_{\epsilon,\gamma} B_K |P|g,\qquad
                         C(s+\epsilon/2)|P|g .
\]
Use §2 on the partition derivatives. For the extra derivatives of \(V\), use \(t_z>l_I/2\) where those terms occur. No derivatives in \(w\) are needed.

Use \(W=(V,0)^{\mathsf T}\) in the sense of stacking a column and a last zero. The skew matrix
\[
             \Omega=(\bar\partial Y)W^{\mathsf T}
                       - W(\bar\partial Y)^{\mathsf T}
\]
satisfies \(\Omega D_*^{\mathsf T}=\bar\partial Y\). Its first square block is bounded by \(C_{\epsilon,\gamma}B_K |P|g\), and the last row and column by \(C_{m,\delta}(s+\epsilon/2)|P|g\). Here the zero in \(W\) prevents the large first bound from entering the last row.

Use the same linear solution kernel for all entries as in R233 (ECI3) with the measure \(|P|g\,dA/\eta_L\) of bounded Carleson norm. By scaling the data there is a skew solution \(\bar\partial U=\Omega\) with boundary bounds \(C_{\epsilon,\gamma} B_K\eta_L\) on the first block and \(C_{m,\delta}(s+\epsilon/2)\eta_L\) on the last row and column. For clarity, the proof in R233 bounds the exponential from the positive part at \(\xi\) by a constant and integrates the boundary Poisson kernel against the negative radial-tail exponential. These estimates apply to the normalized measure above. The present data need not vanish near the circle. For each individual finite family the majorant density is bounded. The kernel factor \((1-|\xi|^2)/(1-\bar\xi z)\) is bounded by two, and the positive exponential is uniformly bounded. For each fixed \(\xi\) the integrals in the analytic factor are continuous up to the circle, by cutting out a small neighborhood of a boundary singularity of \(1/(1-\bar u z)\), whose area integral there tends uniformly to zero for bounded density. Likewise the Cauchy singularity in \(\xi\) has uniformly small integral on small disks about \(z\). This gives continuity in the disk algebra norm in \(w\) up to the \(z\)-boundary, and the same distributional equation by the diagonal value of the analytic factor. Skew symmetry is preserved by linearity.

Now \(Y-U D_*^{\mathsf T}\) belongs to \(A^{m+1}\), still solves the equation and has first block bounded by \(C_{\epsilon,\gamma} B_K\) and last block bounded by \(s+\epsilon/2+C_{m,\delta}(s+\epsilon/2)\eta_L\), by the maximum principle. Choose the integer \(L\) once so that the last bound is at most \(s+\epsilon\).

For \(n\ge K\), (DR2) gives \(\deg P\le C_* L n/K\) with absolute \(C_*\). For \(n<K\) one can instead take \(P=1\) using R366 on \(Q\). Choose
\[
                       K=\left\lceil 2 C_* L n/(d+1)\right\rceil
\]
with \(C_*\ge1\). For \(d\ge1\) the degree in the first case is at most \((d+1)/2\le d\), and at \(d=0\) the second case applies. This proves (DR1).

## 6. Tests and limits

For \(Q=z^n\), (DR1) has the power ratio of R353, with an unspecified smaller-degree target. For \(n\) simple zeros all very near a single boundary point, counting every ancestor of their box can cost arbitrarily more than \(n\). The branch rule only selects a unary ancestor for an independent reason. The marked count uses \(D_a(x_I)\), which decays when the tile is far above the zero. For full trees of selected arcs the sum of their base lengths need not be bounded. This is the reason for keeping \(b_T\) in (DR4). Without suppressing derivatives of the partition at the joins, the separate bound on the last row would still produce a fixed enlargement of \(s\).

The degree saving is achieved by selecting \(P\). In particular there is no uniform estimate here with a prescribed pair of products or with \(Q\) required to contain \(P\). The next application is to an invariant subspace of scalar shift multiplicity one where the freedom to choose the smaller product is available.
