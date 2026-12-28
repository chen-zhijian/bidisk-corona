# A common exact Hardy solution for every width at finitely many graphs

26 December 2026, endpoint and approximation tracks. This uses
[the paraproduct operator](2026-12-26-paraproduct-weights.md)
(U1), [the root model](2026-12-26-concentrated-weights.md) and
[021, Theorem A](../../output/pdf/bidisk-corona-2026-12-24/notes/021-matrix-inverses-on-branched-covers.tex).
The proof is independent of the porous approximation and of the
slice endpoint. The number of positive widths can be infinite,
and a width can depend measurably on \(z\). Constants may depend
on the number of graphs. Normalized Haar measures are used.

## 1. The class and the estimates

Fix a bidisk algebra row \(F\) of length \(m\) with
\(\delta\le |F|\le1\) on the closed bidisk. Let \(d\ge1\),
\(y=w^d\), and let \(q_1,\ldots,q_k\) be Schur functions of \(z\),
allowing unimodular constants. Boundary values are used on the
first circle. Fix an aperture \(B\ge2\). At a boundary \(z\),
consider the following probability measures on \(w\).

1. Write \(P_\lambda(y)=(1-|\lambda|^2)/|y-\lambda|^2\).
   Choose any subset \(J\subset\{1,\ldots,k\}\) and arbitrary
   \(\lambda_i\in\mathbb D\) for \(i\in J\) such that
   \[
           |\lambda_i-q_i(z)|\le B(1-|\lambda_i|).               \tag{GW1}
   \]
   Use the density \(\prod_{i\in J}P_{\lambda_i}(w^d)\),
   normalized to have mean one. The empty product is allowed.
2. If \(|q_i(z)|=1\), the uniform law on the \(d\) roots of
   \(w^d=q_i(z)\) is allowed.
3. Take any probability mixture of these laws, including an
   arbitrary measurable dependence of the mixing probabilities
   and the allowed parameters on \(z\).

Take \(z\) Haar. Use \(\mathcal H_\mu\) for the closure of the
bidisk algebra in the resulting \(L^2(\mu)\). There is linear
division
\[
   F T_\mu h=h,\qquad
   \|T_\mu h\|_\mu\le C_{m,\delta,k,B}\|h\|_\mu
                         \qquad(h\in\mathcal H_\mu).             \tag{GW2}
\]
The operators are compatible on every common polynomial target.
In particular there is a **single** solution \(G\) for target 1
with product Hardy representative and simultaneous graph traces
in these closures, such that, for almost every \(z\),
\[
   \int_{\mathbb T}|G(z,w)|^2\,d\omega_z(w)
                  \le C_{m,\delta,k,B}^2                         \tag{GW3}
\]
for every allowed conditional law \(\omega_z\). The exceptional
set of \(z\)'s is common to all choices of widths. At the
zero-width graphs the representatives are understood in the
specified closures. This gives a local mean-square bound over
all angular scales and an exact equation in the closed spaces.
It does not assert that \(G\) is a bounded bidisk multiplier.

## 2. A positive factor identity up to absolute comparison

Take \(|q|\le1\), \(\lambda\) satisfying (GW1), \(\eta=1-|\lambda|\)
and \(\alpha=1-|q|\). Put \(v=q/|q|\) if \(q\ne0\), and
\(v=1\) otherwise. For \(y\in\mathbb T\) we have
\[
   |y-q|^2 P_\lambda(y)
       \asymp_B\eta\left[
              \frac{\alpha^2}{\eta^2}
           +\frac1N\sum_{n=1}^N |y^n-v^n|^2\right],
                        \qquad N=\lceil1/\eta\rceil .            \tag{GW4}
\]
Indeed \(\alpha\le(B+1)\eta\) and
\(|\lambda-v|\le(2B+1)\eta\). Thus \(|y-\lambda|\asymp_B
\eta+|y-v|\), while \(|y-q|\asymp \alpha+|y-v|\).
For \(|y-v|\le\eta\) and \(|y-v|>\eta\) separately the required
bracket is comparable to
\(\alpha^2/\eta^2+\min(1,|y-v|^2/\eta^2)\).

To verify the average formula, put \(x=\arg(y/v)\in[-\pi,\pi]\).
The upper bound follows termwise. If \(N|x|\le1\), the terms
with \(N/2\le n\le N\) give the reverse bound. If \(N|x|\ge
4\pi\), use the finite geometric sum and \(|1-e^{ix}|\ge2|x|/\pi\).
In between, for \(N\ge 16\pi\) the integers with
\(N/(8\pi)\le n\le N/(4\pi)\) give a fixed positive lower bound.
For bounded \(N\) use the first term and \(|x|\ge1/N\).
This proves (GW4), including its vanishing at the exact center
when \(|q|=1\).

