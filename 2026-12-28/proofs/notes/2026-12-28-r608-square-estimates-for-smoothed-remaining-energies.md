# R608. Square estimates for smoothed remaining energies

28 December 2026. Endpoint. Working proof. We replace the pointwise sum of R607 by a Carleson condition in one variable. This section proves a scalar estimate used in the new completion. All constants below are absolute and independent of the number and separation of the scales.

## 1. The estimate

Use integers \(1\le P_1,\ P_{j+1}\ge 6P_j\), through \(P_n\), \(n\ge2\), and the probability kernels \(K_a\) and real kernels \(J_a\) in R607 §1. For nonnegative functions \(H=(H_2,\ldots,H_n)\) on the circle put
\[
 \|H\|_{\mathcal C}
 =\max_{j\ge2}\|H_j\|_\infty+
    \sup_{\substack{2\le k\le n,\ I\ \mathrm{arc}\\
                         |I|\ge 1/P_{k-1}}}
       \frac1{|I|}\int_I\sum_{j\ge k} H_j\,dm .
\]
Use normalized lengths and include the full circle. For signed or complex entries take absolute values first in this norm. Set
\[
 \begin{split}
  T_j&=\sum_{i>j}H_i,\qquad S_j f=J_{2P_j}*f,\qquad
  A_j=S_j T_j\quad(1\le j\le n),\\
  d_j&=A_j-A_{j-1},\qquad B_j=K_{P_{j-1}},\\
  O_j(z)&=\int B_j(z\bar t)|A_{j-1}(t)-A_{j-1}(z)|^2\,dm(t),\\
  Q_j(H)&=d_j^2+B_j*(d_j^2+H_j^2)+O_j\qquad(2\le j\le n).
 \end{split}
\]
In particular \(A_n=0\), and the \(A_j\) can have either sign. We claim
\[
    \boxed{\qquad \sup_j\|A_j\|_\infty\le C\|H\|_{\mathcal C},
      \qquad \|Q(H)\|_{\mathcal C}\le C\|H\|_{\mathcal C}^2 .\qquad}   \tag{SE1}
\]
The low frequency identity used with this estimate is
\[
               J_{P_{j-1}}*(d_j+H_j)=0.                       \tag{SE2}
\]
Indeed both smoothings in the difference preserve the coefficients through \(2P_{j-1}\).

## 2. A global estimate on any restricted input

Write \(\eta=\|H\|_{\mathcal C}\). For a kernel of order \(a\) used above its absolute value is bounded by \(Ca/(1+a^2\theta^2)\), with \(\theta\) distance from one in turns. This follows from the finite geometric sum defining the Fejér kernel. At any length \(r\ge1/P_j\), the integral of \(T_j\) on an arc of that length is at most \(\eta r\). Use doubled arcs to prove the first estimate of (SE1), also with \(T_j\) replaced by any \(0\le f\le T_j\) in the smoothing. The part at distances at least \(r\ge1/P_j\) is bounded by \(C\eta/(P_jr)\). For smaller \(r\) the full bound suffices.

Fix a starting index \(k\ge2\), and write \(M=\int T_{k-1}dm\). We have
\[
          \|A_{k-1}\|_2^2+\sum_{j\ge k}\|d_j\|_2^2
                       \le C\eta M .                           \tag{SE3}
\]
The first term uses the uniform bound and \(\|J_a\|_1\le3\). Write
\(d_j=(S_j-S_{j-1})T_j-S_{j-1}H_j\).
The inner product of \(S_{j-1}T_j\) with \((S_j-S_{j-1})T_j\) is nonnegative by Parseval. Indeed the multipliers of \(S_i\) are nonnegative, flat up to \(2P_i\), then linear down to zero at \(4P_i\), so they increase with \(i\). Since \(A_{j-1}=S_{j-1}T_j+S_{j-1}H_j\), we get
\[
       \int A_{j-1}d_j\,dm\ge -C\eta\int H_j\,dm .
\]
Each error uses the first-norm bound of \(S_{j-1}H_j\) and the preceding uniform bounds. Sum the identity \(A_j^2-A_{j-1}^2=2A_{j-1}d_j+d_j^2\) using \(A_n=0\). This proves (SE3).

