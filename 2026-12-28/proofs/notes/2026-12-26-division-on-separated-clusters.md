# A transfer from separated clusters with no analytic labeling assumption

26 December 2026. Working proof. Use [Recovering separated clusters](2026-12-26-recovering-separated-clusters.md),
[Moment cutoffs](2026-12-26-moment-cutoffs-for-high-powers.md),
[Transfer between root scales](2026-12-26-transfer-between-root-scales.md)
and [Scaled tuple approximation](2026-12-26-scaled-tuple-approximation.md).
The upper and lower bounds on a row mean the Euclidean norms
on the **whole closed bidisk** throughout.

## 1. Main implication

For a family satisfying (RR1), let \(0<\alpha\le1\),
\(\alpha\le A_0 D/R\). Then
\[
  \boxed{\quad
    \text{(TR1) for }(\nu,D/T)\quad\Longrightarrow\quad
    \text{(TR1) for }(\nu,\alpha).
       \quad}                                                   \tag{DC1}
\]
In (RR1) one needs the analytic conditional moments of \(\nu\)
itself, with exactly \(D\) equally weighted concentrated
pieces per fiber. Individual cluster centers, component laws
and membership assignments are not required to vary analytically.
The separation required is \(c/R\), and the component moments
are at scale \(T\). The constants may depend on \(c,C_0,\beta,A_0\)
and the fixed parameters of (TR1). They do not depend on
the angular distribution of the centers or on their number.
In particular start with \(R=D,\ \alpha=1\). Under either
terminal bound (TR7) or (TR8) at \(\alpha'=D/T\), this gives
a common budget for approximation at 1, including (3) in
the latter case. One can also use any fixed number of links
of types (DC1) and (TR3) before the terminal bound.

## 2. A Laurent inverse accurate at the centers

For this step let \(f\) be a polynomial in \(w\) of degree
at most \(C_1 T\) with coefficients in the disk algebra
in \(z\), with \(\delta_1\le |f|\le1\). Given any
\(\epsilon>0\), let \(x=T/R\) be sufficiently large in
terms of the fixed parameters and the tolerance. We claim
there is a column \(Q\) with bounded analytic coefficients
of \(z\), having only the powers \(-L_0,\ldots,0\) of \(w\),
such that
\[
 L_0\le C_\epsilon R,\qquad
 \|Q\|_\infty\le C,\qquad
       |1-f(z,\omega_j) Q(z,\omega_j)|\le\epsilon
                      \quad(1\le j\le D)\quad\text{a.e. }z.     \tag{DC2}
\]
Here \(C\) can depend on the fixed parameters including
\(\delta_1\) and row length, and is independent of \(x\).
Take the polynomial of (RR2). Apply the argument for (5)
of [Moving fibers](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex)
at tuple length **one**. This yields
\[
   f(z,\lambda_i)g_i=1,\quad |g_i|\le C,\quad
                  \sum_i g_i\lambda_i^l\in H^\infty_z\quad(l\ge0).
                                                                  \tag{DC3}
\]
The same argument applies to interior roots. To check this,
over regular values of \(z\) take the holomorphic roots on
local sheets. The disk bound on every sheet gives the row
gap and boundedness of all test monomials used in the
exterior product estimate (6) there. Summed traces extend
across branch points by the same local parameter argument,
and bounded radial convergence applies because the roots
converge as an unordered set almost everywhere, with a
nonzero boundary discriminant. Thus (6) holds with counting
measure on all \(L\) roots over Haar, irrespective of their
moduli. The dual extension gives (DC3). No norm factor
depending on \(L\) occurs.

Fix an integer \(k\ge512/\beta\). For integers \(q\ge2\)
write
\[
       \phi(t)=\frac{t^{kR}}{(1+qR(1-t))^2},\qquad
       {\cal Q}(z,v)=\sum_{i=1}^L g_i\,\phi(\lambda_i v).
\]
The Taylor coefficients in \(v\) are analytic in \(z\) by
(DC3). We show that on \(|v|\le1+1/(4qR)\)
\[
       \sum_{i>D}|\phi(\lambda_i v)|\le C_k/q^2,\qquad
       \sum_{i=1}^D|\phi(\lambda_i v)|\le C_{c,k}.              \tag{DC4}
\]
On the outer circle write \(\widehat v=v/|v|\).
The numerator for \(i>D\) is bounded by \(e^{k/(4q)}e^{-ks}\).
The denominator before squaring has modulus at least
\(c_1 qR|1-\rho\lambda_i\widehat v|\) for these indices.
Indeed, writing \(\xi=\lambda_i\widehat v\),
the expression is \(3/4+(qR+1/4)(1-\xi)\), whose summands
have nonnegative real scalar product. Also \(1-|\xi|\ge
1-e^{-1/R}\ge c_2/R\), so
\(|1-\rho\xi|\le C |1-\xi|\).
By (RR2) and \(1-\rho^2|\lambda_i|^2\ge c_3/R\), the
first sum of (DC4) is bounded by
\[
             C_k e^{-ks}(L/R+C)/q^2\le C'_k/q^2 ,
\]
since \(e^{-ks}\le(\log x)^{-2}\).
For \(i\le D\) the arguments are separated by at least
\(c/(2R)\) when \(x\) is large, their moduli are at least
\(1/2\), and the boundary summands are at most
\(C_k(1+qR|\arg(\lambda_i\widehat v)|)^{-2}\).
Summation proves the second bound. Subharmonicity gives
the bounds inside the circle.

At \(v=\bar\omega_j\), the sum for \(i\le D,\ i\ne j\)
is at most \(C_{c,k}/q^2\), by the same separation
estimate at that radius. For the \(j\)-th term
\[
 |\phi(\lambda_j\bar\omega_j)-1|
     \le C(k+q)R|\lambda_j-\omega_j|=o(1),\qquad
 |f(z,\omega_j)-f(z,\lambda_j)|\le C_1 T|\lambda_j-\omega_j|=o(1).
\]
Use the derivative bound for the rational function on
the closed disk and Bernstein's inequality for \(f\).
Choose \(q\) first, then a threshold for \(x\), obtaining
pairing error at most \(\epsilon/2\).
By (DC4), Cauchy's estimate on the unit circle bounds
the derivative in \(v\) by \(C_{c,k} qR\). Positive
convolution in \(v\) with a squared Fejér kernel of degree
\(L_0\le C_\epsilon R\) costs at most \(\epsilon/2\)
uniformly. Substitute \(v=1/w\), proving (DC2). The
degree of the polynomial used to produce the roots can
be arbitrarily large compared with this Laurent order.

## 3. Completing (DC1)

Write \(\lambda\) for the equal mass law of the centers
\(\omega_j\) over the first Haar coordinate, separate from
the auxiliary roots \(\lambda_i\). For nonnegative \(b\)
continuous in \(w\), separation gives
\[
   \int b\,d\lambda \le \frac{C_c}{D}
        \int\sum_{I\text{ in the }R\text{-grid}}\sup_I b(z,w)\,dm(z).
                                                                  \tag{DC5}
\]
Let \(h\) satisfy the hypotheses of (TR1), and use the
cutoffs \(h_n,\mathcal F_n=(F_n,w^n)\) of (TR4), with
\(R\le n\le T\). Normalize this row and target by fixed
constants, so that we may use \(f\) of Section 2 with
\(C_1=2\), and a target \(g\) of supremum norm at most 2
and product energy at most \(C A A_0 D/R\).

As in (ST1), obtain a column \(P\) of degree at most
\(C_\xi n\), residual \(H=g-fP\) with supremum at most
a fixed \(C\), and \(\|H\|_2^2\le C A A_0 \xi^2 D/R\)
in product measure. Take \(Q\) of (DC2), and set
\(J=T_{L_0}(H Q)\), using the two-sided smooth cutoff
equal to one on \([-L_0,L_0]\), zero outside
\([-2L_0,2L_0]\). Then \(P+H Q-J\) is analytic,
of degree \(O_{\epsilon,\xi}(n)\) in \(w\). The residual
is \(H(1-fQ)+fJ\). Its squared norm on \(\lambda\) is
bounded by
\[
          C\epsilon^2+
         C_c\frac{R+L_0}{D}\|J\|_{L^2(dm_2)}^2
             \le C\epsilon^2+C_{\epsilon,c} A A_0 \xi^2.         \tag{DC6}
\]
For the first inequality use (DC5), integration of
the derivative of \(|J|^2\) in \(w\) and Bernstein
in product \(L^2\). The \(L^2\) bound for the cutoff
and (DC2) give the second inequality. Choose \(\epsilon\)
and then \(\xi\). Undoing the fixed normalizations gives
(TR5) for all \(R\le n\le T\) once \(x\) is large
enough, with constants independent of the particular \(n\).

Couple the centers to the components in (RR1). The tail
at scale \(T\) is bounded by \(C_0 B^{-1-\beta}\).
Use the choices preceding (TR6) and in Section 4 of the
transfer lemma, taking \(n=\lfloor c' T\rfloor\) for
a sufficiently small fixed \(c'>0\) after (TR5).
With \(x\) sufficiently large this gives
\[
 h-FU=E+w^n b,\quad \|E\|_{L^2(\nu)}\le\varepsilon/2,\quad
               \|U\|_\infty+\|b\|_\infty\le K_1 .               \tag{DC7}
\]
In fact the transported \(L^2\) error is at most
\(\varepsilon/4+K^2 nB/T+2K\sqrt{C_0 B^{-1-\beta}}\)
with \(K\) the fixed bound in (TR5), by Bernstein.
The multiplier \(b\) is analytic on the closure by the
divisibility argument there.

To divide \(w^n\) use **(HC2)–(HC3)** for the family
\((\nu,D/T)\). Indeed the union of radius \(B/T\) arcs
about the centers contains mass at least \(1-C_0 B^{-1-\beta}\)
and meets at most \(C D (1+B n/T)\) cells on the \(n\)-grid.
As \(n/T\ge c'/2\), this verifies (HC2), first taking \(B\)
large. With a column of error \(\varepsilon/(2K_1)\)
for this high power, multiply by \(b\) and add to \(U\).
This proves (TR1) in (DC1) at the original target.
If \(x\) is below any of the fixed thresholds used, simply
invoke (TR1) at \(D/T\) with a larger fixed energy coefficient
since \(\alpha\le A_0 x D/T\).

The assumption of a fixed power moment in (RR1) concerns
the displacement of each individual component and is stronger
than tightness alone. Arbitrary counts, component masses or
absence of separation are not covered by the argument.
The number of transfers must still be bounded independently
of the data. Neither endpoint assertion follows in general.
