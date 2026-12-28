# R304. Branching cost of the Jones correction

27 December 2026, endpoint. Working proof. See [R300 §1, (VP1)–(VP3), and §3, (VP7)](2026-12-27-r300-disk-division-preserving-variation.md) and [006 §§9, 67, especially (19)–(22)](../../output/pdf/bidisk-corona-2026-12-24/notes/006-bidisk-theorem-D.tex).

The disk argument in R300 uses a single partition and a single kernel for an ordered list. On a rooted tree there are two separate issues. A common partition for all rows can be too expensive, even for a star. With partitions varying along the tree, excellent estimates along each branch need not give a simultaneous variation estimate for the exterior-square primitive. We prove both obstructions and give two positive results about the inverse selection problem. The general inverse selection problem remains open.

## 1. Formulation

Consider a finite rooted tree. A choice at a vertex is shared by all paths through it. For a root-to-leaf path \(\lambda\) write
\[
 V_{p,\lambda}(x)=
 \max_{\mathcal I}\left(\sum_{[u,v]\in\mathcal I}
               |x_v-x_u|^p\right)^{1/p},\qquad
 \|x\|_{p,\lambda}=\max_{v\in\lambda}|x_v|+V_{p,\lambda}(x),
\]
using edge-disjoint nondegenerate intervals of the path. At a disk point \(w\) all entries are evaluated at that same point. Norms on columns and exterior powers are Euclidean in their usual orthonormal bases. Write \(dA\) for ordinary area, \(dm\) for normalized angular measure, and \(\bar\partial=\partial/\partial\bar w\).

For rows \(F_v\) of length \(m\), holomorphic in the disk, consider the hypotheses
\[
 \delta\le |F_v(w)|\le b,\qquad
 V_{p,\lambda}(F(w))\le L
           \qquad(w\in\mathbb D,\ v\text{ arbitrary},\ \lambda\text{ arbitrary}).
                                                                    \tag{BJC1}
\]
The inverse question for \(1<p<2\) asks for simultaneous bounded holomorphic columns \(G_v\) with \(F_vG_v=1\) and \(\sup_{w,\lambda}\|G(w)\|_{q,\lambda}\) uniformly bounded for some \(q<p/(p-1)\), \(q\ge1\). All bounds should precede the tree and the rows.

Recall the disk construction. Use a smooth nonnegative partition of unity \((\theta_{vl})_l\) at vertex \(v\), with bounded overlap, and a reference point \(a_{vl}\) on each support. Require oscillation of \(F_v\) at most \(\delta/4\) on each support. Set
\[
 H_{vl}(w)=\frac{F_v(a_{vl})^*}{F_v(w)F_v(a_{vl})^*},
 \quad Y_v=\sum_l\theta_{vl}H_{vl},\quad
 D_v=Y_v\wedge\bar\partial Y_v,\quad
 \bar\partial U_v=D_v,\quad G_v=Y_v-\iota_{F_v}U_v .              \tag{BJC2}
\]
Here \(\iota_f(x\wedge y)=(fx)y-(fy)x\). Thus \(F_vY_v=1\), \(\iota_{F_v}D_v=\bar\partial Y_v\), and the last column solves the analytic inverse equation whenever the primitive exists.

