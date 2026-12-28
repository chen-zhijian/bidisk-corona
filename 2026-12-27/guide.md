# The bidisk corona problem

## 01 | Research record | The bidisk corona problem

**Results, proofs and remaining gaps through 26 December 2026**

Can a finite row of bounded holomorphic functions on the bidisk, bounded away from zero as a row, be inverted with a bound depending only on its length and its lower bound? The research is paused after R259. This collection gives reductions, estimates on particular classes, and tests of the proposed proofs. The full problem remains open in this work.

> **Two distinct thresholds.** Vanishing uniform quadratic error on the restricted laws is equivalent to the slice bound \(S_z\le 1\). Uniform bounded division is equivalent to \(S_z<1\). At \(S_z=1\) the first test gives no strict margin.

**What was gained.** One can use equally spaced fibers with slowly growing density bounds, or first norms on the same curves. The drafts handle several severe concentrations, including singular laws, infinitely many separated scales of atomic measures and a fixed number of Poisson widths with arbitrary ratios. The last two assertions use different hypotheses.

**What was tested.** Under a hypothetical failure, the papers locate a projection defect, describe its behavior at each center, and obtain restrictions on its distribution over scales. A crossing estimate improves the naive loss for two delays when \(S_z>1\). It does not improve the bound at \(S_z=1\).

**How to verify a claim.** This guide condenses the arguments and gives their locations. Open the identifiers in the offline reader for the full drafts, including their citations and assumptions. A proof in a working note has not thereby received independent verification. Examples against intermediate inequalities are identified separately.

## 02 | Navigation | How to read the record

**Start with the question.** G03 gives the normalization. G04 explains why the weighted test retains a bidisk parent. G05 describes the tail hypothesis that motivated the new investigations. P01 is the 28-page source for equations (3), (10), (11) and (19)–(20), particularly pages 5, 12, 20 and 28.

**Read by proof.** P02 develops porous angular laws. P03 constructs one probability carrying all the tests. P04 identifies the finite-budget penalty and the effect of inexact moments. These papers have their own equation numbers. A reference such as P04 (3) belongs to that paper alone.

**Follow the detailed record.** A001–A098 refer to the earlier papers. R001–R259 refer to the successive working drafts on 26 December. A bracketed three-digit number in a draft refers to the earlier collection. For example, [036] means A036. The index gives the complete text of every R draft, numbered equations, linked sources and references to later drafts. Search by an equation label together with a draft identifier if the label occurs more than once.

**Status conventions.** A reduction is an equivalence or implication. A restricted estimate retains its stated family parameters. A conditional argument assumes the regime it names. A counterexample tests the specified auxiliary statement. Small numerical checks illustrate finite calculations. None warrants extending a quantifier beyond its stated range.

> **Fast route through the latest results.** Read R247–R250 for a single band, R251–R254 for mixtures, R255–R256 for atomic selection, and R257–R259 for Poisson probabilities. Read R235–R241 separately for strict gains conditional on \(S_z>1\).

## 03 | Normalization | Three assertions to keep separate

Write \(A=A(\mathbb D^2)\), use normalized Haar measures and Euclidean norms, and fix \(m\) and \(0<\delta<1\). Every admissible \(F\in A^{1\times m}\) satisfies \(\delta\le |F|\le1\) on the **closed bidisk**. Each such row is individually invertible by the character description of \(A\). A bound common to all rows is the issue. Let \(\mathcal P_z\) consist of probabilities on \(\mathbb T^2\) annihilating \(zA\). Their first marginal is Haar and their positive conditional \(w\)-moments are analytic in \(z\), by testing monomials.

\[
\begin{aligned}
 b_K(F,\nu)&=\inf_{\|G\|_{L^2(\nu)}\le K}\|1-FG\|_{L^2(\nu)},\\
 B_z&=\lim_{K\to\infty}\sup_F\sup_{\nu\in\mathcal P_z} b_K(F,\nu),\\
 s=S_z&=\lim_{K\to\infty}\sup_F
 \inf_{\substack{\|H\|_\infty\le K\\1-FH\in zA}}\|1-FH\|_\infty .
\end{aligned}
\]

Both columns range over \(A^m\). In the first supremum the row and law vary independently. The approximation residual has no ideal constraint. The slice residual vanishes identically at \(z=0\).

**Proof of the distinction.** If \(s<1\), choose one finite budget and a common residual bound \(q<1\). Then \(H/(FH)\) is an inverse of norm at most \(K/(1-q)\). Conversely uniform inversion gives \(s=0\) and \(B_z=0\). Under failure the Hilbert space test gives \(B_z^2=1-s^{-2}\) with \(s\ge1\), by P01, p. 2 and A098, or by P04, Theorem B at exact moments.

> Thus \(B_z=0\) if and only if \(S_z\le1\). A proof of either of these two statements still has to exclude equality under failure. Failure itself is hypothetical throughout.

## 04 | Reduction | Why the curve still tests the bidisk

Fix **any** \(L(N)\ge1\) tending to infinity. Use \(\gamma_N(t)=(t^N,t^{N+1})\), \(\tau_N=(\gamma_N)_*dm\), and strictly positive trigonometric polynomials \(\rho\) with \(\rho\,dm_2\in\mathcal P_z\), degrees below \(N\) and at most \(L(N)\) in each coordinate, and \(L(N)^{-1}\le\rho\le L(N)\). Set \(f=F\circ\gamma_N\), \(p=\rho\circ\gamma_N\) and let \(A_{\Gamma_N}\) be the uniform algebra generated by \(t^N,t^{N+1}\). P01 (3) gives

\[
 b_K(F,\rho\,\tau_N)
 =\inf_{\substack{g\in A_{\Gamma_N}^m\\ \|g\|_{L^2(p\,dm)}\le K}}
                 \|1-fg\|_{L^2(p\,dm)} .
\]

**Why no extremum is lost.** A character integrates nontrivially on the curve just when its frequency lies in \(\mathbb Z(N+1,-N)\). The degree restriction preserves all analytic moments. Every allowed monomial lifts. Weak convergence gives the upper limit by a fixed column with slack.

For the reverse bound first fix \(F,\rho,K\). Average a moving column on \(\tau_N\) with a product Fejér kernel of degree \(D<N\), \(D\to\infty\). A nonzero translate by the frequency line exceeds \(D\) in a positive coordinate, so the average is analytic. Jensen bounds its norm by \((1+o(1))K\). Replacing \(F(y)\) by \(F(x)\) costs \(o(1)K\) by uniform continuity and \(\min\rho>0\). Rescale to restore the budget. Smooth a general law first and then let \(N\) increase, as in P01, pp. 3–4.

> At each fixed \(K>0\) the supremum is unchanged. The open assertion asks for one \(K(m,\delta,\epsilon)\) before \(N,F,\rho\). The gap on the restricted curve alone cannot replace the parent hypothesis.

## 05 | Sampling | How the tail enters the proof

