# R540. One projection bound for many changing bases

28 December 2026. Endpoint. Working proof. We amplify the fixed-degree conclusion of R366. The auxiliary dimensions may grow arbitrarily fast, and several unrelated orthonormal bases may be used in the same projection. The proof uses tangential disk interpolation after enlarging the input of the adjoint by a small orthogonal summand. This avoids any lower condition number assumption within the groups being interpolated.

## 1. Statement

Use the setting of R337 §1. Thus the ambient spaces are varying \(H^2(W)\), \(C(t):V_0\to W\) is analytic of norm at most one, and \(K(E)\) is the kernel of the ultraproduct of the adjoints of multiplication by \(C\otimes I_E\). Here \(E\) is any sequence of finite dimensional auxiliary Hilbert spaces, with the spaces of vectors taken **after** amplification. Write \(T_L=M_L^*\). Numerical maps between auxiliary spaces act on the indicated factors. The kernel is carried into the corresponding kernel by any uniformly bounded moving \(T_L\) in the auxiliary variables. This follows from multiplication in separate tensor factors. Write
\[
    k_a(t)=\sqrt{1-|a|^2}/(1-\bar a t),\qquad
    \beta_a(t)=(t-a)/(1-\bar a t).
\]

Assume the following for some \(0\le b<1\) and **every fixed** \(D<\infty\). For any moving orthogonal sum \(E'=\bigoplus_c E'_c\) and lists \(A_c\) of at most \(D\) disk points, the ambient orthogonal projection onto the ultraproduct of
\[
       \bigoplus_c \operatorname{span}\{k_a:a\in A_c\}
                              \otimes W\otimes E'_c
\]
has restriction to \(K(E')\) of norm at most \(b\). Call this (MP1). The number of groups may grow.

For example take regular bidisk tests with \(z\) pure, \(C\) the Wold multiplier of the row \(F\) of length \(m\), \(\delta\le|F|\le1\) on the closed bidisk, and \(s=S_z(m,\delta)\ge1\). Then
\[
                         b=(1-s^{-2})^{1/2}                       \tag{MP2}
\]
works. Indeed apply R366 (DAG1) with \(P=1,\ Q_c=\prod_{a\in A_c}\beta_a(z)\), separately to each group. For fixed \(D\) and any \(\epsilon>0\) the budgets are bounded independently of all choices. Hence for \(x\in K(E')\),
\[
       \|x\|\le(s+\epsilon)\|(\bigoplus_c T_{Q_c})x\|.
\]
Empty groups use \(G=0,H=1\). The adjoints are coisometries and their kernels contain the spaces in (MP1). Take \(\epsilon\downarrow0\). The same proof works with \(w\) as the shift.

Define \(\mathcal V(E)\) as the closed linear span in the ambient ultraproduct of
\[
     v=(I\otimes U)\sum_i k_{a_i}\otimes w_i\otimes e_i ,
     \qquad \sum_i\|w_i\|^2\le1,\quad \|U\|\le1 ,                \tag{MP3}
\]
with arbitrary finite moving lists, \(e_i\) orthonormal, \(U\) numerical into \(E\). Fixed finite linear combinations are of the same form allowing a fixed bound on the coefficient norm, by concatenating the lists and rescaling. We prove
\[
             \boxed{\ \|P_{\mathcal V(E)}|_{K(E)}\|\le b.\ }       \tag{MP4}
\]
In particular we can take the span over **all** choices of bases before computing the angle. Applying (MP1) separately to different presentations of the inputs would not give (MP4).

## 2. Grouping disk points

We give the details for generators (MP3) since homogeneity and closure then suffice. All errors below can be made arbitrarily small uniformly before the ultraproduct. Fix a desired error and first move each \(a_i\) to a grid so that \(\|k_{a_i}-k_{a'_i}\|\) is at most this error. In the depth strip \(2^{-l-1}<1-|a|\le2^{-l}\), \(l\ge0\), use a bounded number of radial subdivisions and angular mesh comparable to a sufficiently small fixed multiple of \(2^{-l}\). This works by the kernel inner product formula, or the derivative bound \(C/(1-|a|)\) on the normalized kernel. The error in (MP3) is bounded by the same number by orthogonality before \(U\). Merge identical points to write
\[
     v=\sum_i k_{a_i}\otimes (I_W\otimes U_i)v_i,\qquad
     v_i\in W\otimes E_i,\quad
     \sum_i\|v_i\|^2\le1,\quad \sum_i U_i U_i^*\le I_E.           \tag{MP5}
\]
There are at most \(A\) distinct points in any arc of length \(2^{-l}\) in strip \(l\), for \(A\) depending only on the grid.

Given \(\eta>0\), after discarding points of total \(\sum\|v_i\|^2\) at most \(\eta^2\), partition the remainder into clusters of bounded cardinality \(D\) so that
\[
 \sup_j\sum_{\substack{i:\ l_i\le l_j\\c(i)\ne c(j)}}
                    |\langle k_{a_i},k_{a_j}\rangle|^2\le\eta^4. \tag{MP6}
\]
The cardinality bound may depend on \(\eta,A\). To verify this, for \(l_i=l\le l_j\) the summand is bounded by
\[
     C 2^{l-l_j}(1+2^l\operatorname{dist}(\theta_i,\theta_j))^{-2},
\]
where angles use circle distance. Summing first within strips shows that gaps at least \(L\) cost \(O(A2^{-L})\), and within smaller gaps angular distances greater than \(M2^{-l}\) cost \(O(A/M)\). Choose \(L,M\) sufficiently large. Delete \(L\) consecutive strips per period \(H\gg L/\eta^2\), with a uniformly random shift on the integers. In each remaining run starting at \(l_0\), partition the circle into equal arcs of length comparable to \(B2^{-l_0}\) with random rotation, or use the entire circle if that length reaches one. Delete points within \(M2^{-l_0}\) of any partition endpoint, using no endpoints in the entire-circle case. Take \(B\gg M/\eta^2\). The expected discarded weight is at most \(\eta^2\). Use a good choice and take one cluster per remaining arc and run. Its cardinality is bounded by \(C A(1+B)2^H\). The deleted part has norm at most \(\eta\) by (MP5). This proves the claim, including the case of a truncated first run.

## 3. Contractive analytic separation of the clusters

Write \(D_0=\bigoplus_i E_i\) on the retained list, with isometric embeddings \(J_i:E_i\to D_0\). Put \(E'=\bigoplus_c E\), with embeddings \(I_c:E\to E'\). Consider the assignment
\[
   k_{a_i}\otimes(U_i u\oplus 2\eta J_i u)
          \longmapsto k_{a_i}\otimes I_{c(i)}U_i u ,
                        \qquad u\in E_i.                        \tag{MP7}
\]
The difference of the two squared norms on a sum is \(4\eta^2\sum_i\|u_i\|^2\) plus the off-cluster part of the input Gram form. Its absolute off-cluster contribution is at most \(2\eta^2\sum_i\|u_i\|^2\). Indeed orient each pair with \(l_i\le l_j\), breaking ties in a fixed order. Cauchy–Schwarz bounds the sum of the absolute cross terms before doubling by
\[
  \left(\sum_{i,j}\|U_j^* U_i u_i\|^2\right)^{1/2}
  \left(\sum_j\|u_j\|^2
      \sum_{\substack{i:\ l_i\le l_j\\c(i)\ne c(j)}}
                   |\langle k_{a_i},k_{a_j}\rangle|^2\right)^{1/2}.
\]
The first factor is at most \((\sum\|u_i\|^2)^{1/2}\) by (MP5).

Consequently (MP7) is the action of \(S=T_L\) for a disk analytic contraction \(L:E'\to E\oplus D_0\). Here is a proof of that interpolation step. Denote the input and output coefficient maps in (MP7) by \(P_i,Q_i\). Positivity just proved gives maps \(R_i\) into a common space such that
\[
      P_i^*P_j-Q_i^*Q_j=(1-a_i\bar a_j) R_i^* R_j ,
\]
by dividing out the kernel normalizations. The isometry sending \((P_i u,\bar a_i R_i u)\) to \((Q_i u,R_i u)\) extends by zero on the orthogonal complement to a contraction with blocks \(A,B,C_1,D_1\). Then
\[
     L(t)^*=A+\bar t B(I-\bar t D_1)^{-1}C_1 .
\]
The formula gives \(L(a_i)^*P_i=Q_i\). Applying the block contraction to \((v,\bar t(I-\bar t D_1)^{-1}C_1v)\) proves contractivity. These are finite spaces at each test. Bounded analytic auxiliary multipliers suffice even without boundary continuity.

## 4. Taking the projection

Use \(S\) tensored by \(I_W\) and the inclusion of the original auxiliary space into the first summand. For the retained sum \(v\), \(S(v,0)\) is within \(2\eta\) of the prescribed output \(v'\) from (MP7), by the orthogonality of the \(J_i\) and (MP5). The difference between \(\|v'\|^2\) and \(\|v\|^2\) is at most \(2\eta^2\), by the same off-cluster bound, now tensored with \(I_W\). In particular
\[
      \|(I-S^*S)^{1/2}(v,0)\|\le C\sqrt\eta .
\]
For any unit \(x\in K(E)\), \(S(x,0)\in K(E')\). Taking ultralimits with the grid and \(\eta\) fixed, the output \(v'\) belongs to the range in (MP1). Hence
\[
   |\langle x,v\rangle|
       \le |\langle S(x,0),v'\rangle|+C\sqrt\eta
       \le b\|v\|+C'\sqrt\eta .
\]
Let the deletion parameter and the original grid error tend to zero. The constants implicit in \(D\) have no cost after the ultralimit. This proves (MP4).

## 5. Limits and next test

For a single unamplified copy finite spans suffice directly in (MP1). The difficulty addressed here is that in many copies a unitary change of basis can mix distant centers and arbitrarily many different scales. The angular and strip deletions used a total mass bound before the numerical contraction. They would not work for an arbitrary unbounded synthesis cost. No improved scalar value of \(s\) follows yet. Next check whether \(\mathcal V\) reduces all the elementary diagonal Blaschke factors in moving bases. That would give one bound independent of word length even for noncommuting products.
