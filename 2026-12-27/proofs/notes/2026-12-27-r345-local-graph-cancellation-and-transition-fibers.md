# R345. Local graph cancellation and extension on transition fibers

27 December 2026, endpoint. Conditional working proof using [R342](2026-12-27-r342-sharp-mixed-calculus-with-arbitrary-analytic-coefficients.md) and [R340](2026-12-27-r340-mixed-disk-functions-and-probability-lifts.md). We obtain a contractive action of local holomorphic functions in **independent** disk and bidisk variables. It kills functions vanishing on the substitution graph. For exact division, an extension of the proposed inverse from individual transition fibers suffices, with no estimate on a quotient by the level equation. We isolate a two-generator consequence and a diagnostic outside the closed-bidisk gap hypothesis.

## 1. Setting and statement

Use \(A=A(\mathbb D^2)\), \(x=(z,w)\), and moving parents \(F\in A^{1\times m}\), \(\delta\le |F|\le1\) on the closed bidisk for fixed positive integer \(m\) and \(0<\delta<1\). Take every regular-law test of [R339 §1](2026-12-27-r339-universal-analytic-lifts-of-normal-adjoints.md), with subsequences, free ultrafilters, and probability densities and reciprocals individually bounded against normalized torus Haar. Write \(\mathcal H=\overline A^{L^2(\mu)}\), \(K(E)=\ker(M_{F_E}^*)_{\mathcal U}\) on the corresponding amplified ultraproduct, where \(F_E=F\otimes 1_E\). All auxiliary dimensions are finite at each index and may grow. For a uniformly bounded holomorphic matrix \(G(x):I\to E\), write \(T(G):K(E)\to K(I)\) for its multiplier adjoint on the singular spaces. See §2 for the bounded holomorphic case. The action is conjugate-linear and reverses products. We suppress sequence indices except in limits.

Take \(p\in A\) with \(\|p\|_\infty\le1\) and \(p(\mathbb D^2)\subset\mathbb D\). This includes all nonconstant parameters and constants in the open disk. Assume \(T(\beta_b(p))\) is normal for every moving \(b\in\mathbb D\) in every test, with \(\beta_b(s)=(s-b)/(1-\bar b s)\). We make no boundary evaluation of a general \(H^\infty\) function at a unimodular constant.

Let \(0\le\chi\le1\) be smooth on the disk and continuously differentiable on its closure at each index, satisfying
\[
             y(s)|\nabla\chi(s)|\le D,\qquad
        \int_{S(J)}|\nabla\chi|\,dA\le D |J|,\quad y(s)=1-|s| .    \tag{GLC1}
\]
Use ordinary area and boxes of depth the normalized arc length, including the whole disk. Only \(D\) is required uniform. For fixed \(0\le c<d\le1\) put
\[
       V=\{\chi>c\}\subset\mathbb D,\qquad
       U=\{x:p(x)\in V\}\subset\mathbb D^2,\qquad
       P_E=\mathbf1_{[d,1]}(T_\chi^{(E)}) .                      \tag{GLC2}
\]
Here \(T_\chi^{(E)}\) is the R342 action of the disk function \(\chi(t)\) with the auxiliary identity. It is a positive contraction by §2.

