# R393. Windowed powers and Poisson sweeps of the minimum column

27 December 2026. Endpoint, working proof. The main estimate is on the **original** norming probability under the constant perturbation bound (SGH1) with \(a\ge1/2\). A phase polynomial with coefficients concentrated near a high degree gives a squared bound \(O_m(1/n)\) for the adjoint of the entire tensor power on every \(P\bar u\), \(u\) analytic in second norm, measured against \(\|u\|_2\). There is no additive perturbation error. Consequently the Poisson sweep of *every* scalar analytic contraction of the \(\ell\)-th tensor power has a density \(1+O_m(\ell^{-1/2})\) in \(C^{1/2}\). For global algebra contractions, on selected failing rows the uniform error also tends to zero at **fixed** \(\ell\). No slice estimate is assumed.

## 1. Hypotheses and perturbations

Use \(A=A(\mathbb D^2)\), Euclidean norms, \(m\ge2\) and an individually gapped row \(F\in A^{1\times m}\) of supremum norm at most one on the closed bidisk. Write
\[
       \lambda=\lambda(F)=(\inf_{FG=1}\|G\|_\infty)^{-1}.
\]
Suppose \(0<a\le1\) and
\[
      \lambda(F-\lambda v^*)\ge a\lambda
                 \quad(v\in\mathbb C^m,\ |v|=1).                  \tag{SGH1}
\]
Here \(v\) is a constant column. If \(\lambda<\min |F|\) on the closed bidisk then some \(a(F)>0\) works, by compactness and continuity of the reciprocal cost on the gapped rows. Continuity follows by perturbing an individual inverse and dividing by the resulting pairing. The constants below are uniform for \(a\ge1/2\), and otherwise may depend on \(a\).

On a probability \(\nu\) on the closed bidisk, put \(X=\overline A^{L^2(\nu)}\), \(P=P_X\) also on arrays and \(T=M_F^*/\lambda\), with multiplication on \(X\). Take an exact norming law as in [R099 (EN1)–(EN2)](2026-12-26-exact-norming-law-and-defects.md) or [R388 (SNL1)–(SNL2)](2026-12-27-r388-simple-norming-laws-with-many-near-optimal-tilts.md), so that
\[
 \begin{gathered}
  \left|\int FY\,d\nu\right|\le\lambda\int |Y|\,d\nu\quad (Y\in A^m),
       \qquad g=T1\in X^m,\qquad Fg=\lambda,\qquad |g|=1\quad\nu\text{-a.e.},\\
               T P\bar u=P(g\bar u)\qquad (u\in X).
 \end{gathered}                                                     \tag{SGH2}
\]
Indeed \(g\) is the unique second norm minimizer at pairing \(\lambda\). Algebra near-minimizers converge to it in second norm by orthogonal minimization, and after dividing by their uniform norms are contractions converging to \(g\). The last identity follows by commuting adjoints for algebra \(u\) and passing in second norm.

Call members of \(X\cap L^\infty(\nu)\) with norm at most one **local contractions**, including finite arrays with pointwise operator norm at most one. They act by multiplication on \(X\), since a product with an algebra function belongs to \(X\) and one can then approximate the other input. Call second norm limits of closed-bidisk algebra contractions **global limits**. They are local contractions by subsequences. Products and tensor products of compatible global limits are again global limits by telescoping. In particular \(g\) is a global limit.

If uniform division fails at \(m,\delta\), choose the rows of [R199 (SAP1)–(SAP2)](2026-12-26-stability-under-analytic-row-perturbations.md) **before** any new pullback. They have \(\delta-o(1)\le|F|\le1\) throughout the closed bidisk and \(\lambda\to0\). With \(l=1+\log(1/\lambda)\), \(b=\lambda l(1+\log l)^2\to0\), one may use
\[
  a=1-C b,\qquad
  \lambda(F-\lambda h)\ge a\lambda\quad(\|h\|_\infty\le1,\ h\in A^{1\times m}),
 \qquad
        \sup_{h\ {\rm global\ limit}}\left|\int h g\,d\nu\right|\le C b .
                                                                    \tag{SGH3}
\]
For the first bound use the descent comparison in R199 §1 as in [R200 (PAA2)](2026-12-26-phase-averaging-the-perturbed-adjoint.md). A relative drop \(s\le1/2\) costs at least \(c s\lambda/b\) in displacement, and the same comparison excludes larger drops here. The moment estimate follows from (SAP2) by second norm convergence. Equivalently expand the squared adjoint bound on \(1\) in the direction of a phased row and use the one-sided derivative in (SAP1). Thus the bounds apply also to the closed-bidisk form of (SGH2). The choice of row is independent of the norming law, all powers and all tests.

