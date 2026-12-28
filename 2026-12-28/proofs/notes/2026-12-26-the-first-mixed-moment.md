# The first mixed moment of a slice law

26 December 2026. Approximation track. Use the disk algebra \(A_1\),
bidisk algebra \(\mathcal A\) and probabilities \(\mathcal P_z\)
on the torus annihilating \(z\mathcal A\). For \(p\in A_1\) put
\[
 M(p)=\max_{\nu\in\mathcal P_z}\left|\int z\overline{p(w)}\,d\nu\right|,
 \qquad D(p)=\operatorname{dist}_{L^\infty(\mathbb T)}
                                    (\bar p,H^\infty).
\]
Use normalized Haar measures. Both quantities depend only on
\(p\) modulo constants. The same maximum holds with \(z^N\)
in place of \(z\) at every positive integer \(N\), by pushforward
and uniform lifting to the \(N\)-th roots.

## 1. A strictness criterion

For every \(p\in A_1\)
\[
  \tfrac12 D(p)\le M(p)\le D(p).
\]
For nonconstant \(p\) there is exact equality at the upper end
if and only if
\[
            p=c+a B,\qquad a\ne0,\quad
            B\text{ a nonconstant finite Blaschke product}.      \tag{FM1}
\]
For polynomials this requires a single nonconstant monomial.
This statement makes no sharpness claim for the factor \(1/2\).

Here are details, including the use of singular probabilities.
The two elementary distance formulas are
\[
 D(p)=\operatorname{dist}_{C(\mathbb T)}(\bar p,A_1)
 =\sup_{\substack{g\in H^1_0\\\|g\|_1\le1}}
                      \left|\int g\bar p\,dm\right| .
\]
For the first equality dilate any \(H^\infty\) approximant
and use the Poisson convergence of the continuous datum. For the
second use Hahn–Banach and the disk F. and M. Riesz theorem on
annihilating measures. An \(H^\infty\) approximant of norm error
\(D(p)\) exists by weak-star compactness. The displayed upper
bound follows by disk algebra approximation. For the lower bound,
given \(g\in H^1_0\) of first norm one, the probability with density
\[
                 |g(w)|+\Re(\bar z g(w))
\]
relative to product Haar belongs to \(\mathcal P_z\). The
coefficient of interest integrates against \(g/2\).

Suppose \(M(p)=D(p)>0\). A maximizing \(\nu\) exists by compactness.
Define the complex measures on the \(w\) circle
\[
             \beta_k(E)=\int_{w\in E} z^k\,d\nu,\qquad k\ge1.
\]
Write \(\sigma\) for the \(w\) marginal. Each \(\beta_k\)
annihilates \(A_1\), so \(\beta_k=g_k dm\) with
\(g_k\in H^1_0,\ \|g_k\|_1\le1\). Equality in the estimate
\(|\int g_1\bar p|\le D(p)\|g_1\|_1\) gives
\(\|g_1\|_1=1\). Since \(|\beta_1|\le\sigma\), we have
\(\sigma=|g_1|dm\). Conditional expectation of the unit variable
\(z\) at fixed \(w\) has modulus one, hence \(z=Z(w)\) almost
surely, with \(Z=g_1/|g_1|\). The nonzero Hardy function \(g_1\)
is nonzero almost everywhere by disk uniqueness.

The full sequence of moment constraints is useful here.
It forces \(Z\) inner. Indeed \(g_k=g_1 Z^{k-1}\) on the
boundary and \(g_k g_1^{k-2}=g_2^{k-1}\) in the disk for \(k\ge2\)
by uniqueness in a positive Hardy exponent. At every interior \(b\)
with \(g_1(b)\ne0\), the sequence \(g_k(b)\) is uniformly bounded
by the \(H^1\) evaluation bound. Thus \(|g_2/g_1|\le1\) there.
Removable singularities give the analytic contraction with
boundary values \(Z\).

Now let \(a_0\in H^\infty\) be a best approximant to \(\bar p\).
Equality in integration against \(g_1\) forces
\[
                 \bar p-a_0=\gamma\bar Z\quad\text{a.e.},
                 \qquad |\gamma|=D(p).
\]
Conjugating shows that \(a_0\) is constant by Fourier support.
Thus \(Z\) is a nonconstant disk algebra inner function, necessarily
a finite Blaschke product. For the last assertion the zeros stay
in a compact subdisk, and after factoring them out apply the
maximum principle to the remaining function and its reciprocal.
For polynomial \(p\), the inner polynomial has just one nonzero
coefficient by comparing the extreme frequencies of its squared
modulus.

Conversely if \(p=c+a B\), choose a zero \(b\) of \(B\).
Take \(w\) with Poisson law at \(b\) and \(z=B(w)\).
This gives a law in \(\mathcal P_z\) with mixed moment of
modulus \(|a|\), while \(D(p)\le |a|\).
This proves (FM1).

## 2. A logarithmic trace derivative

Let \(V_r\) be a continuous real weight on the torus with
\(V_r=-r\Re(z\bar p(w))+O(r^2)\) uniformly. In the notation of
[Weighted trace](2026-12-26-weighted-trace-on-a-small-disk.md),
\[
                      L(r)=rM(p)+O(r^2),\qquad r\downarrow0.       \tag{FM2}
\]
For the lower bound, a feasible \(H\) has trace one at \(z=0\).
Its dilations therefore have integral one under every
\(\nu\in\mathcal P_z\). Use the product Poisson inequality
\(|H|\le e^\ell P[e^{V_r}]\), then take the dilation to the
boundary on the continuous majorant. This gives
\(1\le e^\ell\int e^{V_r}d\nu\). Rotate \(z\) so that the
real part achieves \(M(p)\), and expand. This argument does
not assume the law is Jensen.

For the upper bound the infimum over \(A\in z\mathcal A\) of
\(\max_{\mathbb T^2}(\Re A-V_r)\) is exactly
\(\max_{\nu\in\mathcal P_z}-\int V_r d\nu\).
Indeed strict separation from the open cone of strictly negative
continuous functions, after subtracting any smaller constant,
gives a positive functional annihilating \(\Re(z\mathcal A)\).
Normalize it to have mass one. Use \(H=\exp A\) and expand the
maximum, with a uniform quadratic remainder. The same upper bound
thus holds even for invertible algebra lifts.

Together these results say that the best single holomorphic
coefficient used to correct \(\bar p\) need not give the best
first-order trace cost when higher \(z\) powers are allowed.
For example \(p(w)=w+w^2\) has \(M(p)<D(p)\).
This is a scalar trace calculation and does not bound uniform
quadratic division for gapped rows.
