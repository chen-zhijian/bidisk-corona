# R405. Multiple shifts with independent trace corrections

27 December 2026. Endpoint, conditional on failure for pairs, without a slice assumption. Working proof. In the spectral distance test of [R399 (ITL1)](2026-12-27-r399-the-inverse-law-and-two-shifts-of-the-pair-trace.md), the row correction can be selected **independently at each center** while retaining a linear loss on opposite shifts. A regular grid of at least four points gives a larger loss. With a common correction we prove a transport inequality and a loss above \(0.9978\) times the radius in the circular mean. We also allow shrinking radii on a specified scale.

## 1. Bounds

Use the exact phase law \(\mu\) and notation \(M,F,h,T,H,\ell,\Lambda\) of [R229 (NPO1)–(NPO3)](2026-12-26-the-phase-in-operator-norm.md) and R399. In particular \(\ell\) integrates against \(\mu\), \(H\) is the second-norm analytic closure, \(M\) is the infimum algebra inverse cost of the selected row, and \(\Lambda\) is the polylogarithmic bound there. Fix \(0\le\beta<1\). As in R399 take
\[
 \begin{split}
  &\mathcal B=H\cap L^\infty(\mu),\quad
     B=T+F D\in\mathcal B,\quad D\in H\oplus H,\quad
         \|D\|_2\le M^\beta,\\
  &d_B(\lambda)=\operatorname{dist}
             \big(\lambda,\operatorname{spec}_{\mathcal B}(B)\big),
     \qquad d_{\rm sup}(\lambda)=\sup_D d_B(\lambda),\\
  &x_*=\sqrt2-1,\qquad \omega=(\log\Lambda/\log M)^2.
 \end{split}
\]
The supremum is for the same pair and exact law. It is finite, since \(\|B\|_2\) is bounded for fixed \(M\) and the spectrum contains the essential range. Both distances and their supremum are 1-Lipschitz. We have \(d_{\rm sup}(0)\le x_*+O(\omega)\).

Let \(s\downarrow0,\ M\to\infty,\ \omega=o(s)\). For any rotated regular \(N\)-point grid \(u_j\) on the unit circle,
\[
 \boxed{\qquad
   \frac1N\sum_{j=1}^N d_{\rm sup}(s u_j)
                   \le x_*-s\,c_N+o(s),\qquad
 c_N=
 \begin{cases}
     1/(2\sqrt2),&N=2,\\
     0.4589,&N=3,\\
     1/2,&N\ge4 .
 \end{cases}
 \qquad}                                                        \tag{GTC1}
\]
The last bound applies also to the circular mean and allows arbitrarily growing \(N\). In fact it holds for any probability on the directions annihilating the powers 1, 2 and 3. For any two bounded complex numbers \(u,v\),
\[
    d_{\rm sup}(su)+d_{\rm sup}(sv)
          \ \le\ 2x_*-\frac{s}{2\sqrt2}|u-v|+o(s).               \tag{GTC2}
\]

For one common \(B\), using normalized circle measure \(dm\),
\[
 \begin{split}
  \tfrac12\big(d_B(s)+d_B(-s)\big)&\le x_*-0.6183s+o(s),\\
  \int_{\mathbb T} d_B(su)\,dm(u)&\le x_*-0.9978s+o(s).
 \end{split}                                                     \tag{GTC3}
\]
The first line is invariant under rotating the centers. Section 5 gives a continuous family of bounds for other measures, including finite grids. If \(d_B(0)=x_*+o(s)\) for this same correction, then \(d_B(su)=x_*-s|u|+o(s)\) on compact sets of \(u\).

The errors are uniform in the sequential sense under the stated conditions, including bounded families of \(u,v\) in (GTC2). These statements also imply their versions with the row limit first and the radius limit second, by diagonal selection. Neither positive distance nor attainment at the origin is assumed.

## 2. A finite positive test

