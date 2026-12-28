# Positive densities with a Cantor tree of moving peaks

26 December 2026. Transfer of (M7) to new concentrated weights for
(3) of the moving-fibers supplement. Prerequisites are the two notes
2026-12-26-martingale-inverses.md and 2026-12-26-cantor-directions.md,
the one-peak estimate (U3) of 2026-12-26-paraproduct-weights.md
and the sampling estimate (C2) of 2026-12-26-concentrated-weights.md.

## 1. The weights

Take the \(B=2^d\) directions \(v\) at depth \(d\ge1\) in the Cantor
note, with the uniform probability. For \(0<r<1\) set
\(b=(1-r^2)^{1/2}\) and assume
\[
                 b\le\exp(-10^d).
\]
For an inner function \(\varphi\), consider the probability density
on the torus
\[
       W(z,w)=\frac1B\sum_v
           \frac{1-r^2}{|w-r v\varphi(z)|^2}.                    \tag{C10}
\]
The functions \(\varphi\) and \(r\) may vary. For every \(\varepsilon>0\)
there is a common budget \(K_\varepsilon\), depending only on
\(\varepsilon,m,\delta\) for this family, for which
\[
                b_{K_\varepsilon}(F,W\,dm_2)\le\varepsilon       \tag{C11}
\]
for all parent rows in the bidisk algebra with
\(\delta\le |F|\le1\) on the closed bidisk. Only quadratic
approximation is claimed uniformly over the depths.

If \(\varphi\) is constant the density depends only on \(w\);
an invertible disk outer weight and product Hardy division give
an exact solution of common norm. Otherwise use the coordinates
\((z,v,u)\), with Haar \(z\), uniform leaf \(v\), and conditional
\(u\) having density \(P_{rv}(u)=b^2/|u-rv|^2\) on the circle.
The physical coordinate is \(w=\varphi(z)u\).
Write \(\mathcal L\) for the corresponding \(L^2\) space. In it
the physical analytic subspace consists of pullbacks of the
weighted Hardy closure and is independent of the hidden leaf \(v\).
For each fixed \(d,r\), the marginal in \(u\) has a density bounded
above and below by positive constants. The slot criterion of the
martingale note for functions of \(z,u\) uses precisely the same
nonnegative powers \(0,\ldots,n\) in slot \(n\).
Here and below \(P_{<N},P_{\ge N}\) act in \(z\) at fixed \(u,v\).

Two useful facts are
\[
 \int |u-v|^2 P_{rv}(u)dm(u)=2(1-r)\le 2b^2,\qquad
          |u-v|^2 P_{rv}(u)\le 4b^2 .                           \tag{C12}
\]
Use the first moment \(rv\) and \(|u-v|\le2|u-rv|\).
Also \(|u-rv|^2 P_{rv}=b^2\) exactly. The second bound can thus
be used against an input controlled only in the unweighted norm.

## 2. The coarse martingale on the leaf centers

Put \(A(z,u)=F(z,\varphi(z)u)\) and \(A^0(z,v)=F(z,r\varphi(z)v)\).
Choose uniformly bounded disk inverses \(Y(z,v)\) of \(A^0\).
Use the same leaf martingale \(Y_j,v_j\) and exterior sum as in
(M2), denoting that sum here by \(\mathcal B\). In particular the
bounds for \(\|\mathcal B\|_{\mathcal L}\) and
\(\sum\|v_j\|_{\mathcal L}^2\) still hold. Set
\[
  G_0=(2-A Y)Y-\iota_A\mathcal B,\qquad A G_0=1-(1-A Y)^2 .
\]
Its norm is uniformly bounded. The expansion on the right of (M3)
is **exactly** \(G_0\), by telescoping with \(A(z,u)\) throughout;
the value \(A Y=1\) was used only to simplify the final term in
(M3), and is not assumed here.

The low-slot estimate for the differences in this expansion is now
\[
    \|P_{<N} H_j\|_{\mathcal L}
               \le C K N (a_{j-1}+b)\|v_j\|_{\mathcal L}.        \tag{C13}
\]
Indeed in the conditional average for \(1-A Y_s\), use the
differences \(F(z,r\varphi(z)t)-F(z,\varphi(z)u)\) for leaves
\(t\) in the same cell as \(v\). The cutoff proof of (M4) uses
\(|u-rt|\le |u-rv|+a_{j-1}\), and the conditional squared
integral of \(|u-rv|\) is \(b^2\). The input \(v_j(z,v)\) is
independent of \(u\) given \(v\).

