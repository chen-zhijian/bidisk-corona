# R269. Ranks in narrow singular value intervals

27 December 2026, endpoint. Conditional working proof. Under \(S_z\le1\), a nonempty low singular space of the actual curve matrices forces many singular values in every fixed relative interval immediately above the cutoff. At equality in the relaxed moment test the spectral weight of those additional directions can nevertheless tend to zero. We also give a necessary Fourier tail bound at that endpoint.

## 1. Statement and hypotheses

Fix \(m\ge1,\ 0<\delta<1\), let \(A=A(\mathbb D^2)\), and use all rows \(F\in A^{1\times m}\) with \(\delta\le |F|\le1\) on the **closed bidisk**. Use Euclidean norms and normalized Haar measures. The hypothesis throughout is
\[
 s=S_z(m,\delta)=\lim_{K\to\infty}\sup_F
 \inf_{\|H\|_\infty\le K,\ 1-FH\in zA}\|1-FH\|_\infty\le1.
\]
No strict bound or uniform inverse is assumed.

Use [R132 (RM1)](2026-12-26-reciprocal-semigroup-matrices.md) and [R266](2026-12-27-r266-amplifying-the-wandering-spectral-test.md). Take \(N\ge2,\ \gamma_N(t)=(t^N,t^{N+1}),\ \Gamma=\langle N,N+1\rangle,\ c=N(N-1)\). For any strictly positive trigonometric polynomial \(p\) on the circle of mean one, write \(p=|a|^2\) with \(a\) the outer polynomial, \(a(0)>0\). Let \(S\) shift the monomials below degree \(c\) forward, discarding the last output. Put
\[
 X=a(S)\operatorname{span}\{t^j:j\in\Gamma,\ j<c\},\quad
 M_b=(b\circ\gamma_N)(S)|_X,\quad Z=M_z,\quad
 R=M_F:X^m\longrightarrow X,\quad B=RR^* .
\]
Matrices of multipliers are interpreted entrywise. This calculus is multiplicative by semigroup invariance and triangular truncation. It is contractive also for rows and columns by orthogonal compression of boundary multiplication. Some entry of \(F\) has nonzero constant term and gives an invertible triangular truncation on \(X\), so \(B>0\). Also \(Z^{N-1}=0\).

Write \(P_h=\mathbf1_{[0,h^2]}(B)\), \(d_h=\operatorname{rank} P_h\). For every \(\tau>0,\ 0<\alpha<1\) we claim
\[
 \boxed{\displaystyle
 \lim_{h\downarrow0}\ \inf_{\substack{N,F,p\\ d_h>0}}
 \frac{d_{(1+\tau)h}-d_h}{d_h^\alpha}=+\infty .}                \tag{HCR1}
\]
An empty infimum is \(+\infty\). In particular no fixed relative gap above a nonempty low cluster persists down to zero. There is no moment restriction in (HCR1). Section 6 adds the hypotheses for the weighted target.

## 2. A commuting family from the parent

Fix \(0<\epsilon<1\). We need the bounded ratio cases of [P01 (11), (16)](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex), with the [power transfer argument](2026-12-24-power-transfer.md). Choose a polynomial \(\psi\) fixing 0 and 1 and mapping \(|v|\le1+\xi\) to within \(\epsilon\) of \([0,1]\) for some \(\xi>0\). Indeed \(1-(1-v)^\theta\) has that property with strict slack on the unit disk for small positive \(\theta\), since \(1-v\) has argument of modulus at most \(\pi/2\) away from zero. Approximate in the disk algebra, correct the two endpoint values by an affine term and enlarge the disk slightly.

For \(i\ge1\), (11) at \(n=i,D=2i\) gives
\[
 p_i=z^i H_i,\qquad z^i(1-p_i)=FG_i,\quad
 \|H_i\|_\infty\le1+\xi,\qquad \|G_i\|_\infty\le C_\xi .
\]
Set \(q_i=\psi(p_i)\), \(q_0=1\). We have
\[
 q_i=z^i b_i,\quad \|b_i\|_\infty\le1+\epsilon,\qquad
 z^i(1-q_i)=FJ_i,\quad \|J_i\|_\infty\le C_\epsilon,
\]
by scalar polynomial division at 0 and 1 and the boundary norm, including \(b_0=1,J_0=0\). Here and below these constants can depend on \(m,\delta\).

