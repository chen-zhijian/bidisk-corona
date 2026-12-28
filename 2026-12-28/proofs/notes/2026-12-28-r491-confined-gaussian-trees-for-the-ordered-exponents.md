# R491. Confined Gaussian trees for the ordered exponents

28 December 2026. Endpoint, working proof. We improve the simultaneous lower estimate of R478 and also the first-order constants for \(p=1,2\) of R362 and R475. The shift and the cost of keeping a continuing center inside the disk are paid on the same path. Conditioning on survival need not be a Jensen operation at each successive split. The **whole collection of deviations along the path** will be invariant under one common rotation.

## 1. Result

Use the ordered vertices \(a^j=r s^j\), \(s^j_c=\operatorname{sgn}(j-c-1/2)\) for \(1\le c<k\), of R475–R478. Let \(\xi\) denote the first positive zero of
\[
      J_0(x)=\frac1{2\pi}\int_0^{2\pi}e^{ix\cos v}\,dv
                 =\sum_{h\ge0}\frac{(-x^2/4)^h}{(h!)^2}.
\]
Then with natural logarithms and the notation of R477 (EDW3),
\[
 \boxed{\quad
  \limsup_{r\downarrow0}\frac{1-B_{\rm Jen}(r)}{r}
            \le \frac{2\xi}{\pi}<1.532 .\quad}                   \tag{CGT1}
\]
In particular this bounds \((1-p\beta_p(r))/r\) in the same limit for **all** \(p>0\), with the extension in R477–R478, even for \(p\) varying with \(r\). The opposite first-order bound \(4/\pi\) follows from R353. To verify the displayed numerical slack, the sum through \(h=6\) at \(x=481/200\) is less than \(-9/10^5\) by rational arithmetic and bounds the full sum above. The first root is simple since \(J_0''+x^{-1}J_0'+J_0=0\) for \(x>0\) by the series and uniqueness holds away from zero.

## 2. A Gaussian for one split

Use a fixed \(b\)-ary tree, \(b\ge2\), putting \(n=2b-1\) slots at each node. Odd slots are child centers, even slots are the intervening cuts. At odd slot \(q\) write \(v^q_c=\operatorname{sgn}(q-c)\), \(1\le c\le n\), with zero at \(q\). There is a positive definite covariance matrix \(C\), diagonal entries one, with
\[
      (v^q)^*C^{-1}v^q\le D_n^2,\qquad
                        D_n=\frac2\pi\log n+O(1).               \tag{CGT2}
\]
Indeed periodize the function \(f(l)=\operatorname{sgn}l\) on \(-n<l<n\) with \(f(n)=0\), period \(2n\). Its Fourier coefficients for the positive exponential convention are zero at even frequencies and \(-i\cot(\pi l/(2n))/n\) at odd ones, by summing the geometric series. Their absolute sum \(D_n\) has the stated asymptotic by symmetry and \(\cot u=1/u+O(u)\) for \(0<u\le\pi/2\). With \(e_l(c)=\exp(-i\pi lc/n)\), take
\[
          C=D_n^{-1}\sum_l|\widehat f(l)|e_l e_l^* .
\]
Since \(n\) is odd, the coefficient at \(l=n\) vanishes. To address this degeneracy, replace \(C\) by \((1-\varepsilon)C+\varepsilon I\), \(0<\varepsilon<1\), and use \(D_n/\sqrt{1-\varepsilon}\) on the right before squaring. Indeed \(v^q=\sum_l \widehat f(l)e^{i\pi lq/n} e_l\), so \(|u^*v^q|^2\le D_n^2 u^*Cu\) before the replacement by Cauchy–Schwarz. In (CGT2) take for instance \(\varepsilon=1/(1+\log n)\) and include this bounded additive change in \(D_n\) from here on.

Let \(Z\) be a centered circular complex Gaussian with density proportional to \(\exp(-Z^*C^{-1}Z/t)\) on \(\mathbb C^n\). Each coordinate has squared modulus of mean \(t\). Fix \(0<R<1\) and choose \(d>0\) small enough that \(R+2d<1\) and \(J_0(\xi u/R)\le0\) on \([R,R+d]\). Write \(E_d=\{\max_c |Z_c|\le d\}\). Under the Gaussian conditioned on \(E_d\), a specified coordinate still has a rotationally invariant law, and
\[
   m_q=\mathbb E[J_0(\xi |Z_q|/R)\mid E_d]
           =e^{-\xi^2t/(4R^2)}+O_n(e^{-d^2/t})                 \tag{CGT3}
\]
by the Gaussian characteristic function, \(|J_0|\le1\), and the union bound.

For any fixed sequence of slots \(q_l\), take independent copies \(Z^l\) under this truncation and form \(Y_l=\sum_{h\le l}Z^h_{q_h}\). For small \(t\),
\[
          \Pr(|Y_l|\le R\text{ for }1\le l\le L)
                          \ge\prod_{l=1}^L m_{q_l} .            \tag{CGT4}
\]
Indeed on \(|y|\le R\) the function \(g(y)=J_0(\xi |y|/R)\) lies between 0 and 1. The expectation of \(g(y+Z_q)\) without killing, under the truncated law, is \(m_q g(y)\) by rotation and the plane-wave integral. Killing the steps leaving the disk can only increase this expectation by the choice of \(d\). Iterate the positive transition operators starting from \(g\le1\), using \(g(0)=1\). This avoids a prefactor depending on the depth or a continuous-time approximation.

## 3. Assembly and information cost

Take \(k=b^L\) leaves in their tree order. The \(k-1\) cuts are exactly the even slots of all internal nodes. Start a reference tree at center zero. At each node of center \(y\) with \(|y|\le R\), fill all slots by \(y+Z_c\) with a fresh Gaussian conditioned on \(E_{2d}\). For \(|y|>R\) set all slots equal to \(y\). Continue at the odd slots. The reference process started from any center in the disk is Jensen for the constant configuration there. This follows by simultaneous rotation of each vector of increments, the one-variable logarithmic submean, and then conditional iteration on all descendants with the other variables fixed.

For one prescribed leaf \(j\), let \(q_l\) be the child slots on its path. Take the independent vectors in (CGT4), now conditioned jointly on the survival event there. At the \(l\)-th path node fill the slots by
\[
               Y_{l-1}+Z^l_c+r v^{q_l}_c,\qquad Y_0=0 .        \tag{CGT5}
\]
The continuing center is exactly \(Y_l\). Off the path apply the reference rules independently given these slots. Take \(r<d\). Every slot is in the disk, and all path increments are inside the support used for comparison.

This is a Jensen law at the prescribed ordered vertex. For verification, first keep all cuts within off-path subtrees equal to the corresponding path slot. The signs in (CGT5) on every returned cut, including repetitions from these constant subtrees, are precisely \(s^j\). The joint deviations from \(a^j\) are invariant under one common rotation of all \(Z^l\), since both truncation and survival are invariant. Applying the submean inequality to the full affine disk obtained by this rotation proves Jensen for the repeated configuration. The disk stays in the polydisk by the bounds \(R+d+r<1\) and \(r<1\). Now use the conditional Jensen property off the path. As in R478, one can pass to the distinguished torus by independent Poisson kernels with the same rule in the reference experiment.

Compute relative entropy against the reference on the full collection of slots before discarding hidden centers. All off-path factors agree conditionally. Along the path the density is that of independent translated truncated Gaussians, restricted to survival and divided by its probability. The reference factors there use \(E_{2d}\). Thus the log density ratio integrated against the prescribed law is at most
\[
  \begin{split}
  -\log\Pr(\text{survival})+L\log\frac{\Pr(E_{2d})}{\Pr(E_d)}
        +\sum_{l=1}^L\frac{r^2}{t}(v^{q_l})^*C^{-1}v^{q_l}
     \le L\left(\frac{\xi^2t}{4R^2}+\frac{D_n^2 r^2}{t}
                                +O_n(e^{-d^2/t})\right).         \tag{CGT6}
  \end{split}
\]
In fact each cross term from the Gaussian exponents has zero mean by the common rotation even after conditioning. The ratio uses the same realized starting center at each step, and these centers are all in the reference region \(|y|\le R\). The bound is uniform in \(L\). Discarding hidden slots and applying the common Poisson kernels cannot increase the entropy, by conditional Jensen for the density ratio.

Use the uniform prior on \(j\). As in R478 §4 the mutual information is at most the averaged cost against this single reference. Therefore (EDW1) and (EDW3) give
\[
        1-B_{\rm Jen}(r)
        \le \frac{1}{\log b}
                 \left(\frac{\xi^2 t}{4R^2}
                      +\frac{D_n^2 r^2}{t}+O_n(e^{-d^2/t})\right).
\]
Here one sends \(L\to\infty\) at fixed \(r,t,b,R,d\). Set \(t=2R D_n r/\xi\), send \(r\downarrow0\), then \(b\to\infty\) and \(R\uparrow1\), to prove (CGT1).

This establishes a restriction on independent inputs only. It does not give an upper estimate for the division cost, or a lower estimate for that cost for actual analytic masks of a common parent. A remaining issue for the first-order coefficient is whether one can replace joint circular symmetry by another way of preserving all analytic tests during confinement.
