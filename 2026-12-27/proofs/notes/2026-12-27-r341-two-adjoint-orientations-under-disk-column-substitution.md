# R341. Two adjoint orientations under substitution of a disk column

27 December 2026, endpoint. Conditional working proof. We extend [R339 (UAL8)](2026-12-27-r339-universal-analytic-lifts-of-normal-adjoints.md) to vector outputs of bounded length products of matrix functions, with all the matrix sizes and the output dimension allowed to grow. The disk-column case uses no scalar factorization of a vector. The main inputs are the all-law norm identity of R339, the synthesis theorem of [R337](2026-12-27-r337-normality-for-all-disk-substitutions.md) and the two reducing parts of [R338](2026-12-27-r338-diagonal-substitutions-and-normality-of-words.md).

## 1. Statement and conventions

Use the parents \(F_j\in A(\mathbb D^2)^{1\times m}\) of R339 with \(m,\delta\) fixed and \(\delta\le |F_j|\le1\) on the closed bidisk. For a regular probability \(\nu\) on the distinguished torus, with density bounded above and below by positive constants for that test, put \(\mathcal H_\nu=\overline A^{L^2(\nu)}\), \(A=A(\mathbb D^2)\). Use arbitrary subsequences and free ultrafilters, suppressing the sequence index. Write \(K_\nu(e)\) for the kernel of the ultraproduct of the parent adjoints on \(\mathcal H_\nu^e\), with \(e\) finite at each test and no uniform bound. Write \(K_\nu=K_\nu(1)\). The convention for a finite sum of such spaces with separate regular laws is the same. Inner products are conjugate-linear in the first entry.

For an analytic algebra matrix \(G\) of size \(d\times e\), denote multiplication by \(M_G\) and put
\[
 C_G^0=M_{G^{\mathsf T}}^*,\qquad D_G^0=M_G^*,
 \qquad
 C_G:K(e)\longrightarrow K(d),\quad D_G:K(d)\longrightarrow K(e)
\]
for the corresponding ultraproduct restrictions. Thus \(C_G\) has the entrywise adjoints in the original order. Both maps have bound \(\|G\|_\infty\) in operator norm, since transpose preserves that norm. They preserve singularity by adjoint commutation with the parent on each auxiliary copy. All matrices act before passing to the ultraproduct. A star on \(C_G,D_G\) means the Hilbert adjoint **between singular spaces**. For compatible matrices,
\[
             C_{GH}=C_G C_H,\qquad D_{GH}=D_H D_G .
\]
For a column \(g\) these maps are \(\pi_c(g),\pi_r(g)\) of R339.

Say a contractive column sequence \(g\) has the lifting property when there is a single class \([q]\in\mathcal Q_d\) of norm at most one with
\[
                 D_q=C_g^*,\qquad C_q=D_g^*                     \tag{TOS1}
\]
for every regular-law test, including every subsequence and ultrafilter. Here \(\mathcal Q_d\) is the quotient of bounded algebra columns in the Euclidean supremum norm by the closure of products \(FG\) using bounded \(m\times d\) arrays in Hilbert–Schmidt supremum norm, with the product viewed as a column. The class is unique by (UAL1).

**Substitution theorem.** Let \(p\in A\) be a moving scalar contraction such that the action of \(\beta_b(p)\), \(\beta_b(t)=(t-b)/(1-\bar b t)\), is normal for every moving \(b\in\mathbb D\) in all those tests. Let \(a\in A(\mathbb D)^n\) be a Schur column and \(M\in A^{d\times n}\) a matrix contraction. All data and both dimensions may move. Then
\[
 \boxed{\quad
 \text{if every moving }g_c=M a(c),\quad c\in\mathbb D,\quad
 \text{has (TOS1), then }g=M a(p)\text{ has (TOS1).}\quad}        \tag{TOS2}
\]
The notation “every moving” allows independent choices at all sequence indices. One may extend a choice on a subsequence arbitrarily elsewhere. The proof takes the norm bounds before any choice of label count or law.

