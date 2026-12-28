# One exceptional set for every fixed-bound signed process hull

26 December 2026. Approximation and endpoint tracks. Use the notation
of [Small analytic components](2026-12-26-small-analytic-components.md)
and [Signed process tests](2026-12-26-signed-process-tests.md).
Here a Jensen law at \(x\) integrates every continuous plurisubharmonic
test on the closed bidisk to at least its value at \(x\).
Write \(\pi_M(z,w)=(z^M,w^M)\) and \(m\) for product Haar.

## 1. Simultaneous separation

There exist an origin probability \(\nu\) and a Borel set \(E\)
in the distinguished boundary satisfying
\[
 \begin{split}
 \nu(E)&=1,\\
 |\sigma|(E)&=0\qquad (\sigma\in\mathscr S_{c,C},\
                         0<c\le1\le C<\infty),\\
 \lambda(E)&=0\qquad
       (\lambda\text{ Jensen at any }x\in\overline{\mathbb D}^2
                                        \setminus\mathbb T^2).
 \end{split}                                                     \tag{EL1}
\]
The last assertion holds also for every positive image law of a
finite process with such bounds starting at such an \(x\).
There is a nonpositive plurisubharmonic function, finite throughout
the open bidisk, tending to minus infinity on approach to any
point of \(E\) from inside. In particular \(E\) is boundary
pluripolar in this sense. The assertion concerns boundary limits,
with no continuation through the boundary assumed.

One can simultaneously prescribe arbitrarily many intervening
stages of the following kind in the product constructing \(\nu\).
After any finite number of choices one can append a new strictly
positive polynomial density factor \(P\) representing zero, provided
every nonconstant frequency is strictly mixed with both absolute
indices sufficiently large relative to all previous choices.
This prescription may recur infinitely often with finitely many
intervening stages between successive separation stages.
[Universal tests](2026-12-26-universal-weighted-model.md) uses
this freedom.

## 2. Multiplying the test by a fixed continuous function

At stage \(j\ge2\) use the construction (SC1)–(SC12) for the
bounds \(1/j,j\). Use the scaled \(g=g_j\) and \(\Psi=\Psi_j\)
of Section 5 there, and define
\(L=L_j=n\eta^p/C''_p\). Then
\[
     0\le g\le L,\qquad \int (1-g/L)\rho_j\,dm\le2^{-j}.         \tag{EL2}
\]
Here and below \(L_j\) may be made arbitrarily large.
Indeed in (SC4) the expectation of \(1-C_i^2\) tends uniformly
to zero as \(\eta\downarrow0\), and we can reduce the uniform
approximation error in (SC5) as needed. The upper bound is (SC7).

After any new power substitution \(\pi_M\), write
\(G=g\circ\pi_M,\ U=\Psi\circ\pi_M\).
Every component in the squared norm \(G\) has a factor
\((zw)^M\). The divided vector on the distinguished boundary
has norm at most \(\sqrt L\). Thus by the maximum principle
\[
                     G(z,w)\le L |zw|^{2M}.                     \tag{EL3}
\]
The hypotheses (ST1), (ST2), (ST5) continue to hold for \(G,U\)
by composition, using (FM1) for arbitrary bidisk algebra
inputs as in the proof of (ST2).

For any analytic polynomial \(h\) with
\(\|h\|_\infty+\|\partial h\|_\infty\le D\), consider \(G|h|^2\),
another sum of analytic squares. By the product rule
\[
 \mathcal L(G|h|^2)\le 2D^2(\mathcal L G+G I),\qquad
 |\partial(G|h|^2)|^2\le 2D^4(|\partial G|^2+G^2 I).
\]
For \(M\ge L\ge1\), \(G I\) and \(G^2 I\) are bounded by
\(\mathcal L(|z|^{2M}+|w|^{2M})\), by (EL3).
Thus (ST3) applies after a fixed rescaling depending on \(D\),
with potential \((U+|z|^{2M}+|w|^{2M})/3\).
Complex polarization of monomials gives the following for
every trigonometric monomial \(b\):
\[
     \sup_{\sigma\in\mathscr S_{1/j,j}}\left|\int b G\,d\sigma\right|
                         \le C(j,\deg b).                        \tag{EL4}
\]
All constants are independent of \(L\) and \(M\). Choose
\(L_j\ge2^j\) large enough that (EL4) divided by \(L_j\)
is at most \(2^{-j}\) simultaneously for degrees through \(j\).
Choose the other parameters in (EL2) with this additional
requirement. Finally take \(M_j\ge L_j\) as large as needed
for the frequency restrictions below.

