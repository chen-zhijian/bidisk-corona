# R471. Exact division with different resolution thresholds at the angles

28 December 2026. Endpoint. Working proof. Here the directions need not have the same packing scale as in [R470](2026-12-28-r470-exact-common-division-at-many-rotating-centers.md). They are atomic in the angular variable. There can be infinitely many scales. We work with the total degree for a common inner function instead of the \(w\)-degree alone.

## 1. Law and result

Use fixed \(m,\delta\), \(F\in A(\mathbb D^2)^{1\times m}\), \(\delta\le |F|\le1\) on the closed bidisk, \(D\ge1\) integral and a nonconstant disk inner function \(I(z)\). Let \(x_i\) be distinct points of the circle, finite or countable, with thresholds \(N_i\ge1\) integral and masses \(a_i>0\). Use distance and lengths in turns. Require fixed \(c>0,\ B\ge1\) with
\[
 \begin{split}
  {\rm dist}(x_i,x_j)&\ge c/\max(N_i,N_j) \quad(i\ne j),\\
  \sum_{\{i:N_i>n,\ x_i\in J\}}a_i&\le B/(n+1)
          \quad(n\ge0,\ |J|=1/(n+1)).
 \end{split}                                                       \tag{DRA1}
\]
In particular \(\sum a_i\le B\). Let \(z\) have normalized Haar measure. On each fiber add to Haar in \(w\) mass \(b_i(z)\) uniformly over the \(D\) roots of \(w^D=x_i I(z)\), where \(0\le b_i(z)\le a_i\) are arbitrary measurable functions. Call the resulting positive measure \(\mu_b\), and \(X_b\) the closure of the bidisk algebra in its \(L^2\) space.

For any scalar algebra target \(h\) there is a common solution with
\[
   F G=h,\qquad G\in X_a^m,\qquad
       \|G\|_{\mu_b}\le C_{m,\delta,c,B}\|h\|_{\mu_b}
                   \quad\text{for every assignment }b .           \tag{DRA2}
\]
Use the natural map of \(X_a\) to \(X_b\). The choice is linear on targets and extends to each completion. It also works for the Koszul differential \(\partial=\iota_F\) in every degree on cycles, with the corresponding exterior norms. In particular this is an exact bound on all right hand sides uniformly over arbitrarily many different threshold sizes. There is no pointwise-in-\(z\) bound asserted here. The constant inner case is a product for constant assignments and is omitted.

## 2. Total degree and graph values

Write \(E=H^2_z\ominus I H^2_z\). Use \(H^2_z=\bigoplus_{n\ge0}I^n E\), since the intersection of \(I^n H^2_z\) is zero by interior evaluation. For exterior degree \(j\) use \(V=E\otimes\mathbb C^D\otimes\bigwedge^j\mathbb C^m\). At \(w^D=x I(z)\) take the coefficients of \(1,w,\ldots,w^{D-1}\) as a column. Root averages are exactly Euclidean squared norms. Product Hardy space identifies with
\[
                \bigoplus_{n\ge0} \mathcal P_n(V),\qquad
             \|g\|^2=\sum_n\int \|g_n(x)\|_V^2\,dm(x),           \tag{DRA3}
\]
where \(\mathcal P_n(V)\) consists of analytic polynomials of degree \(\le n\) and \(m\) in integrals denotes normalized Haar. In fact a term \(I^{n-k}w^{Dk+r}e(z)\) corresponds to \(I^n w^r x^k e(z)\) for \(0\le k\le n,\ 0\le r<D,\ e\in E\). The orthogonality can be checked before the substitution by grouping \(w\)-powers. See also [R053 §2](2026-12-26-exact-porous-division.md). For any fixed finite angular measure \(\beta\) independent of \(z\), the identical description holds with angular norm \(L^2(\beta)\) in place of Haar and with polynomial images taken modulo null vectors. Indeed each finite term is approximated by approximating its \(z\)-coefficient in \(H^2_z\), and each bidisk polynomial is approximated by cutting its finitely many \(z\)-coefficients in the Wold expansion. This also describes \(X_a\) by taking \(\beta=m+\sum a_i\delta_{x_i}\).

