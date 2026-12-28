# R344. Weighted elimination for mixed matrix substitutions

27 December 2026, endpoint. Conditional working proof. We give an operator-norm **quotient** estimate with any fixed finite number of independent disk variables, even for matrices of growing dimensions. The hypothesis concerns all regular-law actions of the normalized scalar parameters. The proof of the one-variable step uses [R342](2026-12-27-r342-sharp-mixed-calculus-with-arbitrary-analytic-coefficients.md) between two different Hilbert spaces. A positive matrix weight on the input of the analytic coefficient keeps the other disk variables available for the next step. No joint regularity of laws in those variables is assumed.

## 1. Quotients and the estimate

Take a sequence of parents \(F=(F_1,\ldots,F_m)\) in \(A(\mathbb D^2)^{1\times m}\), with \(m\ge1\) and \(0<\delta<1\) fixed and \(\delta\le |F|\le1\) on the closed bidisk. We suppress the sequence index \(n\). Write \(x=(z,w)\), take a fixed number \(r\ge0\) of auxiliary disk variables \(u\), and put
\[
 \mathcal A_r=A(\mathbb D^{r+2}),\qquad
 \Omega_r=\overline{\mathbb D}^{\,r}\times\mathbb T^2 .
\]
The parent depends only on \(x\). All input and output sizes of the matrix data and the independent auxiliary dimensions are finite at each index and may grow without bound. For \(G\in\mathcal A_r(D,E)\), an analytic matrix from \(D\) to \(E\), let
\[
   \|G\|_W=\sup_{(u,x)\in\Omega_r}
                    \|G(u,x)W(u)^{1/2}\|_{\rm op},\qquad
             0<c I_D\le W(u)\le C I_D .                         \tag{WE1}
\]
Here \(W\) is continuous, with the two bounds uniform along the sequence. The supremum is unchanged on the entire closed polydisk by the maximum principle in \(x\) for fixed \(u\). Zero-dimensional input or output spaces give trivial estimates and can be omitted.

Write \(\mathcal Q_{r,W}(D,E)\) for the quotient of bounded sequences in (WE1) by the closure of
\[
               \left\{\sum_{i=1}^m F_i R_i :
                      \ \sup_{n,i}\|R_i\|_\infty<\infty\right\},
\]
where \(R_i\in\mathcal A_r(D,E)\) and the unweighted norm is the operator supremum. The closed subspace is independent of the weight in (WE1). The quotient norm is the infimum over finite budgets \(K\) of
\[
 \limsup_n \inf_{\max_i\|R_i\|_\infty\le K}
                 \left\|G-\sum_i F_i R_i\right\|_W .
\]
Indeed one can choose within fixed slack separately at each index. Any finite initial segment can be corrected exactly at a possibly larger finite budget by individual invertibility of the parent row in the bidisk algebra, from its maximal ideal space. When \(r=0,W=I,D=\mathbb C\), this is the Hilbert column quotient in [R339 §1](2026-12-27-r339-universal-analytic-lifts-of-normal-adjoints.md). The maximum of \(m\) column norms and their square sum norm are equivalent since \(m\) is fixed. For general \(D,E\) the operator norm of each matrix is used throughout.

