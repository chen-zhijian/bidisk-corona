# R397. Bounded kernel columns detecting first powers

27 December 2026. Endpoint. Working proof conditional on failure. We obtain a single bounded algebra column in the kernel of the parent with a signed estimate at every near-minimum vector. This strengthens the detection of large second Koszul costs in [R200 (PAA4)–(PAA6)](2026-12-26-phase-averaging-the-perturbed-adjoint.md). A second use of the construction represents the scalar product with the normalized inverse by two kernel pairings on the original law.

## 1. Uniform kernel test

Use the selected parents, notation, representations and dilation of [R395 §§1,3](2026-12-27-r395-decay-of-symmetric-powers-at-the-bottom.md). Thus \(F\) has closed bidisk gap \(\delta-o(1)\), upper bound one, fixed length \(m\), reciprocal algebra inverse cost \(\lambda\to0\), descent parameter \(b=\lambda l(1+\log l)^2\), \(l=1+\log(1/\lambda)\). Take an algebra column \(g\) of norm at most one with \(Fg=c\lambda\) where \(1/2\le c\le1\), and any algebra row \(h\) of norm at most one of the matching length.

There are absolute \(r_0,\kappa>0\) and a class constant \(C\) such that for every \(0<r\le r_0\) there is an algebra column \(K=K_r\) with
\[
        FK=0,\qquad \|K\|_\infty\le1+2r
\]
and, for every probability on the torus with analytic closure \(X\) or finite commuting contraction pair, the operator inequality
\[
  \boxed{
  \Re M_{hK}+\kappa r M_{hg} M_{hg}^*
      \ \le\ C b I+\frac{C}{r}\left[
          M_F M_F^*/\lambda^2-I+2(1-c)I\right].}                 \tag{BKT1}
\]
Here \(\Re A=(A+A^*)/2\). All choices of the column precede the testing spaces, and the inequalities hold for sufficiently late selected parents. For example sum with \(h=e_i^t\) to get one matrix of bounded kernel columns whose trace has negative real part controlling the entire first projection up to the stated errors.

Write \(N\) for the joint unitary dilation calculus, so \(M_a=P_X N_a|_X\), including on all arrays. For unit \(x\in X\) write \(\tau(a)=\langle M_a x,x\rangle\), linear in the first entry. Also integrate nonanalytic functions in the vector spectral measure of \(x\) under this dilation, with notation \(\tau\). In a weighted space this is just the law times \(|x|^2\). Put
\[
  T=M_F^*/\lambda,\qquad e^2=\|Tx\|^2-1+2(1-c),\qquad
  D=\|M_{hg}^*x\|^2 .
\]
Use \(\|Tx-N_g x\|\le e\), which follows from \(M_F M_g=c\lambda I\). For any analytic column \(Y\),
\[
      \|M_Y^* Tx\|\le\|N_Y x\|+e\|Y\|_\infty.                     \tag{BKT2}
\]
Indeed compress \(N_Y^*\) and use \(|Y^* g|\le |Y|\) in the dilation.

## 2. Four perturbed inverses

For \(\theta\in\{1,i,-1,-i\}\), take algebra contractions \(G(\theta)\) solving
\[
   (F-\lambda r\theta h)G(\theta)=a\lambda,\qquad a=1-C_0 b r .
\]
Use the descent comparison in [R199 §1](2026-12-26-stability-under-analytic-row-perturbations.md) with a strict slack in \(C_0\), so exact minimizing algebra columns are unnecessary. Write \(G_j=\mathbb E_\theta\bar\theta^jG(\theta)\), with indices modulo four, and set
\[
       W=G_1/r,\qquad V=G_{-1}/r,\qquad
       K=G_{-1}-(r/c)g h G_{-2}.
\]
Thus \(FW=\lambda hG_0\), \(FV=\lambda hG_{-2}\), and \(K\) has the asserted norm and kernel identity. Define
\[
             E=r^{-2}\mathbb E_\theta\|N_{G(\theta)-g}x\|^2 .
\]
In particular the dilation norms on \(x\) of \(W,V,(G_0-g)/r,G_{-2}/r\) are each bounded by \(\sqrt E\). Since \(M_W^*Tx=M_{hG_0}^*x\), by (BKT2) and \(\|N_{G_0-g}x\|\le r\sqrt E\) we have
\[
                     \sqrt D\le(1+r)\sqrt E+e/r.                 \tag{BKT3}
\]
The bound on the difference of the scalar adjoints uses compression of \(N_{h(G_0-g)}^*\).

