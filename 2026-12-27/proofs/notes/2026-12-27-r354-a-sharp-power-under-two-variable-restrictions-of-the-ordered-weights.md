# R354. A sharp power under two-variable restrictions of the ordered weights

27 December 2026, endpoint. Working proof. The power of [R353 (EOC5)](2026-12-27-r353-exponential-weights-at-many-ordered-cuts.md) is sharp when each weight, restricted to **two repeated values at its own cut**, is a product of two one-variable functions. Arbitrary interactions among variables on either side are allowed. The same sharp exponent holds with an additional rational factor of average degree \(o(\log k)\) in the two repeated values, even if that factor vanishes identically on the diagonal. More generally there is an obstruction involving the growth of a holomorphic factor, allowing zeros. We give a necessary condition on almost all the weights for any strict improvement in exponent. This does not prove sharpness for unrestricted holomorphic weights.

## 1. Problem and bounds

Write \(\mathbb D\) for the open unit disk. Take \(k\ge2,\ 0<r<1,\ 1\le p<\infty\), and a holomorphic vector \(f=(f_j)_{j=1}^k\) on \(\mathbb D^{k-1}\) with
\[
 s_i^j=\begin{cases}1&i<j,\\-1&i\ge j,\end{cases}
 \qquad f_j(r s^j)=1,\qquad
 M=\sup_x\left(\sum_j |f_j(x)|^p\right)^{1/p}<\infty .
\]
Let
\[
 \alpha(t)=\frac4\pi\arctan t,\qquad b=1-\alpha(r),\qquad
 g_j(u,v)=f_j(\underbrace{u,\ldots,u}_{j-1},
                       \underbrace{v,\ldots,v}_{k-j}).
\]
Only the \(g_j\) enter the additional hypotheses. Suppose that
\[
                g_j(u,v)=A_j(u) B_j(v) P_j(u,v) Q_j(u,v) ,        \tag{TSR1}
\]
where all factors are holomorphic on their open disk or bidisk, nonzero at the designated input \((r,-r)\), and
* \(P_j\) is a ratio of two polynomials with denominator zero-free in the bidisk. Write \(d_j\) for the sum of their degrees in the two variables, counting degrees separately for each polynomial and variable.
* \(Q_j\) is bounded. Write \(e_j=\log(\|Q_j\|_\infty/|Q_j(r,-r)|)\).

All other values may be zero. Absent factors are taken equal to one. Put \(d=k^{-1}\sum d_j,\ e=k^{-1}\sum e_j\). Every vector admits (TSR1) by taking \(Q_j=g_j\), but this need not give small \(e\). Then
\[
 \begin{split}
 d=e=0&\quad\Longrightarrow\quad M\ge k^{b/p},\\
 d+e=o(\log k)&\quad\Longrightarrow\quad M\ge k^{b/p-o(1)} .
 \end{split}                                                     \tag{TSR2}
\]
When \(e=0\) and \(d\) is bounded, the second conclusion has a loss at most a power of \(\log k\), made explicit below.

These bounds extend the product case of [R355 §1](2026-12-27-r355-sharp-exponents-for-products-and-hilbert-space-cuts.md). For example a weight can be a product of arbitrary holomorphic functions of the entire prefix and the entire suffix, times a polynomial in all the variables, plus any holomorphic term vanishing on the two-value restriction. If the polynomial has total degree \(D_j\), it contributes at most \(2D_j\) to \(d_j\). Even a nonzero polynomial of unrestricted degree that becomes constant under the restriction has zero degree cost there.

For comparison, \(M\le C_{p,r,\epsilon} k^{b/p+\epsilon}\) is attainable for each \(\epsilon>0\) already with \(P_j=Q_j=1\). Indeed apply R353 (EOC3) to the real parts of the coordinate functions \((4/\pi)\arctan x_i\), extending by constant endpoint values \(\alpha(r)\) and \(-\alpha(r)\) at indices \(0,k\) and beyond. Exponentiate the analytic sum as in (EOC4), subtracting \(2\alpha(r)\sum_{\ell=1}^k1/\ell\) before multiplying by \(\lambda<1/(2p)\). At the designated vertex the exponent is zero. Taking \(\lambda\) sufficiently close to \(1/(2p)\) proves the assertion. The model with coordinates \(0,1\) on disks of radius \(S>1\) is equivalent by the common disk change
\[
         x\longmapsto \frac{x/S-r}{1-r x/S},\qquad
         \frac{2r}{1+r^2}=\frac1S .
\]
It takes the coordinates to \(-r,r\), and \(\alpha(r)=2\arcsin(1/S)/\pi\). One-variable factors and suprema are preserved. A rational degree bound is preserved up to an absolute factor by clearing the two linear denominators.

## 2. Evaluation near a common input

