# R386. Sharp degree-free transfers with powers of the inner derivative

27 December 2026. Endpoint. Working proof. We sharpen [R381 (NED4)](2026-12-27-r381-degree-free-division-for-the-inner-derivative.md) at the cost of extra copies of the inner derivative. At a bounded ratio the number of copies and both budgets are uniform. For an unbounded ratio the number of copies grows at most polynomially in that ratio. The column has the same logarithmic exponent as on the coordinate disk. The two-axis coefficient retains the strict gain of R240 for \(s>1\). This will allow quotient weights on general covers.

## 1. Statement

Use \(A=A(\mathbb D^2)\), fixed \(m,\delta\), a parent \(F\in A^{1\times m}\) with \(\delta\le |F|\le1\) on the closed bidisk, Euclidean norms, and one or both distinct axes \(x\). Let \(p\) be the number of axes, \(s=S_z=S_w\ge1\), and let \(B_p^*\) be the constants of [R384 (ASC1)](2026-12-27-r384-additive-scalar-division-on-finite-blaschke-covers.md). Fix \(\epsilon>0,\ \gamma>1-(2/\pi)\arcsin(1/s)\). When \(s<1\) use uniform inversion instead.

Given a real \(L\ge1\), choose a positive integer \(M\le C_{\epsilon,\gamma}(1+L)^{C_{\epsilon,\gamma}}\). For each axis let \(B_x\) be any nonconstant finite Blaschke product and \(C_x\) the inner factor of its derivative. For **all** integers
\[
             k_x\ge0,\qquad 1\le D_x\le L(1+k_x)
\]
we have, with algebra coefficients,
\[
 \boxed{\begin{aligned}
        \prod_x C_x^M B_x^{k_x}
            &= F G+\left(\prod_x B_x^{D_x}\right)H,\\
        \|H\|_\infty &\le B_p^*+\epsilon,\qquad
        \|G\|_\infty\le C_{\epsilon,\gamma}[1+\log L]^\gamma .
 \end{aligned}}                                                    \tag{SDT1}
\]
All constants may depend on \(m,\delta\). The choice of \(M\) precedes every product, exponent and parent, and any larger integer works. Products and powers always refer to the indicated single coordinate. In particular the result includes postcomposition of each \(B_x\) with arbitrary automorphisms, which does not change its critical factor up to phase. We do not divide a column by \(C_x\).

The following proof uses the R384 evaluation pair twice. It resolves a problem with applying a single small fixed power at a zero of \(B\) when \(k\) tends to infinity. The sublevel of \(B^D\) can then require charts near the entire image circle. A portion of the preceding exponent makes the angular localization analytic.

## 2. A local statement on an image fiber

