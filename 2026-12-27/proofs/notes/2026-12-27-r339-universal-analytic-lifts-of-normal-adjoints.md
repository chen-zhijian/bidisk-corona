# R339. Universal analytic lifts of normal adjoints modulo the parent ideal

27 December 2026, endpoint. Working proof. The hypothesis here is normality for **all regular laws**. We show that the adjoint is represented by a single analytic class modulo the closed parent ideal. For every fixed tolerance the representative may be chosen nearly contractive and simultaneously close to the complex conjugate of a representative of the original class on the whole closed bidisk. A vector form allows unbounded length under a factorization hypothesis, in particular for arbitrary disk columns on the parameters of [R337](2026-12-27-r337-normality-for-all-disk-substitutions.md) and [R338](2026-12-27-r338-diagonal-substitutions-and-normality-of-words.md).

## 1. Quotient and all-law action

Let \(A=A(\mathbb D^2)\) and fix a sequence of parents \(F_j\in A^{1\times m}\) with \(\delta\le |F_j|\le1\) on the closed bidisk. Use the norm quotient
\[
      \mathcal Q=\ell^\infty(A)/
                \overline{F\ell^\infty(A^m)} .
\]
Also use \(\mathcal Q_d\) for the quotient of bounded algebra columns of lengths \(d_j\) in Euclidean norm by the closure of their products by the row \(F_j\) using bounded \(m\times d_j\) arrays in Hilbert–Schmidt norm. Write \([p]\) for a class. Finite changes have zero class by individual algebra inversion, from the maximal ideal test on the closed bidisk. In particular if the class of 1 vanishes then a uniform inverse exists for the whole sequence by taking residual below one and correcting it. All assertions allow the zero quotient.

Use regular torus probabilities \(\mu\), with density bounded above and below by positive constants allowed to depend on the individual test. The space is \(\mathcal H_\mu=\overline A^{L^2(\mu)}\), \(T_p=M_p^*\). On any subsequence with any free ultrafilter use \(K=\ker(T_F)_{\mathcal U}\) and the analogous space \(K(d)\) with auxiliary dimension \(d_j\), as in R337. The action \(\pi(p)=T_p|_K\) is conjugate-linear. Write \(\pi_c(p):K\to K(d)\) for the column of component adjoints and \(\pi_r(p):K(d)\to K\) for the row of those adjoints. Both are bounded by the original Euclidean supremum by compression. For varying lengths these are operators of the arrays **before** ultraproduct passage. They vanish for zero classes, by the Hilbert–Schmidt bound and adjoint commutation. We have
\[
                    \|[p]\|_{\mathcal Q_d}
                         =\sup_{\rm tests}\|\pi_r(p)\|.          \tag{UAL1}
\]
The tests range over all the above subsequences, ultrafilters and regular laws.

For the lower bound let the left side exceed \(a>0\). There are increasing indices with
\(\inf_{\|G\|_\infty\le n}\|p-FG\|_\infty>a\), where the budgets \(n\) tend to infinity. Indeed the quotient norm is the infimum over finite budgets of the supremum of the individual distances, by choosing within arbitrary slack at each index. Each finite prefix eventually has zero distance. Separate the individual convex set by a vector-valued measure \(D\) of total variation at most one, paired bilinearly, giving
\[
      \Re\int p^{\mathsf T}dD>a,\qquad
             \left\|G\mapsto\int (FG)^{\mathsf T}dD\right\|
                                  \le \|p\|_\infty/n ,
\]
with the evident column convention for \(FG\). First make \(D\) a bounded density by a sufficiently close positive product Fejér convolution, keeping an arbitrarily small loss on the first inequality and at most \(1/n\) on the second. For the latter commute the convolution past \(F\) using its individual uniform continuity; the test array is only bounded, and its convolution has no larger supremum. Extend the second functional by Hahn–Banach to a matrix measure of variation \(O(1/n)\). It too can be represented with a bounded density at additional cost \(1/n\): convolve this extension and add the original functional's bounded density minus its own convolution, which tends to zero in first norm. This preserves all algebra moments exactly. Denote this extension by \(E\).

Use the probability proportional to \(|D|+|E|+n^{-1}m_2\). If \(x=P_{\mathcal H_\mu^d}\overline{dD/d\mu}\), then \(\|x\|\le1+o(1)\) and \(\|T_F x\|=o(1)\) by the representation with \(E\) and Cauchy–Schwarz. More explicitly, \(\int|dE/d\mu|^2d\mu\le(1+O(1/n))\|E\|_{\rm TV}\). Pairing \(x\) with \(p\) gives a lower bound \(a\) in the limit for the norm of \(\pi_r(p)\). This proves (UAL1). The row orientation is essential in this argument. We have not used equality with the column norm in general.

