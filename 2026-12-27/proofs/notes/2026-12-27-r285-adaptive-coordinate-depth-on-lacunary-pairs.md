# R285. Sharp adaptive coordinate depth on the lacunary pairs

27 December 2026, endpoint. Working proof. This is an oscillation test for the sufficient condition in [R281 §1 (LE1)–(LE3)](2026-12-27-r281-iterating-the-scalar-level-extension.md). We use the exact pairs of [R120 §§3–4 (LP5)–(LP8)](2026-12-26-lacunary-inner-pairs.md). The lower bound uses a coupling of the two angles with unequal digit scales. It applies to all the coordinate partitions allowed by (LE1), including arbitrary dependence on earlier labels.

## 1. Results and scope

Write \(N\) for a positive even integer, \(a=\sqrt{1-1/N}\), \(b=N^{-1/2}\), \(r_j=16^j\), \(s_j=256^j\), \(M_j=z^{r_j}w^{s_j}\) for \(1\le j\le N\). On the torus use
\[
 F_0=(0,1),\qquad K_j=(-g_j,f_j)^t,\quad F_j=(f_j,g_j),\qquad
 F_j=aF_{j-1}+bM_jK_{j-1}^*\quad(j\ge1).
\]
These are polynomial rows of bidegree at most \((r_j,s_j)\), with \(|F_j|=1\) on the torus by orthogonality. R120 proves the gap \(1/6\le|F_N|\le1\) on the closed bidisk and existence of algebra inverses of norm at most \(6\).

For any constant unit column \(v\in\mathbb C^2\), which can depend on \(N\), set \(q_N=F_Nv\). The following statements hold.

* Suppose a tree using only \(z,w\) as queries has overlap bound \(B\), density bound \(K\) as in (LE1), and depth at most \(D\). If \(q_N\) has diameter at most \(1/5\) on each leaf, then for all sufficiently large even \(N\)
  \[
                     (1+C(B,K))^D\ \ge\ c\sqrt N .                \tag{CD1}
  \]
  Here and below \(c>0\) is absolute in this estimate. It suffices to have the leaf diameter condition on a particular finite set of interior points, independent of \(v\), on which \(|q_N|\le 4/5\).
* Conversely one can attain diameter at most any fixed \(\tau>0\) for the whole row \(F_N\) by a coordinate tree with \(B,K\) depending only on \(\tau\) and \(D\le 2\lceil\log_2(8N+1)\rceil+2\).
* No sequence \(q_N\) along unbounded even \(N\) is a uniform family of order one in (LE2). Section 5 gives a quantitative restriction on trees of any fixed order, involving covering numbers of the parameter ranges on the test set.

Thus even at tolerance \(1/5>1/6\), the logarithmic order of coordinate depth is necessary. In particular the scalar oscillation test with \(\tau<1/6\) cannot always be met at bounded coordinate depth by choosing a constant unitary change of columns. These statements concern oscillation. For the more general local inverse criterion of R281 the pairs already admit a single leaf with a bounded global inverse.

## 2. Coupled angles and many changes of the scalar

Let \(\xi,\eta\in[0,1)\) be random angles in turns. Start with independent fair bits for \(\xi\). For every \(j\ge1\) and \(1\le l\le4\) set the indicated binary digits of \(\eta\) by
\[
                   \eta_{8j+l}=1-\xi_{4j+l}.
\]
Fill the remaining digits of \(\eta\) with new independent fair bits. Each angle is uniform. Dyadic ambiguities have probability zero. For \(\zeta=e^{2\pi i\xi},\ \omega=e^{2\pi i\eta}\) the first four fractional bits of \(r_j\xi\) and \(s_j\eta\) are complementary. Their fractional parts therefore sum to a number within \(1/16\) of \(1\). In particular
\[
                       \Re M_j(\zeta,\omega)\ge\cos(\pi/8).       \tag{CD2}
\]

Let \(\mathcal F_j\) be the finite filtration given by the first \(4j\) and \(8j\) bits respectively. On each positive-probability atom the two conditional marginals are uniform on the respective prefix intervals. Indeed no specified digit of either prefix uses a bit beyond the other prefix. This remains true on conditioning on such an atom at any stopping index for this filtration.