## 2. The phase window

Write \(S_n(g)=(g^{\otimes n})^{\mathsf T}\), the row indexed by words. One may compress to the symmetric coordinates \(\sqrt{\binom n\alpha}g^\alpha\). Under (SGH1)–(SGH2), for every \(n\ge1\) and \(u\in X\),
\[
 \boxed{\quad
 a^2\|M_{S_n(g)}^*P\bar u\|^2
    =a^2\sum_{|\alpha|=n}\binom n\alpha\|P(\bar u\,\overline{g^\alpha})\|^2
     \le E_n\|u\|^2,\qquad
 E_n=\frac{m-1}{n}+C_m n^{-4/3} .\quad}                           \tag{SGH4}
\]
Here and below \(C_m\) can be increased for bounded \(n\). This relative estimate is against the original, possibly unbounded analytic input. It gives no claim about division by \(\|P\bar u\|\).

We prove simultaneously a version for approximate minimizers in the setting of [R395 §§1–3](2026-12-27-r395-decay-of-symmetric-powers-at-the-bottom.md). In this version \(X\) comes from **any** probability as above, or is the space of a finite-dimensional pair of commuting contractions with its algebra calculus \(M\). Replace \(g\) by any algebra column \(G\) with \(\|G\|_\infty\le1\), \(FG=c\lambda,\ 0<c\le1\). For unit \(x\in X\), write \(d=\|Tx\|^2-1\ge0\). Then under (SGH1) alone
\[
         \boxed{\quad a\|M_{S_n(G)}^*x\|
                      \le\sqrt{E_n}+\sqrt{d+2(1-c)} .\quad}         \tag{SGH5}
\]
The perturbation factor is multiplicative even for unbounded degrees. We use only constant row directions in this calculation.

Write \(G=g,\ x=P\bar u\) in the exact version. Let \(N\) denote the ambient multiplication or the normal functional calculus of the commuting unitary dilation from [R270 §3](2026-12-27-r270-a-trace-bound-for-relative-spectral-intervals.md), so \(M_f=P N_f|_X\). The algebra inverse bound implies \(\|M_R^*x\|\ge\lambda(R)\|x\|\) for each gapped row \(R\). For exact laws take \(w=\bar u\) in the ambient space and \(e=0\). In the approximate version take \(w=x,\ e=Tx-N_G x\), so that
\[
            \|e\|^2\le d+2(1-c)
\]
by \(\langle Tx,M_Gx\rangle=c\). For scalar \(L=v^*G\), \(|v|=1\), in both versions one has
\[
  M_{L^j}^*x=P N_{L^j}^*w,\qquad
  T M_{L^j}^*x=P N_{L^j}^*(N_G w+e).                              \tag{SGH6}
\]
In the exact case use (SGH2) with \(uL^j\) and invariance of \(X\) under \(L\). In the approximate case commute the analytic adjoints first on \(X\), then use compression. This avoids an invariance assumption on \(X\) inside the unitary dilation.

Let \(v\) be uniform on the complex unit sphere and \(D_j=\binom{j+m-1}{m-1}\). Then
\[
      \mathbb E |v^*z|^{2j}=|z|^{2j}/D_j,\qquad
      D_j\mathbb E\|M_{L^j}^*x\|^2=\|M_{S_j(G)}^*x\|^2=:p_j .
\]
For example, divide an isotropic complex Gaussian column by its length. The first squared coordinate of the resulting vector has tail \((1-t)^{m-1}\) at \(0\le t\le1\), by conditioning on the other independent exponential squares before normalization. Integration gives the first formula, whose coefficients in \(z,\bar z\) give the second. Also \(p_{j+1}\le p_j\) by applying the contractive row adjoint of the entries of \(G\) to every word translate.

