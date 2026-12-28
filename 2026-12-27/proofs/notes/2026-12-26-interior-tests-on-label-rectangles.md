# Interior tests on label rectangles

26 December 2026. Conditional in the setting of
[Two stopped coordinates](2026-12-26-two-stopped-coordinates.md).
Take fixed deterministic finite partitions into intervals
of \([0,1]\) in the two labels. Write \(I=(u_-,u_+]\),
\(J=(v_-,v_+]\), ignoring the null endpoints at zero,
and \(D=\{U\in I,\ V\in J\}\).
On each path let \(a,b\) be the first-disk hits of
\(u_-,u_+\), and \(d,c\) the second-disk hits of
\(v_-,v_+\). Use the initial point for zero and the
exit point for one. All expectations use the joint
paths and exits of (TSC1). We write \(\mathcal F_{a,d}\)
for the two earlier histories, and use the same convention
for the other pairs. The laws can change along the tests.

## 1. Moving four evaluations

For **every** bidisk algebra function \(g\) with uniform
norm at most one chosen measurably from \(\mathcal F_{a,d}\),
\[
 \begin{split}
  \mathbb E\,\mathbf1_D g(\zeta,\omega)
   &=\mathbb E\,\mathbf1_D g(b,\omega)+o(1)\\
   &=\mathbb E\,\mathbf1_D g(\zeta,c)+o(1)\\
   &=\mathbb E\,\mathbf1_D g(b,c)+o(1).
 \end{split}                                                     \tag{ITR1}
\]
Errors are uniform for these choices. In particular for
all algebra columns \(G\) of bounded uniform norm with
the same allowed dependence,
\[
       \boxed{\qquad\mathbb E\,\mathbf1_D F(b,c)G(b,c)=o(1).\qquad}
                                                                   \tag{ITR2}
\]
The two one-coordinate evaluations in (ITR1) have the
same conclusion. These are unnormalized statements for
the original row evaluated on the original bidisk.

Indeed for the pair \((b,d)\) use the second line of
(TSC2) on the box with the test
\((g(z,w)-g(b,w))/D_z\) of norm at most two. This gives
the first equality and even permits dependence on
\(\mathcal F_{b,d}\) in this equality alone. Apply the
third line at \((a,c)\) for the corresponding comparison
with \(g(\zeta,c)\). At \((b,c)\) the last line allows
the mixed difference divided by \(D_zD_w\), of norm
at most four, so the last assertion follows by subtraction.
Whenever an upper point is terminal the corresponding
single or mixed difference is identically zero. At a
lower level zero the restriction that the label be
strictly above the beginning profile removes only
\(o(1)\) probability by \(x(0),y(0)\to0\) and uniform
marginal labels. The first line of (TSC2) at \((a,d)\)
gives (ITR2) upon using (ITR1) for \(FG\). Multiplication
by arbitrary phases from the two earlier histories is
allowed, so these differences and the last pairing are
also small in first norm after conditional expectation
on the two earlier histories.

An additional identity holds if \(b',c'\) are later
grid hits than \(b,c\). For \(g\) of norm one now allowed
to depend on \(\mathcal F_{b,c}\), one has
\[
  \mathbb E\mathbf1_D
   \{g(b',c')-g(b,c')-g(b',c)+g(b,c)\}=o(1).                    \tag{ITR3}
\]
Use the mixed difference identity on the four upper
pairs. Terms with terminal coordinates cancel. This is
a conditional statement about mixed increments only.

## 2. Lower bounds at the crossing

Let \(K_0\) be a common disk inverse bound with slack for
the given \(m,\delta\). Then
\[
 \begin{split}
   \mathbb E\mathbf1_D |F(b,c)-F(a,c)|^2
                           &\ge K_0^{-2}\Pr(D)-o(1),\\
   \mathbb E\mathbf1_D |F(b,c)-F(b,d)|^2
                           &\ge K_0^{-2}\Pr(D)-o(1).             \tag{ITR4}
 \end{split}
\]
For the first take \(G=p_a(w)\) a disk inverse on
\(z=a\). By (ITR2),
\[
  \mathbb E\mathbf1_D
       |(F(a,c)-F(b,c))p_a(c)|^2
       =\Pr(D)+\mathbb E\mathbf1_D|F(b,c)p_a(c)|^2+o(1).
\]
The other direction follows identically. Borel choices
of the disk columns are possible by local correction
and compactness for the individual parent. In particular
the sum over all boxes in any fixed grid has lower bound
\(K_0^{-2}-o(1)\) for **each** of the two squared changes.

