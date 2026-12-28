# R343. Several independent disk inputs to the mixed calculus

27 December 2026, endpoint. Conditional working proof. We transfer one stopped martingale functional at a time to a larger algebra. The previous disk value remains an analytic variable on each of a collection of compact sets. There is no factor for the number of sets. The resulting bound has coefficient one, for any fixed number of inputs, including repeated or mutually dependent parameters after substitution.

## 1. Statement

Use the all-regular-law setting, parent sequence \(F\), singular spaces and Hilbert column quotients \(\mathcal Q_d\) of [R339](2026-12-27-r339-universal-analytic-lifts-of-normal-adjoints.md). Write \(x=(z,w)\). For \(1\le j\le k\), \(k\) fixed, let \(p_j(x)\) be disk-valued algebra contractions such that every moving \(\beta_c(p_j)\) acts normally on every singular space, as in [R342](2026-12-27-r342-sharp-mixed-calculus-with-arbitrary-analytic-coefficients.md). No assertion about a particular sequence requires uniformity over different parents. Use disk algebra columns \(b_j(t_j)\) in Euclidean spaces \(L_j\) and an analytic matrix
\[
       H(t_1,\ldots,t_k,x):\bigotimes_{j=1}^k L_j\to E
\]
in the polydisk algebra. Assume uniform bounds for the columns and the operator norm of the matrix. The dimensions may vary. Choose any bounded algebra column representatives \(q_j\) of the sharp classes for \(b_j(p_j)\) given by R339 (UAL8). Put
\[
 U(t,x)=H(t,x)\bigotimes_j\overline{b_j(t_j)},\qquad
 G(x)=H(p_1(x),\ldots,p_k(x),x)\bigotimes_j q_j(x).
\]
We claim
\[
             \boxed{\quad
        \|[G]\|_{\mathcal Q_{\dim E}}\le
                        \limsup_n\sup_{t,x}|U_n(t,x)| .\quad}     \tag{MPA1}
\]
The supremum uses **independent** variables on closed polydisks. Even if all \(p_j\) agree, it need not be the supremum on the diagonal. In that particular case one can also combine the disk columns and use R342 directly on the diagonal.

## 2. Auxiliary algebras and inheritance of the sharp identities

Allow an extra compact metric space \(P\) and a closed unital subalgebra \(\mathcal B\subset C(P)\). Use the uniform closure of finite sums of products from \(\mathcal B\) and the polydisk algebra in the remaining variables, with componentwise membership for matrices. All these objects may move. For the analytic Hilbert space use the closure of the algebra in just \((u,x)\), \(u\in P\), in second norm for a probability comparable to \(\kappa(du)\,dm_2(x)\) for some probability \(\kappa\) on \(P\), comparison constants arbitrary at each index. The parent, \(p_j,b_j,q_j\) do not depend on \(u\). Only \(H\) acquires the extra argument \(u\). In these spaces prove the bound
\[
         \|T(G)\|\le a,\qquad
         a=\limsup_n\sup_{u,t,x}|U_n(u,t,x)| ,                  \tag{MPA2}
\]
where \(T(G):K(E)\to K\) is the restriction of the column multiplier adjoint as in R342. The trivial auxiliary algebra and R339 (UAL1) give (MPA1).

In these spaces a zero class in any original column quotient still acts by zero in both orientations, also with auxiliary identity amplifications. This follows by the global supremum estimates on the approximating products \(FD\) and the singular input condition. For every fixed \(\epsilon>0\), R339 (UAL9) gives representatives \(B,Q\) of \(b_j(p_j),q_j\) with \(\|B-\bar Q\|_\infty\le\epsilon\) after scaling for a fixed bound. Pairing two singular inputs against these representatives proves the two adjoint identities within \(\epsilon\) by integration, including identity amplifications. Let \(\epsilon\downarrow0\). The same proof for every moving scalar \(\beta_c(p_j)\) shows normality there by commutation. This applies to all choices of \(P,\mathcal B,\kappa\). Normality on indexed sums with separate moving centers follows as in [R337 §8](2026-12-27-r337-normality-for-all-disk-substitutions.md).

The conditional Poisson dilation for a nonconstant \(p_j\) is again a pure shift. Indeed the underlying analytic space before attaching the circle is the same vector space, up to equivalent norms at that index, as
\[
               \overline{\mathcal B}^{L^2(\kappa)}
                                    \otimes H^2(\mathbb D^2).
\]
For the equivalent product norm the adjoint powers of \(p_j\) converge strongly to zero using the ordinary interior kernels in the two disk variables and \(|p_j(x)|<1\) in the open bidisk. This property is preserved by similarity, by conjugating the adjoints with the adjoint of the invertible identification. Projection from the attached space still sends each \(t^n f\) to \(p_j^n f\). R337 §8 now gives purity on the whole dilation, and the same constraint with the multiplier onto the orthogonal complement of the original space. Thus R342 §§2–4 apply to such tests. In particular any analytic multiplier in the enlarged algebra has the contractive symbol evaluation with its pointwise bound for the extra independent disk variable as in (MCB5)–(MCB6). Its adjoint preserves the singular space by commutation with the parent after compression. The packed estimates, including (MCB7), require just these properties. They also apply to the common multiplier \(F\) tensored with the identity on \(E\).