**Local action.** On \(P_E K(E)\) there is an action \(\mathcal T_V(H)\) for every uniformly bounded jointly holomorphic \(H(t,x):I\to E\) on \(V\times\mathbb D^2\), with output in \(P_I K(I)\). It is conjugate-linear, reverses products, agrees with restriction of \(T(G)\) for a global \(G(x)\) independent of \(t\), and satisfies
\[
 \begin{split}
    \|\mathcal T_V(H)\|&\le\limsup_n
                \sup_{t\in V_n,\ x\in\mathbb D^2}\|H_n(t,x)\|,\\
    H(p(x),x)&=0\quad(x\in U)
                         \quad\Longrightarrow\quad
                          \mathcal T_V(H)=0 .                    \tag{GLC3}
 \end{split}
\]
The graph equality is required at each index. The global factors may be present with any common fixed bounds. Use zero for the supremum on an empty region. In particular, with \(G,J\) global and matching sizes, suppose
\[
        G(x)=J(x)D_1(p(x),x)+F_E(x)L(p(x),x)+B(p(x),x)
                              \quad(x\in U),                      \tag{GLC4}
\]
with jointly holomorphic factors on \(V\times\mathbb D^2\) of norms at most \(M,C,a\), respectively. Then
\[
      \boxed{\ \|T(G)u\|\le M\|T(J)u\|+a\|u\|,
                          \qquad u\in P_E K(E).\ }                \tag{GLC5}
\]
Indeed subtract the two sides as independent-variable functions in (GLC3), then use the reversed products and \(T(F_E)=0\) on \(K(E)\). This gives the sharp coefficients as in [R333 (LAG3)](2026-12-27-r333-sharp-local-inverse-tests-and-adjoint-graphs.md) with bounds on a different domain. Here the bounds are for independent-variable extensions. In §5 we give a sufficient test using only selected fibers, and recover the local residual bound in a scalar normal case.

## 2. Bounded holomorphic coefficients and the scalar cutoff

At any one regular law the space \(\mathcal H\) is ordinary Hardy space on the bidisk as a set of functions, with an equivalent Hilbert norm. A bounded holomorphic matrix acts there by multiplication with norm at most its supremum operator norm. This follows from boundary multiplication, or by radial approximation using ordinary Hardy convergence and equivalence of the two norms. In particular the space has reproducing kernels \(k_x^\mu\) at all open bidisk points. Their span is total, and the adjoint of a multiplier \(R\) maps \(k_x^\mu\otimes v\) to \(k_x^\mu\otimes R(x)^*v\). Thus locally uniform convergence of uniformly bounded holomorphic matrices at a fixed test, with fixed sizes there, gives strong convergence of the adjoints. These amplified adjoints preserve singularity in the test limit by commutation with the parent entries, using the identity amplification of the same operator bound.

For a uniformly bounded holomorphic matrix \(H(t,x):L_0\otimes I\to E\) on the open product \(\mathbb D\times\mathbb D^2\) and a uniformly bounded disk algebra column \(b(t)\in L_0\), set
\[
 \begin{split}
     W(t,x)&=H(t,x)(\bar b(t)\otimes1_I),\\
     \mathcal T(W)&=T\big(H(p(x),x)(q(x)\otimes1_I)\big),
                   \qquad [q]=b(p)^\sharp ,\\
     \|\mathcal T(W)\|&\le\limsup_n\sup_{t,x}\|W_n(t,x)\| .        \tag{GLC6}
 \end{split}
\]
The sharp notation is that of R339 (UAL8) and R340 (MPL5). Use bounded representatives. The right side takes independent points in the **open** product. To prove the last line for any given singular input, replace \(H\) by \(H_\rho(t,x)=H(\rho t,\rho x)\). At a fixed index \(H_\rho(p(x),x)\) converges locally uniformly to \(H(p(x),x)\) as \(\rho\uparrow1\), since \(p\) is interior-valued in the open bidisk. Choose \(\rho=\rho_n\) after that input at each index so the adjoints of the substituted products differ there by at most \(1/n\) on its representative. At the same time take \(\|b(\rho\,\cdot)-b\|_\infty\le1/n\). The independent supremum for the dilated \(H\) with the original \(b\) is at most the displayed supremum plus \(\|H\|_\infty/n\), by comparison at \((\rho t,\rho x)\). Apply R342 (MCB2) to the dilated sequence, including its closed-disk values. Since the undilated operator is prescribed independently of the input, this proves (GLC6) in operator norm. Strong convergence at a single test was used only after fixing the vector.

