# R523. The angular column quotient for doubling laws

28 December 2026. Endpoint. Working proof. Use R465–R467 and R521. We give a lower bound on the quotient for columns of **every** length. For a fixed law this controls a particular Koszul equation. The passage to the adjoint row for general lengths in R467 uses a change of law.

## 1. Target and result

Use \(z=\zeta,\ w=\lambda\zeta\), probability \(m_{\mathbb T}\) in the ray angle and probability \(\beta\) in \(\lambda\). Let \(\mathcal K_\beta=H^2_\zeta(L^2(\beta))\), \(X_\beta\) its closed subspace with coefficient \(n\) in \(\mathcal P_n=\operatorname{span}(1,\ldots,\lambda^n)\), and \(P=P_{X_\beta}\) (also componentwise). For every \(m\ge1,\ 0<\delta<1\), every bidisk algebra column \(N\) of length \(m\) with \(\delta\le |N|\le1\) on the closed bidisk, and every full-support doubling angular law of constant at most \(D\),
\[
  \boxed{\qquad
    \|(1-P)y\|_\beta\le C_{m,\delta,D}\|(1-P)Ny\|_\beta
                          \qquad(y\in\mathcal K_\beta).
          \qquad}                                                \tag{ACQ1}
\]
The norm here is the joint second norm. We use no lower density bound. We first prove a version for arbitrary laws on a restricted input with an additional cost on the **error** of analytic approximation to the product.

## 2. A derivative of the scalar input

Let \(y\) be a finite sum of \(\zeta^n y_n(\lambda)\) with \(y_n\) Laurent supported in \([-n,2n]\). Let \(K\) be any bidisk polynomial column and put \(E=Ny-K\). With \(Q_\beta\) of R521 using these specified representatives (also for Laurent polynomials), for each \(B>2\),
\[
 \|(1-P)y\|_\beta\le C_{m,\delta,B}
        (\|E\|_\beta+ Q_\beta(E)+Q_\beta(N\otimes E)).
                                                                    \tag{ACQ2}
\]
A prime denotes derivative in \(\zeta\) for fixed \(\lambda\). For any row \(Y\) with \(YN=1\), put
\[
           a_Y=Y K'-(Y N')(Y K).
