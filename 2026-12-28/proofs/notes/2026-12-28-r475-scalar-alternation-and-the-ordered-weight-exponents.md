# R475. Scalar alternation and the ordered weight exponents

28 December 2026. Endpoint. Working proof. We reduce the unrestricted first-norm weight problem of R353–R355, at the level of the exponent, to a single scalar function with prescribed alternating values. The extra cost in the difficult direction is at most a double logarithm, with no change of radius. A second characterization uses the total variation of the values of a bounded scalar function. Neither characterization assumes joint operator contractivity.

## 1. Quantities

Fix \(0<r<1\). In the open unit polydisk on \(k-1\) coordinates, use \(a^j_i=r\) for \(i<j\) and \(a^j_i=-r\) otherwise, \(1\le j\le k\). For \(1\le p<\infty\) let
\[
 \begin{split}
 M_{k,p}&=\inf\{\sup_x\|h(x)\|_{\ell^p}:\ h=(h_1,\ldots,h_k)
                   \text{ holomorphic},\ h_j(a^j)=1\},\\
 A_{k,p}&=\sup_{\|h\|_{\infty,p}\le1}
                  \left(\sum_j |h_j(a^j)|^p\right)^{1/p},\\
 E_k&=\inf\{\|f\|_\infty:\ f\text{ scalar holomorphic},
                                        \ f(a^j)=(-1)^j\},\\
 V_k&=\sup_{\|f\|_\infty\le1}
                       \sum_{j=1}^{k-1}|f(a^{j+1})-f(a^j)|.
 \end{split}
\]
Include the one-point convention \(M_{1,p}=A_{1,p}=E_1=1\). The second quantity is that of [R362](2026-12-27-r362-retaining-many-children-in-the-ordered-interpolation-test.md). There is **no** zero requirement at the other vertices in the first quantity. We prove, with \(L_k=1+\log(1+\log(2k))\),
\[
 \begin{gathered}
 E_k\le r^{-1} M_{k,1},\qquad M_{k,1}\le C_r L_k E_{k+1},\\
 2(k-1)/E_k\le V_k,\qquad V_{k+1}\le C_r L_k A_{k,1}.             \tag{SAE1}
 \end{gathered}
\]
Indeed \(x_0=r,\ x_k=-r\) allow
\(\sum_j(-1)^j h_j(x)(x_{j-1}-x_j)/(2r)\)
as the alternating interpolant, and the lower bound on \(V_k\) follows by normalization. The function \(E_k\) tests scalar data generally. Any list of \(k\) signs is a subsequence of the alternating list of length \(2k\). To realize a subsequence of vertices, each old coordinate on the selected list is a constant \(r,-r\) or a single step, so use the corresponding constant or variable of the smaller polydisk. Thus arbitrary real values in \([-1,1]\) interpolate at cost at most \(E_{2k}\) by convexity, and complex unit values at cost at most \(2E_{2k}\).

## 2. Recovering all differences with a single path

Let \(P\) be a scalar polynomial on \(k\) variables of total degree \(d\ge1\), with sup norm \(H\) on the unit polydisk. On \(k-1\) variables with the same end conventions put
\[
 \Delta_j=x_{j-1}-x_j,\quad y_j(t)=x_j+t\Delta_j,\quad
 B_j(x)=\frac{\Delta_j^2}{2r}\int_0^1 \partial_j P(y(t))\,dt.
\]
At \(x=a^j\) only coordinate \(j\) changes along the segment. Its endpoints are the consecutive vertices \(a^j,a^{j+1}\) of the **larger** input. Thus
\[
 B_j(a^j)=P(a^{j+1})-P(a^j),\qquad
               \sup_x\sum_j |B_j(x)|\le C_r H\log(2+d).          \tag{SAE2}
\]
To verify the norm, for \(y\) in the open polydisk,
\[
 \sum_j(1-|y_j|^2)|\partial_j P(y)|\le H,\qquad
           \sum_j|\partial_j P(y)|\le e_{\rm nat} d H .
\]
For the first compose with the one disk of simultaneous disk automorphisms centered at \(y_j\), rotating its derivatives separately to align all terms, and differentiate at zero. For the second differentiate along a common line with separately chosen phases, using radius \(1/d\) and the bound \((1+1/d)^d H\) on the enlarged polydisk. The latter follows by the exterior maximum principle in the common scalar dilation parameter at total degree \(d\). Now
\[
              1-|y_j(t)|^2\ge t(1-t)|\Delta_j|^2 .
\]
Integrate \(H\min(4 e_{\rm nat} d,1/(t(1-t)))\), giving (SAE2). A single power of \(\Delta_j\) in the integrand would lose this estimate. The second power is free because the nonzero difference at the interpolation point is exactly \(2r\).