Take a fixed \(k\ge1\), scalar contractions \(p_j\in A(\mathbb D^2)\) for \(1\le j\le k\), and assume that for every moving \(d\in\mathbb D\) the action of
\(\beta_d(p_j)=(p_j-d)/(1-\bar d p_j)\) is normal on every original singular test of R339 §1. These are the kernels of the ultraproducts of the parent multiplier adjoints, on the analytic closures for probabilities comparable individually to torus Haar, allowing all subsequences and free ultrafilters. The parameters need not be distinct. Let \(b_j(s_j)\) be bounded disk algebra columns in \(L_j\), and choose bounded algebra representatives \(b_j^\sharp(x)\) of the sharp classes of \(b_j(p_j)\) from R339 (UAL8) and [R337 (NS1)](2026-12-27-r337-normality-for-all-disk-substitutions.md), using scaling. Thus the superscript includes the substitution. Write \(s=(s_1,\ldots,s_k)\) and \(p=(p_1,\ldots,p_k)\). Let
\[
 H(s,u,x):L_1\otimes\cdots\otimes L_k\otimes D\longrightarrow E
\]
be a jointly analytic polydisk algebra matrix with uniformly bounded operator norm. Put
\[
 \begin{split}
 U(s,u,x)&=H(s,u,x)
       \left(\bigotimes_{j=1}^k\overline{b_j(s_j)}\otimes I_D\right),\\
 B(u,x)&=H(p(x),u,x)
       \left(\bigotimes_{j=1}^k b_j^\sharp(x)\otimes I_D\right).
 \end{split}
\]
Then
\[
 \boxed{\displaystyle
       \|[B]\|_{\mathcal Q_{r,W}(D,E)}
       \le\limsup_n\sup_{s,u,x}\|U(s,u,x)W(u)^{1/2}\|_{\rm op}.}    \tag{WE2}
\]
The variables on the right are independent in the closed polydisk. No Hilbert factorization of the analytic matrix into functions of different variables is required. When \(r=0,W=I\), (WE2) includes the unweighted operator-norm quotient assertion. The choice of representatives of the sharp classes is immaterial because one can expand a difference one factor at a time and use the uniform operator norms of the remaining factors on each parent correction.

We first give a Hilbert space norm test for the weighted quotient, then prove (WE2) for \(k=1\) with arbitrary \(r,W\). This is enough for all fixed \(k\).

## 2. A weighted matrix norm test

Let \(\kappa\) be any probability on \(\overline{\mathbb D}^{\,r}\), and \(\mu\) a probability comparable individually to \(\mu_0=\kappa\times m_2\) on \(\Omega_r\), where \(m_2\) is normalized Haar. Allow any measurable \(D\times D\) matrix \(R>0\) on \(\Omega_r\) with \(\operatorname{tr}R=1\) almost everywhere and individually essentially bounded inverse. Define
\[
       P=W^{1/2}R W^{1/2},\quad
       \mathcal H=\overline{\mathcal A_r}^{\,L^2(\mu)},\quad
       \mathcal V=\overline{\mathcal A_r(D,E)}^{\,\|\cdot\|_P},
       \qquad
       \|Y\|_P^2=\int\operatorname{tr}(YPY^*)\,d\mu .
\]
Both closures are of restrictions, with zero-norm vectors identified. Use inner products conjugate-linear first. The spaces can be amplified by independent finite Hilbert factors. Multiplication by a scalar acts on every entry. Write \(K_{\mathcal H},K_{\mathcal V}\) for their singular spaces, formed exactly as in §1 using the parent adjoint \(x_0\mapsto(M_{F_i}^* x_0)_{i=1}^m\). For a matrix \(B\) as above use multiplication \(M_B:\mathcal H\to\mathcal V\) by \(f\mapsto Bf\) and put \(T_B=(M_B^*)_{\mathcal U}|_{K_{\mathcal V}}\). Its image is singular by intertwining of the parent entries. We have
\[
       \|[B]\|_{\mathcal Q_{r,W}(D,E)}
           =\sup_{\rm tests}\|T_B:K_{\mathcal V}\to K_{\mathcal H}\| .   \tag{WE3}
\]
Here the tests allow all the preceding \(\kappa,\mu,R\), subsequences and free ultrafilters. For the upper bound on the right observe
\[
        \operatorname{tr}(BPB^*)\le
             \|BW^{1/2}\|_{\rm op}^2\operatorname{tr}R
             =\|BW^{1/2}\|_{\rm op}^2 .                            \tag{WE4}
\]
The adjoint of multiplication by \(F_i R_i\) factors through the adjoint of \(F_i\) on \(\mathcal V\), with the other operator uniformly bounded for fixed correction budget. Thus the right side descends to the quotient.

