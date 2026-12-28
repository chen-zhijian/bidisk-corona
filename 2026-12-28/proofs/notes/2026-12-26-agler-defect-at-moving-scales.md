# The Agler defect at two moving scales

26 December 2026, working proof. The algebra row \(F\) has fixed
length \(m\), with \(\delta\le |F|\le1\) on the closed bidisk.
Write \(U_z,U_w\) for the commuting isometries of multiplication on
\(\mathcal H_\sigma=\overline{\mathcal A}^{L^2(\sigma)}\),
\(T_p=U_p^*\), \(D_p=I-U_pT_p\), \(p=z,w\).
Operator projections used below need not commute on the full spaces.

## 1. An unconditional isometric identity

Use an Agler decomposition with analytic Hilbert rows \(A,B\),
\[
 1-F(z,w)F(a,b)^*=(1-z\bar a) A(z,w)A(a,b)^*
                     +(1-w\bar b)B(z,w)B(a,b)^*.                \tag{AG1}
\]
For clarity this follows from the two-contraction von Neumann
inequality of Andô. On finitely many distinct points the cone of
right sides with positive semidefinite Gram matrices is closed by the
bounds on the diagonals, and contains positive matrices by the scalar
Szegő kernel. A separating real functional would give a positive
semidefinite Gram form on coefficient vectors in which the two
conjugate coordinate diagonals are contractions. After quotient by
the null space these commute. The direct sum of the actions of
\(\overline{F_i}\) on the all-ones vector would have squared norm
larger than that of the vector, contradicting simultaneous unitary
dilation and the scalar row bound. More explicitly, take the Gram
entries so that the functional on \(cc^*\) is \(\|\bar c\|^2\) in
this form. Use uniform polynomial approximation on the bidisk.
On a countable dense set take a diagonal subsequence, then realize
the limiting Gram kernels by row vectors. To check analyticity use
the isometry from the span of columns
\((1,\bar z A^*,\bar w B^*)^{\mathsf T}\) to the corresponding
\((F^*,A^*,B^*)^{\mathsf T}\) given by (AG1), extended by zero on
its orthogonal complement. The last two blocks can be solved by
a geometric series on compact subbidisks. This supplies the desired
analytic rows on the whole bidisk by conjugating back.

For \(F\) polynomial of coordinate degrees \(d,e\) with boundary
norm one, both rows can be taken finite and polynomial.
Indeed let \(a_{ij},b_{ij},c_{ij}\) be the squared coefficient norms
of \(A,B,F\). Comparing diagonal coefficients in (AG1), summing
over \(0\le i\le n,0\le j\le k\) gives
\[
 1-\sum_{i\le n,j\le k}c_{ij}=\sum_{j\le k} a_{nj}
                                      +\sum_{i\le n} b_{ik}.
\]
For \(n\ge d,k\ge e\) both sums vanish. Hence \(A\) has no term
with \(i\ge d\), \(B\) none with \(j\ge e\). Above \(j=e\) the
coefficient identity now reads \(a_{ij}-a_{i-1,j}=0\),
and similarly beyond \(i=d\) for \(b\). Thus the degree bounds
are \((d-1,e)\) and \((d,e-1)\), interpreting a negative degree
as the zero row. Take the spans of the remaining coefficients.

Write \(g_{r,s}(z,w)=g(rz,sw)\) and define
\[
 \begin{split}
 Y_{r,s}&=(F_{r,s},\sqrt{1-r^2}\,A_{r,s},
                          \sqrt{1-s^2}\,B_{r,s}),\\
 Z_{r,s}x&=(r D_z M_{A_{r,s}}^*x,sD_w M_{B_{r,s}}^*x).
 \end{split}
\]
Use diagonal projections on the output components.
For \(0\le r,s<1\) we have \(\delta\le|Y_{r,s}|\le1\) throughout,
with equality to one on the torus, and
\[
     \|x\|^2=\|M_{Y_{r,s}}^*x\|^2+\|Z_{r,s}x\|^2.               \tag{AG2}
\]
This follows by comparing the coefficients of (AG1) at the dilated
points and placing the analytic powers of the shifts to the left of
their adjoints. All series after dilation converge absolutely in
operator norm. In particular
\(I-r^2 U_zT_z=(1-r^2)I+r^2D_z\) accounts for the two \(A\)
terms. For polynomial inner rows (AG2) holds up to \(r=s=1\).
The same norm identity holds for complex dilations with absolute
values in the two square roots.

