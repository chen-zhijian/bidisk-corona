# R456. Scalar mixed tests and a lexicographic extremum

28 December 2026, endpoint. Unconditional working proof. Restrict the one-coordinate test of [R435](2026-12-28-r435-exact-one-coordinate-test-on-a-family-of-templates.md) to **one scalar conjugated disk function**. We obtain a different loss, strictly less than the inverse square root for each \(k\ge2\). This gives a new sufficient threshold using only scalar disk functions, and a sharp comparison on the constructed templates under hypothetical failure. We do not have the required uniform strict gain.

## 1. The constants and the implication

Use \(A=A(\mathbb D^2)\), normalized Haar, and the original closed-bidisk bounds \(\delta\le|F|\le1\) for fixed \(m\ge1,\ 0<\delta<1\). Write
\[
   T_1(F,\nu)=\sup_{\|H\|_\infty,\|b\|_\infty\le1}
                  \left|\int F H\,\overline{b(z)}\,d\nu\right|,
       \qquad H\in A^m,\quad b\in A(\mathbb D).
\]
One common pair \(H,b\) is used for the whole probability. In \(\mathbb Z^k\) call a nonzero index positive if its **last** nonzero component is positive. Let \(\mathcal H_k\) consist of \(L^\infty(\mathbb T^k)\) functions having no negative indices for this order. Set
\[
        c_k=\frac1k\sup_{B\in\mathcal H_k,\ |B|\le1}
                          \Re\sum_{i=1}^k \widehat B(e_i).          \tag{LEX1}
\]
Here the \(e_i\) are unit indices. Product Fejér means give the same supremum on Laurent polynomials in this class. We have
\[
              c_1=1,\qquad c_2=5/8,\qquad
              1/k\le c_k<1/\sqrt k\quad(k\ge2).                  \tag{LEX2}
\]
Indeed weak-star compactness gives attainment. Parseval and Cauchy–Schwarz give the upper bound, with equality requiring \(B=\sum_i w_i/\sqrt k\), impossible in the unit ball if \(k>1\). Use one monomial for the lower bound. For two variables write \(x(w_1)\) for the mean in \(w_2\) and \(y(w_1)\) for the first coefficient there. Then \(|y|\le1-|x|^2\) by Schwarz–Pick applied on a.e. section, and
\[
      \Re(\widehat B(e_1)+\widehat B(e_2))
                    \le\|x\|_2+1-\|x\|_2^2\le5/4.
\]
Equality holds with \(x=w_1/2,\ B=(x+w_2)/(1+\bar x w_2)\), which belongs to \(\mathcal H_2\).

Fix **any** initial parent \(F_*\), torus probability \(\sigma\), trace point \(a\in\mathbb D\), \(k\ge1\), collar width \(0<\alpha<1\) and error \(\epsilon>0\). As in (OCT1) write \(\lambda_0,L\) for the norms of the functional \(J\mapsto\int F_*J\,d\sigma\) on \(A^m,\mathcal L_a^m\), respectively. The latter space allows continuous dependence on the first angle, analyticity in \(w\), and requires the trace at \(w=a\) analytic in \(z\). Then we can choose the templates of (OCT5) with
\[
 \boxed{\quad
  L c_k-\epsilon\le T_1(F,\nu)
              \le L c_k+(1+c_k)\lambda_0+\epsilon,\qquad
                  \max_i|L_i(F,\nu)-L|<\epsilon .\quad}           \tag{LEX3}
\]
Here \(L_i\) is the separate physical score (OCT4). The parent is a composition with \(C_F\le C_{F_*}\) and the same closed gap and length. There is one strictly positive trigonometric polynomial density \(\rho_0\) with both marginals Haar, one \(0<r<1\), and for every sufficiently large integer \(R\)
\[
 J_i=R^i,\quad r_i=r^{1/J_i}>1-\alpha,\quad
 \rho_i=\rho_0(\zeta^{J_i},\omega^{J_i}),\qquad
       \nu=\frac1k\sum_i\operatorname{law}_{\rho_i dm_2}
                                         (r_i\zeta,r_i\omega).
\]
The parent and physical tests may vary with \(R\). In particular, on all such templates, either uniform lower bound
\[
 T_1\ge c_k+\tau,\qquad\text{or}\qquad
 T_1-\frac{c_k}{k}\sum_i L_i\ge\tau                             \tag{LEX4}
\]
with even one fixed \(k\ge2,\ \tau>0\) implies \(C_{F_*}\le(1+c_k)/\tau\) for every initial parent. Take its inverse norming law with \(\lambda_0=1/C_{F_*}\) by R351 §2 and let \(\epsilon\downarrow0\) in (LEX3). Use \(L\le1\) for the first version. All data except \(F_*,\sigma,a,k,\alpha\) may change with the error. Under failure the difference in the second version can tend to zero, with its leading term attained up to vanishing error. This last statement uses both inequalities of (LEX3) and is conditional.

