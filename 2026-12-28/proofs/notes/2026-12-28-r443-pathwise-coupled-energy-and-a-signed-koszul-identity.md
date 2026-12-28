# R443. Pathwise coupled energy and a signed Koszul identity

28 December 2026. Endpoint. Conditional deductions at \(S_z\le1\) from a hypothetical failing sequence. These estimates concern the Wold model, in contrast to [R442](2026-12-28-r442-large-forward-energy-in-the-harmonic-metric.md).

## 1. The two necessary inequalities

Use [P01 (19)–(20)](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex) with regular probabilities of first marginal Haar. Retain the given \(m,\delta\), the error row \(E_0\) of conditional second norm at most \(\rho\downarrow0\), the Wold vector \(X\) of \(1\), and the Wold symbol \(A=A_F\). Put \(x=\|X\|^2\). Take \(C=1/c\) a uniform disk-algebra inverse bound at these parameters, so \(AA^*\ge c^2 I\) everywhere. In (PC1) one may use any valid pointwise gap \(c\) from [R002 (P15)](2026-12-26-physical-projections.md). Use its exact discrepancy
\[
             D=X^* A-P[X^* A]
\]
where \(P\) takes harmonic extension of the boundary values, and \(\sup\|D\|=o(1)\).

Take planar Brownian motion \(b_t\) from zero up to disk exit \(T\), with generator \(\partial\bar\partial\), and evaluate disk integrands at \(b_t\). Thus expected occupation from zero is \(\ell\,dA_0\), with \(\ell=\log(1/|b|^2)\) and normalized area. For any path interval \(I=[s,t]\), \(t<T\), write
\[
 R_I=\int_I\|X'\|^2 du,\qquad
 H_I=\int_I\|A'D^*\|^2 du,\qquad
 N_I=\int_I\|A'\|_{\rm op}^2 du .
\]
Then \(R_{[0,T)}\to1\) in second mean and
\[
 \boxed{\quad
    \sup_I \left(\tfrac{c^4}{4} R_I-H_I\right)_+
          \ \longrightarrow 0\quad\text{in probability}.
       \quad}                                                   \tag{PC1}
\]
The supremum includes intervals chosen with knowledge of the whole path. In particular the lower bound in (P15) is required even after omission of any sequence of path sets of probability tending to zero. An upper bound strictly below \(c^4/4\) for the full \(H\) on a fixed positive fraction of paths would suffice to give a contradiction.

There is also a lower bound on the operator derivative which uses the **whole-row error** quantitatively. Set
\[
 Y=A^*(AA^*)^{-1},\quad K=I-YA,\quad v=Y X,\qquad
 L(\zeta)u=\int (F-E_0)(\zeta,w)\,\widetilde u(\zeta,w)\,d\mu_\zeta(w)
 \quad(u\in W^m).
\]
Here the tilde is the physical realization of a constant wandering vector. The row \(L\) extends analytically with \(L(0)=0\) by (19), by density for wandering vectors. It need not equal the analytic part used in R002. Write
\[
 U=\rho^{-1}L K,\qquad
 B_I=\int_I\|\bar\partial U\|^2du,\qquad
 C_I=\int_I\|\bar\partial v\|^2du .
\]
For every \(\eta>0\) there exists a finite \(M_\eta\) depending only on the class and \(\eta\), such that on a tail, with probability at least \(1-\eta\), simultaneously for all intervals,
\[
 \boxed{\quad
 R_I\le\eta+(2+\eta)\rho
                \sqrt{(M_\eta+B_I)(M_\eta+C_I)} .
 \quad}                                                        \tag{PC2}
\]
In particular
\[
 \sup_I\big(R_I-\rho(B_I+C_I)\big)_+\to0,\qquad
 \sup_I\big(\tfrac{c^4}{2}R_I-\rho N_I\big)_+\to0                \tag{PC3}
\]
in probability. These do not assert that both factors in (PC2) must be large separately.

## 2. Path conventions and (PC1)