For each fixed \(F,\sigma\) with \(\sigma\) regular (positive
density bounded above and below), bounded analytic columns in
the weighted Hilbert ball remain bounded in ordinary \(H^2\).
The two scaled extra rows vanish in Hilbert-row norm locally as
\(r,s\to1\) by the diagonal of (AG1), and remain bounded by one.
Their products with varying bounded columns therefore tend weakly to
zero, by evaluations and equivalence of Hilbert norms. As in
[Two squares, (IC4)](2026-12-26-two-squares-and-inner-rows.md),
\(b_K(Y_{r,s},\sigma)\to b_K(F,\sigma)\) at each fixed \(K\).
Here an infinite row uses the Hilbert closure, or finite truncations
with arbitrary accuracy for each fixed pair \(r,s<1\).

## 2. A uniform estimate on singular sequences

Assume from now on \(S_z\le1\) for \(m,\delta\), and consider any
sequence (P1) from [Physical projections](2026-12-26-physical-projections.md).
Thus \(x\) is bounded by one in its regular test space, with
\(\|M_F^*x\|\to0\); all data may vary. Choose \(r,s<1\) arbitrarily,
\(N=\lceil(1-r)^{-1}\rceil\), \(M=\lceil(1-s)^{-1}\rceil\).
Take high projections \(E=U_z^N T_z^N\), \(G=U_w^M T_w^M\).
Let \(x_{HH}=EGx,\ x_{HL}=E(I-G)x,\ x_{LH}=(I-E)Gx,\)
\(x_{LL}=(I-E)(I-G)x\). By (P11)–(P14) they are asymptotically
orthogonal singular vectors, and reversing the order costs \(o(1)\).
We have
\[
 \boxed{\quad
 \|x_{LL}\|^2-o(1)\le\|Z_{r,s}x\|^2
 \le\|x_{LL}\|^2+(1-\delta^2)
             (\|x_{HL}\|^2+\|x_{LH}\|^2)+o(1).\quad}             \tag{AG3}
\]
All errors are uniform over the moving scales and the decomposition.
The mixed terms have the more precise formula in Section 3.

For the upper bound apply (L8) and its two-variable version in
[Scalar localization](2026-12-26-scalar-localization.md) to \(F_{r,s}\)
on each mixed piece. For the high-high piece the adjoint of the
**whole** \(Y_{r,s}\) agrees up to \(o(1)\) with physical multiplication
by \(Y_{r,s}^*\). Indeed its coordinate angular derivatives in row norm
are \(O(N),O(M)\), by the Cauchy bound for \(F\) and
\(\|A(z,w)\|\le (1-|z|^2)^{-1/2}\),
\(\|B(z,w)\|\le (1-|w|^2)^{-1/2}\) on slightly larger subbidisks.
Convolve with squares of Fejér kernels as in (L8) to approximate
in sup norm to fixed accuracy by polynomials of degrees \(C N,C M\).
The high-high vector is in the range of \(U_z^{\lceil CN\rceil}
U_w^{\lceil CM\rceil}\) up to \(o(1)\) for every such fixed \(C\).
Indeed the tails are unchanged by fixed integer multiples by (P3),
and \(T_z^{\lceil CN\rceil}\) preserves the high \(w\) piece
by (P14). Apply the two shifts back. On this range the adjoint
of the polynomial agrees with physical multiplication by its
conjugate transpose. Now decrease the accuracy to zero.
Since \(Y_{r,s}\) has boundary norm one this gives
\(\|M_{Y_{r,s}}^*x_{HH}\|^2=\|x_{HH}\|^2+o(1)\).

