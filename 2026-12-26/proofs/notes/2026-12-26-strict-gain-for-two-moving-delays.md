# Strict gain for two moving delays

26 December 2026. Both tracks. A version of (DG1) in
[Degree-independent gap](2026-12-26-a-degree-independent-gap-after-the-budget-limit.md)
in which both added powers can be **unbounded before** the budget
limit. The target now includes corresponding initial powers.

Let \(A=A(\mathbb D^2)\). Use the entire family of \(m\)-entry
rows with \(\delta\le|F|\le1\) on the closed bidisk and
\(s=S_z\). Under failure, put
\[
       R_*=\begin{cases}
          s^2/\sqrt{1+t_0^2},&s>1,\quad t_0\text{ from (DG11)},\\
          1,&s=1.
          \end{cases}
\]
For any fixed \(C\ge1\) and \(\varepsilon>0\) there is one
finite \(K=K(m,\delta,C,\varepsilon)\) so that for arbitrary
integers
\[
    n,k\ge0,\qquad 1\le D\le C(n+1),\qquad 1\le B\le C(k+1)
\]
there are algebra solutions
\[
 \boxed{\qquad z^n w^k=F G+z^{n+D}w^{k+B} H,\qquad
     \|G\|_\infty\le K,\quad \|H\|_\infty\le R_*+\varepsilon .
       \qquad}                                                  \tag{MDG1}
\]
The case \(s=1\) follows by multiplying the two identities of
(11) in [Moving fibers](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex),
or using the argument below up to the non-strict bound. Under
uniform division take \(H=0\). The new case is \(s>1\).
There is no asserted uniformity as \(C\to\infty\).

## 1. Singular sequences with a preceding power

Write \(a=z^n w^k,\ p=z^D,\ q=w^B\). Work in the analytic
closure of any torus probability. For all varying data and unit
vectors \(y\) with \(\|M_F^*y\|\to0\), we claim
\[
           \|M_a^*y\|^2\le R_*^2\|M_{apq}^*y\|^2+o(1).          \tag{MDG2}
\]
Pass to a subsequence where \(\|M_a^*y\|\) has a limit.
The zero limit is immediate. Otherwise take the singular unit
sequence \(x=M_a^*y/\|M_a^*y\|\).

