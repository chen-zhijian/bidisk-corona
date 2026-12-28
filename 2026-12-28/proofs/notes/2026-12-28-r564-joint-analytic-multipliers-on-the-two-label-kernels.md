# R564. Joint analytic multipliers on the two label kernels

28 December 2026. Endpoint. Under the regular tests and \(S_z\le1\) of R563. The coefficient may depend analytically on the base and both leaves of the two-edge star, vary along the sequence and have increasing Hilbert dimension. There is no cost for the number of terms in a separated expansion.

## 1. The operator identities

Let \(g\) be any scalar tridisk algebra contraction, with variables \(z,w,v\) in that order. Write \(T_{f,g}=J_\zeta^* K_{f,g}^\zeta J_\zeta\), using the kernel
\[
       f(U(\zeta,w),U(\zeta,v))\,g(\zeta,w,v)
\]
on the fiber of R563. Take \(f\) fixed in \(L^2([0,1]^2)\). For a polynomial presentation \(g=\sum_j p_j(z,w)q_j(z,v)\) write
\[
     \Phi_g(b)Y=\sum_j A_{p_j}(b) Y A_{q_j}(b),
                      \qquad Y\in S_2(W).
\]
This is an analytic contraction-valued function on the disk, independent of presentation and well defined by uniform extension. With \(\Pi_{>0}\) the strictly positive frequency projection,
\[
\begin{split}
   & T_{f,g}=\Phi_g T_f+o_{L^2(S_2)}(1),\\
   & \Pi_{>0}T_{f^+,g}=T_{f^+,g}+o_{L^2(S_2)}(1),\\
   & \Pi_{>0}(T_{f,g} A_F)=T_{f,g} A_F+o_{L^2(S_2)}(1).
                                                               \tag{JM1}
\end{split}
\]
For any Hilbert-valued algebra contraction \(g=(g_i)\) read the conclusions componentwise, with errors tending to zero **in the sum of squares**. All estimates are uniform over these \(g\) and compact sets of \(f\). For the Brownian disk path of R563,
\[
 \mathbb E\sup_{s\le T}\|
    (\mathcal P T_{f,g})(b_s)
          - \Phi_g(b_s)(\mathcal P T_f)(b_s)\|_2^2=o(1).        \tag{JM2}
\]
Here and below the norm includes all Hilbert components. With \(f=1\) there is an interior version uniform over the entire disk,
\[
   \sup_b\|(\mathcal P T_{1,g})(b)
             -\Phi_g(b)(X(b)X(b)^*)\|_2=o(1).                  \tag{JM3}
\]

## 2. The action on the Hilbert–Schmidt class

For a polynomial \(g\), in boundary values \(\Phi_g(\zeta)Y\) equals the compression by \(J_\zeta\) of the kernel of \(J_\zeta Y J_\zeta^*\) multiplied by \(g(\zeta,w,v)\). This follows from the exact intertwining on the input and its adjoint \(A_p=J_\zeta^*M_pJ_\zeta\) on the output. Hence the norm of the map is at most one by the isometry between kernels and Hilbert–Schmidt operators, also for the joint map with all components. The maximum principle for scalar pairings gives the interior bound. This also proves independence and uniform extension, first for finite component lists. Compactness of the range of a continuous Hilbert-valued symbol gives uniform finite-dimensional approximation for each symbol. A componentwise right factor \(A_F\) changes the source of the kernel to \(W^m\). Use \(A_q^{\oplus m}\) on this side for the corresponding action \(\Phi_g^{[m]}\). Its bound is unchanged and
\[
                (\Phi_g Y)A_F=\Phi_g^{[m]}(Y A_F) .
\]
The first identity of (JM1) follows from R563 §2, which gives \(J_\zeta T_f J_\zeta^*=K_f^\zeta+o_{L^2(S_2)}(1)\). The other two follow by multiplying the strictly analytic approximants of (TK1) by these analytic contractions. This argument bounds errors in a growing list of outputs without summing their individual upper estimates.

## 3. Joint Poisson comparison

For \(f=1,\ T_1=XX^*\) exactly, and the first formula of (JM1) is exact. For clarity take scalar polynomial \(g\) and let \((e_l)\) be an orthonormal basis of \(W\). Define the analytic row in \(z,v\)
\[
            a_l(z,v)= e_l^* A_{g(\cdot,\cdot,v)}(z)X(z).
\]
Its pointwise Euclidean norm is at most one. At each boundary point, the rows \(e_l^* T_{1,g}\) are precisely \(X^* A_{a_l}\), by the separated formula. At \(b\) the corresponding rows of \(\Phi_g(b)(X(b)X(b)^*)\) are \(X(b)^*A_{a_l}(b)\). Here scalar factors in \(z\) alone act as scalar multiples of the identity in the Wold calculus. Apply the row discrepancy of R563 §3 to an arbitrary finite sublist of \(a_l\). The norm of the resulting scalar-output row difference is the square root of the sum of squared norms of these component rows, hence gives the required Hilbert–Schmidt estimate. For analytic scalar coefficients in \(z\) having only Hardy boundary values, insert their common radial dilates in \(a_l\), leaving the variable \(v\) alone. These rows are still contractive. For polynomials in \(v\) bounded convergence on the finite coefficient lists justifies the boundary limit. With vector-valued \(g\), use both indices \(l,i\) in this test, since
\[
        \sum_i \|A_{g_i(\cdot,\cdot,v)}(z)X(z)\|^2\le1 .
\]
Taking all finite sublists and passing by uniform approximation proves (JM3).

For a rational rectangle \(I\times J\), replace \(T_{f,g}\) by \(T_{1,g'}\), \(g'=g\alpha_I(z,w)\alpha_J(z,v)\) of R563 §2. Boundedness and the physical second norm estimates on the two indicators give an \(o(1)\) error in second norm. Doob's inequality controls the maximal error of its Poisson extension. Apply (JM3) to \(g'\) and to \(\alpha_I\alpha_J\), with rescaling. The identity
\(\Phi_{g'}=\Phi_g\Phi_{\alpha_I\alpha_J}\)
follows first on polynomials by commutation, then by continuity. This proves (JM2) for these rectangles. For general \(f\), use linearity and the uniform bound \(\|T_{f,g}(\zeta)\|_2\le\|f\|_{L^2}\) by conditional uniformity. The same bounds give compact uniformity.

## 4. Scope

No inverse on the early output can remove \(A_F\) on the late input in (JM1) just by commutation. In particular, a joint analytic coefficient solving on the earlier mark of an ordered pair is consistent with these conclusions. A next test is to reconstruct a whole matrix of losing-edge inverses from a common bounded column and to keep operator norm control at every fixed finite grid.