Changing \(q\) by a zero class has zero action even on moving amplifications, by R340 §2. Concatenation and (GLC6) give a well-defined conjugate-linear map on the uniform closure of the displayed mixed symbols, in the supremum over indices and independent points. We will also use approximations up to errors tending to zero with the index. Such errors are invisible in (GLC6). More precisely one can use the closure in the seminorm \(\limsup_n\sup_{t,x}\|W_n(t,x)\|\), identifying sequences of distance zero. At each prescribed accuracy the analytic and disk column bounds must be fixed uniformly in \(n\). Products of compatible symbols are allowed. For two mixed symbols first apply the matrix of the second on its disk column factor tensored with the identity on the first disk factor, then the first matrix. The new column is the tensor product of the two disk columns, with a harmless permutation of factors. Its sharp is represented by the tensor product of sharps by R340 §2. The operator bounds multiply and the lifted action reverses products. Pass to the closure by (GLC6).

For a scalar disk function in this closure represented first by \(a(t)^{\mathsf T}\bar b(t)\) with disk algebra columns \(a,b\), the action is \(\pi_c(b(p))^*\pi_c(a(p))\) in the notation of R340. Complex conjugation of the symbol takes the Hilbert adjoint of this action by interchanging the two columns, also on the amplifications. Apply R340 (MPL10) to the partition \(\chi,1-\chi\), with radii chosen individually near one, and square the first component. This puts \(\chi\) in the scalar disk closure just described. Individual continuity allows arbitrary uniform approximation at a fixed tolerance by radial restrictions. Thus \(T_\chi^{(E)}=\mathcal T(\chi 1_E)\) is selfadjoint. The bound (GLC6) applied to \(\chi-1/2\) gives \(0\le T_\chi^{(E)}\le I\). Continuous real functions of \(\chi\) act by the corresponding functional calculus by polynomial approximation. Scalar commutation and the reversed product rule show that every compatible mixed action intertwines these selfadjoint operators, hence their spectral projections at the source and target.

## 3. Local cutoffs and the graph factor

Choose \(c<c_1<c_2<d\) and a smooth \(0\le\Theta\le1\) on \([0,1]\) vanishing through \(c_1\) and equal to one from \(c_2\) onwards. Put \(\theta(t)=\Theta(\chi(t))\). Then \(T_\theta^{(E)}\) is identity on \(P_E K(E)\). For any bounded joint holomorphic \(H\) on \(V\times\mathbb D^2\) we claim
\[
 \begin{split}
    \theta(t)H(t,x)&\text{, extended by zero, is in the closure of (GLC6)},\\
    H(p(x),x)=0\ (x\in U)&\quad\Longrightarrow\quad
                    \mathcal T(\theta H)=0 .                     \tag{GLC7}
 \end{split}
\]
All bounds below are uniform in the matrix sizes. We give details because division by \(t-p(x)\) in a global bounded norm could cost the reciprocal of a disk depth.

First smooth \(\theta\) with a probability bump of radius \(\lambda(1-|t|^2)\) as in R340 (MPL11), obtaining \(\theta_\lambda\) with uniform error \(O(\lambda)\) by (GLC1). Its gradient at \(t\) is bounded by
\[
       C_\lambda y(t)^{-2}\!
               \int_{|v-t|<2\lambda y(t)}|\nabla\chi(v)|\,dA(v).
\]
Here the fixed cutoff enters the constants. For small enough fixed \(\lambda\), the support of \(\theta_\lambda\) is contained where \(\chi\ge(c+c_1)/2\). This follows by the same segment gradient bound. Every point there has a fixed positive pseudohyperbolic disk inside \(V\), since \(|s-t|\le 2h y(t)/(1-h)\) when \(|\beta_t(s)|<h\). The derivative of the zero extension of \(\theta_\lambda H\) in \(\bar t\) is just \((\bar\partial\theta_\lambda)H\). Everything is holomorphic in \(x\). We work at fixed \(\lambda\), then let \(\lambda\downarrow0\).