For the other direction fix \(0<a\) strictly below the left side. Pass to increasing indices with individual distance greater than \(a\) at budgets \(N\to\infty\). Separate the bounded-budget convex set of corrections in (WE1). There is a complex linear functional \(\Lambda\) of weighted dual norm at most one with
\[
      \Re\Lambda(B)>a,\qquad
           \|\Lambda(F_i\,\cdot)\|_{W,*}=o(1),\quad 1\le i\le m .
\]
In fact the support of the corrections in this direction is at most \(\|B\|_W\) and includes the support from varying any single correction in its unweighted ball of radius \(N\). The weighted unit ball lies in the unweighted ball of radius \(1/\sqrt c\). This proves the last estimates uniformly in the matrix sizes.

Extend these \(m+1\) functionals separately by Hahn–Banach through the isometry \(G\mapsto GW^{1/2}\) into continuous matrices on \(\Omega_r\). Use matrix measures \(\Lambda_i\) with trace norm variation for the extensions, \(\Lambda_0\) for \(\Lambda\), paired as \(\int \operatorname{tr}(d\Lambda_i^*\,GW^{1/2})\). Their variations are bounded by \(1,o(1),\ldots,o(1)\) by finite-dimensional trace duality. The measures \(\Lambda_i-\bar F_i\Lambda_0\) for \(i\ge1\) annihilate the indicated test matrices.

Smooth only in \(x\) by a common positive product Fejér convolution \(K\), of sufficiently high order for each individual test. Set
\[
 \Lambda'_0=\Lambda_0*K,\qquad
 \Lambda'_i=\Lambda_i*K+\bar F_i\Lambda'_0-(\bar F_i\Lambda_0)*K .
                                                                    \tag{WE5}
\]
Then \(\Lambda'_i-\bar F_i\Lambda'_0\) still annihilates the test matrices, since rotations in \(x\) preserve \(\mathcal A_r\) and commute with \(W(u)\). The added variation is \(o(1)\) by the uniform continuity of \(F_i\) at each test, and the change of the first pairing with \(B\) is \(o(1)\) by the same choice of kernel. For \(\kappa\) use the normalized sum of the \(u\)-marginals of the original variations and one point mass. These new measures have bounded densities \(D_i\) against \(\mu_0\), with individual bounds, because the convolution kernels are bounded. Write \(L_i\) for the corresponding functionals. In particular \(L_i(G)=L_0(F_iG)\) exactly.

Take a positive \(\gamma\to0\), \(d=\dim D\), \(|D_i|=(D_i^*D_i)^{1/2}\), and put
\[
 \sigma=\gamma+\sum_{i=0}^m\operatorname{tr}|D_i|,\quad
 Z=\int\sigma\,d\mu_0\le1+o(1),\quad
 d\mu=\sigma\,d\mu_0/Z,\qquad
 R=\frac{(\gamma/d)I_D+\sum_{i=0}^m |D_i|}{\sigma}.
\]
These choices have all the required positivity and comparability properties. Polar decomposition \(D_i=V_i|D_i|\) and Hilbert–Schmidt Cauchy–Schwarz give
\[
 \begin{split}
 |\operatorname{tr}(D_i^*GW^{1/2})|^2
 &\le\operatorname{tr}|D_i|\,
           \operatorname{tr}(GW^{1/2}|D_i|W^{1/2}G^*) ,\\
 |L_i(G)|^2
 &\le Z\left(\int\operatorname{tr}|D_i|\,d\mu_0\right)\|G\|_P^2 .
 \end{split}                                                     \tag{WE6}
\]
The second line uses \(|D_i|\le\sigma R\) and integral Cauchy–Schwarz. In particular there is **no dimension factor** in the bound on \(L_0\). Its representing vector \(X_0\in\mathcal V\) has norm at most \(1+o(1)\). Since \(M_{F_i}^*X_0\) represents \(L_i\), its total squared parent error tends to zero by (WE6) and fixed \(m\). Pairing the adjoint of \(M_B\) on \(X_0\) with \(1\in\mathcal H\) gives \(L_0(B)\) with real part at least \(a-o(1)\). This proves (WE3).

## 3. Normality and the sharp identities on these spaces

Fix one parameter \(q=p_1(x)\) and the column \(b=b_1\) in \(L=L_1\). The needed adjoint identities extend from the original laws to each of the two spaces of §2. In detail, on either space an auxiliary column or its transpose made from scalar algebra functions of \(x\) has multiplier bound at most its Euclidean supremum. The extra column acts on a factor independent of \(P\). A zero column class of R339 therefore has zero action in both orientations here. Indeed for a parent correction the adjoint factors through the parent adjoint, using the bounded Hilbert–Schmidt norm of the correction array. Then take the closure.