## 2. Scalar adjoint lifting

Let \(\|p\|_\infty\le1\) be scalar. Suppose \(\pi(p)\) is normal in all the tests of §1. Then there is a unique class \([q]\in\mathcal Q\) with
\[
                 \pi(q)=\pi(p)^*\quad\text{in every test},
                   \qquad \|[q]\|=\|[p]\| .                     \tag{UAL2}
\]
Conversely existence implies normality by commutativity. First prove that for each \(\eta>0\) some \(\kappa>0\) works at every sufficiently late index for the following statement. There is a scalar disk-pair algebra contraction \(q\) such that for **all** regular \(\mu\), unit-ball \(x,y\in\mathcal H_\mu\) with both adjoint parent norms at most \(\kappa\),
\[
        |\langle T_q x,y\rangle-\langle x,T_p y\rangle|
                                                     \le\eta .  \tag{UAL3}
\]
In this note the inner product is conjugate-linear in the first variable. Using both singular inputs avoids any quantitative convergence requirement for the projections onto the ultraproduct kernels.

First allow \(q\) in the unit ball of \(H^\infty(\mathbb D^2)\). Its boundary ball is weak-star compact in \(L^\infty(m_2)\): it is the bounded ball with vanishing Fourier coefficients outside the nonnegative quadrant, by Poisson extension. All tests in (UAL3) are continuous there. If the assertion fails at some fixed tolerance, choose a subsequence of violations with \(\kappa\to0\). On each take a finite witnessing list by compactness. Separation of its image from the polydisk of the specified errors in the finite-dimensional output gives regular laws \(\mu_i\) and weighted inputs with
\[
 \sum_i\|x_i\|^2,\ \sum_i\|y_i\|^2\le1,\qquad
 \sum_i\|T_F x_i\|^2,\ \sum_i\|T_F y_i\|^2\le\kappa^2,
\]
\[
 \Re\sum_i\langle x_i,T_p y_i\rangle
      \ \ge\ \eta+\|\Lambda\|_{A^*},\qquad
      \Lambda(f)=\sum_i\langle x_i,f y_i\rangle .                \tag{UAL4}
\]
Indeed normalize the separating coefficients to absolute sum one and split their magnitudes by square roots, absorbing phases in the inputs. The analytic ball contains the algebra ball and \(\langle T_q x_i,y_i\rangle=\langle x_i,qy_i\rangle\). Approximate the two finite arrays by algebra polynomials to total second norm error tending to zero. This changes all bounds by \(o(1)\), including the dual norm by Cauchy–Schwarz, and gives bounded densities in what follows.

Fix \(\epsilon>0\). Represent \(\Lambda\) by a bounded complex density \(L\) of variation at most \(b+o(1)\), \(b=\|\Lambda\|_{A^*}\le1+o(1)\), using the extension and exact convolution correction of §1. Choose
\[
 \nu=\frac{|L|+\epsilon\sum_i |y_i|^2\mu_i+\epsilon m_2}{Z},
       \qquad Z\le b+2\epsilon+o(1),\qquad
 J:\mathcal H_\nu\longrightarrow\bigoplus_i\mathcal H_{\mu_i},
                       \quad J f=(y_i f)_i .
\]
This is a regular probability. The map has norm at most \((Z/\epsilon)^{1/2}\) and intertwines multiplication by all algebra functions, by density. Its adjoint maps the singular space of the sum into the singular space for \(\nu\), commuting with the adjoint actions there. The action of \(p\) on the sum is normal: use R337 §8 with each copy carrying its own regular law. The single-copy inequalities there hold uniformly over the laws by diagonal choice, since a violation would itself be an allowed sequence. Thus by normal intertwining \(J^*\) also intertwines the two restricted **stars**. Here \(J^*\) means the full Hilbert adjoint restricted on the input to singular vectors, not the adjoint of a restriction of \(J\). The vector \(1\) need not be singular.

