# R568. Exponential laws for the absolute pairing and their variation

28 December 2026. Endpoint. Working proof for all lengths. The question is whether the absolute analytic pairing is bounded below uniformly on a single class of probabilities. The class below is sufficient and admits uniform exact division in every fixed finite norm. The two conclusions use different column constraints. A subsequent step would have to relate them.

## 1. A one-parameter variational problem

Fix \(m\ge1,\ 0<\delta<1\), and \(F\in A^{1\times m}\), \(A=A(\mathbb D^2)\), with \(\delta\le|F|\le1\) on the closed bidisk. Use product probability Haar measure \(dm_2\), Euclidean norms, \(M=\inf_{FG=1}\|G\|_\infty\) in the algebra and \(\lambda=1/M\). Each individual \(M\) is finite by the maximal ideal space of \(A\). Define
\[
 h(\sigma)=\sup_{\|J\|_\infty\le1,\ J\in A^m}|\int FJ\,d\sigma|.
\]
On absolutely continuous laws the supremum is unchanged for \(H^\infty\) by radial approximation. Always \(h(\sigma)\ge\lambda\) by testing inverses. Write \(D(\rho)=\int\rho\log\rho\,dm_2\) on probability densities, with \(0\log 0=0\). Then for \(t>0\)
\[
 p(t)=\max_{J\in H^\infty,\ |J|\le1}
          -\log\int\exp(-t\Re FJ)\,dm_2
     =\min_\rho\{t h(\rho\,dm_2)+D(\rho)\}.                       \tag{EL1}
\]
In the maximum \(J\) is an \(m\)-column. Take any optimizer \(J_t\), \(S_t=FJ_t\). The unique minimizing law is
\[
 \rho_t=\exp(p(t)-t\Re S_t),\qquad h_t=h(\rho_t\,dm_2)
           =\int S_t\rho_t\,dm_2.                               \tag{EL2}
\]
In particular the last integral is real. The scalar \(S_t\) is unique.

For existence, use weak compactness of the Schur ball in boundary \(L^2\) and lower semicontinuity of the convex exponential integral there, by Fatou on strongly convergent subsequences and convexity. The analytic subspace is closed. Differentiate towards any other feasible column. This gives \(\Re\int FJ\rho_t\le\Re\int S_t\rho_t\), hence (EL2) by phase rotations. For an arbitrary \(\rho\), writing \(D(\rho\Vert\omega)=\int\rho\log(\rho/\omega)\,dm_2\),
\[
 th(\rho\,dm_2)+D(\rho)-p(t)
 =D(\rho\Vert\rho_t)+t\big(h(\rho\,dm_2)-\Re\int S_t\rho\,dm_2\big)\ge0 .
\]
Equality at \(\rho_t\) and strictness of the entropy term for different densities prove the minimum and uniqueness. Thus all maximizing scores have the same real part, hence differ by an imaginary constant by analyticity. Their means against \(\rho_t\) agree.

## 2. Variation, endpoint and scale

The function \(p\) is concave, extends to \(p(0)=0\), and satisfies
\[
 p'(t)=h_t,\qquad
 D(\rho_t\Vert\rho_u)\le p(t)-p(u)+(u-t)h_t,\qquad
 4\|\sqrt{\rho_t}-\sqrt{\rho_u}\|_2^2\le(u-t)(h_t-h_u).          \tag{EL3}
\]
Indeed use \(\Re\int S_u\rho_t\le h_t\) for the entropy bound. Sum both directions and apply \((a-b)\log(a/b)\ge4(\sqrt a-\sqrt b)^2\) for positive scalars, obtained by integrating \(1/x\) and Cauchy–Schwarz. Also \(|h_t-h_u|\le\|\rho_t-\rho_u\|_1\le2\|\sqrt{\rho_t}-\sqrt{\rho_u}\|_2\). Thus \(h_t\) is nonincreasing and 1-Lipschitz, and the affine upper supports from (EL1) give the derivative. The conventions \(\rho_0=1,\ h_0=|F(0,0)|\) work at zero. In particular every finite partition \(0=t_0<t_1<\dots<t_N\) satisfies
\[
 \sum_{j=1}^N\frac{4\|\sqrt{\rho_{t_j}}-\sqrt{\rho_{t_{j-1}}}\|_2^2}{t_j-t_{j-1}}
 \le |F(0,0)|-\lambda .
\]
The normalized analytic factors \(g_t=\exp((p(t)-tS_t)/2)\) are bounded with bounded reciprocals at each fixed time, but the estimate just proved is for their **moduli**.