Take a real finitely supported sequence \(\alpha_j\), \(j\ge0\), with \(\alpha_0=0\). Set
\[
           y_j=\sqrt{D_j}\,\alpha_j M_{L^j}^*x,\qquad y_{-1}=0 .
\]
Test (SGH1) on \(\sum_j t^j y_j\) with row \(F-\lambda\bar t v^*\) and integrate \(|t|=1\) in normalized Haar measure. Parseval as in R200 (PAA7), then averaging in \(v\), gives
\[
             a^2\sum_j\alpha_j^2 p_j
                   \le\sum_{j\ge1}\mathbb E\|T y_j-vy_{j-1}\|^2 . \tag{SGH7}
\]
The sum includes the final difference just beyond the support. By (SGH6) the contribution of \(e\) to the **square root** of the right side is at most \(\|e\|(\sum_j\alpha_j^2)^{1/2}\), using the spherical formula and \(|G|\le1\) in the normal calculus.

For the other part discard the orthogonal projection and calculate on a spectral fiber. Write \(z=G\) there, \(s=|z|^2\le1,\ r_j=D_{j-1}/D_j=j/(j+m-1)\). The averaged squared norm of the column
\[
       \sqrt{D_j}\alpha_j\overline{(v^*z)}^j z
           -\sqrt{D_{j-1}}\alpha_{j-1}\overline{(v^*z)}^{j-1}v
\]
is exactly
\[
             s^{j-1}\left[
             (s\alpha_j-\sqrt{r_j}\alpha_{j-1})^2+
                           (1-r_j)\alpha_{j-1}^2\right].          \tag{SGH8}
\]
Indeed the cross term uses \(\mathbb E|v^*z|^{2j}\). The first squared term including its weight is at most
\[
    3(\alpha_j-\alpha_{j-1})^2+
                       C_m j^{-2}(\alpha_j^2+\alpha_{j-1}^2)
\]
by \(s^{j-1}(1-s)^2\le C j^{-2}\) and \(1-\sqrt{r_j}\le(m-1)/j\).

For large \(n\), take \(k=\lfloor n^{2/3}\rfloor\) and \(\alpha_j=(1-|j-(n-k)|/k)_+\). The squared sum is comparable with \(k\), the squared first differences sum to \(2/k\), and the nonzero differences in (SGH8) have \(n-2k\le j\le n\). Thus
\[
    \sum_{j\ge1}\text{expression in (SGH8)}
            \le\left(\frac{m-1}{n}+O_m(n^{-4/3})\right)
                            \sum_j\alpha_j^2
\]
uniformly in \(s\), using \(1-r_j=(m-1)/(j+m-1)\). Integrate against the spectral measure of \(w\), take the triangle inequality for the two parts, and use \(p_j\ge p_n\) on the support. This proves (SGH4) and (SGH5), with bounded \(n\) covered by contraction.

## 3. A full scalar sum

Suppose for a local row contraction \(h\) of length \(m\) we have
\[
             \|(T-t M_h^*)y\|\ge a\|y\|
                  \quad(|t|=1,\ y\in X).
\]
This holds for constant unit rows by (SGH1), and for all global limits on the selected sequence by (SGH3). For the latter take an almost everywhere convergent subsequence of uniformly bounded approximants and pass in the adjoints by dominated convergence followed by projection. Set \(L=h g\). For exact laws and \(u\in X\),
\[
 \boxed{\quad
 a^2\sum_{j\ge0}\|P(\bar u\,\bar L^j)\|^2
 \le \|P(\bar u g)\|^2+
       \int_{\{|L|<1\}} |u|^2
                     \frac{|h|^2-|L|^2}{1-|L|^2}\,d\nu
             \le 2\|u\|^2 .\quad}                                \tag{SGH9}
\]
Use the phase polynomial on \(y_j=P(\bar u\,\bar L^j)\), \(0\le j\le N\). Its \(j=0\) difference is \(P(\bar u g)\). Its internal differences are \(P(\bar u\,\bar L^{j-1}(\bar L g-h^*))\), by (SGH2). Pointwise \(|\bar L g-h^*|^2=|h|^2-|L|^2\), zero also at \(|L|=1\). Removing the internal projections and summing the geometric series gives the integral above. The terminal term \(\|M_h^*y_N\|^2\le\|u\|^2\) first shows the full squared sum is finite. Consequently \(y_N\to0\) and this terminal term vanishes, proving (SGH9). For example if \(|L|=1\) almost everywhere then for \(u=1\) the sum from \(j=1\) on is at most \(a^{-2}-1\).

