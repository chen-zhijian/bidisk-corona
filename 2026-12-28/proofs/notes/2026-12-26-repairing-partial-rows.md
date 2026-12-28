# Repairing partial rows by a single delayed entry

26 December 2026. Working proof. Strengthens
[the averaging theorem (AV1)–(AV12)](2026-12-26-averaging-frequency-boundaries.md).
The argument uses the parent bidisk gap and requires no gap on
its truncations. Probabilities can be singular.

## 1. Statement

Keep (AV2), (AV3) and the notation \(M_t=z^{U_t}w^{V_t}\).
Replace (AV1) by
\[
  F_t=F_0+\sum_{i=1}^t D_i,\quad F_0\text{ constant},\quad
  \|F_t\|_\infty\le b,\qquad
                  |F|=|F_n|\ge\delta
                         \text{ on the closed bidisk}.           \tag{RP1}
\]
Then the conclusions under (AV3) still hold, with bounds
depending only on the same parameters. In particular uniform
control for all tests gives a uniform algebra inverse.

We shall append one scalar polynomial \(A_t\) to \(F_t\), with
\(A_0=A_n=0\). For these enlarged rows both (AV1) and (AV3)
will hold. This proof uses the square estimate with projections.
No version using just (AV4) in place of (AV3) is assumed.

## 2. Two elementary consequences of the square estimate