Write \(I_j,J_j\) for the prefix intervals and \(m(I)\) for the midpoint in turns. For either coordinate let \(Z(I)=(1-|I|)e^{2\pi i m(I)}\). Use the adapted samples
\[
            X_j=(Z(I_j),Z(J_j)),\qquad 1\le j\le N/2.
\]
Let \(E_N\) consist of all these points on positive-probability atoms. For every such trajectory,
\[
           F_N(X_j)=a^{N-j}F_j(\zeta,\omega)+O(b)                 \tag{CD3}
\]
uniformly in \(j,N\) and in the tail digits. To see this, write \(H_k=M_k K_{k-1}^*\) on the torus. It is a polynomial of norm at most one on the closed bidisk, supported in the frequency rectangle from \((r_k-r_{k-1},s_k-s_{k-1})\) to \((r_k,s_k)\), with both previous exponents set to zero at \(k=1\). In
\[
                  F_N=a^N F_0+b\sum_{k=1}^N a^{N-k}H_k
\]
each term \(H_k\) for \(k\le j\) changes by at most \(C(r_k/r_j+s_k/s_j)\) between the boundary point and \(X_j\). Indeed a disk polynomial of degree at most \(d\ge1\) bounded by one has derivative at most \(ed\) on the closed disk. Outside the disk its norm is bounded by \(|z|^d\) by reversing the polynomial, and Cauchy's estimate on circles of radius \(1/d\) gives the derivative bound. This also works for row norms. For \(k>j\), factor out \(z^{r_k-r_{k-1}}\) and use the torus bound on the remaining polynomial to get
\[
                   |H_k(X_j)|\le e^{-(15/16)16^{k-j}} .
\]
Both sums of errors before the factor \(b\) are bounded, proving (CD3). Since \(a^{N/2}\to e^{-1/4}<4/5\), all the claimed compact range bounds hold for large \(N\).

On the boundary trajectory set \(x_j=F_jv,\ y_j=K_j^*v\). Then \(|x_j|^2+|y_j|^2=1\) and
\[
               x_j=ax_{j-1}+bM_j y_{j-1},\qquad
               y_j=ay_{j-1}-b\overline{M_j} x_{j-1}.              \tag{CD4}
\]
For \(m=\lceil20\sqrt N\rceil\), every interval \([k,k+m]\) in the sampled index range has \(x\)-diameter at least \(1/3\) for large \(N\). Suppose the diameter were smaller.

If \(|x_k|\ge1/2\), project the sum of the increments of \(-y\) onto the real direction \(x_k/|x_k|\), meaning take the real part after multiplying by its conjugate. Using (CD2)–(CD4) gives
\[
 |y_{k+m}-y_k|\ge mb\big(\tfrac12\cos(\pi/8)-1/3\big)-m(1-a)>2
\]
for large \(N\), impossible. If \(|x_k|<1/2\), then \(|y_k|>\sqrt3/2\), \(|x_{k+l}|<5/6\) and
\[
              |y_{k+l}-y_k|\le l(1-a+5b/6).
\]
For \(n=\lfloor\sqrt N\rfloor\), project the increments of \(x\) onto the direction \(y_k/|y_k|\). This yields
\[
 |x_{k+n}-x_k|\ge
 nb\tfrac{\sqrt3}{2}\cos(\pi/8)
   -b(1-a+5b/6)n(n-1)/2-n(1-a).
\]
The right side tends to \(\sqrt3\cos(\pi/8)/2-5/12>1/3\), another contradiction.

The multipliers \(a^{N-j}\) vary by at most \(m(1-a)=O(b)\) on each such interval. By (CD3) the diameter of \(q_N(X_j)\) there is at least \(a^N/3-O(b)\), which eventually exceeds \(1/5\) since \(e^{-1/2}/3>1/5\). Splitting the sampled indices into disjoint consecutive intervals of \(m+1\) indices gives at least \(c\sqrt N\) such intervals.

## 3. An adaptive run bound for coordinate partitions

For one coordinate let \(Q=16\) or \(256\), so the prefix intervals at index \(j\) have length \(Q^{-j}\). Consider a single fixed partition \((\theta_\lambda)\) of (LE1). In coordinates \(s=(1-y)e^{2\pi i u}\) write \(\Theta(u,y)=(\theta_\lambda(s))_\lambda\) with the \(\ell^1\) norm. For a prefix interval \(I\) of length \(h\), take \(A_I\) to be the average of \(\Theta\) on the square centered at \((m(I),h)\) with half-side \(\kappa h\), using \(du\,dy\). Choose \(0<\kappa<1/8\) depending only on \(B,K\) so that
\[
          \|A_I-\Theta(m(I),h)\|_1\le 1/(8B).
\]
This follows by integrating \(\sum|\nabla\theta_\lambda|\le K/y\) on segments in the square, since the coordinate map has norm of derivative at most \(2\pi\). All squares are inside \(I\times(0,2h)\).

