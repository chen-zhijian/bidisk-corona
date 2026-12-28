# R478. A uniform power for all positive ordered exponents

28 December 2026. Endpoint. Working proof. We prove a lower estimate for every \(p>0\) at once, including the logarithmic limit of [R477](2026-12-28-r477-entropy-duals-for-unrestricted-ordered-weights.md). The method shares the observation on all but one subtree at each split. The number of children can be exponentially large in \(1/r\) because of the small-offset transports in [R476 §3](2026-12-28-r476-sharp-common-mass-for-ordered-jensen-measures.md).

## 1. Bound

Write \(B_{\rm Jen}(r)=\inf_{p>0}\lim_{k\to\infty}p\log_k M_{k,p}(r)\), as in (EDW3). Then
\[
 \boxed{
 \begin{split}
   &\inf_{p>0,\ k\ge2}p\log_k M_{k,p}(r)= B_{\rm Jen}(r)>0
                                      &&(0<r<1),\\
   &\limsup_{r\downarrow0}\frac{1-B_{\rm Jen}(r)}r
     \le \frac{2\sqrt{2\log(1/c)}}{A\log 2},\qquad
   c=\frac{\log((1+dR)/(d+R))}{\log(1/R)},\quad d=A+R<1 .       \tag{UPO1}
 \end{split}}
\]
The second estimate holds for every \(R,A>0\) with this constraint. For example \(R=0.03,\ A=0.83\) give a bound below \(8.81\) (about \(8.804\)). The constant at \(p=1\) in R362 is much better. R353 gives the opposite estimate with \(4/\pi\) as a lower bound on the lower limit for \(1-B_{\rm Jen}\) divided by \(r\). This leaves the sharp coefficient open.

## 2. A scalar supply of common probability

For every \(|x|\le d\) there is a Jensen measure at \(x\) containing mass \(c\) of uniform angular measure \(m_R\) on the circle of radius \(R\). Explicitly, with \(m\) normalized Haar on the unit circle, take
\[
                          c m_R+(P_x-c)m .                       \tag{UPO2}
\]
Here \(P_x\) is the unit-circle Poisson kernel. To check both assertions use the disk Green function
\(G(x,z)=\log|(1-\bar z x)/(x-z)|\).
At \(|z|=e^{-b}\), its minimum over \(|x|\le d\) is
\[
             g(b)=\log\frac{1+d e^{-b}}{d+e^{-b}} .
\]
This follows by taking opposite arguments and the largest radius. The function is increasing concave on \(b\ge0\), vanishes at zero and has \(g'(0)=(1-d)/(1+d)\). Indeed \(g'(b)=(1-d^2)/(1+d^2+2d\cosh b)\). Consequently \(c\le\min P_x\) and
\[
        G(x,z)\ge c\min(\log(1/R),b)
                              =c\int G(y,z)\,dm_R(y).
\]
For a linear factor with root \(z\) in the disk the Green inequality is precisely the Jensen inequality for (UPO2), by subtracting \(\log|y-z|\) from its harmonic majorant. For roots outside the closed disk use harmonicity, and on its boundary use the integrable logarithmic singularity or the limit from outside. Factorization gives Jensen for all polynomials. The same formula shows that the mass \(c\) is optimal if required uniformly for these centers with this particular common part.

## 3. One finite split at very large arity

Fix \(0<\epsilon<1\) and \(u>0\), let \(r\downarrow0\), set
\[
       m_0=\lfloor u/r\rfloor,\qquad b=2^{m_0-1},\qquad n=2b-1.
\]
There is a reference law \(\lambda\) on \(n\) centers of modulus at most \(d\), and for every ordered step \(s\) of \(n\) signs, including the constant lists, a Jensen law \(\lambda_s\) at \(rs\) on the same set with
\[
       D(\lambda_s\Vert\lambda)
       \le \frac{2}{1-\epsilon}\frac{u^2}{A^2}+o(1).             \tag{UPO3}
\]
Here \(D\) denotes relative entropy with natural logarithms. In addition there is a law \(K_x\) on \(n\) closed-disk centers that is Jensen at the constant list \(x\), for every \(|x|\le1\), and
\[
                           K_x\ge c\lambda
                                  \qquad (|x|\le d).            \tag{UPO4}
\]