For the scalar \(\alpha=\beta_d(q)\) and for the column \(b(q)\) use the two representatives of [R339 (UAL9)](2026-12-27-r339-universal-analytic-lifts-of-normal-adjoints.md), after rescaling as needed. These are representatives of the original and sharp classes, within arbitrary fixed \(\epsilon\) of being pointwise complex conjugates. Their two multiplier adjoint actions consequently have adjoint pairings on singular inputs within \(O(\epsilon)\) times the product of the norms. Indeed compare the compressed adjoint of multiplication by one with multiplication by the other in the ambient physical pairing, transposing the independent column as appropriate. The scalar physical weight and the matrix \(P\) commute with these independent factors. The actions on the singular spaces do not change with the representatives, by the zero-class observation. Letting \(\epsilon\downarrow0\) gives exact adjoint identities. In particular each normalized action is normal since it commutes with its sharp. This reasoning also works with independent identity amplifications.

Write \(K_{\mathcal H}(L)\) for the singular space with an \(L\)-factor before passage to the ultraproduct. In the notation of R342,
\[
        C_b=(M_{b(q)^{\mathsf T}}^*)_{\mathcal U}|_{K_{\mathcal H}},
        \qquad
        (M_{b^\sharp}^*)_{\mathcal U}|_{K_{\mathcal H}(L)}=C_b^* .
                                                                    \tag{WE7}
\]
This star is between singular spaces. Normality of indexed normalized actions with separate moving centers follows from the single-choice assertion by R337 §8 on each of our two spaces. That argument uses only the constraint and the Hilbert norms, and works for any finite multiplicities at each index. It does not presume that the kernel on a growing sum is an ordinary sum of scalar kernels.

## 4. The step for one disk variable

Here \(H(s,u,x):L\otimes D\to E\). Define the linear operator in the column argument \(v\in L\) by
\[
       A(s,u,x)v=H(s,u,x)(v\otimes I_D)\in\mathcal L(D,E).
\]
For fixed \(s\), multiplication by \(A(s,\cdot)\) maps \(\mathcal H(L)\to\mathcal V\) with norm at most \(\sqrt C\|H\|_\infty\), by (WE4). After applying it to a fixed numerical column \(\bar b(s)\) the multiplier from \(\mathcal H\) has norm at most
\[
           a_n=\sup_{s,u,x}\|H(s,u,x)(\bar b(s)\otimes W(u)^{1/2})\| .
\]
These bounds also hold on the dilations below for the same frozen matrices. The adjoint \(T_A\) of multiplication by \(A(q(x),u,x)\), restricted in the ultraproduct, maps \(K_{\mathcal V}\to K_{\mathcal H}(L)\), by scalar parent intertwining. For \(B=A(q,\cdot)b^\sharp\) the factorization gives
\[
                   T_B=C_b^*T_A .                                \tag{WE8}
\]
We prove that its norm is at most \(a_*=\limsup_n a_n\). In case \(q\) is constant on an ultrafilter-large set, \(C_b^*\) uses just the numerical columns from the adjoints of the corresponding constant rows. Then (WE8) has the desired bound by (WE4), including unimodular constants. Otherwise restrict to nonconstant \(q\).

### 4.1. Dilation and reduction

Use the conditional Poisson dilation of R337 §8 in the variable \(s\) for \(q(x)\), with the same conditional probability on both physical spaces. For either space the closure of polynomials in \(s\) with coefficients in the original analytic space contains the original space isometrically. Orthogonal projection back is conditional expectation, sending \(s^j f\) to \(q^j f\). This remains true with the matrix weight \(P\), independent of \(s\). Multiplication maps between the two spaces given by the above analytic matrices extend to the dilations by the same formulas. The bounds follow by integrating the pointwise estimates. For polynomials and then by closure, conditional expectation intertwines these multiplications with their substitutions at \(q\), so the dilation adjoints preserve the corresponding original spaces.

