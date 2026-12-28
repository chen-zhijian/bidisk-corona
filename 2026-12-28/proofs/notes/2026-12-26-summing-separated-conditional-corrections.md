# Summing separated conditional corrections

26 December 2026. Approximation. A working proof for an
unbounded number of conditional laws with widely separated
first moments. Neither the number of laws nor the total
number of atoms enters the budget. The scale separation
below is a hypothesis.

## 1. Statement

Let \(A=A(\mathbb D^2)\). The row \(F\in A^{1\times m}\)
has \(\delta\le |F|\le1\) on the closed bidisk.
Fix \(m,\delta\), an integer \(b\ge1\) and \(0<\epsilon<1\).
There exist constants \(L,K<\infty,\ a>0,\ 0<\eta<1/4\)
with the following property. Let \(a_i>0,\ \sum_{i=1}^l a_i=1\),
and let \(d_i\) be positive integers with
\[
                d_{i+1}\ge L d_i/a_i\qquad (i<l).              \tag{SC1}
\]
Let \(\nu_i\in\mathcal P_z\) have conditional measures
\(\nu_{i,z}\) with moments of orders \(1,\ldots,d_i-1\)
zero. Only the positive conditional moments of higher
orders are required to be analytic in \(z\), as is automatic
in \(\mathcal P_z\). Use \(m_2\) for product Haar. If each
\(\nu_{i,z}\) has at most \(b\) atoms per equal angular
\(d_i\)-cell and is supported on these atoms, then
\[
  \exists G\in A^m:\quad \|G\|_\infty\le K,\qquad
       \|1-FG\|_{L^2(m_2+\sum_i a_i\nu_i)}\le\epsilon .          \tag{SC2}
\]
For example the equal laws on \(w^{d_i}=q_i(z)\), with
arbitrary scalar inner functions \(q_i\), qualify. No common
refinement, nesting, or bound on the first-variable
frequencies is needed.

More generally let \(\rho=\eta^2/(2b)\) and \(c=\eta^2\rho/8\).
In place of the atomic assumption one can require both
\[
 \begin{split}
 e_{b,d_i}(F,\nu_i)&\le a,\\
 \nu_i\{(z,w): \nu_{i,z}(I(w,c a_i/d_i))<\rho/d_i\}
                  &\le\eta^2,                                  \tag{SC3}
 \end{split}
\]
where \(I(w,u)\) is the arc of angular radius \(u\).
The first line uses (BP2) of
[Bounded extension on patches](2026-12-26-bounded-extension-on-patches.md).
Thus only \(b\) representative row values per cell at
each \(z\) are needed, up to an integrated first-power error.
In the atomic case the first line holds with zero error,
and the total mass on atoms smaller than \(\rho/d_i\) is
at most \(b\rho\). The parameters \(\eta\) and \(a\) can
be chosen before \(L\), independent of the laws.

## 2. Analytic polynomials in the opposite orientation

Write
\[
 H_i(z,v)=1+2\sum_{j\ge1}\nu_{i,z}(w^j)v^j,\qquad
             C_i=\frac{H_i}{H_i+(\eta a_i)^{-1}}.
\]
Here the coefficients denote their bounded analytic
extensions. At almost every first boundary point,
\(\Re H_i\) is the Poisson average of \(\nu_{i,z}\)
at the conjugate of \(v\). Positivity extends to the
interior by the Poisson formula in \(z\). Consequently
\[
    |C_i|^2+|1-C_i|^2\le1,\qquad
       C_i(z,0)=(1+(\eta a_i)^{-1})^{-1}\le\eta a_i.
\]
At \(v=(1-u_i)\bar w,\ u_i=c a_i/d_i\), outside the
exceptional set in (SC3), the Poisson lower bound gives
\(\Re H_i\ge \rho/(2d_i u_i)\) and \(|1-C_i|\le\eta/4\).

Smooth \(C_i(z,(1-u_i)v)\) in the circle variable \(v\)
with a nonnegative polynomial kernel of integral one.
One can reach uniform error \(\le\eta/4\) at degree
\(N_i\le C_{\eta,b} d_i/a_i\). Indeed the angular derivative
is at most \(2/u_i\) by Cauchy. The square of the Fejér
kernel of degree \(J-1\), normalized to integral one, has
first absolute angular moment \(O(1/J)\) by its central
lower bound and the estimate \(C J/(1+J|t|)^4\) after
normalization. The disk \(|2C_i-1|\le1\) is convex.
Evaluating the resulting polynomial at \(v=\bar w\)
gives \(A_i\), with bounded analytic coefficients in \(z\).
Write \(b_i=1-A_i\). We have
\[
 |A_i|^2+|b_i|^2\le1,\quad (A_i)_0\le\eta a_i,\quad
               \|b_i\|_{\nu_i}\le2\eta ,                        \tag{SC4}
\]
where the subscript \(0\) means constant in the second
variable, a nonnegative number here. Norms on measures
without an exponent are second-power norms.

