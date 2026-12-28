# Transferring a product slice to a point by a finite torus covering

26 December 2026. Approximation and endpoint tracks. All rows
have the closed **bidisk** gap, initially
\(\delta\le |F|\le1\) with \(m\) entries. Use the algebra
\(A=A(\mathbb D^2)\). A measure representing the origin is
a probability \(\omega\) on \(\mathbb T^2\) with
\(\int g\,d\omega=g(0,0)\) for every \(g\in A\).
Denote these by \(\mathcal P_0\), and write
\(\mathcal P_p\) for the probabilities annihilating \(pA\).
Thus \(\mathcal P_0\subset\mathcal P_z\subset\mathcal P_{zw}\).
Use \(b_K\) from [Concentrated weights](2026-12-26-concentrated-weights.md).

## 1. The transfer for a polynomial with constant axis values

Suppose \(P\) is a polynomial row, \(P=c+zw P_1\).
Use old variables \(u,v\) and new variables \(z,w\).
For integers \(M>\deg P+1\) consider the torus covering
\[
       \pi_M(z,w)=(z^M/w,\ w^M/z),\qquad
       A_M=\begin{pmatrix}M&-1\\-1&M\end{pmatrix}.
\]
Its kernel has size \(M^2-1\). Then \(\widetilde P=P\circ\pi_M\)
extends to a polynomial on the closed bidisk. If \(M\) is
sufficiently large, each nonconstant monomial has **both**
exponents larger than any prescribed fixed threshold.
One has
\[
     \|\widetilde P\|_\infty=\|P\|_\infty,\qquad
     \min_{\overline{\mathbb D}^2}|\widetilde P|
        \ge\min_{\overline{\mathbb D}^2}|P|-o_{M;P}(1).          \tag{CT1}
\]
Indeed a nonconstant monomial with exponents \(a,b\ge1\)
becomes \(z^{Ma-b}w^{Mb-a}\). If either modulus is less
than \(1-M^{-1/2}\), the sum of all transformed nonconstant
terms tends uniformly to zero for fixed \(P\). Else the two
arguments of \(P\) have moduli at most \((1-M^{-1/2})^{-1}\),
and uniform continuity on a larger compact bidisk suffices.
The upper norm follows by surjectivity on the torus and
the maximum principle. There is no use of \(\pi_M\) as a
holomorphic disk map in (CT1).

For **any** \(\nu\in\mathcal P_{uv}\) let \(\widetilde\nu\)
be its uniform lift on the fibers of \(\pi_M\). Then
\[
       \widetilde\nu\in\mathcal P_0,\qquad
       b_K(P,\nu)\ \le\ b_K(\widetilde P,\widetilde\nu)
                         \quad(K>0).                            \tag{CT2}
\]
In fact an analytic character survives kernel averaging exactly
if its exponent is \(A_M(a,b)^{\mathsf T}\) for integers \(a,b\).
The inverse matrix has strictly positive entries. Nonnegative
exponents other than \((0,0)\) that survive therefore come
from \(a,b\ge1\). This proves the moment assertion. Average
any analytic column for \(\widetilde P\) over the kernel.
Both its quadratic norm and the quadratic error decrease
weakly. By the same Fourier observation the average descends
to an analytic column \(J\) in the old variables with
\(J-J(0,0)\in uvA\). This holds also for algebra columns,
by uniform approximation and equality of the descended
supremum norms. The quadratic norms are preserved by pullback,
which proves (CT2).

There is a simultaneous uniform statement. A solution
\[
  \|\widetilde J\|_\infty\le K,\qquad
  \|1-\widetilde P\widetilde J\|_\infty\le q,\qquad
                    \widetilde P\widetilde J(0,0)=1
\]
descends after averaging to one with
\[
    \|J\|_\infty\le K,\qquad
    \|1-PJ\|_\infty\le q,\qquad 1-PJ\in uv A .                  \tag{CT3}
\]
Here the last condition in the input means evaluation of
the product at the origin. The output follows because its
nonconstant spectrum is strictly positive in both old indices.
In particular the new constraint can be weakened to a
**single scalar condition at a point** before descent.
The proof does not require \(q<1\).

The covering makes both marginals exactly Haar even if
neither original marginal was Haar. If \(d\nu=\rho\,dm^2\)
then \(d\widetilde\nu=(\rho\circ\pi_M)dm^2\).
Every nonconstant frequency of this density has opposite
signs and absolute indices both nonzero. If the old frequency
was \((-a,b)\), \(a,b\ge0\), not both zero, it becomes
\((-Ma-b,a+Mb)\), so each absolute index is at least
\(\max(a,b)\). This does not decrease concentration of
the values of \(\rho\) under Haar.

## 2. Normalizing a general parent row

