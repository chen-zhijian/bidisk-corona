# R342. A sharp mixed calculus with arbitrary analytic dependence on the bidisk

27 December 2026, endpoint. Working proof conditional on normality of the moving normalizations of one parameter on every regular-law singular space. We allow **jointly analytic** coefficients in an independent disk variable and the full bidisk. No common Hilbert factorization separating these two inputs is needed. A stopping argument supplies the norm estimate even when the analytic coefficients themselves have no common useful stopping partition.

## 1. The map

Use [R339 §§1–3](2026-12-27-r339-universal-analytic-lifts-of-normal-adjoints.md) with parents \(F\) of fixed length and closed-bidisk gap, regular probabilities, scalar quotient \(\mathcal Q\) and Hilbert column quotients \(\mathcal Q_d\). Throughout let \(p\) be a moving bidisk algebra contraction. Assume \(\pi(\beta_c(p))\) is normal for every moving \(c\in\mathbb D\) in every test, \(\beta_c(t)=(t-c)/(1-\bar c t)\). Thus disk columns have both sharp identities of [R340 (MPL5)](2026-12-27-r340-mixed-disk-functions-and-probability-lifts.md), by [R337](2026-12-27-r337-normality-for-all-disk-substitutions.md) and R339. Their identity amplifications by moving dimensions are included. The underlying singular spaces with auxiliary factors \(E\) are denoted by \(K(E)\), with \(K=K(\mathbb C)\). For an analytic matrix \(G:I\to E\) use
\[
           T(G):K(E)\to K(I)
\]
for the restricted multiplier adjoint. It is bounded by the supremum operator norm, takes products in reverse order and is conjugate-linear. Its Hilbert adjoint **on the singular spaces** is denoted by \(T(G)^*\). The finite-test multiplier adjoints are written \(M_G^*\). All auxiliary dimensions and data may move.

Write \(x=(z,w)\). Let \(L,I,E\) be arbitrary finite-dimensional coordinate Hilbert spaces. Take a uniformly bounded disk algebra column \(b:\mathbb D\to L\) and a uniformly operator-bounded polydisk algebra matrix \(H(t,x):L\otimes I\to E\). Define
\[
   U(t,x)=H(t,x)(\bar b(t)\otimes 1_I),\qquad
   G(x)=H(p(x),x)(q(x)\otimes 1_I),\quad [q]=b^\sharp,          \tag{MCB1}
\]
where \(b^\sharp\) refers to the sharp of \(b(p)\). Then
\[
          \boxed{\displaystyle
          \|T(G)\|\le\limsup_n\sup_{t,x}\|U_n(t,x)\| .}          \tag{MCB2}
\]
The right side is over independent points of the closed disk and closed bidisk. The conclusion concerns the operator action, without identifying a varying matrix operator-norm quotient. For a row or column flattenable as a single Hilbert vector we use the **column shape** \(I=\mathbb C\) in (MCB1). Then R339 (UAL1) yields the same bound on \([G]\) in \(\mathcal Q_d\), \(d=\dim E\). In particular this gives a contractive map \(\mathfrak L_p\) into \(\mathcal Q_d\) from the uniform closure of these \(U\)'s. The analytic matrix need only have bounded operator norm, even for column output.

We prove (MCB2) first. The sharp identities give
\[
        T(G)=C_b^*\,T(H(p,\cdot)),\qquad
        C_b=M_{b(p)^{\mathsf T}\otimes 1_I}^*|_{K(I)}.          \tag{MCB3}
\]
In the last formula the unreduced notation means the ultraproduct action, mapping to \(K(L\otimes I)\). If \(p\) is constant on a set of indices in the ultrafilter, \(C_b\) there is just the column of conjugate constants in the limit and (MCB2) follows immediately. Otherwise pass to nonconstant indices.

## 2. The synthesized part

Use the conditional Poisson dilation of R337 §8 and the reducing decomposition \(K(E)=K_0(E)\oplus K_1(E)\) in [R338 §2](2026-12-27-r338-diagonal-substitutions-and-normality-of-words.md). In the definition of \(K_0(E)\) the packed list and its disk row are common to the whole auxiliary space. Recall that for a fixed packed list and \(R<1\), the indexed space on \(|S|\le R\) for the normal diagonal \(S=\operatorname{diag} T(\beta_{c_j}(p))\) maps into \(K_1(E)\) by synthesis \(J_{R,E}\), and the images span densely. For **any** common analytic bounded matrix \(B:I\to E\), the indexed action \(D_B\) intertwines the normal diagonals. Both
\[
     T(B)J_{R,E}=J_{R,I}D_B,\qquad
     T(B)^*J_{R,I}=J_{R,E} D_B^*                                \tag{MCB4}
\]
hold on the indicated spectral spaces. Indeed the coefficient proof of R337 §3 works with the rectangular multiplier symbol. For the second equality the packed row \(X_l\) intertwines these actions by commutation with scalar multipliers, so use (NS11) on both sides after taking adjoints. This also proves reduction for rectangular matrices, meaning that \(T(B)\) and its restricted star both preserve the respective parts. It includes \(C_b\).

