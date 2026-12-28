# R381. Degree-free division for the inner derivative and normalized evaluation

27 December 2026. Endpoint. Working proof. Write \(C_B\) for the inner factor of the derivative of an arbitrary nonconstant finite Blaschke product \(B\). We obtain a uniform transfer
\[
                   C_B B^{n-1}=F G+B^D H,\qquad D\le K n
\]
for each fixed \(K\). There is no geometric hypothesis on the zeros or critical values. This has a vector version for the full normalized evaluation row of the finite model space. The proof uses a bounded subharmonic function and the Carleson integral of [R233 (ECI1)–(ECI3)](2026-12-26-exact-division-from-a-carleson-integral.md). The last section gives a sublogarithmic variant with extra copies of \(C_B\).

## 1. The normalized kernel and its curvature

Use \(x\) for either disk coordinate, \(y\) for the other, and Euclidean norms. Let \(B\) have degree \(d\ge1\). Its derivative has no zeros on the circle since there
\[
          x B'(x)/B(x)=\sum_{j=1}^d
                       \frac{1-|b_j|^2}{|1-\bar b_j x|^2}>0
\]
for the zeros \(b_j\), with multiplicities. The argument principle gives \(d-1\) interior critical points with multiplicity. Factor \(B'=C_B O\) by removing those zeros as a finite Blaschke product, so \(O\) is regular and zero-free on the closed disk. Use any analytic square root of \(O\).

Let \((e_j)_{j=1}^d\) be an orthonormal basis of \(K_B=H^2\ominus BH^2\). The entries are rational and regular on the closed disk by the elementary product decomposition in [021 §1](../../output/pdf/bidisk-corona-2026-12-24/notes/021-matrix-inverses-on-branched-covers.tex). Define
\[
  L(x)=\frac{1-|B(x)|^2}{(1-|x|^2)|O(x)|},\quad
  h(x)=\frac{(1-|x|^2)|B'(x)|}{1-|B(x)|^2},\qquad
  E(x)=\frac{(e_1(x),\ldots,e_d(x))}{\sqrt{O(x)}} .
\]
Projection of the disk kernel onto \(K_B\) yields
\[
   |E|^2=L,\qquad 0<L\le1,\qquad 0\le h\le1,\qquad |C_B|=h L .
                                                                  \tag{NED1}
\]
Indeed \(\sum |e_j(x)|^2=(1-|B(x)|^2)/(1-|x|^2)\), with boundary limit \(|B'|\). Apply the maximum principle to the normalized row and Schwarz–Pick to \(B\).

For any \(p>0\) and the ordinary Laplacian \(\Delta=4\partial\bar\partial\), direct differentiation gives
\[
 \Delta\log L=\frac{4(1-h^2)}{(1-|x|^2)^2},\qquad
 \Delta L^p\ \ge\ 4p L^p\frac{1-h^2}{(1-|x|^2)^2}.              \tag{NED2}
\]
There is no singular derivative term at critical points since \(\log |O|\) is harmonic. In particular \(L^p\) is bounded subharmonic even for arbitrarily small fixed \(p>0\).

Both \(L\) and \(h\) are unchanged by replacing \(B\) by a postcomposition \(a=\phi\circ B\) with any disk automorphism \(\phi\). This follows from the derivative formula, since the additional factor \(\phi'(B)\) is zero-free on the closed disk and \(1-|\phi(B)|^2=|\phi'(B)|(1-|B|^2)\). The corresponding \(C_a\) agrees with \(C_B\) up to a unimodular constant.

## 2. A uniform integral over many levels

Use normalized area \(dA\). The Carleson norm is the supremum of mass on \(S_I\) divided by normalized arc length \(|I|\), where the box has radial depth \(|I|\), including the whole disk. For integers \(D,n\ge1\), any \(a=\phi\circ B\) as above, \(0<r<1,\ p>0\), we have
\[
 \boxed{\quad
 \left\|\mathbf1_{\{|a|^D<r\}}\,
       L^p |a|^{n-1}\frac{dA}{1-|x|}\right\|_{\rm Carl}
                 \le C_r(1+p^{-1}+\log^+(D/n)).
 \quad}                                                         \tag{NED3}
\]
Constants are independent of degrees, locations, multiplicities and \(\phi\).

For any smooth subharmonic \(0\le U\le1\) on the disk the measure \((1-|x|^2)\Delta U\,dA\) has bounded Carleson norm. Indeed after the automorphism centered at any \(b\), integrating the radial mean formula up to radius tending to one shows
\[
           \int \log(1/|\phi_b(x)|)\Delta U(x)\,dA(x)\le2 .
\]
For an arc of length \(l\), choose \(b\) at depth \(l\) under its center. On the box \(1-|\phi_b(x)|^2\ge c(1-|x|^2)/l\) by the formula for this quantity, and \(\log(1/t)\ge(1-t^2)/2\). This proves the estimate. Taking \(U=L^p\) and using (NED2) handles the part of (NED3) multiplied by \(1-h^2\), at cost \(C/p\), even on the whole disk and without the \(|a|^{n-1}\) factor.

For the part with \(h^2\), drop \(L^p\). Where \(|a|\le1/2\) the estimate follows from the same subharmonic bound with \(U=|a|^2\), since \(h=(1-|x|^2)|a'|/(1-|a|^2)\). For \(|a|>1/2\) use dyadic \(k\ge2\) with
\[
           1/(2k)<1-|a|\le1/k .
\]
Only \(k\le C_r D\) occur on the indicated sublevel by \(1-r\le D(1-|a|)\). On each band,
\[
     \frac{h^2}{1-|x|}\le C(1-|x|^2)|(a^k)'|^2,\qquad
     |a|^{n-1}\le e^{-(n-1)/(2k)}.
\]
The first inequality uses \((1-1/k)^{k-1}\ge e^{-1}\). Apply the same subharmonic bound to \(|a^k|^2\) before summing. The scales \(k<n\) cost a constant by exponential decay, and the others cost \(O_r(1+\log^+(D/n))\), also at \(n=1\). This proves (NED3).

## 3. Algebraic consequences

Fix \(m,\delta\), let \(A=A(\mathbb D^2)\), take \(F\in A^{1\times m}\) with \(\delta\le |F|\le1\) on the closed bidisk. Let \(f\) take values in any finite-dimensional normed space, with entries in \(A\) and
\[
                   \sup_y \|f(x,y)\|\le L(x)^p |a(x)|^{n-1}.
\]
Then
\[
 \boxed{\quad
       f=F G+a^D H,\qquad
       \sup\left(\sum_{i=1}^m\|G_i\|^2\right)^{1/2}
                    +\|H\|_\infty
           \le C_{m,\delta}(1+p^{-1}+\log^+(D/n)).
        \quad}                                                   \tag{NED4}
\]
All entries are algebra functions. Use R233 (ECI2) with \(q=a^D,\ r=1/2\) and (NED3). To see the vector extension directly, its initial local disk inverse \(V\), near-zero cutoff \(\chi\) and comparison column \(W=(V,0)^{\mathsf T}\) are scalar arrays independent of \(f\). Form \(Y=f(\chi V,(1-\chi)/q)^{\mathsf T}\) entry by entry. Because \(f\) is analytic, each entry of \((\bar\partial_x Y)W^{\mathsf T}-W(\bar\partial_x Y)^{\mathsf T}\) is bounded in norm by \(C_{m,\delta}\) times the density in (NED3). The kernel (ECI3) gives the same boundary estimate by integration of the norm. Its scalar skew cancellation holds componentwise and the support of the data is compact in the open \(x\)-disk for each instance. The resulting column belongs to the algebra as there. Only the \(m+1\) scalar array indices cost constants. This proof also works if the stated domination on \(f\) holds only on the sublevel, provided \(\|f\|_\infty\le1\) everywhere.

In particular we may take
\[
              f=C_B a^{n-1}\quad\text{or}\quad f=E a^{n-1}
                                                                    \tag{NED5}
\]
with \(p=1\) and \(p=1/2\), respectively. The second statement gives **one array** with Euclidean norm bounded independently of \(d\), before choosing any scalarization of the model space. More generally any analytic vector of sup norm at most one times either target is allowed. At \(n=D=1\), for every fixed interior value \(c\) one has uniformly
\[
                  C_B=F G+\phi_c(B)H .
\]
It is the automorphism of \(B\) that occurs in the formula. Rewriting with \(B-c\) alone may cost \(1/(1-|c|)\). The columns can depend on \(c\).

There is also a moving-graph variant if \(t(y)\) is a disk algebra contraction with \(\|t\|_\infty\le r_0<1\). For either target in (NED5) with \(a=B\), replace \(a^D\) by \(q=(B^D-t)/2\) in (NED4), allowing dependence on \(r_0\). Indeed on the \(x\)-circle \(q_*\ge(1-r_0)/2\), and \(q_*<(1-r_0)/4\) implies \(|B|^D<(1+r_0)/2\). Use (ECI1) at this threshold and (NED3) at the latter radius. The same proof permits \(t=t(x,y)\) in the bidisk algebra of norm at most \(r_0\). Its lack of a uniform derivative bound at the circle is harmless because (ECI1) uses the interior Cauchy estimate.

**Checks.** For \(B=x^d\) the factor \(C_B=x^{d-1}\) up to phase and \(E=d^{-1/2}(1,x,\ldots,x^{d-1})\) in the power basis. The scalar target at \(a=B\) is \(x^{dn-1}\). For \(B=\phi_c(x^d)\), \(C_B\) is still \(x^{d-1}\) up to phase, including at very small nonzero \(c\). Dropping that factor from (NED5) with \(n=D=1\) would imply full uniform inversion by taking \(a=x^d,\ d\to\infty\) and normal families, followed by dilation and pairing correction for algebra parents. Even dropping it just at \(n=D=2\) would suffice by the shifted-power test of [R232 §3](2026-12-26-recursive-inner-tests-and-an-exactness-obstruction.md). In fact choose \(0<c<1/(2K)\) if both coefficients were bounded by \(K\), let \(a=\phi_c(x^d)\to-c\) and pass to bounded analytic limits. The pairing tends to \(-c-c^2 H\) of modulus at least \(c/2\). In (NED4) the high coefficient \(H\) need not contain \(C_B\). No division by this inner factor has been made.

## 4. Spending critical factors for a shorter power chain

There are constants \(K<\infty\) and \(0<\sigma<1\), depending only on \(m,\delta\), with the following property. Write \(C=C_B\), \(a=\phi\circ B\). Take \(1\le j<D\) integers and set
\[
       l=\lceil\log_2(D/j)\rceil,\qquad M=2+\lceil\log_2 l\rceil .
\]
Then
\[
 \boxed{\quad
   C^M a^j=F G+C^{M-1}a^{j+2D} H,\qquad
             \|G\|_\infty\le K l^\sigma,\quad\|H\|_\infty\le K .
       \quad}                                                     \tag{NED6}
\]
In particular the cost exponent can be below one with \(O(1+\log(1+\log(D/j)))\) extra copies of the inner derivative. The terminal coefficient retains all but one copy. There is no claim of a sharp coefficient here.

For \(k\ge1\), (NED4) with \(n=k+1\) and terminal exponent \(3k\) gives
\[
          C a^k=F G_k+a^{3k}H_k,\qquad
                \|G_k\|_\infty+\|H_k\|_\infty\le K_0.
\]
On the circle of \(x\) set \(P_k=a^{2k}H_k/C\). Thus \(|P_k|\le K_0\) there. These quotients are used **only on the torus**, always clearing the denominator to obtain algebra functions. For \(b\le2k\)
\[
             C^2 P_k(1-P_b)=F(a^{2k-b}H_k G_b).                \tag{NED7}
\]
Take the list \(j,2j,\ldots,2^{l-1}j,D\), padding at the end by repeats of \(D\) to \(2^{M-2}\) intervals. For consecutive list members \(u,v\), the difference \(C^2(P_u-P_v)\) lifts with a common bound using (NED7) twice. The same equation lifts all \(C^2 P_v(1-P_u)\) when \(u\le v\), including equality.

For an interval comprising \(2^t\) elementary intervals we lift \(C^{2+t}(P_u-P_v)\). If the middle member is \(b\), use the two previous columns for the halves, with coefficients
\[
          C(1-v_0)/(1+\lambda),\qquad C(1+v_0)/(1+\lambda),
          \quad v_0=\lambda(2P_b-1)
\]
respectively. Both coefficients belong to \(A\). The needed correction in the scalar target is
\[
   \frac{2\lambda C^{2+t}}{1+\lambda}
       [P_b(P_u-P_b)+(1-P_b)(P_b-P_v)] .
\]
This follows by expansion. It has a bounded lift by (NED7), since \(P_b(P_u-P_b)=P_b(1-P_b)-P_b(1-P_u)\) and the other term uses indices \(b,v\) in that order. The sum of the two coefficient moduli is at most
\[
               q=\frac{2\sqrt{1+\lambda^2(2K_0+1)^2}}{1+\lambda}.
\]
Take \(\lambda>0\) small so \(1<q<2\). The maximum column cost at depth \(t\) is bounded by \(q\) times the preceding cost plus a constant, so the final column \(J\) costs \(O(l^{\log_2 q})\). It lifts \(C^M(P_j-P_D)\). All equalities after clearing denominators hold throughout by the maximum principle. Finally use
\[
         G=C^{M-1}G_j+a^j J,\qquad H=H_D .
\]
This proves (NED6). The extra factors are needed in this argument to clear the polynomial weights at each depth. The sharper one-axis weights of R353 are not polynomials as written, so they cannot be substituted into these quotients without further work.