Put
\[
        B_i=\prod_{k<i} b_k,\qquad S_i=B_i A_i^2 .
\]
By \(|A_i|^2\le2(1-|b_i|)\),
\[
 \sum_{k=p}^q |S_k|\le 2(|B_p|-|B_{q+1}|)\le2|B_p|.             \tag{SC5}
\]
Take \(L\) large compared with \(C_{\eta,b}\).
Then \(\sum_{k<i}N_k<d_i\), by geometric summation using
(SC1), and \(\int B_i\,d\nu_i=\prod_{k<i}(b_k)_0\ge1-\eta\)
by the first moment gap. Hence \(\|1-B_i\|_{\nu_i}\le\sqrt{2\eta}\).
For \(k<i\), (SC5) bounds the sum by \(2(1-|B_i|)\).
For \(k>i\) it bounds the sum by \(2|b_i|\). Thus
\[
     \|1-S_i\|_{\nu_i}
       +\Big\|\sum_{k\ne i}|S_k|\Big\|_{\nu_i}\le C\sqrt\eta .  \tag{SC6}
\]

## 3. One simultaneous analytic column

Fix a small \(\tau>0\). By (BP3), for small enough \(a\)
the first line of (SC3) gives Laurent columns
\[
    Q_i\in w^{-r_i}A^m,\quad r_i\le C_\tau d_i,\quad
         \|Q_i\|_\infty\le C_\tau,\quad
         \|1-FQ_i\|_{\nu_i}\le\tau.
\]
Use (MB2) in
[Mixed Schur polynomials](2026-12-26-mixed-schur-polynomials-in-one-frequency-band.md)
to choose \(U\in A^m\) with
\[
      \|U\|_\infty\le C_\xi,\quad H=1-FU,\quad
          \|H\|_\infty\le C_0,\quad\|H\|_{m_2}\le\xi .
\]
Crucially \(C_0\) is independent of \(\xi\). Let \(T_i\)
be the smooth multiplier in \(w\) equal to one up to
absolute frequency \(M_i=\lceil C_{\eta,b,\tau}' d_i/a_i\rceil\)
and zero from \(2M_i\), with uniformly bounded kernel
first norm. Choose the constant so
\(M_i\ge \sum_{k<i}N_k+2N_i+r_i\).
Increase \(L\) to guarantee \(2M_i<d_{i+1}\) for \(i<l\).

Consider
\[
             G=U+\sum_i S_i Q_i (H-T_iH).                       \tag{SC7}
\]
All terms are analytic in \(w\) since the last factor
has no powers through \(M_i\). The norm is bounded by
\(C_\xi+C C_\tau C_0\) by (SC5). Each summand is a finite
sum of bounded analytic \(z\)-coefficients times algebra
functions, by dividing the last factor by the needed
power of \(w\). Such a column can be radially smoothed in
\(z\) with this same uniform bound. It then belongs to
the bidisk algebra, with convergence for all \(w\) at
almost every \(z\) by the finite description and uniform
continuity of the algebra factors. Every law used here
has first marginal Haar, so it suffices to prove the
estimates with slack before this last approximation.

For each \(i\), by (SC6) and
\(1-S_i FQ_i=(1-FQ_i)+(1-S_i)FQ_i\),
\[
       \|1-FG\|_{\nu_i}
          \le C_0\tau+C C_\tau(C_0\sqrt\eta+\|T_iH\|_{\nu_i}).
                                                                    \tag{SC8}
\]
Powers in any block of length \(d_i\) are orthonormal
conditionally. The first such block of \(T_iH\) therefore
has squared norm at most \(\xi^2\). For the remaining
blocks first take their norms and then use Cauchy–Schwarz.
With \(H_j(z)\) the coefficients this gives
\[
 \sum_i a_i\|T_iH\|_{\nu_i}^2
  \le 2\xi^2+C_{\eta,b,\tau}
              \sum_i \sum_{d_i\le j<2M_i}\|H_j\|_2^2
  \le C'_{\eta,b,\tau}\xi^2 .                                   \tag{SC9}
\]
Here the number of remaining blocks is \(O_{\eta,b,\tau}(1/a_i)\),
and the frequency intervals are disjoint. For Haar use
(SC5), boundedness of \(H,T_iH\), and
\(\int\sum |S_i|\,dm_2\le\sum\int |A_i|^2dm_2
\le\sum (A_i)_0\le\eta\).
Thus \(\|1-FG\|_{m_2}\le\xi+C C_\tau C_0\sqrt\eta\).
Choose \(\tau\) first, then \(a,\eta\), next \(L\) and
finally \(\xi\), proving (SC2). All of these choices are
uniform in the number and the masses of the laws.

This argument leaves open dense sequences of interacting
scales and arbitrary conditional measures.
