# Reflected complexes and the order of the two frequency distributions

Working proof, 26 December 2026. Fix a parent bidisk algebra row
\(F\), \(\delta\le |F|\le1\), of fixed length \(m\ge2\). This note
uses the Hilbert tests in [Triangular tests](2026-12-26-triangular-tests.md)
and the disk functions in [Physical projections](2026-12-26-physical-projections.md).
The reflection statements in Sections 1–3 are unconditional. Section 4
uses \(S_z\le1\) and hypothetical failure. All Hardy spaces below have
finite vector multiplicity with no uniform bound on the dimension.
Transposes use fixed orthonormal bases and no conjugation.

## 1. Enough inner tests, with a normalization that preserves the scalar actions

In (T2) and (T3) one may use ordinary \(z\)-Hardy space with
\(w=S(z)\) a square **polynomial inner matrix** of arbitrary size.
In (T2) the low projection is then the constant coefficient. For the
easy inequality the coordinate \(S\) is unitary on the circle, and a
constant unit vector has a joint spectral probability in \(\mathcal P_z\).
For the opposite inequality complete the contraction \(S_0\) in (T1)
to a constant \(2d\)-square unitary \(U_0\) with upper left block \(S_0\).
On the \(t\)-circle use
\[
 t\begin{pmatrix}D(t)^{-1}&0\\0&t^L I\end{pmatrix}
 U_0\begin{pmatrix}D(t)&0\\0&t^L I\end{pmatrix},\qquad L\ge h+d.
 \tag{K1}
\]
The upper left block is \(C(t)\), analytic by triangularity, and all
other blocks vanish through degree \(h-1\). Thus this polynomial inner
matrix gives the same adjoint test on the old first \(h\) slots, including
the adjoints of all algebra functions by approximation. Grouping powers
of \(t\) modulo \(M\) makes \(z=t^M\) the ordinary shift and the matrix
a polynomial inner multiplier in \(z\), since its multiplication is an
isometry with square finite symbol. This also identifies the low slots.

For one such test, put \(f_i=F_i(z,S(z))\) and \(D_f=\sum f_i f_i^*\)
on the circle. The \(f_i\) are commuting normal matrices there and
\(\delta^2 I\le D_f\le I\). Use the ordinary norm on degree zero,
and the boundary weight \(D_f^k\) on the exterior coordinates of degree
\(k\). These norms are equivalent to the original ones with uniform
constants in each degree. In degree \(k\), the analytic space is
ordinary vector Hardy space as a set. Applying the Wold identification
for \(z\) in each norm gives ordinary Hardy models and analytic symbols
for every intertwining multiplier. The map of the models is multiplication
by an invertible analytic matrix in each degree, since the underlying
identity commutes with the shift in both directions. The boundary
norms are identified pointwise by polarization against powers of \(z\).
In these coordinates the first Koszul map is a row \(A:E_1\to E_0\)
with
\[
       AA^*=I\ \text{on the circle},\qquad
       AA^*\ge c^2 I\ \text{on the disk}, \quad \|A\|_\infty\le1.
 \tag{K2}
\]
Indeed the pointwise coisometry is exactly the weight choice. For every
fixed \(z=b\), use a uniformly bounded disk inverse of \(F(b,\cdot)\)
on \(S(b)\) and the bounded changes of norm. Here and below \(c>0\)
may decrease with \(m,\delta\) only. The adjoint gap in the new norm
is comparable with the old gap, with **no change in the target norm**.
In particular it has the same singular sequences, in degree zero.
Scalar algebra functions \(g\) act by \(g_k\) of norm \(\le\|g\|_\infty\)
in each degree and \(g_0 A=A g_1\), since the boundary weights commute
with the original scalar actions. This last feature is useful for the
endpoint argument.

## 2. Shortening the complex

