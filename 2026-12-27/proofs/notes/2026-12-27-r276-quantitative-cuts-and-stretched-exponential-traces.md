# R276. Quantitative cuts and stretched exponential traces

27 December 2026, endpoint. Working proof. This quantifies [R274 (AM3)–(AM10)](2026-12-27-r274-all-normalized-inverse-moments-for-finite-commuting-pairs.md). We keep the actual fraction of low singular values in the shift count. We also obtain a faster decay estimate for the number of large changes across dyadic intervals. The full uniform inverse bound is open.

## 1. Fixed data, conclusions and dependencies

Fix \(m\ge1,\ 0<\delta<1\) and use Euclidean norms. Let \(F\in A(\mathbb D^2)^{1\times m}\) satisfy \(\delta\le|F|\le1\) on the **closed bidisk**. Take commuting contractions \(S_1,S_2\) on a nonzero finite-dimensional Hilbert space \(X\), with
\[
 n=\dim X,\qquad R=F(S_1,S_2),\quad A=RR^*,\quad
 P_h=\mathbf1_{[0,h^2]}(A),\quad d(h)=\operatorname{rank}P_h,
 \quad q(h)=d(h)/n .
\]
The contraction calculus and isometric dilation are from [R270 §3](2026-12-27-r270-a-trace-bound-for-relative-spectral-intervals.md). The individual algebra inverse gives \(A>0\), and \(A\le I\). There are no weight or moment restrictions.

Let \(\gamma>0\) be an available exponent in the power estimate (QT4) below. Put \(\kappa=1/(1+\gamma)\). We claim that constants \(c,C>0\) independent of \(n,S_1,S_2,F\) satisfy
\[
 \boxed{\quad q(h)\le C\exp(-c h^{-\kappa})\quad(0<h\le1),
 \qquad \frac1n\operatorname{tr}\exp(c A^{-\kappa/2})\le C .\quad} \tag{QT1}
\]
Constants in consecutive estimates may decrease or increase. In particular
\[
 \sigma_{\min}(R^*)\ge c(1+\log n)^{-(1+\gamma)},\qquad
 \left(\frac{\operatorname{tr}A^{-p}}n\right)^{1/(2p)}
     \le C(1+p)^{1+\gamma}\quad(p\ge1).                          \tag{QT2}
\]
Here \(\sigma_{\min}(R^*)=\inf_{\|x\|=1}\|R^*x\|\). A more local assertion will be used to prove (QT1). For \(0<h\le1,\ q=q(h)>0\), put
\[
 e(h,q)=h\big(1+\log(1/(q h^2))\big)^\gamma.
\]
There are constants \(D_0<\infty,\ e_0>0\), uniform in the same sense, such that
\[
 \boxed{\quad e(h,q)\le e_0\quad\Longrightarrow\quad
 d((1+D_0 e(h,q))h)\ge(1+1/288)d(h).\quad}                       \tag{QT3}
\]
This is a relative rank estimate when the lower count is a sufficiently large fraction on the indicated scale. We do not obtain that assertion at every small threshold without the condition.

The power input is that for all integers \(v>u\ge0\) there exist algebra coefficients with
\[
 z^u=FG+z^v b,\qquad
 \|b\|_\infty\le M,\qquad
 \|G\|_\infty\le C\big(1+\log(1+v/(u+1))\big)^\gamma.           \tag{QT4}
\]
Constants depend only on \(m,\delta\) and the chosen power bound. In this record the following choices apply.

