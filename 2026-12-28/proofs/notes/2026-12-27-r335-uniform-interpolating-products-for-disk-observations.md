# R335. Uniform interpolating products for disk observations of arbitrary vector length

27 December 2026, endpoint. Working proof of a disk approximation lemma and a reduction for linear Hilbert space tests. Neither uses a bidisk corona assumption. The scalar argument uses one universal Schur function and one application of Garnett–Nicolau. The vector argument uses Pisier's interpolation inequality for Hardy space quotients. Section 5 records two limitations, including an obstruction to the corresponding matrix factorization.

## 1. Statements

Write \(A_1=A(\mathbb D)\). Use Euclidean norms on vectors and the induced operator norms on matrices. For \(0<\eta\le1\), let \(\mathcal I_\eta\) consist of unimodular constants and **finite** Blaschke products with simple zeros and
\[
  \inf_{a\in Z(B)}(1-|a|^2)|B'(a)|
  =\inf_{a\in Z(B)}\prod_{b\in Z(B),\ b\ne a}
                     \left|\frac{a-b}{1-\bar b a}\right|\ge\eta .
\]
There are absolute constants \(\eta>0,\ C,C_1<\infty\) with the following properties.

1. For every \(f\in A_1,\ \|f\|_\infty\le1\) and every \(\epsilon>0\), there is a finite sum with
\[
  \left\|f-\sum_i c_iB_i\right\|_\infty<\epsilon,\qquad
  B_i\in\mathcal I_\eta,\qquad \sum_i|c_i|\le C .                  \tag{UIB1}
\]
2. For every finite \(n\), every \(H=(h_1,\ldots,h_n)^t\in A_1^n\) with \(\sup_z|H(z)|\le1\), and every \(\epsilon>0\), there are \(B_i\in\mathcal I_\eta\), a constant matrix \(V\) and a constant vector \(b\) with
\[
  \left\|H-V\operatorname{diag}(B_1,\ldots,B_N)b\right\|_\infty<\epsilon,
            \qquad \|V\|\,|b|\le C C_1 .                       \tag{UIB2}
\]
3. For every bounded linear or conjugate-linear \(T:A_1\to\mathcal Y\) to a complex Hilbert space and every such \(H\),
\[
   \left(\sum_{j=1}^n\|T h_j\|_{\mathcal Y}^2\right)^{1/2}
        \le C C_1\sup_{B\in\mathcal I_\eta}\|T B\|_{\mathcal Y}. \tag{UIB3}
\]

The constants precede the tolerance, dimension, symbols and test. We give no uniform bound on the number of terms or the degrees. For a bounded holomorphic Schur function or column the first two conclusions hold on any compact subset of the open disk, by first dilating. We do not claim uniform approximation of arbitrary \(H^\infty\) functions on the whole disk by disk algebra functions. The third assertion passes to bounded holomorphic columns whenever the individual tests are defined there and are continuous under radial dilation at the functions tested.

## 2. One universal function and a fixed finite approximation

We first construct a Schur function \(U\) such that every \(f/2\), with \(f\) Schur, is a compact-open limit of \(U\circ\phi\) for disk automorphisms \(\phi\). The Schur ball is compact metrizable for compact-open convergence by normal families. Choose a sequence \(f_l\) in it with every point a subsequential limit, for example by concatenating finer finite nets. Let \(E_l\) be the first \(l\) points of a fixed countable dense sequence of distinct disk points. At the nodes \(\phi_l(z)\), \(z\in E_l\), prescribe the values \(w_z=f_l(z)/2\), with a separate automorphism for each \(l\).

For nodes \(\lambda_i\) and prescribed \(w_i\), use the normalized Pick matrix
\[
 P_{ij}=(1-w_i\bar w_j)
       \frac{\sqrt{1-|\lambda_i|^2}\sqrt{1-|\lambda_j|^2}}
                        {1-\lambda_i\bar\lambda_j}.
\]
On a single block before applying the automorphism, the matrix dominates \(3/4\) of the normalized Szegő Gram matrix. This follows by applying the contraction of multiplication by \(f_l\) on \(H^2\) to the adjoint kernel relations. The Gram matrix is strictly positive because polynomials interpolate finitely many distinct nodes. The automorphism changes this block only by diagonal unitary conjugation, by the formula for \(1-\phi(z)\overline{\phi(t)}\). After finitely many blocks have been placed, move the next block toward the circle, for instance by \(\phi(z)=(a+z)/(1+az)\), \(a\uparrow1\). All cross entries with the previous finitely many nodes tend to zero. Thus one can preserve distinctness and strict positivity of the whole finite matrix, since both diagonal blocks have fixed positive least eigenvalues at this step. No uniform lower bound in the number of blocks is needed.

