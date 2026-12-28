# R576. A moving Schur bound despite divergence of the derivative trace

28 December 2026. Endpoint. Working proof. R575 shows a loss on replacing a moving disk contraction by all coefficient directions and summing. Here is a uniform estimate with the moving contraction retained on the widely separated examples, with a check on the actual finite-root matrices.

## 1. Single-step estimate from the reflection recurrence

Use the notation of R575, allowing also a law on infinitely many angular points, with decomposition by orthonormal polynomials on the analytic angular closure. In the infinite case \(B\) is an isometric multiplier on the disk with the infinite wandering space. It is given by the same matrix: multiplication by \(w\) on the analytic closure is an isometry commuting with \(z\), and its coefficients on the wandering basis give the displayed matrix in R575. In particular \(\|B(t)\|\le1\) in the disk.

Suppose the nonzero reflection indices in R467 (FAD4) are \(L_1<\cdots<L_k\) with \(L_i\ge2L_{i-1}\), taking \(L_0=0\), and \(\alpha_{L_i}=a_i\). For now take a finite list with \(|a_i|<1\) and subsequent zeros. Define \(b_i=\int |p_{L_i-1}|\,d\beta\). Then
\[
                    \mathcal M(B,e)\le C\sum_i |a_i|^2 b_i^2.    \tag{MS1}
\]
For \(h\) a disk algebra contraction, the \(l\)-th coordinate of \(h(B(t))e\) is
\[
                 t^{-l}\int h(t\lambda)\overline{p_l(\lambda)}
                                             \,d\beta(\lambda).
\]
Indeed this holds on powers by R575, with removable singularity at zero. The maximum principle and the boundary values give a uniform bound \(\int|p_l|\,d\beta\). This estimate uses the Schur norm. By (FAD4) the derivative comes only from columns \(L_i-1\), with upper part \(a_i p_{L_i-1}^*=a_i p_{L_{i-1}}^*\) in orthonormal coordinates before insertion of the powers. Its derivative vector has norm at most
\[
               |a_i|L_i\, |t|^{L_i-L_{i-1}-1}.
\]
The subdiagonal is constant. Sum these bounds against \(b_i\). The integrated cross coefficient for \(i,j\), after removing \(|a_i a_j|b_i b_j\), is
\[
 \frac{4L_iL_j}{(L_i-L_{i-1}+L_j-L_{j-1})^2}
                    \le16\,2^{-|i-j|}.
\]
The formula follows by radial integration with \(\ell\), also for exponent zero. The summable row bound gives (MS1).

## 2. A spacing rule with uniform constant

For the prefix through \(L_{i-1}=d\) let \(D_{i-1}=\int |1/p_d^*|dm_1\), \(D_0=1\), with Haar probability on the angular circle. Choose \(L_i\) sufficiently large after this prefix and \(a_i\), so that
\[
        |b_i-D_{i-1}|\le 2^{-i},\qquad
        |D_i-\chi(a_i)D_{i-1}|\le 2^{-i},\qquad
 \chi(a)=\int\frac{\sqrt{1-|a|^2}}{|1-\bar a u|}\,dm_1(u).       \tag{MS2}
\]
The first inequality is required for **all** future extensions. It holds because \(|p_{L_i-1}|=|p_d|\) on the circle, and every extension agrees in moments through \(L_i-1\) with the prefix zero-tail law \(|p_d^*|^{-2}dm_1\). Approximate \(|p_d|\) uniformly by trigonometric polynomials. For the second use the exact update
\[
  D_i=\int\frac{1}{|p_d^*|}
    \frac{\sqrt{1-|a_i|^2}}
         {|1-\bar a_i\,\lambda^{L_i-d}p_d/p_d^*|}\,dm_1.
\]
The second factor has angular average \(\chi(a_i)\) in its rotating argument. For fixed \(a_i\) its uniform trigonometric approximation and ordinary Fourier coefficient decay give the limit in (MS2). These arguments give a finite threshold, and the rule permits *any larger* next index. Each \(D_i\le1\) by Cauchy–Schwarz and the zero-tail law.

