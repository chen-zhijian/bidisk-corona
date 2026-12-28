# Weak correlation on every root rectangle

26 December 2026. An unconditional reduction of (3) of
[Moving fibers](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex).
Here the parent class is unchanged, including the same fixed
\(m,\delta\) on the **closed bidisk**, and we do not change
the column budget. Throughout \(dm\) denotes normalized Haar
measure. For \(2<q<\infty\) use \(\mathcal S^q\) for the
\(\ell^q\) norm of the singular values of an operator.

## 1. What can be imposed at no cost in the worst test

Take any \(0<K<\infty,\ \eta>0,\ 2<q<\infty\). We may
restrict the supremum of \(b_K\) over \(F,\nu\in\mathcal P_z\)
(with \(F\) understood to be the parent row) to strictly
positive trigonometric densities \(\rho\) in that class with
\[
    \boxed{\quad
     \|T_\rho-\mathbf1\otimes\mathbf1^*\|_{\mathcal S^q}\le\eta,
    \quad T_\rho f(z)=\int f(w)\rho(z,w)dm(w),\qquad
    T_\rho:L^2(p\,dm)\longrightarrow L^2(dm),
       \quad p(w)=\int\rho(z,w)dm(z).
       \quad}                                                   \tag{WR1}
\]
The rank-one term is expectation with respect to \(p\,dm\).
The same conclusion holds within \(\mathcal P_0\), the laws
representing the origin, then with \(p=1\). In this latter
statement the original supremum is also over \(\mathcal P_0\).
We need no uniform bound on the sizes or degrees of the densities.

We may also impose the analogous condition on **every**
finite rectangle of (3), as follows. Write
\[
      a=z^{N+1}=w^N,\quad
      Z_a=\{z:z^{N+1}=a\},\quad W_a=\{w:w^N=a\}.
\]
Use uniform counting probabilities on the two sets and give
their product weight \(\rho(z,w)\). Both marginals relative
to counting probability have densities \(1,p(w)\), respectively,
for the choices below. Write \(T_a\) for conditional expectation
from the second space to the first, and \(P_a\) for the
constant expectation in these norms. We may impose
\[
       \boxed{\qquad
              \sup_{a\in\mathbb T}
                \|T_a-P_a\|_{\mathcal S^q}\le\eta .
                     \qquad}                                    \tag{WR2}
\]
This retains **the same supremum** over the curves as over
the original laws, with \(N\) arbitrarily large and the
arbitrarily slow divergent envelope of Theorem 1 there.
The parameters \(q,\eta\) can be fixed separately for every
budget. No convergence rate in \(N\) is prescribed.

Consequently for all square-integrable \(f(w),g(z)\) on
the curve one has
\[
 \left|\int \big(f-\mathbb E[f\mid a]\big)
             \overline{\big(g-\mathbb E[g\mid a]\big)}\,d\nu_N\right|
       \le\eta\|f-\mathbb E[f\mid a]\|_2
                \|g-\mathbb E[g\mid a]\|_2.                    \tag{WR3}
\]
Functions of the shared parameter have exact correlation
one when equal and normalized. There is no analogue of (WR1)
on the whole curve with only constants removed.

## 2. A change of the first variable

Begin with a fixed strictly positive trigonometric density
\(P\,dm_2\) in \(\mathcal P_z\), and write \(p\) for its
second marginal. Such laws suffice. For example, first
smooth an arbitrary law by product Fejér convolution with
a vanishing Haar mixture. Each rotated competitor can be
pulled back to the original law and the columns averaged.
Jensen gives the same budget and the error increases by at
most \(K(\mathbb E_\gamma\|F\circ\gamma-F\|_\infty^2)^{1/2}\),
where \(\gamma\) has this rotation law. This tends to zero
for the individual \(F\). The restrictions defining
\(\mathcal P_z,\mathcal P_0\) are preserved.

Let \(0<r<1\) be fixed, \(b(z)=(z-r)/(1-rz)\), and set
\[
            \phi_n(z)=z\, b(z)^n,\qquad
         F_n(z,w)=F(\phi_n(z),w),\quad P_n=P(\phi_n(z),w).
\]
The map preserves Haar on the circle. The conditional
expectation of an algebra function \(G(z,w)\) given
\((\phi_n(z),w)=(u,w)\) for product Haar is analytic in
\((u,w)\) in the Hardy space sense. Indeed its pairing
with every \(u^j,\ j\ge1\), by bilinear integration in
\(u\) vanishes because \(\phi_n(0)=0\), and the other
variable is unchanged. Equivalently check on monomials
and tensor the two operators. For \(zG\) the conditional
expectation has zero constant in \(u\) as well. Conditional
expectation for the new density uses the same fibers.
The positive upper and lower bounds for the individual
density allow polynomial approximation of the descended
column in second norm. Rescale approximants if necessary
to enforce the budget. Jensen, and pullback in the other
direction, give
\[
           b_K(F_n,P_n\,dm_2)=b_K(F,P\,dm_2).                   \tag{WR4}
\]
The same moment calculation proves membership in the
stated class for the new law.

