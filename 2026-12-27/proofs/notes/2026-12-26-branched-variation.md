# Degree-free high-power division near branched graphs

26 December 2026. Extension of the proof of (Q1) in
2026-12-26-graph-variation.md using the matrix theorem [021, Theorem A]
in the dated collection. Inputs (11), (V4), (W1) as in that proof.
The columns in the matrix theorem need not commute with the shift.

## 1. The assertion and its limitation

Let \(F\in\mathcal A^{1\times m}\) be a bidisk algebra row with the
closed bidisk bounds \(\delta\le |F|\le1\). Fix an integer \(D\ge1\).
Take a total of at most \(b\) disk algebra contractions \(q_h,p_l\)
of \(w\), and positive integers \(d_h,e_l\le D\). Set
\[
 \rho(z,w)=\min\left(\{D^{-1}\}
   \cup\{|z^{d_h}-q_h(w)|/d_h\}_h
   \cup\{|1-z^{e_l}p_l(w)|/e_l\}_l\right).
\]
Under the condition \(\rho|\partial_z F|\le A\) on the open bidisk,
there is a column \(T\in\mathcal A^m\) satisfying
\[
               F T=z^D,\qquad\|T\|_\infty\le C(\delta,m,b,A).
                                                                  \tag{B1}
\]
In particular the bound is **independent** of \(D\), the total
number of sheets, and collisions of any of the graphs. This includes
(Q1) for \(D=1\), by using (11) once more with \(n=0,D=1\).

If \(F U+z^D H=1\) with a common bound for \(U,H\), (B1) gives a
uniform exact inverse. For example this applies when
\(F-F(0,w)\in z^D\mathcal A^{1\times m}\), by an ordinary disk inverse.
More generally a uniformly invertible row congruent to \(F\) modulo
\(z^D\) with bounded norm suffices. The remaining low powers cannot
just be omitted for general \(D\). Arbitrary degree-\(D\) polynomials
already meet the derivative hypothesis without any graphs, by Bernstein.

## 2. Scalarization on a graph

Write \(S_d(u)e_j=e_{j+1}\) for \(0\le j<d-1\) and
\(S_d(u)e_{d-1}=u e_0\). For an \(m\)-tuple of \(d\)-square matrices
\(Y=(Y_\alpha)_\alpha\) regarded as a block column, define the scalar
column of polynomials in \(z\) by
\[
       (\mathcal T_d Y)_\alpha(z)
        =\frac1d\sum_{a,c=0}^{d-1} z^{d+a-c}(Y_\alpha)_{ac}.
                                                                  \tag{B2}
\]
It has degree at most \(2d-1\), vanishes at zero and satisfies
\(|\mathcal T_d Y(z)|\le\|Y\|\) for \(|z|\le1\), by testing on
the normalized Fourier vectors on the circle. This is linear over
functions of \(w\) alone. If
\[
        P(S_d(q(w)),w)Y(w)=I_d
\]
then on the graph \(z^d=q(w)\),
\[
                P(z,w)\mathcal T_d Y(z,w)=z^d .                 \tag{B3}
\]
Indeed \((1,z,\ldots,z^{d-1})\) is a left eigenrow of the shift
at those points. Multiply the matrix identity on the left by this
row and on the right by \((z^{d-c}/d)_{c=0}^{d-1}\).
The formula works also at \(z=0\). For algebra data use polynomial
approximation and contractivity of the shift calculus. The power
\(z^d\) on the right side is significant.

## 3. Coherent matrix columns

Use (V4) with scales \(M_i=D2^i\), \(i\ge0\), and smooth rows \(P_i\).
All the estimates there hold for these scales, since they use the
Fourier inversion formula for an arbitrary rescaling. In particular
\(3\delta/4\le |P_i|\le2,\ \deg_z P_i\le C M_i\), and \(F-P_i\)
is divisible by \(z^{\lfloor cM_i\rfloor}\), where \(0<c<1\)
is the flat part of the multiplier. The function \(\rho\) is
1-Lipschitz in \(z\) on the closed disk at fixed \(w\). The argument
of (Q2)–(Q3) yields
\[
 |F-P_i|\le C\min(1,(M_i\rho)^{-1}),\qquad
 |F(z,w)-F(e^{-1/L}z,w)|\le C\min(1,(L\rho)^{-1})               \tag{B4}
\]
on the torus, with the usual bound at zero.

Fix \(h\), abbreviate \(d=d_h,\ q=q_h\), and put
\(A_i(w)=P_i(S_d(q(w)),w)\) and \(A_*(w)=F(S_d(q(w)),w)\).
By [021, Theorem A] choose uniformly bounded matrix right inverses
\(Z_i\) of \(A_i\) and \(Y\) of \(A_*\), in the disk algebra.
To justify the algebra version first use the analytic theorem.
For a constant \(q\) on the unit circle use \(r q\), then locally
uniform limits, using continuity of the algebra data and normal
families at the fixed dimensions. For any of the resulting bounded
analytic solutions, dilate the solution in \(w\) sufficiently close
to the boundary and correct on the right by the inverse of its
pairing. That pairing is uniformly close to the identity for this
individual row and size, by uniform continuity of the matrix row.
All the norm bounds used here can be enlarged by a fixed factor.

