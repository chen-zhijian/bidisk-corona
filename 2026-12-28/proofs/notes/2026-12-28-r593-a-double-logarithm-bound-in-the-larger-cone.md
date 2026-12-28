# R593. A double logarithm bound in the larger cone

28 December 2026. Endpoint. Working proof. The determinant comparison after an adaptive polynomial correction gives a gain over using (CS8) across all scales separately. The corrections themselves can move. In their first variation the additional identity \(F\wedge\nu=0\) is important.

## 1. Result and assumptions

Fix \(D>1,\ m\ge2,\ 0<\delta<1\). Write \((z,w)=(t,t\lambda)\) on the torus and let \(\mathcal A_D\) be the uniform algebra with frequencies \(n\ge0,\ |j|\le Dn\). For an original polynomial row \(F\) of total degree at most \(n\) with \(\delta\le |F|\le1\) on the closed bidisk, set
\[
         h^{-1}=\inf\{\|J\|_\infty:FJ=1,\ J\in\mathcal A_D^m\}.
\]
Then for some finite \(C,q\) depending only on the fixed data,
\[
             \boxed{\qquad h^{-1}\le
                C(1+\log(1+\log(2+n)))^q .\qquad}              \tag{DL1}
\]
This is a growing bound. The enlargement of the inverse algebra is also essential to the proof.

Use (CS1) of R590 with probability \(\sigma\), column \(g\), \(\mu=(F-h\bar g)\sigma\), \(\nu=(F\wedge\mu)/h\) and \(U=(\mu,\nu)\) of bounded variation. Write
\[
          h\nu[A,L]=(FA)(\mu\cdot L)-(FL)(\mu\cdot A)
\]
for columns \(A,L\), using bilinear products. In particular
\[
        (Fp)\nu[J,L]=(FJ)\nu[p,L]+(FL)\nu[J,p].                 \tag{DL2}
\]
The moment list and moving centers \(V,C_i,v_i,b_i,M_i,E_i\) are those of R592 with \(\rho=1/4\). We use \(N\) for the dyadic frequency and \(i\) for the depth at the site \((N,x)\). The transition for the proof is \(Q=Q_{N,2}\); all \(M_i,E_i\) without another indication use the longer factor \(B\) of that note. Choose \(J_N\) as in R590 so \(t^N J_N\) is an original column of bounded norm and \(FJ_N=1+t^{q_0 N}H_N\) with \(H_N\) original and \(q_0\ge10\) fixed. All estimates below have fixed constants, written as \(C^{d+1}\) for exponential growth in depth \(d\). We may increase \(C\) finitely many times.

## 2. Transition bookkeeping

At any fixed dyadic factor \(L\in\{2,B,2B\}\) use
\[
  E_{i,L}(N,x)=\int Q_{N,L}(x-y)|C_i V_{LN}(y)|\,dm(y)-|v_i|.
\]
The estimates (IM3) remain true for \(E_{i,L}\) and the corresponding summed replacement error \(R_{i,L}\) between \(C_i\) at \((N,x)\) and its value at \((LN,y)\). In fact the telescoping estimate in R592 §2 uses \(\log_2 L\). The proof of (IM4) and the next comparison use \(E_{i,L}\) at the parent, and (IM1) at the child with its original \(E_i\). Thus, writing \(L_{i,L}=\sum_N\int E_{i,L}\),
\[
  R_{i+1,L}\le C(R_{i,L}+L_{i,L}+L_i),\qquad
                    R_{i,L}+L_{i,L}\le C^{i+1}.
\]
Here we used \(\|U\|\le C_m\) and the already proved bound on \(L_i\).

At the successor \((2N,y)\) denote its choices by primes. Write
\[
   a=C_i V_{2N}(y),\quad a'=C_i' V_{2N}(y),\quad e=e(v_i),
          \quad e'=e(a'),\quad e_a=e(a),\qquad u=|e'-e|