We use the random restriction argument of [R349 (OM2)](2026-12-27-r349-a-power-loss-for-analytic-filters-of-fixed-delayed-masks.md), now for all \(p\). For \(0<a<1\) and \(m_0=\lceil\log_2 k\rceil\),
\[
   \left(\sum_j |f_j(a s^j)|^p\right)^{1/p}
         \le M\left(1+\frac{2^{1/p}a}{1-a}\right)^{m_0}.          \tag{TSR3}
\]
The interpolation conditions are unnecessary in (TSR3). Pad the vector with zeros and add unused input variables up to \(2^{m_0}\) leaves. For each leaf \(j\) in the balanced tree, decompose the split indices along its path. At a node take the split of the node and all the splits in the child away from \(j\). On these indices \(s^j\) has one sign. Use as inputs on this set that sign times \(v_l\), where \(l\) is the depth of the choice, starting from \(1\) at the root. Write \(c_{j,\nu}\) for the coefficients in the expansion of this restricted \(f_j\) in \(v\).

For a fixed multiindex \(\nu\) with support \(S\), retain both children except at depths in \(S\), where each visited node keeps one uniformly random child. Use an independent disk variable at **each** one-child node, signed for its retained side and assigned to its split and all splits of the discarded side. All these assignments are disjoint. Fill the other coordinates with zeros. For every surviving leaf, setting all variables off its path to zero recovers its own restriction with the inactive \(v_l\)'s zero. Thus \(c_{j,\nu}\) is one coefficient for this component in the joint substitution. Integrate over common polytori of radius increasing to one. The absolute \(p\)-th power of a coefficient times the corresponding radial weight is bounded by the mean of the \(p\)-th power of the component by Jensen. Summing over surviving leaves gives a bound \(M^p\) in the limit. Survival probability is \(2^{-|S|}\), so
\[
                  \sum_j |c_{j,\nu}|^p\le 2^{|S|} M^p.
\]
Sum the norm bounds times \(a^{|\nu|}\) over all multiindices to obtain (TSR3).

Consequently if \(|T|=R<1,\ |u-T|,|v-T|\le h\) and \(0<h<(1-R)/3\), put \(a=h/(1-R-h)\). Then
\[
 \left(\sum_j |g_j(u,v)|^p\right)^{1/p}\le M\exp J,\qquad
 J=m_0\log\left(1+\frac{2^{1/p}a}{1-a}\right).                   \tag{TSR4}
\]
Indeed precompose every coordinate with \(x\mapsto(u+v)/2+(u-v)x/(2a)\), of disk norm at most \(R+h+h/a=1\). It takes \(a,-a\) to \(u,v\). Constant maps here have value in the open disk.

## 3. A coupling with two perturbed values

Fix \(r<R<1\). On the circle of radius \(R\), the harmonic measures at \(r,-r\) have densities \(P_{r/R},P_{-r/R}\) in angular variables with normalized Haar. Their pointwise minimum has integral
\[
                      b_R=1-\alpha(r/R).
\]
Indeed the first density is larger on the right semicircle, where its mass is \(1/2+(2/\pi)\arctan(r/R)\) by the substitution \(\tan(\theta/2)\). The other density has complementary mass there. Couple \(U,V\) with these marginals by drawing the common value \(T\) from the normalized minimum with probability \(b_R\). With the remaining probability take independent draws from the normalized remainders. Add **independent** perturbations to \(U,V\), each uniform in area on the disk about zero of radius \(h\), where \(0<h<(1-R)/3\). Call the results \(u,v\).

In the common case (TSR4) and concavity of the logarithm give
\[
     \frac1k\sum_j\log |g_j(u,v)|
            \le\log M+J-\frac1p\log k .
\]
In the other case bound each logarithm by \(\log M\). Thus
\[
    \frac1k\sum_j\mathbb E\log |g_j(u,v)|
        \le \log M-b_R\left(\frac{\log k}{p}-J\right).           \tag{TSR5}
\]
We do not use this coupling as a representing law for mixed holomorphic functions.

For the \(A_j,B_j\) in (TSR1), their logarithms in modulus have expectations at least the logarithms at \(r,-r\), respectively, by the area submean inequality followed by the one-variable Poisson inequality. A regularization \(\log(|A_j|+\epsilon)\) and decreasing limit, and likewise for \(B_j\), gives the same conclusion. The logarithms have finite upper bounds on the compact sets used here.

Here is a bound on the cost of \(P_j\), uniform in \(U,V\). For a complex number \(\xi\), the disk average of \(\log|u-\xi|\) at fixed \(U\) is at least
\[
                \log\max(h,|U-\xi|)-1/2 .
\]
In fact the angular average at radius \(s\) is \(\log\max(s,|U-\xi|)\), and the radial density is \(2s/h^2\). Also
\[
             |r-\xi|\le (1+2/h)\max(h,|U-\xi|).
\]
For a one-variable polynomial of degree at most \(d_0\) we therefore lose at most \(d_0(\log(1+2/h)+1/2)\) in comparing the mean logarithm with its value at \(r\), by factoring into roots. Apply this first in \(u\) and then in \(v\) at \(-r\) to the numerator, using independence conditional on \(U,V\). Identically zero slices or zero evaluations at the intermediate step occur at most for finitely many values of \(v\), since the final evaluation is nonzero. For a denominator slice all roots lie outside the open disk, so
\[
                   |u-\xi|\le |r-\xi|(1+2/(1-r))
\]
and similarly for the other variable. Applying this upper bound in both variables and subtracting gives
\[
   \mathbb E\log|P_j(u,v)|\ge
      \log|P_j(r,-r)|-d_j\log(C_r/h),                             \tag{TSR6}
\]
for example with \(C_r=10/(1-r)\).

