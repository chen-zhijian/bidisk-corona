# The bidisk corona problem · Results and proof routes after R609

## 53 | Overview | What changes after R433

**Status on 28 December 2026.** The record ends at R609. The full bidisk corona problem remains unresolved here. This third guide covers 176 new drafts. It explains how to read their statements and where the proofs use their hypotheses. These are working arguments from AI-assisted research and await independent mathematical review.

## One bound before all the data

Let \(A=A(\mathbb D^2)\) be the uniform algebra of functions continuous on the closed bidisk and holomorphic inside. Use Euclidean row and column norms and put
\[
 C_F=\inf\{\|G\|_\infty:G\in A^m,\ FG=1\},\qquad
       0<\delta\le |F(z,w)|\le1\quad ((z,w)\in\overline{\mathbb D}^2).
\]
For fixed length \(m\) and gap \(\delta\), the issue is a single finite upper bound for \(C_F\). Each individual inverse exists by the character argument in R434. Uniformity would pass to bounded holomorphic rows by dilation and normal families. The converse uses dilation of a bounded inverse, uniform continuity of the given algebra row and division by a scalar uniformly close to one. Length one is immediate.

The difference between the two thresholds in G03 and G52 persists. The laws for \(B_z\) annihilate \(zA\). Use \(L^2(\nu)\) for both the residual and the algebra column, where \(\nu\) is the chosen probability law. The residual has no ideal constraint. For \(s=S_z\), impose \(1-FG\in zA\) and use the uniform norm for the column and residual. As the common budget increases,
\[
 B_z=0\ \Longleftrightarrow\ s\le1,\qquad
 s<1\ \Longleftrightarrow\ \sup_F C_F<\infty .
\]
Thus even an unrestricted approximation theorem of the first kind would leave an equality case. G83 compares the precise strict test with the later reductions.

## How to use the third volume

**For positive division results**, start with G57 on moving covers and G71 on doubling measures. R450 allows all Poisson widths in its ordered family with uniform local multiplicity. R529 and R532 together give a common linear second-norm solution for pairs under doubling and a strict Fourier cone condition. G78 and G79 explain how much additional angular freedom is used to construct other inverses.

**For equivalent tests**, compare G54, G67 and G77. R436 measures the extra correlation that would be needed beyond three trace columns. R501 moves the extension problem to finite jet duals. R580 reduces the full uniform question to a Hardy space estimate on a cycle with a perfect matching. In each case one still has to prove the uniform estimate. G58 explains a separate radial limit where a growing bound is insufficient.

**For limits on proof methods**, G55 separates two energies, G63 records sharp exponents, G73 and G74 follow the probability at the actual rectangular cuts, and G80 tests simple potential formulas. G81 treats smooth branching curves. G82 ends with R609, where moving product laws suffice on specified oppositely ordered frequency bands. The last example tests the ordering assumption for those laws.

The guide groups proofs by subject. The proof map lists every draft in order. Volume I contains R001–R259, volume II contains R260–R433 and volume III begins at R434. Equation tags are local to a draft. Search for a tag and its code together, for example R609 and CM2. Earlier guides retain their dates, so read their open questions alongside G83.

## 54 | The slice and its tests | What a mixed column can detect

## Original and rescaled rows

R434 checks what survives the perturbations of G51. On the sequence selected under failure in R199 the gap may drop to \(\delta-o(1)\). Put \(M=C_F\to\infty,\ H=MF,\ q=(1+\log M)(1+\log(1+\log M))^2\). For pairs let \(Hg=1,\ \|g\|_\infty\le2\). The lift \(HD_i=g_i\) costs \(O(q/M)\). In a unital completely contractive representation \(\pi\), set \(T=\pi(H)^*\). If every entry of \(U\) commutes with the two represented entries, then
\[
       \|\pi(g)^*U^*x\|\le C(q/M)\|U\|\|Tx\|.
\]
Only the original entries have to be commuted in this factorization. On an exact norming law, passing to the minimum in the second norm gives (COB3) at the vector \(1\). This excludes cancellation there up to \(\|U\|=o(M/q)\). The bound in (COB4) on all vectors costs \(C_{\eta,n,\delta}q^{n-2}\) for radius \(M^{1-\eta}\), \(0<\eta<1,\ n\ge2,\ n\eta>1\). Rescaling an inverse of \(H\) back to \(F\) introduces \(M\).

## Low and high inputs

For a parent \(F_*\), torus probability \(\sigma\) and interior point \(a\), let \(\mathcal L_a\) consist of continuous boundary functions analytic in the second variable whose trace at \(w=a\) is analytic in the first. R435 optimizes the real integral of \(F_*(pG+qD)\) over \(G\in A^m,\ D\in\mathcal L_a^m,\ \|[G,D]\|_\infty\le1\). Call this value \(C(p,q)\). On the constructed \(k\)-radius templates the one-coordinate mixed test can be made arbitrarily close to
\[
 \max_{x\in\Delta_k}\frac1k\sum_{i=1}^k C\left(\sqrt{\sum_{j<i}x_j},\sqrt{x_i}\right),
 \qquad \Delta_k=\{x_j\ge0:\ \sum_{j=0}^k x_j=1\}.
\]
The two energies come from compression to earlier and current bands. The converse construction uses a single analytic matrix for all radii.

## The four-column formula and its margin

R436 takes \(x,y\in\Delta_k\) with cumulative sums \(U_i,V_i\). At stage \(i\) the four weights are the square roots of
\[
     (U_{i-1}V_{i-1},\ x_iV_{i-1},\ U_{i-1}y_i,\ x_i y_i).
\]
The corresponding columns lie in \(A,\mathcal L_a,\mathcal R_b,C(\mathbb T^2)\), componentwise, where \(\mathcal R_b\) interchanges coordinates. The joint operator bound is one. Maximizing the mean of the four-column optima gives \(W_k\). Dropping the first term gives \(W_k^+\). The remaining squared weights telescope to at most one, so \(W_k^+\le\int |F_*|\,d\sigma/\sqrt k\). The difference is at most the first-column optimum, equal to \(1/C_{F_*}\) on an exact norming law.

In (FTC4) both values are approximated simultaneously by the actual mixed test and its three-column observable. The construction separates carrier frequencies, controls the sixteen Gram entries uniformly in column dimension, and realizes the converse by shifts. A margin \(\tau>0\) in (FTC8) at one fixed \(k\ge2\) across the stated class therefore gives \(C_{F_*}\le1/\tau\). A uniform inverse bound gives such a margin for large enough fixed \(k\). R437 shows why taking just the larger separate trace norm loses information, even for \((c,\sqrt{1-c^2}zw)\) on the equally weighted cross \(z=1\) or \(w=1\).

## What non-strict approximation buys

Assume \(s\le1\). In R438 write \(\mathcal N(e)\) for one plus the least common budget, at least one, making \(1-FV\in zA\) lie within \(e\) of \([0,1]\). Finiteness for every \(e>0\) is equivalent to the assumption. For \(D>n\ge0\), set \(L=1+\log(1+D/(n+1)),\ T=1+\log(1+\log L)\). Then \(z^n=FG+z^D H\), with \(\|H\|\le1+\eta\) and \(\|G\|\le C(\Lambda_\eta+\mathcal N(c/T)+1+\log T)\) for \(0<\eta\le1\). Here \(\Lambda_\eta\) includes the slice budget at slack \(\eta/16\) and \(1+\log(1/\eta)\). Keeping the terminal residual in (NRB5) absorbs the error in a balanced recursion. R439 applies it on \(k\) possibly overlapping bands. The sum of norms of the columns multiplying conjugate powers stays bounded at fixed tolerance. The analytic term still costs \(O(\mathcal N(c/T_k)+1+\log T_k)\) for \(T_k=1+\log(1+\log(2k))\), and the joint disk input in (BMC2) costs \(\sqrt k\).

## 55 | The slice and its tests | Which laws can witness failure

## The law and the row have to occur together

R428 exhibits large matching blocks after removing finitely many moments. To test saturation, R440 keeps the same parent when comparing those moments with division. Let \(s\ge1,\ a=1/s,\ 0<r<1\). Suppose \(|\int v\,d\nu|\le r\|v\|_{2,\nu}\) on \(zA\) and the residuals for every sequence \(h\|J\|_\infty\to0\), \(h\downarrow0\), have lower limit at least the extremal error \(E(s,r)\) of R428. Then
\[
 \sup_{\|J\|_\infty\le1}\left|\int zFJ\,d\nu\right|\to0,\qquad
 \sup_{v\in zA,\ \|v\|_\infty\le1}\left|\int v\,d\nu\right|
 \ge\begin{cases}r^2-o(1)& r<a,\\ a-o(1)&r\ge a.\end{cases}
\]
The first assertion tests variations of an extremal residual. The second retains a positive analytic moment.

For \(\Theta\in A\) inner with \(\Theta(0,0)=0\), the laws \(P_b(\Theta)dm_2\), \(0\le b<1\), admit a common bounded approximation with product Haar \(m_2\), for each choice of the data. The budget depends only on \(m,\delta\) and tolerance, uniformly in the inner function and \(b\). The proof uses unweighted fourth-norm division and analytic truncation, then applies them to the Poisson factor. Identity (SPE4) tests \(v(1-FJ)\). Thus closeness in the dual of \(zA\) to these model laws precludes the stipulated saturation, even when matching ranks alone allow it.

## A relative estimate sees smaller sets

Write \(C_\sigma(z,w)=\int[(1-z\bar\zeta)(1-w\bar\omega)]^{-1}d\sigma\). R441 starts with
\[
 \left|\int FJ\,d\sigma\right|\le h\int |J|\,d\sigma \quad(J\in A^m).
\]
If \(2\Re C_\sigma-1\ge-D\) in the bidisk, \(D\ge0\), then \(h\ge c_{m,\delta}/\log^2(2+D)\). Smoothing preserves the premise up to arbitrarily small relative error. The signed density with the same analytic moments becomes a normalized positive real part after a constant shift. A scale is selected before applying the relative inequality. Absolute size of the test integral may be small. On an exact inverse law \(h=1/C_F\), so the negative part, if bounded, must reach at least \(\exp(c\sqrt{C_F})-2\). Measures with the analytic moments of a positive law without strictly mixed frequencies have \(D=0\).

## Two distinct derivative tests

Given a sequence of regular P01 (19) laws with conditional error \(\rho\to0\), R442 builds another at the same length and gap with arbitrarily large forward energy in the harmonic Toeplitz metric. A diagonal summand gives a logarithm before composition and regularization. This conditional obstruction concerns the metric connection in (HFE2).