There is a corresponding uniform-norm saturation test.
Use a filter \(Q=FH\) at the earlier product of slices,
with \(Q(a,w)=Q(z,d)=1\) and range uniformly within
\(\gamma>0\) of the real segment \([0,1]\), at column
cost depending only on \(\gamma,m,\delta\). This follows
by the product of the two one-slice residuals
\(Q=1-(1-Q_a)(1-R_d)\) using (16) of Moving fibers
at sufficiently small tolerance. Then
\[
            \mathbb E\mathbf1_D |Q(b,c)|^2
                             \le C\gamma\Pr(D)+o_\gamma(1).     \tag{ITR5}
\]
Use \(|Q|^2\le\Re Q+C\gamma\) for \(0<\gamma<1\) and (ITR2).
The filter may be chosen with \(\gamma\downarrow0\)
slowly, using the uniform bound for **unit** columns.
The same holds at the three other evaluation pairs in
(ITR1). Neither (ITR4) nor (ITR5) asserts that the two
individual changes in (ITR4) are large on the very same
subevent.

## 3. Restarting independently after both hits

On each sample choose its own box \(D\) and upper pair
\(b,c\) as above. Conditional on these data and the entire
original sample, draw a fresh pair \((\hat\zeta,\hat\omega)\)
independently with laws \(P_b\,dm,P_c\,dm\) respectively,
interpreting a boundary center as a point mass. Write
\(\sigma\) for the law of this pair. Then **exactly**
both marginals are Haar. The law of the first history
through the selected upper hit is the mixture of its
individual stopped laws with weights \(|I|\) because
\(U\) is uniform given the whole first path. The latter
fact follows by sampling histories given exits. Each
such stopped law followed by its Poisson kernel gives
Haar. The second coordinate uses \(V\) in the same way.
No independence between the histories was required.

Uniformly over scalar unit algebra functions,
\[
       \boxed{\quad
       \sup_{\|g\|_\infty\le1}
           \left|\int g\,d(\sigma-\mu)\right|=o(1),\qquad
       \sup_{\|G\|_\infty\le1}\left|\int FG\,d\sigma\right|=o(1).
                 \quad}                                         \tag{ITR6}
\]
Indeed take a product Poisson integral at each upper
pair and sum (ITR1) over the fixed boxes, then use (19).
More precisely the comparison holds box by box including
the stated choices of \(g\) measurable in the earlier
histories. Also for any sequence \(g\) of unit algebra
functions with \(\|\Im g\|_\infty=o(1)\),
\[
  \mathbb E|g(\hat\zeta,\hat\omega)-g(\zeta,\omega)|^2=o(1).
                                                                   \tag{ITR7}
\]
Use (TSC3) to compare the original value to \(g(b,c)\)
on the corresponding box. For terminal coordinates
use the single-coordinate comparison. To compare the
fresh value to \(g(b,c)\), the complex square of their
difference has mean zero conditionally by product
Poisson evaluation. Its absolute square thus has mean
at most \(8\|\Im g\|_\infty^2\). This gives (ITR7),
in particular for the two label realizations after
rescaling by a fixed constant.

For equal partitions the number of parts may tend to
infinity on a sufficiently slow diagonal, by first
establishing the separate uniform comparisons at each
fixed grid. The two coordinates may subsequently be
continued by independent Brownian motions at the selected
upper hits. Marginally the full paths have the ordinary
Brownian law, since their selected partition indices
are independent of their own original paths. This
construction does not imply small variation between the
two joint physical laws. Nor does (ITR6) directly give
a joint second-norm test on the new law.