Use the disjoint Whitney cells of R340 §4, of diameter small compared to \(y(t)\), with centers \(b_j\), \(y_j=1-|b_j|\), enlargements \(Q_j^*=\{|s-b_j|\le y_j/2\}\) of bounded overlap, and weights
\[
                    \alpha_j=y_j^{-1}\int_{Q_j^*}|\nabla\chi|\,dA .
\]
Use \(\lambda<1/16\) and cells contained in \(\{|s-b_j|\le y_j/16\}\). On cell \(j\) the smoothed derivative has size at most \(C_\lambda\alpha_j/y_j\). The weighted packing bound follows by summing the integrals in a fixed enlargement of a testing box. Retain all cells to a sufficiently large finite depth, omitting zero weights. Use the damped peaks of R340 (MPL12) for the retained positive weights. In particular
\[
    |e_j|\le2,\qquad \sum_j\alpha_j|e_j|^2\le C,\qquad
             |e_j|\ge c_0>0\quad\text{on cell }j .               \tag{GLC8}
\]
The omitted outer collar data can be solved by the ordinary Cauchy potential \(W_0(t,x)\) of that part of \((\bar\partial\theta_\lambda)H\), using the kernel \(1/(\pi(t-s))\). Its norm is bounded by
\[
         C\|\nabla\theta_\lambda\|_{\infty,n}\|H\|_\infty
                           \sqrt{\operatorname{area}(\text{collar})}.
\]
Integrate inside and outside a radius equal to this square root for the kernel estimate. The individual gradient is finite by the assumed closed-disk regularity and the smoothing formula. Choose the depth at each index so that \(\|W_0\|_\infty\le1/n\). This choice has no effect on (GLC8). We do not need any mixed representation of \(W_0\).