For \(i\le j\), \(q_j(1-q_i)=Fz^{j-i}b_jJ_i\). The differences \(q_i-q_{i+1}\) also have uniformly bounded lifts through \(F\). In fact solve \(z^i=FU+z^{i+1}V\) at bounded cost by (11), valid also at \(i=0\). Then
\[
 q_i(1-q_{i+1})=F b_i[U(1-q_{i+1})+VJ_{i+1}].
\]
Subtract the reverse product. These estimates use the same family \(q_i\) for every pair of indices.

Let \(T_i=M_{q_i}^*\), \(0\le i\le N-1\). They commute, \(T_0=I,\ T_{N-1}=0\). By the boundary compression, \(\|T_i\|,\|I-T_i\|\le1+\epsilon\) and \(\|T_i-T_i^*\|\le2\epsilon\). Fix \(h>0\) and put \(P=P_h,\ E=P_{(1+\tau)h}-P,\ Q=I-P-E\). Taking adjoints of the lifts and using \(\|R^*P\|\le h\) gives, with \(\kappa=C_\epsilon h\) independent of \(N,F,p\),
\[
 \|(I-T_i)T_jP\|\le\kappa\quad(i\le j),\qquad
 \|(T_i-T_{i+1})P\|\le\kappa .                                  \tag{HCR2}
\]

A second estimate controls escape past the whole interval. The identity \(R^*T_i=T_i^{\oplus m}R^*\) gives
\[
 \|B^{-1/2}(BT_i-T_i^*B)B^{-1/2}\|\le 2\epsilon,
\]
since \(R^*B^{-1/2}\) is isometric. Write \(U=QT_iP,\ V=QT_i^*P\) and \(B_H,B_L\) for the restrictions to \(QX,PX\). For nonzero blocks the preceding estimate gives \(B_H U-VB_L=B_H^{1/2}J B_L^{1/2}\) with \(\|J\|\le2\epsilon\). Multiply on the left by \(B_H^{-1}\) and use \(\|V-U\|\le2\epsilon\) to obtain
\[
 \|U\|\le\frac{\|U\|+2\epsilon}{(1+\tau)^2}
                  +\frac{2\epsilon}{1+\tau},
 \qquad \boxed{\ \|QT_iP\|\le2\epsilon/\tau.\ }                 \tag{HCR3}
\]
The last inequality is trivial for an empty block. No inverse singular value enters the bound.

## 3. Subspaces associated with intervals of indices

Take \(0<b<10^{-4}\), followed by \(0<\epsilon\le b\min(1,\tau)/128\), followed by \(h\) sufficiently small that \(\kappa\le b/128\). For \(0\le i\le j\le N-1\), write
\[
 D=T_i-T_j,\qquad C_{ij}=P(\Re D)P|_{PX},\qquad
 r(i,j)=\#\{\text{eigenvalues of }C_{ij}\ge b\}
\]
with multiplicities. We use \(\Re T=(T+T^*)/2\).

For the spectral subspace \(L\) of \(C_{ij}\) in \([b,2b]\), the map \(ED:L\to EX\) is injective. Every unit \(y\) in its image satisfies
\[
 \|(I-T_l)y\|\le20\sqrt b\quad(l\le i),\qquad
 \|T_u y\|\le20\sqrt b\quad(u\ge j).                             \tag{HCR4}
\]
Indeed \(\|(D^2-D)P\|\le4\kappa\) by expanding the square and using (HCR2), including the diagonal terms. Also \(\|D-D^*\|\le4\epsilon,\ \|D\|\le4\). Hence for unit \(x\in L\),
\[
 \|Dx\|^2\ge b-4\kappa-16\epsilon\ge 3b/4,\qquad
 \|(I-E)Dx\|\le2b+2\epsilon+4\epsilon/\tau\le3b .
\]
Here the \(P\) component uses \(C_{ij}\), the \(Q\) component uses (HCR3). In particular \(\|EDx\|\ge\sqrt b/2\). By (HCR2), \(\|(I-T_l)Dx\|,\|T_uDx\|\le2\kappa\) at the indicated indices. For the latter subtract \(T_u(I-T_i)x\) from \(T_u(I-T_j)x\). Replacing \(Dx\) by \(EDx\) costs at most \(6b\) in each bound. Normalize to obtain (HCR4), uniformly on the whole image.