The shift \(M_s\) in both dilations is pure. Indeed in each original space the powers of \(M_q^*\) tend strongly to zero for the individual test. With the unweighted product norm the analytic closure is the tensor product of the \(\kappa\)-closure of polynomials in \(u\) and the bidisk Hardy space, with an independent finite factor. In the latter Hardy space this convergence follows on the total family of interior reproducing kernels since \(|q(x)|<1\) at interior points, and then by contractivity. The actual original norm is equivalent at each test to the product norm. The adjoint for an equivalent Hilbert norm is similar to the original adjoint via the bounded positive invertible Gram operator, so strong convergence persists. On the dilation use first \(s^j f\) with \(j\) fixed and then density. No uniform equivalence constant was required.

Pass to the Wold Hardy spaces with coefficient spaces \(W_{\mathcal H},W_{\mathcal V}\) respectively, unrelated to the weight \(W\) of (WE1). Use on each the constraint \(2^{-1/2}[A_F,\Theta]\) from R337 §8, where \(\Theta\) is the isometric multiplier onto the orthogonal complement of the original space. Its adjoint measures distance to that space. Thus the singular spaces there are exactly the original embedded singular spaces, also on sums. Normality of the normalized indexed shifts follows from §3. Write \(K_0,K_1\) on each space for the remaining and synthesized parts of [R338 §2](2026-12-27-r338-diagonal-substitutions-and-normality-of-words.md), with a common packed list and disk row on every auxiliary space.

For the maps \(T_A,C_b,T_B\) the two parts reduce the respective actions, including their restricted adjoints. To check the change of Hilbert spaces, use the same packed list on each side, with indexed normal shift \(S\) and projection to \(|S|\le R_0\) for fixed \(0<R_0<1\). Every map is a dilation multiplier adjoint with the stated source and target and intertwines the indexed shifts, so also their spectral projections. Write \(D_T\) for its indexed action on the projected spaces. With synthesis maps \(J_{\rm in},J_{\rm out}\) of R337 (NS4) we have
\[
         T J_{\rm in}=J_{\rm out}D_T,\qquad
         T^*J_{\rm out}=J_{\rm in}D_T^*.                          \tag{WE9}
\]
Indeed the operator-coefficient proof of R337 §3 works for the rectangular Wold multiplier, with the same absolutely converging bound from (NS3) and the geometric power \(R_0^j\). The common disk row intertwines the adjoint maps by scalar multiplication. Take adjoints between singular spaces and use R337 (NS11) on the two vectors, as in [R341 (TOS8)](2026-12-27-r341-two-adjoint-orientations-under-disk-column-substitution.md), to obtain the second identity. Taking closed spans gives the reduction on \(K_1\) and its orthogonal complement \(K_0\).

### 4.2. The synthesized part

Split \(|S|\le R_0\) into finitely many spectral sets of diameter at most \(\xi\). On a set with representative \(\lambda\) and indexed center \(d_j\), freeze \(s_j=\beta_{d_j}^{-1}(\bar\lambda)\). The indexed actions of \(T_A\) and \(C_b\) on that set differ from their frozen versions by \(O(\xi/(1-R_0)^2)\). For \(T_A\), expand \(H(\beta_{d_j}^{-1}(v),u,x)\) in \(v\). Coefficients have operator norm at most \(\|H\|_\infty\), and the remainder after degree \(l\), divided by \(v^{l+1}\), has norm at most \((l+2)\|H\|_\infty\) by division on the circle. Converting these to multiplication maps by (WE4) costs at most \(\sqrt C\). Thus the indexed remainder costs at most \(\sqrt C(l+2)\|H\|_\infty R_0^{l+1}\). Each coefficient action intertwines the indexed shifts. The power errors are bounded by \(\xi \sum_{l\ge1}lR_0^{l-1}\) times the common coefficient bound. Use the same estimate for the transposed row of \(b\) and take its restricted adjoint between the spectral spaces.

