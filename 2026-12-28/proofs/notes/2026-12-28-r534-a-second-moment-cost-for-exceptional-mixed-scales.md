# R534. A second moment cost for exceptional mixed scales

28 December 2026. Endpoint. We derive a sufficient condition for uniform second-norm inversion of pairs on arbitrary probabilities with the mixed Fourier support (EP1). This uses the finite tests in R533 and keeps a second moment of the number of failed tests, smoothed over the natural boxes. The measure need not be doubling. The right-hand side for the inversion estimate here is one.

## 1. Result

Fix \(a>2,\ \kappa\), the squares and thresholds of R533, and take \(s\) supplied by (FT1). Let \(E_L=E_L(s)\) there and put
\[
          B(x)=\sum_L (K_{L,a}*\mathbf1_{E_L})(x),
                  \qquad b_\mu=\|B\|_{L^2(\mu)} .
\]
The convolutions against the indicators use Haar. For every algebra pair with \(0<\delta\le|F|\le1\) on the closed bidisk one has
\[
           \boxed{\quad FG=1,\quad G\in A^2,\qquad
                      \|G\|_{L^2(\mu)}\le C_\delta(1+b_\mu).
                \quad}                                          \tag{EM1}
\]
The constant may depend also on the parameters in (FT1). The same \(G\) can be used for all these laws, with their respective costs. The statement is informative for \(b_\mu<\infty\). In particular it includes mixtures when the squared costs are integrable. We do not claim a uniform operator estimate on the entire space \(X_\mu\) with just this error term.

Use \(W_L=K_{L,a}*\mu\). For a scalar or finite column \(P\), analytic through the closed bidisk and bounded by one, let \(e_J=E_J(P)\) of (LA4), using \(J\) as scale. In the remainder we distinguish \(e_J\) from the exceptional set \(E_J\). Allow any fixed damping \(c>0\) in that formula and its stated fixed changes of integration limits. Cauchy estimates give
\[
       0\le e_J\le C,\qquad
              \sum_J\int e_J W_J\,dm\le C(1+\|B\|_{L^1(\mu)}).
                                                                    \tag{EM2}
\]
In detail, the proof of (LA5) bounds the left energy by the square sum on the left of (FT1). Indeed \(W_J\) has the required spatial and scale ratios by the explicit kernels, and \(\int |V|^2 W_L\,dm\le C\int |V|^2 W_J\,dm\) for \(L\ge J\) and trigonometric degree \(O(J)\), by a smooth reproducing kernel and (FT3). The reverse estimate in (LA3) is unnecessary. The band multipliers applied to bounded \(P\) have uniformly bounded supremum norm by their first kernel norms. Apply (FT1) and Fubini.

For a fixed \(b>a\) we will need
\[
           \boxed{\quad
            \left\|\sum_J K_{J,b}* e_J\right\|_{L^2(\mu)}
                            \le C(1+b_\mu).
                \quad}                                           \tag{EM3}
\]
A first moment bound such as (EM2) alone would not prove this.

## 2. Localization on one ball