\]
where \(e(v)\) denotes unit direction with a fixed convention at zero. Define
\[
 \begin{split}
 \widetilde M&=Q_{2N,B}*|C_i V_{2BN}|(y),\quad
               \widetilde E=\widetilde M-|a|,\qquad
 W=\int Q(x-y)|a|\,dm(y)=|v_i|+E_{i,2}\le M_i .
 \end{split}
\]
The \(C_i\) in the convolution is frozen at the parent. Use \(\mathcal I\) to denote summation in \(N\) and integration in \(x,y\) with weight \(Q(x-y)\). Then
\[
 \begin{split}
 \mathcal I\big(|a-a'|+\widetilde E+|a|\,|e_a-e|^2
                              +\widetilde M u^2\big)&\le C^{i+1},\\
 \mathcal I\big(\widetilde M E_i/M_i\big)&\le C^{i+1}.            \tag{DL3}
 \end{split}
\]
Indeed the first replacement uses \(R_{i,2}\), and \(\int Q\widetilde E\,dm(y)=E_{i,2B}-E_{i,2}\) by composition. Also \(\int Q|a||e_a-e|^2\,dm(y)=2E_{i,2}\). To pass to \(u\) use \(|a||e_a-e'|\le2|a-a'|\) and \(u\le2\). The second line follows from \(W\le M_i\) and the bound on \(\widetilde E\). Ratios with zero denominator are taken to be zero. If \(M_i=0\) the \(W\) contribution vanishes.

The following consequence will be useful. For a bounded parent column \(p\) with \(b_i p=1\), and any unit multiplier \(T\) allowed by (AD3) at \(2N\) with \(c_0=3\), one has
\[
 \mathcal I\left(u\,\big|K_{2N}*(T(1-Fp) C_i V)(y)\big|\right)
                                                       \le C^{i+1}       \tag{DL4}
\]
on any selected parent sites with that normalization. In this formula the multiplier coefficients may depend on \(N,x,y\), frozen in each convolution. To see it, \( (1-Fp)C_i V=(1-p\cdot S)C_i V\) with the shifts of R592 §1. By (AD3) on the frozen measure \(C_i V\) the convolution is bounded by
\[
        C\big(\sqrt{\widetilde M\widetilde E}
                           + |(1-p\cdot S)a|\big).
\]
Moreover
\[
        |(1-p\cdot S)a|\le C|a|\big(|e_a-e|+\sqrt{E_i/M_i}\big)
\]
by (IM1) when \(|v_i|\ge M_i/2>0\) and by boundedness when \(0<|v_i|<M_i/2\) or \(v_i=0<M_i\). The term with \(|a|\) is zero almost everywhere under the transition when \(M_i=0\). Multiply by \(u\), use Cauchy–Schwarz and (DL3). This proves (DL4). We also use the crude bound \(C\widetilde M\) without the factor \(1-Fp\), and therefore summability with multiplier \(u^2\). Estimates for contractions of the displayed vectors with fixed bounded functionals, in particular selecting their order-zero \(\nu\) blocks, follow with the corresponding norm factors.

## 3. The moving polynomial correction

Take a smooth bounded column \(p(e)\) on the unit sphere, equal to \(b(e)^*/|b(e)|^2\) for \(|b(e)|\ge c\) of (IM1), with a smooth cutoff to zero for \(|b(e)|\le c/2\). Use a smooth homogeneous degree-zero extension away from zero for differentiation. All first and second derivatives on the sphere are bounded independently of the coefficient dimension, by the formula in (IM1). Set
\[
 \begin{split}
    p_i&=p(e(v_i)),\quad r_i=1-Fp_i,\quad B_i=(1+r_i)p_i,
                         \qquad R_i=\prod_{j<i} r_j^2,\\
    P&=\sum_{i<d}R_i B_i,\qquad 1-FP=R_d .                     \tag{DL5}
 \end{split}
\]
Here \(R_i\) denotes the residual polynomial only, distinct from the summed replacement error with two indices in §2. This version uses all \(d\) factors, including after a cutoff. Call a parent index bad if \(M_i=0\) or \(E_i>c_1 M_i\) with \(c_1\) as in (IM1). For a good index \(b_i p_i=1\). If the first \(i\) indices \(0,\ldots,i-1\) are good, multiplication of \(\nu\) by \(R_i\) is the contraction of the order-zero \(\nu\) block of \(C_i V\) against \(\bigotimes_{j<i}p_j^{\otimes2}\), of norm at most \(C^i\).

