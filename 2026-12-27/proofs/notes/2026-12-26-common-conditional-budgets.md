# A common inverse for rational conditional laws with moving widths

26 December 2026. Working proof combining
[(GH1)–(GH4)](2026-12-26-lp-grouped-homotopies.md),
[(LP1)–(LP5)](2026-12-26-lp-paraproduct-weights.md) and
[(GW4)](2026-12-26-all-graph-widths.md). This version allows
branching centers, measurable conditional numerators, mixtures
and arbitrary finite exponents \(p\ge2\). The construction at
target 1 is simultaneous even on the atomic parts.

## 1. Laws

Fix \(k\ge0,\ L\ge1,\ B\ge2,\ 2\le p<\infty\).
Let \(d\ge1\) be arbitrary. Use \(t=w^d\) and fix a monic
polynomial \(Q(z,t)\) of degree \(k\) with bounded analytic
coefficients in \(z\) and all roots in the closed unit disk.
For a.e. boundary \(z\) list these roots as \(q_1,\ldots,q_k\)
with multiplicities, in any order. No analytic labeling is
needed. The root condition persists at boundary values.

At each such \(z\), consider any probability on \(w\) invariant
under the \(d\)-th roots of unity. Let \(b_j=\int t^j\) denote
its moments and suppose that for some sublist \(I\subset[1,k]\)
there are \(|\lambda_i|\le1\) with
\[
 |\lambda_i-q_i|\le B(1-|\lambda_i|),\qquad
 \sum_{j=0}^{s} a_j b_{n+j}=0\quad(n\ge L),\qquad
 \sum_{j=0}^{s}a_j t^j=\prod_{i\in I}(t-\lambda_i),\quad s=|I|.
                                                                  \tag{CB1}
\]
The empty product means that the moment tail is zero. Use also
any probability mixtures of these laws. Arbitrary measurable
choices of conditional laws are allowed, with first marginal
Haar. Denote the family by \(\mathcal M\), for these fixed
\(Q,d,L,B\). Conditions (CB1) refer to the individual components
before mixing. In particular the moments of a mixture can
have infinite rank and need not be analytic in \(z\).

Let \(F\in A(\mathbb D^2)^{1\times m}\) with
\(\delta\le |F|\le1\) on the closed bidisk. There is a **single**
inverse \(G\) in the completion of the algebra columns for
the norm \(\sup_{\mu\in\mathcal M}\|\cdot\|_{L^p(\mu)}\) with
\[
             FG=1,\qquad
             \sup_{\mu\in\mathcal M}\|G\|_{L^p(\mu)}
                            \le C(m,\delta,k,L,B,p).             \tag{CB2}
\]
It can be represented by a function analytic across the circle
in the second variable for its first summand in (CB6), followed
by a correction using the original algebra. Its conditional
\(L^p\) norms are bounded by the same constant at a.e. \(z\),
simultaneously for the whole indicated family there. In
particular no exceptional set is taken separately for each
choice of the poles. There is no bound on its bidisk supremum
norm in this assertion.

## 2. The weights after radial averaging

Fix \(0<r<1\). Convolve each conditional law with the Poisson
kernel of radius \(r\) in \(w\), set \(u=r^d\), and write
\(Q_u(z,t)=u^k Q(z,t/u)\). In the grouped variable the
moments of the convolved law are \(u^j b_j\). By the elementary
Fourier argument of (RM4) in
[the moment note](2026-12-26-rational-conditional-moments.md),
each **unmixed** density is of the form
\[
       W_r(z,w)=\frac{U_r(z,t)}{\prod_{i\in I}|t-u\lambda_i|^2},
                \qquad \deg_t U_r\le L+s-1.                    \tag{CB3}
\]
At fixed \(z\) this is a computation on the circle, independent
of any analyticity in \(z\). The density is positive, with
individual upper and lower bounds by Poisson convolution.
The numerator is a positive trigonometric polynomial.

At a fixed boundary point \(z\), the weight
\[
                  |Q_u(z,w^d)|^p W_r(z,w)                       \tag{CB4}
\]
is comparable, with constants depending only on \(B,k\), to
a positive mixture of products in (LP2) with parameters
bounded in terms of \(p,k,L\). Indeed keep \(|t-uq_i|^p\)
for omitted indices. For each included index keep
\(|t-uq_i|^{p-2}\) and use (GW4) for the remaining quotient
\(|t-uq_i|^2/|t-u\lambda_i|^2\), since
\(|u\lambda_i-uq_i|\le B(1-u|\lambda_i|)\). Explicitly, with
\(\eta=1-u|\lambda_i|\), \(\alpha=1-u|q_i|\),
\(v=q_i/|q_i|\) (or 1 for \(q_i=0\)) and
\(N=\lceil1/\eta\rceil\), that quotient is comparable to
\[
        \frac{\alpha^2}{\eta^2}+
              \frac1N\sum_{n=1}^N |t^n-v^n|^2.
\]
This follows from comparison to
\((\alpha+|t-v|)^2/(\eta+|t-v|)^2\) and the finite geometric
sum, as in (GW4). Factor the positive numerator in (CB3)
into a constant and at most \(L+s-1\) absolute squares of
linear factors on the circle. These are of the form in (LP2).
Products of the positive sums give (CB4). This argument needs
no measurable choice of factors since the estimate used next
is pointwise in the first variable for **every** such product.

## 3. One formula for every density at fixed radius

