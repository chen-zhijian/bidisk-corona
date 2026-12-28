# R298. Variation and binary trees on dyadic frequency bands

27 December 2026, endpoint. Working proof. This answers the subdivision question at the end of [R296 §4](2026-12-27-r296-selecting-a-frequency-prefix-by-a-binary-subdivision.md). For \(1<p<2\), bounded pointwise \(p\)-variation gives (BT5) but need not give the second sum in (BT1). The sharp growth in a fixed tree test, optimized over trees, is \((\log n)^{1-1/p}\). Even a probability on trees selected in advance cannot improve this order. We realize the lower bound with analytic polynomials satisfying the frequency condition and one admissible law for all trees. The obstruction concerns a given ordered list and the absolute values in (BT1).

## 1. Quantifiers

Given increments \(d_1,\ldots,d_n\), set \(A_0=0,\ A_k=\sum_{j\le k}d_j\). Use
\[
 V_p(d)^p=\sup_{\mathcal I}\sum_{[l,r]\in\mathcal I}|A_r-A_l|^p,
 \qquad
 E_T(d)=\sum_{[l,r]\to [l,j],[j,r]\ \text{in }T}
                    |(A_j-A_l)(A_r-A_j)| .                     \tag{TPV1}
\]
Here \(\mathcal I\) consists of edge-disjoint intervals with integer endpoints. The ordered binary tree \(T\) starts at \([0,n]\), splits at interior integer indices and ends at the \(n\) unit intervals. We use the corresponding consecutive sets of leaves interchangeably with these intervals. Write \(\mathcal T_n\) for all such trees, and \(\log\) for the natural logarithm.

The scalar estimate, for \(n\ge2\), is
\[
 \inf_{\pi\ {\rm probability\ on}\ \mathcal T_n}
          \ \sup_{V_p(d)\le1}\ \mathbb E_{T\sim\pi} E_T(d)
 \ \asymp_p\
 \min_{T\in\mathcal T_n}\ \sup_{V_p(d)\le1}E_T(d)
 \ \asymp_p\ (\log n)^{1-1/p}.                                 \tag{TPV2}
\]
The lower bound uses real increments. The upper bound allows complex ones. Allowing the tree to depend on the outcome gives a different estimate. Then \(\sup_{V_p(d)\le1}\min_T E_T(d)\) is bounded independently of \(n\).

For the analytic examples below, \(d_j\) are bidisk polynomials with \(z\)-frequencies in \([2^j,2^{j+1})\), allowing zero terms. They satisfy \(V_p(d(z,w))\le1\) on the closed bidisk. For arbitrarily large lengths \(J\), one such list and a single strictly positive trigonometric polynomial \(\rho\), with \(\rho\,dm_2\in\mathcal P_z\), satisfy
\[
       \min_{T\in\mathcal T_J}
             \int_{\mathbb T^2} E_T(d(z,w))\,\rho(z,w)\,dm_2
                        \ge c_p(\log J)^{1-1/p}.                \tag{TPV3}
\]
The same integral values are attained on the monomial curves in [P01, Theorem 1 and (3)](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex) for all sufficiently large degrees with any one fixed divergent envelope. In particular the chosen tree can depend on the whole list, the law and the degree. It must be the same tree at every evaluation point. A probability on trees independent of the evaluation point satisfies the same lower bound.

## 2. Upper bounds and the cost of prescribing the tree

Put \(q=2/p\in(1,2)\). At an internal node let \(t\) be the \(p\)-th power of the variation on its interval and \(l,r\) the corresponding quantities for its children. Then \(l+r\le t\) by disjointness. Write \(\Psi=t^q-l^q-r^q\). One has
\[
          2(q-1)lr\le\Psi\,t^{2-q}.
\]
For \(t>0\) put \(x=l/t,\ y=r/t\). Use \(y\le1-x\) and
\[
 1-x^q-y^q\ge1-x^q-(1-x)^q\ge 2(q-1)x(1-x)\ge 2(q-1)xy .
\]
The middle inequality uses \(1-s^{q-1}\ge(q-1)(1-s)\) on \([0,1]\). When \(t=0\) both changes vanish.

