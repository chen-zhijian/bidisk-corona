# R373. Factoring every target through prescribed linear constraints modulo the parent

27 December 2026, endpoint. Working proof. We give an exact algebra identity at logarithmic power cost. Two features are that the constraints need not define ideals, and that the number of components of the target does not enter the bounds. The main input is the singular count in [R367 §2](2026-12-27-r367-large-nearly-real-subspaces-of-every-norming-law.md). We use a **complex vector measure** and different penalties in the two inputs of its bilinear form. This also removes the relative first-norm hypothesis for a scalar conclusion of [R369](2026-12-27-r369-bounded-columns-and-nearly-disjoint-witnesses-on-the-same-law.md).

## 1. Exact statements

Let \(A=A(\mathbb D^2)\). Fix \(m,\delta\), and consider algebra parents \(F\) of length \(m\) satisfying \(\delta\le |F|\le1\) everywhere on the closed bidisk. Use Euclidean norms including for flattened arrays, so that matrices use Hilbert–Schmidt length unless explicitly indicated otherwise. Fix one of the following choices of \(\gamma,L\).

* Unconditionally take any exponent \(\gamma\) of [R359 (LRC1)](2026-12-27-r359-a-localized-rank-estimate-at-the-reciprocal-power-transfer-exponent.md) and a sufficiently large \(L\) depending only on the fixed data. There are such exponents below one.
* Under \(S_z(m,\delta)\le1\) take **any** \(\gamma>0\) and **any** \(L>1\).

Given any positive integers \(d,n\), take complex linear subspaces \(Y\subset A,\ Z\subset A^d\) each of complex codimension at most \(n\), any two probabilities \(\pi_1,\pi_2\) on the closed bidisk, and any target \(p\in A^d\) of uniform norm at most one. The subspaces may be specified just on polynomials, using polynomial codimension. Then for a finite length \(l\) there are polynomials \(u_j\in Y,\ v_j\in Z,\ 1\le j\le l\), and an algebra array \(G\) of size \(m\times d\), with
\[
 \begin{split}
      p&=FG+\sum_j u_j v_j,\qquad
       \|G\|_\infty\le C [1+\log(1+n)]^\gamma,\\
    \sup_x\sum_j |u_j(x)|^2&\le L,\qquad
    \sup_x\sum_j |v_j(x)|^2\le L,\\
    \left\|\sum_j a_j u_j\right\|_{2,\pi_1}^2
           &\le n^{-1}|a|^2,\qquad
    \left\|\sum_j a_j v_j\right\|_{2,\pi_2}^2
           \le n^{-1}|a|^2\quad(a\in\mathbb C^l).
 \end{split}                                                       \tag{FLP1}
\]
We identify rows and columns by transpose, without conjugating entries. The cost constant depends on the fixed data only, in particular **not** on \(d\), the subspaces, the probabilities or the target. The length \(l\) is unrestricted. When \(d=1,\ Z=Y,\ \pi_2=\pi_1\), one may require **\(v_j=u_j\)**. For example
\[
             1=FG+B^{\mathsf T}B,\qquad B=(u_j)_j,\qquad
   \|B\|_\infty^2\le L,\qquad
            \left\|\int BB^*d\pi_1\right\|_{\rm op}\le1/n .      \tag{FLP2}
\]
Thus both factors of each product can be made to satisfy all the linear conditions exactly, including conditions on derivatives or prescribed moments. They may depend on the parent and target.

## 2. A dual construction with two penalties

Choose \(0<b<1\) for which the comparison in R367 §2 holds and \(bL>1\). In the unconditional case fix a permitted \(b\) first, then require \(L>1/b\). The comparison used is the following. On a separable Hilbert space with commuting contractions \(S_i\), write \(N_i=S_i^*,\ R=F(S_1,S_2)\). For an operator \(H\) into that space with
\(N_i HH^* N_i^*\le HH^*\), \(\|R^*H\|\le\lambda\), and a nonzero singular count at \(t\), we have
\[
          n_H(bt)\ge C_0^{-1}\exp(c_0(t/\lambda)^{1/\gamma}).
                                                                    \tag{FLP3}
\]
Here \(0<t\le1,\ \lambda>0\). We only use it when \(t\) is bounded below. It allows an arbitrary Hilbert space in the domain, and follows from the positive weight in R367 even if \(\|H\|\) is large. Alternatively scale \(H,t,\lambda\) by a common factor at most one to make \(H\) contractive. Its application to a coordinate multiplier with \(d\) copies uses \(R=M_F\) on the copies, so \(R^*\) acts separately on all of them.

