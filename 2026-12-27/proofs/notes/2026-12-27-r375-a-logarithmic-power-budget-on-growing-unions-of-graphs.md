# R375. A logarithmic power budget on growing unions of arbitrary graphs

27 December 2026, endpoint. Working proof. We quantify [R173 (SGR1)](2026-12-26-sharp-cost-on-unions-of-graphs.md). The cost of multiplying the initial graph errors can grow exponentially with the number of graphs. We replace that product by one analytic choice of weights among the individual graph inverses. The sum of the absolute changes of these weights is logarithmic. A second family of polynomials imposes all graph factors exactly.

## 1. Result

Let \(A=A(\mathbb D^2)\), with Euclidean norms throughout. Fix \(m,\delta\) and \(s=S_w=S_z\). Let \(\delta\le |F|\le1\) on the closed bidisk, \(F\in A^{1\times m}\). For \(s\ge1\) fix
\[
                 \gamma>1-\frac2\pi\arcsin(1/s),\qquad \epsilon>0 .
\]
For any integer \(b\ge1\) and disk algebra contractions \(t_i(z)\), \(1\le i\le b\), there are algebra coefficients with
\[
 \boxed{\quad 1=FG+\left(\prod_{i=1}^b(w-t_i(z))\right)H,\qquad
     \|G\|_\infty\le C_{\epsilon,\gamma}[\log(2b)]^{1+\gamma},
     \qquad \|1-FG\|_\infty\le s+\epsilon .\quad}                 \tag{QUG1}
\]
The constant also depends on \(m,\delta\). There is no bound asserted on \(H\). The product is literal even at repeated graphs or contacts with the unit circle. If \(s<1\) use a uniform inverse. Under \(s=1\) the cost exponent in this result can be any number greater than one. In the special case of constant graphs [R366](2026-12-27-r366-analytic-weights-for-arbitrary-blaschke-delays.md) for interior constants gives the better power \(\gamma\). The same construction here works with any power transfer exponent at terminal bound \(s+\xi\) for all fixed \(\xi>0\).

Use [R353 (EOC1)](2026-12-27-r353-exponential-weights-at-many-ordered-cuts.md) in \(w\). For dyadic \(n=1,2,4,\ldots\), write \(r_1=0,\ r_n=n\) for \(n>1\). For any positive integer \(M\) we can take
\[
        q_n\in w^{Mn}A,\quad \|q_n\|_\infty\le s+\xi,\qquad
        w^{r_n}(1-q_n)=F G_n,\quad
        \|G_n\|_\infty\le C_{\xi,\gamma}[1+\log(1+M)]^\gamma .   \tag{QUG2}
\]
Indeed use terminal degree \(r_n+Mn\). Take \(q_n=0\) eventually for each individual row, by increasing the uniform bound by a fixed constant if necessary. To see this, first choose an approximate inverse of \(F\) on the first closed disk times the second circle with uniform norm \(C_{m,\delta}\) and arbitrarily small error. Use a disk inverse at each fixed circle point, patch by a continuous nonnegative partition on that circle, and take a Fejér approximation in \(w\). Multiplication by \(w^n\) for large \(n\) clears all negative frequencies. Choose the accuracy first so that correcting the resulting analytic error by one individual algebra inverse costs at most one. This proves the assertion. Disk algebra solutions with uniform bound here and below follow from the one-disk corona theorem by radial dilation and division by the pairing.

On the torus use \(v_i=t_i(z)/w,\ d_i=|1-v_i|,\ d=\min_i d_i\). The next two sections are estimates on the entire closed unit polydisk of \(v\). Every polynomial of total degree \(J\) in the \(v_i\) gives an algebra function after multiplication by \(w^J\). We will keep track of these powers separately.

## 2. A polynomial partition by angular scale

Given \(\xi>0\) there are polynomials \(\Theta_n(v)\) with
\[
 \begin{split}
 &\deg_{\rm tot}\Theta_n\le M n,\qquad
       \prod_i(1-v_i)\ \text{divides }\Theta_n,\qquad
       \sum_n\Theta_n=1_{\{d>0\}},\qquad
       \sum_n|\Theta_n|\le1+\xi,\\
 &\sum_{l>N}|\Theta_l|\le C_\xi (2b)^{C_\xi}(Nd)^{-\alpha}
                                    \quad (Nd\ge1).
 \end{split}                                                       \tag{QUG3}
\]
Here \(M\le C_\xi(2b)^{C_\xi}\) and \(0<\alpha<1/4\) depends only on \(\xi\). Indices in sums are dyadic. Constants denoted \(C_\xi\) can increase from line to line.