For each index \(v\) use the orthogonal projection on \(EX\)
\[
 \Pi_v=\mathbf1_{[1/2,\infty)}\big(E(\Re T_v)E|_{EX}\big).
\]
If \(j\le v\), every unit vector in the image above has \(\|\Pi_v y\|^2\le\eta\). If \(i\ge v\), it has \(\|(I-\Pi_v)y\|^2\le\eta\), where \(\eta=2000b<1/2\). Indeed replacing \(T_v\) by its real part costs at most \(\epsilon\), and the spectral threshold costs a factor at most two in norm. The two bounds use \(4(21\sqrt b)^2\le\eta\).

## 4. Counting the dimensions

Assume \(d=d_h>0\). We construct a binary tree of index intervals. A node \([i,j]\) carries an integer \(1\le k\le r(i,j)\). The root \([0,N-1]\) carries \(d\), since \(C_{0,N-1}=I_{PX}\). At each node distribute the \(k\) labels between its children and vectors attached at this node. The attached vectors will be orthonormal within the node and satisfy (HCR4) for the node interval.

Let \(t=\lceil k/2\rceil\) and choose the first \(n\) in \([i,j]\) with \(r(i,n)\ge t\). This exists and \(n>i\), since \(C_{ii}=0\). Set
\[
 v=n-1,\qquad a_1=r(i,v)<t,\qquad a_2=\min(k-t,r(v,j)).
\]
Give \(a_1,a_2\) labels to \([i,v],[v,j]\) respectively, discarding zero children. Attach \(k-a_1-a_2\) vectors at this node as follows.

* If \(a_2=k-t\), at least \(t-a_1\) eigenvalues of \(C_{i,n}\) lie in \([b,2b]\). In decreasing order the entries in positions \(a_1+1,\ldots,t\) are at least \(b\), while the corresponding eigenvalues of \(C_{i,v}\) are strictly below \(b\). The operator norm of the step is at most \(\kappa\) by (HCR2). Use (HCR4) for \([i,n]\), which implies the required bounds for \([i,j]\).
* If \(a_2<k-t\), then \(r(v,j)=a_2\). On a subspace of \(PX\) of codimension at most \(a_1+a_2\), both \(C_{i,v}\) and \(C_{v,j}\) have quadratic forms strictly below \(b\) on unit vectors, by intersecting their respective lower spectral spaces. Their sum \(C_{ij}\) has at most \(a_1+a_2\) eigenvalues at least \(2b\) by min-max. So at least \(k-a_1-a_2\) eigenvalues are in \([b,2b]\). Use (HCR4) for \([i,j]\).

In each case choose the required number of orthonormal vectors in the image from Section 3. The procedure works for \(k=1\) by the first case. Both children carry at most \(\lfloor k/2\rfloor\) labels, even if a child interval coincides with its parent. Only the integer counts must decrease. This argument requires no monotonicity of the matrices \(C_{i,n}\).

Thus all \(d\) labels are attached by depth \(L=\lceil\log_2 d\rceil\), with the root at depth zero. Some depth contains \(M\ge d/(1+L)\) attached vectors, counted with their labels. Keep only those labels. At every earlier split the two possible children holding retained labels are distinguished by \(\Pi_v\) with error at most \(\eta\) on every individual descendant vector by Section 3. This uses containment of the descendant intervals. Vectors from distinct nodes need not be orthogonal.

## 5. Entropy estimate and conclusion of (HCR1)

