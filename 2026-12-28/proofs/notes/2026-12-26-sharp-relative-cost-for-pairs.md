# The sharp relative cost for pairs on pullbacks

26 December 2026. Continue the question in [The cost on analytic subdomains](2026-12-26-cost-on-analytic-subdomains.md). Suppose \(m=2\), \(\delta\le|F|\le1\) on the closed bidisk, \(S_z\le1\) and \(K(F)\to\infty\) along the tests. We use a **different norming measure** and the relative cost
\[
       K_*(F)=\inf_{Fu=1}\ \sup_{\overline{\mathbb D}^2}\frac{|u|}{|F|},
 \qquad K(F)\le K_*(F)\le\delta^{-1} K(F).                        \tag{RC1}
\]
Columns are in the algebra. The same infimum holds using bounded analytic columns on the open bidisk, by dilating, then dividing by the scalar pairing and using uniform continuity of \(F\) and the gap. The supremum in the definition uses the full bidisk. In what follows the error constants may depend on \(\delta\).

There are regular positive polynomial probabilities \(\sigma\), with \(X\) representing 1 in the Wold model and \(\|M_F^*1\|\to0\), such that **for every family in (AC1)**,
\[
 \boxed{\quad \sum_i t_i D_X(\phi_i)
            \left(1-\frac{K_*(F_{\phi_i})}{K_*(F)}\right)=o(1).\quad}
                                                                    \tag{RC2}
\]
All summands are nonnegative. The same \(\sigma\) works separately in each coordinate. The loss of \(C_0\) in (AC1) is avoided by using a scalar analytic parameter for the whole kernel and the corresponding norm. This does not imply a sharp ratio for the ordinary unweighted cost.

## 1. The scalar phase and its measure

Write \(J F=(-F_2,F_1)^{\mathsf T}\) and let \(\lambda=1/K_*(F)\). Take \(F g=\lambda\) with \(\sup |g|/|F|\le1+o(1)\). Define the continuous scalar
\[
     h=(J F)^*g/|F|^2,\qquad
           g=h J F+\lambda F^*/|F|^2.
\]
Thus \(|h|\le1+o(1)\), and there is an analytic row \(V=h F+O_\delta(\lambda)\), obtained by rotating \(g\) back. The boundary distance of \(h\) to the algebra tends to one. To prove this take an algebra \(d\) with \(\|h-d\|_{\mathbb T^2}\le2\). On every disk in the bidisk with distinguished boundary in \(\mathbb T^2\), the restriction of \(h\) differs by at most \(C_\delta\lambda\) from an analytic algebra function by multiplying the restriction of \(V\) by a disk inverse of the restricted \(F\). Here we use disk algebra maps, in particular pairs of disk automorphisms through each interior point. The maximum principle therefore gives
\[
          \|h-d\|_{\overline{\mathbb D}^2}
                     \le\|h-d\|_{\mathbb T^2}+2C_\delta\lambda .
\]
Use (RC1) with \(g-d J F\) to conclude. The disk argument also appears in [045, (6)](../../output/pdf/bidisk-corona-2026-12-24/notes/045-trace-powers-and-corona-measures.tex).

Choose a complex norm-one measure annihilating the algebra with integral against \(h\) equal to its boundary distance. Convolve with a product Fejér approximate identity, sufficiently fine for this individual \(h\), to obtain a polynomial density \(l\) annihilating the algebra with \(\int |l|dm_2\le1,\ \int h l\,dm_2=1+o(1)\). Majorize \(|l|\) by a strictly positive trigonometric polynomial of integral \(1+o(1)\), by uniform approximation with an added positive constant. Normalizing that polynomial gives \(\sigma\). Then \(l\,dm_2=\bar y\,d\sigma\) for a scalar \(y\) with \(|y|\le1+o(1)\) and
\[
    y\perp\mathcal H_\sigma,\qquad
    \|h-y\|_{L^2(\sigma)}+
         \|1-|h|^2\|_{L^2(\sigma)}=o(1),\qquad \|M_F^*1\|=o(1).  \tag{RC3}
\]
Use near equality in Cauchy–Schwarz, then \(\bar y V= F+o_{L^2}(1)\) and annihilation for the last claim. Thus (P3) applies.

