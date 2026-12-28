# R520. Second-norm division for pairs on long mixed products

28 December 2026. Endpoint. We prove a uniform second-norm estimate for exact inversion of pairs on the separated origin products used in R070, with sufficiently large successive powers. The row can depend on the entire product and have arbitrary degree. The proof uses R517–519. In particular it uses a positive analytic-square energy and different projections for the two signs of a high frequency.

## 1. Result and normalization

Let \(0<\delta<1\) and fix a strictly positive trigonometric polynomial density \(r\) of mass one with all nonconstant frequencies strictly mixed. Write \(r_i=r(z^{M_i},w^{M_i})\), \(\rho_0=1,\ \rho_i=\prod_{h\le i}r_h,\ R_i=\rho_{i-1}\), and \(m\) for product Haar. For each length \(n\ge1\) take the \(M_i\) sufficiently large in order, by lower bounds depending on \(r,\delta,n\) and earlier integers. Then for every row \(F\in A(\mathbb D^2)^{1\times2}\) with \(\delta\le|F|\le1\) on the closed bidisk,
\[
 \boxed{\quad
   \inf_{G\in A^2,\ FG=1}
       \left(\int |G|^2(\rho_n+1)\,dm\right)^{1/2}\le C_{r,\delta}.
       \quad}                                                    \tag{MD1}
\]
We will track both measures in the proof. Here \(A\) is the bidisk algebra. No uniform algebra norm on \(G\) is obtained. The estimate is independent of \(n,M_i,F\). One may also keep just the weighted measure throughout.

First take data extending to a larger bidisk with an analytic inverse \(J\) there. The individual inverse exists by the characters of the bidisk algebra, shrinking the enlargement if necessary. Use
\[
 C_F=F^*/|F|^2,\quad D_F=(-F_2,F_1)^{\mathsf T},\qquad
 u=\det(C_F,J),\qquad J=C_F+uD_F.
\]
Here \(C_F\) denotes the pointwise column only. It suffices to bound the distance of \(u\) to \(A\) in the indicated norm. Indeed subtract \(D_F H\) from \(J\) for an approximating scalar \(H\). All analytic errors below may be in the second norm closure of \(A\), since for fixed data both measures are equivalent to Haar with bounded densities and bounded reciprocals. Write \(X\equiv Y\) if their difference belongs to that closure. For general algebra data use simultaneous dilations \(F(\lambda z,\lambda w)\) and then correct their inverses to the original equation as explained in §8.

In the proof below we first obtain the estimate for \(\rho_n\). A separate issue for the simultaneous Haar assertion is the summation of the mixed terms in the second measure. We address it in §7.

## 2. Differences of radial traces

For \(s\ge0\) set \(F_s(z,w)=F(e^{-s}z,e^{-s}w)\), use the same convention for the inverse, and write \(U(s)=u_{s,s}\) on the torus as in R518. Let \(P_{\mathrm{out}}\) be the unweighted orthogonal projection onto the frequencies outside the closed nonnegative quadrant. We use
\[
 \begin{split}
   &\|P_{\mathrm{out}} U(s)\|_2\le C_\delta ,\\
   &d=U(t)-U(s),\qquad
      |d-a_z|+|d-a_w|\le C_\delta |F_t-F_s|
                              \qquad(0\le t<s).                  \tag{MD2}
 \end{split}
\]
Here \(a_z,a_w\) are functions analytic in the indicated individual variable. To prove this, for each of \(v=t,s\) choose \(Y_v\) inverting \(F_v\), analytic in \(z\) and continuous in \(w\) on the circles with disk algebra values, of norm at most \(K_\delta\). These follow by local division and a partition of unity from the disk corona bound. Put \(q_v=\det(C_{F_v},Y_v)\). Then \(U(v)-q_v=\det(Y_v,J_v)\) is analytic in \(z\). Also
\[
       |q_t-q_s-\det(Y_s,Y_t)|\le C_\delta |F_t-F_s|.
\]
Indeed \(Y_v=C_{F_v}+q_vD_{F_v}\) with \(q_v\) uniformly bounded. Replace \(C_{F_t},D_{F_t}\) in \(Y_t\) by \(C_{F_s},D_{F_s}\) at the indicated cost, and use \(\det(C_{F_s},D_{F_s})=1\). This proves the claim with \(a_z=\det(Y_t,J_t)-\det(Y_s,J_s)+\det(Y_s,Y_t)\). Interchange variables for \(a_w\). The negative \(z\) part of \(U(v)\) has norm bounded by \(\|q_v\|_2\) and similarly for \(w\), proving the first assertion. No such estimate on \(J\) was used.