In particular \(a(p)\) has (TOS1), taking \(M=I\). Constant numerical columns lift by entrywise conjugation. Inductively, for any fixed \(k\), the entire column
\[
            A_k(p_k)\cdots A_1(p_1)v                            \tag{TOS3}
\]
has (TOS1) when the \(A_i\) are disk algebra matrix contractions, the \(p_i\) satisfy the normalized hypothesis above and \(v\) is any moving numerical unit-ball input of appropriate size. Freeze \(a(t)=A_1(t)v\) first. Every frozen value is an allowable input to the shorter word. The norm of the lifted class is at most one throughout. Thus (UAL9)–(UAL10) apply to these columns. R338 §6 gives additional sources of parameters satisfying the hypothesis.

## 2. A simultaneous finite test

For a contractive sequence \(g\), (TOS1) is equivalent to the following statement. For each \(\eta>0\) there is a \(\kappa>0\) such that at every sufficiently late index there is an algebra column \(q\) of norm at most one satisfying
\[
 \begin{split}
 |\langle x,qy\rangle-\langle x,C_g^0 y\rangle|&\le\eta,\\
 |\langle u,q^{\mathsf T}z\rangle-\langle u,D_g^0 z\rangle|&\le\eta
 \end{split}                                                     \tag{TOS4}
\]
for all regular laws, all unit-ball inputs \(x,z\in\mathcal H_\nu^d\), \(y,u\in\mathcal H_\nu\) with each corresponding parent adjoint norm at most \(\kappa\). Either pair can be tested separately. The same \(q\) must work in both lines.

Indeed choose a representative of (TOS1) of norm at most \(1+\tau\) and divide by \(1+\tau\). In every singular test the two errors in operator norm are at most \(\tau\). For \(\tau<\eta\) violations of (TOS4) for this sequence with thresholds decreasing to zero along a subsequence would contradict that bound. Conversely take (TOS4) for each fixed \(\eta\), filling initial indices by zero. On singular tests both errors are at most \(\eta\) in operator norm by limiting the pairings, truncating input norms to one as necessary. By (UAL1) the classes are Cauchy as \(\eta\) decreases to zero, using the first line. Both actions are continuous for the quotient norm by R339 §1. The limit proves (TOS1).

When every moving selection from a family satisfies (TOS1), the thresholds and starting indices in (TOS4) are uniform over the family. Otherwise choose increasingly late indices at which some member admits no such \(q\) for threshold \(1/l\), \(l\to\infty\), and complete that selection to a sequence. This contradicts (TOS4).

## 3. Multiplication maps between different laws

Allow a single law \(\nu\) and a finite list of laws \((\mu_i)\), written together as \(\mu\) with physical space \(\bigoplus_i\mathcal H_{\mu_i}\). Let \(y_i\) be scalar algebra polynomials and \(z_i\) column algebra polynomials of length \(d\), with
\[
           \sum_i (|y_i|^2+|z_i|^2)\,d\mu_i\ \le B^2\,d\nu       \tag{TOS5}
\]
for a uniform finite \(B\). This is a domination of measures. All data can move. Form the physical maps
\[
 \begin{array}{lll}
 Y:\mathcal H_\nu\to\mathcal H_\mu,& Yf=(y_i f)_i,&
 Y_d=Y\otimes I_d,\\
 Z:\mathcal H_\nu^d\to\mathcal H_\mu,& Zf=(z_i^{\mathsf T}f)_i,&
 \widetilde Z:\mathcal H_\nu\to\mathcal H_\mu^d,\quad
                      \widetilde Z f=(z_i f)_i .
 \end{array}
\]
They have norms at most \(B\), also after tensoring by an independent numerical identity. Denote by \(L,L_d,R,S\) the full adjoints of \(Y,Y_d,Z,\widetilde Z\) respectively, restricted on their inputs to the corresponding singular spaces. Their outputs are singular because the original maps intertwine multiplication by each parent entry. In particular
\[
 L:K_\mu\to K_\nu,\quad L_d:K_\mu(d)\to K_\nu(d),\quad
 R:K_\mu\to K_\nu(d),\quad S:K_\mu(d)\to K_\nu.
\]

The identities to prove for \(g\) are
\[
 \boxed{\quad
 C_{g,\nu}^* L_d=L C_{g,\mu}^*,\qquad
 C_{g,\nu}^* R=S D_{g,\mu}^* .\quad}                             \tag{TOS6}
\]
If they hold in every such test, then \(g\) has (TOS1). We give the separation proof below.

