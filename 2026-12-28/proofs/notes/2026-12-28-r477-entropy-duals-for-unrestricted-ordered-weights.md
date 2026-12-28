# R477. Entropy duals for unrestricted ordered weights

28 December 2026. Endpoint. Working proof. [R476](2026-12-28-r476-sharp-common-mass-for-ordered-jensen-measures.md) separates the common parts of three kinds of laws. Here we allow partial sharing on arbitrary subsets. This gives two exact limiting optimization problems and a finite-exponent dual that records the cost of complex phases.

## 1. Entropy bounds and end limits

Use \(a^j=r s^j\) as in R476, \(X=\mathbb T^{k-1}\), and extend \(M_{k,p}\) of [R475](2026-12-28-r475-scalar-alternation-and-the-ordered-weight-exponents.md) to **all** \(p>0\), using the same expression also for \(p<1\). Write
\[
          C_{k,p}=p\log M_{k,p}
          =\inf_{h_j(a^j)=1}\log\sup_{x\in X}\sum_j|h_j(x)|^p .
\]
One may take polynomials. Dilate a bounded holomorphic tuple to a smaller polydisk, approximate uniformly on the closure, then divide each entry by its value at its own vertex. For the boundary reduction use separate submean of the powers. Define \(C_{k,\mathrm{zf}}\) by taking only functions zero-free on the open polydisk. It is independent of \(p\) by holomorphic logarithms and real powers normalized at each vertex. Equivalently it equals the infimum of \(\log\sup_X\sum_j e^{u_j}\) for \(u_j=\Re P_j\) with holomorphic polynomials \(P_j\) vanishing at \(a^j\). Indeed one direction uses exponentials. For the other, dilate before taking logarithms and approximate the logarithms uniformly on the closure.

A label \(J\in\{1,\ldots,k\}\) and observation \(X_0\in X\) have any joint distribution. With \(\pi_j(x)=\Pr(J=j\mid X_0=x)\), put
\[
       H(J\mid X_0)=\mathbb E\, H(\pi(X_0)),\qquad
                   H(v)=-\sum_j v_j\log v_j .
\]
Zero terms contribute zero. Write \(H_{\rm rep},H_{\rm Jen}\) for the maximum conditional entropy over all priors and all conditional laws of \(X_0\) given \(J=j\) that represent evaluation, respectively are Jensen laws, at \(a^j\). Unused labels impose no constraint. Then
\[
 \boxed{\quad
 H_{\rm Jen}=\lim_{p\downarrow0}C_{k,p}
       \ \le\ C_{k,p}\ \le\ \lim_{p\to\infty} C_{k,p}
       = H_{\rm rep}=C_{k,\mathrm{zf}} .
 \quad}                                                         \tag{EDW1}
\]
Here and in the two limits \(k\) is fixed. In particular \(H_{\rm rep}\) controls exactly the zero-free problem with arbitrary interactions in the logarithms.

For the minimax step take a convex cone of tuples of continuous real functions \(u_j\) on \(X\). In the representing case take the real parts above. In the Jensen case use the cone generated independently for each label by
\[
       \max(\log|f|,-A),\qquad f(a^j)=1,\quad A>0
\]
for holomorphic polynomials. Let \(D\) be the infimum over the cone of \(\max_X\log\sum e^{u_j}\). The pointwise entropy formula, by concavity of the logarithm with equality at the normalized exponentials, gives
\[
  D=\inf_u\ \max_{(x,v)\in X\times\Delta_k}
                        \left(H(v)+\sum_j v_j u_j(x)\right)
\]
with \(\Delta_k\) the probability simplex. There is a probability \(\rho\) on this compact product with \(\int H(v)\,d\rho\ge D\) and \(\int\sum v_j u_j\,d\rho\ge0\) for every tuple in the cone. To see this first impose any finite list of inequalities together with the entropy one. If infeasible, the compact convex set of attainable vectors is strictly separated from the orthant of required lower bounds by nonnegative coefficients. A zero coefficient on entropy is impossible since product Poisson laws for each label are feasible for the other constraints. Normalize that coefficient to one and combine the remaining terms into a single cone element, contradicting the definition of \(D\). Compactness then handles all constraints.

Use the \(x\)-marginal and conditional probabilities \(\mathbb E[v_j\mid x]\) to obtain a joint law. Its entropy is at least the integral of \(H(v)\) by concavity. Its conditional laws given each used label satisfy the required tests, by both signs in the real-part case and monotone passage to the logarithm in the truncated case. Conversely any admissible joint law gives a lower bound on \(D\) equal to its entropy, by integrating the pointwise formula. This proves the two identifications of \(D\) with maxima.

In the Jensen case the same lower bound holds for \(C_{k,p}\) by integrating the entropy formula with \(u_j=p\log |h_j|\). Each used component is integrable with respect to its conditional law by Jensen and the normalization. To obtain the reverse limiting bound, take a finite cone tuple within any \(\epsilon>0\) of \(D\). Replace each coefficient \(c\) of each generator by \(p\lceil c/p\rceil\), a uniform perturbation tending to zero for this fixed tuple. In component \(j\) take the product of the corresponding polynomials to the integer powers \(\lceil c/p\rceil\). Its normalized logarithm multiplied by \(p\) is bounded above by the modified tuple, even at zeros. This proves the first limit.

