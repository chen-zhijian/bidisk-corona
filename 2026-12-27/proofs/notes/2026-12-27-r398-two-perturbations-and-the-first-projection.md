# R398. Two perturbations and the first projection

27 December 2026. Endpoint. Conditional on failure only. We use the four phases of [R397 §§2,4](2026-12-27-r397-bounded-kernel-columns-detecting-first-powers.md) twice. The second perturbation uses the **rows** of an analytic matrix assembled from the first kernel **columns**. The result lowers the bound for the first projection on every original exact norming law. Every degree at least two already has a vanishing bound on that same law. These are necessary conditions, with no contradiction to failure obtained here.

## 1. Estimates

Fix \(m\ge2\) and a failing class at gap \(\delta>0\). Choose the parents of [R199 (SAP1)–(SAP2)](2026-12-26-stability-under-analytic-row-perturbations.md) before any new pullback. Use \(A=A(\mathbb D^2)\), \(\delta-o(1)\le |F|\le1\) on the closed bidisk, \(\lambda=(\inf_{FG=1}\|G\|_\infty)^{-1}\to0\) and
\[
       l=1+\log(1/\lambda),\qquad b=\lambda l(1+\log l)^2\to0.
\]
Take any exact norming probability \(\nu\), with \(X=\overline A^{L^2(\nu)}\), \(P=P_X\), \(J u=P\bar u\). As in [R099 (EN1)–(EN2)](2026-12-26-exact-norming-law-and-defects.md) and [R393 §1](2026-12-27-r393-windowed-powers-and-poisson-sweeps-of-the-minimum-column.md), the normalized minimizing column \(g\in X^m\) satisfies
\[
      |g|=1\quad\nu\text{-a.e.},\qquad Fg=\lambda,\qquad
                        M_F^*1=\lambda g .
\]
Here \(\nu\) may more generally be an exact law on the closed bidisk as in R393. A global contraction means a second norm limit of algebra contractions on the closed bidisk. Use operator norm pointwise for such arrays, Euclidean norms for rows and columns, and the Hilbert–Schmidt norm when summing squared entries of a matrix in \(L^2(\nu)\). All integrated pairings are first-argument linear. In particular \(g\) is a global contraction. Bounded members of \(X\) are multipliers.

For every \(n\ge2\) and every global row contraction \(B\) of length \(m^n\),
\[
 \boxed{\qquad
 \|J(Bg^{\otimes n})\|^2\le C b,\qquad
 \sum_{|\alpha|=n}\binom n\alpha\|J(g^\alpha)\|^2
                                     \le C_m b .\qquad}           \tag{TEP1}
\]
Constants here and below may also depend on the original class. There is no restriction on \(n\) in terms of the row or \(\lambda\). For the first projection,
\[
       \boxed{\qquad \limsup \|Jg\|^2
                \le \frac{24(m-2)}{24(m-2)+79} .\qquad}           \tag{TEP2}
\]
In particular the bound for \(m=3\) is \(24/103\). The first perturbation alone gives \((m-2)/m\). For pairs the quantitative (SAP6) is stronger. The estimates are uniform over the choices of the laws. In (TEP1) the input is the constant vector \(1\) for the multiplier adjoint. We retain [R393 (SGH4)](2026-12-27-r393-windowed-powers-and-poisson-sweeps-of-the-minimum-column.md) for arbitrary possibly unbounded second norm inputs.

## 2. The perturbation with its exact quadratic coefficient

We supply the details needed for the coefficient in (TEP2). For a global row contraction \(h\) of length \(m\), \(0<r\le1/4\) and \(\theta\in\{1,i,-1,-i\}\), there are global column contractions \(G(\theta)\) with
\[
     (F-\lambda r\theta h)G(\theta)=a\lambda,\qquad
                      a=1-C_0 b r .                              \tag{TEP3}
\]
For algebra \(h\), use the descent comparison of R199 §1 as in [R200 (PAA2)](2026-12-26-phase-averaging-the-perturbed-adjoint.md). A relative drop \(s\le1/2\) requires displacement at least \(c s\lambda/b\), and the same comparison excludes larger drops here. Enlarge \(C_0\) for strict slack. For a global limit take weak subsequential limits of the four columns at fixed input. The set of global contractions is closed convex in second norm and therefore weakly closed. Products pass to weak limits by taking a subsequence of the rows converging almost everywhere with uniform bound, and using dominated convergence after moving the rows to a test vector. Thus (TEP3) holds exactly.

