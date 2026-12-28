# The cost on analytic subdomains

26 December 2026, endpoint track. Assume \(S_z\le1\) at fixed length and gap, and a sequence with full inverse cost \(K(F)\to\infty\). These are conditional results about the **relative size** of an inverse cost. Take the near-norming regular probabilities \(\sigma\) of (H1) in [Hankel cuts](2026-12-26-hankel-cuts.md). They need not have a Haar marginal. Use [Local reflection](2026-12-26-local-reflection.md), especially (LR1)–(LR7), in one of the coordinates, say \(z\). The same assertions hold with \(z,w\) interchanged.

Here \(K(F)\) is the infimum of the supremum norm of columns solving \(Fu=1\) in the bidisk algebra. On the full bidisk the bounded holomorphic cost is the same for these rows, by dilation followed by division by the scalar pairing with \(F\), which tends uniformly to 1. Set \(\lambda=1/K(F)\), and use \(Fg=\lambda,\ \|g\|_\infty\le1+o(1)\) as there.

## 1. The statement

Use the Wold model of \(\mathcal H_\sigma\) in which 1 is represented by \(X\). For a disk algebra map \(\phi\) taking the closed disk into the open disk, put
\[
   a=\phi(0),\qquad
   D_X(\phi)=\int\|X(\phi(\xi))-X(a)\|^2dm(\xi),\quad
   F_\phi(s,w)=F(\phi(s),w).
\]
Take **any finite list** of such maps, of arbitrary cardinality, with weights \(t_i\ge0\) satisfying \(\sum_i t_i P_{a_i}\le C\) on the circle for some fixed \(C\). Then
\[
 \boxed{\quad
   \sum_i t_i D_X(\phi_i)
         \left(1-C_0\frac{K(F_{\phi_i})}{K(F)}\right)_+=o(1).
        \quad}                                                  \tag{AC1}
\]
Here \(C_0=C_0(m,\delta)\ge1\), and the subscript denotes positive part. The error is uniform in this class. For an individual map fixing zero, an increase of the mean squared norm bounded away from zero forces **a fixed fraction of the cost** on the pullback. All new rows retain the parent bidisk gap. A sharp version for a relative norm on pairs is given separately. The total weighted increase in (AC1) is at most \(C\) by subordination.

## 2. Two physical wandering functions