For the large-exponent limit we always have \(C_{k,p}\le C_{k,\mathrm{zf}}\le\log k\). Given near optimizers with \(\sup_X\sum|h_j|^p\le k+1\), replace each power by \(e^{p\Re(h_j-1)}\). Uniformly for \(0\le t\le (k+1)^{1/p}\),
\[
                    e^{p(t-1)}\le t^p+o_k(1)
                             \quad(p\to\infty).
\]
Indeed for \(t\le1-p^{-2/3}\) the exponential is negligible, and otherwise \(p(t-1-\log t)=O_k(p^{-1/3})\). The replacement realizes a real-part tuple, giving the required lower limit. No estimate uniform in \(k\) follows from this argument.

## 2. A phase cost at finite exponent

For \(1\le p<\infty\) let \(q\) be its conjugate, allowing \(\infty\). In addition to the joint law choose Borel phases \(\xi_j(x)\) of modulus one, with
\[
 \mathbb E[{\bf1}_{J=j}\xi_j(X_0)(f(X_0)-f(a^j))]=0
                 \qquad\text{for every holomorphic polynomial } f.
\]
Put \(t=\sum_j|\mathbb E[{\bf1}_{J=j}\xi_j(X_0)]|\le1\). Then
\[
       C_{k,p}=\max_{t>0}\left\{-p\log\mathbb E
                           \|\pi(X_0)\|_q +p\log t\right\},       \tag{EDW2}
\]
where the maximum ranges over the above laws and phases with \(t>0\). In particular for \(p=1\) the first term is minus the logarithm of the optimal guessing probability. Only the weighted complex moments are imposed. Labels with zero total weighted mass may occur.

In fact take the distance in \(C(X,\ell^p_k)\) of the constant all-ones tuple to the closed subspace generated by polynomial tuples vanishing at their respective vertices. This distance is \(M_{k,p}\). Hahn–Banach and representation of continuous functionals by measures give the supremum, attained, of
\[
      \frac{\sum_j|\nu_j(X)|}{\int\|(d\nu_j/d\lambda)_j\|_q\,d\lambda}
\]
over nonzero complex measure tuples annihilating the respective vanishing ideals. Independent rotations give the sum of absolute values in the numerator. Here \(\lambda\) dominates all variations. The denominator is the dual norm by pointwise duality and approximation of bounded measurable norming tuples by continuous tuples in the unit ball in first mean against the sum of variations (approximate and retract to the ball). Normalize the sum of variations to have mass one and take it as \(\lambda\). Its summands define the joint law, with phases from polar decomposition. This proves (EDW2), including the converse by forming these same complex measures from any admissible law.

Positive representing laws with \(\xi_j=1\) alone give a lower estimate in (EDW2). At \(p=1\), an exact model of this kind has guessing probability at least \(k^{-b-o(1)}\), where \(b=1-(4/\pi)\arctan r\), by R353. The entropy bound in (EDW1) involves a different optimization. Replacing the phase constraint by ordinary positive moments while retaining equality in (EDW2) is unjustified.

## 3. Exponents and the order of limits

Let \(B(p)=\lim_k C_{k,p}/\log k\) and define \(B_{\rm Jen}, B_{\rm rep}\) similarly with the two entropy maxima. All three limits exist and equal the infima over \(k\ge2\). Indeed the ordered product tree and ordered subsequence restriction of R475 §3 use only the sum of \(p\)-th powers in the norm computation and so apply at every \(p>0\). Their inequalities for \(C\) pass to the two fixed-\(k\) limits, and the same padding argument applies. Thus
\[
 B_{\rm Jen}=\lim_{p\downarrow0}B(p)=\inf_{p>0} B(p),\qquad
 B_{\rm Jen}\le B(p)\le B_{\rm rep}\le b.                       \tag{EDW3}
\]
For the small-exponent limit first bound the upper limit by \(H_{\rm Jen}(k)/\log k\) for each fixed \(k\), then take the infimum. The upper bound by \(b\) uses the zero-free R353 exponential weights. In general these arguments do not exchange the two limits at infinity.

With \(c\) a common mass in either class of R476, the uniform prior gives \(H(J\mid X_0)\ge c\log k\) by exposing also whether the sample was drawn from the common part. In particular
\[
                      (1-r)/(1+r)\le B_{\rm rep}\le b.
\]
The common Jensen mass alone supplies no positive lower bound in (EDW3) after dividing by \(\log k\) and taking the limit. For fixed \(p\ge1\), \(B(p)=p\beta_p\) in the notation of R475. A direct lower estimate for \(B_{\rm Jen}\) would apply simultaneously to all finite exponents and would test whether the restriction to products in R355 can be removed. Neither (EDW1) nor (EDW2) proves that restriction unnecessary. A next test is to use the conditional sharing in R476 §3 recursively while keeping the entire distribution of the observed information, with the cost of revealing homogeneous subtrees included.