For radial parameters there is also an exact positive identity.
If \(q=\rho v,\ \lambda=\tau v,\ 0\le\tau\le\rho\le1,\ \tau<1\),
then
\[
 |y-q|^2 P_\lambda(y)=
  \frac{(1-\rho)^2(1+\tau)}{1-\tau}
   +(\rho-\tau)(1-\rho\tau)
           \sum_{n\ge1}\tau^{n-1}|y^n-v^n|^2 .                 \tag{GW4a}
\]
Both sides have the same Fourier coefficients at nonzero
frequencies, by multiplying the geometric Poisson series by
\(1+\rho^2-\rho(\bar v y+v\bar y)\), and the values at \(v\)
agree. This also gives (GW4) in the boundary-centered radial
case without any degree cutoff.

Write \(\Delta_i=y-q_i(z)\), \(Q_0=1,\ Q_i=\prod_{h\le i}\Delta_h\).
For every positive-width density \(W\) in Section 1, the product
\(|Q_k|^2W\) at fixed \(z\) is thus comparable with a positive
sum of products of at most \(k\) factors
\(|w^{nd}-c|^2,\ |c|\le1\). For indices outside \(J\) simply
keep the original factors. The normalization of the density is
a common scalar. Another useful bound, after normalization, is
\[
                        |Q_k|^2 W\le C_{k,B}.                    \tag{GW5}
\]
In fact \(\int\prod_{i\in J}P_{\lambda_i}\ge
4^{-|J|}\prod_{i\in J}(1-|\lambda_i|)\) by pointwise comparison.
The unnormalized product after multiplication by \(|Q_k|^2\)
is at most a constant times the same product of widths by (GW4).

## 3. Polynomial row and target

First let \(F\) and the target \(h\) be polynomials. Group the
\(w\)-powers by residues \(0,\ldots,d-1\), so a scalar polynomial
has coefficient vector \(H(z,y)\) in the \(w^r\) basis. The
average over the roots at fixed \(z,y\) is exactly the squared
Euclidean norm. The same holds for columns. The row of grouped
multiplication is \(\mathcal F(z,y)=F(z,S_d(y))\), where
\(S_d(y)\) is the cyclic shift with wrap entry \(y\).
It has norm at most one on the boundary by the root representation.
Choose by [021, Theorem A] analytic matrix columns \(S_i(z)\)
with
\[
       \mathcal F(z,q_i(z)) S_i(z)=I_d,\qquad
                      \|S_i\|_\infty\le C_{m,\delta}.
\]
For a unimodular constant \(q_i\), diagonalize the fixed unitary
cyclic shift and use the disk theorem on each branch. No other
Schur functions attain modulus one in the open disk.

Start with \(h_0=h\). Define \(U_i\) by applying \(S_i(z)\)
to the grouped coefficient vector of \(h_{i-1}\) at **every**
\(y\), then set
\[
              h_i=(h_{i-1}-F U_i)/\Delta_i .
\]
The numerator vanishes at \(y=q_i(z)\) in the grouped variables.
Polynomial division in \(y\) shows that all these expressions are
polynomials in \(w\) with bounded analytic coefficients of \(z\).
No uniform bound for the quotients without their factors is used.
Pointwise in \(z,y\) on the torus let \(|\cdot|_{\rm rt}\) be the
root mean-square norm. Then
\[
 \begin{aligned}
     |Q_{i-1} U_i|_{\rm rt}
             &\le C |Q_{i-1}h_{i-1}|_{\rm rt},\\
     |Q_i h_i|_{\rm rt}
             &\le (1+C)|Q_{i-1}h_{i-1}|_{\rm rt}.
 \end{aligned}                                                   \tag{GW6}
\]
In particular this bound uses no separation or ordering hypothesis
on the \(q_i\)'s.