With \(x=(x_i), y=(y_i)=J1\), pass to the ultraproduct. Distinguish the sum and the new law by subscripts. Then
\[
 \begin{split}
 \lim_{\mathcal U}\sum_i\langle x_i,T_p y_i\rangle
    &=\langle \pi_{\rm sum}(p)^*x,J1\rangle\\
    &=\langle \pi_\nu(p)^*J^* x,1\rangle,\qquad
 \|J^*x\|\le\lim_{\mathcal U}\sqrt{Z\|L\|_{\rm TV}}.             \tag{UAL5}
 \end{split}
\]
Indeed \(J^*x\) represents \(\Lambda\) in second norm and
\(\int|dL/d\nu|^2d\nu\le Z\|L\|_{\rm TV}\). The modulus in (UAL5) is at most \(\sqrt{b_*(b_*+2\epsilon)}\) for \(b_*=\lim_{\mathcal U}b\). Letting \(\epsilon\downarrow0\) contradicts (UAL4). The norm cost of \(J\) is allowed to grow only **after** passage to the test limit.

To return to the algebra use the holomorphic result at tolerance \(\eta/2\) and a threshold \(2\kappa>0\). At each late index rotate both torus coordinates by small constant angles. Transporting the law and both inputs by the rotation preserves regularity and the analytic subspaces, and the changes in the adjoint parent and \(p\) bounds cost at most the respective uniform moduli of continuity. Thus every rotation of \(q\) sufficiently close to the identity satisfies (UAL3) at threshold \(\kappa\) and tolerance \(3\eta/4\), uniformly over the laws. Average against a product Fejér kernel with mass outside those angles less than \(\eta/8\). The result is an algebra polynomial contraction with the required bound, since the discrepancy elsewhere is at most two. The degree may depend on the index.

Choose these algebra representatives for each fixed tolerance and pass to the tests. On singular inputs of limiting norms at most one, first truncate the norms to one if necessary. Equation (UAL3) yields \(\|\pi(q)-\pi(p)^*\|\le\eta\) in **every** test. The resulting classes as \(\eta\downarrow0\) are Cauchy by (UAL1). Completeness proves (UAL2). We need no assertion of an exact norm-minimizing representative, and no diagonal choice shrinking the parent threshold faster than some particular singular sequence.

## 3. Varying scalar families and vector columns

Assume now that the scalar contractions \(p_i\) range in a nonempty family at each index such that every moving selection has the normality of §2. The conclusion (UAL3) is uniform over these choices by the same subsequence proof. On each finite list from this family choose \(q_i\) separately at the same tolerance and threshold. Then on the indexed singular space with a common law at each test
\[
  \|\operatorname{diag}(\pi(q_i))-
              \operatorname{diag}(\pi(p_i))^*\|\le\eta .         \tag{UAL6}
\]
The notation denotes the indexed actions. Indeed on singular inputs \(x,y\) in the sum, discard each component with either relative parent error above the fixed threshold. Each bad set has negligible squared mass for its own input, so the omitted bilinear terms cost \(o(1)\). Apply (UAL3) to the retained normalized pairs, weight by \(\|x_i\|\|y_i\|\), and use Cauchy–Schwarz.

Let \(a\) be an algebra column with moving length \(d\), of supremum Euclidean norm at most one, represented to uniform error tending to zero by
\[
      a=V\operatorname{diag}(p_i)b+o(1),\qquad
                          \|V\|\,|b|\le M                         \tag{UAL7}
\]
with constant numerical arrays at each test, and a family as above. There is a unique \([a^\sharp]\in\mathcal Q_d\) with
\[
    \pi_r(a^\sharp)=\pi_c(a)^*,\qquad
    \pi_c(a^\sharp)=\pi_r(a)^*,\qquad
                  \|[a^\sharp]\|\le1 .                          \tag{UAL8}
\]
Indeed use the column \(\bar V\operatorname{diag}(q_i)\bar b\). On singular arrays constant numerical contractions and their adjoints preserve singularity exactly in the limit and have the ordinary matrix adjoints there. The two transposed actions therefore approximate the requested adjoints within \(M\eta\) by (UAL6). Explicitly \(\pi_c(a)=\bar V\operatorname{diag}(\pi(p_i))\bar b\), and the candidate row is \(b^{\mathsf T}\operatorname{diag}(\pi(q_i))V^{\mathsf T}\). Rescale the two outer arrays to be separately bounded. Take a Cauchy limit by (UAL1) for the row. The column action is continuous for that quotient norm, proving both assertions. The final norm is at most one by the row equality in (UAL8), regardless of \(M\).

