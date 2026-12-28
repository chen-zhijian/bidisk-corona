# R277. Large ratios along fractional orbits

27 December 2026, endpoint. Working proof. For a single target, the part of a forward orbit with substantial relative projection onto a low singular space has exponentially small fractional weight. The analogous adjoint statement concerns a small Rayleigh quotient. We prove a common estimate and iterate it over the two coordinates. It does not bound the ratio at the initial vector alone.

## 1. Setting and assertions

Fix \(m\ge1,\ 0<\delta<1\). Take \(F\in A(\mathbb D^2)^{1\times m}\) with \(\delta\le |F|\le1\) throughout the **closed bidisk**, using Euclidean norms. On a nonzero finite-dimensional Hilbert space \(X\) let \(S_1,S_2\) be commuting contractions and put
\[
 R=F(S_1,S_2),\qquad A=RR^*,\qquad
 P_h=\mathbf1_{[0,h^2]}(A).
\]
We use the contractive matrix calculus of [R270 §3](2026-12-27-r270-a-trace-bound-for-relative-spectral-intervals.md). An individual algebra inverse gives \(A>0\), and \(A\le I\). For \(y\in X\) write
\[
 \nu(y)=\|A^{-1/2}y\|=\min_{R g=y}\|g\|.
\]
In fact the minimizing vector is \(R^*A^{-1}y\), orthogonal to \(\ker R\).

Choose \(P=p(S_1,S_2)\), where \(p\) is a coordinate, or a product of the two coordinates. Independent disk automorphisms may be applied to the coordinates before this choice. Require the spectral radius of \(P\) to be less than one. This includes strict contractions in the indicated coordinates and also the nilpotent coordinate shifts in [R266](2026-12-27-r266-amplifying-the-wandering-spectral-test.md). For \(x\ne0\) use either of the following pairs of nonnegative sequences.
\[
\begin{array}{c|c|c|c}
 & y_i & u_i & v_i\\ \hline
 \text{forward}&P^i x&\nu(y_i)&\|y_i\|\\
 \text{adjoint}&P^{*i}x&\|y_i\|&\|R^*y_i\|
\end{array}
\]
Both entries vanish together. On the other indices let \(r_i=u_i/v_i\), and set \(r_i=0\) when both vanish. For \(0<\alpha\le1\) let
\[
 c_i=c_i^{(\alpha)}=[t^i](1-t)^{-\alpha},\qquad
 B_T=\{i:r_i\ge T\},\qquad
 U(E)=\sum_{i\in E}c_i u_i^2,\quad V(E)=\sum_{i\in E}c_i v_i^2.
\]
Write \(U,V\) for the corresponding sums over all indices. They are finite and positive since \(P^i\) decays geometrically up to a constant depending on the fixed matrix. The estimates below are independent of that constant.

Use any available exponent \(\gamma>0\) in [R276 (QT4)](2026-12-27-r276-quantitative-cuts-and-stretched-exponential-traces.md). Unconditionally some \(0<\gamma<1\) works. Under \(S_z(m,\delta)\le1\) one can take **any fixed** \(\gamma>0\), with constants depending on that choice. There are constants \(c,C>0\) depending only on \(m,\delta\) and the chosen power estimate such that, simultaneously for all the data above and every \(T>0\),
\[
 \boxed{\quad
 \frac{U(B_T)}{U}+\frac{V(B_T)}{V}
       \le C\exp(-c\alpha T^{1/\gamma}),\qquad
 U\le C\alpha^{-2\gamma}V .
 \quad}                                                       \tag{OTL1}
\]
In particular the forward sequence satisfies, for \(h>0,\ 0<\tau\le1\),
\[
 \frac{\displaystyle\sum_{\|P_h P^i x\|\ge\tau\|P^i x\|}
                     c_i\|P^i x\|^2}
      {\displaystyle\sum_i c_i\|P^i x\|^2}
 \le C\exp[-c\alpha(\tau/h)^{1/\gamma}] .                     \tag{OTL2}
\]
Indeed \(\|P_h y\|\le h\nu(y)\) by spectral resolution. For the adjoint sequence,
\[
 \frac{\displaystyle\sum_{\|R^*P^{*i}x\|\le h\|P^{*i}x\|}
                       c_i\|P^{*i}x\|^2}
      {\displaystyle\sum_i c_i\|P^{*i}x\|^2}
 \le C\exp[-c\alpha h^{-1/\gamma}] .                          \tag{OTL3}
\]
This uses \(U(B_{1/h})\). A large relative projection by itself does not imply the small Rayleigh quotient used in (OTL3).