Write \(G_j=\mathbb E_\theta\bar\theta^j G(\theta)\) with indices modulo four. Use
\[
 W_r=G_1/r,\quad V_r=G_{-1}/r,\quad Z_r=V_r-g h G_{-2},\quad
 E_r=r^{-2}\mathbb E_\theta\|G(\theta)-g\|_2^2 .
\]
In particular
\[
                 F W_r=\lambda h G_0,\qquad F Z_r=0 .
\]
The pairing of \(G(\theta)\) against \(g\) is \(a+r\theta\int hG(\theta)\,d\nu\). By the unit bounds and Parseval,
\[
 \|W_r\|_2^2+\|V_r\|_2^2+
        r^{-2}(\|G_0-g\|_2^2+\|G_{-2}\|_2^2)
       = E_r
       \le 2C_0 b/r-2\Re\int h V_r\,d\nu .                       \tag{TEP4}
\]
Thus \(E_r\le C\) for \(b\le r\le1/4\), by \(\|V_r\|_2\le\sqrt{E_r}\). We also have
\[
       P(W_r^*g)=J(hG_0),\qquad P(Z_r^*g)=0                      \tag{TEP5}
\]
by taking multiplier adjoints at \(1\), using \(M_F^*1=\lambda g\).

If \(hg=Bg^{\otimes n}\) for \(h\) obtained by contracting \(B\) against \(n-1\) copies of \(g\), then for \(n\ge2\) the scalar \(h V_r\) retains at least one \(g\) factor. It can be written as a global row contraction times \(g/r\), by the bound on \(G_{-1}\) and tensor contraction. Use (SAP2) as in R393 (SGH3) to get \(|\int h V_r\,d\nu|\le C b/r\). At \(r=1/4\), (TEP4) and (TEP5) give
\[
             \|J(hg)\|_2\le \|W_r\|_2+\|G_0-g\|_2
                          \le (1+r)\sqrt{E_r}\le C\sqrt b .
\]
This proves the first part of (TEP1). Apply it to the \(m^2\) words of length two. The full squared sum over words decreases with length, since the column of the operators \(M_{g_i}^*\) is a contraction. This proves the second assertion, including arbitrary moving degrees.

## 3. A linearized estimate with growing directions

Let \(b\le\rho\to0\). Average \(W_r,Z_r\) over the dyadic numbers \(\rho^{1/2}\le r\le\rho^{1/4}\), calling the results \(W,Z\). There are \(J_0\asymp\log(1/\rho)\) numbers for sufficiently small \(\rho\). In (TEP4) replacing \(V_r\) by \(Z_r\) costs \(O(r)\) because \(\|G_{-2}\|_2\le Cr\). By convexity and (TEP5) we obtain
\[
 \begin{gathered}
  FZ=0,\qquad \|W\|_2^2+\|Z\|_2^2
      \le -2\Re\int h Z\,d\nu+C\rho^{1/4},\\
  \|P(W^*g)-J(hg)\|_2\le C\rho^{1/4},\qquad P(Z^*g)=0 .
 \end{gathered}                                                    \tag{TEP6}
\]
Both columns are global limits at supremum bound \(C\rho^{-1/2}\). Moreover
\[
                 \|g^*W+ Z^*g\|_2\le C/\sqrt{\log(1/\rho)} .      \tag{TEP7}
\]
Indeed
\[
  L_r=(2/r)\mathbb E_\theta\bar\theta\,[1-\Re(g^*G(\theta))]
                            =-(g^* W_r+V_r^*g).
\]
All bracket terms are nonnegative. Their mean integral is bounded by \(1-a+r^2|\int hV_r\,d\nu|\le C r^2\) for the indicated scales. Hence \(\|L_r\|_1\le C r,\ \|L_r\|_\infty\le4/r\). The absolute inner products at \(r,s\) are bounded by \(C\min(r/s,s/r)\), giving squared norm \(O(1/J_0)\) after averaging. Replacing \(V_r\) again costs \(O(r)\).

