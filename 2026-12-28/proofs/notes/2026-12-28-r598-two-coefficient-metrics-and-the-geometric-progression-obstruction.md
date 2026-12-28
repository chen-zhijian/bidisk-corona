# R598. Two-coefficient metrics and the geometric progression obstruction

28 December 2026. Endpoint. We give an exact test for diagonal metrics in the smallest nontrivial pair model of R597 and then a dimension obstruction. On this model the operator choice really can avoid the scalar-budget calculation of R502. No general metric is obtained.

## 1. The pair and two coefficients

Allow \(r\) to be complex and nonzero, \(s\) complex, and set
\[
   f=(r,s w),\qquad d=|r|^2+|s|^2,\qquad c=\frac{\bar s}{r d}.
\]
The solution jets in the notation of R597 are
\[
          G=(r^{-1}I-sS q,\ r q)^{\mathsf T},\qquad
                           T=q-c S^*                           \tag{TC1}
\]
where \(q\) denotes a multiplier \(q(S)\). In fact \(Z=P^{-1}(-\bar s S^*,\bar r I)\), with \(P=|r|^2 I+|s|^2 S^*S\). This proves (TC1) for every \(N\).

At \(N=2\) take \(M=\operatorname{diag}(a,b)\), \(a,b>0\) of class \(C^2\), with \(b>|c|\). The condition (SF2) is precisely
\[
       \left\|\begin{pmatrix}
                 q_1/a&q_0/\sqrt{ab}\\ q_0/\sqrt{ab}&-c/b
                \end{pmatrix}\right\|\le1 .
\]
This is the coefficient reversal in the bilinear form followed by real diagonal scaling. In parameter form it is
\[
       q_0=L v,\qquad q_1=\beta q_0^2+a(1-|v|^2)u,\qquad
          |v|,|u|\le1,\qquad
       L^2=\frac{a(b^2-|c|^2)}{b},\qquad
                     \beta=\frac{\bar c}{b^2-|c|^2}.            \tag{TC2}
\]
For verification write \(h=c/b,\ p=q_0/\sqrt{ab},\ z=q_1/a\). Positivity of identity minus the matrix adjoint times the matrix first gives \(|p|^2\le1-|h|^2\). Its determinant condition then reads
\(
 |z-\bar h p^2/(1-|h|^2)|^2
 \le(1-|p|^2/(1-|h|^2))^2
\).
At equality in the first condition the remaining diagonal entry is nonnegative by the stated center value. This proves both directions.

On any open parameter domain as above the support (SF3) is jointly plurisubharmonic in the parameters and the dual variable if and only if
\[
         \boxed{\quad \beta\ \text{is holomorphic},\qquad
                      \log L,\ \log a\ \text{are plurisubharmonic}.\quad}
                                                                  \tag{TC3}
\]
The same assertion holds with \(r\) fixed and \(s\) varying. It suffices to test the support in dual coordinates \(x q_0+y q_1\), since these arise by testing only \(G_2/r\), and arbitrary dual inputs give a holomorphic scalar term plus such a test with holomorphic coefficients.

## 2. Necessity and sufficiency

On the axes of the dual coordinates the supports are \(L|x|\) and \(a|y|\); the second uses \(|\beta|L^2=a|c|/b<a\). Hence joint plurisubharmonicity forces the log conditions. For a positive \(C^2\) radius \(R\) one can see this on each affine disk by testing \(R(s)|\exp(\lambda s)|\) with \(\lambda\) canceling the first derivative of its logarithm at the center.

Near \(x=1,y=0\) the support uses only \(|v|=1\). Indeed after maximizing over \(u\) the derivative in the real direction of \(v\) in the interior is at least \(L\Re x-2|y|(|\beta|L^2+a)>0\). Write \(B=\beta L^2\). On any small parameter disk with center denoted by \(s=0\) in local coordinates, set \(y=t s,\ x=1-2B(0)t s/L(0)\) for an arbitrary complex \(t\). The real angular derivative at \(v=1\) of
\[
                        \Re(xL v+y B v^2)
\]
is \(O_t(|s|^2)\). There is a strict maximum at \(1\) with negative second derivative at the center, so maximizing instead of fixing \(v=1\) changes the value by \(O_t(|s|^4)\) as in R502. The submean inequality therefore forces
\[
               L_{s\bar s}+\Re[t(B_{\bar s}-2B L_{\bar s}/L)]
                                 \ge0
\]
at the center. Since \(t\) was arbitrary, \(\partial_{\bar s}\beta=0\). All parameter directions are allowed, giving necessity.

Conversely put \(p=q_1-\beta q_0^2\); feasibility is
\[
                           |q_0|^2/L^2+|p|/a\le1 .
\]
On any parameter disk through a center choose a maximizing pair \(q_0,p\) there. Multiply these two values by holomorphic exponentials with constant term one, whose real log moduli are the nonconstant harmonic terms through degree two of the Taylor expansions of \(\log L,\log a\), respectively. Such exponentials exist by taking real parts of linear and quadratic polynomials. By the sign of the Laplacians, on radius \(\epsilon\) the two ratios have increased by at most a factor \(1+o(\epsilon^2)\) uniformly. Shrink both values on that circle by a common factor \(1-o(\epsilon^2)\) if necessary. Before shrinking, \(q_1=p+\beta q_0^2\) is holomorphic. Thus the average paired with any holomorphic dual disk is at least the central optimum up to \(o(\epsilon^2)\). The local submean argument in R597 §4 gives sufficiency.

## 3. An explicit metric

