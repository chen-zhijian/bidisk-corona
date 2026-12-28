# R385. Optimal averaging into the model commutant

27 December 2026. Endpoint. Working proof. We quantify a restriction on converting the analytic right inverses of [R383](2026-12-27-r383-logarithmic-matrix-inverses-on-all-finite-blaschke-covers.md) into commuting columns by universal linear maps. Left-module maps already suffice. Requiring the right-module identity as well forces a critical factor for inner parameters. For powers of an arbitrary finite Blaschke product we compute the exact two-sided cost and the one-sided cost up to absolute constants, including non-inner parameters. All these lower bounds concern the conversion procedure. They do not give lower bounds for corona inverses.

## 1. The conversion problem

Let \(B\) be a nonconstant finite Blaschke product of degree \(d\), \(K_B=H^2\ominus BH^2\), and write \(S(t)=S_B(t)\) as in [A021 (2)–(4)](../../output/pdf/bidisk-corona-2026-12-24/notes/021-matrix-inverses-on-branched-covers.tex). In its Wold representation multiplication by \(w\) is multiplication by \(S(t)\), and \(B(S(t))=tI\). The disk functional calculus at \(S(t)\) is completely contractive. Take holomorphic \(q:\mathbb D\to\mathbb D\), \(W=S(q(z))\), and scalar \(\psi\in H^\infty(\mathbb D)\).

Consider bounded analytic families of linear maps \(\Phi_z:M_d\to M_d\) such that for every \(T\in M_d\)
\[
    [\Phi_z(T),W]=0,\qquad \Phi_z(WT)=W\Phi_z(T),\qquad
                 \Phi_z(I)=\psi(W).                             \tag{BMA1}
\]
Write \(K_l\) for the infimum of \(\sup_z\|\Phi_z\|\) using the operator norm on \(M_d\). Write \(K_b\) for the infimum with \(\Phi_z(TW)=\Phi_z(T)W\) also required. The empty infimum is infinite. We give the same estimates if the norms of \(\Phi_z\) are completely bounded norms, by proving lower bounds for the stated norm and upper bounds at every matrix amplification.

If \(F(z,W)Y(z)=I\), apply (BMA1) to each block of \(Y\). The resulting column \(X\) has blocks commuting with \(W\), with
\[
        F(z,W) X(z)=\psi(W),\qquad
        \|X\|_\infty\le \sup_z\|\Phi_z\|_{\rm cb}\,\|Y\|_\infty .
                                                                  \tag{BMA2}
\]
Indeed the left identity applies to every polynomial in \(W\) and hence to analytic functions of \(W\) by the finite matrix calculus. The column bound uses one rectangular amplification.

## 2. Exact description for inner parameters