## 2. A pair of vectors with opposite orientations

Denote by \(Y\) the strictly negative Wold part of \(y\), extended anti-analytically into the disk. More explicitly the closure of \(\bigcup_{k\ge0} z^{-k}\mathcal H_\sigma\) is unitarily \(L^2(dm;\mathcal W)\) by the extended Wold correspondence. Project \(y\) onto this subspace and take its Wold function, which has only strictly negative indices by (RC3). The physical representative of this boundary function differs from \(h\) in \(L^2(\sigma)\) by \(o(1)\). Indeed \(h(\zeta,w)\) is uniformly within \(C_\delta\lambda\) of a function analytic in \(w\), using the inverse for \(F(\zeta,\cdot)\). This can be done measurably by finitely many local choices of disk inverses. The resulting bounded function is in the indicated closure by the equivalence with product \(L^2\) for this individual test and the absence of negative \(w\)-indices. Orthogonal projection and (RC3) prove the assertion. Below denote this physical representative of \(Y\) by \(y_-\).

Write \(S(b)=A_w(b)\). For each \(b\) take a bounded frozen disk inverse \(R_b(w)\) of \(F(b,w)\) and set
\[
       r_b(w)=V(b,w)R_b(w),\qquad T_b=r_b(S(b)).
\]
Then \(\|r_b-h(b,\cdot)\|_\infty\le C_\delta\lambda\), and \(\|T_b\|\le1+o(1)\). For any positive measure \(\omega\) on the disk satisfying \(\int P_b\,d\omega(b)\le C\) on the circle, we have uniformly
\[
 \int\big(\|T_b X(b)-Y(b)\|^2+
          \|T_b^* Y(b)-X(b)\|^2\big)d\omega(b)=o(1).
                                                                    \tag{RC4}
\]
Use (P2) with \(Q_b=F H_b\) and \(\lambda\sup_b\|H_b\|_\infty=o(1)\). Put \(p_b=V H_b\). Then
\[
      \|p_b-h Q_b\|_\infty=o(1),\quad
      \|p_b\|_\infty\le1+o(1),\quad
      \|A_{p_b}(b)-T_b\|=o(1).
\]
To see the last assertion, first freeze the first variable, where \(Q_b(b,\cdot)=1\), then use disk contractivity.

For a unit wandering vector \(v\), the scalar pairing of \(Y(b)-A_{p_b}(b)X(b)\) with \(v\) is the integral of \(\bar v(y_- -p_b)\) against \(\sigma_b=P_b\sigma\). The pairing of \(A_{p_b}(b)^*Y(b)-X(b)\) with \(v\) is the analogous integral of \(\bar v(\overline{p_b}y_- -1)\). Indeed \(A_{p_b}^*Y\) is anti-analytic on the boundary. The physical fiber pairing extends to the bilateral space by shifting and taking limits. In both expressions replace \(y_-\) by \(h\), and \(p_b\) by \(h Q_b\). For the second use (RC3) to replace \(|h|^2\) by 1. The integrated squared errors are \(o(1)\), independently of \(v\), by the Poisson bound on \(\omega\), the uniform norm bounds and \(\int|v|^2d\sigma_b=1\). The remaining terms use
\[
                \int |1-Q_b|^2|v|^2d\sigma_b\le 2\varepsilon
\]
from (P2), paired against \(h\) or 1. Their integrated squares are \(O_C(\varepsilon)\). These are pointwise norm bounds before integrating, so the supremum over unit \(v\) is allowed. This proves (RC4). In particular,
\[
      \int\big|\|X(b)\|^2-\|Y(b)\|^2\big|d\omega(b)=o(1)          \tag{RC5}
\]
by the two near contractions and the uniform integrated squared norms.