Fix small constants \(\alpha,\sigma,\kappa>0\), and a number \(L_1<L\) with
\[
             L_1\,\frac{b(1-\sigma)}{(1+3\alpha)(1+\sigma)}
                  >1,\qquad \frac{L_1}{1-\kappa}<L .             \tag{FLP4}
\]
These choices do not depend on \(n,d\). Let \(D\) be any complex \(d\)-vector measure of total variation one on the closed bidisk. Write
\[
      s=\Re\int p^{\mathsf T}dD,\qquad
      \lambda_D=\sup_{\|G\|_\infty\le1}
                      \left|\int (FG)^{\mathsf T} dD\right|.
\]
In this section suppose \(s\ge\kappa\) and \(\lambda_D\le\lambda_*\), where \(\lambda_*>0\) will be fixed below. By Hahn–Banach there is an \(m\times d\) matrix measure \(E\), of variation \(\lambda_D\) in the Euclidean length, representing this last functional on algebra arrays.

Take arbitrary additional probabilities \(\rho_1,\rho_2\) on the closed bidisk. For \(i=1,2\) put
\[
 \mu_i=\rho_i+\alpha\pi_i+\alpha|D|+\alpha |E|/\lambda_*,
 \qquad X_i=\overline A^{L^2(\mu_i)} .
\]
Each has mass at most \(1+3\alpha\). Define \(H:\overline{X_1}\to X_2^d\) by
\[
       \langle v,H\bar u\rangle_{\mu_2}=\int u\,v^{\mathsf T}dD .
\]
The inner product is first argument linear. The form has norm at most \(1/\alpha\) by Cauchy–Schwarz. The map intertwines multiplication by the conjugate coordinates on the domain into the coordinate adjoints on the range, giving the inequalities on \(HH^*\). Moreover,
\[
   \left|\int u(FG)^{\mathsf T} dD\right|
        \le\int |u||G|d|E|
        \le(\lambda_*/\alpha)\|u\|_{2,\mu_1}\|G\|_{2,\mu_2}.
\]
First use algebra inputs to substitute \(uG\), then use density. In particular \(\|R^*H\|\le\lambda_*/\alpha\). Testing on \(u=1,v=p\) detects a singular value at or above \(t=s/(1+3\alpha)\), in the spectral count sense. Indeed a unit vector attaining at least \(t\) in norm precludes a zero spectral projection on \([t,\infty)\).

Let \(k=\lceil C_1 n\rceil\) with \(C_1\) sufficiently large as specified below. For
\[
                    \lambda_*=\frac{c_1}{[1+\log(1+n)]^\gamma}
\]
choose \(c_1>0\) sufficiently small that (FLP3) at \(\lambda_*/\alpha\) gives count at least \(k+4n\) for all \(n\ge1\). This is possible since \(t\ge\kappa/(1+3\alpha)\). The subspace on the input side has an isometric map to the output side via the polar part of \(H\). Take \(k+4n\) orthonormal inputs \(\bar u_j\) there and corresponding orthonormal outputs \(v_j\). Then for each pair
\[
              \Re\int u_j v_j^{\mathsf T}dD\ge bt .
\]
The same statement holds for any simultaneous real unit combination of the two lists, since it is the quadratic form of \((H^*H)^{1/2}\) on the combined input.

Approximate both finite lists by polynomials in the indicated Hilbert norms with sum of squared errors arbitrarily small. This controls the synthesis errors in operator norm, including on complex combinations. The form changes by arbitrarily little on all real unit combinations, by its norm bound. Impose the linear equations for membership of the **polynomial combinations** in \(Y,Z\) on the common real coefficients. They cost at most \(4n\) real dimensions. Choose \(k\) orthonormal real coefficient vectors satisfying them. Thus no continuity of the defining functionals was needed. Denote the two resulting polynomial lists after division by \(\sqrt{k}\) by \(U=(U_j)\), \(V=(V_j)\). With sufficiently small approximation errors they satisfy
\[
 \begin{split}
   \Re\int\left(\sum_j U_j V_j\right)^{\mathsf T}dD
                      &\ge (1-\sigma)b t,\\
   \int|U|^2d\rho_1,\ \int|V|^2d\rho_2
                      &\le 1+\sigma/2,\\
   \left\|\sum a_j U_j\right\|_{2,\pi_1}^2,\quad
   \left\|\sum a_j V_j\right\|_{2,\pi_2}^2
                      &\le \frac{2}{\alpha k}|a|^2 .
 \end{split}                                                       \tag{FLP5}
\]
For the second line use the sum of the squared Hilbert lengths after normalization. For the last line use the original orthonormal lists and \(\mu_i\ge\alpha\pi_i\).

For the square version take equal additional laws \(\rho_1=\rho_2\) and the same \(Y,\pi\) on both sides. The form is symmetric even for complex \(D\). On the high subspace take real orthonormal vectors fixed by the conjugation in R367 §3, so that \(u_j=v_j\) and the real unit combinations satisfy the same bound. Indeed \(T u=H\bar u\) is symmetric antilinear, \(T^2\) is positive self-adjoint and on that subspace \((T^2)^{-1/2}T\) is an antiunitary involution. Its fixed space spans the subspace over the complex numbers and gives the lower quadratic form bound. Approximate using identical lists.