First record the converse with arbitrary extra labels. If \(g_\lambda\) on a finite moving label list is taken from a family having (TOS1) for every moving selection, (TOS6) holds for the indexed diagonal actions on these labels with the four maps amplified by the identity on labels. The same \(g_\lambda\) is used on both sides and at every law copy \(i\). Indeed choose \(q_\lambda\) by uniform (TOS4). Its indexed \(D,C\) actions are within \(\eta\) of the restricted adjoints of the indexed \(C,D\) actions of \(g_\lambda\), respectively. For the proof as in (UAL6), in a singular input pair discard the components where one parent error exceeds \(\kappa\) times that component's norm. Use the indices \((\lambda,i)\) on the sum. Each bad set has negligible squared mass for its own input. The omitted pairings cost \(o(1)\) by Cauchy–Schwarz. Use (TOS4) on normalized pairs on the remaining components and sum with the products of norms as weights. For each \(q_\lambda\) the physical multiplication identities
\[
             Y_d M_{q_\lambda}=M_{q_\lambda}Y,\qquad
             Z M_{q_\lambda}=M_{q_\lambda^{\mathsf T}}\widetilde Z
\]
are exact. Take their adjoints and restrict to singular inputs. The discrepancy in either indexed identity (TOS6) is at most \(2B\eta\). Let \(\eta\downarrow0\). This proves the indexed assertion without identifying the restricted adjoint of an indexed map with a sum of individually restricted adjoints.

## 4. The separation implication of (TOS6)

Suppose (TOS6) holds for every test satisfying (TOS5), for each fixed finite bound \(B\). We apply the simultaneous separation of R339 §2 with vector coefficients. First allow \(q\) in the Euclidean unit ball of \(H^\infty(\mathbb D^2)^d\). This ball is weak-star compact in the boundary \(L^\infty\) space at each index, by the analytic Fourier conditions. The tests are weak-star continuous by regularity and Cauchy–Schwarz.

If the holomorphic version of (TOS4) fails for a fixed \(\eta>0\), use a sequence of violations with thresholds decreasing to zero. At each index take a finite witnessing list by compactness and separate its image from the closed polydisk of errors of radius \(\eta\) around the target values. Normalize the complex separating coefficients to absolute sum one. Split their absolute values by square roots between the two inputs, putting the phases in one input. Use disjoint copies \(i\) for the pairs of each orientation, filling the missing pair by zero. Approximate all inputs by algebra polynomials with total squared error tending to zero, possible by the definition of each physical space. All pairing bounds change by \(o(1)\), uniformly over the contractive analytic columns. We get
\[
 \begin{split}
  \|x\|^2+\|u\|^2,\quad\|y\|^2+\|z\|^2&\le 1+o(1),\\
  \operatorname{Re}\big(\langle x,C_g^0 y\rangle+
                   \langle u,D_g^0 z\rangle\big)&\ge b+\eta-o(1),\\
  b=\|\Lambda\|_{(A^d)^*},\quad
  \Lambda(f)&=\langle x,Y_d f\rangle+\langle u,Zf\rangle .
 \end{split}                                                     \tag{TOS7}
\]
Here \(x=(x_i),u=(u_i),y=(y_i),z=(z_i)\) and all four parent adjoint norms tend to zero. The algebra ball is contained in the holomorphic ball, so its support function \(b\le1+o(1)\) suffices.

Represent \(\Lambda\) by a vector density \(H\) with respect to normalized Haar \(m_2\), of bounded essential supremum for that index and variation \(\|H\|_1\le b+o(1)\). As in (UAL1), convolve a norm-preserving Hahn–Banach measure extension by a product Fejér kernel and add the original bounded density from (TOS7) minus its own convolution by the same kernel. This keeps all analytic moments and the added term can be made arbitrarily small in \(L^1\) separately at each index. For fixed \(\epsilon>0\), take
\[
 d\nu=\frac{|H|\,dm_2+\epsilon\sum_i(|y_i|^2+|z_i|^2)\,d\mu_i+
                           \epsilon\,dm_2}{W},
 \qquad W\le b+2\epsilon+o(1).
\]
This is a regular law satisfying (TOS5) with \(B^2\) bounded by a fixed upper bound on \(W/\epsilon\). On the physical space the representing vector \(Y_d^*x+Z^*u\) has norm at most \(\sqrt{W\|H\|_1}\) by density of \(A^d\) and Cauchy–Schwarz. It is singular in the limit.

