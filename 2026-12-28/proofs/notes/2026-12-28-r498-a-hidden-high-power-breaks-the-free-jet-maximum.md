# R498. A hidden high power breaks the free jet maximum under failure

28 December 2026. Endpoint. This test needs **no** hypothesis on \(S_z\). It keeps the length of a putative failing row and decreases the prescribed gap by an arbitrarily small fixed amount. It gives a conditional obstruction on actual parents and an equivalence. It does not produce a failing row unconditionally.

## 1. The statement

Use R497 notation on the bidisk algebra:
\[
 N_{a,b}(F)=\inf_{z^a=FJ+z^b U}\|J\|_\infty,\qquad
 N_{a,\infty}(F)=\inf_{z^a=FJ}\|J\|_\infty,\qquad M(F)=N_{0,\infty}(F).
\]
The second input is free in the first infimum. Suppose uniform inversion fails for length \(m\) and whole closed bidisk gap \(\delta\). For every \(0<\delta'<\delta\) there are \(c_*>0\), \(K<\infty\), and a sequence of rows \(P\) of the **same length** with \(\delta'\le |P|\le1\) on the whole closed bidisk, and integers \(0<c<b\), such that
\[
 \boxed{\quad N_{0,b}(P)\to\infty,\quad
     N_{0,b}(P)\ge(1+c_*)N_{0,c}(P),\qquad
     N_{c,\infty}(P)\le K .\quad}                              \tag{HJ1}
\]
We can take \(b=\infty\) or all \(b\) finite. There can be arbitrarily many orders of magnitude of freedom in \(c\) for each individual row. Consequently an asymptotic maximum rule for free jets at every gap for this length, even just for splits with uniformly bounded right cost, is equivalent to uniform inversion at every gap for this length. In the direction from inversion the assertion about diverging costs is vacuous.

## 2. Two coefficients with a single weight

Fix an individual parent \(F\) at gap \(\delta\). Take \(M=M(F)\) and the norming law \(\sigma\) of R099 (EN1–2) with normalized column \(g\) in the analytic second norm closure, \(|g|=1\) almost everywhere. In particular for every algebra inverse \(J_0\),
\[
             \int |J_0|^2d\sigma=M^2+\int|J_0-Mg|^2d\sigma.
                                                               \tag{HJ2}
\]
This is orthogonality to the analytic kernel. Select \(j\) with \(\int|g_j|^2d\sigma\ge1/m\), and put \(A=\eta e_j^T\) for \(0<\eta<\delta\). Write \(Q_N=F+z^N A\), and assume for now \(\sup_{N\ {\rm large}} M(Q_N)<\infty\) for this fixed parent, as ensured below. Then
\[
 \liminf_{N\to\infty}M(Q_N)
  \ \ge\ \inf_{FJ_0=1}\ \sup_{\mathbb T^2}
                 \sqrt{|J_0|^2+|A J_0|^2}
  \ \ge\ M\sqrt{1+\frac{\eta^2}{m(1+\eta^2)}} .                \tag{HJ3}
\]
For the last inequality, integrate the square and use (HJ2) and
\(|u-v|^2+\eta^2|u|^2\ge\eta^2 |v|^2/(1+\eta^2)\) on coordinate \(j\).

For the first inequality let \(Q_N J=1\) with near-minimum norm, and write \(E\) for averaging the rotation \((z,w)\mapsto(e^{i\theta}z,w)\) with nonnegative Fejér kernel of degree \(D<N\), mass one. Denote the rotated functions by a subscript \(\theta\). Set
\[
                 L=E J_\theta,\qquad H=E e^{-iN\theta}J_\theta.
\]
At each \((z,w)\) the two scalar functions \(1,e^{iN\theta}\) are orthonormal for the **same** weight. Hence \(|L|^2+|H|^2\le\|J\|_\infty^2\). With \(\omega_D=E\|F_\theta-F\|_\infty\to0\), the rotated equation gives
\[
       \|F L-1\|\le\omega_D\|J\|,\qquad
       \|F H+z^N A L\|\le\omega_D\|J\|.                        \tag{HJ4}
\]
Indeed the first equation has no high term since \(E e^{iN\theta}J_\theta=0\) by analyticity. The second uses \(E e^{-iN\theta}=0\). On the torus \(|A L|\le |H|+\omega_D\|J\|\) since \(|F|\le1\). Correct \(L\) to \(J_0=L+U(1-FL)\) with a fixed algebra inverse \(U\) of \(F\). All changes in the two-component norm are \(o(1)\) as \(D\to\infty,\ D<N\), with the parent held fixed. This proves (HJ3). No multiplication of the high Fourier coefficient by a negative power in the algebra is needed.

## 3. Bounded right cost and the order of choices

By R016 (V1) and R486 §1 there are \(c_0=c_0(F)\ge1\) and \(T\) with \(FT=z^{c_0}\) and \(\|T\|\le K_0(m,\delta)\). Alternatively choose a continuous family of disk algebra inverses at each boundary \(z\) by local division and a partition of unity, approximate in that coordinate by Laurent polynomials, then shift to positive frequencies and correct with a fixed inverse as in (HJ4).

Take \(\eta>0\) fixed so small that \(\eta K_0<1/2\) and \((\delta-\eta)/(1+\eta)\ge\delta'\). For \(N\ge c_0\),
\[
       Q_N \frac{T}{1+z^{N-c_0}AT}=z^{c_0}.
\]
The column has norm at most \(2K_0\), and multiplication by a power pays every larger delay. Correcting an inverse of \(F\) using this column times \(z^{N-c_0}A\) times that inverse gives \(M(Q_N)\le(1+2K_0\eta)M\), as required above. For **every** \(c_0\le c\le N\) an inverse of \(F\) is already a free jet for \(Q_N\), so \(N_{0,c}(Q_N)\le M\).

Now start with a sequence \(M\to\infty\). For each row take the coordinate in §2, then \(N\) as large as desired relative to \(c_0\), sufficiently large for (HJ3) with half the strict gain. Put \(P=Q_N/(1+\eta)\). The closed bidisk bounds hold and all costs multiply by \(1+\eta\). This proves (HJ1) with infinite right end. For a fixed \(P\), \(N_{0,b}(P)\uparrow M(P)\): bounded near-optimal columns have a normal-family limit, since \(\|U\|\le1+\|J\|\) on the torus makes the residual vanish locally uniformly. The limit inverts \(P\). Dilate the column and divide by the resulting pairing, which tends uniformly to one by continuity of \(P\). This proves the assertion with finite \(b\) by reducing the gain once more and taking \(b\) last.

## 4. What the test rules out

At \(S_z(m,\delta')\le1\), R497 (PD6) would force \(D_{0,c}(P;B)\sim M(P)\) for every fixed residual budget \(B>1\) on this construction, simultaneously over the indicated range of \(c\). Thus replacing that cost by \(N_{0,c}\) with relative error \(o(1)\), even after any preassigned finite enlargement of the cut before choosing \(N\), would settle the uniform problem under that endpoint assumption. The two tests in (HJ4) explain the discrepancy. An input that costs nothing in a free jet can require a second Fourier block in an actual inverse.

The next question is to identify the whole limiting optimization with one extra fast circle, including the restriction on its zeroth coefficient, and to test iteration of this gain while keeping both whole bidisk bounds. Repeating a fixed perturbation with the crude triangle bounds on the parent does not keep a fixed gap.