For clarity, finite Pick sufficiency here follows by taking vectors \(u_i\) with Gram matrix \((1-w_i\bar w_j)/(1-\lambda_i\bar\lambda_j)\), using the inner product linear in the first entry. The correspondence \((1,\lambda_i u_i)\mapsto(w_i,u_i)\) preserves the Gram matrix, so extends to a unitary on the same finite-dimensional space. With blocks \(A,B,C,D\) its function \(A+zB(I-zD)^{-1}C\) interpolates and is Schur, by applying the unitary to \((1,z(I-zD)^{-1}C)\). Normal families applied to the successively larger finite problems give a single \(U\) satisfying all prescriptions. Along a subsequence with \(f_l\to f\), every compact-open cluster point of \(U\circ\phi_l\) agrees with \(f/2\) on the dense sequence, as required.

Use the theorem of [J. Garnett and A. Nicolau, *Interpolating Blaschke products generate \(H^\infty\)*, Pacific J. Math. 173 (1996), 501–510, statement on p. 501](https://mat.uab.cat/~artur/data/interpoaltingblaschkeproductsgenerateH.pdf). Fix **once** a finite approximation
\[
          \left\|U-\sum_{i=1}^{k} c_i I_i\right\|_\infty<1/16
\]
by interpolating Blaschke products, possibly infinite. Put \(L=\sum_i|c_i|>0\) and let \(\eta>0\) be their minimum separation, with value one for constants. This use of the closed span theorem asks for no quantitative dependence on its input.

Let \(f\) be in the disk algebra unit ball. Choose \(r<1\) with \(\|f-f(r\,\cdot)\|_\infty<1/16\). Next choose an automorphism \(\phi\) with
\[
       \|f(r\,\cdot)-2U(\phi(r\,\cdot))\|_\infty<1/16 .
\]
Substituting the fixed approximation of \(U\) costs less than \(1/8\). For each \(i\), approximate \(I_i\) by a finite partial product on the compact \(\phi(r\overline{\mathbb D})\), including its constant phase. Composing that partial product with \(\phi\) gives a finite product \(D_i\) of separation at least \(\eta\), since deletion of zeros increases the defining products of distances and automorphisms preserve those distances. Finally
\[
      D_i(rz)=\int_{\mathbb T}D_i(\xi z)P_r(\xi)\,dm(\xi),
                     \qquad |z|\le1 ,
\]
where \(P_r\) is the probability Poisson kernel. This integral is a uniform limit of finite convex combinations of rotations, by norm continuity on the circle for a finite product. The rotations belong to \(\mathcal I_\eta\). Choose the truncations and finite averages to cost together less than \(1/8\) after weighting by \(2|c_i|\) and summing. We obtain error \(<1/2\) and absolute coefficient sum at most \(2L\).

Repeat on the normalized disk algebra residual, stopping if it vanishes. After \(j\) steps the error is at most \(2^{-j}\) and the coefficient sum is bounded by \(2L\sum_{k\ge0}2^{-k}=4L\). This proves (UIB1) with \(C=4L\). In particular there was no assertion about preservation of innerness under compact-open limits. The radial choice came before the truncation and before the norm-continuous rotation averages.

## 3. A bounded scalar function for each sign vector

For the uniform sign space \(\Omega=\{-1,1\}^n\) let \(\varepsilon_j\) denote its coordinate functions and \(\mathbb E\) its average. Every \(H^\infty\) Schur column \(H\) of length \(n\) has a representation
\[
           h_j=\mathbb E_\omega\,\varepsilon_j(\omega)g_\omega,
      \qquad g_\omega\in H^\infty,\quad \max_\omega\|g_\omega\|_\infty\le C_1 .
                                                                    \tag{UIB4}
\]
The functions \(g_\omega\) need not be the signed sums of the \(h_j\).

Use the complex bilinear boundary pairing with normalized Haar measure. For a finite-dimensional space \(E\) write \(Q(E)=L^1(\mathbb T;E)/H^1_0(\mathbb T;E)\), where \(H^1_0\) has only strictly positive Fourier frequencies. Its dual is \(H^\infty(E^*)\), by testing the annihilator on monomials. The result needed from [G. Pisier, *A simple proof of a theorem of Jean Bourgain*, arXiv:math/9201228, Propositions 1–2 and the corollary (4) on p. 7](https://arxiv.org/pdf/math/9201228#page=7) is
\[
 \|\Phi\|_{Q(L^{4/3}(\Omega))}
       \le K_0\|\Phi\|_{Q(L^1(\Omega))}^{1/2}
               \|\Phi\|_{Q(L^2(\Omega))}^{1/2} .                  \tag{UIB5}
\]
Indeed his \(L^1/H^1\) version transfers by multiplication by \(\bar\zeta\) on the circle, taking \(H^1_0\) onto \(H^1\). Restricting to finitely many coordinates uses the contractive coordinate projection. Replacing counting measure by the uniform probability rescales the two sides identically, since \(3/4=(1+1/2)/2\). The constant \(K_0\) is absolute.

For \(\varphi=(\varphi_1,\ldots,\varphi_n)\in Q(\ell_2^n)\) put \(\Phi_\omega=\sum_j\varepsilon_j(\omega)\varphi_j\), with operations in the quotients. We have
\[
  Z:=\|\varphi\|_{Q(\ell_2^n)}=\|\Phi\|_{Q(L^2(\Omega))},\qquad
  K:=\mathbb E_\omega\|\Phi_\omega\|_{Q(\mathbb C)}
      =\|\Phi\|_{Q(L^1(\Omega))}.
\]
The first equality uses the isometric sign embedding and its contractive left inverse given by sign coefficients. Both preserve the analytic subspaces. The second follows from independent choices of representatives at finitely many signs.

For any Schur column \(H\), the analytic function \(\sum_j\varepsilon_j h_j\) has \(H^\infty(L^4(\Omega))\) norm at most \(3^{1/4}\), by the fourth moment bound \(\mathbb E|\sum\varepsilon_j a_j|^4\le3(\sum|a_j|^2)^2\). Thus orthogonality of the signs, quotient duality and (UIB5) give
\[
     \left|\sum_j\langle\varphi_j,h_j\rangle\right|
        \le 3^{1/4}K_0\sqrt{K Z}.
\]
Taking the supremum over \(H\) gives \(Z\le C_1 K\), with \(C_1=\sqrt3\,K_0^2\), also valid at \(Z=0\).

The image of \(\prod_{\omega\in\Omega} C_1\,\operatorname{Ball}(H^\infty)\) by the signs map in (UIB4) is weak-star compact, convex and balanced. For a functional \(\varphi\) in the indicated predual its support function is \(C_1 K\), by choosing the scalar functions independently. The preceding inequality and separation show that this image contains the whole Schur column ball. This proves (UIB4).

## 4. From scalar approximations to vector tests

Take \(H\in A_1^n\) in the Schur ball. In (UIB4) dilate all \(g_\omega\) by the same \(r<1\), chosen to make \(\|H-H(r\,\cdot)\|_\infty<\epsilon/2\). Apply (UIB1) to each \(g_\omega(r\,\cdot)/C_1\). Restoring \(C_1\), take scalar errors \(<\epsilon/2\) and coefficient sums at most \(C C_1\) for each sign. The Euclidean error in taking the sign coefficients is at most the root mean square of the scalar errors by Bessel's inequality at each disk point. Thus the total vector norm error is \(<\epsilon\).

Divide these scalar sums by \(C C_1\) and absorb phases into the products. Each resulting sum is a convex average of products in \(\mathcal I_\eta\), using a zero entry for leftover mass. Replace a zero entry by equal masses on \(1,-1\). Denote the joint probabilities of sign and term by \(p_i\), their products by \(B_i\), and the sign vector of term \(i\) by \(e_i\). Then \(\sum_i p_i e_i e_i^*=I_n\). Take \(b_i=\sqrt{p_i}\) and the \(i\)-th column of \(V\) equal to \(C C_1\sqrt{p_i}\,e_i\). This proves (UIB2).

Apply \(T\) componentwise to the approximant. In the conjugate-linear case conjugate the constant coefficients. The resulting Hilbert array has norm at most
\[
       \|V\|\left(\sum_i |b_i|^2\|T B_i\|^2\right)^{1/2}.
\]
For each fixed \(n,T\), let the uniform approximation error tend to zero. The output error tends to zero, even using the crude \(\sqrt n\,\|T\|\epsilon\) bound in **this individual limit**. This proves (UIB3) with constants independent of both \(n\) and \(T\). Alternatively, (UIB3) alone follows from (UIB1) and Bourgain's 2-summing theorem for disk algebra maps into Hilbert space, stated on p. 2 of the same Pisier paper. The weak 2-norm of \((h_j)\) is its uniform Euclidean norm by scalar duality.

For an example of the scope of the reduction, use the Hilbert space of [R332 §1](2026-12-27-r332-product-kernels-for-bounded-words-and-adjoint-translates.md) and a fixed test vector \(y\). Let \(q\) be a scalar bidisk algebra contraction, and take any fixed conditional probabilities over disk points \(\xi\) at the physical point \(u\). The map
\[
            T f(u,\xi)=M_{f(q)}^* y(u)-\overline{f(\xi)}\,y(u)
\]
is bounded conjugate-linear from \(A_1\) into the joint second-norm space. Its norm is at most \(2\|y\|\). Thus vanishing error uniformly over \(\mathcal I_\eta\) implies vanishing summed squared error for all disk algebra Schur columns, with the same \(q,y\) and law in every component. Additional uniform suprema over these common data can be taken **after** (UIB3).

For the absolutely continuous physical law of R332 this example extends to \(H^\infty\) whenever \(|q(0,0)|<1\) and the sampled points are interior. Indeed on \(\{|q|=1\}\subset\mathbb T^2\) the pushforward by \(q\) of restricted product Haar is dominated by \(P_{q(0,0)}dm\). For a nonnegative continuous circle function \(v\), write \(V\) for its Poisson extension. The integral of \(v(q)\) on that set is bounded by the integral of \(V(q)\) on the whole torus, which is \(V(q(0,0))\) by separate harmonicity and the mean formula. This proves the domination and includes every nonconstant monomial. Thus \(f(rq)\) has an almost everywhere limit for product Haar by the radial limit theorem on the circle and ordinary continuity at interior points. It is the boundary representative of \(f(q)\), by bounded convergence of the Fourier coefficients and compact-open convergence of the analytic functions. Multipliers and their compressed adjoints converge strongly on each fixed vector by bounded convergence for the physical law. Sampled values converge at all interior points. The condition on \(q(0,0)\) excludes constant unimodular substitutions, for which the radial limit of an arbitrary \(H^\infty\) function at the single prescribed boundary point need not exist.

## 5. Two limitations

**Absolute sums of constant vector coefficients.** For \(H=(z,z^2,\ldots,z^n)^t/\sqrt n\) we have \(\|H\|_{H^2}=1\) and \(\|H\|_\infty=1\). If \(\sum_i v_i B_i\) with constant vectors and scalar Schur functions approximates \(H\) within \(\epsilon\) uniformly, pairing with \(H\) in vector \(H^2\) gives \(1-\epsilon\le\sum_i|v_i|/\sqrt n\) by Bessel on the first \(n\) positive frequencies of \(B_i\). The operator norm in (UIB2) matters.

**Full matrix factorizations.** A dimension-free replacement of \(b\) by a matrix \(W\) with \(\|V\|\|W\|\) uniformly bounded fails already for square polynomial Schur matrices. For a given \(d\) list all signed permutation matrices \(P_j\) of size \(d\), numbering \(k=2^d d!\). At the \(k\)-th roots of unity \(\gamma_j\) use the polynomials
\[
      s_j(z)=k^{-1}\sum_{l=0}^{k-1}(\bar\gamma_j z)^l,\qquad
      G(z)=\sum_j s_j(z)^2 P_j .
\]
The Fourier isometry as in [R331 §2](2026-12-27-r331-other-center-observations-for-the-physical-disk-kernels.md) gives \(\sum_j|s_j(z)|^2\le1\) on the disk, and \(G(\gamma_j)=P_j\). If \(V\operatorname{diag}(B_i)W\) approximates \(G\) within \(\epsilon<1\), write \(v_i\) for the columns of \(V\) and \(w_i^*\) for the rows of \(W\). Pair at each root with \(P_j\) by the trace to obtain
\[
     (1-\epsilon)d\le\sum_i |w_i^*P_j^* v_i| .
\]
This holds even for bounded holomorphic scalar Schur factors by taking a radial limit in the inequality for \(G(r\gamma_j)\). For a uniform signed permutation \(P\), averaging signs and then permutations gives
\(\mathbb E|w_i^*P^*v_i|^2=|w_i|^2|v_i|^2/d\).
It follows that
\[
    (1-\epsilon)d
      \le d^{-1/2}\|V\|_{\rm HS}\|W\|_{\rm HS}
      \le \sqrt d\,\|V\|\|W\|.
\]
The order \(\sqrt d\) is attainable for every \(d\) by applying (UIB2) separately to the \(d\) columns within \(\epsilon/\sqrt d\) each, taking \(|b_j|=1\) and \(\|V_j\|\le C C_1\) as in §4. Concatenate the \(V_j\) horizontally and take \(W\) block diagonal with the \(b_j\) as columns on disjoint blocks. The operator norm error is below \(\epsilon\) by the Hilbert–Schmidt bound and \(\|V\|\|W\|\le C C_1\sqrt d\). This loss concerns the single diagonal factorization. It does not rule out other matrix arguments.

The first remaining test for the disk substitution application is a uniform bound on the scalar error for every \(B\in\mathcal I_\eta\), including products of unbounded degree. The reduction does not supply that bound or permit arbitrary changes of the observation with the sampled center. It gives no conclusion on strictness or unrestricted approximation by itself.
