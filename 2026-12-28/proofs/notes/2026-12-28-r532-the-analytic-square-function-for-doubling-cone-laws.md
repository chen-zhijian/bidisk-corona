# R532. The analytic square function for doubling cone laws

28 December 2026. Endpoint. Working proof using R531. The square function assumption in R529–530 follows from the other hypotheses. We localize both in scale and position, using cancellation relative to the actual measure before rescaling. No uniform lower bound on an individual dyadic band's share of the square function is assumed.

## 1. Statement and normalization

Use \(D_0,\kappa,\mu\) of R528–529, assuming full support doubling and (EP1), with no (LA1) assumption. For the fixed dyadic analytic cutoffs \(T_L\) of R527 and all analytic polynomials \(P\),
\[
   \boxed{\quad
       |P(0,0)|^2+\sum_L \|T_L P\|_{L^2(\mu)}^2
               \asymp_{D_0,\kappa}\|P\|_{L^2(\mu)}^2 .
          \quad}                                                  \tag{DC1}
\]
The constant term is evaluation at the center of the bidisk. By (LA3) this proves (LA1). It suffices to treat scalar polynomials and to sum components afterwards. Analytic bands of sufficiently different scales are orthogonal since their frequency differences are outside (EP1), as in R527 §1. Constants are orthogonal to all positive analytic degrees. Hence the upper bound on the right in (DC1) follows by summing the partition. We prove the other bound by contradiction.

Suppose there exist laws \(\mu_i\) and polynomials \(f_i\), with constant removed, such that
\[
        \sum_L\int |T_L f_i|^2d\mu_i=1,\qquad
                            \|f_i\|_{L^2(\mu_i)}\longrightarrow0 .  \tag{DC2}
\]
We may require the least active scale to tend to infinity. Replace \(f_i\) by \(f_i(z^q,w^q)\) for \(q=2^i\), and the law by the law of uniform independent choices of the two \(q\)-th roots of its coordinates. The spectrum restriction and both quantities in (DC2) are unchanged, with bands relabeled \(L\mapsto qL\). At distances \(r\le1/q\) the lifted ball mass is \(q^{-2}\) times the original ball mass at radius \(qr\). For \(1/q\le r\le\pi\) the mass is comparable to \(r^2\), by counting grid points for \(r\ge 4\pi/q\) and using the uniform lower bound on original radius-one masses and the grid upper bound in the intervening range. Thus the new doubling constant is controlled independently of \(i\).

## 2. Centered tests of the small total function

Write \(m_L(x)=\mu(B(x,1/L))\), using maximum angular distance. For \(\phi\in C_c^\infty(\mathbb R^2)\) use
\[
        \phi_{x,L}(y)=\sum_{k\in\mathbb Z^2}
                              \phi(L(y-x+2\pi k))
\]
in angles. Fix \(\phi_0\ge0\) of this class at least one on the unit square \([-1,1]^2\). Define
\[
 \begin{split}
  D_{\phi,L}f(x)={1\over m_L(x)}\int
       \left[\phi_{x,L}(y)-
           {\int\phi_{x,L}\,d\mu\over\int(\phi_0)_{x,L}\,d\mu}
                                  (\phi_0)_{x,L}(y)\right] f(y)\,d\mu(y).
 \end{split}
\]
For each fixed \(\phi\),
\[
              \sum_L\|D_{\phi,L} f\|_{L^2(\mu)}^2
                            \le C_{\phi,D_0}\|f\|_{L^2(\mu)}^2 . \tag{DC3}
\]
Indeed the kernels \(K_L(x,y)\) have integral zero in \(y\), support \(d(x,y)\le C_\phi/L\), magnitude at most \(C/m_L(x)\), and first derivatives in \(y\) bounded by \(CL/m_L(x)\). Constants may also depend on \(\phi_0\). For \(L\ge J\), in \(D_{\phi,L}D_{\phi,J}^*\) subtract \(\overline{K_J(y,x)}\) from \(\overline{K_J(y,z)}\) in the integral in \(z\). The resulting kernel has support \(d(x,y)\le C/J\) and magnitude at most \(C(J/L)/m_J(y)\). Doubling bounds its two absolute integrals by \(C J/L\). Taking adjoints covers the other order. Apply these estimates to the block matrix of the operator times its adjoint for finite families of scales. The dyadic row and column sums are bounded, proving (DC3).

## 3. A simultaneous selection

Write \(f_J=T_J f\) temporarily. For a sufficiently large fixed \(a\) take
\[
     M_J f(x)=\sup_y\frac{|f_J(y)|}{(1+Jd(x,y))^a}.
\]
Then
\[
           \int |M_J f|^2d\mu\le C\int |f_J|^2d\mu .             \tag{DC4}
\]
To see this reproduce \(f_J\) by a smooth band cutoff as in (LA3). Cauchy–Schwarz yields \(|f_J(y)|^2\le C\int J^2(1+Jd(y,v))^{-2a}|f_J(v)|^2 dm(v)\). Divide by the squared denominator, use the triangle inequality in multiplicative form and integrate in \(x\). The resulting weight is bounded by \(Cw_J\) by annuli. Use (LA3). The same reproducing formula, differentiated, gives
\[
        |\nabla f_J(y)|\le C J M_J f(x)(1+Jd(x,y))^a .
\]