## 2. Restarting the power estimate

The input for integers \(D>n\ge0\) is
\[
 p^n=FG+p^D b,\qquad
 \|b\|_\infty\le M,\qquad
 \|G\|_\infty\le C_0(1+\log(1+D/(n+1)))^\gamma,\quad M\ge1.    \tag{OTL4}
\]
For a coordinate this is [P01 (11)](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex) with fixed slack, or [Fractional kernels (19)](../../output/pdf/fractional-kernels-and-hyperbolic-disk-images.tex) at the identity disk map. The passage to algebra coefficients is described in [the power transfer proof §1](2026-12-24-power-transfer.md) and R276 §1. For the conditional exponent use P01 Proposition 4. Swapping coordinates leaves the class of parents unchanged, so the same hypothesis on the class works for the second coordinate. For automorphisms first compose the parent with their inverses and pull the resulting identities back. All norms and the closed-bidisk gap are preserved. For \(p=p_1p_2\) use the two identities \(p_j^n=FG_j+p_j^D b_j\) to obtain
\[
 p^n=F(G_1p_2^n+p_1^D b_1G_2)+p^D b_1b_2 .
\]
The coefficient bounds have the same form upon increasing \(C_0,M\) by fixed factors. In particular (OTL4) includes \(n=0\) in every case.

For a scalar algebra multiplier \(B=b(S_1,S_2)\) one has
\[
 \nu(By)\le\|B\|\,\nu(y).
\]
Indeed if \(Rg=y\), then \(R B^{\oplus m}g=By\). This proves the forward monotonicity of \(u_i\) by taking \(B=P\). In the adjoint case \(R^*P^*=(P^*)^{\oplus m}R^*\) proves the monotonicity of \(v_i\). The other entries decrease by contractivity.

Fix \(0\le b_0\le t\) and an integer \(L\ge2\). Take \(n=t-b_0,\ D=L(n+1)\) in (OTL4). In the forward case apply the identity at the pair to \(y_{b_0}\) and take the norm \(\nu\). The term through \(R\) has preimage \(G(S_1,S_2)y_{b_0}\), while the remaining term is \(B y_{b_0+D}\). In the adjoint case apply the adjoint identity to \(y_{b_0}\) and use the ordinary norm. Both estimates give
\[
 u_t\le C_0(1+\log(1+L))^\gamma v_{b_0}
                  +M u_{b_0+L(t-b_0+1)} .                     \tag{OTL5}
\]
The freedom to choose \(b_0\) separately at each level is important.

## 3. Fractional weights on shifted intervals

For integers \(J\ge1\),
\[
 W_J=\sum_{0\le i<J}c_i=\prod_{k=1}^{J-1}(1+\alpha/k)
                     \asymp J^\alpha
\]
with absolute constants. The identity follows by the binomial recursion. For the estimate sum \(0\le s-\log(1+s)\le s^2/2\) at \(s=\alpha/k\), using the harmonic sum comparison with \(\log J\). For any \(b_0\ge0,\ L\ge2\),
\[
 \frac{\sum_{b_0\le i<b_0+J}c_i}{\sum_{b_0\le i<b_0+LJ}c_i}
 \le\frac{W_J}{W_{LJ}}\le C L^{-\alpha}.                      \tag{OTL6}
\]
Indeed \(c_{i+1}/c_i=(i+\alpha)/(i+1)\) is nondecreasing. So \(c_{b_0+i}/c_i\) is nondecreasing in \(i\). Its average with weights \(c_i\) on the first \(J\) terms cannot exceed that on the first \(LJ\) terms. This proves the inequality also for \(\alpha=1\).

## 4. Enlargement within a level

We prove a stronger comparison with a lower ratio threshold. There are uniform constants \(c,C,T_*>0\) and \(K=4M\) such that
\[
 U(B_T)\le C\exp(-c\alpha T^{1/\gamma})\, U(B_{T/K})
                    \qquad(T\ge T_*).                          \tag{OTL7}
\]
Choose \(L=\lfloor\exp(c_0 T^{1/\gamma})\rfloor\) with \(c_0>0\) small enough and \(T_*\) sufficiently large, in that order, so that \(L\ge2\), \(\log L\ge c_0 T^{1/\gamma}/2\), and the first coefficient in (OTL5) is at most \(T/4\).

