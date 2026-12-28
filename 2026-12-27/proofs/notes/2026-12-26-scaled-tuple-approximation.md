# A small target on an analytic set of roots at a finer angular scale

26 December 2026. Working proof. We use two inputs with proofs
in [Moving fibers](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex):
the tuple argument (5)–(7) and the simultaneous analytic splitting
at the end of Appendix A. The disk variables are \(z,w\) and
\(dm_2=dm(z)dm(w)\) uses normalized Haar. Throughout, \(F\) is
a bidisk algebra row of fixed length \(m\) with
\(\delta\le|F|\le1\) on the closed bidisk.

## 1. Product estimate at the size of the target

For an analytic target \(h\in H^\infty(\mathbb D^2)\) with
\(\|h\|_\infty\le 2\), write \(e=\int |h|^4 dm_2\). Given any
\(0<\xi\le1\), one can find \(P\in (H^\infty)^m\) such that
\[
          \|P\|_\infty\le C_\xi,\qquad
          \|h-FP\|_\infty\le C,\qquad
          \|h-FP\|_2^2\le \xi^2 e .                             \tag{ST1}
\]
The constant in the middle is independent of \(\xi,h,e\).
In addition, if \(F,h\) are polynomials in \(w\) of degrees
at most \(D_0\ge1\), one may require \(P\) to be a polynomial
in \(w\) of degree at most \(C_\xi D_0\), with bounded analytic
coefficients in \(z\), **using** \(\sigma=\max(e,\|h\|_2^2)\)
in place of \(e\) in the last estimate.

Indeed the product solution \(U\) for \(FU=h\) satisfies
\(\|U\|_4\le C\|h\|_4\) by (LP1) unweighted or the Riesz
projection in that proof. For \(M\ge2\) use
\(X_M(v)=|v|/M+|Fv|\).
The measurable part of \(U\) on \(\{|U|\le M\}\) has
\(X_M\)-supremum at most 3. On the complementary set,
\[
       \int X_M(U)^2 \le
         2 M^{-2}\int_{|U|>M}|U|^2+8m_2\{|U|>M\}
                           \le C e/M^4 ,
\]
where the integral on the left is restricted to that set.
Apply the simultaneous analytic splitting of Appendix A with
the same \(X_M\). Its constants are independent of \(M\).
We get an analytic \(P\) with \(\|P\|_\infty\le CM\),
\(\|FP\|_\infty\le C\), and
\(\|h-FP\|_2+\|P-U\|_2/M\le C\sqrt e/M^2\). In particular
\(\|P\|_2\le C e^{1/4}\), which alone is insufficient for
the degree assertion if \(e\) is small.

Here is a way to retain the better error scale in that
assertion. For polynomial data in \(w\) choose \(P\) as above
with the \(L^2\) error at most \(\xi\sqrt e/(4C_0)\) for a fixed
absolute smooth cutoff constant \(C_0\). When
\(\|h\|_2\le C_1\sqrt e\), the product solution also satisfies
\(\|U\|_2\le C\|h\|_2\) for the **same** choice of \(U\). Then
\(\|P\|_2\le C(1+C_1)\sqrt e\).
Convolve \(P\) in \(w\) by a smooth multiplier \(T\) equal to
one up to frequency \(L_0\ge D_0\), zero from \(2L_0\) on, with
kernel \(L^1\) norm at most \(C_0\) and first absolute angular
moment \(O(1/L_0)\). Bernstein and translations in \(w\) give
\[
   \|F TP-T(FP)\|_j\le C(D_0/L_0)\|P\|_j,\qquad j=2,\infty .
\]
Take \(L_0\ge C_{\xi,C_1}D_0\), using \(Th=h\). This proves
the degree assertion in this case. For general \(h\) with
small \(e\), replace \(e\) in the degree assertion by a supplied
upper bound \(\sigma\) on **both** \(\int|h|^2\) and
\(\int|h|^4\); the same argument gives error squared
\(\le\xi^2\sigma\) and degree \(\le C_\xi D_0\).
We will only use the degree assertion with this latter convention.