Let \(B:E_2'\to E_1\) be the inner symbol of the invariant subspace
\(\ker M_A\), obtained from its shift wandering space. Thus \(M_B\)
is an isometry onto this kernel. The original second Koszul multiplier
in the new norms factors as \(M_B M_L\) with \(L\) analytic and uniformly
bounded. This follows by applying the inverse isometry on the kernel,
which intertwines shifts. Each fixed row has an algebra inverse, so
the Koszul complex has an analytic homotopy with possibly large norm.
In particular there is a multiplier projection onto the kernel,
\(I-G A\) with \(A G=I\), and it factors through \(M_B\).
Consequently \(B(b)\) maps onto \(\ker A(b)\), and is injective at
each \(b\) because the projection followed by \(M_B^{-1}\) on its
range supplies an analytic left inverse. The same identities hold
a.e. on the circle. In fact
\[
 B^*B=I,\quad BB^*+A^*A=I\quad\text{on the circle},\qquad
              B(b)^*B(b)\ge c^2 I \quad(b\in\mathbb D).            \tag{K3}
\]
For the last assertion, the second Koszul symbol at \(b\) maps onto
\(\ker A(b)\) with a uniformly bounded lift, by wedging with the
frozen disk inverse of Section 1 and changing norms. Apply \(L(b)\)
to that lift and use injectivity.

Scalar actions on the kernel define analytic maps \(g_2'\) with
\(g_1 B=B g_2'\), again contractive for unit ball \(g\).
For \(g=F_i\), the Koszul identity on the kernel shows
\[
           (F_i)_2'=L H_i B,\qquad \|H_i\|_\infty\le C_{m,\delta}.
 \tag{K4}
\]
Here \(H_i\) is wedge by the \(i\)-th basis vector from degree one
to degree two, in the chosen coordinates. In particular singular
vectors of the adjoint of \(M_{B^{\mathsf T}}\) are singular for
all the adjoints of the transposed scalar actions of \(F_i\).
The transpose is again a contractive functional calculus of \(z\)
and a contraction-valued analytic symbol, since the scalar actions
commute. In the case \(m=2\) one can take \(B\) to be the whole
normalized second map, since it is boundary isometric.

## 3. Exact reflection

Write \(\mathscr R=H^2(E_1)\ominus B H^2(E_2')\) and
\(P=M_A|_{\mathscr R}\), a bijection onto \(H^2(E_0)\). Use a circle
superscript for the complex \(A^\circ=B^{\mathsf T}\),
\(B^\circ=A^{\mathsf T}\) and its corresponding space and operator.
The reflected complex also has exact analytic splitting, by transposition.
For any multiplicity put \(JX(\zeta)=\bar\zeta\,\overline{X(\zeta)}\),
an antiunitary exchange of the nonnegative and strictly negative halves.
Define conjugate-linear maps
\[
    W X=P_+(A^{\mathsf T}JX),\qquad VY=B^{\mathsf T} JY,\quad
           X\in H^2(E_0),\quad Y\in\mathscr R .
\]
Then \(W X\in\mathscr R^\circ\), \(VY\in H^2(E_2')\), and
\[
\begin{aligned}
 \|WX\|^2&=\|X\|^2-\|P^*X\|^2,&
 \|VY\|^2&=\|Y\|^2-\|P Y\|^2,\\
 P^\circ W X&=-V P^* X,&
 (P^\circ)^*VY&=-W P Y.                                      \tag{K5}
\end{aligned}
\]
Indeed \(P_-(A^{\mathsf T}JX)=J P^* X\), and the boundary isometry
\(A^{\mathsf T}\) gives the first norm and orthogonality by testing
against \(A^{\mathsf T}H^2\). Also \(VY=J(B^*Y)\) is analytic by
orthogonality to \(BH^2\), with the second norm given by (K3).
Apply \(B^{\mathsf T}\) to \(WX=A^{\mathsf T}JX-JP^*X\) for the
first operator identity. For the second use
\(P_+J(BB^*Y)=P_+J(Y-A^*A Y)=-W P Y\).

In particular a singular pair \(P^*X=\lambda Y,\ PY=\lambda X\),
\(0\le\lambda<1\), of unit vectors has reflected pair
\((VY,-WX)/\sqrt{1-\lambda^2}\) at the identical singular value.
The norm and operator identities work also for approximate pairs, with
no assumption that the bottom spectral value is attained. Failure thus
produces simultaneous singular vectors for the two adjoints, using
\(Y\) from the unitary polar part of \(P^*\) applied to \(X\).
No assertion of a uniform bound follows just from this symmetry.

## 4. A frequency inequality uniform over moving cuts

Assume now \(S_z\le1\). Use either normalized row \(R=A\) or
\(R=A^\circ\), and put \(W_R X=P_+(R^{\mathsf T}JX)\).
For unit vectors with \(h=M_R^*X\to0\) set
\(m_X(N)=\sum_{j<N}\|X_j\|^2\) for \(N\ge1\), using the same definition
for any other analytic vector. Then
\[
 \boxed{\quad c^2 m_X(N)-o(1)\ \le\ m_{W_R X}(N)\
                     \le\ m_X(N)+o(1)\quad}                       \tag{K6}
\]
uniformly for **all** \(N\), with \(c\) from (K2)–(K3).
More precisely for the low projection \(P_N\), at any fixed \(C<\infty\),
\[
    \sup_{N\ge1}\|P_{\lceil CN\rceil}W_R(I-P_N)X\|=o(1).
                                                                    \tag{K7}
\]
The same assertions hold on bounded vectors by normalization. These
compare the ordinary, uncompressed Hardy frequencies.

Here are details of the proof. In the target scalar action of either row
the vector is singular for the adjoints of the \(F_i\), by (K4) in
the reflected case and by the bounded normalization in the original
case. Write \(U=M_z,\ T=U^*\). Equation (11) in
[Moving fibers](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex)
applied with \(n=N,D=2N\) gives
\(\|T^NX\|\le (1+\varepsilon)\|T^{2N}X\|+o_\varepsilon(1)\)
uniformly, and \(n=0,D=1\) gives the corresponding inequality at 0.
It follows that (P3) holds. The same identity, with the slack tending
slowly to zero, gives
\[
        M_H^*T^NX=U^N T^NX+o(1)
\]
by applying \(T^N\) to the left and comparing norms with \(\|T^NX\|\).
Thus both pieces at every moving cut are singular for the scalar
adjoints. They are singular for \(M_R^*\) as well. Indeed apply
\(M_R^*\) to this approximation and move the adjoint of the target
action of \(H\) across it as the adjoint of the source action. It has
norm at most \(1+o(1)\), and \(M_R^*T^NX=T^N h\).

For clarity about this last point, (P7) applies to **any** bounded
analytic intertwiner \(R\) of the scalar actions, whenever the target
vector is singular for the scalar adjoints. It gives
\[
 \big\|R(b)^{\mathsf T}\overline{X(b)}
       -b W_R X(b)-\overline{h(b)}\big\|\le d(b),\qquad
 \Big\|\sup_{b\ \mathrm{in\ a\ fixed\ cone}} d(b)\Big\|_{L^2}=o(1).
                                                                    \tag{K8}
\]
Indeed \(b W_R X(b)+\overline{h(b)}\) is the Poisson mean of
\(R^{\mathsf T}\overline X\). To see the bound, take \(Q_b\) of
(P2) and write its target action as \(Q\), its source action as \(Q'\).
Both equal \(I\) at \(b\). For every constant unit vector \(v\),
\(\mathbb E_b\|(I-Q')v\|^2\le 2\varepsilon\) and the same holds for \(Q\),
using the containing disk at \(1/2\). Insert \(Q R=R Q'\) in the
mean \( \mathbb E_b[X^*R]\) and \(Q\) in \(\mathbb E_b[X^*]\). In
each mean the replacement costs at most
\(C\varepsilon^{1/3}(\mathbb E_b\|X\|^{3/2})^{2/3}\) by Hölder.
In \(X^*Q=\sum_i X^*(F_i)_{\rm target}(G_b)_i\) the analytic terms
evaluate exactly before and after multiplication by \(R\). The other
terms cost at most \(C_m K_\varepsilon\mathbb E_b\|h_F\|\) in each
mean, with \(h_F\) the vector of scalar adjoint errors. This proves
(K8) by the maximal theorem, choosing the slack slowly.

For \(Z=(I-P_N)X\) the weighted sum
\(\sum r^{2j}\|Z_j\|^2=o(1)\) at \(r=\exp(-1/N)\), uniformly by
(P3) and the exponentially decreasing weights on successive octaves.
Apply (K8) to \(Z\) on that circle. The two analytic frequency halves
\(b W_R Z\) and \(\overline{(M_R^*Z)(b)}\) are orthogonal in the angular
integral. Consequently the weighted sum for \(W_R Z\) is \(o(1)\),
which gives (K7). Contractivity on \(P_NX\) gives the upper bound
in (K6). For the lower bound take \(r=\exp(-L/N)\), \(L>0\) fixed.
By (P3),
\(\sum r^{2j}\|X_j\|^2=m_X(N)+o_L(1)\) uniformly, splitting off
the finitely many adjacent octaves and estimating the two tails.
By (K8), the pointwise gap, and the global smallness of \(h\),
\[
 c^2 m_X(N)\le \sum r^{2j+2}\|(W_RX)_j\|^2+o_L(1)
                 \le m_{W_RX}(N)+e^{-2L}+o_L(1).
\]
First take the singular limit and then let \(L\) increase.

The upper deficit in (K6) can be expressed as the squared norm of the
high frequencies of \(W_R P_N X\), up to \(o(1)\), by (K7),
\(M_R^*P_N X=o(1)\) and orthogonal splitting in (K5).
The estimate does not prove that this loss is small uniformly,
nor does it preclude two diffuse distributions. Both the
non-strict endpoint and exclusion of failure at equality remain open.

