# R467. Finite angular duality and a scalar recurrence

28 December 2026. Endpoint. Working proof. We compare two uniform **operator** estimates for the rotating-line laws of [R465](2026-12-28-r465-large-angular-degrees-in-the-quotient-on-rotating-lines.md). They are stronger than an estimate for one right hand side. We do not assert that restriction to these laws suffices for the bidisk theorem.

## 1. Equivalence

Keep the spaces \(\mathcal K_\beta,X_\beta\) of R465 for arbitrary circle probabilities \(\beta\) and put \(\mathcal Y_\beta=\mathcal K_\beta\ominus X_\beta\). Take \(F=(F_1,\ldots,F_m)\) in the bidisk algebra with \(\delta\le |F|\le1\) throughout the closed bidisk. For **each fixed** \(F\) and every \(c\ge0\) the following statements are equivalent, with the very same constant.
\[
 \begin{array}{ll}
 {\rm (i)}&\displaystyle
   \sum_j\|P_{\mathcal Y_\beta}(F_j y)\|^2\ge c^2\|y\|^2
                 \quad(\beta\ {\rm arbitrary},\ y\in\mathcal Y_\beta),\\[2mm]
 {\rm (ii)}&\displaystyle
   \sum_j\| (M_{F_j}|X_\beta)^*x\|^2\ge c^2\|x\|^2
                 \quad(\beta\ {\rm arbitrary},\ x\in X_\beta).
 \end{array}                                                     \tag{FAD1}
\]
Either can be tested on finite angular laws alone. In (ii), \(c>0\) is equivalent to solvability \(FG=f\) in \(X_\beta^m\) with \(\|G\|\le c^{-1}\|f\|\) for **every** \(f\in X_\beta\). This follows by using \(M_F^*(M_F M_F^*)^{-1}\) in one direction and duality in the other.

