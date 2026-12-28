# R284. Radial variation separates the first two orders of disk parameters

27 December 2026, endpoint. Working proof. We use the order of a **family** of parameters in [R281 §1 (LE1)–(LE2)](2026-12-27-r281-iterating-the-scalar-level-extension.md) and the Hilbert ball partition lemma [006 §9 (19)–(20)](../../output/pdf/bidisk-corona-2026-12-24/notes/006-bidisk-theorem-D.tex). The radial test is related to [R278 §§2–5](2026-12-27-r278-radial-jumps-of-products-and-a-trace-class-obstruction.md). Here the quantities whose variation we bound are weights on the leaves of an adaptive tree.

## 1. Statement

Write \(r_j=1-2^{-j}\) for integers \(j\ge1\), and fix \(M=6\). For \(N\ge1\) let
\[
 a_l=r_{2lM}^2,\qquad B_N(s)=\prod_{l=1}^N\frac{a_l-s}{1-a_l s},
 \qquad p_N(z,w)=B_N(zw).                                      \tag{RV1}
\]
These are nonconstant disk parameters in the bidisk algebra. The family \((p_N)\) has order two in R281 and fails the uniform order-one condition. In fact the failure already occurs at the single level \(t=0\) and radius \(a=1/2\). In the open bidisk the infinite product gives a single parameter of order two that fails order one.

More precisely, let each internal node of a tree query either \(z\) or \(w\) with a countable, locally finite, smooth nonnegative partition of unity \((\theta_\lambda)\) on the disk. The choice of coordinate and partition may depend on all preceding labels. Suppose the depth is at most \(D\), each partition has overlap of supports at most \(B\), and at each node
\[
 \sum_\lambda|\nabla\theta_\lambda(s)|\le\sigma(s),\qquad
 (1-|s|)\sigma(s)\le K,\qquad
 \int_{S(I)}\sigma\,dA\le K|I|.                                \tag{RV2}
\]
Here \(B,K\ge1\), the density may vary with the node, \(dA\) is ordinary area, and \(S(I)\) lies above the arc \(I\) of normalized length \(|I|\), to depth \(|I|\). A leaf consists of the points satisfying all the strict positivity conditions along its path. If no leaf meets both \(\{p_N=0\}\) and \(\{|p_N|\ge1/2\}\), then
\[
                             4N\le C(D,B,K).                    \tag{RV3}
\]
This necessary separation holds for every tree satisfying (LE2) at the specified level and radius, even if its positive lower bound in the second alternative depends on \(N\). It is also necessary if the oscillation of \(p_N\) on each leaf is less than \(1/2\).

## 2. Radial variation of one partition

Pad shorter paths to depth \(D\) with singleton partitions of weight one. With \(x\in\mathbb R/\mathbb Z\) use the points
\[
                X_j(x)=(r_j e^{2\pi i x},r_j e^{-2\pi i x}).
\]
For an internal node \(n\), evaluate its partition at the coordinate of \(X_j(x)\) that the node queries, writing the values as \(\theta_{n,\lambda,j}(x)\). These functions are defined for all \(x,j\), even outside the prefix leading to \(n\). Put
\[
               A_{n,j}(x)=\sum_\lambda
                  |\theta_{n,\lambda,j+1}(x)-\theta_{n,\lambda,j}(x)|.
\]
Nonnegativity and the partition identity give \(A_{n,j}\le2\). For every dyadic interval \(I\) of length \(2^{-k}\), \(k\ge0\), we have
\[
 \sum_{j\ge\max(1,k)}\int_I A_{n,j}(x)\,dx\le (K/\pi)|I|,
 \qquad
 |\partial_x\theta_{n,\lambda,j}|\le 2\pi K\,2^j.                \tag{RV4}
\]
Indeed, integrate the gradient bound along the radial segments \([r_j,r_{j+1}]\) and then over \(I\). They fill part of the box over \(I\) or its reflection, with \(dA=2\pi r\,dr\,dx\) and \(r\ge1/2\). The angular derivative estimate follows from (RV2).

