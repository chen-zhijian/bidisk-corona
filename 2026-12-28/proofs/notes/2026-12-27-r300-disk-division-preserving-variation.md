# R300. Disk division preserving the variation of an ordered family

27 December 2026, endpoint. Working proof using [006 §§9, 12, 67](../../output/pdf/bidisk-corona-2026-12-24/notes/006-bidisk-theorem-D.tex) and [R016 §§1–2](2026-12-26-frequency-variation.md). This gives disk division in a path algebra, a common power estimate for bidisk rows, and a sufficient condition for a product of corrections when the powers vary. The common power estimate alone does not justify that condition.

## 1. Disk division

For a finite list indexed by \(0,\ldots,n\) and \(1\le p<\infty\) write
\[
 V_p(x)=\max_{\mathcal I}
 \left(\sum_{[i,j]\in\mathcal I}\|x_j-x_i\|^p\right)^{1/p},
 \qquad \|x\|_{p,*}=\sup_i\|x_i\|+V_p(x).                         \tag{VP1}
\]
Use edge-disjoint nondegenerate intervals. Use Euclidean, exterior or operator norms and take the variation at a single common point. For a bilinear product of norm one,
\(V_p(xy)\le\sup\|x\| V_p(y)+\sup\|y\| V_p(x)\),
so (VP1) is submultiplicative. For scalars of modulus at least \(a>0\) one has \(V_p(1/x)\le a^{-2}V_p(x)\).

Let \(F_j(w)\) be holomorphic rows of length \(m\) in one disk satisfying
\[
          \delta\le |F_j(w)|\le b,\qquad V_p(F(w))\le L
                     \quad(w\in\mathbb D).                       \tag{VP2}
\]
There are bounded holomorphic columns \(C_j(w)\) with
\[
        F_j C_j=1,\qquad \sup_w\|C(w)\|_{p,*}
                 \le M=M(\delta,b,L,p,m).                        \tag{VP3}
\]
This is uniform over lengths. A common almost everywhere boundary bound suffices for the variation by Poisson integration of the lists of changes. The gap is required in the disk.

**Proof.** Use 006 §67 (182) in the ordinary vector version. We get a single partition as in 006 (19)–(20) with oscillation of each \(F_j\) at most \(\delta/4\) on each support. Indeed the boundary count along the original order is at most \((L/s)^p\) at distance \(s\) by (VP1) and passage to radial limits for a finite list. Equivalently use the projections for \((1,F_j)\), whose distance is comparable to ordinary distance on this bounded set. The insertion proof of (182) needs the pointwise count along one order common to the boundary values, exactly as above. Write \(\theta_\lambda\) for this partition and \(\sigma\) for the common admissible majorant of \(\sum_\lambda|\nabla\theta_\lambda|\).

Choose \(w_\lambda\) on each nonempty support. On a neighborhood of that support use
\[
 C^\lambda_j(w)=\frac{F_j(w_\lambda)^*}
                          {F_j(w) F_j(w_\lambda)^*}.
\]
The denominator on the support has modulus at least \(3\delta^2/4\), since the relative error from \(|F_j(w_\lambda)|^2\) is at most \(1/4\). At each \(w\) there the list has (VP1) norm bounded solely in terms of \(b,L,\delta\) by the product and reciprocal rules. The same reference point works for all \(j\). Put \(Y=\sum_\lambda\theta_\lambda C^\lambda\), using zero for products off the supports. We have \(F_jY_j=1\), \(\|Y(w)\|_{p,*}\le C\) and \(\|\bar\partial Y(w)\|_{p,*}\le C\sigma(w)\) by the triangle inequality.

Set
\[
 U_j(w)=\int_{\mathbb D} K_\sigma(w,v)
                Y_j(v)\wedge\bar\partial Y_j(v)\,dA(v),
 \qquad C_j=Y_j-\iota_{F_j}U_j .
\]
Use ordinary area, \(\bar\partial=\partial/\partial\bar w\) in the data and \(\iota_f(x\wedge y)=(fx)y-(fy)x\). The kernel is exactly 006 (22). Its absolute integral against \(\sigma\) is bounded independently of the list. Consequently \(U\) is bounded in (VP1) by the product rule under the integral. Distributionally \(\bar\partial U_j=Y_j\wedge\bar\partial Y_j\) and \(F_j\bar\partial Y_j=0\). Contraction gives \(\bar\partial C_j=0\) and \(F_j C_j=1\). The variation bound follows by one more product estimate.

