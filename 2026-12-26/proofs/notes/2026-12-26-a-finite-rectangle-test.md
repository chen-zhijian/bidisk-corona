# A finite rectangle for the original weighted test

26 December 2026, approximation and endpoint. The cost comparison
below has a factor depending only on \(m,\delta\), with no
dependence on the degrees, the budget or the laws. This version
uses a single matrix of order the number of monomials in a
specified box, and produces a rational inner matrix with **both**
external and state dimensions bounded by this order. It complements
[Triangular tests](2026-12-26-triangular-tests.md).

## 1. A finite positive matrix

Take a row \(F=\sum f_{ij}z^i w^j\) polynomial of degrees at most
\(d,e\) in the two variables, with \(d\ge1,\ e\ge0\) and
\(\delta\le |F|\le1\) on the entire closed bidisk. Let \(h\ge1\)
be an integer. Use vectors \(v_{ij}\) for \(0\le i<h,\ 0\le j\le e\)
and the convention \(v_{hj}=0\). Impose
\[
 \begin{split}
 &\|v_{00}\|\le1,\quad
  \operatorname{Gram}(v_{ij})\succeq
           \operatorname{Gram}(v_{i+1,j}) &&(i<h,\ j\le e),\\
 &\operatorname{Gram}(v_{ij})\succeq
           \operatorname{Gram}(v_{i,j+1}) &&(i<h,\ j<e).
 \end{split}                                                       \tag{FR1}
\]
Each inequality uses all pairs of the indicated indices. Thus
it tests every scalar linear combination, not just the diagonal.
Equivalently take one positive matrix of size \(h(e+1)\), with
the two linear matrix inequalities and a scalar normalization.
The feasible Gram matrices form a compact set by the diagonal
bounds. Define
\[
 t=\|v_{00}\|,\quad p=(t^2-\|v_{10}\|^2)^{1/2},\qquad
 a=\left\|\sum_{i<h,\,j\le e} v_{ij}\otimes f_{ij}^*\right\| .
\]
Coefficients beyond the degrees are zero. All three squares
are linear in the matrix. For each budget \(K>0\), set
\[
 R_{h,K}(F)=\max (p-Ka),\qquad
 C_h(F)=\big(\min_{t=1} a\big)^{-1} .                            \tag{FR2}
\]
The zero matrix gives \(R_{h,K}\ge0\). These are finite tests.
For \(R_{h,K}\) the minimum of \(a^2\) at fixed \(p^2\) is a
semidefinite program, followed by a scalar optimization.

## 2. Comparison with both original problems

Write \(b^z_K(F)=\sup_{\nu\in\mathcal P_z} b_K(F,\nu)\) with
the algebra or its analytic closure, and \(K(F)\) for the
infimum of uniform inverse norms. Then for \(h\ge d\),
\[
 \boxed{\begin{aligned}
 R_{h,K}(F)&\le b^z_K(F)\le R_{h,K/(1+C)}(F),\\
 C_h(F)&\le K(F)\le
                \sqrt{C^2+(1+C)^2 C_h(F)^2}.
 \end{aligned}}                                                    \tag{FR3}
\]
Here \(C=C_{m,\delta}\) is a bound for a column \(L\) with
\(FL=z^d\). Use [Frequency variation, (V1)](2026-12-26-frequency-variation.md)
and Bernstein's inequality in the first variable, taking scalar
pairings. In fact the comparisons apply at any \(h\) with such a
bound for \(z^h\). For \(h\ge d\) use \(z^{h-d}L\).