Pass to the ultraproduct. The complex target on the second line of (TOS7), before taking its real part, has limit
\[
 \begin{split}
 \langle C_{g,\mu}^*x,Y1\rangle+
 \langle D_{g,\mu}^*u,\widetilde Z1\rangle
   &=\langle L C_{g,\mu}^*x+S D_{g,\mu}^*u,1\rangle\\
   &=\langle C_{g,\nu}^*(L_d x+R u),1\rangle .
 \end{split}
\]
The first line uses singularity of both inputs in each pair. It also uses the restriction of the full adjoints of \(Y,\widetilde Z\) on singular inputs, so no singularity is demanded of \(1\). The second line is (TOS6). The modulus is at most \(\sqrt{b_*(b_*+2\epsilon)}\), where \(b_*=\lim_{\mathcal U}b\). Let \(\epsilon\downarrow0\) only after this limit, obtaining the contradiction to (TOS7).

Finally use the holomorphic conclusion at tolerance \(\eta/2\) and threshold \(2\kappa\). At each sufficiently late index rotate both physical coordinates close enough to the identity that the changes in \(F,g\) in uniform norm are at most \(\kappa,\eta/4\), respectively. Transport of the laws and inputs preserves the analytic spaces and norms. Thus the rotated \(q\) have error at most \(3\eta/4\) at threshold \(\kappa\), in both orientations. Average by a product Fejér kernel with mass outside those angles below \(\eta/8\), using the error bound two elsewhere. This gives a polynomial column of Euclidean norm at most one fulfilling (TOS4). The degree may depend on the index. This proves the implication of (TOS6).

## 5. Transferring the four maps to the two reducing parts

In proving (TOS2) it now suffices to prove (TOS6). The indexed version for every list of frozen values \(M a(c_\lambda)\) is available from §3. Work on an arbitrary test of (TOS5). If \(p\) is constant on an ultrafilter-large set, approximate \(a(p)\) there by \(a(c)\), \(c\) interior, to an error tending to zero by individual continuity. This proves (TOS6) in that case. Otherwise restrict to nonconstant \(p\).

Use the dilation of R337 §8 at each law, with the same conditional law of \(t\) given the physical point, namely Poisson at \(p\), or the point mass for a circle value. On the sum use the direct sum of dilations. All normalized actions needed on the sums, including additional common auxiliary spaces and indexed lists, are normal by R337 §8. In its uniformity argument a failure of the single-copy inequalities uniformly over laws would itself give a moving sequence of laws, excluded by the all-law hypothesis. The hypothesis applies to every moving center as required there.

The four analytic maps in §3 extend by the very same formulas to the dilation spaces. Their bounds follow by integrating (TOS5) against the common conditional law. They carry the polynomial generating sets into the target dilation spaces, commute with multiplication by \(t\), and intertwine conditional expectation onto the original spaces. The last assertion holds first on \(t^k f\) by substituting \(p^k f\), then by closure. Thus their dilation adjoints preserve the original spaces and have precisely the prescribed actions there. In Wold coordinates these analytic maps are bounded rectangular operator multipliers between Hardy spaces, by the shift intertwining. We use singular spaces with the constraint of R337 §8 on each side. This constraint identifies precisely the original singular spaces. All these facts hold with independent auxiliary identities.

Here and below use \(K_0,K_1\) of R338 §2 separately at each law system and each auxiliary dimension, with a **common** packed list and disk row for a whole auxiliary space. In the following paragraph \(T\) denotes any of \(L,L_d,R,S\) or the actions \(C_G,D_G\) of bounded original matrices between specified auxiliary dimensions. We also allow either orientation of a disk matrix acting in the dilation variable when its evaluation at \(p\) preserves the original singular spaces. The uniform bounds are understood before passing to the ultraproduct. The source and target are denoted by \(U,V\). Each \(T\) comes from an adjoint multiplier \(T_A\) between the Wold spaces and takes the source singular space into the target, also on indexed sums. This applies in particular to \(M\) and the disk column \(a\). The action of the product \(g\) can be factored on singular spaces by the formulas of §1. No identity of these product symbols on the whole dilation is needed.