Here are the construction and estimates. Choose a uniform phase and let \(y\) be the corresponding point of modulus \(R\). Generate centers \(y+A z_i\), with the \(z_i\) produced by the reference construction of R476 §3 on \(2^{m_0}\) leaves with its last slot dropped. Use, at level \(l=1,\ldots,m_0\), the radius
\[
       d_l^2=\frac{1-\epsilon}{2m_0 w((l-1)/m_0)},\qquad
                              w(v)=1-(1-\epsilon)v .
\]
This defines \(\lambda\). At a step pad by the last sign, first add \(y\) to all the prescribed coordinates (a scalar Jensen disk), then use the same scaled construction with the step rule of R476 at the fixed offset \(t=r/A\). This gives \(\lambda_s\). For \(K_x\) with \(|x|\le d\) start with (UPO2) on the common scalar. On its \(m_R\) part generate the reference centers about this scalar with the indicated scale \(A\). On its unit-circle part keep the constant list. For \(|x|>d\) keep the constant list \(x\). The reference tree is a finite succession of Jensen disks at its starting center, proving (UPO4).

For clarity, at an uncompleted child containing both signs, multiply a fresh Haar phase by \(d_l\) to get \(q\). The normalized center \(\zeta\) changes to \(\phi_\zeta(q)\) where \(\phi_\zeta(v)=(\zeta+v)/(1+\bar\zeta v)\). The desired coordinates \(\phi_\zeta(T)\) change to \(\phi_\zeta(q+T)\), so their offsets at the new center have modulus at most
\[
                         |T|/(1-d_l^2-d_l|T|).
\]
At a child with a constant sign use the Poisson tilt of its phase with parameter \(T/d_l\); subsequent descendants use the reference rule. Before level \(l\), uniformly in phases and sign,
\[
       |T|\le (1+o(1))\,\frac{r/A}{\sqrt{w((l-1)/m_0)}} .        \tag{UPO5}
\]
Indeed \(\sum_{i<l}d_i^2=-\tfrac12\log w((l-1)/m_0)+O_\epsilon(1/m_0)\), by a Riemann sum. Up to a temporary bound \(2r/(A\sqrt\epsilon)\), the sum of the errors \(O(d_i^4+d_i |T|)\) in the logarithmic growth is \(o(1)\), as \(m_0=O(1/r)\). This improves the temporary bound at each prefix. All disk conditions hold for small \(r\).

Thus every biased edge has
\[
                |T/d_l|^2\le (1+o(1))
                      \frac{2m_0 r^2}{(1-\epsilon)A^2}.
\]
Its conditional relative entropy against Haar is \(-\log(1-|T/d_l|^2)\), by integrating the logarithm of its Poisson density against that same density. At most \(m_0+1\) edges are biased, since only one child at each depth can still contain both signs. The chain rule for densities and discarding hidden variables now give (UPO3). Explicitly the joint log density is a sum of conditional log densities, and averaging the density over unobserved variables decreases its entropy integral by convexity of \(t\log t\). This calculation uses a fixed real offset. Taking a pointwise bound on the product of phase densities gives a much larger cost.

## 4. Iterate with one exceptional branch

For fixed small \(r\) use \(k=b^L\) ordered labels. The \(k-1\) coordinates are the cuts between consecutive labels. At a node of the ordered \(b\)-ary tree list the \(b\) child blocks and the \(b-1\) intervening cuts in alternating order. These are the \(n\) slots of §3. The child slots are hidden scalar centers, and the cut slots are returned coordinates. Empty interiors at the last depth need no observation.

