# R590. A conserved scalar and a necessary large change of direction

28 December 2026. Endpoint. Working proof for the larger cones of R589, all row lengths. A vector of finitely many moments has a scalar observation which is zero at the first scale and has integral approaching one at the final scale under failure. There are two formulas for it. One has controlled changes through any fixed number of scales. The other has zero second derivative on the relevant tangent spaces. Together they isolate a necessary concentration, with a lower bound on mass rather than a count of exceptional locations.

## 1. Common data and conclusion

Fix \(D>1,\ m\ge2,\ 0<\delta<1\). Let \(F(t,t\lambda)\) come from an original algebra parent with \(\delta\le|F|\le1\) on the closed bidisk. Write \(h^{-1}\) for the minimum cost as an infimum in \(\mathcal A_D\) of R589. This is finite by individual algebra inversion in the original variables. Test whether \(h\) can tend to zero, allowing the parent to change. By the argument of R099 (EN1)–(EN2) for this uniform algebra there are a probability \(\sigma\) on the two-torus and a column \(g\), \(|g|=1,\ Fg=h\) almost everywhere for \(\sigma\), such that
\[
         \mu_i=(F_i-h\bar g_i)\sigma
                 \quad\text{annihilates }\mathcal A_D
                         \qquad(1\le i\le m).
\]
Indeed minimax gives a law attaining unit squared distance for columns with target \(h\). Passing to the Hilbert closure uses one fixed algebra inverse to make exact corrections. Near-minimizers converge there to a unit-modulus minimizer \(g\), and the norm-one multiplier of \(g\) gives \(M_F^*1=h g\) as in R099. This proof uses only an inverse in the algebra, its action by multiplication, and the supremum norm. Define the vector measures
\[
 \nu_{ij}=(F_i\mu_j-F_j\mu_i)/h\quad (i<j),\qquad
 U=(\mu,\nu),\qquad V=(U,F\otimes U,F^{\otimes2}\otimes U).   \tag{CS1}
\]
The numerator in \(\nu\) has the factor \(h\) pointwise, hence \(\|V\|\le C_m\). All coordinates annihilate \(\mathcal A_D\) since it is an algebra. In particular \(K_1*V=0\).

Use R589 with \(c_0=3\) and a fixed large dyadic \(B\) as there. For the rest of the note take \(N=1,2,4,\ldots\), \(V_N=K_N*V,\ M_N=Q_{N,B}*|V_{BN}|,\ E_N=M_N-|V_N|\). Write \(e_N=V_N/|V_N|\) at nonzero values, choosing a fixed unit vector at zeros. When looking at **successive** scales use \(Q=Q_{N,2}\) and \(R_N=Q*|V_{2N}|\). We claim
\[
  h\le h_0\quad\Longrightarrow\quad
 \sum_N\int\!\!\int Q_{N,2}(x-y)|V_{2N}(y)|
                         |e_{2N}(y)-e_N(x)|^3\,dm(y)dm(x)
                                                   \ge c>0, \tag{CS2}
\]
with constants depending only on the fixed data. The same sum with exponent two instead of three is exactly \(2\|V\|\), by telescoping. Thus a fixed positive mass of the weighted squared change must occur at direction changes of a fixed positive size. We will use the one-sided bound, writing \(\mathcal J\) for the left side of (CS2),
\[
                   \sum_N\int E_N^{3/2}/\sqrt{M_N}\,dm
                                                        \le C_B\mathcal J . \tag{CS3}
\]
Ratios with zero denominator here and below are taken as zero. This inequality need not be reversed for the proof.

## 2. The moment vectors near their regular set

Write \(u=(u_\mu,u_\nu)\in\mathbb C^m\oplus\mathbb C^{\binom m2}\). Consider the real smooth cone
\[
         v=(u,b\otimes u,b^{\otimes2}\otimes u),\qquad
                b\ne0,\quad u\ne0,\quad u_\mu=c\, b           \tag{CS4}
\]
for complex \(c\), viewing \(b\) as its list of entries. Its parameters on the unit sphere stay in a fixed compact part when \(|b|\) is bounded above and below. The embedding has a smooth inverse there: recover \(u\) from the first block, \(b\) by contracting the second block with \(u^*/|u|^2\) on its last index, and \(c=b^*u_\mu/|b|^2\) in column notation.