For a row with global bound \(M\ge1\), apply this construction at \(h/M\) and multiply both outputs by \(M\). The quadratic error in (TEP6) becomes \(C M^2 \rho^{1/4}\), the projection error \(C M\rho^{1/4}\), and the error in (TEP7) becomes \(C M/\sqrt{\log(1/\rho)}\). We will take
\[
 \begin{array}{c|c|c}
       &\rho&M\\ \hline
   \text{first use}&(\log(1/b))^{-1/2}&1\\
   \text{second use}& b & C_m(\log(1/b))^{1/4}
 \end{array}                                                       \tag{TEP8}
\]
so every error tends to zero. Whenever \(\|h\|_2=O(1)\) the output second norms stay bounded by (TEP6), even at the second use. The kernel identity there is exact.

## 4. The first matrix and the two directions removed

For an \(m\times m\) analytic input \(H\), apply §3 separately to the rows \(h_i\), storing both outputs \(W_i,Z_i\) as **columns** of matrices \(W,Z\). Write \(A_0\) for the column with entries \(g^*W_i\). Below \(o(1)\) in a vector or matrix identity means second norm. Equations (TEP6)–(TEP7) give
\[
 \begin{gathered}
   \|W\|_2^2+\|Z\|_2^2\le -2\Re\int\operatorname{tr}(H Z)\,d\nu+o(1),
       \qquad F Z=0,\\
   P A_0=o(1),\qquad P\bar A_0=J(Hg)+o(1),\qquad
                      g^*Z=-A_0^*+o(1).
 \end{gathered}                                                    \tag{TEP9}
\]
In particular \(\|W\|_2\ge\|A_0\|_2\).

First take \(H=I\), with the first parameters in (TEP8), and put \(Y=I+Z\). Define the measurable orthogonal projection \(Q=d d^*\) by
\[
            d=\frac{F^*-\lambda g}{(|F|^2-\lambda^2)^{1/2}} .
\]
This uses the preserved positive parent gap and \(\lambda\to0\). In particular \(Q g=0\). Every kernel matrix \(K\) with \(F K=0\) satisfies \(\|QK\|_2\le C_\delta\lambda\|K\|_2\). Set
\[
             R=Y-g(g-A_0)^*-Q .
\]
We have \(g^*R=o(1)\), \(QR=o(1)\) and \(P A_0=o(1)\). Since \(\|W\|_2^2+\|Y\|_2^2\le m+o(1)\), orthogonal expansion gives
\[
             2\|A_0\|_2^2+\|R\|_2^2\le m-2+o(1).                 \tag{TEP10}
\]
The two subtracted units come from \(\|g-A_0\|_2^2=1+\|A_0\|_2^2+o(1)\) and \(\|Q\|_2^2=1\). This counts the pointwise normal direction of the parent as well as the column \(g\).

Let \(p=\|Jg\|^2\), \(y=P_{\bar X}g=\overline{Jg}\), using entrywise projection onto the conjugate space. Then
\[
     \langle A_0,y\rangle=p+o(1),\qquad
     \langle A_0,g\rangle=o(1),\qquad
     \|y-pg\|^2=p(1-p).
\]
Thus along any subsequence with \(p\) tending to a positive limit, that limit is strictly less than one by boundedness of \(A_0\). On such a subsequence set
\[
         L=(y-pg)/(1-p),\qquad q=\|L\|^2=p/(1-p).
\]
We have \(\langle A_0,L\rangle=q+o(1)\), so \(\|A_0\|^2\ge q-o(1)\). In (TEP10) this gives the first bound \(\limsup p\le(m-2)/m\), with the case of limit zero automatic.

## 5. Testing the rows of the first matrix