## 3. Uniform control and separation

Fix \(D\) as in §2. Consider all polynomial lists satisfying the subspace conditions and the first and last lines of (FLP5). Form the pairs of continuous functions \((|U|^2,|V|^2)\). Their set is convex by stacking lists with square roots of convex weights. In particular the synthesis bound survives by the triangle inequality and Cauchy–Schwarz over blocks. The pair set meets the open set of pairs strictly below \(1+\sigma\) everywhere. Otherwise separation from this downward closed open set gives positive measures on the two copies with total mass one. Normalize each nonzero measure to be \(\rho_i\), choosing any probability if its mass vanishes. The middle line of (FLP5) contradicts separation. For the square version use just one copy.

Multiply both lists by \(\sqrt{L_1/(1+\sigma)}\). We have proved that for each such \(D\) there is a product sum \(P=\sum u_j v_j\) satisfying
\[
       \Re\int P^{\mathsf T}dD\ \ge\ s,\qquad
       |u|^2,|v|^2\le L_1,\qquad
       \text{squared synthesis norms}\le (1-\kappa)/n .          \tag{FLP6}
\]
Here we used (FLP4) and fixed \(C_1\) large enough for \(2L_1/(\alpha C_1)\le1-\kappa\). These choices precede that of \(c_1\). The class of product sums with the last two bounds is again convex by stacking and contains zero.

Let \(\mathcal S\) be the sums \(FG+P\) with \(\|G\|_\infty\le1/\lambda_*\) and these bounds on \(P\), including all polynomial conditions. This convex set meets the open uniform ball of radius \(\kappa\) about \(p\). Otherwise separation in the continuous vector functions gives a variation-one \(D\) with
\[
            s\ge\kappa+\lambda_D/\lambda_*+
                             \sup_P\Re\int P^{\mathsf T}dD .
\]
Since \(s\le1\), this is within the range of §2 and contradicts (FLP6). This gives an approximation with error strictly below \(\kappa\), uniformly for every unit target with the **same** constraints, norms and probabilities.

Apply this conclusion to each successive residual divided by \(\kappa^j\), starting with \(j=0\). Multiply the two polynomial lists of step \(j\) by \(\kappa^{j/2}\) each, and its array by \(\kappa^j\). Stacking any finite initial segment gives the bounds in (FLP1) by (FLP4), summing the squared synthesis bounds using Cauchy–Schwarz across the blocks. The array cost is at most \(1/((1-\kappa)\lambda_*)\). Choose the number of steps large enough that the remaining residual times the norm of **one individual algebra inverse** of \(F\) is at most one. Such an inverse exists by the maximal ideal description of the bidisk algebra and the closed gap. Its outer product with the residual corrects the equation exactly at additional cost at most one. This step can depend on the parent without affecting the budget, and changes no polynomial list. This proves (FLP1)–(FLP2).

## 4. Consequences and limitations

For \(S_z\le1\), take \(d=1,p=1\) in the square case. For **all** probabilities \(\nu\) on the closed bidisk at once we have
\[
 \Re\int B^{\mathsf T}B\,d\nu
       \ge1-C[1+\log(1+n)]^\gamma D_F(\nu),\qquad
 D_F(\nu)=\sup_{\|G\|_\infty\le1}\left|\int FG\,d\nu\right| .     \tag{FLP7}
\]
Given fixed tolerance, first take \(L>1\) sufficiently close to one, then \(n=\lfloor\exp(c\lambda^{-1/\gamma})\rfloor\) with small enough \(c>0\). For small \(\lambda>0\), \(B/\sqrt L\) satisfies the near-real conclusion of R369 simultaneously for all \(D_F(\nu)\le\lambda\). Its covariance bound is on **one prescribed probability** \(\pi_1\), which can be any of those laws or a different law. For a fixed list of \(k\) probabilities take their average, at cost \(k/n\) on each. In particular [R371](2026-12-27-r371-common-mass-and-nearly-real-rank-on-arbitrary-laws.md) holds with \(D_F(\nu)\le\lambda\) in place of its relative hypothesis by taking \(\pi_1=\nu\), including its delayed application by the same uniform dual bound. This relaxation does not give relative estimates for normalized tilts.

If \(Y\) is an ideal of codimension at most \(n\), (FLP2) puts the residual in the algebraic square of \(Y\), with explicit control of a square representation. Even for a subspace with no multiplication invariance one can require all factors to vanish against any prescribed \(n\) linear tests. The estimate does not imply that the residual is small in supremum norm. Pointwise it may be close to one along the entire difficult part of the law, while its directions vary. Requiring small covariance for every probability at once would force a small pointwise bound by testing atoms. The finite-codimension argument gives no such assertion. A next test is whether (FLP1) can be iterated with increasing constraints without paying for the full intermediate length, or used to force cancellation through a bounded matrix of extra equations.