For **any** prescribed sequence of integers
\(1\le L\le C'(n+1)\) with fixed \(C'<\infty\), there is a
Schur multiplier \(h\in z^L A\) with
\[
                     M_h^* x= r x+o(1),\qquad r=1/s.           \tag{MDG3}
\]
Indeed take \(z^n=FG+z^{n+L}H\) by (11) and set
\(h=z^L H/(s+\eta)\) for slack \(\eta\downarrow0\)
sufficiently slowly. Multiply the identity by \(w^k\)
before applying adjoints to \(y\). The column error divided
by \(\|M_a^*y\|\) tends to zero by the uniform budget for
each fixed slack and the positive limit. The statement in
\(w\) holds for \(L\le C'(k+1)\) by the same argument.
The identities persist on all adjoint translates of \(x\)
by contractions by commutation, with the same errors.

Take \(T=M_p^*, S=M_q^*\) and limits \(\alpha,\beta,\gamma\)
of \(\|Tx\|,\|Sx\|,\|TSx\|\). With \(Q_p=1-M_p T\),
\(Q_q=1-M_q S\), choose \(H=p A_1,\ K=q A_2\) as in
(MDG3). We have \(\alpha,\beta\ge r,\ \gamma\ge
r\max(\alpha,\beta)\). For
\[
   t=(\gamma^2/r^4-1)^{1/2},\quad d=(1-r^2)^{1/2},\quad
   e=Q_p x,\quad u=Q_q x,\quad v=Q_q A_1 x=Q_q A_1 u
\]
the bounds of (DG6) hold, since the projections there only
use (MDG3). In limsup notation,
\[
  \|A_1x-Tx/r\|\le t,\quad
  \|e-(1-rH)x\|,\ \|u-(1-rK)x\|\le rt,\quad
        \|u\|^2-\|v\|^2\le\Delta=r^2t^2+2dt.                   \tag{MDG4}
\]
See also (CL6)–(CL8) in
[Crossing a graph](2026-12-26-strict-loss-bound-for-crossing-a-graph.md),
using \(I=p A,\ J=q A\). No degree bound enters these steps.

## 2. Continuous disk packets with proportional degrees

For \(M\ge B,\ L\ge D\) use the analytic polynomials
\[
  \psi_\eta(w)=M^{-1/2}\sum_{j=0}^{M-1}(\bar\eta w)^j,\qquad
  \chi_\xi(z)=L^{-1/2}\sum_{j=0}^{L-1}(\bar\xi z)^j
\]
with normalized Haar parameters \(\eta,\xi\). Each integral
of the squared modulus is identically one on the torus.
Write \(\|\cdot\|_{\rm arr}\) for the Hilbert norm integrated
in squares over the displayed parameters. We need two packet
estimates with \(M/B,\ L/D\) bounded for each fixed accuracy.

First let \(b_\eta(z)=A_1(z,\eta)\), a disk contraction.
Then
\[
 \left|\langle A_1u,v\rangle-
    \int\langle b_\eta\psi_\eta u,\psi_\eta v\rangle\,dm(\eta)\right|
                        \le \frac{B-1}{M}\|u\|\|v\| .           \tag{MDG5}
\]
Indeed \(P(t)=\langle A_1(z,t w)u,v\rangle\) is a scalar
polynomial of degree at most \(B-1\), since \(v\perp w^B\mathcal H\).
This can be seen by uniform polynomial approximation and
closedness of the finite-degree space. Its circle norm is at
most \(\|u\|\|v\|\). The integral is its Fejér mean at one,
hence the difference is \(P'(1)/M\). Bernstein's polynomial
inequality gives (MDG5). This rotates the **physical** second
argument and does not require \(M_z\) to be constant in the
\(w\)-shift model.

Second, for any \(g\in Q_p\mathcal H\) represent \(g\) by
\(E(z)=\sum_{j<D}e_j z^j\) in the \(z\)-shift model. There
is no unitary component. Define \(f_\xi\) by its Wold function
\(\chi_\xi(z)E(\xi)\). Then
\[
       \|(\chi_\xi g-f_\xi)_\xi\|_{\rm arr}^2
          =\frac2L\sum_{j<D}j\|e_j\|^2\le(2D/L)\|g\|^2 .       \tag{MDG6}
\]
Indeed integrate \(|\chi_\xi(z)|^2\|E(z)-E(\xi)\|^2\)
over two circles. The two diagonal terms give \(2\|g\|^2\)
and the Fejér multiplier on the cross term is \(1-j/L\).
Each profile uses at most one coefficient direction, regardless
of the variable degree.

## 3. The error in the array

Fix \(\epsilon>0\) small. Take \(M=\lceil B/\epsilon\rceil\),
\(L=\lceil 2D/\epsilon\rceil\). Thus the two completing inner
functions \(q'=w^{M-1},p'=z^{L-1}\) have degrees bounded by
a fixed multiple of \(k+1,n+1\) respectively. The bounds
(DG8) and (DG9) become
\[
 \limsup\|(Q_p\psi_\eta x-\psi_\eta e)_\eta\|_{\rm arr}
                         \le(1+r)t,\qquad
 \limsup\|(M_F^*(\chi_\xi\psi_\eta x))_{\xi,\eta}\|_{\rm arr}
                         \le t.                                \tag{MDG7}
\]
For the first choose \(K'\in qq'A\) by (MDG3). The vector
\(g=M_{K'/q'}^*x/r\) satisfies \(M_{q'}^*g=x+o(1)\),
\(\limsup\|g-q'x\|\le t,\ \limsup\|Tg-q'Tx\|\le rt\),
by squaring and using \(\beta,\gamma,\alpha\). The adjoints
of \(q'\bar\psi_\eta\) form a contraction into the integrated
array, since they are analytic compressions and the squared
partition is exact. They take \(q'x,q'Tx\) to the arrays
\(\psi_\eta x,\psi_\eta Tx\). Commutation with \(T\) gives
the first estimate. For the second, multiply two choices of
(MDG3) for \(pp',qq'\) to obtain a Schur \(C_1\in pp'qq'A\)
with \(M_{C_1}^* x=r^2 x+o(1)\). The vector
\(h=M_{C_1/(p'q')}^*x/r^2\) has \(M_{p'q'}^*h=x+o(1)\),
\(\|M_F^*h\|=o(1)\) and \(\limsup\|h-p'q'x\|\le t\).
Apply the contraction of adjoints of
\(p'q'\overline{\chi_\xi\psi_\eta}\) and commute through the row.
All arrays at an individual index are continuous in their
circle parameters. These estimates use the integrated errors,
with no factor for the number of Fourier terms.

For clarity, (MDG5) and \(\langle A_1u,v\rangle=\|v\|^2\)
give
\[
   \limsup\|(\psi_\eta(b_\eta u-v))_\eta\|_{\rm arr}^2
                       \le\Delta+2\epsilon,\qquad
   \limsup\|A_1u-v\|^2\le\Delta .
\]
Use (MDG4) to replace \(u\) by \((1-rK)x\), then
\(|1-rK|\ge1-r\). The array of \(\psi_\eta(A_1-b_\eta)x\)
has limsup norm at most
\((\sqrt{\Delta+2\epsilon}+\sqrt\Delta+2rt)/(1-r)\).
Set \(g_\eta=Q_p\psi_\eta x,\ a_\eta=(1-rp b_\eta)^{-1}\).
Subtracting the approximations for \(e\) and using (MDG7),
\[
    \limsup\|(\psi_\eta x-a_\eta g_\eta)_\eta\|_{\rm arr}
       \le E_\epsilon(t)=\frac{(1+2r)t}{1-r}
           +\frac{r(\sqrt{\Delta+2\epsilon}+\sqrt\Delta+2rt)}
                      {(1-r)^2}.
\]
Apply (MDG6) to each \(g_\eta\), with integrated squared norm
at most one before approximation. This gives rank-one profiles
\(a_\eta f_{\xi,\eta}\) in the \(z\)-shift model with array
distance to \((\chi_\xi\psi_\eta x)_{\xi,\eta}\) at most
\(E_\epsilon(t)+\sqrt\epsilon/(1-r)\) in limsup. Apply (CL2)
of [Crossing a graph](2026-12-26-strict-loss-bound-for-crossing-a-graph.md)
with one-dimensional output separately to every profile.
With its constant \(C_{\rm disk}\), (MDG7) implies
\[
   1\le(1+C_{\rm disk})(E_\epsilon(t)+\sqrt\epsilon/(1-r))
                       +C_{\rm disk} t .
\]
Decrease \(\epsilon\) **after** the sequence limits. The
result is exactly (DG11), so \(t\ge t_0\). Thus
\(\gamma\ge1/R_*\), proving (MDG2) by subsequences.

## 4. Exact algebra identities

Here are details to remove the possible small absolute error
in (MDG2). As in (MDA4) of
[Moving monomial actions](2026-12-26-moving-monomial-actions-and-delayed-slices.md),
for every fixed \(\rho>0\) there is a uniform \(K_\rho\) with
\[
  M_a M_a^*\le K_\rho^2 M_F M_F^*
       + R_*^2 M_{apq} M_{apq}^*+\rho^2 I                      \tag{MDG8}
\]
for all the laws. Otherwise violating unit vectors along
\(K_\rho\to\infty\) would contradict (MDG2). Factor the right
side as \(D_0D_0^*\) with the three scaled blocks.
The vector \(D_0^*(D_0D_0^*)^{-1} M_a 1\) has norm at most
one by (MDG8). Therefore for every probability the integrated
cost \(|G|^2/K_\rho^2+|H|^2/R_*^2+|E|^2/\rho^2\) in
\(a=FG+apqH+E\) has infimum at most one. Approximate the first
two Hilbert blocks by algebra entries, returning the error to
the third. Separation of the convex set of continuous majorants
of these costs from the open set of functions strictly below
\(1+\rho\) gives a single algebra identity of pointwise cost
at most \(1+\rho\), as otherwise a separating positive
probability contradicts the integrated bound.

By (11) in the two variables there is already an identity
\(a=F Y+a^2 L_0\) with \(\|Y\|_\infty+\|L_0\|_\infty\) uniformly
bounded, using the trivial identity with multiplier one for
an initial exponent zero. Multiply the two one-variable
identities and collect terms. Write \(Z=pqH\). Then
\[
       a(1-Z)=F Y(1-Z)+a L_0(FG+E).
\]
Move \(aL_0 E\) to the left and divide by \(1-L_0 E\).
The new coefficient of \(apq\) is \(H/(1-L_0 E)\).
For sufficiently small fixed \(\rho\) this gives the claimed
norm \(R_*+\varepsilon\) and one finite budget. This proves
(MDG1), with no rate in the tolerance asserted.