* **Unconditional.** Some \(0<\gamma<1\) works by [Fractional kernels, (19)](../../output/pdf/fractional-kernels-and-hyperbolic-disk-images.tex), with the disk coordinate \(p=z\) and the single map \(\Phi(t)=t\). Condition (4) there holds with any fixed \(0<r<1\) and \(c=r/2\) by disk automorphisms, so \(\Lambda\) is absolute. For algebra data dilate the bounded analytic coefficients radially. For each fixed equation the residual tends to zero uniformly by uniform continuity of \(F\) and the convergence of the two dilated powers. Correct the residual by an individual algebra inverse of \(F\), choosing the dilation so that this correction costs at most one. This gives (QT4). See also the [power transfer proof §1](2026-12-24-power-transfer.md) and [P01 (11)](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex). This yields \(\kappa>1/2\).
* **Shorter unconditional input.** The exponent \(\gamma=1\), hence \(\kappa=1/2\), follows using only the fixed ratio estimate [R272 (OT3)](2026-12-27-r272-an-unconditional-inverse-moment-for-finite-commuting-pairs.md). A proof is in Section 2.
* **Conditional.** If \(S_z\le1\), where \(S_z\) is the limiting worst uniform residual at increasing uniform column budgets subject to \(1-FH\in z A(\mathbb D^2)\), [P01 Proposition 4, (16)–(18)](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex) gives each fixed \(\gamma>0\), with constants depending on \(\gamma\). This gives each fixed \(0<\kappa<1\). There is no uniform passage to \(\kappa=1\).

## 2. The logarithmic power estimate at exponent one