For a general product Hardy vector \(g\) define the formal evaluation \(g(i)\) by the \(I\)-coefficients \(g_n(x_i)\) with norm
\[
                \|g(i)\|_-^2=\sum_{n\ge0}
                                    \|g_n(x_i)\|^2/(n+1).
\]
This is at most \(\|g\|^2\) by Cauchy–Schwarz in each polynomial. Every bounded analytic operator multiplier \(A(z)\) between the finite coefficient spaces of the root and exterior variables acts on this completion with its same bound. It preserves \(I^l H^2_z\), hence each prefix through degree \(l-1\) of the product has norm bounded by \(\|A\|_\infty\) times the corresponding input prefix norm. Sum these inequalities for squares with positive coefficients giving the decreasing weight \(1/(n+1)\). It also preserves every lower degree bound. In particular
\[
  (\partial g)(i)=\partial_i g(i),\qquad
             \partial_i=\iota_{F(z,S_D(x_i I(z)))} .             \tag{DRA4}
\]
Here \(S_D(y)\) is the cyclic shift with last weight \(y\). For a polynomial this is just reduction modulo \(w^D-x_i I\). Extend by density and uniform symbol approximation. These evaluations are not assumed to be in unweighted \(H^2_z\). For inputs in \(A\) they equal the ordinary root traces, by uniform approximation.

## 3. Two sampling inequalities

Choose an integer \(A\) sufficiently large depending only on \(c\), and increase the thresholds to \(l_i=A N_i\). At degree \(n\) call \(i\) active if \(l_i\le n\). The inactive masses still satisfy the second inequality of (DRA1) with \(C A B\) by using \(\lfloor n/A\rfloor\) and a containing arc. Thus for \(p\in\mathcal P_n(V)\),
\[
 \sum_{l_i>n}a_i\|p(x_i)\|^2+
       \frac1{n+1}\sum_{l_i\le n}\|p(x_i)\|^2\le C\|p\|_2^2.    \tag{DRA5}
\]
Indeed active directions are separated by \(c A/n\) when present. Use the cell supremum argument in R469 §2 with \(n+1\) cells for each measure. The variation proof works for Hilbert coefficients.

On the active set, all prescribed vectors \(y_i\in V\) have an interpolant \(p\in\mathcal P_n(V)\), linear in the data, satisfying
\[
                    \|p\|_2^2\le \frac{C}{n+1}
                                           \sum_{l_i\le n}\|y_i\|^2.
                                                                    \tag{DRA6}
\]
To check this use translates of \((M^{-1}\sum_{j=0}^{M-1}x^j)^4\), \(M=\lfloor n/4\rfloor+1\). Degree is \(\le n\). Off-diagonal entries of the evaluation matrix have absolute row and column sums \(\le C(cA)^{-4}<1/2\) by separation and the geometric sum, taking \(A\) large. Invert by a Neumann series in the squared-sum norm. The synthesis bound follows since the absolute sums of the translates are bounded pointwise and each has first norm \(\le C/(n+1)\). There is no interpolation at an inactive point.

## 4. The correction

Start with an algebra cycle \(h\) and use product Haar division to solve \(\partial g=h,\ \|g\|\le C\|h\|_{m_2}\) by the linear construction of [R001 §2](2026-12-26-concentrated-weights.md), using A036 (5). For each \(i\) take the bounded analytic homotopy \(S_i(z)\) from R001 (C7) for \(p=x_i I\):
\[
      \partial_i S_i+S_i\partial_i=1,\qquad \|S_i\|_\infty\le C_{m,\delta}.
\]
This is an operator identity on all exterior degrees. It uses no commutation of individual entries of \(S_i\) with \(S_D\). For another derivation from [R134 (PR2)](2026-12-26-polynomial-relations-on-grouped-variables.md), take the linear relation \(y-r x_i I(z)\) with \(0<r<1\), evaluate there and take normal limits as \(r\uparrow1\) at fixed \(D\). The identity passes by uniform polynomial approximation of \(F\) and the contraction inequality. The bound is independent of \(D\).

