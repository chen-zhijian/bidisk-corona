# R329. Sharp norm localization on a product of two selected regions

27 December 2026, endpoint. Conditional working proof. Under \(s=S_z(m,\delta)\le1\), after localization along the two axes, a general bounded moving bidisk row acts by adjoints on the localized singular vectors with norm at most its supremum on the **intersection** of the two restrictions. The coefficient is one. The first restriction is transferred to a new Hilbert test before applying the second. The argument needs no estimate on the size of an analytic inverse of the row being tested.

## 1. Statement

Use [R326 (WP1)–(WP6)](2026-12-27-r326-physical-partitions-for-arbitrary-singular-vectors.md) with the same parent \(F\in A^{1\times m}\), \(A=A(\mathbb D^2)\), closed-bidisk bounds \(\delta\le |F|\le1\), regular probability \(\mu\), and \(x\in\mathcal H=\overline A^{L^2(\mu)}\), \(\|x\|\le1,\ \|M_F^*x\|\to0\). In each coordinate choose at most \(d\) scalar weights \(\chi_i\) from possibly different R326 partitions with common controls. Write \(B_i\) for their algebra lifts in (WP3), using the corresponding coordinate. Assume
\[
             \|M_{1-B_i}^*x\|=o(1)\quad\text{for each choice}.     \tag{SL1}
\]
For \(p=z,w\) put
\[
        \Theta_p(t)=\prod_{i:\,p_i=p}\chi_i(t),\qquad
        K_p=\{t\in\overline{\mathbb D}:\Theta_p(t)\ge1/2\}.
\]
An empty list has product one. Use collar values on the boundary. For a moving row \(g\in A^{1\times l}\) with \(\|g\|_\infty\le1\), of **arbitrary finite length**,
\[
       \boxed{\qquad \|M_g^*x\|\ \le\
          \left(\sup_{K_z\times K_w}|g|\right)\|x\|+o(1).
                    \qquad}                                     \tag{SL2}
\]
An empty supremum of nonnegative quantities is zero. The little-oh is uniform on the indicated sequences with fixed \(m,\delta,d\) and partition bounds. The same assertion holds after taking a direct sum of singular inputs, by using the scalar assertion on normalized components with small relative errors. This applies also with different choices of the data on different components. In this convention the bound on the right in the direct sum uses the sum of squared bounds under a square root.

The earlier [R009 (I1)–(I6)](2026-12-26-adaptive-localization.md) concerns splitting along observed disk values and successive operator products. Here \(g\) can have arbitrary joint dependence and there need not be a formula for it in terms of the observations. The result gives an **upper** bound. Applying it to \(g=F\) is consistent with \(M_F^*x=o(1)\) and \(|F|\ge\delta\).

## 2. Shift facts and a second type of test