Let \(f=\operatorname{rank}E\), which is positive by Section 4. For a positive trace-one matrix \(\rho\) on \(EX\) write \({\cal S}(\rho)=-\operatorname{tr}\rho\log_2\rho\) with \(0\log_2 0=0\), and write \(H_2\) for the binary entropy. Form the uniform mixture of the rank-one vector projections on the retained labels below each nonempty node. For a node with child mixtures \(\rho_0,\rho_1\) and proportions \(p_0,p_1\), its mixture \(\rho\) satisfies
\[
 {\cal S}(\rho)\ge
 \sum_{i=0}^1 p_i{\cal S}(\rho_i)+H_2(p_0)-H_2(\eta).             \tag{HCR5}
\]
A missing child contributes zero. A proof is included below. At the selected depth the entropy is the base-two logarithm of the number of attached labels at that node by orthonormality. Iterating (HCR5) up the tree gives
\[
 \log_2 f\ \ge\ {\cal S}(\rho_{\rm root})
          \ \ge\ \log_2 M-L H_2(\eta).
\]
Indeed the logarithms of the counts obey the same recursion with the error term removed, and entropy is at most the logarithm of the ambient dimension. Consequently
\[
 f\ge\frac{d\,2^{-L H_2(\eta)}}{1+L}.                            \tag{HCR6}
\]

For clarity, the finite dimensional argument for (HCR5) is as follows. For trace-one matrices \(\omega,\sigma\) with \({\rm supp}\,\omega\subset{\rm supp}\,\sigma\), and orthogonal projections \(J_0,J_1\) summing to the identity, put \(x_i=\operatorname{tr}(J_i\omega)\), \(y_i=\operatorname{tr}(J_i\sigma)\). Then
\[
 \operatorname{tr}\omega(\log_2\omega-\log_2\sigma)
           \ \ge\ \sum_i x_i\log_2(x_i/y_i).
\]
To see this first take positive definite matrices and omit zero projections. On Hilbert–Schmidt matrices the positive operator \(\Delta X=\sigma X\omega^{-1}\) has logarithm \(X\mapsto(\log\sigma)X-X\log\omega\), by simultaneous diagonalization of left and right multiplication. Compress by the isometry \(V e_i=J_i\sqrt\omega/\sqrt{x_i}\). Then \(V^*\Delta V=\operatorname{diag}(y_i/x_i)\), and \(V(\sqrt{x_i})_i=\sqrt\omega\). The compression inequality
\[
 V^*(-\log\Delta)V\ \ge\ -\log(V^*\Delta V)
\]
follows by integrating the inverse compression inequality for \(\Delta+tI,\ t\ge0\), using the integral of \((\Delta+tI)^{-1}-(1+t)^{-1}I\). The inverse inequality follows from the Schur complement of the complementary block. Evaluate on \((\sqrt{x_i})_i\) and change the log base. For singular matrices approximate both by mixing with the same vanishing fraction of \(I/f\). The support inclusion guarantees convergence, as is seen in an eigenbasis of \(\sigma\) for the cross term.

Apply this inequality to \((\rho_i,\rho)\) with weights \(p_i>0\) and the two projections \(I-\Pi_v,\Pi_v\). The weighted left side is \({\cal S}(\rho)-\sum_i p_i{\cal S}(\rho_i)\). Expanding the weighted right side gives the entropy of the child index minus its conditional entropy given the projection outcome. Given that outcome the child index is determined by the binary error indicator. Its conditional entropy is at most \(H_2(\eta)\) by concavity, since the mean error probability is at most \(\eta<1/2\). This proves (HCR5).

Choose \(b\) so small that \(1-H_2(2000b)>\alpha\). From (HCR6), \(f\ge c_\alpha d^\alpha\) for all \(d\ge1\) with \(c_\alpha>0\) independent of \(\tau\). Only the cutoff on \(h\) depends also on \(\tau,m,\delta\). Divide \((h,(1+\tau)h]\) into any fixed number \(J\) of consecutive intervals of ratio \((1+\tau)^{1/J}\). Take \(h\) sufficiently small for all their left endpoints at this new ratio. Their lower counts \(d_{\rm left}\) are at least \(d\), so the sum of their rank increases is at least \(J c_\alpha d^\alpha\). This proves (HCR1). The order fixes \(J,\alpha,\tau\) before the small cutoff. It gives neither a linear rank bound nor a rate uniform as \(\tau\downarrow0\).

