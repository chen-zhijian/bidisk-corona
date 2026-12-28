# R427. One order earlier on vectors near the first minimum

27 December 2026. Endpoint. Working proof conditional on failure. [R425](2026-12-27-r425-descent-through-exterior-degrees-and-the-mth-tensor-cost.md) gives divergence of the normalized adjoint at order \(m\) on **all** unit vectors. For \(m\ge3\) we get the same power of divergence at order \(m-1\) on bottom vectors. There is a tradeoff off the bottom. The proof constructs one bounded algebra lift and one signed kernel test before choosing the law.

## 1. Statements

Use the selected parents of [R199 §1](2026-12-26-stability-under-analytic-row-perturbations.md) for a failing class of length \(m\ge3\) and fixed positive gap \(\delta\). Write
\[
 H=F/\lambda,\quad \lambda=1/M,\quad
 b=M^{-1}(1+\log M)(1+\log(1+\log M))^2,\quad
 \alpha=3^{3-m}.
\]
Here \(M\to\infty\) is the infimum algebra inverse cost of \(F\), \(\delta-o(1)\le|F|\le1\) on the closed bidisk. On the torus analytic closures or the finite commuting contraction pairs of [R397 §1](2026-12-27-r397-bounded-kernel-columns-detecting-first-powers.md) put
\[
    T=M_H^*,\quad C=(T^*T)^{-1},\qquad
   d=\|Tx\|^2-1,\quad \tau(a)=\langle M_a x,x\rangle
\]
for a unit vector \(x\). Use ordered iteration on every slot for \(T^n\), with Hilbert square sums. We have \(T^*T\ge I\) by the algebra inverse bound. Constants depend only on the class. On a tail, uniformly in the representations and vectors,
\[
 \boxed{\quad
 \frac{\|Tx\|^4}{\|T^2x\|^2}
       \le\langle C Tx,Tx\rangle
       \le C_1\big(d+b^\alpha\|T^{m-1}x\|\big).
       \quad}                                                      \tag{OBV1}
\]
In particular,
\[
 \boxed{\quad \|T^{m-1}x\|\ge c_1
      \min\{d^{-1/2},b^{-3^{2-m}}\} .\quad}                        \tag{OBV2}
\]
Use \(+\infty\) for the first argument at zero defect. This diverges whenever \(d\to0\), without a rate assumption on the defect. For \(m=3\) and \(d=0\),
\[
          \|T^21\|\ge c_1 b^{-1/3}
\]
on every original exact law, with input \(x=1\). More generally on these laws we will also have
\[
      \|Jg_\nu\|^2\le\langle Cg_\nu,g_\nu\rangle
                 \le C_1 b^\alpha\|T^{m-1}1\|                   \tag{OBV3}
\]
for the original normalized minimizing column \(g_\nu\) and \(Jv=P_X\bar v\). The upper bound is useful only with an upper estimate on the iterated adjoint.

## 2. A signed estimate for a simultaneous lift

Put \(c=1-b\) and fix an algebra contraction column \(g\) with \(Hg=c\), possible by strict slack. There exist an algebra matrix \(W\) and a matrix \(K\) of algebra kernel columns, both of pointwise Hilbert–Schmidt norm at most a class constant, such that
\[
 \begin{gathered}
          HW=g^t,\qquad HK=0,\\
   \boxed{\quad
         \sum_j\|M_{W_j}x\|^2 + c_2\Re\tau(\operatorname{tr}K)
                                  \le C_2(d+b)
         \quad}                                                   \tag{OBV4}
 \end{gathered}
\]
with \(c_2>0\), where \(W_j\) denotes column \(j\). This holds **simultaneously** in the representations. We give the details because a signed bound for multiplier adjoints of the entries of \(g\) alone would not suffice.

Take a fixed small \(r>0\), the same for all coordinates. For \(h=e_j^t\) choose the four algebra contractions of R397 §2, with
\[
  (H-r\theta h)G(\theta)=1-C_* b r,\qquad \theta^4=1 ,
  \qquad G_a=\mathbb E_\theta\bar\theta^a G(\theta).
\]
These exist by the descent estimate with slack. Put
\[
  K_j=G_{-1}-(r/c)g hG_{-2},\qquad
  W_j=G_1/r+c^{-1}g\,h(g-G_0).
\]
The two algebra identities are exact by the Fourier equations. The bounds follow at fixed \(r\).

