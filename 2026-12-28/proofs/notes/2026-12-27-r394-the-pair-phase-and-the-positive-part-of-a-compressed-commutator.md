# R394. A positive commutator test for the pair phase and its powers

27 December 2026. Endpoint. Conditional on pair failure. We work on the **exact phase law** of [R229](2026-12-26-the-phase-in-operator-norm.md). A one-sided test on a compression of the trace forces all the higher positive powers of the phase into the analytic Hilbert space up to small error. It also forces asymptotic Haar measure and identifies the limiting orthogonal projection on functions of the phase. Under the non-strict slice hypothesis, the one-sided test may exclude a space of dimension \(\exp(M^A)\) for any fixed \(A>0\). The trace can have its original growing norm. We do not divide by that norm.

## 1. Setup and statement

Use the selected algebra pairs of [R199 (SAP1)](2026-12-26-stability-under-analytic-row-perturbations.md), with \(M\to\infty\) the infimum uniform inverse cost. Fix a gap \(\delta>0\) strictly below the starting gap, so that eventually \(\delta\le |F|\le1\) everywhere on the closed bidisk. The trace construction is [A045 §§1–4](../../output/pdf/bidisk-corona-2026-12-24/notes/045-trace-powers-and-corona-measures.tex), with the limit at each individual pair as in R229 §1. Thus \(\mu\) is a probability on the torus, \(H=\overline{A(\mathbb D^2)}^{L^2(\mu)}\), \(P=P_H,\ Q=I-P\). We have \(|h|=1,\ h\perp H\). The trace \(T\) is a multiplier of \(H\), \(\|T\|_\infty\le\Lambda=C_\delta(1+\log M)(1+\log(1+\log M))^2\) with the constant of R229 sufficiently large. Norms and projections of measurable functions below use \(\mu\). Write \(M_a\) for multiplication on \(H\) when it is invariant, including row multiplication, and use inner products linear in the first entry.

Fix \(0<\alpha<1,\ 0<b<1-\alpha\). Set
\[
 E=\mathbf1_{[0,M^{-2\alpha}]}(M_F M_F^*),\qquad
 r=\lfloor b\log M/\log\Lambda\rfloor,\qquad
 q=\max_{2\le k\le r}\frac{k-1}{k}\|Q h^k\|_2,\qquad
 y_0=\tfrac12\|P\bar h\|_2 .
\]
Only sufficiently large \(M\) are used. On \(EH\) define the self-adjoint operator \(D_E(T)\) by
\[
 \boxed{\quad
 \langle D_E(T)x,x\rangle
       =\|E M_T x\|^2-\|M_T^*x\|^2
       =\|Q(\bar T x)\|^2-\|(I-E)M_T x\|^2 .
 \quad}                                                        \tag{PCT1}
\]
The second expression follows from equality of the two uncompressed multiplication norms. With \(S=E M_T^*|_{EH}\), one has
\(D_E(T)\le SS^*-S^*S\). The negative term in the first expression keeps the entire adjoint output.

For fixed \(\theta\ge0\), take either of these hypotheses along a sequence.

* Without a slice assumption, suppose \(D_E(T)\le\theta I\).
* Under \(S_z(2,\delta)\le1\), fix any \(A>0\) and suppose
\[
     \dim\mathbf1_{(\theta,\infty)}(D_E(T))\, EH
                          \le n=\lfloor\exp(M^A)\rfloor .       \tag{PCT2}
\]

Then
\[
 \boxed{\qquad
   \frac{4q^4}{1+4q^2}\le\theta+o(1),\qquad
           4y_0^4\le\theta(1-4y_0^2)+o(1).
 \qquad}                                                        \tag{PCT3}
\]
In particular if \(q\) is bounded below by \(q_*>0\), under \(S_z\le1\) the positive spectral dimension above **every** fixed \(\theta<4q_*^4/(1+4q_*^2)\), \(\theta\ge0\), eventually exceeds \(\exp(M^A)\) for each fixed \(A\). This conclusion concerns a positive part, with no cancellation against negative spectrum. Section 4 gives the restriction on a bounded representative of the trace acting on the singular space. Section 5 gives an application to inversion of the trace.

## 2. Putting many constraints on nearly real vectors