Choose countably many smooth compactly supported tests \(\phi_j\) dense in the test function topology on increasing compact sets. For example use countable smooth approximations on boxes by finite trigonometric sums times cutoffs. Pick positive numbers \(\lambda_j\) so the weighted sum of their constants in (DC3) is finite. With \(f=f_i,\ \mu=\mu_i\) define on the product of dyadic scales (counting measure) and positions (law \(\mu_i\))
\[
 \begin{split}
       A(L,x)&=|f_L(x)|^2,\\
       B(L,x)&=\sum_{k\in\mathbb Z}(1+|k|)^{-4}
                                       (M_{2^k L} f(x))^2,\\
       E(L,x)&=\sum_j\lambda_j |D_{\phi_j,L} f(x)|^2,
 \end{split}
\]
omitting scales below one. Their integrals are \(1,\ O(1),\ o(1)\) by (DC2)–(DC4). With respect to the probability having density \(A\), the expectations of \(B/A,E/A\) are at most the respective integral bounds. Hence there are \(L_i,x_i\) with \(\alpha_i=f_{L_i}(x_i)\ne0\) and
\[
        B(L_i,x_i)\le C|\alpha_i|^2,\qquad
                     E(L_i,x_i)=o(|\alpha_i|^2).                 \tag{DC5}
\]
This uses no lower bound on \(|\alpha_i|\). We have \(L_i\to\infty\) by §1.

## 4. Limits on the tangent plane

Extend each \(\mu_i\) periodically to the plane by copying its mass in each fundamental domain, counting points on boundaries just once. Translate by \(-x_i\), dilate by \(L_i\), and divide by \(m_{L_i}(x_i)\), obtaining \(\nu_i\). These locally finite measures have uniformly bounded polynomial growth on centered balls of radii at least one. For radii up to \(\pi L_i\) this follows from doubling, and beyond use a covering by period squares and \(1/m_{L_i}(x_i)\le C L_i^{C}\). Every fixed nonempty ball has a positive uniform lower bound for all sufficiently large \(i\), by comparing the unit ball at the origin to that ball using doubling. Therefore after a subsequence the measures converge on compactly supported continuous tests, and as tempered distributions, to a positive measure \(\nu\) of full support. For the lower bound on the limit use a continuous test supported in the given ball and equal to one on a smaller ball. Their Fourier supports lie in \(C\) of R531 by (EP1) and the rescaled lattice Fourier series, so the same holds for \(\nu\).

In angles define
\[
 P_i(y)={1\over\alpha_i}
       \left[f_i(x_i+y/L_i)
                    -\sum_{J<L_i}(T_J f_i)(x_i)\right].
\]
These finite exponential sums have Fourier support in \(Q\) of R531. We give the bounds ensuring tempered compactness. For \(J=2^k L_i,\ k<0\), each rescaled term after subtraction of its value at zero has modulus at most
\[
          C 2^k (1+|k|)^2 |y|(1+2^k |y|)^a
\]
by (DC5) and the differentiated estimate after (DC4). Thus their sum has uniform polynomial growth. For \(k\ge0\) the term has size at most \(C(1+k)^2(1+2^k|y|)^a\), with Fourier support on an annulus of radii comparable to \(2^k\). Pairing against a Schwartz function gains \(2^{-2b k}\) with any fixed integer \(b\): first invert the multiplier \(|\xi/2^k|^{2b}\) on that annulus by a smooth scaled cutoff, and put \((-\Delta)^b\) on the test. The inverse cutoff convolution preserves the indicated growth bound up to a fixed factor, by its rapidly decreasing scaled kernel. Taking \(2b>a+2\) gives a common Schwartz seminorm bound for the full sum. Thus a subsequence converges weakly in tempered distributions to \(P\), by a countable dense family and these bounds.

Use the compactly supported smooth extension of \(T_1\) in R527 applied to the plane frequencies. Point evaluation after this cutoff is a Schwartz test, and
\[
                            (T_1 P_i)(0)=1 .                    \tag{DC6}
\]
Indeed the subtracted constants are killed and the original band at \(L_i\) has value \(\alpha_i\). Consequently \(P\) has Fourier support in \(Q\) and is nonconstant.

## 5. The product identity and conclusion

At finite \(i\) the product \(P_i\nu_i\) is ordinary multiplication. By the uniform seminorm bounds, (TI2) and §1 of R531, it converges in tempered distributions to \(P\nu\). For each of the selected tests (DC5) gives
\[
       \langle P_i\nu_i,\phi_j\rangle
        -\frac{\langle\nu_i,\phi_j\rangle}{\langle\nu_i,\phi_0\rangle}
                         \langle P_i\nu_i,\phi_0\rangle=o(1).
\]
This follows exactly by the periodic definition and cancellation of the subtracted constants. The denominator is at least one. Passage to the limit and density show that \(P\nu=c\nu\) for one complex constant \(c\). Apply (TI1) to \(P-c\). It must vanish, which contradicts (DC6). This proves (DC1).

Thus for **every** full-support doubling law with (EP1), R529 gives (EP2)–(EP3) for pairs, and R530 gives (TE1) for any row length. The compactness argument supplies no explicit dependence on \(\kappa,D_0\). The proof uses doubling to control both the integrals of the suprema in (DC4) and full support after rescaling. In particular it gives no estimate uniform in narrow approximations to graph-supported laws. The next issue is to separate the cost of losing full support from the freedom in choosing the analytic correction on such laws.
