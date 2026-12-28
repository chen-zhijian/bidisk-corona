# An extremal evaluation formula with moving Laurent bandwidth

26 December 2026, approximation track. Assume \(s=S_z>1\), put
\(r=1/s,\ d=\sqrt{1-r^2}\), and use the hypotheses of Proposition 3
of [Moving fibers](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex).
Thus \(F\) are bidisk algebra rows with the same \(m,\delta\) and
\(\delta\le |F|\le1\) on the closed bidisk, and unit vectors
\(x\in\mathcal H_\sigma\) satisfy
\[
 \|M_F^*x\|\to0,\qquad \|U^*x\|\to r,\qquad U=M_z .
\]
Write \(u=(I-UU^*)x,\ d_x=\|u\|\to d\), and
\[
 d\nu=|u|^2\,d\sigma/d_x^2,\quad d\tau=|x|^2\,d\sigma ,
 \qquad \alpha(l)=\|M_F^*U^l x\|.
\]
Discard finitely many indices as needed. The probability \(\nu\)
belongs to \(\mathcal P_z\), by the wandering property of \(u\).
We use any moving \(N\ge1\) satisfying \(\alpha(N)\to0\).
Such \(N\) may tend to infinity sufficiently slowly by (12).
No upper bound on \(N\) in terms of a convergence rate is assumed.

## 1. A common function at the moving scale

There are \(r_j\to r,\ 0<r_j<1\), and functions \(h\in z^{4N}\mathcal A\)
bounded by one such that
\[
  r_j-h=r_j z^{-N}F G_0,\qquad
  \|h x-(x-u)/r\|_2=o(1),\qquad
  \|x-u/(1-r_j h)\|_2=o(1),                                    \tag{ET1}
\]
with the last two norms taken in \(L^2(\sigma)\).
The columns \(G_0\) are analytic and can have arbitrarily slowly
increasing supremum budgets. This uses the fixed ratio, not
a budget growing with \(\log N\).
Indeed take \(n=N,D=5N\) in (11) with slack tending to zero slowly,
put \(r_j=(s+\epsilon_j)^{-1}\) and \(h=r_j z^{4N}H\).
Then
\[
 M_h^*x=r_j(x-M_{G_0}^*M_F^*U^N x)=r x+o(1).
\]
By divisibility \(hx\perp u\). Hence the pairing of \(hx\) with
\((x-u)/r\) tends to one, the first vector has norm at most one,
and the second has norm tending to one. The norm identities follow,
using the uniform bound on \((1-r_j h)^{-1}\).

In particular \(\int(1-|h|^2)d\tau=o(1)\), also with \(\nu\) in
place of \(\tau\) by (ET1), and
\[
       \left\|\tau-\frac{d_x^2}{|1-r_j h|^2}\nu
                              \right\|_{\rm TV}=o(1).           \tag{ET2}
\]
The total variation norm here is the integral of the absolute density.
Different sequences of choices in (ET1), even at different permissible
bandwidths, agree in \(L^2(\nu)\) and \(L^2(\tau)\) up to \(o(1)\).
This follows by subtracting the two formulas for \(hx\), then using
(ET2) and the two-sided bounds on its weight.

## 2. The evaluation formula

Let \(B_j\to\infty\) be a budget with \(B_j\alpha(3N)\to0\).
Such budgets exist by (12). In (ET1) choose the slack so that
\(\|G_0\|_\infty=o(B_j)\) and
\(\|G_0\|_\infty\alpha(N)\to0\). For any vector function
\[
   P(z,\lambda)=\sum_{k=-N}^N z^k p_k(\lambda),\qquad
   p_k\in A(\mathbb D)^{1\times q},\qquad
   \sup_{|z|=1,|\lambda|\le1}|P(z,\lambda)|\le1 ,
\]
write \(a(z)=P(z,r_j)\), and set
\[
  R(z,w)=\frac{(1-r_j^2)a(z)}{1-r_j h(z,w)} .
\]
Then, with the same \(B_j\) for all \(P\) and all finite lengths \(q\),
\[
 \boxed{\quad
 \inf_{\substack{G\in z^{-2N}\mathcal A^{m\times q}\\
               \|G\|_{L^2(\nu;{\rm HS})}\le B_j}}
             \|P(z,h)-FG\|_{L^2(\nu)}^2
       =d^2\int_{\mathbb T}|P(z,r)|^2\,dm(z)+o(1).\quad}           \tag{ET3}
\]
The same formula holds with a supremum budget on the Hilbert–Schmidt
norm. More precisely define \(R_*=(1-r_j^2)a(z)x/u\) on \(\{u\ne0\}\)
and zero elsewhere. Uniformly over the displayed feasible set one has
\[
 \|P(z,h)-FG\|_2^2=\|R_*\|_2^2+
                   \|P(z,h)-R_*-FG\|_2^2+o(1),                 \tag{ET4}
\]
and \(\|R_*-R\|_2=o(1)\) by (ET1) and the definition of \(\nu\).
The residual \(R\) itself is feasible. In particular every
asymptotically optimal residual is \(R+o_{L^2(\nu)}(1)\).

