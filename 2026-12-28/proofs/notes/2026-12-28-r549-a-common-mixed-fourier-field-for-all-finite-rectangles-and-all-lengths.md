# R549. A common mixed Fourier field for all finite rectangles and all lengths

28 December 2026. Endpoint. The **lower** distance test from R548 extends to every row length. We use the boundary fields of A036, Lemma 3 (5), instead of a determinant of an algebra inverse. The symbol for a finite rectangle is now a polynomial supported only in the strictly mixed quadrant. The test holds on arbitrary positive laws, even singular ones, and allows every analytic scalar multiplier.

## 1. Statement

Fix \(m\ge2,\ 0<\delta<1,\ F\in A^{1\times m}\) with \(\delta\le|F|\le1\) on the closed bidisk, and \(d=\iota_F\). For exterior degree \(j\) write \(A_j\) for algebra functions with values in \(\bigwedge^j\mathbb C^m\) and \(H^2_j\) for their product Haar second-norm closure. Use the integer endpoints \(0\le a<b<\infty,\ 0\le c<e<\infty\), free cost \(N\), relative test (RB1) and smooth cutoff operators of R548. All fixed constants below depend only on \(m,\delta\) and the smooth cutoffs.

There is a single bounded torus bivector \(B\), \(\|B\|\le C\), with no strictly negative-negative coefficients, such that with
\[
 \begin{gathered}
  S=S^z_{4b},\quad T=S^w_{4e},\qquad
  \mathcal A_j=z^{-a}w^{-c}A_j,\qquad
  R=-P_{k<0}^z B,\quad R'=P_{k\ge0}^z B,\\
  Q=(S-S^z_{a/2})(T-S^w_{c/2})R,\qquad
  Q'=(S-S^z_{a/2})(T-S^w_{c/2})R',
 \end{gathered}                                                 \tag{MF1}
\]
one has \(\|Q-Q'\|\le C\) and
\[
 \begin{split}
  N&\le C+\inf_{W\in\mathcal A_2}\|d(Q-W)\|_\infty,\\
 h^{-1}\left|\int v\,d\mu\right|&
 \le\int |d(vQ-W)|\,d\mu+C(1+\kappa)\int |v|\,d\mu
                \quad(v\in A,\ W\in\mathcal A_2) .             \tag{MF2}
 \end{split}
\]
The second estimate requires (RB1) at this rectangle with parameters \(h,\kappa\). It holds also with \(Q'\) in place of \(Q\) at the cost of increasing \(C\), as does the first. The projections before smoothing are in \(L^2(dm_2)\). Only the polynomials \(Q,Q'\) are used on \(\mu\). In particular
\[
       \operatorname{spec} Q\ \subset\
             \{(k,l):a/2<-k\le8b,\ c/2<l\le8e\}.             \tag{MF3}
\]
The polynomial \(Q'\) is analytic in \(z\). Its part with positive \(w\) frequencies need not vanish.

There is also a covector field \(\beta\) of degree two, \(|\beta|\le1\) on \(\mu\), for which
\[
 \int\beta W\,d\mu=0\quad(W\in\mathcal A_2),\qquad
 \left|\int(\beta Q-h^{-1})v\,d\mu\right|
              \le C(1+\kappa)\int|v|\,d\mu\quad(v\in A).
                                                                    \tag{MF4}
\]
One can require \(\beta=\ell d\) with a measurable covector \(\ell\) of norm at most one. In particular \(\beta d=0\) on degree three.

## 2. Boundary construction

Use [A036, Lemma 3, (5)](../../output/pdf/bidisk-corona-2026-12-24/notes/036-fourier-subspaces.tex), with the moment and area arguments there, also checked in R319 §1 and R460 §1. It gives bounded \(H_z,H_w,B\), where the columns have nonnegative frequencies in the named variable,
\[
       FH_z=FH_w=1,\qquad dB=H_w-H_z,\qquad
                \widehat B(k,l)=0\quad(k<0,\ l<0).
\]
The missing quadrant uses the degree-three correction in the proof of that lemma. No bounded algebra inverse has been used for these uniform estimates. Since \(R'-R=B\),
\[
            J=H_w+dR=H_z+dR'\in H^2_1,\qquad FJ=1 .
\]
The first expression has no negative \(w\) frequencies, the second no negative \(z\) frequencies. Multiplication by \(F\) preserves one-sided support by uniform polynomial approximation. Neither \(R\) nor \(J\) has been assumed bounded. The claims about the support and bounded difference in (MF1)–(MF3) follow directly.

We need a uniform decomposition
\[
       J-d ST R=X+z^b H+w^e I,\qquad
       \|X\|_{L^\infty(dm_2)}\le C,\qquad H,I\in H^2_1.         \tag{MF5}
\]
Here is a check of the supports for this version of the argument. The expression \(J-dSR\) has no \(z\) frequencies below \(-8b\) and no negative \(w\) frequencies. It is also
\[
                 H_z+d(1-S)R'+dS(R'-R).
\]
The outer two terms are uniformly bounded and the middle term has only \(z\) frequencies above \(4b\). Apply a smooth multiplier \(\psi(k/b)\) with \(\psi\) compactly supported, one on \([-8,1]\), zero on \([2,\infty)\). The output is bounded and subtracting it leaves an element of \(z^b H^2_1\). The transposed calculation with \(R'\) and \(T\) works by exchanging \(H_z,H_w\) and \(R,R'\). Thus \(d(1-S)R\) and \(d(1-T)R\) are bounded modulo \(z^b H^2_1,w^e H^2_1\), respectively, using \(R-R'\) bounded for the second.

For \(C_P=[d,1-T](1-S)P\), \(C_R\) has \(w\) frequencies above \(4e\), while \(C_{R'}\) has \(z\) frequencies above \(4b\) and \(w\) frequencies at least \(-8e\). The difference is uniformly bounded. Therefore \(\psi(l/e)\) applied to \(C_{R'}\) is bounded, as it kills \(C_R\). Subtract this output and use (RB6) exactly as in R548 to see that \(d(1-T)(1-S)R\) is bounded modulo \(z^b w^e H^2_1\). Expanding \(1-ST\) proves (MF5). The only boundedness needed for these steps is that of the original three fields and of the smooth multipliers.

As in R548 §4,
\[
                     ST R=Q+V_0+E_0,\qquad
        V_0\in\mathcal A_2,\qquad \|E_0\|_\infty\le C.
\]
The low-\(z\) terms are already shifted analytic. In the remaining low-\(w\) term replace \(R\) by \(R'\) at bounded cost. Both upper cutoffs are finite, so every term in this last identity is a polynomial on the torus.

## 3. Passing to genuine algebra jets

Put \(p=z^a w^c\). From (MF5),
\[
       Y_0=p(X+d E_0+dQ)=p(J-dV_0-z^b H-w^e I)\in H^2_1 .
\]
The first formula shows \(\|Y_0-p dQ\|_{L^\infty(dm_2)}\le C\), so \(Y_0\) is bounded for this individual rectangle. The second gives \(p-FY_0\in z^b H^2_0+w^e H^2_0\). We require an algebra jet with a continuous error bound. Radially dilate \(Y_0\) by a common radius \(r\uparrow1\). Product Poisson integration and uniform convergence on the continuous term \(p dQ\) give
\[
                 \|Y_{0,r}-p dQ\|_\infty\le C+o(1).
\]
The finitely many coefficients of \(p-FY_{0,r}\) at \(0\le k<b,\ 0\le l<e\) tend to zero. Denote their polynomial by \(E_r\). Add \(J_* E_r\) to \(Y_{0,r}\) with a fixed **individual** algebra inverse \(J_*\) of \(F\). This costs \(o(1)\) for the fixed rectangle and row. The resulting column \(Y\in A_1\) has
\[
      \|Y-p dQ\|_\infty\le C,\qquad
               E=p-FY\in z^b A+w^e A,\qquad \|E\|\le C .
\]
For membership use the finite Taylor truncation in \(z\) below \(b\), whose entries are divisible by \(w^e\). The last bound follows from \(Fd=0\) and the uniform difference estimate. Apply (RB2) to \(E\), adding its bounded column to \(Y\). We obtain an exact identity
\[
              p=F(p dQ+X_1)+z^b U+w^e V,\qquad
             \|X_1\|+\|U\|+\|V\|\le C,                         \tag{MF6}
\]
where \(p dQ+X_1\) is analytic and \(X_1\) is continuous. The limit was completed before testing any \(\mu\). This avoids evaluating a boundary equivalence class on a singular law.

Multiply (MF6) by \(v\) and subtract the analytic kernel column \(p dW\). The norm of the first input is bounded pointwise by \(|d(vQ-W)|+C|v|\). At \(v=1\) this gives the first part of (MF2), and (RB1) gives the second. For (MF4) put the functional \(h^{-1}\int v\,d\mu\) on the pairs \((d(vQ-W),v)\) with norm \(\int (|x|+C(1+\kappa)|y|)\,d\mu\). It is well defined and contractive by (MF2). Extend by Hahn–Banach and write it using two densities bounded by \(1\) and \(C(1+\kappa)\). Taking \(v=0\) gives precisely the first vanishing in (MF4) for the first density composed with \(d\). Taking \(W=0\) gives the second bound.

## 4. Checks and scope

For pair data the new \(R\) has only negative first indices. The previous determinant in R547 need not have this support. With the same frozen fields, an analytic summand can be present in the previous choice. For any length, for any finite set of disjoint frequency rectangles as in (MF3),
\[
                        \sum_i\|Q_i\|_{2,dm_2}^2\le C           \tag{MF7}
\]
by Parseval on the one bounded \(B\). Also \(\operatorname{dist}(dQ,A_1)\le C\): at the upper cutoffs this follows from (MF5) by radial dilation of its analytic part and uniform approximation on \(dST R\). Each positive lower cutoff gives the same argument with rescaled real parameters. More explicitly the argument only uses support beyond a positive cutoff and at least its negative double, followed by a smooth truncation through zero, so does not require integer shifts for this distance claim. At zero a first mean kills \(R\), and a second mean can be replaced by that of \(R'\) with bounded error, giving analytic output. Take the four-term difference.

Consequently a large (MF2) is compatible only with large distance to **analytic kernel corrections** in that estimate. Merely estimating the distance of \(dQ\) to analytic columns does not suffice. We have not asserted the reverse bound of (RB4) in the new higher-degree comparison. The next check is the simultaneous occurrence of disjoint rectangles and the strength of possible comparisons of their laws with products of their marginals.
