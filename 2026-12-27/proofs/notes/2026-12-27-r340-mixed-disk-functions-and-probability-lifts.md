# R340. Mixed disk functions and analytic lifts of probability partitions

27 December 2026, endpoint. Conditional working proof using [R337](2026-12-27-r337-normality-for-all-disk-substitutions.md), [R338](2026-12-27-r338-diagonal-substitutions-and-normality-of-words.md) and [R339](2026-12-27-r339-universal-analytic-lifts-of-normal-adjoints.md). All disk substitutions of a given parameter are assumed normal on the singular spaces for **all** regular laws. We obtain a common analytic partition with small absolute-sum distance to probabilities on the closed bidisk. It resolves a prescribed moving Schur column in the parent quotient and in a physical mean square estimate. Its construction precedes the laws and the singular vectors.

## 1. Setting and conclusions

Take the fixed \(m,\delta\) and sequence of parents \(F_n\in A^{1\times m}\), \(A=A(\mathbb D^2)\), with \(\delta\le |F_n|\le1\) on the closed bidisk. Use \(\mathcal Q_d\) of R339 §1 for bounded algebra columns of moving length \(d=d_n\), modulo the closure of products by \(F\) of uniformly bounded Hilbert–Schmidt arrays. For scalar output write \(\mathcal Q\). Use all tests there, meaning any subsequence and free ultrafilter, with arbitrary probabilities \(\mu_n\) whose densities and reciprocals against normalized torus Haar are individually bounded. Set \(\mathcal H=\overline A^{L^2(\mu)}\), \(T_g=M_g^*\), \(K=\ker (T_F)_{\mathcal U}\). Write \(K(d)\) for the corresponding space with finite auxiliary dimension \(d_n\) before ultraproduct passage. The column and row of component adjoints on these spaces are \(\pi_c(g),\pi_r(g)\), and \(\pi(g)\) in the scalar case. The actions are conjugate-linear in \(g\). All lengths, radii and functions may move. Suppress \(n\) where possible. Put
\[
             \|v\|_*=\limsup_{n\to\infty}
                       \sup_{|t|\le1}|v_n(t)|
\]
for disk data, using Euclidean norms on columns.

Fix a scalar algebra contraction \(p\). Assume \(\pi(h(p))\) is normal for every moving disk algebra contraction \(h\) in every test. By R337 (NS1) it suffices to assume this for all moving disk automorphisms. In particular the hypothesis covers the normalized parameters in R338 §6 under its stated assumptions.

Take smooth nonnegative locally finite disk partitions \((\chi_i)\) as in [R281 (LE1)](2026-12-27-r281-iterating-the-scalar-level-extension.md). Their sums are one, the support overlap is at most \(B\), and with \(y(s)=1-|s|\) they satisfy
\[
      \sum_i|\nabla\chi_i|\le \sigma,\qquad y\sigma\le D,\qquad
      \int_{S(I)}\sigma\,dA\le D|I| .                            \tag{MPL1}
\]
Here \(B,D\) are fixed, \(dA\) is ordinary area and \(S(I)\) is the box of depth the normalized length of the arc \(I\), including the whole disk. For any \(0<r_n<1\) keep the finite set of labels whose supports meet \(r_n\overline{\mathbb D}\) and put \(\theta_i(t)=\chi_i(r_nt)\). Write \(N=N_n\) for the retained label count. No upper bound below one on the radii is imposed.