Write \(\lambda=su\) with \(u\) bounded. Whenever \(x=d_B(\lambda)\to x_*\), set
\[
    a=(B-\lambda)^{-1},\quad g=xa,\quad z=gh,\quad X=x+\lambda g,
       \quad p=1+x,\quad \tau=\ell(T^2).
\]
Then \(\|g\|_\infty=1\), as in R399, and \(\|X\|_\infty\le r<1\) for a fixed \(r\). The test also works for any positive normalization \(x\le d_B(\lambda)\) staying in a fixed compact subinterval of \((0,1)\). In this case \(|g|\le1\).

Take \(n=\lfloor (1-\beta)\log M/(16\log\Lambda)\rfloor\), eventually at least 2. Let \(J_n(t)\) be the normalization to integral one of \(\left|\sum_{l=0}^{n-1}e^{ilt}\right|^4\) under \(dt/(2\pi)\) on \([-\pi,\pi]\). Its second moment is \(O(n^{-2})\). Indeed the unnormalized integral is at least \(c n^3\) from \(|t|\le1/n\), and its second moment is \(O(n)\) by the bound \(C\min(n^4,|t|^{-4})\). For real coefficients \(b_j=\int e^{ijt}J_n(t)\,dt/(2\pi)\) we therefore have \(1-b_j=O(j^2/n^2)\). Define
\[
      K_n(z)=1+2\Re\sum_{j=1}^{2n-2}(-1)^j b_j z^j
          \ \ge\ \frac{1-|z|^2}{|1+z|^2+C n^{-2}}
                         \qquad (|z|\le1).                       \tag{GTC4}
\]
Indeed inside the circle this is the average against \(J_n\) of \((1-|z|^2)/|1+e^{it}z|^2\). Use Jensen on the reciprocal denominator, then continuity for the boundary.

Put \(F_0=\ell(K_n(z)),\ G_j=\ell(\bar h^j K_n(z))\) for \(j=1,2\) and \(A_i=\ell((1+X)^{i-2})\) for \(i=0,1\). We claim
\[
 \begin{split}
 F_0&=2\Re A_0-1+O(\omega),\\
 G_1&=-\ell\!\left(\frac{g}{(1+X)^2}\right)+
        \frac{\bar\lambda}{p}
       \left(\overline{A_0}-1+\frac{\overline{A_1}-1}{p}\right)
            +O(\omega),\\
 G_2&=\ell\!\left(\frac{g^2}{(1+X)^2}\right)
             +\frac{3+2x}{p^2}\bar\tau+O(\omega+s^2).
 \end{split}                                                     \tag{GTC5}
\]
Here are the error details extending R399 (ITL10)–(ITL11). For \(0\le l\le2n+2\) the trace rule gives
\[
     |\ell(h^l y)-(l+1)\ell(T^l y)|
               \le M^{-1}\Lambda^{l+2}\|y\|_2,\qquad y\in H .
\]
Use (NPO2) with second input 1. The bound \(|\ell(FY)|\le C M^{-1}\|Y\|_2\) is [R394 (PCT4)](2026-12-27-r394-the-pair-phase-and-the-positive-part-of-a-compressed-commutator.md). Thus powers of \(Tg\) under these integrals can be replaced by powers of \(X\) by telescoping \(Tg-X=-FDg\), even with an extra \(T\) or \(T^2\). Specifically, up to errors \(O((n+1)^2 M^{\beta-1}\Lambda^{2n+6})\) per moment, we have for \(0\le k\le2\)
\[
 \begin{split}
   \ell(\bar h^k z^j)&=(j-k+1)\ell(g^k X^{j-k}) && (j\ge k),\\
   \ell(h^k z^j)&=(j+k+1)\ell(T^k X^j) && (j\ge0),
 \end{split}
\]
for \(0\le j\le2n-2\). The first formula uses \(|h|=1\), with no assumption on \(|g|\) beyond the upper bound. For \(k=2,j=1\), \(\ell(\bar h^2 z)=0\) by \(h\perp H\).