Partition the positive entries of \(u_i\) by \(a/2<u_i\le a\) for \(a=2^{-j}u_0,\ j\ge0\). In each level meeting \(B_T\), choose \(b_0,t\) to be the first and last such indices in that level. They exist since \(u_i\to0\). Then \(v_{b_0}\le a/T\), \(u_t>a/2\). Put \(J=t-b_0+1\). By (OTL5),
\[
 u_{b_0+LJ}>a/(4M).
\]
On the whole interval \(I_a=[b_0,b_0+LJ)\) of integer indices, monotonicity now gives
\[
        a/K<u_i\le a,\qquad v_i\le a/T,\qquad i\in B_{T/K}.
\]
All the original indices in the level meeting the ratio threshold lie in the prefix of length \(J\). Thus by (OTL6) their \(U\)-weight is at most
\[
 C L^{-\alpha}a^2\sum_{i\in I_a}c_i .
\]
For a fixed \(i\), the sum of \(a^2\) over contributing intervals is at most \((4/3)K^2u_i^2\) by the geometric series and \(a<K u_i\). This counts overlaps without any dependence on the number of levels and proves (OTL7).

The bound for \(U(B_T)/U\) follows at once, with the constant enlarged for \(T<T_*\). Choose \(T_0=C_1\alpha^{-\gamma}\) with \(C_1\) fixed so large that \(U(B_{T_0})\le U/2\). On the remaining indices \(u_i\le T_0 v_i\), so \(U\le 2T_0^2 V\). For \(T\ge T_0\),
\[
 V(B_T)\le T^{-2} U(B_T)
 \le 2C(T_0/T)^2\exp(-c\alpha T^{1/\gamma})\,V .
\]
For \(T<T_0\) use \(V(B_T)\le V\) and enlarge the constant. This proves (OTL1).

