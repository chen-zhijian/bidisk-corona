# R525. Separated high-degree perturbations of singular partners

28 December 2026. Endpoint. Working proof. We test the missing upper bound in R524 (TH8). The conclusion below is an implication **if** a full-support doubling angular class has unbounded adjoint division costs. We do not know such a class. The perturbation preserves the row length, the angular law and any prescribed strictly smaller positive gap.

## 1. A finite statement

Fix \(m,\delta,D\) as in R524 and let \(0<\varepsilon<1/2\). Let \(F\) be a polynomial row with \(\delta\le |F|\le1\) on the closed bidisk, and let \(\beta\) be doubling on the full circle with constant \(\le D\). For \(n\ge0\) take the adjoint on the initial homogeneous degrees through \(n\), and write \(h_n(F)>0\) for its smallest singular value. More explicitly this is the minimum norm of \(M_F^*x\) for unit scalar \(x\) of degrees at most \(n\). The adjoint maps the initial space into itself.

Put \(d=m^2\). For any integer \(N>\max(n,\deg F,1)\) and \(L=(2d+2)N\), there is a polynomial row \(\widetilde F\) with
\[
     \|\widetilde F-F\|_\infty\le2\varepsilon,\qquad
     \delta'=\frac{1-\varepsilon}{1+\varepsilon}\delta
                    \le|\widetilde F|\le1
\]
such that for \(R\) its multiplication truncated through \(L\), \(h=h_L(\widetilde F)\le h_n(F)/(1+\varepsilon)\), **every** pair
\[
          R^*x=h V,\quad R V=h x,\quad \|x\|_\beta=\|V\|_\beta=1
\]
at this minimum has
\[
   \boxed{\quad
       \|P_{\ge N}x\|_\beta\le C_{m,\delta,D} h,\qquad
       \|P_{\ge N}V\|_\beta+h
           \ge\frac{\varepsilon\delta}{d(1+\varepsilon)}
                         \|P_{<N}V\|_\beta .
        \quad}                                                    \tag{SPH1}
\]
The constant can use the common lower gap \(\delta/3\).

## 2. Verification

List all matrix units \(B_1,\ldots,B_d\) of size \(m\). Set
\[
      A(z)=\frac{\varepsilon}{d}\sum_{j=1}^d z^{2jN} B_j,\qquad
                  \widetilde F=F(I+A)/(1+\varepsilon).
\]
The norm and gap claims follow from \(\|A\|_\infty\le\varepsilon\). On the initial degrees through \(n\) every added term vanishes after truncation. This gives the bound on \(h\) by testing the old minimum.

The interval \([N,L]\) has ratio \(2d+2\). By the fixed-ratio comparison in R524 §2 with R468 §3 the multiplication restricted and compressed to that interval has a right inverse of cost \(C_{m,\delta,D}\). Its adjoint applied to \(P_{\ge N}x\) is \(P_{\ge N}R^*x\) by the forward triangular action. Hence the first inequality. Here the fact that the columns of that inverse start at \(N\) is essential.

Put \(U=P_{<N}V,\ W=P_{\ge N}V\). Each \(F B_j U\) has degrees strictly below \(2N\). In \(\widetilde F U\) the unshifted term and all shifted terms occupy disjoint degree intervals and nothing is lost at \(L\). Thus
\[
 \begin{split}
   \|R U\|_\beta^2
   &\ge \frac{\varepsilon^2}{d^2(1+\varepsilon)^2}
                    \sum_j\|F B_j U\|_\beta^2\\
   &= \frac{\varepsilon^2}{d^2(1+\varepsilon)^2}
                          \int |F|^2|U|^2
     \ \ge\ \frac{\varepsilon^2\delta^2}{d^2(1+\varepsilon)^2}
                                      \|U\|_\beta^2 .
 \end{split}
\]
The middle identity is pointwise before integration. This part holds for all angular laws. Since \(\|R U\|_\beta\le h+\|W\|_\beta\), (SPH1) follows. In particular if \(h\to0\) the lower limit of \(\|W\|\) is at least \(c/\sqrt{1+c^2}\) for \(c=\varepsilon\delta/(d(1+\varepsilon))\). The argument uses multiplication by a uniformly invertible matrix. No extra generator has been appended.

## 3. Conditional consequence and scope

Suppose for one \(m,\delta_0,D\) the row adjoint estimate in (FAD1)(ii) fails to be uniform on the indicated doubling laws. For any \(0<\delta_1<\delta_0\), approximate the rows by polynomials with norms rescaled to at most one and gaps at least \(\delta=(\delta_0+\delta_1)/2\), taking the uniform error tending to zero. Truncate the test vectors by density so \(h_n(F)\to0\). Fix \(\varepsilon>0\) small enough that \(\delta'\ge\delta_1\). Choose \(N\) a multiple of three as large as desired for each parent. Then (SPH1) produces examples with \(\|P_{\ge N}x\|\to0\) and \(\liminf\|P_{\ge N}V\|>0\). For \(S_z(m,\delta_1)=1\) the cuts in (TH5)–(TH8) with \(3a=b=N\) would have \(\|pV\|\to0\). Thus even the conclusion that the physical cut is small on \(V\) would coexist with large high-degree mass on that vector. We do not assume stability of \(S_z=1\) under reducing a gap.

This identifies a difficulty with a reverse bound asserted solely from the two singular equations and a small cut on \(V\). It gives no failing sequence without the hypothesis. One possible way to avoid this obstruction is to impose an additional minimality condition on the degree of a parent or to measure the high part after removing the response of the low column to high terms of the row. The scalar near-null direction \(x\) remains controlled by the fixed-ratio compression independently of that response.