We claim
\[
 \sum_N\int\left|
    \int Q(x-y)\,
         (K_{2N}*\nu[J_{2N},P'-P])(y)\,dm(y)\right|dm(x)
                                                        \le C^{d+1}.     \tag{DL6}
\]
All choices in \(P'\) and \(P\) are held fixed inside \(K_{2N}\), and the absolute value outside the \(Q\) integral is essential. Use the hybrid expansion replacing factors from the last to the first,
\[
 P'-P=\sum_{i<d} R_i
         \big[ B_i'-B_i+(r_i'^2-r_i^2)P'_{>i}\big],             \tag{DL7}
\]
where \(P'_{>i}\) is the polynomial on the remaining factors \(i+1,\ldots,d-1\) with prefix restarted at one. All multiplier norms have at most \(C^{d+1}\) growth, including derivatives of the single-factor polynomial in its direction parameter. If a first bad index \(j\le i\) occurs, factor off \(R_j\) and use (AD3) on \(C_j V\) at the child. This part costs at most \(C^{d+1}\widetilde M\) with depth \(j\). Its integrated sum on the indicated parent sites is bounded by \(C^{d+1}\) after increasing \(C\), since \(W\le M_j\le c_1^{-1}E_j\) on those sites and \(\mathcal I(\widetilde E)\le C^{j+1}\). This also covers \(M_j=0\). There are at most \(d^2\) index choices, absorbed into the exponential constant.

Now consider good parents through index \(i\), so the prefix is a contraction on \(C_i V\). Write \(p=p_i\), \(J=J_{2N}\), \(L=B_i'-B_i\). Then
\[
 \|p_i'-p_i\|\le C u,\qquad \|L\|_\infty\le C u,\qquad
    FL=r_i^2-r_i'^2=2(1-Fp)F(p_i'-p_i)-(F(p_i'-p_i))^2.         \tag{DL8}
\]
All terms with \(FL\) in (DL7) cost at most \(C^{d+1}\) in the summed first norm by (DL4) and the \(u^2\) estimate. The multiplier may include \(J\) with delay \(2N\) allowed at the child. For the first term use (DL2) to write
\[
   \nu[J,L]=\nu[p,L]+(1-Fp)\nu[J,L]+(FL)\nu[J,p]
                                     +(FJ-1)\nu[p,L].
\]
The last term after multiplication by \(R_i\) has zero smoothing at \(2N\) by the delay in \(FJ-1\). The two preceding errors have exactly the bounds just proved using (DL4), (DL8) and (DL3). It remains to sum the term with \(R_i\nu[p,L]\), which no longer involves \(J\).

## 4. Cancellation of the linear term

For this last term consider the single-factor polynomial
\[
                    B(e,F)=(2-Fp(e))p(e).
\]
Expand the coefficient difference \(B(e',F)-B(e,F)\) in real directions at \(e\), with error bounded in coefficient norm by \(C u^2\). The polynomial is of degree one in \(F\). After the prefix contraction, smoothing of this error costs at most \(C^{i+1}|a|u^2\) by using the order-zero and order-one blocks of \(a\), hence is summable by (DL3). The linear term after smoothing has the form
\[
                        \Lambda_x(a,e'-e),
\]
where \(\Lambda_x\) is real bilinear with values in \(\mathbb C\), bounded by \(C^{i+1}\) and fixed at the parent. Indeed select the same two blocks, undo the weight \(\rho\) on the order-one block, and contract against the frozen prefix, \(p\) and the coefficient derivatives. As \(B(e,F)\) was extended homogeneously of degree zero, \(\Lambda_x(v,e)=0\) for every \(v\).

Replace \(e'\) by \(e_a\) at cost \(C^{i+1}|a-a'|\), and \(a\) in the first argument by \(|a|e\) at cost \(C^{i+1}|a||e_a-e|^2\). Both errors are summable by (DL3). But
\[
  \int Q(x-y)\Lambda_x(e,|a|(e_a-e))\,dm(y)
             =\Lambda_x(e,v_i-W e)=0 .
\]
Here \(v_i=|v_i|e\) also holds at zero. These cancellations apply over every selected set of parent sites, since there is no restriction on children in the last integral. Summing (DL7) now proves (DL6). The appearance of \(1-Fp\) in (DL8) is the reason for the second power in the correction.

## 5. Conservation across many scales

Define the corrected scalar
\[
   \mathcal T_N(x)=
        \big(K_N*((P+R_d J_N)\cdot\mu)\big)(x),
                   \qquad T_N=K_N*(J_N\cdot\mu),
\]
with \(P,R_d\) fixed at the site. Then
\[
                    \mathcal T_N-T_N=h K_N*\nu[J_N,P]           \tag{DL9}
\]
since terms involving \(FJ_N-1\) vanish by the high delay. In particular \(\|\mathcal T_N-T_N\|_{L^1(dm)}\le C^{d+1}h\) at each scale by (AD3) or positivity and the uniform bounds.

Freeze the parent choice \(P,R_d\) also in the child. After composing the two smoothing kernels the increment is
\[
      K_N*(R_d(J_{2N}-J_N)\cdot\mu)
                       =h K_N*(R_d\nu[J_N,J_{2N}]).
\]
This equality again uses the delays, now allowing the negative shift \(2N\) in the other column. The minor has delay at most \(3N\) as in (CS8). If all indices through \(d-1\) are good the right side is bounded by \(C^{d+1}h M_d\), by the contraction on \(C_d V\) and (AD3). At a first bad index \(j<d\) instead use the prefix of length \(j\) and the remaining bounded multipliers, for a bound \(C^{d+1}h M_j\le C^{d+1}h E_j\) on increasing the constant. The change from frozen to actual child correction is exactly the integrand in (DL6) multiplied by \(h\), by (DL9).

For arbitrary measurable sets \(\Omega_N\) with \(L=\sum_N\int_{\Omega_N}M_0\,dm<\infty\), (IM5), Hölder and (DL6) now yield
\[
 \boxed{\quad
    \sum_N\int_{\Omega_N}
       | Q_{N,2}*\mathcal T_{2N}-\mathcal T_N |\,dm
                            \le C^{d+1} h(1+L^{2^{-d}}).
       \quad}                                                   \tag{DL10}
\]
Unlike (IM7) the whole right side carries the factor \(h\). The comparison with \(T_N\) in (DL9) costs only at the two ends of a fixed interval after integrating over the whole torus. In particular for \(1\le A<B'\) dyadic and \(l=\log_2(B'/A)\),
\[
    \left|\int (T_{B'}-T_A)\,dm\right|
                   \le C^{d+1}h(1+l^{2^{-d}})
                   \le C' h(1+\log(1+l))^{q}                   \tag{DL11}
\]
where the final bound uses \(d=\max(1,\lceil\log_2(1+\log(1+l))\rceil)\) and some fixed finite \(q>0\). We used \(\int M_0\le\|V\|\le C_m\) on every scale. The argument through (DL11) applies to all original algebra rows with the gap, without degree restriction.

## 6. The ends for a polynomial row

At \(N=1\), choose an original column \(J_0\) of bounded norm with \(FJ_0=1+t^{q_0}H_0\) by (LRC1) with \(u=0,\ v=q_0\). Then \(\int J_0\cdot d\mu=0\) and
\[
                         \left|\int T_1\,dm\right|\le C h
\]
by the same determinant comparison against \(J_1\). Indeed \(t^{q_0}H_0 J_1\) and \(t^{q_0}H_1 J_0\) are original and pair to zero with \(\mu\).

For the upper scale we require no regularity of \(\sigma\). On the torus take the trigonometric column
\[
              P_* = F^*\sum_{i=0}^{a-1}(1-|F|^2)^i ,
\]
where \(a\) is fixed sufficiently large in terms of \(\delta\) and the uniform bound on \(J_N\). Then \(\|P_*\|\le1/\delta\), \(\|1-FP_*\|\le(1-\delta^2)^a\), and both absolute frequency bounds in \((t,\lambda)\) are at most \(2an\). Choose the first dyadic \(N\ge4a(n+1)\). The product \((FJ_N-1)P_*\) belongs to \(\mathcal A_D^m\), since each product of \(t^{q_0N}\) and a monomial in \(P_*\) is in the cone and \(H_N\) is original. Therefore
\[
 \begin{split}
 \left|\int T_N\,dm-1\right|
 &\le \left|\int P_*\cdot d\mu-1\right|
     +\left|\int (1-FP_*)J_N\cdot d\mu\right|
     + h\left|\int d\nu[J_N,P_*]\right|\\
 &\le C(1-\delta^2)^a+C h\le 1/4+C h .
 \end{split}
\]
This uses the determinant identity without any assumption that \(P_*\) itself is analytic. The constants on the last line can be chosen independently of \(a,n\). Combining the end estimates with (DL11) proves (DL1), since \(\log_2 N\le C(1+\log(2+n))\). The proof also works for an original algebra row having a uniformly accurate trigonometric pointwise inverse at a specified frequency bound, with that bound replacing the degree up to constants.

The two end estimates have different mechanisms. At the coarse end a fixed analytic delay suffices; at the fine end it is the vanishing of the pairing with the high shift times a nonanalytic polynomial that permits using a pointwise inverse. Neither gives a uniform terminal scale for all rows. An immediate next test is to replace the target \(1\) by a delay and impose a free terminal residual, so that only the ratio of the two frequencies enters (DL11). It matters in that test whether products with the terminal residual still annihilate the relevant smoothing kernels.