Take \(\alpha\) small and use the principal branch for
\[
     Z_n(v)=\left(1+n^{-\alpha}\sum_i(1-v_i)^{-\alpha}\right)^{-1},
\]
with value zero at \(d=0\). This is a polydisk algebra function by the common sector and continuity. For fixed \(d>0\) its path from zero to one as \(n\) runs from zero to infinity has length at most \(\sec^2(\pi\alpha/2)\). Indeed it is \(1/(1+r e^{i\theta})\) with \(r\) decreasing from infinity to zero and \(|\theta|\le\pi\alpha/2\). Integrate the derivative using \(|1+r e^{i\theta}|\ge(1+r)\cos\theta\). The initial increment from zero to \(Z_1\) has at most the corresponding path length. Choose \(\alpha\) so that the bound is at most \(1+\xi/2\).

We detail the truncation because a constant error at each angular scale would not suffice. Fix a nonnegative even Schwartz density \(\chi\) on the real line with Fourier transform supported in \([-1,1]\), using frequencies \(e^{itx}\). One can normalize the square modulus of the inverse transform of a nonzero smooth function supported in \([-1/2,1/2]\). For any polydisk algebra function define
\[
             T_R f(v)=\int_{\mathbb R} f(e^{it/R}v)\chi(t)\,dt .
\]
For \(R\ge1\) this is a contraction with polynomial output of total degree at most \(R\), by checking monomials and taking uniform limits.

For integer \(P\ge2\),
\[
 \begin{split}
   |T_{Pn} Z_n-Z_n|&\le C_\alpha P^{-\alpha},\\
   |1-T_{Pn} Z_n|+|1-Z_n|&\le C_\alpha b(nd)^{-\alpha}\qquad(nd\ge1).
 \end{split}                                                       \tag{QUG4}
\]
For the first bound move all variables by angular distance \(a=|t|/(Pn)\). If \(d\le2a\), use \(|Z_n|\le C_\alpha(nd)^\alpha\) before and after moving. Otherwise along the path the smallest distance is comparable to \(d\). With \(S=n^{-\alpha}\sum_i d_i^{-\alpha}\), the derivative in angle is at most \(C_\alpha S/[d(1+S)^2]\le C_\alpha (nd)^\alpha/d\). This gives the bound \(C_\alpha(na)^\alpha\) for the difference. For the second line retain angles with \(a\le d/2\), use the formula for \(Z_n\), and bound the omitted mass by the moment of \(\chi\). This proves (QUG4).

To impose zeros set \(N=Pn,\ r=1-1/N,\ J=\lceil N\log(20b)\rceil\), and
\[
      L_N(v)=1-\frac{1-r}{1-r^J}\sum_{j=0}^{J-1} r^j v^j,\qquad
      Z'_n=T_{Pn}Z_n\,\prod_i L_N(v_i).
\]
Then \(L_N(1)=0\) and \(\|L_N\|_\infty\le1+2r^J\). Indeed the infinite geometric version is \(r(1-v)/(1-rv)\) of norm at most one, and the probability coefficients change by \(2r^J\) in first norm. Also
\[
        |L_N(v)|\le C N |1-v|,\qquad
        |1-L_N(v)|\le C/(N|1-v|)
\]
by the first moment of the coefficients and the geometric formula. All partial products have bounded norm. It follows that, for \(x=nd>0\),
\[
 |Z'_n-Z_n|\le C_\alpha\left[
   \min(P^{-\alpha},b x^{-\alpha})
           +\min(1,x^\alpha)\min(1,b/(P x))\right].
