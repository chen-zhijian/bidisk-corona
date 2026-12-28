# R592. Iteration of the moment centers and logarithmic loss

28 December 2026. Endpoint. Working proof. This continues R591 with one sequence of weights independent of the number of centers. At depth \(d\) the error exponent on a selected region changes to \(2^{-d}\). Constants grow at most exponentially with \(d\), giving a logarithmic power on optimizing. We keep explicit the separate loss involving \(h\).

## 1. A uniform supply of moments

Use the hypotheses of R590 and \(U=(\mu,\nu)\) there. The angular estimates below hold for any such finite vector measure annihilating \(\mathcal A_D\). Use the Hilbert direct sum of tensor spaces with
\[
                V=(\rho^j F^{\otimes j}\otimes U)_{j\ge0},
                      \qquad 0<\rho<1/2 .
\]
Here \(\rho\) is fixed independently of all depths. The variation is at most \((1-\rho^2)^{-1/2}\|U\|\). The estimates in R589 hold unchanged by Hilbert norm approximation or the same integral proof. In particular the constant in (AD3) for a vector is independent of the moment weights. Take \(c_0=3\) and \(B\) as there.

On the blocks let \(S_i\) pick out the first tensor coordinate \(i\) in the next block and divide by \(\rho\). Thus \(S=(S_i)_{i=1}^m\) has norm \(\le1/\rho\) into the direct sum and \(S_i V=F_i V\). The same is true after tensoring new indices on the coefficient space, leaving the moment indices first. For bounded \(b\in\mathbb C^m\) write \(A_b\) for the operator producing the list
\[
                         ((S_i-b_i)(S_j-b_j)v)_{ij}
\]
with the new indices stored on the coefficient space. In particular it appends \((F-b)^{\otimes2}\) to each moment measure. Its norm, its Lipschitz constant in \(b\) on bounded sets and the bound for its second derivative are fixed. The shifts on different new indices commute on the moment data. All estimates below use actual moment data, so no commutation on unrestricted tensor sequences is needed.

