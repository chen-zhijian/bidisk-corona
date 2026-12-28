# R371. Common mass forces many almost-real directions on the comparison law

27 December 2026, endpoint. Working proof. The large count in [R367](2026-12-27-r367-large-nearly-real-subspaces-of-every-norming-law.md) is for a law satisfying a relative estimate. Here the law on which we obtain a count need only **share mass** with such a law. We can restrict both inputs of the Hankel form to a prescribed ideal and allow errors in the analytic moments. We use [R369 (DNP2)](2026-12-27-r369-bounded-columns-and-nearly-disjoint-witnesses-on-the-same-law.md) and a scalar cutoff making the entire column nearly real everywhere.

## 1. Comparison

Let \(A=A(\mathbb D^2)\), with Euclidean column norms, \(m,\delta\) fixed, \(\delta\le |F|\le1\) throughout the closed bidisk. Assume \(S_z(m,\delta)\le1\). For a probability \(\nu\) on the closed bidisk assume
\[
 \left|\int FG\,d\nu\right|\le\lambda\int|G|\,d\nu\qquad(G\in A^m).
\]
Write \(M(\nu,\rho)=\|\nu\wedge\rho\|\) for common mass, using the lesser density relative to \(\nu+\rho\). For a linear subspace \(I\subset A\) and probability \(\sigma\) on the closed bidisk let \(Y=\overline I^{L^2(\sigma)}\), and define
\[
 J_{\sigma,I}=P_Y|_{\overline Y}:\overline Y\to Y,\quad
 \langle u,J_{\sigma,I}\bar v\rangle=\int u v\,d\sigma .
\]
The bar on \(Y\) denotes conjugate functions and the inner product is first argument linear. Use spectral counts at **or above** the stated threshold, allowing infinity. Set
\[
 d_I(\rho,\sigma)=
   \sup_{\substack{g\in\operatorname{span}\{uv:u,v\in I\}\\\|g\|_\infty\le1}}
                   \left|\int g\,(d\rho-d\sigma)\right|.
\]

Fix \(\gamma>0,\ 0<\tau<1,\ 0<e<1\). There are \(c,h,\lambda_0>0\) depending only on these data and \(m,\delta\). Put \(D=\exp(c\lambda^{-1/\gamma})\). For \(0<\lambda\le\lambda_0\) allow **any ideal** \(I\subset A\), including \(A\), containing a contraction \(a\) with
\[
                         \Re\int a\,d\nu\ge1-h.                   \tag{CMR1}
\]
No closure assumption on the ideal is needed. For any probabilities \(\rho,\sigma\),
\[
 \boxed{\quad M(\nu,\rho)\le e+d_I(\rho,\sigma)
                   +2D^{-1} n_{J_{\sigma,I}}(1-\tau).\quad}     \tag{CMR2}
\]
In particular, \(M(\nu,\rho)\ge 2e\) implies
\(n_{J_{\rho,I}}(1-\tau)\ge eD/2\). This includes the normalized restriction to every Borel set of mass at least \(2e\). These restrictions have no assumed relative estimate. For each such restriction one can use a different ideal satisfying (CMR1).

For any finite collection of triples \((p_i,\rho_i,\sigma_i)\), \(p_i\ge0,\sum p_i=1\), with one common ideal,
\[
 M\left(\nu,\sum_i p_i\rho_i\right)
     \le e+\sum_i p_i d_I(\rho_i,\sigma_i)
                 +2 D^{-1}\sum_{i:p_i>0} n_{J_{\sigma_i,I}}(1-\tau).
                                                                    \tag{CMR3}
\]
One may omit any terms at the price of their total weight, including for countable mixtures. The rank cost in (CMR3) is **unweighted**. The same bounds hold with \(\sigma_i\) replaced in the counts by the following more flexible test. If the form \((u,v)\mapsto\int uv\,d\sigma_i\) on \(I\) agrees up to a bound \((1-\tau)\|u\|_{2,\sigma_i}\|v\|_{2,\sigma_i}\) with a sum of \(k_i\) products of linear functionals, then use \(k_i\). No estimates on the individual functionals enter.

## 2. Global control of the imaginary part

Fix \(0<\eta<1\), to be chosen in terms of \(e,\tau\). A scalar cutoff on the closed disk will suffice. For \(0<\alpha<1/2,\ 0<s<1\), put
\[
                      H(v)=\left(1+\frac{1-v}s\right)^{-\alpha}
\]
with the right-half-plane branch. This is analytic across the closed disk, \(H(1)=1,\ |H|\le1,\ |\Im H|\le\pi\alpha/2\).

Apply (DNP2) with tolerance \(h\), giving a contractive column \(B\) with covariance norm at most \(D^{-1}\). Set \(U=aB\), \(v=U^{\mathsf T}U\), \(C=H(v)U\). The entries of \(C\) belong to \(I\). We have
\[
 \begin{split}
    &|C|\le1,\qquad \left\|\int CC^*d\nu\right\|\le D^{-1},\\
    &|\Im C|\le \pi\alpha/2+2^{-\alpha}s^\alpha
                          \quad\text{everywhere}.
 \end{split}                                                       \tag{CMR4}
\]
Indeed \(2|\Im U|^2=|U|^2-\Re v\le |1-v|\). Also \(|s+1-v|\ge|1-v|\), hence \(|H(v)|\,|\Im U|\le s^\alpha |1-v|^{1/2-\alpha}/\sqrt2\), including at \(v=1\). The covariance bound follows by scalar domination of every squared projection.