## 3. Removing the first variable

Induct on \(k\) in (MPA2). For \(k=0\) use the multiplication bound. If \(p_1\) is constant on a set in the ultrafilter, absorb its constant value and the conjugated numerical column into \(H\) there and use induction. In taking subsequences along an ultrafilter, (MPA2) can always use the ultralimit of the displayed suprema in place of limsup by the same proof, or by setting \(H=0\) outside any set in the ultrafilter on which the desired bound holds within fixed slack.

Use the reducing parts \(K_0,K_1\) for \(p_1\). Absorb the remaining substitutions \(p_j,q_j\), \(j\ge2\), into the matrix
\[
     B(t,u,x)v=H(t,p_2(x),\ldots,p_k(x),u,x)
                         (v\otimes q_2(x)\otimes\cdots\otimes q_k(x)),
\]
using the slot \(u\) wherever indicated. Then \(G=B(p_1,u,x)q_1\) and \(B\) has some fixed bound \(M\). On \(K_1\) apply R342 §2 to this first substitution. On each indexed spectral piece the resulting action is within \(O_R(\eta)\) of the indexed adjoint action of
\[
                         B(t_i,u,x)\overline{b_1(t_i)}
\]
for numerical points \(t_i\) depending on the center index and piece. The induction hypothesis applies uniformly to any moving choice of one such point, by freezing \(t_i\) and its column in \(H\). The corresponding independent supremum is bounded by the original one. This gives norm at most \(a\) also for that indexed action. Indeed if this failed, normalize a witnessing singular stack and discard the entries with relative parent error above a threshold decreasing sufficiently slowly that their total input mass vanishes. The uniform original bound on the operators controls the discarded outputs. Select a component of the remaining stack by the squared norm ratio to contradict the single-choice bound. The synthesis argument of (MCB4) proves the assertion on \(K_1\).

For \(K_0\) take unit-ball \(v\in K_0(E), y\in K_0\) with Wold representatives \(X,Y\). Use (MCB3) with \(B,b_1\) and the stops of R342 §4 at fixed \(\epsilon>0\) for \(b_1\). For each index take a finite \(\epsilon\)-net of its compact range, with points \(d_i\) in that range. At each left endpoint \(s_j\), \(j<N\), choose the first \(d_{i_j}\) within \(\epsilon\) of \(b_1(s_j)\). Define
\[
      P_i=\{t\in\overline{\mathbb D}:|b_1(t)-d_i|\le3\epsilon\}.
\]
The path on this interval stays in the open region \(|b_1-d_{i_j}|<3\epsilon\) of the disk, with the radius \(r<1\) fixed for the individual test. By (MCB8)–(MCB9), now replacing the coefficient of \(\Delta_jY\) directly by \(\bar d_{i_j}\),
\[
   \langle T(G)v,y\rangle=
   \lim_{\mathcal U}\mathbb E\sum_{j<N}
    (\Delta_j X)^* A^{\rm orig}_{B(s_{j+1},\cdot)\bar d_{i_j}}
                                  (s_{j+1})\,\Delta_jY
                               +e,\qquad |e|\le 2M\epsilon .     \tag{MPA3}
\]
The notation \(\cdot\) covers \(u,x\). The two errors cost at most \(\epsilon\) each in the second norm of the increment array before multiplication by \(B\), by the stochastic isometry and by the net bound.

## 4. Transfer of the full constraint

