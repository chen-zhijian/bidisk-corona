# The range on every stopped slice

26 December 2026. Conditional on \(S_z\le1\) and (19), with
the regularity and notation of
[Ordered samples](2026-12-26-order-on-conditional-fiber-samples.md)
and [Changing the law](2026-12-26-changing-the-law-of-the-label.md).
The gap stays on the original row. All small errors below
refer to the sequence of tests.

There is a choice of the analytic realization in (OSF10) with
\[
 \boxed{\quad
 \mathbb E\sup_{0\le s\le T}
     d_H\big(U^0(B_s,\overline{\mathbb D}),[0,x(B_s)]\big)=o(1).
       \quad}                                                     \tag{RSS1}
\]
Here \(d_H\) is Hausdorff distance in the complex plane,
\(T\) is first exit, \(x(b)=\|X(b)\|^2\). In particular the
full supremum on a slice recovers the pathwise profile up
to \(o(1)\) in maximal first mean. This uses the **entire**
vertical disk, with no weight or excluded set in that disk.
It does not assert uniform convergence over every center
\(b\) in the first disk.

## 1. A bound before a level, independent of the second point

Use the \(R_t\)'s of (OSF11) for any \(x(0)<t<1\).
For fixed \(\eta>0\) we have, simultaneously for all these
levels and all \(s\le T\) with \(x(B_s)\le t-\eta\),
\[
       \|1-R_t(B_s,\cdot)\|_\infty\le D_\eta,\qquad
                      \mathbb E D_\eta=o(1).                      \tag{RSS2}
\]
We construct a measurable majorant, so a measurability
assumption on a continuum of choices of filters is unnecessary
beyond the Borel choice used for the separate integrals.

Write \(s_c=1-|c|\),
\[
  H(c,b)=\frac{1-|c|^2|b|^2}{|1-\bar c b|^2},
    \qquad K(c,b)=\frac{1-|c|^2}{|1-\bar c b|^2}.
\]
By pole cancellation and the disk Schwarz lemma applied
in the first variable to \(1-Q_c\), we have
\[
     \|1-R_t(b,\cdot)\|_\infty\le (1+o(1)) |b|\,k_t(b),
          \qquad k_t(b)=\int K(c,b)d\beta_t(c).                  \tag{RSS3}
\]
Indeed divide \(1-Q_c\) by \((z-c)/(1-\bar c z)\) before
multiplying by the rational formula for \(P_c\) in (OSF11).
The quotient has norm at most \(1+o(1)\), independently of
\(c\). We have \(K\le H\) and \(\int H(c,b)d\beta_t(c)=1\).
For each \(b\) in the open disk \(k_t(b)\) is nonincreasing
in \(t\), since
\[
      (1-|b|^2)K(c,b)=1-\left|\frac{c-b}{1-\bar b c}\right|^2
\]
is superharmonic in \(c\) and the hit times are ordered.

Take any stopping time \(\sigma<T\) with \(b=B_\sigma\)
and law \(\lambda\). Draw \(c\) independently given the
common exit \(\zeta\), with law \(P_c(\zeta)d\beta_t(c)\),
and then \(w\) from \(\mu_\zeta\). The joint density of
\(b,c\) relative to \(\lambda\otimes\beta_t\) is \(H(c,b)\),
by the identity \(\int P_b P_c\,dm=H(c,b)\). For every
fixed \(\alpha>0\),
\[
        \Pr\{x(b)\le t-\eta,\ s_c\ge\alpha s_b\}=o(1).           \tag{RSS4}
\]
In fact, on \(s_c\ge\alpha s_b,\ |\zeta-b|\le R s_b\)
we have \(P_c(\zeta)\le(1+R/\alpha)^2 H(c,b)\).
As in the proof of (OSF5), integrate \((1-q_b)|V_c|^2\)
over this event using (OSF3) with \(P_b\,d\mu\) at fixed
\(b,c\), after replacing \(P_c\) and dropping restrictions.
The cost is at most \((1+R/\alpha)^2\tau^2\). The exceptional
angles cost \(O(1/R)\) since the conditional integral of
\(|V_c|^2\) is \(t\), and the exit law given \(b\) is \(P_b\,dm\).
Replacing \(|V_c|^2\) by \(q_c\) costs \(O(\tau)\) in first
mean. On the event of (RSS4), \(q_c(1-q_b)\ge q_c-q_b\),
whose integral there is at least \(\eta\) times the probability
minus \(O(\tau)\), by the same replacement for both indicators
and their respective conditional squared norms \(t,x(b)\).
This proves (RSS4) by taking \(R\) large after the test limit.
The estimates are uniform over stops and levels.