Let \(\lambda_r\) be the reciprocal algebra inverse cost of \(F(r\,\cdot)\). For \(0<r<1\)
\[
 t\lambda\le p(t)\le t\lambda_r+2\log\frac{1+r}{1-r},
 \qquad \lim_{t\to\infty}h_t=\lim_{t\to\infty}p(t)/t=\lambda .   \tag{EL4}
\]
In fact \(\Re S_t\) takes a value at most \(\lambda_r\) on the closed polydisk of radius \(r\). Otherwise divide \(J_t(r\,\cdot)\) by \(S_t(r\,\cdot)\) for a cheaper inverse. Apply Jensen to the product Poisson probability at that point, whose density is at most \(((1+r)/(1-r))^2\). The lower bound follows from (EL1). For fixed \(F\), \(\lambda_r\to\lambda\) by uniform convergence, dilation of any fixed inverse and correction of the pairing of a near-optimal dilated inverse with \(F\) by the scalar reciprocal. Monotonicity of \(h_t\) now gives the limit.

Consequently
\[
 \inf_{\substack{g,g^{-1}\in A,\ \|g\|_2=1}} h(|g|^2dm_2)=\lambda . \tag{EL5}
\]
Indeed one can approximate each \(g_t\) by normalized radial dilates in \(L^2\), hence the probabilities in total variation. Even normalized exponentials of \(-tFJ/2\) with \(J\) an algebra contraction suffice by dilating just \(J_t\). No uniform rate in the row is asserted in (EL4).

## 3. Comparison with finite-norm budgets

For every algebra factor in (EL5) and every \(2\le q<\infty\),
\[
 \inf_{G\in A^m,\ FG=1}\|G\|_{L^q(|g|^2dm_2)}
                  \le C_{m,\delta}q .                            \tag{EL6}
\]
The same holds for \(g_t\). Choose dyadic \(q\le P<2q\), \(P\ge 2\). Use \(v=g^{2/P}\) with a holomorphic logarithm (by the stated formula for \(g_t\), and by contraction of the closed bidisk for invertible algebra factors). The product solution in R460 §1 and R319 §1, using A036 Lemma 3, gives \(FY=v,\ \|Y\|_{P,m_2}\le CP\|v\|_{P,m_2}=CP\), including the Hilbert case by orthogonal projection. The formula also applies to bounded analytic \(v\) by radial approximation. Divide by \(v\); its reciprocal is bounded for this fixed factor. The analytic result \(Z\) has weighted \(P\)-norm at most \(CP\). For algebra approximants use \(Z(r\,\cdot)+(1-FZ(r\,\cdot))G_0\) with any fixed algebra inverse \(G_0\), using convergence in ordinary \(L^P\) and boundedness of the fixed density. Pass to \(q\) on a probability. In particular a relative estimate \(|\int FJ\,d\sigma|\le h\int|J|\,d\sigma\) on these laws would force \(h\ge c_{m,\delta}\).

On the other hand for every row and \(t\ge t_0(m,\delta)\) there is the uniform lower bound
\[
                  p(t)\ge c_{m,\delta}\sqrt{t}.                \tag{EL7}
\]
Use R319 (NPA1) with Haar marginal and parameter \(B\sqrt{t}\) to get \(G\) with \(\|G\|\le C B\sqrt t,\ \|1-FG\|_\infty\le C\), and \(\|1-FG\|_2\le Ce^{-cB\sqrt t}\). Set \(J=G/(CB\sqrt t)\). On \(|1-FG|\le1/2\) the integrand in (EL1) is at most \(\exp(-\sqrt t/(2CB))\). On the complement its integral is at most \(4C^2\exp((-2cB+(1+C)/(CB))\sqrt t)\). Take \(B\) sufficiently large and absorb fixed factors by the choice of \(t_0\).

## 4. Limits of the method

For a constant row, the constant normalized adjoint attains \(p(t)=t|F|\) by Jensen. The estimates also pass the scalar check \(m=1\) by the reciprocal bound. If the general uniform theorem fails, (EL4)–(EL5) give laws with arbitrarily small absolute pairing despite (EL6) for every fixed \(q\). Their factors need not have bounded condition numbers along the sequence. In particular applying an unweighted bounded analytic splitting to \(gG\) and dividing the bounded part by \(g\) costs \(\|1/g\|_\infty\). No uniform weighted splitting follows.

The target is \(p(t)\ge c_{m,\delta}t\) for all large \(t\) uniformly, equivalently full inversion by (EL4). A next test is to exploit the Euler condition in (EL2) under analytic variations of \(J_t\). Positive analytic tests of \(S_t\rho_t\) are available even though the corresponding relative estimate for \(F\rho_t\) is missing.