For the exact lift note that
\[
  D(z,\lambda)=
   \frac{P(z,\lambda)-(1-r_j^2)a(z)/(1-r_j\lambda)}
          {r_j-\lambda}
\]
has the same Laurent support in \(z\), is analytic in \(\lambda\),
and is bounded by \(C_s\) by testing on the unit circle in \(\lambda\).
The zero in the numerator is exact. Thus
\(P(z,h)-R=F G_*\) with \(G_*=r_j z^{-N}G_0 D(z,h)\),
an outer product with \(\|G_*\|_{\infty,{\rm HS}}=o(B_j)\) and
lowest allowed exponent \(-2N\).

For any \(J\in z^{-2N}\mathcal A^{m\times q}\), the inner product
linear in the first variable satisfies
\[
    \langle FJ,R_*\rangle_\nu=
           \frac{1-r_j^2}{d_x^2}
            \langle F z^{3N} J a^* u,U^{3N} x\rangle_\sigma .
\]
Indeed \(\overline{x/u}|u|^2=\bar x u\) off the zero set, and the
right integrand vanishes on that set as well. The analytic column
\(z^{3N}J a^*u\) has norm at most \(d_x\|J\|_{L^2(\nu;{\rm HS})}\).
Thus the inner product is at most \(C_s\alpha(3N)\|J\|_2\) in
modulus. Use \(J=G_*-G\) and \(\|R-R_*\|_2=o(1)\) in the cross term
against \(R_*\) to get (ET4). Replacing \(R_*\) there by \(R\)
without a restriction on the residual norms would require control
of a growing budget times the error in (ET1), which has not been assumed.

Finally
\[
 \frac{1-r_j^2}{|1-r_j h|^2}
       =\Re\frac{1+r_j h}{1-r_j h}+O_s(1-|h|^2).
\]
When integrated against \(|a|^2d\nu\), the real part contributes
exactly \(\int |a|^2dm\). Indeed \(|a|^2\) has Laurent bandwidth
\(2N\), \(h\in z^{4N}\mathcal A\), and \(\nu\in\mathcal P_z\).
The remaining integral tends to zero. Hence
\(\|R\|_2^2=d^2\int |a|^2dm+o(1)\), and the Cauchy estimate
on a fixed compact subdisk replaces \(r_j\) by \(r\) in the latter
integral uniformly in all the data. This proves (ET3).

## 3. A projected annihilation condition

Let \(Y\) be any algebra matrix with \(m\) rows and arbitrary
finite column count. Suppose its conditional squared Hilbert–Schmidt
norm given \(z\) under \(\nu\) is at most one. Define a vector
density \(b\) by pushing forward
\[
          (F Y)\,\overline{x/u}\,d\nu=b(z)\,dm(z)
\]
in the first coordinate, in the sense of testing against functions
of \(z\) only. The zero-set convention is as before.
Then
\[
      \|P_{\le L} b\|_{L^2(dm)}\le \alpha(L)/d_x,\qquad L\ge0,  \tag{ET5}
\]
where **all** negative frequencies and the indicated nonnegative
ones are included. Indeed \(b\in L^2\) by conditional Cauchy–Schwarz.
Test \(\int z^{-L} b(z)c(z)\,dm(z)\) with analytic polynomial columns
\(c\) of \(H^2\) norm one. The value is
\(d_x^{-2}\langle FY c u,U^Lx\rangle_\sigma\), and
\(\|Y c u\|_\sigma\le d_x\). This proves (ET5).

For any fixed \(C>0\), the same projection tends to zero at
\(L=\lceil C N\rceil\) by (12). In this assertion one may replace
\(\overline{x/u}\) by \(1/(1-r_j\bar h)\) by (ET1) and conditional
Cauchy–Schwarz. For uniformly bounded \(Y\), to compare with the
probability \(\tau\), first apply the assertion to \(Y/(1-r_j h)\), which has a fixed
conditional bound, and use (ET2) for an \(L^1\) error **only**.
This last argument alone would not control the \(L^2\) projection
of \(\tau\). The \(L^2\) assertion just proved concerns the
bounded weight \(d_x^2/|1-r_jh|^2\) against \(\nu\).

These statements give a moving-scale extremal computation under
\(s>1\). The bandwidth condition \(\alpha(N)\to0\) is essential in
the proof. The allowed negative powers in (ET3) are part of the
conclusion. They are not part of the original approximation problem
for \(1\), and allowing them here in a lower bound is legitimate.
No contradiction to the existence of an extremal test has been obtained.
