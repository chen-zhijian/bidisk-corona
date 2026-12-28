# Moving finite fibers and uniform L² approximation

## Checkpoint status

The approximation research turn finished on 24 December 2026 at 09:43 UTC. This file preserves its final response for review. The results are provisional. The unrestricted approximation lemma and the strict endpoint remain open in this argument. Section 6 lists the next estimates to check.

Local citations point to project sources. The two references to the working guide now use the matching copy in the December 24 collection. The statement about unchanged files below refers to the original research turn.

---

I obtained a uniform approximation theorem for a substantially larger class of restricted measures, including moving algebraic fibers with arbitrarily many sheets. I also found a way to handle certain measures with highly unequal weights.

**The estimate for every \(\nu\in\mathcal P_z\) remains unproved. I have not excluded \(S_z=1\) under failure or solved the full bidisk corona problem.** The distinction between these two remaining steps is important.

Below is the strongest argument I obtained. I have kept the project files unchanged.

## 1. The precise target

Fix \(m\) and \(0<\delta<1\). Write \(A=A(\mathbb D^2)\), and assume throughout that
\[
F\in A^{1\times m},\qquad \delta\le |F|\le1.
\]
Recall that
\[
\mathcal P_z=
\left\{\nu\in\operatorname{Prob}(\mathbb T^2):
\int zf\,d\nu=0\quad(f\in A)\right\}.
\]

Every such measure has a disintegration
\[
d\nu(\zeta,w)=dm(\zeta)\,d\nu_\zeta(w)
\]
in which the conditional moments
\[
a_k(\zeta)=\int w^k\,d\nu_\zeta(w)
\]
are boundary values of bounded analytic functions.

The desired approximation lemma is
\[
\boxed{
\lim_{K\to\infty}
\sup_{F,\nu\in\mathcal P_z}
\inf_{\substack{G\in A^m\\\|G\|_{L^2(\nu)}\le K}}
\|1-FG\|_{L^2(\nu)}=0.
}
\tag{1}
\]