For any fixed \(\kappa>0\), take
\[
       b^2=|c|^2+\frac{\kappa}{|r|^2 d},\qquad
                          a=d b.
\]
Then
\[
   \beta=rs/\kappa,\qquad L^2=\kappa/|r|^2,\qquad
                  a^2=\frac{\kappa|r|^2+(\kappa+1)|s|^2}{|r|^2}.
\]
These functions satisfy (TC3), and \(a,b\) are bounded above and below on ranges with fixed positive lower bound on \(|r|\) and upper bounds on \(|r|,|s|\). In fact on connected open parameter sets the holomorphy condition alone forces the displayed formula for \(b\) with some constant \(\kappa>0\), since \(\beta/(rs)\) is holomorphic and positive real off \(s=0\). The remaining choice of \(a\) supplies the log conditions.

This also gives the two-coefficient result for \(f=(r+u w,s w)\) with all three parameters varying. Modulo \(w^2\) this row is the preceding one multiplied by \(C=I+(u/r)S\). Transform every solution to \(G C^{-1}\), an analytic invertible change of variables. Then \(Y\) becomes \(Y C^{-1}\), \(D\) becomes \(D C\), \(Z\) becomes \(C^{-1} Z\), and \(T\) becomes \(C^{-1}T C^{-1}\). Thus use the new metric \((C^{-1})^* M C^{-1}\), since \(C^\#=C\). The support is the old one evaluated on a holomorphic change of dual variables. This still fixes the line of the constant row, up to a fixed unitary change. A common holomorphic inverse modulo two coefficients exists in this chart anyway; the point here is the explicit shape that succeeds within (SF2).

## 4. Geometric weights for longer jets

Fix \(r>0\), let \(s\) range in a disk about zero, and take \(N\ge4\). Consider
\[
           M_{jj}=a\gamma^j,\quad 0\le j<N,\qquad
                 m=a\gamma^{(N-1)/2},\qquad b=a\gamma^{N/2},
\]
where \(a,\gamma>0\) are \(C^2\) functions of \(s\) and \(b>|c|\). The reversal and scaling in §1 now make (SF2) equivalent to
\[
     \|\widehat q(S)-(c/b) S^*\|\le1,\qquad
                         \widehat q_l=\gamma^{l/2}q_l/m.
\]
Indeed the entry \(i,j\) before reversal is scaled by
\(a^{-1}\gamma^{-(N-1-i+j)/2}\).
The projection onto the first two coefficients has an exact formula. Put \(h=c/b\). Then
\[
 \widehat q_0=(1-|h|^2)v,\qquad
 \widehat q_1=(1-|h|^2)(\bar h v^2+(1-|v|^2)u),
                       \qquad |v|,|u|\le1.
\]
For necessity the submatrix of rows \(0,1,2\) and columns \(1,2,3\) is the three-coefficient contraction for
\(-h+w\widehat q\). Apply the disk Schur algorithm twice. Conversely choose a disk contraction with these three initial coefficients, which exists by the same algorithm including the case \(|v|=1\). Compress multiplication by its boundary values times \(\bar w\) to \(H\). This realizes all the required entries, allowing the higher coefficients to be chosen freely subject to the contraction.

Consequently the projection again has form (TC2), with the radius \(a\) in the expression for \(q_1\) replaced by \(m\gamma^{-1/2}(1-|h|^2)\), and with
\[
           L=m(1-|h|^2),\qquad
                         \beta=\bar c/(b^2-|c|^2).
\]
The strict inequality for the second axis is unchanged. If (SF3) is plurisubharmonic then so is its restriction to these two coefficients, forcing holomorphic \(\beta\) and subharmonic \(\log L\) by §2. Therefore
\[
       b^2=|c|^2+\kappa_N/(r^2d),\qquad
       L=\frac{\kappa_N}{r\sqrt{\kappa_N d+|s|^2}\sqrt\gamma}
\]
for a constant \(\kappa_N>0\). The submean inequality at zero at any fixed interior radius \(R>0\) gives
\[
 \int_{\mathbb T}\log\gamma(R\zeta)\,dm_{\mathbb T}(\zeta)
    \le \log\gamma(0)
      -\log\left(1+(1+1/\kappa_N)R^2/r^2\right).                  \tag{TC4}
\]
In particular somewhere on that circle or at the center the condition number of \(M\) is at least
\((1+R^2/r^2)^{(N-1)/2}\).
Hence these geometric metrics cannot have simultaneous uniform upper and positive lower bounds. The strict feasibility condition \(b>|c|\) follows also if one demands a strictly feasible solution in (SF2).

In fact even the **upper bound alone** must grow exponentially. Let \(C_N\) be the supremum of \(\|M\|\) on the closed parameter disk of radius \(R\), put \(c_R=R/(r(r^2+R^2))\), and set \(A=R^2/r^2\). On the boundary \(b\ge c_R\). Since the first and last entries of \(M\) are \(b\gamma^{-N/2}\) and \(b\gamma^{(N-2)/2}\), one has \(C_N\ge c_R\) and
\(\gamma\ge(c_R/C_N)^{2/N}\) on the boundary. At zero one has \(b(0)^2=\kappa_N/r^4\). Using the last entry there and then (TC4) yields
\[
 \begin{split}
   C_N^2 r^4
       &\ge\kappa_N\gamma(0)^{N-2}\\
       &\ge (c_R/C_N)^{2(N-2)/N}
                        \kappa_N (1+A+A/\kappa_N)^{N-2}\\
       &\ge(c_R/C_N)^2 A(1+A)^{N-3}.
 \end{split}                                                     \tag{TC5}
\]
This rules out the geometric metrics in (SF2) with strict feasibility and uniformly bounded norm even if tiny eigenvalues are allowed. The conclusion leaves open different diagonal profiles, a change of the center in (SF2), and supports constructed outside this model.