For the upper bounds take \(\mathcal H=\overline{\mathcal A}^{L^2(\sigma)}\)
for any probability \(\sigma\) on the distinguished boundary,
and \(T_z=M_z^*, T_w=M_w^*\) there. Given \(\|y\|\le1\) set
\(b=\|M_F^*y\|\) and
\[
             y_0=(I-M_z^h T_z^h)y.
\]
Then
\[
  \|y-y_0\|=\|T_z^h y\|\le C b,\quad
  \|M_F^*y_0\|\le(1+C)b,\qquad T_z^h y_0=0 .                       \tag{FR4}
\]
Take \(v_{ij}=T_z^i T_w^j y_0\). Adjoint commutation gives
(FR1) including the zero top convention, and \(a=\|M_F^*y_0\|\).
If \(\sigma\in\mathcal P_z\) then \(1\in\ker T_z\) and
\(\Re\langle 1,y\rangle\le p\) by projecting onto that kernel.
Use Hilbert ball separation to maximize
\(\Re\langle1,y\rangle-K b\) over the closed unit ball.
This gives the first upper bound. For the second, use the
norming law and \(y=1\) from
[Exact norming law, (EN2)](2026-12-26-exact-norming-law-and-defects.md).
Then \(b=1/K(F)\) and
\(1\le C^2 b^2+C_h(F)^2(1+C)^2 b^2\), by the orthogonal
splitting in (FR4).

## 3. A rational inner realization of every feasible matrix

Let \(\mathcal E\) be the span of the vectors in (FR1),
\(\mathcal E_0\) the span for \(j<e\). There is a contraction
\(T\) on \(\mathcal E\) shifting the first index forward, with
\(T^h=0\). There is a contraction \(S:\mathcal E_0\to\mathcal E\)
shifting the second index forward. Indeed both are well defined
on linear combinations by (FR1). The subspace \(\mathcal E_0\)
is invariant for \(T\) and \(TS=ST\) on it. Define
\[
 D=(I-T^*T)^{1/2},\quad L=(I_{\mathcal E_0}-S^*S)^{1/2},\quad
          \mathcal D=\operatorname{ran}D,\quad
          \mathcal L=\operatorname{ran}L .
\]
Both ranges are finite dimensional, of dimensions at most
\(h(e+1)\) and \(he\) respectively. The correspondence
\[
          (D u, L T u)\longmapsto (D S u, L u),
                       \qquad u\in\mathcal E_0 ,
\]
is isometric. Both squared norms equal \(\|u\|^2-\|STu\|^2\).
Extend it to a unitary
\(\begin{pmatrix} A&B\\ C_0&E\end{pmatrix}\) on
\(\mathcal D\oplus\mathcal L\). Put
\[
 W(z)= A^*+z C_0^*(I-z E^*)^{-1}B^*,\qquad
 \mathcal J u=\sum_{i=0}^{h-1} z^i D T^i u\in H^2(\mathcal D).
                                                                    \tag{FR5}
\]
The matrix \(W\) is rational inner. For instance the adjoint
block unitary carries \((v,z k)\) to \((W(z)v,k)\) with
\(k=(I-zE^*)^{-1}B^*v\). Compare norms, then approach the
circle except at the finite exceptional set. Any boundary
poles are removable by rational boundedness. The map
\(\mathcal J\) is isometric by telescoping, and
\(M_z^*\mathcal J u=\mathcal J T u\).
Moreover
\[
                 M_W^*\mathcal J u=\mathcal J S u
                             \quad(u\in\mathcal E_0).
\]
For the constant coefficient use
\(DSu=A Du+B LTu\) and
\(Lu=C_0 Du+E LTu\), iterated until \(T^h=0\).
For the other coefficients replace \(u\) by \(T^i u\)
and use commutation. In particular, for \(y=\mathcal J v_{00}\)
\[
      \|y\|=t,\quad \|y(0)\|=p,\qquad
                   \|M_{F(z,W(z))}^* y\|=a .                     \tag{FR6}
\]
Powers of \(W\) through \(e\) use \(S\) only on its indicated
domain. No assertion of a commuting extension of \(S\) inside
\(\mathcal E\) is needed.

The two commuting isometries on the Hardy space have a pointwise
functional calculus by the unitary boundary values of \(W\).
In particular any algebra column \(G\) induces a multiplier of
norm at most \(\|G\|_\infty\), by uniform polynomial approximation.
Applying any uniform inverse to (FR6) gives \(t\le K(F)a\).
This proves finiteness and the lower bound for \(C_h\).