Define
\[
      Jv=P\bar v,\qquad H_1v=P(\bar h\bar v),\qquad
                  C_k v=Q(h^k v)\quad(v\in H).
\]
We record estimates from R229 (NPO1)–(NPO3) in the form used here:
\[
 \begin{split}
 &J M_T=M_T^*J=H_1/2+O(M^{-1}\Lambda^3),\qquad
                         \|M_F^*J\|\le C/M,\\
 &\|C_k M_F\|\le M^{-1}\Lambda^{k+1},\qquad
 \left\|C_{k-1}M_T-\frac{k-1}{k}C_k\right\|
                   \le 2M^{-1}\Lambda^{k+1}\quad(k\ge2).
 \end{split}                                                     \tag{PCT4}
\]
For the first row bound, integrate \(Fuv\) as \(\bar h(hF)uv\), using \(hF=V-R\), \(V\) an analytic multiplier and \(\|R\|_\infty\le C/M\). The term with \(V\) integrates to zero by approximation of both inputs in second norm, since \(h\perp H\). For the last bound, compare \(C_{k-1}\) and \(C_k\) separately with \((k-1)C_1 M_T^{k-2}\) and \(k C_1 M_T^{k-1}\) using (NPO2). In particular
\[
   \|(I-E)J\|=\|J(I-E)\|\le C M^{\alpha-1},\qquad
   \|C_k(I-E)\|\le M^{\alpha-1}\Lambda^{k+1}.                    \tag{PCT5}
\]
Here \(J\) is symmetric antilinear. Apply the spectral bound for \(M_F M_F^*\) on \(I-E\) to \(J\) and \(C_k^*\). All these bounds apply on square sums with no dimension factor.

Under the first hypothesis take the single polynomial \(v=1\), \(G=0\). Under the second let \(U\) be the spectral subspace in (PCT2) and require polynomials \(v_j\) to satisfy \(EJv_j\perp U\). These are at most \(n\) complex linear constraints, after conjugating the equations. Use [R373 (FLP2)](2026-12-27-r373-factoring-every-target-through-linear-constraints.md) with this space, the same in both slots, and any one probability. Choose \(\gamma>0\) so small that \(A\gamma<1-b\), and fix \(A\gamma<\xi<1-b\). For any fixed \(L>1\) the column bound there is \(C_L(1+\log(1+n))^\gamma\), at most \(M^\xi\) eventually. Taking \(L\downarrow1\) sufficiently slowly gives, in both cases,
\[
      1=FG+\sum_j v_j^2,\quad
      \|G\|_\infty\le M^\xi,\qquad
      \sup\sum_j|v_j|^2\le1+o(1).                               \tag{PCT6}
\]
For the first hypothesis any \(0<\xi<1-b\) works. Only the second hypothesis uses R373. No lower bound on the mass of a particular vector \(v_j\) is required.

For the rest of the proof use the square sum convention for \(v=(v_j)_j\) and other arrays. By (PCT4) at 1,
\(\int\sum v_j^2\,d\mu=1+o(1)\). Consequently
\[
    \|v\|_2=1+o(1),\qquad \|\bar v-v\|_2=o(1),\qquad
       X=EJv=v+o_{L^2}(1),\qquad \|P(h X)\|_2=o(1).               \tag{PCT7}
\]
Indeed the last assertion uses \(P(h\bar v)=0\) exactly, by testing against algebra functions times each \(v_j\). The identity in (PCT6) also gives
\[
 \|Q h^k\|_2\le\|C_k v\|_2+o(1)\quad(2\le k\le r),\qquad
                   \|P\bar h\|_2\le\|H_1 v\|_2+o(1).             \tag{PCT8}
\]
For the first inequality apply \(C_k\) to (PCT6). The error from the column is bounded by \(M^{\xi-1}\Lambda^{k+1}=o(1)\). Write the remaining term as \(Q\sum_j v_j C_k v_j\) by analytic invariance and use the pointwise row bound. For the second inequality apply \(H_1\) to (PCT6), using \(\|H_1 M_F\|\le C M^{-1}\Lambda^3\) from (NPO3). The sum equals \(P\sum_j\bar v_j H_1 v_j\) by invariance of \(H^\perp\) under conjugate polynomial multipliers.