Given bounded holomorphic \(f\) on the larger polydisk, replace it by a polynomial \(P\) of total degree \(\le 2d\) with norm at most \(3\|f\|_\infty\), agreeing through degree \(d\), and satisfying
\[
        \sup_{\|x\|_\infty\le r}|f(x)-P(x)|
                       \le \|f\|_\infty r^{d+1}/(1-r).
\]
Use twice the Fejér mean of length \(2d\) minus that of length \(d\) in the common rotation of all coordinates (length \(n\) has multiplier \((1-|j|/n)_+\)). Each homogeneous term has unit-polydisk norm \(\le\|f\|_\infty\); the remaining multiplier discrepancies are in \([0,1]\). This argument works without any boundary continuity of \(f\) by evaluating at interior inputs.

For \(E_{k+1}\) take \(\|f\|_\infty\le 2E_{k+1}\le 2(k+1)/r\) by the elementary first estimate. Choose \(d\le C_r\log(2k)\) making the last error \(\le1/4\). Each \(B_j(a^j)\) then has modulus at least \(3/2\); divide each \(B_j\) by its own value. This gives the upper estimate on \(M_{k,1}\) in (SAE1). For \(V_{k+1}\) choose \(\|f\|_\infty\le1\) and \(d\le C_r\log(2k)\) giving error at most \(1/(2k)\). Sum the differences by (SAE2) and the definition of \(A_{k,1}\), adding at most one, absorbed since \(A_{k,1}\ge1\). This proves (SAE1).

## 3. Existence and relations of the exponents

For each fixed \(p,r\) define
\[
     \beta_p(r)=\inf_{N\ge2}\frac{\log M_{N,p}}{\log N}.
\]
We have
\[
 \begin{split}
     \lim_{k\to\infty}\log_k M_{k,p}&=\beta_p(r),&
     \lim_{k\to\infty}\log_k A_{k,p}&=1/p-\beta_p(r),\\
     \lim_{k\to\infty}\log_k E_k&=\beta_1(r),&
     \lim_{k\to\infty}\log_k V_k&=1-\beta_1(r).                  \tag{SAE3}
 \end{split}
\]
First \(M_{k,p}\) is nondecreasing by restricting to ordered subsequences as in §1. Also \(M_{kl,p}\le M_{k,p}M_{l,p}\). Use the \(k-1\) interblock cuts for the first system, and in each of the \(k\) blocks the \(l-1\) interior cuts for its own system. Multiply each parent weight by its child weights, obtaining the required values and the product norm bound. Pad \(k\) to \(N^{\lceil\log_N k\rceil}\) for any fixed \(N\) to get the first limit.

The lower bound \(A_{k,p}\ge k^{1/p}/M_{k,p}\) is immediate. For the upper bound sort the diagonal moduli of any unit system in decreasing order. The \(j\)-th is at most \(1/M_{j,p}\), by restricting to these \(j\) indices in their original order and normalizing. Hence
\[
      A_{k,p}^p\le\sum_{j\le k}j^{-p\beta_p(r)}
                    \le (1+\log k) k^{1-p\beta_p(r)}
\]
since \(0\le p\beta_p(r)\le1\). This proves the second limit. The last two follow from (SAE1), including the one-index shifts.