## 2. Reference set and statement

Let \(D,R\ge1\) be integers with \(R\ge D\).
Let a monic polynomial in \(w\) of degree \(D\), with bounded
analytic coefficients in \(z\), have its roots in the closed
disk for interior \(z\) and distinct unimodular roots
\(\lambda_i(z)\) for a.e. boundary \(z\).
Take a probability \(\nu\) with first marginal Haar and
conditional supports among these roots. No conditions on the
weights other than the following are needed. Partition the
circle into \(R\) equal cells \(I\), and assume
\[
   \int\sum_{I:\, D\nu_z(I)>M}\nu_z(I)\,dm(z)\le\eta(M),
                    \qquad \eta(M)\longrightarrow0.             \tag{ST2}
\]
The multiplier in the threshold is the number of roots \(D\),
**not** the possibly much larger number of cells \(R\).
For a measurable nonnegative \(b\) continuous in \(w\) we have
\[
   \int b\,d\nu\le \frac{M}{D}
      \int\sum_I\sup_I b(z,\cdot)\,dm(z)+\eta(M)\|b\|_\infty ,
                                                                  \tag{ST3}
\]
where the supremum norm may ignore a fixed null set of \(z\)'s.

Suppose \(h\) is analytic, polynomial in \(w\) with bounded
analytic coefficients in \(z\), and
\[
        \|h\|_\infty\le2,\qquad
          \int(|h|^2+|h|^4)\,dm_2\le A D/R .                    \tag{ST4}
\]
Assume also \(F\) is polynomial in \(w\).
Then for any \(0<\varepsilon\le1\) there is a column \(G\)
polynomial in \(w\), with bounded analytic coefficients, such
that
\[
 \begin{split}
   &\|h-FG\|_{L^2(\nu)}\le\varepsilon,\quad
    \|G\|_\infty\le C_\varepsilon,\quad
    \deg_w G\le C_\varepsilon
                  \max(R,\deg_w F,\deg_w h).                    \tag{ST5}
 \end{split}
\]
The constants here depend only on \(m,\delta,A,\eta\) and
the tolerance. All boundary values are defined by coefficients,
on a common set of full measure in \(z\).
In particular \(G\) belongs to the analytic \(L^2\) closure
for every such law by approximation of the coefficients.

## 3. The Laurent column

Use the proof of (5) of the moving fibers supplement on the
specified monic polynomial. The only role of analytic moments
in that proof before (5) was to **produce** such a polynomial.
After this the counting measure on all ordered distinct tuples
over \(dm(z)\) is used. Each tuple row is a tensor product of
the parent values on a sheet of the analytic cover in the
disk, with norm between \(\delta^k\) and one for tuples of
length \(k\). The Green estimate summed over the sheets and
the bilinear Hahn-Banach construction give columns \(g_I\)
of norm \(\le C^k\) with the inverse identity and analytic
sums of moments (5). The discriminant is not identically zero
by the boundary assumption. A law concentrated on just some
roots causes no change of the counting measure in this step.

Apply the blending formula (7) of the supplement with its
auxiliary scale \(d\) replaced by \(l=qR\), for an integer
\(q\ge3\), and \(D\) roots. For precision set
\[
  u_i=l(1-\lambda_i v),\quad
  b_i(s)=1-\frac1{u_i+1/(1-s)},\quad l_i=b_i(s)-b_i(0).
\]
For each ordered tuple the polynomial \(U_I(w)\) defined
by expanding
\(1-(\bigotimes_{i\in I}[F(z,\lambda_i)-F(z,w)])g_I\)
and factoring one copy of \(F(z,w)\) has norm
\(\le C_0^{|I|}\) and degree at most
\((|I|-1)\deg_w F\) in the free variable. Use
\[
     {\cal Q}=\sum_{k=1}^D \frac1{k!}
                 \sum_{|I|=k} U_I(w)
                         \prod_{i\in I}l_i\prod_{j\notin I} b_j(0)
\]
with the last product over the complementary indices.
As in the cited proof the norm is at most one for
\(|s|\le c_0,\ |v|\le1+1/(4l)\), with \(c_0>0\) independent
of \(l,D\), and the coefficients in \(v,s\) are analytic in
\(z\). Indeed the complementary symmetric sums are polynomials
in the full symmetric functions and the selected roots.
At \(w=\lambda_i,\ v=1/w\), the product \(F{\cal Q}\)
agrees with \(\prod_j b_j(s)\) as a Taylor series in \(s\).

