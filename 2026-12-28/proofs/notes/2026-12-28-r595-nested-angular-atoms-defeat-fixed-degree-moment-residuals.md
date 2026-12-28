# R595. Nested angular atoms defeat fixed-degree moment residuals

28 December 2026. Endpoint. Adversarial test for R591–594. We show why replacing the estimate on the remaining mass in (DL10) by a first-norm estimate on a fixed-degree polynomial residual can fail. Even the coefficients can be chosen separately at every observation. The example itself has an explicit bounded analytic inverse.

## 1. Statement

Use the positive kernels \(K_L\) of R589 on \((t,\lambda)\), \(L\) dyadic. Fix any positive integer \(d\) and any \(A>0\). There exist a scalar original polynomial \(f=f(t,t\lambda)\), with \(1/4\le |f|\le3/4\) on the closed bidisk, and a probability \(\beta\) on finitely many angles such that the complex measure
\[
                   \eta=t\,dm_t\,d\beta(\lambda)
\]
of variation one satisfies
\[
 \boxed{\displaystyle
   \sum_L\int_{\mathbb T^2}
     \inf_{\substack{R\in\mathbb C[X],\ \deg R\le d\\R(0)=1}}
       \left(\sum_{j=0}^d
         |(K_L*(f^j R(f)\eta))(x)|^2\right)^{1/2} dm(x)> A .}    \tag{NA1}
\]
The polynomial in each test is frozen inside its convolution. The infimum is measurable by taking coefficients from a countable dense set with the prescribed constant term. The measure annihilates every \(\mathcal A_D\), by the positive \(t\)-frequency. For the row \(F=(f,0)\) this is also an admissible determinant measure \(F\wedge\mu\) for (FD2), since \(\mu=(0,\eta/f)\) annihilates the same algebra. Thus one cannot in general sum the absolute smoothed residual moments with a fixed degree, even for a determinant measure and a row with reciprocal norm \(\le4\). This test does not assert the extra identities of an extremal law with \(h\) tending to zero.

The one-circle kernel has two-sided bounds
\[
             K_L(\theta)\asymp L/(1+L^2\theta^2)
                          \qquad(-\pi\le\theta\le\pi).           \tag{NA2}
\]
The upper bound and finite transition lower bounds are in R589. For the lower bound convolve \(Q_{L,B}\) with \(K_{BL}\) for a sufficiently large fixed \(B\). The latter has at least half its mass on \(|\theta|\le 1/L\) by the upper bound, which gives (NA2). Its Fourier multiplier \(q(j/L)\) obeys \(|1-q(j/L)|\le C|j|/L\), directly from the product formula, and vanishes for \(|j|\ge L\).

## 2. The tree and the polynomial

Take an ordered rooted tree of depth \(d\). Every vertex at depth \(r-1\) has \(k_r\) children. The incoming mass of the root is one. A nonleaf keeps half its incoming mass at its own angle and gives each child \(1/(2k_r)\) of its incoming mass. A leaf keeps all of it. Write \(m_v\) for incoming mass and \(p(v)\) for the parent. Enumerate the nonroot vertices in preorder, so that an entire child subtree is visited before its next sibling. Give them strictly increasing dyadic integers \(N_v\) in that order, successive ratios at least \(R_0\), a sufficiently large constant depending only on \(d\). Define
\[
    \theta_{\rm root}=0,\qquad
    \theta_v=\theta_{p(v)}+\pi/N_v .
\]
Take \(N_v\ge16\). Let \(\beta\) be the retained masses at these angles. Distinct angles differ in absolute value by a quantity between \(c/N_w\) and \(C/N_w\) where \(w\) is the earliest edge of the symmetric difference of their root paths. This follows by geometric summation of all later terms.

For integer \(N\ge16\) use the analytic angular polynomial
\[
   \psi_N(x)=c_N(1-x^N)
               \left(\frac{1+x+\cdots+x^{N-1}}{N}\right)^2,
                 \qquad \psi_N(e^{i\pi/N})=1 .
\]
The normalizing constants are bounded by the geometric sum formula. The coefficient first norm is uniformly bounded, the degree is at most \(3N\), and
\[
 |\psi_N(e^{i\phi})|\le
        C |1-e^{iN\phi}|\min(1,(N|\phi|)^{-2})                 \tag{NA3}
\]
with circular distance. Use
\[
 f(t,t\lambda)=\frac12+\sum_{v\ne{\rm root}}
    \alpha_{|v|}\,t^{4N_v}\psi_{N_v}(e^{-i\theta_{p(v)}}\lambda),
                      \qquad \alpha_r=\alpha\, 8^{-r}.         \tag{NA4}
\]
Here \(|v|\) is depth. This is an original polynomial because the angular degrees are between zero and the corresponding \(t\)-degrees.

