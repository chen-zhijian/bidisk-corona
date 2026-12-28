# R606. A disk completion on oppositely ordered circles

28 December 2026. Endpoint. Working proof. The fixed-center failure in R605 suggests testing
\[
 d_b(R)=\inf_{a\in A}\ \sup_{\rho\perp zA}
       \|R-a\|_{L^2(P_b(z)\rho)},\qquad
 d(R)=\sup_{b\in\mathbb D} d_b(R),\qquad
          \operatorname{dist}(R,A)\ \stackrel{?}{\le}\ C d(R).   \tag{OC1}
\]
Here \(R\in C(\mathbb T_z,A(\mathbb D_w))\), \(A\) is the bidisk algebra, and the laws are probabilities. The easy direction has constant one in reverse. At a fixed center one may interchange the infimum and supremum by convex separation of the continuous square majorants on the compact convex law set, or minimax. The center is shared in that interchange. For pairs the bound sought in (OC1) would combine with a uniform exact square inversion estimate on the slice laws to give the full result. Indeed, for \(R=G_w\wedge J\) of R504, changing the algebra inverse \(J\) changes \(R\) by an algebra function. Apply the square estimate to the row after the first-coordinate disk automorphism. The pullback of \(P_b\rho\) to the new coordinate belongs to the zero-center class, since \(P_b\beta_b\) is analytic and vanishes at zero on that circle in the original coordinate, with \(\beta_b(z)=(z-b)/(1-\bar b z)\). This is only an implication.

We prove a dimension-independent bound on an ordered class, with (OC1) even at zero for an important subclass. We give the optimal distance on the linear characters. Neither a square inversion theorem nor the general inequality in (OC1) is assumed.

## 1. The class and the result

Use \(n\) independent \(z\)-circles with positive sign determined by the **last** nonzero index, and \(n\) independent \(w\)-circles with positive sign determined by the **first** nonzero index. This is R499 with the second list reversed. Let \(\mathcal A\) require both indices nonnegative. Suppose
\[
 R=\sum_{j=1}^n u_j(z_j,w_j),\qquad
      u_j\in C(\mathbb T^2),\qquad
      \operatorname{spec}u_j\subset\{(-k,l): k,l\ge1\}.
\]
Set \(D=\max_j\|u_j\|_\infty,\ s_j^2=\sup_w\int |u_j(z,w)|^2dm(z)\), with normalized Haar \(m\). Then
\[
   \boxed{\quad
    \sum_j s_j^2\ \le\ \operatorname{dist}(R,\mathcal A)^2\
                  \le\ 64D^2+128\sum_j s_j^2 .\quad}           \tag{OC2}
\]
Exactly the same limiting distance occurs on the actual bidisk for fixed \(n,u_j\) and
\[
 R_N(z,w)=\sum_j u_j(z^{N^{j-1}},w^{N^{n-j}}),\qquad N\to\infty.
\]
Also \(\liminf_N d_0(R_N)^2\ge\sum s_j^2\). If \(u_j=\phi_j(\bar z w)\) with \(\phi_j\) in the disk algebra vanishing at zero, then \(d_0(R_N)\ge D/2\) for every \(N>1\). In particular \(\lim_N\operatorname{dist}(R_N,A)\le\sqrt{384}\liminf_N d_0(R_N)\) in this subclass with the same constant for all lengths and degrees. For general \(u_j\) we retain \(D\) on the right.

## 2. The analytic correction

It suffices to prove the upper bound for polynomials, by product Fejér approximation. Assume \(D>0\). Use
\[
 M_0=8D,\qquad M_j^2=M_{j-1}^2+128s_j^2 .
\]
We construct \(g_j\) in the first \(j\) pairs of variables, of norm at most \(M_j\), with strictly positive first nonzero \(w\)-index on every frequency, and \(g_j-\sum_{i\le j}u_i\in\mathcal A\). Begin with \(g_0=0\). Write \(M=M_j,\ y=u_j/M\). In the new variable \(z_j\) take the polynomial \(V\) analytic there with real part on the circle
\[
       64\left(|y|^2+\frac{s_j^2}{M^2}
                         -\int |y|^2dm(z_j)\right)
\]
and real value at zero. It is obtained by doubling the positive coefficients and retaining the mean. Thus \(V(0,w_j)=64s_j^2/M^2\), independent of \(w_j\). No analyticity in \(w_j\) is needed for this step. Put
\[
 c=(1+V)^{-1},\qquad c_0=c(0,w_j),\qquad
 x=g_{j-1}/(M c_0),\qquad
                 g_j=M\left(y+\frac{cx}{1+\bar y x}\right).  \tag{OC3}
\]
Here \(|x|\le1\), since \((1+v)^{-2}\ge1-2v\) for \(v=64s_j^2/M^2\). For each pair of new boundary values the rational map in parentheses sends the disk to the closed disk. Indeed \(|y|\le1/8\) and
\[
 \Delta=1-|c|^2\ge 32|y|^2,\qquad |1-c|^2\le\Delta .
\]
For the first use \(|c|\le(1+64|y|^2)^{-1}\) and \(64|y|^2\le1\). For the second use \(\Re V\ge0\). On \(|x|=1\) the difference of the squared numerator and denominator is
\[
 \big|c+|y|^2\big|^2-1+2\Re\{\bar y x(c+|y|^2-1)\}
       \le -\Delta+2|y|\sqrt\Delta+5|y|^2\le0 .
\]
The maximum principle proves the assertion.