Enlarge \(P\) to \(P'=\coprod_i(P_i\times P)\). On each piece take the uniform closure of sums of products of polynomials in \(t\) and elements of \(\mathcal B\), allowing all pieces independently. This is a closed unital algebra on the finite disjoint union. For any column \(D(i,t,u,x)\) over the new algebra with bidisk variables and values in \(E\), use the functional
\[
   \Lambda(D)=\mathbb E\sum_{j<N}(\Delta_j X)^*
        A^{\rm orig}_{D(i_j,s_{j+1},\cdot)}(s_{j+1})\Delta_j Y .  \tag{MPA4}
\]
It has norm at most \(1+o(1)\) by the two martingale increment bounds and contractive evaluation. Its values on \(D(i,t,u,x)=B(t,u,x)\bar d_i\) appear in (MPA3). We need
\[
      \sup_{\|J\|_\infty\le1}
           |\Lambda((F\otimes 1_E)J)|=o(1)                      \tag{MPA5}
\]
on the entire new algebra with \(J\) a column in \(\mathbb C^m\otimes E\), **without** bounds on any extension to the disk outside \(P_i\).

For this write \(R=F\otimes 1_E\) and \(A_R=A_R^{\rm orig}\). As in [R329 (SL9)](2026-12-27-r329-sharp-norm-localization-on-two-selected-regions.md),
\[
   X(s)^* A_R(s)=L(s)+D_R(s)+h(s)^*,\qquad h=M_{A_R}^*X,
\]
where \(L\) is the analytic positive-frequency part of the boundary product, and \(D_R\) the harmonic discrepancy. The sum of expected squares of the last two terms at all stops is \(o(1)\), by (MCB7), the Carleson bound on the stops and \(\|h\|=o(1)\). Discard them from the first term of the expansion of \((\Delta_j X)^* A_R(s_{j+1})\), with total cost \(o(1)\) by Cauchy–Schwarz. The remaining summand is the value at the right stop of
\[
      [L(s)-X(s_j)^*A_R(s)]\,
      A^{\rm orig}_{J(i_j,s,\cdot)}(s)\,[Y(s)-Y(s_j)] .
\]
Conditionally on the left history this is analytic on the open region from §3, and zero at the left stop. Analyticity follows by uniform approximation on \(P_{i_j}\) and contractive evaluation. The path segment stays in the compact set \(|s|\le r,\ |b_1(s)-d_{i_j}|\le 2\epsilon\) inside that region. Thus optional sampling gives expectation zero. Absolute summability follows from the stop embedding on \(L,X\) and the increment bound for \(Y\). This proves (MPA5), including arbitrary dependence on the chosen label.

Represent the two functionals in (MPA4) and (MPA5) by vector measures on \(P'\times\mathbb T^2\) with variations at most \(1+o(1)\) and \(o(1)\), by Hahn–Banach. The distinguished torus gives the full supremum by the maximum principle. Smooth both measures by a common sufficiently narrow continuous probability kernel of rotations in \(x\), retaining (MPA4) on the single desired \(D=B\bar d_i\) up to \(o(1)\). To retain (MPA5) exactly as a representation of the new product functional, add to the second smoothed measure the averaged difference of the rotated products and products with the rotated first measure, with the sign making it represent the latter. This has variation \(o(1)\) by individual uniform continuity of \(F\), as the difference at each point is the tensor of the row difference and the first vector measure. Rotations of the test functions are still in the algebra. Both resulting measures \(\lambda,\rho\) are dominated by a finite individual multiple of \(\kappa'\times m_2\), with \(\kappa'\) a probability on \(P'\) dominating the original variation marginals up to a finite factor.

Normalize \(|\lambda|+|\rho|+o(1)\kappa'\times m_2\), with a strictly positive last coefficient, to a probability \(\nu\). The normalization divisor is at most \(1+o(1)\). Project the conjugate vector density of \(\lambda\) relative to \(\nu\) orthogonally onto the new analytic Hilbert space with factor \(E\), giving \(v'\). By the variation bounds,
\[
       \|v'\|\le1+o(1),\quad \|M_R^*v'\|=o(1),\quad
         \Lambda(B\bar d_i)=\langle v',(B\bar d_i)1\rangle+o(1).
\]
For the middle inequality use the representation by \(\rho\), whose density has squared second norm at most \((1+o(1))\|\rho\|_{\rm TV}\), and density of algebra columns. The new law has exactly the comparison required in §2.

Apply induction in the new space to \(B(t,u,x)\bar d_i\). The new analytic matrix is obtained from \(H\) by putting the variable \(t\) of \(P_i\) into its first argument and inserting \(\bar d_i\) in its first tensor slot. Its independent supremum after contraction with the remaining conjugate columns is at most the old one plus
\[
                 3\epsilon\|H\|_\infty\prod_{j=2}^k\|b_j\|_\infty .
\]
The constant input 1 in the pairing need not be singular, since (MPA2) bounds the full output norm on \(v'\). Thus the bound on (MPA3) is \(a+O(\epsilon)\) with fixed original data bounds. Let \(\epsilon\downarrow0\) to prove (MPA2) and (MPA1).

## 5. Consequences and scope

For fixed \(k\) the column map in (MPA1) is linear on the indicated forms. For addition concatenate the disk columns separately in each slot and retain the two matching tensor blocks in the analytic matrix, zero on the others. Products with scalar output in one factor use tensor columns slot by slot and the sharp product identity of [R340 §2](2026-12-27-r340-mixed-disk-functions-and-probability-lifts.md). Thus the construction passes contractively to the uniform closure and is multiplicative for scalar products in the sense of (MCB10). It agrees with ordinary substitution for analytic functions, and with the individual sharp maps on conjugated disk columns. This includes products of a fixed number of the partition functions constructed in R340 together with arbitrary analytic coefficients in all the independent variables.

The induction is for a fixed number of variables, and the analytic coefficients are joint algebra functions. The physical comparisons need not hold at a common point for every moving symbol. In particular the proof does not assert that the class of a function bounded below on the graph is invertible. To use graph constraints one still needs a way to replace independent-variable suprema by smaller ones, or to construct an inverse in this mixed algebra modulo the kernel. Neither strictness nor unrestricted approximation is proved.