## 3. Variation after adaptive queries

For \(0<c\le1/2\) put
\[
                  f_c(y)=\min(1,\max(0,y/c-1)).
\]
For a node \(n\) at depth \(d\), let \(W_{n,j}^c(x)\) be the product of \(f_c(\theta_{m,\lambda,j}(x))\) over the \(d\) ancestor choices \((m,\lambda)\) leading to \(n\). At the root this is one. At a given depth the weights sum to at most \(B^d\) pointwise, since each nonzero weight has at most \(B\) nonzero children. Set
\[
 V_d(c)=\sum_{n:\,\operatorname{depth}(n)=d}\sum_{j\ge1}
                \int_0^1 |W_{n,j+1}^c-W_{n,j}^c|\,dx .
\]
We prove \(V_d(c)\le C_d(c)\) for every \(c\) in this range, where the constants satisfy
\[
 \begin{aligned}
 H_c&=\lceil\log_2(4\pi K/c)\rceil,\qquad C_0(c)=0,\\
 C_{d+1}(c)&=B C_d(c)
       +c^{-1}(K/\pi+2H_c)\big(B^d+C_d(c/4)\big).
 \end{aligned}                                                   \tag{RV5}
\]
All sums of nonnegative functions can first be taken by monotone convergence. For the induction, expand the difference of each child weight, using the child cutoff at \(j+1\) to multiply the parent difference and the parent weight at \(j\) to multiply the cutoff difference. The latter is bounded using the \(1/c\) Lipschitz constant. Hence
\[
 V_{d+1}(c)\le B V_d(c)
       +c^{-1}\sum_{n:\,\operatorname{depth}(n)=d}
                  \sum_{j\ge1}\int_0^1 W_{n,j}^c A_{n,j}\,dx.   \tag{RV6}
\]

For each such \(n\), mark at level \(j+H_c\) every dyadic interval containing a point where \(W_{n,j}^c>0\). Use half-open intervals on the circle. All the ancestor labels there exceed \(c\) at that point. Throughout the marked interval they exceed \(c/2\), by the second estimate of (RV4) and the choice of \(H_c\). Thus \(W_{n,j}^{c/4}=1\) on the entire interval. Take the maximal marked intervals over all \(j\) for this \(n\). They are disjoint, and every marked interval is contained in one of them.

If a maximal marked interval \(I\) has length \(2^{-k}\), the terms it covers in (RV6) have \(j+H_c\ge k\). Their total for this node is bounded on \(I\) by
\[
        \sum_{j\ge\max(1,k-H_c)}\int_I A_{n,j}\,dx
                 \le (K/\pi+2H_c)|I| .
\]
This uses (RV4) and at most \(H_c\) earlier indices. The sum of lengths of these maximal intervals is at most \(\int_0^1\sup_{j\ge1}W_{n,j}^{c/4}\,dx\). Summing this last bound over \(n\) costs at most \(B^d+V_d(c/4)\), by comparing each supremum with the first value plus its total variation. Substitution into (RV6) proves (RV5). This step controls the number of different nodes reached over the full radial sequence. A bound for each fixed node alone would allow an unbounded sum over branches.

## 4. Alternating levels

At \(X_j(x)\) the product \(zw=r_j^2\) is independent of \(x\). At the indices \(j=2lM\), \(1\le l\le N\), the parameter vanishes. At \(j=(2h+1)M\), \(0\le h\le N\), it has modulus larger than \(3/4\). To check the latter, for \(0\le s<u<1\),
\[
           1-\frac{u-s}{1-su}
               =\frac{(1-u)(1+s)}{1-su}\le2\frac{1-u}{1-s}.
\]
Since \(2^{-i}\le1-r_i^2\le2^{1-i}\), at each odd multiple \(j\) of \(M\) the \(l\)-th factor has modulus at least \(1-4\,2^{-|j-2lM|}\). The deficit of the product from unit modulus is bounded by the sum of the deficits, at most
\[
                     \frac{8\,2^{-M}}{1-2^{-2M}}<1/4.
\]