## 3. Testing the defect and recovering the powers

Set \(Y=M_T^*X,\ Z=E M_T X,\ y=\|Y\|,\ z=\|Z\|\). By (PCT1) and the choice of constraints,
\[
       z^2-y^2\le\theta\|X\|^2,\qquad
       Y=\tfrac12H_1 v+o(1),\qquad
       J Z=\tfrac12 H_1 X+o(1)=Y+o(1).                          \tag{PCT9}
\]
For the middle equation **first** remove \(E\) from \(EJv\) with error \(O(\Lambda M^{\alpha-1})\) after multiplication, then use (PCT4). For the last equation remove \(E\) next to \(J\) using (PCT5), and use the bounded \(H_1\) to replace \(X\) by \(v\). Thus both \(y,z\) are bounded at fixed \(\theta\), even if \(\|T\|\to\infty\). Also \(y_0\le y+o(1)\) by (PCT8).

Consider the inner product of \(\bar Z\) and \(\bar h\bar X\). Its modulus is at most \(z\|P(hX)\|=o(1)\). The two analytic projections are \(Y+o(1)\) and \(2Y+o(1)\), respectively. The complementary inner product must cancel \(2y^2\) up to \(o(1)\). Cauchy–Schwarz and \(|h|=1\) give
\[
   4y^4\le (z^2-y^2)(1-4y^2)+o(1),
       \qquad y^2(1+4z^2)\le z^2+o(1).                          \tag{PCT10}
\]
This proves the second bound in (PCT3) by monotonicity, using \(y\le1/2+o(1)\). It also gives \(4z^4/(1+4z^2)\le\theta+o(1)\).

For \(2\le k\le r\), (PCT4)–(PCT5) give
\[
 \frac{k-1}{k}C_k X=C_{k-1} Z+o(1).
\]
The error is \(O(M^{\alpha-1}\Lambda^{k+1})=o(1)\) uniformly. In particular no power of the compressed trace is estimated by iterating a norm bound. Equations (PCT7)–(PCT8) imply \(q\le z+o(1)\). This proves (PCT3).

## 4. Consequences of small positive part

Suppose the applicable hypothesis holds for every fixed \(\theta>0\) eventually, with a fixed \(A>0\) in the second case. Then
\[
 \max_{2\le k\le r}\|Q h^k\|_2+
        \max_{1\le j<r}\|P\bar h^j\|_2\longrightarrow0 .          \tag{PCT11}
\]
Indeed for every \(a\in H\) of second norm at most one,
\[
    \left|\int a h^j\,d\mu\right|
       =\left|\int\bar h\, a\, Q h^{j+1}\,d\mu\right|
       \le\|Q h^{j+1}\|_2 .
\]
The subtracted product integrates to zero by second-norm approximation of both factors. In particular the law of \(h\) tends weakly to Haar measure on the circle. For every continuous \(\phi\) on the circle,
\[
   \|Q\phi(h)\|_2^2\ \longrightarrow\
            |\widehat\phi(1)|^2+\sum_{j<0}|\widehat\phi(j)|^2 .    \tag{PCT12}
\]
For trigonometric polynomials, use \(Q h=h\), (PCT11) and convergence of the finite Gram matrices to the identity. Uniform approximation gives the continuous case. This is the projection pattern of the disk algebra with first derivative zero at zero in the example of R229 §2. Unlike that example the rows here have the closed-bidisk gap and satisfy the determinant equation. The deduction is conditional and gives no construction of such rows. In particular \(h\) itself remains at distance **one** from \(H\).

There is a direct version for normality in the singular space of [R230 §1](2026-12-26-vanishing-cross-terms-for-normal-actions.md). Suppose for some fixed \(0\le\beta<\alpha\) one has a uniformly bounded multiplier
\[
       p=T+F D+e,\qquad \|D\|_\infty\le M^\beta,\quad
                     \|e\|_\infty=o(1)                          \tag{PCT13}
\]
with multiplier coefficients on the exact law. For any subsequence and free ultrafilter take \(K=\ker (M_F^*)_{\mathcal U}\) on the Hilbert space ultraproduct of \(H\) and \(\pi=(M_p^*)_{\mathcal U}|_K\). Scalar multiplier commutation gives the invariance. Assume \(\pi\) is normal for every such test, or just \(\pi\pi^*-\pi^*\pi\le0\). Then (PCT11)–(PCT12) follow without a slice hypothesis.