Split \(g(i)=g_{<i}+g_{\ge i}\) at \(l_i\) in the \(I\)-degrees. Use \(y(i)=S_i g_{\ge i}\). By (DRA5) and the weighted multiplier observation,
\[
 \sum_i a_i\|g_{<i}\|_{H^2_z}^2\le C\|g\|^2,\qquad
 \sum_i\|y(i)\|_-^2\le C\sum_i\|g_{\ge i}\|_-^2\le C\|g\|^2.
\]
The first \(l_i\) coefficients of \(y(i)\) vanish. At each degree use (DRA6) for the active values of \(y(i)\). Assemble the interpolants as \(Y\) by (DRA3), setting zero when there is no active point. Then \(\|Y\|\le C\|g\|\) and
\[
            Y(i)=y(i)+e_i,\qquad
        \sum_i a_i\|e_i\|_{H^2_z}^2\le C\|Y\|^2,                \tag{DRA7}
\]
because the errors are entirely below \(l_i\), where the first term of (DRA5) applies. It is important that only \(Y\), not its product with the differential, needs this upper degree bound on the error.

Set \(G=g-\partial Y\). In product Haar it has controlled norm and \(\partial G=h\). At each angle, in the formal space, the homotopy gives
\[
 \begin{split}
 G(i)&=g_{<i}+S_i\big(h(i)-\partial_i g_{<i}\big)-\partial_i e_i .
 \end{split}                                                       \tag{DRA8}
\]
All terms on the right now belong to ordinary \(H^2_z\). On multiplication by \(\sqrt{b_i(z)}\), the homotopy and differential are pointwise bounded operators; use \(a_i\) for the errors and \(b_i\) for \(h(i)\). By (DRA7) and the bound for \(g_{<i}\),
\[
        \sum_i\|\sqrt{b_i}G(i)\|_2^2
          \le C\|g\|^2+C\sum_i\|\sqrt{b_i}h(i)\|_2^2 .
\]
In particular the bound for the constant envelopes \(a_i\) places \(G\) in \(X_a\) by (DRA3); one can truncate its total degrees there. This justifies all the traces simultaneously and proves (DRA2). For density of algebra cycles in the cycle subspace of \(X_b\), use any individual algebra inverse \(H_*\) of the parent and project algebra approximants by \(u\mapsto u-H_*\wedge\partial u\). This is bounded for the fixed parent and is identity on cycles. Its norm never enters the uniform estimate.

## 5. Examples and limit

At levels \(j\ge1\) take the odd multiples of \(2^{-j}\) in turns, with \(N_i=2^j,\ a_i=c_j2^{-j}\) there, \(c_j>0,\ \sum c_j\le1\). The finer grid spacing bounds every distinct pair from below as in (DRA1). For \(2^j>n\), at most \(1+2^j/(n+1)\) points of this level lie in an arc of length \(1/(n+1)\). Summing proves the mass condition. Another example uses disjoint arcs of lengths \(s_i\) centered at \(x_i\), \(a_i\le B s_i,\ N_i=\lceil 1/s_i\rceil\). For \(n\ge1\), inactive arcs have length \(<1/n\), so those meeting a given test arc fit inside a fixed dilation of it. This proves the conditions up to constants.

If two much closer points carry substantial separate mass, they cannot both be active at a coarse resolution, but keeping one inactive may violate the mass condition. For example if each mass is \(1/2\), the inactive estimate just below its threshold forces \(N_i\le2B\) for each point. This limitation is real for the proof even though two points are easy by R051. The next question is how to interpolate entire clusters using their own bounded division operators in place of point values, and how to pass from atoms to families with widths.