The nonanalytic tail of \(U(s)\) for \(0<s\le1\) satisfies, for \(B\ge1\),
\[
 \left(\sum_{\min(p,q)<0,\ \max(|p|,|q|)>B}
                   |\widehat{U(s)}(p,q)|^2\right)^{1/2}
            \le C_\delta(s^{-1}B^{-1/2}+s^{-2}B^{-1}).           \tag{MD3}
\]
In fact \(\bar\partial_w u(e^{-s}z,e^{-s}w)\), with the derivative taken on the composite, is given by the conjugated determinant in (VC4) of R516 with row \(F_s\). Its norm and its first angular \(z\) derivative are bounded by \(C_\delta/s,\ C_\delta/s^2\) by Cauchy's estimates. Stokes with \(w^{h-1}\) shows that the coefficient at \(w^{-h}\), \(h>0\), and its angular \(z\) derivative cost at most \(C_\delta/(sh), C_\delta/(s^2h)\), using the area integral of \(|w|^{h-1}\). Sum squares for \(h>B\), and use the derivative for \(|p|>B\). The other axis is identical.

## 3. Choice of gaps and radial cuts

Use the integers \(L_i\) and radii in R519. All unweighted second norms below are denoted by \(\|\cdot\|_2\). Fix a tolerance \(\epsilon>0\) so small that
\[
          n(1+\|r\|_\infty)^n\epsilon\le 1/100 .
\]
An \(O_\delta(\epsilon)\) error at each step even in unweighted second norm then has uniformly bounded total norm under every partial product. Constants with subscript \(r\) may also depend on \(\delta\) below. Choose an even smooth cutoff \(\phi\) between zero and one, equal to one on \([-1,1]\) and zero off \([-2,2]\). Use \(S_A^z,S_A^w\) for the one-circle multipliers \(\phi(p/A),\phi(q/A)\), and \(S_A=S_A^z S_A^w\).

We give the parameter order explicitly. All bounds involving a radius chosen from a finite list are imposed for the entire list before the row is known.
* Choose \(L_i\) after \(M_{i-1}\), and after any previous upper truncation \(B_{i-2}\) already fixed, so large that \(2B_{i-2}+\deg R_i<L_i\) when applicable. Impose R519, including its compact uniformity requirements. Require uniform boundedness on \(L^2(R_i m)\) of \(S_{4L_i}^{z,w}\) and the high parts with symbols \(\mathbf1_{\pm p>0}(1-\phi(p/(4L_i)))\) and their \(w\) analogues. Here the notation for \(S^{z,w}\) means each separate operator. Each unweighted multiplier has norm at most one. The commutator with \(\sqrt{R_i}\) has arbitrarily small unweighted norm by the monomial argument of (AS3), including the high parts since their symbols are Lipschitz at this scale. Taking the commutator norm at most \(\sqrt{\min R_i}\) gives weighted norm at most two.
* Choose a finite geometric list of candidates for \(s=t_{i-1}\), all positive, with \(s L_i\le\epsilon\) and, for \(i>1\), \(s\le 1/(10M_{i-1})\). We may decrease the entire list further under any previously fixed upper bounds. Use ratio \(1/2\) and at least \(C/\epsilon^2\) terms. For every row as in §1 a choice then exists with
\[
                s\|(\mathcal R F)_{s,s}\|_2\le\epsilon.         \tag{MD4}
\]
Indeed \(\sum_s(sd)^2 e^{-2sd}\) over such a geometric list is bounded by an absolute constant for every total degree \(d\ge0\). Apply Parseval to the row and take the smallest term.
* For \(i>1\), after this list choose \(B_{i-1}\) so large that (MD3) costs at most \(C_\delta\epsilon\) at all its radii and all earlier ones. Require \(B_{i-1}\) increasing, larger than \(10\deg \rho_{i-1}+100 L_{i-1}+100M_{i-1}\). No \(B_n\) is needed.
* Now choose \(M_i\) so large that all the requirements of R519 hold, \(s\ge4/M_i\) for the list, \(M_i>10(1+2B_{i-1}+\deg R_i+10L_i)\) with \(B_0=0\), and (MD3) at \(B=M_i/2\) costs at most \(C_\delta\epsilon\) at the current list. This order makes \(L_{i+1}\) available before \(B_i\), so consecutive upper and lower cutoffs can overlap. We shall separate by parity.