## 3. Transport and an actual annihilator

Use the notation of (AC7) with this \(Y\). The same argument gives
\[
       \mathbb E\|T_c\Delta X-\Delta Y\|^2=o(1),\qquad
          \mathbb E\|\Delta X\|^2-\mathbb E\|\Delta Y\|^2=o(1).   \tag{RC6}
\]
For clarity, at \(a\) the analytic multiplier \(A_{p_a}\) has \(A_{p_a}(a)X(a)\) close to \(Y(a)\) in the integrated squared norm by (RC4). Its bound \(1+o(1)\) and (RC5) give the same estimate at \(c\) with input fixed at \(X(a)\), by the mean value property. Also
\[
            \|A_{p_a}(c)-T_c A_{Q_a}(c)\|=o(1)
\]
by freezing \(p_a\) at \(c\) and using \(r_c\). The integrated squared norm of \((I-A_{Q_a}(c))X(a)\) is \(o(1)\) by (P2) at \(a\). Subtract from (RC4) at \(c\), and use (RC5) at both centers for the second assertion.

Let \(\mathcal V,\mathcal U\) denote the physical wandering functions with constant Wold vectors \(\Delta X,\Delta Y\), respectively, depending on \(i,\xi\). Define a complex measure \(\nu_i\) on the new torus by
\[
        \int f\,d\nu_i=
           \int_{\mathbb T}\int_{\mathbb T^2}
               \overline{\mathcal U}\,f(\xi,w)\,\mathcal V\,
                                      d\sigma_c\,dm(\xi).
\]
It annihilates the algebra **exactly**. For analytic \(f\) the inner integral is
\(\Delta Y^* f(\xi,S(c))\Delta X\), the boundary value of an analytic scalar vanishing at zero. Both vectors are now in the **same wandering space**. In particular
\[
 \|\nu_i\|_{\rm TV}\le\sqrt{D_X(\phi_i)D_Y(\phi_i)},\qquad
 \sum_i t_i\Re\int h(\phi_i(\xi),w)\,d\nu_i
                         =\sum_i t_i D_X(\phi_i)+o(1).           \tag{RC7}
\]
For the equality replace \(h(c,\cdot)\) by \(r_c\) and use (RC6). This use of \(r_c\) needs no analytic dependence on \(c\). Also \(\sum t_i\|\nu_i\|_{\rm TV}\le\sum t_i D_X(\phi_i)+o(1)\). All estimates apply uniformly to subfamilies. The equality in (RC7) can equivalently be seen from the summed squared error in \(\mathcal U-h(c,w)\mathcal V\), which is \(o(1)\) by expansion using (RC6) and the near contraction bound for \(h\).

Finally take \(F_{\phi_i} u_i=\lambda\) with \(\sup |u_i|/|F_{\phi_i}|\le K_*(F_{\phi_i})/K_*(F)+o(1)\). The difference \(g\circ\phi_i-u_i\), with \(w\) unchanged, is an algebra multiple of \(J F_{\phi_i}\), by any individual algebra inverse. Consequently \(h\circ\phi_i\) differs by an algebra function from \((J F_{\phi_i})^*u_i/|F_{\phi_i}|^2\). The latter has supremum norm at most the stated cost ratio plus \(o(1)\). Apply (RC7) and
\[
 \sum_i t_i\left|\sqrt{D_X(\phi_i)D_Y(\phi_i)}-D_X(\phi_i)\right|=o(1).
\]
For this last estimate use (RC6) on the two subfamilies where \(D_X\ge D_Y\) and \(D_X<D_Y\), and \(|\sqrt{rs}-r|\le|s-r|\) for nonnegative \(r,s\). This proves (RC2).

The result compares different restrictions of one norming sequence. No estimate on the absolute size of \(K_*(F)\) follows from this comparison alone.