For every \(\tau>0\) there are algebra functions \(L_i\) and continuous probability weights \(\lambda_i\) on the closed bidisk, with
\[
        \sum_i L_i=1,\qquad
        \sup_{\overline{\mathbb D}^2}\sum_i|L_i-\lambda_i|
                                  \le \tau                       \tag{MPL2}
\]
at every index. They can be chosen before any of the following observations. For every moving family of disk algebra Hilbert columns \(a,a_i\) of common output dimension, each of supremum norm at most one,
\[
    \left\|\left[a(p)-\sum_i L_i a_i(p)\right]\right\|_{\mathcal Q_d}
                 \le \left\|a-\sum_i\theta_i a_i\right\|_* .      \tag{MPL3}
\]
In particular, given constant unit-ball vectors \(v_i\) at each test, let
\[
                 \eta=\left\|\left(\sqrt{\theta_i}
                                      (a-v_i)\right)_i\right\|_* .
\]
The same weights give, on every singular input \(x=(x_n)_{\mathcal U}\in K\),
\[
  \lim_{\mathcal U}\int\sum_i\lambda_i
       |T_{a(p)}x_n-\overline{v_i}\otimes x_n|^2\,d\mu_n
                              \le (\eta^2+\tau)\|x\|^2 .         \tag{MPL4}
\]
Here \(T_{a(p)}x_n\) means the column of adjoints. The formula also holds on singular arrays with moving auxiliary dimension. If each \(v_i=a(c_i)\) has error at most \(\eta_0\) wherever \(\theta_i>0\), then \(\eta\le\eta_0\). An error tending to zero in this last support comparison is also allowed.

## 2. Amplification and the scalar mixed estimate

By [R335 (UIB2)](2026-12-27-r335-uniform-interpolating-products-for-disk-observations.md) and R339 (UAL7)–(UAL8), each bounded moving disk algebra column \(b(t)\) gives a unique sharp class \(b^\sharp\) for \(b(p)\). We absorb substitution of \(p\) in the sharp notation. Thus
\[
       \pi_r(b^\sharp)=\pi_c(b(p))^*,\qquad
       \pi_c(b^\sharp)=\pi_r(b(p))^* .                           \tag{MPL5}
\]
Use scaling for any fixed bound. Products below use representatives of the classes. Any pointwise bounded bilinear operation on Hilbert columns with uniform bilinear norm descends to the quotients. Indeed when one input is \(FG\), apply the operation to each row of \(G\) with the other input. The resulting Hilbert–Schmidt bound is at most the original one times the bilinear norm and the bound for the other input. Then take closures.

Both equalities (MPL5) hold after identity amplification by any moving auxiliary dimension. To see this for fixed representatives, fix a pairing tolerance. At all sufficiently late indices, on both unit-ball inputs of the appropriate original dimensions and with both parent errors below some common positive threshold, the unamplified pairing error is at most this tolerance, uniformly over the regular laws. Otherwise a subsequence of violations with thresholds tending to zero contradicts (MPL5). On a singular array discard entries in the auxiliary index for which either input has relative parent error above that threshold. Each input has negligible summed squares on its own bad set. Uniform operator bounds and Cauchy–Schwarz control the discarded pairings. On the retained entries weight the normalized inequalities by products of norms and sum. Let the tolerance decrease. This argument also proves the corresponding amplification for any fixed identity of adjoint pairings valid in all tests. In particular the sharp of a tensor product of two disk columns may be represented by the tensor product of their sharps. Factor its column action by applying first one column and then the amplified other column. Taking adjoints gives the row identity, and the reverse argument gives the other identity. Uniqueness follows from R339 (UAL1).

Let \(a,b\) be bounded disk algebra columns of the same moving dimension. For the scalar mixed function \(q=a^{\mathsf T}\bar b\), put \(H=a(p)^{\mathsf T}b^\sharp\). We claim
\[
                 \|[H]\|_{\mathcal Q}\le \|q\|_* .              \tag{MPL6}
\]
By (MPL5) the action is \(\pi_c(b(p))^*\pi_c(a(p))\). If \(p\) is constant on the indices of a test, the action is scalar multiplication by the conjugated mixed value in the limit. This follows directly from (MPL5) for constant columns. Otherwise restrict to nonconstant indices and use the dilation of R337 §8, together with the reducing decomposition \(K=K_0\oplus K_1\) of R338 §2, which reduces every scalar algebra action including that of \(H\).

On \(K_0\) use [R334 (DP9)](2026-12-27-r334-damped-analytic-peaks-and-disk-substitutions.md) in the form of R337 §2. The derivative coordinates of the two columns applied to inputs \(x,y\) are \(\bar a\otimes X'\) and \(\bar b\otimes Y'\), respectively, with zero constant part. The derivative measure is \(\ell\,dA/\pi\), \(\ell(t)=\log(1/|t|^2)\), and \(X,Y\) are the Wold representatives. With the first argument conjugated,
\[
  \langle y,\pi(H)x\rangle
       =\lim_{\mathcal U}\int_{\mathbb D}
             \overline{q(t)}\langle Y'(t),X'(t)\rangle
                                   \ell(t)\,dA(t)/\pi .
\]
Cauchy–Schwarz gives the required bound.