In fact for unit \(x\in EH\), both \(\|E M_{p-T}x\|\) and \(\|M_{p-T}^*x\|\) are at most \(M^{\beta-\alpha}+\|e\|_\infty\), by \(\|EM_F\|\le M^{-\alpha}\) and adjoint commutation. The fixed row length or the pointwise column bound controls the amplification. Thus \(D_E(p)-D_E(T)=o(1)\) in norm, since the two terms with \(p\) are bounded. The ultraproduct of \(EH\) is contained in \(K\). On this subspace the form of \(\pi\pi^*-\pi^*\pi\) dominates the ultralimit of (PCT1), since the projection defining \(\pi^*\) is onto \(K\), and the second term has no projection loss. A violation at fixed positive \(\theta\) therefore contradicts the hypothesis on \(\pi\). Under \(S_z\le1\), if instead \(q\ge q_*>0\), any fixed \(0<\theta<4q_*^4/(1+4q_*^2)\) gives an infinite-dimensional positive subspace in the limit with lower bound \(\theta\), by taking the ultraproduct of the spaces in (PCT2) above an intermediate threshold. In particular a compact self-commutator there is impossible. This argument works on the stated law and does not use purity of a coordinate.

## 5. Inverting the trace on the phase law

Suppose \(a\in H\) and on the law
\[
     T a=1+F D+e,\qquad \|a\|_2\le R,\quad
           D\in H\oplus H,\quad \|D\|_2=o(M),\quad \|e\|_2=o(1) . \tag{PCT14}
\]
A uniformly bounded multiplier inverse of \(T+F D_1\) with analytic \(D_1\) of size \(M^\beta,\ \beta<1\), is an example. By (PCT4), \(\int T a\,d\mu=1+o(1)\), and testing \(J M_T a\) against 1 gives \(\int a h\,d\mu=2+o(1)\). Thus \(y_0\ge R^{-1}-o(1)\). For \(R>2\) the threshold
\[
                      \theta<\frac{4}{R^2(R^2-4)}
\]
is excluded by (PCT3). At \(R=2\) every fixed \(\theta\ge0\) is excluded and \(R<2\) is impossible. At \(S_z\le1\) the same exclusions hold even allowing the dimension in (PCT2).

Here is a separate strengthening of the scalar \(2-o(1)\) bound in [A045 (16)–(18)](../../output/pdf/bidisk-corona-2026-12-24/notes/045-trace-powers-and-corona-measures.tex). Without any spectral or slice hypothesis, if (PCT14) holds with \(\|D\|_2\le M^\beta\) for fixed \(\beta<1\), then
\[
                         \liminf\|a\|_\infty\ \ge\ 1+\sqrt2 .    \tag{PCT15}
\]
It suffices to consider a subsequence where \(\|a\|_\infty\le R_1<\infty\). A bounded member of \(H\) acts by multiplication on \(H\), by first testing on algebra elements and using boundedness. For each fixed \(j\ge1\),
\[
               \int (a h)^j\,d\mu=(j+1)\int(Ta)^j\,d\mu+o(1)
                                  =j+1+o(1).
\]
For the first equality use R229 (NPO2) on \(a^j\). For the second expand \((Ta)^j-1=\sum_{l=0}^{j-1}T^l a^l(FD+e)\). For the \(D\) terms use the first row bound in (PCT4), at cost \(O_j(M^{\beta-1}\Lambda^l R_1^l)\). Here \(e\in H\) by the identity. For its terms use \(\|J M_T^l\|\le 1/(l+1)+o(1)\) from (NPO2), so no rate on \(\|e\|_2\) is required. For any \(R_2>\max(1,R_1)\) the real part of \((R_2-u)/(R_2+u)\) is positive at \(u=ah\). Integrate its uniformly convergent power series. The limiting integral equals the value of this rational function at 1 plus its derivative there, namely
\[
                         \frac{R_2^2-2R_2-1}{(R_2+1)^2}.
\]
This must be nonnegative, proving (PCT15).