Continue on a subsequence with positive limiting \(p\). Use \(H=Y\) in (TEP9) with the second parameters in (TEP8). They are admissible since \(Y\) has bounded second norm and each row has global bound \(C_m(\log(1/b))^{1/4}\). Denote the resulting arrays by \(W',Z',A_1\). The crucial cancellation is
\[
            \int\operatorname{tr}(Y Z')\,d\nu
                    =\int\operatorname{tr}(R Z')\,d\nu+o(1).     \tag{TEP11}
\]
Indeed \(QZ'\) is small in second norm. The other term is the integral of \((g-A_0)^* Z'g\). Its \(A_0\) part is small since \(Z'g\in X^m\) with bounded second norm and \(P A_0=o(1)\). The \(g\) part vanishes exactly by \(F Z'=0\) and \(M_F^*1=\lambda g\). Thus (TEP9) completes a square with \(R^*\), giving
\[
             \|W'\|^2+\|R^*+Z'\|^2\le\|R\|^2+o(1).
\]
Put \(B_0=Rg,\ D=A_1-B_0\). The row \(g^*(R^*+Z')\) equals \(-D^*+o(1)\). It follows that
\[
               \|A_1\|^2+\|D\|^2\le\|R\|^2+o(1).                 \tag{TEP12}
\]

The same \(D\) satisfies \(\langle D,g\rangle=o(1)\) and \(P_{\bar X}D=y+o(1)\). For the first equality use \(P A_1=o(1)\) and \(g^*R=o(1)\). For the second, (TEP9) gives \(P_{\bar X}A_1=P_{\bar X}(Yg)+o(1)\), while
\[
              B_0=Yg-g+g(A_0^*g)=Zg+g(A_0^*g) .                 \tag{TEP13}
\]
Here \(P_{\bar X}(g(A_0^*g))=o(1)\), by testing against any unit analytic column via the bilinear integral. The pairing reduces to \(A_0\) against an analytic column of norm at most one, since the two factors \(g\) are contractive multipliers. This proves the assertion for \(D\). In particular \(\langle D,L\rangle=q+o(1)\). Keeping only these consequences of the two matrices yields \(3q\le m-2+o(1)\).

## 6. An extra loss from the analytic part of \(B_0\)

Write
\[
             a_0=A_0-L,\qquad d_0=D-L,\qquad
             x=\|a_0\|,\quad v=\|d_0\|,\quad z=\|A_1\|.
\]
Both residuals are orthogonal to \(L\) up to \(o(1)\). Thus (TEP10) and (TEP12) give
\[
                 3q+2x^2+v^2+z^2\le m-2+o(1).                  \tag{TEP14}
\]
The variables cannot all be small. Indeed by (TEP13), \(Zg\in X^m\) of bounded second norm and \(P A_0=o(1)\),
\[
  -\Re\langle A_0,B_0\rangle
       \le\|g^* A_0\|^2+o(1)
       \le\|A_0+B_0\|^2+o(1).
\]
The first inequality bounds the integral involving the square of \(g^*A_0\) by its absolute value. The second uses \(g^*B_0=o(1)\). Now \(B_0=A_1-D\). Substituting and expanding with \(A_0=L+a_0,\ D=L+d_0\) gives
\[
 \begin{aligned}
 q
 &\le x^2+v^2+z^2-3\Re\langle a_0,d_0\rangle
      +\Re\langle A_1,L+3a_0-2d_0\rangle+o(1)\\
 &\le x^2+v^2+z^2+3xv
                 +z\sqrt{q+(3x+2v)^2}+o(1).
 \end{aligned}
\]
Use \(z t\le2z^2+t^2/8\) to obtain
\[
        \frac78 q\le\frac{17}8 x^2+\frac92 x v+\frac32 v^2+3z^2+o(1)
                     \le3(2x^2+v^2+z^2)+o(1).                   \tag{TEP15}
\]
For the last comparison the two-variable difference has diagonal entries \(31/8,3/2\) and off-diagonal \(-9/4\), with positive determinant. Combining (TEP14) and (TEP15) gives \((79/24)q\le m-2+o(1)\), proving (TEP2).

## 7. Scope and next test

The first-degree loss for \(m>2\) remains positive. In (TEP11) the matrix \(R\) can replace the analytic direction *inside the integral* because the second columns are kernel columns. The completed square involves \(R^*+Z'\), which need not be analytic. Iterating with that array as the next perturbation is unjustified. A next test is to find an analytic matrix \(H\) that can replace \(R^*+Z'\) both in pairings with bounded kernel columns and in the projected action \(J(Hg)\), with a second norm bounded by that of the array up to vanishing error. It would also need a global bound allowing (TEP6)–(TEP8) at the chosen scale. No such simultaneous replacement, or passage from (TEP1) to a vanishing first projection, is proved here.