For the other part take any packed list from R337 and its indexed spectral space \(E=\mathbf1_{\{|S|\le R\}}K^{[j]}\) for fixed \(R<1\), with synthesis \(J_R\). Write \(D_H\) for the indexed action of \(H\). It commutes with the normal \(S\) and reduces to \(E\). Its pairing is again the pairing of the two columns, now using the amplification just proved. On \(E\) the column expansion in R337 (NS5) and R338 §3 applies. Explicitly, split the spectral disk into finitely many Borel pieces of diameter at most \(\xi\). For a representative \(\lambda\) of a piece and a center \(b_j^0\) of the list, the column of \(a\) there is within \(C_R\|a\|_\infty\xi\) of the column of constants
\(\overline{a(\beta_{b_j^0}^{-1}(\bar\lambda))}\) on copy \(j\), with \(\beta_u(t)=(t-u)/(1-\bar u t)\). The vector Taylor coefficients have norms at most \(\|a\|_\infty\). Use \(\sum_{k\ge1}kR^{k-1}\) for the error and the remainder bound \((k+2)R^{k+1}\|a\|_\infty\) after degree \(k\), by division on the circle. The same points work for \(b\). The constant column pairing is bounded by \(\|q\|_*\) times the two norms in the test limit. Since the pieces reduce \(D_H\), letting \(\xi\downarrow0\) gives \(\|D_H|_E\|\le\|q\|_*\).

By R338 (DSU3), both the action and its adjoint intertwine through \(J_R\). Thus \((\pi(H)^*\pi(H)-\|q\|_*^2I)_+\) vanishes on \(J_R E\), by continuous functional calculus. Those images span a dense subspace of \(K_1\). This avoids any dependence on the norm of synthesis. Apply R339 (UAL1) to finish (MPL6).

## 3. The Hilbert-valued mixed estimate and its operations

Use disk data
\[
      \Theta(t)=A(t)\overline{b(t)},\qquad
      \sup_{n,t}\|A(t)\|_{\mathrm{HS}}<\infty,\qquad
      \sup_{n,t}|b(t)|<\infty ,                                  \tag{MPL7}
\]
where \(A(t)\) here denotes a disk algebra matrix, and \(b(t)\) a disk algebra column. Define \(C=A(p)b^\sharp\) and \(D_1=A^\sharp b(p)\), where the sharp on \(A\) is taken on its flattened Hilbert column. We have
\[
             \mathcal L(\Theta)=[C],\qquad
             \|\mathcal L(\Theta)\|_{\mathcal Q_d}\le\|\Theta\|_* . \tag{MPL8}
\]
Indeed \(\pi_r(C)\) is the row for flattened \(A(p)\) after the column for \(b^\sharp\) amplified over the output index \(i\). Taking adjoints in the reverse order and using (MPL5) gives \(\pi_r(C)^*=\pi_c(D_1)\). The scalar product \(C^{\mathsf T}D_1\) is a lift as in (MPL6) for \(|\Theta|^2\). Use the two columns indexed by \((i,l,k)\) with entries \(A_{il}b_k\) and \(b_l A_{ik}\). Their norms are bounded by the product of the bounds in (MPL7). The sharp for the second is the tensor product described in §2, up to indexing. Thus
\[
       \|\pi_r(C)\|^2
         =\|\pi(C^{\mathsf T}D_1)\|\le\|\Theta\|_*^2 .
\]
This proves (MPL8) by (UAL1).

Concatenation of the matrices and columns gives addition, since the concatenation of sharps has the two required adjoint identities. Hence (MPL8) proves independence of the factorization, linearity and extension to the uniform closure of (MPL7) in the supremum norm over indices and disk points. Each approximant has its own bounds in (MPL7), fixed **before** varying the index or law. These bounds need not stay fixed as the approximation accuracy improves. Completeness and (MPL8) suffice. In particular \(\mathcal L(a)=[a(p)]\) for any bounded analytic disk column by taking \(b=1\).