There are additional finite lower and upper bounds in §4, with the same order of choice. After the integers are fixed and the row known select \(t_{i-1}\) by (MD4) and put \(t_n=0\).

## 4. A square sum of the actual row changes

For \(\Delta_i=F_{t_i}-F_{t_{i-1}}\) on the torus,
\[
                       \sum_i\|\Delta_i\|_{2,R_i}^2\le C_r .     \tag{MD5}
\]
Here and below a density in the norm refers to integration against its product with \(m\). We include the details of the order of choices for this weighted sum. With \(s=t_{i-1},t=t_i\) the multiplier on nonnegative total degrees \(d\) is \(e^{-td}-e^{-sd}\). Cut it smoothly to a band
\[
             \alpha/s\le d\le \beta/t
\]
with no upper restriction if \(t=0\), leaving it unchanged on \(2\alpha/s\le d\le\beta/(2t)\), and extending by zero for negative \(d\). Here \(\alpha>0\) is sufficiently small and \(\beta>1\) sufficiently large depending only on \(\epsilon\). The uniform error is at most \(\epsilon\), by \(1-e^{-sd}\le sd\) at the lower end and exponential decay at the upper. The Lipschitz constant of the resulting real multiplier \(T_i\) is at most \(C_\epsilon s\).

Before choosing the list for \(s\), fix a sufficiently small upper bound to make both commutators with \(R_i,\sqrt{R_i}\) have norm at most \(\epsilon\) as in (AS3). Make \(\alpha/s\) larger than all upper edges of bands with indices at most \(i-2\) plus twice the sum of earlier coordinate degree bounds plus one. Those upper edges are known from the earlier lists. When choosing \(M_i\), require that it exceed all earlier upper edges, including \(\beta/s\) for band \(i-1\), plus the sum of all earlier degree bounds plus one. These choices are compatible with §3.

Now the proof of R518 (BD4) applies to each parity separately with \(W_i=T_i^2 F\), \(V_i=W_i/r_i\). The same pairings and orthogonality hold, since future factors have power larger than the indicated band's upper edge and within either parity the total degree gaps hold. The final band may have no upper end since it has no future factor, and second norm approximation suffices there. With \(X^2\) the corresponding sum of \(\|T_i F\|_{2,R_i}^2\), one has
\[
                X^2\le n\epsilon+(\min r)^{-1/2}(X+\sqrt n\epsilon).
\]
Restore the cutoff errors using the choice of \(\epsilon\). This proves (MD5). For unweighted Haar the sum is at most one directly, by nonnegative telescoping of the multipliers at each degree.

## 5. The low part of a trace difference