Retain coefficients up to order \(J(q)\) and substitute
\(s=1-1/q\), with \(q(1-1/q)^{J(q)+1}\le1/q\).
The pairing tail at the specified points is at most \(1/q\)
since the product is bounded by one in the unit \(s\)-disk.
Each \(l_i\) vanishes at \(s=0\), so **only tuples of length
at most \(J(q)\)** remain, even for very large \(D\).
Convolve in \(v\) with a squared Fejér kernel of degree
\(L\le C_q R\) to make a uniform error \(\le1/q\), using
the Cauchy estimate from the enlarged disk. Substitution
\(v=1/w\) gives \(Q_*\) of norm at most \(C_q\), powers of
\(w\) between \(-L\) and \(J(q)\deg_w F\), and at the roots
\[
 |1-FQ_*|\le b+2/q,\qquad
 b=\left|1-\prod_{j=1}^D
       \left(1-\frac1{q+l(1-\lambda_j/w)}\right)\right|.           \tag{ST6}
\]
The product is contractive as a function of \(1/w\) in the
disk, and has constant term \((1-1/(q+l))^D\). Thus
\(\int b^2\,dm_w\le2D/(q+l)\).
Each factor has integral of the absolute angular derivative
at most \(1/(2q)\) by the Poisson integral of its squared
denominator. Consequently
\[
      \frac1D\sum_I\sup_I b^2
            \le \frac RD\int b^2\,dm_w+
                      \frac{2\pi}D\int|\partial_\theta b^2|\,dm_w
            \le C/q .                                            \tag{ST7}
\]
Here and below harmless constants reflect the use of normalized
Haar measure. Keep the additive constant \(2/q\) **outside**
this sampling estimate, since \(R/D\) need not be bounded.

## 4. Correction and choice of parameters

Take \(P\) from (ST1) with the degree convention using
\(\sigma=A D/R\). Write \(H=h-FP\). With a smooth cutoff
\(T_L\) equal to one on \([-L,L]\) and supported in
\([-2L,2L]\), form
\[
            J_*=T_L(H Q_*),\qquad G=P+H Q_*-J_* .
\]
All negative powers cancel. Thus \(G\) is a polynomial of the
stated type and degree, and \(h-FG=H(1-FQ_*)+FJ_*\).
One has \(\|J_*\|_\infty\le C_q\) and, by integrating the
derivative of \(|J_*|^2\) and using Bernstein in \(L^2\),
\[
  \frac1D\int\sum_I\sup_I |J_*|^2\,dm(z)
      \le C\frac{R+L}{D}\|J_*\|_2^2
      \le C_q\frac RD\|H\|_2^2\le C_q A\xi^2.
\]
Combining (ST3), (ST6), (ST7) gives
\[
   \|h-FG\|_{L^2(\nu)}^2
     \le C(M/q+\eta(M)+q^{-2})+
                 C_q(M'A\xi^2+\eta(M')).                        \tag{ST8}
\]
Choose \(M\), then \(q\), then \(M'\), then \(\xi\).
All constants are independent of \(R,D\) and of the placement
of the roots. This proves (ST5). The two occurrences of \(R/D\)
have been paid for by the target size and the use of \(qR\)
in the product. The hypotheses in (ST4) cannot be discarded
by just using the displayed proof.
