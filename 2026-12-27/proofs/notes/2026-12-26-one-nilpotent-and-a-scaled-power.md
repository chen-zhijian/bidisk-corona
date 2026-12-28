# One nilpotent contraction and a scaled power

26 December 2026. Approximation and endpoint. For a row \(F\)
in the bidisk algebra, of the original fixed length and with
\(\delta\le |F|\le1\) on the full closed bidisk, write
\(b_K^z(F)=\sup_{\nu\in\mathcal P_z}b_K(F,\nu)\) and let
\(K(F)\) be the infimum of uniform inverse norms. The following
tests keep the row fixed. In particular the lower gap is **not**
being assumed only on the disk graph.

## 1. The reduction

For \(h\ge1,\ 0<\eta<1\), use every finite nilpotent matrix \(T\)
with
\[
     \|T\|\le1,\qquad \|T^h\|\le\eta,\qquad
     W=T^h/\eta,\qquad
     p_T(y)=(\|y\|^2-\|T^*y\|^2)^{1/2}.
\]
Define
\[
 \begin{split}
   D_{h,\eta,K}(F)&=\sup_{T,\ \|y\|\le1}
               (p_T(y)-K\|F(T,W)^*y\|),\\
   c_{h,\eta}(F)&=\inf_{T,\ \|y\|=1}\|F(T,W)^*y\| .
 \end{split}
\]
For **any prescribed** sequence \(0<\eta_h<1\) tending to zero,
\[
 \boxed{\quad
      b_K^z(F)=\lim_{h\to\infty}D_{h,\eta_h,K}(F),\qquad
      1/K(F)=\lim_{h\to\infty}c_{h,\eta_h}(F).\quad}            \tag{SP1}
\]
The left sides are respectively an upper bound and a lower bound
at every \(h,\eta\). The same formulas hold taking the supremum
of both error expressions over any nonempty family of parent
rows, or the infimum of both lower bounds over any such family.
In particular the unrestricted version of (3) is equivalent
to the vanishing, as \(K\to\infty\), of the supremum of
\(D_{h,\eta_h,K}\) over \(F,h\). Full bounded division asks for
a positive **uniform** lower bound for \(c_{h,\eta_h}\).

Here is a quantitative version. For each \(h\) compare with
\(Z=J_h\otimes I_E\), the ordinary forward shift with \(h\)
slots and finite multiplicity, and any block lower triangular
Toeplitz contraction \(B\) in those slots. Denote the analogous
supremum and infimum by \(D^0_{h,K},c_h^0\), using \(Z,B\)
instead of \(T,W\). They agree for polynomial rows with
\(R_{h,K},C_h^{-1}\) of [A finite rectangle](2026-12-26-a-finite-rectangle-test.md),
by (FR1), (FR5)–(FR6). For \(0<\eta<1\) we have
\[
 \begin{split}
    D^0_{h,K}-(1+K)\eta&\le D_{h,\eta,K}\le D^0_{h,K}+K\eta,\\
    c_h^0-\eta&\le c_{h,\eta}
                         \le c_h^0+\eta.            \tag{SP2}
 \end{split}
\]
In particular no factor depending on the matrix dimension,
degree of the data or \(h\) enters.

## 2. The upper comparison for errors

For clarity we give the needed finite-matrix dilation argument.
For commuting contractions \(T,W\) with \(T\) nilpotent set
\(D_X=(I-XX^*)^{1/2}\) for \(X=T,W\). There is a unitary
\(U\) on two copies of the matrix space sending
\[
        (D_T y,D_W T^*y)\longmapsto(D_T W^*y,D_W y)
\]
for all \(y\). Both squared norms are
\(\|y\|^2-\|(TW)^*y\|^2\); extend the isometry of the spans.
Use the isometric embedding
\(\mathcal J y=\sum_{k\ge0}z^k D_T T^{*k}y\).
The adjoints of \(T,W\) intertwine under this embedding with
the adjoints of multiplication by \(z,S(z)\), respectively, where
\[
      S(z)=U_{11}^*+z U_{21}^*(I-z U_{22}^*)^{-1}U_{12}^* .
\]
Indeed write \(x_k=D_T T^{*k}y,\ b_k=D_W T^{*k}y\). Then
\(b_k=U_{21}x_k+U_{22}b_{k+1}\), and
\(D_T W^* T^{*k}y=U_{11}x_k+U_{12}b_{k+1}\).
Substitute recursively using nilpotence. The symbol is contractive
and boundary unitary a.e. by applying \(U^*\) to
\((a,z b)\), where \(b=(I-zU_{22}^*)^{-1} U_{12}^*a\);
the output is \((S(z)a,b)\). On the circle exclude the finite
set of singular denominators. Matrix algebra functions have
their ordinary uniform bounds in this model, by boundary unitary
calculus and polynomial approximation.

The length of the first slot of \(\mathcal J y\) is \(p_T(y)\).
For a unit vector in that direction use the joint spectral
probability of \(z,S(z)\) on the boundary at this constant vector.
It belongs to \(\mathcal P_z\), by analyticity, and computes
the squared norm of every column applied to this vector.
Pairing the residual of any budget \(K\) column with \(\mathcal J y\)
therefore proves \(D_{h,\eta,K}\le b_K^z(F)\). The case
\(p_T(y)=0\) needs no measure. Applying any algebra inverse
gives \(c_{h,\eta}\ge 1/K(F)\).
Moreover the part of \(\mathcal J y\) after the first \(h\)
slots has norm \(\|T^{*h}y\|\le\eta\|y\|\). Truncating this
part leaves the first slot unchanged. The compressed second
coordinate is a Toeplitz contraction, and the initial slots
are invariant for both adjoints. This gives the right side
of the first line in (SP2). For a unit vector and the second
line, normalize the truncation. It has inner product at least
\(\sqrt{1-\eta^2}\) with the original vector, so its part
orthogonal to the latter has length at most \(\eta\).
Its adjoint norm is at most the original one plus \(\eta\).

