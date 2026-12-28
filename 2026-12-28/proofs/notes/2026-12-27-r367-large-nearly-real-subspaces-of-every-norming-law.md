# R367. Large subspaces of nearly real functions for every norming law

27 December 2026, endpoint. Working proof. We combine [R363](2026-12-27-r363-weighted-singular-counts-and-one-hankel-orbit.md) and [R365](2026-12-27-r365-rank-growth-in-every-fixed-relative-interval.md) with the first-norm norming identity. In particular the lower count can be taken at **any fixed threshold below one** at the non-strict endpoint. Poisson transport from an interior norming law preserves a relative first-norm estimate exactly. We give consequences for the size of families of near-optimal dual tests on the original law.

## 1. Laws and statements

Use the closed-bidisk parents \(F\) of R359 with fixed \(m,\delta\). For \(0<r_1,r_2\le1\) put \(r x=(r_1 z,r_2 w)\) for \(x=(z,w)\), \(f=F(r\,\cdot)\), and
\[
    K=K(f)=\inf_{fG=1}\|G\|_\infty,\quad \lambda=1/K .
\]
Use algebra columns here and below. Let \(\sigma\) be **any** probability on the torus such that
\[
          \left|\int fG\,d\sigma\right|\le\lambda\int |G|\,d\sigma
                         \qquad(G\in A(\mathbb D^2)^m).          \tag{ARN1}
\]
The exact norming laws of [R099 (EN1)–(EN2)](2026-12-26-exact-norming-law-and-defects.md) satisfy this by the unit pointwise norm of the minimizing column. Its proof applies whenever the weighted second-norm optimum for \(fG=1\) equals \(K\). Conversely (ARN1) implies that optimum by testing solutions, even for the weighted first norm.

Write \(P_{rx}\) for the product Poisson probability, using a point mass at an axis of radius one. Put
\[
       \mu=\int P_{rx}\,d\sigma(x),\quad
       X=\overline{A(\mathbb D^2)}^{L^2(\mu)},\quad
       J=P_X|_{\overline X}:\overline X\longrightarrow X,
\]
where \(\overline X\) denotes conjugate functions. Write \(Ev(x)=v(rx)\) for the contractive extension of evaluation from polynomials to \(X\to L^2(\sigma)\). This definition includes boundary coordinates. At \(r_1=r_2=1\), \(\mu=\sigma\) and \(E=I\).

Use \(n_J(t)\) for the singular count at or above \(t>0\), allowing infinity. Under \(S_z\le1\), fix **any** \(0<b<1,\gamma>0\). Without that hypothesis one may take any exponent of R359 (LRC1) and a sufficiently small fixed \(b>0\). For constants depending only on these data and \(m,\delta\), we obtain
\[
     n_J(bt)\ \ge\ C^{-1}\exp(c(tK)^{1/\gamma})\, n_J(t)
                              \qquad(0<t\le1).                  \tag{ARN2}
\]
In particular \(n_J(b)\ge C^{-1}\exp(cK^{1/\gamma})\). For any finite integer \(d\le n_J(b)\) one can choose a real linear space \(V\subset X\) of real dimension \(d\), with an orthonormal basis also orthonormal over the complex scalars, such that for every \(v\in V,\ \|v\|=1\),
\[
 \begin{split}
       \Re\int (Ev)^2\,d\sigma=\Re\int v^2\,d\mu&\ge b,\\
       \int(\Im v)^2\,d\mu,\quad\int(\Im Ev)^2\,d\sigma &\le(1-b)/2,\\
       \int\|v-v(rx)\|_{L^2(P_{rx})}^2 d\sigma(x)
                   &=1-\|Ev\|_{2,\sigma}^2\le 1-b .
 \end{split}                                                     \tag{ARN3}
\]
In the last line \(v(rx)=Ev(x)\) and boundary representatives are interpreted under the joint law. On the original law put
\[
                 d\sigma_v=|Ev|^2\,d\sigma/\|Ev\|_{2,\sigma}^2 .
\]
Every such tilt simultaneously has
\[
       \inf_{fG=1}\int |G|\,d\sigma_v\ \ge\ bK.                   \tag{ARN4}
\]
For \(b\) sufficiently close to one and \(d\) sufficiently large there are at least \(\exp(c_0 d)\) such probabilities with all pairwise distances in total variation mass at least \(1/2\), with absolute \(c_0>0\). These assertions concern each fixed law before any choice of tilt.

## 2. Narrow weighted comparison