In (MCB3) work first on the indexed spectral space. Split the spectral disk into finitely many Borel sets of diameter at most \(\eta\). On a piece with representative \(\lambda\), put \(t_j=\beta_{c_j}^{-1}(\bar\lambda)\). In the indexed action of \(H(p,\cdot)\) substitute \(H(t_j,\cdot)\) at a norm cost at most
\[
                  \eta\|H\|_\infty\sum_{k\ge1} kR^{k-1}.
\]
Indeed expand \(H(\beta_{c_j}^{-1}(s),x)\) in \(s\). Each coefficient is an algebra matrix in \(x\) bounded by \(\|H\|_\infty\). The remainder after degree \(k\), divided by \(s^{k+1}\), is bounded by \((k+2)\|H\|_\infty\) on the circle, hence on the disk. On the indexed spectral space the actual remainder therefore costs at most \((k+2)R^{k+1}\|H\|_\infty\). The coefficient actions intertwine the normal diagonals, so the Taylor estimate of R337 (NS5) applies. The identical substitution for \(C_b\) uses the transposed disk row. Its restricted star on the piece has the corresponding norm estimate by reduction. Thus (MCB3) on the piece differs by \(O_R(\eta)\), with the two fixed bounds understood, from the indexed adjoint action of \(U(t_j,\cdot)\). This has norm at most the right side of (MCB2). There is no dependence on the number of pieces. Let \(\eta\downarrow0\).

If the right side of (MCB2) is \(a\), apply (MCB4) for \(B=G\) and continuous functional calculus to \((T(G)^*T(G)-a^2 1)_+\). This operator kills every synthesis image. This proves (MCB2) on \(K_1(E)\) without estimating the conditioning of the synthesis.

## 3. The harmonic comparison used on the remaining part

Use the shift on the dilation, with Wold coefficient space \(W\). For a bounded matrix \(H(t,x)\) as above its multiplier on the dilation has symbol
\[
               A(t)= A^{\rm orig}_{H(t,\cdot)}(t),              \tag{MCB5}
\]
where for each fixed \(t\) one takes the dilation symbol of the matrix in \(x\) alone and evaluates at that same \(t\). This follows first for polynomials by the shift action, then by uniform approximation. In particular the adjoint on the original embedded subspace agrees with that of \(H(p,\cdot)\), and **pointwise**
\[
        \|A(t)(\bar b(t)\otimes 1_{W\otimes I})\|
                              \le\sup_x\|U(t,x)\| .              \tag{MCB6}
\]
Here and below tensor factors are put in matching order. For (MCB6), freeze the numerical column at the displayed point and use the contractive symbol evaluation for the original analytic matrix at that point. One must use the extra-variable multiplier in (MCB5). The symbol of the original multiplier \(H(p(x),x)\) can be different off the original subspace.

For \(u\in K_0(E)\) of norm at most one let \(X\) be its Wold representatives. At \(s\in\mathbb D\) put
\[
       D(s)=X(s)^*A(s)-\mathbb E_s(X^*A),
\]
where \(\mathbb E_s\) denotes Poisson averaging. For any positive measures \(\nu\) of uniformly bounded disk Carleson box constant,
\[
                       \int\|D\|^2\,d\nu=o(1).                  \tag{MCB7}
\]
Here and below limits are on the given ultrafilter. We recall the argument to check its scope. On a packed list with unit coefficients apply [R334 (DP4)–(DP8)](2026-12-27-r334-damped-analytic-peaks-and-disk-substitutions.md) to the whole input with factor \(E\) and to the single rectangular symbol \(A\). The only additional requirement for (DP7) is that on the indexed space the low slot of the adjoint on the shifted peak inputs vanish in summed squares. By the definition of \(K_0(E)\) the indexed peak input belongs to \(|S|=1\). Its forward shift by the diagonal automorphisms agrees there with the inverse of \(S\) on that spectral space, since the ambient adjoint shifts are coisometries and their right inverses of minimal norm are the forward shifts. The indexed adjoint of \(A\) preserves singularity by (MCB5) and intertwines the normal diagonals, so its output on those inverse images still belongs to \(|S|=1\). The low-slot norm squared is the loss under the corresponding adjoint shifts and is zero in the limit. The damped comparison then gives the claimed packed sum as the damping decreases. Use the thinning argument of R337 §2 to pass to weighted packed lists. For a general \(\nu\) take points maximizing \(\|D\|\) on each closed Whitney cell and give them mass \(\nu\) of the corresponding disjoint cell. Their box constant stays bounded by fixed enlargement of boxes. Finite sublists suffice by positivity and uniformity over all moving finite choices. This proves (MCB7). Also \(X(0)=o(1)\) by the single center zero.