Each summand in \(E_T\) is at most \((lr)^{1/p}\). Apply Hölder to the sum of \(\Psi^{1/p}t^{(2-q)/p}\). The sum of \(\Psi\) telescopes to at most \(V_p(d)^2\). At any depth the intervals are edge-disjoint, so the sum of \(t^q\) is at most \(V_p(d)^2\) there. Since \((2-q)/(p-1)=q\), a tree of depth \(D\) satisfies
\[
             E_T(d)\le[2(q-1)]^{-1/p}D^{1-1/p}V_p(d)^2.         \tag{TPV4}
\]
Splitting lengths as equally as possible gives \(D=\lceil\log_2 n\rceil\).

For a direct deterministic lower bound choose a deepest leaf of depth \(h\ge\log_2 n\), with increment \(1\). Choose one leaf in each of the \(h\) sibling subtrees along its path, give these leaves alternating signs **in their original left-to-right order** and magnitude \(a=h^{-1/p}\), and set all other increments to zero. Each interval not containing the large increment has net change at most \(a\), and at most \(h\) such intervals in a disjoint collection can have nonzero change. Thus \(V_p^p\le(1+a)^p+h a^p\). On every split on the path the sibling has net of modulus \(a\), and the other child has net of modulus at least \(1-a\). This gives \(E_T\ge h a(1-a)\), of the required order as \(h\) grows. The construction in §3 gives a positive lower bound for all \(n\ge2\).

**Choosing after seeing one scalar path.** Put \(w_j=V_p(d_1,\ldots,d_j)^p-V_p(d_1,\ldots,d_{j-1})^p\), using zero for the empty path. These weights are nonnegative and \(V_p(d|_I)^p\le w(I)=\sum_{j\in I}w_j\) on every interval by disjointness. In each nonsingleton interval choose a weighted median leaf, so the two sides each have weight at most half that of the interval. For zero weight choose any leaf. Split into the left side, the median and the right side by at most two binary splits, omitting empty pieces. Recurse on the sides. Both split products are at most \(w(I)^q\). At stage \(k\) starting from zero the intervals are disjoint with maximum weight at most \(2^{-k}V_p^p\). Hence
\[
                  \min_T E_T(d)\le
                       \frac{2V_p(d)^2}{1-2^{1-q}} .
\]
For a polynomial list these weights depend on \((z,w)\) through pointwise absolute values. This last choice does not supply a common subdivision of the analytic functions.

## 3. An explicit probability against all trees

Take \(n\ge2\) and put
\[
      B=\lceil 3+2\log n\rceil,\qquad a=B^{-1/p}.
\]
Choose a center \(i\) uniformly among the \(n\) leaves and put \(d_i=1\). Independently for every \(j\ne i\), conditional on \(i\), mark \(j\) with probability \(1/(2|j-i|)\). If more than \(B\) marks occur, discard all marks. Give the retained marks alternating signed increments \(a,-a,a,\ldots\) in increasing order, and all other leaves apart from \(i\) zero. This is a finite distribution independent of the tree. In every outcome
\[
                  V_p(d)\le ((1+a)^p+Ba^p)^{1/p}\le3.           \tag{TPV5}
\]
At a node whose interval contains \(i\), if the child away from \(i\) contains exactly one retained mark, that split contributes at least \(a(1-a)\).

Fix any internal node of a deterministic tree. Denote the larger and smaller child lengths by \(l\ge r\ge1\), breaking ties arbitrarily. Consider centers in the larger child. For each \(1\le d\le l\) there is one such center at distance \(d\) from the closest leaf of the smaller child. Use only \(d\ge d_0=\lceil r/2\rceil\). The expected number of marks in the smaller child before discarding is
\[
       \mu_d=\sum_{s=0}^{r-1}\frac1{2(d+s)},\qquad
                         \frac r{6d}\le\mu_d\le\frac r{2d}\le1 .
\]
For independent marks there, the probability of exactly one is at least \(\mu_d e^{-2\mu_d}\). Indeed each mark probability is at most \(1/2\), and \(\log(1-x)\ge-2x\) on that interval. Sum the products of one success probability and all the other failure probabilities. Conditional on that event and the center, the marks outside this child are still independent with total expectation at most \(\sum_{j=1}^{n-1}1/j\le1+\log n\), accounting for both sides of the center. By Markov's inequality the probability of retaining the single mark is at least \(1/2\), since \(B-1\ge2(1+\log n)\).