Use the **same** product Hardy operator \(\mathcal T\) of (U1)
for the last target \(h_k\), and put
\[
               T h=\sum_{i=1}^k Q_{i-1} U_i+Q_k\mathcal T h_k .
                                                                    \tag{GW7}
\]
It is linear, and telescoping gives \(F T h=h\). At almost every
fixed \(z\) the proof of (U8)--(U9) bounds the fiber operator
on analytic \(w\)-inputs for *all* positive sums in (U2).
Indeed the symbol estimates (U4)--(U8) are scalar one-circle
estimates at that \(z\), with no exceptional set depending on
the shifts or centers. Its exterior fields have fixed essential
bounds, and the formula in (U9) is exactly the fiber operation.
Use (GW4) at this \(z\) to get
\[
           \int |Q_k\mathcal T h_k|^2 W\,dm_0(w)
                       \le C \int |Q_k h_k|^2 W\,dm_0(w).
\]
Together with (GW6) and the root invariance of \(W\), this gives
the fiber inequality for \(T h\) with the right side
\(C\int |h|^2 W\,dm_0(w)\).

On a zero-width graph the last term is taken to be zero. There
the same inequality follows directly from (GW6), and the equation
is exact since \(Q_k h_k\) vanishes on the graph. To verify these
choices are in the common closure, approximate \(\mathcal T h_k\)
by bidisk polynomials in product Hardy norm. Multiplication by
\(Q_k\) sends that convergence into every allowed sum norm by
(GW5), with values zero on every singular component. For each
fixed approximant the resulting polynomial in \(w\) and every
earlier term of (GW7) have \(H^\infty_z\) coefficients. Approximate
each coefficient in \(H^2_z\) by polynomials. The errors vanish
uniformly over the conditional laws since \(|w|=1\) and the
first marginal is Haar. Thus \(T h\) has a common sequence of
algebra approximants in the supremum of the allowed norms.
The number of coefficients in these final approximations need
not be uniformly bounded.

## 4. General row and compatibility

For the polynomial row, (GW7) extends continuously to each
\(\mathcal H_\mu\) separately with the same bound. For simultaneous
statements, one can also complete the polynomials in the norm
\(\sup_\mu\|h\|_\mu\). The preceding approximation and the
individual inequalities give a bounded operator on that completion
whose maps to each \(\mathcal H_\mu\) agree with the individual
operators. This uses the uniform bound on the conditional norms
in (GW5), not an exchange of a weak limit and evaluation at
a singular graph.

For general \(F\) choose a polynomial row \(P\) uniformly close
enough to have gap at least \(\delta/2\) and norm at most two.
Use the construction for \(P\), after scaling, and denote its
bound by \(C\). With \(\|F-P\|_\infty C\le1/2\), use
\[
                T^F=T^P (I+(F-P)T^P)^{-1}.                     \tag{GW8}
\]
This Neumann series converges in each space and on the simultaneous
completion, since algebra multiplication has norm at most the
supremum norm. It proves (GW2) with one compatible choice.

For (GW3), a limit in the simultaneous completion has a product
representative by the Haar law and root traces on each
\(\{|q_i|=1\}\) by taking that graph there and the Haar law
elsewhere. On any fixed admissible law these are the representatives
of the same limit, by absolute continuity relative to the sum of
Haar and these finitely many graph laws. The individual estimates
for (GW8) hold with the same constant for every choice of
conditional kernels. To localize to any measurable subset of \(z\)
one can use the fiber inequalities directly: they pass from
polynomials to the completion by convergence in each law, with
both integrals restricted to that subset, and the same geometric
bound holds for the Neumann series there. For a common exceptional
set, take countably many interior parameters from a dense subset
of the disk with aperture \(2B+2\), using the Haar law where a
chosen parameter fails the enlarged condition. The inequalities
for the polynomial operator hold at the enlarged aperture with
its constant, so choose the polynomial approximation in (GW8)
for that constant at the outset. For almost every \(z\), the
resulting inequalities on this countable family extend by
continuity in the interior Poisson parameters to (GW1).
The singular components are the specified traces. This proves
(GW3) and also the corresponding pointwise estimate for common
polynomial targets.

## 5. Scope

For fixed \(k\), any density covered by the sampling comparison
(C2) and dominated by a fixed multiple of one of these probabilities
therefore gives zero infimum at a fixed enlarged budget in (3).
In particular the same solution handles all Poisson widths at one
moving center \(q(z)\) whenever the parameters satisfy (GW1).
There is no requirement that directions be independent of \(z\).
The admissible measures need not all annihilate \(z A(\mathbb D^2)\);
the proof simply gives the inequality on the entire class.

The dependence on the number of graphs and the common-degree
restriction in (GW6) remain. An arbitrary family of angular peaks
has no demonstrated uniform reduction to this class.