For an integer \(l\ge1\), taking \(l\)-th powers of the weights gives
\[
 M_{k,p}\le M_{k,lp}^{\,l},\qquad A_{k,lp}^{\,l}\le A_{k,p}.
                                                                    \tag{SAE4}
\]
For general finite-dimensional outputs in the second estimate first take individual scalar norming functionals at the vertices. For example (MCR1) of R362 at \(p=1\) yields
\[
  \limsup_{r\downarrow0}\frac{1/2-\beta_2(r)}r
                      \le \frac{\pi}{4G}\quad (G\text{ Catalan's constant}).
\]
This improves the direct separate estimate \(\pi/(2\sqrt2 G)\) from the retained-child proof. It still exceeds \(2/\pi\) furnished in the other direction by the exponential weights. More generally the bound is \(\pi/(2lG)\) for \(1/l-\beta_l(r)\) divided by \(r\) for each positive integer \(l\).

## 4. What these exponents transfer to the parent

Put \(r(S)=(1/S)/(1+\sqrt{1-1/S^2})\) for \(S>1\). On the disk \(|x|<S\), the map
\[
       x\longmapsto \frac{x/S-r(S)}{1-r(S)x/S}
\]
takes 0 to \(-r(S)\) and 1 to \(r(S)\). For \(s=S_z(m,\delta)\ge1\) set
\[
             \beta_p^+=\inf_{S>s}\beta_p(r(S)).
\]
The infimum is the right limit by monotonicity under common dilation. For \(s=1\) the upper bound of [R353 (EOC5)](2026-12-27-r353-exponential-weights-at-many-ordered-cuts.md) gives \(\beta_p^+=0\). In general it gives \(\beta_p^+\le(1-2\arcsin(1/s)/\pi)/p\). For \(s>1\) the positivity from R349 (OM1) for \(p=2\) and Hölder for \(p=1\) at the level of \(M_{k,p}\) give \(\beta_1^+\ge\beta_2^+>0\) (use a smaller fixed input radius in the three-circles argument when necessary).

In (EOC1) one can take every \(\gamma>\beta_1^+\), and in (EOC2) every \(\gamma>1/2+\beta_2^+\). Indeed fix \(S>s\) close enough, \(s<S_0<S\), then a fixed arity \(N\) and weights in §1 with \(M_{N,p}\) up to slack smaller than the desired power of \(N\). Use the disk change above on the internal cuts of an \(N\)-way split. In (EOC6) only their values on the ordered vertices and bounded divided differences on \(|x|\le S_0\) are needed. The absent endpoint variables cause no difficulty. For \(d_j=p_{j-1}-p_j\), every factor \(1-p_i\) with \(i<j\) or \(p_i\) with \(i\ge j\), times \(d_j\), is a difference of two ordered products. Use the common-parent lifts in R353. All divided differences have fixed cost by interior Cauchy estimates. The recursion (EOC7) uses the first-norm bound on each split for \(p=1\), and for \(p=2\) uses at most \(\sqrt N\) times its second-norm bound for the first norm. Take a strict slack so the geometric growth factor exceeds one. The doubling chain and the band estimates of R353 §4 then give the two claims, with the final \(\log(2k)\) absorbed in the slack for the bands. The coefficient of the delayed power can still be required \(\le s+\epsilon\) for each fixed \(\epsilon>0\).

Thus improving the analytic first-norm exponent reduces to scalar alternation. A limitation is that even the ideal value \(\beta_2^+=0\) in this recursion leaves the exponent \(1/2\), without the strict coefficient needed on the mixed test. Neither (SAE1) nor the abstract lower estimates constrain other choices of delayed masks for actual parents. The next scalar test is to estimate \(V_k\) by the increment structure along the single ordered path, allowing unrestricted interaction between the two sides of every cut.
