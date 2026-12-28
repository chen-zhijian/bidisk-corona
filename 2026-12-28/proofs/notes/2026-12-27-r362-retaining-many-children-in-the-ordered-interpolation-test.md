# R362. Retaining many children in the ordered interpolation test

27 December 2026, endpoint. Working proof. We sharpen the unrestricted small-radius obstruction of [R349 (OM1)](2026-12-27-r349-a-power-loss-for-analytic-filters-of-fixed-delayed-masks.md) and [R354 (TSR3)](2026-12-27-r354-a-sharp-power-under-two-variable-restrictions-of-the-ordered-weights.md). At an active node the first Taylor coefficient can be recovered while keeping a random half of the children. The estimate is for arbitrary holomorphic weights. It still leaves a gap to the product exponent.

## 1. Problem and quantitative bound

Let \(k\ge2,\ 1\le p<\infty\), \(s_i^j=1\) for \(i<j\), \(s_i^j=-1\) otherwise, \(1\le i<k,\ 1\le j\le k\). Let \(f_j\) be holomorphic on the unit polydisk of dimension \(k-1\), with values in finite dimensional normed spaces and \(\sup_x(\sum_j\|f_j(x)\|^p)^{1/p}\le1\). Write \(A_{k,p}(r)\) for the supremum of
\[
                     \left(\sum_j\|f_j(r s^j)\|^p\right)^{1/p}
                         \quad(0<r<1).
\]
Only scalar functions are needed in the supremum by norming the individual outputs at the displayed inputs. Let \(G=\sum_{l\ge0}(-1)^l/(2l+1)^2\) be Catalan's constant. We obtain
\[
 \boxed{\quad \limsup_{r\downarrow0}\frac1r
        \limsup_{k\to\infty}\frac{\log A_{k,p}(r)}{\log k}
                 \ \le\ C_p=\frac{\pi}{2G}\,2^{1/p-1} .\quad}     \tag{MCR1}
\]
Thus the interpolation norm for values \(f_j(r s^j)=1\) is at least \(k^{1/p-(C_p+o(1))r}\) in this order of limits. For \(p=1,2\) the constants are approximately \(1.715\) and \(1.213\), respectively. The attainable product construction [R353 (EOC5)](2026-12-27-r353-exponential-weights-at-many-ordered-cuts.md) shows that the left side of (MCR1) is at least \(4/(\pi p)\), by the disk change in R354. This leaves both unrestricted problems open.

More precisely, for every integer \(b\ge2\), \(m_0=\lceil\log_b k\rceil\), there is an absolute constant \(C\) such that
\[
          A_{k,p}(r)
        \le \left(1+(C_p\log b+C)r+
                           b^{1/p}\frac{r^2}{1-r}\right)^{m_0}.    \tag{MCR2}
\]
The estimate on a fixed small circle also transfers to larger radii by three circles as in R349. Namely if its asymptotic exponent there at \(r_0\) is at most \(a_0<1/p\), the interpolation cost at \(r_0<r<1\) has lower exponent at least \((1/p-a_0)\log(r)/\log(r_0)\).

## 2. Angular splitting at one node

Number \(b\) children by \(j=1,\ldots,b\) and assign positions \(c=1,3/2,2,5/2,\ldots,b\) to their interiors and to the cuts in between. Set \(\operatorname{sgn}0=0\). We need a representation
\[
                 \operatorname{sgn}(j-c)
                         = {\mathbb E}[a_j g_c] .                \tag{MCR3}
\]
Here a random subset \(R\) of children is retained, \(\Pr(j\in R)=1/2\) for each child, \(|g_c|\le1\), \(g_j=0\) at retained children, and \(a_j=0\) at discarded children. We will have
\[
                     |a_j|\le \frac{\pi}{2G}\log b+C .           \tag{MCR4}
\]
The roles of the half-integers are just those of separate scalar coordinates, with no retention rule imposed.

On the circle let \(f\) equal one on the arc of radius \(\pi/4\) about zero, minus one on its opposite arc, and zero elsewhere. Write \(g(t)=-f(t-\pi/2)\). Use normalized Haar measure. Then
\[
        K(u)=\int f(t+u)g(t)\,dm(t)
         =\frac4{\pi^2}\sum_{l\ge0}\frac{(-1)^l}{(2l+1)^2}
                                              \sin((2l+1)u).
\]
Indeed the nonzero Fourier coefficients of \(f\) at odd \(n\) are \(2\sin(n\pi/4)/(\pi n)\), and the translate gives the stated sine coefficients. Equivalently \(K\) is odd, \(K(u)=u/\pi\) on \([0,\pi/2]\) and \(K(u)=(\pi-u)/\pi\) on \([\pi/2,\pi]\), by arc overlap. Its primitive is bounded, and
\[
                     I=\int_0^\infty K(u)\frac{du}{u}
                          =\frac{2G}{\pi}.
\]
For example integrate the sine series first on truncated intervals and use the uniform bound on all truncated integrals of \(\sin t/t\) and absolute summability of the coefficients. The integral on the positive ray is \(\pi/2\) for each positive frequency, by inserting \(e^{-\epsilon t}\), integrating the frequency derivative to obtain an arctangent, and taking the limit using the uniform tail estimate by integration by parts.