We need the identities
\[
 \begin{split}
    \mathcal L\left(\sum_i a_i\Theta_i^2\right)
                      &=\left[\sum_i a_i(p) C_i^2\right],\\
    \mathcal L\left((a_i\Theta_i)_i\right)
                      &=\left[(a_i(p) C_i)_i\right]              \tag{MPL9}
 \end{split}
\]
for arbitrary uniformly bounded disk algebra columns \(a_i\), with common output length in the first formula. For the first use \(b\otimes b\) and the matrix with column at \((l,k)\) equal to \(\sum_i a_i A_{il}A_{ik}\). Its Hilbert–Schmidt norm is at most \(\sup_i|a_i|\sum_i|A_{i,\cdot}|^2\) by the triangle inequality. For the second multiply row \(i\) of \(A\) by the column \(a_i\) and stack. Both constructions have the required bounds and the first uses the tensor sharp identity. They pass to the uniform closure by continuity, since the pointwise bilinear operation \((u,v)\mapsto\sum_i a_i(p)u_i v_i\) has norm at most \(\sup_i\|a_i\|_\infty\), and the stacked linear operation has the same bound. In (MPL9) one may therefore use any representative \(C\) of \(\mathcal L(\Theta)\) in the closure case.

## 4. Mixed approximation of the square roots of a disk partition

We prove
\[
        \psi(t)=(\sqrt{\chi_i(r_nt)})_i
             \quad\text{belongs to the uniform closure of (MPL7)} .
                                                                  \tag{MPL10}
\]
A direct weighted construction permits general (MPL1), even when no packed cover of the derivative support is specified.

Fix an approximation tolerance. On the full disk in the variable \(s\), keep only the indicated finite label set for each \(n\). Replace \(\sqrt{x}\) by \(x/\sqrt{x+\delta_0}\) on \([0,1]\), with \(\delta_0>0\) small. The pointwise Euclidean error is at most \(\sqrt{B\delta_0}\), and the resulting real column \(\phi\) has norm at most one and derivative norm at most \(C_{\delta_0}\sigma\). Here and below the derivative norm may be bounded by the sum of the norms of the two real partial derivatives. Smooth this column once more, as in [R290 (RP6)](2026-12-27-r290-rounding-a-disk-partition-with-carleson-packing.md), by setting
\[
          \Phi(s)=\int \phi(s+R(s)v)\zeta(v)\,dA(v),\qquad
              R(s)=\lambda(1-|s|^2)
\]
for a fixed smooth nonnegative probability bump supported in the open unit disk and a small fixed \(0<\lambda<1/16\). The segment gradient bound from (MPL1) gives error at most \(C_{\delta_0}D\lambda\). Differentiating the argument of \(\phi\), whose Jacobian in \(s\) is bounded by \(1+2\lambda\), and changing variables in the integral gives
\[
       \|\nabla\Phi(s)\|\le
        \frac{C_{\delta_0,\lambda}}{y(s)^2}
             \int_{|s-v|<2\lambda y(s)}\sigma(v)\,dA(v).          \tag{MPL11}
\]
Choose \(\delta_0,\lambda\) in this order, before varying \(n\).