## 6. Saturation of the relaxed test and the Fourier tail

Use [R213 (QMS1), (QMS6)](2026-12-26-quadratic-moment-tolerance-on-the-semigroup.md), in particular \(r=1/2\). Take \(0<r<1\) fixed. In the direct test \(p=\rho\circ\gamma_N\), the positive torus polynomial density satisfies the degree and size restrictions of P01 with \(L(N)=N^{1/4}\), and **both** inequalities
\[
 |\textstyle\int zg\,\rho\,dm_2|\le r\|g\|_{2,\rho}\quad(g\in A),
 \qquad
 |\textstyle\int t^N g\,p\,dm|\le r\|g\|_{2,p}\quad(g\in A_\Gamma).
\]
For all large \(N\), \(\deg a<c\), so \(u=a\in X,\ \|u\|=1\). The curve inequality is equivalent to \(\|Z^*u\|\le r\). Indeed, on \(aH_\Gamma=X\oplus t^cH^2\) from (RM1), the functional taking \(ag\) to \(\langle t^Nag,u\rangle\) vanishes on the last summand and has norm \(\|Z^*u\|\) on \(X\). Density of the semigroup polynomials handles all tests. Here inner products are linear in the first variable.

Under hypothetical failure with \(s\le1\), (QMS1), (QMS6) at both powers two and (RM3) give sequences \(h\downarrow0\) with \(\|P_hu\|\to r\). The value in (QMS1) is the **integrated squared** error \(r^2\), while (RM3) uses the error norm. One may take \(N\) arbitrarily large by R213. We now give necessary conditions for any such saturation.

For the amplified version let \(F=F_*(z^q,w^q)\) with \(q\ge1\) integral and \(F_*\) in the parent class. Let \(v\in X\) be any unit vector satisfying \(\|(Z^*)^q v\|\le r\), including \(q=1,\ v=u\) above. Write \(W=M_w\). As \(h\downarrow0\),
\[
 \|P_h v\|\le r+o(1).
\]
If \(\|P_hv\|\to r\), then for every fixed \(p_0>0\), uniformly over integers \(1\le D\le \exp(h^{-p_0})\), put \(L_D=(ZW)^{qD}\). We claim
\[
 \boxed{\quad P_hv=L_D L_D^*v+o(1),\qquad
       \|P_{[(2N+1)qD,c)}^{\rm coeff}v\|\ge r-o(1).\quad}         \tag{HCR7}
\]
The second projection is ordinary coefficient truncation in \(H^2\). The product \(L_D L_D^*\) need not be a projection. All convergence statements are uniform for families of such \(v\) with uniform saturation.

Indeed choose \(\beta>0\) with \(p_0\beta<1\). By P01 Proposition 4 at \(n=0\), for each fixed \(\xi>0\) there are identities
\[
 1=F_*G_z+z^D H_z=F_*G_w+w^D H_w,\qquad
 \|H_z\|_\infty,\|H_w\|_\infty\le1+\xi,\qquad
 \|G_z\|_\infty,\|G_w\|_\infty\le C_{\xi,\beta}(1+\log(1+D))^\beta.
\]
Coordinate exchange preserves the parent class. Substitute the second identity into the last term of the first. This gives
\[
 1=F_*J+(zw)^D H_zH_w,\qquad J=G_z+z^D H_zG_w .
\]
After power substitution and compression, take adjoints on \(x=P_hv\). Then
\[
 \|x\|\le C'_{\xi,\beta} h(1+\log(1+D))^\beta\|x\|
                  +(1+\xi)^2\|L_D^*x\| .
\]
For fixed \(\xi,\beta\) the first coefficient is \(o(1)\) uniformly in the stated range. Then let \(\xi\downarrow0\). It follows that \(\|L_D^*x\|=\|x\|+o(1)\) and also \(\|(Z^*)^q x\|=\|x\|+o(1)\) by contraction and commutation.

