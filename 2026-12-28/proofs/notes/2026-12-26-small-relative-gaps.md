# Small relative gaps and the cost of the partial rows

26 December 2026. Consequences of
[(AV1)–(AV12)](2026-12-26-averaging-frequency-boundaries.md)
and [(RP1)–(RP9)](2026-12-26-repairing-partial-rows.md).
All gaps for rows below are on the whole closed bidisk.

## 1. An unconditional class

Fix \(0<\delta\le1,\ m\ge1,\ \eta>0,\ C\ge2\).
Suppose \(F=F_0+\sum_{t=1}^n D_t\) is a polynomial row of
length \(m\) with \(\delta\le |F|\le1\) and \(F_0\) constant.
Assume
\[
 \begin{gathered}
  {\rm supp}\,\widehat D_t\subset [p_t,U_t]\times[q_t,V_t],
       \qquad p_t,q_t\ge1 ,\\
   p_{t+1}\ge (1+\eta)U_t,\quad q_{t+1}\ge (1+\eta)V_t ,
                                                               \tag{SG1}\\
    \min(U_t/U_s,V_t/V_s)\le C^{1+t-s}
                           \qquad(0\le s<t\le n).             \tag{SG2}
 \end{gathered}
\]
Take \(U_0=p_1,\ V_0=q_1\). A nonnegative lower row degree
of zero at the initial step is understood, irrespective of
this convention. The upper and lower rectangle data are
positive integers. Then
\[
       FG=1,\qquad G\in A^m,\qquad
          \|G\|_\infty\le K(\delta,m,\eta,C).                 \tag{SG3}
\]
No lower bound on the partial rows is assumed. The separation
factor in each coordinate can be arbitrarily close to one,
fixed in advance. The condition (SG2) holds, for example, for
uniformly bounded successive upper ratios in a single coordinate
and arbitrary growth in the other, including the first step
under the convention above.

First \(\|F_t\|_\infty\le b(\eta)\) for
\(F_t=F_0+\sum_{i\le t}D_i\). Apply a fixed smooth compact
cutoff in the first variable equal to one on \([0,U_t]\)
and zero from \((1+\eta)U_t\) onwards, obtained by rescaling
a single cutoff. Its Fourier multiplier has bounded norm on
continuous functions by the uniform first norm of the kernel
(two finite differences suffice). The support hypotheses (AV2)
hold with \(c=1\), lowering the growth constant or enlarging
the multiplicative slack at the first step.

Here is the square estimate for any probability \(\sigma\)
and either space \(E\) of (AV3). Put
\[
   L_t=z^{p_{t+1}}w^{q_{t+1}}\quad(0\le t<n),\qquad
   B_t=P_E(L_t),\qquad B_n=I_E,\qquad
   Z_t=B_t-B_{t-1}\quad(1\le t\le n).
\]
For a sufficiently large fixed integer \(a=a(\eta)\), define
\(R_t=B_{t-a}\) when \(t\ge a\), and \(R_t=0\) otherwise.
Then
\[
          D_t R_t x=Z_t(F R_t x) .                             \tag{SG4}
\]
Indeed the exponents of \(L_{t-a}\) are at most
\(\eta U_{t-1},\eta V_{t-1}\) and no more than
\(\eta U_t,\eta V_t\), respectively. This follows from
\(p_{t-a+1}\le U_{t-a+1}\), the other parallel bound and (SG1),
taking \(a\ge2\) with \((1+\eta)^{-(a-2)}\le\eta\).
Thus multiplication by \(F_{t-1}\) takes the range of
\(R_t\) into that of \(B_{t-1}\) by polynomial reflection.
Multiplication by \(D_t\) takes it into \(B_t E\), and its
range is orthogonal to \(B_{t-1}E\) by divisibility. Later
blocks are killed by \(B_t\). These last statements include
\(t=n\) with no later blocks.

Since \(Z_t F(I_E-B_t)=0\), (SG4) gives
\[
  \sum_t\|D_t R_t x\|_2^2
   \le 2\sum_t\|Z_t F x\|_2^2
        +2\sum_t\|(B_t-R_t)x\|_2^2
   \le (2+2a)\|x\|_2^2 .
\]
Here the initial \(B_0\) and the final difference using \(I_E\)
are included in the orthogonal count. As \(R_t\le
P_E(z^{U_t}w^{V_t})\le B_t\), the desired (AV3) follows
by another application of the same counting bound with
\(\|D_t\|_\infty\le2b\). Now (RP1)–(RP9) apply for all tests,
giving (SG3).

## 2. Arbitrarily large common jumps inside a fixed cone

Under (SG1) it suffices, in place of (SG2), to have
\[
         U_t\le A p_t,\quad V_t\le A q_t,\qquad
       A^{-1}\le U_t/V_t\le A\quad(1\le t\le n) .              \tag{SG5}
\]
The same assertion holds if the last two-sided bound on the
ratio is multiplied by a common positive factor for all steps.
In particular, there is no upper bound on successive ratios
between the blocks. One can insert empty rectangles, as follows.

After an upper corner \((U_t,V_t)\) and before the next lower
corner \((p_{t+1},q_{t+1})\), insert the successive doubles
\((2^j U_t,2^j V_t)\), \(j\ge1\), up to the last for which
both doubled coordinates are at most half the corresponding
next lower bound. Each inserted rectangle consists of that
single point with zero coefficient. The new separation is at
least \(1+\min(1,\eta)\). From the last upper corner (original
if none inserted) to the next lower corner, one of the ratios
is less than four. The other is bounded by a constant depending
only on \(A\) by (SG5), since every intervening double
preserves the ratio of the preceding corner. This proves
(SG2) for the expanded arrangement, with a new constant.
The number of empty rectangles does not enter the bound.

## 3. A pointwise square consequence without spectral gaps

Suppose all nonconstant exponents \((u,v)\) have
\(A^{-1}u\le v\le A u\). With the smooth cutoff \(\chi\) of
[(V4)](2026-12-26-frequency-variation.md) in the first variable,
let \(F_i=\chi(2^{-i}u)F\) in multiplier notation, \(i\ge0\).
If
\[
            \sup_{\mathbb T^2}\sum_{i\ge1}|F_i-F_{i-1}|^2\le L ,
                                                               \tag{SG6}
\]
there is a uniform algebra inverse in terms of the displayed
parameters and \(A,L\). Indeed start with the constant term,
then use \(F_0,F_1,\ldots\) through the first cutoff equal to
\(F\). The initial extra difference is bounded. Both lower
and upper growth conditions (AV2) hold by using sizes comparable
to \(2^i\) in both coordinates, with constants chosen for the
support of \(\chi\) and for \(A\). All cutoffs have the gap
by (V4), so apply (AV4). For an algebra row use the uniform
convergence in (V4), apply the finite-chain theorem and divide
by the pairing with \(F\) once it is uniformly near one.

The unrestricted square condition (SG6) does not follow from
boundedness. The rotating powers in Section 4 of the variation
note, used in the variable \(zw\), give persistent oscillations.
The two-graph construction in [the smooth-cut example](2026-12-26-smooth-cuts-on-graphs.md)
also warns against asserting the projected condition for
arbitrary fixed directional cuts. Neither (SG1)–(SG2) nor
(SG6) treats all rows in the cone.