For integers \(a\ge1\) take \(P_a'=z^a b_a\) with \(z^a(1-P_a')=FG_a\) and \(\|G_a\|_\infty,\|b_a\|_\infty\le M\) from (OT3). Use \(P'_0=b_0=1,\ G_0=0\). For \(a<b\le2a\) take \(X=G_a,\ Y=z^{2a-b}b_a\) in \(z^a=FX+z^bY\). For \(a=0,\ b=1\) use a bounded disk inverse at the slice \(z=0\) and divide its residual by \(z\). In either case
\[
 P'_b(1-P'_a)=F z^{b-a} b_b G_a,\qquad
 P'_a(1-P'_b)=F b_a\big[X(1-P'_b)+YG_b\big].
\]
Subtract to lift \(P'_a-P'_b\) through \(F\) at constant cost. Sum along doubling indices from \(u\) to \(v\), starting with the step from zero to one if necessary, and truncating the last step at \(v\). There are \(O(1+\log(1+v/(u+1)))\) intervals. The resulting \(P'_u-P'_v=FJ\) gives
\[
             z^u=F(G_u+z^u J)+z^v(z^u b_v).
\]
Only the first budget grows. This is the direct sum of neighboring lifts used before the balanced recursion in P01.

## 3. An estimate for arbitrary families

Use the dyadic indices \(\mathcal I=\{0,1,2,4,8,\ldots\}\),
\(l_i=\max(1,i)\), \(i^+=\max(1,2i)\), and \(N=S_1^*\). For \(i\in\mathcal I,\ k\ge1\), apply (QT4) to
\[
        z^i=F G_{ik}+z^{i+kl_i} b_{ik},\quad
        \|G_{ik}\|_\infty\le C(1+\log(1+k))^\gamma,\quad
        \|b_{ik}\|_\infty\le M .
\]
Fix all choices once. Write \(\widehat b_{ik}=b_{ik}(S_1,S_2)^*\), and set \(T_i=N^i\widehat b_{i1}\) for \(i>0\), \(T_0=I\). Enlarge \(M\) to at least one.

Take any matrix \(I\le B\le2I\) with \(N^*BN\le B\). Use the dilation from R274 §3, that is, \(J_B^*J_B=B,\ V_B^* J_B=J_B N\) with \(V_B\) isometric on the dilation space. Write
\[
 E_i^B=V_B^i V_B^{*i},\qquad D_i^B=E_i^B-E_{i^+}^B,\qquad
 W_i^B y=\big(J_B T_i y-E_i^B J_B y,\ D_i^B J_B y\big).
\]
For any operators \(Y_i\) from arbitrary finite-dimensional spaces to \(X\), with only finitely many nonzero at first, and integer \(K\ge1\), we have
\[
 \boxed{\displaystyle
 \sum_{i\in\mathcal I}\|W_i^B Y_i\|_2^2
 \le C\left(\frac nK\sup_i\|Y_i\|^2
     +(1+\log K)^{2\gamma}\sum_i\|R^*Y_i\|_2^2\right).}          \tag{QT5}
\]
Here \(\|\cdot\|_2\) is the Hilbert–Schmidt norm and the unmarked norm is the operator norm. In particular there is no low spectral range requirement on the family. Infinite sums follow by taking finite partial sums.

Indeed \(\|E_i^B J_B(T_i-I)Y_i\|_2\le C\|R^*Y_i\|_2\) by the equation at \(k=1\) for \(i>0\), and the left side is zero at \(i=0\). Take \(U_{ik}=\widehat b_{ik}T_iY_i\). As in R274 (AM5),
\[
 \|U_{ik}\|\le M^2\|Y_i\|,\quad
 \|N^{kl_i}U_{ik}-T_iY_i\|_2
       \le C(1+\log(1+k))^\gamma\|R^*Y_i\|_2 .
\]
For \(i>0\) take the adjoint power equation and multiply on the left by \(\widehat b_{i1}\), using the commutation of the scalar adjoints. At zero use the equation directly. Applying \(I-E_{i^+}^B\) to \(J_B N^{kl_i} U_{ik}\) gives the same Hilbert–Schmidt norm as applying
\[
         D_{ik}'=E_{kl_i}^B-E_{kl_i+i^+}^B
\]
to \(J_B U_{ik}\), by the isometric dilation.

Average over \(K\le k<2K\). The integer intervals for \(D_{ik}'\) have absolute bounded overlap over **both** indices. For a positive slot \(r\) and positive dyadic \(i\), one must have \(r/(2K+2)<i\le r/K\), with at most three dyadic choices, then at most two choices of \(k\). Index zero adds at most one. Hence \(\sum_{i,k}D_{ik}'\le7I\) by orthogonal integer differences. In this average we use all \(X\), so
\[
 \sum_{i,k}\|D_{ik}'J_B U_{ik}\|_2^2
 \le M^4\sup_i\|Y_i\|^2\,\sum_{i,k}\|D_{ik}'J_B\|_2^2
 \le 14 M^4 n\sup_i\|Y_i\|^2 .
\]
The resulting bound on \(\sum_i\|(I-E_{i^+}^B)J_B T_iY_i\|_2^2\), together with the high-frequency bound above, proves (QT5) since \(D_i^B\le E_i^B,\ I-E_{i^+}^B\).

## 4. Spectral separation at a variable ratio

For the rank estimate suppose first that \(\|S_1\|<1\). Fix \(h\in(0,1],\ d=d(h)>0,\ q=d/n,\ e=e(h,q)\). Normalize a family by requiring
\[
 \sup_i\|Y_i\|\le 1,\qquad
 \sum_i\|Y_i\|_2^2\le d,\qquad
 \sum_i\|R^*Y_i\|_2^2\le h^2d .                                \tag{QT6}
\]
Take \(K=\lceil1/(qh^2)\rceil\). Then (QT5) gives \(\sum_i\|W_i^B Y_i\|_2^2\le C e^2 d\), uniformly on such families. We also allow fixed multiples by homogeneity.

Use the identity metric and
\[
                  B=I+A(A+h^2 I)^{-1}.
\]
This is R274 (AM7). The inequalities \(N^*N\le I,\ N^* A N\le A\) follow by contractivity and \(R^*N=N^{\oplus m}R^*\). Taking the infimum of \(h^{-2}\langle Au,u\rangle+\|v\|^2\) over \(x=u+v\) gives the form of \(B-I\), by minimizing separately in each eigendirection. Applying \(N\) to such decompositions proves \(N^*BN\le B\).

Let \(Y_i,Z_i\) each satisfy (QT6) with the same domain at index \(i\). Compress the first component of \(W_i^B\) by \(J_B^*\), giving \(BT_i-N^{*i}BN^i\). Since the second term is self-adjoint, applying (QT5) to both families and using Cauchy–Schwarz gives
\[
 \left|\sum_i\operatorname{tr} Z_i^*(BT_i-T_i^*B)Y_i\right|\le Ced .
\]
The same argument with the identity metric and the family \(BY_i\) in place of \(Y_i\) is allowed up to a factor two because \(B\) commutes with \(A\). Subtract to obtain
\[
       \left|\sum_i\operatorname{tr} Z_i^*[B,T_i]Y_i\right|
          \le Ced .                                             \tag{QT7}
\]

Now restrict \(Y_i\) to have range in \(P=P_h\), retaining the first two bounds of (QT6). Fix \(1<b\le2\), put \(Q=I-P_{bh}\) on \(X\), and use \(Z_i=QT_iY_i\). These satisfy (QT6) up to \(M\), **including the third bound**. Indeed
\[
 \|R^*Q T_iY_i\|_2\le\|R^*T_iY_i\|_2
       =\|T_i^{\oplus m}R^*Y_i\|_2\le M\|R^*Y_i\|_2
\]
since \(Q\) commutes with \(A\). This avoids a separate upper threshold in the spectral comparison.

Write \(a_0=3/2,\ c_b=1+b^2/(1+b^2)\). On \(P X\) we have \(B\le a_0 I\), on \(QX\) we have \(B\ge c_b I\). For each integer \(j\ge0\) use the families
\[
       (B/a_0)^j Y_i,\qquad (c_b B^{-1})^{j+1} Z_i .
\]
These satisfy the same bounds uniformly in \(j,b\), again by commutation with \(A\) and their spectral supports. Undoing these normalizations in (QT7) gives
\[
 \left|\sum_i\operatorname{tr}Z_i^* B^{-j-1}
                     [B,T_i]B^jY_i\right|
             \le Ced\,a_0^j c_b^{-j-1}.
\]
Sum in \(j\). The left expressions before absolute values telescope, with the final remainder at depth \(l\) bounded by \(M^2d(a_0/c_b)^l\) by Cauchy–Schwarz. Thus
\[
        \sum_i\|Q T_iY_i\|_2^2
          \le \frac{Ced}{c_b-a_0}\le \frac{C'ed}{b-1}.          \tag{QT8}
\]
In the last inequality \(c_b-a_0=(b^2-1)/(2(1+b^2))\). The entire dependence on the relative gap in this step is explicit.

## 5. Counting and iteration

Identify \(X\) with \(J_I X\) in the ordinary dilation. Write \(E_i=E_i^I,\ D_i=D_i^I,\ L_i=I-E_i\). Extend the spectral projections \(P_s\) by zero outside \(X\). Take
\[
 C_i=P L_iP,\qquad H_i=P D_iP,\qquad Y_i=H_i^{1/2}
\]
on \(PX\), viewing the range of \(Y_i\) in \(X\). We have \(\sum_i H_i=I_{PX}\) since \(\|N\|<1\). Thus (QT6) holds. By (QT5), (QT8) and \(Y_i\in PX\) in the sense of its range,
\[
 \begin{aligned}
 \sum_i\operatorname{tr}H_i^2
      &=\sum_i\|D_iY_i\|_2^2\le Ce^2d,\\
 \sum_i\|(I-P_{bh})L_iY_i\|_2^2
      &\le C\left(e^2+\frac e{b-1}\right)d .
 \end{aligned}
\]
In the second line use \(E_iY_i-T_iY_i\) for the full dilation error, including any component outside \(X\).

For \(g(t)=t^2/2-t^3/3\) expand the trace difference from \(C_i\) to \(C_i+H_i\). The linear term is \(\operatorname{tr}(C_i-C_i^2)H_i\) and the remainder is bounded by \(3\operatorname{tr}H_i^2\), since both matrices are positive contractions. Sum, using \(g(1)-g(0)=1/6,\ C_i-C_i^2=P L_i(I-P)L_iP\). With \(B_0=P_{bh}-P\), the preceding bounds give
\[
   \left(\frac16-C_*\left(e^2+\frac e{b-1}\right)\right)d
    \le \sum_i \|D_iP L_i B_0\|_2^2
    \le \sqrt{2d\,\operatorname{rank}B_0}.                       \tag{QT9}
\]
The first inequality uses cyclicity on the term containing \(B_0\). The last is R270 §2, the triangular calculation in R274 (AM10). For clarity, for a finite initial segment put \(T=\sum_i D_iP L_i\). Then \(\|T\|_2^2\le d\) and for \(i\le j\) the \(i,j\) block of \(TT^*\) equals that of \(TP\), since \(L_i L_j=L_i\). Hence \(\|TT^*\|_2^2\le2\|TP\|_2^2\le2d\). Trace Cauchy–Schwarz bounds \(\|T B_0\|_2^2\), and the segment may increase to exhaust the sum.

Choose \(D_0\) large enough that \(C_*/D_0\le1/24\). Then choose \(e_0>0\) small enough that \(C_*(2e_0)^2\le1/24\) and \(2D_0e_0\le1\). With \(b=1+D_0e\), (QT9) gives (QT3) even for \(e\le2e_0\) in this strict contraction case.

For a general contraction \(S_1\), take \(r S_1\) with \(r\uparrow1\). The row matrices converge in norm by uniform polynomial approximation and the dilation bound. Suppose \(e(h,q)\le e_0\). For \(h'>h\) sufficiently close, \(h'<1\) and the approximating counts at \(h'\) eventually equal \(d(h)\), by finiteness of the spectrum. We can ensure \(e(h',q)<2e_0\). The limiting count at the closed threshold \((1+D_0e(h',q))h'\) is at least the limsup of the approximating counts. Let \(h'\downarrow h\), again using the closed threshold and finite spectrum. This proves (QT3).

For \(0<h\le1/2,\ q=q(h)>0\), put \(x=1+\log(1/(qh^2))\). If \(2h x^\gamma>e_0\), then \(h x^{1+\gamma}>e_0/2\). Otherwise iterate (QT3) from \(h\) while the current cutoff \(s\) is below \(2h\). Since \(q(s)\ge q\),
\[
             e(s,q(s))\le2h x^\gamma\le e_0.
\]
At each step the count grows by a factor at least \(1+1/288\), while the cutoff grows by a factor at most \(1+2D_0h x^\gamma\). Therefore a finite number \(j\) of steps reaches \(2h\), and
\[
  \frac{\log 2}{2D_0h x^\gamma}\le j
       \le \frac{\log(1/q)}{\log(1+1/288)}
       \le \frac{x}{\log(1+1/288)} .
\]
In either case \(x\ge c_0 h^{-1/(1+\gamma)}\). Subtracting \(1+2\log(1/h)\), negligible at that rate, proves the first bound of (QT1), after adjusting constants at larger \(h\). The zero count needs no argument.

To get the second bound, view the singular values of \(R^*\) with their uniform probability measure, and let \(V\) be the inverse singular value to power \(\kappa\). The first bound gives \(\Pr(V\ge v)\le C e^{-cv}\) for \(v\ge1\). Integrate the tail of \(\exp(cV/2)\). The minimum in (QT2) follows by taking \(q\ge1/n\) at that point. For the moment bound use
\(\sup_{v>0} v^{2p/\kappa} e^{-cv/2}=(4p/(c\kappa e_{\rm nat}))^{2p/\kappa}\), where \(e_{\rm nat}=\exp(1)\). This gives (QT2).

## 6. Large changes across one dyadic interval

There is a stronger estimate for a more localized question. Let \(\mathcal Y\subset X\) be any subspace with \(\|R^*|_{\mathcal Y}\|\le h\), including \(P_h X\) or the line through a unit vector of adjoint error at most \(h\). For \(\lambda>0\), let \(r_i\) count the singular values at least \(\lambda\) of \(W_i^B|_{\mathcal Y}\). Whenever \(\lambda\ge C_0 h\) we have
\[
 \boxed{\displaystyle
          \sum_{i\in\mathcal I}r_i
            \le C n\lambda^{-2}\exp\big(-c(\lambda/h)^{1/\gamma}\big).}
                                                                    \tag{QT10}
\]
The same estimate holds if only \(D_i^B J_B|_{\mathcal Y}\) is used, by the positive ordering of the two squares. The metric \(B\) is as in Section 3. Strictness of \(S_1\) is unnecessary in this estimate.

Indeed, for any finite selection of indices use \(Y_i\) isometric from an \(r_i\)-dimensional space onto the specified right singular space in \(\mathcal Y\), and zero elsewhere. With \(r\) the sum of the selected ranks, (QT5) gives
\[
       \lambda^2 r\le C_1 n/K+C_1(1+\log K)^{2\gamma}h^2 r.
\]
Take \(K=\lfloor\exp(c_1(\lambda/h)^{1/\gamma})\rfloor\) with \(c_1\) small and then \(C_0\) large, so \(1+\log K\le2c_1(\lambda/h)^{1/\gamma}\) and the second term is at most \(\lambda^2 r/2\). The bound is uniform in the finite selection. This proves (QT10).

For example, suppose \(x\) is a unit vector with \(\|R^*x\|\le h\). If
\[
              \|N^i x\|^2-\|N^{i^+}x\|^2\ge\lambda^2
\]
for some \(i\in\mathcal I\), then the left side equals \(\|D_i^I J_I x\|^2\), so \(\sum r_i\ge1\) on the line of \(x\). For fixed \(\lambda>0\) and small \(h\), this forces \(n\ge c_\lambda\exp(c_\lambda h^{-1/\gamma})\). This exponent exceeds one for the unconditional fractional-kernel input. It concerns a fixed positive loss on one interval. More generally the same consequence with changed constants holds if a fixed positive loss is carried by at most a fixed number of such intervals.

Neither contractivity nor the telescoping sum of the losses alone forces that concentration. For a check, on \(\mathbb C^J\) take \(N\) diagonal with entries \(\exp(-2^{-j})\), \(1\le j\le J\), and \(x=J^{-1/2}(1,\ldots,1)\). The total loss is one, but each dyadic loss is at most \(C/J\). At \(i=0\) sum \(1-\exp(-2\cdot2^{-j})\le2\cdot2^{-j}\) before dividing by \(J\). At \(i=2^l\) the summands are \(e^{-2t}-e^{-4t}\le\min(2t,e^{-2t})\), \(t=2^{l-j}\), summable over all integer differences \(l-j\). One can take \(S_1=N^*, S_2=0\) and a constant unit row, in which case the adjoint error is one. This check addresses only the geometry and supplies no small-error example at fixed gap.

## 7. Remaining loss

The averages in (QT5) use actual powers of a common analytic coordinate. The approximate power laws of [R273 §5](2026-12-27-r273-commuting-cuts-with-hereditary-trace-bounds.md) alone do not provide the shift identity for \(D_{ik}'\). In the present argument the cost \((1+\log K)^\gamma\) remains in the root mean square error. Spectral separation in (QT8) then divides by \(b-1\). Those two steps yield \(h x^{1+\gamma}\gtrsim1\) in the iteration. For \(0<\gamma<1\), one possible route to the full exponential rate would be a bound \(C h d\) in (QT7) on the normalized families actually used in its telescoping, uniformly in the density \(q\). Indeed, in a test with \(x\le 1/h\) the remaining \(e^2\) term in (QT9) is then at most \(h^{2-2\gamma}\), allowing a step \(b-1\) of order \(h\). Establishing such a bound or controlling cancellations in that sum is a concrete next test. Even a full exponential trace estimate would still leave a dimension loss on a single small singular direction. No uniform inverse, unrestricted approximation or strict slice estimate is obtained.