The product in (WE8) on this set is consequently within \(O_{R_0}(\xi)\) of the indexed adjoint of the frozen \(A(s_j,\cdot)\bar b(s_j)\), of norm at most \(a_*\). The indexed instance of (WE7) uses a common column with identity amplification. The spectral sets are orthogonal on both sides, so no factor for their count occurs. Let \(\xi\downarrow0\). By (WE9), the positive part of \(T_B^*T_B-a_*^2 I\) kills every synthesis image in the domain. This follows first for polynomial functions of \(T_B^*T_B\), then by continuous functional calculus. Hence the bound holds on \(K_1\).

### 4.3. The remaining part

Use the symbol \(\mathcal A(s):L\otimes W_{\mathcal H}\to W_{\mathcal V}\) of the **extra-variable** multiplier \(A(s,u,x)\) on the dilation. This is the symbol at \(s\) of the frozen multiplier \(A(s,\cdot)\), as in R342 (MCB5). For a polynomial in the extra variable this is the shift identity, and uniform approximation gives the claim for our data. In particular
\[
           \|\mathcal A(s)(\bar b(s)\otimes I_{W_{\mathcal H}})\|
                    \le a_n,\qquad
            \|\mathcal A\|_\infty\le\sqrt C\|H\|_\infty .          \tag{WE10}
\]
To see the first bound, hold the column at this one numerical value and use contractivity of symbol evaluation on the corresponding frozen multiplication map, with (WE4). Equality of the original and substituted multiplier adjoints on the embedded spaces would by itself give no such estimate everywhere on the dilation.

Let \(X,Y,Z\) be Wold representatives of a unit-ball input of \(K_{0,\mathcal V}\), a unit-ball input of \(K_{0,\mathcal H}\), and the image of the latter by \(C_b\), respectively. Use the actual disk row adjoint for \(Z\) and representatives of the first two vectors of norms at most \(1+o(1)\). On the given ultrafilter, \(X(0)=o(1)\) and
\[
 \begin{aligned}
 \mathcal D(s)&=X(s)^*\mathcal A(s)-\mathbb E_s(X^*\mathcal A),
       \qquad \int\|\mathcal D\|^2\,d\nu=o(1),\\
 \|Z(0)\|^2+\int_{\mathbb D}
     \log(1/|s|^2)\|Z'(s)-\bar b(s)\otimes Y'(s)\|^2
                                  \,dA(s)/\pi&=o(1).
 \end{aligned}                                                   \tag{WE11}
\]
Here \(\mathbb E_s\) is Poisson averaging, \(dA\) ordinary area and \(\nu\) any moving positive measure with fixed disk Carleson box bound. The derivative formula is [R334 (DP9)](2026-12-27-r334-damped-analytic-peaks-and-disk-substitutions.md) as applied in R337 §2 to the common disk column. For the first line, the only interchange of the two weighted spaces needed in R342 (MCB7) is the following. On a packed list the damped peak stack from \(X\) lies on the spectral part \(|S|=1\) in the indexed source by definition of \(K_0\). Its inverse under \(S\) there is the ambient forward shift by the diagonal Blaschke factors, by equality of norms and the coisometry property. The indexed dilation adjoint of \(\mathcal A\) carries that inverse into the unit-modulus spectral part in the indexed target by singular preservation and normal intertwining. The target low slots have summed squared norm zero in the limit, by the defect identity for the shift. R334 (DP5), (DP7)–(DP8) therefore give the unweighted packed estimate for this whole rectangular operator. R337 §2 gives the weighted estimate by thinning, and Whitney cell maxima as in R342 §3 give the measure version. This uses no entrywise summation of operator error estimates.