Use [R381 (NED1)](2026-12-27-r381-degree-free-division-for-the-inner-derivative.md), writing \(B'=C_B O_B\) with \(C_B\) the inner factor. For an orthonormal basis \(e_i\) of \(K_B\), put
\[
 E_B=\frac{(e_i)_i}{\sqrt{O_B}},\qquad
 D_B=\frac{(e_i^\#)_i^{\mathsf T}}{\sqrt{O_B}},\qquad
 e_i^\#(\zeta)=B(\zeta)\bar\zeta\,\overline{e_i(\zeta)}
                      \quad(\zeta\in\mathbb T).
\]
Here \(E_B\) is a row and \(D_B\) a column. The conjugation \(e\mapsto e^\#\) preserves \(K_B\). Indeed \(\bar B e\) has strictly negative Fourier indices, giving analyticity of \(e^\#\), and \(\bar B e^\#\) has strictly negative indices as well. It is an isometric involution. Thus both arrays are regular, have the same strictly positive length on the closed disk and have length one on the circle. By the boundary identity \(\sum|e_i|^2=|B'|\) and \(\zeta B'/B=|B'|\) there, one has
\[
 E_B D_B=C_B,\qquad E_B(w)S(B(w))=wE_B(w),\qquad
                    S(B(w))D_B(w)=wD_B(w).                     \tag{BMA3}
\]
The middle identity is evaluation. For the last, the reproducing kernel gives
\(\sum_i e_i(x)e_i^\#(w)=(B(x)-B(w))/(x-w)\), first for \(w\) on the circle and then by analyticity. At a regular fiber all other left eigenrows therefore annihilate \(D_B(w)\), proving the identity there. Continuity covers critical fibers.

For every nonconstant inner \(q\) we have
\[
 \boxed{\quad
 K_l=\inf_{E_B v=\psi}\|v\|_\infty,\qquad
 K_b=
 \begin{cases}
    \|\psi/C_B\|_\infty,& \psi/C_B\in H^\infty,\\
    \infty,&\text{otherwise}.
 \end{cases}\quad}                                               \tag{BMA4}
\]
Here \(v\) is a bounded analytic Euclidean column on the \(w\)-disk. Both right sides are upper bounds for arbitrary \(q\).

For the upper bounds take
\[
               \Phi_z(T)=[E_B(w)T v(w)]\,(W).                  \tag{BMA5}
\]
The bracket means the disk functional calculus in \(w\), fixing \(z,T\). Complete contractivity gives the promised estimate. In detail, at each \(w\) a block input is multiplied on the left and right by the amplified row and column. Use (BMA3) on the full \(w\)-disk and then \(B(W)=q(z)I\), so that each scalar entry \(S_{ij}(B(w))\) evaluates to \(W_{ij}I\). This proves (BMA1), including collisions. For the right identity take \(v=D_B\psi/C_B\).

For necessity first take \(q(z)=z\). At \(z=B(w)\), commutation implies
\[
     E_B(w)\Phi_{B(w)}(T)=u_T(w) E_B(w),\qquad
                     |u_T(w)|\le K\|T\| ,
\]
initially for regular values with simple eigenrows, where \(K=\sup_z\|\Phi_z\|\). Division by any locally nonzero coordinate of \(E_B\) gives analytic continuation across the exceptional set. For fixed \(w\), the functional \(T\mapsto u_T(w)\) satisfies \(u_{S(B(w))T}(w)=w u_T(w)\). On each input column this forces a multiple of the same left eigenrow on regular fibers. Thus \(u_T=E_B T v\) for an analytic column \(v\), recovered locally by division using matrix units and a nonzero entry of \(E_B\). Taking the norm over all \(T\) gives \(|E_B||v|\le K\). Since \(|E_B|\to1\) uniformly at the circle for this fixed product, \(\|v\|_\infty\le K\) by the maximum principle. The identity on \(I\) gives \(E_B v=\psi\). With the right identity, \(S(B(w))v(w)=w v(w)\) as well. Thus \(v=D_B h\) with \(h\) analytic by the same argument, \(\|h\|_\infty\le K\) and \(\psi=C_B h\). In fact these computations classify the maps for \(q(z)=z\), since their values on regular fibers are determined by all the left eigenrows.

For general inner \(q\) let \(p=\alpha\circ q\) with \(\alpha\) a disk automorphism taking \(q(0)\) to zero. The isometry \(J:H^2\to H^2,\ Je_n=p^n\) compresses analytic multipliers by
\[
             J^*M_fJ=M_{\mathcal T f},\qquad
             \mathcal T f(t)=\sum_{k\ge0}\langle f,p^k\rangle t^k .
\]
Indeed \(\langle f p^j,p^i\rangle=\langle f,p^{i-j}\rangle\) for \(i\ge j\), and vanishes otherwise. Compression is contractive, preserves constants and \(\mathcal T(f\,g(p))=(\mathcal T f)g\) by \(M_{g(p)}J=JM_g\). Apply it to each entry of \(\Phi_z(T)\) and evaluate at \(t=\alpha(z)\). Testing on fixed matrices \(T\) and unit vectors preserves the norm bound. Factors depending on \(q\) alone have become the same factors with argument \(z\), including in the input \(WT\) by linearity and expansion in matrix units. The resulting family works for \(q(z)=z\). This proves (BMA4).

## 3. Partial critical targets

Let \(V\) be a nonconstant inner divisor of \(B\). Choosing a basis beginning with one for \(K_V\) gives the solution of \(E_B v=C_V\)
\[
           v=\binom{\sqrt{O_B}\,D_V/\sqrt{O_V}}{0},\qquad
     \|v\|_\infty=\max_{\mathbb T}\sqrt{|B'|/|V'|}.              \tag{BMA6}
\]
The norm follows from the circle values. Thus (BMA2) applies with only the critical factor of a divisor whose boundary derivative dominates a fixed fraction of the total. Formula (BMA5) also gives an actual scalar column \(G_i(z,w)=E_B(w)Y_i(z)v(w)\) with the same bound, with \(G_i(z,W)=X_i(z)\).

For the rest of the proof write \(B=U^N\) with \(U\) an arbitrary nonconstant finite Blaschke product, \(1\le j\le N\) and
\[
              \psi=C_U U^{j-1},\qquad a=\inf_{z\in\mathbb D}|q(z)|.
\]
Fix the phase of \(C_{U^j}\) to be \(\psi\). We obtain
\[
 \boxed{\begin{split}
  K_l&\asymp\min\{\sqrt{N/j},1/a\},\\
  K_l&=\sqrt{N/j}\qquad\text{if }q\text{ is inner},\\
  K_b&=\frac{j}{N}+\frac{N-j}{Na}.
 \end{split}}                                                   \tag{BMA7}
\]
Use \(1/0=\infty\), with the last summand taken as zero at \(j=N\). All comparison constants are absolute. The upper bound \(\sqrt{N/j}\) follows from (BMA6) with \(V=U^j\). For \(a>0\) use the two-sided map with target \(C_{U^N}=C_U U^{N-1}\) followed by multiplication by \(U(W)^j/q(z)\). This gives the upper bound \(1/a\).

For inner \(q\), (BMA4) gives an exact lower bound. In the basis from \(K_{U^N}=\bigoplus_{b=0}^{N-1}U^b K_U\) one has \(E_B=N^{-1/2}(U^b E_U)_{b=0}^{N-1}\), choosing consistent square roots. There is a unit vector \(g=C_U f\in K_U\) with \(f\in K_U\). Indeed \(C_U H^2\) has codimension \(\deg U-1\), and if \(C_U f\in K_U\) then \(f\perp U H^2\) by inner multiplication. Multiply \(E_B v=\psi\) by \(f\) and project onto \(K_{U^j}\). The right side is \(U^{j-1}g\) of norm one and the blocks \(b\ge j\) on the left disappear. The row of remaining blocks has pointwise norm at most \(\sqrt{j/N}\), giving \(1\le\sqrt{j/N}\|v\|_\infty\).

## 4. The lower bounds at a single parameter

Fix \(t=q(z)\) and set \(J=J_t\) on \(\mathbb C^N\) by \(Je_b=e_{b+1}\) for \(b<N-1\), \(Je_{N-1}=t e_0\). In the preceding basis,
\[
                  U(W)=J\otimes I_{K_U}.
\]
This follows directly from the Wold representation. More generally the \((i,k)\) entry of \(W\) in the \(K_U\) index is \(S_U(\cdot)_{ik}(J)\). Indeed grouping the powers of \(U\) by residues modulo \(N\) is the Wold representation for the power map on the \(U\) variable. By the same argument \(C_U(W)\) has entries \([C_U(S_U(\cdot))_{ik}]\,(J)\).

Use \(f,g\) from §3. The scalar function \(g^* C_U(S_U(u)) f\) equals one on the disk, by contractivity and its value one at \(u=0\), where the calculus compresses multiplication to \(K_U\). Therefore the map
\[
        \Lambda(T)=(I\otimes g^*)\,\Phi_z(T\otimes I)\,(I\otimes f)
\]
has no greater norm, commutes in its output with \(J\), is left-equivariant for \(J\), and sends \(I\) to \(J^{j-1}\). It preserves right equivariance when imposed. We now work solely with \(J\).

For the left bound average over phases \(\omega^N=1\) the maps
\[
      T\longmapsto \omega^{-(j-1)} R_\omega
          \Lambda(R_\omega^* T R_\omega) R_\omega^*,\qquad
                         R_\omega e_b=\omega^b e_b.
\]
All requirements persist since \(R_\omega J R_\omega^*=\omega J\). Denote the average by \(\Lambda_0\), with norm \(K\). As \(J\) is cyclic, each commuting matrix is a polynomial of degree below \(N\) in \(J\), determined by its first column. With \(E_{ib}\) the matrix units, the averaging and left equivariance give
\[
 \Lambda_0(E_{ib})=c_b J^{i+j-1-b+N\mathbf1_{b\ge j}},\qquad
        \lambda=\sum_{b<j}c_b,\qquad
                1-\lambda=t\sum_{b\ge j} c_b .
\]
Applying this to the partial shift \(\sum_{b\ge j} E_{b-j,b}\) gives \(|1-\lambda|\le |t|K\), since \(\|J^{N-1}\|=1\).

Let \(P_j\) project onto the first \(j\) basis vectors. Then \(\Lambda_0(P_j)=\lambda J^{j-1}\). Take \(|\xi|=1\) with \(\xi^N t\ge0\) real and put \(A=\sum_{b=0}^{N-1}\xi^b J^b\). The first \(j\) columns have lengths at most \(\sqrt N\), so \(\|A P_j\|\le\sqrt{Nj}\). Also \(\|A J^{j-1}\|\ge (N-j+1)/2\). To see this, conjugate \(\xi J\) by the diagonal unitary with entries \(\xi^b\) to get \(J_{|t|}\). Up to a scalar phase the resulting matrix is nonnegative with all entries on and below the diagonal of offset \(j-1\) at least one. Test the first \(N-j+1\) inputs and last \(N-j+1\) outputs on normalized constant vectors. Left equivariance on \(AP_j\) thus gives \(K\ge|\lambda|\sqrt{N/j}/4\) when \(j\le N/2\). Together with the estimate on \(1-\lambda\), this gives \(K\ge (4\sqrt{j/N}+|t|)^{-1}\). For \(j>N/2\) use \(K\ge1\). Taking the supremum over the parameters proves the first line of (BMA7).

For the two-sided bound, \(E_{ib}=J^i E_{0,N-1}J^{N-1-b}\) implies
\[
        J^{j-1}=N J^{N-1}\Lambda(E_{0,N-1}) .
\]
At \(t=0\) this is impossible for \(j<N\) by the range of \(J^{N-1}\). At \(t\ne0\) the identity determines the map uniquely on all matrix units. It is
\[
       \Lambda(T)=\frac1N\sum_{k=0}^{N-1} J^k T J^{j-1-k}.      \tag{BMA8}
\]
Indeed the sum commutes with \(J\) by \(J^N=tI\), has both module identities and the prescribed value on \(I\). Its norm is exactly \(j/N+(N-j)/(N|t|)\). The triangle inequality gives this upper bound since negative powers involved have norm \(1/|t|\). To attain it, send the distinct unit vectors \(e_{(j-1-k)\bmod N}\) by a unitary \(T\) to \(e_{N-1-k}\), multiplying the latter by the phase \(t/|t|\) when \(k\ge j\). Each summand on \(e_0\) then contributes its full norm in the direction \(e_{N-1}\). For \(j=N,t=0\) the norm lower bound one suffices.

## 5. The matching two-sided construction

When \(a>0\) use (BMA8) with \(J\) replaced by \(A=J\otimes I=U(W)\) and \(T\) acting on the full space. For \(j=N\) this works even at zero since no exponent is negative, and the commutation follows by continuity. This first map has the same upper bound at every amplification and lands in the commutant of \(A\). It intertwines left and right multiplication by \(W\), since \(A\) commutes with \(W\).

For its output \(X=[X_{ik}]\), indexed by \(K_U\) with \(N\)-square entries, each \(X_{ik}\) commutes with \(J\), hence is a polynomial in \(J\). Apply the second map
\[
           X\longmapsto
     \sum_{i,k}(E_U)_i(W)\,(X_{ik}\otimes I_{K_U})\,(D_U)_k(W).
                                                                  \tag{BMA9}
\]
It is completely contractive by the row and column bounds and amplification of \(X\). All output terms commute with \(W\), since \(X_{ik}\otimes I\) is a polynomial in \(U(W)\). For left multiplication by \(W\), the block entries of \(W X\) use \(S_U(\cdot)_{ih}(J) X_{hk}\). In (BMA9) the first factor tensored by the identity is \(S_U(\cdot)_{ih}(U(W))\). The middle identity of (BMA3) for \(U\), evaluated at \(W\), now gives the desired left identity. The last identity of (BMA3) gives the right one. The value on \(A^{j-1}\) is \(C_U(W)U(W)^{j-1}\). Both maps are analytic in \(z\) whenever used here. This proves the final line of (BMA7).

## 6. Implication and limit for the inverse

For \(B=U^N\), [R383 (LCV2)](2026-12-27-r383-logarithmic-matrix-inverses-on-all-finite-blaschke-covers.md) costs at most \(C_\delta\log(2\deg U)\), since apart from zero every critical value is an \(N\)-th power of a critical value of \(U\). Thus (BMA2) gives a commuting analytic solution of
\[
        F(z,W)X=C_U(W)U(W)^{j-1},\qquad
        \|X\|_\infty\le C_\delta\log(2\deg U)
                              \min(\sqrt{N/j},1/a).             \tag{BMA10}
\]
This uses the full open-bidisk bounds \(\delta\le |F|\le1\), with any finite row length and Euclidean norms. In particular the power fraction can be any fixed positive number, uniformly in \(N\). For \(U(w)=w\), \(q(z)=z\), \(j=1\), every linear conversion as in (BMA1) costs at least \(\sqrt N\). Yet the actual commuting right inverse has a uniform bound by solving the disk equation for \(F(w^N,w)\) and evaluating at \(W\), as \(W^N=zI\). This comparison shows why (BMA7) cannot by itself obstruct any inverse bound.

## 7. Improving the power dependence with an additional scalar column

Fix now \(m,\delta\). Take \(s=S_w\ge1\), \(\gamma>1-(2/\pi)\arcsin(1/s)\). For \(s<1\) uniform division already gives commuting solutions with a uniform bound. In the same setting \(B=U^N\), \(1\le j\le N\) there is a commuting analytic column \(Z\) satisfying
\[
 \boxed{\quad
 F(z,W)Z=U(W)^{j-1},\qquad
 \|Z\|_\infty\le C_{m,\delta,\gamma}
          \big\{\log(2\deg U)+[1+\log(N/j)]^\gamma\big\}.
 \quad}                                                         \tag{BMA11}
\]
This removes the factor \(C_U(W)\) as well as improving the small-fraction dependence. We use the one-axis [R366 (DAG1)](2026-12-27-r366-analytic-weights-for-arbitrary-blaschke-delays.md). The additive estimate of [R384 (ASC1)](2026-12-27-r384-additive-scalar-division-on-finite-blaschke-covers.md) addresses a stronger scalar residual requirement at \(j=1\). Here no estimate on a residual off the graph is required, and we retain the fraction \(j/N\).

First use an algebra parent with the closed-bidisk gap. Write \(P=U^{j-1}\), \(Q=C_B=C_U U^{N-1}\). If \(Q\) is constant use (BMA10) at \(j=N=1\). Otherwise apply (DAG1) with any fixed positive slack, say one, and an exponent \(\gamma'\) strictly between \(1-(2/\pi)\arcsin(1/s)\) and \(\min(1,\gamma)\). List each occurrence of a zero of \(U\) with preceding multiplicity \(j-1\) and additional multiplicity \(N-1\), omitting that list if \(N=1\). List the \(\deg U-1\) critical points of \(U\) with multiplicity, each with preceding multiplicity zero and additional multiplicity one. Repetitions are allowed. Thus the parameter in (DAG1) satisfies
\[
            T^\alpha\le(\deg U)((N-1)/j)^\alpha+\deg U-1 .
\]
We obtain \(P=F G+P Q H\), with \(\|H\|_\infty\le s+1\) and \(\|G\|_\infty\le C_{m,\delta,\gamma}[1+\log(\deg U)+\log(N/j)]^{\gamma'}\). Take \(X\) from (BMA10) at the full index \(N\), so its target is \(Q(W)\). Use
\[
               Z=G(z,W)+X\,P(W)H(z,W).
\]
Complete contractivity gives (BMA11). The argument also gives the additive bound with \(C_\delta\log(2\deg U)\) replaced by any available bound for the initial matrix right inverse in (BMA2), keeping the full \(\gamma'\)-power term for \(G\).

For a bounded analytic open-bidisk parent apply the scalar step to \(F(rz,rw)\), then take locally uniform limits of \(G,H\) for the fixed \(U,N,j\). This gives the same identity and bounds in \(H^\infty\). Now use the matrix inverse for the original parent in (BMA2). No continuity of \(q\) at the boundary has been used. A remaining test is to improve (BMA11) when \(q\) approaches zero and \(j/N\) is small. At \(q=0,\ U(w)=w,\ j=1\) a uniform bound would already imply the full theorem by the commuting model criterion of A021.

## 8. The critical-point condition for uniform left-module conversion

For arbitrary \(B\) let \(a_i\) be its critical points in the disk, with multiplicities. Define the packing quantity and the minimum length squared by
\[
   D_x=\sum_i(1-\rho(x,a_i)^2),\quad D=\sup_{x\in\mathbb D}D_x,\qquad
   l=\inf_{x\in\mathbb D}L(x),\qquad L=|E_B|^2 ,
\]
where \(\rho\) is pseudohyperbolic distance. Then
\[
  \boxed{\qquad c\,\frac{e^{-D_x/2}}{1+D_x}\le L(x)\le
                   \frac{C}{1+D_x}.\qquad}                     \tag{BMA12}
\]
Consequently for \(\psi=1\) and inner parameters the costs \(K_l\) of any family are uniformly bounded exactly when \(D\) is uniformly bounded. Necessity follows by testing \(E_B v=1\) at points of small length. Sufficiency uses the disk corona bound for Euclidean rows independent of length, as in A021, and (BMA4). The upper bound applies to all parameters. In particular a bound on this critical-point packing **and** a bound on the relevant critical-value packing of R383 (LCV2) give uniform commuting right inverses.

For the proof center the variable at any \(x\) by a disk automorphism. The quantities \(L,h\) of R381 compose with this automorphism since its derivative is zero-free on the closed disk, its modulus transforms the hyperbolic metric, and the inner derivative factor simply composes up to phase. Denote the new critical points by \(b_i\), with \(D_x=\sum_i(1-|b_i|^2)\). By (NED2),
\[
       0\le\Delta\log L\le \Delta\log(1/(1-|w|^2)).
\]
Taking circular means at radius \(r\in(0,1)\) and using \(L\ge |C_B|\) in these coordinates gives
\[
       -\log L(0)\le \log(1/(1-r^2))+
            \sum_i-\log\max(r,|b_i|)\le \log(1/(1-r^2))
                           +D_x/(2r^2).
\]
Here the mean of the logarithm of a Blaschke factor is \(\log\max(r,|b_i|)\), and \(-\log u\le(1-u^2)/(2r^2)\) for \(r\le u\le1\). Take \(r^2=(1+D_x)/(2+D_x)\) for the lower bound.

For the upper bound suppose \(D_x>1\). Write \(b(r)\) for the circle mean of \(-\log L\) and \(H(r)\) for the circle mean of \(h^2\). At \(|w|=r\),
\[
  \frac{(1-r^2)D_x}{4}\, h(w)^2
     \le -h(w)^2\log |C_B(w)|^2
     \le 2(-\log L(w))+1 .
\]
The first inequality follows from the product formula and \(1-\rho(w,b_i)^2\ge(1-r^2)(1-|b_i|^2)/4\). The second follows from \(|C_B|=hL\), using \(0\log 0=0\). Thus \(H(r)\le8(b(r)+1)/(D_x(1-r^2))\). Put \(t=-\log(1-r^2)\). By (NED2) and the radial mean formula,
\[
  -\frac{db}{dt}=1-
       \frac{\int_0^r H(u)\,u(1-u^2)^{-2}\,du}
            {\int_0^r u(1-u^2)^{-2}\,du} .
\]
In particular \(0\le-db/dt\le1\), so \(e^t(b(r)+1)\) is increasing. Hence the preceding fraction is at most \(8(b(r)+1)/(D_x(1-r^2))\). Set \(X=D_x e^{-t}\), \(v(X)=b(r)+1\). We obtain
\[
  v'(X)+\frac8{X^2} v(X)\ge \frac1X,\qquad
  e^{-8/D_x}v(D_x)\ge
       \int_1^{D_x} e^{-8/X}\frac{dX}{X}\ge \log D_x-8 .
\]
The endpoint at \(r=0\) follows by continuity. Since \(v(D_x)=1-\log L(0)\), this proves the upper bound in (BMA12). It has the correct order at the origin for \(B(w)=w^n\).

The exponential in the lower estimate cannot in general be replaced by an inverse polynomial. Fix \(0<c<1\) and let
\[
             B(w)=w\frac{w^n-c}{1-cw^n}.
\]
At zero \(L(0)=1/|O_B(0)|\le C_c/n\), since on the circle \(|B'|=1+n(1-c^2)/|1-cw^n|^2\) and \(O_B\) has no zeros. The critical points are the \(n\) roots of \(w^n=s_n\), where the smaller root \(s_n\) of
\[
      c s^2-[1+c^2+n(1-c^2)]s+c=0
\]
lies in \((0,1)\) and is comparable to \(1/n\) for fixed \(c\). Set \(r=s_n^{1/n}\). Summing the Poisson kernels of these equally spaced points gives
\[
      D_x=n(1-r^2)\frac{1-|x|^2}{1-r^2|x|^2}
                         \frac{1-s_n^2|x|^{2n}}{|1-s_n x^n|^2}.
\]
The last factor is \(1+O_c(1/n)\) uniformly. The middle factor is at most one and equals one at zero. Since \(n(1-r^2)=2\log n+O_c(1)\), we get \(D=2\log n+O_c(1)\). Even with an additional inverse polynomial in \(1+D\), the exponent \(1/2\) in the lower bound of (BMA12) cannot be decreased. Meanwhile every critical value has modulus \(r|s_n-c|/(1-cs_n)\), tending to \(c\). Thus the critical values stay in a fixed compact subdisk and A021 gives a uniform initial matrix bound. For inner \(q\), even in this example the unweighted left-module conversion costs at least \(c'\sqrt n\), with \(c'>0\) depending on \(c\).

As a separate consequence for R381, take \(p=1/(1+D)\) in (NED3)–(NED4). By (BMA12) the factor \(L^p\) is uniformly bounded below. After rescaling, (NED4) for targets dominated by \(|a|^{n-1}\) alone therefore costs \(C_{m,\delta}(1+D+\log^+(D_0/n))\), where \(D_0\) is the terminal exponent. This uses critical points with multiplicity. There is no uniform bound on \(D\) in the unrestricted question.