On \(s_c<\alpha s_b\), \(K/H\le2\alpha\). Hence
\[
             \mathbb E\mathbf1_{\{x(b)\le t-\eta\}}k_t(b)=o(1)
\]
uniformly, by (RSS4) and then \(\alpha\downarrow0\).
For each fixed level the path supremum on this restricted
set tends to zero in first mean. Indeed \(k_t,x\) are
continuous and bounded, so stop at the first hit of the
closed bad set for a fixed positive threshold, capped by
exit from an inner disk. Let the inner radius increase
to one for the individual test, using uniformity in the
stop. At \(T\) the restriction is empty. Finally choose a
finite rational grid of mesh less than \(\eta/3\). Replace
any admissible \(t\) by the grid level just below it,
retaining slack \(\eta/2\) and increasing \(k_t\).
This is valid for all sufficiently late tests since
\(x(0)\to0\). The finite maximum times the bound in (RSS3)
is the required majorant.

## 2. What happens on the part of the law already reached

For **any** sequence of bounded algebra functions \(g\)
of norm at most two with \(\|\Im g\|_\infty=o(1)\),
uniformly over first-disk stopping times \(\sigma<T\),
\[
       \mathbb E\int_{\{U\le x(b)\}}
          |g(\zeta,w)-g(b,w)|^2d\mu_\zeta(w)=o(1),
                           \qquad b=B_\sigma .                    \tag{RSS5}
\]
For a deterministic center, \(D=g(z,w)-g(b,w)\) vanishes
on the vertical slice at \(b\). Thus
\(\int D^2 |V_b|^2 d\mu_b=0\) by the wandering moment
identity, since the conditional analytic moments against
\(|V_b|^2\) are obtained by sandwiching the multiplier
symbol between the same constant vectors. In particular
\[
      \int |D|^2 |V_b|^2d\mu_b
                =2\int|\Im D|^2 |V_b|^2 d\mu_b
                \le8 x(b)\|\Im g\|_\infty^2 .
\]
Apply the conditional exit law, then (OSF3) and (CLL2)
to replace \(|V_b|^2\) by the indicator. This proves
(RSS5). The estimate is trivial for terminal stops on
their terminal event. The formula does not put a supremum
over future-dependent times inside the physical integral.

## 3. Proof of (RSS1)

Take \(U^0\) to be the average of \(1-R_t\) on an equal
interior rational grid as in (OSF10), refined sufficiently
slowly to retain the approximation there. By (RSS2), the
terms at \(t\ge x(B_s)+\eta\) cost \(o(1)\) in maximal
first mean. Every other term has real part at most
\(1+o(1)\), and their fraction is at most
\(x(B_s)+\eta+o(1)\). Let \(\eta\downarrow0\).
This and the global distance bound in (OSF10) give the
inclusion of the image in a small neighborhood of the interval.

The reverse inclusion follows from (RSS5) with \(g=U^0\)
and (OSF10). At any stop \(b\), the mean integral over
\(U\le x(b)\) of \(|U-U^0(b,w)|^2\) is \(o(1)\).
If \(\max_w\Re U^0(b,w)\le x(b)-d\) with \(d>0\) fixed,
then for late tests \(x(b)\ge d/2\) and this integral on
that path is at least \(d^3/8\) by conditional uniformity
on the last subinterval of length \(d/2\). The probability
is \(o(1)\), uniformly in the stop. As before use continuity
and first bad stops for the supremum, with the same bound
at exit directly from (OSF10). Also \(U^0(z,0)\) is
analytic with zero constant and uniformly small imaginary
part. Its terminal second norm is \(o(1)\) by the square
identity, hence its maximal second norm is \(o(1)\) by
Doob's inequality. The slice is connected and all imaginary
parts are uniformly small. This supplies the whole interval
and proves (RSS1).

More generally for any disk-algebra map \(h\) of the first
disk into the closed second disk, even moving,
\[
       \mathbb E\sup_{s\le T}|U^0(B_s,h(B_s))|^2
                      \le 8\|\Im U^0\|_\infty^2=o(1).           \tag{RSS6}
\]
The same calculation applies. The supremum over \(h\)
cannot be moved inside the expectation, as (RSS1) shows.
For any \(\nu\in\mathcal P_z\) we also have
\(\int|U^0|^2d\nu\le2\|\Im U^0\|_\infty^2\) from its zero
constant slice. The law (19) itself is not asserted to
belong to \(\mathcal P_z\).