We verify a uniform bound on the sum of the absolute packets. Fix the angle \(\theta\) of \(\lambda\), and in the set \(N_v|\theta-\theta_{p(v)}|\le B\), \(B\ge1\), take \(w\) with the largest \(N_w\) if the set is nonempty. For \(v\) in that set, \(N_v\theta_{p(v)}\) is a multiple of \(2\pi\) by dyadic divisibility. Compare \(\theta\) to \(\theta_{p(w)}\), a sum over at most \(d\) edges. This gives
\[
 |1-e^{iN_v\theta}|
  \le B\,N_v/N_w+
       \pi\sum_{\substack{u\text{ on the path to }p(w)\\N_u\ge N_v}}
                                                N_v/N_u .
\]
Indeed earlier path terms are multiples of \(2\pi\) after scaling. The sum of the right side over the set is \(O(B+d)\) by geometric separation. Apply (NA3) first with \(B=1\), then on shells \(B/2<N_v|\theta-\theta_{p(v)}|\le B\) with \(B=2,4,\ldots\), using the factor \(4/B^2\). The total is at most \(C(1+d)\). Choose \(\alpha>0\) so small that \(|f-1/2|\le1/4\) everywhere on the torus and therefore throughout the closed bidisk.

At the exact angle of any vertex \(v\), all packets later than \(v\) vanish by the same divisibility. Write \(x_v(t)=f(t,t e^{i\theta_v})\), where the second entry denotes the original variable \(w\). Then
\[
   x_v(t)=\tfrac12+\sum_{u\text{ on the path to }v}
                   \alpha_{|u|} t^{4N_u}+O_d(1/R_0).             \tag{NA5}
\]
In fact each path packet differs from its normalized value by \(O(1/R_0)\), using the bound \(C N_u\) on its angular derivative. For a nonpath edge \(a\) before \(v\), its factor \(|1-e^{iN_a\theta_v}|\) is bounded by \(\pi\sum_{u\text{ on path},\,N_u>N_a}N_a/N_u\). Sum in \(a\) first for each path edge, at cost \(C/R_0\). This also proves that the coefficient first norms in \(t\) of all \(x_v\) are bounded independently of the tree, as already follows from the packet sum. By increasing \(R_0\) the \(d+1\) values on any complete path, including the root, are separated from each other by a fixed \(c_d>0\) for every \(t\in\mathbb T\). Indeed the leading noncommon path term dominates the geometric sum of later ones. The degrees in \(t\) are at most \(4N_v\), with the root constant.

## 3. Choice of sizes

Fix a large integer \(s\), the number of observation scales per leaf. Fix a sufficiently small \(\epsilon>0\) depending only on \(d\) and the preceding choices. Let \(H\) be a sufficiently large dyadic integer depending only on these fixed data and \(\epsilon\). For each leaf \(v\) observe
\[
                L=2^j H N_v,\qquad j=0,\ldots,s-1 .
\]
Put \(W_d=2^s H\). Inductively from \(r=d\) down to \(1\), choose
\[
       k_r\ge W_r^2,\qquad
       G_r\ge R_0,\qquad
       G_r\ge \epsilon^{-1}\prod_{b=r}^d (2k_b),
            \qquad W_{r-1}=(G_r W_r)^{k_r}
\]
with \(G_r\) dyadic. Set a dummy root scale \(N_{\rm root}=16\) for scheduling only. If \(u\) has depth \(r-1\), place its children \(v_j\), \(1\le j\le k_r\), at
\[
                   N_{v_j}=N_u G_r (G_r W_r)^{j-1}.
\]
Every subtree of a depth-\(r\) vertex \(w\) now fits, including all its observations, between \(N_w\) and \(W_r N_w\). The preorder scale separation is satisfied, and all leaf observation ranges are disjoint. A leaf below a child of \(u\) obeys \(m_u/m_v=\prod_{b=r}^d(2k_b)\). Thus the gaps \(G_r\) control errors relative to the much smaller leaf mass. There is no upper bound on the total degree being imposed.

## 4. Smoothed moments at a leaf

