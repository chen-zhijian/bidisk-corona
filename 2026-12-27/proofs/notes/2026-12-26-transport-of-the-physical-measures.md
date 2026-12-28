# Transport of the physical measures

26 December 2026, endpoint track. Assume \(s=S_z\le1\) for the fixed gap and row length and assume the tests (19) in [Moving fibers](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex). All conclusions about such a sequence are conditional. Write \(dm\) for normalized arc measure, \(\mu=d\mu_\zeta\,dm(\zeta)\), \(d\mu_b=P_b(\zeta)d\mu\). Use the pure Wold model for \(z\) and a regular density as in the proof of (20). In particular \(X\) represents 1, \(\|X(\zeta)\|=1\) a.e. Let \(V_b\) be the physical wandering function representing the **constant** Wold vector \(X(b)\), and \(x_b=\|X(b)\|^2\). Use total variation norm without a factor of one half.

## 1. Error conventions

Choose \(Q_b=FG_b\) as in (P2) of [Physical projections](2026-12-26-physical-projections.md) with \(p=z\), \(\|G_b\|\le K\), \(\|Q_b-1/2\|\le1/2+\varepsilon\), \(Q_b(b,\cdot)=1\). Choose \(\varepsilon\downarrow0\) slowly enough that \(K\rho\to0\) in (19). One can use Borel choices in \(b\) by (P2) and countably many compact subdisks. Put \(q_b=\mathbf1_{\{\Re Q_b\ge1/2\}}\). There is a common \(\tau\to0\), for instance \(C(\sqrt{\varepsilon+K\rho}+\rho)\) with an absolute constant chosen large enough, such that
\[
 \|q_b-V_b\|_{L^2(\mu_b)}\le\tau,\qquad
 \int (1-q_b)|v|^2d\mu_b\le \tau^2\|v\|^2
       \quad(v\in\mathcal W).                                     \tag{TM1}
\]
In integrals \(v\) denotes its wandering function. For the first bound use (P4)–(P5), with the analytic row
\[
       L(\zeta)v=\int(F-E)v\,d\mu_\zeta,\qquad v\in\mathcal W^m .
\]
It is bounded by \(1+\rho\), analytic with zero constant coefficient, by (19) as in the proof of (20). The discrepancy on the boundary from \(X^* A_F\) has norm at most \(\rho\), which suffices for the same proof. For the second bound use \(\int |1-Q_b|^2|v|^2d\mu_b\le 2\varepsilon\|v\|^2\) and \(|1-Q_b|\ge1/2\) where \(q_b=0\). The identity \(\int|v|^2d\mu_b=\|v\|^2\) holds for every center by wandering orthogonality.

In addition,
\[
 D(b)=X(b)^*A_F(b)-L(b),\qquad \sup_b\|D(b)\|\le\tau.             \tag{TM2}
\]
Indeed (P6), or its proof for a contraction row applied to constant columns, bounds the difference from the Poisson average of \(X^*A_F\) by \(C(\sqrt\varepsilon+\sqrt{K\rho}+K\rho)\). The latter average differs from \(L(b)\) by at most \(\rho\). In particular \(\|X(0)\|\le C_\delta\tau\) by the one-variable right inverse of \(F(0,\cdot)\) evaluated on \(A_w(0)\).

## 2. One transition of arbitrary length

Use **any** probability \(K_b(dc)\) on the open disk such that
\[
                   \int P_c\,dK_b(c)=P_b                       \tag{TM3}
\]
as measures on the circle. For example this holds for exit from any relatively compact domain containing \(b\). It is preserved by composition of such kernels. Use the joint probability \(dK_b(c)d\mu_c(\zeta,w)\), whose physical marginal is exactly \(\mu_b\). Hilbert-valued analytic bounded functions have the mean value property for (TM3), by their Poisson formula. Write \(\mathbb E\) for this joint law. For \(u=V_c-V_b\) one has
\[
 \begin{split}
   d&=\mathbb E |u|^2=\int x_c\,dK_b(c)-x_b,\qquad 0\le d\le1-x_b,\\
   \mathbb E q_b(1-q_c)&\le4\tau^2,\qquad
   \|u-(1-q_b)q_c\|_{L^2}\le4\tau,\\
   \mathbb E\big|\,|u|^2-(1-q_b)q_c\,\big|&\le
                     8\tau\sqrt d+16\tau^2.                    \tag{TM4}
 \end{split}
\]
In the first equality, integrate in the physical variables first. The result before averaging over \(c\) is \(\|X(c)-X(b)\|^2\). For the next assertion bound \(q_b\) by \(2|V_b|^2+2|q_b-V_b|^2\), then apply (TM1) at \(c\) to the fixed \(V_b\), and at \(b\) to the error. The remaining bounds follow by the triangle and Cauchy–Schwarz inequalities.

Hence the change from \(|V_b|^2\mu_b\) to \(\int |V_c|^2\mu_c\,dK_b(c)\) is within \(C\tau\) in total variation of the positive measure \(\int |V_c-V_b|^2\mu_c\,dK_b(c)\) of mass \(d\). Indeed replace each \(|V|^2\) by its indicator in first norm and use (TM4). This is a comparison on the **whole torus**, including nonanalytic tests depending on both coordinates. The measure with density \(|V_b|^2\) relative to \(\mu_c\) transports exactly in the mean, simply by (TM3).

There is also an estimate with the parent row. Let \(g\in\mathcal A^m\) and let \(Y\) be its Wold function. Then
\[
 \begin{split}
 \left|\mathbb E\,\overline{u}Fg\right|
   &=\left|\int D(c)Y(c)\,dK_b(c)-D(b)Y(b)\right|\\
   &\le 2\tau\|g\|_{L^2(\mu_b)},\\
 \left|\mathbb E (1-q_b)q_c Fg\right|
   &\le6\tau\|g\|_{L^2(\mu_b)}.                                 \tag{TM5}
 \end{split}
\]
For the equality use the mean of \(A_F Y\) and of \(L Y\), and \(\int\overline{V_c} Fg\,d\mu_c=X(c)^* A_F(c)Y(c)\). Jensen bounds both evaluations of \(Y\) in squared mean by \(\|g\|_{L^2(\mu_b)}^2\). For a bounded test column of supremum norm one, replacing the selector by \(|u|^2\) adds at most the last line of (TM4). The norm on the right in (TM5) uses the whole law at \(b\), which matters for small pieces.

## 3. Compounding the estimates

Start at any \(b_0\) and take \(J\) successive transitions as in (TM3), allowed to depend on the earlier history. At the end draw the physical point with probability \(\mu_{b_J}\). Write \(V_i=V_{b_i}\), \(q_i=q_{b_i}\). Conditional on the history through time \(i\) the physical law is \(\mu_{b_i}\), by backward induction. In particular
\[
  \sum_{i<J}\mathbb E |V_{i+1}-V_i|^2=\mathbb E x_{b_J}-x_{b_0}\le1,
 \quad
  \sum_{i<J}\mathbb E q_i(1-q_{i+1})\le4J\tau^2 .                 \tag{TM6}
\]
Even for growing \(J\), the sum over edges of the last variation errors in (TM4) is at most \(8\tau\sqrt J+16J\tau^2\). The expected number of positive changes after the first positive change is at most the expected number of negative changes. Thus if \(J\tau^2\to0\), all squared differences on the edges together approximate a single first positive change, in the summed first norm (zero if there is no positive change). The number of hyperbolic scales between successive nodes is unrestricted. This does not give the same estimate for partitions with arbitrary numbers of nodes. In particular it does not bound the total increase in (TM6) strictly below one.
