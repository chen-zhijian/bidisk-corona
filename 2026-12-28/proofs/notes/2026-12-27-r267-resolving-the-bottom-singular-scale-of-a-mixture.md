# R267. Resolving the bottom singular scale of a mixture

27 December 2026, endpoint. Working proof refining [R213, §3](2026-12-26-quadratic-moment-tolerance-on-the-semigroup.md). We give a rank criterion for full division using relaxed laws and a stronger necessary condition for failure at equality. Neither condition for failure is excluded here.

## 1. The finite tests

Use [R266, §1](2026-12-27-r266-amplifying-the-wandering-spectral-test.md), including the parent gap on the closed bidisk, degree and size bounds with \(L(N)=N^{1/4}\), and \(1\le q=q(N)=o(N^{1/4})\). Fix \(0<r<1\), in particular \(r=1/2\). Replace the exact moment condition on \(\rho\) by **both** relaxed requirements of (QMS6) and the preceding paragraph. Thus for all \(h\in A,\ g\in A_{\Gamma_N}\),
\[
  \left|\int zh\,\rho\,dm_2\right|\le r\|h\|_{2,\rho},
 \qquad \left|\int t^N g\,p\,dm\right|\le r\|g\|_{2,p}.
\]
Write \(X=X_a,\ T=(RR^*)^{1/2},\ Z=S^N|_X,\ W_k=X\ominus Z^kX\). Extend projections by zero on the orthogonal complement of \(X\) in circle \(L^2\). Let \(\lambda(F)\) be the reciprocal infimum of algebra inverse norms. For \(F=F_*(z^q,w^q)\), this is \(\lambda(F_*)\) by substitution in one direction and averaging over rotations in the other. The average descends by polynomial approximation. Every test satisfies
\[
                         T\ge\lambda(F) I_X .                  \tag{MS1}
\]
Truncate multiplication by an algebra inverse on \(X\). The resulting right inverse has norm at most the uniform column norm.

Let \(l_j(T)\) denote the \(j\)-th **smallest** eigenvalue, set equal to 1 beyond the dimension. Then
\[
    \lim_{N\to\infty}\inf_{F,\rho}l_{q(N)^2}(T)
                       =\inf_{F_*}\lambda(F_*).                \tag{MS2}
\]
In particular, one uniform positive lower bound on this growing index for all sufficiently large \(N\) would suffice for full division. This uses relaxed weights. The corresponding minimum singular value criterion on exact weights does not follow from this proof.

## 2. The mixture before truncation

Use a fixed base row \(F_*\) and its norming law \(\sigma\) from [R099 (EN1)–(EN2)](2026-12-26-exact-norming-law-and-defects.md). The only needed property is
\[
  \left|\int F_*G\,d\sigma\right|\le\lambda(F_*)\|G\|_{2,\sigma}.
\]
Use a strictly positive polynomial density \(b\) instead of \(\sigma\), increasing the coefficient by any prescribed \(\kappa>0\). Convolve by product Fejér kernels using independent rotations. Freezing the row costs at most the root mean square of its uniform rotation modulus times the output second norm, by Cauchy–Schwarz. Average the old estimate by Jensen. Mixing a fraction \(\eta\) of Haar then costs at most \(\sqrt\eta\) times the final norm. The approximants converge weakly, so finitely many additional fixed continuous integrals may be approximated at the same time.

Let \(d\) be any strictly positive polynomial density of an exact slice probability. Use
\[
  \rho_*=(1-r^2)d+r^2 b,\quad \rho=\rho_*(z^q,w^q),\qquad
  p=\rho\circ\gamma_N,\quad d_N=d(t^{Nq},t^{(N+1)q}),\quad
  b_N=b(t^{Nq},t^{(N+1)q}).
\]
For all sufficiently large \(N\) these satisfy both moment requirements at exactly \(r\). In the exact summand, rotation averaging gives exact moments on the torus. On the curve the mean of each \(z^{1+i}w^j d(z^q,w^q)\), \(i,j\ge0\), is its torus mean, since both frequency lower bounds exceed \(-N\). This handles every semigroup multiple by density. Both parts have mass one by the same alias calculation. Use Cauchy–Schwarz on the second part. The degree and size restrictions hold eventually for the fixed base data.

