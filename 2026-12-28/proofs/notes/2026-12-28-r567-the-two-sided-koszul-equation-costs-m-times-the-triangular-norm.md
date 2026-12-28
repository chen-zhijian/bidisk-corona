# R567. The two-sided Koszul equation on separated bands

28 December 2026. Endpoint. We quantify R565 at a fixed inverse cost and use the correction row itself to prescribe a small analytic target on the Koszul differential. This gives a test of the cost of solving from both sides of a general operator. The lower bound reaches order \(M^2\) already when the logarithm of the rank reaches order \(M\). The upper construction solves the equation exactly.

## 1. Statement

Use an individual \(F_*\), \(M\), \(\lambda=M^{-1}\) as in R566, \(m\ge2\). Use the constant \(C\) of R565 for disk inverses. Fix \(k\ge2\) and the numerical skew contraction \(B\) of R565 §5, and put
\[
       t=\|B_-\|=\|B_+\|,\qquad
   \frac1\pi\left(\sum_{j=1}^{k-1}\frac1j-\frac{k-1}{k}\right)
                  \le t\le\frac1\pi\sum_{j=1}^{k-1}\frac1j .
\]
Write \(p_k=1+\log(k-1)\). The upper bound follows by summing shift norms. Take compositions \(F\) of this single parent and marked mixtures as in R565, with accuracy going to zero at this **fixed \(M,k\)**. Use the analytic disk symbols
\[
       A=A_F:W^m\to W,\qquad d=\iota_{A_F}:
             W\otimes\wedge^2\mathbb C^m\to W^m .
\]
The notation for \(d\) means the matrix of the usual Koszul differential in degree two, replacing each scalar entry by its Wold symbol. It is contractive, since physically it is multiplication by the differential of the row \(F\). We have \(A d=0\). There are analytic contractions \(Z:W\otimes\wedge^2\mathbb C^m\to W\) factoring contractively through \(\mathbb C^k\), for which the infimum \(N\) of \(\|\Omega\|_\infty\) over analytic operator solutions
\[
                 A\Omega d=Z,\qquad\Omega:W^m\to W^m             \tag{KC1}
\]
satisfies
\[
 \boxed{\quad
    \frac{(t-\lambda C p_k)_+}{2\lambda+C\lambda^2 p_k}
       \ \le\ \liminf N\ \le\ \limsup N\
       \le\min\{M^2,(1+C(1+\lambda)) M t\}.
   \quad}                                                        \tag{KC2}
\]
In particular for \(M\ge8\pi C\) this is order \(M\min(\log k,M)\), with constants depending only on the disk bound. For pairs \(d=(-A_{F_2},A_{F_1})^{\mathsf T}\) up to sign. Thus the lower estimate is for ordinary two-sided division of an analytic operator by a row and the column of its components, after a numerical unitary rotation. For larger \(m\) the target satisfies the compatibility condition at degree three automatically.

## 2. Preparation with a common outer function

Use the notation of R565 with a few distinctions. All \(o(1)\) terms through §4 refer to the accuracy at fixed \(M,k\), not to the size of \(\lambda\). Write \(R_0=E_0^*A\), and let \(R\) be the stack of **corrected** rows from §2 there, before normalization. Then
\[
              R_0=R+\eta S,\qquad
          \eta=\lambda+\gamma,\qquad \|S\|\le1,\quad\|R\|\le1+\eta ,
                    \qquad\gamma\downarrow0.                    \tag{KC3}
\]
For the joint bound on the difference apply Cauchy–Schwarz separately on each marked fiber, with the first factor the conditional second norm of \(F-V_i/\rho_i\), at most \(\eta\). Summing with the factor \(1/k\) from normalization of the mark indicators gives \(\eta^2\) times the squared input norm by the isometry. The rows of \(R\) have frequencies \(>L_i\). Each row of \(S\) has frequencies \(\ge-D_i\), because this holds for \(e_i^*A\).

Use the high analytic column approximants \(E\) to \(E_0\) of R565 with frequencies \(\ge L_i\) in column \(i\). Use also the approximants to \(D\) in R565 §3 with frequencies \(\ge-n_i\) in column \(i\). Denote this latter list now by \(D'\). We can take
\[
 \|E\|_\infty\le1,\quad\|D'\|_\infty\le C,\quad
       \|A D'-E\|_\infty=o(1),\quad
    \|E-E_0\|_{L^2(S_2)}+\|D'-D\|_{L^2(S_2)}=o(1).             \tag{KC4}
\]
Indeed first use the normalization in R565 §3 on both lists separately, multiplying even the delayed columns by a common analytic scalar on each list. The difference \(A D'-E\) now tends to zero in second mean. If its second norm is \(\epsilon^2\), multiply both lists by the same outer function of modulus \(\min(1,\epsilon/\|A D'-E\|)\) on the boundary, taking the value 1 where the difference vanishes. Omit this step for zero difference. The integrated negative log is at most \(\epsilon\), so (KC4) follows without changing any lower frequency bounds. In particular \(E_0^*E=I+o(1)\) in second mean. Choose an analytic inverse symbol \(G\) obtained by composing an algebra inverse of the old row, with
\[
                    A G=I,\qquad \|G\|_\infty\le M+o(1).
\]