Write \(d\sigma_b=P_b(z)d\sigma\). This may have mass different from one. In the Wold space with multiplicity \(E\) let \(V_b\) be the physical wandering function corresponding to the constant vector \(X(b)\). In the invariant kernel \(\ker M_F\subset\mathcal H_\sigma^m\), use its Wold representation with multiplicity \(E'\) and inclusion \(B\) as in (LR1). Thus \(B(\eta)\) is isometric almost everywhere. Write
\[
                Y(b)=\bar b\,\overline{Z(b)}\in E'
\]
where \(Z\) is as in (LR2). This \(Y\) is anti-analytic. We have changed the letter for the reflected function, and do not use the symbol \(Y\) of (LR1) here. Let \(U_b\) be the **physical vector-valued wandering function in the kernel** corresponding to the constant \(Y(b)\). Its Wold function in the ambient space is \(B(\cdot)Y(b)\). In particular, for every \(b,c\) in the disk,
\[
 \int |V_c-V_b|^2 d\sigma_c=\|X(c)-X(b)\|^2,\quad
 \int |U_c-U_b|^2 d\sigma_c=\|Y(c)-Y(b)\|^2.                     \tag{AC2}
\]
These are the wandering identities, without a density normalization.

For **every positive measure** \(\omega\) on the open disk with \(\int P_b\,d\omega(b)\le C\), we have
\[
 \int \left(\int|g V_b-U_b|^2d\sigma_b+
         \big|\,\|X(b)\|^2-\|Y(b)\|^2\,\big|\right)d\omega(b)=o(1).
                                                                    \tag{AC3}
\]
To verify the maximal function use here, any function with \(L^2\) nontangential maximal function \(f^*\) has squared integral against \(\omega\) at most \(C'\|f^*\|_2^2\). Indeed on an arc at \(b\) of length comparable to \(1-|b|\), its value at \(b\) is dominated by \(f^*\), and that arc has Poisson mass bounded below. Apply this also to \(X,Z\) by the Hardy maximal theorem. Thus (LR6)–(LR7) imply the second assertion of (AC3), and
\[
 \int\|C^{[b]}(b)X(b)-Y(b)\|^2d\omega(b)=o(1).                    \tag{AC4}
\]
For the latter, conjugating (LR6) and multiplying by \(\bar b\) introduces \(|b|^2\) before \(C^{[b]}(b)X(b)\). The extra term tends to zero in this integral by (P3) on compact subsets and the uniform squared integral of \(X\) outside them.

For the physical assertion use \(Q_b=F H_b\) as in (P2) with the slow budget of (LR6). Write \(k_b=g Q_b-\lambda H_b\), a genuine analytic kernel column. In the kernel model its multiplier is \(C^{[b]}\), of norm at most \(1+o(1)\), by (LR3). The function \(k_b V_b\) corresponds to \(C^{[b]}(\cdot)X(b)\). The Poisson mean squared distance to its value at \(b\) is at most
\[
    (1+o(1))\|X(b)\|^2-\|C^{[b]}(b)X(b)\|^2.
\]
Its integral is \(o(1)\) by (AC4) and the second assertion of (AC3). Finally
\(\|(1-Q_b)V_b\|_{L^2(\sigma_b)}\le(2\varepsilon)^{1/2}\|X(b)\|\) by (P2) and the wandering pairing, and \(\lambda\sup_b\|H_b\|_\infty=o(1)\). This proves (AC3). Measurable choices as in (P2) suffice. All estimates also hold by applying the pointwise majorants before integrating.

## 3. Comparing the lifts at two centers

Choose one-variable inverses \(H_b^\circ(w)\) of \(F(b,w)\), of uniformly bounded disk algebra norm, Borel in \(b\) by local perturbation. At a center \(b\), with \(S(b)=A_w(b)\), define the frozen lift \(C_*(b)\) by
\[
 B(b) C_*(b)=A_g(b)-\lambda H_b^\circ(S(b)).
\]
Here \(A_g\) is the column evaluated in the original action. This is possible since the right side has range in \(\ker A_F(b)=\operatorname{ran} B(b)\), with \(\|B(b)^{-1}|_{\operatorname{ran}B(b)}\|\le C_0\) as proved in §4 of [Local reflection](2026-12-26-local-reflection.md). Alternatively factor the second Koszul multiplier through \(B\), then lift a kernel vector by wedging with the frozen inverse and use injectivity. There is an analytic left inverse to \(B\) for each test, possibly of large norm. In particular
\[
             \|C_* (b)-C^{[b]}(b)\|=o(1),\qquad
             \|C_* (b)\|\le1+o(1)                               \tag{AC6}
\]
uniformly, since \(A_{Q_b}(b)=I\) and \(\lambda\sup_b\|H_b\|_\infty=o(1)\).

For the family in (AC1) we integrate with measure \(\sum t_i dm(\xi)\) on the disjoint circles, always using \(a=a_i,\ c=\phi_i(\xi)\). Write \(\Delta X=X(c)-X(a)\), \(\Delta Y=Y(c)-Y(a)\) and denote this integral by \(\mathbb E\), without normalizing. The laws of \(a\) and \(c\) both satisfy the hypothesis on \(\omega\) by the harmonic mean value property. We claim
\[
        \mathbb E\|C_*(c)\Delta X-\Delta Y\|^2=o(1),\qquad
                  \mathbb E\|\Delta X\|^2-\mathbb E\|\Delta Y\|^2=o(1).
                                                                    \tag{AC7}
\]
The second follows from (AC3) by subtracting squared terms at the two centers and using analyticity or anti-analyticity. For the first, (AC4), (AC6) suffice for the terms with argument \(c\). With \(a\) fixed, the analytic function \(C^{[a]}(\cdot)X(a)\) has norm at most \((1+o(1))\|X(a)\|\). Its squared oscillation from the value at \(a\) has integral \(o(1)\) over the family, by (AC4) and the second assertion of (AC3) at \(a\). Thus \(C^{[a]}(c)X(a)\) is within \(o(1)\) in squared mean of \(Y(a)\). By the two defining identities for the lifts,
\[
        \|C^{[a]}(c)-C_*(c)A_{Q_a}(c)\|=o(1)
\]
uniformly, using the same bounded inverse on the range of \(B(c)\). Finally \(\mathbb E\|(I-A_{Q_a}(c))X(a)\|^2=o(1)\) by (P2), the Poisson bound at \(a\) and harmonic majorization. This proves (AC7).

## 4. The analytic pairing and the cost

For a column \(u_i\) in the new algebra with \(F_{\phi_i}u_i=\lambda\) set
\[
 C_u(\xi)=B(c)^{-1}\big[u_i(\xi,S(c))-\lambda H_c^\circ(S(c))\big],
\]
using only the inverse on the range. Its norm is at most \(C_0(\|u_i\|_\infty+O_\delta(\lambda))\). The **difference** \(C_*(c)-C_u(\xi)\) is the boundary value of a bounded analytic operator of \(s\), for fixed \(i\). Indeed the frozen terms cancel and one can apply the individual analytic left inverse of \(B(\phi_i(s))\) to
\[
              A_g(\phi_i(s))-u_i(s,S(\phi_i(s))).
\]
Analytic substitution follows by polynomial approximation and the contraction calculus. Both \(\Delta X\) and \(\Delta Y^*\) are boundary values of analytic functions vanishing at zero. We obtain the **exact** identity on each circle
\[
             \int \Delta Y^* (C_*(c)-C_u(\xi))\Delta X\,dm(\xi)=0.
                                                                    \tag{AC8}
\]
In particular take the subfamily on which \(C_0 K(F_{\phi_i})<K(F)\), and columns with norms \(\le K(F_{\phi_i})/K(F)+o(1)\) uniformly. Equations (AC7)–(AC8) give
\[
   \mathbb E\|\Delta Y\|^2\le
      \mathbb E\,\frac{C_0 K(F_{\phi_i})}{K(F)}
                             \|\Delta X\|\|\Delta Y\|+o(1).
\]
In fact \(\mathbb E|\|\Delta X\|-\|\Delta Y\||^2=o(1)\) by the contraction up to \(o(1)\) in (AC6), the first assertion of (AC7) and the equality of the two squared integrals up to \(o(1)\). Explicitly, replacing \(\Delta Y\) by \(C_*(c)\Delta X\) reduces this to \((r-s)^2\le|r^2-s^2|\) for nonnegative \(r,s\), and the negative part of \(r^2-s^2\) has integral \(o(1)\). Cauchy–Schwarz proves (AC1).

**A restriction on the proof.** The fact that the two physical columns in (AC3) agree in squared mean cannot be used to remove \(C_0\) by freezing \(z\) in \(F\) under their physical pairing. The inclusion is \(B(z)\), varying with the original variable. A wandering vector of the kernel need not be wandering in the ambient column space. Equation (AC8) uses the inverse on the actual range at \(c\), and its norm enters (AC1).