For disk algebra data one can take disk algebra solutions at uniform cost. Evaluate the columns at \(rw\) with \(r<1\) close enough to one for all finitely many rows, so each \(F_j(w) C_j(rw)\) is within \(1/2\) of one. Divide each column by this pairing. Its reciprocal has controlled variation by the rule above. The holomorphic conclusion extends to lists indexed by the nonnegative integers by a diagonal Montel subsequence on the finite initial lists. All finite variation inequalities pass to that limit.

## 2. A common delay on the bidisk

Suppose (VP2) holds on the bidisk for \(F_j(z,w)\) holomorphic, and for a single integer \(N\ge1\) we have
\[
                \sup_{z,w,j}|\partial_z F_j(z,w)|
                         \le b_1 N .                             \tag{VP4}
\]
There are bounded holomorphic columns with
\[
       F_j T_j=z^N,\qquad \sup_{z,w}\|T(z,w)\|_{p,*}\le M_1,       \tag{VP5}
\]
where \(M_1\) can additionally depend on \(b_1\). For \(z\)-polynomials of degrees at most \(DN\), (VP4) follows with \(b_1=Db\) by Bernstein's inequality applied to scalar pairings.

At each of a finite net of points \(z_\alpha\) take the disk inverses (VP3) in \(w\). On disks of radius \(c/N\) about these points correct by division by \(F_j(z,w) C_j(z_\alpha,w)\). The pairings are within \(1/2\) of one by (VP4) for \(c=c(b_1,M)>0\) small enough. These local holomorphic columns therefore have (VP1) norms bounded uniformly by (VP2)–(VP3). Patch in \(z\) using a smooth partition of unity of bounded overlap and gradients bounded by \(C N\), obtained by normalizing bumps on a maximal \(c/(4N)\)-separated net. The resulting \(Y\) is holomorphic in \(w\), \(F_jY_j=1\), and the list norms of \(Y,\bar\partial_zY\) are bounded by \(C,CN\) respectively.

Use the R016 §1 kernel in \(z\):
\[
 U_j(z,w)=\int_{\mathbb D}
 \frac{1-|\xi|^2}{\pi(z-\xi)(1-\bar\xi z)}
       \xi^N Y_j(\xi,w)\wedge\bar\partial_\xi Y_j(\xi,w)\,dA(\xi).
\]
The absolute kernel integral without \(\xi^N\) over \(s/2<1-|\xi|\le s\) is at most \(Cs\). Within distance \(s\) integrate \(C/|z-\xi|\), and at dyadic distances \(R\ge s\) use \(Cs/R^2\) on area \(O(Rs)\). The list norm of the data is at most \(CN e^{-Ns/2}\), and \(\sum_{s=2^{-k},k\ge0}Ns e^{-Ns/2}\) is bounded. Thus \(\|U(z,w)\|_{p,*}\le C\). The kernel gives the indicated \(\bar\partial_z\) data, and dominated integration gives holomorphy in \(w\). Put \(T_j=z^NY_j-\iota_{F_j}U_j\). The two holomorphy conditions and (VP5) now follow as in Section 1.

For bidisk algebra rows with bounds on the closed bidisk one can also take \(T_j\) in that algebra. Dilate each \(T_j\) jointly and correct the error \(z^N-F_jT_j(rz,rw)\) using any individual algebra inverse of \(F_j\). Such inverses exist by the maximal ideal space of the bidisk algebra. The error tends uniformly to zero for fixed \(N\) and the finite list by uniform continuity of the rows and the identity at the dilated point. Choose \(r\) close enough for the correction list to have (VP1) norm at most one, using \(V_p(x)\le 2n^{1/p}\max_j\|x_j\|\). The choice of radius can depend on individual inverse norms.

## 3. Different powers and a sufficient estimate

Take a finite chain \(F_0,\ldots,F_n\) of bidisk algebra rows with (VP2) on the closed bidisk and \(1\le p<2\). Suppose \(F_0G_0=1\), \(\|G_0\|_\infty\le K\). Let \(N_i\ge1\) be arbitrary integers for \(1\le i\le n\) and suppose
\[
 F_i-F_{i-1}\in z^{N_i}A^{1\times m},\quad
 F_i T_i=z^{N_i},\quad T_i\in A^m,\quad
 \sup_{\mathbb T^2}\|(z^{-N_i}T_i)_{i=1}^n\|_{q,*}\le B,
 \quad p\le q<\infty,\quad 1/p+1/q>1.                            \tag{VP6}
\]
Then \(F_n\) has a bidisk algebra inverse of norm bounded in terms of \(K,L,B,p,q\). At \(p=1\) the supremum part alone suffices by R016 (V3).