For a packed list of centers \(b_j\) and a fixed \(0<r<1\), use the synthesis \(J_{U,r}:E_U\to K_U\) of (NS4), where \(E_U\) is the spectral subspace \(|S_U|\le r\) for the indexed normal shift \(S_U=\operatorname{diag}(T_{\beta_{b_j}})|_{K_U^{[j]}}\), and likewise for \(V\). The indexed map \(T^{[j]}\) intertwines the normal shifts and all their spectral projections. This follows by normal intertwining on the direct sum. Put \(T_E=T^{[j]}|_{E_U}:E_U\to E_V\). Then
\[
          T J_{U,r}=J_{V,r}T_E,\qquad
          T^* J_{V,r}=J_{U,r} T_E^*.                             \tag{TOS8}
\]
The first identity follows from the rectangular operator coefficient calculation after (NS4), applied to \(A\) at each center. The coefficient tail estimate there is bounded by the symbol norm times \(r^{N+1}\) for input truncation at \(N\). The double series is summable by \(\sum_{l,k}(l+1)^3r^{l+k}<\infty\). For the second, the common disk row maps satisfy \(X_{l,V}T=T^{[j]}X_{l,U}\). Take adjoints between singular spaces and use (NS11) on a given \(v\in E_V\) and on \(T_E^*v\), with the same analytic rows on the same list. The successive limits of (NS11) suffice on these two vectors. Thus \(T\) and its restricted adjoint preserve the respective \(K_1\) parts by closed span, and also the orthogonal complements \(K_0\) by R338 §2.

## 6. The synthesized part

On the spectral subspaces \(E\) of §5, partition the disk \(|s|\le r\) into finitely many Borel pieces of diameter at most \(\eta\). In each piece choose a point \(\lambda\) therein and use the moving list \(c_j=\beta_{b_j}^{-1}(\bar\lambda)\) on that piece. The relevant indexed maps intertwine the spectral projections at their respective sources and targets. This holds for their restricted stars as well, by normal intertwining. It applies also to the indexed frozen maps with different symbols at the different centers.

For either orientation of \(a\), expand \(a\circ\beta_{b_j}^{-1}\) in Taylor coefficients of vector norm at most one. In the adjoint action these become conjugated numerical columns or their transposes. The expansion on \(E\) is (NS5), since the remainder after degree \(N\) factors through the \((N+1)\)-st shift power with norm cost at most \(N+2\), by division on the circle. Thus on the selected piece either orientation differs from the corresponding constant action of \(a(c_j)\) by at most
\[
               \eta \sum_{k\ge1}k r^{k-1}=\eta/(1-r)^2 .
\]
Indeed the conjugate of the disk variable for the scalar adjoint is represented there by the normal shift, within \(\eta\) of \(\lambda\). The same estimate holds for the restricted stars between these pieces. Multiplication by the matrix action of \(M\) in the correct order preserves the bound. Apply the indexed frozen identities (TOS6) from §3. The discrepancy in either identity for the maps restricted to \(E\) is at most \(2B\eta/(1-r)^2\) on each piece. Orthogonality at source and target gives that bound on the entire \(E\). Let \(\eta\downarrow0\) at fixed \(r\).

Use (TOS8) for each factor to transfer these identities to the synthesis images. For instance, on a synthesis \(J_{\mu,r} v\) of scalar input the second discrepancy is the synthesis on the \(\nu\) side of
\[
          (C_{g,\nu})_E^* R_E v-S_E (D_{g,\mu})_E^* v,
\]
which vanishes. The same computation for the first starts with a \(d\)-dimensional auxiliary input. By taking the closed spans at all packed lists and radii we have (TOS6) on \(K_1\).

## 7. Maps on the remaining part and both orientations of (DP9)

