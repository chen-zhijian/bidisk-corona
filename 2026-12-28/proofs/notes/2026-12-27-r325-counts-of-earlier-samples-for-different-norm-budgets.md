# R325. Counts of earlier samples for different norm budgets

27 December 2026, endpoint. Working proof. The annulus estimates and the analytic product below do not require failure. Their application at separated cell laws is conditional on failure alone, as in [R317](2026-12-27-r317-arbitrarily-many-earlier-samples-at-a-winning-edge.md) and [R324](2026-12-27-r324-a-change-of-the-uniform-error-at-depth-two.md). We obtain matching logarithmic exponents for the minimum number of branches, including when the norm exponent varies with the input.

## 1. Conclusions

Take the two-level marked laws of R324 with the additional choices below. In particular the original algebra row has fixed length \(m\) and \(\delta\le |F_*|\le1\) throughout the **closed bidisk**, and inverse cost \(1/\lambda\to\infty\). Its composition \(F\) retains these bounds and cost up to relative \(o(1)\). Use normalized Haar probabilities and Euclidean norms. The central edge has first shift allowance \(L=L_2=TM l_2\). Each intermediate edge has first degree bound \(D=D_1=TM(d_1+2)\) in its probability density. Put
\[
                     R=L/D=l_2/(d_1+2)\longrightarrow\infty .
\]
For each \(2\le p<\infty\) use the \(L^p\) column budget on the **whole** tree law. For \(p=\infty\) use the ambient uniform budget. Write \(H_j(p)\) for the least positive branch count allowing integrated squared error at most \(1/2\) with a column in the full graph algebra of budget \(K=2C\) at depth \(j=1,2\), or infinity if there is none. Here \(C\ge1\) depends only on \(m,\delta\) and bounds actual frozen disk inverses as in R324. At depth one only the intermediate edges are attached. At depth two each has one terminal child. All marks favor the parent at the corresponding vertex.

For sufficiently late inputs we have
\[
 \begin{split}
      &c_0 pR\le H_1(p)\le pR^{1+o(1)}
                   &&(2\le p<\infty),\qquad H_1(\infty)=\infty,\\
      &c_0\min(pR,R^2)\le H_2(p)
                     \le \min(pR,R^2)R^{o(1)}
                   &&(2\le p\le\infty).                         \tag{BC1}
 \end{split}
\]
Use the usual infinite product convention here. The \(o(1)\)'s are independent of \(p\), even for arbitrary finite \(p\) chosen after the individual input. In particular depth two has exponent \(1+\min(\alpha,1)\) in \(R\) when \(\log p/\log R\to\alpha\in[0,\infty]\). The upper constructions attain error tending to zero. For any smaller fixed positive target below one and any fixed budget at least \(2C\) the same conclusions hold, with a possible change of the positive lower constant \(c_0\). No assertion of a matching leading constant is made.

## 2. A weighted contour estimate

Use the following general form, with positive continuous densities. The central probability \(\rho(z,w)\) has first marginal Haar and
\[
  F\rho=V+E\rho,\qquad
   \operatorname{supp}\widehat V\subset\{(a,b):a>L\ \text{or}\ b>0\},
       \qquad \sup_z\left(\int |E|^2\rho\,dm(w)\right)^{1/2}
                   \le\epsilon,                                \tag{BC2}
\]
where \(V\) is a row trigonometric polynomial and \(|F|\le1\). Conditional on \(z\) take \(h\) independent branches with variables \(x_a\), any fixed number of circle variables per branch. Their densities \(B_a(z,x_a)\) are of degree at most \(D\) in \(z\), real positive on the torus, integrating to one in \(x_a\) for every \(z\). Write \(B=\prod_a B_a\), and \(\Pi\) for the full law with density \(\rho B\).