## 6. Equality in the inverse bound

Still assuming \(\|D\|_2\le M^\beta\) with fixed \(\beta<1\), suppose \(\|a\|_\infty\to R_*=1+\sqrt2\). Put \(x=1/R_*\), \(u=ah\). Then \(|a|\to R_*\) in second norm. For each continuous \(\psi\) on the closed disk of radius two, with \(dm\) normalized Haar measure on the unit circle,
\[
 \begin{split}
  \int\psi(xu)\,d\mu &\longrightarrow
      \int_{\mathbb T}\psi(z)f(z)\,dm(z),\qquad
              f(z)=2\Re(1-xz)^{-2}-1,\\
  \int\psi(xu)\bar h^k\,d\mu &\longrightarrow0\qquad(k=1,2).
 \end{split}                                                     \tag{PCT16}
\]
Thus, on this hypothetical boundary of the estimate, the first two conditional moments of the phase vanish in every joint limit with the normalized product. Also \(\int a^k\,d\mu\to0\) and \(\int T^k\,d\mu\to0\) for \(k=1,2\).

For the concentration of \(|a|\), use the preceding rational test at any \(R_2>R_*\). Its real part is \((R_2^2-|u|^2)/|R_2+u|^2\), bounded below by \((R_2^2-|u|^2)/(R_2+\|a\|_\infty)^2\). Let \(R_2\downarrow R_*\) after passing to limits. The limiting test integral tends to zero, forcing \(\int|a|^2\,d\mu\to R_*^2\) and hence concentration by the uniform upper bound. The moments in §5 now identify the limiting law on the circle by uniqueness of Fourier coefficients. They give exactly \(f\), which vanishes to at least second order at \(-1\).

Write \(\ell\) for integration against \(\mu\). Along a further subsequence let \(A_k=\lim\ell(a^k)\), \(B_k=\lim\overline{\ell(T^k)}\), \(k=1,2\). These limits may be taken because (NPO2) bounds the trace moments, and \(B_1=0\) since \(\ell(h)=0\). For the complex laws weighted by \(\bar h^k\) and pushed forward by \(xu\), take weak limits. Their variations are dominated by \(f\,dm\). For \(j\ge k\) their limiting moments at \(z^j\) are
\[
   x^j\lim\ell(a^k u^{j-k})=x^j(j-k+1)A_k .
\]
The moment at \(j=k-1\) vanishes by \(h\perp H\). At \(z^{-n}\), \(n\ge0\), the limiting moments are
\[
    x^n\lim\overline{\ell(a^n h^{n+k})}
          =x^n(n+k+1) B_k .
\]
Indeed the negative powers on the limiting circle use conjugate powers before passage to the limit. For these formulas apply (NPO2) exactly as in §5, multiplying the expansion of \((Ta)^l-1\) by \(a^k\) in the first formula and by \(T^k\) in the second. The latter costs a fixed extra factor \(\Lambda^k\) for the row error and uses the estimate for \(J M_T^{k+i}\) on each \(T^{k+i} a^i e\).

The Fourier series converge absolutely. The respective complex densities are
\[
    g_1(z)=A_1\frac{xz}{(z-x)^2},\qquad
    g_2(z)=A_2\frac{x^2}{(z-x)^2}
                   + B_2\frac{3-2xz}{(1-xz)^2}.
\]
Since \(|g_k|\le f\), both value and angular derivative vanish at \(-1\). This gives \(A_1=0\). The two rational factors of \(g_2\) are nonzero at \(-1\) and their logarithmic derivatives there are \(2/(1+x)\) and \(2x/(1+x)-2x/(3+2x)\), respectively. They differ, so \(A_2=B_2=0\). The limits are independent of the subsequence, proving (PCT16).

The argument leaves open both controlling (PCT1) from above with an unrestricted moving trace and ruling out the projection pattern (PCT12) using the scalar realization. A next test is whether the estimates on powers that vanish in (PCT11) can be upgraded to operator estimates on the full space \(H\), or whether the exact wedge identity forces a uniformly nonzero correlation in (PCT14) or a related test. Neither uniform division nor strictness is proved.