We give details of the estimates used for the rectangular maps. In Wold coordinates use \(\mathcal J X=(X(0),X')\) with derivative norm in \(L^2(\ell\,dA)\), \(\ell(t)=\log(1/|t|^2)\) and area divided by \(\pi\). By Green this is an isometry. On \(K_0\) the constant term vanishes in the ultraproduct by [R334 (DP6)](2026-12-27-r334-damped-analytic-peaks-and-disk-substitutions.md) as used in R337 §2. We identify \(\mathcal J x\) with the derivative component there. All occurrences of \(K_0\) use the whole coefficient space, including the indicated auxiliary dimensions.

Let \(T=T_A\) be one of the actions of §5, with \(A\) an analytic multiplier from the target coefficient space of \(T\) to its source coefficient space. For \(X\) representing \(x\in K_{0,U}\) put \(Y=T_A X\) on the full Wold spaces and
\[
       \mathcal D(t)=X(t)^* A(t)-\mathbb E_t[X^* A],
\]
where \(\mathbb E_t\) is Poisson expectation of the boundary function. As in (DP7)–(DP8), the nontangential maximal function of \(\|\mathcal D\|\) has second norm \(o(1)\). Here are the details of the change of spaces. Scale \(T\) to a contraction and take the same symbol \(A\) on each member of a packed list. In (DP7) the factor \((A-A(b_j))/\beta_{b_j}\) has norm at most two and the required range for (DP5). The inverse image of the stack of damped scalar rows on \(X\) belongs to the singular source on \(|S_U|=1\) by (DP3). Its image under \(T^{[j]}\) belongs to the singular target on \(|S_V|=1\) by normal intertwining. Its low slots therefore have summed squared norm \(o(1)\), which is the second integral estimate of (DP7). The first integral there equals \(-\sqrt{u_j}\mathcal D(b_j)\) for the unit coefficients, \(u_j=1-|b_j|^2\). Use (DP5), then send the damping parameter to zero. This gives (DP8) for unit coefficients on every packed list. The thinning estimate of R337 §2 gives the weighted version, and cone selection as in R334 §4 gives the maximal bound. No sum of estimates for the individual matrix entries is used.

For a smooth contraction \(\theta\) on an independent auxiliary factor, with gradient bounded by \(C/(1-|t|)\) and supported on uniformly packed Whitney boxes, let \(V_{\theta,U}\) denote the change of auxiliary space in (DSU4), defined by \(\mathcal J^*(0,\theta X')\). It maps \(K_{0,U}\) into the corresponding remaining part with the new auxiliary factor and acts by \(\theta\) in derivative coordinates, as in R338 §4. In particular if \(\theta\) is a column on a label space \(I\) and its input factor is scalar, then
\[
     V_{\theta,V}T=T^{[I]}V_{\theta,U},\qquad
     V_{\theta,U}T^*=(T^{[I]})^*V_{\theta,V}
                         \quad\text{on the respective }K_0.       \tag{TOS9}
\]
For clarity, the commutation proof works between different laws. The integrand in [R003 (L3)](2026-12-26-scalar-localization.md) before inserting the auxiliary matrix is
\[
         X'^*(Af)'-Y'^* f'
              =\partial\big((\bar\partial\mathcal D)f\big)
\]
for a test \(f\) in the target Hardy space. Pair the independent auxiliary factors with \(\theta^*\). The two integrations by parts of (L4) use the maximal estimate just proved and the vanishing packed derivative energies of \(X,Y\), available by §5 and (DP6). The term with \(\nabla\theta\) against \(\bar\partial\mathcal D\) uses \(\|\bar\partial\mathcal D\|\le\|A\|\|X'\|+\|Y'\|\), and \(|\nabla\theta|\,dA\) has bounded box constant. The term after the second integration uses \(\|\mathcal D\|\) against this same measure and the maximal estimate. The outer boundary term vanishes as the radius goes to one for each individual test by \(\|\mathcal D(\rho\,\cdot)\|_2\to0\), by Hardy convergence of the two factors and of their Poisson extension. The constant and compact terms vanish in the test limit by compact vanishing and the maximal estimate. These estimates hold on the whole Hilbert spaces since \(\theta\) acts on a separate factor and commutes with \(A\) there. This proves the first identity, including with a general rectangular \(\theta\) on that factor. Apply it to \(\theta^*\) and take adjoints, using \(V_\theta^*=V_{\theta^*}\) between the remaining parts and the reduction of §5. This proves the second identity.

For the disk column of length \(n\) the two derivative formulas, with any common independent multiplicity \(e\), are
\[
 \begin{array}{ll}
 \mathcal J C_{a(p)}x=(\bar a\otimes I)\mathcal J x,
       &x\in K_0(e),\\
 \mathcal J D_{a(p)}y=(\bar a^{\mathsf T}\otimes I)\mathcal J y,
       &y\in K_0(n e).
 \end{array}                                                     \tag{TOS10}
\]
The first is (DP9). For the second use the column symbol \(A=a(t)\otimes I\) acting from the coefficient space with multiplicity \(e\) into that with multiplicity \(ne\). The input of \(T_A\) now has multiplicity \(ne\). In both orientations \(\|A'(t)\|_{\rm op}=|a'(t)|\), the Euclidean norm of the derivative of the disk column. Therefore the calculation of [R002 (P8)–(P9)](2026-12-26-physical-projections.md) gives
\[
 \begin{split}
  \bar\partial\mathcal D&=X'^*A-Y'^*,\qquad
  \partial\bar\partial\mathcal D=X'^*A',\\
  \int\ell\,|\langle\partial\bar\partial\mathcal D,\mathcal D\rangle|\,dA
    &\le \|\mathcal J X\|
              \left(\int\ell |a'|^2\|\mathcal D\|^2\,dA\right)^{1/2}
      =o(1).
 \end{split}
\]
Indeed \(\ell |a'|^2 dA\) is Carleson with absolute embedding bound for analytic scalar \(f\), by \(a'f=(af)'-af'\) and Green, giving the squared bound \(4\|f\|_2^2\). This gives the box bound and the estimate with the nontangential maximal function of \(\mathcal D\). Green applied on finite radii to \(\|\mathcal D\|^2\) as in (P9), with its boundary term bounded by the squared maximal norm, yields \(\int\ell\|\bar\partial\mathcal D\|^2dA=o(1)\). The constant term of \(Y\) vanishes as well by \(Y\in K_0\) in the limit. This proves (TOS10). The argument uses the derivative of a Hilbert column only. No such bound for the operator derivative of \(M\) is imposed.

## 8. Freezing on the remaining part

Fix \(0<\eta<1\). For the Hilbert column \(a\) apply [006 §9 (19)–(20)](../../output/pdf/bidisk-corona-2026-12-24/notes/006-bidisk-theorem-D.tex) with oscillation \(\eta/3\) and then [R290 (RP2)–(RP3)](2026-12-27-r290-rounding-a-disk-partition-with-carleson-packing.md). There is a finite label version with a smooth nonnegative partition \(\chi=(\chi_i)_{i\in I}\) and \(c_i\in\mathbb D\) such that
\[
 \begin{split}
 &|a(t)-a(c_i)|\le\eta\quad\text{on }\operatorname{supp}\chi_i,\\
 &\sum_i|\nabla\chi_i|\le C_\eta\,\mathbf1_E/(1-|t|),\qquad
                \sum_i\chi_i^2=1\quad\text{off }E .
 \end{split}                                                     \tag{TOS11}
\]
Here \(E\) is covered by uniformly packed Whitney boxes for fixed \(\eta\). Indeed (RP3) gives a cover by fixed pseudohyperbolic disks with packed centers. Each disk meets boundedly many Whitney boxes of comparable depth, allowing a fixed enlargement of any tested box in summing their depths. For the finite labels, pick one point of each nonempty original rounded support. Group their \(a\)-values by a finite \(\eta/3\)-net of the finite-dimensional unit ball, and choose \(c_i\) from the points in each nonempty group. Within a group the selected values differ by at most \(2\eta/3\). The grouped weights are smooth by local finiteness, and the oscillation bound follows also on the relative closures by continuity. Grouping preserves purity and the sum-of-gradients bound. No limit in the number of labels is taken at fixed test.

In derivative coordinates the adjoints in (TOS10) act on the corresponding \(K_0\) parts by
\[
       \mathcal J C_{a(p)}^* y=(a^{\mathsf T}\otimes I)\mathcal J y,
       \qquad
       \mathcal J D_{a(p)}^* x=(a\otimes I)\mathcal J x .          \tag{TOS12}
\]
To justify this, \(\sum_i\chi_i a(c_i)\) approximates \(a\) in uniform Euclidean norm to within \(\eta\). It and its conjugate and two transposes are smooth auxiliary contractions with gradient bound and support as in (DSU4). Thus multiplication by each of them on the derivative image maps the corresponding \(K_0\) image into the right target, by (DSU4) and the use of the corresponding whole auxiliary space in its definition. The closedness of these isometric images and \(\eta\downarrow0\) prove the same for the four exact symbols. Consequently taking Hilbert adjoints in (TOS10) gives (TOS12) without any additional projection.

Use the **same** \(\chi\) in both systems of laws and at each auxiliary dimension. Put \(V=V_\chi\), indicating law and dimension by the domain when necessary. It is an isometry on each \(K_0\) by (TOS11) and packed energy vanishing, and has range in the remaining part with the extra label factor. Write \(\widehat C,\widehat D\) for the indexed actions of \(g_{c_i}=M a(c_i)\). Then
\[
  \|V C_g^*-\widehat C^* V\|\le\eta,\qquad
  \|V D_g^*-\widehat D^* V\|\le\eta
                           \quad\text{on the respective } K_0.    \tag{TOS13}
\]
Here the indexed adjoints are Hilbert adjoints on the full indexed singular spaces. To verify the first inequality, use \(C_g^*=C_{a(p)}^* C_M^*\). By (TOS12), \(V C_{a(p)}^*\) differs from the indexed rows \(a(c_i)^{\mathsf T}\) applied after \(V\) by at most \(\eta\). Indeed the squared error at a derivative input \(Y'\) is bounded in the ultraproduct by
\[
       \int\ell \sum_i\chi_i^2 |a(t)-a(c_i)|^2\|Y'(t)\|^2dA
                                      \le \eta^2\|y\|^2 .
\]
Commute \(V\) through \(C_M^*\) by (TOS9). The resulting indexed expression is precisely \(\widehat C^* V\) by factorization of the indexed \(C\)-action and taking restricted adjoints. Numerical labelwise matrices and their adjoints both preserve singularity. For the second inequality use \(D_g^*=D_M^*D_{a(p)}^*\), commute \(V\) through \(D_M^*\) first and apply the same derivative estimate to \(V D_{a(p)}^*\) with the indexed **columns** \(a(c_i)\). The result is \(\widehat D^* V\) to the indicated error. The two orders are needed.

Finally apply \(V\) to the two discrepancies in (TOS6). Formula (TOS9) moves \(V\) across each of \(L,L_d,R,S\). Equation (TOS13) replaces the two restricted stars by their indexed frozen versions at total norm cost at most \(2B\eta\) in each identity. The indexed discrepancies vanish by §3. Since \(V\) is isometric on the output remaining part, sending \(\eta\downarrow0\) proves (TOS6) there. Together with §6 and the separation implication this proves (TOS2).

## 9. Scope and checks

The proof uses no factorization of \(a\) by scalar multipliers. In particular the disk-column case gives a separate derivation of the adjoint identity used in [R340 (MPL5)](2026-12-27-r340-mixed-disk-functions-and-probability-lifts.md). The new input in the general case is the second multiplication identity for \(Z,\widetilde Z\), together with both orders in (TOS13). The operator bounds for \(M\) enter through whole symbols on independent label copies. No dimension-free Carleson bound on \(\ell\|M'\|_{\rm op}^2dA\) occurs. At fixed \(\eta\) in (TOS11) the packing constant can depend on \(\eta\), since only vanishing on each fixed packed family is used. At fixed \(\epsilon\) in §4 the map norms can depend on \(\epsilon\). The ultraproduct identities hold before either auxiliary limit.

A single moving input vector is fixed in (TOS3). This does not give a common lift of a full matrix with simultaneous operator norm control over all inputs. Neither (TOS1) nor the near-conjugate representatives in (UAL9) force physical values of the original \(g\) to agree with those representatives. One next test is whether the absolute-sum probability construction of R340 can be iterated over the frozen columns while retaining common error bounds for all subsequent input vectors. The unrestricted approximation and strict endpoint remain unresolved.