For any child prefix interval \(I'\subset I\) of length \(h/Q\), both averaging squares lie in
\[
                     W_I=I\times [h/(2Q),2h].
\]
They have areas bounded below by \(c(\kappa,Q) h^2\). Consequently
\[
               \|A_I-A_{I'}\|_1
        \le \frac{C(\kappa,Q)}{h}\int_{W_I}\sigma(s)\,dA(s).       \tag{CD5}
\]
Here integrals in disk area over rectangles mean over their polar images. In fact the integral over \(W_I\) of the \(\ell^1\) difference from the rectangle average is bounded by \(Ch\) times the integral of the sums of the absolute derivatives. This follows by averaging the difference between two points, first changing \(u\), then \(y\), and integrating the derivatives on those segments. Compare both square means to the rectangle mean. Local finiteness suffices, and \(dA\) and \(du\,dy\) are comparable because \(2h\le1/8\).

Condition now on a positive-probability atom at any starting index \(j_0\), with prefix \(I_0\) in this coordinate. For a descendant \(I\) the conditional probability of its occurrence is \(|I|/|I_0|\). Thus the conditional expectation of the sum of successive differences of \(A_I\) in (CD5), from \(j_0\) to the end, is at most
\[
          \frac{C(\kappa,Q)}{|I_0|}
                 \sum_{I\subseteq I_0}\int_{W_I}\sigma\,dA
           \le C(B,K).
\]
Only the prefix scales are used. The rectangles have bounded overlap by the height ranges and lie in the box on the concentric doubled arc. This proves the last inequality by (LE1).

For this query select a label of largest value at the first midpoint sample, resolving ties by enumeration. Retain it until its value at a sample drops below \(1/(2B)\), when a new largest label is selected. Values at selection are at least \(1/B\). Each change therefore costs at least \(1/(4B)\) in the accumulated \(\ell^1\) variation of the averages between successive selections. The intervals of increments so charged are disjoint. All labels are positive at the points where used. The conditional expected number of runs, including the first one, is at most some \(A=1+C(B,K)>1\). This estimate is valid for a query and partition chosen on the starting atom, even if its use is discontinued early.

At the root start this procedure at index \(1\). Whenever a label is changed, restart the procedure for its descendants with the new branch, following it until a change at that node or an ancestor. All activation times and choices are adapted to \(\mathcal F_j\) because the midpoints depend only on the prefixes. More explicitly, on each activation event at a fixed index and node, split into \(\mathcal F_j\)-atoms and apply the conditional estimate just proved. The number of child activations for that invocation is bounded by the number of runs the fixed query would have had if allowed to continue to the end. Summing these bounds over activations and taking expectations multiplies the expected count by at most \(A\) at each generation. Short branches may be padded by one-label queries. Hence the expected number of final leaf runs is at most \(A^D\).

Every disjoint block of Section 2 requires at least one change within it if leaf diameter on \(E_N\) is at most \(1/5\). This holds for every allowed choice of positive labels. The run bound proves (CD1).

## 4. Matching depth by locating the radial scale

The upper bound holds for every polynomial row of norm at most one and bidegree bounded in both variables by \(2^H\), where \(H\ge1\) is an integer. Use \(H=8N\) for the present pairs. In one coordinate \(s\) let \(y=1-|s|\) and \(l=\log_2(1/y)\). Use binary search among the integers \(0,\ldots,H\). To split a current consecutive range between \(k\) and \(k+1\), use a smooth partition of two functions with the lower label equal to one for \(l\le k+1-1/4\), zero for \(l\ge k+1+1/4\), and a fixed translated cutoff in between. This is smooth at the origin since it is constant there. Its derivative sum is \(O(2^k)\) on \(y\asymp 2^{-k}\), zero elsewhere. This gives (LE1) uniformly by integrating over a radial interval of length \(O(2^{-k})\) above each arc.

After at most \(\lceil\log_2(H+1)\rceil\) balanced splits the remaining label \(j\) gives \(y\le 2h\) for \(h=2^{-j}\), and \(y\ge h/4\) if \(j<H\). For one more coordinate query take a smooth grid partition of the plane into supports of diameter at most \(C\varepsilon h\), with overlap \(O(1)\) and derivative sum \(O(1/(\varepsilon h))\), \(0<\varepsilon<1\). For instance translate a nonnegative smooth bump positive on the closed unit square and supported in the doubled square, normalize by the sum of integer translates, and rescale the grid. Multiply all labels by a smooth cutoff equal to one for \(y\le2h\) and zero for \(y\ge4h\), with derivative \(O(1/h)\), and add the complementary label. For \(j\le2\) take the cutoff identically one. The new partition has density bounded by
\[
                C(\varepsilon h)^{-1}\mathbf1_{\{y\le4h\}},
\]
so satisfies (LE1) uniformly in \(H,j\). On the queried range only the grid labels can be positive.

If \(j<H\) the segment between two points in the same final leaf stays at depth at least \(h/4\), giving directional derivative bound \(C/h\) in this variable by Cauchy's estimate. For \(j=H\) the degree estimate from Section 2 gives \(e/h\). Consequently the row changes by \(O(\varepsilon)\) for fixed other coordinate. Concatenate the two coordinate procedures and compare by changing one variable at a time. Choosing \(\varepsilon\) sufficiently small in terms of \(\tau\) gives the asserted upper bound.

## 5. Compact ranges and the higher orders

Use \(d(s,t)=|\phi_t(s)|\) from R281. If \(q_N\) were a family of order one, fix an (LE2) tolerance \(\alpha<1/20\) and cover \(\{|s|\le4/5\}\) by finitely many disks \(d(s,t)<c(\alpha)\). Concatenate the (LE2) trees for their centers. For any resulting leaf meeting \(E_N\), choose a point on it in \(E_N\) and a covering disk containing its value. The lower alternative \(d(q_N,t)\ge c(\alpha)\) is impossible on the corresponding test leaf, so \(d(q_N,t)<\alpha\) throughout the resulting leaf. Its Euclidean diameter in \(q_N\) is at most \(4\alpha<1/5\). This contradicts (CD1). The same argument works for every choice of \(v\) depending on \(N\).

Here is a more general consequence. Let an original tree have depth \(D\), maximum query order \(L\) fixed, uniform partition bounds and uniform (LE2) family bounds. Assume its \(q_N\)-diameters on \(E_N\) are at most \(1/5\). Eliminate queries of each positive order in descending order \(\ell=L,\ldots,1\) by the following construction. Fix \(0<R<1\). At stage \(\ell\), let \(Q_\ell\ge1\) bound the number of disks \(d(s,t)<R\) needed to cover the range of each query of order \(\ell\) on the points of \(E_N\) reaching that node in the current tree. The centers may depend on the node and \(N\). These numbers can always be taken finite since \(E_N\) is finite. For absent orders take \(Q_\ell=1\). Then
\[
                   D \prod_{\ell=1}^L Q_\ell\ \ge\ c_*\log N      \tag{CD6}
\]
for all sufficiently large even \(N\). Here \(c_*>0\) depends on \(R,L\) and the uniform partition and family bounds. The counts refer to the successive trees including the chosen lower order witnesses, not just to the original tree.

Indeed, at a given stage let \(B_*,K_*\) be common partition bounds. Choose \(\alpha>0\) so small that any two points in a disk \(d(s,t)<\alpha\) differ in each partition weight by less than \(1/(2B_*)\), uniformly in \(t\). For example their distances from \(t\) are at most \(2\alpha(1-|t|)/(1-\alpha)\), so integration along the segment proves this by (LE1). Cover each of the \(Q_\ell\) disks by at most \(C(R,c(\alpha))\) disks of radius \(c(\alpha)\) in \(d\), using automorphism invariance and compactness of \(\{|s|\le R\}\). One may reduce \(c(\alpha)\) first. At a node with query \(p\) of order \(\ell\), concatenate the (LE2) trees for these centers. On every resulting leaf with relevant samples, pick a sample and a largest original partition label at its \(p\)-value. As above, one test forces all the \(p\)-values of these samples into a single disk of radius \(\alpha\). The selected original label is therefore positive on all of them. Attach the corresponding original child there. A leaf without relevant samples can be terminated.

This replacement only has to simulate the original tree on \(E_N\). Every new path there is sent to a valid old path, preserving the diameter condition. Replacing all nodes of this order increases depth by a factor at most \(C_\ell Q_\ell\) and leaves only smaller orders. The constants and the next stage's partition and family bounds are independent of the number of centers, by (LE2) at the chosen tolerance. After all replacements apply (CD1) to the coordinate tree to get (CD6).

Thus a bounded-depth construction of fixed order must incur unbounded covering numbers at some stage, even with moving centers. This does not exclude general higher-order parameters. The first missing estimate for extending the run proof is uniform control of the expected number of changes for one (LE1) query of a positive-order parameter with unrestricted range along the coupled samples, conditional on any starting prefix atom. The lower-order tests at individually prescribed targets do not directly give such an estimate when the targets approach the circle at many locations or scales. A concrete next test is the single parameter \(p=\alpha(z)\beta(w)\) for arbitrary disk Schur functions and arbitrary (LE1) partitions on its values. No obstruction to the full inverse criterion or to the corona theorem follows here.