For either \(U=L_D\) or \(U=Z^q\), positivity and contractivity give
\(\|(I-UU^*)x\|^2\le\|x\|^2-\|U^*x\|^2=o(1)\). Thus \(\langle U^*x,U^*(v-x)\rangle=o(1)\) by orthogonality. For \(U=Z^q\) this proves the upper bound and, at saturation, \(\|(Z^*)^q(v-x)\|=o(1)\). Hence \(\|L_D^*(v-x)\|=o(1)\), proving the first part of (HCR7). The range of \(L_D\) starts at frequency \((2N+1)qD\), proving the second. In particular, for any \(h'\ge h\) with \(h'\to0\), the upper bound also gives
\[
                      \|(P_{h'}-P_h)v\|=o(1).                   \tag{HCR8}
\]

For [R267 (MS6)](2026-12-27-r267-resolving-the-bottom-singular-scale-of-a-mixture.md) take \(h=(1+\theta_j)\lambda_j\). On the whole rectangle of unit vectors \(v=V_N H\), the condition \(\|(Z^*)^qv\|\le r\) follows from (MS3) and \(\|B_{\rm mix}\|\le r\), writing \(B_{\rm mix}\) for R267's vector \(B\). Equations (MS1), (MS6) give saturation and \(d_h\ge q^2\). For every fixed \(\tau,\alpha\) as in (HCR1), the rank in \((h,(1+\tau)h]\) divided by \(q^{2\alpha}\) therefore tends to infinity. Yet by (HCR8) the norm of this interval projection on the unit sphere of the rectangle tends to zero. The order fixes the parent and smoothing at each \(j\) before taking \(N\) sufficiently large.

## 7. What the direct test forces on the torus law

There is a stronger interpretation of the tail condition for \(q=1,\ v=u\) under both relaxed moment requirements. Assume saturation as in Section 6. Let
\[
 {\cal K}=\overline{zA}^{\,L^2(\rho\,dm_2)},\qquad g=P_{\cal K}1 .
\]
Then \(\|g\|_{2,\rho}\le r\). For each fixed \(p_0>0\) and all \(D\) in (HCR7) there exist \(Q\in (zw)^D A\) such that, uniformly as \(h\downarrow0\),
\[
 \sup_{\overline{\mathbb D}^2}\operatorname{dist}(Q,[0,1])=o(1),
 \qquad \|Q-g\|_{2,\rho}=o(1),\qquad
 \int Q\,\rho\,dm_2=r^2+o(1),\qquad
 \int |Q|^2\rho\,dm_2=r^2+o(1).                                \tag{HCR9}
\]

To prove this, use \(Q=\psi((zw)^D H_zH_w)\) from Sections 2 and 6. For each small \(\epsilon>0\) take \(\psi\) as in Section 2 and choose the slack in Section 6 small enough for \((1+\xi)^2\) to fit inside its disk. The factor \((1-\psi(t))/(1-t)\) is a fixed polynomial. Thus \(1-Q=FJ'\) with \(\|J'\|_\infty\le C_{\epsilon,\beta}(1+\log(1+D))^\beta\). Take \(\epsilon\downarrow0\) so slowly that \(h\|J'\|_\infty=o(1)\) uniformly in the stated range. This diagonal choice is possible since the bound times \(h\) tends to zero at each fixed \(\epsilon\). Consequently
\[
 M_Q^*x=x+o(1),\qquad M_Q^*(u-x)=o(1),\quad x=P_hu .
\]
The second estimate uses \(\|Z^*(u-x)\|=o(1)\) and \(\|Q/z\|_\infty\le1+\epsilon\).

For every \(b\in A\), the exact identity
\[
 \int b\,\rho\,dm_2=\int (b\circ\gamma_N)p\,dm
                     =\langle M_bu,u\rangle
\]
holds. Indeed on analytic monomials the two lower frequency bounds after multiplying by \(\rho\) exceed \(-N\), so the only surviving multiple of \((N+1,-N)\) is zero. Uniform approximation and \(\deg a<c\) give the rest. Applying this identity to \(Q\) yields \(\int Q\rho\,dm_2=\langle u,M_Q^*u\rangle=r^2+o(1)\). The range of \(Q\) gives \(|Q|^2\le\Re Q+o(1)\) uniformly. Since \(Q\in{\cal K}\), expanding \(\|Q-g\|_{2,\rho}^2\) and using \(\|g\|_{2,\rho}\le r\) proves (HCR9) and \(\|g\|_{2,\rho}=r+o(1)\). The quadrature here was used only on analytic functions.

Two consequences give checks on the shape of a possible obstruction.

**High frequencies in both coordinates.** Let \({\cal V}_D\) be the complex integrable torus functions with \(\widehat\sigma(-i,-j)=0\) for all \(i,j\ge D\), using \(\widehat\sigma(k,l)=\int z^{-k}w^{-l}\sigma\,dm_2\). Then uniformly for the same \(D\),
\[
 \inf_{\sigma\in{\cal V}_D}\|\rho-\sigma\|_1=r^2+o(1),\qquad
 \inf_{\sigma\in{\cal V}_D}
    \|(\rho-\sigma)/\sqrt{\rho}\|_2=r+o(1).                      \tag{HCR10}
\]
For the lower bounds, \(Q\) annihilates every such \(\sigma\) by uniform polynomial approximation of \(Q/(zw)^D\). Use (HCR9) with the uniform norm and then weighted Cauchy–Schwarz. For the upper bounds use \(\sigma=(1-\bar g)\rho\), which annihilates \(zA\) by orthogonality. Its two costs are \(\int |g|\rho\,dm_2=r^2+o(1)\) and \(\|g\|_{2,\rho}\). The first follows since \(|Q|=\Re Q+o(1)\) uniformly. In particular the polynomial density must have a nonzero Fourier coefficient with **both** indices at most \(-D\).

**A decomposition into positive measures.** Every such saturating sequence admits the following asymptotic form of the mixture in R213. Put
\[
 d\nu_0=|1-g|^2\rho\,dm_2,\qquad d\nu_1=|g|^2\rho\,dm_2 .
\]
Their masses tend to \(1-r^2,r^2\), respectively. The first measure annihilates \(zA\) exactly since \((1-g)zA\subset{\cal K}\) by invariance under bounded analytic multipliers from \(A\), and \(1-g\perp{\cal K}\). Moreover
\[
 \|\rho\,dm_2-\nu_0-\nu_1\|_{\rm TV}=o(1),\qquad
 \int |g|\,|1-g|\rho\,dm_2=o(1),\qquad
 \sup_{G\in A^m,\ \|G\|_{2,\nu_1}\le1}
            \left|\int FG\,d\nu_1\right|=o(1).                   \tag{HCR11}
\]
Here total variation means the full mass of the absolute difference. Indeed \(|Q|\,|1-Q|=\Re Q-|Q|^2+o(1)\) uniformly, with vanishing integral by (HCR9). Cauchy–Schwarz permits replacing \(Q\) by \(g\) in this product in first norm. The first bound follows by expanding \(|g+(1-g)|^2\).

To prove the relative second-norm estimate we first show
\[
                   |\textstyle\int FGQ\,\rho\,dm_2|
                             \le o(1)\|G\|_{2,\rho}
                              \qquad (G\in A^m).                 \tag{HCR12}
\]
The unrestricted curve norm of \(G\) does not follow from the torus norm by quadrature. Instead put \(L=N^{1/4},\ k=\lfloor N/8\rfloor\). In the present limit \(N\to\infty\), already by (HCR7). Let \(\Phi_{s-1}\) be the circle Fejér kernel with coefficients \((1-|n|/s)_+\). Use \(K=2\Phi_{2k-1}-\Phi_{k-1}\) and \(U=2\Phi_{2k-1}+\Phi_{k-1}\). Replace \(G\) by \(G_0=(K\otimes K)*G\). This preserves the integral on the left exactly. Only indices of \(G\) between 0 and \(L\) in each variable can enter, by analyticity of \(FQ\) and the degree bound on \(\rho\). The multiplier equals one there for large \(N\).

Since \(|K|\le U\) and \(U\) has mass 3, Cauchy–Schwarz gives
\[
 \|G_0\|_{2,\rho}^2\le 9\int |G|^2 ((U\otimes U)*\rho)\,dm_2
                                  \le C\|G\|_{2,\rho}^2 .
\]
Indeed \((U\otimes U)*\rho-9\rho\) has uniform norm \(O(L^3/k)\) by summing over \(O(L^2)\) coefficients of \(\rho\), each bounded by one, with multiplier error \(O(L/k)\). Since \(\rho\ge1/L\) and \(L^4/k=O(1)\), this is sufficient. By the degree bound \(2k-1+L<N\), the integrals of \(|G_0|^2\rho\) on the torus and curve agree. Therefore \(\|M_{G_0}u\|\le C^{1/2}\|G\|_{2,\rho}\). Finally
\[
 \int FG_0 Q\,\rho\,dm_2=\langle R M_{G_0}u,M_Q^*u\rangle,
             \qquad \|R^*M_Q^*u\|\le h+o(1),
\]
by analytic quadrature and \(M_Q^*u=x+o(1)\). This proves (HCR12). The transfer bound here uses the specified envelope.

Now \(\|\bar g-Q\|_{2,\rho}=o(1)\) by (HCR9) and the small imaginary part of \(Q\). Replace \(Q\) in (HCR12) by \(\bar g\) by Cauchy–Schwarz. The result extends by continuity to the analytic closure in \(L^2(\rho)\). Apply it to the column \(Gg\) in that closure, of norm \(\|G\|_{2,\nu_1}\). Its pairing is exactly \(\int FG\,d\nu_1\). This proves (HCR11). It does not give the stronger relative first-norm estimate of R213 (QMS3).

Normalizing each positive measure by its own mass gives probabilities whose mixture with coefficients \(1-r^2,r^2\) differs from \(\rho\,dm_2\) by \(o(1)\) in total variation. In fact the distance in this norm from \(\rho\,dm_2\) to the exact slice **probabilities** tends to \(2r^2\). The normalized \(\nu_0\) gives the upper bound by the mixture. For the lower bound use the test \(2Q-1\), of norm at most \(1+o(1)\), against the difference of probabilities and use (HCR9).

## 8. Checks, limitations and next test

As a finite check on the label arithmetic in Section 4, enumerate \(1\le k\le256\), \(t=\lceil k/2\rceil\), \(0\le a_1<t\), \(0\le a_2\le k-t\). In all \(1\,422\,784\) triples the prescribed attached count \(t-a_1\) in the first case or \(k-a_1-a_2\) in the second is positive, the counts sum to \(k\), and both children have size at most \(\lfloor k/2\rfloor\). This checks only the integer recursion. The spectral dimension assertions and entropy estimate use the proofs in Sections 3–5.

The conditional lower bound (HCR1) leaves open the possibility of extremely crowded spectra. Applied to the hypothetical failure sequences in R267, (HCR1) and (HCR8) require extra ranks with vanishing weight on the tested rectangle. For the direct test (HCR10) requires the smoothing degrees themselves to be very large. They can depend on the parent before \(N\) is chosen. The decomposition (HCR11) also accommodates the original R213 mixture. No strict improvement below \(1/4\) is proved.

A concrete sufficient upper bound to test next, under \(s\le1\), would be fixed \(\tau>0,\ 0<\alpha<1,\ C<\infty\) with \(d_{(1+\tau)h}-d_h\le C d_h^\alpha\) on the relaxed family whenever \(d_h>0\) at arbitrarily small common cutoffs \(h\). By (HCR1) such an estimate would force the absence of low singular values at one common cutoff and rule out failure by R267 (MS2). The first missing step is any such uniform upper estimate. Controlling ranks only on the rectangle in (MS6) cannot supply it.
