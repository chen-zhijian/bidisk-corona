# R383. Logarithmic matrix inverses on all finite Blaschke covers

27 December 2026. Endpoint. Working proof. We extend [A021, Theorem B](../../output/pdf/bidisk-corona-2026-12-24/notes/021-matrix-inverses-on-branched-covers.tex) to every finite Blaschke product at cost \(O_\delta(\log(2d))\), without any oscillation hypothesis. The argument uses one common refinement of disk partitions, followed by a single exterior correction. A local form uses [R115 (BC3)–(BC5)](2026-12-26-local-critical-values.md). We also exhibit genuine covers requiring the logarithm for the global partition argument, even though their particular matrix equations have uniform solutions.

## 1. Result

Let \(B\) be a finite Blaschke product of degree \(d\ge1\), \(q:\mathbb D\to\mathbb D\) any holomorphic map, \(E=K_B=H^2\ominus BH^2\). Write \(S_B(t)\) for multiplication by \(w\) in the \(B\)-Wold representation of A021 (2). Let \(F\) be a bounded holomorphic row on the open bidisk with \(\delta\le |F|\le1\) there, with Euclidean norms and any finite length \(m\). Put \(A(z)=F(z,S_B(q(z)))\). There exists a holomorphic operator column \(Y:\mathbb D\to\mathcal L(E,E^m)\) with
\[
    \boxed{\quad A(z)Y(z)=I_E,\qquad
            \sup_z\|Y(z)\|_{\rm op}\le C_\delta \log(2d) .\quad} \tag{LCV1}
\]
The estimate is independent of \(q,m\), the locations of the critical values and all multiplicities. It applies in particular to parents in the bidisk algebra with the closed-bidisk gap. We do not impose commutation on \(Y\).

Here is a sharper parameter. Use \(\rho\) for pseudohyperbolic distance. Fix \(C_0=C_0(\delta)\ge1\) as in A021 (6), put
\[
    r_0=1/(8C_0),\qquad \eta=r_0/16,\qquad \alpha=r_0/100.
\]
Consider just the critical values \(a\) of \(B\) with \(\inf_z\rho(q(z),a)<\eta\). From these take a maximal \(\alpha\)-separated subset \(\Lambda\), so every included critical value lies within \(\alpha\) of a node. Define
\[
  D(\Lambda)=1+\max_{\lambda\in\Lambda}
         \sum_{\mu\in\Lambda\setminus\{\lambda\}}(1-\rho(\lambda,\mu)^2),
       \qquad D(\varnothing)=1 .
\]
The bound in (LCV1) can be replaced by
\[
                C_\delta D(\Lambda)
              \le C'_\delta \log(2+\#\Lambda).                   \tag{LCV2}
\]
There are at most \(d-1\) distinct critical values in the disk, since \(wB'(w)/B(w)>0\) on the unit circle and the argument principle gives \(d-1\) zeros of \(B'\) inside. The restriction to values near the image of \(q\) in (LCV2) can be useful even when \(d\) is large.

## 2. A finite family of disk tests

