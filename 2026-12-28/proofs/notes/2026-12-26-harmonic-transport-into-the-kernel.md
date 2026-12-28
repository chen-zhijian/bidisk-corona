# A single harmonic map into the analytic kernel

26 December 2026. Assume failure and \(S_z\le1\), with the
regular relative tests of (MAS1) and notation from
[the kernel model](2026-12-26-a-second-model-in-the-analytic-kernel.md).
The statement is symmetric in the two variables. Use the
first Wold model, and write \(A_h^0,A_h^1\) for a scalar
multiplier on the original and kernel space respectively.
Write \(A_g\) for the original column multiplier as before.

## 1. Uniform estimates on a common operator function

Define an operator from \(\mathcal W\) to \(\mathcal V\)
by weak Poisson extension of the boundary function
\[
       D(\zeta)=\Theta(\zeta)^* A_g(\zeta),\qquad
       D(b)=\mathbb E_b D(\zeta),\qquad \|D\|_\infty\le1+o(1).
\]
Boundary values are understood a.e. Take the analytic
\(B_b\) constructed in (AKM8). Uniformly over all centers
and all unit vectors \(u\in\mathcal W,v\in\mathcal V\),
\[
 \begin{split}
  \mathbb E_b\|(D-B_b)u\|^2+
      \mathbb E_b\|(D-B_b)^*v\|^2 &=o(1),\\
       \|D(b)-B_b(b)\|&=o(1).                                  \tag{HKT1}
 \end{split}
\]
In particular there is one **harmonic** map such that
uniformly throughout the disk
\[
 \begin{split}
 \|\Theta(b)D(b)-A_g(b)\|&=o(1),\\
 \sup_{\|h\|_\infty\le1,\ h\in A}
       \|A_h^1(b) D(b)-D(b) A_h^0(b)\|&=o(1),\\
 \|D(b)X(b)-H(b)^*\|+\|D(b)^*H(b)^*-X(b)\|&=o(1).             \tag{HKT2}
 \end{split}
\]
For another center \(a\), there is also a uniform
operator estimate
\[
         \sup_{a,b}\|B_a(b)-D(b) A_{Q_a}^0(b)\|=o(1).           \tag{HKT3}
\]
All estimates in (HKT2) for fixed algebra coefficients
and (HKT3) with fixed \(a\) extend to a.e. exits, by
radial limits. Continuous separable families can use a
common set of full measure.

### Proof

On the boundary the isometric multiplier gives
\[
       D-B_b=\Theta^*\big(A_g A_{1-Q_b}^0+\lambda A_{G_b}\big).
\]
The second summand is uniformly small. On a wandering
constant \(u\),
\[
 \mathbb E_b\|A_{1-Q_b}^0 u\|^2
     =\int |1-Q_b|^2 |u|^2d\mu_b
       \le \big((1+o(1))^2-1\big)\|u\|^2
\]
because \(A_{Q_b}^0(b)=I\). The same bound holds for
\(v\) in the kernel, where \(A_{Q_b}^1(b)=I\) by
divisibility. For the adjoint of the first summand use
the commutation of \(1-Q_b\) with the column \(g\), and
the estimate
\[
      \mathbb E_b\|(A_{1-Q_b}^0\otimes I_m)^*\Theta v\|^2
               \le\int |1-Q_b|^2|v|^2d\mu_b .
\]
For this inequality the adjoint is the fiber compression
of the conjugate scalar multiplier. More explicitly,
on the circle test against a countable dense set of
constant vectors of \(\mathcal W^m\), apply conditional
Cauchy–Schwarz, then take the supremum. The conditional
squared norm of such a constant is its fixed squared
norm. (HKT1) follows, using Poisson averaging for its
last line. In the first estimate one may also insert a
contractive multiplier \(A_h^0\) on the right of \(D-B_b\)
or \(A_h^1\) on the left, or both. Commute the scalar
factor in the column estimate and use the same physical
compression in the row estimate, with the adjoint of a
left multiplier acting first. On the kernel fiber this
last assertion uses invariance under \(A_{1-Q_b}^0\otimes I_m\):
for input \(A_h^{1*}v\) one may keep the kernel projection
in the estimate, or use the argument below.

For clarity, in that last case write \(P=\Theta\Theta^*\)
on the ambient column fiber. We have
\(\|(I-P)A_g\|\le C_\delta\lambda\) a.e. Indeed at each
exit use a disk inverse \(p\) of the frozen row. The
multiplier \((Fp)I-pF\) maps to the kernel and at this
exit \(A_{Fp}=I\). This argument holds simultaneously by
using a countable dense family of disk columns and taking
limits. Thus \(A_g\) can be replaced by \(P A_g=\Theta D\)
up to this uniform error. Now \(\Theta^*(A_{1-Q_b}^0\otimes I_m)
 P A_g=A_{1-Q_b}^1 D\). Its adjoint after the left multiplier