For a law with \(N\) distinct conditional atoms almost everywhere, partition the second circle into \(N\) equal half-open arcs \(I\). Write \(\nu_\zeta\) for the conditional law. P01, Theorem 2 uses a family \(\mathcal C\subset\mathcal P_z\) with

\[
 \eta(M)=\sup_{\nu\in\mathcal C}\int
       \sum_{I:\,N\nu_\zeta(I)>M}\nu_\zeta(I)\,dm(\zeta)
       \longrightarrow 0 .
\]

The tail counts **probability mass**. A small fraction of bad cells need not carry small probability.

**Proof outline.** A product inverse on tuples gives a bounded column pairing to one on any selected tuple. Sum over distinct ordered tuples with the factorial divisor in P01 (7). A small auxiliary disk controls the column. At a root only tuples containing that root survive. The scalar pairing is a contractive product on a larger disk. Truncating there and smoothing in the inverse angular variable gives a Laurent column. A power correction removes its negative frequencies.

For any nonnegative error \(a\), the good cells cost at most \(M\) times the mean of their suprema. The bad cells cost \(\|a\|_\infty\eta(M)\). Applied twice, this gives the squared error bound in P01 (10),

\[
 C\{M/q+\eta(M)\}+C_q\{M'\epsilon_0^2+\eta(M')\}.
\]