The factor \(\chi(a)\) is the integral of the square root of the Poisson density \(P_a\). From its first moment and Cauchy–Schwarz,
\[
 |a|\le\int|P_a-1|\le
    \|\sqrt{P_a}-1\|_2\|\sqrt{P_a}+1\|_2
                 \le 2\sqrt{2(1-\chi(a))}.
\]
Therefore \(|a_i|^2 D_{i-1}\le8(D_{i-1}-D_i+2^{-i})\). It follows that
\[
          \sum_i |a_i|^2 b_i^2\le C,\qquad
                          \mathcal M(B,e)\le C.                 \tag{MS3}
\]
All final constants are absolute. The spacing may be much larger than doubling, and depends on the actual prefix and next parameter. The same result holds for infinite lists obeying the rule. Each bound for the prefix columns holds in the final law, the derivative series is locally absolutely summable by the radial powers, and the scalar majorant in §1 has bounded integrated square by increasing finite sums.

## 3. Finite roots with cyclic \(B(0)\)

For every integer \(k\) there exist \(n\) and strictly positive weights on all \(n\)-th roots of unity such that
\[
                  \mathcal M(B,e)\le C,\qquad
                  \mathcal S(B,e)\ge k/10 .                       \tag{MS4}
\]
In particular the power and cyclicity conditions are those in R575. The following order of construction matters.

Choose the first \(k\) nonzero reflections as in R575 §3 with modulus \(1/2\). Impose (MS2) as well, which allows increasing each new index after the old choices. After the final finite group in (DT3) insert zeros out to \(q-1\) for a sufficiently large \(q\), and take a last reflection of modulus 1 at \(q\). This is a law on \(q\) distinct angular points: extend the isometry of polynomial multiplication in degrees through \(q-2\) to a unitary on degrees through \(q-1\), using the final phase, as in R467 after (FAD5). The vector 1 is cyclic by the powers, giving \(q\) simple eigenvalues and positive masses. All prescribed finite moments through \(q-1\) are unchanged. The finite version of (FAD4) ends with \(\lambda p_{q-1}=\alpha_q p_{q-1}^*\). Thus (MS1) still applies including the last reflection, for which \(q\ge2L_k\) and \(b_{k+1}\le1\) suffice. The earlier first-norm estimates in (MS2) hold for every extension. The retained trace sum is at least \(k/8\).

Approximate just these \(q\) distinct points by distinct \(n\)-th roots as \(n\to\infty\), retaining their masses. In the \(q\)-dimensional model all polynomial coefficients of \(B\) converge by continuity of Gram–Schmidt at positive definite Gram matrices. At each interior \(t\), \(B(t)\) has spectral radius \(|t|\), since for \(t\ne0\) it is similar to \(t U\) by the diagonal powers in R575 and at zero it is nilpotent. Hence \(h(B(t))\) depends continuously on the matrix **uniformly for the disk Schur ball** by integrating the resolvent on a circle of radius strictly between \(|t|\) and 1. The integrands in \(\mathcal M\) are dominated by a fixed constant times \(\ell(t)\) at fixed \(q\), since the degrees and the entry bounds are fixed. This proves convergence of \(\mathcal M\) by dominated convergence. The supremum is measurable by polynomial approximation from a countable dense set in the disk algebra unit ball. The retained trace terms converge as well. Fix \(n>q\) sufficiently large.

Now add positive mass on all the missing \(n\)-th roots, letting the total added mass tend to zero and rescaling the old masses. Pass to a subsequential limit of the \(n\)-by-\(n\) unitary Hessenberg matrices. The top left \(q\)-by-\(q\) corner converges to the preceding unitary by continuity of the orthonormal polynomials through \(q-1\). Thus the limit is block diagonal by unitarity, and the same is true of the corresponding \(B\)'s coefficientwise. The first block contains \(e\). The relation \(B(t)^n=t^n I\) persists everywhere in this last limit, so the same resolvent argument and dominated convergence, now at fixed \(n\), give the previous moving estimate with arbitrarily small slack. Retaining the finite trace lower bound with slack gives (MS4).

Merely taking positive samples of an infinite zero-tail density at all roots, as suffices for the trace **lower** bound in R575, gives no such automatic convergence of the moving supremum. It controls fixed initial coefficients. The degrees near the last return are not fixed in that limit. The two-stage finite construction above avoids needing any estimate for such uncontrolled columns.

## 4. Scope

This exhibits a genuine distinction between the two tests; it does not prove the general moving estimate. The proof uses only the derivative of \(B\) itself, not the derivative of every \(F(t,B(t))\) or an analytic lift of the pointwise inverses. The next test is to retain the cancellation in the derivative of a scalar function of \(B\), first on the same widely separated laws. Bounds depending on the degree of the scalar function are not sufficient for the corona application.