First prove the right inequality of (LCV2). Fix \(\lambda\) and translate it to zero by an automorphism. All separations are preserved. For the images \(v\) in a shell
\[
              2^{-j-1}<1-|v|^2\le2^{-j},\qquad j\ge0,
\]
the Euclidean disks with centers \(v\) and radii \(\alpha 2^{-j}/16\) are disjoint. Indeed \(|v-v'|\ge\alpha|1-\bar v v'|\ge\alpha(1-|v|)>\alpha 2^{-j}/4\). These disks lie in a strip of area \(O(2^{-j})\) near the unit circle, allowing the whole disk for the first shell. Thus there are at most \(C\alpha^{-2}2^j\) points there. If \(N=\#\Lambda\), the contributions to the row sum are bounded in total by
\(\sum_{j\ge0}\min(C\alpha^{-2},N2^{-j})\le C_\delta\log(2+N)\).

Use \(L=\lceil2D(\Lambda)\rceil\) colors. Choose a coloring minimizing the sum of \(1-\rho(\lambda,\mu)^2\) over unordered pairs of distinct nodes of the same color. Changing the color of a single node cannot decrease this sum. Hence for each node its same-color interaction is at most the average over the \(L\) choices, and is at most \(1/2\). For each nonempty color \(j\) let \(p_j(t)\) be the Blaschke product of its simple zeros at these nodes. For a node \(\lambda\) of this color write \(p_j=\beta_\lambda g\), \(\beta_\lambda(t)=(t-\lambda)/(1-\bar\lambda t)\). We have
\[
                |g(\lambda)|^2
     =\prod_{\mu\ne\lambda\ {\rm of\ color}\ j}\rho(\lambda,\mu)^2
     \ge1-\sum_{\mu\ne\lambda\ {\rm of\ color}\ j}
                        (1-\rho(\lambda,\mu)^2)\ge1/2 .          \tag{LCV3}
\]
The product bound uses nonnegativity and factors at most one. For \(\rho(t,\lambda)\le r_0/2\) it follows that \(|g(t)|\ge1/2\), by Schwarz–Pick and the Euclidean change bound \(2\rho(t,\lambda)\).

Consequently every connected \(T\subset q(\mathbb D)\) with oscillation \(<r_0/8\) under **each** \(p_j\) has the following dichotomy.

* It lies in a pseudohyperbolic disk of radius \(r_0\) about a node.
* Its distance from every critical value is at least \(\eta\).

Indeed if \(t_1\in T\) comes within \(\eta\) of a critical value, a node \(\lambda\) lies within \(\eta+\alpha<r_0/8\) of \(t_1\), so \(|p_j(t_1)|<r_0/8\) for its color. If \(T\) reaches radius \(r_0/2\) about \(\lambda\), the modulus there is at least \(r_0/4\) by (LCV3), a contradiction. The empty list only requires the second case.

## 3. Joining the local columns

For each nonempty color use [A021 (8)](../../output/pdf/bidisk-corona-2026-12-24/notes/021-matrix-inverses-on-branched-covers.tex) on \(p_j\circ q\) with oscillation \(<r_0/64\), obtaining smooth nonnegative locally finite partitions \(\theta_{j,l}\) and gradient sums \(\sigma_j\). Each satisfies
\[
  \sup_z(1-|z|)\sigma_j(z)
    +\sup_I |I|^{-1}\int_{Q_I}\sigma_j\,dA\le C_\delta ,
\]
where \(Q_I\) is the Carleson box of normalized arc length \(|I|\), and \(dA\) is Euclidean area. Take the product partition
\[
            \theta_{\mathbf l}=\prod_j\theta_{j,l_j},\qquad
    \sum_{\mathbf l}|\nabla\theta_{\mathbf l}|\le\sum_j\sigma_j .
                                                                  \tag{LCV4}
\]
This follows by the product rule and summing the unaffected factors to one. There are only finitely many colors, so local finiteness is preserved. For no colors take the single constant partition. The two bounds on the new gradient sum therefore cost \(C_\delta L\), regardless of the number of multi-indices.

For a nonempty support take one image value \(c_j\) of \(p_j\circ q\) there for each color. Enlarge the support to the intersection of the sets \(|p_j(q(z))-c_j|<r_0/32\). Every component \(\Omega\) is simply connected. The interior of a Jordan curve in the component stays in all these sets by the maximum principle, hence in the same component. The oscillation condition in §2 holds on \(q(\Omega)\).

We recall exactly which local bounds of A021 are used. The row \(R(z,t)=F(z,S_B(t))\) has operator norm at most one by the model calculus (4). For each fixed \(t=\lambda\), A021 §3 gives a bounded holomorphic right inverse \(D_\lambda(z)\) of norm at most \(C_0\) by the bidisk Hardy estimate, compression to the \(B\)-model at \(\lambda\), and one-variable multiplier lifting. Since \(\|R(z,t)-R(z,\lambda)\|\le2\rho(t,\lambda)\), the first alternative in §2 gives the local column
\[
        D_\lambda(z)[A(z)D_\lambda(z)]^{-1}
\]
of norm at most \(2C_0\). In the second alternative the roots of \(B(w)=q(z)\) admit holomorphic labels on \(\Omega\), by properness, absence of critical values and simple connectivity. Apply the disk corona theorem on each branch after conformal parametrization, then prescribe the resulting column by its diagonal values in the evaluation basis A021 (3). The column is holomorphic and has norm at most \(C_\delta\). For this norm bound, at each fixed \(z\) give the separate constant values on the components of \(|\beta_{q(z)}(B(w))|<\eta/2\). Each component maps biholomorphically onto the parameter disk of that radius. The sublevel interpolation in A021 §4 gives a bounded disk column with those values at the roots, independently of their number. Evaluate it on \(S_B(q(z))\). This pointwise interpolation is used solely for the bound.

Thus a local holomorphic column \(\Psi_{\mathbf l}\) solving \(A\Psi_{\mathbf l}=I\) is defined on a neighborhood of each support, with norm at most \(C_\delta\). Put \(\Psi=\sum_{\mathbf l}\theta_{\mathbf l}\Psi_{\mathbf l}\), \(M=\partial_{\bar z}\Psi\). Then \(A\Psi=I\), \(AM=0\), \(\|M\|\le C_\delta\sum_j\sigma_j\). A021 §5 supplies a measurable pointwise right inverse \(D\) of norm \(C_\delta\) whose entries commute with those of \(A\), by solving in \(w\) at fixed \(z\) and correcting by continuity locally. With skew contraction \((\iota_A V)_j=\sum_i A_i V_{ij}\), use
\[
        H_{ij}=D_i M_j-D_j M_i,\qquad
        \iota_A H=M,\qquad A\iota_A=0 .
\]
The operator norms are \(\|H\|\le\sqrt2\|D\|\|M\|\), \(\|\iota_A\|\le\sqrt2\|A\|\) by A021 (9). Apply the Jones integral of A021 §4 to solve \(\partial_{\bar z} V=H\) with \(\|V\|_\infty\le C_\delta L\). The bound is linear in the Carleson and pointwise constant in (LCV4), and uses the finite-dimensional operator norm directly. The analytic representative of \(Y=\Psi-\iota_A V\) proves (LCV1)–(LCV2). In particular no column obtained in one color is used as input to a correction in a second color.

## 4. Local groups and the other orientation

Fix \(0<s_*<1/16\) and any Schur map \(p_0\) on the parameter disk. For \(|c|\le1\) take a component \(C\) in \(w\) of \(|p_0(B(w))-c|<2s_*\) and a component \(\Omega_0\) in \(z\) of \(|p_0(q(z))-c|<s_*\). Compute \(D_{C,\Omega_0}\) as in §1 using critical values from critical points **in \(C\)** whose distance from \(q(\Omega_0)\) is less than \(\eta\). Then one also has
\[
          \|Y\|_\infty\le C_{\delta,s_*}
                             \sup_{c,C,\Omega_0}D_{C,\Omega_0}. \tag{LCV5}
\]
Use one for an empty supremum. Here is the verification using [R115](2026-12-26-local-critical-values.md). On \(\Omega_0\) the spectral projections \(P_C(q(z))\) to the roots in \(C\) are holomorphic with the uniform sign bound (BC3) and square bounds (BC4), with constants depending only on \(s_*\). Indeed sublevel interpolation on \(\rho(B(w),q(z))<s_*/4\) prescribes separate constants on these groups, respecting all multiplicities. Only finitely many groups are active in each \(\Omega_0\), since ranks are locally constant and sum to \(d\). The domain \(\Omega_0\) is simply connected by the maximum principle. Use a disk coordinate on it.

For each group apply §§2–3 with its own nodes in that coordinate to solve \(A Y_C=P_C\). In the first alternative multiply the frozen column on the right by \(P_C\). In the regular alternative only roots in \(C\) have to be labeled. Proper continuation holds since the outer margin prevents escape from \(C\). For the bound interpolate the branch values on their components in \(\rho(B(w),q(z))<\min(\eta/2,s_*/4)\), assigning zero to all other components. Critical points on other groups do not affect the estimate. The exterior correction still applies since \(\partial_{\bar z}P_C=0\) in the disk coordinate. Compress the output by \(I_m\otimes P_C\) and input by \(P_C\) as in (BC5). This costs a fixed factor by (BC3). The sum over groups has norm bounded by \(C_{\delta,s_*}\sup_C D_{C,\Omega_0}\) by the two square bounds in (BC4), including their tensor extensions. Return to the original coordinate and use the outer partition of R115 for \(p_0\circ q\) at oscillation \(s_*/2\). Its correction multiplies the common bound only by \(C_{\delta,s_*}\). This proves (LCV5).

In the bidisk algebra case, when \(q\) is also a finite Blaschke product, we can take the lesser of the two bounds from interchanging \(q\) and \(B\). More generally if \(B\) is any nonconstant inner function and \(q\) finite Blaschke of degree \(e\ge1\), (LCV1) with \(\log(2e)\) holds in the \(B\)-Wold model. Indeed [the two orderings, (IG5)–(IG6)](2026-12-26-inner-graph-widths.md) identify the row multiplier in that model on \(H^2_z(K_B)\) unitarily with the interchanged multiplier on \(H^2_w(K_q)\). The two calculations are polynomial identities followed by uniform approximation of the parent. Apply (LCV1) to the interchanged analytic row, hence obtain a bounded right inverse of the original row multiplier by the unitary identification. Its norm \(K\) gives \(M_A M_A^*\ge K^{-2}I\). The lifting in A021 §3 gives the desired analytic right inverse of the same bound. This last step is needed because the interchanged solution need not commute with multiplication by \(z\).

## 5. The global partition can require the logarithm

We test the specific global strategy of §3, including more general partitions with its geometric dichotomy. Fix \(r_0,\eta\) as above. We construct finite products \(B\) of increasing degrees \(d\) for which \(q(z)=z\) and every smooth locally finite nonnegative partition of unity whose support components satisfy the following dichotomy pays
\[
                    \int_{\mathbb D}\sum_l|\nabla\theta_l|\,dA
                                   \ge c_\delta\log d .          \tag{LCV6}
\]
The required dichotomy for each component is confinement to a pseudohyperbolic disk of radius \(r_0\) or distance at least \(\eta\) from all critical values. Equivalently for this lower bound one can impose it on components of the positive sets. The examples concern global partitions before any separation of groups.

We quantify the chart construction of R115 (BC6)–(BC7). Choose \(h_0=1/100\) and fixed \(0<\varepsilon<\eta/20\). For \(j=0,\dots,J\) use depths \(h_j=h_0(1+\varepsilon)^{-j}\) and equally spaced angles with spacing at most \(\varepsilon h_j\), using \(\lceil2\pi/(\varepsilon h_j)\rceil\) angles per circle. Denote the resulting targets by \((1-h_l)e^{i\theta_l}\) after reindexing the full list by \(1\le l\le n\), with \(h_l\) now the corresponding depth. Then \(n\asymp_\varepsilon1/h_{\min}\), where \(h_{\min}=h_0(1+\varepsilon)^{-J}\). Every point with depth in \([h_{\min},h_0]\) lies at distance at most \(3\varepsilon\) from a target by the Euclidean difference bound divided by the depth of the target.

For each target take \(x_l>0\), \(a_l=\sqrt{1+x_l^2}-1\), satisfying
\[
          e^{-x_l}\frac{x_l-a_l}{x_l+a_l}=1-h_l .
\]
The left side decreases continuously from one to zero since \(a_l/x_l=x_l/(1+\sqrt{1+x_l^2})\) increases. We have \(x_l\asymp h_l\), as \(x_l\le-\log(1-h_l)\) and \(1-e^{-x}(x-a)/(x+a)\le x+2a/x\le2x\). Set \(M=n^5\). Choose \(\xi_l^M=e^{i\theta_l}\) with \(\xi_l\) within angular distance \(\pi/M\) of \(e^{2\pi i l/n}\), giving mutual separation at least \(c/n\) for large \(n\). Define
\[
    B(w)=w^M \prod_{l=1}^n
         \frac{r_l-\bar\xi_l w}{1-r_l\bar\xi_l w},\qquad
                    r_l=e^{-a_l/M},\qquad d=M+n .
\]
In the chart \(w=\xi_l e^{-x/M}\) on \(|x-x_l|\le x_l/2\), uniformly in \(l\),
\[
      B(\xi_l e^{-x/M})
          =E_l(x)+O(n^{-3}),\qquad
        E_l(x)=e^{i\theta_l}e^{-x}\frac{x-a_l}{x+a_l}.          \tag{LCV7}
\]
Indeed the own factor equals \((e^{-a_l/M}-e^{-x/M})/(1-e^{-(a_l+x)/M})\). Factoring the linear terms in the exponentials gives the claimed approximation with absolute error \(O(1/M)\), since \(|x+a_l|\ge x_l/2\). Every other factor differs from one by at most \(C n/M\), using separation for its denominator and \(1-r_j\le C/M\) for its numerator after subtracting one. All factors are contractions on the chart, so telescoping proves (LCV7).

By Cauchy's estimate the derivative error on \(|x-x_l|\le x_l/4\) is \(O(n^{-3}/x_l)=O_\varepsilon(n^{-2})\). Since \(x_l^2=a_l^2+2a_l\),
\[
               E_l'(x)=-e^{i\theta_l}e^{-x}
                                   \frac{x^2-x_l^2}{(x+a_l)^2}.
\]
For fixed \(0<\kappa<1/4\), its modulus is at least \(c\kappa\) on \(|x-x_l|=\kappa x_l\). Rouché gives an actual critical point inside this circle for all sufficiently large \(n\). Its value differs from the target by \(O(\kappa x_l+n^{-3})\), by (LCV7) and the uniform derivative bound on the smaller chart. First choose \(\kappa\) sufficiently small for \(\eta\), then \(n\) large. Dividing by the target depth gives pseudohyperbolic error \(<\eta/4\). Thus the entire depth range above lies at distance \(<\eta\) from the critical values.

Along each radius take successive depths \(h_0, h_0/2,h_0/4,\ldots\) down to \(h_{\min}\). Consecutive points have pseudohyperbolic distance at least \(1/3>2r_0\). On each such radial segment any label positive at its initial point must vanish somewhere on the segment, since otherwise one connected positive set would contain both endpoints. Both would have to lie in one disk of radius \(r_0\) by the dichotomy. This is impossible. The sum of the integrals of the absolute radial derivatives on each segment is therefore at least the sum of the starting values, namely one. Integrate in angle using \(|z|\ge1-h_0\). There are \(\asymp_\varepsilon\log n\asymp_\varepsilon\log d\) segments as \(J\to\infty\), proving (LCV6). The argument permits the same label to return on a different component.

For these same examples with \(q(z)=z\) one actually has a commuting inverse with uniform bound. Apply the disk corona theorem to \(F(B(w),w)\), obtaining a bounded column \(b(w)\). Then \(b(S_B(z))\) solves the matrix equation by diagonal evaluation at regular fibers and continuation, with the disk bound by complete contractivity. Thus (LCV6) limits the absolute gradient estimate for the global dichotomy. It gives no lower bound growing with \(d\) for the analytic inverse itself. A remaining test is whether the separated local groups in (LCV5) or a correction using cancellation across them can give a uniform estimate. Commutation in the full range of (LCV1) is also open.