## 2. A scalar bound for separated analytic bands

Suppose \(k,r\) are fixed and \(a_i\) are scalar analytic contractions on the disk with orders at zero at least \(J_i\). For every contractive disk algebra \(b\),
\[
    \frac1k\left|\sum_i\int_{\mathbb T}
                        a_i(\zeta)\overline{b(r_i\zeta)}\,dm\right|
                   \le c_k+o_R(1) .                              \tag{LEX5}
\]
The error is uniform in all functions. Move the radial dilations onto the \(a_i\)'s. Replace each \(a_i(r_i\cdot)\) by its Fejér polynomial \(p_i\) of order \(N_i=\lfloor\sqrt R\,J_i\rfloor\). This is contractive, supported in \([J_i,N_i]\), and the second-norm error is at most
\(\sup_{n\ge0} r^{n/J_i}\min(1,n/(N_i+1))=O_r(R^{-1/2})\) by the coefficient formula.

Given \(\zeta\) of Haar law, independently choose \(w_i\in\mathbb T\) of Poisson law at \(p_i(\zeta)\), allowing a point mass on the circle. Denote the marginal law of \(w\) by \(\mu_R\), and weight that law by the conditional expectation of \(b(\zeta)\) given \(w\) to get \(\Lambda_R\). Thus \(|\Lambda_R|\le\mu_R\). For any fixed nonzero multi-index, the conditional moment of \(w^\beta\) given \(\zeta\) is the product of \(p_i^{\beta_i}\) at positive entries and \(\bar p_i^{-\beta_i}\) at negative ones. Its Fourier support in \(\zeta\) has the strict sign of the last nonzero entry for large \(R\), since \(N_{i-1}/J_i\to0\). Consequently \(\mu_R\) tends weakly to Haar. For every negative index \(\beta\), the integral of \(b(\zeta)\bar w^\beta\) is zero for sufficiently large \(R\), as the conditional factor has strictly positive support. Any weak limit of \(\Lambda_R\) therefore has density \(B\in\mathcal H_k,\ |B|\le1\) against Haar. This uses domination against all continuous tests before passing to the limit. Since
\(\widehat\Lambda_R(e_i)=\int b\bar p_i\,dm\), (LEX1) proves (LEX5) by compactness, including uniformity by the same argument on any proposed violating sequence. The independent Poisson choices are just for this proof. No replacement of the actual sampling law by a product is assumed.

## 3. Producing the bands with norm \(L+\lambda_0\)

Use R435 §2 with its notation for the gates, the pushed-forward probability, the row \(f\) after the automorphisms, the smoothed positive probability density \(P\), the product Fejér kernel \(K\) of degree \(N\), and
\[
          (X_i,Y_i)=\Pi(\zeta^{J_i},\omega^{J_i}),\qquad
          \Pi(z,w)=(z^M w,zw^M),\quad M>N .
\]
All small errors in this section can be prescribed with \(k\) fixed. We choose the finite tests for (OCT5) and include the test for §4 of this note. First the gates and automorphisms are fixed, next the finite approximations and smoothing, then \(K,M\), then the additional powers of §4, then \(r\) close to one and finally \(R\) large. In particular (OCT8) permits replacing \(F(r_i\zeta,r_i\omega)\) by \(f(X_i,Y_i)\) with a uniformly small error in each pairing. No approximations of an arbitrary testing column are used here.

The functional \(J\mapsto\int fJ P\,dm_2\) on \(\mathcal L_0^m\) and on \(A^m\) has norm at most \(L+o(1)\) and \(\lambda_0+o(1)\) respectively by the rotation estimate of R435 §2. Extend the two functionals separately to continuous columns on the torus without increasing their norms, obtaining row measures \(S,T\) of those variation bounds. Their difference annihilates \(A^m\). For any scalar disk test \(b\) and analytic column \(H\) write \(H_i=H(r_i\zeta,r_i\omega)\). The contraction
\[
        D_i(y)=\int K(y/(X_i,Y_i)) H_i\overline{b(r_i\zeta)}\,dm_2
\]
belongs to \(\mathcal L_0^m\) by the second-frequency check of R435 §3. Indeed the compressed indices \((u,v)\) obey \(u+Mv\ge0\), which on the box means \(v>0\) or \(v=0,\ u\ge0\). Moving \(K\) onto \(fP\) costs \(o(1)\) by its choice there. The physical pairing is thus, up to \(o(1)\),
\[
 \int D_i\,dS\quad\text{with row-column pairing understood}
       \ =\ \int ((K*S)(X_i,Y_i)) H_i
                                   \overline{b(r_i\zeta)}\,dm_2 .  \tag{LEX6}
\]
The pullback of \(K*T\) contributes at most \(\lambda_0+o(1)\) in modulus by positivity and invariance of Haar.