is \(D^*(A_{(1-Q_b)h}^1)^*\), bounded in squared mean by
the same kernel estimate by conditional compression there.
The right multiplier is harmless for the adjoint estimate.

The first two lines of (HKT2) follow by (HKT1) and the
corresponding statements for \(B_b(b)\), since
\(\Theta B_b=A_g A_{Q_b}^0-\lambda A_{G_b}\), and \(k_b\)
is an analytic column into the kernel. The remaining
line is (AKM8). For (HKT3), multiply the difference
on the left by \(\Theta(b)\) and use the first line
of (HKT2), the formula for \(\Theta B_a\), and the
uniform pointwise lower bound for \(\Theta(b)\) proved
in (AKM7). This proof does not supply an analytic
inverse of \(\Theta\).

## 2. Transport to later points

For any deterministic starting center \(a\), let the
planar Brownian motion start at \(a\) and include its
exit. Then, uniformly in \(a\),
\[
 \begin{split}
 \mathbb E_a\sup_{s\le T}
  \big(&\|D(B_s)X(a)-H(a)^*\|^2\\
       &+\|D(B_s)^* H(a)^*-X(a)\|^2\big)=o(1).                 \tag{HKT4}
 \end{split}
\]
For the first term, \(D(\cdot)X(a)\) is a bounded
Hilbert-valued harmonic function. Its terminal second
moment is at most \((1+o(1))\|X(a)\|^2\), and its
initial squared norm is \(\|H(a)\|^2+o(1)=\|X(a)\|^2+o(1)\).
Apply the variance identity and Doob's inequality.
The proof for the adjoint is identical. The strong Markov
property permits an arbitrary earlier stop.

Consequently for \(b_j\) the grid hits of (OLP2), with
\(b_0=0\) and \(b_k=\zeta\), let
\(D_j=D(b_j),\ \Delta_j X=X(b_j)-X(b_{j-1})\) and
\(\Delta_j H=H(b_j)-H(b_{j-1})\). For every fixed \(k\),
\[
 \mathbb E\sum_{j=1}^k
   \big(\|D_j\Delta_j X-(\Delta_j H)^*\|^2+
    \|D_j^*(\Delta_j H)^*-\Delta_j X\|^2\big)=o_k(1).          \tag{HKT5}
\]
This follows by subtracting (HKT4) from (HKT2) at the
later hit. In particular the two squared increment norms
agree up to \(o_k(1)\) in first mean. They equal \(1/k+o_k(1)\)
in that mean, by (OSF6) and conditional uniformity, since
the squared physical norm of a difference of wandering
constants given the exit is exactly the squared norm in
the wandering space. The final vector \(X(\zeta)\)
corresponds on that fiber to the function 1.

## 3. Cost of using analytic choices on the transitions

For any \(C<\infty\) choose analytic operator functions
\(P_j:\mathbb D\to\mathcal L(\mathcal W,\mathcal V)\)
of norm at most \(C\) using only the history through
\(b_{j-1}\), with measurable evaluations and boundary
values. Put \(L_j=P_j(b_j)\). Then
\[
 \mathbb E\sum_j\|(D_j-L_j)\Delta_j X\|^2
      =1+\mathbb E\sum_j\|L_j\Delta_j X\|^2+o_k(1).             \tag{HKT6}
\]
Moreover in the iterated limit, first in tests and then
\(k\to\infty\), the expected maximum over **all**
subintervals of the absolute difference
\[
    \sum_{i<j\le l}\left(\|(D_j-L_j)\Delta_j X\|^2-
                  \|L_j\Delta_j X\|^2\right)-(l-i)/k           \tag{HKT7}
\]
tends to zero. In fact (HKT5) gives the replacement of
\(D_j\Delta_j X\) by \((\Delta_j H)^*\), with vanishing
cost at each fixed grid. The cross terms
\(\Delta_j H\,L_j\,\Delta_j X\) form martingale differences
by the analytic mean identity conditional on the earlier
history. Their total sum of second moments is at most
\(C^2/k+o_k(1)\), using the squared increment estimates
and the uniform bounds on \(X,H\). Doob's inequality
applied to their partial sums proves (HKT7).

For example choosing the earlier lift \(B_{b_{j-1}}\)
gives a definite error in (HKT6) even though it is
uniformly accurate at the earlier center in operator norm.
The harmonic map works at every center, yet the replacement
of this map by a bounded predictable analytic one on the
new increments is obstructed. The estimates on fixed
vectors in (HKT1) are not estimates in the mean of the
operator norm.
