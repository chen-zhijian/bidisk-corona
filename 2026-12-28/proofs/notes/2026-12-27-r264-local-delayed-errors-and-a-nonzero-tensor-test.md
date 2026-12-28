# R264. Small delayed errors and a nonzero tensor test

27 December 2026, approximation. At any fixed size \(k\ge2\) there are normalized analytic functionals [R261](2026-12-27-r261-moving-poisson-laws-without-a-width-list.md) (MP4) with \(D=0\) and choices satisfying [R258](2026-12-26-uniform-local-errors-for-a-delayed-target.md) (UL1) with arbitrarily small local errors, but
\[
                 |h_k|\ge 2^{-k-1}\quad\text{on }\mathbb T.    \tag{NT1}
\]
This tests an extension of (MP7) based just on those estimates and annihilation. The examples have exact uniform inverses.

## 1. Parent, law and tests

Use \(F=(1,z)/\sqrt2,\ m=2,\ \delta=1/\sqrt2\), and integers \(d>2k,\ L\ge2\). Put
\[
 \psi(w)=L^{-1}\sum_{j=0}^{L-1}w^{dj},\qquad
 Y_0=(\sqrt2(1-\psi),0)^t,\qquad Y_n=(\sqrt2 w^n,0)^t\quad(n>0).
\]
The delayed residual at zero is \(\psi\), of supremum norm one and Haar norm \(L^{-1/2}\). Since \(J_1\le1\), (UL1) holds at \(p=4\) for any prescribed \(M\) by taking \(L\ge M^4\). All other delayed errors are zero.

Let \(\nu_d\) be uniform on the \(d\)-th roots of one, and take
\[
     \rho(z,w)=\alpha+(1-\alpha)(\Phi_{H-1}*\nu_d)(w),
       \qquad 0<\alpha<1/2,\quad H>2kdL .
\]
Take integer \(N\) with \(N^{1/4}\ge 2H+1/\alpha\). This is an admissible density in [P01 (3)](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex) with the required degree, envelope and moments. Use either the torus probability \(\rho\,dm_2\) or its sampled probability on \(w^N=z^{N+1}\). For the latter, the conditional probability has weights \(\rho(z,w)/N\) on that grid. Both first marginals are Haar.

In (MP4) use \(y=z w^{-(k-1)}\), of norm one, and \(D=0,\ O=2\). The measure \(Fy\,d\mu\) annihilates every algebra column. For the product law this follows from the first coordinate factor. On the sampled grid, for each monomial input the exponent in \(w\) after multiplication by \(\rho w^{-(k-1)}\) is strictly above \(-N\). Only multiples of \(N\) survive, giving nonnegative powers of \(z^{N+1}\) before the factor \(z\). This also proves directly the analyticity and vanishing at zero for these observations.

## 2. A Vandermonde calculation

Include \(U_*=(\sqrt2,0)^t\) and \(U_l=(\sqrt2,\sqrt2 w^l)^t,\ 1\le l\le k-1\) in the list of frozen inverses, taking \(M_0\ge2\). All are exact at \(z=0\), and \(U_*\) works everywhere. Use \(U_1\) on every pair. The scalar \(f_1=1+zw\) has only its low difference block \(D_0=z(w-t)\), so the construction in (MP2) gives
\[
                     E_1(w,t)=z(t-w)\psi(w).
\]
We used the polynomial itself for \(h\) in (MP3). Using a finite Fejér mean instead replaces \(\psi\) here by \((1-\lambda)+\lambda\psi\) for \(0\le\lambda\le1\) arbitrarily close to one, with the same estimates below.

Take \(U_*\) at vertex one, \(U_{a-1}\) at vertex \(a>1\), and use \(f_*=1\) for the extra factors everywhere in (MP6). The boundary evaluation is
\[
 2^{-k} z^{k+\binom{k}{2}}
 \int \prod_a t_a^{-(k-1)}\psi(t_a)^{a-1}
      \prod_{a>1}(1+z t_a^{a-1})
      \prod_{a<b}(t_a-t_b)\ \prod_a d\mu_z(t_a).
\]
For these products the grid integral and the unsampled integral coincide, since the absolute degrees including the density are below \(N\) in each variable. Expanding the Vandermonde gives permutations of \(0,\ldots,k-1\). Apart from the powers in \(\psi\) the exponent at vertex \(a\) is between \(-(k-1)\) and \(k-1\) and must vanish, since all other factors in that variable have frequencies divisible by \(d\). Vertex one needs exponent \(k-1\) from the permutation. All others must therefore take the term \(zt_a^{a-1}\), with permutation exponent \(k-a\). There is exactly one surviving permutation, giving
\[
                |h_k|=2^{-k}\prod_{a=1}^k
                     \int \psi^{a-1}\rho\,dm .
\]
The coefficients of each power are nonnegative and sum to one, on multiples of \(d\) at most \(kdL\). Each integral is at least \((1-\alpha)(1-kdL/H)\). Taking \(\alpha\le1/(8k)\) and \(H\ge8k^2dL\) proves (NT1).

The scalar integral of \(y\) here is zero. Moreover the choice \(Y_0=U_*\) gives zero transfer error with the exact polynomial. Thus this does not rule out a method using a specially adapted delayed column or a genuine separating functional.

For comparison the [R132](2026-12-26-reciprocal-semigroup-matrices.md) matrix satisfies \(RR^*\ge I/2\) on \(X_a\) from its first entry alone. The low projection is identically zero for \(h<1/\sqrt2\). In general the sampling conclusion of [R262](2026-12-27-r262-broadened-laws-at-every-dyadic-scale.md) gives \(\|\mathbf1_{[0,h]}((RR^*)^{1/2})u\|\le e+hK'(e)\) by quotient contraction in (RM1)–(RM3). Neither diagnostic can infer failure from the value of (NT1).