These are the definitions in the [conditional-variance note, lines 351–383](<../../output/pdf/conditional-variance-and-the-half-radius-threshold.tex#L351>) and the [power-transfer note, lines 163–176](<../../checkpoints/notes/2026-12-24-power-transfer.md#L163>).

## 2. A uniform theorem for moving finite fibers

Here is the principal partial result.

**Theorem.** Suppose \(\nu\in\mathcal P_z\) and, almost everywhere,
\[
\nu_\zeta=\sum_{i=1}^{N}p_i(\zeta)\delta_{\lambda_i(\zeta)},
\qquad \lambda_i(\zeta)\in\mathbb T,
\]
where the support points are distinct. Assume that

- every arc of normalized length \(1/N\) contains at most \(B\) support points,
- \(p_i(\zeta)\le A_0/N\).

Then there exists
\[
G\in\mathcal H_\nu^m,\qquad
\mathcal H_\nu=\overline A^{\,L^2(\nu)},
\]
such that
\[
\boxed{
FG=1,\qquad
\|G\|_{L^2(\nu)}
\le C_{\delta,m,B}\sqrt{A_0}.
}
\tag{2}
\]

The constant is independent of \(N\). The roots need not admit global analytic labels. Arbitrarily close roots are allowed, subject to the counting assumption.

In particular, (1) holds uniformly on this class, by approximating \(G\) in \(\mathcal H_\nu^m\) with algebra columns.

### Step 1. Recover the analytic covering from the moments

Consider the Hankel determinant
\[
D_N(z)=\det(a_{j+k}(z))_{0\le j,k<N}.
\]

On the boundary this determinant is the product of the \(N\) weights and the square of the Vandermonde determinant. It is therefore nonzero almost everywhere.

Solve the recurrence
\[
a_{\ell+N}+\sum_{j=0}^{N-1}c_j a_{\ell+j}=0
\]
first for \(0\le\ell<N\), by Cramer's rule. The other recurrences follow by boundary uniqueness after clearing the denominator.

The resulting coefficients are initially meromorphic. To remove the possible poles, fix a point where \(D_N\ne0\) and consider the vectors
\[
v_\ell=(a_\ell,\ldots,a_{\ell+N-1})^t.
\]

The companion matrix takes \(v_\ell\) to \(v_{\ell+1}\). The first \(N\) vectors form a basis, and every \(v_\ell\) is bounded. Consequently every eigenvalue of the companion matrix has modulus at most one.

The elementary symmetric functions of those eigenvalues are bounded, so the possible poles of the \(c_j\) are removable.

We obtain a monic polynomial
\[
P(z,w)=w^N+\sum_{j=0}^{N-1}c_j(z)w^j
\]
with bounded analytic coefficients, all roots in \(\overline{\mathbb D}\), and boundary roots exactly \(\lambda_i(\zeta)\).

This supplies the analytic structure required below, including when the original conditional weights vary.

### Step 2. A weaker division problem that admits a Green estimate

Temporarily give the roots equal weights. More generally, for \(1\le k\le B\), take the measure \(\tau_k\) obtained by summing over the ordered distinct \(k\)-tuples of roots and integrating in \(\zeta\). Use counting measure on the tuples.

Define
\[
\mathcal H_{*,k}
=
\left\{g\in L^2(\tau_k):
\int zg f\,d\tau_k=0
\quad\text{for every analytic polynomial }f
\right\}.
\]

This space is larger than the ordinary analytic closure. Its useful feature is that, for \(g\in\mathcal H_{*,k}\), each expression
\[
\sum_I g_I(\zeta)
       \lambda_{i_1}(\zeta)^{a_1}\cdots
       \lambda_{i_k}(\zeta)^{a_k}
\]
is analytic in the first variable, in the Hardy-space sense.

Write
\[
F_I(z)=
F(z,\lambda_{i_1}(z))\otimes\cdots\otimes
F(z,\lambda_{i_k}(z)).
\]

I obtain the following auxiliary division estimate. For analytic input \(h\) on the tuple covering, there is a column \(g\in\mathcal H_{*,k}^{m^k}\) satisfying
\[
F_Ig_I=h_I,\qquad
\|g\|_{L^2(\tau_k)}
\le C_{\delta,m,k}\|h\|_{L^2(\tau_k)}.
\tag{3}
\]

The important point is uniformity over the degree and branching of the covering.

Here is the Green argument. On each regular sheet write \(f=F_I\), and put
\[
\Phi=\frac{f^*}{ff^*},\qquad
\Pi=I-\Phi f.
\]
For an analytic test column \(u\) divisible by \(z\), set
\[
\xi=\Pi\bar u.
\]

The one-dimensional curvature identities give
\[
\partial\bar\partial|\xi|^2
=
|\bar\partial\xi|^2-|\partial\xi|^2,
\qquad
|\partial\xi|\le C_{\delta,k}|f'||\xi|.
\]

Applying Green's identity to
\[
e^{C|f|^2}|\xi|^2
\]
with \(C\) sufficiently large gives
\[
\int_{\mathbb D}\ell
\sum_I\left(
|f_I'|^2|\xi_I|^2+|\bar\partial\xi_I|^2
\right)dA
\le C_{\delta,k}\|\xi\|_2^2,
\tag{4}
\]
where \(\ell(z)=\log(1/|z|^2)\).

The same argument for \(h\) controls
\[
\int_{\mathbb D}\ell\sum_I
\left(|h_I'|^2+|f_I'|^2|h_I|^2\right)dA.
\]

Since \(\bar\partial\Phi\) takes values in \(\ker f\), differentiating the Green pairing and applying Cauchy–Schwarz now gives
\[
\left|\int \Phi h\cdot u\,d\tau_k\right|
\le C_{\delta,k}\|h\|_2\|\Pi\bar u\|_2.
\tag{5}
\]

**Branch points cause no additional degree factor.** The sums of the sheetwise quantities are single-valued and continuous there. In a local ramification coordinate, the derivatives have at worst an integrable fractional-power singularity. The boundary terms on circles shrinking to a collision tend to zero. One can first integrate on compact subdisks and then take radial limits.

Hilbert-space duality applied to (5) produces a correction \(v\in\ker f\) such that \(g=\Phi h-v\) lies in \(\mathcal H_{*,k}^{m^k}\). This proves (3).

### Step 3. Construct a bounded Laurent column on the support

The next assertion is the essential new use of (3).

There exist \(D\le C_{\delta,m,B}N\) and a column \(Q\) such that
\[
w^D Q\ \text{is bounded and analytic},\qquad
\|Q\|_\infty\le C_{\delta,m,B},
\]
and
\[
\boxed{
|1-F(\zeta,\lambda_i(\zeta))
       Q(\zeta,\lambda_i(\zeta))|
\le\frac12
}
\tag{6}
\]
at every conditional support point, almost everywhere in \(\zeta\).

Here the negative powers of \(w\) are permitted temporarily.

Take \(d=\lceil MN\rceil\), where \(M\) will be chosen sufficiently large, and use
\[
L_i(w)=
\left(\frac1d\sum_{a=0}^{d-1}
                   (\lambda_i/w)^a\right)^2.
\]

On the unit circle,
\[
|L_i(w)|\le
\min\left(1,\frac{C}{d^2|w-\lambda_i|^2}\right).
\]
The counting hypothesis implies
\[
\sum_i|L_i(w)|\le C_B.
\tag{7}
\]

Moreover, outside an arc of length \(1/N\) centered at \(w\), the same sum is \(O_B(M^{-2})\).

For an ordered distinct tuple \(I\) of size \(k\), apply (3) simultaneously to the monomial inputs occurring in
\[
\prod_{i\in I}L_i(w).
\]

The disk lifting argument used in the [branched-cover note, lines 273–301](<../../outputs/matrix-inverses-on-branched-covers.tex#L273>) applies here. Indeed, multiplication by \(z\) on \(\mathcal H_{*,k}\) is a pure isometry. A vector belonging to all its positive powers would have every analytic moment identically zero, hence would vanish on the finite fibers.

The resulting tuple columns \(g_I(w)\) satisfy
\[
F_Ig_I(w)=\prod_{i\in I}L_i(w),
\qquad
\sum_I|g_I(w)|^2\le C_{\delta,m,k,B}.
\tag{8}
\]

The normalization in this estimate is important. Evaluating a polynomial of degree below \(2d\) at the roots has norm at most \(C_B\sqrt d\) for counting measure. The coefficient vector of \(L_i\), considered as a polynomial in \(\lambda_i\), has norm at most \(d^{-1/2}\). These factors cancel in each of the \(k\) tensor coordinates.

Expand the identity
\[
\begin{aligned}
F(z,w)U_I(w)
={}&F_Ig_I(w)\\
&-\left(\bigotimes_{i\in I}
      [F(z,\lambda_i)-F(z,w)]\right)g_I(w).
\end{aligned}
\tag{9}
\]
Each term of the difference defining \(U_I\) contains a factor of \(F(z,w)\), so this expansion defines a column of norm at most \(2^k|g_I|\).

At \(w=\lambda_j\) with \(j\in I\), the second line of (9) vanishes.

Now put \(S_i=L_i^2\), and let \(e_s\) denote an elementary symmetric polynomial. Define
\[
Q=
\sum_{k=1}^{\min(B,N)}\frac1{k!}
\sum_{|I|=k}
\left(\prod_{i\in I}L_i\right)
\left(\sum_{s=0}^{B-k}(-1)^s
e_s(S_l:l\notin I)\right)U_I.
\tag{10}
\]

All sums here are over ordered distinct tuples. The moment condition defining \(\mathcal H_{*,k}\) makes the coefficients analytic in \(z\). The negative degree in \(w\) is at most \(4Bd\).

At a root \(w=\lambda_j\), the terms containing \(j\) contribute exactly one by inclusion–exclusion. For the remaining terms, the factor \(S_j=1\) cancels all but the final elementary symmetric term. Every surviving product then involves \(B\) distinct indices other than \(j\).

At least one of those indices is outside the arc of length \(1/N\) centered at \(\lambda_j\). Thus (7)–(8) bound the total remaining contribution by
\[
C_{\delta,m,B}M^{-2}.
\]

Choose \(M\) large enough. This proves (6).

### Step 4. Remove the negative powers

Use the ordinary product Hardy-space corona theorem to choose
\[
FP=1,\qquad
\|P\|_{H^2(\mathbb D^2)}\le C_{\delta,m}.
\]
For fixed \(m\), this is supplied by [Lin's \(H^p\)-corona theorem for the polydisc](https://www.academia.edu/104786976/The_H_sp_p_corona_theorem_for_the_polydisc).

Let \(P_j\) retain the \(w\)-degrees below \(jD\), and write
\[
h_j=1-FP_j,\qquad R=1-FQ.
\]
Then \(h_j\) is divisible by \(w^{jD}\).

By the elementary polynomial sampling inequality and the counting and weight assumptions,
\[
\|P_j\|_{L^2(\nu)}
\le C_{\delta,m,B}\sqrt{A_0j}.
\tag{11}
\]

Start with \(G_0=P_1\), and define
\[
\boxed{
G_{j+1}=G_j+
QR^j h_{j+1}
+R^{j+1}(P_{j+2}-P_{j+1}).
}
\tag{12}
\]

Both new terms are analytic. Their negative degrees are at most \((j+1)D\), and the factors multiplying them vanish to at least that order in \(w\).

Direct multiplication gives
\[
1-FG_j=R^j h_{j+1}.
\tag{13}
\]

On the support of \(\nu\), \(|R|\le1/2\). Consequently
\[
\|G_{j+1}-G_j\|_{L^2(\nu)}
\le C_{\delta,m,B}\sqrt{A_0}\,2^{-j}\sqrt{j+2}.
\]

The series converges in \(\mathcal H_\nu^m\), and (13) tends to zero in \(L^2(\nu)\). This proves (2).

The proof gives an exact solution for the constant target in the weighted Hardy closure. It does not assert a bounded analytic inverse in the supremum norm.

## 3. A further improvement for concentrated weights

The weight assumption can be relaxed. Put
\[
D_0(\zeta)=N\max_i p_i(\zeta).
\]

For a family of measures satisfying the same counting bound, it suffices for the approximation lemma that
\[
\boxed{
\lim_{M\to\infty}\sup_\nu
\int_{\mathbb T}
\log^+\frac{D_0(\zeta)}{M^2}\,dm(\zeta)=0.
}
\tag{14}
\]

To see this, take outer functions \(a,b\), positive at the origin, with
\[
|a|=\min(1,M/\sqrt{D_0}),\qquad
|b|=\sqrt{D_0}.
\]

Use the preceding construction with product Hardy target \(ab\), whose norm is at most \(M\), and divide the resulting column by \(b\). This gives a column \(G\) satisfying
\[
FG=a,\qquad
\|G\|_{L^2(\nu)}\le C_{\delta,m,B}M.
\]

Replace \(G\) by \(a(0)G\). Its error satisfies
\[
\begin{aligned}
\|1-a(0)a\|_2^2
&\le 1-a(0)^2\\
&=1-\exp\left(
-\int\log^+\frac{D_0}{M^2}\,dm
\right).
\end{aligned}
\]

Thus (14) gives the desired uniform approximation.

This permits large conditional weights on exceptional arcs, provided their logarithmic tails are uniformly integrable.

## 4. Why the general measure problem remains

The moment condition does not imply either of the uniformity assumptions above.

For example, let
\[
\lambda_j(\zeta)=e^{ij/N^2}\zeta,\qquad
\nu_\zeta=\frac1N\sum_{j=1}^N\delta_{\lambda_j(\zeta)}.
\]

Every conditional moment is a constant times \(\zeta^k\), so \(\nu\in\mathcal P_z\). All \(N\) points lie in an arc of length comparable to \(1/N\). The counting constant diverges.

Alternatively, take the equally spaced roots \(\omega_j\zeta\), give one of them weight \(1/2\), and distribute the remaining weight equally among the others. These measures also belong to \(\mathcal P_z\), but \(D_0=N/2\).

These examples identify limitations of the estimates. They are not counterexamples to the approximation lemma.

I also checked the ordinary Hardy-space input carefully. The commuting-projection assertion in [Lemma 6.6 of the Treil–Wick preprint](https://arxiv.org/pdf/math/0409494#page=17) presents a problem. For instance, take
\[
F=(1,z+w)/\sqrt5,\qquad v=(-z-w,1)^t.
\]
The vector \(\bar wv\) belongs to the kernel space analytic in \(z\). Its orthogonal projection onto the kernel space analytic in \(w\) is
\[
v\,\frac{\alpha\bar z}{1+\alpha\bar z w},
\qquad
\alpha=\frac{3-\sqrt5}{2},
\]
which is not analytic in \(z\). This is why I used Lin's independent fixed-length result in Step 4.

## 5. What happens at \(S_z=1\)

Write \(B_z\) for the left-hand side of (1). Under failure of uniform corona bounds, the [research guide, lines 785–814](<../../output/pdf/bidisk-corona-2026-12-24/bidisk-corona-research-guide.tex#L785>) gives
\[
B_z^2=1-S_z^{-2}.
\]

The constrained error \(A_z\) satisfies the separate identity
\[
S_z^2=1+A_z^2,
\]
as established in the [conditional-variance note, lines 373–391](<../../output/pdf/conditional-variance-and-the-half-radius-threshold.tex#L373>).

Therefore a complete proof of (1) would give
\[
S_z=1,\qquad A_z=B_z=0
\]
under the failure assumption.

I investigated this equality case further. One conditional consequence is that, assuming \(S_z\le1\), the degree-dependent inverse bound can be improved to
\[
\boxed{
M(F)\le C_{\delta,m,\alpha}
       (1+\log(2+D))^\alpha
\qquad\text{for every }\alpha>0,
}
\tag{15}
\]
when \(F\) has degree at most \(D\) in \(z\).

The mechanism is to combine the shifted equations in [the guide's estimate (A3)](<../../output/pdf/bidisk-corona-2026-12-24/bidisk-corona-research-guide.tex#L959>) by a balanced recursion. For each small \(\eta>0\), use an analytic function \(\psi\) with
\[
\psi(0)=0,\quad \psi(1)=1,\quad
|\psi|+|1-\psi|\le1+\eta
\]
on a sufficiently small enlargement of the unit disk. One can obtain it from
\[
\psi(t)=\frac{\log(1-rt)}{\log(1-r)},\qquad r\uparrow1.
\]

If the two shorter equations meet at exponent \(M\), use the auxiliary equation
\[
FU+z^{2M-n}V=z^M
\]
and put
\[
P=z^{M-n}V,\qquad
Q=\frac{\psi(P)}{z^{M-n}},\qquad
\phi(t)=\frac{1-\psi(t)}{1-t}.
\]
The combined coefficients are
\[
G=(1-\psi(P))G_1+QG_2+\phi(P)UH_1,
\qquad H=QH_2.
\]

This reduces the growth to \(C_\eta(1+L)(1+\eta)^L\), where the recursion depth \(L\) is of order \(\log\log D\). Choosing \(\eta\) sufficiently small gives (15), after the usual radial dilation and absorption of the final remainder.

The remaining difficulty is that the constants depend on \(\alpha\). Sending \(\alpha\) to zero does not give a degree-independent bound.

## 6. The remaining decisive estimate

The next concrete objective is to remove the counting and weight dependence from the construction of the Laurent column and the subsequent sampling estimate.

In particular, the following would be sufficient for the first endpoint problem. For every admissible \(F\) and every \(\nu\in\mathcal P_z\), find an integer \(D\), allowed to depend on the data, and a Laurent column \(Q\) such that
\[
\begin{gathered}
w^D Q\text{ is analytic},\qquad
\|Q\|_\infty\le C_{\delta,m},\\
|1-FQ|\le\theta<1\quad \nu\text{-almost everywhere},
\end{gathered}
\]
together with a product Hardy solution \(P\) for which
\[
\sup_{j\ge1}
\frac{\|P_{<jD}\|_{L^2(\nu)}}{\sqrt j}
\le C_{\delta,m}.
\]

The series (12) would then prove (1) for all restricted measures.

After that, the second endpoint problem is still to obtain
\[
S_z<1,
\]
or equivalently a finite-budget conditional-variation estimate strictly below \(1/2\), precisely as stated in [§19, lines 813–846](<../../output/pdf/conditional-variance-and-the-half-radius-threshold.tex#L813>).

**My conclusion is that the moving-fiber estimates provide a partial advance on the requested lemma. The unrestricted approximation lemma and the strict endpoint remain unresolved.**