Use a fixed small Whitney mesh. More explicitly, in the region \(2^{-k-1}\le y(s)\le2^{-k}\), \(k\ge1\), divide the radial and angular variables into intervals of lengths comparable to \(c\,2^{-k}\), where angles are in turns and \(c>0\) is a sufficiently small absolute constant. Treat the inner disk with a fixed finite mesh of diameter at most \(c\). Use disjoint cells up to edges, with centers \(b_j\) in the cells and \(y_j=1-|b_j|\). They can be chosen so that the cells are contained in \(|s-b_j|\le y_j/16\). Let \(Q_j^*=\{v:|v-b_j|\le y_j/2\}\), which covers the integration disks in (MPL11) for points of cell \(j\). These enlargements have bounded overlap, since their depths are comparable to \(y_j\) and there are boundedly many mesh centers in a disk of radius \(O(y_j)\) at comparable depths. Keep the finitely many cells meeting \(|s|\le s_n=(1+r_n)/2\) and restrict them to \(|s|<s_n\) for the derivative data. Set
\[
        \alpha_j=y_j^{-1}\int_{Q_j^*}\sigma\,dA,\qquad
                         u_j=1-|b_j|^2 .
\]
Then \(\|\nabla\Phi\|\le C_{\delta_0,\lambda}\alpha_j/y_j\) on the corresponding cell. Terms with \(\alpha_j=0\) need no correction. The measure \(\sum\alpha_j u_j\delta_{b_j}\) has box constant bounded only in terms of \(D\) and the mesh. In fact all \(Q_j^*\) with \(b_j\in S(I)\) lie in a fixed enlargement of that box, taking the whole disk for large arcs. Use bounded overlap, \(u_j/y_j\le2\) and (MPL1).

Use the analytic dampers \(h_j^\gamma\) of R334 (DP4) for these weights, with a sufficiently small fixed damping parameter \(\gamma>0\), and put
\[
                  e_j(s)=\frac{u_j}{1-\bar b_j s}\,h_j^\gamma(s).
\]
The notation for \(h_j^\gamma\) specifies the parameter. These functions are in the disk algebra and satisfy
\[
        |e_j|\le2,\quad \sum_j\alpha_j|e_j|^2\le C,\quad
        |e_j|\ge c_0>0\quad\text{on cell }j .                    \tag{MPL12}
\]
Indeed the middle bound in the disk follows from the circle estimate of (DP4) by subharmonicity, since omitting its common factor \(s\) does not affect that circle estimate. The damping phase gives \(h_j^\gamma(b_j)>0\), uniformly close to one for small \(\gamma\) by (DP4). Schwarz–Pick in the fixed small pseudohyperbolic disk containing cell \(j\) gives a uniform positive lower bound there. The undamped factor is bounded below there by comparison with its value one at the center.