Take \(c=1/(2B)\). At each point one can follow a path choosing at every node a label of weight at least \(1/B\). The corresponding depth \(D\) product \(W^c\) equals one. Conversely every positive depth \(D\) weight places the point in its leaf. Under the separation assumption, the vectors of these weights at successive sampled indices \(M,2M,\ldots,(2N+1)M\) have disjoint positive supports for each \(x\). Their \(\ell^1\) difference is at least two. Triangle inequalities over the intervening unit steps and integration in \(x\) give
\[
                    4N\le V_D(1/(2B))\le C_D(1/(2B)).
\]
This proves (RV3), allowing arbitrary changes of the tree with \(N\).

## 5. The order-two construction and scope

For completeness, \(q(z,w)=zw\) has order one. For any \(t\in\mathbb D\) the coefficients of positive degree in \(\phi_t(s)=(s-t)/(1-\bar t s)\) are \(b_l=(1-|t|^2)\bar t^{\,l-1}\), \(l\ge1\), with \(\sum_l|b_l|\le2\). Apply the partition lemma of 006 (20) to each coordinate with the Hilbert disk map
\[
                         s\longmapsto
                 \big((|b_l|/2)^{1/2}s^l\big)_{l\ge1}.
\]
If both maps have oscillation at most \(\epsilon\) on a leaf, telescoping \(z^lw^l\) and using Cauchy–Schwarz gives oscillation at most \(4\epsilon\) for \(\phi_t(q)\). Choose \(4\epsilon<a/3\). A leaf meeting \(\{|\phi_t(q)|<a/2\}\) is then contained in \(\{|\phi_t(q)|<a\}\), and all other leaves satisfy the second alternative of (LE2) with \(c(a)=a/2\). The bounds are uniform in \(t\). Now query \(q\) once with the disk partition supplied by the same lemma for \(\phi_t\circ B_N\) at tolerance \(a/3\). This verifies order two uniformly in \(N,t\), by the same dichotomy.

For the finite products the obstruction concerns uniformity in \(N\). Each fixed \(p_N\) extends past the closed bidisk and admits order-one bounds depending on \(N\). Indeed write \(B_N=P/Q\) with coprime polynomials of degree at most \(N\). The function \(\phi_t\circ B_N\) has at most \(N\) disk zeros counting multiplicity, since its numerator is \(P-tQ\), and has no poles or zeros on the circle. Dividing out its disk zeros by Blaschke factors leaves a zero-free function holomorphic on a neighborhood of the closed disk of unit boundary modulus, hence a unimodular constant by the maximum principle applied in both directions. Each factor has absolute coefficient sum at most three, so the product has sum at most \(3^N\), uniformly in \(t\). Use the same two Hilbert disk maps as above with these coefficients and \(3^N\) in place of two, taking \(2\cdot3^N\epsilon<a/3\).

In the open bidisk take \(p_\infty(z,w)=B_\infty(zw)\) with the infinite product of (RV1). Since \(\sum_l(1-a_l)<\infty\) and
\[
              1-\frac{a_l-s}{1-a_l s}=\frac{(1-a_l)(1+s)}{1-a_l s},
\]
the products converge uniformly on compact subsets of the disk. The alternating values in Section 4 persist at every sampled level by passage to the limit, including the uniform lower bound at odd multiples. The resulting nonconstant Schur function satisfies order two by the same partition argument, while a single coordinate tree at \(t=0,\ a=1/2\) would force (RV3) for every \(N\). This parameter has no continuous extension at \((1,1)\).

This result gives no obstruction to bounded division. For example \(2^{-1/2}(1,p_N)\) has gap at least \(2^{-1/2}\) throughout the closed bidisk and constant inverse \((\sqrt2,0)^t\). The first unproved step for a higher separation is to control adaptive variation when order-one parameters, such as \(zw\) itself, are allowed as queries. On the present radial test that parameter follows a single radius and can see all of the alternating levels via one admissible disk partition. A further test would require paths for which lower-order queries cannot concentrate in this way. Neither unrestricted approximation nor the strict endpoint follows here.