\]
For small \(x\) use in addition \(|Z'_n-Z_n|\le C_\alpha(P x+x^\alpha)\), by the factor with smallest distance. The error sum is at most \(\xi/4\) by choosing \(P\) polynomially large in \(2b\) for fixed \(\xi\). Explicitly sum the small bound for \(x\le P^{-2}\). For \(P^{-2}<x\le P\) the first term costs \(O_\alpha(P^{-\alpha}\log(2P))\), and for \(x>P\) it costs \(O_\alpha(b P^{-\alpha})\). The second term over all \(x\) costs \(O_\alpha((b/P)^\alpha)\) for \(P\ge b\), by splitting at \(b/P,1\). At \(d=0\) the error is zero. Also \(|1-Z'_n|\le C_\alpha b x^{-\alpha}\) for \(x\ge1\). Taking \(\Theta_1=Z'_1,\ \Theta_n=Z'_n-Z'_{n/2}\) now proves (QUG3), including the degree bound since \(Pn+bJ\) is at most a polynomial in \(2b\) times \(n\).

## 3. Choosing a graph at successive scales

We need a different family with vector weights \(\Omega_{i,n}\). Put \(W_{i,1}=\Omega_{i,1}\) and \(W_{i,n}=\Omega_{i,n}-\Omega_{i,n/2}\) for \(n>1\). We claim there are polynomials of total degree at most \(n\) in \(\Omega_{i,n}\) with
\[
 \begin{gathered}
     \sum_i\Omega_{i,n}=1,\qquad \sum_i|\Omega_{i,n}|\le C,\qquad
           \sum_{i,n}|W_{i,n}|\le C\log(2b),\\
     \sum_{n>N}|W_{i,n}|\le C (N d_i)^{-\beta}
                                 \quad(Nd_i\ge1),\qquad
     |\Omega_{i,n}|\le C
               \left(\frac{1+nd}{1+nd_i}\right)^\beta,
                   \qquad \beta=1/4 .
 \end{gathered}                                                     \tag{QUG5}
\]

Take the normalized weights
\[
 g_i(x)=(1+x(1-v_i))^{-\beta},\qquad
 \omega_i(x)=g_i(x)/\sum_j g_j(x),\qquad
 \Omega_{i,n}=T_n(\omega_i(n)).
\]
The first two identities and bounds use the common sector. To control the discrete increments, fix the **same** \(t\) in all the integrals \(T_n\) and vary \(x\ge1\) continuously in
\[
     A_i=1+x(1-e^{it/x}v_i),\quad
     a_i=A_i^{-\beta},\quad f_i=a_i/\sum_j a_j .
\]
In the following estimates dots denote \(x\,d/dx\), and \(C_t\) may change but is bounded by a fixed polynomial in \(1+|t|\). Write \(h_i=(1+x d_i)^{-\beta}\), \(H=\sum h_i\). We have
\[
   |A_i|\asymp_{t}1+x d_i,\quad |f_i|\le C_t h_i/H,\quad
   |\dot A_i|\le x d_i+C t^2/x,\qquad |\dot A_i-A_i|\le 1+|t|.
\]
The comparison follows from \(\Re A_i\ge1\) and the triangle inequality in both directions. The third bound uses \(|1-e^{iy}+iy e^{iy}|\le y^2/2\) for real \(y\), by integrating the derivative. Thus for \(xd\le1\)
\[
    \sum_i|\dot f_i|\le C_t\left(\frac{-\dot H}{H}+\frac1x\right).
\]
Indeed differentiate the normalization and use
\(|\dot a_i|\le C_t h_i(xd_i/(1+xd_i)+1/x)\).
The integral against \(dx/x\) on this range is \(O(C_t\log(2b))\), since \(H\le b\) and \(H\ge2^{-\beta}\). Moreover for \(x d_i\ge1\) in that same range, individual differentiation gives \(|\dot f_i|\le C_t (xd_i)^{-\beta}\).

For \(xd\ge1\) the common scaling cancels. Use
\[
       |\dot a_i+\beta a_i|\le C_t h_i/(1+xd_i).
\]
It follows that \(\sum_i|\dot f_i|\le C_t/(xd)\), and
\[
           |\dot f_i|\le C_t\,\frac{h_i}{H xd}
                      \le C_t (xd_i)^{-\beta}.
\]
For the last bound use \(H\ge(1+xd)^{-\beta}\). Integrating over \(x\) on the dyadic intervals, then integrating \(C_t\) against \(\chi\), proves the asserted variation and individual tail. The last bound of (QUG5) follows directly from \(|f_i|\le C_t h_i/H\). These arguments include \(d=0\) by using just the first range.

## 4. The delayed column

Choose \(\xi>0\) small and use (QUG2) with \(M\) from (QUG3), enlarged to at least two. Write \(\Lambda=[\log(2b)]^\gamma\). On the torus put
\[
     Q=\sum_n\Theta_n q_n,\quad R=1-Q,
\]
and define
\[
                 T_i=\frac1b+\sum_{n\ge2} W_{i,n}q_n
                                 +(\Omega_{i,1}-1/b)q_1.          \tag{QUG6}
\]
Thus \(\sum_i T_i=1\). Equivalently \(T_i=\sum_n W_{i,n}q_n+(1-q_1)/b\). Both sums defining \(Q,T_i\) are finite and analytic by the degree bounds. The polynomial divisor in each \(\Theta_n\) implies
\(Q\in(\prod_i(w-t_i))A\) since multiplication by \(w^{Mn}\) clears also the powers from those factors. Also
\[
       \|Q\|_\infty\le (1+\xi)(s+\xi),\qquad
        \sum_i |T_i|\le C\log(2b).
\]

For each \(i\) take a disk inverse \(U_i(z)\) of \(F(z,t_i(z))\) with uniform bound, and write \(D_i=1-FU_i\). By [R168 (AS1)](2026-12-26-angular-sum-on-any-analytic-graph.md), applied to \(-F(z,w)U_i(z)\), we can approximate \(D_i\) to any prescribed uniform accuracy by a finite sum
\[
        D_i\simeq\sum_k D_{ik},\quad D_{ik}\in w^{r_k}A,\qquad
        |D_{ik}|\le C h(kd_i),\qquad h(x)=\min(x,1/x),\ h(0)=0 .
                                                                    \tag{QUG7}
\]
The initial index of (AS1) is here \(k=1\), using \(d_i\le2\). In particular \(\sum_k|D_{ik}|\le C\) on the torus, uniformly even in the choice of accuracy.

Let \(B\ge2\) be dyadic, of size at most \(C_\xi(2b)^{C_\xi}\) to be chosen below. Use (QUG2) again with delay multiplier \(M'=(M+3)B^2\), calling the functions \(p_k\) and columns \(J_k\). Both \(\|G_n\|_\infty,\|J_k\|_\infty\le C_{\xi,\gamma}\Lambda\).

We now show that \(R=F V+E\) with \(\|E\|_\infty\le\xi\), \(\|V\|_\infty\le C_{\xi,\gamma}\Lambda\log(2b)\). All estimates of absolute sums in the next steps are on the torus.

1. Use
\[
    R=F\left(R\sum_i U_i T_i\right)+R\sum_i D_i T_i .
\]
The column costs \(C\log(2b)\). Substitute (QUG7) with accuracy sufficiently small that the error after the sum is at most \(\xi/3\). Replace \(D_{ik}\) by \(D_{ik}p_k\). The difference is \(F\) times the analytic column
\(R\sum_{i,k} (D_{ik}/w^{r_k}) J_k T_i\), of norm at most \(C\Lambda\log(2b)\).

2. Inside \(R\sum_{i,k}D_{ik}p_k T_i\) replace \(T_i\) by \(\Omega_{i,Bk}\). Their difference is
\[
   (1-q_1)/b+\sum_{n\le Bk} W_{i,n}(q_n-1)
                        +\sum_{n>Bk} W_{i,n}q_n .
\]
The first two expressions after multiplication by \(D_{ik}p_k\) are \(F\) times analytic columns. Use \(G_1/b\) for the first, and \(-W_{i,n}G_n/w^{r_n}\) for the second, with those same multipliers. Indeed \(p_k\) supplies at least \(r_n+n\) powers for all retained \(n\). The summed column including \(R\) costs at most \(C\Lambda\log(2b)\) by (QUG5) and \(\sum_k|D_{ik}|\le C\). The tail for each \(i,k\) is bounded by \(C\log(2b)\min(1,(Bk d_i)^{-\beta})\) by (QUG5), where the minimum means one at zero. Multiplying and summing costs at most
\[
                   C b\log(2b) B^{-\beta}                       \tag{QUG8}
\]
in uniform error. Indeed \(\sum_k h(kd_i)(k d_i)^{-\beta}\le C\) for \(d_i>0\), by geometric summation. At zero all the \(D_{ik}\) vanish.

3. It remains to treat \(R\sum_{i,k} D_{ik}p_k\Omega_{i,Bk}\). In each term replace \(R\) by \(\sum_{l\le B^2 k}\Theta_l(1-q_l)\). This gives \(F\) times the analytic column
\[
           \sum_{i,k,\ l\le B^2 k}
                D_{ik}\,\frac{p_k}{w^{r_l}}\,
                       \Omega_{i,Bk}\Theta_l G_l .
\]
Indeed \(M'k\ge r_l+Bk+Ml\) by construction. Its norm is at most \(C\Lambda\log(2b)\) since \(\sum_l|\Theta_l|\le1+\xi\) and
\[
       \sum_{i,k}|D_{ik}|\,|\Omega_{i,Bk}|
           \le C\sum_i\sup_n|\Omega_{i,n}|
           \le C\log(2b)
\]
by (QUG5).

For the error of this replacement, if \(Bk d<1\), including \(d=0\), the difference of the two versions of \(R\) is bounded by a constant. On this range \(|\Omega_{i,Bk}|\le C(1+Bk d_i)^{-\beta}\) by (QUG5), so the summed error is at most \(C b B^{-\beta}\) as in (QUG8). If \(Bk d\ge1\), the full expansion \(R=\sum_l\Theta_l(1-q_l)\) holds by (QUG3). Its tail costs at most \(C_\xi(2b)^{C_\xi} B^{-\alpha}\) since \(B^2 k d\ge B\). The summed error on this second range is at most \(C_\xi(2b)^{C_\xi} B^{-\alpha}\) after increasing the polynomial. In particular one never expands \(R\) by the full series at \(d=0\).

Choose \(B\) dyadic polynomially large in \(2b\) at fixed \(\xi\), so that (QUG8) and the step 3 error together are at most \(2\xi/3\). This is consistent with the stated delay costs, since each power estimate uses the logarithm of a polynomial, independent of the angular indices. All retained columns are analytic finite sums. The total error \(E=1-Q-FV\) is analytic even though the estimates were made on the torus and some discarded expressions were Laurent expressions. Thus \(\|E\|_\infty\le\xi\) on the whole closed bidisk.

Finally \(1-E=Q+FV\). Divide by \(1-E\) in the algebra. The residual is \(Q/(1-E)\) and retains the product divisor, with norm at most \((1+\xi)(s+\xi)/(1-\xi)\). Choosing \(\xi\in(0,1/2)\) sufficiently small before all other parameters proves (QUG1).

## 5. Scope and checks

* Equal graphs give an actual multiple factor, without taking any limit through distinct graphs. For constant zero graphs this proof gives exponent \(1+\gamma\) where (EOC1) already gives \(\gamma\). The loss comes from absolute variation of the analytic choices of individual graph inverses.
* In step 2 the low angular increments are replaced only **after** inserting \(p_k\), and the same extra power clears both angular polynomials in step 3. Without that delay, the cancelled Laurent coefficients need not define analytic functions. Polynomial degrees and delay multipliers grow with \(b\), whereas the number of nonzero angular scales can depend on the particular parent. Neither their number nor any ratio between graph distances occurs in the budget.
* For dual tests \(D_F(\nu)\le\lambda\) as in R373, the residual has real mean at least \(1-C_{\epsilon,\gamma}\lambda[\log(2b)]^{1+\gamma}\). At \(s=1\) this supplies (CMR1) of [R371](2026-12-27-r371-common-mass-and-nearly-real-rank-on-arbitrary-laws.md) after normalization for such lists at sufficiently small fixed slack and sufficiently small displayed loss. In particular one can allow \(b\le \exp(\lambda^{-a})\) for any fixed \(a<1\), taking \(\gamma>0\) small first. The budget still grows. This neither handles arbitrary graph counts at one budget nor proves unrestricted quadratic approximation or strictness.
