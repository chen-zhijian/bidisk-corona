# Correlated Poisson tests for a determinant

26 December 2026. Conditional working argument continuing
[SH](2026-12-26-scalar-factors-at-all-projection-heights.md). As there,
assume the non-strict endpoint \(S_z\le1\) for pairs of gap
\(\delta\) and \(d>0\) in (PF2), with a sequence (PF4)
norming \(d\). The latter condition is stronger than the
consequences of failure currently known. We retain the original
bounded determinant \(B\) and the physical functions
\(S(t,w)=P_t^z\sigma(w)\), \(H(t,w)=P_t^z B(w)\). Use the
notation \(\ell_b(t)=\log(1/\rho(b,t)^2)\) with normalized
area, and Poisson densities \(P_b,P_c\) relative to normalized
Haar.

## Joint localizations with one bound

Take any finite list of pairs \(b_i,c_i\) in the disk with
coefficients \(\alpha_i\ge0\) satisfying
\[
            \sum_i\alpha_i P_{b_i}(\zeta)P_{c_i}(w)\le1
                                      \quad\text{on }\mathbb T^2. \tag{CP1}
\]
The centers on the two axes need not be independent. Take
bidisk algebra functions \(T_i\) with
\[
   |T_i|\le C,\qquad |\Im T_i|\le\eta\to0,\qquad
   T_i(b_i,w)=T_i(z,c_i)=0.                                      \tag{CP2}
\]
A single constant \(C\) works on the whole list along the
sequence. One may omit the first zero if \(b_i=0\), the second
if \(c_i=0\). The example of interest is
\(T_i=(1-Q_{b_i})(1-R_{c_i})\) with the two filters of (SH2)
and (SH6). These factors can be omitted on the corresponding
zero centers as above. Each factor selects the part not yet
recovered from that coordinate. Define
\[
 \begin{split}
  N_i(t)&=\int P_{c_i}(w)|T_i(t,w)|^2 |S(t,w)|\,dm(w),\\
  d\lambda_{it}(w)&=N_i(t)^{-1}P_{c_i}(w)|T_i(t,w)|^2
                                            |S(t,w)|\,dm(w),\\
  \int f\,d\Lambda
        &=\sum_i\alpha_i\int_{\mathbb D}\ell_{b_i}(t)
                                   N_i(t) f(i,t)\,dA(t).
 \end{split}
\]
Ignore zero fibers, and use zero ratios at zeros of \(S\).
Then
\[
 \boxed{\quad
 \int\left\|S'/S\right\|_{L^1(\lambda_{it})}^2d\Lambda=o(1),
 \qquad
 \int\left(\left\|S'/S\right\|_{L^2(\lambda_{it})}^2+
             \|\bar\partial H\|_{L^2(\lambda_{it})}^2\right)
                                     d\Lambda\le C'.\quad}       \tag{CP3}
\]
Here \(S'\) and \(\bar\partial H\) are in \(t\). The estimates
hold simultaneously over all choices, even with unboundedly
many distinct radii. If the captured mass satisfies
\[
       M=\sum_i\alpha_i
       \int P_{b_i}P_{c_i}|T_i|^2|\sigma|\,dm_2,\qquad
                                      \liminf M>0,               \tag{CP4}
\]
then for every fixed \(p>2\)
\[
                \int\|\bar\partial H\|_{L^p(\lambda_{it})}^2
                                   d\Lambda\longrightarrow\infty.
                                                                    \tag{CP5}
\]
Thus a bounded conditional higher moment after **any** such
localization can hold only on tests capturing vanishing mass.

## Proof

Let \(\phi_b\) be a disk automorphism taking zero to \(b\).
For each \(i\) pull back \(\sigma T_i^2,\tau T_i^2\) by
\((\phi_{b_i},\phi_{c_i})\). Call the results \(\sigma_i,\tau_i\).
They belong to \(Z_1^+,W_1^+\) respectively by (CP2), since
the appropriate analytic section vanishes at the new origin.
For a fixed center Hardy composition follows by approximation
or Poisson integration, with no uniform norm claimed before
the summation. In particular the extension in the first
variable is the pullback of \(T_i(t,w)^2 S(t,w)\).

Write \(F_i,B_i\) for the same pullbacks of \(F,B\), without
the factors \(T_i^2\). These satisfy the full parent bounds
and (PF1) with the original disk constants. The adjusted
one-sided inverses in SH also pull back, giving \(B_i'\) of norm
\(\le d+o(1)\) at their original, slowly growing budgets. By
(CP1) and the phase estimate in SH,
\[
 \begin{split}
   &\sum_i\alpha_i\|\sigma_i\|_1=M\le C^2,\qquad
        \sum_i\alpha_i\|\sigma_i-\tau_i\|_1=o(1),\\
   &\sum_i\alpha_i\|B_i'\sigma_i-d|\sigma_i|\|_1=o(1),\qquad
        \sum_i\alpha_i\int B_i\sigma_i\,dm_2=dM+o(1).
 \end{split}                                                       \tag{CP6}
\]
Indeed \(|T_i^2-|T_i|^2|\le2C\eta\) and the difference from
the unadjusted pairing costs at most the adjustment budget
times the summed first-norm discrepancy. The latter still
tends to zero after that multiplication by the original slow
choice of budgets.

We may therefore use (SH12) on these data, homogeneously and
summed with weights \(\alpha_i\). To spell out uniformity, let
\(m_i=\|\sigma_i\|_1\), omitting zero terms. The weighted sum of
\((d+o(1))m_i-\Re\int B_i'\sigma_i\) is \(o(1)\), with the
summands nonnegative. The same holds for the discrepancies times
the adjustment budget. Outside indices of total weighted mass
\(o(1)\) their ratios to \(m_i\) are uniformly \(o(1)\), by
choosing a threshold tending to zero slowly. There the normalized
data norm \(d\) for the **unadjusted** determinants, so (SH12)
is uniform by the sequence form of that assertion. The omitted
terms cost \(O(\sum_{\rm omitted}\alpha_i m_i)\) by the elementary
Green bound on \(\int\ell |f'|^2/|f|\) for scalar \(H^1\).
Indeed \(\Delta |f|=|f'|^2/|f|\) off zeros, with the needed
inequality by regularization. In particular this argument needs
no positive lower bound for \(M\). Conformal change gives
\[
 \sum_i\alpha_i\int\ell_{b_i}(t)
    \frac{\big(\int P_{c_i}|\partial_t(T_i^2 S)|\,dm\big)^2}
         {N_i(t)}\,dA(t)=o(1).                                  \tag{CP7}
\]

For removal of the derivative of \(T_i\), use
\[
 \sum_i\alpha_i\int\ell_{b_i}\int P_{c_i}|T_i'|^2 |S|\,dm\,dA
                                                        =O(\eta^2).
                                                                    \tag{CP8}
\]
For each fixed \(w\), center the disk at \(b_i\). The derivative
measure of \(T_i\) in this coordinate with density
\(\ell_0 |(T_i\circ\phi_{b_i})'|^2\) has Carleson norm
\(O(\eta^2)\) by Green applied to the square of the bounded
harmonic imaginary part at arbitrary centers, as in (SH13).
The one-variable embedding on the outer factor of the
recentered \(S\) bounds the integral by
\(C\eta^2\int P_{b_i}|\sigma|\,dm_z\). Sum using (CP1).
The embedding used here also follows directly by bounding
the level sets of a Hardy function by tents of the level
sets of its nontangential maximal function and integrating
the squared levels. Now Cauchy–Schwarz in \(w\) bounds the
derivative error in (CP7) by a constant times (CP8), proving
the first estimate in (CP3). The second follows from the
scalar Green bound for \(S\) itself and the same Carleson
argument with the uniformly bounded harmonic \(H\), dropping
\(|T_i|^2\) at a constant cost and then using (CP1).

Finally Green at \(b_i\) for the product of \(H\) and
\(T_i^2 S\), with \(T_i^2 S\) zero at \(b_i\), gives
\[
 dM+o(1)=
 \sum_i\alpha_i\int \ell_{b_i}
         \int P_{c_i}(\bar\partial H) T_i^2 S'\,dm\,dA .
                                                                    \tag{CP9}
\]
The derivative error is \(o(1)\) by (CP8) and (CP3).
Boundary limits and absolute convergence for each summand
follow as for (SH13), in the centered disk. Interpolate the
first two estimates for \(S'/S\) in (CP3) to get vanishing
with any conditional exponent strictly between one and two.
Hölder in \(w\), followed by Cauchy–Schwarz for \(\Lambda\),
gives (CP5).

This establishes a necessary obstruction after changing the
conditioning scale on both axes. It leaves open how to choose
centers and masks capturing positive mass with a bounded moment
as in (CP5), or how to rule out the case \(d=0\) under failure.

## A stronger version for the moment obstruction

For (CP5) alone the separate restrictions on the centers and
the size of the multipliers can be relaxed substantially.
Use arbitrary finite lists and analytic algebra functions \(h_i\)
with the zeros required for \(T_i\) in (CP2). Set
\(p_i=\alpha_i P_{b_i}P_{c_i}\) on the torus. Suppose
\[
 \begin{split}
    &M=\int\sum_i p_i|h_i|\,|\sigma|\,dm_2,\qquad
                  0<\liminf M\le\limsup M<\infty,\\
    &\int\sum_i p_i |h_i|\,|\sigma-\tau|\,dm_2=o(1),\\
    &\int\sum_i p_i |h_i|\,|B'\sigma-d|\sigma||\,dm_2=o(1),
       \qquad
     \int\sum_i p_i|h_i-|h_i||\,|\sigma|\,dm_2=o(1).            \tag{CP10}
 \end{split}
\]
In the third line the first absolute value after the multiplier
is the modulus of \(B'\sigma-d|\sigma|\). Require also that the
second line times the original adjustment budget tends to zero.
For example, the first two error bounds including this extra
requirement are automatic if
\(\sum_i p_i|h_i|\le C\) pointwise. No separate bound on
\(\sum_i p_i\), no uniform bound on \(\|h_i\|_\infty\) and no
interior near-reality assumption are imposed.

Use \(|h_i|\) instead of \(|T_i|^2\) in the definitions of
\(N_i,\lambda_{it},\Lambda\). Then **(CP5) still holds**.
In place of \(S'/S\) use
\[
                   \partial_t(h_i S)/(h_i S).                   \tag{CP11}
\]
Indeed (CP10) gives (CP6) for the transformed densities
\((h_i\sigma,h_i\tau)\circ(\phi_{b_i},\phi_{c_i})\).
The same proof gives (CP7) with \(h_i\) in place of \(T_i^2\).
For the two second moments use the scalar Green estimate and
the Carleson embedding **on the product \(h_i S\)**, so their
sum is \(O(M)\). In Green's identity retain the full derivative
\(\partial_t(h_i S)\) and interpolate for (CP11) directly. This
proves the assertion. In particular no estimate on the cost of
differentiating the individual \(h_i\) is required in this
version.

The distinction between (CP3) and (CP11) matters for the
derivative of the original density. Cancellation with the
derivative of an arbitrary multiplier has not been excluded
in (CP11).