For a comparison probability start the tree at center zero. At a node of center \(x\) draw all its slots by \(K_x\), then continue conditionally independently on all children. In a tree started at any center \(x\) this procedure gives a Jensen law for the constant list \(x\) on the returned coordinates. Indeed, first repeat each child center on all its interior coordinates and then apply the assertion recursively with the other coordinates fixed. Testing a polynomial after such repetition still gives a polynomial.

For a prescribed label \(j\), change the rule only along its ancestor path. At each of those nodes use \(\lambda_s\) with the ordered signs determined by \(j\) on the cut slots and on the child blocks **other than** the one containing \(j\). Choose either sign at that remaining slot consistent with the order. Its sampled center is carried for comparison, but its actual descendants use the new rule at their root regardless of this center. In particular, for fixed \(j\) the subtree containing \(j\) is independent of the draw at this split. Consequently the law of the returned coordinates is Jensen at \(a^j\). Apply the step law with the entire interior of the exceptional child held at its prescribed point and no dependence on the exceptional slot. Then apply the constant laws on other children and the step law recursively on the exceptional child. This verifies the Jensen inequality by conditional application at each node. It is essential that an unobserved center at a continuing step is never used as the prescribed constant input to that step.

Each path center lies in \(|x|\le d\). From (UPO3) and (UPO4) the relative entropy against the comparison tree is at most
\[
       L\left(\log(1/c)+\frac{2u^2}{(1-\epsilon)A^2}+o(1)\right)
                       =:L D_r ,
\]
with error inside the parentheses independent of \(L\). At every other node the conditional law agrees exactly. Move the returned coordinates to the torus by independent Poisson kernels, preserving boundary points, for both laws. This retains Jensen and cannot increase the relative entropy by the same conditional averaging inequality.

With uniform label \(J\) and final observation \(X_0\), the average relative entropy against any comparison law is the mutual information plus the relative entropy of the observation marginal against that comparison law, by factoring densities. Therefore
\[
              H(J\mid X_0)\ge L\log b-L D_r .
\]
Use (EDW1)–(EDW3) and let \(L\to\infty\) with this fixed arity. This gives \(B_{\rm Jen}(r)\ge1-D_r/\log b\). Next send \(r\downarrow0\), then \(\epsilon\downarrow0\), obtaining the upper coefficient
\[
               \frac{\log(1/c)+2u^2/A^2}{u\log 2}.
\]
Minimizing in \(u>0\) gives the second line of (UPO1).

## 5. All radii

For any fixed \(p>0\), the diagonal quantity \(A_{k,p}\) of R475 has \(\log A_{k,p}\) convex in \(\log r\). Apply three circles in the common scalar variable to \((h_j(vs^j))_j\) for each system of unit cost, using subharmonicity of the logarithm of the sum of the \(p\)-th powers. This subharmonicity follows from the entropy formula as a maximum of weighted sums of logarithms plus constants, or from the submean inequality and convexity. Take the supremum and use rotation of the input. For \(p<1\) the sorting argument of R475 §3 is unchanged: the \(j\)-th largest diagonal modulus is at most \(1/M_{j,p}\), and the lower bound is \(k^{1/p}/M_{k,p}\). Hence \(\lim_k p\log_k A_{k,p}=1-B(p)\). In particular \(B(p)\) is concave in \(\log r\), and so is the infimum \(B_{\rm Jen}(r)\). By nonnegativity and the small-radius estimate, for any sufficiently small \(r_0\) and \(r_0\le r<1\),
\[
              B_{\rm Jen}(r)\ge B_{\rm Jen}(r_0)
                                      \frac{\log r}{\log r_0}>0 .
\]
The equality of infima in (UPO1) is (EDW3) together with the ordered padding argument. The fixed positive lower estimate for the logarithmic optimization therefore survives, even though the Jensen common mass of R476 tends to zero.

A remaining cost is \(\log(1/c)\) at every large split. This proof discards all information about the actual continuing center except its upper bound in modulus. One could adapt subsequent phase distributions to that center or change the order in which off-path blocks receive their signs. This is still a lower estimate on independent-input analytic weights. It cannot exclude improved lifts using constraints specific to the parent row.