Use a fixed \(b'>b\). For every dyadic \(N\ge1\) and \(y\in\mathbb T^2\),
\[
 N^2 \sum_{J\ge N}\int_{d(x,y)\le1/N} e_J(x)W_J(x)\,dm(x)
        \le C\big[W_N(y)+K_{N,b'}*(B\mu)(y)\big].                 \tag{EM4}
\]
Take the analytic peak \(p\) of R528 §4 centered at \(y\), with parameter \(N\) and a large exponent \(A\). The lower bound at the needed radial evaluations on the ball and the inequality \(|p DP|\le |D(pP)|+|Dp|\) reduce the left side to the global energies of \(pP,p\) with damping halved, times \(CN^2\). Bound them as in (EM2) but retain the original exceptional terms in (FT1). For either \(V=pP,p\), the ordinary term \(N^2\int |V|^2d\mu\) costs \(C W_N(y)\). We claim for \(H>a+2\) fixed and \(A\) sufficiently large,
\[
             N^2 |T_J V(x)|^2
                    \le C\min(1,J/N)^H K_{N,b'}(x-y).           \tag{EM5}
\]
Here differences denote angular differences. Evaluate \(V\) first at the common radius \(e^{-1/J}\), compensating in \(T_J\) by the smooth multiplier \(\exp((p_1+p_2)/J)\) on the band, where \(p_1,p_2\) are frequency coordinates. The new kernel still has arbitrary rapid decay at scale \(J\). The evaluated peak costs \(C(1+N/J+N d(x,y))^{-A}\) by its explicit denominators. Its decay envelope at an integration point relative to the one at \(x\) costs at most \(C(1+Jd)^A\) with \(d\) the displacement, since \(N/(1+N/J)\le J\). Integrating with a sufficiently high kernel order and choosing \(2A\ge b'+H\) proves (EM5).

For \(J<N\) the bound (EM5), integrated even off the exceptional set, costs at most \(C(J/N)^H W_J(y)\) by (FT3). Use \(W_J\le (N/J)^{a-2}W_N\) and sum. For \(J\ge N\), insert \(W_J(x)=\int K_{J,a}(x-v)\,d\mu(v)\). Divide into two regions:
* If \(1+N d(y,v)\le2(1+N d(y,x))\), then \(K_{N,b'}(x-y)\le C K_{N,b'}(v-y)\). Integrating over \(x\in E_J\) and summing gives at most \(C K_{N,b'}*(B\mu)(y)\).
* Otherwise \(d(x,v)\ge (1+N d(y,v))/(2N)\), so
\[
              K_{J,a}(x-v)\le C(N/J)^{a-2}K_{N,a}(v-y).
\]
Drop the exceptional restriction and use the first norm of \(K_{N,b'}\). The sum costs at most \(C W_N(y)\).

This proves (EM4). The second region is where using a simple spatial weight ratio on the exceptional term could have lost a nonsummable factor.

## 3. Summation

The ball estimate implies for every dyadic \(L\)
\[
  \sum_{J\ge L}\int K_{L,b}(x-y)e_J(x)W_J(x)\,dm(x)
        \le C\big[ W_L(y)+K_{L,b}*(B\mu)(y)\big].                \tag{EM6}
\]
Indeed majorize \(K_{L,b}\) by a constant times the sum of
\((N/L)^{b-2}N^2\mathbf1_{d\le1/N}\) for dyadic \(1\le N\le L\), enlarging the \(N=1\) ball to the whole torus. For that one term (EM2) gives (EM4) with this enlargement since both kernels at scale one have a positive lower bound. Use (EM4), enlarge the inner range to \(J\ge N\), and sum. One has
\[
   \sum_{N\le L}(N/L)^{b-2} W_N\le C W_L,\qquad
   \sum_{N\le L}(N/L)^{b-2} K_{N,b'}\le C K_{L,b}.
\]
The first follows from the scale ratio since \(b>a\), the second by dividing the sum at the reciprocal distance and using \(b'>b\).

Put \(V_L=K_{L,b}* e_L\), and take a finite sum \(V=\sum_L V_L\). By nonnegativity
\[
        \int V^2 d\mu\le2\sum_L\int e_L(y)
               \sum_{J\ge L}\int K_{L,b}(x-y)V_J(x)\,d\mu(x)\,dm(y)
\]
where the outer sum is restricted to the chosen scales. Write \(V_J(x)\) as an integral in \(v\). If \(1+L d(y,v)\le2(1+L d(y,x))\), replace \(K_{L,b}(x-y)\) by \(C K_{L,b}(v-y)\), and integrate \(K_{J,b}(x-v)\) against \(\mu\), at cost \(\le W_J(v)\). The inner sum here costs at most the right side of (EM6). On the other region \(K_{J,b}(x-v)\le C(L/J)^{b-2}K_{L,b}(v-y)\). Use \(e_J\le C\), integrate in \(v\) and sum to bound this part by \(C W_L(y)\). Hence
\[
     \|V\|_{L^2(\mu)}^2
       \le C\sum_L\int e_L W_L\,dm+C\int V B\,d\mu
       \le C(1+b_\mu)+C b_\mu\|V\|_{L^2(\mu)}.
\]
This proves (EM3) by monotone convergence, independent of the selected truncation.

## 4. Applying the signed-band construction

Use R529 with \(h=1\) and smooth data. In (EP8)–(EP9) all positive errors are now bounded by \(C K_{L,b}* e_L\) per scale, \(P=F\). Thus (EM3) controls their sum. For (EP10) the pointwise bounds give after integration a constant times \(\sum_L\int e_L W_L\) since \(K_{L,b}\le K_{L,a}\). Use (EM2) and the unchanged orthogonality by (EP1). The algebra column was constructed independently of the law in R529 and the same dilation correction works. This proves (EM1).

Although the constants are qualitative, the hypothesis allows the measured cost to be small on the average despite many exceptional locations. For graph-supported laws (FT1) can charge every scale, with \(b_\mu=\infty\), including cases where a disk inverse suffices. To use such laws one needs a different comparison or control of the actual fields at exceptional scales. The argument here does not pass directly to (EP2) with arbitrary right-hand side, since (EM2) used a supremum bound on \(P\).
