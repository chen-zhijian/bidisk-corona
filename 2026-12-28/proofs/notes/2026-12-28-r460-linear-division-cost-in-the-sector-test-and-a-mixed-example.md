# R460. Linear division cost in the sector test and a mixed example

28 December 2026. Endpoint. The exponent in [R459](2026-12-28-r459-positive-analytic-tests-and-the-cost-of-covering-negative-values.md) improves using the product solution in [R319 §1](2026-12-27-r319-the-negative-powers-after-conditional-averaging.md). At the base coordinates a family of positive smooth laws satisfies the strong imbalance required by R459, for any prescribed finite list of fixed exponents. The same laws cannot be relative witnesses for any parent with the fixed gap. A shift of the signed functional detects the difference.

## 1. Improved exponent and an analytic multiplier

Use (PAT1), \(A,m,\delta,F,\sigma\) as in R459. For \(a\in A\) let \(N_r(a\sigma)\) denote the norm in §1 there with complex measure \(a\sigma\). For \(2\le r<\infty,\ 0<\theta<1,\ M\ge M_0(r)\), any \(T\in A\) with \(\Re T\ge0\), and any scalar contraction \(B\in A\), one has
\[
 \boxed{\quad
 \left|\int a B T^\theta d\sigma\right|
 \le C h M\int |a T^\theta|\,d\sigma+
          C e^{-cM} N_r(a\sigma)\|T^\theta\|_{r,m_2}.\quad}     \tag{SCT1}
\]
Constants depend only on \(r,\theta,m,\delta\). In particular with \(a=B=1\) one can absorb the first term for \(M=c_0/h\) at small \(h\), giving **\(e^{-c/h}\)** in place of \(e^{-c/\sqrt h}\) in (PAT2). Thus (PAT6) and the lower bound after (PAT7) hold with \(\exp(c/h)\) as well. For \(T=1\) and \(B=1\), any multiplier with integral a fixed fraction of its first norm must have exponentially larger \(N_r(a\sigma)\) than the absolute integral when \(h\) is small.

For the proof use [A036, Lemma 3, (5)](../../output/pdf/bidisk-corona-2026-12-24/notes/036-fourier-subspaces.tex). In that notation \(D=\iota_F,\ FH_z=FH_w=1,\ H_w-H_z=D B_0\) for bounded fields, \(H_z,H_w\) analytic in the named variables, and \(B_0\) has no coefficient with both indices negative. The bounds are uniform. The Stokes identity used there gives the mixed term \(2p\wedge\bar\partial_w p\wedge\bar\partial_z p\) before contraction. The correction by \(DC\) removes its doubly negative moments without changing \(DB_0\). The mixed derivative in the area estimate is controlled in (9) there by applying the disk area bound in the second variable with a first-variable area Hilbert norm, then in the first. The product of first derivatives in the tent bound comes from \(F\otimes F\). These checks are relevant for rows longer than two.

For a contraction \(v\in A\) use the two expressions
\[
 Y=v H_z+D P^w_{<0}(vB_0)=v H_w-D P^w_{\ge0}(vB_0).
\]
The first expression has only nonnegative first indices by the missing quadrant, and the second only nonnegative second indices. Also \(FY=v\) since \(D^2=0\). In particular for dyadic \(P\ge4\),
\[
                    \|Y\|_P\le C P\|v\|_P .
\]
For clarity, for real trigonometric data \(f\) and the zero-constant Hilbert transform \(\mathcal H\), taking the real part of \((f+i\mathcal H f)^2\) in terms of its imaginary part gives \((\mathcal H f)^2=f^2-(\int f)^2+2\mathcal H(f\mathcal H f)\). Hölder gives the recursion \(C_{2p}\le C_p+\sqrt{C_p^2+1}\le 2C_p+1\) on the real operator norms, starting at two. One may drop the negative constant when taking the pointwise upper bound. Pass to the complex components and integrate in the first variable. This proves the displayed estimate with fixed row length.