Consequently the probability of a contributing event as above at this node is at least
\[
                \frac{e^{-2}r}{12n}\sum_{d=d_0}^l \frac1d.
\]
The sum is at least \(1/2\) using \(d_0\le d\le r\), and at least \(\log(l/r)\) by integral comparison. Thus
\[
 \begin{aligned}
 H(l,r)&=(l+r)\log(l+r)-l\log l-r\log r\\
       &=l\log(1+r/l)+r\log(1+l/r)\\
       &\le r(2+\log(l/r))\le5r\sum_{d=d_0}^l \frac1d .
 \end{aligned}
\]
The sum of \(H(l,r)\) over the tree telescopes to \(n\log n\). Taking expectations gives, simultaneously for every tree,
\[
        \mathbb E_d E_T(d)\ \ge\
                L_{p,n}=\frac{e^{-2}}{60}a(1-a)\log n .          \tag{TPV6}
\]
Here \(B\ge5,\ a\le1/2,\ B\le8\log n\), so \(L_{p,n}\ge(e^{-2}/120)8^{-1/p}(\log n)^{1-1/p}\).

For any probability \(\pi\) on trees independent of the increments, average (TPV6) over \(\pi\), then interchange the **finite** sums. At least one deterministic outcome has \(\mathbb E_\pi E_T(d)\ge L_{p,n}\). Divide its increments by three using (TPV5). This proves the lower bound in (TPV2) with loss nine. The explicit distribution has also established the reverse order needed for a common law in (TPV3).

For clarity, the corresponding finite minimax implication could also be used for any finite collection of lists. If every probability on trees admits a list of expected energy at least \(L\), then some probability on the lists gives every tree expected energy at least \(L\). Otherwise the compact convex hull of the lists' payoff vectors \((E_T)_T\) and the closed orthant \([L,\infty)^{|\mathcal T_n|}\) are disjoint. Take closest points and the nonzero vector from the hull to the orthant. Minimization along segments shows its scalar products on the hull are strictly below its infimum of scalar products on the orthant. Its entries must be nonnegative since the orthant is unbounded in each positive coordinate. Normalizing the vector by its coordinate sum gives a probability on trees contradicting the hypothesis. In (TPV6) the probability on lists is given directly.

**Independent numerical check.** At \(p=3/2\) and \(2\le n\le10\), enumerate the \(n2^{n-1}\) choices of center and initial mark set with product probabilities as above, including the rule for excess marks. For each resulting list compute \(v_0=0,\ v_r=\max_{l<r}(v_l+|A_r-A_l|^p)\), which gives \(v_n=V_p^p\) since partition gaps can be filled. Separately average the products at each possible split to get \(b_{l,j,r}=\mathbb E_d |(A_j-A_l)(A_r-A_j)|\). Compute \(W_{l,l+1}=0\) and
\[
           W_{l,r}=\min_{l<j<r}(W_{l,j}+W_{j,r}+b_{l,j,r})
\]
by increasing length. This minimizes the expected energy over trees chosen in advance. With the unscaled increments of (TPV5), the largest variation over these sizes was approximately \(1.72852106\). At \(n=10\) one gets \(W_{0,10}\simeq0.35580936\), compared with \(L_{p,10}\simeq0.00097382\). The checks use floating point and play no role in the proof.

## 4. Realization in disjoint frequency bands