\]
Direct expansion of \(K=Ny-E\) gives the exact identity
\[
           a_Y=y'-Y E'+(Y N')(Y E).                              \tag{ACQ3}
\]
This uses no derivative of \(Y\). Take \(Y_+,Y_-\) from R521 (AO4), transposed, solving in \(w,z\) respectively. On the left of (ACQ3) the two chart formulas use only \(Y,N,K\) with exactly one prime in each term. Thus at every radius, \(a_+\) has nonnegative angular support, and the ray coefficient \(n-1\) of \(a_-\) has angular support bounded above by \(n\), as in R521 §2.

On the right, \(W=(E',N'\otimes E)\) is analytic on each ray and
\[
           \int_{\mathbb D}|W|^2(1-|\zeta|)\,dA
                            \le C\int_{\mathbb T}|E|^2\,dm_{\mathbb T}.
\]
Indeed \(N'\otimes E=(N\otimes E)'-N\otimes E'\) and the weighted derivative norm follows from the monomial identity. This proves the analogue of (AO5) for \(y'-a_+\). The difference \(a_+-a_-\) is a linear combination of \(W\) with bounded coefficients having angular derivatives bounded by \(C_{m,\delta}/(1-r)\), giving exactly (AO6) with this \(W\).

For \(n\ge1\) take \(p_n\) of (AO8) using these fields, with \(\alpha>B+4\), and take \(p_0=y_0\). Then \(p_n\in\mathcal P_n\). By (AO7) the error of the first term in (AO8) is at most \(C\|E\|_\beta\) in joint second norm. For the transition, the \(\zeta^{l-1}\) coefficient of \(W\) has angular support in \([-l,2l]\). Apply (AO9) at \(2l\) using \(w_{2l}\asymp_B w_l\), where \(w_l=k_l*\beta\). Therefore (AO10) and the radial summation in R521 §6 bound the transition in joint second norm by
\[
          C\left(\sum_{l\ge1} l^{-2}
                    \|W_{l-1}\|_{2,w_l}^2\right)^{1/2}
                 \le C'(Q_\beta(E)+Q_\beta(N\otimes E)).
\]
The last step follows by the same product identity and dyadic multiplier estimate used for (AO11), since \(N\) is analytic and contractive in the ray variable. Neither its proof nor (AO9) requires nonnegative angular frequencies of the input. For fixed \(N\) in the algebra the fields in (ACQ3) are \(O_{N,y,K,\delta}((1-r)^{-1})\) by Cauchy estimates. Thus the radial integrals exist, and when the right side is finite the cutoff limit is justified by (AO10) and the summable dyadic estimate, exactly as there. For infinite right side (ACQ2) is automatic. This proves (ACQ2).

## 3. Removal of the restrictions for doubling laws

For a doubling law choose \(B\) as in (AO12). The degree \(l\) coefficients of \(E,N\otimes E\) are Laurent supported in \([-l,2l]\). Use (AO12) at \(2l\) with comparability of weights to bound both square sums by \(C_D\|E\|_\beta\) after taking square roots. Here \(\|N\otimes E\|_\beta\le\|E\|_\beta\). Infimize over \(K\) by density. This proves (ACQ1) for the restricted inputs and then their closure by truncating in the ray degree.

For arbitrary \(y\), let \(y_n^0=P_{\mathcal L_{n,n}}y_n\) in R466. By (ADI1) with slope parameter 1, the omitted part has
\[
             \|y-y^0\|_\beta\le C_{m,\delta}\|(1-P)Ny\|_\beta ,
\]
since every omitted increment has \(d>n\). This uses only the fixed-ratio transfer in R466. Apply the restricted bound to \(y^0\), using \(\|(1-P)Ny^0\|\le\|(1-P)Ny\|+\|y-y^0\|\). This proves (ACQ1). A separate check of the zero degree is that \(y_0^0\) is constant while every nonconstant direction at degree zero was already removed by (ADI1).

## 4. Which division follows

Let \(F\) be a row of length \(m\ge2\) with this gap and write \(d=\iota_F\) on the exterior powers of \(\mathbb C^m\). Identify the top power with scalars so \(d_m\) is multiplication by a signed permutation of \(F^{\mathsf T}\), a column \(N\). For every \(K\in X_\beta(\wedge^{m-2})\) with \(dK=0\) there is \(G\in X_\beta(\wedge^{m-1})\) with
\[
                    dG=K,\qquad \|G\|_\beta\le C_{m,\delta,D}\|K\|_\beta .
                                                                    \tag{ACQ4}
\]
Indeed on the rays take a bounded disk inverse \(Y_0\) measurable in the angular parameter and set \(U=Y_0\wedge K\) in \(\mathcal K_\beta\). Then \(dU=K\). Take any algebra inverse \(J\) of this fixed row, without a uniform bound. The difference \(U-J\wedge K\) is closed, hence equals \(Ny\) for \(y=J\wedge(U-J\wedge K)\) by the Koszul identity. Now \((1-P)Ny=(1-P)U\) has norm at most \(C_{m,\delta}\|K\|_\beta\). By (ACQ1) the choice \(G=J\wedge K+N P y=U-N(1-P)y\) proves (ACQ4).

For \(m=2\) this gives another proof of the right inverse bound of R521, without its common prescription across laws. For \(m>2\), (ACQ4) is one step of the complex and does not solve the scalar right hand side. Nor can one use (FAD1) of R467 directly on this class of laws. Its finite reversal changes the angular masses, and (ACQ1) has yet to be proved uniformly on finite laws. The first issue in extending (ACQ3) to the preceding step is that the derivative of a preimage is only determined modulo a varying kernel. One next test is to use a bounded mixed Koszul transition with the doubly negative quadrant removed, controlling the cost of splitting it at the homogeneous angular scale.