For \(Q_j\), the nonnegative function
\[
              W(u,v)=\log(\|Q_j\|_\infty/|Q_j(u,v)|)
\]
is separately superharmonic, allowing infinite values at zeros. Its integral against normalized bidisk area is at most \(C'_r e_j\), with \(C'_r=((1+r)/(1-r))^4\). Indeed move the origin to \((r,-r)\) by disk automorphisms in the two coordinates and use the two area mean inequalities there. On changing variables back, each inverse derivative has modulus at least \((1-r)/(1+r)\). The argument also follows by first using the nonnegative regularization with numerator and denominator both increased by \(\epsilon\) and letting \(\epsilon\downarrow0\). The product of the two perturbation densities with respect to normalized area is at most \(h^{-4}\). We obtain
\[
       \mathbb E\log|Q_j(u,v)|\ge
                 \log|Q_j(r,-r)|-C'_r h^{-4}e_j .                \tag{TSR7}
\]
No lower bound on the factor away from the designated point is needed.

Combining the four estimates with \(g_j(r,-r)=1\) and (TSR5) proves the quantitative inequality
\[
  \boxed{\quad
    \log M\ \ge\
      b_R\left(\frac{\log k}{p}-J\right)
                   -d\log(C_r/h)-C'_r h^{-4}e .\quad}            \tag{TSR8}
\]
For \(d=e=0\), let \(h\downarrow0\) and then \(R\uparrow1\) with \(k\) fixed. For \(d+e=o(\log k)\), first divide by \(\log k\) and take the lower limit at fixed \(R,h\), then take the same limits. Indeed \(m_0/\log k\to1/\log 2\) and \(a\to0\) in the \(h\)-limit. This proves (TSR2).

If \(e=0\), take \(1-R=1/\log k\) and \(h=(\log k)^{-2}\) for sufficiently large \(k\) depending on \(r\). Then \(J=O_p(1)\) and \(|b_R-b|=O_r(1/\log k)\). Consequently
\[
            M\ge c_{p,r}\, k^{b/p}
                       \big(C_r(\log k)^2\big)^{-d}.             \tag{TSR9}
\]
For growing \(d=o(\log k)\), the limiting argument in (TSR8) can give a better exponent than this particular choice.

## 4. A necessary condition for unrestricted improvements

Fix \(0<\epsilon<b/p\). Suppose
\[
                         M\le k^{b/p-\epsilon}.                  \tag{TSR10}
\]
There are constants \(c,\rho>0\) and \(k_0\) depending only on \(r,p,\epsilon\), with the following consequence for every \(k\ge k_0\). Take any interval \(I=[l,m]\) of leaf indices. Freeze the coordinates \(i<l\) at \(r\) and those \(i\ge m\) at \(-r\). Form the two-value restrictions of the remaining coordinates as before, one for each \(j\in I\). Then at most \(k^{1-\rho}\) indices of \(I\) admit **any** factorization (TSR1) of this restricted function with
\[
                              d_j+e_j\le c\log k .               \tag{TSR11}
\]
In particular an improvement in the power requires large interactions at almost all cuts on the full list. The local assertion applies with the same constants to every interval, and is informative when the interval is longer than the allowed exception count.

To see this, fix \(R,h\) so that
\[
     (b-b_R)/p<\epsilon/5,\qquad
     J<(\epsilon/5)\log k
\]
for all sufficiently large \(k\), choosing \(R\) first and using the formula (TSR4). Next choose \(\rho/p<\epsilon/5\) and \(c>0\) so \(c(\log(C_r/h)+C'_r h^{-4})<\epsilon/5\). If more than \(k^{1-\rho}\) labels in the interval meet (TSR11), apply the proof of (TSR8) to just that set, of size \(q\). The right side has \(\log q\) in place of \(\log k\) in the first term and averages \(d,e\) over that set. The local version of (TSR4) still has the stated upper bound for \(J\) because the remaining input vector is shorter and we may retain all coordinates of the interval for that estimate. Its norm is bounded by \(M\) by the common freezing. We get
\[
                 \log M > (b/p-4\epsilon/5)\log k,
\]
contradicting (TSR10). This proves the assertion.

The restriction to two values is important. A matching estimate for the full ordered model would follow if one could show that the average on the left of (TSR5) is at least \(-o(\log k)\) for arbitrary candidate improvements, at arbitrarily small fixed perturbations and \(R\) close to one. There is an obstacle to treating the functions independently. For example, \(((u-v)/(2r))^D\) is normalized at the designated point and its mean logarithm on the perturbed common part is at most \(D\log(h/r)\). At degree of order \(\log k\) the loss need not be small. A next test is to exploit the simultaneous bound on \(f\) at tuples with more than two values, which the comparison in §3 uses only through (TSR4). Neither unrestricted sharpness nor an improved division estimate for actual parent rows is established here.