For the second line replace \(\ell(T^k X^j)\) by the sequences
\[
 W_{0,j}=\ell(X^j),\qquad W_{1,0}=0,\quad W_{2,0}=\tau,\qquad
 W_{k,j}=x W_{k,j-1}+\lambda W_{k-1,j}
                \quad (k=1,2,\ j\ge1).
\]
This recursion follows from the same substitution on one factor, with per-step error \(O(s M^{\beta-1}\Lambda)\) for \(k\le2\), and \(\ell(T)=O(M^{-1}\Lambda^3)\). The geometric sum in \(x\) keeps the previous error order. Summing all moment errors still gives \(o(\omega)\) by the choice of \(n\). The ideal sequences, including the factors \(j+k+1\), decay geometrically times a fixed power of \(j+1\) since \(x,\|X\|_\infty\le r<1\) and \(\tau=O(1)\). Hence replacing the finite Fourier weights by 1 and extending the ideal sums to infinity costs \(O(n^{-2})=O(\omega)\).

For the negative frequencies, with \(V(y)=\ell((1-yX)^{-1})\),
\[
 \sum_{j\ge0}W_{1,j}y^j=\frac{\lambda(V(y)-1)}{1-xy},
 \qquad
 \sum_{j\ge0}W_{2,j}y^j=\frac{\tau}{1-xy}
                  +\frac{\lambda^2(V(y)-1)}{(1-xy)^2}.
\]
Use \(y\partial_y+k+1\) on the \(k\)-th series at \(y=-1\) and conjugate. The constant term for \(G_2\) is included in this series. The positive frequencies for \(G_k\) sum to \((-1)^k\ell(g^k/(1+X)^2)\) for \(k=1,2\). This proves (GTC5).

At the origin, R394 (PCT15) first gives \(\limsup d_{\rm sup}(0)\le x_*\) by applying it to \(B^{-1}\) whenever the distance is bounded below, increasing \(\beta<1\) to absorb a fixed factor. On any sequence with \(d_B(0)\ge x_*\), (GTC5) now gives \(0\le2/(1+d_B(0))^2-1+O(\omega)\), proving the claimed finite bound.

## 3. The same three coefficients for all corrections

We use the local uniform limits on the complex plane of
\[
               L_M(u)=\frac{x_*-d_{\rm sup}(su)}{s}.
\]
They are 1-Lipschitz. Along subsequences with \(L_M(0)\to+\infty\) all the asserted upper estimates on compact sets hold immediately. Otherwise along any candidate for a violation we can pass to a locally uniform limit \(L\) with \(L(0)\ge0\), by the origin bound. Select a correction at 0 with \(d_{B_0}(0)\ge d_{\rm sup}(0)-s^2\). Write
\[
       g_0=x_* B_0^{-1},\qquad m_k=\ell(g_0^k),\qquad
                  c=1+\frac1{\sqrt2}.
\]
By R399 (ITL5)–(ITL6), \(m_1,m_2,\tau\to0\). Pass to a limit \(m_3\to m\). From (ITL5), \(P_3\) must be a scalar multiple of \(z^3/3-\sqrt2 z^2+z\). Since \(|P_3(-1)|\le1\) by continuity and conditional expectation, we have
\[
           |m|\le m_{\max}=
      \frac{x_*^3/3-\sqrt2 x_*^2+x_*}{4/3+\sqrt2}
                          <0.071069 .                           \tag{GTC6}
\]

At any fixed \(u\) choose a correction \(B=T+F D\) with \(d_B(su)\ge d_{\rm sup}(su)-s^2\). Use the normalization \(x=d_B(su)=x_*+O(s)\) of §2. Although \(D\) can now vary with \(u\), the resolvent identity gives
\[
 \begin{split}
   &\ell(g)=m_1+o(s),\qquad
     \ell(g^2)=m_2+2su\,m_3/x_*+o(s),\qquad
     \ell(g^3)=m_3+o(1).
 \end{split}                                                     \tag{GTC7}
\]
Indeed replace \((B-su)^{-1}\) by \((B_0-su)^{-1}\) in the first three analytic moments. Their difference is a product of the two uniformly bounded inverses with \(F(D_0-D)\). The row bound therefore costs \(O(M^{\beta-1})=o(s)\) after telescoping the fixed powers. Now expand the latter inverse in \(su\) about zero. For fixed \(k\), the terms through first order give
\[
       (x/x_*)^k\big(m_k+k su\,m_{k+1}/x_*\big).
\]
This proves (GTC7), using \(m_1,m_2=o(1)\). No comparison of pointwise moduli of the two inverses was used.