Put \(d_i=U(t_i)-U(t_{i-1}),\ L=L_i,\ A_i=S_{4L}\). Apply R519 with \(P=F\), using (AS1) of R517 and scaling \(u\) by a fixed constant if needed. We have
\[
      A_i d_i\equiv l_i+\xi_i,\qquad
           |l_i|\le C_\delta b_i,\qquad
           \|\xi_i\|_2\le C_\delta\epsilon .                     \tag{MD6}
\]
Here and below the fixed cutoff merits only an absolute constant. To see this, put \(s=t_{i-1},\ t=t_i\), and use the radial identity of (BD5) before integrating in angles. Taylor's formula gives
\[
 d_i=-(s-t)U'(s)+\int_t^s(a-t)
              \left(4\mathcal L u[v_a]-\mathcal A^2 U(a)\right)da ,
       \qquad v_a=(e^{-a}\zeta,e^{-a}\omega).
\]
With kernel bounded by \(C K_L\) as in R519 §4, \(A_i\) applied to the Levi term costs \(C_\delta b_i\) pointwise. The angular second derivative after \(A_i\) and \(P_{\mathrm{out}}\) costs \(C_\delta L^2\) in unweighted second norm by (MD2), hence the integral costs at most \(C_\delta (sL)^2\). For the initial derivative use
\[
 U'(s)+\mathcal A U(s)/i
          =-2\sum_{j=1}^2 \overline{(v_s)_j}\,u_{\bar j}(v_s)
\]
where division by \(i\) in this display means the imaginary unit. The right side has norm at most \(C_\delta\|(\mathcal R F)_{s,s}\|_2\) by the line version of (VC4) of R516. The angular term costs \(C_\delta L\) after the two projections. Thus (MD4) and \(sL\le\epsilon\) give (MD6). We have discarded only nonnegative-quadrant terms of the first and angular derivatives. Also \(U(t_0)\equiv P_{\mathrm{out}}U(t_0)\), of unweighted norm at most \(C_\delta\), with tail above \(M_1/2\) of size \(C_\delta\epsilon\) by §3. To bound the weighted norm of this initial term require (MD3) also at \(B=M_1/4\). The squared norm of the truncation through \(M_1/4\) integrates identically under Haar and the full product by the gap. The discarded norm is harmless by the choice of \(\epsilon\).

## 6. The high part and its projection against the new factor

Let \(H_z^\pm,H_w^\pm\) be the high multipliers from §3 at the current \(L_i\). With \(a_z,a_w\) from (MD2) for \(d_i\), put
\[
 f_i= H_z^-(d_i-a_z)+H_z^+(d_i-a_w)
     +S_{4L_i}^z\left[H_w^-(d_i-a_w)+H_w^+(d_i-a_z)\right].
\]
Since \(H_z^-a_z=H_w^-a_w=0\) and the two positive high terms of the subtracted fields are analytic in both variables,
\[
                 (1-A_i)d_i\equiv f_i,\qquad
               \|f_i\|_{2,R_i}\le C_\delta\|\Delta_i\|_{2,R_i}.
                                                                    \tag{MD7}
\]
The same norm estimate holds under Haar. Let \(c_i=S_{B_i} f_i\) for \(i<n\), \(c_n=f_n\). Increase \(B_i\) in §3 if necessary for the commutators of \(S_{B_i}\) with \(\sqrt{R_i}\), giving norm at most two on \(L^2(R_i m)\). Then
\[
 (1-A_i)d_i\equiv c_i+\xi_i',\quad \|\xi_i'\|_2\le C_\delta\epsilon,\qquad
                \sum_i\|c_i\|_{2,\rho_n}^2\le C_r.              \tag{MD8}
\]
Indeed the nonanalytic tail after truncation is the same as that of \((1-A_i)d_i\) with the multiplier \(1-S_{B_i}\), hence is controlled by (MD3). All frequencies of \(c_i\) for \(i<n\) are at most \(2B_i\) in absolute coordinate degree. Thus \(\int|c_i|^2\rho_n=\int|c_i|^2 R_i r_i\) by the gap to \(M_{i+1}\). For \(i=n\) this is automatic. Now use (MD5) and \(r_i\le\|r\|_\infty\).

The high part has zero Fourier coefficients when both coordinate magnitudes are at most \(4L_i\). Define
\[
                     v_i=S_{L_i}(r_i c_i).
\]
It is a polynomial of degree at most \(2L_i\). We claim
\[
                 |v_i|\le C_r b_i+|\eta_i|,\qquad
                           \|\eta_i\|_2\le C_r\epsilon.          \tag{MD9}
\]
First \(S_{L_i} c_i=0\). The nonconstant modes of \(r_i\) shift frequencies from boxes centered at strictly mixed frequencies with both magnitudes at least \(M_i\). In computing \(S_{L_i}((r_i-1)c_i)\) only the coefficients of \(d_i\) in those boxes can contribute. Indeed the analytic changes in (MD7) have no coefficients there, \(A_i\) vanishes there, and the truncation at \(B_i\) has symbol one there if \(i<n\). Hence
\[
              v_i=S_{L_i}\big((r_i-1)(U(t_i)-U(t_{i-1}))\big).
\]
For \(U(t_i)\) use (LE3). For \(U(t_{i-1})\) the boxes are in the nonanalytic tail above \(M_i/2\), with norm bounded by (MD3) and the choice of \(M_i\). Multiplication by \(r_i-1\) and the cutoff cost a bounded factor. This proves (MD9).