For verification let \(N\) denote multiplication in the normal dilation as in R397, and use
\[
 E=r^{-2}\mathbb E_\theta\|N_{G(\theta)-g}x\|^2,\quad
 D=\|M_{hg}^*x\|^2,\quad e^2=d+2b.
\]
The estimates of R397 §2 before its last absorption give
\[
 \sqrt D\le (1+r)\sqrt E+e/r,\qquad
 E+(4/r)\Re\tau(hK_j)
       \le C b/r+4e^2/r^2+8r\sqrt{DE}.
\]
In the first one use \(H(G_1/r)=hG_0\), \(Tx-N_gx\) of norm at most \(e\), and Parseval. In the second one average the squared distances to \(Tx\) and use
\(|\tau(hG_{-1})-\tau(hK_j)|\le2r^2\sqrt{DE}\).
Thus \(\tfrac12 E+(4/r)\Re\tau(hK_j)\le C_r(b+d)\) on choosing \(r\) sufficiently small and absorbing \(8e\sqrt E\) by a square. On the other hand \(\|M_{W_j}x\|\le(1+2r)\sqrt E\) by the definition of \(W_j\), Parseval in the dilation and compression. Multiply the estimate with \(\tfrac12 E\) by \(2(1+2r)^2\), then sum over \(j\) to prove (OBV4).

## 3. Lift cost and iteration

For any scalar \(y\) the minimum squared norm of a lift through \(M_H=T^*\) is \(\langle Cy,y\rangle\), by the minimizing lift \(TCy\). This formula holds entrywise. The columns \(M_{W_j}x\) lift the entries of \(M_g x\), while \(\|Tx-M_gx\|\le e\) and \(\|C\|\le1\). Consequently
\[
       \langle C Tx,Tx\rangle +2c_2\Re\tau(\operatorname{tr}K)
                              \le C_3(d+b).                        \tag{OBV5}
\]
By (XDT7) of R425 at \(k=1\), every entry of \(K\) lifts through \(H^{\otimes(m-1)}\) at cost \(O(b^\alpha)\). In detail \(D_{1,m-1}\le C b^{3\beta_1}\) and \(3\beta_1=\alpha\). This uses only the kernel-column bound and \(HK=0\), with a fixed rescaling. By the adjoint of the lift identity and complete contractivity,
\[
       |\tau(\operatorname{tr}K)|\le C b^\alpha\|T^{m-1}x\|.
\]
Also \(b\le b^\alpha\|T^{m-1}x\|\). This proves the upper bound of (OBV1). The lower bound uses Cauchy–Schwarz with \(C^{1/2}Tx\) and \(C^{-1/2}Tx\), the latter of norm \(\|T^2x\|\). In particular with \(L=\|T^{m-1}x\|\ge\|T^2x\|\),
\[
                1\le C_1 (d L^2+b^\alpha L^3).
\]
At least one summand pays half the left side. This proves (OBV2). On the original laws \(T1=g_\nu\) and \(J^2\le C\) by [R419 §2](2026-12-27-r419-the-initial-jet-slope-and-two-resolvents.md), proving (OBV3).

## 4. Scope of the estimates

At \(m=3\), if a subsequence had \(M_2/M^2\ge\epsilon>0\), take a law attaining the tensor inverse cost and \(x=1\). Then \(\|T^2x\|=M^2/M_2\le1/\epsilon\) by the exact norming identity for the tensor row, with no additional selection. Hence (OBV1) forces
\[
           \|Tx\|^2-1\ \ge\ \epsilon^2/C_1-b/\epsilon .
\]
Such a law stays uniformly away from attaining the original minimum in this adjoint test. This conclusion does not say that such laws are impossible. In particular one cannot pass the \(d=0\) estimate of (OBV2) from the law for \(F\) to a law for \(F^{\otimes2}\).

The proof of (OBV5) uses a fixed algebra lift of all the coordinates at once. To improve the all-vector estimate, a next test is to keep the defect with its exact coefficient in the phase inequalities and exploit the small action of **all** bounded kernel columns on a vector with bounded \(\|T^{m-1}x\|\). An estimate forcing its defect to vanish would contradict (OBV2). No such conclusion, uniform inverse or strict slice estimate is established here.