## 3. The converse comparison, with no scale loss

For any of the finite tests \(Z,B\) above, use the same dilation
argument now for \(Z,B\). The test vector becomes a polynomial
\(y\) of degree below \(h\), with its first-slot norm preserved.
We may replace the symbol \(S\) by an analytic contraction
\(C\) with a fixed nilpotence order for this one test, up to an
arbitrarily small error in the adjoint test. In detail take
\(C(z)=S(z)\otimes J_q\) and \(y\otimes a_q\) where \(a_q\)
has all coordinates \(1/\sqrt q\). The first-slot norm is unchanged,
and \(J_q^{*k}a_q-a_q\to0\) for each fixed \(k\). Use polynomial
approximation of \(F\), then \(q\to\infty\). Contractivity
of the calculus follows fiberwise from the ordinary disk
contraction inequality, or by the same finite dilation on
compressions. Suppress the tensor factor. We now have
\(C^q=0,\ S_1=M_z,\ S_2=M_C\), and \(S_1^{*h}y=0\).

Use the closed subspace
\[
      \mathcal N=\ker(S_1^h-\eta S_2)^*,\qquad P=P_{\mathcal N}.
\]
It is invariant under both adjoints. On compressing to it,
\(T=P S_1|_{\mathcal N}\) and \(W=P S_2|_{\mathcal N}\)
are commuting contractions, and \(T^h=\eta W\). Thus
\(T^{hq}=0\) and \(\mathcal N\) is contained in the first
\(hq\) slots, so these matrices are finite. Furthermore
\[
              \|(I-P)y\|\le\eta\|y\|              \tag{SP3}
\]
by testing against \((S_1^h-\eta S_2)f\) for \(f\ne0\).
This vector is at distance at most \(\eta\|f\|\) from
\(S_1^h f\) of norm \(\|f\|\), which is perpendicular to \(y\).
The sine of the angle between the two lines is at most \(\eta\),
by projecting \(S_1^h f\) onto the test line. Thus the
normalized test vector pairs with \(y\) by at most
\(\eta\|y\|\).

The first-slot norm and adjoint norm at \(P y\) now differ
from those at \(y\) by at most \(\eta\|y\|\) each. Use the first
slot for \(p_T(P y)\) by adjoint invariance. For the second
line of (SP2) normalize \(P y\) when \(\|y\|=1\). Its part
orthogonal to \(y\) then has length \(\|(I-P)y\|\le\eta\),
so its adjoint norm is at most the old one plus \(\eta\).
Take the original arbitrary approximation slack to zero.

The old tests have monotone limits \(D^0_{h,K}\uparrow b_K^z\)
and \(c_h^0\downarrow 1/K(F)\). Indeed the same dilation with
\(Z=J_h\) and \(Z^{*h}=0\) realizes each test in the first
\(h\) slots and hence in every larger truncation. The reverse
approximation follows from [Triangular tests, (T1)–(T3)](2026-12-26-triangular-tests.md)
by grouping powers of \(t\) modulo \(M\) and padding the last
slot when necessary. The extra positions in the last slot
have higher time index and cannot enter the adjoint on the
given vector. This proves (SP1) including the family assertion,
since monotone limits commute with the indicated common suprema
or infima and the error in (SP2) is uniform at each fixed \(K\).

## 4. A direct first variation and a threshold

There is another proof of the fixed-\(h\) approximation as
\(\eta\to0\). Write \(E_j\) for injection into slot \(j\) of
the forward shift \(Z\). With any Toeplitz contraction \(B\)
as above take
\[
        T_\eta=Z+\eta B E_0 E_{h-1}^*,\qquad
      \lim_{\eta\downarrow0} T_\eta^h/\eta
          =\sum_{i=0}^{h-1} Z^i B E_0 E_{h-1}^* Z^{h-1-i}
          =B .                                                 \tag{SP4}
\]
The summands are \(B E_i E_i^*\). Dividing \(T_\eta\) by
\(\max(1,\|T_\eta\|,\|T_\eta^h/\eta\|^{1/h})\) preserves the
limits for fixed \(h\). For nilpotence use the auxiliary
\(J_q\) tensor factor on \(B\) as in Section 3. A product of
\(hq\) terms must either use at least \(q\) perturbations or
contain \(h\) consecutive \(Z\)'s. This argument by itself
does not give the uniform errors in (SP2).

Finally write \(c(\eta)=\inf_{F,h} c_{h,\eta}(F)\) for any
fixed parent class. The comparison gives
\[
 \begin{split}
    &\text{if the class has no uniform inverse bound,}\qquad
              c(\eta)\le \eta,\\
    &\text{if }c(\eta)>\eta
            \text{ at any one }\eta,\quad
      \inf_F 1/K(F)\ge c(\eta)-\eta>0 .                        \tag{SP5}
 \end{split}
\]
The next note gives a dimension-free lower bound of order
\(\eta\) using an explicit lift from the disk. The constants
in these two bounds matter.