## 3. The infinite product and the common null set

Starting with the constant density 1, at each separation stage
multiply by \(P_j=\rho_j\circ\pi_{M_j}\), and record
\(B_j=(g_j\circ\pi_{M_j})/L_j\). Allow also the extra factors
in Section 1. For each new factor require that its nonconstant
frequency pairs have both absolute indices larger than the
degree of the product of previous factors plus a growing integer
\(H\). At stage \(k\) of the entire construction take \(H\ge k\),
increasing it to exceed all previously recorded degrees of tests
whose means must be preserved. Thus every nonconstant frequency
of the change to the density is strictly mixed with both absolute
indices \(>H\). Induction proves that all finite products are
strictly positive origin densities. Every fixed Fourier coefficient
stabilizes, so the products have a unique weak probability limit
\(\nu\), which still represents the origin.

Just after stage \(j\) of separation, the integral of \(B_j\)
equals \(\int (g_j/L_j)\rho_j\,dm\). Indeed the previous product
has smaller degree than \(M_j\) and zeroth coefficient one,
so it does not affect this integral. Record \(\deg B_j\)
for all later stages to preserve it. Hence
\(\int \sum_j(1-B_j)\,d\nu<\infty\).
Take
\[
                   E=\{\lim_{j\to\infty} B_j=1\}.
\]
Then \(\nu(E)=1\). For every fixed pair of bounds and every
\(\sigma\) in its signed hull, \(\int b B_j\,d\sigma\to0\)
for every trigonometric polynomial \(b\), by (EL4) and
eventual containment in \(\mathscr S_{1/j,j}\).
Since \(0\le B_j\le1\), density in \(L^1(|\sigma|)\) extends
this assertion to the conjugate of \(d\sigma/d|\sigma|\).
Thus \(\int B_j\,d|\sigma|\to0\), and Fatou gives (EL1).
The argument includes every member of the weak-star closed
absolutely convex hull for each fixed pair of bounds. It also
gives nullity for every measure in the total variation closed
linear span of the union of these hulls. It does not interchange
this union with weak-star closure.

Write \(G_j=g_j\circ\pi_{M_j}\) and \(U_j=\Psi_j\circ\pi_{M_j}\).
For a Jensen law at \(x\) apply the inequality to \(U_j-G_j\);
for a process with fixed bounds use the last section of
the signed test criterion step by step, with the constants
for \(1/j,j\) or the actual bounds. Specifically for \(j\)
large all steps satisfy (ST2) with \(\kappa=c/2\) for the
actual lower bound \(c\), since the same exponent meets
(FM1) for the less restrictive bounds, or by taking the
threshold \(p_*\) monotone in \((1+C)/c\) in (FM1).
Then
\[
          \int B_j\,d\lambda
                \le |x_1x_2|^{2M_j}+\frac{C_{c,C}}{L_j}.
\]
Use \(C_{c,C}=1\) for Jensen laws. This proves the last
assertions of (EL1) by Fatou when \(|x_1 x_2|<1\).

Finally the negative series
\[
              u=\sum_j (U_j-1-G_j)/L_j
\]
is a decreasing limit of continuous plurisubharmonic functions,
finite on compact subsets of the open bidisk by (EL3) and the
chosen growth. At any point of \(E\) the boundary series diverges
to minus infinity. Every finite partial sum bounds \(u\) above
and is continuous at the point. This gives the asserted
unrestricted interior limit.

For example \(z\nu\) is an annihilator of norm one, concentrated
on this very set. It is mutually singular to the entire total
variation closed span specified above. This statement is stronger
than the absence of a uniform decomposition constant.