By the square triangle bound through \(Tx\),
\[
\begin{split}
 r^2 E
   &\le 2\mathbb E_\theta\|N_{G(\theta)}x-Tx\|^2+2e^2\\
   &\le 4(1-a)-4r\Re\tau(hG_{-1})+4e^2.
\end{split}
\]
Indeed the mean pairing with \(Tx\) is \(a+r\tau(hG_{-1})\). Finally
\[
 \left|\tau(hG_{-1})-\tau(hK)\right|
       \le 2r\|M_{hg}^*x\|\cdot\|M_{hG_{-2}}x\|
       \le 2r^2\sqrt{DE}.
\]
Consequently
\[
 E+(4/r)\Re\tau(hK)
      \le C b/r+4 e^2/r^2+8r\sqrt{DE}.
\]
By (BKT3), for a sufficiently small absolute \(r_0\), the last term costs at most \(E/2+C e^2/r^2\). Apply (BKT3) again and multiply by \(r/4\) to get (BKT1). Independently, since \(|\tau(hG_{-1})|\le r\sqrt E\), we have
\[
                     E\le C(1+b/r+e^2/r^2).                      \tag{BKT4}
\]

## 3. Consequences for bounded relations

Write
\[
 A_h(x)=\sup_{FZ=0,\ \|Z\|_\infty\le1}|\tau(hZ)|
\]
over algebra columns. At fixed \(r=r_0\), (BKT1) gives
\[
       \|M_{hg}^*x\|^2\le C(A_h(x)+b+e^2).                       \tag{BKT5}
\]
For the exact norming laws \(\nu\) of R199 and \(x=1\), pass at each individual row to \(c\uparrow1\) and \(g\to g_\nu\) in second norm as in R395 §4. The right side uses **only bounded algebra relations**, on exactly the same law. The particular columns in (BKT1) can move as \(c\uparrow1\), so (BKT5) uses the supremum.

In particular let \(b+e^2\to0\) while \(D\) is bounded below by a positive constant. The explicit \(K\) from (BKT1) then has \(-\Re\tau(hK)\) bounded below. Every lift of \(M_K x\) through the second Koszul map of \(M_F\) requires norm at least \(c'/\lambda\) with \(c'>0\) depending on this lower bound. Indeed test against \(M_h^*x\). The adjoint of the Koszul map on that vector has norm at most \(\|M_F^*x\|\) by alternating multiplication as in R200. In the dilation setting this uses commutation of scalar algebra adjoints followed by compression of exterior multiplication by \(\bar h\). The same lower bound applies to every lift up to an error of sufficiently small fixed norm. A lift of norm at most \((1+2r)/\lambda\) exists by wedging with algebra inverses and taking the minimum in the Hilbert space.

For \(m=2\) every bounded relation is a multiple of \((-F_2,F_1)^t\) at cost at most its norm divided by the gap, by dividing locally on the nonzero charts. Thus \(A_h(x)\le C_\delta\lambda\|Tx\|\). For general \(m\), every determinant
\[
                  \det[Z_1,\ldots,Z_{m-1},H]
\]
with contractive algebra columns and \(FZ_j=0\) is \(aFH\) with algebra scalar \(\|a\|_\infty\le1/(\delta-o(1))\). The alternating row in the last slot either vanishes or spans the annihilator of \(\ker F\) pointwise. Again divide on the nonzero charts and use Hadamard's bound. In particular every maximal possible minor of a bounded matrix of kernel columns has moment \(O_{m,\delta}(\lambda\|Tx\|)\) at bounded entry norm. This determinant argument alone does not control a first minor for \(m>2\).

## 4. Two kernel columns approximating the scalar product