Call \(\sigma\ge0\) admissible with constant \(K\) if
\[
 (1-|w|)\sigma(w)\le K,\qquad
 \int_{\{r\zeta:\ \zeta\in I,\ 1-r\le |I|\}}\sigma\,dA\le K|I|
                                                                    \tag{BJC3}
\]
for all arcs of normalized length \(|I|\), including the full circle. If \(\|D(w)\|_{1,\lambda}\le C\sigma_\lambda(w)\) on one path with (BJC3), using the same Jones kernel 006 (22) for that path gives \(\sup_w\|U(w)\|_{1,\lambda}\le C'K\). This follows from the absolute integral bound there by the triangle inequality. The values at shared vertices obtained separately on different paths need not agree.

## 2. One partition for the entire tree

Take a star with root row \((1,0)/2\) and leaf rows \((1,w^{2^j})/2\) for even \(j\) from a fixed sufficiently large even \(j_0\) through \(j_0+2(n-1)\). These satisfy (BJC1) with \(\delta=1/2,\ b=1,\ L=1/2\) for every \(p\ge1\). On each ray the \(j\)-th leaf row changes by more than \(1/8\) between radii \(1-2^{-j}\) and \(1-2^{-j-2}\), since the modulus of the difference tends to \((e^{-1/4}-e^{-1})/2>1/8\).

For a common partition with oscillation at most \(1/8\) for every row, the two lists of partition weights at those endpoints have disjoint positive supports. Their \(\ell^1\) distance is two. The radial integral of \(\sum_l|\nabla\theta_l|\) on each such interval is therefore at least two. The intervals have disjoint interiors, all radii exceed \(1/2\), and integration in angle gives total area integral at least \(2\pi n\). A common majorant in (BJC3) must pay this cost. Every row has the same inverse \((2,0)^{\mathsf t}\).

## 3. Varying partitions and the exterior-square obstruction

**Claim.** There is one fixed polynomial row of length three, with \(1/2\le |F|\le1\), for which the following holds. For every \(1\le q<\infty\) and \(M\ge1\) there is a finite rooted tree, even with at most two children at each vertex, with \(F_v=F\) throughout and partitions as in (BJC2). They have five labels with common reference points. For every path there is a density \(\sigma_\lambda\) with (BJC3) such that
\[
 \sup_w\|Y(w)\|_{1,\lambda}\le C,\quad
 \sum_l\|\nabla\theta_l(w)\|_{1,\lambda}
    +\|\bar\partial Y(w)\|_{1,\lambda}
    +\|D(w)\|_{1,\lambda}\le C\sigma_\lambda(w).                  \tag{BJC4}
\]
The constants \(C,K\) are independent of \(q,M\). Yet every simultaneous choice of primitives in (BJC2) satisfies
\[
                   \sup_{w,\lambda} V_{q,\lambda}(U(w))>M.       \tag{BJC5}
\]
This lower bound uses only the \(23\) coordinate. It requires no linearity of the solution rule and no bound on any individual primitive.

### 3.1. Normalized local inverses and a single perturbation

Fix \(0<\tau<1\), \(a_l=\tau e^{2\pi i l/5}\), \(0\le l<5\), and set
\[
 F(w)=\tfrac12(1,sw,sw^2),\qquad
 H_l(w)=\frac{2(1,s\bar a_l,s\bar a_l^2)^{\mathsf t}}
                    {1+s^2(w\bar a_l+w^2\bar a_l^2)}.
\]
For sufficiently small fixed \(s>0\) the gap and upper bound hold and the oscillation on the entire disk is at most \(1/8\). These are the columns of (BJC2). The last two entries of \(H_l/(2s)\) tend uniformly on the closed disk as \(s\downarrow0\) to \((\bar a_l,\bar a_l^2)\). These five points in \(\mathbb C^2\) are affinely independent over \(\mathbb R\). Indeed a real linear relation with sum of coefficients zero would kill all five Fourier modes \(0,\pm1,\pm2\) on the fifth roots of unity. Hence for small fixed \(s\) the map
\[
 \{t\in\mathbb R^5:\ \sum_l t_l=0\}\longrightarrow\mathbb C^2,
 \qquad t\longmapsto\sum_l t_l((H_l)_2,(H_l)_3)
\]
is real-linearly invertible at every \(w\), with inverse and first derivatives uniformly bounded by compactness and smoothness. Fix this \(s\).

Use the weights \(1/5\) at inactive vertices and put \(Y^0=\sum_l H_l/5\). At an active vertex with center \(z\), depth \(d=1-|z|\le1/8\), write \(\xi=(w-z)/d\). Choose once a nonzero real radial \(\phi\in C_c^\infty(\{|\xi|<1/8\})\). Perturb the last two entries of \(Y^0\) by
\[
                     x=\epsilon\phi(\xi),\qquad
                     y=\epsilon\bar\xi\phi(\xi).                 \tag{BJC6}
\]
Apply the preceding real inverse to \((x,y)\) to obtain weight perturbations \(t_l\). Take \(\epsilon>0\) fixed small enough that all \(|t_l|\le1/10\). Then \(1/5+t_l\) are smooth strictly positive weights of sum one. Every reference point lies on its support. The weights equal \(1/5\) outside \(|w-z|<d/8\), are constant near the origin, and have gradients bounded by \(C/d\) on that disk. The change in the first coordinate is \(-swx-sw^2y\), by the inverse identity. Thus \(Y\) is uniformly bounded and \(|\bar\partial Y|+|D|\le C/d\) on the bump. Away from it \(\bar\partial Y=D=0\).

The active \(23\) coordinate satisfies
\[
 D_{23}=\bar\partial(Y^0_2 y-Y^0_3 x)
                    +x\bar\partial y-y\bar\partial x
       =\bar\partial(Y^0_2 y-Y^0_3 x)+\frac{\epsilon^2}{d}\phi(\xi)^2 .
                                                                    \tag{BJC7}
\]
The first term is an exact derivative of a compactly supported smooth function. The second equality follows by cancelling the derivatives of \(\phi\) and using \(\bar\partial\bar\xi=1/d\). At inactive vertices \(D=0\).

### 3.2. A forced change on an outer circle

Let \(V\) be the difference of the \(23\) primitive at an active vertex and that at any preceding inactive vertex on its path. Then \(\bar\partial V=D_{23}\) as in (BJC7). Distributional primitives have smooth representatives, by subtraction of a smooth local Cauchy transform followed by the distributional Cauchy–Riemann equation. For this regularity fact one may cut off the data locally and use the fundamental solution \(1/(\pi w)\). A distribution killed by \(\bar\partial\) is harmonic by applying \(4\partial\), and hence smooth. If bounds are imposed almost everywhere, continuity gives them everywhere on each finite tree.

Take \(0<a\le1/16\), \(r=1-ad\), and
\[
 h(w)=\frac{r^2-|z|^2}{(r-\bar z w/r)^2}.
\]
This is analytic near the closed disk of radius \(r\), which contains the bump in its interior. Its modulus on \(w=r\zeta\) equals \(P_{z/r}(\zeta)=(1-|z/r|^2)/|\zeta-z/r|^2\). Cauchy–Green gives
\[
 \frac1{2\pi i}\int_{|w|=r} V(w)h(w)\,dw
  =\frac1\pi\int_{|w|<r}D_{23}(w)h(w)\,dA(w)
  =\frac{\epsilon^2d}{\pi}h(z)\int_{\mathbb C}\phi^2\,dA .
\]
The exact term integrates to zero and radial averaging gives the last identity. Since \(h(z)=r^2/(r^2-|z|^2)\) and \(d h(z)/r\ge1/2\), we get
\[
 \int |V(r\zeta)|P_{z/r}(\zeta)\,dm(\zeta)
    \ge c_0:=\frac{\epsilon^2}{2\pi}\int_{\mathbb C}\phi^2\,dA>0.
                                                                    \tag{BJC8}
\]
Decrease \(\epsilon\) if needed for \(c_0\le1\). Jensen gives the corresponding lower bound \(c=c_0^q\) for the Poisson average of \(|V|^q\).

### 3.3. A finite tree chosen before the primitives

Fix \(q,M\) and use the \(c\) just obtained. Choose
\[
 0<a\le\min(1/16,c/(32M^q)),\qquad
 d_1=1/8,\quad d_{k+1}=a d_k,\qquad n>2M^q/c
\]
with \(n\) an integer. Start at an inactive root, then take one active child with center \(z_1=1-d_1\). After each active vertex at level \(k<n\), attach an inactive child, then give that child one active successor for each center of a finite angular net on \(|w|=1-d_{k+1}\). Every angle is to lie within
\[
                         \frac{c d_{k+1}}{8qM^q}                 \tag{BJC9}
\]
of some angle of the net. Use \(n\) active levels. To make the tree binary, replace each fan by a finite binary tree of inactive internal vertices ending in precisely those active successors. In both versions use as preceding inactive vertex for each active level the root for level one and the first inactive child after the previous active level thereafter. The intervals from those preceding vertices to the corresponding active ones are edge-disjoint. In particular the extra inactive vertices do not impose any agreement between their primitives.

On a branch with centers \(z_k\), let
\[
 \sigma_\lambda(w)=\sum_{k=1}^n
               d_k^{-1}\mathbf1_{\{|w-z_k|<d_k/8\}}.
\]
The disks are disjoint since their radial depths range from \(7d_k/8\) to \(9d_k/8\). Hence the pointwise bound in (BJC3) holds. Only \(d_k\le2|I|\) can contribute on the testing box, and the area integral is at most \(C\sum_{d_k\le2|I|}d_k\le C'|I|\) by geometric decay. This proves (BJC3) uniformly. At each \(w\) at most one active vertex differs in the weights and their gradients from the inactive values. The bounds of §3.1 now give (BJC4) by counting at most two changes at that point. In particular the one-variation of the data can be estimated before knowing which branch will be used.

### 3.4. Forcing a path of large variation

Suppose every path has \(V_{q,\lambda}(U(w))\le M\) for all \(w\). Along any partial path through \(k\) active levels, let \(V_j\) be the scalar difference in §3.2 for level \(j\), and set
\[
             S_k(w)=\sum_{j\le k}|V_j(w)|^q,\qquad S_0=0 .
\]
The disjoint intervals give \(S_k\le M^q\), by extending the path to a leaf. Earlier \(V_j\) stay unchanged under every continuation. We show how to choose a continuation at level \(k<n\) such that
\[
             S_k(z_{k+1})\ge S_{k-1}(z_k)+c/2 .                  \tag{BJC10}
\]

Put \(r=1-d_{k+1}\). For \(k>1\) all preceding differences are holomorphic on and outside the circle of radius \(R=1-d_{k-1}/2\) within the disk, by (BJC7) and the radial support bounds. Thus \(S_{k-1}\) is subharmonic on \(R<|w|<r\). Its harmonic majorant there can be taken to be the Poisson extension from radius \(r\) of \(S_{k-1}\), plus
\[
                      M^q\,\frac{\log(r/|w|)}{\log(r/R)}.
\]
On the inner circle the latter term alone suffices, and on the outer circle the extension has the required values. At \(z_k\) the additional term is at most \(8aM^q\), since \(\log(r/|z_k|)\le 2d_k\) and \(\log(r/R)\ge r-R\ge d_{k-1}/4\). Consequently
\[
 \int S_{k-1}(r\zeta)P_{z_k/r}(\zeta)\,dm(\zeta)
                  \ge S_{k-1}(z_k)-c/4.
\]
For \(k=1\) this is immediate. By (BJC8) at the current active vertex, the Poisson average of the new summand is at least \(c\). Some point of the circle therefore has \(S_k\ge S_{k-1}(z_k)+3c/4\).

At any point of this circle the disk of radius \(d_{k+1}/2\) stays inside the unit disk and misses all bumps through level \(k\), since \(3d_{k+1}/2<7d_k/8\). The vector \((V_1,\ldots,V_k)\) is holomorphic on that disk and has \(\ell^q\)-norm at most \(M\). Vector Cauchy estimation gives derivative norm at most \(2M/d_{k+1}\). The difference of the \(q\)-th powers of two norms bounded by \(M\) is at most \(qM^{q-1}\) times the norm of the difference of the vectors. Thus \(S_k\) on the circle is Lipschitz in angle with constant \(2q M^q/d_{k+1}\), including when \(q=1\). Passing to the net (BJC9) loses at most \(c/4\), proving (BJC10).

At \(k=n\) use the circle \(r=1-d_{n+1}\) once more. The averaging estimate gives a point with \(S_n\ge S_{n-1}(z_n)+3c/4\), with no further branch choice required. Induction gives \(S_n\ge nc/2>M^q\) there, a contradiction. This proves (BJC5). The tree had finite size fixed before the primitives were chosen. Only the test path and its final evaluation point used their values.

## 4. What contraction removes in this example

For the fixed row put
\[
 E_2=(-sw,1,0)^{\mathsf t},\qquad E_3=(-sw^2,0,1)^{\mathsf t},
 \qquad B=E_2\wedge E_3 .
\]
They satisfy \(FE_2=FE_3=0\), \(\iota_F B=0\). With \(\Delta Y=Y-Y^0=xE_2+yE_3\), the data split as
\[
 D=\bar\partial(Y^0\wedge\Delta Y)+
                    B\,(x\bar\partial y-y\bar\partial x).
\]
At each active vertex let \(T\) be the Cauchy transform with kernel \(1/(\pi(w-v))\) of \(\epsilon^2 d^{-1}\phi((v-z)/d)^2\) against ordinary area. Use \(T=0\) and \(\Delta Y=0\) at inactive vertices. These scalar transforms are individually bounded uniformly, since the integral of \(|w-v|^{-1}\) over a disk of radius \(d/8\) is \(O(d)\) uniformly in \(w\), by splitting at distance \(d\). Then
\[
 U=Y^0\wedge\Delta Y+BT,\qquad
                  \iota_F U=\Delta Y,\qquad G=Y^0 .               \tag{BJC11}
\]
Indeed \(F\Delta Y=0\) and \(FY^0=1\). The distributional identity for the Cauchy kernel and (BJC7) give the required equation for \(U\). This realizes a uniformly controlled contracted correction even though (BJC5) forces large variation of the full primitive. The common holomorphic inverse \(Y^0(w)\) is constant in the tree index. In particular the one-variation of \(\iota_F U\) is uniformly bounded by (BJC4). The row also admits a single constant partition on the whole tree.

Thus the obstruction concerns passage from (BJC4) to simultaneous control of the exterior-square primitives for prescribed varying partitions. It does not preclude special partitions chosen jointly, a direct estimate after contraction, or an entirely different inverse construction.

## 5. Positive bounds for the inverse problem

### 5.1. A bounded number of changes of preferred chain

At each nonleaf select one preferred child. The preferred edges partition the vertices into disjoint chains, allowing singleton chains. Suppose every root-to-leaf path uses at most \(h\) nonpreferred edges. Taking the least possible such \(h\) gives the usual Strahler number with leaves of rank zero. Indeed one continues into a child of highest rank, paying one for entry into each other child. If the largest rank is attained twice the parent rank increases by one, otherwise it stays at the maximum. This recursion follows by minimizing the worst count of nonpreferred edges below the current vertex.

Apply R300 (VP3) separately on each chain. Each is contained in a root-to-leaf path, so (BJC1) supplies exactly its hypotheses. Write \(A=A(\delta,b,L,p,m)\) for the bound in (VP3). This defines one inverse per vertex. For a fixed branch at most \(h+1\) chains are encountered. In any edge-disjoint family of intervals, those internal to chains contribute at most \((h+1)A^p\) to the sum of \(p\)-th powers. At most \(h\) others cross nonpreferred edges and each change costs at most \(2A\). Hence
\[
             \|G(w)\|_{p,\lambda}
           \le A+\big((h+1)A^p+h(2A)^p\big)^{1/p}.               \tag{BJC12}
\]
This gives a uniform result for bounded \(h\), including stars with arbitrarily many leaves.

### 5.2. Any exponent in the Young range suffices for the original exponent

Suppose (BJC1) holds, \(1<p<2\), and simultaneous holomorphic inverses \(C_v\) are given with \(\sup_{w,\lambda}\|C(w)\|_{q,\lambda}\le B\) for \(1\le q<p/(p-1)\). If \(q\le p\) the same columns already have the required \(p\)-variation bound. For \(q>p\) set \(G_o=C_o\) at the root and at each edge from \(u\) to \(v\) set
\[
                  G_v=G_u-C_v(F_v-F_u)G_u .                      \tag{BJC13}
\]
These are holomorphic and \(F_vG_v=F_uG_u=1\). The rule uses only the parent value and the given data, so it gives the same column on all continuations through \(v\).

Here are details of the uniform variation estimate. Work at a single \(w\) on a single branch, with consecutive indices. On an interval \([a,b']\) of vertices let \(X_i(H)=C_i H G_{i-1}\) for its edges. Write \(W=V_p(G|_{[a,b']})\) and \(J=\max_{[a,b']}|G|\). The product inequality and \(V_q(G)\le V_p(G)\) give \(\sup\|X\|\le BJ,\ V_q(X)\le B(J+W)\) on these edges. On each subinterval \([u,v]\) the sum \(\sum_{u<i\le v}X_i(F_i-F_{i-1})\) differs from \(X_{u+1}(F_v-F_u)\) by at most
\[
            c_{p,q}V_q(X)V_p(F|_{[u,v]}),\quad
       c_{p,q}=2^\alpha\sum_{j\ge1}j^{-\alpha},\quad
                   \alpha=1/p+1/q>1.
\]
As in R300 §3, label each left endpoint \(i\) by \(X_{i+1}\). With \(l\ge2\) intervals left, some interior vertex has sum of the normalized \(q\)-th power of the preceding label change and normalized \(p\)-th power of the following row change at most \(2/(l-1)\). This follows by summing the two normalized powers over the interior vertices, using their respective variation bounds. Zero variation gives the estimate directly. Deleting that vertex changes the sum by at most the product of the variations times \((2/(l-1))^\alpha\). Repeat down to one interval.

Summing the resulting increment bounds in \(\ell^p\) over any edge-disjoint family in \([a,b']\) uses \(\sum V_p(F|_{[u,v]})^p\le V_p(F|_{[a,b']})^p\) by concatenation. Since \(J\le |G_a|+W\), we get
\[
 W\le D(|G_a|+W)V_p(F|_{[a,b']}),\qquad
                      D=2(1+c_{p,q})(1+B).
\]
Whenever the row variation on this interval is at most \(\rho=1/(2D)\), it follows that \(W\le |G_a|\) and \(J\le2|G_a|\). Beginning at \(a\), take the first \(v>a\) where the variation from \(a\) exceeds \(\rho\). Use the estimate through \(v-1\), then bound the step to \(v\) by the norm factor \(1+BL\) from (BJC13), and restart there. The crossing intervals \([a,v]\) are edge-disjoint, hence their number is at most \(N=\lfloor(L/\rho)^p\rfloor\). A possible final small interval gives
\[
 \max |G|\le A_0=2B[2(1+BL)]^N,\qquad
 V_p(G)^p\le (N+1)A_0^p+N(2A_0)^p .
\]
The last estimate separates intervals internal to small blocks from those using at least one crossing edge. Although the subdivision depends on the branch and \(w\), (BJC13) makes no use of it. This proves a simultaneous \(p\)-variation bound.

For \(p=1\), even arbitrary uniformly bounded individual disk inverses suffice in (BJC13). Existence with an individual bound \(B\) follows from the singleton case of R300 (VP3). Indeed \(\prod_i(1+B|F_i-F_{i-1}|)\le e^{BL}\) along a path. Thus \(\sup|G|\le Be^{BL}\) and the sum of the moduli of the changes is at most \(B^2Le^{BL}\).

## 6. Remaining question

For \(1<p<2\), arbitrary branching and only (BJC1), we have no uniform inverse estimate independent of \(h\) in (BJC12). A concrete next test is whether the contracted primitives \(\iota_{F_v}U_v\) can be chosen with bounded variation in the Young range when (BJC4) holds for varying rows. Formula (BJC11) shows why the scalar lower bound (BJC8) does not by itself settle that test. No unrestricted bidisk division or strict endpoint estimate follows here.