The original block \(F_{r,s}\) kills the low-low piece by (L8).
For \(\sqrt{1-r^2}A_{r,s}\) the low \(z\) piece alone suffices.
If \(N\) stays bounded that piece vanishes. Otherwise, for fixed
\(0<c<1/4\), it lies in degrees \(<L=\lfloor cN\rfloor\)
up to \(o(1)\). Retain frequencies through \(L\) with a smooth
cutoff supported through \(2L\), of bounded convolution norm.
The removed part is divisible by \(z^L\). For the retained part
first take the \(z\) radius \(t=e^{-1/L}\), where its scaled norm
is \(O(\sqrt{L/N})\) by (AG1). Passing to radius \(r\) costs at
most \(\max(1,(r/t)^{2L})\le e^2\) by the exterior polynomial
maximum principle, applied on scalar pairings. Let \(c\downarrow0\).
The \(w\) argument is identical. Finally, (P14) keeps the four
output components asymptotically orthogonal for \(M_{Y_{r,s}}^*\).
All statements for varying Hilbert rows follow by taking finite
coordinate projections approximating the compact row image for
each test, since the estimates are independent of length.
This proves (AG3) by (AG2).

## 3. Exact mixed contribution in a two-step limit

Fix an integer \(k\ge1\) and take \(L=kN\) and all \(L\)-th
roots of unity \(\omega_j\). Put
\[
 b_j(z)=L^{-1}\sum_{d=0}^{L-1}(\bar\omega_j z)^d,\qquad
   y_j=M_{b_j}^*x_{HL}.
\]
Use \(Y_j(t)\) for the \(w\)-Wold functions of \(y_j\), and put
\(\ell(t)=\log(1/|t|^2)\), \(dA=dx\,dy/\pi\). Then
\[
 \begin{split}
 \|Z_{r,s}x_{HL}\|^2={}&
 \sum_j\int_{\mathbb D} s^2(1-|t|^2)\|B(r\omega_j,st)\|^2
                   \ell(t)\|Y_j'(t)\|^2dA(t)\\
 &\qquad+O(k^{-1/2})+o_k(1).                                    \tag{AG4}
 \end{split}
\]
First take the sequence limit with \(k\) fixed, then let \(k\) increase.
The same formula for \(LH\) exchanges \(z,w\), \(r,s\), \(A,B\).
Equations (AG2)–(AG3) show that the squared norms for the four pieces
add up to the squared norm on \(x\), up to \(o(1)\).

In detail, the map \(\mathcal B x=(M_{b_j}^*x)_j\) is contractive
by \(\sum|b_j|^2=1\) on the circle. On high \(z\) it is isometric
up to \(o_k(1)\) by (P3). The same applies to its diagonal copies
on \(M_{Y_{r,s}}^*x_{HL}\) by (P14) at \(L\).
The difference between the latter list after \(\mathcal B\) and
\((M_{Y_{r,s}(\omega_j,\cdot)}^* y_j)_j\) has squared norm at most
\[
 \sup_{\mathbb T^2}\sum_j |b_j(z)|^2
       |Y_{r,s}(z,w)-Y_{r,s}(\omega_j,w)|^2\le C/k .
\]
Use the angular derivative bound, \(|b_j|\le\min(1,C/(L d_j))\)
where \(d_j\) is angular distance, and sum in intervals of width
\(1/L\), breaking at \(1/N\). This is the row-valued argument of (L7).

Apply (P10) to each disk row \(Y_{r,s}(\omega_j,\cdot)\) on \(y_j\).
The errors sum to \(o_k(1)\) because the total squared adjoint error
for the list is \(o(1)\), by commutation and contractivity of
\(\mathcal B\). For fixed error threshold the total squared norms of
components exceeding it after normalization tend to zero; on the
others use uniformity on unit inputs, then decrease the threshold.
The sum of the derivative energies without the disk weights is
\(\|x_{HL}\|^2+o_k(1)\), by the same argument with (P3) and Green.
Now (AG1) gives
\[
 1-|Y_{r,s}(\omega_j,t)|^2
               =s^2(1-|t|^2)\|B(r\omega_j,st)\|^2.
\]
Subtract in (AG2) to get (AG4). These are moving-cut estimates.
They do not sum the errors over an increasing number of scales.
In particular (AG3) does not exclude failure at \(S_z=1\).