In (PAT3) replace the truncation height by \(4C P\). The same unweighted closedness argument gives budget \(C'P\) and \(r\)-th power error \(C_r e^{-cP}\int|v|^Pdm_2+\eta\) for dyadic \(P\ge r\). Choose \(M\le P<2M\). Apply this with \(v=Bv_t\) in (PAT4)–(PAT5), so \(|v|^P\le |v_t|^P\). Integrate the error against \(a\sigma\), using (PAT1) on the whole column after multiplication by \(a\). The estimates and limiting sums in R459 give (SCT1). The multiplier in the error functional is \(a\), with no need to include \(B\).

## 2. A base-coordinate obstruction

Let \(n\ge2,\ N\ge n\) be integers, let \(K_n(x)=n^{-1}|1+x+\cdots+x^{n-1}|^2\), and set \(u=K_n(z\bar w)\), \(D_0=(zw)^N\). Consider
\[
                d\sigma=u(1+\tfrac12\Re D_0)\,dm_2 .           \tag{SCT2}
\]
The variables \(z\bar w,zw\) have joint Haar law by their integer character matrix. Also \(u\,dm_2\) represents the origin, by its mixed frequencies. The only nonconstant analytic coefficients of the density come from \(D_0 u/4\), supported at \((N+j,N-j),\ |j|<n\), both strictly positive. Its canonical analytic function and real part are
\[
              H=1+\tfrac12 D_0u,\qquad q=1+\tfrac12 u\Re D_0 .
\]
For \(1<p<2\), \(\|q\|_p\asymp_p n^{1-1/p}\) and \(D_p(q)\asymp n\) for all sufficiently large \(n\). Indeed \(0\le K_n\le n\) and \(K_n\ge c n\) on an arc of length \(c'/n\) around one by summing real parts. Use the independent set \(\{\Re D_0<-1/2\}\). The test \(u\) itself in (PAT7) gives \(\int q^- u\ge c n\), and the constant \(n\) is a majorant. In particular the two large signed integrals of R459 §4 are possible for ordinary positive probabilities.

For every fixed \(2\le r<\infty\), \(N_r(\sigma)\asymp_r n^{1/r}\) by the density bound in dual norm and the analytic test \(D_0u\), whose integral is \(\int u^2/4\). Yet
\[
 \int |T|^\theta d\sigma
   \le \frac{3}{2\cos(\pi\theta/2)}
                 \Re T(0,0)^\theta\le C_\theta\|T^\theta\|_r
\]
by domination by \(3u/2\) and origin representation. Thus the ratio in (PAT2) can be \(O_{r,\theta}(n^{-1/r})\) even after taking the supremum over \(T\). For any finite list of parameters and any desired exponential separation one may take \(n\) large enough. Replacing \(u\) throughout (SCT2) by \((1+u)/2\) makes the density strictly positive and preserves all the estimates up to absolute factors.

Nevertheless
\[
              \int D_0 X\,d\sigma=X(0,0)/4\qquad (X\in A).
\]
Indeed all the nonconstant analytic moments of \(\sigma\) have total degree exactly \(2N\). Taking \(a=D_0\) in (SCT1) gives \(N_r(a\sigma)=1/4\) and detects the obstruction. More directly use a constant unit column \(v\) with \(F(0,0)v=|F(0,0)|\). Then (PAT1) applied to \(D_0v\) gives **\(h\ge\delta/4\)**. No inverse theorem for these laws was used.

## 3. Scope

The example tests the unshifted R459 criteria at the base coordinates only. It does not give a counterexample to a criterion taking all multipliers or all coordinate systems simultaneously. The next question is whether a positive law must admit some analytic multiplication retaining a definite fraction of its first norm in the pairing, with a controlled cost on the remaining analytic moments. The ability to select a highest nonzero coefficient gives no such uniform fraction when individual coefficients are small or when no highest one exists.