Choose \(M\), then \(q\), then \(M'\), then \(\epsilon_0\). Choosing the second threshold before controlling \(C_q\) would require extra information. R001 sharpens a sampling step and handles a bounded number of graph factors.

> On the curves the roots are equally spaced and have weights \(\rho(\zeta,\lambda_i)/N\). Geometry alone gives no uniform tail. R254 gives solvable examples where the mass above each fixed threshold tends to one.

## 06 | Porous supports | Many directions at one width

**P02, pp. 1–16 and R022–R037.** Suppose every arc of length \(0<s\le1\) in radians has an open subarc of length at least \(as\) disjoint from a compact set \(E\). Choose \(z\) Haar, independently choose \(v\) with any law on \(E\), and draw \(u\) from the Poisson law at \((1-\eta)v\), using the point mass for \(\eta=0\). Choose \(w\) uniformly among the \(d\) roots of \(w^d=\varphi(z)u\), where \(\varphi\) is disk inner.

The error \(b_K\) can be made at most \(\epsilon\) with \(K=K(m,\delta,a,\epsilon)\), uniformly over \(d,\varphi,\eta\) and the masses. Indeed the conditional moments vanish away from multiples of \(d\). At \(kd\) they equal \(\varphi^k\) times a constant, giving the moment condition.

**Proof route.** Holes in \(E\) let positive-frequency polynomials approximate local labels on the support with quantified growth in the holes. At the deeper levels a martingale decomposition in the angular variable makes the errors square summable. At positive width one must also pay for leakage off the support. The degree schedule in P02 (25)–(26) sums the two errors in opposite directions and works with arbitrary masses. A weighted high-power division treats the other frequencies.

Write \(y=w^d\). The cyclic matrix inverse modulo \(w^d\) from A021 first produces a column \(B\) with \(1-FB\) divisible by \(y\) and a square bound on its first \(d\) coefficients. P02, pp. 15–16 uses the estimate for \(y\) times a first-block target to finish without a factor depending on \(d\).

> The constants use porosity. P02, p. 2 identifies the three earlier inputs. R026 treated a narrower Cantor model. R037 and P02 remove the doubling and equal-mass restrictions.

## 07 | Exact solutions | Which Hardy closure is controlled?

**R053–R056.** Keep the angular model of G06. For a center law \(\nu\) on \(E\), write \(\sigma_t=P_{1-t}*\nu\) with \(\sigma_0=\nu\), and let \(m_0\) be Haar in the angular variable. A first-block target is

\[
 h=\sum_{0\le j<d}w^j h_j(z),\qquad
                 \sum_j\|h_j\|_{H^2}^2\le1 .
\]

R055 (SP1) gives \(FG=h\) in the closure of \(A^m\) for the combined law \(m_0+\sigma_t\) with norm bounded by \(C_{m,\delta,a}\). Here and below the angular law is lifted by the common root construction. For a list \(t_1,\ldots,t_r\), R056 (EF1) gives a common solution with

\[
       \|G\|_{m_0}+\max_i\|G\|_{\sigma_{t_i}}
                      \le C_{m,\delta,a}(1+r).
\]

**How exactness arises.** Approximate the exterior correction to an exact solution, using that contraction twice by \(F\) is zero. The corrected solution still has exactly the prescribed image. Only the size of the correction has to be controlled. R054 bounds the centered frequency pieces, R055 sums them and R056 groups the widths. At zero width the construction uses a trace in the joint closure. The argument with different center laws on the same \(E\) costs \(C(1+r)^{3/2}\).

**A distinct all-width result.** R051 (GW1)–(GW2) permits arbitrarily varying widths near a fixed number \(k\) of Schur graphs \(q_i(z)\). The normalized products of Poisson factors in \(w^d\) obey \(|\lambda_i-q_i(z)|\le B(1-|\lambda_i|)\). It includes the stated root traces and measurable mixtures. The Hardy division bound depends on \(k,B,m,\delta\).

> Neither Hardy norm estimate supplies a uniform algebra inverse on the bidisk.

## 08 | Mixed frequencies | One band of arbitrary height

**R247–R249.** For this page let \(s\) denote a first frequency. Fix \(1\le s\le D\le A_0s\). With \(a_j\in H^\infty(\mathbb D)\), take

\[
 \Theta(z,v)=\sum_{j=s}^D a_j(z)v^j,\qquad
 \|\Theta\|_\infty\le1,\qquad
 1+2\sum_{j\ge1}\nu_z(w^j)v^j=\frac{1+\Theta(z,v)}{1-\Theta(z,v)} .
\]

The conditional probabilities define \(\nu\in\mathcal P_z\) with first marginal Haar. For strict norm the density is the real part of the last quotient at \(v=\bar w\). R249 (SB1) gives one column with error \(\le\epsilon\) and budget \(K(m,\delta,\epsilon,A_0)\), both measured in \(L^2(m_2+\nu)\). The norm of the density may diverge. Singular laws are included.

**Factor and remainder.** On the circle set \(P=w^D(1-\Theta(z,\bar w))\) and \(W=2(1-\Re\Theta(z,\bar w))\). The polynomial \(P\) is monic in \(w\). Multiplication gives

\[
             |P|^2(dm+d\nu_z)=W\,dm .
\]

This identity passes to a weak limit for \(r\Theta\) by uniform convergence of the factors on each fiber. A smooth commutator estimate R247 (PF1) gives a weighted product division operator \(\mathcal T\). After preliminary approximation at the outer roots, divide the polynomial residual as \(R+Pg\). The correction \(P\mathcal T g\) removes \(Pg\) with norm controlled by the factor identity. R248 (MB5) bounds \(R\) by \(C(A_0)\eta+C(c,\eta,A_0)\xi\). Choose \(\eta\), then the annulus parameter \(c\), then \(\xi\).

> At singular fibers R249 first approximates the residual by a polynomial and passes its monic remainder to the limit. Weak convergence of the laws alone would give no control of moving columns.

## 09 | Sampling and mixtures | From bands to many scales

Put \(J_T(e^{it})=T/(1+T|t|)^2\) for \(|t|\le\pi\). If \(\lambda\) is carried on \(w^N=z^{N+1}\) with first marginal Haar, a sufficient hypothesis in R249 (SB3) is
\[
              J_N*\lambda_z\le C_1(1+J_M*\nu_z),\qquad 1\le M\le N ,
\]
with a band law from G08. All convolutions here are angular. \(J_M\) is comparable with the Poisson kernel at \(1-1/M\). A smooth second-variable cutoff has kernel dominated by \(C J_N\). Cauchy–Schwarz transfers its norm to the weighted estimate. R001 (C2) controls the error term without a parent degree bound. The resulting semigroup budget also depends on \(C_1\).

**R251–R253.** For each \(i\), let \(\sigma_i\in\mathcal P_z\) be conditionally supported on at most \(b\) points per equal \(d_i\)-cell, with moments \(1,\ldots,d_i-1\) zero. Take weights \(a_i>0\) with \(\sum_i a_i\le1\) and integer width parameters \(1\le T_i\le N\). R253 (MW1) allows

\[
 J_N*\lambda_z\le C_1\left(1+\sum_i a_i J_{T_i}*\sigma_{i,z}\right),
 \qquad d_{i+1}\ge Ld_i .
\]

The finite number of components is arbitrary. Both \(L\) and \(K\) can depend on \(b,m,\delta,C_1,\epsilon\). Neither depends on the list of widths or masses.

**Proof route.** R251 builds bounded corrections with conditional analytic moments. R252 smooths the masses by \(t_i=\sum_k2^{-|i-k|}a_k\), controls variation of the preceding factors and sums interactions in frequency shells. R253 separates broad and narrow components and uses the uniform residual bound in (FR3) twice.

> The required ratio here may grow with precision. The fixed dyadic ratio in R256 applies directly to atomic laws.

## 10 | Example and limitation | A solved family beyond fixed band covers

**R254 (VO1)–(VO3).** Take \(n\ge4\), \(d_i=2^{ni}\) for \(1\le i\le n\), \(M=n^{10}d_n\), and \(\sigma_{i,z}\) uniform on \(w^{d_i}=z^{d_i+1}\). Take \(N\) divisible by \(d_n\), \(N\ge n^3M\), and \(L(N)\ge2M\) for the envelope of G04. Use the normalized Fejér kernel in
\[
 \rho(z,w)=\frac1n+\frac{1-1/n}{n}\sum_{i=1}^{n}
                              (\Phi_{M-1}*\sigma_{i,z})(w).
\]
The degrees are below \(2M\) in \(z\) and \(M\) in \(w\), and \(1/n\le\rho\le M\). The conditional moments are analytic. The ratios \(2^n\) eventually meet G09 at any desired tolerance. For the finitely many earlier \(n\), bounded densities and the uniform sampling estimate suffice, still independently of \(N\).

**Why the tail test misses it.** The union of arcs of radius \(n/M\) about the centers occupies grid fraction \(o(1)\) and carries mass \(1-O(1/n)\). Nodes there with normalized mass at most \(A\) carry at most \(A\) times that fraction. The mass above each fixed threshold tends to one.

**Why a fixed sum of bands misses it.** For a strict band density \(p\) with relative bandwidth bounded by \(A_0\), R254 proves
\[
         \int\min\{J_N*\lambda_z,C_1p\}\,dm\le C(A_0,C_1)/n.
\]
For high first frequency use the moment gap. For low frequency count the components of \(\{p>n\}\) and use periodicity. At most one scale remains comparable. Subadditivity gives vanishing overlap for every fixed finite sum with bounded coefficients.

> This separates sufficient conditions. It supplies a positive example of approximation in (3), with no counterexample to corona division.

## 11 | Ambient budgets | Polynomial cost for conditional points

**R255 (PB1)–(PB8).** Let \(\mu\) be any torus probability. A measurable list of at most \(d\) points of the second circle at each first coordinate captures all but total mass \(r\). For \(0<\epsilon<1\), set
\[
    K=C_{m,\delta}\left(\frac d\epsilon
                              \log\frac{ed}{\epsilon}\right)^2 .
\]
If \(r\le K^{-2}\), there is \(G\in A^m\) with \(\|G\|_\infty\le K\) and \(\|1-FG\|_{L^2(\mu)}\le\epsilon\). On a compact set with at most \(d\) points per fiber one can instead require uniform error there. No moment condition is imposed.

**Separation.** A contrary dual measure \(Y\) has variation at most one, mass in variation off the list \(u\le\sqrt r\), and \(\Re\int dY>\epsilon/2\). Extend its action on row multiples to a row measure of variation \(v\le1/K\). R255 constructs bounded analytic entries from frozen disk inverses, with an outer majorant \(O\). For \(0<s_0\le1/(2d)\) and \(\xi=(s_0/100)^2\), it obtains
\[
 \left|\int dY\right|\le C_{m,\delta}
 \left[v+s_0 d\log(ed/s_0)\left(2+(v+u)/\xi\right)\right].
\]

**Changing rank.** Every \(2d\)-minor is small by the fiber rank bound and determinant expansion. Maximize \(s_0^{-k}|\det H_{I,J}|\) over sizes \(0\le k\le2d\). On minors within a factor \(e\) of the maximum, Cramer's rule and one larger minor give agreement to \(O(s_0)\). The bonus in (PB8) prevents a downward jump when an eligible minor drops out. The resulting subharmonic maximum has boundary majorant proportional to \(|O|\).

Take \(s_0=c_{m,\delta}\epsilon/[d\log(ed/\epsilon)]\), then enlarge the constant in \(K\). This contradicts separation. Arbitrarily slow decay of the uncovered mass does not suffice.

## 12 | Many atomic scales | Why a fixed ratio now suffices

**R256 (DA1).** Let \(\nu_i\in\mathcal P_z\) have its first \(d_i-1\) positive conditional moments zero and be conditionally supported on at most \(b\) points per equal \(d_i\)-cell. Assume \(d_{i+1}\ge2d_i\), \(a_i>0\), \(\sum_i a_i\le1\). For every \(\epsilon>0\), one \(K(\epsilon,b,m,\delta)\) suffices for
\[
     G\in A^m,\qquad\|G\|_\infty\le K,\qquad
     \|1-FG\|_{L^2(m_2+\sum_i a_i\nu_i)}\le\epsilon .
\]
There is no factor for the number of laws. A bounded number per dyadic band also works, by grouping. A countable sum follows by leaving slack and controlling the remaining mass with the common ambient bound.

**Local calculation.** Let \(P=p+1\). Around scale \(i\) keep \(J_i=\{j\le i:d_i\le2^p d_j\}\), of size at most \(P\). In the \(2^{-p-4}/d_j\) neighborhoods of the support of \(\nu_j\), at most \(6b^2P\) relevant points fall into a \(d_j\)-cell. Three-cell patches and G11 give Laurent corrections of size
\[
             K_p\le C_{b,m,\delta}
                   \left((P/\tau)\log(eP/\tau)\right)^2.
\]

**Why the constants close.** Use \(\tau=c\epsilon/(C_0 P)\). The term \((1+K_p)\sqrt{b\,2^{-p}}\) in (DA8) now tends to zero. Choose \(p\) first, then tighten the parameters controlling the analytic factors and their overlap. A common averaging parameter makes (DA5) hold over the full mixture. The Haar error is chosen last, after all cutoff degrees and patch bounds.

> This is an all-scale conclusion for atomic components satisfying the count and moment assumptions. It gives no such decomposition of every admissible weight.

## 13 | Product laws | One column at every first coordinate

**R257 (AP1).** Fix \(4\le p<\infty\), \(M\ge2\), and a probability \(\nu\) on the second circle. There is \(G\in A^m\) such that
\[
\begin{aligned}
 \|G\|_\infty&\le CM,\qquad \|1-FG\|_\infty\le C,\\
 \sup_{\zeta\in\mathbb T}
 \|1-F(\zeta,\cdot)G(\zeta,\cdot)\|_{L^2(\nu)}
      &\le C_p M^{-p/2}.
\end{aligned}
\]
The constants allow \(m,\delta\). The column can also meet the exchanged assertion for a second prescribed probability. Combine two columns by \(G_1+(1-FG_1)G_2\). Multiplication of the residuals preserves the order of the budget.

**Proof.** Start with the scaled Haar approximation of R143. For a positive integrable marginal majorant \(f\) as in R257, use the outer functions \(A_j\) of modulus \(\min(1,2^j/f)\). The polynomial with derivative \(30x^2(1-x)^2\) and zero constant term telescopes between consecutive \(A_j\). Factoring its differences gives coefficients bounded by \(B_j\) with
\[
 \sum_j2^{-j}B_j^2\le C/f,\qquad
             \int f\left(\sum_j B_j\right)^2dm\le C\int f\,dm .
\]
Use this in both coordinates. In the dual test (AP6), Cauchy–Schwarz with weights \(2^{j+k}\) and \(2^{-j-k}\) sums the Haar errors. The second bound handles the other two measures. Smoothing, separation and slack give the product estimate. With \(\nu\) fixed, convex separation over all first marginals gives a single column. Test the point masses.

> The quantifier is “for each \(\nu\), there is a column.” One column valid for every \(\nu\) would control the entire torus by point masses.

## 14 | Final investigation | Poisson widths with arbitrary ratios

**R258–R259.** Allow any first marginal. At each first coordinate take a mixture of at most \(d\) point masses or Poisson probabilities at radii \(1-1/T\), with centers, weights and choices measurable. All \(T\)'s belong to one fixed list of length at most \(q\) in \([1,\infty)\). For each \(\epsilon>0\), R259 (CW1) gives ambient budget \(K(m,\delta,d,q,\epsilon)\) and quadratic error \(\le\epsilon\), independent of the actual list.

**Delayed target.** With \(L=n+1\), an angular partition of degree \(\le n\) localized at the \(L\)-th roots of unity combines G13 columns. Multiplying by \(w^n\) restores analyticity. The residual \(R=w^n-FY\) is bounded and has local \(L^2\) norm at most \(C_p M^{-p/2}\) against \(J_L(w/u)\,dm(w)\), simultaneously for all \(z,u\) on the circles. For a Poisson parameter \(T\) pay the extra factor \(\max(1,\sqrt{T/L})\).

**Preserving a frozen inverse.** For \(r=1-FU\), let \(P_n\) be the smooth low cutoff of R258. Put
\[
 U'=U+Y(r-P_nr)/w^n,\qquad
               1-FU'=P_nr+R w^{-n}(r-P_nr).
\]
The quotient is analytic. A fiber where \(r=0\) is preserved. Treat \(T\)'s in decreasing order with \(n=\lfloor cT\rfloor\). The low term varies from its center value by \(O(\sqrt c)\) in the relevant norm, up to a bound fixed by \(q,m,\delta\). Each later step adds at most one dimension to the approximating subspace on a treated component.

> The final rank bound is \(d(q+2)\). R259 uses the normalized minors of G11 with this fixed rank. The residual during the updates can grow geometrically with \(q\). No uniform limit in \(q\) follows.

## 15 | Exact duality | The penalty at a finite budget

**P04, pp. 1–10 and R202–R204.** Fix a proper closed ideal \(I\subset A\) and a row \(F\) of norm at most one with an individual inverse. Let \(\mathcal P_I\) annihilate \(I\). Write \(E_{p,K}\) for the worst over these laws of the least integral of \(|1-FG|^p\) under \(\|G\|_{L^p}\le K\). Define
\[
 C(t)=\inf_{1-FY\in I}\big\|\,|1-FY|^2+t|Y|^2\,\big\|_\infty,
 \qquad b(t)=(1-1/C(t))_+ .
\]
For \(K,L>0\) the conclusions are
\[
 E_{2,L}=\sup_{t>0} b(t)(1-tL^2)_+,\qquad
                        E_{2,L}\le E_{1,K}+K/L .
\]
The common and the worst separate costs of exact division in squared quadratic norm are both \(1/\max\{t:C(t)\le1\}\).

**Derivation.** On \(H_\rho=\overline A^{L^2(\rho)}\) let \(Q_\rho\) project onto the ideal closure and let \(P_\rho=1-Q_\rho\). Put \(u_\rho=\|P_\rho1\|^2\), \(p_\rho=\|M_F^*1\|^2\). Separation of continuous majorants and two variations of a minimizing column yield
\[
 b(t)=\max_\rho (u_\rho-p_\rho/t)_+ .
\]
Here \(\rho\) ranges over all probabilities. Separating the image of the \(L\)-ball and changing measure using the projected vector give the maximum of \((\sqrt{u_\rho}-L\sqrt{p_\rho})_+^2\). Scalar optimization gives the displayed identity.

For \(C(t)>1\) the phase \(u/\bar u\) of P04 (19)–(21) tests the first norm and gives \(E_{1,K}\ge(b(t)-K\sqrt{t/C(t)})_+\). Only \(t<L^{-2}\) contributes. This proves the comparison.

## 16 | Changing norms | First moments and first-norm budgets

**Same curves, unchanged gap.** Use G04 with the full range of parent rows. P04 (8) gives
\[
 B_z^2=\lim_{K\to\infty}\ \sup_{N,F,\rho}\
       \inf_{\substack{g\in A_{\Gamma_N}^m\\ \int |g|p\,dm\le K}}
                            \int |1-fg|p\,dm .
\]
The left side is a square. The first norm appears on both the budget and the residual. At finite budgets the comparison on G15 is after the supremum over admissible laws. Uniform mean absolute error \(\le\epsilon^2/2\) at budget \(K\) would give quadratic error in norm \(\le\epsilon\) at \(2K/\epsilon^2\).

**First-norm moment tolerance.** Consider a nonempty family of pairs \((F,I)\) as on G15. Let \(s\) be the corresponding limiting uniform constrained residual from G03, with \(I\) replacing \(zA\). Impose
\[
             \left|\int h\,d\nu\right|\le r\int|h|\,d\nu
                       \quad(h\in I),\qquad 0\le r<1 .
\]
At the large-budget limit the worst integral of \(|1-FG|^p\) with an \(L^q\) budget is the same for every \(1\le p<\infty,\ 1\le q\le\infty\). It is zero for \(s\le1\), one for \(s=\infty\), and \(\mathcal D(1/s,r)\) otherwise. P04 (4) defines this disk extremum using positive polynomial densities. It equals \(1-a^2\) at \(r=0\) and equals one exactly for \(r\ge a\), with \(a=1/s\).

**Proof route.** The disk reduction bounds an analytic argument by \(\arcsin r\). A power maps the sector into a half-plane. P04 (24) and a matching density give order \((1-a)^{1-(2/\pi)\arcsin r}\) for fixed \(r\) as \(a\uparrow1\). The converse transports extremal probabilities and uses Hölder duality. The upper estimate permits one ambient column for all the laws of each fixed pair.

## 17 | Changing moments | A tolerance that detects equality

**R212–R214.** Change the tolerance to \(|\int h\,d\nu|\le r\|h\|_{L^2(\nu)}\) on \(I\), or equivalently \(\|Q_\nu1\|\le r\), \(0\le r\le1\). With \(u_\rho,p_\rho\) as on G15, put
\[
 \Phi_r(u)=
 \begin{cases}
 \sqrt{(1-r^2)u}+r\sqrt{1-u},&u\le1-r^2,\\
 1,&u\ge1-r^2 .
 \end{cases}
\]
At fixed \(K>0\), the worst \(b_K(F,\nu)\) over these laws equals \(\max_\rho(\Phi_r(u_\rho)-K\sqrt{p_\rho})_+\).

**Proof of the angle bound.** For a unit separating vector \(y\), set \(\rho=|y|^2\nu\). Multiplication by \(y\) is an isometry into \(H_\nu\), sending ideal closure into ideal closure. Thus \(\|P_\nu y\|\le\sqrt{u_\rho}\) and \(\|M_F^*y\|\ge\sqrt{p_\rho}\). The largest inner product of the two pairs of component norms is \(\Phi_r(u_\rho)\). R212, §2 proves attainment through a bounded invertible multiplier at an optimizing law. The isometry there is onto, a point needed for the reverse inequality.

**Large budgets.** For the family, residual powers and budget exponents on G16 the limiting worst integral in R213 (QMS1) is
\[
 \begin{cases}
 0,&s<1,\\
 r^2,&s=1,\\
 \Phi_r(1-s^{-2})^2,&1<s\le\infty .
 \end{cases}
\]
R214 recovers the whole fixed-pair calculation from \(C(t)\) by convex duality.

> For any fixed \(0<r<1\), a bound strictly below \(r^2\) for the full family would force \(s<1\). No such bound was proved. The first-norm moment tolerance on G16 behaves differently at equality.

## 18 | A single law | Encoding the tests without losing the budget

**P03, Theorem A and R071–R072.** Write \(\mathcal P_0\) for the probabilities representing evaluation at the origin. This is a smaller class than \(\mathcal P_z\). Write \(b_K(F,\lambda;h)\) for the error with target \(h\). There is one \(\nu\in\mathcal P_0\) such that for every finite algebra row and \(K\ge0\),
\[
 \sup_{\lambda\in\mathcal P_0} b_K(F,\lambda)
          =\limsup_{M\to\infty}b_K(F\circ\pi_M,\nu),
              \qquad\pi_M(z,w)=(z^M,w^M).
\]
For **each arbitrary** torus probability \(\lambda\) there is a weakly null sequence \(e_j=(z^{N_j}-w^{N_j})/\sqrt{2\epsilon_j}\) of asymptotic norm one in \(L^2(\nu)\) such that simultaneously for all \(F,K,h\),
\[
             b_K(F,\lambda;h)=\lim_j b_K(F,\nu;e_jh).
\]

**Proof route.** Insert positive polynomial factors at separated frequencies in a product construction. The first kind preserves target one after a power substitution. The second uses two signs, holding the row fixed and changing the target. P03, pp. 17–21 checks convergence of both the ordinary norm and the norm of the analytic projection. The latter controls the dual formula for moving optimizers. The schedule treats a countable dense set first. Page 22 identifies the individual inverse cost with the reciprocal essential minimum modulus of \(M_F^*\) on \(H_\nu\).

**Scope of the separation.** The same law can be carried by a Borel set null for the signed analytic process measures and Jensen measures specified on P03, p. 2. The process test includes fixed positive upper and lower sampling bounds. The argument uses the fractional estimates and potential construction on pp. 4–16.

> The uniform lower bound for the essential minimum modulus remains open. A universal space for testing does not itself give a bounded right inverse.

## 19 | Finite models | What a finite calculation can establish

**Triangular tests.** In R006 take any strictly upper triangular contraction \(S=(s_{ij})\) of order \(d\), the forward nilpotent shift \(J_h\), and any positive \(M\). Put
\[
 U=I_d\otimes J_h^M,\qquad
 V=\sum_{i<j}s_{ij}e_i e_j^*\otimes J_h^{1+j-i},\qquad P=I-UU^* .
\]
These commute and are contractions by diagonal conjugation on the circle and truncation. At fixed \(F,K\), the worst \(b_K\) on \(\mathcal P_z\) is the supremum of \(\|Py\|-K\|F(U,V)^*y\|\) over these tests and \(\|y\|\le1\). The reciprocal of the individual uniform inverse cost uses instead the infimum of \(\|F(U,V)^*y\|\) on unit vectors. R006 (T2)–(T9) gives the two transfers. R103–R105 give positive matrices, kernel duality and a rectangle moment problem.

**A finite matrix on each curve.** Take \(c=N(N-1)\), \(p=|a|^2\) with \(a\) outer and invertible, and \(S\) now the shift truncated below \(c\). Let \(X\) span the allowed monomials below \(c\), \(X_a=a(S)X\), \(u=P_{<c}a\) and \(R=f(S)|_{X_a^m}\). The dimension of \(X_a\) is \(c/2\). For \(e_K=\inf_{\|v\|\le K}\|u-Rv\|\), R132 proves
\[
                      b_{K+D(1+K)}\le e_K\le b_K ,
\]
where \(D=D(m,\delta)\) is a disk inverse bound. Indeed \(aH_{\Gamma_N}=X_a\oplus t^cH^2\). Lift \(v\) by \(v/a\) and correct the tail by a disk inverse, since every exponent from \(c\) onwards is allowed.

> R132 (RM3) asks for uniform decay of the projection of \(u\) on the small singular values of \(R\). Surjectivity at each finite size gives no such decay by itself.

## 20 | Structured rows | Full bounds with additional hypotheses

**Frequency rectangles.** R124 starts with wide separations. R126–R130 remove intermediate gap and growth conditions. In the final polynomial statement R130 (EK13), let \(F=F_0+\sum_t D_t\) with \(F_0\) constant and
\[
\begin{gathered}
 \operatorname{supp}\widehat D_t\subset[p_t,U_t]\times[q_t,V_t],\\
 p_{t+1}\ge(1+\eta)U_t,\qquad q_{t+1}\ge(1+\eta)V_t,\\
                  \min(U_t/p_t,V_t/q_t)\le A_0 .
\end{gathered}
\]
Endpoints are positive integers and \(\eta>0\) is fixed. The final row has the original bidisk gap. It has an algebra inverse bounded in terms of \(m,\delta,\eta,A_0\), independently of the number of rectangles. The narrower coordinate may alternate.

**Proof route.** One-coordinate extraction estimates the individual steps. An extra polynomial entry repairs small values of intermediate rows and vanishes at the endpoints. The recurrence of A033 is corrected by exterior terms in the kernel of the final row. R130, §§1–5 uses the projected square bounds on both sides. Its §6 checks the hypotheses for the displayed supports. R125 shows why arbitrary smooth directional cuts cannot simply be assumed to meet these bounds.

**Other structural results.** R016–R020 treat variation, peak conditions and derivative control by finitely many graphs. R107–R112 use moving disk levels, including stable reflections of fixed bidegree. R118–R123 treat auxiliary rows, trace class slices, rotations and tail energies. R133–R134 group exponents by residues modulo an arbitrary root degree. The polynomial relation in the grouped variable still has fixed degree.

> These are different restrictions on the parent or the auxiliary equation. In particular a bound for a delayed power or a quotient by a polynomial relation is weaker than a bound for the inverse of the unrestricted row.

## 21 | Graph ideals | One orientation and the cost of delay

**Power transfer.** Put \(s=S_z=S_w\). P01 (11) gives, for \(D>n\ge0\) and any fixed slack \(\epsilon>0\),
\[
\begin{gathered}
 FG+z^DH=z^n,\qquad \|H\|_\infty\le s+\epsilon,\\
 \|G\|_\infty\le C_\epsilon
                (1+\log(1+D/(n+1)))^\gamma,\qquad 0<\gamma<1.
\end{gathered}
\]
Hence the budget is uniform at bounded relative delay. Under \(s\le1\) every positive logarithmic exponent works with its own constant, by the near-segment polynomial and recurrence on P01, pp. 15–16. Sending that exponent to zero does not keep the constant fixed.

**Several graphs with one orientation.** R173 fixes \(b\ge1\) and takes the closed ideals generated by \(\prod_{i=1}^b(w-t_i(z))\) for all disk algebra contractions \(t_i\). The worst limiting coefficients for this family equal \(s\) and \(B_z\). Collisions are allowed, with the product imposing multiplicity. Average the dyadic angular differences over offsets to make their absolute sum nearly one. Combine the local lifts before taking the budget limit. The list of zero graphs gives the lower bound. The required budget can depend on \(b\).

**Arbitrary root degrees.** For \(g=\prod_{i=1}^b(w^{d_i}-t_i(z))\), fixed \(b,c>0\), fixed nonnegative integer \(L\), and integer \(h\ge c\max d_i\), R174 (RG1) gives
\[
 w^h(1-Q)=FG,\qquad Q\in w^{Lh}gA,\qquad \|Q\|_\infty\le s+\epsilon
\]
with a uniform bound for \(G\) depending on the fixed parameters. No norm is claimed for the factor after division by \(g\). R175–R178 examine the low coefficients, binomial overlap and local Laurent budgets.

> It is the preceding power \(w^h\) that pays for the unbounded root degrees in this statement.

## 22 | Conditional gain | Crossing the two coordinates

Assume \(s>1\). Put \(r=1/s\), \(d=\sqrt{1-r^2}\). For a unit sequence \(x\) with \(\|M_F^*x\|\to0\), separate coordinate estimates give \(\liminf\|M_{zw}^*x\|\ge r^2\). R058 studied the extra hypothesis of equality (JS1). **R235 rules out that extra hypothesis.** This does not exclude \(s>1\).

**Quantitative form.** R237 considers \(p(z)q(w)A\) for finite Blaschke products of degrees \(1\) through \(D\) and \(1\) through \(B\). For some \(t_0=t_0(m,\delta,r)>0\) its conclusion is
\[
   s\le\sup_{D,B}S_{D,B}\le R_*=\frac{s^2}{\sqrt{1+t_0^2}}<s^2 .
\]
The supremum in degree is **after** the budget limit. At \(s=1\) the coefficient is one by multiplication and inclusion.

**Why equality is lost.** Let \(\gamma\) be a subsequential limiting norm of \(M_{pq}^*x\), \(t=\sqrt{\gamma^2/r^4-1}\) and \(\Delta=r^2t^2+2dt\). Localization of the two defects gives a square summable array of one-dimensional coefficient profiles. R235 (CL2) uses the finite-output disk theorem of Treil and Wick on each profile. R237 (DG10)–(DG11) yields, with that scalar-output bound \(C_1\),
\[
 \begin{aligned}
 1&\le(1+C_1)E_0(t)+C_1t,\\
 E_0(t)&=\frac{(1+2r)t}{1-r}
         +\frac{r(2\sqrt{\Delta}+2rt)}{(1-r)^2}.
 \end{aligned}
\]
The right side in the first inequality starts at zero and increases strictly. Its level one defines \(t_0\). Using rank one at the last step removes degree dependence from this margin.

> The denominators degenerate as \(r\uparrow1\). There is no strict estimate at equality in this computation.

## 23 | Conditional gain | Moving delays before the budget limit

**R240 (MDG1).** For fixed \(C\ge1\) and \(\epsilon>0\), take integers \(n,k\ge0\), \(1\le D\le C(n+1)\), \(1\le B\le C(k+1)\). Under failure use \(R_*\) from G22 when \(s>1\) and \(R_*=1\) when \(s=1\). There is one \(K(m,\delta,C,\epsilon)\) for
\[
 z^nw^k=FG+z^{n+D}w^{k+B}H,\qquad
         \|G\|_\infty\le K,\quad \|H\|_\infty\le R_*+\epsilon .
\]
The added powers can now vary before taking the budget limit. Their ratios to the initial scales are controlled.

**From sequences to exact identities.** Write \(a=z^nw^k\), \(p=z^D\), \(q=w^B\). On singular vectors \(y\), normalize \(M_a^*y\) only on a subsequence where its norm stays away from zero. The other case is immediate. P01 (11) gives the required approximate eigenvalue relations at bounded relative scales. Integrating normalized geometric sums of lengths proportional to the degrees replaces the finite partitions of R237. Take sequence limits first and decrease the localization error afterwards.

The resulting inequality \(\|M_a^*y\|^2\le R_*^2\|M_{apq}^*y\|^2+o(1)\) gives an operator estimate with a small multiple of the identity. Factorization and separation give \(a=FG+apqH+E\) with small uniform \(E\). Use the auxiliary identity \(a=FY+a^2L_0\) of bounded cost. The identity
\[
       a(1-pqH)=FY(1-pqH)+aL_0(FG+E)
\]
allows division by \(1-L_0E\) with arbitrarily small loss.

**R241.** Two angular decompositions extend \(s\le S^\pm_{d,b}\le R_*\) to fixed products of \(d\) graphs in one orientation and \(b\) in the other, even with collisions. The budget can still depend on both counts.

## 24 | Equality under failure | Why a slice becomes an indicator

**Assume \(s\le1\) and a failure test.** P01 (19) uses probability laws \(\mu\) with Haar first marginal, admissible rows \(F\), and error rows \(E\) satisfying
\[
 \operatorname*{ess\,sup}_{\zeta}\|E\|_{L^2(\mu_\zeta)}\le\rho\to0,
 \qquad \int(F-E)G\,d\mu=0\quad(G\in A^m).
\]
One can smooth a law and its annihilator together, choosing the kernel separately for each row. For a pure shift write \(H_\mu=H^2(\mathcal W)\) in Wold coordinates, \(1\leftrightarrow X\), and \(M_g\leftrightarrow A_g\). Then \(\|X\|=1\) almost everywhere on the circle. Write \(d\mu_b=P_b(\zeta)d\mu\) and \(x_b=\|X(b)\|^2\).

**The squeeze in P01, pp. 18–20.** By A096 choose \(Q_b=FH_b\) with \(Q_b(b,w)=1\), \(\|Q_b-1/2\|_\infty\le1/2+o(1)\) and \(\rho\sup_b\|H_b\|_\infty=o(1)\) by a slow diagonal choice. Let \(J=\int |Q_b|^2d\mu_b\) and \(a=\int Q_b\,d\mu_b\). Analyticity and the annihilator give
\[
 x_b\le J\le\Re a+o(1)\le\sqrt{Jx_b}+o(1).
\]
Thus \(J=x_b+o(1)\) and \(A_{Q_b}X\) is close in Poisson square mean to \(X(b)\). The same pairing gives \(\int Q_b^2d\mu_b=a+o(1)\). The disk bound then forces \(\int\operatorname{dist}(Q_b,\{0,1\})^2d\mu_b=o(1)\), uniformly in \(b\).

> Here \(x_0=o(1)\), whereas \(x_{r\zeta}\to1\) almost everywhere as \(r\uparrow1\) for each fixed test. The boundary limit is not asserted uniformly in the sequence.

## 25 | Equality under failure | A necessary integral over all scales

**R002 (P1)–(P15).** More generally let \(x\leftrightarrow X\) be unit vectors with \(\|M_F^*x\|\to0\) on regular weighted spaces. Use the shift \(U=M_z\) or \(M_w\). Each density is bounded above and below by positive numbers, which may vary with the test. Assume \(s\le1\). For contractive algebra rows \(g\), set
\[
          D_g(b)=X(b)^* A_g(b)-\mathbb E_b[X^*A_g].
\]
Here \(\mathbb E_b\) is Poisson averaging. R002 strengthens P01 (20) to a common nontangential maximal bound tending to zero in \(L^2\). In physical space \(P_N=1-U^N U^{*N}\) satisfies \(\|P_Nx-\mathbf1_{E_N}x\|_2=o(1)\) for suitable sets and moving \(N\), simultaneously on a fixed finite list as specified there.

**An obstruction to failure.** Let \(A=A_F\), \(D=D_F\), \(\ell(b)=\log(1/|b|^2)\), \(dA_0=dx\,dy/\pi\). The frozen disk inverse gives \(\|A(b)^*v\|\ge c_\delta\|v\|\) with the fixed length understood. Failure would require
\[
        \liminf\int_{\mathbb D}\ell\,\|A'(b)D(b)^*\|^2\,dA_0(b)
                          \ge c_\delta^4/4 .
\]
Indeed for \(h=P_+(A^*X)\), \(\bar\partial D=X'^*A-h'^*\) and \(\partial\bar\partial D=X'^*A'\). Green's formula at finite radius and Cauchy–Schwarz bound the mixed term by twice the square root of the integral. R002 treats passage to the boundary separately when it is finite.

> R039–R040 control packed directions and the scalar norm gradient. These estimates have no free summation over the unrestricted operator rank in this integral. A uniform strict upper bound below the displayed threshold is missing.

## 26 | Equality under failure | What holds on all adaptive intervals

**Exact geometry, R224.** With \(H=\overline A^{L^2(\mu)}\) put \(K=H\ominus zwH\). For \(\beta_b(z)=(z-b)/(1-\bar b z)\) and \(d\mu_{b,c}=P_b(z)P_c(w)d\mu\),
\[
           H=K\ \oplus_{\mu_{b,c}}\ \beta_b(z)\beta_c(w)H .
\]
Indeed \(\beta_b\beta_c P_bP_c\) equals \(zw\) times an invertible algebra function. The complementary space is fixed while its inner product changes. R224 gives the exact residual projection and a telescoping identity.

**An interval comparison, R223–R225.** Assume \(s\le1\) and the regular dual tests, tilted path law, disintegration and conditional exit hypotheses of R223. Use an arbitrary finite increasing chain of joint observations \(\mathcal F_i\) as there. Let \(Q_i\) project onto the corresponding joint subspace, \(X_i=Q_i1\) and \(Z_i=Q_iF^*\). For \(Y=X,Z\) write
\[
 A_i^Y=\sum_{l=1}^i\mathbb E[|Y_l-Y_{l-1}|^2\mid\mathcal F_{l-1}].
\]
If \(K_0\ge1\) is a disk inverse bound with slack, put \(c_*=(2K_0+K_0^2)^{-1}\). Uniformly in chain length,
\[
 \mathbb E\max_{0\le i\le j\le n}
 \big\{c_*^2(A_j^X-A_i^X)-(A_j^Z-A_i^Z)\big\}_+=o(1).
\]
The proof first compares any two stopping times, using the near-real slice multipliers to control commutators. The Snell envelope and Doob's inequality then control the maximum without adding an error for each interval.

> These are sums of conditional expected squares. The bound is one-sided. R225 does not force the total \(Z\)-energy to be small. That missing upper control prevents a contradiction.

## 27 | Equality under failure | Concentration, actions and missing mass

**Which measures can be singular tests?** R093 assumes \(s(m,\delta)\le1\) and \(|\int FG\,d\mu|\le\rho\|G\|_{L^2(\mu)}\) with \(\rho\to0\). Even for arbitrary marginals, on this one sequence of laws it gives
\[
      \int\sup_{\omega\in\mathbb T}
                   \mu_\zeta(\{\omega\})\,d\mu_1(\zeta)=o(1).
\]
For degree at most \(D\) in \(w\), the version for the maximum of the \(D+1\) cell masses in R093 (AN3) uses \(s(m,\delta/4)\le1\). The weaker gap is an additional assumption. R081–R095 track changes of level and the physical measures. R179–R201 examine the stopped labels, the analytic kernel and compatibility of the row and its inverse.

**Normal actions.** R229 works for pairs under failure. R230 controls mixed terms for specified actions under the non-strict endpoint. R231 derives an exact delayed identity for the moving monomials specified there,
\[
 p(1-\beta_b(p)H_0)=FG,\quad
 \|H_0\|_\infty\le1+\epsilon,\qquad
 \|G\|_\infty\le C_{m,\delta,\epsilon}.
\]
Division by \(p\) would require information absent from this identity. R232 distinguishes an absolute error from an exact lift. R233–R234 add a Carleson criterion and control of interior spectral bands. The dispersed component is still possible.

**Why fixed ranges are insufficient.** The unit boundary columns
\[
 X_n(t)=n^{-1/2}(t^2,t^4,\ldots,t^{2^n})^{\mathsf T}
\]
have zero center value and total increase one. Each dyadic band carries only \(O(1/n)\) of the squared norm. This illustration in P01, p. 20 does not construct a failure test.

> A bound on a fixed number of bands, even for moving bands, leaves open accumulation over an increasing number of scales.

## 28 | A test of generality | Why the target matters

**R242–R245.** Suppose \(u\in A\), \(u(0,0)=0\), \(\|u\|_\infty<1\), and \(u^a|u|^2\in A\) on the boundary for a fixed integer \(a\ge1\). Set \(q=\Re((1+u)/(1-u))\). R245 gives exact Hilbert division of one in \(q\,dm_2\) with budget \(K_0(1+8a)\) from the product Hardy bound \(K_0\).

For \(x=\sin^2\theta>0\) and dyadic \(k\), \(p_k(x)=\sin^2(k\theta)/(kx)\) is polynomial of degree \(\le k-1\). The identity
\[
 xp_k^2=p_k/k-p_{2k}/(2k)
\]
telescopes. Use \(x=1-|u|^2\), \(v=u^a\) and \(g=1-u\). The powers of \(v\) make \(g v^{k-1}p_k(x)\) and \(v^k x p_k(x)/g\) analytic. R245 (DP3) bounds the two square sums after treating the remainder. Divide the second list by the row on the Haar space and sum against the first.

**R246.** For any positive trigonometric polynomial density \(p\) of degrees at most \(n\), put \(e=z^Lw^J\), \(L,J>3n\), \(u=e(1-tp)\), \(0<\epsilon=t\|p\|_\infty<1\), and \(h_t=(1-e)/\sqrt{2t}\). The degree condition holds with \(a=2\), yet
\[
 \left|b_K(F,q\,dm_2;h_t)-b_K(F,p\,dm_2)\right|
      \le\sqrt{\epsilon/2}+1-\sqrt{1-\epsilon/2}.
\]
Indeed \(q|1-u|^2/(2t)=p(1-tp/2)\). Multiplication by the normalized \(1-u\) is unitary between those weighted spaces. The gap in frequencies bounds the change of target, and rescaling handles the density comparison.

> A success for target one cannot be applied freely to these two monomials. The latter retain the general weighted test at the very same budget.

## 29 | Earlier collection | The independent limit in Theorem D

**A008, A087 and A093.** For \(p=zw\), let \(h=\exp(-(1+p)/(1-p))\). In the earlier reduction take a fixed bounded holomorphic row \(R\), \(F=R\circ\Psi\) for the fixed map of A008, §7, and \(M_a\) the infimum of the joint column norm in
\[
                       FG_a+hH_a=h^a,\qquad 0<a\le1 .
\]
A087, §23 gives \(M(R)=M((F,h))=\lim_{a\downarrow0}M_a\), allowing infinity. An inverse at target one multiplies by \(h^a\). Conversely bounded columns on a sequence \(a_j\downarrow0\) have a locally convergent subsequence by normal families. Its limit solves the target one equation. The map reduction returns to the original row.

A093, pp. 17–18 gives
\[
 \|H_a\|_\infty\le C_\delta,\qquad
 \|G_a\|_\infty\le C_\delta(1+\log(1/a))^\gamma,
 \qquad 0<\gamma<1 .
\]
The upper bound grows. It proves neither boundedness of the optimal costs along a sequence nor divergence of those costs.

**Translated generators.** For the coefficient \(D(c)\) with generator \(\beta_c(h)\) in A098, under failure the outer-circle condition \(\liminf_{|c|\to1}D(c)=1\) is equivalent to the non-strict endpoint. At equality under failure \(D(c)=1/|c|\) for \(c\ne0\). This bound degenerates at zero.

**Another order of limits.** If \(B_{N,K}\) tests measures annihilating \(z^NA\), P01, p. 17 gives under failure
\[
 \sup_N\lim_{K\to\infty}B_{N,K}=\sqrt{1-s^{-2}},
 \qquad \lim_{K\to\infty}\sup_N B_{N,K}=1.
\]
Here \(N\) changes the ideal. In G04 it changes the curve while \(zA\) stays fixed.

## 30 | Status at pause | What the record leaves unresolved

**The weighted problem.** G04 and G16 are equivalent ways to ask whether \(B_z=0\). A solution must control every allowed parent and every admissible density at one budget for the requested precision. G06–G14 treat different families beyond the cell tail. None gives a uniformly controlled covering or approximation of the whole class.

**The strict problem.** Under failure, the non-strict conclusion would leave \(S_z=1\). The comparison in G26, the lower bound in G25 and the angle in G17 locate the missing estimates in different ways. None gives the required strict inequality. The gain in G22–G23 is conditional on \(S_z>1\) for its strict part.

**The direct problem.** G29 records a separate limiting argument for the original row. A power of a logarithm with any fixed positive exponent is insufficient to pass to the constant right side with a common norm bound.

**Limits of examples.** R038 and R125 test projections or cutoffs. R163 has commuting symbols but lacks a gapped scalar corona row. R198 has noncommuting disk matrix blocks. R210 gives a sharp band loss for symmetric Hankel contractions. R250 gives growth at least \(c D^{1/4}\) for a specified paraproduct at degree scale \(D\) and first frequency one. R254 defeats a sufficient band cover while its weighted estimate succeeds. None furnishes a counterexample to the full problem.

**Where the proofs are.** The reader links every G chapter to the relevant A papers, P supplements and R drafts. The chronological map preserves the complete sequence of investigations. The original sources, prior proof map, nine calculation scripts and release checksums accompany it. Numerical calculations have only the scope stated in their drafts.

> **Research paused after R259.** This is an organized record of working proofs and their dependencies. Unrestricted approximation, the exclusion of equality under failure, and the full bidisk corona problem remain unresolved here.
