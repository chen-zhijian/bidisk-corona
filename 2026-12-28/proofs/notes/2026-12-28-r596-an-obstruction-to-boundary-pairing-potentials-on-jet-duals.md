# R596. An obstruction to boundary pairing potentials on jet duals

28 December 2026. Endpoint. We return to the full problem via R501 (PE1)–(PE2). The following test concerns pairs. It rules out a boundary inverse term with corrections made only from the induced maps on the observed jets. No obstruction to (PE1) itself is claimed.

## 1. Proposed correction

Write \(B=A(\mathbb D_w)\), \(E_N=\operatorname{span}\{e_0,\ldots,e_{N-1}\}\subset B^*\) with \(e_j\) taking coefficient \(j\). For \(f=(f_1,f_2)\) on the gap domain of R501 put
\[
       D=(-f_2,f_1)^{\mathsf T},\quad p=f^*/|f|^2,\quad
           \eta(q)=\xi(Dq),\qquad \xi\in E_N^2 .
\]
Thus \(p\) is a boundary column and \(\eta\in E_N\) does not change when \(\xi\) is replaced by \(\xi+f\mu\). Given a disk algebra inverse \(J\) write on the circle \(J=p+Dv\). For a representing measure \(\tau\) of \(\eta\), a natural term with the required translation law is
\[
                  \Re\left(\xi(J)-\int v\,d\tau\right).        \tag{BP1}
\]
It is independent of \(J\) because a change of inverse is \(Dq\) with \(q\in B\), by elementary exterior division. Norm-minimizing representatives exist by Hahn–Banach. With such a choice (BP1) is bounded by \(C\|\xi\|\) in absolute value: take a uniformly bounded disk inverse, use \(\|v\|_\infty\le C\) and \(\|\eta\|\le\|f\|_\infty\|\xi\|\). If the same representative is used under translations and scaled under positive scalings, the two corresponding identities in (PE1) follow for this term. Neither Lipschitz dependence nor plurisubharmonicity follows from these observations.

Allow an additional arbitrary real term as well as a free choice of \(\tau\), both depending on \(\xi\) and **all** the truncated coefficients \([f]_N\) modulo \(w^N\). This includes corrections based on the norms of an arbitrary list of \(P(f)\eta\), with \(P\) analytic polynomial, even when tensor powers of unbounded order are used. We claim that no such prescription makes (BP1) plus the additional term plurisubharmonic on every gap domain in R501. In fact it fails for every \(N\) at degree \(2N\).

## 2. A forced nonharmonic coefficient

Fix \(r=1/2\), \(f=(r,b)\) with
\[
             b=\alpha w^N+\beta w^{2N},\qquad
                      |\alpha|,|\beta|<1/16,\qquad
             \xi=(0,e_0/r).
\]
These rows have gap \(>1/4\) and upper bound \(<1\). Here \(\eta=e_0\), and \([f]_N=(r,0)\) is fixed. Thus \(\tau\) and the additional term are constant in the parameters, and \(\tau(\mathbb T)=1\). The inverse \(J=(1/r,0)^{\mathsf T}\) gives
\[
     v=-\frac{\bar b}{r(r^2+|b|^2)},\qquad
        \text{(BP1)}=\Re\int\frac{\bar b}{r(r^2+|b|^2)}\,d\tau .
\]
After changing both parameters to their negatives the last function changes sign. Consequently plurisubharmonicity would make it pluriharmonic, since the parameter domain is symmetric and the discarded term constant. However the complex integrand has uniform expansion
\[
      r^{-3}\bar b-r^{-5}b\bar b^2+O((|\alpha|+|\beta|)^5).
\]
The coefficient of \(\beta\bar\alpha^2\) in the real part of the integral is
\[
                          -1/(2r^5).
\]
Indeed \(w^{2N}\bar w^{2N}=1\) on the circle, and the conjugate summand has the opposite holomorphic and antiholomorphic degrees. This violates pluriharmonicity. No positivity, uniqueness, or smooth dependence of the representative is needed.

## 3. Implication for another test

For comparison, using just \(\Re\xi(J)\) with this fixed inverse works on the example. Also the parameter-dependent expression \(\Re\xi(J_f)\) for a choice of actual analytic inverses would have the correct translation law, but R503 rules out a uniform odd potential on the whole domain. The obstruction here is to the specified decomposition with (BP1): terms discarded above the jet level can combine with conjugates to create a low coefficient even at \(N=1\).

One possible change is to work with the finite shift \(S_N\) throughout, replacing the boundary pairing by a Hilbert-space right inverse \(f(S_N)^*(f(S_N)f(S_N)^*)^{-1}\). The disk bound controls its operator norm and the above terms then disappear automatically. The dual norm in (PE1) is a quotient of a first norm, so a mere Euclidean bound on a coefficient vector does not suffice. A next test is to use a factorization of \(\eta\) through two Hardy second-norm vectors and to keep track of the vertical derivatives when the factorization varies.