For clarity, apply the stopped pairing of [R329 (SL7)](2026-12-27-r329-sharp-norm-localization-on-two-selected-regions.md) in the form of R342 §4. The pairing of (WE8) at these inputs is the test limit of \(\langle X,\mathcal A Z\rangle\). At each index choose a radius \(\rho<1\) sufficiently near one that the radial pairing differs from this Hardy pairing by \(o(1)\), by individual second-norm convergence. Start planar Brownian motion at zero, and stop successively when \(b\) has changed in Euclidean norm by a fixed \(\epsilon>0\) from its last stopped value, ending at the first hit of radius \(\rho\). Denote the points by \(s_0,\ldots,s_N\) and increments by \(\Delta_j\). The conditional expected count of remaining stops at every stopping time is at most \(2+\epsilon^{-2}\|b\|_\infty^2\), allowing the current unfinished interval and terminal point, by martingale orthogonality. The mean counting measure on the points has bounded Carleson box constant at fixed \(\epsilon\). Indeed the expected count in a box is at most \(3+\epsilon^{-2}\|b\|_\infty^2\) times the probability of hitting its closure by the conditional bound at first entrance. The latter probability is \(O(|I|)\) for a box over \(I\) by continuing to circle exit and using the absolute lower bound for harmonic measure of \(3I\) from the box. This follows directly from the Poisson kernel, taking the whole circle for large arcs. In particular (WE11) bounds the sum of expected squared errors there by \(o(1)\). The sum of expected squared values of \(Z\) there is bounded at fixed \(\epsilon\) by Hardy Carleson embedding.

Expand the radial pairing into the initial value and expected paired martingale increments. The initial value has vanishing cost. Replacing \(\Delta_j(\mathcal A Z)\) by \(\mathcal A(s_{j+1})\Delta_j Z\) also costs \(o(1)\). Indeed conditionally at the left stop, the expected row \((\Delta_j X)^*\Delta_j\mathcal A\) is the expected increment of \(X^*\mathcal A\). Its harmonic part cancels by optional sampling. Pair the remaining increment of \(\mathcal D\) with \(Z(s_j)\) and use the two count estimates and Cauchy–Schwarz. Work first with bounded stop indices and then use these summable bounds and the total squared martingale increments. Thus the radial pairing is
\[
          \mathbb E\sum_{j<N}
                 (\Delta_j X)^*\mathcal A(s_{j+1})\Delta_j Z+o(1).
\]
The stochastic integral isometry and the Green weight in (WE11) show that replacing \(\Delta_j Z\) by \(\overline{b(s_j)}\otimes\Delta_j Y\) costs at most \(o(1)+\epsilon\|Y\|\) in the square-sum second norm over paths and intervals. The derivative error costs no more than its full Green norm. The remaining predictable integrand differs by at most \(\epsilon\) times the norm of the integrand for \(Y\). Replacing \(s_j\) in the column by \(s_{j+1}\) costs at most a further \(\epsilon\|Y\|\) by the increment bound. Consequently (WE10) and Cauchy–Schwarz bound the limiting modulus by
\[
               a_*+2\epsilon\sqrt C\sup_n\|H_n\|_\infty .
\]
Let \(\epsilon\downarrow0\) after the test limit. This proves the desired bound on \(K_0\). Reduction from §4.1 and (WE3) complete the proof of (WE2) for \(k=1\), for every allowed weight and every fixed \(r\).

## 5. Keeping the other conjugated columns in the weight

Suppose that \(k\ge2\) and that (WE2) holds for \(k-1\) inputs at every fixed \(r\). Write \(s'=(s_1,\ldots,s_{k-1})\), \(D'=L_1\otimes\cdots\otimes L_{k-1}\otimes D\), and
\[
   J(s',u)=\left(\bigotimes_{j<k}\overline{b_j(s_j)}\right)
                       \otimes W(u)^{1/2}:D\to D',\qquad
   W_\tau(s',u)=J(s',u)J(s',u)^*+\tau I_{D'} .                    \tag{WE12}
\]
For each fixed \(\tau>0\) this is an allowed weight on \(r+k-1\) auxiliary variables. Permute tensor factors by the canonical numerical unitaries. Apply §4 to eliminate the last input alone. Write
\[
 \begin{split}
 B'(s',u,x)&=H(s',p_k(x),u,x)
      (I_{L_1\otimes\cdots\otimes L_{k-1}}\otimes b_k^\sharp(x)
                                                    \otimes I_D),\\
 U'(s,u,x)&=H(s,u,x)
      (I_{L_1\otimes\cdots\otimes L_{k-1}}\otimes\overline{b_k(s_k)}
                                                    \otimes I_D).
 \end{split}
\]
The weighted right side for this step is at most \((a^2+\tau M^2)^{1/2}\), where \(a\) is the right side of (WE2) and \(M=\sup_n\|H_n\|_\infty\sup_n\|b_{k,n}\|_\infty\). Indeed pointwise
\[
       \|U'W_\tau^{1/2}\|^2
       =\|(U'J)(U'J)^*+\tau U'(U')^*\|
       \le\|UW^{1/2}\|^2+\tau M^2 .
\]
For any fixed \(\lambda>0\), by the resulting quotient bound choose a representative \(\widetilde B'\) of \([B']\) with
\[
       \sup_n\|\widetilde B'_n\|_{W_\tau}
                   \le (a^2+\tau M^2)^{1/2}+\lambda .             \tag{WE13}
\]
This is a single matrix analytic in **all** remaining variables. It has uniformly bounded ordinary norm at fixed \(\tau,\lambda\) by the lower bound \(\tau I\). Thus it is an allowed analytic coefficient for the induction step. The map substituting \(s_j=p_j(x)\) for \(j<k\) and multiplying by the tensor of the remaining sharp columns takes \(B'-\widetilde B'\) to a zero class in \(\mathcal Q_{r,W}(D,E)\). Indeed it is bounded in ordinary matrix supremum norm for fixed \(k\), takes bounded parent corrections to bounded parent corrections, and both weighted norms are equivalent to the corresponding ordinary norms at fixed \(\tau\).