At a fixed \(F\) with \(\lambda<\min |F|\) one may even use (SGH9) for all local row contractions with a possibly smaller \(a_F>0\). Indeed \(F(z,w)-\lambda s\) has no common zero on the product of the closed bidisk with the closed Euclidean unit ball of rows \(s\). In the uniform closure of the polynomials on this product every character is evaluation, by testing the coordinates and linear forms on \(s\), then using density. Hence the row has an individual inverse \(Y\) in this algebra by the maximal ideal theorem. Substitution \(s=\bar t h\) gives a local multiplier inverse of norm at most \(\|Y\|_\infty\), by uniform polynomial approximation followed by restriction almost everywhere. One may take \(a_F=\min(1,(\lambda\|Y\|_\infty)^{-1})\). This argument gives no uniform control of \(a_F\) along a failing sequence.

## 4. Scalar outputs of arbitrary high powers

Return to just (SGH1)–(SGH2). Let \(\ell\ge1\), and take **any local row contraction** \(B\) of length \(m^\ell\), and a local scalar contraction \(H\). Use
\[
      L=B g^{\otimes\ell},\qquad
      c_j(H)=\int H L^j\,d\nu,\qquad
      \mathcal C_H(z)=\int H\frac{z L}{1-z L}\,d\nu
                  =\sum_{j\ge1}c_j(H)z^j\qquad (|z|<1).
\]
Constants below depend only on \(m,a\). The function extends continuously to the closed disk and
\[
    \boxed{\quad
      \|\mathcal C_H\|_{C^{1/2}(\mathbb T)}\le C\ell^{-1/2} .
      \quad}                                                       \tag{SGH10}
\]
This includes the supremum norm. On the sequence (SGH3), if \(B,H\) are global limits, then
\[
   \boxed{\qquad
     \|\mathcal C_H\|_\infty
                 \le C_m \min\{\ell^{-1/2},(b/\ell)^{1/3}\}.
             \qquad}                                               \tag{SGH11}
\]
The boundary function here is the limit from inside the disk. No pointwise absolute integrability of the boundary resolvent against \(\nu\) is required.

For the proof, for any \(u,v\in X,\ j\ge1\), (SGH4) gives
\[
    \left|\int u v L^j\,d\nu\right|
          \le \|P(\bar u\,\bar L^j)\|\,\|v\|
          \le C(\ell j)^{-1/2}\|u\|\|v\| .                         \tag{SGH12}
\]
Indeed \(L^j=S_{\ell j}(g)(B^{\otimes j})^{\mathsf T}\) and the second multiplier is a contraction. We prove a uniform dyadic Fourier estimate. For dyadic integers \(N=1,2,4,\ldots\), set \(k=\max(1,N/2)\) and
\[
     p_{k,\theta}(z)=k^{-1/2}\sum_{r=0}^{k-1} e^{-ir\theta}z^r,
     \qquad A_k=\sup_\theta \int |p_{k,\theta}(L)|^2\,d\nu .
\]
Use (SGH12) with \(u=H p_{k,\theta}(L),\ v=p_{k,\theta}(L)\). Multiply by \(e^{-ij\theta}/k\) and sum for \(N\le j\le8N\). This yields
\[
 \left\|\sum_s d_{s,N}c_s(H)e^{-is\theta}\right\|_\infty
       \le C(\ell N)^{-1/2} A_k,\qquad
 d_{s,N}=k^{-2}
     (1_{[0,k-1]}*1_{[0,k-1]}*1_{[N,8N]})(s)                    \tag{SGH13}
\]
where convolution is on the integers. The weights equal one for \(2N\le s\le8N\), since the first two indices always sum to at most \(N\).

