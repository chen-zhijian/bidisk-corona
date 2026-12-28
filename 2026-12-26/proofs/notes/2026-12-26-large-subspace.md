# A large subspace version of the extremal formula

26 December 2026. Continue [Extremal targets](2026-12-26-extremal-targets.md)
with the same notation, \(s>1\), moving \(N\) with \(\alpha(N)\to0\),
budget \(B_j\to\infty\) with \(B_j\alpha(3N)\to0\), and choices in
(ET1). In this extension the budget on the approximating column is
quadratic. The norm bound on the target becomes quadratic as well.

Put \(E_N=\operatorname{span}\{z^k:-N\le k\le N\}\) in ordinary
circle \(L^2\). There are subspaces \(L_j\subset E_N\) with
\[
                    \operatorname{codim}_{E_N}L_j=o(2N+1)       \tag{LS1}
\]
such that (ET3)–(ET4) hold simultaneously for every finite array
of targets of the indicated Laurent bandwidth with
\[
 \int_{\mathbb T^2}|P(z,\lambda)|^2dm(z)dm(\lambda)\le1,
 \qquad P_i(\cdot,r_j)\in L_j \quad(1\le i\le q).               \tag{LS2}
\]
For now take the \(p_k\)'s in the disk algebra. The bound is
independent of their individual supremum norms and of \(q\).
Only the evaluation at \(r_j\) is restricted. The result also holds
for Hardy coefficients with the substitution defined by completion.

## 1. A contractive substitution on the full bandwidth

One has, even without (LS1),
\[
              \|P(z,h)\|_{L^2(\nu)}
                      \le\|P\|_{L^2(dm\otimes dm)} .            \tag{LS3}
\]
At \((z,w)\), give \(\lambda\) Poisson law with center \(h(z,w)\),
using the point mass when the center is unimodular. All moments
\(z^a\lambda^b\) integrated against this joint law over \(\nu\)
agree with product Haar whenever \(|a|\le2N\) and \(b\in\mathbb Z\).
For \(b>0\) this uses \(z^ah^b\in z\mathcal A\), for negative \(b\)
use conjugation, and at zero use the Haar marginal. Thus the joint
integral of \(|P(z,\lambda)|^2\) is its product Haar integral.
Conditional Jensen gives (LS3), first for polynomials and then by
approximation.

In particular \(\|a\|_2\le(1-r_j^2)^{-1/2}\) by the one-variable
evaluation bound, and the difference quotient \(D(z,\lambda)\)
in Section 2 of Extremal targets satisfies
\(\|D\|_{L^2(dm\otimes dm)}\le C_s\) by its boundary formula.
By (LS3), \(\|G_*\|_{L^2(\nu;{\rm HS})}=o(B_j)\) with no additional
loss. For Hardy coefficients, approximation in the product Hardy
norm gives the same formula in the closures. The lifted column is
strictly below budget for all sufficiently late indices. Approximation
of that column by algebra columns within budget proves the assertion
for the infimum taken over the algebra.

## 2. Three trace estimates

For scalar \(a\in E_N\) consider the following positive quadratic form:
\[
 \begin{split}
 Q(a)={}&B_j^2\|M_F^*(z^{2N}a x)\|^2\\
        &+\int |a|^2 |x-u/(1-r_j h)|^2d\sigma
             +\int |a|^2 (1-|h|^2)d\nu .                         \tag{LS4}
 \end{split}
\]
All terms are defined since \(z^{2N}a\) is analytic.
On the orthonormal basis \(z^k\), the first term is
\(B_j^2\alpha(2N+k)^2\le B_j^2\alpha(3N)^2\). Monotonicity follows
by applying backward shifts to \(M_F^* U^{3N} x\). On this basis the
remaining terms are independent of \(k\) and tend to zero by (ET1).
Thus the normalized trace \(\gamma_j=\operatorname{tr} Q/(2N+1)\)
tends to zero. Use the spectral subspace for eigenvalues
\(\le\sqrt{\gamma_j}\) as \(L_j\), taking all of \(E_N\) if the
trace is zero. This proves (LS1).

On (LS2), \(\sum_i Q(a_i)\le C_s\sqrt{\gamma_j}\). The second term
of (LS4) proves \(\|R-R_*\|_{L^2(\nu)}=o(1)\). The third justifies
the same Poisson-kernel calculation for \(\|R\|^2\) as in (ET3).
Finally, writing \(J_i\) for the columns of an array of the allowed
support, the exact pairing is now
\[
    \langle FJ,R_*\rangle_\nu=
        \frac{1-r_j^2}{d_x^2}
        \sum_i \langle F z^{2N} J_i u, z^{2N} a_i x\rangle_\sigma .
\]
By (LS4) and Cauchy–Schwarz this is \(o(1)\) for
\(\|J\|_{L^2(\nu;{\rm HS})}\le 2B_j\), including \(J=G_*-G\).
The evaluation change from \(r_j\) to \(r\) is uniform in \(L^2(dm)\)
by applying the disk Hardy derivative bound in the Hilbert space
\(E_N\otimes\mathbb C^q\). This proves the claimed uniformity.

## 3. Consequence for the number of almost null directions

Write \(R_*[a]=(1-r_j^2)a x/u\) on the support of \(\nu\) as before,
and define \(T a\) as the orthogonal projection of \(z^{2N}R_*[a]\)
onto \(\mathcal H_\nu\). Then
\[
 \sup_{\substack{a\in L_j\\ \|a\|_2=1}}
   \left|\|T a\|-d\right|\longrightarrow0,\qquad
 B_j\,\| M_F^* T|_{L_j}\|\longrightarrow0 .                    \tag{LS5}
\]
Here the last adjoint acts on \(\mathcal H_\nu\).
Indeed the projection changes the function by \(o(1)\) in norm since
\(z^{2N} R[a]\) is analytic. Its norm calculation is the one above.
For the second assertion in (LS5), pair with an arbitrary unit
algebra column \(C\) for the \(\nu\) norm, using the pairing above
with \(J=z^{-2N}C\). The estimate is \(o(1/B_j)\) uniformly.
Use density. Thus there is a subspace of dimension at least
\((1-o(1))(2N+1)\) on which the adjoint norm is \(o(1/B_j)\).
It lies within \(o(1)\), in the sense of this parametrization,
of the analytic columns \(z^{2N}(1-r_j^2)a/(1-r_j h)\).

The dimension estimate is absolute and does not supply a positive
proportion of an ambient finite co-invariant test. In particular it
does not contradict a bound for singular-value ratios with a logarithmic
dependence on the dimension quotient. This is a consequence of
\(s>1\), not its exclusion.