Choose \(\omega\) with probability \(d\omega/(\omega\log b)\) on \([1/b,1]\) and \(\theta\) uniform and independent. Retain exactly the \(j\) with \(f(\theta+\omega j)\ne0\), use \(g_c=g(\theta+\omega c)\), and \(a_j=(\log b) f(\theta+\omega j)/I\). Endpoint null sets are immaterial. The resulting expectation is
\[
                 I^{-1}\int_{1/b}^1 K((j-c)\omega)
                                            \frac{d\omega}{\omega}.
\]
To obtain the sign, restore both tails. The lower tail equals \((j-c)/(b\pi I)\) since \(|j-c|\le b\). This is a sum of two bounded separated factors times absolute constants. The upper tail has the form \(h_{2(j-c)}\) with \(h_0=0,\ |h_l|\le C/|l|\) for \(0<|l|\le 2b\) by the bounded primitive. Set all other coefficients to zero. The Fourier polynomial with these coefficients has first norm bounded absolutely by Parseval and Cauchy–Schwarz. Integrating it against \(e^{-2\mathrm i(j-c)t}\) represents the upper tail by an integral of products of bounded factors with bounded total variation. Hence the total remainder has a representation by \(C'\mathbb E[u_j v_c]\), \(|u_j|,|v_c|\le1\), with \(C'\) absolute. Only off-diagonal entries are needed.

For this remainder independently retain each child with probability \(1/2\), set \(a_j=4C'u_j\) on the retained children and zero otherwise. Use \(g_c=v_c\) at discarded children, zero at retained children and \(v_c/2\) at half-integers. This restores all off-diagonal entries, while the diagonal is zero as required. Mix this rule with the angular rule with probabilities proportional to \(4C'\) and \((\log b)/I\), dividing the respective \(a_j\)'s by their probabilities. This proves (MCR3)–(MCR4).

## 3. Coefficients with several active depths

Pad to \(b^{m_0}\) leaves with zero components and unused coordinates, and use the ordered complete \(b\)-ary tree. For leaf \(j\), at each node on its path take all splits between children and all coordinates inside children away from the path. This partitions the input coordinates into \(m_0\) blocks. On a block at depth \(l\), the sign in \(s^j\) is \(\operatorname{sgn}(j'-c)\) with \(j'\) the child on the path and \(c\) the interior or split position of the coordinate. Substitute this sign times \(v_l\). Write \(c_{j,\nu}\) for the resulting Taylor coefficients of component \(j\) for \(\nu\in\mathbb N_0^{m_0}\).

We claim
\[
 \left(\sum_j\|c_{j,\nu}\|^p\right)^{1/p}
        \le (C_p\log b+C)^{n_1} b^{n_2/p},                       \tag{MCR5}
\]
where \(n_1=\#\{l:\nu_l=1\}\), \(n_2=\#\{l:\nu_l\ge2\}\). Independently at each visited node use the following rule, visiting only retained children.

* At an inactive depth keep all children and give its intervening splits the value zero.
* For degree one use (MCR3). Assign to the intervening splits and all coordinates inside discarded children the values \(g_c v\) using one separate disk variable \(v\) at this node.
* For degree at least two retain one child uniformly, assigning to the same types of coordinates their signs for this retained child times one separate disk variable. Use \(a_{j'}=b\) on that child and zero otherwise.

All assignments are disjoint. For any fixed realization of the choices, each surviving leaf \(j\) gives a coefficient \(d_j\) of \(f_j\) in the substituted map, using exactly the path degrees and zero on all other variables. Put \(d_j=0\) for a discarded leaf. Then \(\sum_j\|d_j\|^p\le1\), by the coefficient integral on common polytori, Jensen, and increasing radii to one. In identifying this coefficient one sets off-path variables to zero. In particular every other retained child at a degree-one node gives zeros on its interior in this extraction, as required by the rule \(g_c=0\) there. At inactive nodes this also gives zero on the interiors of off-path children.

Multiply \(d_j\) by the product of the \(a_{j'}\)'s along the active nodes of its path and take expectations. The result is \(c_{j,\nu}\). Indeed the coefficient at every degree-one depth depends linearly on the input direction of that block, so averaging the weighted direction recovers the sign by (MCR3). At higher degrees the retained child is the desired one with probability \(1/b\) and then its whole block has the correct signs. Independence along the path justifies the successive integrations, or one may expand in the finitely many monomials of this total degree. Use zero for a nonsurviving path.

The survival probability is \(2^{-n_1} b^{-n_2}\). By Hölder on that event, the norm of the expectation for \(j\) is at most
\[
 (2^{-n_1}b^{-n_2})^{1-1/p}
             ((\log b)/I+C)^{n_1} b^{n_2}
                       \left(\mathbb E\|d_j\|^p\right)^{1/p}.
\]
Sum the \(p\)-th powers and take the root. This proves (MCR5). The distinction between the exponent one and larger degrees is necessary for this use of an averaged direction.

Evaluate at \(v_l=r\) for all depths and sum (MCR5) by the triangle inequality. The resulting product gives (MCR2). For fixed \(b\), first take the upper limit in \(k\), then divide by \(r\) and take the upper limit as \(r\downarrow0\). This gives \(C_p+C/\log b\), so increasing \(b\) proves (MCR1).

For clarity, the previous first-order bound from (TSR3) was \(2^{1/p}/\log 2\). The present improvement uses only linear directions on the active blocks. For general radius the \(b^{1/p}\) cost paid at every higher-degree block prevents passage to arbitrarily large arity in (MCR2). A next test is the analogous decomposition of the symmetric tensor powers of the sign vectors under the same rule of vanishing inputs at retained children. No lower bound for optimal division of a gapped parent follows from these independent-input estimates.