Put \(Y_i=Y+Z_i(I-A_iY)\). For \(i\ge1\) one has
\[
          Y_i-Y_{i-1}=q^{k_i} v_i,\qquad
      k_i=\lfloor c M_{i-1}/d\rfloor,\qquad\|v_i\|_\infty\le C .
                                                                  \tag{B5}
\]
Indeed \((F-P_j)/z^{dk_i}\) is uniformly bounded for \(j=i-1,i\).
Evaluate at the contraction using \(S_d(q)^d=qI\) before taking
the difference. Uniform row bounds follow for the functional calculus,
for instance by the unitary diagonalization of \(S_d(u)\) on
\(|u|=1\) and the maximum principle in \(u\).

Use \(K_N\) of Section 3 of the graph note, with \(K_0=1\), and put
\[
 G_i^h=\mathcal T_d Y_0+
          \sum_{j=1}^i K_{k_j}(z^d,q)\mathcal T_d v_j,\qquad
 R_i^h=z^d-P_iG_i^h.
\]
These columns and residuals have degree \(O(M_i)\) in \(z\) and
uniform norm. For the norm repeat the telescoping proof of (Q5),
now with \(u=|z^d-q|\). In the range \(k_j u\le1\) replace \(K_{k_j}\)
by \(q^{k_j}\); the errors cost \(C\sum k_j u\), the main terms
telescope **inside** \(\mathcal T_d\), and the rest cost
\(C\sum(k_j u)^{-1}\). Both sums on their respective ranges are
uniformly bounded, since the positive \(k_j\) grow at least by
doubling. The indices with \(k_j=0\) have zero replacement error.
By (B3), \(R_i^h\) vanishes at every point of the graph.

On the torus with \(u\le1/2\) there is a root \(\zeta^d=q\)
with \(|z-\zeta|\le C u/d\); use
\(\zeta=z\exp(d^{-1}\log(q/z^d))\) with the logarithm near one.
Bernstein on the chord gives
\[
                   |R_i^h|\le C M_i |z^d-q|/d .                 \tag{B6}
\]
For \(u>1/2\) this follows by boundedness since \(M_i\ge d\).
For \(i\ge1\), \(|\Delta G_i^h|\le C\min(1,(M_i\rho)^{-1})\).
Indeed for \(k_i\ge1\) use \(k_i\ge c M_i/(4d)\) and the bound for
\(K_{k_i}\). When \(k_i=0\), \(M_i<2d/c\le2D/c\), so \(M_i\rho\le2/c\).
The positive \(k_i\) also give divisibility of \(\Delta G_i^h\)
by \(z^{\lceil k_i/2\rceil d}\).

## 4. The final power

Let \(d_*=\sum_h d_h,\ R_i=\prod_h R_i^h\) with the empty product
one. Then \(z^{d_*}-R_i=P_i U_i\) for uniformly bounded columns
by the product difference identity. Put
\[
 B_i=\prod_l \big(1-\psi_{\lceil M_i/e_l\rceil}
                              (z^{e_l}p_l(w))\big),\qquad
 S_i=z^D B_i R_i,\qquad S_{-1}=0
\]
where \(\psi_N\) is as in the graph note. It follows that
\[
 a_i=S_i-S_{i-1}\in z^{n_i}\mathcal A,\qquad
 n_i=\max(D,\lfloor c M_i/16\rfloor),\qquad
 |a_i|\le C\min(M_i\rho,(M_i\rho)^{-1}) .                        \tag{B7}
\]
For small \(M_i\rho\), use (B6) at a minimizing first graph or
\(|1-\psi_N(t)|\le2N|1-t|\) at a minimizing second graph.
If the minimum is \(D^{-1}\) then \(M_i\rho\ge1\).
For large \(M_i\rho\), take differences and use (B4), the preceding
bound on \(\Delta G_i^h\), and \(|1-B_i|\le C/(M_i\rho)\).
At \(i=0\) boundedness suffices for the large side.
The prefactor \(z^D\) gives the indicated divisibility when
\(cM_i/16\le D\), including all zero-\(k_i\) cases. At larger
scales the powers in \(\Delta G_i^h,\Delta P_i\) suffice, and
\(B_j-1\) is divisible by \(z^{M_j}\). In particular
\(n_i\asymp_\delta M_i\).

Apply (W1) to (B7) and use (B4) exactly as in (Q7). With one
common \(k\) the total error for any finite sum can be made less
than \(1/8\), with one common column bound. The terminal identity is
\[
  z^{D+d_*}=P_J z^D U_J+\sum_{i=0}^J a_i+
                          z^D(1-B_J)R_J .
\]
The last term is bounded and divisible by \(z^{M_J}\).
Choose \(J\) after \(k\) to make the remaining two errors of
the graph proof less than \(1/8\) each.

For a **power** target a small error alone would not suffice.
Here every error is divisible by \(z^D\). To reach (B1), apply (11)
with \(n=D\) and upper exponent \(2D+d_*\) to get
\[
                z^D=F X+z^{2D+d_*} H,\qquad
                   \|X\|_\infty+\|H\|_\infty\le C(\delta,m,b).
\]
In the preceding approximation of \(z^{D+d_*}\), make the total
absolute error less than \(1/(2(1+\|H\|_\infty))\), by tightening
the three tolerances using its **common** bound. Substitute the
approximation multiplied by \(z^D H\) into this identity. The
result is \(z^D=F T_0+z^D E\) with \(\|E\|_\infty\le1/2\);
divide by \(1-E\). In fact the extra factor \(z^D\) in this final
substitution ensures divisibility even without tracking the powers
in the error terms individually. This proves (B1).