An application is \(a=h(p)\) for any disk algebra Schur column \(h\), whenever every moving disk substitution of \(p\) acts normally in all tests. Indeed [R335 (UIB2)](2026-12-27-r335-uniform-interpolating-products-for-disk-observations.md) gives (UAL7) with absolute \(M\) and \(p_i=B_i(p)\). R337 supplies the hypothesis from the moving normalizations alone. The scalar case of (UAL8) also holds for any normal action in §2 by using a single term. The proof does not require a dimension-independent analogue of (UAL7) for arbitrary matrices.

## 4. Nearly conjugate representatives on the closed bidisk

Assume (UAL8), allowing any \(a\) for which those adjoint identities hold and both row and column actions are contractive. For every \(\epsilon>0\) we have representatives \(P,Q\) of \([a],[a^\sharp]\) with
\[
             \|P\|_\infty,\|Q\|_\infty\le1+\epsilon,\qquad
                       \|P-\bar Q\|_\infty\le\epsilon             \tag{UAL9}
\]
on the full closed bidisk at every index. In particular a selfadjoint scalar action in the quotient of norm at most one has representatives with imaginary part uniformly arbitrarily small.

Use the scalar product class \(D=[a^{\mathsf T}a^\sharp]\). It satisfies
\[
    \pi(D)=\pi_r(a)\pi_r(a)^*=\pi_c(a)^*\pi_c(a)
\]
by commutativity of the pointwise scalar products and the two identities. Thus it is a positive contraction in every test. By uniform real polynomial approximation to \(\sqrt{1-t}\) on \([0,1]\) and (UAL1), the quotient contains \(d_0\) acting as the corresponding positive square root in every test. Append this same entry to both columns. The extended classes have row norms at most one and product class 1 by (UAL1), since the row times its adjoint adds \(I-\pi(D)\). The product of classes is well-defined by the uniform Hilbert norm bounds and the definition of the closed subspaces being factored out.

Choose representatives \(A_0,B_0\) of the extended classes with norm at most \(1+\tau\), and put
\[
       U=A_0^{\mathsf T}B_0/(1+\tau)^2,\qquad
       c=(1+\tau)^{-2},\qquad [U]=c[1].
\]
Then \(\|U\|_\infty\le1\), and pointwise
\[
     |A_0-\bar B_0|^2\le 2(1+\tau)^2(1-\Re U).
\]
For small \(\alpha,\sigma>0\) use the holomorphic function
\[
                H(t)=\left(\frac{\sigma}{1+\sigma-t}\right)^\alpha
\]
on the closed disk with the positive branch at 1. It is contractive, has argument of modulus at most \(\pi\alpha/2\), equals one at 1, and is bounded by \((\sigma/\lambda)^\alpha\) on \(1-\Re t\ge\lambda\). Multiply both columns by \(H(U)/H(c)\). This leaves the classes unchanged by polynomial approximation. The extended columns now have norm at most \((1+\tau)/H(c)\), and the norm of their difference after conjugating the second is at most
\[
       \frac{1+\tau}{H(c)}
       \left(\sqrt{2\lambda}+2(\sigma/\lambda)^\alpha+\pi\alpha\right).
\]
Choose \(\lambda,\alpha\) small, then \(\sigma\) small, then \(\tau\) so small that \(H(c)\) is sufficiently close to one. Remove the appended entry. This proves (UAL9); for a selfadjoint scalar, average the two representatives.

A consequence on the **original** physical spaces is
\[
     \|\pi_c(a)x-Q\otimes x\|_{L^2(\mu)_{\mathcal U}}
                        \le\epsilon\|x\|,\qquad x\in K,          \tag{UAL10}
\]
with the output interpreted in the ambient ultraproduct of physical spaces. Indeed \(\pi_c(a)=\pi_c(P)\) and the latter is the compression of multiplication by \(\bar P\), whereas multiplication by \(Q\) already preserves the analytic space. The choices in (UAL9) were made before the law. For scalar contractions universal normality therefore implies physical multiplication up to arbitrary error with the adjoint class. It does not identify \(Q\) with the boundary conjugate of the originally prescribed \(a\).

## 5. Limits and next test

Even when this applies to a finite family, the quotient can see only special values of the family. Each entry of the parent has zero class. Its near-conjugate representatives may be identically zero even though the original row has a pointwise gap. No inference from normality alone to preservation of this gap is justified. The proof gives Hilbert-norm control for (UAL9), without an absolute-sum estimate on a moving partition. A next question is whether to construct nonnegative weights by squaring analytic components whose squared moduli add to one on the singular tests, and whether the resulting disk observations can be chosen uniformly before a varying analytic row. The unrestricted approximation and strict endpoint remain open.