On the torus put \(C_i=z^{-N_i}T_i\). Use
\[
             G_i=G_{i-1}- C_i(F_i-F_{i-1})G_{i-1}.                \tag{VP7}
\]
This defines an algebra column by divisibility and \(F_iG_i=1\) by induction. We bound it at each fixed torus point independently. Write \(X_i(H)=C_i H G_{i-1}\) as a linear operator on row increments. On an interval \([a,b]\) use \(X_{a+1},\ldots,X_b\) and the vertices \(G_a,\ldots,G_b\). Then
\[
 \sup\|X_i\|\le B\sup |G|,\qquad
          V_q(X)\le B(\sup|G|+V_p(G)).
\]
For any subinterval \([u,v]\) the sum of \(X_i(F_i-F_{i-1})\) there differs from \(X_{u+1}(F_v-F_u)\) by at most
\(c_{p,q} V_q(X) V_p(F|_{[u,v]})\).
Indeed in a left sum with \(h\ge2\) remaining intervals, remove an interior vertex where the sum of the normalized \(q\)-th power of the preceding integrand change and \(p\)-th power of the following row change is at most \(2/(h-1)\). Use the integrand \(X_{j+1}\) at a left vertex \(j\) and normalize by the corresponding variations, treating zero variation separately. The change of the sum is bounded by the product of variations times \((2/(h-1))^{1/p+1/q}\). These constants are summable.

Sum the \(p\)-th powers of this increment bound over any disjoint collection in \([a,b]\), including the leading term by the triangle inequality. The sum of \(V_p(F|_{[u,v]})^p\) there is at most \(V_p(F|_{[a,b]})^p\) by concatenation. With \(D=2(1+c_{p,q})(1+B)\), (VP7) gives
\[
 V_p(G|_{[a,b]})\le
       D\left(|G_a|+V_p(G|_{[a,b]})\right) V_p(F|_{[a,b]}).
\]
Thus at variation at most \(s=1/(2D)\) the modulus increases by a factor at most two from the start. Starting at \(a\), take the first \(v>a\) where variation exceeds \(s\), handle through \(v-1\) by this estimate and then the single step to \(v\) at factor \(1+BL\). Restart at \(v\). There are at most \((L/s)^p\) such crossings by disjointness. A final small block gives the bound \(2K[2(1+BL)]^{(L/s)^p}\). The maximum principle gives the same bound on the bidisk. The subdivisions were used solely to estimate the specified analytic column. Their dependence on the torus point causes no analytic selection problem.

## 4. The distinction between the two delay assertions

If all powers are equal and (VP4) holds, (VP5) supplies (VP6) with \(q=p\). One can then also divide in one step since the total change is divisible by the same power. For increasing \(N_i\) and (VP4) only at the individual \(N_i\), applying (VP5) with the largest power does not give the divisibility in (VP7). On the other hand (VP3) gives disk inverses of controlled variation for every fixed first coordinate, but offers no lower bound on their Fourier support in that coordinate.

Here is an obstruction to imposing that support by independent smoothings. Take \(F_j=(1,0)\) and torus inverses \(C_j=(1,c(z))^{\mathsf t}\) analytic in \(w\), with identical second entries, so their variation is zero. For \(1\le j\le n\) put \(N_j=M^{2j}\) for a large even integer \(M\). Choose a continuous \(0\le c\le1\) on the circle, alternating between zero and one on successive closed sets
\[
              2/(MN_j)\le|\arg z|\le M/(2N_j).
\]
They are pairwise disjoint. The Fejér kernel \(K_N(e^{it})=N^{-1}|\sum_{k=0}^{N-1} e^{ikt}|^2\) is bounded by \(\min(N,\pi^2/(Nt^2))\) on \(|t|\le\pi\). Its normalized integral off the indicated set for \(N=N_j\) is at most \((2/\pi+2\pi)/M\). Hence the list of \(K_{N_j}*c\) at one has \(q\)-variation at least \((n-1)^{1/q}/2\) for \(M\) fixed large. Each smoothed column still inverts the row and has the required Fourier support. One may take the list of all intervening dyadic scales if \(M\) is a power of two, since variation dominates that on the sublist.

These particular rows admit the constant choice \((1,0)^{\mathsf t}\). The example rules out an estimate for smoothing arbitrary lists based only on their variation and bound. It does not rule out a coordinated choice of the delayed solutions in (VP6). The unresolved case here is a chain of smooth first-variable frequency cutoffs as in R016 (V4) with a uniform pointwise \(p\)-variation bound in place of the first-power sum. No claim is made that this variation holds for unrestricted parents.
