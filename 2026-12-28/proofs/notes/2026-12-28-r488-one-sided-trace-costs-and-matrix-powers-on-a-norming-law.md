# R488. One-sided trace costs and matrix powers on a norming law

28 December 2026, endpoint. We give two ways of detecting the rectangular defect of R486. The first uses the singular values on only one side. The second uses an ergodic average on the actual norming law, with no dimension or singular count in the final condition. The conditions have not been established uniformly for bidisk parents.

## 1. One-sided estimates

For a fixed whole closed bidisk parent \(F\in A^{1\times m}\), \(\delta\le |F|\le1\), let \(M=C_F\) and let \(\sigma\) be any exact norming law. We need only
\[
               M\left|\int FJ\,d\sigma\right|\le\int |J|\,d\sigma
                   \quad(J\in A^m),                                \tag{TC1}
\]
as in R099 (EN1)–(EN2). Use finite analytic matrices \(B:\mathbb C^{n+r}\to\mathbb C^n,\ C:\mathbb C^n\to\mathbb C^{n+r}\), \(r\ge1\), and
\[
 D=I-CB=\sum_l F_l U_l,\quad R=I-BC=\sum_l F_l V_l,\quad
 \|B\|,\|C\|\le b,\quad
 \max\left\{\left(\sum_l\|U_l\|^2\right)^{1/2},
             \left(\sum_l\|V_l\|^2\right)^{1/2}\right\}\le K.
\]
Use operator norms, \(b\ge1\). It suffices that the bounds hold on the support of \(\sigma\). In particular \(B\) can be the rectangular matrix of R486 with \(C=B^T\). Write \(s_j\) for decreasing singular values starting at 1, and \(\|\cdot\|_p\) for Schatten norms.

For any polynomial \(p\) with \(p(1)=1\),
\[
  r M\le K\int(\|p(D)\|_1+\|p(R)\|_1)\,d\sigma .                     \tag{TC2}
\]
Indeed \(\operatorname{tr} D^a-\operatorname{tr} R^a=r\) for every integer \(a\ge0\), by binomial expansion and cyclicity for the positive powers of \(CB,BC\). Apply (TC1) to the lifts obtained by writing \(r=\operatorname{tr}(D p(D))-\operatorname{tr}(R p(R))\). Trace duality gives (TC2). For any fixed integer \(q\ge1\), with \(L=2(1+b^2)\),
\[
 \boxed{\quad
       r M\le K(1+L^q)
          \left(r+\int\min\{\|D\|_q^q,\|R\|_q^q\}\,d\sigma\right) .
       \quad}                                                       \tag{TC3}
\]
Use \(p(u)=u^q\), Schatten Hölder, and
\[
           s_{j+r}(D)\le L s_j(R),\qquad
           s_j(R)\le L s_{j+r}(D) .                                \tag{TC4}
\]
For the first inequality take a subspace of codimension \(j-1\) where \(R\) has norm at most \(t=s_j(R)\). For \(t<1/2\), \(BC=I-R\) implies the lower bound \(1/(2b)\) for \(C\) there. On the image of that subspace, of codimension \(j-1+r\), use \(DC=CR\) to bound \(D\) by \(2b^2t\). For the reverse take codimension \(j-1+r\) with \(D\) small and use \(B\) instead. For either large \(t\) the trivial bound \(1+b^2\) suffices. This proves (TC4) and allows the smaller side to vary with the point. The first \(r\) values cost at most \(r(1+b^2)^q\).

## 2. An ergodic obstruction without a trace norm assumption

Suppose only the representation and bound for \(D\) are given and \(1\) is always an eigenvalue, as holds by the dimension difference. Put \(P_N=N^{-1}\sum_{j=1}^N D^j\). Suppose at almost every point of \(\sigma\) these averages converge to a matrix \(P\), with \(\{\|P_N\|\}\) uniformly integrable for this one parent. Then
\[
       \boxed{\qquad M\le K
             \frac{\int\|P\|_1\,d\sigma}
                  {\int\operatorname{rank}(P)\,d\sigma}
          \le K\ \mathop{\rm ess\,sup}_{\sigma}\|P\| .\qquad}         \tag{TC5}
\]
The convergence implies all eigenvalues have modulus at most one, with no Jordan blocks of size greater than one on the circle. This follows directly by testing on eigenvectors and the next chain vectors, since \(N^{-1}\sum_{j=1}^N j\lambda^{j-1}\) diverges at 1 and does not converge for \(|\lambda|=1,\lambda\ne1\). Hence \(P\) is the projection onto \(\ker(I-D)\) along the other generalized eigenspaces. In particular \(\operatorname{tr}P=\operatorname{rank}P\ge1\). Apply (TC1) to \(\operatorname{tr}(D P_N)\) using the analytic products \(U_l P_N\). For this fixed dimension the hypotheses give convergence of the integrals including trace norms and \(DP=P\). Now divide by the positive trace integral. The projection need not itself be given by an algebra matrix.

In particular a bound \(\sup_{j\ge1}\|D^j\|\le A_0\) just on the norming law gives \(M\le K A_0\). More generally it suffices that this supremum be integrable for each parent separately and that the limiting projections satisfy the uniform estimate in (TC5). If \(C=B^T\), \(B\) real on the law and \(\|B\|\le\sqrt2\) there, \(D\) is a selfadjoint contraction there and \(M\le K\). Closeness to real values by itself does not give this conclusion.

## 3. A check on the almost real case

For the template of R486 put the first entry equal to 1 and the last equal to 0, with all the \(l\) interior entries equal to \(u=1/2+i\eta\). The interior block of \(BB^T\) is tridiagonal with diagonal \(u^2+(1-u)^2\), off-diagonal \(-u(1-u)\), and zero coupling to the two end rows. The sine vector with entries \(\sin(j\pi/(l+1))\) gives eigenvalue
\[
    1/2-2\eta^2-(1/2+2\eta^2)\cos(\pi/(l+1)),
\]
negative for sufficiently large \(l\). Thus \(I-B^TB\) has a real eigenvalue greater than one by transporting the eigenvector through \(B^T\).

The spectral radius can still exceed one with adjacent differences at most \(\eta\). Insert fixed linear ramps of step at most \(\eta\) from 1 to \(u\) and from \(u\) to 0. For each fixed integer \(k>0\), normalized trace of \((I-BB^T)^k\) tends as \(l\to\infty\) to
\[
     \frac1\pi\int_0^\pi [(1/2+2\eta^2)(1+\cos t)]^k\,dt .
\]
Indeed only a bounded number of diagonal entries within distance \(k\) of the ramps or ends can differ from those on the infinite constant block. Each remaining diagonal entry is the constant Fourier coefficient of the indicated Laurent symbol raised to power \(k\), by multiplying the tridiagonal matrix. Alternatively use the Riemann sums from all the sine vectors of the original block. This integral exceeds 1 for sufficiently large fixed \(k\), since its base is nonnegative and greater than 1 on an interval. A normalized trace of modulus greater than one forces an eigenvalue of modulus greater than one, again inherited by \(I-B^TB\). These are numerical tests of the bounds. They give no parent violating uniform inversion.