Consider any measure \(Y=(\rho^j F^{\otimes j}\otimes U')_j\) of this form with \(U'\) annihilating \(\mathcal A_D\). Write \(y=K_N*Y(x)\), \(M=Q_{N,B}*|K_{BN}*Y|(x)\), \(E=M-|y|\), \(e=y/|y|\) with a fixed unit choice at zero. There is a bounded Lipschitz map \(b(e)\), uniform in the coefficient dimension, satisfying
\[
 \begin{split}
    &|b(e)|\ge c\quad\text{if } M>0,\ E\le c_1 M,\\
    &|(S-b(e))y|^2\le C |y| E,\qquad
        Q_{N,B}*|A_{b(e)}(K_{BN}*Y)|(x)
                                        \le C\sqrt{M E}.        \tag{IM1}
 \end{split}
\]
Indeed (AD3) gives \(S y=f y+O(\sqrt{ME})\) with
\(f=(a_{N,x}(F_i))\), \(|f|\le C\), where \(f y\) denotes a tensor product. The delayed identity applied to \(Y\) gives
\(|y|\le C |S y|+C\sqrt{ME}\) as in (AD6). Hence \(|f|\ge c\) for small \(E/M\). One can take simply \(b_i(e)=\langle S_i e,e\rangle\) with the first entry linear. This gives the asserted bounds by \(b=f+O(\sqrt{E/M})\) for small ratios, and boundedness of \(S\) otherwise. The last inequality follows from \(|A_{b(e)} y|\le C|(S-b(e))y|\) and (FMV3) as in R591 §2. With this choice of center any fixed \(0<\rho<1/2\) works. For example \(\rho=1/4\) suffices. There is no need for dominance of an initial moment block.

## 2. The induction with moving previous centers

At the site \((N,x)\) define
\[
 \begin{split}
 C_0&=I,\quad v_i=C_i V_N(x),\quad b_i=b(v_i/|v_i|),
                  \qquad C_{i+1}=A_{b_i} C_i,\\
 M_i&=\int Q_{N,B}(x-y)|C_i V_{BN}(y)|\,dm(y),\qquad
                               E_i=M_i-|v_i| .
 \end{split}
\]
Use the zero convention of §1. These \(M_i,E_i\) have a depth subscript, with the site implicit. In particular \(M_0\) is the ambient mass. The frozen \(C_i V\) is of the required form for (IM1). Thus
\[
                      M_{i+1}\le C\sqrt{M_i E_i}.               \tag{IM2}
\]
In transition integrals write \(C_i'\) for the choice at \((BN,y)\), and set
\[
    R_i=\sum_N\iint Q_{N,B}(x-y)
              |(C_i-C_i') V_{BN}(y)|\,dm(y)dm(x),
                   \qquad L_i=\sum_N\int E_i\,dm .
\]
Then there is a fixed \(C>1\) such that for all \(i\ge0\),
\[
                          R_i+L_i\le C^{i+1}\|U\| .             \tag{IM3}
\]

Here are details of the potentially singular step. Telescoping as in R591 gives
\[
                 L_i\le R_i+(\log_2 B)\sup_{N}\int |v_i|\,dm
                             \le R_i+C_0' (C_1')^i\|U\|.
\]
This is first applied over finite initial ranges in \(N\). For the induction write \(a=C_i V_{BN}(y),\ a'=C_i' V_{BN}(y)\), and use \(e(v)\) for a unit direction. Put \(g=|e(v_i)-e(a')|\). Then
\[
   |a'|g^2\le C|a|\,|e(v_i)-e(a)|^2+C|a-a'| .                  \tag{IM4}
\]
If the lengths are within a factor two this follows by the triangle inequality and
\(\min(|a|,|a'|)|e(a)-e(a')|\le2|a-a'|\).
Otherwise \(|a'|\le2|a-a'|\) or \(|a'|<|a-a'|\). The sum of the integrated right sides with transition weights is \(\le C(L_i+R_i)\) by (FMV3) for the frozen \(C_i V\).

The next difference is bounded by
\[
 \begin{split}
   |A_{b_i} a-A_{b_i'}a'|
     &\le C |a-a'|+C g\,|(S-b_i')a'|+C g^2|a'| .
 \end{split}
\]
This uses the two centered factors and the Lipschitz property of the center. By (IM1) at the child,
\(|(S-b_i')a'|^2\le C |a'| E_i(BN,y)\).
Use \(2rs\le r^2+s^2\) in the middle term. After integration (IM4) yields
\[
                            R_{i+1}\le C(R_i+L_i).
\]
Starting from \(R_0=0\), the preceding inequalities prove (IM3) after increasing \(C\). This step avoids a factor depending on a lower bound for any of the moving lengths.

## 3. A common integrable upper bound

There is a nonnegative function \(H=H(N,x)\) such that
\[
   H\le M_0,\qquad \sum_N\int H\,dm\le C\|U\|,\qquad
       M_i\le A^i M_0^{2^{-i}} H^{1-2^{-i}}\quad (i\ge1)        \tag{IM5}
\]
for a fixed \(A>1\). Indeed use \(H=\sum_{j\ge0}a^{-j-1} E_j\) for \(a\) sufficiently large. The integrated estimate follows from (IM3), and \(E_j\le M_j\le C^j M_0\) follows from the operator bounds. Increasing \(a\) gives the pointwise upper bound on \(H\). Now (IM2) and \(E_i\le a^{i+1}H\) prove (IM5) inductively for \(A\) large. The case \(H=0\) follows directly from (IM2).

## 4. Approximation of the delayed scalar

Use again the norming \(U\), \(h,J_N,T_N\) of R590 and the same fixed \(B\). For each \(d\ge1\) there is a scalar \(S^{[d]}_N(x)\) determined by \(V_N(x)\) alone such that
\[
 \boxed{\quad
 |T_N-S^{[d]}_N|
      \le C^{d+1}\big(M_0^{2^{-d}}H^{1-2^{-d}}+hM_0\big).
 \quad}                                                         \tag{IM6}
\]
To define it stop at the first \(i<d\) with \(v_i=0\) or \(|b_i|<c\) from (IM1), using \(d\) if there is none. Call this index \(s\). With the centers held fixed let
\[
 p_i=b_i^*/|b_i|^2,\quad r_i=1-Fp_i,\qquad
 P_s(F)=\sum_{i=0}^{s-1}\left(\prod_{j<i}r_j^2\right)(1+r_i)p_i,
 \quad S^{[d]}_N=(K_N*(P_s(F)\cdot\mu))(x).
\]
The coefficient growth and the supremum norm of \(P_s\) are at most \(C^{d+1}\). Each polynomial contraction is evaluated on the observed moments, undoing their fixed weights. The definition uses the measured vector for the centers, not the finer-scale data \(H\) or \(M_0\). In particular it is Borel and homogeneous under multiplication by positive reals. No smoothness across the stopping thresholds is claimed.

As \(1-FP_s=\prod_{j<s}r_j^2\), (FMV9) gives
\[
       |T_N-S^{[d]}_N|\le C^{d+1}(M_s+h M_0).
\]
Indeed the remaining product is a contraction against \(\bigotimes_{j<s}p_j^{\otimes2}\) on the new indices in \(C_s V\). Apply (AD3) for \(J_N\) on that measure, and for the minor error on the original measure. When \(s<d\), (IM1) or vanishing gives \(M_s\le C E_s\le C a^{s+1} H\). Otherwise use (IM5). This proves (IM6) since \(H\le M_0\).

In particular for arbitrary measurable sets \(\Omega_N\) of finite total mass \(L=\sum_N\int_{\Omega_N} M_0\,dm\),
\[
 \begin{split}
 \sum_N\int_{\Omega_N}|T_N-S^{[d]}_N|\,dm
          &\le C^{d+1}(L^{2^{-d}}+h L),\\
 \inf_{d\ge1}\sum_N\int_{\Omega_N}|T_N-S^{[d]}_N|\,dm
          &\le C'(1+\log(1+L))^{q}(1+hL)                       \tag{IM7}
 \end{split}
\]
for fixed finite \(q,C'\). Apply Hölder with (IM5) and \(\|U\|\le C_m\), then choose \(d=\max(1,\lceil\log_2(1+\log(1+L))\rceil)\). The choice of \(d\) is common to the selected region. For \(L=0\) the integral vanishes. Equivalently, at any fixed depth the positive error after subtracting \(C^{d+1}hM_0\), divided by \(M_0\), is in \(L^{1/(1-2^{-d})}(M_0\,dm)\) summed over scales, with norm at most \(C^{d+1}\) after enlarging \(C\). At depth two this recovers the exponent in R591, allowing a different choice of the local polynomial.

The bound has two limitations for a concentration argument. The power \(q\) is uncontrolled in size, and the scalar changes with \(d\). For instance a region enlarged by an exponential factor in a block length \(K\) could cost \(K^q\), which cannot at present be absorbed by averaging over \(K\) possible boundaries. Also (CS7) applies to the smooth observation of R590 and does not automatically hold for these successive observations. A further test is to examine the changes in the determinant error itself under moving recentering, so that the small one-step factor \(h\) can multiply a finer mass than \(M_0\).