Let \(0<\rho\) be sufficiently small, \(b\le\rho\), \(1-c\le\rho^2/4\). There are algebra columns \(U,Z\), depending on \(F,g,h,\rho\), such that
\[
 \begin{gathered}
 FU=FZ=0,\qquad \|U\|_\infty+\|Z\|_\infty\le C/\rho ,\\
 \|U\|_{2,\tau}+\|Z\|_{2,\tau}\le C,\qquad
 \left\|hg+g^*U+ Z^*g\right\|_{2,\tau}
                      \le C/\sqrt{\log(1/\rho)}
                          \quad(e\le\rho).                        \tag{BKT6}
 \end{gathered}
\]
The second line is simultaneous on the listed class of near-minimum tests. Additionally
\[
           \|M_{hg}^*x+P_X N_g^* N_Z x\|
                       \le C/\sqrt{\log(1/\rho)}
                          \quad(e\le\rho).                        \tag{BKT7}
\]

Use dyadic \(\rho^{1/2}\le r\le\rho^{1/4}\), \(J\asymp\log(1/\rho)\) choices. For each,
\[
       U_r=W-g hG_0/c,\qquad Z_r=K_r/r=V-g hG_{-2}/c .
\]
These are exact kernel columns with norms \(O(1/r)\), bounded in the second norm of \(\tau\) by (BKT4). Put
\[
       L_r=(2/r)\mathbb E_\theta
           \bar\theta\,[1-\Re(g^*G(\theta))]
              =-(g^*W+V^*g).
\]
All bracket terms are nonnegative. Thus \(\|L_r\|_\infty\le4/r\), \(\|L_r\|_{1,\tau}\le C r\). For the latter, replace \(N_g x\) by \(Tx\) in the mean pairing, with error at most \(e\le r^2\), and use \(1-a\le Cbr\), \(|\tau(hG_{-1})|\le r\sqrt E\). It follows that
\[
      |\tau(\bar L_r L_s)|\le C\min(r/s,s/r),\qquad
       \left\|J^{-1}\sum_r L_r\right\|_{2,\tau}^2\le C/J.
\]
The difference between \(hg+g^*U_r+Z_r^*g\) and \(-L_r\) is
\[
         hg-\frac{|g|^2}{c}(hG_0+\overline{hG_{-2}}).
\]
It costs \(O(r)\) in second norm by (BKT4) and \(0\le1-|g|^2\le1\), \(\tau(1-|g|^2)\le C e^2\). The last bound uses \(\|N_g x\|^2\ge c^2/\|Tx\|^2\). Average \(U_r,Z_r\) to get (BKT6).

For (BKT7), take the complex conjugate in (BKT6), multiply by \(x\) and compress. The term \(P_X N_U^*N_g x\) has norm at most \(e\|U\|_\infty\) since \(M_U^*Tx=0\). The actual bound on the average column is \(O(\rho^{-1/2})\), so this term is \(O(\sqrt\rho)\). In the weighted space \(P_X N_g^* N_Z x=M_g^* M_Z x\). For an arbitrary commuting pair (BKT7) retains the dilation expression.

For example on an exact original law take \(x=1,\rho=b\) for late rows and choose \(1-c\le b^2/4\). In (BKT6) one can replace \(g\) by \(g_\nu\) at additional cost \(O(\sqrt b)\) using the same sharper uniform bound and the second norm approximation of R395. Thus the approximation tests the product against every second norm unit vector, without a separate exceptional-set assumption. It does not automatically control products of two such vectors.

## 5. Scope and next test

For added generators in R395 (SIP6) there is also an algebra comparison from [R201 (JRI1),(JRI4)](2026-12-26-joint-tests-for-a-row-and-its-inverse.md). For each fixed row and degree, on the original exact law, \(S_n(g)\) paired with a contractive algebra column has integral \(O(b+\sqrt{1-c})\) by (SAP2), extracting one copy of \(g\) and bounding its remaining contraction. Indeed the symmetric tensor embeds isometrically in the full tensor power. This gives reciprocal cost at most \(\lambda+C t(b+\sqrt{1-c})\) for an added block of amplitude \(t\), often stronger than (SIP6). This comparison with a uniform budget does not recover the Hilbert estimate on every near-minimum vector.

The unresolved issue in (BKT5) is to control **bounded** syzygies at first degree. A next test is to use a nonnegligible entry \(K_i\) to eliminate \(F_i\) where this entry can be inverted. The relation \(F_i K_i=-\sum_{j\ne i} F_j K_j\) then leaves a shorter gapped row there. The gap is only local and neither localization of an analytic inverse nor control on its complement is supplied by the relation alone.