There is a fixed compact part \(S_0\) of the unit directions of (CS4) with
\[
         \operatorname{dist}(e_N,S_0)
                         \le C\big(\sqrt{E_N/M_N}+h\big)
                                            \quad(M_N>0).     \tag{CS5}
\]
Indeed take \(f_N=(a_{N,x}(F_i))_i\) from R589. Use (AD3) on the first and second blocks to get
\(V_N=(U_N,f_N\otimes U_N,f_N^{\otimes2}\otimes U_N)+O(\sqrt{M_N E_N})\).
Here and below constants may change with the fixed data. When \(E_N/M_N\) is small this gives \(|U_N|\ge c M_N\), so (AD6) implies \(|f_N|\ge c'>0\). By (CS1), \(f_N\wedge(\mu_N)=O(\sqrt{M_N E_N}+hM_N)\). Replace \(\mu_N\) by its orthogonal projection onto the span of \(f_N\) and normalize. This proves (CS5) when the right side is small. In the other case increase the constant. Take the bounds on \(|b|\) slightly wider if necessary so that \(S_0\) includes all directions in (CS4) with \(\delta\le |b|\le1\).

## 3. Two scalar observations

We construct a real valued function \(\Phi\), positively homogeneous of degree one, smooth on the sphere with bounded derivatives through order three. Near the compact directions in §2 let \(b=b(v)\) be recovered as above, \(p=b^*/|b|^2\), and use
\[
     \Phi(v)=\Re L_b(v),\qquad
         L_b(v)=3p v_{0,\mu}
                 -3(p\otimes p)v_{1,\mu}
                 +(p\otimes p\otimes p)v_{2,\mu}.              \tag{CS6}
\]
Here \(v_{i,\mu}\) selects the part with last index in the \(\mu\) block. Extend with a smooth cutoff on the sphere equal to one on a neighborhood of \(S_0\) and zero outside a slightly larger regular neighborhood, and set the value at zero to zero. On (CS4) in that neighborhood \(L_b(v)=c\). More precisely, with another fixed anchor \(b_0\) the value there is \(c[1-(1-p_0 b)^3]\). Therefore
\[
              D^2\Phi(v)[w,w]=0
           \quad\text{for }w\text{ tangent to (CS4) at }v
                                                 \quad(v\in S_0). \tag{CS7}
\]
In detail the first derivative of \(L_{b(v)}(v)\) at such a point is the linear functional \(L_{b_0}\) with \(b_0=b(v)\), since the derivative in its moving argument vanishes. On any smooth curve of (CS4) through the point the difference from the fixed functional is \(O(|s|^3)\) in curve parameter \(s\). Its ambient first derivative is zero, proving (CS7). A linear inverse approximation instead of the displayed second order correction would not give this identity.

The second observation uses delayed inverses \(J_N\) with \(\|J_N\|\le C,\ t^N J_N\) original algebra columns and \(FJ_N=1+t^{qN}H_N\), with \(q\) a large fixed integer, from (LRC1). Put
\[
                         T_N=K_N*(J_N\cdot\mu).
\]
Then
\[
 \begin{split}
 |\Re T_N-\Phi(V_N)|&\le C(\sqrt{M_N E_N}+h M_N),\\
 |T_N-Q_{N,2}*T_{2N}|&\le C h M_N.                            \tag{CS8}
 \end{split}
\]
For the first, (AD3) gives \(T_N=a_{N,x}(J_N)\cdot\mu_N+O(\sqrt{M_N E_N})\). Applying it also in \(U_N=\sum_i K_N*((J_N)_i F_i U)\), valid by the high delay, gives \(|1-a_{N,x}(J_N)\cdot f_N|\le C\sqrt{E_N/M_N}\) when \(E_N/M_N\) is small. Use the projection in §2 and (CS6), and the crude bound \(C M_N\) otherwise. For the second, subtract \((FJ_{2N})(J_N\cdot\mu)\) and \((FJ_N)(J_{2N}\cdot\mu)\) after smoothing by \(K_N\). Terms with \(H_N,H_{2N}\) vanish by the frequency separation of R589 §3, since \(qN-2N\) is large compared with \(N\). What remains is, up to signs, \(h\) times smoothed products of \(\nu_{ij}\) with \(2\)-by-\(2\) minors of the two columns. These multipliers have delay at most \(3N\). Formula (AD3) gives the bound. This verifies the one-step comparison without any determinant condition imposed on unrelated measures.

## 4. Direction changes and normal components

For each \(N,x\) integrate over \(y\) with weight \(Q_{N,2}(x-y)|V_{2N}(y)|\,dm(y)\), denoting that integral by \(I_{N,x}\). Write \(d=e_{2N}(y)-e_N(x)\). Then
\[
     I_{N,x}(1)=R_N,\qquad I_{N,x}(|d|^2)=2(R_N-|V_N|),
               \qquad 0\le R_N-|V_N|\le E_N .
\]
In particular \((R_N-|V_N|)^{3/2}/\sqrt{R_N}\le C I_{N,x}(|d|^3)\) by Hölder. To see (CS3), write \(B=2^l\) and expand
\[
 E_N=\sum_{i=0}^{l-1} Q_{N,2^i}*
                   (R_{2^i N}-|V_{2^i N}|).
\]
Use the identity transition for \(i=0\). Each \(Q_{N,2^i}* R_{2^i N}\le M_N\). Apply the inequality for the \(3/2\)-power of a sum of \(l\) terms and weighted Jensen to each term with this denominator. Then integrate and sum in \(N\), proving (CS3).

For a smooth real function \(P\) on the sphere extended positively homogeneously, write
\[
    \mathcal D_N P=Q_{N,2}*P(V_{2N})-P(V_N).
\]
With the convention at zero already stated, Euler's formula gives the exact cancellation of the constant and linear terms in the following expansion:
\[
          \mathcal D_N P
            =\tfrac12 I_{N,x}\big(D^2P(e_N)[d,d]\big)
                                     +O_P(I_{N,x}(|d|^3)).   \tag{CS9}
\]
For \(|d|\le1/2\) use Taylor's formula on a compact annulus, and for larger \(d\) use boundedness. Indeed \(I_{N,x}(e_{2N})=V_N\), so the integrated affine Taylor polynomial at \(e_N\) equals \(P(V_N)\) even if the latter vector is zero.

There is a smooth nonnegative degree-one homogeneous \(P\) vanishing on the regular directions of (CS4) near \(S_0\), whose Hessian there is bounded below by a positive constant times squared orthogonal distance to the tangent space of the cone. To construct it, define \(\pi(v)\) by taking \(b(v)\) as in §2, projecting the first block's \(\mu\) component onto \(b(v)\) and rebuilding (CS4) with unchanged \(\nu\) component. This is a smooth homogeneous retraction locally. Take \(P(v)=|v-\pi(v)|^2/|v|\) there, extended with a smooth nonnegative cutoff as in §3. At a unit point on the cone the Hessian is \(2|(I-D\pi)d|^2\), which has the stated lower bound since \(D\pi\) maps into the tangent space.

Let \(z_N(x)\) be a nearest point of \(S_0\) to \(e_N(x)\), and \(d^\perp\) the real normal component of \(d\) at \(z_N(x)\). A measurable near-nearest choice with twice the distance is enough, obtained from a countable dense set off \(S_0\) and using \(e_N\) on it. By (CS5), the Hessian in (CS9) is bounded below by
\[
             2 |d^\perp|^2-C(\sqrt{E_N/M_N}+h)|d|^2 .
\]
This uses Lipschitz dependence of the ambient Hessian on the unit sphere. The integrated sum of the error is \(O(\mathcal J+h)\) by (CS3), (AD2) and the bound on \(I_{N,x}(|d|^2)\).

For any of the continuous homogeneous functions used here,
\[
                  \lim_{N\to\infty}\int P(V_N)\,dm
                                =\int P(dV/d\sigma)\,d\sigma . \tag{CS10}
\]
For a continuous density relative to \(\sigma\), subtract \(P((K_N*\sigma)(x)\,(dV/d\sigma)(x))\) and use the bounded Lipschitz constant of \(P\), uniform continuity and concentration of \(K_N\). Then approximate bounded measurable densities in first norm with respect to \(\sigma\) by continuous ones. This also applies to the Euclidean norm and proves the telescoping statement after (CS2). The terminal direction is within \(O(h)\) of \(S_0\) for \(h\le\delta/2\), since \(d\mu/d\sigma=F+O(h)\), \(|F|\ge\delta\) and the other coordinates are bounded. Thus the limiting integral for the nonnegative \(P\) above is \(O(h^2)\). At \(N=1\) it is zero. Sum (CS9) and use the lower bound to get
\[
                 \sum_N\int I_{N,x}(|d^\perp|^2)\,dm(x)
                                              \le C(\mathcal J+h). \tag{CS11}
\]

## 5. The required concentration

Now use (CS9) for \(\Phi\). At \(z_N\) the Hessian on two copies of a tangent vector vanishes by (CS7). Decomposing \(d\) and comparing Hessians bounds the absolute quadratic term by
\[
            C|d^\perp||d|+C(\sqrt{E_N/M_N}+h)|d|^2 .
\]
Use (CS11), the total squared change bound and Cauchy–Schwarz, then (CS3). It follows that
\[
        \sum_N\int |\mathcal D_N\Phi|\,dm
                      \le C(\sqrt{\mathcal J+h}+\mathcal J+h).
\]
But the initial value is zero, and (CS10) gives terminal integral \(1+O(h)\), by (CS6) with \(c=1\) and the \(O(h)\) terminal perturbation. This proves (CS2).

The last argument uses only the smooth scalar formula. The finite-interval formula (CS8) concerns the same change and leaves a further constraint: a large change need not give a large integrated scalar discrepancy, since \(T_N\) can carry a compensating term across nearby scales. For example an isolated interval can be handled if its end errors in (CS8) are small and its length times \(h\) is small. Summing absolute end errors at unboundedly many spatially varying intervals is unsupported by (AD2). A next test is a localization of (CS8) to those scales and locations responsible for the fixed cubic mass in (CS2). The moment argument has not yet ruled out such mass.
