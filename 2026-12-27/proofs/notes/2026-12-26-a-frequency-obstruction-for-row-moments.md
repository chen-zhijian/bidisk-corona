# A frequency obstruction for row moments

26 December 2026. Approximation. This is a limitation on a proposed
extension of (FV1). It also applies to the exact weight and semigroup
conditions of (3). The rows here have elementary uniformly bounded
inverses in the required full algebra.

## Rows and the restricted question

Fix \(0<a<1\), put \(\beta_a(u)=(a-u)/(1-au)\), and take coprime
integers \(1\le M<D\). Write \(u=w^D\) and
\[
 F(z,w)=2^{-1/2}\big(w^M,\beta_a(u)\big).
\]
The parent gap is at least \(a/(2\sqrt2(1+a))\) since \(|w|^M<a/2\)
implies \(|u|<a/2\). The supremum of the row norm is one. An inverse is
\[
                  (\sqrt2/a)(w^{D-M},1-au)^{\mathsf T}.           \tag{MO1}
\]
Use the probability \(P_a(w^D)\,dm(w)\), where \(P_a\) is Poisson
at \(a\). All positive row moments with exponent of the first entry
less than \(D\) vanish. Indeed the rotations at fixed \(u\) kill a
nonzero exponent below \(D\), and \(\beta_a(a)=0\) kills the remaining
moments. Identity (MO1) needs an additional frequency.

For \(0\le R<D\) allow a column whose \(z\) frequencies are arbitrary
nonnegative integers, with all \(w\) frequencies in
\[
 \Lambda_R=\{\ell+iM+jD:0\le\ell\le R,\ i,j\ge0\}
\]
and take the \(L^2\) closure. Thus all analytic powers of the row and
\(u\), even with arbitrary analytic \(z\) coefficients, multiplied by
any of \(1,w,\ldots,w^R\), are available. Let
\[
 h=\min\{k\ge1:\ kD=iM+\ell,\quad i\ge1,\quad 0\le\ell\le R\}.
\]
In particular \(1\le h\le M\). For product Haar in \(z\) times the
above probability in \(w\), we have the two exact formulas
\[
 \sup_{\|G\|_2\le1}\left|\int FG\right|=a^h/\sqrt2,\qquad
 \min_{FG=1}\|G\|_2^2=4a^{-2h}-2                              \tag{MO2}
\]
in this restricted class.

In fact, project onto functions of \(u\). The conditional expectations
of \(w^M G_1\) and \(G_2\) belong respectively to \(u^h H\) and \(H\),
where \(H=H^2(P_a\,dm)\). Each projection is contractive and the
ranges lift isometrically, by multiplying by \(w^{hD-M}\) for the
first column entry and using functions of \(u\) for the second.
Thus for every budget the exact reduced problem is to approximate 1
by \((u^h A+\beta_a B)/\sqrt2\) with squared cost
\(\|A\|_H^2+\|B\|_H^2\). Multiplication by \(u\) and by \(\beta_a\)
is isometric. Expectation evaluates at \(a\), with norm one. This
gives the first formula. Exact solution forces \(A(a)=\sqrt2/a^h\)
and
\[
 \|B\|_H^2=\|\sqrt2-u^h A\|_H^2=\|A\|_H^2-2.
\]
Take \(A\) constant for equality. The resulting quotient for \(B\)
is analytic across \(a\). This proves the second formula.

## A macroscopic frequency is needed

Take \(M=F_{n-1}, D=F_n\), where \(F_0=0,F_1=1\) are Fibonacci
numbers and \(n\ge4\). There are absolute \(c,C>0\) such that
\[
              cD/(R+1)\ \le\ h\ \le\ CD/(R+1).                 \tag{MO3}
\]
For the lower bound let \(\alpha=(\sqrt5-1)/2\).
We have \(|M/D-\alpha|\le1/D^2\) by the convergent identity.
At \(kD=iM+\ell\), \(0\le\ell\le R\), if \(i>D\) the desired
estimate follows at once. Otherwise \(0\le k/i\le2\) and
\[
      1/(4i^2)\le|\alpha-k/i|\le D^{-2}+R/(Di).
\]
The first inequality follows by factoring \(x^2+x-1\) at \(k/i\).
Thus \(i\ge D/(4(R+1))\), and \(k\ge i/2\).
For the upper bound take \(R=0\) separately. For \(R\ge1\) use the
least positive even \(j\le n\) with \(F_{n-j}\le R\). Then
\(F_j M+F_{n-j}=F_{j-1}D\) by the Fibonacci addition formula. If
\(j>2\), \(R+1\le F_{n-j+2}\), so
\(F_{j-1}(R+1)\le F_n\) by the same addition formula. The case
\(j=2\) has \(h=1\).

