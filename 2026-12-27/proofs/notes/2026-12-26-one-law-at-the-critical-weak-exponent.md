# One law at the critical weak exponent

26 December 2026. Both tracks. This strengthens the
subcritical single-law result of
[Domination](2026-12-26-domination-by-one-exact-moment-law.md)
and the simultaneous power result of
[Both cutoffs](2026-12-26-simultaneous-domination-at-both-power-cutoffs.md).
It needs only (SDB1), with the same compact uniform algebra
and proper closed ideal. The comparison probability below
is independent of the exponent, set, test and column.

## 1. A simultaneous critical inequality

Let \(0<d<1\), and put
\[
  \beta=(2/\pi)\arcsin d,\quad \alpha=1-\beta,\quad
  A_d=(1+d)/(1-d),\quad K_d=A_d\,2^\beta\,\alpha^{-\alpha}.
\]
If (SDB1) holds for \(\nu\), there exists one probability
\(\sigma\perp I\) such that
\[
   \boxed{\qquad \nu(E)\le K_d\,\sigma(E)^\alpha
                                   \quad(E\text{ Borel}).\qquad} \tag{CWE1}
\]
At \(d=0\) use \(\sigma=\nu\).
Thus the ratio \(f=d\nu/d\sigma\) has weak \(L^{1/\beta}\)
bound \(K_d\), with \(K_d=1+O(d)\) as \(d\downarrow0\).
The exponent is best possible even on the disk as in (DEL3).
The prefactor is not claimed optimal. The graph in Both
cutoffs shows a loss of at least order \(d\) under (SDB1).

For the proof use any \(Z\in1+I,\ \Re Z>0\).
By (SDB2) for \(Z^\alpha\), and the critical sector inequality
from (DEL3),
\[
       \int \Re Z\,|Z|^{-\beta}d\nu\le A_d.
\]
For \(t>0\) apply the same argument to
\(T=Z/(t+Z)\in 1/(t+1)+I\).
On \(\{|Z|\ge t\}\), \(|T|\le1\) and
\(2\Re T-1=(|Z|^2-t^2)/|t+Z|^2\ge0\). Consequently
\[
             \nu(|Z|\ge t)\le 2 A_d (1+t)^{-\alpha}.
                                                                  \tag{CWE2}
\]
Write \(R=2 A_d\). For any Borel \(E\) with \(v=\nu(E)\),
\[
  \int_E |Z|^{-\beta}d\nu\ge
       \int_0^{(v/R)^{\beta/\alpha}}
                       (v-Rs^{\alpha/\beta})\,ds
             =\alpha R^{-\beta/\alpha}v^{1/\alpha}.
                                                                  \tag{CWE3}
\]
This is layer integration using (CWE2). In particular, the
one weight in (CWE3) works simultaneously for all the sets.

For \(h\ge0\) continuous put
\(L(h)=\int_0^\infty\nu(h>s)^{1/\alpha}ds\).
Given finitely many \(h_i\) and \(a_i\ge0\) put
\(h=\sum_i a_i h_i\). For every \(b>C_I(h)\) use (DEL4)
to choose \(Z\in1+I\) with \(b\Re Z>h\).
Apply (CWE3) to each superlevel set of each \(h_i\).
Then
\[
 \alpha R^{-\beta/\alpha}\sum_i a_i L(h_i)
 \le\int h |Z|^{-\beta}d\nu\le b A_d .
\]
Taking the infimum in \(b\) proves
\(K_d^{-1/\alpha}\sum_i a_i L(h_i)\le C_I(h)\).
By finite dimensional separation against an upper orthant,
some exact law meets
\(\int h_i\,d\sigma\ge K_d^{-1/\alpha}L(h_i)\)
simultaneously. Compactness gives one such law for all
nonnegative continuous \(h\). Approximate the indicator of
each compact set from above by functions decreasing to it,
and use inner regularity of \(\nu\) on Borel sets. This
proves (CWE1). It is important here that the majorant was
chosen for the combined test. A supremum over laws for
each separate set would not prove (CWE1).

## 2. Consequences for concentrated laws

The decreasing rearrangement satisfies
\(f^*(s)\le K_d s^{-\beta}\) for \(0<s<1\), by applying
(CWE1) to \(\{f>t\}\). In particular the same \(\sigma\)
satisfies
\[
 \|f\|_p\le K_d(1-p\beta)^{-1/p},
                        \qquad 1\le p<1/\beta .                  \tag{CWE4}
\]
Even if \(p\beta\le r_0\) for any fixed \(r_0<1\) and \(p\)
grows, this is \(1+O_{r_0}(d)\) as \(d\to0\). Moreover
\[
  \|(f-1)_+\|_{L^p(\sigma)}\le C_{r_0}p d
              \quad(1\le p,\ p\beta\le r_0,\ d\le1/2).
                                                                  \tag{CWE5}
\]
Indeed integrate \((K_d e^{\beta u}-1)^p e^{-u}\) on
\(u>0\) and use \(e^{\beta u}-1\le\beta u e^{\beta u}\).
The \(p\)-th root of \(\int_0^\infty u^p e^{-(1-r_0)u}du\)
is at most \(C_{r_0}p\), by extracting the supremum of
\(u^p e^{-(1-r_0)u/2}\). This proves (CWE5).
Since \(\int f\,d\sigma=1\), the total variation norm
of the difference is \(O(d)\) for small \(d\).
Under (SDB1) the negative part need not satisfy (CWE5)
for \(p>1\), by the graph example, since any comparison
law places mass at least \(d/2\) off that graph.

If \((F-E)\nu\perp A^m,\ |E|\le\epsilon\), all columns
simultaneously satisfy
\[
  1\le K_d\int_0^\infty
     \sigma\big(|1-FG|+\epsilon|G|>s\big)^\alpha\,ds.           \tag{CWE6}
\]
Integrate the two terms together against \(\nu\) and use
(CWE1). This version reaches the conjugate endpoint in
the Lorentz norm. In (SDB4) one may also use (CWE4)
instead of \(C_{p,d}\) for the same law at all subcritical
exponents. In particular choose \(p=r_0/\beta\) for small
\(d\). The retained fraction of exact inverse cost is
\(1-O_{r_0}(d)\) in a norm \(L^q\) with \(q=1+O_{r_0}(d)\).

The same result holds at any normalized tilt with (SDB1)
for the tilted ideal. Use (CWE6) there only if the
additional pointwise annihilation at the tilted law holds,
or on substituting tests with the appropriate factor.
Neither a fixed slice nor a uniformly bounded shift follows
from these estimates.