Assume \(S_z\le1\). In the setting of R363 §2 with
\[
 N_i=S_i^*,\quad R=F(S_1,S_2),\quad
 \Lambda=RR^*+B,\quad B\ge0,\quad N_i^* B N_i\le B ,
\]
the count comparison (WSC4) holds with **any** fixed \(L_0>1\), constants depending on \(L_0,\gamma\). Indeed apply R365 to \(\Lambda\). Both coordinates are still contractive in the resolvent metric by R363 §2, so the same two-metric proof of (NRI2)–(NRI4) works. In the filter bound use \(RR^*\le\Lambda\), and in the short lifts only \(\|R^*P_{\sqrt h}\|\le\sqrt h\). The remaining checks for infinite dimension in R363 §2 use only finiteness of the upper count for the Hilbert–Schmidt sums. In approximation by a strict first contraction, use an intermediate ratio \(1<L'<L_0\) in (NRI1), then thresholds \(h<h'<h''<L_0 h/L'\) in the two variational comparisons. Thus no factor two is required in that passage.

Let \(H:\mathcal Y\to X\) be bounded, \(D=HH^*,\ N_i D N_i^*\le D\), and \(\|R^*H\|\le\lambda\). For a positive constant \(a\), use
\[
 B=a^2\lambda^2(D+\epsilon I)^{-1},\qquad
 h=\sqrt{1+a^2}\,\lambda/t,\qquad \epsilon=\epsilon_0 t^2.
\]
As in R363, the condition on \(D\) gives that on \(B\). On the singular space of \(H\) at or above \(t\), \(\|\Lambda^{1/2}Hy\|^2\le(1+a^2)\lambda^2\|y\|^2\), whence \(n_H(t)\le d_\Lambda(h)\). For the other count,
\[
  d_\Lambda(L_0h)\le d_B(L_0h)
       = n_H\left(t\sqrt{\frac{a^2}{(1+a^2)L_0^2}-\epsilon_0}\right)
\]
when the expression under the radical is positive, by the positive spectral correspondence for \(D\) and \(H^*H\).

Choose \(1<L_0<1/b\), then \(a\) large, then \(\epsilon_0>0\) small, so the square root is at least \(b\). This proves (ARN2) for \(H\) with \(K=1/\lambda\), by the weighted comparison for \(h\le1\) and monotonicity with an enlarged constant for \(h>1\). Without the non-strict hypothesis take the original \(L_0\) of R363 and \(b<1/L_0\). The order of these choices matters for the exponential constant.

## 3. Applying the comparison and taking the real subspace

Use the coordinate multipliers \(S_i\) on \(X\). The operator \(J\) intertwines multiplication by the conjugate coordinates on \(\overline X\) into the \(N_i\), by invariance of \(X\) under analytic multiplication. Thus \(JJ^*\) satisfies the required inequalities. For analytic algebra \(v,G\) scalar and column respectively,
\[
 \left|\int F G v\,d\mu\right|
   =\left|\int f\,G(r\,\cdot)\,Ev\,d\sigma\right|
   \le\lambda\int |G(r\,\cdot)|\,|Ev|\,d\sigma
   \le\lambda\|G\|_{2,\mu}\|v\|_{2,\mu}.
\]
This is exactly \(\|R^*J\|\le\lambda\) by projection, conjugation and density. In particular \(J1=1\) gives the stated count. When both radii are below one the density of \(\mu\) is continuous, bounded above and strictly positive. Then \(J\) is compact. In fact the polynomial Fourier approximants of the density give finite rank forms \(\int uv\,\rho_{\rm poly}\,dm_2\) converging in operator norm by the lower bound on the density.

On \(X\) let \(T v=J\bar v\). With inner product linear in the first entry, \(\langle u,Tv\rangle=\int uv\,d\mu\) is symmetric. Thus \(T^2\) is linear, positive self-adjoint with quadratic form \(\|Tv\|^2\). The spectral subspace of \(W=(T^2)^{1/2}\) at or above \(b\) has dimension \(n_J(b)\) and is invariant under \(T\), by real functional calculus. On it \(C=W^{-1}T\) is an antilinear isometric involution commuting with \(W\). The vectors fixed by \(C\) form a real Hilbert space whose complexification is the whole subspace, by splitting \(x\) into \((x+Cx)/2\) and \((x-Cx)/(2i)\). Take any \(d\) real orthonormal vectors in it and their real span. Then \(\int v^2\,d\mu=\langle v,Wv\rangle\ge b\) for unit \(v\) in that span.

The identity \(\int v^2\,d\mu=\int (Ev)^2\,d\sigma\) holds first for polynomials and then by contraction and Cauchy–Schwarz. In the joint Poisson law \(Ev\) is the conditional mean by the same approximation. This proves (ARN3). For any solution \(fG=1\), use (ARN1) on \(G(Ev)^2\), by approximation with algebra columns in first norm. This gives
\[
          b\le\left|\int (Ev)^2\,d\sigma\right|
               \le\lambda\int |G||Ev|^2\,d\sigma,
\]
which proves (ARN4). More generally the complex density \((Ev)^2\) retains (ARN1) with its absolute value on the right. Its distance to \(|Ev|^2\) in first norm is at most \(\sqrt{2(1-b)}\). For unconstrained columns that distance alone does not give (ARN1) on the positive tilt.

## 4. Separated probabilities

Here take \(b\ge0.9999\). Identify \(V\) with \(\mathbb R^d\) by the orthonormal basis above, and write \(U=\Re E|_V\), a real contraction into \(L^2(\sigma)\). For unit \(v\) we have \(\|Uv\|^2\ge b\). Let \(g,g'\) be independent standard real Gaussian vectors of dimension \(d\), and put \(v=g/\sqrt d,\ w=g'/\sqrt d\) temporarily. Then
\[
  Z=\||Uv|-|Uw|\|_2,\qquad
  \mathbb E Z^2=2(1-2/\pi)\operatorname{tr}(U^*U)/d
                                  \ge 2(1-2/\pi)b.
\]
Indeed at each point use two independent normals with the same variance. The Lipschitz constant of \(Z\) as a function of the two standard vectors is at most \(\sqrt{2/d}\). Those of \(|v|,|w|\) are at most \(1/\sqrt d\).

For a real \(L\)-Lipschitz function \(q\) of a standard Gaussian vector \(G_0\),
\[
       \mathbb E e^{s(q-\mathbb E q)}\le
                          \exp(\pi^2 s^2 L^2/8).
\]
To see this first smooth \(q\) by a small Gaussian convolution, retaining the Lipschitz constant. Use Jensen with an independent copy \(G_1\) to center by subtraction. Write the difference by integration of the derivative along \(G_1\cos t+G_0\sin t,\ 0\le t\le\pi/2\). At each \(t\) the velocity is an independent standard Gaussian relative to the current point. Jensen in normalized time and the scalar normal exponential formula give the bound. Remove smoothing by convergence using linear growth. Hence variance is at most \(\pi^2 L^2/4\), and each fixed positive deviation costs at most \(2e^{-c/L^2}\) by exponential Markov, with \(c\) depending on the deviation.

For all sufficiently large \(d\), the second moments and variance bounds imply \(\mathbb E Z>0.84\) and \(\mathbb E |v|,\mathbb E |w|\in[0.995,1]\). Except on a set of probability at most \(C e^{-c d}\), we have \(Z>0.80\) and both lengths differ from one by at most \(0.02\). Write \(v_0,w_0\) for the two unit normalizations. The distance from \(|Uv|\) to \(|Ev_0|/\|Ev_0\|\) in \(L^2(\sigma)\) is at most
\[
              0.02+\sqrt{(1-b)/2}+1-\sqrt b<0.03 ,
\]
and likewise for \(w\). Thus the \(L^2\) distance between the square roots of the probability densities exceeds \(0.74\). The first norm of their difference as densities is at least the square of this number, since \(a+c\ge |a-c|\) for nonnegative \(a,c\). Using independent vectors and a union bound on all pairs gives the claimed packing for small absolute \(c_0\).

## 5. Checks and what remains open

For \(\sigma\) a point mass, \(J\) after Poisson transport has rank one, since the bilinear form is evaluation of a product. Condition (ARN1) then implies \(K\le1/\delta\) by constant tests. More generally the form factors through \(E\), so a finite support needs at least \(n_J(b)\) points. These facts check the direction of the count in (ARN2). The proof of (ARN2) applies also to an arbitrary first-norm test (ARN1) with a larger \(\lambda\), using \(1/\lambda\) for \(K\). It does not promote a second-norm test at that value to a first-norm one.

The dimension in (ARN2) gives no uniform mass distribution for the tilts in (ARN4). The real subspace might have nearly all its dimensions concentrated on a set of small original measure. Even the large packing does not prove that any tilted law is simple enough for a smaller division estimate. The next question is whether one can use the near-real subspace to obtain almost disjoint positive restrictions, or show that an independent constraint on the same parent prevents that subspace from occurring. Neither unrestricted approximation nor strictness has been established.