For each fixed \(\tau\), the label polynomials of the Cantor note
through level \(d\) have first derivatives bounded on the circle by
\[
                     D_{d,\tau}=\exp(C_\tau(1+d)2^d).
\]
Indeed the Taylor construction there has coefficients in powers of
\(u-1\) bounded by \(\exp(C l)2^k\) at degree \(k\), with
\(l\le C_\tau(1+d)2^d\), and has degree \(\le C_\tau(1+d)2^d\).
The derivative bound follows by summation, enlarging \(C_\tau\).
Use the label basis functions at \(u\), not at the hidden leaf \(v\).
For labels \(c_I\) with squared norm \(\sum_I2^{-j}|c_I|^2\),
the replacement of the \(v\)-cell indicator by \(b_{j,I}(u)\)
therefore has operator error at most
\[
                 \tau 2^{-j}+C b\,2^j D_{d,\tau} .               \tag{C14}
\]
Use (M5) at \(v\), then (C12), the derivative bound along the
chord (maximum principle), and
\(\sum|c_I|\le2^j(\sum 2^{-j}|c_I|^2)^{1/2}\).
This applies to the negative powers too.

Apply the construction in Section 3 of the martingale note to
\(w^M G_0\), using (C13), (C14). For \(j\le J\) use negative
powers with \(M\ge\max(1,\max_{j\le J}L_j)\). For later levels
discard slots \(<4L_j\) and split the multiplying row by the
\(w\)-cutoff at \(L_j\), using the positive and negative bases
on the two parts as there. These are physical analytic approximants.
The error is bounded by
\[
 C_K\left(\tau+\Big(\sum_{j>J} L_j^2 a_{j-1}^2\Big)^{1/2}
           + b\Big(\sum_{j\le d} L_j^2\Big)^{1/2}
           + b\,2^d D_{d,\tau}\right).                         \tag{C15}
\]
For fixed \(\tau,J\) the last two terms tend to zero uniformly in
the permitted \(r\) as \(d\to\infty\).

## 3. The last, continuous step

For each leaf \(v\) take an analytic column \(V_v\) with \(F V_v=1\)
and
\[
   \int_{\mathbb T^2}|V_v(z,w)|^2
                (1+P_{rv\varphi(z)}(w))\,dm_2\le C .             \tag{C16}
\]
This is (U3) with one grid of degree one and the two equally weighted
parts, using the analytic center \(rv\varphi(z)\).
Both terms in (C16) are needed. Now let
\[
              W_v(z,w)=(1-F(z,w)Y(z,v))^2 V_v(z,w).
\]
This is analytic and has both bounds of (C16) with enlarged \(C\).
In \(\mathcal L\) use the column \(G_1\) whose value on hidden
leaf \(v\) is \(W_v(z,\varphi(z)u)\). Then \(A(G_0+G_1)=1\)
and the total ambient column norm is bounded independently of depth.

We show that \(G_1\) alone is within \(o(1)\) of the physical analytic
subspace as \(d\to\infty\), uniformly in the permitted \(r\).
First discard the slots \(<N=4B\). The cutoff proof of (M4) gives
\[
 \|P_{<N} W_v(z,\varphi(z)u)\|_{H^2_z}
       \le C N |u-rv|\,\|V_v(z,\varphi(z)u)\|_{H^2_z}
\]
for almost every \(u\). In one of the factors \(1-A Y(z,v)\)
use the difference from the center, as in (C13); the other factor
is uniformly bounded. These compositions are analytic in the
\(H^2_z\) sense for almost every \(u\), by product approximation
and the unitary change of angular variable at each boundary \(z\).
Integrating the square against \(P_{rv}\) costs at most \(C N^2 b^2\)
by (C16) and \(|u-rv|^2P_{rv}=b^2\). Thus the discarded part of
\(G_1\) costs at most \(C N b\).