R443 instead uses the Wold symbols at hypothetical failure with \(s\le1\). Along Brownian paths let \(R_I,H_I,N_I\) integrate \(\|X'\|^2,\|A'D^*\|^2,\|A'\|_{\rm op}^2\) in the time convention of (PC1), with \(X\) the vector of \(1\), \(A\) the row symbol and \(D=X^*A-P[X^*A]\). For \(AA^*\ge c^2I\) the full \(R\) tends to one in second mean, while
\[
   \sup_I(c^4 R_I/4-H_I)_+\to0,\qquad
   \sup_I(c^4 R_I/2-\rho N_I)_+\to0
\]
in probability. The intervals can depend on the entire path. The signed Koszul identity retains the small error in the second inequality. A contradictory upper bound on a positive fraction of paths remains missing.

## 56 | Weighted approximation | Counting singular directions with one shift

## How large an obstruction would have to be

Assume \(d=B_z>0\), so \(s=S_z>1,\ r=1/s,\ d^2=1-r^2\). R444 starts with the actual curve weight \(p=|a|^2\) in P01 (3). Take any \(q(N)\to\infty\) with \(q=o(N^{1/4})\), and choose
\[
 \gamma>1-(2/\pi)\arcsin r,\quad h\downarrow0,\quad
 D\ge1,\quad h[1+\log(2+D)]^\gamma=o(1).
\]
For each \(h\) and all sufficiently large \(N\) there are admissible data on which the small-singular-value projection \(P_h\) has lower bound \(d-o(1)\) on inputs \(Vv=(a,aw,\ldots,aw^{q-1})v\) for unit \(v\). The associated weighted map in (SB2) is nearly isometric on at least \((1-o(1))q\) independent combinations. On the delayed space divisible by \(\bar z\) there are at least \((1-o(1))q^2D\) directions with norm ratio \(r+o(1)\). The two ratios refer to different spaces. This is a consequence of positive error, so it gives a demanding test for estimates intended to rule out that error.

## A comparison using a single inequality

Let \(S_1,S_2\) be commuting contractions on a separable Hilbert space, \(N=S_1^*,\ R=F(S_1,S_2),\ Z=R^*H\). R445 uses only \(NHH^*N^*\le HH^*\). For \(2\le p<\infty\),
\[
                  \|H\|_{\mathcal S_p}\le C p^\gamma\|Z\|_{\mathcal S_p}.
\]
The exponent comes from the logarithmic ratio estimate R359 (LRC1), with the choice above available for \(s\ge1\). The shift inequality gives an isometric input model. Grouping long Hankel blocks with a base exponential in \(p\) bounds the total loss. No second input shift is needed. At \(p=2\) this compares traces, which still permits exceptional directions.

## Where the slice coefficient reappears

For \(n_T(t)=\operatorname{rank}\mathbf1_{[t,\infty)}(|T|)\), R446 first gives some fixed \(L>1\) with
\[
 n_H(t)\le n_Z(\lambda)+C\exp[-c(t/\lambda)^{1/\gamma}]\,n_H(t/L)
                   \qquad(t,\lambda>0).
\]
The argument removes an invariant input of controlled codimension before comparing norms. Counts refer to the same \(H\) at two thresholds. The second count can be very large.

R447 makes a selection independent of the row. For each Blaschke product \(Q\) of degree \(n\) and \(0\le d<n\), one product \(P\) of degree at most \(d\) works for every parent in
\[
 P=FG+QH_0,\quad \|H_0\|\le s+\epsilon,\quad
 \|G\|\le C_{\epsilon,\gamma,m,\delta}[1+\log(1+n/(d+1))]^\gamma .
\]
Here \(s\ge1\) and \(\gamma>1-(2/\pi)\arcsin(1/s)\). The zeros determine a family of arcs. Local equations are joined with separate bounds on the two coefficients. A lower test on \(F_*(Q,w)\) transfers any such decomposition back to a one-slice equation, even for a target chosen after seeing the row.

If \(NH=HU\) for an isometry with \(p_0=\max(1,\dim\ker U^*)<\infty\), R448 obtains the count inequality for **every** \(L>s\) with an extra factor \(p_0\) on the exponential term. The characteristic product of a finite compression supplies the denominator. For \(s>1\) the construction in (FM5)–(FM6) precludes \(L<s\) even at multiplicity one. Replication changes the symbol. It gives no automatic lower bound on the unmodified conductor test. The equality \(L=s\) is outside the displayed positive result.

## 57 | Weighted approximation | Arbitrarily many covers and all Poisson widths

## The order of quantifiers

For \(u\in\mathbb T\) write \(\pi_{u,T}\) for Poisson measure at \((1-1/T)u\), \(1\le T<\infty\), and use the atom at \(u\) for \(T=\infty\). At each level \(i\) take a monic polynomial in \(w\) with bounded analytic coefficients in \(z\), roots in the closed disk inside, and distinct unimodular roots for almost every boundary \(z\). Let \(d_{i+1}\ge2d_i\) be positive integers, \(a_i>0,\ \sum_i a_i\le1\). Impose both packing conditions of R450.

- There are at most \(b\) roots of level \(i\) per equal half-open \(d_i\)-cell.
- The conditional subprobability \(\nu_{i,z}\) assigns each root mass at most \(B/d_i\). At that root any mixture of the \(\pi_{u,T}\) is allowed.

For \(0<e<1\), **one** \(K(m,\delta,b,B,e)\) works for all rows and all finite numbers of levels. Once the covers and \(a_i\) are given, one may choose \(G\) of norm at most \(K\) so that for almost every \(z\), simultaneously for all these assignments,
\[
      \int |1-FG|^2(z,w)\,d\left(m_{\mathbb T}+\sum_i a_i\nu_{i,z}\right)(w)
       \le e^2 .
\]
The space is the uniform closure of polynomials in \(w\) with \(H^\infty_z\) coefficients, using essential supremum in \(z\). For a given measurable law with absolutely continuous first marginal, slack and dilation yield an algebra column for the integrated estimate. Truncate a countable tail after choosing the budget at smaller tolerance. The measured laws need no initial moment cancellations.

## Why the local cost matters

R449 first works on \(p\) covers at a common resolution \(D\) with at most \(b\) roots per cell on each. There is no required separation between levels. At tolerance \(\tau\), the Laurent column \(Q\) satisfies \(\|Q\|\le K_0\), and multiplication by \(w^{\lceil K_0D\rceil}\) restores membership in the closure. The error is at most \(\tau\) in every component with \(T\ge K_0 D\). The essential estimate is
\[
        \|1-FQ\|_\infty\le C\exp(C\sqrt p),\qquad C=C(m,\delta,b).
\]
Here \(K_0\) can depend on \(p,\tau\) but \(C\) is independent of \(\tau\). Each angular correction leaves enough powers to localize the next one at a smaller distance. The columns are formed before averaging over the orders of the levels.

R450 uses \(t_j=\sum_i2^{-|i-j|/2}a_i,\ L_j=d_j/t_j\). The \(L_j\) grow by at least \(\sqrt2\) and \(\sum t_j\le6\). Counting cells bounds the mass of an arc at level \(i\) by \(C(|I|+1/d_i)\) for \(T\ge d_i\). The broad part \(T/L_i\le R\) has density of second norm \(O(\sqrt R)\) for \(R\ge1\). These bounds and the slower dependence on \(p\) allow a window of nearby levels to be treated together before discarding a low-mass transition.

## What transfers to the curve

On \(w^N=z^{N+1}\), (DW2) requires a Haar first marginal and domination after smoothing at scale \(N\) by a constant plus the prescribed mixtures of \(J_T(t)=T/(1+T|t|)^2,\ |t|\le\pi,\ 1\le T\le N\). The correction begins at degree \((N+1)^2\), past the conductor. The resulting column belongs to \(A_{\langle N,N+1\rangle}^m\) with bounded uniform norm. The two-scale family R263 still escapes this domination uniformly. Its separate treatment in R265 illustrates why this sufficient condition leaves the unrestricted question in G04 open.

## 58 | Fixed rescaling | The two costs in Theorem D

## What has to stay bounded

In A087 §23 and G29 take a fixed bounded holomorphic row \(R\) with \(\delta\le |R|\le1\) on the open bidisk. Write \(M(R)\) for its inverse cost, allowing \(+\infty\), and \(M_r=M(R(r\cdot))\). Set \(s=(1+zw)/(1-zw),\ h^a=\exp(-as)\). The map \(\Psi\) is the specified sum \(\sum_{j\ge1}u_j^2 A_j^{-1}\) from R451, with \(t_j=2^{-j^2},\ c_j=\sqrt{t_jt_{j+1}}\), \(u_j=(1+c_js)^{-1}-(1+c_{j-1}s)^{-1}\) and \(A_j\) the simultaneous disk automorphisms of parameter \((1-t_j)/(1+t_j)\). Put \(F=R\circ\Psi\).

For \(FG+hH=h^a\), let \(M_a^{\rm joint}\) be the infimal uniform Euclidean norm of \((G,H)\), and let \(M_a^0\) require \(H=0\). Fix \(0<\epsilon<1/2\) and \(n=\sqrt{\log_2(1/a)}\). With \(r_-=1-2^{-(1/2-\epsilon)n}\) and \(r_+=1-2^{-(2+\epsilon)n}\), (RC1) gives
\[
 (1-o(1))M_{r_-}\le M_a^{\rm joint}\le M_a^0
                      \le (1+o(1))\sqrt{M_{r_+}^2+C^2}.
\]
The lower test composes with \(A_j(r_-\cdot)\). The map approaches the identity fast enough there that the errors in the row, the right side and the discarded generator can all be corrected. The upper estimate solves the tangential part separately using the derivative of the actual row. The possible growth remains in the radial inverse.

## Why the estimate does not give the limit bound

Both costs increase as \(a\downarrow0\). Normal families, the lower estimate and composition with \(\Psi\) show that both limits equal \(M(R)\). The additive \(C^2\) in (RC1) would by itself leave a discrepancy. The equality holds also for infinite cost. For every available R359 exponent \(\gamma\), the bound \(M_a^0\le C_\gamma(1+\log(1/a))^{\gamma/2}\) still permits divergence. A common bound along sequences tending to zero for every \(R\), even with the sequences depending on the row, would suffice. A bound for one \(R\) concerns that row.

## Cancellations that must be preserved

R452 compares two signed area integrals for product pencils, with the actual adjoint test vectors. Replacing both interior inverses by the common boundary value allows growth at least \(c\log n-C\) while the original integral stays bounded. R453 transfers the discrepancy to a single pair after the fixed rescaling. R454 keeps the two matrices but adds a fixed positive scalar to either one before inversion. This already allows divergence in unbounded pencil dimension.

For the strongest version R455 takes
\[
 R_*=(c+u\chi(z),\ \chi(w)(c-u\chi(z))),\quad
 c=2/\sqrt{10},\ u=1/\sqrt{10},\quad \chi(z)=e^{-(1-z)/(1+z)} .
\]
The first coordinate has a bounded inverse. On the stated affine product pencils put \((f,b)=(R_*\circ\Psi)(X,Y)\). The factors are \((ff^*+bb^*+\rho I)^{-1}\) and \((f^*f+b^*b+\sigma I)^{-1}\), separated by \(b'f-f'b\). In (FI1) the signed supremum is bounded uniformly in \(a\) at \(\rho=\sigma=0\) and tends to infinity as \(a\downarrow0\) for any fixed nonnegative \(\rho,\sigma\) with positive sum. The proof transfers a nonholomorphic multiplier by folding the area integral. This disproves the proposed simplifications even on a readily invertible row.

## 59 | Mixed correlation | The scalar constant on ordered frequencies

## One scalar disk function

In R456 restrict R435 to one conjugated scalar disk contraction. Call this score \(T_1\). On \(\mathbb Z^k\) declare an index positive when its last nonzero component is positive. Let \(\mathcal H_k\) be the bounded functions on \(\mathbb T^k\) with no negative indices in this order. Then
\[
 c_k=\frac1k\sup_{B\in\mathcal H_k,\ \|B\|_\infty\le1}
                   \Re\sum_{i=1}^k\widehat B(e_i),\qquad
 c_1=1,\quad c_2=5/8,\quad 1/k\le c_k<1/\sqrt k\quad(k\ge2).
\]
Equality in the last upper bound would require the normalized sum of the coordinate characters, which exceeds one in uniform norm. For two variables take the mean \(x\) and first coefficient \(y\) in the last variable. Schwarz–Pick gives \(|y|\le1-|x|^2\). The sum of the two relevant coefficients is bounded by \(\|x\|_2+1-\|x\|_2^2\le5/4\), attained using \(x=w_1/2,\ B=(x+w_2)/(1+\bar x w_2)\).

For the trace and analytic norms \(L,\lambda_0\) of G54 the constructed data satisfy
\[
        Lc_k-\epsilon\le T_1\le Lc_k+(1+c_k)\lambda_0+\epsilon .
\]
The physical trace scores are simultaneously within \(\epsilon\) of \(L\). Since \(L\le1\), improving on \(c_k\) by a fixed positive amount on all the prescribed templates at one \(k\) would give a uniform inverse bound by choosing an exact norming law.

## The asymptotic coefficient

R457 identifies \(\alpha=\lim_{k\to\infty}\sqrt{k}\,c_k\) with \(U(0)\), where \(U\) is the positive radial solution, smooth in the disk and continuous on its closure, of
\[
              U\Delta U=-2,\qquad U|_{\mathbb T}=0 .
\]
Here \(\Delta\) is the ordinary real Laplacian. The upper estimate iterates a disk step on the ordered torus. Small circular steps give the lower estimate. Section 5 bounds the radial trajectory with integer arithmetic and outward rounding. It gives \(0.8363<\alpha<0.8364\). The finite enclosure is one part of the argument. Its interpretation uses the comparison and differential equation in the preceding sections.

## Simultaneous scalarization

For \(1\le n_1,\ n_{j+1}\ge G n_j\) and algebra columns with \(\sup_{\xi\in\mathbb T^k}\|\sum_j\xi_j V_j\|_\infty\le1\), let \(T_{\Sigma,k,G}\) optimize the absolute integral of \(F\sum_j\bar z^{n_j}V_j\). R458 proves for every \(0<\epsilon<\alpha\) and all \(G\ge G_0(\epsilon),\ k\ge k_0(\epsilon)\),
\[
             T_1(F,\nu)\ge\frac{\alpha-\epsilon}{\sqrt k} T_{\Sigma,k,G}(F,\nu).
\]
This comparison holds for any probability on the closed bidisk. The scalar disk contractions \(b_\xi\) have first coefficients in the auxiliary phases \(\int\bar\xi_j b_\xi\,dm_k=a_j z^{n_j}\) with the same lower bound on every \(a_j\), through the last index. The gap ratio can be fixed before \(k\) grows. The sharpness statement for actual parent tests uses hypothetical failure. Applied to band division this scalarization still leaves the analytic term from R439. A lower bound \((\alpha+\tau)/\sqrt k\) on the R456 templates along an unbounded sequence with fixed \(\tau>0\) would suffice and is missing.

## 60 | Mixed correlation | Positive real parts and changes of measure

## Necessary conditions on a relative law

Retain the relative inequality of G55 with parameter \(h\). Write \(N_r(\sigma)\) for the supremum of \(|\int X\,d\sigma|\) over \(X\in A\) with \(\|X\|_{r,m_2}\le1\). For \(2\le r<\infty,\ 0<\theta<1,\ T\in A,\ \Re T\ge0\), R459 integrates analytic cutoffs \(tT/(t+T)^2\) across all positive scales. Its comparison for the principal power improves in R460 to
\[
       \int |T|^\theta d\sigma
                \le C e^{-c/h} N_r(\sigma)\|T^\theta\|_{r,m_2}
\]
at small \(h\). In (SCT1) a multiplier \(a\) changes the functional to \(a\sigma\). The two expressions for the product solution in A036 allow a single Fourier projection of cost \(O(p)\) in dyadic \(L^p\). Analytic truncation gives an exponentially small tail. With no multiplier, take the cutoff proportional to \(1/h\) and absorb the relative term using the sector of \(T^\theta\). The resulting negative-part covering obstruction is necessary. R460 constructs smooth laws with the base imbalance at finitely many prescribed exponents which fail a shifted test.

## Reweighting one coordinate

R461 assumes a nonconstant algebra inner \(P\), the uniform level estimate R107 (UL1), a law \(\mu\) annihilating \(PA\), and a bounded initial column pairing to one in mean. For instance take \(\mu\in\mathcal P_z\) and \(P=z^a w^b,\ a\ge1,\ b\ge0\). There is a column in the analytic second-norm closure with conditional mean pairing one and conditional second norm at most \(C\) on almost every fiber of \(P\). Arbitrary absolutely continuous reweighting of its marginal is allowed. A conditional density perturbation of second norm at most \(\epsilon\) from one gives \(1-C\epsilon\le hC(1+\epsilon)\). A singular part is handled by pushing forward an annihilator and using disk division on the boundary level. Combining changes of different base laws would require a common column.

## A positive estimate on the entire bidisk

R462 takes holomorphic \(T\) with nonnegative real part, finite radial values almost everywhere and \(0<\int |T|^pdm_2<\infty\). For real \(p\ge1\) and \(M\ge C_0 p\log(2+p)\) there is \(G\in A^m\) with
\[
 \|G\|_\infty\le CM,\quad \|1-FG\|_\infty\le C,\quad
 \int |1-FG|^2 |T|^pdm_2\le C e^{-cM}\int |T|^pdm_2 .
\]
The residual bound is independent of the power. R463 takes inner \(P,Q\) whose joint image of Haar is product Haar. The weight \(f(P)g(Q)\) with arbitrary probability densities is treated by composing Herglotz integrals of \(\sqrt f,\sqrt g\) and taking fractional powers. For algebra inner coordinates and weakly continuous conditional laws \(\kappa_{s,t}\), (IIC3) gives one column at each \(M\ge2\) for any fixed probability \(\beta\), with the integrated squared residual at most \(Ce^{-cM}\) against \(\int\kappa_{s,t}\,d\beta(t)\) for **all** \(s\).

R464 gives another way to obtain a weight of this kind. Let \(0\le D\le1\) be continuous, \(v,vD\in A,\ |v|\le1,\ g,1/g\in A,\ \Re g\ge0,\ |1-v|\le M|g|\), \(M\ge1\). An analytic \(B\) satisfies \(|B|\le3\sqrt D,\ |B-\sqrt D|\le C|1-v|\). Shifting the quotient gives an invertible \(T\) with \(\Re T\ge M,\ |T|^2\asymp M^2+D/|g|^2\). The additive term enters the conclusion. The critical example in R246 explains its importance.

## 61 | Angular laws | Rotating lines and the angular recurrence

## The ambient space and its missing directions

Write \(z=\zeta,\ w=\zeta t\) with \(\zeta\) Haar and \(t\) independently distributed according to a circle probability \(\beta\). Then
\[
 \mathcal K_\beta=H^2_\zeta(L^2(\beta)),\qquad
 X_\beta=\bigoplus_{n\ge0}\zeta^n\mathcal P_n,\qquad
 \mathcal P_n=\operatorname{span}\{1,t,\ldots,t^n\}.
\]
The span in degree \(n\) follows by collecting the monomials of total degree \(n\). Powers of \(t\) can be dependent. For a column \(N\) satisfying the closed-bidisk bounds and \(y=\sum\zeta^ny_n\in\mathcal K_\beta\), put \(H=(I-P_X)Ny\). R465 uses delayed inversion to control the portion of \(y_n\) outside angular degrees of size \(2L(n+1)\), up to a remainder exponentially small in \(L\).

R466 uses orthogonal increments \(E_{n,d}\) of the increasing spans of \(t^j,\ -d\le j\le n+d\), \(d\ge1\). They exhaust the complement of \(\mathcal P_n\). For \(B\ge1\) and an available R359 exponent \(\gamma\),
\[
 \sum_{n\le Bd,\ d\ge1}\|E_{n,d}y_n\|^2
                \le C(1+\log(1+B))^{2\gamma}\|H\|^2.
\]
Each rectangle uses one power transfer, and the partition depends on the slope. The estimate permits a normalized obstruction with \(H\to0\) only where \(d\) is small relative to \(n\), apart from vanishing mass. Taking \(B\to\infty\) loses uniformity.

## Duality across the family

For fixed \(F\), let \(\mathcal Y_\beta=\mathcal K_\beta\ominus X_\beta\). R467 shows that a lower bound \(c\) for the column of compressions \(y\mapsto(P_{\mathcal Y_\beta}F_j y)_j\) for **all** \(\beta\) is equivalent with the same \(c\) to a lower bound for \(x\mapsto((M_{F_j}|X_\beta)^*x)_j\) for all \(\beta\). Finite angular laws permit a dual pairing of the missing modes with the available ones. Both passages to finite laws matter. The equivalence concerns this entire family of operator tests. It does not reduce arbitrary bidisk laws to rotating lines.

## A cost for intervals of the recurrence

Let \(p_n^*\) be the reversed orthonormal polynomials and \(\alpha_j\) the coefficients of the scalar recurrence in R467. Partition \([0,L]\) into \(J\) consecutive integer intervals \([a_i,b_i]\) with \(L+1\) support points available. Put
\[
 d_i=\log\frac{\sup_{\mathbb T}|p_{b_i}^*/p_{a_i}^*|}
                    {\inf_{\mathbb T}|p_{b_i}^*/p_{a_i}^*|}
          \le2\sum_{a_i<j\le b_i}\operatorname{arctanh}|\alpha_j|.
\]
R468 gives inverse lower-bound constant \(C_0^J\exp(\sum d_i)\) on degrees through \(L\). The argument solves a model with zero later parameters before passing to the actual intervals. At \(q\) nodes take \(L=q-1\) and allow at most one further factor \(C_0\). For infinite support use a uniform bound along \(L\to\infty\). Starting a new interval at each \(|\alpha_j|>1/2\) gives cost at most \(C\exp(C\sum_j|\alpha_j|)\). A single large change can be placed at an interval boundary without paying for its size. This leaves the case of many uncontrolled changes.

## 62 | Angular laws | Exact division at rotating centers and clusters

## A common operator at one resolution

Use \(x=w^D\overline{I(z)}\), \(D\ge1\), with a disk inner function \(I\). Lift an angular measure by taking the \(D\) roots uniformly and \(z\) Haar. R469 and R470 start with Haar background on \(x\). In each equal \(n\)-cell there are at most \(b\) centers. Each center carries a mixture of any Poisson widths, including an atom, of total mass at most \(B/n\). Assignments can depend measurably on \(z\). Even a unimodular constant \(I\) is allowed here.

R470 constructs a common linear operator \(T\) on algebra targets such that \(FTh=h\) and
\[
  \|(Th)(z,\cdot)\|_{2,\mu_z}\le C\|h(z,\cdot)\|_{2,\mu_z}
\]
for almost every \(z\) and all assignments there. It extends by density for each law in its own analytic second-norm closure. The construction includes the broad components before division, controls the angular projection on that background, and corrects on clusters using the simultaneous graph operators of R051. No bound on the maximum of the background density independent of center count is used.

## Different atomic resolutions

R471 allows countably many distinct angles \(x_i\), integer thresholds \(N_i\ge1\) and masses \(a_i>0\). In turns require \(\operatorname{dist}(x_i,x_j)\ge c/\max(N_i,N_j)\) and
\[
        \sum_{i:N_i>n,\ x_i\in J}a_i\le B/(n+1)
                         \quad (|J|=1/(n+1),\ n\ge0).
\]
For the nonconstant inner motion and the atomic lifts on a Haar background, one solution for an algebra target obeys the norm comparison for every measurable \(0\le b_i(z)\le a_i\). The proof uses total degree for the common inner function and two sampling inequalities. The threshold is individual to each direction.

## Gluing and the role of the background

R472 takes disjoint arcs \(J_i\) of lengths \(r_i\) and measures \(\nu_i\) supported on the concentric quarter arcs with mass at most \(B r_i\). For \(1\le W\le L\) with \(L\) individually finite, assume the angular nonnegative Fourier projection on \(L^2(Wm_{\mathbb T})\) costs at most \(A\) and \(c_i/A\le W\le A c_i\) on the three-quarter arcs, \(c_i\ge1\). If division on every \(m_{\mathbb T}+\nu_i/c_i\) costs \(K\), then on \(Wm_{\mathbb T}+\sum\nu_i\) it costs at most \(C(1+K)\), independently of \(L\) and relative lengths. Two projections localize a known solution and reassemble lifts of the differences.

R473 places at most \(b\) centers on each concentric eighth arc without internal separation. The sum of their masses is at most \(B r_i\). All Poisson widths are allowed, including the atom. With Haar background one obtains exact division of cycles in each exterior degree with cost \(C_{m,\delta,b,B}\). The broad tails enter a common weight before gluing.

R474 instead takes \(W=|p|^{-2}\) for a polynomial of degree \(k\) without zeros on the closed disk. Under (RPG1), including \(kr_i\le A\), the local derivative bound \(r_i\sup_{J_i}|p'|\le A c_i^{-1/2}\), comparability to \(c_i\) and mass at most \(B c_i r_i\), the cost is at most \(C K_0K_1\) from background and local costs. Using distinct factors at opposite Fourier endpoints avoids imposing a uniform projection norm on this background. Iteration through unrestricted nested clusters would still need control of the accumulating constants.

## 63 | Ordered weights | The first variation of the ordered exponent

## A scalar comparison

In the polydisk on \(k-1\) coordinates let \(a^j_i=r\) for \(i<j\) and \(-r\) otherwise, \(0<r<1\). Minimize \(\sup_x\|h(x)\|_{\ell^p}\) over holomorphic tuples with \(h_j(a^j)=1\) to obtain \(M_{k,p}\). The values of \(h_j\) at all other vertices are free. Write \(E_k\) for the least supremum norm of a scalar analytic function taking the alternating values \((-1)^j\). R475 compares the costs by means of total variation along this ordered list. With \(L_k=1+\log(1+\log(2k))\),
\[
             E_k\le r^{-1}M_{k,1},\qquad M_{k,1}\le C_r L_k E_{k+1}.
\]
Thus the scalar interpolation problem detects the power exponent at \(p=1\).

## Three kinds of information

Give each label \(j\) a torus law \(\sigma_j\). R476 maximizes the mass of one measure dominated by **every** law. Put \(b=1-(4/\pi)\arctan r\). When only the Poisson marginals at \(a^j\) are required the value is \(b\). When each law represents its vertex on all analytic polynomials the value is \((1-r)/(1+r)+o(1)\). Requiring the logarithmic submean inequality for every polynomial gives Jensen laws and the smaller common mass
\[
             (\log(1/r)+o(1))/\log\log k\qquad(k\to\infty).
\]
R490 asks a different question. Within a single representing law, a permutation invariant submeasure can have mass \(b\) at \((r,-r)\). At \((r,r,-r)\) the maximum is strictly smaller.

R477 maximizes the conditional entropy of the label given the observation, varying both the label prior and the conditional laws. Denote the maxima by \(H_{\rm Jen},H_{\rm rep}\) at fixed \(k\). The increasing quantity \(p\log M_{k,p}\) has these limits as \(p\downarrow0\) and \(p\to\infty\), respectively. The latter equals the cost in logarithmic units with zero-free entries. Passing to power exponents gives
\[
 0<B_{\rm Jen}(r)\le B(p,r)=\lim_{k\to\infty}p\log_k M_{k,p}
                 \le B_{\rm rep}(r)\le b.
\]
Here \(B_{\rm Jen}=\inf_{p>0,k\ge2}p\log_k M_{k,p}\). R478 proves strict positivity by allowing high branching and sharing information over all but one subtree.

## The matching coefficient

R491 confines Gaussian paths in a disk and balances shift cost with survival cost. This bounds \(\limsup_{r\downarrow0}(1-B_{\rm Jen})/r\) by \(2\xi/\pi\), with \(\xi\) the first positive zero of \(J_0\). R492 adjusts the covariance so the inward drift interacts with the prescribed shift. On trees with \(k=b_0^L\) leaves the constructed Jensen observations cost at most \((4/\pi+o(1))r\log k\) in mutual information in the indicated limits. The upper bound \(b\) now gives
\[
           B(p,r)=1-4r/\pi+o(r)\quad\text{uniformly for }p>0 .
\]
This determines the first variation in the independent polydisk model. Realizing its difficulty by a bidisk parent remains a separate requirement.

## 64 | Singular spaces | Normality and analytic matrix lifts

## Which operators are tested

Fix a sequence of rows with fixed length and gap as in R339. Use all subsequences, free ultrafilters and torus probabilities with densities and reciprocals individually bounded relative to Haar. In the ultraproduct of the analytic second-norm closures, \(K(D)\) is the kernel of the parent multiplier adjoint with moving finite auxiliary space \(D\). Denote the restricted adjoint for a scalar by \(\pi\). For a bounded analytic matrix \(L:D\to E\) use the adjoint \(C_L\) of multiplication by \(L^{\mathsf T}\) on these spaces. The matrix condition (MD1) is
\[
   C_L\pi(h)^{[D]*}=\pi(h)^{[E]*}C_L
\]
for every moving scalar contraction \(h\) and all tests, including amplifications.

Take accretive \(u_j\) and put \(p(u)=(1-u)/(1+u)\). Assume normality of \(\pi(f(p(u_j)))\) for every moving index and every moving disk algebra Schur function \(f\). If \(\sum|u_j|\le1\) on the closed bidisk, R479 obtains for \(b_j=\sqrt{u_j}\) one quotient class \([q]\) of norm at most one with \(C_q=D_b^*, D_q=C_b^*\), where \(D_b=C_{b^{\mathsf T}}\). Orthogonality across logarithmic scales controls the simultaneous lift.

## Accretive sums and matrices

R480 allows unbounded sizes and counts. For bounded \(M\) with the intertwining property and \(v=b^{\mathsf T}M b\), the bound \(\Re v\ge c\sum|u_j|\), \(c>0\), gives the same substitution normality for \(p(v)\). The proof compares resolvents on a dense domain. R481 supplies matrix lifts for disk matrices admitting the common partition approximations (MAP1) to every fixed accuracy.

For R482 put \(G=\operatorname{diag}(\sqrt{u_j})B\) with \(B\) numerical. Replace \(B\) by \(\bar B\) to get \(\widetilde G\). Let \(V=\widetilde G^{\mathsf T}MG,\ H=\Re V,\ S=H^{-1/2}VH^{-1/2}\). Require \(G^*G\ge I,\ H\ge cG^*G\) on the closed bidisk and, for each fixed \(R\),
\[
 \lim_{L\to\infty}\limsup_n\sup_{\mathbb T^2}
 \|\mathbf1_{(L,\infty)}(H) S\,\mathbf1_{[0,R]}(H)\|=0 .
\]
Then \(V^{-1},GV^{-1},V^{-1}\widetilde G^{\mathsf T}\) satisfy (MD1). Normal \(V\) suffices for the spectral condition. R483 establishes (MD1) for \(\bigoplus_i G_i/\sqrt{v_i}\) and its transpose under \(G_i^*G_i\le C(\Re v_i)I\) with strictly accretive denominators and the substitution hypotheses for both families.

## Passing through a strip

In R484, for \(|\Im d|\le L\), normality of \(e^{itd}\) for bounded moving real \(t\) yields substitution normality in the Cayley coordinate of \(e^{\lambda d}\) for \(0<\lambda L<\pi/2\). A separate version treats rigidity on connected sets of characters. R485 uses a squared norm derivative in the operator setting. For uniformly bounded imaginary parts of \(d_j\), it suffices to test every moving \(j\) at each **fixed** real \(t\) near zero. Normality then holds at all bounded moving times for \(d=c+\sum a_jd_j\), \(a_j\) real, \(\sum |a_j|+|\Im c|\) bounded. These implications still require their input tests.

## 65 | Singular spaces | Rectangular defects and a loop of winding minus one

## Two defects of different sizes

For the whole closed-bidisk row let a lift of \(D\) mean analytic matrices \(U_l\) with \(D=\sum F_lU_l\). R486 constructs a bounded chain \(e_1=1,\ e_d=0\) with bounded lifts of \(e_i(1-e_j)\) for \(i\ge j\) and of adjacent differences. The constants depend only on \(m,\delta\). If \(S_z\le1\), any fixed \(0<\eta<1/8\) can bound the distance to \([0,1]\) and the jumps at additional cost depending on \(\eta\).

Place \(e_i,-(1-e_i)\) in positions \(i,i+1\) of row \(i\) of a \(d\)-by-\((d+1)\) bidiagonal matrix \(B\). Both \(I-BB^{\mathsf T}\) and \(I-B^{\mathsf T}B\) have bounded lifts. For any exact norming law \(\sigma\) let \(X\) be its analytic second-norm closure. For \(K\in X^{d+1}\),
\[
     \|P_X\bar K\|_2\le\|B\|_\infty\|BK\|_2+C C_F^{-1}\|K\|_2.
\]
A measurable kernel vector need not belong to \(X^{d+1}\). R487 proves the lift bound also for \(EL(I-E)\), \(E=\operatorname{diag}(e_i)\), for lower triangular analytic contractions \(L\). On the character compression \(\Gamma\) in that proof, \(P=\Gamma(E)\) is an orthogonal projection and \(\Gamma(ED)=P\Gamma(D),\ \Gamma(DE)=\Gamma(D)P\). These products have a special factor.

## The price of using a trace

Take \(B:\mathbb C^{n+r}\to\mathbb C^n\), \(C\) in the reverse direction, \(r\ge1\). Assume each of \(D=I-CB,\ R=I-BC\) has lifts of cost at most \(K\) in the square sum of operator norms of the entries indexed by \(l\). R488 obtains for every polynomial \(p(1)=1\)
\[
      rC_F\le K\int(\|p(D)\|_1+\|p(R)\|_1)\,d\sigma .
\]
The traces of the matching positive powers of \(CB,BC\) cancel. Applying the norming inequality to the remaining lifted expression introduces trace norms, which can grow with dimension.

## An auxiliary factorization

Interpolate the chain smoothly and exponentiate to get a loop \(g=1+FJ\), with \(|g|,|1/g|\le b,\ |J|\le K\), of winding \(-1\). For winding \(-r<0\) R489 takes \(L=\log(t^r g)\) and \(k=p\exp(-L_{>0})\), \(p(0)=1,\ \deg p<r\). The Fourier supports give \(1=F(-\int Jk\,dm)\). For each integer \(q\ge1\) the auxiliary Hankel operators give
\[
 C_F\le C_{b,q}K\left(1+\frac1r\int
     \min_{f\in\{g,1/g,\bar g,\overline{1/g}\}}\|H_f\|_q^q\,d\sigma\right).
\]
Uniform control of the last integral divided by \(r\) is unresolved.

## 66 | Delayed costs | A maximum rule and the role of the residual

## The cost seen by a probability

Put \(L(T)=\inf_{FJ=T}\|J\|_\infty,\ M=L(1)\). R493 uses \(e_0=1,\ e_d=0\) with increasing delays \(a_i,\ a_1=0\), \(z^{a_i}(1-e_i)=FG_i,\ e_i\in z^{a_{i+1}}A\) for the respective available indices. Select the last successful cut by polynomial weights \(\chi_i=q_i(e_i)\), \(q_i(0)=0,\ q_i(1)=1\). In the exact inverse (RS4) division by \(z^{a_{i+1}}\) preserves the modulus of the selector on the torus. The resulting estimate integrates a product of errors \((|1-\chi_i|+c|\chi_i|-1)_+\) added to one. Length alone gives no uniform bound for that integral.

For a probability \(\mu\), let \(d(\mu)\) be the least \(h\) with \(|\int FJ\,d\mu|\le h\int|J|\,d\mu\). Write \(\alpha_p^\mu(B)\) for the norm of integration on \(BA\) with its \(L^p(\mu)\) norm. If \(\alpha=\alpha_1^\mu(z^a)>0\), R494 takes a limit of measures \(|H_l|\mu\) from a normalized extremizing sequence. The new probability \(\tau\) satisfies
\[
   d(\tau)\le d(\mu)/\alpha,\qquad
   \alpha\,\alpha_1^\tau(z^n)\le\alpha_1^\mu(z^{a+n}).
\]
For \(\alpha\) bounded away from zero and one, (DF4) separates the two laws exponentially in the reciprocal width of a nearly real cut, up to the lift error on the new law.

## Several cuts on one row

Assume \(S_z\le1\). For \(B\) a product of a fixed number of arbitrary positive powers of disk automorphisms in either coordinate, R495 gives
\[
     \sup_\mu\alpha_p^\mu(B)/d(\mu)=(1+o(1))L(B)
            \quad(L(B)\to\infty)
\]
simultaneously for \(1\le p\le\infty\). R496 takes finitely many \(e_i\) within \(o(1)\) of \([0,1]\) and \(L(e_i(1-e_i))=o(M)\). Form \(p_I=\prod_{i\in I}e_i\prod_{i\notin I}(1-e_i)\). Uniformly bounded algebra columns \(U_I\) satisfy
\[
        L(\textstyle\sum_I p_I U_I)=\max_I L(p_I U_I)+o(M).
\]
Cross products cost \(o(M)\). Multiplying the separate lifts once more by the cuts costs at most the maximum times \(1+o(1)\).

## Two interval problems

Let \(D_{a,b}(B)\) minimize \(\|J\|_\infty\) in \(z^a=FJ+z^b U,\ \|U\|\le B\), dropping the residual at \(b=\infty\). For fixed \(1<B<\infty\), \(S_z\le1\) and \(D=D_{a,b}(B)\to\infty\), R497 proves
\[
      D=(1+o(1))\max\{D_{a,c}(B),D_{c,b}(B)\},\qquad a<c<b .
\]
A positive norming law and asymptotic independence of the fixed budget supply the upper bound. For the free cost \(N\), R498 shows that failure at gap \(\delta\) would give rows of the same length at every smaller positive gap with \(N_{0,b}\to\infty,\ N_{0,b}\ge(1+c_*)N_{0,c}\) and \(N_{c,\infty}\le K\), \(c_*>0\). This conditional construction assumes no endpoint. It precludes silently dropping the budget in the argument.

## 67 | Equivalent problems | Small affine cells and plurisubharmonic extension

## Two ordered groups of circles

In each of two groups of \(d,e\) circles allow zero frequency or frequencies with last nonzero entry positive. Take the uniform closure of these Laurent polynomials, \(\mathcal A_{d,e}\). For one group the character disks have coordinates
\[
             (x_1,\ldots,x_{i-1},a,0,\ldots,0),\qquad |x_l|=1,\quad |a|\le1 .
\]
Indeed an allowed monomial ending later can be divided by arbitrarily high powers of \(x_i\) at unit norm. It vanishes at a character with \(|x_i|<1\). Cells are products of the disks.

For a fixed allowed polynomial row \(Q\) with a gap, R499 substitutes \(z^{N^{i-1}},w^{N^{j-1}}\) in the two groups. The minimum of \(|Q_N|\) tends to the cell minimum and \(M(Q_N)\to M_{\mathcal A}(Q)\). In the difficult direction product Fejér averaging recovers admissible frequencies from solutions on the ordinary bidisk. Its multiplication error for the fixed row tends to zero.

Conversely, given a parent \(F\) at gap \(\delta\), \(0<\delta'<\delta<1\), \(0<\epsilon<1\), R500 finds \(n\) and an allowed row \(Q\) on \(n,n\) circles, separately affine on each cell, with
\[
 \delta'\le|Q|\le1,\quad \sup_{\rm cells}\operatorname{osc}Q\le\epsilon,\quad
 (1-\epsilon)M(F)\le M_{\mathcal A}(Q)\le(1+\epsilon)M(F).
\]
Only first powers are kept at each new last index. The solution must be one element of the algebra for the entire family. Solving individually on slowly varying cells leaves this requirement untouched.

## A second equivalence

Let \(E_N\) be the span of the first \(N\) coefficient functionals on the disk algebra. Use the dual of the uniform Euclidean column norm and write \((f\mu)(g)=\mu(fg)\). Take \(\Omega_D\) to consist of polynomial rows of degree at most \(D\) with \(a<|f|<b\) on the closed disk. R501 equates uniform inversion at all gaps for fixed length with the following condition for all \(0<a<b\). For every \(D,N\) there must be a finite jointly plurisubharmonic \(u\) on \(\Omega_D\times E_N^m\) with \(u(f,0)\ge0\) and
\[
  u(f,\xi)\le\inf_{\mu\in E_N}\{\Re\mu(1)+C\|\xi-f\mu\|\},
                  \qquad C=C(m,a,b).
\]
Ordered disks give an envelope with the stronger translation, homogeneity and Lipschitz conditions (PE1). In reverse, ordinary submean and the annihilator estimate (PE3) suffice. R502 rules out the full bounded-inverse support function in general. R503 explains why odd dependence on the jet would force a holomorphic choice and why long analytic curves matter.

## Scalar observations

For a continuous family of bounded disk inverses \(G\) on \(\mathbb T_z\) and any algebra inverse \(J\), R504 tests \(R=G\wedge J\) by one contractive operator \(T:B_2\to A(\mathbb D_z)\) annihilating the fiber contractions from exterior degree three as in (SO1). The supremum of scalar distances of \(T_z(R_z)\) equals the quotient distance (SO2) and lies between \(M(F)-K\) and \(K M(F)\), \(\|G\|\le K\). R505 separates graphs from general disks with a logarithmic symbol. The symbol fails the necessary pair tests. Actual pair data admit the common-divisor estimate (GD3) even at multiple collisions.

## 68 | Finite tests | Cyclic jets and inner matrices with a prescribed power

## Scalar observations on rays

R506 takes \(p\) equally spaced rays \(w=\lambda_i z\), \(\lambda_i^p=1\), and a pole of order \(n<p\). Use analytic covectors \(h_i\) of total pointwise norm at most one. Each must annihilate contraction by \(F(z,\lambda_i z)\) from exterior degree three. Impose
\[
       \sum_i\lambda_i^k h_i\in z^{n-k}A(\mathbb D),\qquad 0\le k<n .
\]
For \(R=G\wedge J\) of R504, take the supremum \(\mathcal R\) of the disk distances of \(z^{-n}\sum_i h_i R(z,\lambda_i z)\). One may require \(p>P(n)\) for any prescribed \(P\). Then \(\mathcal R\le\mathcal D(F,G)\le K_m\mathcal R\), with \(K_2=1\) and \(K_m=K\) for longer rows. Exact moments cancel the pole on analytic inputs. Sampling a smoothed dual density and correcting the annihilation constraint yields the converse.

## A direct grid of jets

Independently, R507 fixes \(n=p-1\). On vector polynomials of degree below \(n\) with Hardy norm take \(Z=S\otimes I,\ W=S\otimes\operatorname{diag}(\lambda_i)\) for the truncated shift \(S\). Set
\[
     L_p=\min_{\deg G<n,\ FG=1\bmod (z,w)^n}\|G(Z,W)\|.
\]
For **each fixed parent** \(L_p\to M(F)\). Bounded solutions of the finite tests give a limit on the rays and hence throughout the bidisk by the maximum principle. A radial correction returns to the algebra. Minimax and scalar factorization permit a single generating vector \(a\) for the cyclic space \(Y_a\) in (JG3).

R508 realizes the resulting invariant spaces by matrix inner polynomials. The comparison uses all \(p\)-by-\(p\) inner disk algebra functions \(B\) with \(B(t)^p=t^p I\) and \(B(0)\) cyclic. For the inverse lower bound \(K(B)\) of the adjoint test for \(F(tI,B)\),
\[
                  L_p\le\sup_B K(B)\le M(F).
\]
The intertwining \(tD\Theta=\Theta B\) also restricts the boundary derivative in (PM5).

## What a finite extremum forces

In R509 the active rays have densities \(|a_i|^2dm\) with \(a_i\) zero-free in the open disk, \(\deg a_i<n\), total mass one. For the scaled optimizing column \(g\), put \(b_i=P_{<n}(g_i a_i)\). Then \(|b_i|=|a_i|\) on the circle and, with \(q\) active rays,
\[
             \|P_{\ge q-1}a_i\|_2\le(K/L_p)\|P_{\ge q-1}b_i\|_2.
\]
Reversal and angular interpolation isolate each ray. R510 gives a stable version for measures. For a relative bound \(h\), degree \(d\) angular selectors with absolute sum at most \(L\), and omitted mass \(\epsilon\), the combined Hellinger distance to densities \(|P_i|^2,\ \deg P_i<d\), is at most \(Kh+(2+K+Kh)\sqrt{L\epsilon}\). R511 attains the relative first-norm moment \(\alpha>0\) on the closure of either order \(k<n\) ideal. The changed law annihilates \((z,w)^{n-k}\) and has relative bound at most \(1/(L_p\alpha)\). Shortening loses the factor \(1/\alpha\).

## 69 | Finite tests | Graph restrictions and simultaneous disk inverses

## Which observations can miss the distance

R512 gives Laurent polynomials in \(C(\mathbb T_z,A(\mathbb D_w))\) whose distances to the bidisk algebra tend to infinity. Yet take any finite Blaschke product \(B\), disk algebra maps \(\Gamma_i=(\phi_i,\psi_i)\) into the closed bidisk with \(|\phi_i|=1\) on the circle and \(\Gamma_i-\Gamma_1\in BA(\mathbb D)^2\). For \(\sum|h_i|\le1,\ \sum h_i\in BA(\mathbb D)\) the distance of \(\bar B\sum h_i R(\Gamma_i)\) to the disk algebra stays bounded. The divergence comes from a discrepancy of origin measures in R070.

For the actual \(R=G\wedge J\) let \(D=\operatorname{dist}(R,A_2+dX_3)\). R513 tests a measure \(\sigma\) annihilating this space of corrections, of variation at most one. For every analytic column \(Y\),
\[
       |\langle\sigma,R\rangle|
       \le K\int |Y|\,d|\sigma|+D\int |1-FY|\,d|\sigma|.
\]
When \(|\sigma|\) is dominated by a probability representing a point \(x\), choosing \(Y=F(x)^*\) gives \(K+\sqrt{1-\delta^2}\,D\). Thus agreement with the moments of a point prevents asymptotic saturation at large \(D\).

## Many labels at once

R514 uses the mixed correlation \(\mathcal T\) of R347. With \(s=S_z\ge1,\ S>s,\ \gamma>1-(2/\pi)\arcsin(1/s)\), each label can specify up to \(B\) graphs, including repeats, in either orientation within the list. The residuals \(Q_\ell=(1-FG_\ell)/S\) lie in the respective product ideals and have modulus at most \(q=(S+s)/(2S)<1\). Against \(x=U(b(z)\otimes c(w))\) and any analytic column \(y\), all contractions as in (LG1), one can replace \(f_\ell(Q_\ell)\) by \(f_\ell(1/S)\) in the summed pairing at cost
\[
          C[\log(2B)]^\gamma\mathcal T,\qquad
                 \sup_{|v|\le q}|f_\ell'(v)|\le1.
\]
A divided difference and Cauchy–Schwarz across labels remove dependence on their number.

## Two descriptions for pairs

Let \(C_f=f^*/|f|^2,\ D_f=(-f_2,f_1)^{\mathsf T}\). Any inverse is \(C_f+sD_f\). On the ordered cells of R500, assume first-group increments \(x_i A_i\) with \(\|A_i\|\le1/(2K)\), \(K\) a one-group inverse bound with slack. R515 adds changes of the scalar coordinate from normalized one-group inverses to obtain \(S_d\). The exact cost is
\[
     \inf_{H\in\mathcal A_{d,e}}\|\sqrt{|F|^{-2}+|F|^2|S_d-H|^2}\|_\infty .
\]
The increments have conditional exponential control (SI3) under independent Haar phases.

R516 prescribes a disk inverse at \(z=0\) within the disk bound and chooses a single \(g\), analytic in \(z\) with values in the second disk algebra and continuous in \(w\) in \(H_z^2\). At every center \(b\) and fixed \(w\), the Green energy of \(s=\det(C_f,g)\) plus its Poisson mean square difference from \(s(b)\) is bounded by \(C_\delta\) times the Poisson variance of \(f=F(\cdot,w)\). This controls oscillations while leaving the uniform size of \(s\) open.

## 70 | Weighted estimates | Separated products and rotating lines

## Energy at separated scales

For a smooth pair and any analytic inverse \(J\), put \(u=\det(F^*/|F|^2,J)\). In a complex direction \(v\), R517 uses
\[
       |\bar\partial_{\bar v}u|^2+|\mathcal L u[v]|\le C_\delta|\partial_v F|^2 .
\]
Changing \(J\) adds a holomorphic scalar. For the specific extension from R070 a sampling argument forces the squared norm of any analytic column majorizing the Levi term to diverge. The restriction to a particular extension motivates a test of the boundary values.

Take a strictly positive trigonometric polynomial \(r\) of mean one with every nonconstant frequency \((j,k)\) satisfying \(jk<0\). Write \(\rho_n=\prod_{i=1}^n r(z^{M_i},w^{M_i})\). With large successive integers chosen from \(r,i\) and earlier choices, R518 proves for \(u\) complex and \(C^2\) on the closed bidisk and \(P\) a bounded analytic Hilbert column
\[
  |\mathcal L u[v]|\le|\partial_v P|^2\ \text{for all }v
  \ \Longrightarrow\ 
  \left|\int u\rho_n\,dm-u(0,0)\right|\le C_r\|P\|_\infty^2.
\]
R519 smooths the positive energies at earlier scales, controls their sum in \(L^2(\rho_n m)\) and bounds the localized mixed terms by these energies. R520 estimates radial trace differences of the actual kernel coefficient. For a pair it obtains
\[
       \inf_{FG=1,\ G\in A^2}\|G\|_{L^2((1+\rho_n)m)}
                    \le C_{r,\delta}.
\]
Here the separation thresholds may use the length \(n\). G71 explains how later estimates allow fixed separation ratios.

## The angular square sum

Return to the rotating-line coordinates of G61. For angular law \(\beta\), put \(w_l=k_l*\beta,\ k_l(\theta)=l(1+l\,d(\theta,1))^{-B}\) for arc distance \(d\). Write \(Q_\beta(f)^2=\sum_{l\ge1}\int|f_l|^2w_l\,dm\) using homogeneous coefficients. For sufficiently large fixed \(B\), R521 constructs one linear prescription for polynomial \(h\) in the pair equation \(FG=h\) with
\[
    \|G\|_\beta\le C_{\delta,B}(\|h\|_\beta+Q_\beta(h)+Q_\beta(Fh)).
\]
Full-support doubling bounds the additional sums in the physical norm. R522 gives a fixed non-atomic full-support probability satisfying every upper arc estimate of exponent below one, yet \(Q_\beta(F)^2\) can exceed \(c_{\delta,B}N\) for arbitrarily large \(N\). This tests the method of estimation.

## Longer columns

For any length and full-support doubling \(\beta\), R523 shows \(\|(1-P)y\|_\beta\le C\|(1-P)Ny\|_\beta\) with \(P\) the projection onto \(X_\beta\) and \(N\) a gapped column. This solves one exterior equation. R524 transfers two coordinate cuts to total degree. At \(S_z=1\), (TH5) controls the cut on a near-null adjoint vector, while (TH8) gives only one tail inequality for the other singular vector. R525 perturbs a polynomial row using separated copies of matrix units. If the division costs were unbounded, the two tails could persist at different sizes at a slightly smaller gap. This leaves the arbitrary-length scalar equation open.

## 71 | Weighted estimates | Division with a mixed Fourier support condition

## A limitation of direct splitting

For \(0<\theta<1\), R526 constructs trigonometric polynomials \(B\) of norm at most one and absolute degrees at most \(N\), supported in
\[
     uv<0,\qquad u+v\ge\theta(|u|+|v|).
\]
For the negative first-coordinate projection \(P_-B\), even \(\operatorname{dist}(F P_-B,A^{1\times m})\) is at least \(c_{\theta,\delta}\log N\) for every analytic contraction row with \(|F(0,0)|\ge\delta\). In particular the ordinary additive splitting loss can attain logarithmic order. R527 proves the discrepancy bound of G70 with a fixed sufficiently large ratio \(M_{i+1}/M_i\), a finite list of possible factors, and right side \(C\|P-P(0,0)\|_{L^2(\rho_n m)}^2\) for polynomial \(P\). This detects an additional obstruction to analytic derivative control for the splitting example.

## The class and the conclusion

Let \(\mu\) have full support on the torus, doubling constant at most \(D_0\) and all nonconstant frequencies in
\[
       pq<0,\qquad \min(|p|,|q|)\ge\kappa\sqrt{p^2+q^2},\qquad \kappa>0 .
\]
Write \(X_\mu=\overline A^{L^2(\mu)}\). For pairs with the closed-bidisk gap, R529 and R532 together give a linear right inverse of \(M_F:X_\mu^2\to X_\mu\) of norm at most \(C_{\delta,D_0,\kappa}\). On any fixed finite dimensional polynomial space there is one linear algebra solution for the entire class with that bound, independent of the space. This also gives the bound for mixtures. R530 solves \(dG=K\) in degree \(m-2\) for cycles \(K\), with \(G\) in degree \(m-1\), for \(d=\iota_F\). This reaches scalar targets when \(m=2\).

## Why the square function hypothesis disappears

R528 controls localized derivatives and bilinear terms from a dyadic square sum. R529 sums radial remainders before taking norms, and uses signed Fourier bands for the correction. For the fixed cutoffs \(T_L\), R532 proves
\[
       |P(0,0)|^2+\sum_L\|T_L P\|_{L^2(\mu)}^2
                      \asymp_{D_0,\kappa}\|P\|_{L^2(\mu)}^2 .
\]
Widely separated analytic bands are orthogonal. If the sum were too large, centering with respect to the actual law and rescaling would give a nonzero analytic distribution \(P\) with \(P\nu=0\) on the plane. R531 proves injectivity for a real full-support tempered distribution \(\nu\) with Fourier support in the closed mixed cones, using continuation from both cones. The product here is defined by Fourier convolution.

## Two further bounds

Without doubling, R533 charges exceptional locations where a fixed finite list of rescaled squares fails a lower mass test. R534 bounds the norm of an algebra inverse by \(C_\delta(1+b_\mu)\), allowing the fixed test parameters, where \(b_\mu\) is the second norm of the sum of the smoothed exceptional indicators. This concerns the constant target. Under the full hypotheses R535 gives one algebra inverse for each pair with
\[
               \sup_\mu\int\exp(c_{\delta,D_0,\kappa}|G|)\,d\mu
                                  \le C_{\delta,D_0,\kappa}.
\]
The choice works across margins. The constants may deteriorate with them.

## 72 | Amplification | A projection uniform over changing bases

## Where angular interpolation loses a factor

R536 takes \(k\) widely separated homogeneous degrees \(n_j\) with arbitrarily small prescribed relative edge widths \(d_j/n_j\). Put \(b_j=u_j-v_j\), where the two spectra lie in \([-2d_j,-d_j/2]\) and \([n_j+d_j/2,n_j+2d_j]\). Even with \(\sup_\lambda\sum|b_j|^2\le1\), a strictly positive polynomial angular density can force
\[
        \inf_{p_j\in\mathcal P_{n_j}}\sum_j\|v_j-p_j\|_\beta^2\ge k/8.
\]
The transitions in actual division have an additional product constraint. R537 indexes the missing angular increments of G61 by \((i,j)=(n+d,-d)\). A joint delay by \(zw\) advances both indices together. For arbitrary sets of observed increments beyond \(d>a\), (OT1) bounds the input there using the quotient error and earlier inputs separated in both indices.

## Uniform budgets and wandering spaces

Let \(p\) act as a pure shift, write \(X\in H^2(W)\) for \(x\) in its shift representation and take \(E\subset W\) of dimension \(D\). Assume that at every disk point \(b\) there is \(1-FG_b\in\beta_b(p)A\) with imaginary part bounded by \(e\) and \(\|G_b\|_\infty\le K\). R538 gives
\[
    \|P_E X\|_{H^2}\le C(e\log(2D)\|x\|+K\|M_F^*x\|).
\]
For \(p=z,w,zw\) the hypothesis follows at \(S_z\le1\) with \(K\) depending on \(e\). If \(\rho\perp pA,\ \nu\le D f(p)\rho,\ \int f\,dm=1,\ f\ge0,\ D\ge1\), R539 obtains, for \(0<e\le1/8,\ 0<\eta<1\),
\[
   \|1-FG\|_{2,\nu}\le C(D^{1/4}\exp(-c/e)+\eta),\qquad
   \|G\|_\infty\le CK/\eta .
\]
The conditional-mean estimate (OB6) needs only the input bounds of R461, including the stated levels of division. It averages over a fiber before squaring.

## One span for all bases

For the singular spaces \(K(E)\) of R540 assume (MP1), a bound \(b<1\) for the projection to orthogonal groups of normalized disk kernels with any fixed bound on points per group. R540 extends it to the closed span of all sums \((I\otimes U)\sum_i k_{a_i}\otimes w_i\otimes e_i\), where \(U\) is a numerical contraction, \((e_i)\) orthonormal and \(\sum\|w_i\|^2\le1\). Clustering and analytic separation allow changing the basis before taking the span.

R541 shows that this span reduces diagonal disk automorphisms in arbitrary bases. Thus any fixed number of such factors interspersed with unitaries has adjoint lower bound \(\sqrt{1-b^2}\) on \(K(E)\). For the other commuting isometry, R542 proves forward invariance of the orthogonal complement. R543 approximates the separation by controlled products after deleting small coefficient energy.

With \(s=S_z\ge1\), take \(b=\sqrt{1-s^{-2}}\). R544 gives for a bounded-complexity sum \(B(z)\) of analytic words in numerical contractions and diagonal automorphisms, \(BB^*\ge c^2I\) on the circle,
\[
       I=FG+BH,\quad \|G\|_\infty\le K,\quad \|H\|_\infty\le s/c+\epsilon.
\]
The budget depends on length, gap, \(c,\epsilon\) and complexity. Matrix dimensions and the centers are unrestricted.

## 73 | Rectangles | From interval costs to two frequency bands

## Selecting both children

Consider a torus probability \(\mu\) and the relative test
\[
 \left|\int Y\,d\mu\right|\le h\int(|J|+\kappa|U|)\,d\mu
                   \quad\text{if }z^aY=FJ+z^b U .
\]
At \(b=\infty\) omit \(U\). R545 gives \(L>1,\ \kappa\ge1,\ h_*>0\) depending on \(m,\delta\) so that, whenever \(h\le h_*\), one can split at **one** point \(a<c<b\). Both intervals pass the test with \(Lh,\kappa\) on respective laws absolutely continuous with respect to \(\mu\). At \(S_z\le1\) one may prescribe any \(L>1\) before choosing the other parameters. The relative bound yields \(N_{a,b}\ge(h^{-1}-\kappa)/(1+\kappa)\). Repeated splitting incurs a cost at each depth.

At the \(2^d-1\) interior boundaries \(a_j\), R546 uses \(e_j\in z^{a_j}A,\ z^{a_j}(1-e_j)=FG_j\), \(\|G_j\|\le K\), \(|e_j|+|1-e_j|\le D\). Combining left and right by \(1-e_j,e_j\) gives weights \(p_i\) with \(\sum|p_i|\le D^d\). For a contractive list the root \(\Phi(U)=\sum p_iU_i\) satisfies
\[
     L(\Phi(U))\le D^d\max_i L(p_iU_i)+2KdD^{2d}.
\]
The reverse comparison uses \(4KdD^{2d}\). The errors come from \(e_j(1-e_j)\) at a split. The depth and the single-cut bound both matter.

## A single scalar for pairs

R547 compares the free cost with the distance from \((S_{4b}^z-S_{a/2}^z)R\) to \(z^{-a}A_2\), with \(S_t\) the smooth cutoff and \(R=G\wedge J\) of G67. The same symbol works for all intervals. In R548 replace the equation by \(z^a w^c=FY+z^bU+w^eV\), minimizing the uniform norm of \(Y\). Multiply the two cutoff differences and denote the resulting scalar by \(Q\). Then
\[
 D_R=\operatorname{dist}(Q,z^{-a}w^{-c}A),\qquad
              N\le C+D_R,\qquad D_R\le C(1+N).
\]
Commuting one cutoff across a multiplier resolves the simultaneous high frequencies. A short transfer bounds both residual columns.

## An exterior field for every length

R549 uses the boundary fields of A036 to obtain a bounded bivector with no strictly negative-negative coefficients. The smoothed band \(Q\) of its signed first-coordinate projection has spectrum \(a/2<-k\le8b,\ c/2<l\le8e\) for finite ends. With \(d=\iota_F\) the estimate is \(N\le C+\inf_W\|d(Q-W)\|_\infty\) for \(W\in z^{-a}w^{-c}A_2\). The reverse comparison for pairs has no asserted counterpart here.

R550 splits the relative test (RB1) in either selected direction with the losses above. Under large costs, separated bands on both axes admit polynomial dual tests bounded in first norm and pairing to within \(C(1+\kappa)\) of the reciprocal defect. R551 adds a complementary positive result. For any two prescribed circle probabilities \(\rho,\lambda\) one exact algebra inverse has bounded exponential integrals in either prescribed variable uniformly in the other. Thus \(\inf_{FG=1}\int|G|\,d\sigma\le C(1+I_\sigma(Z;W))\).

## 74 | Rectangles | Conditional information on a fixed law

## A table for one rectangle

For \(R=[a,b]\times[c,e]\), take nested equal cells with coarse counts the powers of two rounded down from \(a+1,c+1\) and fine counts rounded up from \(b,e\). For \(x\subset u,\ y\subset v\) use the joint masses under one law \(\sigma\). The conditional log likelihood on a positive cell is
\[
                 L_R=\log\frac{p_{xy}p_{uv}}{p_{xv}p_{uy}} .
\]
R552 constructs one correction to the band of R549 with exponential estimates in either direction on each coarse cell, allowing separate prescribed marginals there.

R553 fixes \(\sigma\) throughout. Minimize the \(L^p(\sigma)\) norm of \(X_R=|J|+\kappa|U|+\kappa|V|\) in \(z^a w^c=FJ+z^b U+w^e V\), obtaining \(K_p(R)\). On the endpoint list \(0,2,4,8,\ldots\), when \(K_p>2^{1/p}A_0D\kappa\), one can split on either prescribed axis with both costs at least \(K_p/(2^{1/p}A_0D)\). At \(S_z\le1\), \(A_0,D>1\) can be chosen arbitrarily close to one before \(\kappa\). For \(1\le p<\infty,\ t\ge2,\ M=C_F\), R554 obtains
\[
  K_p(R)\le C\kappa\{t+M[\sigma(L_R>c_1t)+Ce^{-c_1t}]^{1/p}\}.
\]
The proof caps the correction and controls its exceptional cells under the conditionally independent table.

## What the assigned mass must see

For algebra inner \(p\), assume each level \(b\) has \(q_b=1-FG_b\in\beta_b(p)A\) within \(\epsilon\) of \([0,1]\), \(\|G_b\|\le K\). Write \(h=\sup_{\|J\|_\infty\le1}|\int FJ\,d\sigma|\), \(\xi=\epsilon+Kh\). R555 proves
\[
          \|\sigma\wedge(g(p)\rho)\|\le C\xi^{1/5},
             \quad \rho\perp pA,\quad g\ge0,\quad\int g\,dm=1 .
\]
Here \(\rho\) is a probability and the left side is common mass. R556 turns uniform separation into simultaneous approximation with residual supremum arbitrarily near one for a fixed finite list of prescribed marginals.

At \(S_z\le1\), R557 assigns a set \(A_R\) by taking differences of threshold sets of the axis cuts. With their tolerance and budget in \(\xi\), the smoothed assigned measures have total absolute defect \(O(\xi)\). Under the stronger exact norming inequality, R558 proves for large \(M\)
\[
       \sigma(A_R\cap\{L_R>c_1 M\})\ge c_2\sigma(A_R)-C(\xi+e^{-c_1M}).
\]
Summing requires accounting for the number of errors and the dependence of \(K\) on tolerance.

## Local comparisons

For \(p=z\), R559 bounds overlap by \(Cd\xi^{1/15}\) for mixtures of at most \(d\) conditional laws each dominated by \(\exp(a/\epsilon)\) times its own moving Poisson law, allowing atoms. R560 uses sectorial analytic kernels chosen separately on dyadic arcs. Mean excess at most \(\omega\) as in (LS2) gives \(C_\theta(\xi^{1/5}+\sqrt\omega)\). R561 constructs exact positive measures \(\rho^b\perp pA\) from the wandering part at each center. Formula (PL1) bounds the conditional variation error in the Poisson \(2/3\) quasi-norm by \(C\xi^{1/6}B_b\). The local normalizing factor and the dependence on the center remain in this estimate.

## 75 | Operator tests | Ordered kernels and two-sided splitting

## A limit along the entire path

Assume failure and \(S_z\le1\) in the regular tests of P01 and R180. The first marginal is Haar, the density is a strictly positive trigonometric polynomial and the conditional second norm of the error tends uniformly to zero. Let \(X\) represent \(1\) in the wandering model for \(z\), \(P=XX^*\) on the circle and \(H\) the analytic completion \(\widehat P(0)+2\sum_{n\ge1}\widehat P(n)b^n\). R562 proves, with Hilbert–Schmidt norms,
\[
     \|H(0)\|_2=o(1),\qquad
     \int_{\mathbb D}\log(1/|b|^2)\|H'-2X'X^*\|_2^2\,dA=o(1).
\]
The covariance has small operator norm. First passages of \(x(b)=\|X(b)\|^2\) approximate the stochastic integral. On the terminal physical fiber the limiting kernel along disk Brownian motion is \(2\mathbf1_{\{U(v)<U(w)\le x(b)\}}\), with the error controlled in expected squared supremum up to exit. Here \(U\) is the ordered label of R180.

R563 compresses the kernel \(f(U(w),U(v))\) to the wandering space, obtaining \(T_f\). For each **fixed** \(f\in L^2([0,1]^2)\), in circle second norm with Hilbert–Schmidt values,
\[
       \Pi_+ T_f=T_{f\mathbf1_{\{u>v\}}}+o(1),\qquad
       \Pi_+(T_f A_F)=T_f A_F+o(1).
\]
The second formula uses the actual parent symbol. R564 allows a moving analytic contractive coefficient \(g(z,w,v)\) by its joint action on the Hilbert–Schmidt class. This enlargement still keeps \(f\) fixed.

## The cost of assigning two terms

Assume just failure at the fixed length and gap. R565 constructs regular laws and analytic contractions \(E,R\) through dimension \(k\), for each fixed \(k\ge2\). For a numerical zero-diagonal contraction \(B\), split
\[
       EBR=\Lambda A_F+A_F\Phi+o_{L^2(S_2)}(1).
\]
Let \(d(B)\) be the infimum of the limiting upper bound of the larger uniform norm of the two analytic unknowns. With \(B_-,B_+\) the strict lower and upper triangles,
\[
        \tfrac12\|B_-\|\le d(B)\le C\max(\|B_-\|,\|B_+\|).
\]
Testing on the marked vectors forces the triangular contribution. A skew contraction with entries proportional to reciprocal index differences gives logarithmic growth with \(k\).

## Two finite-cost comparisons

R566 fixes a parent of cost \(M\). For \(d\) copies \(F(z,w_i)\) after common bidisk self-composition, the supremum over compositions of the Hilbert-factorized tensor division cost is \(M^d\), even with arbitrary finite intermediate dimensions under (HF1). This concerns a prescribed factorization of the solution.

R567 uses \(d=\iota_{A_F}\) in degree two and an analytic target \(Z\) factoring contractively through \(\mathbb C^k\). For \(A_F\Omega d=Z\), put \(\lambda=1/M,\ p_k=1+\log(k-1),\ t=\|B_-\|\) for that skew example. At fixed \(M,k\), as construction errors vanish, the least cost has lower limit at least
\[
             (t-\lambda C p_k)_+/(2\lambda+C\lambda^2p_k)
\]
and upper limit at most \(\min\{M^2,(1+C(1+\lambda))Mt\}\). Using the correction row twice gives the denominator of the lower bound.

## 76 | Measures | Exponential laws and the strict quarter test

## Minimizing the absolute pairing

For \(M=C_F\), let \(h(\sigma)=\sup_{\|J\|_\infty\le1}|\int FJ\,d\sigma|\). R568 uses probability densities relative to product Haar and entropy \(D(\rho)=\int\rho\log\rho\). For \(t>0\),
\[
  p(t)=\max_{\|J\|_{H^\infty}\le1}-\log\int e^{-t\Re FJ}\,dm_2
        =\min_\rho\{t h(\rho m_2)+D(\rho)\}.
\]
If \(J_t\) maximizes, the unique minimizing density is \(\exp(p(t)-t\Re FJ_t)\). Its defect is \(p'(t)\), tending to \(1/M\) for the fixed parent. This limit does not supply a uniform rate. R569 represents any strictly positive continuous \(w\) exactly as \((a/2)(|e^{H_+}|^2+|e^{H_-}|^2)\), \(0<a<\min w\). Both algebra exponents can have frequencies \(j,k\ge D,\ |j-k|\le\eta(j+k)\) with prescribed \(D\ge1,\ 0<\eta<1\).

## One analytic square

For \(0<r<1,\ a=1-r^2\), R570 takes positive real trigonometric \(q\), \(N\) larger than both degrees, \(J\ge2\), and
\[
 g=\sqrt a\exp\left(-q\sum_{j=1}^{J-1}(1-j/J)(zw)^{Nj}\right),
                 \qquad \int |g|^2\,dm_2=1.
\]
The shifts make the exponent analytic. On \(\nu=|g|^2m_2\), the integration norm on \(zA\) in second norm equals \(r\), since the projection of \(1\) is \(1-\sqrt a/g\). For each fixed \(F\) and finite \(K\),
\[
    \sup_g\inf_{\|G\|_\infty\le K}\int |1-FG|^2\,d\nu
                         \ge r^2(1-K/M)_+^2.
\]
At \(r=1/2\) a uniform upper bound \(b<1/4\) at one finite uniform budget is equivalent to uniform inversion and gives \(M\le K/(1-2\sqrt b)\). The strict bound is open. R571 uses the limiting factors \(G_q=\exp(-qP/(1-P))\), \(P=(zw)^N,\ 0<q<C\), and \(\theta=\exp[-C(1+P)/(2(1-P))]\). The supremum of inverse adjoint lower bounds on \(G_qH^2\ominus\theta H^2\) is exactly \(M\). Boundary size alone misses the inner divisor.

## Uniform laws on small sets

R572 realizes \(B\mathbf1_E=\rho(1+u)\) for positive trigonometric probability density \(\rho,\ B>\max\rho\), with \(u,\rho u\) supported in remote mixed frequency bands. The infimum of the relative first-norm pairing over sets \(E\) is \(1/M\), even for arbitrarily small allowed supports. R573 gives explicit chord widths with a cosine weight and proves convergence at fixed second-norm budget.

For densities annihilating \(zA\), R574 removes that weight using the rational inner \(U\) of (RA1). The uniform laws on \(\{U(\bar z,w)\in I_\alpha\}\) suffice for \(B_z(K)\) at every fixed finite \(K\). The level at one is a weighted ray grid. The joint limit \(N\to\infty,\ \alpha\downarrow0\) recovers the given density's test. Both the inner function and the number of rays vary.

## 77 | Discrete tests | A cycle and a perfect matching

## Derivatives and division can behave differently

In R508 let \(B(t)^p=t^p I\) with \(B\) inner and \(B(0)\) cyclic. R575 shows that the sum of Green energies of \(B'B^j e\) over all \(j\ge0\) can diverge as the example varies. R576 bounds the moving contraction test on the widely separated recurrence examples. R577 uses \(B(t)-B(0)=O(t^d),\ 1\le d\le p\). For \(A_f=f(t,B(t))\), scalar contractive \(f\), and analytic Hardy input \(x\), the integrated test of \(A_f'h(B)x\) with pointwise supremum over disk contractions \(h\) costs \(C(1+\log(p/d))\|x\|^2\). A separate transfer gives division cost \(C(1+\log(p/d))^\gamma\) with an R359 exponent.

R578 produces cyclic unit vectors \(e\) where both \(B'B^j e\) and \([B',B^j]e\) have Green integrals of the maximum squared norm over \(0\le j<p\) at least \(c\log p\). R579 allows these losses with uniform Hardy division on all inputs. It also identifies the same supremum of costs for scalar upper sets of monomials, paths with integral delays, cycles of length \(p\) with total delay \(p\), and the specified symmetric cycles.

## The exact discrete test

For even \(N\), let \(S_N\) shift cyclically and let \(\tau\) interchange the endpoints of each matching edge. Put
\[
 C_\tau(t)=S_N((I+\tau)/2+t(I-\tau)/2),\qquad
 K_p(F;\tau)=\left(\inf_{\|x\|=1}\|M_{F(t,C_\tau(t)^p)}^*x\|\right)^{-1}
\]
on \(H^2(\mathbb C^N)\). R580 factors the inner matrix of G68 into a unitary and one rank-one projection factor per step. The reflections are approximated simultaneously by matchings on one larger space. Joining the parallel cycles gives
\[
  L_p\le\sup_{N,\tau}K_p(F;\tau)\le C_F,\qquad
  C_F=\lim_{p\to\infty}\sup_{N,\tau}K_p(F;\tau).
\]
This limit is for a fixed parent. A **uniform** first-power estimate for all parents suffices by applying it to \(F(t,w^p)\). The construction requires no commutation between edge projections.

## What can be bounded

R581 assumes commuting analytic matrices \(A_j\) as in (LN1), with uniformly bounded pointwise commuting right inverses. If the \(A_j\) and \(u A_j'\), \(u=1-|t|\), are jointly within \(\epsilon(u)\) of one commutative self-adjoint algebra at each point, the cost is at most \(C(1+\int_0^1\epsilon(u)^2du/u)\). R582 applies this to polynomial inner \(W\). For \(c>0\) it suffices to bound
\[
      \sum_{M=1,2,4,\ldots} M^{-2}
              \sup_{|t|=1}\|t(W^M)'-cM W^M\|^2.
\]
R583 uses the left regular shifts of \(\langle s,a\mid a^2=1\rangle\) in place of \(S_N,\tau\). Reduced words control the derivative sums and give uniform division. The finite localization estimate (TR3) controls vectors in bounded balls where the relations agree. A bound on all finite matching spaces is still required.

## 78 | Disk selection | A stable choice along rotating disks

## Stability from a common path

Fix \(0<\alpha<1\). For disk rows \(\delta\le|f|\le1\) of fixed length, R584 chooses analytic inverses \(Y_f\) with a uniform bound and
\[
 \begin{split}
 h&=\sup_{z\in\mathbb D}(1-|z|)|f(z)-g(z)|,\\
 |Y_f(t)-Y_g(t)|&\le C_{m,\delta,\alpha}
                  \min\{1,(h/(1-|t|))^\alpha\}.
 \end{split}
\]
Along a complex Brownian motion \(Z\), put \(S=|f|^2,\ p=f^*/S,\ R^2=M^2 S(1+S)\) and \(v=C_f-p\). Start the process at \(p(0)\) and use
\[
    dC_f=\left(-p f'C_f+(\partial\log R^2)v
                            +\frac{f'v}{S R^2}v\right)dZ .
\]
The differential preserves \(fC_f=1\). The curvature bound (BS2) controls the normalized distance in the prescribed balls. Coupling on the same path up to a stopping circle and then comparing successive circles yields the stability estimate after conditioning on the exit point. The denominator \(1-|t|\) limits the boundary control.

## A summable angular error

For \(f_\lambda(t)=F(t,t\lambda)\), \(|\lambda|=1\), the distance \(h\) is bounded by \(C|\lambda-\mu|\) for two angles. The positive radial band at scale \(2^k\) has angular oscillation at most \(C(2^k|\lambda-\mu|)^\alpha\). Let \(L_k\ge1\) be nondecreasing with \(S_0=\sum_k L_k^{-\alpha}<\infty\). R585 truncates angular frequencies at a multiple of \(2^k L_k\) and sums the errors before correcting the scalar residual. The resulting exact bounded inverse is supported on
\[
 n=0,\ j=0\quad\text{or}\quad n\ge1,\quad
                    |j|\le D n L_{\lfloor\log_2 n\rfloor}
\]
in \(t^n\lambda^j\), with \(D\) and the norm bound depending on \(m,\delta,\alpha,S_0\). A power \(1+\eta\) of a logarithm of the degree suffices for any \(\eta>0\) by choosing \(\alpha\) close to one. The ordinary bidisk requires \(0\le j\le n\).

## Limits of this selection method

For pairs and any \(D\ge1\), R586 gives a polynomial row with constant inverse for which the selected \(Y\) stays at distance at least \(b>0\) from all bounded functions analytic in \(t\), continuous in angle for interior \(t\), with \(|j|\le Dn\). R587 treats the local stochastic rules (EC1). Bounded exit supports force the profiles to satisfy (EC2), including \(\eta(S)>1\). The same graph restriction follows for each rule.

R588 fixes the path bound \(K\) and chooses **one row** for the entire class at each \(D\). The lower distance \(b(\delta,K)>0\) also holds for convex combinations with weights independent of \((t,\lambda)\). The rows have algebra inverses bounded in terms of the gap. This obstructs approximation of the conditioned outputs of the rules while leaving other choices of inverse available.

## 79 | Larger cones | A double logarithm for polynomial parents

## One direction for an entire measure

Fix \(D>1\) and let \(\mathcal A_D\) be the uniform closure of polynomials in \(t^n\lambda^j\) with \(n\ge0,\ |j|\le Dn\). The input row remains an ordinary bidisk row evaluated at \((t,t\lambda)\). For a vector measure annihilating \(\mathcal A_D\) in the bilinear pairing, R589 uses Fourier support in \(r>-|s|/D\). For the positive kernels of that proof write
\[
 V_N=K_N*V,\quad M_N=Q_{N,B}*|V_{BN}|,\quad E_N=M_N-|V_N|.
\]
The errors are nonnegative and \(\sum_{N\ {\rm dyadic}}\int E_N\,dm\le(\log_2 B)\|V\|\). Given \(c_0\ge0\), choose a sufficiently large dyadic \(B=B(D,c_0)\). For each \(N,x\) one bounded scalar functional \(a_{N,x}\) works on every component,
\[
 |K_N*(T V)(x)-a_{N,x}(T)V_N(x)|
       \le C\|T\|_\infty\sqrt{M_N(x)E_N(x)}
\]
for \(T=t^{-\lfloor c_0N\rfloor}G(t,t\lambda)\) with \(G\) in the original algebra. The separation of Fourier supports uses the strict margin.

## Moving the center

Write \(h\) for the reciprocal inverse cost in \(\mathcal A_D\). R590 takes the annihilator \(\mu\) from a norming law, \(\nu=(F\wedge\mu)/h\) and \(U=(\mu,\nu)\). With moments up to order two, small \(h\) requires a positive lower bound on the summed cubic changes in the normalized direction (CS2). R591 chooses a bounded Lipschitz center \(b\) from that direction. At small relative error the center is bounded away from zero. Subtracting it from the next moment costs \(O(\sqrt{M_NE_N})\), with summable weighted errors for the residual.

R592 uses all tensor powers \(\rho^j F^{\otimes j}\otimes U,\ 0<\rho<1/2\), in one Hilbert sum. The recentered masses satisfy \(M_{i+1}\le C\sqrt{M_i E_i}\) and the summed errors grow at most exponentially in depth. R593 applies a polynomial correction to the determinant comparison. The identity \(F\wedge\nu=0\) cancels the linear term from movement of that correction. Across \(l\) dyadic steps, (DL11) bounds the integrated change by \(C^{d+1}h(1+l^{2^{-d}})\). Choosing \(2^d\) comparable to \(1+\log(1+l)\) gives the stated saving.

## The estimates and their limits

For total degree at most \(n\), R593 obtains
\[
  \inf_{FJ=1,\ J\in\mathcal A_D^m}\|J\|_\infty
      \le C(1+\log(1+\log(2+n)))^q
\]
with \(C,q\) depending on \(m,\delta,D\). R594 permits \(t^u=FG+t^v H,\ 0\le u<v\) for algebra parents with both outputs in the larger cone. The bound for \(G\) replaces \(2+n\) by \(1+v/(u+1)\). The terminal residual is free.

R595 rules out a uniform first-norm summation of a fixed-degree polynomial residual even with location-dependent coefficients, a scalar gapped polynomial and finitely many angles. Both the larger frequency range and the growth of the positive bound remain relevant.

## 80 | Jet potentials | What diagonal metrics can and cannot represent

## Replacing the boundary by a finite shift

For a disk pair \(f\), let \(D=(-f_2,f_1)^{\mathsf T},\ p=f^*/|f|^2\), and write a disk inverse as \(J=p+Dv\) on the circle. Given a jet functional \(\xi\) and a measure \(\tau\) representing \(q\mapsto\xi(Dq)\), the expression
\[
                \Re\left(\xi(J)-\int v\,d\tau\right)
\]
is independent of the inverse and respects translation in R501. R596 shows that correcting the specified boundary term using only the induced maps on the observed jets cannot remove a forced nonharmonic coefficient.

R597 works on \(H=\mathbb C^N\) with shift \(S\) modulo \(w^N\), \(F=f(S)\), \(D\) now evaluated at \(S\). Put \(Y=F^*(FF^*)^{-1}\). Every multiplier solution \(G\) of \(FG=I\) has \(G=Y+DT\), with \(T=\mathcal C T^*\mathcal C\) for conjugate coefficient reversal \(\mathcal C\). Changes in \(T\) are scalar multipliers \(q(S)\). For \(M=M(f)>0\) constrain the solution by
\[
      |\langle v,\mathcal C T v\rangle|\le\langle Mv,v\rangle
                                   \qquad(v\in H).
\]
With the inner product linear in the first variable, polarization bounds \(\|T\|\) by \(\|M\|\). Joint plurisubharmonicity of the support under uniform bounds and feasibility would supply the potential. The constraints on first and second variations in (SF6) and (SF7) retain the multiplier requirement.

## An exact two-coefficient test

Take \(f=(r,sw),\ c=\bar s/(r(|r|^2+|s|^2))\). For \(N=2,\ M=\operatorname{diag}(a,b),\ b>|c|,\ a>0\), R598 computes
\[
 q_0=L v,\quad q_1=\beta q_0^2+a(1-|v|^2)u,\qquad
 L^2=a(b^2-|c|^2)/b,\quad \beta=\bar c/(b^2-|c|^2)
\]
with \(|u|,|v|\le1\). Under the regularity in (TC3) the exact conditions are holomorphic \(\beta\) and plurisubharmonic \(\log L,\log a\). The proof gives a feasible metric here and excludes uniformly bounded strictly feasible geometric progressions in growing dimension.

## Restrictions in higher dimensions

R599 realizes two prescribed boundary moments of selections from convex sets. Projection onto the first harmonic gives a necessary first derivative and an averaged second variation, even near a rank change. R600 uses this bound for even \(N\ge6\), fixed \(r>0\). No real \(C^2\) profile \((a,b,\ldots,b)\) with the above strict inequalities works on any open parameter disk.

R601 treats the limiting two-coefficient support (MR1) with bounded measurable \(L\ge0\) locally in \(W^{1,2}\) off zero. Positivity of the joint complex Hessian there near dual value \((1,0)\) forces \(L=0\) almost everywhere. R602 then assumes nonempty feasible sets and jointly plurisubharmonic supports for degree-one pairs with \(1/4<|f|<1\), and measurable diagonals \(0<d_j\le C\). On the family (DJ1) the averaged maximum adjacent jump has strictly positive lower limit. This excludes a common modulus of continuity in \(j/N\). Other potentials in G67 remain possible.

## 81 | Smooth curves | The price of two branch values

## A limit with the parent held fixed

Use the algebra row of G53 and \(0<a<1,\ \beta_a(x)=(x-a)/(1-ax)\). For \(p\ge2\) let \(K_{p,a}(F)\) be the infimum of the bounded holomorphic inverse norms on the smooth curve
\[
                 X_{p,a}=\{(z,w)\in\mathbb D^2:w^p=\beta_a(z^p)\}.
\]
For \(0\le a<1\) let \(L_a(F)\) minimize the essential supremum of a column \(H(x,z,w)\) on three circles with \(FH=1\). Require analyticity in \(x\), analyticity in \(z\) at \(x=0\), and analyticity in \(w\) at \(x=a\). Thus \(L_0(F)=C_F\) by evaluation and the dilation argument of G53. For every \(0<a_p<1,\ a_p\to a<1\), R603 gives
\[
                        \lim_{p\to\infty}K_{p,a_p}(F)=L_a(F).
\]
The same limit holds if one requires continuous boundary values for the curve inverses. A uniform bound over all parents along any one null sequence would suffice. A gap only on the curves fails for \((z,w)\), whose inverse cost there is at least \(1/a\).

Rotations by \(p\)-th roots give the expansion \(\sum_{i,j<p}z^i w^j g_{ij}(x)\) with nonnegative indices and \(x=z^p\). Local coordinates at the two branch points give removability. Uniform grids on the fibers over the circle converge after integration to three-dimensional Haar. The conditional Fourier coefficient with fixed indices \(i,j\) is eventually
\[
           x^{[i<0]}\beta_{a_p}(x)^{[j<0]}g_{i\bmod p,j\bmod p}(x).
\]
The forced zeros pass to the limit. Conversely smooth in \(z,w\), extract the factors at distinct branch values, dilate the analytic quotients if needed, then specialize to the curve and divide by the pairing. At coalescence one can use a bidisk inverse directly.

## Two one-variable inverses

Let \(U,V\) be bounded columns analytic respectively in \(z,w\), unrestricted in the other variable, with \(FU=FV=1\). R604 computes for \(a>0\)
\[
    L_a(F)=\inf_{U,V}
      \left\|\begin{pmatrix}U&0\\
         \sqrt{1-a^2}(V-U)/a&V
      \end{pmatrix}\right\|_{L^\infty(\mathcal L(\mathbb C^2,\mathbb C^{2m}))}.
\]
Compress multiplication to the span of \(1,x\sqrt{1-a^2}/(1-ax)\). For sufficiency subtract \(F^*/|F|^2\), then apply two-point ball interpolation in the kernel of \(F\). The off-diagonal entry determines the leading coefficient
\[
        \lim_{a\downarrow0}a\sup_F L_a(F)=
        \lim_{K\to\infty}\sup_F\inf_{\|U\|,\|V\|\le K}\|U-V\|=D_* .
\]

## A test at every length

Choose any such \(U_0,V_0\) with a common uniform budget. For a row \(\Phi\) let \(E_F(\Phi)\) be the sum of the two first-norm distances of \(F\wedge\Phi\) to strictly positive frequencies in the named variable, first \(z\) and then \(w\). Separating the possible bivector corrections to the two inverses yields
\[
 D_*=\lim_{\epsilon\downarrow0}
 \sup_{F,\ \|\Phi\|_1\le1,\ E_F(\Phi)\le\epsilon}
             \left|\int\Phi(U_0-V_0)\,dm_2\right|.
\]
One can impose \(\Phi F^*=0\). Even \(D_*=0\) remains open. The full bound would have to control the unscaled costs as \(a\downarrow0\).

## 82 | Analytic completion | Moving centers and ordered frequency bands

## Which laws see the distance

For \(R\in C(\mathbb T_z,A(\mathbb D_w))\) and \(b\in\mathbb D\), let \(P_b\) be the Poisson kernel, take probabilities \(\rho\perp zA\) and put
\[
   d_b(R)=\inf_{a\in A}\sup_\rho\|R-a\|_{L^2(P_b(z)\rho)},\qquad
   d(R)=\sup_b d_b(R).
\]
Write \(d_*(R)\) for the restriction to product Haar in place of \(\rho\). R605 disproves the fixed-center observation estimate (LO1). With \(L=\log(1/(1-r))\ge1,\ N\ge L^2,\ K\ge4N+4\), take
\[
 R=\frac1N\sum_{d=0}^{N-1}(zw)^d
                    \sum_{j\ge1}r^j(\bar z w)^{Kj}/j .
\]
An annihilating measure of norm one pairs to at least \(L/4\), while the second norm on zero-center laws is at most one and the distance to continuous functions analytic in \(z\) is at most \(\pi\). The center \(1-1/N\) detects the growth. The general upper bound \(\operatorname{dist}(R,A)\le C d(R)\) in (OC1) remains open.

## From independent circles to finite bands

R606 puts \(u_j(z_j,w_j)\) on separate pairs of circles with spectrum in \((-k,l)\), \(k,l\ge1\). Determine the sign by the last nonzero index in \(z\) and the first in \(w\). For the algebra requiring both signs nonnegative, put \(D=\max_j\|u_j\|_\infty,\ s_j^2=\sup_w\int|u_j|^2dm(z)\). The squared distance of the sum lies between \(\sum s_j^2\) and \(64D^2+128\sum s_j^2\). The distance is the limit under the substitutions \(z_j=z^{N^{j-1}}, w_j=w^{N^{n-j}}\) for fixed data. R607 obtains a finite rectangle estimate with the decreasing polynomial bounds in (FR1).

## A Carleson bound for local energy

R609 takes Laurent polynomials \(u_j\) supported in
\[
 [-P_j,-R_j]\times[D_j,S_j],\quad 1\le R_j\le P_j,\quad
 0\le D_j\le S_j,\quad R_j\ge6P_{j-1},\quad S_j\le D_{j-1}\quad(j\ge2),
\]
where the last two inequalities compare consecutive bands. For \(R=\sum u_j,\ U_j(z)=\sup_w|u_j(z,w)|^2\), the result is
\[
 \begin{aligned}
 \|U\|_{\mathcal C}&=\max_{j\ge2}\|U_j\|_\infty+
 \sup_{k\ge2,\ |I|\ge1/P_{k-1}}\frac1{|I|}\int_I\sum_{j\ge k}U_j\,dm,\\
 \operatorname{dist}(R,A)^2&\le C(\|u_1\|_\infty^2+\|U\|_{\mathcal C}).
 \end{aligned}
\]
Use normalized arcs including the circle, and zero for the empty tail. R608 smooths the remaining energies at each scale. Their signed differences and local oscillations have squared errors bounded in this norm. This permits an analytic damping factor above the previous frequencies. The order in \(w\) keeps the correction analytic there.

## The final test

If \(u_j=\overline{f_j(z)}w^{q_j}\), \(q_1\ge\cdots\ge q_n\ge0\), \(\operatorname{spec}f_j\subset[R_j,P_j]\) and \(P_j\le B R_j\), then
\[
       \operatorname{dist}(R,A)\le C_B d_*(R)\le C_B d(R).
\]
For \(h_j=8^j,\ R=\sum\bar z^{h_j}w^{h_j}\), one has \(d_*^2=n\). The graph \(w=z\) with Haar \(z\) and product Haar represent the origin, with integrals \(n,0\). Thus \(d_0\) and the uniform distance are at least \(n/2\). This rules out arbitrary powers in the product test. It leaves the full family of laws and the actual inverse symbols of R504 unsettled.

## 83 | Open estimates | What would finish the proof

## The distinction at one

Fix the length and the gap as in G53. The budget \(K\) is chosen before the row and law. For algebra columns, put
\[
 \begin{aligned}
 B_z&=\lim_{K\to\infty}\sup_F\sup_{\nu\perp zA}
       \inf_{\|G\|_{2,\nu}\le K}\|1-FG\|_{2,\nu},\\
 s=S_z&=\lim_{K\to\infty}\sup_F
       \inf_{\|H\|_\infty\le K,\ 1-FH\in zA}\|1-FH\|_\infty .
 \end{aligned}
\]
All laws here are probabilities. At \(s<1\) a uniform residual strictly below one allows scalar division, giving uniform inversion. Conversely uniform inversion gives \(s=0\). Under hypothetical failure \(s\ge1\) and \(B_z^2=1-s^{-2}\) by R213, with \(1/\infty=0\). Thus proving \(B_z=0\) alone would leave \(s=1\) under failure. G03 and G52 give the earlier context.

## A strict test with numbers

Relax annihilation to \(|\int v\,d\nu|\le r\|v\|_{2,\nu}\) for all \(v\in zA\), \(0<r<1\). In the first formula replace the residual norm by its square. R213 gives limiting value zero for \(s<1\), \(r^2\) for \(s=1\), and for \(s>1,\ a=1/s\),
\[
     \begin{cases}
     (\sqrt{(1-r^2)(1-a^2)}+ra)^2 & r<a,\\
     1 & r\ge a .
     \end{cases}
\]
Hence a strict improvement below \(1/4\) at \(r=1/2\) suffices. G76 and R570 reduce the laws to the delayed logarithms in (DL1) if one keeps the uniform column budget. A single finite \(K\) giving worst squared error at most \(b<1/4\) there implies \(C_F\le K/(1-2\sqrt b)\). The finite weighted budgets on that smaller class already allow exact solutions with fixed slack. The two choices of budget must be kept distinct.

## Other equivalent estimates

G54 asks for a positive margin after three trace columns. G67 asks for an extension with a uniform bound on the indicated spaces of jets. G77 reduces the question to a bound independent of the cycle and perfect matching. The infinite tree computation in R583 leaves the finite cycles open. G81 recovers each original cost along any one null sequence of branch separations. It still needs a bound uniform over the parents.

The separate Theorem D limit in G58 concerns \(FG+hH=h^a\) for the prescribed rescaling of a bounded holomorphic row. R451 identifies the limit with the original inverse cost, allowing infinity. Its growing upper estimate does not imply finiteness of the limit.

## Reading the positive results

R450 allows arbitrarily many Poisson widths subject to the covering hypotheses in G57. G71 gives an exact linear solution for pairs on the stated doubling laws with a strict Fourier margin. G79 changes the output cone and retains a degree dependence. G82 imposes an order on the frequency bands. None removes all restrictions at once. Research paused after R609 on 28 December 2026. The working proofs are available for review. This record makes no claim of a solution to the full problem.