There are constants \(C=C(m,\delta)\ge1\) and an invertible
\((m+1)\)-square matrix \(R\) over \(A\) with
\[
 \|R\|,\ \|R^{-1}\|\le C,\qquad P_*=[F,0]R/C,\qquad
 P_*(u,0)=P_*(0,v)=e_{m+1}^{\mathsf T}/C,\qquad
       \delta/C^2\le |P_*|\le1.                                \tag{CT4}
\]
To see this, for each axis restriction \(f\) take a bounded
disk algebra inverse \(a\) by the disk theorem. Arrange that
the two values \(a(0)\) are the same fixed right inverse
\(a_*\) of \(F(0,0)\), of norm \(\le1/\delta\). Replace a
disk inverse by \(a+(I-af)(a_*-a(0))\). The new bound depends
only on the disk constant and \(\delta\). Now form
\[
                    R_f=\begin{pmatrix}I-af&a\\f&0\end{pmatrix}.
\]
It squares to the identity, has uniformly bounded norm, and
\([f,0]R_f=e_{m+1}^{\mathsf T}\). The two matrices \(R_u(u)\)
and \(R_v(v)\) agree at zero, with common value \(R_0\).
Use \(R=R_u(u)R_0 R_v(v)\), increasing \(C\) once for the
three factors. This proves (CT4).

Approximate \(P_*\) uniformly by polynomials \(P\) of the
same constant axis values and norm at most one, for example
by product Fejér means. The constant axis property follows
by looking at the retained frequencies. Set
\(\delta'=\delta/(2C^2)\). For any fixed \(\eta>0\) one can
first take \(\|P-P_*\|_\infty<\min(\delta'/2,\eta)\)
and then choose \(M\) by (CT1), obtaining an admissible
\(\widetilde P\) for gap \(\delta'\) and length \(m+1\).
For the resulting lifted test
\[
             b_K(F,\nu)\le b_K(\widetilde P,\widetilde\nu)
                                                  +\eta K .     \tag{CT5}
\]
Apply (CT2), then use the first \(m\) components of \(RJ/C\),
of norm at most that of \(J\) also pointwise. In (CT3)
the cost stays at most \(K\), the residual bound becomes
\(q+\eta K\), and the product slice condition remains exact
because the two rows agree on the axes. All choices of
degree and covering may depend on the original row, the
requested tolerance and the budget. Neither (CT2) nor
(CT5) enlarges the column budget.

## 3. Quantifiers

Write \(B_{p,K}(\delta,m)=\sup_{F,\nu\in\mathcal P_p} b_K(F,\nu)\),
including \(p=0\) with the special definition above. Write
\(S_{p,K}\) for the corresponding supremum of the minimum
uniform residual subject to the uniform column budget and
\(1-FG\in pA\), with \(p=0\) again meaning just vanishing
of the residual at the origin. For \(p\) inner this is
the coefficient convention of [098]. Empty infima are
infinite. Then, for each fixed \(K>0\),
\[
 \begin{aligned}
 B_{0,K}(\delta,m)&\le B_{z,K}(\delta,m)
        \le B_{zw,K}(\delta,m)\le B_{0,K}(\delta',m+1),\\
 S_{0,K}(\delta,m)&\le S_{z,K}(\delta,m)
        \le S_{zw,K}(\delta,m)\le S_{0,K}(\delta',m+1).           \tag{CT6}
 \end{aligned}
\]
Let \(\eta\downarrow0\) **at fixed \(K\)** in (CT5) and
the uniform version. For the uniform version an additional
arbitrarily small slack in the residual infimum is harmless.
On the right side one can restrict to polynomials constant
on both axes with nonconstant exponents above any prescribed
threshold. For weights with densities the lift preserves
the degree dependence of concentration as described above.

For rows already constant on both axes, omit (CT4).
The last upper bounds in (CT6) then hold with length \(m\)
at any fixed strictly smaller gap. One can instead keep
the gap \(\delta<1\) and use one extra component by taking
\([\,\widetilde P,\eta\,]/\sqrt{1+\eta^2}\), with the
approximation and (CT1) errors small enough first to
guarantee the gap. Descend all components, and discard
the last at error at most \(\eta K\). In the uniform
form correct the constant pairing by division by
\(1-\eta J_{m+1}(0,0)/\sqrt{1+\eta^2}\), with the column
otherwise divided by \(\sqrt{1+\eta^2}\). This last argument
allows a budget \(K/(1-\eta K)\) and then a limit with
arbitrarily small budget slack. It is not needed for (CT6).

Consequently the unrestricted assertions \(B_z=0\) for
**all** gaps and lengths, and \(S_z\le1\) for all gaps
and lengths, reduce respectively to the point versions.
The same is true separately for strictness. These are
reductions, with no implication here from equality to
strictness. The altered gap and length in (CT6) prevent
using the result as an equality at the original parameters.