Take \(L,D\) to be positive integers. Fix \(s>0,\ r=e^{-s}\), and suppose \(Q_a(z,x_a)\) can replace \(B_a(rz,x_a)\) in every analytic moment in \(x_a\) for each boundary \(z\), including the constant. Here \(B_a(rz,x_a)\) denotes the Laurent continuation. For \(p'=p/(p-1)\), with \(p'=1\) at infinity, set
\[
          A_a=\sup_z\left\|Q_a(z,\cdot)/B_a(z,\cdot)
                             \right\|_{L^{p'}(B_a(z,\cdot))}.
\]
Then for every algebra column,
\[
 \left|\mathbb E_\Pi FG\right|\le
 \left(\epsilon+(1+\epsilon)e^{-s(L-hD/p)}
                            \prod_{a=1}^h A_a\right)\|G\|_{L^p(\Pi)} .
                                                                  \tag{BC3}
\]

Indeed first take a polynomial column. Integrate in the central variable \(w\) **before** moving the contour, putting
\[
                    U(z,x)=\int V(z,w)G(z,w,x)\,dm(w).
\]
This is an analytic polynomial divisible by \(z^L\), by (BC2), and
\(\|U\|_{L^p(B)}\le(1+\epsilon)\|G\|_{L^p(\Pi)}\) by conditional Cauchy–Schwarz and \(p\ge2\). The term with \(E\) costs at most \(\epsilon\|G\|_{L^p(\Pi)}\). The remaining integral is unchanged on replacing \(U B\) by \(U(rz,x)B(rz,x)\), since only the constant coefficient is taken. By the moment assumption we can then use \(\prod Q_a\). Hölder relative to \(B\) costs at most the product of the \(A_a\)'s.

For each fixed \(x\), factor \(B(z,x)=|b(z)|^2\) on the circle by Fejér–Riesz, with \(b\) an outer polynomial of degree at most \(hD\). It has no closed-disk zeros. For \(|u|\le1\), \(|1-ru|^2\ge r|1-u|^2\). Factoring \(b\) gives \(|b(rz)|^2\ge r^{hD}|b(z)|^2\) on the circle. For finite \(p\) apply the disk integral mean inequality to \(z^{-L}U b^{2/p}\), using a holomorphic power. Thus
\[
 \int |U(rz,x)|^p B(z,x)\,dm(z)
       \le r^{pL-hD}\int |U(z,x)|^p B(z,x)\,dm(z).
\]
At infinity use \(z^{-L}U\) directly. Integrating in \(x\) proves (BC3), then approximate in the algebra. This avoids charging the degree of the central probability to the continuation. In particular one does not estimate an interior value of \(G\) as if its weighted boundary norm decreased radially.

## 3. Three estimates for the continuation

First, for \(p=\infty\) at any depth we may use the complex continuation itself and
\[
                A_a\le \exp(C_0 D^2 s^2)
                            \qquad(0<sD\le1) .                 \tag{BC4}
\]
Here and below \(C_0\) denotes positive absolute constants which may increase. To see this factor \(B_a(z,x)=|b_x(z)|^2\) in \(z\), with degree at most \(D\). One may choose the normalized outer factors measurably by the Poisson integral of the logarithm and its conjugate. The vector \(b(z)=(b_x(z))_x\) in \(L^2(dx)\) has norm one at each circle point. Its norm on either side at logarithmic distance at most \(2/D\) is at most \(e^2\), by the maximum principle and the reversed polynomial. The same bound holds for \(b(z e^u)\) for complex \(|u|\le2/D\). Cauchy estimates or the Taylor series thus give
\[
 \tfrac12(\|b(ze^s)\|^2+\|b(ze^{-s})\|^2)\le1+C_0 D^2s^2
\]
by cancellation of the linear terms. The integral of the absolute value of the continued \(B_a\) is at most this quantity by its factorization \(b_x(ze^{-s})\overline{b_x(ze^s)}\). This proves (BC4). With \(s\) a small constant times \(\min(1/D,L/(hD^2))\), (BC3) gives an exponential factor at most \(\exp[-c\min(R,R^2/h)]\).

Second, suppose a branch has
\[
     |B_a(rz,x)-B_a(z,x)|\le C_0sD\,B_a(z,x)
                        \qquad(0<sD\le c).                     \tag{BC5}
\]
Use \(Q_a=B_a(rz,x)\) and decrease \(c\) if necessary. Since the complex ratio has conditional mean one, its squared norm is at most \(1+C_0^2s^2D^2\). Hence \(A_a\le\exp(C_0^2s^2D^2)\) for all \(p\) under consideration. When \(h\le pR/2\), (BC3) again gives an exponential factor at most
\[
                        \exp[-c_1\min(R,R^2/h)]                 \tag{BC6}
\]
with a fixed positive \(c_1\), by the same choice of \(s\). For \(p=\infty\) the condition on \(h\) is automatic. This applies to any descendant law conditional only on the intermediate variable, however many descendants, since the extra density is unchanged during the continuation.

Third, suppose on terminal leaves we have a **real probability** choice \(Q_a\) with
\[
   |Q_a(z,x)-B_a(z,x)|\le W sD\, B_a(z,x)
            \quad\text{for }0<sD\le 1/(2W),\qquad W\ge1 .        \tag{BC7}
\]
At \(p=\infty\) then \(A_a=1\). For \(2\le p<\infty\), Taylor expansion of \(t^{p'}\) on \([1/2,3/2]\) gives \(A_a\le\exp(C_0 W^2s^2 D^2/p)\), by the mean-one identity and \(p'-1=1/(p-1)\). For \(h\le pR/2\) choose \(s=c_2/(DW^2)\) with sufficiently small absolute \(c_2>0\). The exponential factor in (BC3), including the \(A_a\)'s, is at most \(\exp(-c_2 R/(4W^2))\). This is effective for terminal leaves even for \(p\) far larger than \(R\).

## 4. Ensuring the two relative bounds

Use the choices of R324 §2, with \(q_{\rm old}=l_2^4\) playing the role of \(q\) there in the list and admixture choices, and with the following modification. In (ES11) of R317 replace each Fejér kernel \(\mathcal F_N\) of degree \(N-1\) by the **paired** kernel
\[
          K_N(e^{it})=\tfrac12\big(\mathcal F_N(e^{it})
                               +\mathcal F_N(e^{i(t+\pi/N)})\big).
\]
It is nonnegative, has mass one, and \(K_1=1\). The main rotation still meets the cutoff in R317 §5.1 by increasing the fixed \(C_1\), as its shift is \(\pi/N\). Its mean squared displacement is \(O(1/N)\) by the triangle inequality and the first Fourier coefficient of the original kernel. The estimates of (ES12) persist by the unshifted half for the lower bounds and the shifted bound \(C_0\min(N,1/|t|)\) for the absolute value of the negative part, using circle distances. Indeed for \(|t|\ge2\pi/N\) the shifted distance is at least \(|t|/2\), and for smaller distances the trivial bound \(N\) suffices up to an absolute constant. Thus (ES13)–(ES19) and (AB3)–(AB4) continue to hold with adjusted constants.

For \(-\pi\le t\le\pi\) we have
\[
     K_N(e^{it})\ge c\,N/(1+N^2t^2),\qquad
 |K_N(e^{-u+it})-K_N(e^{it})|\le C_0 uN K_N(e^{it})
                      \quad(0\le uN\le1).                     \tag{BC8}
\]
For the first bound the two squared sine numerators sum to one, and the denominators are at most \(C_0 N(|t|+1/N)^2\). Values at removable singularities follow by continuity. For the second bound use the Laurent expression \((2-\zeta^N-\zeta^{-N})/[N(2-\zeta-\zeta^{-1})]\) for each term. For \(|t|\ge 2\pi/N\) its derivative in \(u\) is bounded by \(C_0(|t|^{-2}+(N|t|^3)^{-1})\), since the denominator without \(N\) is bounded below in modulus by \(c|t|^2\) and its derivative by \(C_0|t|\). This uses \(|1-\zeta||1-\zeta^{-1}|\) and the same estimates after the shift. At smaller \(|t|\) the absolute coefficient sum with derivative costs at most \(C_0 N^2\). These give (BC8), also for \(N=1\).

Consider cell \((1,2)\) and write \(f,g\) for its old first and second rotation densities and \(P\) for its old probability. Let \(A_0\) be the larger of the two (ES12) constants before absolute factors, thus \(A_0=O(\log l_1)\) with the input fixed, since this cell has no reduced admixture. The argument of (BC8) bounds the first derivative along the entire segment, giving
\[
 |\partial_u f(e^{-u}z)|\le C_0 d_1 f(z),\qquad
 |\partial_u f_-(e^{-u}z)|\le C_0 d_1 A_0 f(z)
                     \quad(0\le u\le 1/(d_1+2)).
\]
For the second estimate the differentiated negative Fejér part at each dyadic \(N\) has coefficients \(j(1-j/N)e^{uj}\), \(1\le j<N\), of total variation including endpoints \(O(N)\) by taking consecutive differences. Summation by parts gives \(C_0N\min(N,1/|t|)\), valid for the shifted term as above. The lower estimate for \(f\) by its dyadic admixture proves the claim.

Consequently, for the negative list \(P^\flat\) in R317 §5.2,
\[
 \begin{split}
 |\partial_u P(e^{-u}z,v)|&\le C_0d_1 P(z,v),\\
 |\partial_u P^\flat(e^{-u}z,v)|&\le C_0d_1 A_0^2 P(z,v).
 \end{split}
\]
For the second bound differentiate the two terms under the integral there. Use \(|g_-|\le C_0 A_0 g\) and \(g\ge1/A_0\) to compare both to the original positive product.

These two estimates pass to the final density \(B_1=\rho_{12}\) and its strictly negative part \(N_1\) in the variable \(v\), with \(s=u/(TM)\) and \(d_1\) replaced by \(D\). To verify the derivative comparison, include the full and negative lists in (ES16)–(ES17) of R317. Each final frequency in \(z\) divided by \(TM\) is its old first index plus \(o(1)\) uniformly on the finite list as first \(M\), then \(T\) are made large after \(J\) and the auxiliary polynomials. Differentiation of its exponential in \(u\) thus produces the old factor \(-a e^{-ua}\) up to arbitrarily small error, summable over this fixed list. The comparison with powers of the inner function at the boundary is made before \(J\) using the old absolute coefficient sums weighted by \(1+|a|\). Request absolute errors below \(1/100\) of the old minimum, for the derivatives and values. The tie rule of (ES16) identifies the second list exactly. This verifies the relative derivative estimates because the boundary density is within the same absolute tolerance of \(P(X,Y)\).

The first estimate gives (BC5). For the second, take
\[
                    Q_1(z,v)=1+2\Re N_1(rz,v).
\]
As in (ES6) it represents all nonnegative powers in \(v\), since the constant term in \(v\) is identically one. It satisfies (BC7) with \(W=C_0 A_0^2\) enlarged to at least one and hence is positive in the stated range. No positive continuation at depth two is required.

Now fix the earlier input data before increasing \(l_1\). We have \(R\) comparable to \(l_1^3\) up to fixed-input positive factors, so arrange \(R/W^2\to\infty\). We retain (BC2) with \(\epsilon=\lambda+o(\lambda)\) by (JL1)–(JL2) of [R307](2026-12-27-r307-prescribing-the-joint-law-of-the-two-orders.md). At depth one use (BC7), at depth two use (BC5)–(BC6). In either case
\[
           \mathbb E_\Pi |1-FG|^2\ge1-2|\mathbb E_\Pi FG|
\]
gives the lower bounds of (BC1) by choosing \(c_0>0\) sufficiently small depending on the target and \(K\). At depth one with infinite exponent the estimate from (BC7) holds for all counts. All constants in (BC5)–(BC6) are absolute, independent of the original sequence.

## 5. An analytic product for finite exponents

Here is a general construction. Suppose each independent branch given \(z\) gives an analytic scalar \(b_a\) in its variables and \(z\), bounded by one on the whole torus, divisible by \(z^n\), with \(\Re\mathbb E[b_a\mid z]\ge1/2\) for every \(z\). For integer \(Q\ge1\), every finite \(p\ge2\) and \(h\ge C_3 p Q\), there is an algebra function \(B_*\) divisible by \(z^{nQ}\) satisfying
\[
                        \|1-B_*\|_{L^p(\Pi)}\le e^{-Q}.          \tag{BC9}
\]
Only the full branch marginal and conditional independence are needed. In particular this statement has no dispersion hypothesis.

Take \(\eta=c_3/p\) with a sufficiently small absolute \(c_3>0\). For \(|b|\le1\), the logarithmic series and Taylor's formula give
\[
        |1-\eta b|^p\le 1-c_3\Re b+C_0 c_3^2 .
\]
Thus the conditional \(p\)-th moment is at most \(1-c_3/4\). Put \(A(t)=\prod_{a=1}^h(1-\eta t b_a)\) and let \(J(t)\) be the Taylor polynomial of \(1/A(t)\) through degree \(Q-1\) at zero. The homogeneous coefficients of \(1-A(t)J(t)\) vanish below degree \(Q\) and each term of degree \(j\) is divisible by \(z^{nj}\). Set \(B_*=1-A(1)J(1)\). On a fixed small circle \(|t|=\theta<1/2\), the reciprocal is bounded by \(\exp(2\theta c_3 h/p)\). Consequently conditioning on \(z\) gives
\[
  \|1-B_*\|_p
       \le Q\theta^{-Q}\exp\{-(1/4-2\theta)c_3 h/p\}.
\]
Take \(\theta=1/32\) and an absolute \(C_3\) sufficiently large. This proves (BC9). The product alone would not give the required order of vanishing.

## 6. Achieving the exponents

Use \(X,Y\) for the final R324 maps. In the old \((1,2)\) cell put
\[
               c_*=\int (\bar\xi_1 u)^{l_1} P_{12}(u,v)\,dm_2 ,
                    \qquad |1-c_*|\le1/8 .
\]
The latter holds by (MG3) concentration before dispersion in [R316](2026-12-27-r316-division-on-marked-graphs-without-the-endpoint-assumption.md), imposed using the paired kernel as above. For a number \(b_0\) fixed at the given input before \(l_1\), let
\[
                 Q=\left\lceil b_0\,l_2/l_1\right\rceil,
                \qquad n=TM l_1 .
\]
Take \(b_0\ge1\) so large on the input sequence that \(b_0 a_4\to\infty\), using the variation constant of R324 §2. We then have a Laurent column \(R_0\in z^{-nQ}A^m\) with norm at most \(C\) on the torus and \(FR_0=1+o_{L^2(\rho_{22})}(1)\). This follows exactly as in R324 §5 by the Fejér mean of the frozen inverses, since the tail mass outside the variation arc is at most \(O(l_2/(Q l_1 a_4))\).

Add the old polynomial \((\bar\xi_1 u)^{l_1} P_{12}\) to the bracket requests in (AB4), with tolerance \(Q^{-3}\). Thus \(b_a=(\bar\xi_1 X(z,v_a))^{l_1}\) has conditional mean within \(Q^{-3}\) of \(c_*\) uniformly in \(z\), and is divisible by \(z^n\). Apply (BC9) with \(h=\lceil C_3 pQ\rceil\). The column
\[
                            B_* R_0
\]
is analytic, its \(p\)-norm is at most \(C(1+e^{-Q})\), and the residual has second norm at most \(\|1-FR_0\|_{L^2(\rho_{22})}+C e^{-Q}\). This proves the upper estimate for every finite \(p\) at depth one and also at depth two by ignoring the terminal variables. The input choices were independent of \(p\).

At depth two for the ambient budget repeat (AB5)–(AB8) with these specific changes. Take \(h=\lceil b_1 Q^2\rceil\) with \(b_1\ge1\) tending to infinity sufficiently slowly, fixed per input before \(l_1\). Divide \(b_a\) by \(z^n\) and approximate the resulting function on each intermediate edge by
\[
           \Theta(z,v)=\bar\xi_1^{l_1}\, v^{M l_1} y^{J l_1}
                                      D_0(x,y)
\]
where \(D_0\) is a contractive analytic polynomial within \(Q^{-3}\) of the \(l_1\)-st power of the auxiliary inner function. Here \(x=z^Tv,\ y=zv^T\). Its degrees relative to \(TM\) are as small as desired by enlarging \(M,T\) once the approximation is fixed. For the mean \(A=h^{-1}\sum\Theta(z,v_a)\) we have
\[
                    \|A-c_*\bar z^n\|_2\le h^{-1/2}+2Q^{-3}.
\]
Use the polynomial approximant of R324 §4 with \(c_*,Q\) in place of \(c,q\), error at most \(1/Q\). In (AB7) replace \(z^{TM}\) by \(z^n\). The degree of the polynomial approximant is known before the large monomial substitutions, so all negative powers are absorbed, as in (AB6)–(AB7). In particular the allowance at each intermediate variable is still \(TM\). The terminal factors have individual second error \(o(q_{\rm old}^{-3})\) by (AB3)–(AB4), which is \(o(1/h)\) for our choices. The recovered character has error at most
\[
                4(Q+1)(h^{-1/2}+2Q^{-3})+1/Q+o(1)=o(1).
\]
Thus we have a norm-one analytic approximation to \(\bar z^{nQ}\). Multiplying it by \(z^{nQ}R_0\) gives the required column at budget \(C\).

Finally \(Q/R\) is bounded above by a fixed-input multiple of \(b_0 C_1\), independently of increasing \(l_1\). Increase \(l_1\) sufficiently far at each input to have \(b_1(1+Q/R)^2=R^{o(1)}\), as well as the earlier required limits. This proves both upper bounds in (BC1) simultaneously. The freedom to choose the degree ratio after the input constants is essential to this logarithmic statement.

## 7. Scope

The comparison uses the **same** two cell laws on the first two edges and the same row at all exponents and counts for the individual input. For every fixed number of branches the testing error still tends to one. The estimates distinguish the large-count limits quantitatively. The lower bound (BC3) tests the full-law budget and does not transfer an estimate valid only for ambient bounds by formal interpolation. The calculations require no passage to physical bins on growing trees.

A further question is whether the finite-\(p\) construction can be carried out with analytic functions of the original pair, eliminating the sampling variables. Conditional products in (BC9) become polynomials in a conditional moment depending on \(z\), and averaging may introduce negative powers up to the sum of the branch degrees. The calculation does not remove those powers, prove the unrestricted estimate, or give strictness.