Here \(\|X\|\le1\), \(x(0)=o(1)\), and \(x(b_t)\to1\) at exit a.s. for each fixed test. Indeed \(X\) is the Poisson extension of a boundary unit vector field and hence along the Brownian motion is its conditional expectation, converging to the value at the exit point by martingale convergence. By Itô,
\[
        x(b_t)=x(0)+R_{[0,t]}+M_t^x .
\]
The expected terminal quadratic variation of the martingale is \(2\int\ell|X^*X'|^2dA_0=o(1)\) by [R040 (NE1)](2026-12-26-normalized-energy.md), taking the identity observation, or by R039 with \(X\) itself as the analytic direction. Thus \(\sup_{t<T}|x(b_t)-R_{[0,t]}|\to0\) in second mean, including the asserted terminal result.

We use the following elementary martingale bound. Starting at a stopping time, if a real continuous local martingale increment \(M\) has quadratic variation at most \(a G\) for an increasing clock \(G\) starting from zero, then
\[
       \Pr\{\exists t:\ |M_t|>dG_t+q\}
                     \le 2\exp(-2dq/a)\qquad(d,q>0).
\]
Apply the exponential supermartingale with parameters \(\pm2d/a\). The zero-variation case is immediate. All uses can first be stopped on compact subdisks with bounded clocks, then exhausted. At a starting time equal to exit use zero increments.

In R002 notation \(h=P_+(A^*X)\) satisfies \(\|h\|_2\le\rho\). Indeed test the adjoint against analytic columns in (19). Thus \(\int_0^T\|h'\|^2du=o_{\mathbb P}(1)\) by the scalar Green formula summed over coordinates. Now
\[
 \bar\partial D=X'^* A-h'^*,\qquad
 \partial\bar\partial D=X'^* A',\qquad
 G_I=\int_I(\|\partial D\|^2+\|\bar\partial D\|^2)du .
\]
For a stopping start \(s\) and all subsequent ends, Itô applied to \(\|D\|^2\) gives increment
\[
 G_I+2\Re\int_I X'^* A'D^*du + M_I,\qquad
            [M]_I\le 4\sup\|D\|^2 G_I .
\]
For each fixed \(d>0\), \(|M_I|\le d(G_I+1)\) except on a set of probability tending to zero, simultaneously in the end. On the same intervals
\[
 (1-d)G_I\le d+o(1)+2\sqrt{R_I H_I},\qquad
 \sqrt{G_I}\ge c\sqrt{R_I}-
                      \left(\int_0^T\|h'\|^2du\right)^{1/2}.
\]
For \(R_I\) bounded below by a fixed positive number, combine, use \(R_{[0,T)}\le2\) with high probability, and let \(d\downarrow0\). Smaller \(R_I\) give at most the corresponding small additive error. For arbitrary starts take the first hit of each level of a fixed mesh in \([0,2]\) by \(R_{[0,t]}\), using exit for absent levels. Unless the interval gain is at most the mesh, it contains a subinterval with the same end starting at such a hit and losing at most the mesh in \(R\). All other clocks here are increasing. Use the finite union bound before decreasing the mesh. This proves (PC1), with no interchange between a sequence limit and an uncontrolled boundary integral.

## 3. The signed identity

By conditional Cauchy–Schwarz, \(\|L-X^* A\|\le\rho\) on the boundary, using the fiber isometries of the wandering space. In the disk \(\|L-X^* A\|\le \rho+\sup\|D\|=o(1)\). There is a stronger bound for the part in the kernel:
\[
        \|U\|\le C,\qquad \|v\|\le C,\qquad
             f=L v=x+o(1) \quad\text{uniformly}.                \tag{PC4}
\]
Indeed let \(J\) be the Wold multiplication by contraction with \(F\) on the second exterior power, \(J(e_i\wedge e_j)=F_i e_j-F_j e_i\). Its norm is at most one and \(A J=0\). Thus the analytic row \(LJ\) has supremum norm at most \(\rho\). At each interior \(b\), a disk inverse \(g\) of \(F(b,\cdot)\) gives a preimage \(g\wedge y\) of every \(y\in\ker A(b)\) at cost \(C\), evaluating the multiplication symbols at \(b\). This uses commutation and the contractive matrix calculus for the physical multipliers, including the exterior matrix. It proves \(\|L K\|\le C\rho\), with no differentiability needed of the choice \(g\). We may assume \(\rho>0\) since exact zero contradicts an individual algebra inverse.

The identities
\[
 \begin{aligned}
 \bar\partial v&=K A'^*(AA^*)^{-1}X,&
 \partial v&=Y(X'-A'v),\\
 \bar\partial U&=-U A'^*Y^*,&
 \partial U&=\rho^{-1}(L'-L Y A')K
 \end{aligned}
\]
follow by differentiation. In particular \(U\partial v=0\), and
\[
 \boxed{\quad
 \partial\bar\partial f
       =\rho(\partial U\,\bar\partial v-
                     \bar\partial U\,\partial v).
 \quad}                                                        \tag{PC5}
\]
Use \(\bar\partial f=\rho U\bar\partial v\), then differentiate \(U\partial v=0\). Also
\[
 \partial\bar\partial\|w\|^2
                 =\|\partial w\|^2-\|\bar\partial w\|^2,
                        \qquad w=U,\ v .                         \tag{PC6}
\]
For \(v\), \(v^*\bar\partial v=0\) since \(\bar\partial v\) takes values in \(\ker A\). For the row \(U\), \((\bar\partial U)U^*=0\) since \(Y^*U^*=0\). Differentiate these identities by \(\partial\) to get the mixed terms of the norm formula. This verifies the matching signs independently of (PC5).

## 4. Proof of (PC2)–(PC3)

Write \(B_I^+,C_I^+\) for the clocks with \(\partial\) in place of \(\bar\partial\), and
\[
         Z_I=\rho(\sqrt{B_I^+ C_I}+\sqrt{B_I C_I^+}).
\]
From a stopping start \(s\), stop as soon as \(Z_{[s,t]}=2\), or at exit. Up to this stop, the drift of \(\Re f-x\) has total variation at most \(2+R_{[0,T)}\) by (PC5) and Cauchy–Schwarz. The process has uniformly vanishing supremum by (PC4). Itô on its square therefore bounds the expected quadratic variation of its martingale part by \(o(1)(1+\mathbb E R_{[0,T)})=o(1)\), using compact localizations first. Doob's inequality gives
\[
               R_I\le Z_I+o_{\mathbb P}(1)
\]
simultaneously up to that stop. Afterwards it holds with high probability by monotonicity of \(Z\) and \(R_{[0,T)}\to1\).

For either bounded field \(w\) of (PC6), with clocks \(Q^+,Q\) of its two derivatives, the quadratic variation in the squared norm formula is at most \(4C^2(Q^++Q)\). The preceding exponential bound and (PC6) yield, from the same start and simultaneously in the end,
\[
        (1-d)Q^+\le(1+d)Q+C^2+q
\]
except with probability at most \(2\exp(-dq/(2C^2))\). Choose \(d>0\) with \(2\sqrt{(1+d)/(1-d)}\le2+\eta\), use a fixed \(R\) mesh finer than \(\eta/3\), and then choose \(q\) so both bounds over the mesh fail with total probability below \(\eta/2\). On a tail the preceding small errors and the bad event for total \(R\) cost less than the remaining probability. Taking \(M_\eta\ge(C^2+q)/(1-d)\) proves (PC2) by the subinterval argument. Arithmetic-geometric mean and \(\rho M_\eta\to0\) at fixed \(\eta\) give the first part of (PC3), since total \(R\le2\) with high probability. The formulas of §3 give \(B_I,C_I\le C^4 N_I\), proving the second.

## 5. What remains

The pathwise conclusions strengthen an expectation obstruction. For example, bounded \(N\) on a nonvanishing fraction of paths contradicts (PC3), and even \(N=o(1/\rho)\) there suffices. Neither follows from a bound on the derivative times a fixed analytic input. In the scalar padding of R268 the conditional error for the constant entry stays bounded below. It cannot test the small factor in (PC2). For fixed multiplicity \(d_0\) the elementary Hilbert–Schmidt Green bound \(\mathbb E N\le d_0\) on a row contraction recovers impossibility and in fact requires \(\rho d_0\ge c^4/2-o(1)\) if finite multiplicities vary and all hypotheses hold. The actual regular Wold space need not have finite multiplicity. A next test is to bound the two directional clocks in (PC2) on a set of paths, allowing arbitrary operator derivative in directions orthogonal to the two selected inputs. No such bound is proved here.
