# Relative changes of the extremal tail across arbitrary moving bands

Unconditional consequence of the power transfer, 26 December 2026. This concerns the case \(s=S_z>1\). The sharp distinction with \(s=1\) matters. Use (11)–(15) of [Moving fibers](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex) and (D3) of [Power chains](2026-12-26-power-chains.md).

Let \(r=1/s,\ d^2=1-r^2\), and take any extremal sequence of unit vectors with \(M_F^*x\to0\) and \(\|M_z^*x\|\to r\). The parent bidisk row has fixed length and lower gap. Work on the singular space \(\mathcal K\) of the Hilbert ultraproduct. It is invariant for all bounded sequences of scalar multiplier adjoints, whose action factors conjugate-linearly through the quotient in (D3). Write \(T=T_1\) and \(T_N\) for the restrictions of the adjoints of \(z,z^{N_j}\). An index \(N\) may be any sequence of positive integers. The adjoint of \(T\) as an operator on \(\mathcal K\) need not be the ambient forward shift. Use the ambient orthogonal projection \(W=I-M_z M_z^*\) when referring to the first slot.

For each moving \(N\) let \(L_N=\ker T_N\), let \(P_N^0\) be the **orthogonal** projection of \(\mathcal K\) onto \(L_N\), and let \(E_N\) be the image of the **algebraic** idempotent \(e_N\) of (D3). We have
\[
 \ker E_N=L_N,\qquad
 \|E_N y\|\le s\|T_N y\|,\qquad
 L_N=L_M,\ E_N=E_M\quad (C^{-1}N\le M\le CN).
 \tag{R1}
\]
Indeed \(E_N T_N=T_N\), and \(E_N\) is a multiplier of norm at most \(s\) times \(T_N\), taking the infimum over the slack in (11). All equalities in this note concerning moving indices are statements in the ultraproduct. The constants \(C\) here and below are arbitrary finite constants, fixed before passage to the limit.

Set
\[
 a_N=\|(I-P_N^0)x\|^2,\qquad q_N=\|T_N x\|^2,\qquad t_N=q_N/r^2.
\]
Both \(a_N\) and \(t_N\) are nonincreasing in \(N\). Then
\[
 \boxed{\quad
 a_N+\|(E_N-I+P_N^0)x\|^2\ \le\ t_N\
                 \le\ \frac{a_N}{r^2+d^2 a_N}.\quad}
 \tag{R2}
\]
The lower bound follows from (R1) and Pythagoras. To prove the upper bound put \(l=P_N^0x,\ a=a_N\). The positive operator \(T^*T-r^2 I\) on \(\mathcal K\) vanishes on \(x\), by extremality, as in (14). Therefore
\[
 \langle Tx,Tl\rangle=r^2(1-a),\quad
 \langle Wx,Wl\rangle=d^2(1-a),\quad \|Wx\|=d .
\]
It follows that \(\|Tl\|^2\le(1-a)-d^2(1-a)^2\). In the ambient space \(Tl\) is orthogonal to the range of the forward shift by \(N-1\), since its adjoint sends \(Tl\) to \(T_Nl=0\). The squared norm of the projection of \(Tx\) onto this range is \(q_N\). Consequently
\[
 r^4(1-a)^2\le(r^2-q_N)(1-a)(r^2+d^2 a).
\]
This gives (R2), including \(a=1\) by \(q_N\le r^2\).

In particular if \(N\le M\le CN\), then
\[
      t_N(1-t_M)\le s^2 t_M(1-t_N),\qquad
          0\le t_N-t_M\le \frac{1-r}{1+r}.
 \tag{R3}
\]
Use the same \(a\) for both indices and maximize \(a/(r^2+d^2a)-a\), attained at \(a=r/(1+r)\). The first inequality says that the odds \(t/(1-t)\) change by a factor at most \(s^2\), with the displayed polynomial form valid also at 0 and 1. Equivalently, for \(b_N=r^2-q_N\),
\[
       b_M\le \frac{b_N}{r^2+d^2 b_N/r^2}
                   \le s^2 b_N,\qquad q_N\le s^2 q_M .
 \tag{R4}
\]
For the original extremal sequences (R3)–(R4) hold with an additive \(o(1)\) uniformly in \(N\le M\le CN\) at each fixed \(C\), with \(t_N=\|(M_z^*)^N x\|^2/r^2\) and \(b_N=\|M_z^* x\|^2-\|(M_z^*)^N x\|^2\). This follows by selecting violating sequences of indices and passing to a free ultraproduct. No relative control of that error near zero is asserted.

## A bound over all disjoint bands

For any finite or countable ordered family of disjoint half-open moving bands \([N_i,M_i)\) with comparable endpoints in each band and \(N_i\le M_i\le N_{i+1}\), the exact limit inequalities yield
\[
 \sum_i (t_{N_i}-t_{M_i})^2
   \le \frac{1-r}{1+r}\sum_i(t_{N_i}-t_{M_i})
   \le\frac{1-r}{1+r}.
 \tag{R5}
\]
For actual tests the limsup bound on the sum of squares also holds for an arbitrary number of disjoint bands per test with one fixed comparability bound \(C\). Use the uniform bound on the largest drop and the telescoping bound on total variation, rather than summing the individual errors. For example the squared Euclidean masses \(\mu_k=\sum_{2^k\le l<2^{k+1}}\|X_l\|^2\) in the Wold model satisfy \(\limsup\sum_{k\ge0}\mu_k^2\le r^4(1-r)/(1+r)\).

The argument permits a transition spread over many scales. To see the limitation of (R2)–(R5) alone, use normalized scalar profiles \(t_N^{(j)}=(1-\log N/j)_+\). Their values agree in the limit on comparable indices. Taking the limiting \(a_N=t_N\) and zero algebraic projection error satisfies the numerical inequalities while the total drop remains one. This example models only the inequalities, with no bidisk realization asserted.

