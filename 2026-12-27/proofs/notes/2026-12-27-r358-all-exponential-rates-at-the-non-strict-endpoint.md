# R358. All exponential rates at the non-strict endpoint

27 December 2026, endpoint. Conditional working proof. A second delayed mask improves the high part of the product estimate in [R357 (SPC6)](2026-12-27-r357-exponential-trace-from-separated-products-of-smoothed-cuts.md). Its cost enters inside a square root with an extra factor of the singular threshold. The original short mask is retained.

## 1. Hypothesis and conclusion

Keep the entire finite commuting-pair setting of R357 §1, with fixed \(m,\delta\), all parent rows gapped on the closed bidisk and \(A=RR^*,\ q(h)=n^{-1}\operatorname{rank}\mathbf1_{[0,h^2]}(A)\). Assume \(S_z\le1\) for this class. For each \(0<\eta\le1\) fix \(K_\eta\ge1\) such that for every such parent and every integer \(i\ge1\) there are algebra coefficients
\[
       z^i(1-z^i b'_i)=F G'_i,\qquad
       \|b'_i\|_\infty\le1+\eta,\qquad \|G'_i\|_\infty\le K_\eta .
                                                                    \tag{SAM1}
\]
Use [P01 (11)](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex) with its [power transfer proof](2026-12-24-power-transfer.md) at ratio two. Also fix one power bound of R357 §1 with \(\gamma=1/8\), available by [R353 (EOC1)](2026-12-27-r353-exponential-weights-at-many-ordered-cuts.md) under this hypothesis, or by P01 (16)–(18). This bound is fixed independently of \(\eta\).

For \(0<h\le1\) set
\[
                 \alpha(h)=\min\left(1,\inf_{0<\eta\le1}
                                   \sqrt{\eta+hK_\eta}\right).
\]
Thus \(\sqrt h\le\alpha(h)\le1\), and \(\alpha(h)\to0\) by first fixing \(\eta\), then letting \(h\downarrow0\), then decreasing \(\eta\). We prove
\[
 \boxed{\quad q(h)\le C\exp(-c/(h\alpha(h))),\qquad
       \sup_{F,S_1,S_2} n^{-1}\operatorname{tr}\exp(L A^{-1/2})
                          <\infty\quad\text{for every fixed }L>0.\quad}
                                                                    \tag{SAM2}
\]
Here \(c,C\) can be chosen independently of the function \(\eta\mapsto K_\eta\). The all-rate bounds can depend on it and on \(L\). In particular the norm of the minimum-norm right inverse divided by \(1+\log n\) tends uniformly to zero as \(n\to\infty\). No rate of convergence to \(S_z\) is assumed.

## 2. A product in every contraction metric

Keep the notation of R357 §§2–4, in particular \(N=S_1^*,\ D=\phi(A/h^2),\ B=D^4,\ V=I-T\). Take \(p=4\), \(q=q(h)>0\) and
\[
  x=1+\log(1/(q h^2)),\quad e=h x^{1/8},\quad
  K=\lceil 1/(q h^4)\rceil,\qquad t=h\alpha(h)+e^4 .
\]
We only need \(t\le t_0\) small. The larger value of \(K\) still has \(1+\log(1+2K)\le C x\). It makes the right side of R357 (SPC4) at most \(C h^4d\) for the same integrated choice of the long masks \(C_i\). In the family decomposition \(O_\circ(a)\) use \(\|J_1\|_\Sigma\le C h^2\sqrt d\) for the exceptional term throughout this note. We use \(a\ge h^2\). All algebra rules remain valid. In particular (SPC5) holds, and (SPC6) for the original \(V\) still holds with \(O_\circ(h)\).

All metrics \(M\) of R357 §2 make **both** \(N=S_1^*\) and \(S_2^*\) commuting contractions. Indeed the proof using \(A\) and the infimum formula applies to each coordinate. Therefore for
\[
       U_i=N^i b'_i(S_1,S_2)^*\qquad (i>0)
\]
the operator norm in every \(M\) metric is at most \(1+\eta\), by the two-contraction functional calculus applied to the conjugate-coefficient functions. Write \({}^\dagger\) for the \(M\) adjoint. For any \(y\) in that Hilbert space,
\[
 \|(I-U_i^\dagger)y\|_M^2\le
       (2\eta+\eta^2)\|y\|_M^2+2\Re\langle(I-U_i)y,y\rangle_M .
                                                                    \tag{SAM3}
\]
This follows by expansion. With \(y=N^i C_i D v\), \(\|v\|\le1\), we have \(\|y\|_M\le C\) and
\[
    \|(I-U_i)y\|_M
    =\|C_i G'_i(S_1,S_2)^* R^* Dv\|_M
                      \le C K_\eta h .
\]
The equality uses commutation and (SAM1), while the estimate uses the ordinary calculus and norm equivalence. Thus
\[
     \|(I-U_i^\dagger)N^i C_i D\|_{\mathcal X\to M}
                         \le C\sqrt{\eta+hK_\eta}.
\]
When \(\alpha(h)<1\), choose one \(\eta\) within factor two of the infimum in its definition and use
\[
          V_i'=(I-U_i)V_i\ (i>0),\qquad V'_0=0 .
\]
When \(\alpha(h)=1\), just use \(V'=V\). In both cases
\[
       \|V'\|_{\rm sup}\le C,\quad
       \|(V'-V)D\|_{\rm sup}\le C h,\quad
       \|N^i V_i D\|\le C h .
\]
The middle estimate uses the delayed factor \(N^i\) of \(U_i\) and the final estimate, which is the **original** fixed-cost short equation. All three constants are independent of \(\eta\).

We obtain for \(0\le j\le 4p+4\)
\[
                  D C^*D^j V' D=O_\circ(h\alpha(h)).             \tag{SAM4}
\]
The additional \(D\) on the left is important. For a single metric \(M\), the high part of \(D C_i^* M V'_i D\) pairs \(N^i C_i D\) with \(N^i V'_i D\) in that metric, by polarization in the dilation. For \(\alpha(h)<1,\ i>0\), move \(I-U_i\) to the first vector as \(I-U_i^\dagger\). The preceding estimates give \(C h\alpha(h)\) for the operator norm. At zero this part is zero, and at \(\alpha(h)=1\) the original bound suffices. The low part uses (SPC4) with the improved exceptional term. Integrate the signed metric representations as in R357 §3. In particular, taking a very expensive additional mask does not change the first factor \(h\) here.

## 3. Commutator and decay

Use exactly the \(J=D C D,\ X=JJ^*,\ W=(B-X)^p\) of R357. Only in the proof of (SPC8), take \(H'=D V'D,\ Y'=H'H'^*,\ Z'=B-X-Y'\). These differ from their original versions in sup norm by \(O(h)\), so \(Z'=O_\circ(e)\). Now \(J^* B^j H'=D C^*D^{4j+2}V'D\) is covered by (SAM4). Therefore the separated products \(X B^j Y'\) cost \(O_\circ(h\alpha(h))\) for \(0\le j\le p\), and the word expansion gives
\[
                     [B,W]=O_\circ(t).                          \tag{SAM5}
\]
There is no change to \(W\) itself. Use the **original** \(V\) throughout R357 §5 for its comparison (SPC11), which only requires the old linear product bound. The gap comparison and rank calculation of R357 §6 give
\[
        t\le t_0\ \Longrightarrow\
        d((1+D_*t)h)\ge(1+1/288)d(h).
\]
All constants here are independent of the selected \(\eta\) and of \(K_\eta\). In the passage to general contractions, \(\alpha\) is continuous for \(h>0\) since for \(u\ge h\), \(\alpha(h)\le\alpha(u)\le\sqrt{u/h}\,\alpha(h)\) by taking the infima. In the doubling argument the same inequality controls the step sizes throughout \([h,2h]\). For \(h\le1/2\) we obtain
\[
                c\le x t=h\alpha(h)x+h^4 x^{3/2}.
\]
Thus \(x\ge c'\min(1/(h\alpha(h)),h^{-8/3})=c'/(h\alpha(h))\), using \(\alpha(h)\ge\sqrt h\). Subtraction of \(1+2\log(1/h)\) and adjustment for large \(h\) give the first part of (SAM2). The second follows by integrating the tail once \(c/\alpha(h)>2L\) for all sufficiently small \(h\). At the minimum singular value use \(q\ge1/n\) for the asserted little-oh consequence, or take logarithms of the all-rate bound for fixed \(L\) before increasing \(L\).

For example, the further assumption \(K_\eta\le C_0\eta^{-a}\), \(a\ge0\), would yield \(\alpha(h)\le C_1 h^{1/(2a+2)}\) by taking \(\eta=h^{1/(a+1)}\). No such polynomial bound is proved. Even all fixed exponential rates allow a single exceptional direction as dimension increases. Removing the dimension loss and proving the non-strict hypothesis remain separate questions.