Write \(B,C,E,E^\#\) on one axis as in R384 §2. Use \(\rho\) for pseudohyperbolic distance and \(\phi_a(u)=(u-a)/(1-\bar a u)\). Fix an interior value \(\lambda\) of the image disk. For parameters \(0<\tau,\eta<1/4\) there is \(\kappa>0\), with \(1/\kappa\) bounded by a fixed polynomial in \(1/\tau,1/\eta\), and a finite list of points \(a_i\in\mathbb D\) with disk algebra weights \(w_i\) such that
\[
 \begin{gathered}
     \sum_i w_i=C,\qquad \sum_i |w_i|\le1,\\
     |C(x)|>1-\kappa,\quad \rho(B(x),\lambda)\le1-\tau
       \quad\Longrightarrow\quad
       \sum_i |w_i(x)|\,|\phi_{a_i}(x)|^J\le 2\eta
       \quad (J\ge 2\tau^{-1}\log(1/\eta)).
 \end{gathered}                                                    \tag{SDT2}
\]
Here \(x\) is interior for the implication. Constants are independent of the value \(\lambda\).

Take all roots \(a_i\) of \(B=\lambda\) for which
\[
       h(a_i)=\frac{(1-|a_i|^2)|B'(a_i)|}{1-|B(a_i)|^2}
                                \ge 1-\omega ,
\]
with \(\omega=c_1\eta^4\) for a sufficiently small absolute \(c_1\). They are simple. Their separation products are at least \(1-\omega\), by the derivative formula at each zero of \(\phi_\lambda\circ B\), dropping the other roots. Put \(e_i=E(a_i)^*/|E(a_i)|\). These are normalized model kernels up to phase. They need not be orthogonal for interior \(\lambda\), since their unnormalized kernel pairings are \((1-|\lambda|^2)/(1-\bar a_i a_j)\).

For any coefficients \(b_i\),
\[
        \left\|\sum b_i e_i\right\|\le A_0\|b\|_2,\qquad
                 A_0\le1+c\sqrt\omega .
\]
Indeed the normalized model kernels at those points have the same Gram matrix, up to phases, as the normalized Hardy kernels by cancellation of \(1-|\lambda|^2\). Use [Earl's interpolation bound as stated in Gorkin, McCarthy, Pott and Wick, Theorem 2.2](https://arxiv.org/pdf/1404.3088#page=2), which permits the constant
\(((1+\sqrt{1-(1-\omega)^2})/(1-\omega))^2\).
Interpolate arbitrary signs, apply the multiplier adjoint to the corresponding signed kernel sum to remove the signs, square and average. One may take a limit in the interpolation budget. The bound applies also to finite lists, either directly or by appending a sequence tending to a boundary point with each successive root arbitrarily far in pseudohyperbolic distance from all earlier ones and summable losses in the products. The cases of zero and one selected point need no interpolation.

Take fixed positive semidefinite matrices
\[
     W_i=e_i e_i^*/A_0^2,\qquad W_0=I-\sum_{i\ne0} W_i,
                 \qquad w_i=E W_i E^\# .
\]
Give the extra index zero the arbitrary center \(a_0=0\). The sum identity in (SDT2) follows from R384, and the absolute bound follows from Cauchy–Schwarz applied with \(W_i^{1/2}\).

To prove localization, suppose the two premises of (SDT2) hold. By (NED1), \(h(x)\ge |C(x)|\). Move \(x\) and \(B(x)\) to zero by disk automorphisms and choose phase so the new function is \(z g(z)\) with \(\|g\|\le1,\ g(0)=h(x)>1-\kappa\). On \(|z|\le 1-\tau/2\), Schwarz–Pick gives \(|1-g(z)|\le4\kappa/\tau\). If \(\kappa\le\tau^2/16\), Rouché's theorem gives a root \(a_i\) of \(B=\lambda\) within distance \(1-\tau/2\) from \(x\). Apply Schwarz–Pick to \(C\), after a phase rotation at \(x\), to get \(|C(a_i)|\ge1-4\kappa/\tau\), so that the root is selected for \(4\kappa/\tau\le\omega\). Moreover
\[
         E(a_i)e_i=|E(a_i)|\ge |C(a_i)|,\qquad
                    |E(x)e_i|\ge1-16\kappa/\tau^2
\]
by the same estimate. Thus \(E(x)W_i E(x)^*\ge1-\eta^2\) if \(c_1\) and then \(c_2\) are sufficiently small, with \(\kappa=c_2\omega\tau^2\). The sum of moduli of all other weights is at most \(\eta\) by Cauchy–Schwarz. The selected power is at most \(\eta\), proving (SDT2).

## 3. Localization with an unbounded preceding power

Work on one axis with \(0\le k,\ 1\le D\le L(1+k)\). Put \(b=\lceil k/2\rceil,\ m_0=\lfloor b/2\rfloor+1,\ N=4m_0\). There is a finite list of disk points \(\alpha_i\) and disk algebra coefficients \(d_i\) such that, for integers \(M,J\ge2\) bounded polynomially in \(1/\eta,1+L\),
\[
 \begin{split}
    &\sum_i d_i=C^{M-1}B^b,\qquad \sum_i |d_i|\le1,\\
    &\sum_i |d_i(x)|\,|\phi_{\alpha_i}(x)|^J\le3\eta
                             \qquad (|B(x)|^D\le1/2).
 \end{split}                                                       \tag{SDT3}
\]
Once fixed, larger \(M,J\) also work, multiplying all coefficients by the extra power of \(C\). Neither integer depends on \(k,D,B\).

For the \(N\)-th roots of unity \(\zeta_j\), put
\[
 \begin{split}
      K_{m_0}(v)&=\sum_{|l|<m_0}(1-|l|/m_0)v^l,\qquad
      A_j(u)=N^{-1}u^b K_{m_0}(\bar\zeta_j u),\\
      \lambda_j&=(1-1/m_0)\zeta_j .
 \end{split}
\]
These are polynomials in \(u\) after clearing powers in \(A_j\), and \(\sum_j A_j=u^b\). On the circle the kernels are nonnegative, so the sum of moduli is one. Removing the common power at zero and using the maximum principle on the vector in first norm gives
\[
       \sum_j |A_j(u)|\le |u|^{b-m_0+1},\qquad
       |A_j(u)|\le \frac{4}{N m_0 |1-\bar\zeta_j u|^2}.
\]
The second estimate uses \(K_m(v)=v^{1-m}(1-v^m)^2/[m(1-v)^2]\). When \(b=0\), the zeroth power is one everywhere.

For \(R\ge4\), the sum over \(|u-\zeta_j|>R/m_0\) is at most \(c/R\). Indeed for each dyadic annulus of distances \([r,2r]\) above this threshold there are at most \(c N r\) centers, by spacing (with no centers for \(r>2\)). Sum the second bound. Fix \(R\le c'/\eta\) large enough for this tail to be at most \(\eta\). When \(|u|^D\le1/2\) we have
\[
       1-|u|\ge1/(2D)\ge c/(L m_0).
\]
For the remaining centers \(|1-\bar\lambda_j u|\le (1+R)/m_0\), hence
\[
       1-\rho(u,\lambda_j)\ge c/[L(1+R)^2]=:\tau
\]
with a sufficiently small absolute \(c\). This includes \(m_0=1\).

Apply (SDT2) separately for every \(\lambda_j\) and use the combined indices \((j,i)\), taking
\[
          d_{ji}=C^{M-2} A_j(B)\,w_{ji},\qquad
                          \alpha_{ji}=a_{ji}.
\]
Choose \(J\) the least integer at least \(2\tau^{-1}\log(1/\eta)\), and \(M=2+\lceil\kappa^{-1}\log(1/\eta)\rceil\). If \(|C|\le1-\kappa\), the extra factor alone bounds the sum by \(\eta\). Otherwise apply (SDT2) on the retained centers and the tail bound on the others. This proves (SDT3).

## 4. Exact correction and the parameter order

Set \(Q=\prod_x B_x^{D_x}\) and reserve
\[
                         P=\prod_x C_x B_x^{k_x-b_x}.
\]
By (NED4)–(NED5) on each axis we have \(P=F V+Q W\) with
\[
           \|V\|+\|W\|\le c_{m,\delta}(1+\log L)^2=:K_L .
\]
Indeed \(D_x/(1+k_x-b_x)\le 2L\). For two axes substitute the second identity in the remainder of the first after multiplication by the second target. We can take \(K_L\ge1\). This is the only use of the preliminary lift, which need not have a sharp last coefficient.

Take \(0<\eta<1/4\) sufficiently small in terms of \(\epsilon,s,K_L\), as specified below. Form (SDT3) on each axis with the same \(M,J\). For each tuple of indices use [R366 (DAG1)–(DAG2)](2026-12-27-r366-analytic-weights-for-arbitrary-blaschke-delays.md) at one point per axis, without a preceding power, to write
\[
  1=F X_{\mathbf i}
          +\left(\prod_x\phi_{\alpha_{x i_x}}(x)^J\right)Y_{\mathbf i},
 \qquad
  \|X_{\mathbf i}\|\le c_{\epsilon,\gamma}[1+\log J]^\gamma,\qquad
             \|Y_{\mathbf i}\|\le B_p^*+\epsilon/2 .
\]
Multiply by \(\prod_x d_{x i_x}\) and sum. The new column \(X\) has the same bound. The remainder \(T\) has norm at most \(B_p^*+\epsilon/2=:A_1\), and on the union of the \(|B_x|^{D_x}\le1/2\) it has modulus at most \(3\eta A_1\), by (SDT3) on the indicated axis and the absolute bound on the other. Apply R366 (DAG6)–(DAG7) to write
\[
                   T=U+Q T_1,\qquad \|U\|\le c_0\eta A_1
\]
for an absolute \(c_0\). By inner modulus \(\|T_1\|\le A_1+\|U\|\). Multiply the summed equation by \(P\) and use the reserved identity just on \(P U\). This gives (SDT1) with
\[
                   G=P X+V U,\qquad H=P T_1+W U .
\]
Choose \(\eta=\min(1/8,\epsilon/[2c_0 A_1(1+K_L)])\), increasing \(c_0\) if needed. Thus the correction to the column costs at most \(\epsilon/2\) and the required coefficient bound follows. Both \(M,J\) remain polynomially bounded in \(1+L\) with constants allowed in (SDT1), so \(1+\log J\le C_\epsilon(1+\log L)\).

**Checks.** When \(k=0\) the construction has only the central image value and uses no negative powers. When \(B=x^d\) the target is \(x^{M(d-1)+dk}\), so the theorem does not give undelayed division on \(x^d=0\). A shift \(B=\phi_a(x^d)\) retains the factor \(x^{M(d-1)}\) up to phase, even for tiny nonzero \(a\). Thus the small-shift obstruction in R232 is respected. For fixed \(L\) the same exponent \(M\) works at all dyadic indices. This last point allows clearing denominators at a cost depending on recursion depth rather than on the largest index.