## 4. Stops determined only by the conjugated column

Pair (MCB3) against \(v\in K_0(I)\) of norm at most one. Use \(Y,Z\) for Wold representatives of \(v,C_b v\) respectively, taking the actual adjoint of the disk row in the dilation for the latter. R334 (DP9) as used in R337 §2 gives
\[
    \|Z(0)\|^2+
    \int_{\mathbb D}\log(1/|s|^2)
       \|Z'(s)-\bar b(s)\otimes Y'(s)\|^2\,dA(s)/\pi=o(1)        \tag{MCB8}
\]
with ordinary area \(dA\). Take representatives of norm at most \(1+o(1)\) for \(u,v\). By radial second-norm convergence choose for each index a radius \(r<1\) sufficiently near one that the pairing \(\langle T(G)u,v\rangle\) is represented up to \(o(1)\) by
\[
                 \mathbb E X(s_N)^* A(s_N) Z(s_N),
\]
where the first factor in the inner product is conjugated, and \(s_N\) is the first hit of radius \(r\) by planar Brownian motion from 0. For fixed \(\epsilon>0\) take successive stops \(s_0=0,s_1,\ldots,s_N\) when \(b\) changes by \(\epsilon\) in Euclidean norm from its last stopped value, ending at this hit. The expected remaining count from every stopping time is at most \(2+\epsilon^{-2}\|b\|_\infty^2\), by orthogonality of martingale increments, allowing the interrupted interval and the terminal hit. The measure \(\mathbb E\sum_{j\le N}\delta_{s_j}\) has uniformly bounded Carleson box constant for fixed \(\epsilon\). Indeed for every scalar Hardy polynomial \(f\), the expected number of stops with \(|f|>h\) is bounded by this count bound plus one times the probability the path maximum reaches \(h\). Integrate the distribution and use the martingale maximal inequality, then test the resulting embedding on normalized kernels by approximation. This is the count estimate in [R326 §§3–4](2026-12-27-r326-physical-partitions-for-arbitrary-singular-vectors.md). In particular \(\mathbb E\sum\|D(s_j)\|^2=o(1)\) by (MCB7), and \(\mathbb E\sum\|Z(s_j)\|^2\) is bounded at fixed \(\epsilon\).

Write \(\Delta_j\) for successive increments. The calculation of [R329 (SL7)](2026-12-27-r329-sharp-norm-localization-on-two-selected-regions.md) with no omitted intervals gives
\[
      \mathbb E X(s_N)^* A(s_N)Z(s_N)
       =\mathbb E\sum_{j<N}(\Delta_j X)^* A(s_{j+1})\Delta_j Z
                     +o(1).                                    \tag{MCB9}
\]
Indeed the initial term vanishes in the limit. In the martingale sum the cost of replacing \(\Delta_j(AZ)\) by \(A(s_{j+1})\Delta_jZ\) is the expected sum of \((\Delta_j X)^*(\Delta_j A) Z(s_j)\). Conditionally the first two factors give the expected increment of \(X^*A\). The harmonic part cancels by optional sampling. The remaining terms cost \(o(1)\) by the preceding two stop bounds and Cauchy–Schwarz. The finite radius and these bounds justify truncation and summation.

By the stochastic integral isometry and (MCB8),
\[
 \left(\mathbb E\sum_{j<N}
       \|\Delta_j Z-\overline{b(s_j)}\otimes\Delta_jY\|^2\right)^{1/2}
                            \le o(1)+\epsilon\|Y\|_{H^2}.
\]
Indeed the integral of the derivative error up to the radius costs no more than its full Green norm, and on each interval the predictable difference from the frozen column has norm at most \(\epsilon\). Replacing \(s_j\) in the column by \(s_{j+1}\) costs at most another \(\epsilon\|Y\|_{H^2}\) in this estimate by the increment bound. Now (MCB6), (MCB9), Cauchy–Schwarz and the total squared increment bounds give
\[
  |\langle T(G)u,v\rangle|
           \le a+2\epsilon\sup_n\|H_n\|_\infty .
\]
Let \(\epsilon\downarrow0\) **after** the test limit. Reduction from §2 proves (MCB2) on the full singular space. No uniform bound on the number of stops as \(\epsilon\downarrow0\) is required.

