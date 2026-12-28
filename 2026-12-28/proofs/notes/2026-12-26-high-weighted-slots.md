# Exact division on the high slots of a smoothed angular measure

26 December 2026. Inputs are (11) of the live supplement and ordinary
product Hardy division, for instance Section 2 of
2026-12-26-concentrated-weights.md. The geometry of the direction
measure is arbitrary. The remaining low slots are not handled here.

## 1. Weights and relative polynomial approximation

Let \(\nu\) be any probability on the circle, \(0\le r<1\),
\(\eta=1-r\), and
\[
                 W(u)=\int P_{rv}(u)\,d\nu(v).
\]
The estimates below also hold for a mixture of kernels with individual
radii \(\le r\). All bounds are independent of the number and location
of the centers. There are disk algebra polynomials \(c,b\) of degree
\(\le L=\lceil C_\alpha/\eta\rceil\), for any \(0<\alpha<1/2\), with
\[
            |c|\le2\sqrt W,\qquad |b|\le2/\sqrt W,\qquad
                          |1-bc|\le\alpha                       \tag{Z1}
\]
on the circle.

Here are details to account for the harmonic conjugate. Write
\(u=e^{it}\). One has
\[
  \sqrt{W(e^{i(t+h)})/W(e^{it})}\le 1+|h|/\eta,\qquad
       |(\log W)'|\le C/\eta,\quad |(\log W)''|\le C/\eta^2 .
\]
The first estimate follows separately for each Poisson kernel by
the triangle inequality. For the derivatives differentiate the
denominator to obtain \(|P'|\le C P/\eta,\ |P''|\le C P/\eta^2\)
before integrating. Write \(p=(\log W)/2\), and use the periodic
Hilbert transform with the analytic sign convention. Then
\[
             \|(\widetilde p)'\|_\infty\le C/\eta .
\]
Indeed in the principal value integral for the transform of \(p'\)
subtract \(p'(t)\) for \(|h|\le\eta\) and use the second derivative
bound there. Outside this interval integrate by parts against the
cotangent kernel, using \(p(t+h)-p(t)\). The endpoint terms cost
\(O(1/\eta)\), and the remaining integral is bounded by
\(C\int_\eta^\pi \log(1+h/\eta)h^{-2}dh\le C'/\eta\).
The functions are smooth for each fixed \(r\).

The outer function \(a=\exp(p+i\widetilde p)\) has modulus \(\sqrt W\).
For both \(f=a\) and \(f=1/a\), integration of the derivative and
the ratio bound give
\[
      |f(e^{i(t+h)})-f(e^{it})|
           \le C |f(e^{it})|\,(|h|/\eta)(1+|h|/\eta).
\]
Convolve each with a normalized squared Fejér kernel of degree \(\le L\),
of angular absolute moments of orders one and two \(O(1/L)\) and
\(O(1/L^2)\). These estimates follow from the bound
\(C L(1+L|h|)^{-4}\). Analyticity is preserved. Choose \(C_\alpha\)
to give relative error \(\le\alpha/4\) in each case, proving (Z1).
This argument would not follow merely from an absolute approximation
of \(W\) without accounting for its small values.

## 2. Both coordinate powers

Let \(a_0\ge1\) be any integer and write \(\varphi(z)=z^{a_0}\),
\(u=w\overline{\varphi(z)}\) on the torus. Use \(\mathcal H\)
for the algebra closure with density \(W(u)\) in product Haar measure.
For each fixed \(r\) it has the same elements as product Hardy space.
Suppose \(F\) is a bidisk algebra row with \(\delta\le |F|\le1\)
on the closed bidisk. For any \(n\ge1\) with \(n\eta\ge\kappa>0\)
there are exact solutions for every \(h\in\mathcal H\) to
\[
       F V=w^n h\quad\text{or}\quad F V=\varphi^n h,\qquad
          \|V\|_{\mathcal H^m}\le C_{\delta,m,\kappa}
                                        \|h\|_{\mathcal H}.       \tag{Z2}
\]
The exponent \(a_0\) is arbitrary. There is no loss as \(r\uparrow1\)
other than the indicated condition on \(n\).

Write \(p=w\) or \(p=\varphi\). For \(p=w\) put \(b'=\bar b(u)\),
\(c'=\bar c(u)\); for \(p=\varphi\) use \(b'=b(u), c'=c(u)\).
Both \(p^L b'\) and \(p^L c'\) are bidisk polynomials. This is
where the angular dependence of the weight is used.
Take \(\alpha<1/(2(s+1))\), where \(s=S_z=S_w\). Apply (11)
with tolerance one to obtain
\[
                 p^n=F X+p^{n+2L} H,\qquad
   \|H\|_\infty\le s+1,\qquad \|X\|_\infty\le C_{\delta,m,\kappa}.
\]
For \(p=\varphi\) the two powers of \(z\) are multiplied by \(a_0\);
the ratio entering (11) stays bounded by \(1+2L/n\).
In product Hardy space solve \(F Y=p^L c' h\), at cost
\(\|Y\|_2\le C_{\delta,m}\|h\|_{\mathcal H}\) by (Z1).
The column \(X h+p^n H(p^L b')Y\) is in \(\mathcal H^m\)
with norm at most \(C_{\delta,m,\kappa}\|h\|_{\mathcal H}\).
Its residual relative to \(p^n h\) is \(p^n E h\), where
\[
                  E=p^{2L}H(1-b'c')\in\mathcal A,\qquad
                              \|E\|_\infty<1/2 .
\]
Division of the column by \(1-E\) proves (Z2). The extra \(p^n\)
in the high power secures an exact identity after this division.
For \(p=w\) alone the proof works also with arbitrary inner
\(\varphi\), interpreting the factors as bounded analytic multipliers.

## 3. A full high subspace

Use the Wold slots of \(\varphi\) in the \(z\)-coordinate at fixed
\(u\), as in 2026-12-26-martingale-inverses.md. In slot \(l\) the
allowed angular polynomials have degrees \(0\) through \(l\).
Let \(P_{<k}\) denote the projection on slots below \(k\).
It acts on \(\mathcal H\) as an orthogonal projection since the
angular measure is independent of \(z\).
Then
\[
 \boxed{\quad P_{<4n}h=0\ \Longrightarrow\
       \exists V\in\mathcal H^m,\quad F V=h,\quad
           \|V\|\le C_{\delta,m,\kappa}\|h\|,\qquad n\eta\ge\kappa .
                                                              \quad} \tag{Z3}
\]
To prove this split \(h\) by an angular smooth cutoff at \(n\)
in \(u\), retaining all frequencies up to \(n\), supported up to
\(2n\) on nonnegative frequencies. Its convolution kernel is bounded
by \(C n(1+n|t|)^{-3}\). The norm of angular translation by \(t\)
in \(L^2(W)\) is at most \(1+|t|/\eta\), by the ratio bound in Section 1.
Thus both parts have norm \(\le C_\kappa\|h\|\). In the low angular
part strip \(\varphi^n\), since all remaining slots still have
index at least \(3n\) and angular degree at most \(2n\). In the high
part strip \(w^n=\varphi^n u^n\), reducing both slot index and
angular degree by \(n\), preserving the slot constraint. Both
stripped functions belong to \(\mathcal H\) with unchanged norms on
the torus. Use (Z2) and add the outputs.

In particular, if a bounded candidate column leaves residual \(R\)
with small \(\|P_{<4n}R\|\), one may remove its complementary part
**exactly**, with the stated cost. This conclusion uses no estimate
for the solution of the lower slots and no uniform converse division
at \(n\eta\to0\). All constants in this note are independent of
the graph count, the locations, and the angular probability \(\nu\).