For \(R=o(D)\) the restricted error at every fixed budget \(K\)
therefore tends to one, since it is at least
\(1-Ka^h/\sqrt2\). This statement uses an actual \(L^2\) budget on
the law. It does not impose a coefficient norm on an auxiliary algebra.

## The same obstruction for inherited concentrated densities

Let \(p_b(u)=\sum_{|k|\le b} a^{|k|}u^k\), taking \(b\) so large
that \((1-\eta)P_a\le p_b\le(1+\eta)P_a\), \(0<\eta<1/2\).
Let \(H_J\) be the mean-one Fejér kernel of degree \(J\), mixed
with proportion \(1/(J+1)\) of the constant 1. Choose integers
\[
        L>\max(bD,hD),\qquad N>JL+\max(bD,hD)+J+1 .
\]
On the torus and then on the curve of (3) use
\[
 \rho=p_b(w^D)\,H_J(z/w^L),\qquad d\nu=\rho\,d\tau_N .          \tag{MO4}
\]
The parent density has integral one and belongs to \(\mathcal P_z\).
Every strictly negative \(z\) frequency has strictly positive
\(w\) frequency. Both degrees are below \(N\), so the curve law
also lies in \(\mathcal P_z\) by the frequency calculation of
Theorem 1. For any fixed envelope tending to infinity we may further
increase \(N\) to place the two degrees and both density bounds
within that envelope.

For the norm calculation first replace \(p_b\) by \(P_a\), keeping
\(H_J\) and the curve. This comparison probability need not be a
slice law. Given \(w\), the unweighted curve has uniform conditional
distribution on \(z^{N+1}=w^N\), and the multiplier \(H_J(z/w^L)\)
has conditional mean one. Its conditional moment of order \(q\ge0\)
is a sum of terms
\[
      \widehat H_J(r)w^{sN-rL},\quad |r|\le J,\quad
                        q+r=s(N+1).
\]
At \(q=0\) only the constant occurs. At \(q>0\), \(s=0\) gives
exponent \(qL\) and \(s\ge1\) gives exponent at least \(N-JL\).
Both exceed \(hD\). Consequently conditional projection to \(u\)
still gives the same two spaces with the same isometric lifts
as before. This proves (MO2) for the comparison probability, including
closures of the restricted polynomials on the curve. Distinct torus
monomials need not be independent on the curve for this argument.

Returning to \(\nu\), equivalence of the norms preserves the closed
spaces. Its minimum squared exact cost lies between \(1-\eta\)
and \(1+\eta\) times the second number in (MO2). Its restricted error
is bounded below by
\[
                  \sqrt{1-\eta}-K a^h/\sqrt2 .                 \tag{MO5}
\]
Hence the obstruction holds with \(\eta\to0,\ R=o(D)\) and
\(J\to\infty\). These examples escape the uniform cell tail
assumption (10). Indeed the unweighted variable \(z/w^L\) is Haar on
the curve since \(N-L(N+1)\ne0\). The kernels \(H_J\) tend to zero
in Haar probability, and the other factor is uniformly bounded above.
For fixed \(T\),
\(\int_{\rho\le T}\rho\,d\tau_N\le\int\min(\rho,T)d\tau_N\to0\).
Each conditional cell has one atom of mass \(\rho/N\).
All unrestricted budgets in (MO1) remain uniform.

The same calculation also shows that the conditional row moments
of bounded positive degree can be made uniformly small at fixed
\(z\) by taking \(L\) and then \(N\) sufficiently large. Indeed first
uniformly approximate the finitely many row powers by polynomials in
\(w\). At each fixed \(z\) all nonconstant \(H_J\) terms then disappear
under the \(w\) average if \(L\) exceeds the resulting bandwidth
including \(bD\). Taking \(N\) larger than the final bandwidth gives
the same average over the roots. The error is bounded by the uniform
polynomial error plus the error from replacing \(P_a\) by \(p_b\).

This excludes a uniform extension based just on augmenting the
row moments by sublinear initial frequencies in one coordinate.
It does not restrict the allowed columns of (3) itself.