We use [R002 (P7)](2026-12-26-physical-projections.md) and the derivative lift (WP3) on the original tests, and later for the following space with variable \(w\). Given a compact \(K\subset\overline{\mathbb D}\), put \(\mathcal C\) equal to the uniform closure of polynomials on \(K\times\mathbb T\). The same norm is the supremum over \(K\times\overline{\mathbb D}\). For a probability \(\nu\) comparable, for the individual test, to \(\kappa\times dm\) with \(\kappa\) a probability on \(K\), let \(\mathcal H'=\overline{\mathcal C}^{L^2(\nu)}\). Multiplication by \(w\) is a pure isometry by the product norm comparison and the nonnegative frequencies. The restrictions of global functions in \(A\) belong to \(\mathcal C\). Scalar and matrix multipliers have operator norm bounded by their supremum norm, using the operator norm for matrices.

In either model let \(t\) denote the shift variable and identify vectors with their \(H^2(W)\) functions. Let \(X\) have any finite auxiliary Hilbert factor \(E\) and be singular for the original \(F\) acting componentwise. For any contracting matrix multiplier \(G\) into this factor, with analytic shift symbol \(A_G\), one has
\[
 \|X(b)^* A_G(b)-\mathbb E_b[X^* A_G]\|
      \le C\big(\eta^{1/3}u_b(X)+K_\eta u_b(h)\big)=:\Delta(b),   \tag{SL3}
\]
where \(\mathbb E_b\) uses harmonic measure on the shift circle, \(u_b(f)=(\mathbb E_b\|f\|^{3/2})^{2/3}\), \(h=M_F^*x\) in shift notation, and \(\eta\downarrow0\) slowly. Indeed the R002 (P2) identities restrict to the second space, with the residual divisible by \(w-b\). For the proof of (P7) take the filter \(Q=FJ,\ Q=1\) on the slice, bounded within \(\eta\) of \([0,1]\) as in R326, \(\|J\|\le K_\eta\). For a constant vector \(v\) of the input space, \(\mathbb E_b\|(I-A_Q)v\|^2\le C\eta\|v\|^2\), by the fiber or the multiplication inequality of R326 §3. The fiber argument uses only the shift and the physical multiplication model, so applies to \(\mathcal H'\) too. Thus one may insert \(A_Q\) to the right of \(A_G\) in the Poisson mean at cost \(C\eta^{1/3}u_b(X)\), by Hölder and the uniform operator bound. Commute it to the left. There \(X^* A_Q=L_F A_J+h^* A_J\), with \(L_F=X^* A_F-h^*\) analytic, using the natural ampliations. Take the analytic mean and apply the same estimate with identity in place of \(G\). This proves (SL3) without dependence on either matrix dimension.

If \(R\) is a uniformly bounded multiplier into \(E\) with \(\|M_R^*x\|=o(1)\), then
\[
       X(b)^* A_R(b)=L_R(b)+D_R(b),\quad
       \|D_R(b)\|\le C_R\Delta(b)+u_b(M_R^*x) ,                 \tag{SL4}
\]
where \(L_R\) is the positive-frequency part of \(X^*A_R\). We use this both for \(F\) with identities on \(E\), and for the repeated scalar multipliers \(1-B_i\). All auxiliary norms here are Hilbert norms.

The constant \(X(0)\) is \(o(1)\) by applying the adjoint of \(Q\) at center zero, since it gives \(X(0)\) at degree zero up to the effect of the other coefficients. More explicitly, \(A_Q(0)=I\), \(\|(A_Q-I)v\|_{H^2}\le C\sqrt\eta\|v\|\) for constant \(v\), and \(\|M_Q^*x\|\le K_\eta\|h\|\). This proves the assertion by testing against constant \(v\).

For the second model (WP3) continues to hold for the **same restricted lifts** constructed in the \(w\) variable on the entire bidisk. Indeed the identity for the symbols in R326 §2 follows there by the same Cauchy potential and cancellation, now restricting the algebra-valued coefficients to \(K\times\mathbb T\). Formula (SL3) gives the same maximal bound by the scalar Hardy–Littlewood maximal inequalities, and (SL4) handles \(R=F\). The Green calculation (WP5) uses only these bounds, \(X(0)=o(1)\) and the derivative estimates of the cutoffs. In particular no two-variable dilation or measure regularity in \(z\) is used here. The consequence we need of (SL1), for either shift when applicable, is
\[
     \int \ell\, |1-\Theta_p|^2\|X'\|^2dA_0=o(1),               \tag{SL5}
\]
by (WP3), Green for the differences and the fixed bound on the number of factors. For this use of (WP3) the norm identity (WP6) is unnecessary.

## 3. Retaining only intervals inside the selected region

Use one shift and write \(\Theta=\Theta_p\). Take a unit ball input \(y\) to a matrix multiplier \(G\), with Wold representative \(Y\). We use \(x^*G y\) as notation for the Hilbert pairing, conjugate linear on the left. Let \(Z_s\) be Brownian motion from zero, first stopped on radius \(r<1\) at \(T_r\). Take successive stops \(S_j\), starting at zero, when \(\Theta(Z_s)\) has changed from its last stopped value by \(1/8\), ending with \(S_N=T_r\). Write \(b_j=Z_{S_j}\), \(\Delta_j X=X(b_{j+1})-X(b_j)\), and similarly for other functions. Retain the intervals indexed by
\[
                       \mathcal I=\{j<N:\Theta(b_j)\ge3/4\}.
\]
All these decisions are made at their left endpoints. Throughout a retained interval \(\Theta\ge5/8\). On any omitted interval \(\Theta\le7/8\). The expected number of remaining stops from any stopping time is uniformly bounded. This is the argument of R326 §4 for the Laplacian of the squared change of \(\Theta\), since the derivative supports are covered by the union of at most \(d\) packed families and the first and second derivative bounds persist by the product rule.

Accordingly (WP9) holds, with the terminal radius included at the cost of one additional evaluation by conditional Jensen. In particular
\[
 \mathbb E\sum_{j\le N}
   \big(\Delta(b_j)^2+\|D_R(b_j)\|^2\big)=o(1),\qquad
 \mathbb E\sum_{j<N,\ j\notin\mathcal I}\|\Delta_j X\|^2=o(1).   \tag{SL6}
\]
For the second bound use the stochastic isometry on omitted intervals, then (SL5) and the occupation formula up to exit. These estimates are uniform in the radius. The sums of expected squared increments of \(X,Y\) are bounded by their squared Hardy norms, and \(\mathbb E\sum_{j<N}\|Y(b_j)\|^2\le C\|y\|^2\).

For each test, after \(x,y,G\) are given, take \(r<1\) sufficiently close to one that
\[
 x^*G y=\mathbb E X(b_N)^* A_G(b_N)Y(b_N)+o(1)
\]
by radial second-norm convergence of \(X\) and \(A_GY\). We assume a uniform norm bound on \(G\). Expand this last martingale pairing into its initial term and expected products of corresponding increments. The initial term is negligible by \(X(0)=o(1)\). Discard the omitted intervals using (SL6) and the total increment bound of the martingale \(A_GY\). On the retained intervals replace \(\Delta_j(A_GY)\) by \(A_G(b_{j+1})\Delta_jY\). Indeed the discarded contribution conditionally at \(S_j\) is
\[
 \mathbb E\big[(\Delta_j X)^* \Delta_j A_G\mid\mathcal F_{S_j}\big]Y(b_j)
  =\big(\mathbb E[X(b_{j+1})^* A_G(b_{j+1})\mid\mathcal F_{S_j}]
                -X(b_j)^* A_G(b_j)\big)Y(b_j).
\]
Replace both products \(X^* A_G\) by their harmonic comparisons (SL3). They cancel by optional sampling, and the errors sum to \(o(1)\) by (SL6) and Cauchy–Schwarz. Consequently
\[
        x^*G y=\mathbb E\sum_{j\in\mathcal I}
             (\Delta_j X)^* A_G(b_{j+1})\,\Delta_j Y+o(1).       \tag{SL7}
\]
Everything here stays inside the disk at the individual radius. No assertion of uniform radial convergence is used.

In particular in the second model take \(G\) with entries restricted global functions. Then \(\|A_G(b)\|\le\sup_{z\in K}\|G(z,b)\|\). Verify this first on polynomials by evaluation of the \(w\)-shift and the contractive action of the \(z\)-algebra on \(K\), then by uniform approximation. At each individual \(b\), evaluation of a multiplier depending only on \(z\) gives a contractive homomorphism for that supremum norm since its multiplication operator has that norm bound. Thus (SL7) costs at most the supremum over \(K\times K_w\) times \(\|x\|\|y\|\), plus \(o(1)\), by Cauchy–Schwarz and the two martingale increment bounds.

## 4. Transferring the first restriction at norm one

Normalize \(\|x\|=1\) along any subsequence where its norm stays bounded below, and take \(y\in\mathcal H^l\) a unit vector realizing \(\|M_g^*x\|\) in the pairing with \(g\). The zero-norm cases are immediate. Use (SL7) with \(G=g\), first shift \(z\), and \(K=K_z\). If \(K\) is empty there is nothing further to prove. For \(a\in\mathcal C^{1\times l}\) put
\[
 \Lambda(a)=\mathbb E\sum_{j\in\mathcal I}(\Delta_j X)^*
     \mathcal A_a(b_{j+1})\,\Delta_j Y,\qquad
 \mathcal A_a(b)=a\big(b,A_w(b)\big)\quad (b\in K\cap\mathbb D), \tag{SL8}
\]
where \(A_w\) is the original first-shift symbol of \(w\). For each fixed \(b\) evaluate the one-variable disk algebra entries at this contraction. The row norm is at most \(\sup_{w\in\mathbb T}|a(b,w)|\), by applying the original shift symbol map to the fixed \(w\)-row \(a(b,\cdot)\), or by polynomial approximation. These operators are analytic in the interior of \(K\) in the disk, by uniform convergence from polynomials. The same convention holds for matrix inputs. The functional has norm at most one, by Cauchy–Schwarz in (SL8). It agrees on the given \(g\) with \(x^*g y\) up to \(o(1)\). The symbol agreement for restrictions of global functions follows by polynomials.

Let \(R\) be the single concatenated row \(F\) together with all \(1-B_i\) for the **second** direction. It is uniformly bounded and its adjoint applied to \(x\) is small. Crucially,
\[
 \sup_{\substack{D\text{ a matching matrix over }\mathcal C\\
                          \|D\|_\infty\le1}}
                      |\Lambda(RD)|=o(1).                       \tag{SL9}
\]
Here \(D\) has \(l\) columns. In (SL8) the factor on the left is
\[
    (\Delta_j X)^* A_R(b_{j+1})=
        L_R(b_{j+1})-X(b_j)^* A_R(b_{j+1})+D_R(b_{j+1}).
\]
Discard the last term by (SL6) and the bound on the increments of \(Y\). The other two terms are values of an analytic row in the moving variable \(b\) after fixing the left history. Multiply by \(\mathcal A_D(b)(Y(b)-Y(b_j))\). This scalar analytic function has value zero at the start of the interval. Its conditional expectation at the end is zero by optional sampling. Indeed on this interval the path stays in the compact part \(\Theta\ge5/8,\ |b|\le r\) inside the open region \(\Theta>1/2\), and one can first stop on a slightly larger relatively compact open region. The radius and all individual bounds are fixed at this step. Absolute summability before the cancellation follows by (WP9) for \(X,L_R\) and the squared increment bound for \(Y\). This proves (SL9). Only using (SL7) on global products would not give (SL9) with the **restricted** norm.

## 5. A Hilbert test on the restricted space

By Hahn–Banach and scalar measure representation, with the finite Euclidean dual norm, represent \(\Lambda\) by a vector measure \(\lambda\) of variation at most one on \(K\times\mathbb T\). Independently represent \(D\mapsto\Lambda(RD)\) on the matrix space with the supremum of the Hilbert–Schmidt norm by a matrix measure \(\rho\) of variation \(o(1)\). This follows from (SL9), since the operator norm is at most the Hilbert–Schmidt norm. We take both representations bilinear, with transposes as necessary. The dimensions may vary because the dual of a finite-dimensional Hilbert ball is isometric. Only the first space and this one matrix amplification are required.

Convolve \(\lambda\) in the \(w\) coordinate with a bounded nonnegative probability density supported in a sufficiently small arc about 1. Call the result \(\lambda'\). Take the arc small enough that \(g,R\) change by \(o(1)\) uniformly under these rotations, using the Euclidean row norms and individual continuity. Then
\[
       \int g\,d\lambda'=\Lambda(g)+o(1),\qquad
       \int RD\,d\lambda'=\int D\,d\rho'\quad(D\text{ over }\mathcal C),
                   \qquad \|\rho'\|_{\rm TV}=o(1).              \tag{SL10}
\]
Indeed convolve \(\rho\) by the same rotations, and add the rotated products of the differences of \(R\) with \(\lambda\). Their matrix densities are outer products and have Hilbert–Schmidt norm bounded by the Euclidean product. Rotated \(D\)'s are in the same space. Both resulting measures are dominated, for the individual test, by a finite constant times \(\kappa\times dm\), where one can take \(\kappa\) to be the normalized sum of the first marginals of \(|\lambda|,|\rho|\) and a point mass on \(K\). There is no common bound on the convolution densities.

Use a probability \(\nu\) dominating both \(|\lambda'|\) and \(|\rho'|\) up to a factor \(1+o(1)\), comparable for this individual test to \(\kappa\times dm\). For instance add the two variations and a vanishing positive multiple of that product, pad to mass one with the product if needed, then normalize. In \((\mathcal H')^l\) put
\[
      x'=P_{(\mathcal H')^l}\overline{d\lambda'/d\nu}.
\]
Then \(\|x'\|\le1+o(1)\). By (SL10), \(\|M_R^*x'\|=o(1)\) componentwise in **total squared norm**. Indeed the squared integral of the matrix density of \(\rho'\) is bounded by \((1+o(1))\|\rho'\|_{\rm TV}\), and testing on matrices \(D\) gives the adjoint identity by density. Thus (SL1) in the second direction and (WP1) hold on the restricted space. Apply the last conclusion of §3 there to the **column** \(g^t\) and the constant input 1. It gives
\[
 \|M_g^*x\|=|\Lambda(g)|+o(1)
       = |(x')^*g^t1|+o(1)
       \le\sup_{K_z\times K_w}|g|+o(1).
\]
Restoring the initial normalization proves (SL2).

## 6. Checks and limits

The terminal column orientation matters for unbounded \(l\). Passing from a row to a column preserves its norm, and (SL3) handles the entire amplified output. A general operator-valued matrix functional on a supremum norm ball would have trace-class dual norm. Treating its entries as one Hilbert column in this final step would cost the Hilbert–Schmidt norm of the symbol. No assertion of that kind is made here.

An empty selected intersection forces \(\|x\|=o(1)\) by applying (SL2) to 1. For \(g\) close to a row constant on the selected product, apply (SL2) to the difference. This gives a route to physical approximation for moving vector rows controlled by adaptive partitions, regardless of the degree of intermediate formulas. The estimate is one-sided in norm. The unresolved step toward equality is to force a useful approximation or a lower adjoint bound for the actual parent on such sets. Neither the global uniform inverse nor the unrestricted quadratic approximation is established.