Let \((d^{(i)},\lambda_i)\), \(1\le i\le M\), list the outcomes of §3 with their probabilities, so \(M\le n2^{n-1}\). Here \(i\) labels the entire outcome and the center may differ from \(i\). Take
\[
 j_0=1+\lceil\log_2(2M)\rceil,\qquad J=j_0+n-1\le4n,\qquad A=2^{J+2}.
\]
Take the \(M\) distinct \(M\)-th roots of unity \(\xi_i\) and define
\[
 l_i(s)=\left(\frac1M\sum_{k=0}^{M-1}(\bar\xi_i s)^k\right)^2,\qquad
 u_j(s)=s^{2^j}\frac1{2^{j-1}}\sum_{k=0}^{2^{j-1}-1}s^k .
\]
Then \(l_i(\xi_k)=\mathbf1_{i=k}\), and on the closed disk Fourier orthogonality gives
\[
                 \sum_i|l_i(s)|=\frac1M\sum_{k=0}^{M-1}|s|^{2k}\le1 .
\]
For \(j_0\le j\le J\) put
\[
 C_j(s)=\frac1{25}\sum_{i=1}^M d^{(i)}_{j-j_0+1} l_i(s)u_j(\bar\xi_i s),
       \qquad \Delta_j(z,w)=w^A C_j(z/w).                       \tag{TPV7}
\]
Use \(C_j=\Delta_j=0\) for \(1\le j<j_0\). The powers of \(s\) lie in \([2^j,2^{j+1})\) because \(2(M-1)\le2^{j-1}\) on the active range. Thus \(\Delta_j\) is a homogeneous polynomial, with \(w\)-powers in \([A/2,A]\). At \(w=0\) use this polynomial expression.

The factors \(u_j\) control the variation away from the interpolation points. For \(|s|\le1\) write \(b=|1-s|\). The geometric sum and the estimate \(|1-s^k|\le k b\) give
\[
        |u_j(s)|\le\min(1,4/(2^j b)),\qquad
                         |1-u_j(s)|\le(3/2)2^j b .
\]
At \(b=0\) use \(u_j(1)=1\). Summing two geometric series gives
\[
         \sum_{j\ge1}|u_j(s)-\mathbf1_{\{2^j b\le1\}}|
                     \le 3+8=11 .                               \tag{TPV8}
\]
For any one outcome in (TPV7) and any fixed \(|s|\le1\), multiply the padded scalar increments by \(u_j(\bar\xi_i s)\). The marked terms alone have net modulus at most \(12a\) on any interval. Indeed the indicator in (TPV8) cuts the interval down to a possibly empty initial portion, on which alternating signs give the bound \(a\), and the error costs at most \(11a\). In a disjoint family of intervals at most \(B\) avoiding the center contribute, and at most one containing the center contributes, with modulus at most \(1+12a\). The variation of this multiplied sequence is therefore at most
\[
          \big(B(12a)^p+(1+12a)^p\big)^{1/p}\le 12+1+12a\le25.
\]
Minkowski's inequality for each fixed disjoint family and \(\sum_i|l_i(s)|\le1\) give \(V_p((C_j(s))_j)\le1\). On the torus \(s=z/w\) the factor \(w^A\) has modulus one and is common to all terms. Hence \(V_p((\Delta_j(z,w))_j)\le1\) there. The inequality holds on the closed bidisk by applying the maximum principle to each scalar linear combination of a fixed family's interval changes with coefficient vector of dual norm at most one, then taking the suprema.

For \(z=\xi_i w,\ |w|=1\), the sequence \((\Delta_j)\) equals \(w^A/25\) times the padded outcome \(d^{(i)}\). For any tree on \(J\) leaves, deleting the initial zero leaves and contracting unary nodes yields a tree on the \(n\) active positions independent of \(i\). Removed splits have product zero and surviving products retain their values. Thus choosing label \(i\) with probability \(\lambda_i\), then \(w\) Haar and \(z=\xi_i w\), gives
\[
              \mathbb E E_T(\Delta)\ge D:=L_{p,n}/625
                         \qquad (T\in\mathcal T_J) .             \tag{TPV9}
\]
This law annihilates \(zA(\mathbb D^2)\) by rotation invariance under simultaneous rotation in both variables. Already the one-variable list \((C_j(s))\) disproves a uniform pointwise tree bound by evaluating at the \(\xi_i\). Interior suprema have the same lower bounds by continuity.

## 5. A strictly positive polynomial density and the curves

On the torus the energy depends only on the ratio \(s=z\bar w\), and equals \(e_T(s)=E_T((C_j(s))_j)\). Use the Fejér kernel
\[
 F_H(e^{i\theta})=\frac1H\left|\sum_{k=0}^{H-1} e^{ik\theta}\right|^2,\qquad
 \widetilde\rho_H(s)=\frac14+\frac34\sum_i\lambda_i F_H(\bar\xi_i s),
 \qquad \rho_H(z,w)=\widetilde\rho_H(z\bar w).
\]
These are normalized with Haar probability. The two coordinate degrees of \(\rho_H\) are at most \(H-1\), and \(1/4\le \rho_H\le1/4+3H/4\le H\). The law \(\rho_H\,dm_2\) is in \(\mathcal P_z\). In the independent Haar variables \(s,w\), the monomial \(z^a w^b=s^a w^{a+b}\) integrates to zero against \(\widetilde\rho_H(s)\) whenever \(a\ge1,\ b\ge0\), and polynomials are dense in the bidisk algebra.

