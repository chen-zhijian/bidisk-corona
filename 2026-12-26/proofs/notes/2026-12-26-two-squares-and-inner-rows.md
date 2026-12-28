# Two squares and delayed inner rows

Working proof, 26 December 2026. All assertions in this note are
unconditional. Degrees may increase. The estimate below gives a
polynomial upper bound when the ratio of the minimum to the maximum
is bounded below. No optimal degree or priority claim is made.
For context, see [Dritschel, Math. Ann. 2024](https://doi.org/10.1007/s00208-024-02895-9)
on nonnegative two-variable polynomials with degree restrictions.
The argument below is independent.

## 1. An elementary completion lemma

Let \(f\) be a real trigonometric polynomial on the two-torus with
\(0<\tau\le f\le1\), supported in \([-d,d]^2\), \(d\ge1\).
Fix \(0<a<\sqrt{\tau}\).
There are **two scalar analytic polynomials** \(H_1,H_2\) with
\[
 f=|H_1|^2+|H_2|^2\qquad\text{on }\mathbb T^2 .                 \tag{IC1}
\]
One can require \(H_2\) to differ from \(a\) times a monomial by
at most \(\eta\) in the sum of absolute coefficients, \(0<\eta<1\),
and take both degrees in each coordinate at most
\[
 C_{\tau,a}\big[d\log((d+2)/\eta)\big]^4 .                      \tag{IC2}
\]
Each polynomial can subsequently be multiplied by any analytic monomial
if one drops the degree bound. Strict positivity is used.

**Coordinate choice.** Use normalized Haar measure throughout. Write
\(\mu=\tau-a^2\) and let
\[
 r=-\sum_{j=1}^L (1-f+a^2)^j/j,\qquad D=Ld .
\]
Then \(\|r-\log(f-a^2)\|_\infty\le\mu^{-1}e^{-\mu L}\)
and \(\|r\|_\infty\le|\log\mu|\). The exponent map
\[
 (i,j)\longmapsto ((D+2)i+j,(D+1)i+j)
\]
is unimodular. It sends every nonzero exponent in \([-D,D]^2\)
with \(i>0\), or \(i=0,j>0\), into the strictly positive quadrant.
Denote the transported polynomial by a prime. This circle-group
automorphism preserves integrals, sup norms and the sums of absolute
coefficients. Write \(r'=h+\bar h\), where \(h\) is analytic, takes
half the real constant and has degrees at most \(4D^2\).
By Parseval and Cauchy–Schwarz,
\(\|h\|_\infty\le (2D+1)|\log\mu|\), using the number of
coefficients **before** transport.

Let \(q=\sum_{j=0}^{K} h^j/j!\) with \(K=\lceil C_\mu D\rceil\)
large enough that \(\|q-e^h\|_\infty\le e^{-D}\), by the factorial
tail, increasing the constant as needed. For example take
\(K\ge 2e\|h\|_\infty+4D\).
On the distinguished boundary \(|e^h|^2=e^{r'}\in[\mu,1]\).
The same two-sided modulus estimates hold throughout the closed
bidisk for \(e^h\), by applying the maximum principle also to its
reciprocal. For \(L\) sufficiently large this makes \(q\) invertible
in the bidisk algebra, with \(q(0,0)>0\) and
\[
 \sqrt\mu/2\le|q|\le 2,\qquad
 N:=4D^2 K\le C_\mu' D^3,\qquad
 \|f'-a^2-|q|^2\|_\infty\le C_\mu' e^{-\mu L}.                  \tag{IC3}
\]
The supports of \(q\) and \(f'\) fit the respective analytic
and full boxes of width parameter \(N\).

**Real linearization.** Let \(V_N\) be the analytic box of exponents
\([0,N]^2\) with the constant coefficient restricted to be real.
Let \(P\) retain \([0,N]^2\cup[-N,0]^2\) in the real trigonometric
box. The real-linear map
\[
        u\longmapsto P(2\Re(\bar q u)),\qquad u\in V_N,
\]
is onto the range of \(P\), with inverse norm bounded only in terms
of \(\mu\) in \(L^2\). To see this, put \(v=u/q\) and
\(t=v+\bar v\). The reciprocal is analytic and \(v(0,0)\) real.
Thus \(\|t\|_2^2\ge2\|v\|_2^2\). All frequencies of \(t\) are in
the union of the two infinite closed quadrants. The product
\(|q|^2t=2\Re(\bar q u)\) lies in the **finite** full box. Hence
\[
 (\mu/4)\|t\|_2^2\le
 \int |q|^2t^2=\int P(2\Re(\bar q u))\,t
 \le\|P(2\Re(\bar q u))\|_2\|t\|_2 .
\]
This controls \(\|u\|_2\), and both real dimensions equal
\(2(N+1)^2-1\). No finite truncation of \(v\) is used.

Solve first for \(u\) using \(P\). Any remaining real target supported
in the two open mixed quadrants is \(2a\Re(\bar z^N v_2)\) for an
analytic \(v_2\) in the box, by retaining the negative-first,
positive-second frequencies and shifting them by \(N\) in the first
coordinate, then dividing by \(a\). This gives a real-linear
right inverse \(R\) to
\[
 (u,v_2)\longmapsto 2\Re(\bar q u+a\bar z^N v_2)
\]
of norm \(C=C_{\tau,a}\) from the full real box to the pair of
analytic boxes, in \(L^2\). Here one uses \(\|q\|_\infty\le2\)
to bound the mixed part left after the first step.

**Exact correction.** With \(e=f'-a^2-|q|^2\), solve
\[
             U=R(e-|U|^2),\qquad U=(u,v_2).
\]
For two pairs \(U,V\) in the box,
\[
 \||U|^2-|V|^2\|_2
 \le (N+1)(\|U\|_2+\|V\|_2)\|U-V\|_2
\]
by Cauchy–Schwarz on coefficients. Take
\(L=\lceil C_{\tau,a}^*\log((d+2)/\eta)\rceil\)
with sufficiently large constant. By (IC3) we can ensure
\(4C^2(N+1)\|e\|_2<1/2\) and \(2C(N+1)\|e\|_2<\eta\).
The right side is a contraction on the ball of radius \(2C\|e\|_2\)
and maps it into itself. The resulting factors \(q+u,a z^N+v_2\)
give exactly \(f'\). The coefficient sum of \(v_2\) is at most
\((N+1)\|U\|_2<\eta\). Undo the exponent map and translate each
finite support into the nonnegative quadrant. The inverse matrix
has entries of size \(\le D+2\), so the resulting widths are at
most \(2(D+2)N\). This proves (IC1)–(IC2).

## 2. A reduction at a fixed budget

Let \(F\) be an analytic polynomial row of length \(m\) with
\(\delta\le |F|\le 1-\lambda\) on the closed bidisk, \(\lambda>0\).
Apply (IC1) to \(1-|F|^2\) on the torus, and write
\[
       J_L=(F,z^Lw^LH_1,z^Lw^LH_2).
\]
This is a polynomial row of length \(m+2\), with norm exactly one
on the torus, and \(\delta\le |J_L|\le1\) on the whole bidisk.
The lower bound is on the original parent. The upper bound follows by
the maximum principle on scalar pairings.

Write \(b_K(F,\nu)\) for the best \(L^2(\nu)\) error of \(1-FG\)
over algebra columns with \(L^2(\nu)\) norm at most \(K\).
For every probability \(\nu\) annihilating \(z\mathcal A\),
\[
                \lim_{L\to\infty} b_K(J_L,\nu)=b_K(F,\nu).
                                                                    \tag{IC4}
\]
Indeed the closure \(\mathcal H_\nu\) of the algebra in \(L^2(\nu)\)
gives the same infimum, by rescaling approximants. The descending
subspaces \((zw)^L\mathcal H_\nu\) have intersection zero. For any
Laurent monomial \(z^i w^j\) and all sufficiently large \(L\), the
subspace is orthogonal to that monomial, since \(L-i\ge1,L-j\ge0\).
Use density of the Laurent polynomials in physical \(L^2\).
Thus bounded added contributions converge weakly to zero. Take weak
limits of near minimizing first columns and use lower semicontinuity.
The reverse inequality holds with the added entries of the column zero.
This also proves (IC4) for every regular law with density bounded above
and below, by equivalence with the ordinary Hardy topology.

On a fixed semigroup curve with an arbitrary bounded density on the
parameter circle bounded below by a positive constant, the same
argument uses the delay \(t^{(2N+1)L}\) on ordinary Hardy space.
In particular it applies to each test in (3) of
[Moving fibers](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex).
There is no requirement of uniform weak convergence as the law, row
or budget varies. A uniform estimate for all delayed rows at **one**
budget passes through (IC4) with that same budget.

## 3. Supremum norms, the slice condition and the quantifiers

If there are columns \(C_L\) with \(\|C_L\|_\infty\le K\),
\(\|1-J_L C_L\|_\infty\le R\) and \(1-J_L C_L\in z\mathcal A\),
let \(L\to\infty\) along a subsequence. Compact convergence of the
first \(m\) entries gives an \(H^\infty\) column \(C\) for \(F\)
with the same bounds and \(FC=1\) on \(z=0\).
The delayed contributions tend to zero locally. For the algebra
conclusion, take a common radial dilation \(C_r\) and add
\[
          Y(0,w)\,[1-F(0,w)C_r(0,w)]
\]
where \(Y(0,w)\) is an algebra inverse for \(F(0,w)\).
The correction tends uniformly to zero by uniform continuity of \(F\),
using the identity at \((0,rw)\). The residual bound on the full
bidisk is \(R+o(1)\) by the same continuity. The corrected residual
lies in \(z\mathcal A\). This costs arbitrarily small slack in both
bounds. The reverse construction simply appends zeros to the column.
For a full inverse one can instead pass directly to the bounded
analytic limit when \(R=0\), and, if desired, correct a small algebra
residual by geometric inversion.

For arbitrary algebra data of gap \(\delta>0\), first shrink slightly
and approximate uniformly by polynomials of gap \(\delta'<\delta\)
and strict upper slack, then let the errors tend to zero. At fixed
quadratic budget \(K\) the change in error is at most
\(K\|F-\widetilde F\|_\infty\). For slice tests use the same
correction at zero as above. For bounded analytic data on the open
bidisk first take radial dilations, finally passing to a normal limit.

Thus the unrestricted assertions, quantified over all positive gaps
and fixed lengths, can each be tested on polynomial rows of boundary
norm one. More precisely, a uniform upper bound at gap \(\delta'\)
for those rows of length \(m+2\) implies the corresponding bound
for length \(m\) and gap \(\delta>\delta'\), with the indicated
arbitrarily small slack for algebra sup costs. The implication applies
separately to (3), \(S_z\le1\), \(S_z<1\), and full uniform inversion.
It does not close any of those estimates. Even if the delayed parts
satisfy a reflected identity
\(J_L\widetilde J_L=z^A w^B\) for sufficiently large common degrees,
division by the monomial is an additional problem. An estimate
deduced for these test rows must be uniform in the delay as well as
in the original data.