Write \(w_j(t)=\beta_{b_j}(t)\), \(s_j=w_j^{-1}\). After moving cell \(j\) to this coordinate, set
\[
         g_j(s,x)=
       \frac{(\bar\partial\theta_\lambda)(s_j(s))\,
                   H(s_j(s),x)\,\overline{s_j'(s)}}
             {\alpha_j e_j(s_j(s))^4}                             \tag{GLC9}
\]
on the transformed cell where the derivative is nonzero, and zero elsewhere. The densities are bounded uniformly for fixed \(\lambda\), are holomorphic in \(x\), and have support in one fixed compact subdisk in the \(s\)-coordinate. Indeed \(|s_j'(s)|\le C y_j\) there. Define their Cauchy potentials
\[
              W_j(w,x)=\frac1\pi\int
                          \frac{g_j(s,x)}{w-s}\,dA(s).
\]
For membership in the closure alone take \(Z_j=W_j\). For the graph assertion we will instead choose \(Z_j\) differing by a term independent of \(w\).

Suppose now \(H(p(x),x)=0\) on \(U\) and put \(v_j(x)=w_j(p(x))\). On the support of the density the quotient
\[
                         \frac{g_j(s,x)}{v_j(x)-s}                \tag{GLC10}
\]
has bounded holomorphic values in \(x\), after removal of the zero denominator. To check this, for such an \(s\) there is a Euclidean disk of fixed radius \(h>0\) around \(s\) inside \(w_j(V)\). Use the support margin proved above, invariance of pseudohyperbolic distance and the compact subdisk containing \(s\). If \(|v_j(x)-s|<h/2\), the matrix function \(w\mapsto H(s_j(w),x)\) vanishes at \(w=v_j(x)\). Write its divided difference using the integral of its derivative along the segment from \(s\) to \(v_j(x)\), with the sign for \(v_j(x)-s\). This formula is holomorphic in \(x\) and bounded by \(C\|H\|_\infty/h\) by Cauchy. Multiply by the other factors of (GLC9). Away from this disk division is uniformly bounded directly. On zero data use zero. This also gives measurability in \(s\). In the case of an interior constant \(p\), the formula still gives a bounded value at the single exceptional \(s\).

In this graph case use
\[
 \begin{split}
     Z_j(w,x)&=W_j(w,x)-W_j(v_j(x),x)\\
              &=(v_j(x)-w)\frac1\pi
                   \int\frac{g_j(s,x)}
                          {(w-s)(v_j(x)-s)}\,dA(s).              \tag{GLC11}
 \end{split}
\]
The subtracted term is holomorphic in \(x\) by (GLC10). The sign in (GLC11) follows by subtracting the two Cauchy kernels. In particular \(Z_j(v_j(x),x)=0\). The integral after the displayed factor is a Cauchy potential of a uniformly bounded density. Both choices of \(Z_j\) have the same \(\bar\partial_w\) derivative \(g_j\).

In either case the function
\[
      R(t,x)=\theta_\lambda(t)H(t,x)-W_0(t,x)
               -\sum_j\alpha_j e_j(t)^4 Z_j(w_j(t),x)
\]
is globally bounded and jointly holomorphic on \(\mathbb D\times\mathbb D^2\). Boundedness follows from (GLC8) and the uniform potential bounds. The derivatives cancel distributionally in \(\bar t\) by (GLC9) and the change of variables, because \(\overline{w_j'(t)}\) cancels \(\overline{s_j'(w_j(t))}\). The functions are continuous in \(t\) and holomorphic in \(x\), by integration of the bounded densities and the local kernel estimate. Separate holomorphy gives the assertion. In the graph case,
\[
                  R(p(x),x)=-W_0(p(x),x),\qquad
                   \|R(p(\cdot),\cdot)\|_\infty\le1/n ,
\]
using the zero extension even when \(x\notin U\). Its action is therefore zero.

## 4. Uniform approximation preserving the zero graph

For the potential sum, let the factor \(D_j^0(t,x)\) be \(v_j(x)-w_j(t)\) in (GLC11) and 1 in the general membership proof. The residual potentials as functions of \(w\) are Cauchy transforms of bounded densities, uniformly in \(x\). They have a common bound and modulus of continuity \(Ch\log(e/h)\) at distances \(0<h\le1/2\) on \([-1,1]^2\), by integration on disks of radius \(2h\) and the kernel difference estimate on their complement. Use tensor Bernstein polynomials there as in R340 §4. At any accuracy this gives polynomials in \(w,\bar w\) of bounded degree with uniformly bounded matrix coefficients \(C_j(x)\) for each monomial. These coefficients are holomorphic in \(x\) since they are fixed linear combinations of values. The error in the full sum is bounded by a constant times the tolerance using \(\|D_j^0\|\le2\) and (GLC8).

For fixed polynomial accuracy insert the factor \(1-(1-|e_j|^2/4)^M\) at each term. The error is \(O(1/M)\) using \(\sup_{0\le u\le4}u(1-u/4)^M\le4/(M+1)\) and (GLC8). Each remaining sum, up to fixed coefficients, is
\[
       \sum_j
       \big(\sqrt{\alpha_j}\, e_j(t)^{4+k} w_j(t)^a
                     D_j^0(t,x) C_j(x)\big)
           \overline{\big(\sqrt{\alpha_j}\,e_j(t)^k w_j(t)^b\big)},
                         \qquad k\ge1 .
\]
Use the first parentheses as the analytic block row in (GLC6). Its norm is bounded by the square root of the sum of squared block norms by Cauchy–Schwarz, so (GLC8) controls it without any dimension factor. The second parentheses give a disk algebra column bounded by the same estimate. In the graph case every block of the analytic factor is exactly zero at \(t=p(x)\), for every \(x\). Its mixed action is zero by the definition in (GLC6), irrespective of the length of the disk column. Retaining this factor during the polynomial approximation avoids any need to estimate the quotient by \(t-p(x)\) at the circle.

This proves (GLC7), first at each fixed smoothing scale, then by uniform approximation as \(\lambda\downarrow0\). Define
\[
                    \mathcal T_V(H)=
                     \mathcal T(\theta H)|_{P_E K(E)} .
\]
The output is in \(P_I K(I)\) by §2. Two admissible cutoffs give the same action there, since each acts as identity on the indicated spectral parts, and multiplication by their product is allowed in the closure. This argument also gives the reversed product rule by using \(\theta^2\) in place of \(\theta\) on a product. If \(H(t,x)=G(x)\) globally, its action there is \(T(G)\) restricted to this subspace. Contractivity follows from (GLC6) and \(0\le\theta\le1\). This proves (GLC3)–(GLC5). If \(V\) is empty on a test subsequence in the ultrafilter then \(P_E=0\) directly by \(\|T_\chi^{(E)}\|\le c<d\). If only \(U\) is empty there, (GLC7) on the identity gives the same conclusion.

## 5. A sufficient condition using only transition fibers

Fix \(c<c_3<c_4<d\). Let \(D_0(x)\) be bounded holomorphic on \(U\), with a common bound, and suppose a constant \(C_0\) suffices for the following extension at each index:
\[
 \begin{gathered}
    c_3\le\chi(s)\le c_4\ \Longrightarrow\
         \exists D_s\in H^\infty(\mathbb D^2),\quad
           \|D_s\|_\infty\le C_0 ,\\
        D_s(x)=D_0(x)\quad\text{for all }x\text{ with }p(x)=s .
                                                                  \tag{GLC12}
 \end{gathered}
\]
Use the same matrix sizes and operator norm as for \(D_0\). Empty fibers require no data. It suffices to have this for the support of the derivative of the cutoff used below. The hypothesis concerns the prescribed datum on the exact fibers, with no control of a divided difference.

The \(D_s\) may be chosen jointly Borel in \((s,x)\). At a fixed index with \(p\) nonconstant use the compact metrizable ball of norm at most \(C_0\) in the compact-open topology, by Montel. The graph of the admissible choices is closed relative to the transition set times this ball. Indeed if \(s_k\to s\), \(D_{s_k}\to Q\) locally uniformly and \(p(x)=s\), one can choose \(x_k\to x\) with \(p(x_k)=s_k\) for all sufficiently large \(k\), by applying the open mapping theorem to shrinking neighborhoods of \(x\). The equalities pass to \(Q(x)=D_0(x)\) by continuity in \(U\). Projection of the graph restricted to any compact subfamily of the ball is relatively closed, by compactness in that factor. Successively choose the first intersecting member of finite closed covers of diameters tending to zero, retaining all previous restrictions. These choices are Borel by the projection test, and the nested compact sets produce a Borel choice by taking limits. Evaluation is jointly continuous on the function ball times the open bidisk. For an interior constant \(p\), only the single corresponding fiber can be nonempty, so use a fixed choice there and zero elsewhere.

Let \(0\le\omega(s)\le1\) be a smooth function of \(\chi(s)\), zero through \(c_3\) and one from \(c_4\) onwards. The density \(|\nabla\omega|\) is admissible in [006 §9 (19), (22)](../../output/pdf/bidisk-corona-2026-12-24/notes/006-bidisk-theorem-D.tex) by (GLC1). With its Jones kernel put
\[
 \begin{split}
     V_0(t,x)&=\int K_\sigma(t,s)\,
                D_s(x)\bar\partial\omega(s)\,dA(s),\\
     B_0(x)&=\omega(p(x))D_0(x)-V_0(p(x),x).
 \end{split}                                                     \tag{GLC13}
\]
Use zero extension of the first product in \(B_0\) and of the integrand where the derivative vanishes. By [R281 §2 (LE4)](2026-12-27-r281-iterating-the-scalar-level-extension.md), the two functions are bounded, \(V_0\) is holomorphic in \(x\), and \(B_0\) is holomorphic in \(x\). In detail, the \(\bar\partial\) derivative of the composed integral is \(D_{p(x)}(x)(\bar\partial\omega)(p(x))\,d\bar p\), which cancels the derivative of the first term by (GLC12). For a constant \(p\) this follows directly in \(x\). The kernel is scalar and its integrated absolute estimate times \(C_0\) bounds the operator norm in any matrix size. On
\[
                 V'=\{\chi>c_4\}
\]
the derivative in \(\bar t\) vanishes, so \(B_0(x)+V_0(t,x)\) is a bounded jointly holomorphic matrix on \(V'\times\mathbb D^2\). Its value on the graph there is \(D_0(x)\). The supremum norm of the extension is at most
\[
                 \|D_0\|_{H^\infty(U)}
                       +C(D,c_3,c_4)\, C_0 .                    \tag{GLC14}
\]
The larger threshold \(c_4\) still lies below \(d\).

**Exact division.** Suppose \(G(x)=F_E(x) D_0(x)\) on \(U\) and (GLC12) holds for this \(D_0\). Apply (GLC3) with \(V'\) to \(G-F_E(B_0+V_0)\) to get \(T(G)P_E=0\). In particular if \(F D_0=1\) locally, the selected singular subspace is zero. No assertion of a norm-preserving extension in (GLC14) is needed. This criterion calls for less data than R281 (LE5) applied to all local functions on all thick levels.

**Scalar norm recovery.** Suppose \(G\) is a uniformly bounded global scalar with \(T(G)\) normal in the given test, and
\[
             G=F D_0+B_1\quad\text{on }U,\qquad |B_1|\le a ,
\]
where \(D_0,B_1\) are bounded holomorphic, with uniform bounds. Assume (GLC12) for \(D_0\), and for every positive integer \(k\) assume (GLC12) for \(B_1^k\) with bound \(C_k\) uniform over indices. For example these conditions hold with \(C_k=C_*a^k\) if the transition fibers admit extensions of every bounded holomorphic datum on \(U\) at a common multiplicative cost \(C_*\). Then
\[
         \|T(G)P_{\mathbb C}\|\le
                 \max\{a,\liminf_{k\to\infty} C_k^{1/k}\}.        \tag{GLC15}
\]
Indeed on \(U\),
\[
           G^k=B_1^k+F D_0\sum_{j=0}^{k-1}G^{k-1-j}B_1^j .
\]
The parent coefficient has a bounded extension on the transition fibers for each fixed \(k\), using (GLC12) for the factors and multiplying. No bound uniform in \(k\) on that coefficient is required. Apply (GLC13) to the two local terms, with extension cost at most \(a^k+C C_k\) for the residual, and use (GLC3) on the graph identity. The spectral subspace of \(T_\chi\) reduces \(T(G)\), so normality gives \(\|T(G)P_{\mathbb C}\|^k\le a^k+C C_k\). Take roots and the lower limit, always after the singular-space calculation at fixed \(k\). In particular the local bound \(a\) is recovered for the indicated uniform extension cost. For a general nonnormal action, bounds on powers alone would give only a spectral-radius estimate.

## 6. Why an arbitrary parameter is difficult

For every parent, every scalar \(p\) of the form \(F H\) with a uniformly bounded algebra column \(H\) satisfies \(T(p)=0\). Whenever \(p\) is a contraction, all its moving disk substitutions act by scalars. Indeed divide \(h(t)-h(0)\) by \(t\) at norm cost at most two for a disk algebra contraction \(h\). Consequently \(T_\chi\) is the scalar \(\lim_{\mathcal U}\chi_n(0)\) by the scalar mixed formula of §2 and uniform approximation. This hypothesis alone thus admits parameters that encode generators of the ideal.

For example take \(m=2\) and \(p=F_1\). In case \(p\) is a unimodular constant the inverse is immediate, and such indices can be set aside. Take a fixed smooth radial cutoff equal to one near zero, with \(\{\chi>c\}\) contained in \(|t|<\delta/2\) and \(c<d<1\). Then the selected projection on \(K\) is the identity, while on \(U\)
\[
             D_0=(0,1/F_2)^{\mathsf T},\qquad
                 F D_0=1,\quad |D_0|\le 2/(\sqrt3\,\delta).
\]
An unrestricted passage from this local inverse to zero singular space would therefore yield the uniform two-generator corona theorem by R339 (UAL1) for the scalar \(1\). Indeed if there were no uniform algebra bound, choose a sequence of unbounded individual costs. Vanishing of every singular space makes \([1]=0\), giving a bounded algebra column with residual below one and hence a uniform inverse after scalar correction, a contradiction.

More concretely, for a fixed two-generator class a sufficient condition is that for some \(0<r_1<r_2<\delta/2\) and \(C_*<\infty\), every parent and every \(s\) with \(r_1\le |s|\le r_2\) admit a bounded holomorphic extension to the bidisk of
\[
                1/F_2\quad\text{on }\{F_1=s\}
                       \qquad\text{of norm at most }C_* .        \tag{GLC16}
\]
Choose the fixed radial cutoff with all its transition in that annulus. Apply (GLC12)–(GLC14) and exact division above. Conversely a uniform inverse \(F_1 G_1+F_2 G_2=1\) of norm at most \(M\) gives the extension \(G_2/(1-sG_1)\) of norm at most \(2M\) for \(|s|\le1/(2M)\). Thus existence of some such annulus and bound is equivalent to the uniform two-generator theorem. No existence of (GLC16) under only the pointwise gap has been proved here.

## 7. A diagnostic without the interior gap

The following tests the inference from mixed contractivity and normalized parameter normality alone. It violates the closed-bidisk lower bound. Use constant sequences
\[
   F=(z^2,w^2)/\sqrt2,\qquad p=(z^2-w^3)/2,\qquad
    d\mu=P_{7/8}(-z\bar w)\,dm_2,\qquad u=z ,
\]
where \(P_s(\xi)=(1-s^2)/|1-s\xi|^2\) for real \(0<s<1\). The law is regular and invariant under common rotation, so \(u\) has norm one and is orthogonal to every term of total degree at least two. In particular \(M_F^*u=0\). The row has norm one on the distinguished torus and vanishes at the origin. The parameter \(p\) belongs to the bounded parent ideal, so every disk substitution acts by a scalar in every regular-law singular test as above.

Here the sharp mixed estimate can be checked without the parent gap. The disk sharp may be taken to be the conjugated constant column of values at zero, by division of the whole Hilbert column difference by \(t\). For any bounded joint analytic matrix, \(H(p(x),x)-H(0,x)\) factors through \(p(x)\) with norm cost at most \(2\|H\|_\infty\) for the coefficient by the disk Schwarz estimate. Thus the substituted action in (GLC6) reduces to freezing \(t=0\), and the independent supremum gives the bound directly.

Take
\[
            G(z,w)=
            \frac{(3/4)z+(1/2)w^2-(1/2)w}{1-w/4}.
\]
On \(z=t^3,w=t^2\), this equals \(t^2\beta_{1/2}(t)\), of modulus at most one. For any \(w\) take either square root \(t\) and use the closer of \(t^3,-t^3\) to \(z\). The smaller distance is at most \(\sqrt{|z^2-w^3|}\), by multiplying the two distances. Since \(|\partial_z G|\le1\),
\[
              \sup_{|p|<1/128}|G|\le 1+1/8=18/16 .
\]
On the other hand \(M_G^*u\) is constant by common rotation and \(G(0,0)=0\). Only the linear terms \((3/4)z-(1/2)w\) contribute. Since \(\int z\bar w\,d\mu=-7/8\),
\[
                      \|M_G^*u\|=3/4+7/16=19/16 .
\]
Choose a fixed cutoff equal to one near zero with \(V\subset\{|t|<1/128\}\). Its selected projection is identity. Thus the uncorrected norm comparison by the supremum on the **physical preimage** \(U\) fails in this test, even with all disk substitutions acting by scalars. One may rescale \(G\) by a fixed constant if a contraction is wanted. In (GLC3) an independent-product bound of \(18/16\) for a holomorphic extension of these graph values would be impossible. The example is consistent with (GLC3)–(GLC5). Its interior zero excludes it from the parent class.

The next question is to obtain controlled fiber extensions from additional structure of a parameter or datum. The local graph calculation itself does not prove such an extension, nor unrestricted approximation or strictness.