Use the rectangle \({\cal C}_q\) and isometry \(V_N H=a(H\circ\gamma_N)\) from R266. With \(v=V_N H,\ \|H\|_2=1\), define ambient vectors
\[
             B=\frac{r^2 b_N}{p}v,\qquad
             A_0=\frac{(1-r^2)d_N}{p}v=v-B.
\]
We have \(\langle v,B\rangle=r^2,\ \|B\|\le r,\ \|A_0\|\le\sqrt{1-r^2}\) by rotation averaging and quadrature. All estimates are simultaneous on the entire unit sphere. In addition
\[
            P_X A_0\in W_q,\qquad
   \|R^*P_X B\|\le r(\lambda(F_*)+\kappa)+o_N(1).              \tag{MS3}
\]
The first inclusion also holds with \(W_1\) for \(H\) in the \(w\)-only span. Indeed in the integral against \(Z^q a(S)t^j\), \(j\in\Gamma_N\), the discarded tail divided by \(a\) has frequencies at least the conductor \(c\) and pairs to zero with \((H\circ\gamma_N)d_N\) by degree. In the torus integral the first power after subtracting the exponent in \(H\) stays strictly positive, and a second exponent above \(-q\) surviving rotation is nonnegative. The alias argument still applies. With \(w\)-only targets the first shift 1 suffices.

For the second estimate take \(x\in X^m,\ \|x\|=1\) and \(g=x/a\) in the semigroup space as in R266. Since \(f=F\circ\gamma_N\), again dropping the tail above the conductor in the pairing,
\[
          \langle Rx,B\rangle
       =r^2\int fg\,\overline{H\circ\gamma_N}\,b_N\,dm .
\]

Write \(\widetilde b=b(z^q,w^q)\). Apply R266's product Fejér transfer \(\mathcal J\) at degree \(D=\lfloor N/4\rfloor\). Replacing the last integral by
\(\int \mathcal J(fg)\bar H\widetilde b\,dm_2\) costs \(o_N(1)\). Indeed smoothing the test \(H\widetilde b\) changes its torus second norm by at most \(O_b(q/D)\) in the sense of the norm of the difference, by Parseval. The same norm of the difference holds on the curve by the degree bound. Use \(\|fg\|_2\le1/\sqrt{\min\rho_*}\). The Jensen and uniform continuity estimates after (SC5) replace \(\mathcal J(fg)\) by \(F\mathcal Jg\) at cost \(o_N(1)\) and give \(\|\mathcal Jg\|_{2,\widetilde b}\le(1+o_N(1))/r\), since \(p\ge r^2 b_N\). Split the analytic \(\mathcal Jg\) into residue classes modulo \(q\). Orthogonality for \(\widetilde b\), the base estimate for \(b\) and Cauchy–Schwarz against the coefficients of \(H\) give (MS3). The data including \(\kappa,b,d\) are fixed before \(N\to\infty\).

## 3. Forcing multiplicity at the minimum

For (MS2) take a point \(\omega\) with \(\sigma\{w=\omega\}=0\). The analytic polynomial
\(Q=1-((1+\bar\omega w)/2)^L\) has \(Q(\omega)=0\) and tends to 1 in \(L^2(\sigma)\). For any \(\epsilon>0\), first choose \(L\), then smooth \(\sigma\) and the exact law \(dm(z)\,\delta_\omega(dw)\) as above so that
\[
             \|1-Q\|_{2,b}+\|Q\|_{2,d}<\epsilon .              \tag{MS4}
\]

Write \(Q_N=Q(t^{Nq},t^{(N+1)q})\). Then \(Q_N v\in X\) with no truncation eventually, and
\[
     \|B-Q_N v\|^2\le
          r^2\|1-Q\|_{2,b}^2+(1-r^2)\|Q\|_{2,d}^2
                      - (r^2-\|B\|^2).                       \tag{MS5}
\]
In fact this is equality by expanding the square and integrating the polynomials, including the factor \(|H|^2\). Consequently \(\|P_X B\|\ge\sqrt{r^2-\epsilon^2}-\epsilon\). This is a lower bound on the least singular value of the map \(H\mapsto P_X B\). Its image therefore has dimension \(q^2\) for small \(\epsilon\). By (MS3) its largest Rayleigh quotient for \(T^2\) is at most
\[
          \left(\frac{r(\lambda(F_*)+\kappa)+o_N(1)}
                     {\sqrt{r^2-\epsilon^2}-\epsilon}\right)^2.
\]
This proves (MS2) by min-max, first sending \(N\to\infty\), then the auxiliary errors to zero for each fixed parent. The reverse bound is (MS1).

## 4. Simultaneous split at equality

Suppose now there is failure with \(s\le1\). Take **any** sequence \(F_{*,j}\) with \(\lambda_j=\lambda(F_{*,j})\to0\) and **any** exact slice laws for the other summands. We may keep strictly positive polynomial exact summands as given or smooth general ones arbitrarily finely. There exist smoothings \(b_j\) of the norming laws, \(\theta_j\downarrow0\), and cutoffs \(h_j\downarrow0\) with \(h_j/\lambda_j\to\infty\), such that the following holds for all sufficiently large \(N\) depending on \(j\). Write \(E_j=\mathbf1_{[\lambda_j,(1+\theta_j)\lambda_j]}(T)\), \(P_{h_j}=\mathbf1_{[0,h_j]}(T)\).

