# Moving factors at many scales

26 December 2026. Unconditional consequences of (11) in
moving-fibers-and-the-bidisk-corona-endpoint.tex and (V1) in
2026-12-26-frequency-variation.md. All data are in the bidisk
algebra \(\mathcal A\). Write \(F\) for an \(m\)-entry row with
\(\delta\le |F|\le1\) on the closed bidisk, and \(s=S_z\).
Uniformity means over all members of a specified family of such
rows, integer scales and auxiliaries.

## 1. An estimate simultaneous in the scale

Let \(1\le p\le\infty\), \(1/p+1/p'=1\). Let \(a_i\in z^{N_i}
\mathcal A\), \(N_i\ge1\), be a finite array of arbitrary length.
Use the norm \(\|a\|_{\infty,p}=\sup_{\mathbb T^2}\|(a_i)\|_p\).
Put
\[
 L_i=k N_i,\quad F_i(z,w)=F(e^{-1/L_i}z,w),\quad
 \omega_k(F,a)=\sup_{\mathbb T^2}
             \left\|\left(|a_i(z,w)|\,|F(z,w)-F_i(z,w)|\right)_i\right\|_p
\]
for integers \(k\ge1\). There are columns \(C_i\) with
\[
 \left\|(|C_i|)_i\right\|_{\infty,p}
       \le C(1+\log(k+2))^\gamma\|a\|_{\infty,p},\qquad
 \|(a_i-F C_i)_i\|_{\infty,p}\le C\omega_k(F,a) .                \tag{W1}
\]
Here \(C,\gamma\) depend only on the corona parameters, with
\(0<\gamma<1\). No restriction on the number, spacing or overlap
of the scales enters the constants.

Indeed use (11) with fixed tolerance one and (V1) to obtain
\[
 FG_i+z^{N_i+L_i}H_i=z^{N_i},\qquad F_i V_i=z^{L_i},
\quad \|G_i\|_\infty\le C(1+\log(k+2))^\gamma,\quad
 \|H_i\|_\infty+\|V_i\|_\infty\le C.
\]
The derivative bound for \(F_i\) follows from Cauchy's estimate.
Then
\[
 C_i=G_i(a_i/z^{N_i})+V_i H_i a_i,\qquad
 a_i-FC_i=a_i(F_i-F)V_i H_i.
\]
Both bounds hold pointwise before taking the array norm on the
torus. In particular any combination \(\sum a_i b_i\) with
\(\|b\|_{\infty,p'}\le D\) has the same estimates multiplied by \(D\).

If \(F U+\sum a_i b_i=1\) with \(\|U\|_\infty,\|b\|_{\infty,p'},
\|a\|_{\infty,p}\le D\) uniformly and
\[
                \inf_{k\ge1}\sup_{\rm family}\omega_k(F,a)=0,    \tag{W2}
\]
then \(F\) has a uniformly bounded exact inverse. Choose one \(k\)
with residual less than \(1/2\), and divide by the pairing.
Even one sufficiently small common modulus suffices. As a special
case, assume
\[
                   F=F_0(w)+\sum_i a_i c_i
\]
where \(F_0(w)=F(0,w)\) and the rows \(c_i\) have
\(\|(|c_i|)\|_{\infty,p'}\le D\). Then a uniform disk inverse \(U\)
of \(F_0\) and \(b_i=-c_i U\) give the required equation with
modified constants. These are sufficient conditions. A decomposition
with such bounds and (W2) for general data is unknown.

## 2. A test near the diagonal

For \(N=2^i,\ i\ge0\), put
\[
  \lambda_N=z^N\,\frac{z-w}{N}
       \left(\sum_{j=0}^{N-1}z^{N-1-j}w^j\right)^2 .
\]
Let \(F=F_0(w)+\sum_N \lambda_N c_N(z,w)\) be any finite sum
satisfying the original pointwise hypotheses. Assume
\(\|c_N\|_\infty\le D,\ \deg_z c_N\le D N\); there is no restriction
on the \(w\)-dependence. Then \(F\) has a uniform exact inverse
depending only on \(D,m,\delta\). To see this take \(p=1\). On the
closed bidisk,
\[
   |\lambda_N|\le\min(Nt,4/(Nt)),\qquad t=|z-w|,
\]
with value zero when \(t=0\). This follows from the geometric sum and
\(|z^N-w^N|\le2\). The sum of these bounds over dyadic \(N\)
is bounded uniformly and the sum outside \(1/A\le Nt\le A\)
is \(\le C/A\) for \(A\ge2\).
On that shell, \(k\ge 2A\) implies
\(|e^{-1/(kN)}z-w|\ge t/2\). The sum of all terms of \(F-F_0\)
with \(M>B N\) is bounded at both locations by \(C D A/B\).
For \(M\le B N\), the individual difference is at most
\(C_D M/(kN)\) by Bernstein's inequality, hence the sum is at most
\(C_D B/k\). Therefore
\[
               \omega_k(F,\lambda)
                     \le C_D(1/A+A/B+B/k).
\]
Taking \(A=k^{1/3},\ B=k^{2/3}\) for large \(k\) proves (W2).
One can include zero terms by extending the array.
The gaps in this proof are required on the original bidisk row
alone. No lower bound on any of the sharp partial sums was used.

These examples allow \(\partial_z\lambda_N(w,w)=N w^{3N-2}\)
on the boundary, even though all the factors vanish on the diagonal.
Thus a uniform small derivative at the diagonal is unnecessary.
None of (W1) or (W2) asserts the desired general conclusion
\(B_z=0\) or \(s<1\).