Using (GTC7) in (GTC5) yields
\[
 \begin{split}
  F_0&=\sqrt2 s L(u)+o(s),\\
  G_1&=-\tfrac12(m_1+s\bar u)+o(s),\\
  G_2&=\tfrac12\big(m_2+(3+2x_*)\bar\tau\big)
                      +c s u m+o(s).
 \end{split}                                                     \tag{GTC8}
\]
For \(G_1\), the parentheses in the second term of (GTC5) tend to \(-1/\sqrt2\). For \(G_2\), the coefficient of \(su m\) is \(1/x_*-2/(1+x_*)^3=c\). Since \(|G_k|\le F_0\) at \(u=0\), take limits along one further subsequence
\[
       \gamma=\lim m_1/s,\qquad
       \eta=\lim\big(m_2+(3+2x_*)\bar\tau\big)/(2s).
\]
The individual two terms defining \(\eta\) need not be \(O(s)\). The positive measure \(K_n(z)\,d\mu/s\) on each test gives
\[
 \boxed{\quad
 \begin{pmatrix}
  \sqrt2 L(u)&A(u)&C(u)\\
  \overline{A(u)}&\sqrt2 L(u)&A(u)\\
  \overline{C(u)}&\overline{A(u)}&\sqrt2 L(u)
 \end{pmatrix}\ge0,\qquad
       A(u)=-\tfrac12(\gamma+\bar u),\quad C(u)=\eta+c u m .
 \quad}                                                         \tag{GTC9}
\]
This holds for every \(u\) with the **same** parameters. Once the limits of the anchor data and the functions have been taken, the calculation at each \(u\) requires no additional choice of subsequence. In particular \(L(u)\ge|\gamma+\bar u|/(2\sqrt2)\), giving (GTC2).

For a probability on the unit directions with mean zero, conjugate (GTC9) by the diagonal unitary \(\operatorname{diag}(1,u,u^2)\), multiplying the upper off-diagonals by \(u,u^2\), and integrate. Write \(a_0=\sqrt2\int L\). The first upper diagonal is \(-1/2\), so \(a_0\ge1/2\). When the second moment vanishes too, the upper corner is \(b_0=c m\int u^3\). The quadratic form on vectors \((1,t,1)\), \(t\) real, gives
\[
                 a_0(a_0+\Re b_0)\ge1/2.
\]
Thus \(\int L\ge1/2\) for vanishing third moment, and otherwise
\[
 \int L\ge
 \frac{\sqrt{2+c^2m_{\max}^2}-c m_{\max}}{2\sqrt2}>0.4589 .
\]
This proves (GTC1), including moving grids by compactness of probabilities on the circle and local uniform convergence.

The same test retains the single-center second-order estimate of R399 on the diagonal scales \(\omega=o(s^2)\). Indeed take \(\lambda=su\) with \(u\) bounded. For the upper bound it suffices to consider \(x=d_B(\lambda)\ge x_*\), when \(x=x_*+O(s)\). Then \(\ell(g),\ell(g^2)\to0\) as above. Expand (GTC5) one order farther in the first line. We get
\[
 F_0=2/p^2-1-4\Re(\lambda\ell(g))/p^3+o(s^2),\qquad
 G_1=-(\ell(g)+\bar\lambda)/2+o(s).
\]
Here the quadratic correction in the first line contains \(\lambda^2\ell(g^2)\). As \(F_0\ge|G_1|\) and \(2/p^2-1\le0\), first \(F_0=o(s)\), then \(\ell(g)=-\bar\lambda+o(s)\). Substitution yields
\(d_{\rm sup}(\lambda)\le x_*+|\lambda|^2+o(s^2)\)
uniformly on these scales.

## 4. A common correction and a transport inequality

Now take one \(B\) at each row for all centers, writing \(L\) for a locally uniform limit of \((x_*-d_B(su))/s\) with the same reduction to bounded values at zero. Set \(x=d_B(0),\ g=x/B,\ z=gh\). Pass to a limiting joint law as in R399 §2, with \(\nu\) the limiting \(g\) marginal. For every compactly supported probability \(\rho\) on the complex plane,
\[
 \boxed{\qquad
       \int L(u)\,d\rho(u)\ \ge\
          \sup_{\pi}\int\Re(ug)\,d\pi(u,g).
 \qquad}                                                        \tag{GTC10}
\]
The supremum runs over all joint probabilities with marginals \(\rho,\nu\). The same \(\nu\) works for all \(\rho\) along the chosen limit.