Fix \(v,L\) as above, and \(|\theta-\theta_v|\le 1/(4L)\). Denote the root path by \(u_0,\ldots,u_d=v\). For \(j=0,\ldots,2d\) we claim that at all \(t\in\mathbb T\),
\[
 (K_L*(f^j\eta))(t,e^{i\theta})
       =t\sum_{b=0}^d a_b(\theta)\, x_{u_b}(t)^j
                             + O_d(\epsilon m_v L),
               \qquad a_b(\theta)\ge c m_v L .                  \tag{NA6}
\]
Here \(H\) is chosen \(\ge1/\epsilon\). The positive weights are independent of \(j,t\). Use the angular kernel times the retained mass of each path vertex, and add to that vertex's weight the same contributions of all subtrees of children later than its path child. The leaf weight has the lower bound by (NA2). For the vertex \(u=u_{r-1}\) and its path child \(w=u_r\) the weight without additions is at least \(c m_u N_w^2/L\), since the angular distance is at most \(C/N_w\) and \(L\ge N_w\). This is \(\ge c m_v L\) by \(L\le W_r N_w\) and \(m_u/m_v\ge 2k_r\).

There are three error estimates.

* For a path vertex \(u=u_{r-1}\), the first kernel in \(t\) changes \(t x_u(t)^j\) in supremum norm by at most \(C_d N_u/L\). This follows from the degree, the coefficient first norm and the multiplier estimate after (NA2), including the dummy root scale. Its total angular weight, including additions, is at most \(C m_u L\). Since \(N_u/L\le1/G_r\), the product costs \(C_d\epsilon m_v L\). For the leaf itself use \(N_v/L\le1/H\).
* A subtree of an earlier child \(w'\) of \(u\) is at angular distance at least \(c/N_{w'}\) from the observation. All such \(N_{w'}\le L/G_r\). By (NA2) their combined angular weight is at most \(C m_u L/G_r^2\). The integrand in \(t\) is bounded by one. These terms are omitted entirely.
* A subtree of a later child \(w'\) has \(N_{w'}\ge G_r L\), and every one of its angles is within \(C/N_{w'}\) of \(\theta_u\). In evaluating the smoothed \(t\) moment only packets with \(4N_a<L\) can occur, since \(j\ge0\), the input carries the factor \(t\), and the frequencies add. The sum of these packets has angular derivative bounded by \(C L\) by geometric summation. At both angles the truncated row is bounded by the absolute packet estimate. Hence the smoothed \(t\) moment at the subtree angle differs from the one at \(\theta_u\) by at most \(C_d/G_r\), using positivity in \(t\) and applying the truncation before taking the power. The combined angular weights are at most \(C m_u L\).

Summing over the fixed path length proves (NA6). In particular the approximation errors here are small relative to the **least** weight, even when the largest weight is much greater. Relative control separately on each weight would not suffice for the next use of an inverse matrix.

## 5. Lower bound and scope of the test

The matrix with entries \(K_L*(f^{i+j}\eta)\) for \(0\le i,j\le d\) is, by (NA6), within \(C_d\epsilon m_v L\) in operator norm of
\[
  t\,X\operatorname{diag}(a_0,\ldots,a_d)X^{\mathsf T},
                 \qquad X_{i b}=x_{u_b}(t)^i .
\]
The transpose here has no conjugation. The inverse norm of \(X\) is bounded in terms of \(d\) by the separation in (NA5) and the Vandermonde determinant. The same holds for its transpose. The displayed matrix therefore has least singular value at least \(c_d' m_v L\). Choose \(\epsilon\) small enough, independently of \(s\), to preserve half this bound. Each coefficient vector of \(R\) in (NA1) has length at least one. The integrand is consequently at least \(c_d'' m_v L\) throughout that angular interval and all \(t\). Its integral is at least a fixed multiple of \(m_v\).

There are \(s\) such scales for each leaf and the sum of leaf masses is \(2^{-d}\). Thus the left side of (NA1) is at least \(c_d''' s\,2^{-d}\), proving the assertion by choice of \(s\).

For instance this rules out a uniform first-norm bound obtained by keeping a fixed number of factors in (DL5) and estimating the final residual on finitely many moment blocks by absolute values. One takes \(d\) at least the residual degree and observes that fixed positive moment weights do not affect divergence. The example does not refute (DL10), nor does it force large scalar increments: here one can take every \(J_N=(1/f,0)^{\mathsf T}\) with exact product one. The next issue is to exploit freedom of choosing the delayed columns or cancellations in their minors. The example makes it necessary to distinguish that freedom from fitting a fixed-degree polynomial in the values of \(F\).