One \(H\) suffices for every tree by finiteness and the approximate identity property. An explicit sufficient choice is
\[
        JM2^{J+2}\,\frac{\pi(1+\log H)}H\le D/3 .                 \tag{TPV10}
\]
Indeed each \(C_j\) has coefficient absolute sum at most \(M/25\) by (TPV7), hence angular derivative of modulus at most \(M2^{j+1}/25\). A sum over any interval has derivative of modulus at most \(M2^{J+2}/25\) and modulus at most one. Thus all \(e_T\) are angular Lipschitz with constant at most \(JM2^{J+2}\), counting at most \(J-1\) products. For \(|\theta|\le\pi\), \(F_H(e^{i\theta})\le\min(H,\pi^2/(H\theta^2))\). Splitting at \(\pi/H\) gives \(\int|\theta| F_H\,dm\le\pi(1+\log H)/H\). The loss in smoothing the atomic average in (TPV9) is therefore at most \(D/3\). Nonnegativity gives
\[
           \int e_T\,\widetilde\rho_H\,dm
                     \ge (3/4)(D-D/3)=D/2 .
\]
This proves (TPV3) with \(d=\Delta\). Since \(\log J\le3\log n\) for \(n\ge2\), one can take
\(c_p=3^{-(1-1/p)}e^{-2}8^{-1/p}/(120\cdot1250)\).

For any fixed envelope \(L(N)\to\infty\) take \(N>H\) with \(L(N)\ge\max(H,4)\) after choosing \(H\). The required bounds on degrees and density in P01 hold. On \((z,w)=(t^N,t^{N+1})\), \(s=t^{-1}\). Thus the density and every energy pull back to \(\widetilde\rho_H(t^{-1})\) and \(e_T(t^{-1})\), preserving these integrals exactly. The curve density has degree at most \(H-1\), so it annihilates all \(t^Nh\) with \(h\in A_{\Gamma_N}\). Every \(\Delta_j\) pulls back to a polynomial with exponents in \(\Gamma_N\). No approximation or exchange of a limit with a supremum over degrees is used.

## 6. Scope for the corona question

The list in (TPV7) and every suffix have interval changes bounded by one, \(\sum_j|\Delta_j|^3\le1\), and sums of moduli of any \(k\) disjoint changes bounded by \(k^{1-1/p}=o(\sqrt k)\). These follow from \(V_p\le1\). The frequency windows give (BT6) as in [R296 §4](2026-12-27-r296-selecting-a-frequency-prefix-by-a-binary-subdivision.md), using [006 §54 (125)](../../output/pdf/bidisk-corona-2026-12-24/notes/006-bidisk-theorem-D.tex). At position \(i\) in the original indexing, the fractional tail is divisible by \(q=z^{2^i}\). It is a convex combination of two interval sums, hence bounded by one. Division by \(q\) preserves that bound by the disk maximum principle. Each indicated prefix times \(q\) has \(z\)-spectrum in \([2^i,3\cdot 2^i]\). The whole sum is itself in one comparable frequency window in \(w\).

In particular the data can occur in a row
\[
             F=\left(\delta,\sqrt{1-\delta^2}\sum_j\Delta_j\right)
\]
with \(\delta\le |F|\le1\) on the closed bidisk for any fixed \(0<\delta<1\). The split energy in its second entry acquires the fixed factor \(1-\delta^2\). This row has the constant inverse column \((1/\delta,0)^{\mathsf t}\). The obstruction concerns deriving the absolute split bound for the specified representation, even in mean and even with randomized subdivisions independent of the evaluation point. It leaves the selection conclusion (BT2), other representations and the unrestricted corona question open. A further test is whether the signed sum in (BT4) can be controlled using relations among neighboring vertex values before absolute values are taken.