Indeed \(|B-su|^2\ge d_B(su)^2\) almost everywhere. Multiplying by \(|B|^{-2}\) gives
\[
  1-|g|^2\ge \frac{2s}{x}
  \left(\Re(ug)+\frac{d_B(su)^2-x^2-s^2|u|^2}{2sx}|g|^2\right).
\]
Maximize over any finite set \(I\) containing 0. By (GTC4), divide the nonnegative maximum by \(|1+z|^2+C n^{-2}\) to bound \(K_n(z)\) from below with prefactor \(2s/x\). By (GTC5) at zero the integral of \(K_n(z)/s\) tends to \(\sqrt2 L(0)\). The quotient lower bound passes to the weak limit by initially cutting off a neighborhood of \(z=-1\) and then decreasing that neighborhood. The limiting \(z\) law has no atom there. Since \(|g|=1\) in the limit, R399 (ITL8) gives
\[
  \sqrt2 L(0)\ge\frac{2c_*}{x_*}
         \int \max_{u\in I}\big(\Re(ug)+L(0)-L(u)\big)\,d\nu(g),
        \qquad c_*=(1+x_*^2)/4 .
\]
As \(2c_*/x_*=\sqrt2\), the integral of \(\max_{u\in I}(\Re(ug)-L(u))\) is at most zero. Increase finite sets to a dense subset of \(\operatorname{supp}\rho\cup\{0\}\), then use any coupling to obtain (GTC10). If \(L(0)=0\), the maximum for \(I=\{0,u\}\) is nonnegative, so \(L(u)\ge |u|\) by the full support of \(\nu\). Lipschitz continuity gives equality.

### A bound on the angular density