Use the ordinary Lagrange polynomials \(l_v(u)\) of the \(B\) leaves,
of degree \(B-1\). Their circle derivative bounds are at most
\(D'_d=\exp(C(1+d)2^d)\): the two inverse branches have derivative
in modulus at least \(1/16\), so the minimum chord separation of
the leaves is at least \(c\,16^{-d}\) by the first differing sign
and the fixed angular map. Differentiate the Lagrange product and
bound the numerator factors by two. For each \(v\) split \(W_v\)
by the smooth \(w\) cutoff at \(B\), giving \(W_v^-, W_v^+\)
of degree \(\le2B\) and divisible by \(w^B\), respectively.
Both have uniformly bounded product Hardy norm by (C16).
Use the single physical column
\[
        P_{\ge N}\sum_v\big(
             l_v(u)\, W_v^-(z,\varphi(z)u)
        +\overline{l_v(u)}\, W_v^+(z,\varphi(z)u)\big).
\]
It is in the required subspace by the same slot check as in (M8),
first for polynomials and then by approximation for each fixed
density and leaf. On hidden leaf \(t\), the difference of a label
from its desired value is bounded by \(D'_d|u-t|\). Thus each
summand of the error costs \(\le C b D'_d\) by the **pointwise**
inequality in (C12) and the product Hardy bound. The projection
does not increase this cost. The total distance of \(G_1\) is at
most \(C b(N+B D'_d)=o(1)\). Multiplication by \(w^M\) preserves
this conclusion.

## 4. Budgets and semigroup transfer

Choose \(\tau\) small, then \(J\) large and \(M\) as above, then
a depth threshold \(d_0\) so the remaining errors are small.
The estimate for \(w^M(G_0+G_1)\), whose pairing is \(w^M\),
gives (C11) for depths \(d\ge d_0\) by the power transfer at
the end of the martingale note. All choices are independent of
the parent row, \(\varphi\), and the particular \(r\) in this range.

For the finitely many smaller depths the individual thickness can
still tend to zero. To cover them uniformly, multiply \(W\) by
\(\prod_v|w-rv\varphi(z)|^2\). The resulting positive sum of
products of \(B-1\) numerator squares has a bound depending only
on \(B,\delta,m\) by (U1). Undo the \(B\) denominators by (G1)
of 2026-12-26-nested-grids.md, using degree one, where invariance
is automatic. All weights are bounded above and below for each
individual \(r<1\). This gives exact division with a common bound
for \(B\le 2^{d_0}\). Take the larger of the two budgets.
The power step and all closure approximations can use a fixed
fraction of the requested accuracy and one unit of budget slack.

In particular take \(\varphi=z^a,\ a\ge1\), and Fejér approximate
the continuous positive angular density \(f\) of \(u=w\bar z^a\)
in (C10) by a positive trigonometric polynomial \(f_0\) of mean one
with \(f/2\le f_0\le2f\). Its substitution \(\rho=f_0(w\bar z^a)\)
is in the mixed moment class. By (C11) and comparison, (C2) gives
(3) at one budget per accuracy independent of \(N,d,r,a\), the
particular polynomial and the parent row, whenever the hypotheses
of (C2) hold with fixed sampling constant. These include the
\(N^{1/3}\) envelope for sufficiently large \(N\).
The same conclusion applies to other positive polynomial densities
dominated by a fixed multiple of such a weight with the sampling
hypotheses.

For a direct check that these examples can escape (10), take arcs
of angular radius \(b\) around each of the \(B\) directions.
Since \(1-r\le b^2\), the normalized Poisson mass outside its
own arc is \(O(b)\), by integrating the bound \(C b^2/t^2\) away
from the center. Thus their union has angular Lebesgue measure
\(O(B b)\to0\) but captures at least \((1-O(b))/2\) of the
polynomial density. Choose \(N\) sufficiently large for each
depth to meet the envelope and the Riemann sum comparisons on
the union uniformly in rotation, using individual continuity and
the finitely many endpoints. The number of grid cells meeting
that union is \(O(B b N+B)\); those with mass at most \(M/N\)
can carry at most \(O(M B b+M B/N)\). This tends to zero at each
fixed \(M\) if \(N/B\to\infty\). The estimate allows an increasing
number of peaks, on arbitrarily many distinct levels of clustering.
The severe width restriction and the geometry of the centers are
limitations. Unrestricted uniform approximation remains unresolved.