## 3. Target and upper estimates

Set
\[
                  Y=E B R,\qquad Z=\eta^{-1}Y d .
\]
This factors contractively since \(R d=-\eta S d\) on the boundary. We may always take \(\Omega=G Y/\eta\), but a better elementary estimate uses \(Z\) directly. In fact with the analytic operator \(J_G u=G\wedge u\), from degree one to degree two, \(d J_G+G A=I\). Its norm is at most \(M+o(1)\) by the physical multiplication realization and the alternating tensor norm. It follows that \(Z J_G d=Z\). Thus \(G Z J_G\) solves (KC1) with cost at most \(M^2+o(1)\).

For the lower triangle \(E B_- S\) is analytic by \(L_i>D_j\) for \(i>j\). Use \(-G E B_- S\) for this part of \(\Omega\), of cost \((M+o(1))t\). For the upper triangle use
\[
                \eta^{-1}
          \big[D' B_+ R+G(E-A D')B_+R\big].
\]
Both terms are analytic by \(L_j>n_i\) for \(i<j\), and the cost is at most \((C+o(1))(1+\eta)t/\eta\). Applying \(A\) and \(d\) gives exactly the required part. This proves the upper estimates.

## 4. Lower estimate and the second use of the row error

Take analytic solutions with bounded norms at this fixed \(M,k\). By the upper estimates this suffices to bound the infimum. The homotopy identity in §3 yields
\[
    Y=\Lambda A+\eta A\Omega,\qquad
                       \Lambda=(Y-\eta A\Omega)G ,
\]
since the difference before multiplication by \(G\) kills \(d\). Write \(\int\) for a circle average. On multiplying by \(E_0^*\) and \(D'\) as in R565, put
\[
           L=\int E_0^*\Lambda E,\qquad P=\int R\Omega D'.
\]
Using (KC3)–(KC4), \(R D'=E_0^*A D'-\eta S D'\), and \(\|B\|\le1\), we obtain
\[
          B=L+\eta P+V,\qquad
            \|V\|\le\eta C+\eta^2 C\|\Omega\|_\infty+o(1).       \tag{KC5}
\]
The matrix \(L\) is lower triangular including its diagonal by the upper cutoff on \(E_0\) and lower cutoff on \(E\). The matrix \(P\) is upper triangular including its diagonal by the bounds on \(R,D'\). More importantly,
\[
                      \|L\|\le\eta^2(M+o(1))\|\Omega\|_\infty
                                                    +o(1).       \tag{KC6}
\]
Indeed \(\int E_0^* Y G E=\int B R G E+o(1)=o(1)\) because \(R\) has strictly positive frequencies. In \(\eta\int E_0^* A\Omega G E\) the same argument kills the part with \(R\), leaving only \(\eta^2\int S\Omega G E\). This second cancellation is needed for the scale in (KC2).

Apply strict lower triangular truncation to (KC5). Removing the diagonal of \(L\) costs a factor at most two and the upper matrix disappears. The truncation applied to \(V\) costs at most \(p_k\), by averaging unitary diagonal conjugations with the kernel \(\sum_{s=1}^{k-1} e^{-isu}\), of modulus at most \(\min(k-1,\pi/|u|)\) for \(0<|u|\le\pi\). Therefore
\[
          t\le 2\eta^2(M+o(1))\|\Omega\|_\infty+
                p_k(\eta C+\eta^2 C\|\Omega\|_\infty)+o(1) .
\]
This gives (KC2). To check the order, \(p_k\le 2\sum_{s=1}^{k-1}1/s\le4\pi t\), since \(\sum_{s=1}^{k-1}1/s\ge2(k-1)/k\) by induction from \(k=2\). Thus \(M\ge8\pi C\) makes the numerator at least \(t/2\). The order assertion follows, including the two-point case.

## 5. Interpretation and next test

Each composition has inverse cost at most \(M\), and at least \(1/\eta\) by the individual corrected tests. Taking \(k\) of order \(\exp M\) forces the full quadratic order even for these specially factored \(Z\). This does not contradict the smaller tensor costs of selected rows for coefficients commuting with the parent. The intervening operator here is arbitrary. For upper bounds using commutation a necessary next check is which part of the off-diagonal prescription can be retained on operators that also intertwine the second shift. No upper estimate better than (KC2) is proved for the unrestricted operators.