Put
\[
       a_i(\zeta)=\int_{\mathbb T}
                     ((K*(S-T))(X_i,Y_i)) H_i\,dm(\omega).
\]
For every fixed \(\zeta\) the integral of \(K(y/(X_i,Y_i))\) in \(\omega\) is one, since \(u+Mv\ne0\) on the nonzero box. Thus \(\|a_i\|_\infty\le L+\lambda_0+o(1)\). Moreover \(a_i\) is analytic with order at least \(J_i\). In the convolution only frequencies with \(u>0\) or \(v>0\) can occur, by annihilation. To survive integration against analytic \(H_i\) in the second coordinate one needs \(u+Mv\le0\). This forces \(v\le0,\ u>0\), hence \(Mu+v\ge1\). The frequency after pulling back is at least \(J_i\) in the first coordinate, and multiplication by \(H_i\) cannot decrease it. Apply (LEX5) to these common-bound functions after scaling. This proves the upper inequality in (LEX3). The two extensions were used to retain \(L\) in the leading term and analyticity in the first angle at the same time.

## 4. Matching the leading term

Take a contractive Laurent polynomial \(B\) as in (LEX1) with the objective within a small error. Rotate the individual variables so that its first coefficients are nonnegative. Choose a polynomial \(D\) in the transported trace class approximating its near optimizer for \(L\) as in R435. It is contractive with spectrum (OCT6), and \(\Re\int fDP\,dm_2\ge L-o(1)\). Choose a positive integer \(n\) so large that \(z^n D(\Pi(z,w))\) is analytic and that the first-coordinate degrees in a fixed uniformly accurate trigonometric approximation to \((fDP)\circ\Pi\) have absolute value \(<n\). The latter step involves only fixed continuous data. Use
\[
       b(z)=B(z^{nJ_1},\ldots,z^{nJ_k}),\qquad
       H(z,w)=\sum_i e_i(z,w) z^{nJ_i} D(X_i,Y_i)
\]
where \(e_i\) in this formula are the analytic gates in (OCT7), and now the monomials \(X_i,Y_i\) are evaluated at \(z,w\). The last-index sign of every nonconstant monomial in \(B\) gives a positive power of \(z\) for sufficiently large \(R\). Thus \(b\) is analytic and contractive. Each summand before the gate in \(H\) is an analytic contraction, and the gates have absolute sum at most one. This is a single admissible test pair.

At circle \(i\), retain just its own ungated column by (OCT8), with small mean error. Terms of \(b\) having last index \(>i\) are uniformly small at radius \(r_i\) as \(R\to\infty\), since their power divided by \(J_i\) tends to \(+\infty\). For the other terms and the retained column use torus values with uniformly small error by taking \(r\) sufficiently close to one before increasing \(R\). After the parent replacement (OCT8) the remaining product before the character factors is \(((fDP)\circ\Pi)(\zeta^{J_i},\omega^{J_i})\). Use the fixed trigonometric approximation above. A surviving index \(\beta\) from \(B\) must satisfy
\[
               n\sum_{j<i}\beta_j J_j
                 =\big(v+n(1-\beta_i)\big)J_i,
                    \qquad |v|<n
\]
for a first frequency \(v\) of that approximation. For large \(R\) the left side is smaller in modulus than \(J_i\), so both sides vanish. Lacunarity on the fixed finite list gives \(\beta_j=0\) for \(j<i\), and then \(\beta_i=1,\ v=0\). The second frequency must also vanish. This leaves precisely \(\overline{\widehat B(e_i)}\int fDP\,dm_2\) up to the prescribed errors. Averaging proves the lower bound of (LEX3), and the finite choices for (OCT5) still give the score assertion. This construction shows that the scalar limitation really occurs in the common physical test. It does not use an independent choice of \(b\) at each radius.

A next check is the asymptotic size of \(c_k\). A pointwise contraction in the scalar lexicographic class is constrained at each step by a whole analytic disk with the previous value as its center. The resulting constants apply only to scalar testing. A lower bound for general column tests need not pass to this subclass.