Choose a smooth function \(\phi\) equal to one on \([0,2]\) and zero on \([4,\infty)\), and put \(\psi(t)=\phi(t/2)-\phi(t)\) for \(t\ge0\), extended by zero on the negative axis. Its support lies in \([2,8]\). Convolution on the circle by \(\sum_s\psi(s/N)e^{-is\theta}\) has uniform \(L^\infty\) operator norm. Indeed the kernel is bounded by \(CN\), and two discrete differences bound it by \(C/(N\theta^2)\) for \(0<|\theta|\le\pi\). Thus
\[
      B_N(H):=\left\|\sum_s\psi(s/N)c_s(H)e^{-is\theta}\right\|_\infty
             \le C(\ell N)^{-1/2} A_k .                           \tag{SGH14}
\]

To bound \(A_k\), let \(\sigma\) be the sweep of \(L\), the average under \(\nu\) of the Poisson probabilities at \(L\), with point masses when \(|L|=1\). Its positive moments are \(c_j(1)\). Subharmonicity gives
\[
   \int |p_{k,\theta}(L)|^2\,d\nu
       \le\int |p_{k,\theta}(\zeta)|^2\,d\sigma(\zeta).
\]
The last integral uses only frequencies \(|s|<k\). Use
\(\phi(s)+\sum_{M\ {\rm dyadic}}\psi(s/M)=1\) for nonnegative \(s\). In this integral one can replace \(d\sigma\) by the finite Fourier polynomial density relative to normalized Haar \(dm_{\mathbb T}\) formed from the constant one, the positive moments with weights \(\phi(s)\) for \(s\ge1\), the blocks with \(2M<k\), and the conjugates. Indeed the moments agree at the required frequencies. Since \(\int |p_{k,\theta}|^2 dm_{\mathbb T}=1\), this gives
\[
      A_k\le C_0+2\sum_{2M<k} B_M(1)
\]
with \(C_0\) absolute. In particular \(B_N(1)\le C N^{-1/2}(C_0+2\sum_{M<N} B_M(1))\). The partial sums including \(C_0\) are bounded by \(C_0\prod_{N\ {\rm dyadic}}(1+2C N^{-1/2})<\infty\). This proves \(A_k\le C\) and \(B_N(H)\le C(\ell N)^{-1/2}\), without assuming a density bound at the start.

The low positive frequencies are \(O(\ell^{-1/2})\) by (SGH12). Summing the smooth blocks gives a uniformly convergent series of analytic polynomials on the closed disk with the claimed coefficients. On the boundary the \(N\)-block has derivative bounded by \(C N B_N(H)\) by the degree bound \(8N\). For example apply Cauchy's estimate at radius \(1/N\) about a boundary point, using the reversed polynomial to bound the growth to radius \(1+1/N\) by \((1+1/N)^{8N}\). Summing the resulting differences up to \(N\le1/|\theta-\theta'|\) and the supremum bounds above that scale proves (SGH10).

For the selected rows and global limits, \(|c_j(H)|\le C b\) for every \(j\ge1\), by writing \(H L^j=h g\) where the residual row \(h\) contracts \(B\) against \(\ell-1\) copies of \(g\) and includes \(H L^{j-1}\). Its global approximation follows by tensor products and contraction of the indicated slots. Thus \(B_N(H)\le C N b\) as well. Sum the minima of these bounds and (SGH14) over dyadic \(N\), splitting at \(N=(\ell b^2)^{-1/3}\) when this is at least one. The low positive frequencies obey both corresponding bounds, proving (SGH11).

## 5. Distribution and inverse-cost tests