Write \(E=H\) or \(H'\) as in (AV3) and \(P_t=P_E(M_t)\).
For every integer \(B\ge1\) and integer \(l\),
\[
 \sum_{\substack{1\le t\le n\\1\le t+l\le n}}
  \|D_{t+l}P_E(M_t^B)x\|_2^2
       \le C_B (1+L+|l|)\|x\|_2^2,\qquad x\in E .              \tag{RP2}
\]
Compare the projections to \(P_{t+l}\) as in (AV11). Both
are above \(P_{\min(t,t+l)}\) and below
\(P_{\max(t,t+l)+C_B'}\), with the identity used beyond \(n\).
The intervening orthogonal differences have multiplicity at
most \(|l|+C_B'+1\).

Let \(g:\mathbb C^m\to\mathbb C^a\) be smooth on a neighborhood
of the closed ball of radius \(b\), with real derivatives, and
fix \(a\). There are trigonometric polynomials \(R_t^g\) with
frequencies in \([-3U_t,3U_t]\times[-3V_t,3V_t]\), uniformly
bounded on the torus, such that pointwise there
\[
 |g(F_t)-R_t^g|
    \le C_g\sum_{i=1}^t \lambda^{-(t-i)} |D_i| .               \tag{RP3}
\]
Indeed write the difference of \(g\) at \(F_i,F_{i-1}\)
as a sum of entries of \(D_i,\bar D_i\) times coefficients
obtained by integrating the real derivative on the segment.
These coefficients have bounded norm and first angular
derivatives bounded by \(C_g U_i,C_g V_i\) by the polynomial
derivative estimate. Approximate each coefficient, before
multiplying by the increment, by convolution with a product
of normalized squared Fejér kernels of orders \(U_t,V_t\).
Such a kernel of order \(M\) has degree \(<2M\) and first
absolute angular moment \(O(1/M)\), by the upper bound
\(C M(1+M|\theta|)^{-4}\). This bound follows from the usual
sine formula and integration on \(|\theta|\le1/M\) for
normalization. The error in each coefficient is at most
\(C_g(U_i/U_t+V_i/V_t)\). Telescope from the constant \(g(F_0)\).
This gives the frequency bound and (RP3). Uniform boundedness
follows from (RP3) and the geometric sum, even if the original
increments have unbounded total variation.

It follows by Minkowski in the square sum and (RP2) that for
each fixed \(B\ge1\)
\[
  \sum_t\|(g(F_t)-R_t^g)P_E(M_t^B)x\|_2^2
                          \le C_{g,B}(1+L)\|x\|_2^2.             \tag{RP4}
\]
The factor \(1+|l|\) in (RP2) is harmless. A constant error
per scale in (RP3) would not suffice.

## 3. Uniform lower bound on the low projected range

By [(11)](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex)
in each variable, for every \(t\) one has
\[
           F G_t+M_t^8 B_t=M_t,\qquad
          \|G_t\|_\infty+\|B_t\|_\infty\le C_0 .                \tag{RP5}
\]
Indeed use the two equations for \(z^{U_t}\) modulo
\(z^{8U_t}\), and \(w^{V_t}\) modulo \(w^{8V_t}\), multiplying
their right sides and absorbing all terms containing \(F\) in
\(FG_t\). The power ratios are fixed and the constant depends
only on \(m,\delta,b\). The equations concern the final row.
Thus
\[
       \|h\|_2\le C_0\|P_E(M_t^8)(Fh)\|_2,\qquad
                              h\in E\ominus M_t^7 E.           \tag{RP6}
\]
In fact \(M_t h\) is orthogonal to \(M_t^8 E\). When projecting
\(G_t^{\mathsf T}(Fh)^{\mathsf T}\) onto that complement, first
project \(Fh\) componentwise since the discarded part stays in
\(M_t^8 E\). This proves the estimate.

Choose a smooth scalar cutoff \(\theta\) on row space equal to
one near zero, supported where \(|f|\le\epsilon\), with
\(0\le\theta\le1\). Fix \(\epsilon<\min(\delta/2,1/(2C_0))\).
The following is the required estimate for the small partial rows:
\[
      \sum_t\|\theta(F_t)P_t x\|_2^2\le C(1+L)\|x\|_2^2 .       \tag{RP7}
\]
To prove it take \(x_t=P_t x\) and
\(h=M_t^3 R_t^\theta x_t\) in (RP6). Indeed \(M_t^3R_t^\theta\)
is analytic of degrees at most \(6U_t,6V_t\), so multiplication
takes \(P_t E\) into \(E\ominus M_t^7 E\) by testing against
\(M_t^7 E\). There is a fixed \(a_0\) such that \(D_j\) is
divisible by \(M_t^8\) for all \(j>t+a_0\), by (AV2). Those
terms of \(Fh\) vanish under the projection. On the other
terms use
\[
 \begin{split}
 \|F_t h\|_2
      &\le \epsilon\|\theta(F_t)x_t\|_2
          +b\|(R_t^\theta-\theta(F_t))x_t\|_2,\\
 \|D_j h\|_2&\le C_\theta\|D_j x_t\|_2\qquad(t< j\le t+a_0),\\
 \|h\|_2&\ge\|\theta(F_t)x_t\|_2-
                 \|(R_t^\theta-\theta(F_t))x_t\|_2 .
 \end{split}
\]
Absorb \(C_0\epsilon\) in (RP6), and sum squares using
(RP4) and (RP2). This proves (RP7). Replacing \(P_t\) in (RP7)
by \(P_E(M_t^B)\) for any fixed integer \(B\) costs just a
new constant, by the same finite overlap of projection differences.

## 4. The correction and the enlarged row

Let \(g(f)=(1-\theta(f))f^*/|f|^2\), with zero value at zero.
For \(1\le t<n\) put
\[
     A_t=M_t^4(1-F_t R_t^g),\qquad A_0=A_n=0 .                 \tag{RP8}
\]
These are analytic polynomials supported in
\([U_t,8U_t]\times[V_t,8V_t]\). They are uniformly bounded,
and on the torus
\[
           |A_t|\le|\theta(F_t)|+ b|g(F_t)-R_t^g|.
\]
Consequently \(\sum_t\|A_t P_E(M_t^B)x\|_2^2\le
C_B(1+L)\|x\|_2^2\) for any fixed \(B\). The same conclusion
with \(A_{t-1}\) in place of \(A_t\) follows by comparing the
projections for \(t-1,t\) using orthogonal increments as above.
Thus the new chain \([F_t,A_t]\) satisfies (AV2)–(AV3) with
upper sizes \(8U_t,8V_t\), lower coefficient \(c/8\), and new
uniform constants.

For the gap, on the closed bidisk \(F-F_t\) is divisible by
\(z^{\lceil c U_t\rceil}w^{\lceil c V_t\rceil}\) and has norm
at most \(2b\). Hence when \(|F_t|<\delta/2\), one has
\(|M_t|\ge(\delta/(4b))^{1/c}=\alpha>0\). The polynomial
\(M_t^4 R_t^g\) has supremum norm bounded by a fixed \(B_0\).
Therefore at all such points
\[
                   |A_t|\ge \alpha^4-B_0|F_t| .               \tag{RP9}
\]
This gives a uniform positive lower bound for \([F_t,A_t]\)
on the whole bidisk. The endpoints already have the gap,
since \(F_0=F(0,0)\). Apply (AV1)–(AV12) with the extra entry,
which is zero at the end. This proves the assertion of Section 1.
There is no lower bound required for any original partial row
except at the two endpoints.