Take distinct nodes \(t_i\), positive masses \(b_i\) with sum one, \(1\le i\le q,\ q\ge2\). Put
\[
 P(t)=\prod_i(t-t_i),\quad
  c_i=(b_i\overline{P'(t_i)})^{-1},\quad
  Z=\sum_i b_i|c_i|^2,\qquad b_i^\circ=b_i|c_i|^2/Z .
\]
The probability \(\beta^\circ\) with these masses has the same nodes and the operation is an involution. For
\(\mathcal T_\lambda(L)=\bigoplus_{k=0}^L\zeta^k\mathcal P_k\subset X_\lambda\)
there is an antiunitary
\[
  J:\mathcal T_{\beta^\circ}(q-2)\longrightarrow\mathcal Y_\beta,
  \qquad (Jx)_n(t_i)=c_i\,\overline{x_{q-2-n}(t_i)}/\sqrt Z
              \quad(0\le n\le q-2),                            \tag{FAD2}
\]
zero in higher degrees. Indeed \(\sum_i t_i^l/P'(t_i)=0\) for \(0\le l\le q-2\) by the leading coefficient of Lagrange interpolation. This gives orthogonality to \(\mathcal P_n\), dimensions agree, and the norm is exact. For each symbol \(f\in A\),
\[
       P_{\mathcal Y_\beta} M_f J x
                    = J (M_f|X_{\beta^\circ})^* x .             \tag{FAD3}
\]
For a monomial \(z^a w^b\) the left hand side takes degree \(n-a-b\) to \(n\), multiplying the input by \(t^b\) before projection. Under (FAD2) this takes degree \(k+a+b\) to \(k=q-2-n\), multiplying by \(t^{-b}\) before projection onto \(\mathcal P_k\). Outside the range both formulas give zero. This proves the identity and linear combinations give the conjugation of scalar coefficients in the adjoint. Use uniform approximation for \(f\). The truncation on the right is invariant for the adjoint.

In this correspondence the distance index of [R466 (ADI1)](2026-12-28-r466-angular-distance-from-the-analytic-interval-and-total-degree.md) has a second interpretation. With \(k=q-2-n\), the preimage of \(\mathcal L_{n,d}^\perp\) under the degree map is \(t^d\mathcal P_{k-2d}\), taking negative subscripts to give zero. Orthogonality follows from the same interpolation formula, and dimensions agree. Thus \(E_{n,d}\) corresponds to the difference between the ranges of \((zw)^{d-1}\) and \((zw)^d\) at degree \(k\).

## 2. The two passages to finite laws

Given a probability \(\beta\) one can match any finite list of its trigonometric moments exactly by a finite probability, by finite-dimensional convexity applied to the continuous moment curve. If the support has at least \(q_0\) points, including moments up to order \(q_0-1\) forces at least \(q_0\) nodes by positivity of the Gram matrix of \(1,\ldots,t^{q_0-1}\).

For (ii) it suffices to test vectors of degrees \(\le L\). In those degrees the spaces and all monomial maps between them depend only on moments up to \(L\), since the degrees at each output are at most \(L\). Only Taylor coefficients up to \(L\) enter the adjoint. For infinite support choose a matching law with at least \(L+2\) points. For finite support a law with too few nodes can first be mixed with a small positive amount of Haar. To justify passage back even for singular Gram matrices, for a fixed polynomial \(x\) of degrees up to \(L\) write the norm on the right of the adjoint duality as the functional norm
\[
 \sup_{\|g\|_{\lambda}\le1,\ g\in\mathcal T_\lambda(L)^m}
                   |\langle Fg,x\rangle_{\lambda}|.
\]
For \(\lambda=(1-\epsilon)\beta+\epsilon m_{\mathbb T}\) this is at most
\(\sqrt{1-\epsilon}\|(M_F|X_\beta^m)^*x\|_\beta+
 \sqrt\epsilon\|x\|_{m_{\mathbb T}}\)
by testing the two summands. The notation here denotes the row adjoint. Also \(\|x\|_\lambda\to\|x\|_\beta\). Thus even the estimates just on truncations up to number of nodes minus two suffice. By (FAD3) this proves (i) implies (ii) starting from (i) for finite laws.

Conversely (ii) gives (i) on all finite laws by (FAD3), including the trivial one-point case. For arbitrary \(\beta\), approximate \(y\in\mathcal Y_\beta\) by finite sums of Laurent polynomials in \(t\) times nonnegative powers of \(\zeta\), projected off \(X_\beta\). These are still of that same form. For such a vector and polynomial symbols, take enough matched moments to reproduce all its norms, orthogonality and the projection norms for all the products. This is possible because the projections in each of finitely many degrees are distances to a fixed finite list of monomials, determined by their joint Gram matrices even with dependencies. For general \(F\), first choose polynomial symbols uniformly within \(\eta\) in row norm. Use (i) for the original \(F\) on the finite law and lose at most \(2\eta\|y\|\) in returning to \(\beta\) in the norm inequality. Let \(\eta\downarrow0\) and use density. No gap assumption on the approximating polynomials is needed.

## 3. Scalar parameters

Here is an independent description of the truncated tests in (ii). Use a law with at least \(L+1\) support points and write \(p_j\) for the orthonormal polynomial of degree \(j\le L\) with positive leading coefficient. Put \(p_j^*(t)=t^j\overline{p_j(t)}\) on the circle. This star on polynomials is reversal. In the two-dimensional space \(\mathcal C_j=\mathcal P_j\ominus t\mathcal P_{j-2}\) the two pairs
\((p_{j-1}^*,p_j)\) and \((p_j^*,t p_{j-1})\)
are orthonormal bases for \(j\ge1\). Use the inner product linear in its first slot. With \(\alpha_j=\langle t p_{j-1},p_{j-1}^*\rangle,\ \rho_j=\sqrt{1-|\alpha_j|^2}\) we have \(\rho_j>0\) and
\[
 t p_{j-1}=\alpha_j p_{j-1}^*+\rho_j p_j,\qquad
 p_j^*=\rho_j p_{j-1}^*-\overline{\alpha_j}p_j .                \tag{FAD4}
\]
Indeed the leading coefficient fixes the positive sign, and reversal of the first equation gives the second. Take \(\mathcal C_0=\mathbb C\). Each \(\mathcal P_n\) decomposes orthogonally as \(\bigoplus_{0\le d\le n/2}t^d\mathcal C_{n-2d}\). Dropping \(\zeta^n\) in this notation, the two forward maps from \(j=n-2d\ge1\) send
\[
\begin{array}{lll}
 z:& t^d p_j^*\longmapsto t^d p_j^*\ \text{in }t^d\mathcal C_{j+1},
      &t^{d+1}p_{j-1}\longmapsto t^{d+1}p_{j-1}\
                           \text{in }t^{d+1}\mathcal C_{j-1},\\
 w:& t^d p_j\longmapsto t^{d+1}p_j\ \text{in }t^d\mathcal C_{j+1},
      &t^d p_{j-1}^*\longmapsto t^{d+1}p_{j-1}^*\
                           \text{in }t^{d+1}\mathcal C_{j-1}.
\end{array}                                                     \tag{FAD5}
\]
At \(j=0\) use the first arrow of each line for \(p_0=p_0^*=1\). At top degree \(L\) truncate forward maps to zero. These rules follow by multiplication, giving a second check of the two adjacent possibilities for a monomial step. Both actions use the **same** parameters.

Every list \(\alpha_1,\ldots,\alpha_L\) in the open unit disk occurs. Start with zeroth moment one. Given moments through \(j-1\) and a positive definite Gram matrix, \(\langle t p_{j-1},p_{j-1}^*\rangle\) is affine in the new moment \(\int t^j\) with positive nonzero coefficient (square of the preceding leading coefficient). Set it to \(\alpha_j\) and take the conjugate negative moment. The new Hermitian form is positive definite because \(t p_{j-1}\) has norm one by the old moments, is orthogonal to \(t\mathcal P_{j-2}\), and has overlap of modulus less than one with the remaining unit vector \(p_{j-1}^*\) of \(\mathcal P_{j-1}\). At the end extend the isometry \(p\mapsto tp\) from \(\mathcal P_{L-1}\) into \(\mathcal P_L\) to a unitary there, and take its spectral measure at 1. This realizes all prescribed moments by the first \(L\) powers. In particular independence of length and all these scalar parameters would be required for a uniform bound.

The finite reversal gives no such bound on its own. The next test is whether (FAD4) permits nonzero parameters at very widely spaced degrees without a cost for every passage between them.