The sweep \(\sigma\) in §4 has the continuous density
\[
     w(\zeta)=1+2\Re\mathcal C_1(\bar\zeta)
\]
by the equality of all Fourier moments. In particular
\[
 \boxed{\quad
   \|w-1\|_{C^{1/2}(\mathbb T)}\le C_{m,a}\ell^{-1/2},\qquad
   \|w-1\|_\infty\le C_m\min\{\ell^{-1/2},(b/\ell)^{1/3}\}
             \quad\text{in (SGH3) for global limits } B .\quad}    \tag{SGH15}
\]
Only the second bound needs (SGH3). Thus letting \(\gamma=\|w-1\|_\infty\), one has \(\int |p(L)|^2\,d\nu\le(1+\gamma)\|p\|_{H^2}^2\) for all disk polynomials simultaneously by subharmonicity. For any nonnegative integrable circle function, the mean of its Poisson extension at \(L\), using the original circle function on \(|L|=1\), is between \(1-\gamma\) and \(1+\gamma\) times its circle integral by the definition of the sweep. These are statements about the sweep. A constant zero \(L\) also has Haar sweep.

For \(|\xi|=1\) and \(0<r\le1\),
\[
            \nu\{|1-\bar\xi L|\le r\}
                   \le \frac{4r}{2-r}(1+\gamma).                  \tag{SGH16}
\]
Indeed the real part of \((1+zL)/(1-zL)\) at \(z=(1-r)\bar\xi\) has integral at most \(1+\gamma\) by (SGH15) and the Poisson formula, and is at least \((2-r)/(4r)\) on this set. In particular for any \(D\) local column contractions \(Y_i\) of length \(m\), including choices depending on the original law,
\[
        \nu\left\{\min_{1\le i\le D}|Y_i-\bar g|\le r\right\}
                       \le C_{m,a} D r .                           \tag{SGH17}
\]
Use \(L=Y_i^{\mathsf T}g\), \(\ell=1\), and a union bound. For example take \(Y_i=V_i^{\mathsf T} V_i g\) with constant unitary matrices \(V_i\). Then \(|Y_i-\bar g|=2|\Im(V_i g)|\), giving a linear small-ball estimate for proximity to each of these real subspaces. The bound works with arbitrary measurable selection among the \(D\) outputs. A single atom of \(g\) is impossible already at an individual parent with \(\lambda<\min|F|\). The uniform version at \(a\ge1/2\) would contradict any construction on the selected sequence giving a fixed positive mass at precisions \(r=o(1/D)\).

There is also an improvement to the degree dependence of R395 (SIP6). Use the algebra column \(G\) of (SGH5), any rectangular algebra contraction \(V\) with \(m^n\) rows and any finite output length, and any \(t\ge0\). Under (SGH1),
\[
 \lambda^2\le \lambda\big((F,t S_n(G)V)\big)^2
         \le\lambda^2+t^2 a^{-2}
                 \left(\sqrt{E_n}+\sqrt{2(1-c)}\right)^2 .        \tag{SGH18}
\]
Test the adjoint of the enlarged row on \(1\) at an original exact norming law, where \(d=0\), and use the old inverse for the opposite direction. Thus **any fixed amplitude** \(t\) is allowed with ratio of reciprocal costs tending to one along the selected sequence, if \(n\lambda^2\to\infty\) and \(1-c=o(\lambda^2)\). This is before rescaling. Division by \(\sqrt{1+t^2}\) to enforce the upper bound one gives a closed-bidisk gap at least \((\delta-o(1))/\sqrt{1+t^2}\) and divides the reciprocal cost by the same factor \(\sqrt{1+t^2}\).

## 6. Remaining difficulty

Neither (SGH4) nor (SGH5) bounds the first power by the higher ones. For example multiplication by the exact pairing to compare successive orders costs a factor \(\lambda^{-1}\), and monotonicity goes the wrong way. Even (SGH11) gives smallness against uniformly bounded global limits, with no small bound here against every unit vector in the original second norm space. The next test is to exploit the analytic relation with \(F\) to obtain local contractions covering a fixed fraction of \(\bar g\) at the scale excluded by (SGH17), or to rule out this strategy by an example with the same perturbation constants. A measurable pointwise optimizer by itself gives no such local contraction. No contradiction or full inverse estimate has been obtained.