Use one homotopy \(S\) from (GH3) modulo \(Q_u\). Write
\(D=\iota_F\) with the appropriate grouping understood. For
the scalar target define
\[
       h=(1-D S1)/Q_u,\qquad
             G_r=S1+Q_u\mathcal T h .                            \tag{CB5}
\]
The first quotient is analytic by (GH3) and individually
bounded in the grouped coordinates. Ungroup the quotient
before applying the product operator \(\mathcal T\) of (LP1).
All expressions belong to product Hardy space and \(FG_r=1\).
When \(k=0\), use \(S=0,\ Q_u=1\).
Neither the operator nor its input depends on the conditional
moments. For a.e. first-coordinate point, and every conditional
law in (CB1), one has
\[
                 \int |G_r(z,w)|^p W_r(z,w)\,dm(w)\le C^p.
\]
Indeed \(S1\) and \(1-DS1\) have bounded root \(p\)-means
for a.e. \((z,t)\) by (GH1) and (GH3); integrate against the
density invariant under root rotations. Apply (LP1) on each
fiber with (CB4) to bound the term \(Q_u\mathcal T h\)
by the norm of \(1-DS1\) in \(W_r\). The exceptional set is
common, since all convolved laws have densities and the
operator estimates on a fixed good fiber hold for every
specified weight. The same bound follows for mixtures by
integration.

## 4. Returning to the original laws

Take the product representative of \(G_r\) and put
\(V_r(z,w)=G_r(z,rw)\). For a.e. \(z\), this expression is
defined for all \(|w|\le1\). By Jensen, for each conditional
law the \(p\)-integral of \(V_r\) is bounded by the integral
just estimated for its convolution. Also
\(F(z,rw)V_r(z,w)=1\) for a.e. \(z\) and every \(w\) on the
circle, by the analytic identity in the second variable.

The rescaled column belongs to the simultaneous completion.
Indeed each coefficient in its second-variable series is
\(r^j\) times an \(H^p_z\) function of norm at most
\(\|G_r\|_{H^p}\), by the integral formula and Jensen.
The series tail in the simultaneous norm is at most the
corresponding geometric tail times this norm, because
\(|w|=1\) and the first marginal is Haar. Approximate the
finitely many coefficients in \(H^p_z\) by polynomials.

Choose any one algebra inverse \(G_0\) of this fixed \(F\),
with no uniform bound, and choose \(r<1\) so close to one
that \(\|G_0\|_\infty\|F(z,w)-F(z,rw)\|_\infty\le1\).
Now set
\[
                    G=V_r+G_0(1-F V_r).                        \tag{CB6}
\]
The correction has pointwise norm at most \(|V_r|\).
Multiplication by an algebra function is bounded in the
simultaneous norm. This proves (CB2) with at most twice the
preceding constant, including singular laws. The radius
can depend on \(F,d\); the budget does not. This step avoids
any inference of convergence of traces under weak limits.

## 5. Consequences

For any \(\sigma=f\mu\), \(\mu\in\mathcal M\), with
\(\|f\|_{L^a(\mu)}\le A\) at some fixed \(a>1\), choose
\(p=2a/(a-1)\). Then
\[
              \|G\|_{L^2(\sigma)}
                          \le \sqrt A\,C(m,\delta,k,L,B,p).      \tag{CB7}
\]
The same inequality for differences shows that the algebra
approximants converge in every such norm simultaneously.
The following version addresses one law at a time, with
**any** first marginal \(\tau\). On its absolutely continuous
part suppose that \(\sigma_z=f_z\mu_z\) with \(\mu_z\) allowed
in Section 1 and
\[
            \int \|f_z\|_{L^a(\mu_z)}\,d\tau_{\rm ac}(z)\le A .
\]
Impose no condition on the singular part. There is an exact
solution in the analytic \(L^2(\sigma)\) closure of norm
at most \((A C^2+C_{m,\delta}^2\tau_s(\mathbb T))^{1/2}\).
Indeed on the absolutely continuous part use conditional
Hölder on (CB6). Its membership in the respective analytic
closure follows because the coefficients of \(G_r\) in \(w\)
are individually bounded analytic functions of \(z\), with
one common bound from the conditional estimate for Haar.
Thus the coefficients of \(V_r\) are absolutely summable in
that norm. Dilate the \(z\) variable in each of finitely many
coefficients and take radial limits by dominated convergence
against \(\tau_{\rm ac}\), then use (CB6). This also shows
that \(G\) has a bounded analytic representative on the bidisk,
with a bound that may depend on the particular row and radius.

For the singular part observe that for any scalar \(v\)
orthogonal to the algebra in \(L^2(\sigma)\) the measures
\[
           \left(\int w^j\bar v\,d\sigma_z\right)d\tau(z)
                        \quad(j\ge0)
\]
are absolutely continuous by the disk F. and M. Riesz theorem.
Thus \(v\) annihilates the conditional disk algebra on a common
set of full \(\tau_s\)-measure. Its absolutely continuous part
separately annihilates the bidisk algebra. On the singular
fibers choose disk algebra inverses at cost \(C_{m,\delta}\):
use the disk theorem, dilation and correction of the pairing,
then extend each choice to nearby first-coordinate points by
division by the new pairing, and choose a finite Borel partition
subordinate to this cover. The assembled column is orthogonal
to all such \(v\) componentwise, giving the asserted membership
and norm. No simultaneous approximation over singular first
marginals is claimed.

Examples include arbitrary rational conditional laws with
bounded recurrence order and starting index whose poles obey
the aperture condition. In particular uniform root laws at
a boundary root, products of Poisson kernels as in (GW1),
and their probability mixtures are covered (use \(L=1\)
for a constant numerator). Any law in (RM1) is covered for
the analytic polynomial recovered there. The constant here
still depends on \(k,L,B,p\). There is no uniform conclusion
for arbitrary \(L^1\) ratios or unbounded numbers of centers.