Write \(w_j=\beta_{b_j}(s)\), \(s_j(w)=\beta_{b_j}^{-1}(w)\). On the image in this coordinate of the restricted cell define the Hilbert-valued density
\[
       g_j(w)=
       \frac{(\bar\partial_s\Phi)(s_j(w))\overline{s_j'(w)}}
                       {\alpha_j e_j(s_j(w))^4},
\]
and set it equal to zero elsewhere. We omit zero weights. Its norm is uniformly bounded by (MPL11)–(MPL12) and \(|s_j'(w)|\le C y_j\) on this fixed compact subdisk. With ordinary area use
\[
     W_j(w)=\frac1\pi\int\frac{g_j(v)}{w-v}\,dA(v).
\]
Then \(\bar\partial W_j=g_j\) distributionally. On the square \([-1,1]^2\) the potentials are uniformly bounded with modulus of continuity \(Ch\log(e/h)\) for \(0<h\le1/2\). For two arguments at distance \(h\), the integral within \(2h\) of either has size \(O(h)\) by the integrable singularity, and outside use \(O(h/|w-v|^2)\) for the difference kernel. The bounds use only Hilbert norms.

Consequently
\[
        \Phi(s)-\sum_j\alpha_j e_j(s)^4 W_j(w_j(s))
\]
is analytic on \(|s|<s_n\), by cancellation of the distributional derivatives on the disjoint cells and continuity. The change of variables contributes \(\overline{w_j'(s)}\), canceling the factor \(\overline{s_j'(w)}\). The sum is uniformly bounded by (MPL12). After \(s=r_nt\) the analytic remainder is a uniformly bounded disk algebra column, hence of the form (MPL7).

Approximate all \(W_j(w)\) by polynomials in \(w,\bar w\) on the square, to a common arbitrarily small tolerance, with degrees and coefficient norms bounded independently of the label dimension, the weights and the mesh length. For instance, use tensor Bernstein polynomials after affine rescaling of the square. Uniform convergence at a degree depending only on the common bound and modulus follows from the two binomial variance bounds by splitting into a small neighborhood and its complement. At fixed degree the monomial coefficients are fixed linear combinations of the sampled values. The error after summation is at most a fixed multiple of the tolerance by \(\sum\alpha_j |e_j|^4\le4C\).

In the polynomial sum insert the factor
\[
                    1-(1-|e_j|^2/4)^M
\]
at each \(j\). The additional error is at most \(C'/M\) with the polynomial bounds fixed, since \(\sup_{0\le x\le4}x(1-x/4)^M\le4/(M+1)\) and (MPL12) holds. This removes the term with power zero in \(|e_j|^2\). Each resulting sum, up to a fixed scalar, has the form
\[
      \sum_j
       \big(\sqrt{\alpha_j}\,c_j e_j^{4+k} w_j^{\,a}\big)
                   \overline{\big(\sqrt{\alpha_j}\, e_j^k w_j^{\,b}\big)},
                   \qquad 1\le k\le M ,
\]
where \(c_j\) are the Hilbert coefficients of the chosen monomial. The two factors, viewed as a matrix with columns indexed by \(j\) and a column indexed by \(j\), have bounded Hilbert–Schmidt and Euclidean norms respectively by (MPL12). This uses \(k\ge1\) on the second factor. Each is analytic in \(s\), and radial substitution puts both into the disk algebra. Concatenate the finitely many monomials and the analytic remainder. Their bounds may depend on the chosen tolerance, but are uniform in \(n\) and the ranks. This proves (MPL10).

## 5. From a Hilbert column to absolute-sum probability lifts

Let \(P=\mathcal L(\psi)\). By (MPL8) and the first formula of (MPL9) with all scalar \(a_i=1\),
\[
                 \|P\|_{\mathcal Q_N}\le1,\qquad
                           \sum_i P_i^2=[1] .
\]
Here and below sums over the label length are operations on representatives before taking the quotient. Both \(\pi_c(P)\) and \(\pi_r(P)\) are contractions, and their product in the order \(\pi_r(P)\pi_c(P)\) is the identity. Thus \(\pi_r(P)=\pi_c(P)^*\). Indeed \(\pi_c(P)\) is isometric, and the component of \(\pi_r(P)^*x\) on its range equals \(\pi_c(P)x\), already of norm \(\|x\|\). This holds in every test. R339 §4 applies with both classes equal to \(P\). For any \(0<\epsilon\le1\), take the average \(f=(f_i)\) of its two representatives in (UAL9). Then
\[
          [f]=P,\qquad |f|\le1+\epsilon,\qquad
                  |\operatorname{Im} f|\le\epsilon
\]
everywhere on the closed bidisk.

Fix a label \(i_0\) at each index. Put \(s_i=|f_i|^2,\ S_0=\sum_i s_i\), and define
\[
 \begin{split}
   L_i&= f_i^2+\mathbf1_{i=i_0}\left(1-\sum_j f_j^2\right),\\
   \lambda_i&=s_i/\max(1,S_0)+\mathbf1_{i=i_0}(1-S_0)_+ .
 \end{split}                                                     \tag{MPL13}
\]
These have the asserted regularity and both sums are one. We have \(\sum_i|f_i^2-s_i|\le2|f|\,|\operatorname{Im} f|\le4\epsilon\), and \((S_0-1)_+\le3\epsilon\). Passing from \((s_i+\mathbf1_{i=i_0}(1-S_0))_i\) to \(\lambda\) costs at most \(2(S_0-1)_+\) in absolute sum. This proves \(\sum_i|L_i-\lambda_i|\le14\epsilon\). The extra term in \(L_{i_0}\) has zero scalar class. Its product with any bounded algebra column still has zero class. Now (MPL8)–(MPL9) applied to \(a-\sum_i a_i\psi_i^2\) prove (MPL3).

## 6. The physical mean square estimate

Use the second formula of (MPL9) with \(a_i=a-v_i\) and (MPL8). They give
\[
      \left\|\left[(f_i(a(p)-v_i))_i\right]\right\|_{\mathcal Q_{Nd}}
                          \le\eta ,                              \tag{MPL14}
\]
where in this display the quotient is the **column quotient for the entire stacked dimension**. Consequently its column of component adjoints maps \(x\) to a vector of norm at most \(\eta\|x\|\) in the test limit. This also holds on auxiliary arrays by applying the supremum bound for any representative of the class and taking the infimum. Zero classes act by zero on arrays by the same Hilbert–Schmidt estimate as in R339 §1.

Write \(u=T_{a(p)}x\) and \(y_i=u-\bar v_i\otimes x\), with the same formulas for representatives. Then \(u\) is singular on the amplified space by adjoint commutation and \(\|u\|\le\|x\|\). The stack in (MPL14) acts by \((T_{f_i}y_i)_i\). Since \(f_i y_i\) belongs to the analytic space, orthogonal projection gives, on each finite test,
\[
 \sum_i\|T_{f_i}y_i-f_i y_i\|_2^2
 \le \int \sum_i|\bar f_i-f_i|^2|y_i|^2\,d\mu
 \le 8\epsilon^2(\|u\|_2^2+\|x\|_2^2).
\]
There is no factor for the number of labels because \(u\) is common and \(|v_i|\le1\). It follows that the limiting integral in (MPL4) with weights \(s_i\) is at most \((\eta+4\epsilon)^2\|x\|^2\).

For any singular array \(z\), the scalar class identity \([\sum f_i^2]=[1]\) gives
\[
       \lim_{\mathcal U}\int \overline{\sum_i f_i^2}|z|^2\,d\mu
                                      =\|z\|^2 .
\]
Indeed use \(\langle z,T_{\sum f_i^2}z\rangle\), with the first argument conjugated. Thus \(\lim_{\mathcal U}\int S_0|z|^2\,d\mu\ge\|z\|^2\), and
\[
        \lim_{\mathcal U}\int(1-S_0)_+ |z|^2\,d\mu
                 \le 3\epsilon\|z\|^2
\]
by the uniform bound on \((S_0-1)_+\). By (MPL13) the weight change can increase the integral by at most the contribution of \((1-S_0)_+ |y_{i_0}|^2\). Bound this by applying the preceding estimate to \(u,x\) with the pointwise factor two on their squared norms. The increase is at most \(12\epsilon\|x\|^2\). Since \(0\le\eta\le2\), taking \(\epsilon\le\min(1,\tau/50)\) proves both (MPL2) and (MPL4) for the same choices.

## 7. Choice for a Schur column and limitations

Given a disk algebra Schur column \(a\) and target oscillation \(0<\xi<1\), use [006 §9 (19)–(20)](../../output/pdf/bidisk-corona-2026-12-24/notes/006-bidisk-theorem-D.tex) at tolerance \(\xi\) for \(a\). At each index choose \(r_n\) so close to one that \(\sup_t |a(t)-a(r_nt)|\le1/n\) by individual uniform continuity. Take \(c_i\) in the support of the retained \(\chi_i\). Then \(v_i=a(c_i)\) has error at most \(\xi+1/n\) on the support of \(\theta_i\). Thus (MPL3) has right side at most \(\xi\) and (MPL4) has coefficient at most \(\xi^2+\tau\). All constants in (MPL1) here depend only on \(\xi\). One may prescribe several simultaneous columns by stacking with fixed weights. For general partitions the results use radial restriction, with finitely many labels at each index. A finite continuous closed-disk partition satisfying (MPL1) can also be used without radial restriction, since one may choose the radii to give errors tending to zero in absolute sum for the weights, hence in Euclidean norm for the square roots. Pad by zeros if necessary.

The algebra coefficients may depend on the parent sequence, the parameter and the partition, including the radii and slack. They are independent of all regular laws. The disk columns in (MPL3) may vary with the label after the coefficients have been chosen. The physical estimate (MPL4) uses **constant** comparison vectors. Replacing them there by unrelated label-dependent operator outputs loses the common pointwise bound in §6. The weights need not be supported on the literal sets \(\{\theta_i(p)>0\}\) at physical points, and the operator \(T_{a(p)}\) is a compressed adjoint. This proof does not compare the original parent pointwise with its quotient values and does not yield unrestricted uniform division. A further test is to handle a bidisk family depending on the chosen labels with no Hilbert factorization through the disk parameter.