Also
\[
                       \sum_{j\ge k}\int O_j\,dm\le C\eta M .   \tag{SE4}
\]
In fact the square root of \(\int O_j\) is the seminorm of \(A_{j-1}\) given by the multiplier with square \(2(1-\widehat K_{P_{j-1}}(h))\) at integer \(h\). This square is at most \(C\min(1,|h|/P_{j-1})\) from the tent coefficients. Decompose
\(A_{j-1}=A_{k-1}+\sum_{k\le i<j} d_i\).
The first summand has degree below \(4P_{k-1}\) and the others have degrees below \(4P_i\). By the triangle inequality each contribution is bounded by its second norm times \(C\sqrt{P_i/P_{j-1}}\), counting the first at \(i=k-1\). The resulting geometric convolution is bounded on square sums by the sum of its coefficients, by the triangle inequality on shifted lists. Use (SE3). We have proved
\[
               \sum_{j\ge k}\int Q_j(H)\,dm\le C\eta M         \tag{SE5}
\]
since \(B_j\) is a probability kernel and \(H_j^2\le\eta H_j\). All these estimates apply to input restricted to any measurable set, with the same upper bound \(\eta\) and the restricted mass.

## 3. Localization

The uniform part of the second estimate of (SE1) follows at once from the first. Fix \(k,I\) in the definition and \(r=|I|\). Split every \(H_i\) according to \(3I\) and its complement, with dilations capped at the circle. The sum of the squared quantities on the two inputs, multiplied by two, dominates \(Q_j(H)\). For the near part use (SE5) with \(M\le3r\eta\).

For the far part suppose \(3I\) is proper. At each point of \(2I\), and \(l\ge k-1\), its \(A_l\) has magnitude at most \(C\eta/(P_lr)\), by the kernel tail bound. The \(d_j\) on \(2I\) have the same estimate with \(P_{j-1}\), and \(H_j\) vanishes there. For \(z\in I\), integrate in the definitions of \(O_j\) and of the smoothed squares first on \(2I\), then outside. The latter kernel mass is at most \(C/(P_{j-1}r)\), and all squared inputs are at most \(C\eta^2\). Thus the far contribution at \(z\) is at most \(C\eta^2/(P_{j-1}r)\). Sum geometrically since \(P_{k-1}r\ge1\). This proves (SE1).

## 4. An absorption step

For any fixed \(L\ge1\) and sufficiently small \(\sigma>0\) depending only on \(L\) and the constants in (SE1), every nonnegative continuous input \(U\) with \(\|U\|_{\mathcal C}\le\sigma\) admits a nonnegative continuous \(H\) with
\[
      H=L(U+Q(H)),\qquad \|H\|_{\mathcal C}\le 2L\sigma .       \tag{SE6}
\]
Indeed \(Q(H)\) is a nonnegative trigonometric polynomial list of bounded degrees for the given scales. In \(O_j\) expand the square into \(B_j*A_{j-1}^2-2A_{j-1}(B_j*A_{j-1})+A_{j-1}^2\). Degrees at most \(8P_n\) suffice for the entire list. Take the compact convex set of nonnegative real polynomial lists of these degrees and norm at most \(L\sigma\). The map \(Y\mapsto LQ(LU+Y)\) is continuous there and maps into the set if \(C(2L\sigma)^2\le\sigma\). Use the finite-dimensional Brouwer fixed point theorem and put \(H=LU+Y\). No compactness assertion in a space of unbounded dimensions is needed.

The next step is to use the variation \(d_j\) in a damping function, while restricting the denominator of the correction to the previous polynomial \(A_{j-1}\). Inserting \(A_j\) directly in that denominator would generally violate the frequency requirement in R607.