Write \(d\nu=w\,dm,\ m_k^\infty=\int g^k\,d\nu(g)\). From R399 (ITL8), \(1/\sqrt2\le w\le\sqrt2\). We will also use
\[
       \int(w-1)^2\,dm=2\sum_{k\ge1}|m_k^\infty|^2
                         \le V=\frac{2x_*^4}{1-x_*^4} .           \tag{GTC11}
\]
To prove it take \(|y|<1\) and the polynomials \(P_k\) in R399 (ITL5). The function of \(\zeta\)
\[
              H_y(\zeta)=1+2\sum_{k\ge1}y^k P_k(\zeta)
\]
has positive real part on the disk. The conditional means have modulus at most 1 on the circle by continuity and full support of the \(z\) marginal. The series converges uniformly there, with boundary real part the conditional mean of \(\Re((1+yg)/(1-yg))>0\). We have \(H_y(0)=1\) and \(H_y'(x_*)=0\). Map the half-plane to the disk sending \(H_y(x_*)\) to 0, apply Schwarz's lemma twice after sending \(x_*\) to 0, and evaluate at \(\zeta=0\). We get
\[
         |H_y(x_*)-1|\le x_*^2 |H_y(x_*)+1|.
\]
Since \(H_y(x_*)=1+2\sum y^k m_k^\infty\), square both sides and integrate at each radius in \(y\), then increase the radius to 1. Parseval gives (GTC11). Here retaining the imaginary part in the half-plane comparison improves on just using upper and lower density bounds.

### Opposite directions

Set \(Y=\Re g\). For the equal two-point law on \(\{1,-1\}\), send the upper half of the \(Y\) distribution to 1 and the lower half to \(-1\). There is no atom at a median. The resulting cost is \(\inf_b\int |Y+b|\,d\nu\), by taking \(-b\) to be a median. The same analysis works with rotated axes.

Decompose \(w-1\) into its even and odd parts under \(g\mapsto -g\), with second norms \(e_0,o_0\). Since \(m_1^\infty=m_2^\infty=0\), the Cauchy–Schwarz bounds are
\[
 \int |Y|\,d\nu\ge 2/\pi-C e_0,\qquad
 \left|\int\operatorname{sgn}Y\,d\nu\right|\le
           \sqrt{1-8/\pi^2}\,o_0,\qquad
 C^2=\tfrac12-4/\pi^2-8/(9\pi^2).
\]
For the first, remove the mean and the cosine of order two of \(|\cos t|\), whose cosine coefficient is \(4/(3\pi)\). For the second, remove the first cosine coefficient \(4/\pi\) of \(\operatorname{sgn}\cos t\). Moreover for \(|b|\le1\),
\[
 \int \big(|Y+b|-|Y|-b\operatorname{sgn}Y\big)d\nu
                       \ge b^2/(\sqrt2\pi).
\]
The integrand is nonnegative, \(w\ge1/\sqrt2\), and the Haar integral before multiplying by \(1/\sqrt2\) has second derivative \(2/(\pi\sqrt{1-b^2})\) on \((-1,1)\). Combining and completing the square in \(b\), the cost is bounded below by
\[
  2/\pi-C e_0-D o_0^2
   \ \ge\ 2/\pi-D V-C^2/(4D)>0.6183,
               \qquad D=\frac{\pi\sqrt2}{4}(1-8/\pi^2).
\]
Here \(e_0^2+o_0^2\le V\). This proves the first line of (GTC3).

## 5. Angular grids with a common correction

On \([0,2\pi]\) take the absolutely continuous periodic primitive \(A\) of \(w(e^{it})-1\), with mean zero. By (GTC6), (GTC11) and the vanishing first two moments,
\[
 \begin{split}
   \int A^2\,dm
       &=2\sum_{k\ge3}|m_k^\infty|^2/k^2\le2E,\\
   E&=\frac{m_{\max}^2}{9}
        +\frac1{16}\left(\frac{x_*^4}{1-x_*^4}-m_{\max}^2\right)
             <0.002142 .
 \end{split}                                                     \tag{GTC12}
\]
Define \(q(t)=t+A(t)\). Then \(q'=w(e^{it})>0\) almost everywhere and \(q\) changes by \(2\pi\) over a period. For \(g=e^{it}\) distributed by \(\nu\), \(u=e^{-iq(t)}\) is Haar distributed. Moreover \(\int A^2 w\,dm=\int A^2\,dm\), by integrating the derivative of \(A^3/3\). This coupling in (GTC10) therefore gives
\[
          \int L\,dm\ \ge\int\cos(A) w\,dm
                          \ge1-E>0.9978 .
\]
This proves the remaining line of (GTC3).

For a regular \(N\)-point grid, round \(e^{-iq(t)}\) to its nearest grid point. Its distribution is the equal grid law and the signed angular rounding error \(\Delta\) is uniform on \([-\pi/N,\pi/N]\). There is no independence assumption. Taylor's inequality
\(\cos(A+\Delta)\ge\cos\Delta-A\sin\Delta-A^2/2\) and Cauchy–Schwarz yield
\[
        \frac1N\sum_j L(u_j)
         \ \ge\ \operatorname{sinc}(\pi/N)
          -\sqrt{E\big(1-\operatorname{sinc}(2\pi/N)\big)}-E,
         \qquad \operatorname{sinc}(t)=\sin(t)/t.                \tag{GTC13}
\]
For \(N=2\) use the stronger opposite-direction estimate above. These bounds also apply to moving grids by compactness and local uniform convergence.

**Scope.** All comparisons are for the multiplier spectra of the exact law. The passage to fixed-row continuous approximants is limited as in R399 §1. Independent corrections enter (GTC7) only through analytic moments. No closeness in essential supremum or in ratios of the two functions has been inferred. In particular (GTC10) requires a common correction, since its proof maximizes the pointwise inequalities on the same function.

The estimates still permit a positive distance at the origin. One next test for independent corrections is extending (GTC9) to a larger positive matrix. The first extra coefficient contains \(\ell(\bar h^2 g)\), for which the analytic resolvent comparison in (GTC7) does not apply. For the common correction, the equality model of R399 §6 cautions against replacing \(\nu\) by Haar merely from the limiting moment identities. Neither the trace range assertion of A045 §6 nor the endpoint is settled.
