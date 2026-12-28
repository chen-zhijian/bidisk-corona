# R536. Thin angular transitions and increasing distance indices

28 December 2026. Endpoint. We test an interpolation step for R521. Even if the transition is a bounded Euclidean column on the angular circle and its two frequency parts are very close to the edges of the allowed interval, subtracting polynomials on those intervals can cost the full square root of the number of scales in one angular law. The example is incompatible with a necessary product estimate for actual division. We give the latter check without specifying a row in advance.

## 1. A simultaneous obstruction

Use the coefficients in \(z=\zeta,\ w=\lambda\zeta\) and the spaces of R466. Let \(k\ge1,\ R>10\), and prescribe any finite sequence of desired upper bounds \(\eta_j>0\) on the relative width. There are integers \(n_{j+1}\ge R n_j,\ d_j\ge1,\ d_j/n_j<\eta_j\) (also \(d_j/n_j<1/R\)), an angular probability \(\beta\) with strictly positive polynomial density, and trigonometric polynomials
\[
     b_j=u_j-v_j,\qquad
     \operatorname{spec} u_j\subset[-2d_j,-d_j/2],\quad
     \operatorname{spec} v_j\subset[n_j+d_j/2,n_j+2d_j],
\]
such that
\[
  \sup_\lambda\sum_j |b_j(\lambda)|^2\le1,\qquad
  \boxed{\quad
        \inf_{p_j\in\mathcal P_{n_j}}\sum_j
                 \|v_j-p_j\|_{L^2(\beta)}^2 \ge k/8 .
        \quad}                                                   \tag{TA1}
\]
Here \(\mathcal P_n\) uses angular frequencies \(0,\ldots,n\). The quotient cost arises even for arbitrary separate choices of \(p_j\) knowing the entire law. The \(b_j\) have the usual band derivative bounds \(\|\partial_\theta^l b_j\|_\infty\le C_l n_j^l\) by their degrees.

Put \(M_j=n_j+2d_j\) and
\[
       A_j=|1-\lambda^{M_j}|^2/4,\quad
       p_j^0=\prod_{h<j}(1-A_h),\qquad
       u_j=\tfrac12\lambda^{-d_j}p_j^0,\quad
       v_j=\tfrac12\lambda^{n_j+d_j}p_j^0 .
\]
Take a strictly positive polynomial probability density \(r\) on the angular circle with \(\int |1-\lambda|^2 r\,dm/4\le1/(8k)\). A sufficiently high Fejér kernel plus a sufficiently small constant mixture suffices. Set
\[
                  d\beta=\prod_{j\le k}r(\lambda^{M_j})\,dm .
\]
Choose \(d_j>100(1+\deg r)\sum_{h<j} M_h+10\), then \(n_j\) sufficiently large to meet all the inequalities, successively. The last nonconstant frequency dominates earlier choices, so \(\beta\) is a probability and \(\int A_j d\beta\le1/(8k)\), expanding the product with the one extra factor at \(j\). Consequently
\[
       \int |p_j^0|^2 d\beta\ge1-2\sum_{h<j}\int A_h\,d\beta
                                \ge3/4 .
\]
The stated width bounds hold by the degree of \(p_j^0\). The column bound follows by summing \(|b_j|^2=A_j(p_j^0)^2\le A_j p_j^0\), which telescopes.

In fact with \(\mathcal L_{n,d}\) as in R466,
\[
       v_j\in\mathcal L_{n_j,2d_j}\ominus
                        \mathcal L_{n_j,\lfloor d_j/2\rfloor}.    \tag{TA2}
\]
Test \(v_j\) against a monomial in the smaller interval. After including \(p_j^0\) and the factors before \(j\), the exponent is strictly between zero and \(M_j\): its distances to the endpoints before these additions were at least \(d_j/2\). No frequency of \(r(\lambda^{M_j})\) can cancel it. No later factor can contribute by the choices of \(d_h\). This proves orthogonality. The other term \(u_j\) satisfies the same orthogonality by shifting its central exponent downward by \(M_j\). Since \(\|v_j\|_\beta^2\ge3/16\), (TA1) follows.

## 2. The product constraint

In \(\mathcal K_\beta=H^2_\zeta(L^2(\beta))\), write \(X_\beta=\bigoplus_{n\ge0}\zeta^n\mathcal P_n\), and \(Y=\mathcal K_\beta\ominus X_\beta\). Put \(y=\sum_j\zeta^{n_j}v_j\). For **every** analytic algebra column \(N\) of arbitrary length, \(|N(0,0)|\ge\delta\),
\[
                    \|P_Y N y\|_\beta\ge\delta\|y\|_\beta.       \tag{TA3}
\]
Indeed in degree \(n_j\), the part originating from \(v_i\), \(i<j\), has angular degree interval contained in \(\mathcal L_{n_j,2d_i}\). This is because multiplication at total degree \(n_j-n_i\) adds between zero and \(n_j-n_i\) to an angular index. Since \(2d_i<d_j/2\), (TA2) makes all these terms orthogonal to \(v_j\). Project each of the indicated output degrees further onto the one-dimensional angular span of \(v_j\), retaining exactly \(N(0,0) v_j\). This proves (TA3). The same proof works with no special formula if the successive occupied distance intervals are disjoint and strictly increasing in the order of the occupied total degrees.

For the actual pair problem a scalar \(y\) obtained from R465 (RAQ4) has bounded product distance for the corresponding kernel column even if \(\|y\|\) were arbitrarily large. Thus (TA1) cannot give such witnesses. Conversely the simple bounds on degree, derivative size and pointwise squared sum of the angular transitions alone cannot prove the desired estimate. The next test is to exploit the forced interaction across **decreasing** distance indices. A multiplication at a later time can only preserve or lower the distance index in R466 (ADI2).