In (OC3) the term after \(M y\) has mean \(g_{j-1}\) in the new \(z_j\), since \(\bar y\) has strictly positive powers there. After removing this mean all its terms are positive in the last \(z\)-index and positive in the first \(w\)-index. Indeed expand the geometric series. Each term contains a positive power of \(g_{j-1}\), which pays for arbitrary powers of \(w_j\). Products of strictly positive indices in the earlier \(w\)-order remain strictly positive, in the sense of addition of indices. Analyticity of \(c\) in \(z_j\) and its constant mean give the required first sign. These support assertions follow by uniform convergence and Fejér approximation. The assertion for \(M y=u_j\) about \(w\) is immediate. This proves the induction and the upper bound.

## 3. Return to the bidisk and the two lower tests

For the ordered lower bound fix all \(w_j\) independently at maximizers. Haar in all \(z_j\) makes the summands mutually orthogonal and orthogonal to the algebra. For the limiting distance, the upper limit follows by polynomial approximation of an algebra correction, since every finite set of allowed indices keeps both signs on substitution for all large \(N\). For the lower limit smooth a bounded sequence of bidisk corrections by the product of Fejér kernels in R499 (OD3), reversing the second list. For degrees \(L\to\infty\) with \(4(L+1)<N\), this is a positive contraction into \(\mathcal A\). The absence of nontrivial relations in either list gives mass one. The sign follows by integrating each monomial, and the mean squared chordal errors in the individual phases are \(2/(L+1)\) as in (OD4). Therefore the smoothed \(R_N\) converge uniformly to \(R\) by uniform continuity. Applying the contraction to the differences proves the lower limit.

For \(d_0\), one can use just \(dm(z)\delta_w\). For polynomial summands the negative \(z\)-frequencies from different terms are disjoint for large \(N\). Every algebra correction has only nonnegative frequencies there. The lists \((w^{N^{n-j}})_j\) come arbitrarily close to a list of independent maximizers as \(N\to\infty\). Their Haar distributions tend weakly to product Haar by testing each Laurent monomial. Uniform approximation gives the same lower limit for continuous inputs.

For the subclass and an index \(j\), use the Haar law on the coset \(w^{N^{n-j}}=\lambda z^{N^{j-1}}\) for arbitrary \(|\lambda|=1\), including every component with equal weight. This is a probability representing \((0,0)\). Indeed Haar on the kernel has nonzero moments only at multiples of \((-N^{j-1},N^{n-j})\), by averaging over the \(w\) roots at each \(z\). None of the other directions is parallel for \(N>1\). Hence \(\int R_N=\phi_j(\lambda)\), whereas the mean of the common subtraction is always its value at the origin. Since \(\phi_j(0)=0\), the uniform error from any constant is at least half the norm. This gives the second lower test.

## 4. Exact answer for the linear characters

If \(u_j=d_j\bar z_j w_j\), define
\[
 L_0=0,\qquad L_j=\frac{L_{j-1}+\sqrt{L_{j-1}^2+4|d_j|^2}}2 .
\]
Then
\[
                    \operatorname{dist}(R,\mathcal A)=L_n .   \tag{OC4}
\]
Average over the simultaneous rotations of each pair. This fixes \(R\) and leaves only functions of \(t_j=\bar z_j w_j\). The allowed nonconstant corrections have **first positive and last negative** index in \(t\). The average of any bounded corrected sum over the last \(n-j\) variables has the form, in \(t_j\), of \(d_j t_j\) plus nonpositive powers. Dividing by \(t_j\) gives an analytic disk function in \(\bar t_j\) with value \(d_j\) at zero and derivative the previous average. If the current norm is \(B>0\), Schwarz–Pick bounds the previous norm by \(B-|d_j|^2/B\). Thus the current norm is at least \(L_j\) by induction. Zero norms cause no problem since in that case both the coefficient and the preceding average vanish.

For equality start at zero. Skip a zero coefficient. At the first nonzero coefficient set \(g_j=d_jt_j\). At all subsequent nonzero coefficients take
\[
       g_j=L_j t_j
          \frac{d_j/L_j+\bar t_j\,g_{j-1}/L_{j-1}}
               {1+(\bar d_j/L_j)\bar t_j\,g_{j-1}/L_{j-1}} .
\]
The Möbius map gives the norm bound. Its constant term in \(t_j\) is \(g_{j-1}\) by the defining recursion. Every negative term carries a strictly positive first index from the past, as in §2, so this attains the upper bound. In particular \(\sum |d_j|^2\le L_n^2\le2\sum |d_j|^2\). This follows from \(L_j-L_{j-1}=|d_j|^2/L_j\) when \(L_j>0\).

## 5. Remaining issue

A special feature of (OC3) is that the conjugate of the new summand has strictly positive \(z_j\)-frequencies. Another is that its damping coefficient can use all the new \(w_j\)-frequencies. These properties are not automatic for a decomposition of the actual pair symbol in R504. The next test is the effect of coupled terms such as \(t_i t_j\) and the size of a positive-frequency correction needed when only the local distances are bounded.