Apply the induction hypothesis to \(\widetilde B'\). Its right side is \(\limsup_n\sup_{s',u,x}\|\widetilde B'J\|\), bounded by (WE13) since \(JJ^*\le W_\tau\). The class on the left is \([B]\). First let \(\lambda\downarrow0\), then \(\tau\downarrow0\). This proves (WE2). For two inputs this is precisely the weight retaining the first conjugated numerical column during the second input's substitution.

## 6. Consequences, checks and scope

For fixed \(r,k\) and fixed parameters the construction is linear on the mixed data in (WE2). For addition take the direct sum of each pair of disk columns and the coefficient matrix supported on the two corresponding tensor blocks, adding their outputs. The sharp of the direct sum is represented by the direct sum of the sharps by (UAL8) and uniqueness in R339. A zero right side in (WE2) forces a zero class, so the value depends only on the mixed function up to a uniformly vanishing error. The map extends contractively to its uniform closure for the weighted supremum norm, by completeness. In the unweighted case compatible matrix products are preserved. Use the tensor of the two disk columns at each parameter, and compose the two analytic matrices in order, carrying the unused factors by identities and permuting their positions. The operator norms have the product bound. The tensor sharp identity follows from [R340 §2](2026-12-27-r340-mixed-disk-functions-and-probability-lifts.md) and its independent identity amplifications. The corresponding products on the quotients are well-defined by the operator bounds on corrections.

Three points bear on the scope of the estimate.

* A trace norm appears only in the separating measures. The trace-one covariance in (WE4)–(WE6) avoids replacing the operator norm of \(H\) by the Hilbert–Schmidt norm of all its matrix entries. The norm test (WE3) permits a different domain and range Hilbert space. It does not assert a norm identity using just entrywise amplification of the original scalar laws.
* Choosing corrections separately at every value of \(s'\) would give no analytic coefficient for the next substitution. In a stopped proof a factor depending arbitrarily on the right endpoint can spoil the cancellation by optional sampling. The norm in (WE12) measures the required numerical columns **before** separation in the algebra with \(s'\) still free. In particular the supremum in the retained variables includes the interior. Smoothing those variables as if the weight were constant would not justify (WE5).
* The parameter sequences and the number of steps are fixed before taking errors to zero. Bounds on representatives in intermediate steps may deteriorate with the lower bound of the weight, and the proof has no assertion for an unbounded number of steps. Under \(s=S_z(m,\delta)\le1\) the coordinate parameters supply examples by [R003](2026-12-26-scalar-localization.md) and R337. The right side of (WE2) still tests independent variables. A further question is whether, by adding multiples of the graph relations \(s_j-p_j(x)\) before this estimate, one can attain a sharp bound from the diagonal alone at a uniform cost. This argument gives no such approximation, no exclusion of equality under failure and no unrestricted corona solution.