For \(p>0\) let \(\xi=y(0)/p\), and take the torus probability
\[
        d\nu(z,w)=dm(z)\,d\nu_z(w),\quad
        \int w^k\,d\nu_z(w)=\langle W(z)^k\xi,\xi\rangle,\quad k\ge0 .
                                                                    \tag{FR7}
\]
Here \(\nu_z\) is the spectral law of the boundary unitary on
\(\xi\). It is measurable by its continuous moments, and has
at most \(h(e+1)\) atoms at almost every \(z\). This law belongs
to \(\mathcal P_z\) by analyticity. For each algebra column \(G\),
\(\|G(z,W(z))\xi\|_{H^2}=\|G\|_{L^2(\nu)}\), also for the scalar
residual. Pairing the latter against \(y\) gives \(b_K(F,\nu)\ge p-Ka\).
If \(p=0\) the lower bound is automatic. This proves (FR3).
In particular a maximizing matrix for the first test, when its
maximum is positive, produces an actual law at the given budget.

The dimensions may be replaced by the ranks of the two Gram
differences in (FR1). Also (FR7) is supported on the toral part
of a polynomial zero set with \(w\)-degree at most \(h(e+1)\)
and \(z\)-degree at most \(he\). Use the determinant of
\[
           \begin{pmatrix}
              wI-A^*&-z C_0^*\\
              -B^*& I-z E^*
           \end{pmatrix}
\]
and the Schur complement. The leading \(w\) coefficient has
constant term one.

## 4. Quantifiers

For every fixed row, \(R_{h,K}\uparrow b^z_K(F)\) and
\(C_h\uparrow K(F)\) as \(h\to\infty\). Monotonicity uses zero
padding in (FR1). For the reverse approximation in the first
limit we avoid any unitary part of the shift by regularizing
the slice law. Convolve with positive approximate identities
on the torus, bounded below separately for each smoothing.
The class \(\mathcal P_z\) is preserved. If the smoothed infima
were lower by a fixed amount, take a corresponding algebra
column, rotate back and retain the original budget up to a
factor \(1+\eta\) and approximation error up to \(\eta\) by the
averaging argument below. Then let \(\eta\downarrow0\).
More precisely choose the column by averaging its rotations
over a neighborhood of the identity of smoothing probability
\(1-o(1)\), with renormalization. Jensen gives original norm
at most \(K(1+o(1))\) and original residual at most the
smoothed one times \(1+o(1)\), plus
\(o(1)K\) by uniform continuity of this fixed \(F\).
Scale down if needed. On regular laws \(T_z^h y\to0\) for
each fixed dual vector since the norms are equivalent to
product Hardy norm. Now repeat (FR4) with \(o(1)\) in place
of \(C b\). For the uniform inverse limit use the regularized
norming laws of [Hankel cuts, (H1)](2026-12-26-hankel-cuts.md)
and the same truncation. More explicitly, if the weighted minimum for \(FG=1\) is at least \(K(F)-\eta\),
the minimum singular value of the adjoint is at most
\(1/(K(F)-\eta)\), by the Hilbert minimum solution formula.
The smoothing assertion follows by correcting the averaged
rotations by a fixed inverse of \(F\).

More importantly, for the **uniform questions** there is no need
to send \(h\) to infinity for each row. One can take \(h=d\)
every time. On the polynomial class, \(B_z=0\) is equivalent to
uniform vanishing of \(R_{d,K}\) as \(K\) increases over polynomial
rows in the class. Uniform full division is equivalent to
boundedness of \(C_d\) over those same rows. To include all
algebra rows at the original gap, one can approximate by
polynomials at a slightly smaller fixed gap and pass to the
limit, so the assertion for every gap transfers. In particular
a solution of the finite-matrix estimates at all gaps would
handle the semigroup (3) at the original parent gap. This is
a reduction. The required uniform estimates on (FR1) remain
unproved.