For each fixed nonzero integer \(j\),
\[
           \sup_{a\in\mathbb Z}
                 |\widehat{\phi_n^j}(a)|\longrightarrow0.        \tag{WR5}
\]
For completeness on the circle take \(b(e^{it})=e^{i\psi(t)}\)
with a continuous phase on the full parameter interval.
Its derivative is
\((1-r^2)/(1-2r\cos t+r^2)\). Outside fixed neighborhoods
of \(0,\pi,2\pi\), on each of the two closed remaining
intervals the derivative is strictly monotone with second
derivative of the phase bounded away from zero. The phase
in the Fourier integral is \(nj\psi(t)+(j-a)t\).
Where its derivative has size at most \(\sqrt n\) the length
is \(O_j(n^{-1/2})\) on each remaining interval. Elsewhere
integrate by parts, using monotonicity of the reciprocal
derivative on each piece, for the same bound. Then shrink
the omitted neighborhoods. The estimates are uniform in \(a\).

It follows, since \(P\) has fixed finite spectrum, that
\[
          \sup_{a\ne0}\left(\sum_d|\widehat P_n(a,d)|^2
                                      \right)^{1/2}=o(1),\qquad
          \|P_n\|_2=\|P\|_2 .                                   \tag{WR6}
\]
Replace \(P_n\) by a sufficiently long Fejér convolution
\(R\) in the **first variable alone**. The second marginal
is unchanged. Preserve the moment restrictions, (WR6)
as upper bounds, and change \(b_K\) by as little as desired
for the individual \(n\). The last assertion follows from
uniform relative approximation, by scaling feasible columns
in either direction and using \(\|F_n\|_\infty\le1\).
Henceforth \(n,R\) are fixed.

## 3. Separating the Fourier rows

For a large integer \(M\) put
\[
         \pi_M(z,w)=(z^M w,w^M),\qquad
         \rho=R\circ\pi_M,\quad \widetilde F=F_n\circ\pi_M .
\]
This is a holomorphic self-map of the bidisk and a Haar
covering of its distinguished boundary. All gap and norm
bounds are retained. A frequency \((a,d)\) becomes
\((Ma,a+Md)\). When \(M\) exceeds twice the degrees of \(R\),
old mixed frequencies with nonzero indices of opposite signs
stay mixed, and second-only frequencies stay second-only.
These are all the nonconstant frequencies possible. Thus
\(\rho\,dm_2\in\mathcal P_z\) and its second density is
\(p(w^M)\). For the origin subclass both marginals are Haar.

We have
\[
     \lim_{M\to\infty} b_K(\widetilde F,\rho\,dm_2)
                                 =b_K(F_n,R\,dm_2).             \tag{WR7}
\]
Pullback gives the upper bound. Average near-minimizing
columns on the kernel of the torus covering. They descend
to \(L^2(R\,dm_2)\) with budget at most \(K\), and their
errors for \(F_n\) are no larger. The descended Fourier
support satisfies \(Ma\ge0,\ a+Md\ge0\), since those are
the lifted indices and the original columns are analytic.
Along any subsequence giving the lower limit take a further
weakly convergent subsequence in the fixed weighted space.
Fourier coefficients are continuous functionals since
\(R\) has a positive minimum. Each fixed index outside
the analytic quadrant is eventually excluded. The limit
therefore lies in the analytic closure with the same budget,
and lower semicontinuity gives the other bound. There is
no assertion that descent is analytic for fixed \(M\).

For this fixed large \(M\), form the kernel
\[
                        D(z,w)=\rho(z,w)-p(w^M).
\]
On the two **unweighted** Haar spaces its nonzero singular
values are exactly the nonzero numbers
\[
                    \left(\sum_d|\widehat R(a,d)|^2\right)^{1/2},
                                  \qquad a\ne0.                  \tag{WR8}
\]
Indeed each output row has index \(Ma\). Input indices
\(-(a+Md)\) are all distinct across these rows, by the
degree restriction. The row norms are therefore the
singular values. Their maximum tends to zero with \(n\)
and their squared sum is bounded by \(\|P\|_2^2\).
The \(\ell^q\) norm tends to zero since \(q>2\).
Passing to the input space with weight \(p(w^M)\) costs
at most \((\min p)^{-1/2}\) by operator composition.
This number was fixed **before** \(n\) was chosen.
The output on constants is zero and the operator is
precisely the centered conditional expectation in (WR1).
These arguments in order prove (WR1).

## 4. The finite rectangles

Choose \(N\) so large that each of the degrees of \(\rho\)
is less than \(N/2\). On the root rectangle the two
marginal formulas follow by summing characters. Each
collection of characters of indices in the original
frequency range is orthonormal for uniform counting on
its respective root set, for **every** \(a\). Thus the
unweighted kernel \(D\) on these sets has exactly the same
nonzero singular values (WR8), with the same bound after
changing the input norm. This proves (WR2). For Haar
\(t\) the map \(t\mapsto(t^N,t^{N+1})\) over
\(a=t^{N(N+1)}\) visits all pairs of roots with equal
conditional weight by coprimality. The weighted law has
the same uniform \(a\) marginal. This proves (WR3)
by conditional Cauchy–Schwarz. Theorem 1 of Moving fibers
now gives the claimed fixed-budget transfer, including
the degree and density envelope. In the origin subclass
the same moment calculation transfers all analytic
moments. Only the parent has the bidisk gap throughout.

At \(q=2\) the unweighted squared sum in (WR8) is
\(\|R-p\|_2^2\), which need not be small. For Haar second
marginal, a uniform upper bound on that sum would already
give uniform integrability of the weights by Cauchy–Schwarz.
The estimates here keep room for concentration. They
give no single approximating column with a common budget
for all these densities.