## 5. Algebra operations and a new substitution rule

For column output, the bound and R339 (UAL1) prove that \(\mathfrak L_p U=[G]\) is independent of representations. Addition uses concatenated \(b\)'s and matrices. In particular
\[
    \mathfrak L_p H=[H(p,\cdot)]\quad(H\text{ analytic}),\qquad
    \mathfrak L_p(aV)=(\mathfrak L_p a)(\mathfrak L_p V)          \tag{MCB10}
\]
for scalar \(a\) in the closure and column \(V\) there. For products use the tensor product of the two \(b\)'s, with sharp the tensor product by R340 §2. The matrix for the product is the tensor of the row and the matrix and its operator norm has the product bound. More generally one can apply an analytic matrix of uniformly bounded operator norm to a column before lifting, obtaining the substituted matrix applied to its lift. Taking quotients is legitimate for these products by the Hilbert–Schmidt bound on arrays multiplied by \(F\). The graph identity \(\mathfrak L_p(t-p(x))=0\) follows in particular. The map extends R340 (MPL8); it is not asserted to act on all continuous functions in a moving sequence.

Use a partition \(\theta_i\) and its real square root column \(\psi\) as in R340 (MPL10), including its finite closed-disk version. Let \(f,L_i\) be the choices there, so \([f]=\mathfrak L_p\psi\), and \(L_i=f_i^2\) with a correction of zero scalar class on a single label. For **any** uniformly bounded analytic columns \(H,H_i\) in \((t,x)\) of the same output dimension,
\[
 \left\|\left[H(p,\cdot)-\sum_i L_i H_i(p,\cdot)\right]\right\|
 \le\limsup_n\sup_{t,x}
                  \left|H(t,x)-\sum_i\theta_i(t)H_i(t,x)\right| . \tag{MCB11}
\]
Indeed for an approximant \(A\bar b\) to \(\psi\) from (MPL7), the matrix with columns \(\sum_i H_i A_{il}A_{ik}\) indexed by \(l,k\) has Hilbert–Schmidt norm bounded by \(\sup_i|H_i|\|A\|_{\rm HS}^2\). Apply (MCB2) with \(b\otimes b\), as in R340 (MPL9), and use continuity of the pointwise bilinear operation \(\sum_i H_i u_i v_i\) on the representatives. The correction on one label still has zero class after multiplication.

For example, let a bounded scalar \(H(t,x)\) admit for every fixed \(\eta>0\) such partitions and uniformly bounded analytic scalar \(H_i(t,x)\) with
\[
         \limsup_n\sup_{t,x}|H(t,x)-\sum_i\theta_i(t)H_i(t,x)|
                                   \le\eta .                    \tag{MCB12}
\]
If every moving choice \(H_i(p,\cdot)\) acts normally in all tests then so does \(H(p,\cdot)\). To see this, take an arbitrary algebra contraction \(h\) on the bidisk. The action of \(\sum_i f_i^2 H_i(p,\cdot)\) is \(C^* D C\), where \(C\) is the column of adjoints for \(f\) and \(D\) the indexed diagonal adjoint of the chosen functions. Indeed R340 §5 gives \(C^*\) as the row action. The action \(D\) is normal by R337 §8 and commutes with the repeated \(T(h)\), hence with its restricted star. Both \(C\) and \(C^*\) intertwine \(T(h)\) by multiplication, so they also intertwine its restricted star. The commutator of \(T(H(p,\cdot))\) with \(T(h)^*\) therefore has norm at most \(2\eta\) by (MCB11). Send \(\eta\) to zero and use \(h\) equal to the substituted function after rescaling.

This includes \(H_i(t,x)=H(c_i,x)\) when sections are close in bidisk supremum on the chosen disk cells. No common Hilbert factorization of \(H\) in \(t,x\) was assumed. The hypothesis (MCB12) is substantial. Even if every frozen section acts normally, this proof has not shown normality of an arbitrary joint substitution. A next use of (MCB2) is to lift a localized analytic function of \(x\) after cutting off in \(t\), with cancellation of terms divided by the graph relation. The unrestricted endpoint and approximation remain open.