Choose \(\alpha\), then \(s\), so the imaginary bound is at most \(\eta\). Since \(\int|1-a|^2d\nu\le2h\) and \(\int|1-B^{\mathsf T}B|^2d\nu\le2h\),
\[
             \|1-v\|_{2,\nu}\le3\sqrt{2h},\qquad
           \int(1-|C|^2)\,d\nu\le e/2                             \tag{CMR5}
\]
where the second inequality follows by choosing \(h\) sufficiently small **after** the cutoff. In fact \(|C|^2\ge |v||H(v)|^2\) and the lower bound is continuous and equal to one at \(v=1\). Only now fix \(D,\lambda_0\) from R369. The same original \(B\) works for all choices of \(I,a\).

## 3. Removing finitely many directions

For each \(i\) take \(k_i=n_{J_{\sigma_i,I}}(1-\tau)\), assumed finite for the positive weights. By projecting the domain to the high singular subspace, the form is the sum of a form of rank at most \(k_i\) and a remainder bounded as in §1. We can equally start with any specified such decomposition. Write the finite part as \(\sum_{l=1}^{k_i} L_{il}(u)T_{il}(v)\).

In the real coefficient space of \(C\), take \(P\) to be the orthogonal projection off the real and imaginary parts of all vectors \((L_{il}(C_j))_j\) of interest. Use its complex-linear extension. The codimension is at most \(2\sum_i k_i\), and \(W=PC\) still satisfies \(|\Im W|\le\eta\). By (CMR4)–(CMR5),
\[
                  \int(1-|W|^2)d\nu\le e/2+2 D^{-1}\sum_i k_i .
\]
All the chosen first functionals vanish on every \(W_j\). Thus for each \(i\)
\[
   \int|W|^2d\sigma_i-2\eta^2
     \le\Re\int W^{\mathsf T}W\,d\sigma_i
     \le (1-\tau)\int|W|^2d\sigma_i .
\]
This gives \(\int|W|^2d\sigma_i\le 2\eta^2/\tau\). The same display with the first two integrals taken under \(\rho_i\) and the last under \(\sigma_i\) holds after adding \(d_I(\rho_i,\sigma_i)\) on the right, by the admissible analytic test \(W^{\mathsf T}W\). Hence
\[
                    \int|W|^2d\rho_i\le 2\eta^2/\tau+d_I(\rho_i,\sigma_i).
\]
For \(0\le f\le1\), \(M(\nu,\rho)\le\int(1-f)d\nu+\int f\,d\rho\). Use \(f=|W|^2\), \(\eta^2\le e\tau/4\). This proves both estimates, including the omission rule since \(f\le1\). The analytic scalar \(W^{\mathsf T}W\) also separates the measures up to \(2\eta^2\) in real part. This is useful when only their moments are available.

## 4. Examples and limits

* With \(I=A\), any probability representing a point of the closed bidisk has rank one by multiplicativity, regardless of the support or the representing construction. The same holds if the probability is first transported by an algebra substitution. The bound for a mixture remains small for \(\exp(c'\lambda^{-1/\gamma})\) such laws for any \(c'<c\), allowing arbitrary errors in their mixed-sign Fourier coefficients.
* With \(I=QA\), take \(Q\) a product of finite Blaschke products in the two coordinates, either allowed to be one. Under \(s=1\), [R366 (DAG1)](2026-12-27-r366-analytic-weights-for-arbitrary-blaschke-delays.md) with \(P=1\) gives \(1-FG=QH,\ \|H\|_\infty\le1+\xi,\ \|G\|_\infty\le C_{\xi,\beta}[1+\log(1+n)]^\beta\) for total degree \(n\) and any fixed \(\beta>0\). For \(s<1\) the uniform inverse makes the small-\(\lambda\) range empty. Use \(a=QH/(1+\xi)\), first taking \(\xi<h/3\), then requiring \(\lambda\|G\|_\infty<h/3\). This suffices for (CMR1). In particular one may take \(n\le\exp(\lambda^{-A_0})\) for **any fixed** \(A_0>0\) and sufficiently small \(\lambda\), by taking \(\beta<1/A_0\). For a law annihilating \(Q^2 A\) the count is zero. The comparison also permits a nonzero finite-rank part of this delayed form together with a remainder of norm strictly below one.
* For \(\rho=\sigma\) the projection argument only uses the Hilbert norm of the remainder on the diagonal, summed over a column. For instance the same conclusion holds if for every contractive column \(W\) in the common kernel of the first functionals the upper bound on \(\Re\int W^{\mathsf T}W\) is \((1-\tau)\int |W|^2+\kappa\). The extra term in the bound is then \(\kappa/\tau\). In no case has the error been multiplied by the length of \(W\).

This gives a necessary condition on **each macroscopic part** of a norming law. It does not produce a decomposition of that law into low-rank comparisons. The normalized restrictions have the spectral conclusion, without a conclusion that they satisfy (DNP1). The dependence of \(c,\lambda_0\) on all fixed tolerances does not permit a direct choice of shrinking \(\tau\) or an increasing number of omitted small pieces without checking their aggregate mass. A further test is whether many small parts of large total mass can be handled by an estimate charging a common family of first functionals only once.