Uniformly on the unit sphere of the entire rectangle,
\[
 \boxed{\quad \|B\|=r+o(1),\quad
    \|E_j v-B\|+\|P_{h_j}v-B\|+\|P_{W_q}v-A_0\|=o(1).\quad}    \tag{MS6}
\]
The last assertion holds also with \(W_1\) on the \(w\)-only span. In particular, the integrated squared magnitude captured at the bottom scale tends to exactly \(1/4\) at \(r=1/2\). The density overlap
\(\int r^2 b_N(1-r^2)d_N/p\,dm\) tends to zero, by taking \(H=1\). These are necessary properties in the equality case. The rank conclusion alone in (MS2) is unconditional.

To prove (MS6), first obtain algebra scalars \(Q\in zA,\ 1-Q=F_*J\) with
\[
   \sup_{d}\|Q\|_{2,d}=o(1),\qquad \|Q\|_\infty\le 2,\qquad
             \lambda_j(1+\|J\|_\infty)=o(1),                  \tag{MS7}
\]
using slowly improving uniform budgets. Indeed take \(W=(1-F_*H_0)/s'\in zA\), \(\|W\|_\infty\le1\), with \(s'>1\) tending to 1, using the common budget at each step. Put \(a_0=1/s'\), \(t_0=1-\sqrt{1-a_0}\), and use
\[
   Q=\frac{(1-t_0 a_0)W}{a_0(1-t_0 W)}.
\]
Thus \(1-Q=(1-s'W)/(1-t_0 W)\) and
\(\|Q\|_\infty\le(1-t_0 a_0)/(a_0(1-t_0))=1+o(1)\).
The exact-law norm squared of \(Q\) is bounded by
\((1-t_0 a_0)^2/[a_0^2(1-t_0^2)]\), since
\(\|1/(1-t_0 W)\|_{2,d}^2\le(1-t_0^2)^{-1}\) by integrating the real part of \((1+t_0 W)/(1-t_0 W)\). Take \(s'\downarrow1\) sufficiently slowly for (MS7). In the smoothed norming law with \(\kappa_j=o(\lambda_j)\), one has \(\int Q b_j\,dm_2=1+o(1)\) by (MS7). Thus \(\|1-Q\|_{2,b_j}=o(1)\) using the sharper uniform bound \(1+o(1)\). Replace \(Q\) by a polynomial in \(zA\) with uniform error \(o(1)\) when applying (MS5). It follows that \(\|B\|=r+o(1)\) and \({\rm dist}(B,Z^qX)=o(1)\). Hence \(P_{W_q}v=A_0+o(1)\) by (MS3) and \({\rm dist}(A_0,X)=o(1)\). The assertion on the smaller span follows identically.

Choose \(N\) large enough at each \(j\) for the transfer error in (MS3) to be \(o(\lambda_j)\). Then
\[
   0\le \|R^*P_X B\|^2/\lambda_j^2-\|P_X B\|^2=o(1)
\]
uniformly. By (MS1) and spectral integration, \(\|(I-E_j)B\|=o(1)\) for some \(\theta_j\downarrow0\) sufficiently slowly, also using the small distance to \(X\). The complementary term satisfies
\[
              \|P_{h_j}A_0\|\le o(1)+h_j\|J\|_\infty .
\]
Indeed \(A_0\) differs by \(o(1)\) from the truncation of \((1-Q_N)v\) with the original analytic \(Q\), and this truncation is \(R\) applied to the truncation of \(J_Nv\). Choose \(h_j\) between the scales \(\lambda_j\) and \(1/(1+\|J\|_\infty)\) using (MS7), passing to a subsequence for monotonicity if necessary. Alternatively first choose nondecreasing uniform bounds for \(1+\|J\|_\infty\) diverging sufficiently slowly that their product with \(\sup_{i\ge j}\lambda_i\) tends to zero, then take the geometric mean of the reciprocal bound and that supremum. This proves (MS6) on the full sequence.

## 5. Limit of the test

A proof by spectral separation would have to rule out the required multiplicity for **all** admissible parents and relaxed weights. No uniform upper estimate on that multiplicity is obtained by increasing \(q\). In particular the density lower bound and degree required in the approximation of a norming law may deteriorate arbitrarily with the parent. The proof above fixes them before passing to large \(N\), and cannot impose \(N\) comparable to the reciprocal inverse norm.