## 7. Summation and simultaneous measures

The polynomials \(v_i\) were introduced only to estimate the norm of \(\sum c_i\). By (MD9), (LE2) and the tolerance choice,
\[
        \left\|\sum_i |v_i|\right\|_{2,\rho_n}\le C_r .
\]
For \(j\le i-2\), \(c_j-v_j\) has degree at most \(2B_j\), and after multiplying by \(R_i\) the degree is less than \(L_i\). Thus
\[
           \int (c_i-v_i)\overline{(c_j-v_j)}\rho_n\,dm=0 .      \tag{MD10}
\]
Indeed all factors after \(i\) disappear by the degree gaps or are absent at \(i=n\). In the term with \(c_i\), move \(S_{L_i}\) from the lower test, which it fixes, onto \(r_i c_i\). This yields \(v_i\) paired against the lower test with \(R_i\). For the term with \(v_i\) itself the factor \(r_i\) can be dropped since the remaining degrees are less than \(M_i\). This proves (MD10). Pythagoras separately within the two parities and (MD8) now bound \(\|\sum c_i\|_{2,\rho_n}\le C_r\).

The common representative used in the proof is
\[
           P_{\mathrm{out}}U(t_0)+\sum_i (l_i+\xi_i+c_i+\xi_i').
                                                                    \tag{MD11}
\]
It differs from \(u\) on the boundary by an element of the analytic closure. We have shown it has uniformly bounded second norm under \(\rho_n\). It has the same property under Haar. In fact the \(c_i\) alone are orthogonal within each parity there by their upper and lower degree gaps, and their unweighted squares sum to a bounded amount by (MD7) and unweighted (MD5). For \(\sum l_i\) apply (LE2) also to the constant base density one with the same integer bounds. The \(e_i,b_i\) are independent of the base density. The initial term and the errors are controlled directly under Haar. This proves the simultaneous assertion at the level of analytic closure.

More generally the construction works simultaneously for **every** choice of the successive base factors from a fixed finite list of strictly positive mixed trigonometric probability densities. Impose all the lower bounds for this list and all prefixes in advance and choose the tolerance with the largest supremum norm. The choices in (MD4), the disk fields, the multipliers and the representative (MD11) are independent of the particular product. The \(v_i\) depend on the law but are used only to prove its bound. Therefore a single analytic correction suffices even for arbitrary mixtures of such products, with no cost for the number of choices.

## 8. Passage to algebra inverses and limitation

Approximate the analytic part of \(u\) obtained from (MD11) by polynomials in unweighted second norm to any necessary accuracy, using the finite upper bound on all the densities for the fixed length. Thus \(J-D_F H\) gives algebra inverses with the asserted uniform second norms, with an arbitrarily small additive slack. For general \(F\) take an individual algebra inverse \(J^0\) and dilate the data and that inverse together. For inverses \(G_\lambda\) supplied by the smooth result set
\[
                  G=G_\lambda+J^0(F_\lambda-F)G_\lambda .
\]
Then \(FG=1\) and the increase factor in every second norm is at most \(1+\|J^0\|_\infty\|F_\lambda-F\|_\infty\), tending to one. This completes (MD1).

The proof does not place \(G\) in a uniform supremum ball. It uses the length-two identity in (MD2) essentially, as well as separation of the frequencies and control of each base density. In particular (MD1) only bounds a weighted exact inverse cost on these laws. An inference to uniform bounded approximation or the full corona theorem would need a further argument. A next test is whether any absolutely continuous changes of those laws can be absorbed, or whether an analogous construction with exterior corrections works for longer rows.