For either distribution \(\pi_i=c_i u_i^2/U\) or \(\pi_i=c_i v_i^2/V\), integrating the tail gives
\[
 \sum_i \pi_i \exp(c'\alpha r_i^{1/\gamma})\le C',
 \qquad
 \left(\sum_i \pi_i r_i^q\right)^{1/q}
             \le C'\alpha^{-\gamma}(1+q)^\gamma\quad(q\ge1).   \tag{OTL8}
\]
For instance use \(0<c'<c\), integrate the tail of \(\alpha r_i^{1/\gamma}\) against \(c'e^{c't}\,dt\), then maximize \(t^{q\gamma}e^{-c't}\). These are moments of the scalar ratios. For \(q>2\) the forward quantity \(r_i^q\) is bounded **above** by \(\langle A^{-q/2}y_i,y_i\rangle/\|y_i\|^2\) by Jensen at a nonzero \(y_i\). Thus (OTL8) does not give the analogous upper estimate for those matrix powers.

## 5. Iteration over two coordinates

Let \(P,Q\) each be an allowed multiplier of spectral radius less than one. The two may use different automorphisms. Use \(y_{ij}=P^i Q^j x\) in the forward case or \(y_{ij}=P^{*i}Q^{*j}x\) in the adjoint case. Define \(u_{ij},v_{ij},r_{ij},B_T,U,V\) as before using weights \(c_i^{(\alpha)}c_j^{(\beta)}\), where \(0<\alpha,\beta\le1\). Then
\[
 \boxed{\quad
 U(B_T)\le C^2\exp[-c(\alpha+K^{-1/\gamma}\beta)T^{1/\gamma}]
                     U(B_{T/K^2})\quad(T\ge K T_*).
 \quad}                                                       \tag{OTL9}
\]
For fixed \(j\), (OTL7) holds along \(i\) with the same constants and the vector at \(i=0\). A zero vector gives the zero estimate. Multiply by \(c_j^{(\beta)}\) and sum. On the resulting right side fix \(i\) and apply (OTL7) along \(j\) at threshold \(T/K\), possible by commutation in each orientation. This proves (OTL9) and also allows reversing the order. For a single threshold against the full sum one can simply use the coordinate with the larger exponent, since \(\max(\alpha,\beta)\ge(\alpha+\beta)/2\). Consequently (OTL1)–(OTL3) and (OTL8) hold for the product weights with \(\alpha\) replaced by \(\alpha+\beta\) after changing fixed constants. For small thresholds one uses \(\alpha+\beta\le2\).

Taking \(P=Q\) recovers a one-parameter result with exponent \(\alpha+\beta\) by the binomial series. Repeating the argument works for any fixed finite list of commuting multipliers of the indicated kind. The threshold reduction in (OTL9) accumulates and no bound uniform in the list length is claimed.

## 6. Relation to earlier tests and the obstruction at index zero

The adjoint bound \(U\le C\alpha^{-2\gamma} V\) is the fractional norm estimate in [P01, Fractional orbit norms](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex) in the conditional setting. The earlier [Fractional tests, §§5–8, 12](../../output/pdf/fractional-tests-and-sublogarithmic-corona-inverses.tex), numbered 092 in the December 24 collection, already contain the adjoint estimate (7) and a forward average through the trace (12) with rank-one input. The latter derivation introduces a factor \(m\). Our direct use of the minimizing preimage requires no additional factor \(m\) beyond the supplied power estimates. Both earlier estimates control a sum over the full orbit. The point of (OTL7) is the bound for the share at a specified large ratio, with an explicit comparison to a second threshold. No normalized trace estimate such as [R274](2026-12-27-r274-all-normalized-inverse-moments-for-finite-commuting-pairs.md) or R276 is needed for that step.

For the forward sequence define the normalized mass
\[
 D_\alpha(P,x)=\sum_{i\ge0}c_i\|P^i x\|^2/\|x\|^2.
\]
Keeping the index zero in \(V(B_T)\) with \(T=\nu(x)/\|x\|\) gives
\[
 D_\alpha(P,x)\ge C^{-1}
       \exp\!\left[c\alpha\left(\frac{\nu(x)}{\|x\|}\right)^{1/\gamma}\right].
                                                               \tag{OTL10}
\]
This is simultaneous over all allowed \(P\), hence holds for the infimum over them whenever the collection is nonempty. The adjoint version takes \(D_\alpha(P^*,x)\) and \(T=\|x\|/\|R^*x\|\) by using \(U(B_T)\). In particular either applies to a unit minimum eigenvector of \(A\), with \(T=(\min\sigma A)^{-1/2}\). If \(P^N=0\) then \(D_\alpha(P,x)\le W_N\). At \(\alpha=1\) comparison gives \(T\le C(1+\log N)^\gamma\), consistent with the earlier nilpotent estimate. If \(\|P\|<1\), the upper bound \((1-\|P\|^2)^{-\alpha}\) similarly recovers a norm-dependent bound.

Positive sums or integrals of the inequalities before division by \(U,V\) preserve the same estimates for fixed parameters and common constants, assuming measurable data and finite integrated denominators. For example, integrating (OTL2) in this way controls the ratio of integrated weights for the pointwise overlap event. It does not permit replacing that event by an arbitrarily chosen spectral subspace of a different representation.

**Check on [R275 §7](2026-12-27-r275-amplification-at-the-least-singular-value.md).** Use \(P=S_1\) the forward shift on \(e_0,\ldots,e_{n-1}\) truncated at the end, \(S_2=0\), and the parent \(F=(a,bz)\), \(a,b>0,\ a^2+b^2=1\). The row square is \(\operatorname{diag}(a^2,1,\ldots,1)\). At \(x=e_0,\ a\le h<1,\ 0<\tau\le1\), the left side of (OTL2) is \(1/W_n\), while \(D_\alpha(P,x)=W_n\) can grow arbitrarily. The other coordinate has mass one. For the diagonal metric change of R275 with parameter \(t>1\), the new shift norm is at most \(t^{-1/2}\), so the mass is at most \((1-1/t)^{-\alpha}\). All singular values can then be below a fixed \(h>a\) if \(a^2+b^2/t<h^2\). The threshold stays above the fixed parent gap and the constants depend on that gap.

A useful next test is whether every very small singular direction can be represented with controlled normalized mass in some allowed coordinate while retaining a fixed fraction of its initial ratio. Neither the original representation nor R275's changes of metric provide that control here. The exponential tail permits an exceptionally small share of the orbit at index zero. It leaves the unrestricted approximation and strict endpoint open.
