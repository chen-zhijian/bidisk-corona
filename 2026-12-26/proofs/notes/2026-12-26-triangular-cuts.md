# Cutting the triangular tests and a limitation of comparison with product spaces

26 December 2026. Working results. The gap remains the Euclidean gap
\(\delta\le |F|\le1\) for the length \(m\) parent on the closed bidisk.
Use [the finite tests](2026-12-26-triangular-tests.md), including its
notation (T1)–(T10). The comparisons below are sufficient conditions.
The obstruction in Section 3 concerns the method, not the corona bound.

## 1. Prefixes and positive matrices

In (T1) allow infinite Hardy time, extending a finite adjoint input by
zero. Write \(y\) for this input, \(h=M_{F(t^M,C(t))}^* y\),
\(Y=D y,\ H=D^{\oplus m}h\) with \(D=\operatorname{diag}(t^i)\).
Use subscripts for Taylor coefficients, and \(E_j\) for the span
of \(e_0,\ldots,e_{\min(j,d-1)}\) in \(\mathbb C^d\), \(j\ge0\).
Thus \(Y_l\in E_l\). There is a constant \(K=K(m,\delta)\) such that
for every positive semidefinite matrix \(Q\) with
\[
                \operatorname{ran} Q\subset E_j,\qquad
                S Q S^*\le Q
\]
one has
\[
 \sum_{l\ge j}\langle QY_l,Y_l\rangle
     \le K^2\sum_{l\ge j}\langle Q^{\oplus m}H_l,H_l\rangle .    \tag{J1}
\]
In particular take \(Q=P_{E_j}\). This covers the part of the
triangular array lying in the whole rectangle \(i\le j\le l\).

For the proof, factor \(SQ^{1/2}=Q^{1/2}T\) with a contraction \(T\).
Indeed \(Q^{1/2}v\mapsto Q^{1/2}S^*v\) is contractive, and extending by
zero on the orthogonal complement and taking the adjoint gives \(T\).
The operator \(f\mapsto t^j Q^{1/2} f\) maps \(H^2(\mathbb C^d)\)
to the constrained space \(D H^2(\mathbb C^d)\). It intertwines the
pair \((t^M,tT)\) with the restriction of \((t^M,tS)\) there.
The unconstrained row \(F(t^M,tT)\) admits a right inverse of norm
at most \(K\) by Section 2 of
[the polynomial remainder note](2026-12-26-clustered-directions.md).
Equivalently its adjoint has lower bound \(1/K\). Apply that bound
after the adjoint of the intertwiner. Its squared norm on \(Y\) is
exactly the left side, and the corresponding expression on \(H\)
is the right side without \(K^2\).

For example, sum (J1) for the full prefix projections over all \(j\ge0\).
An entry of \(y_i\) of time degree \(k\) becomes an entry of \(Y\)
at \(l=i+k\). It is counted \(k+1\) times. Thus, in the original
time coordinates, one has
\[
           \sum_{k\ge0}(k+1)\|y_k\|^2
           \le K^2\sum_{k\ge0}(k+1)\|h_k\|^2 .                  \tag{J2}
\]
For infinite time the sums can be infinite. This weighting cannot be
silently removed.

Here is a sufficient criterion for a uniform unweighted bound.
If \(Q_j\) satisfy the hypotheses of (J1) at their respective indices,
\(\sum_j Q_j\le B I\), and
\[
             \sum_{j\le l}Q_j\ \ge c P_{E_l}\qquad(l\ge0),       \tag{J3}
\]
then \(\|y\|\le K\sqrt{B/c}\|h\|\). Simply sum (J1).
For instance take \(Q_j=\sum_{k\ge0}S^ke_je_j^*S^{*k}\) for \(j<d\),
zero afterwards. Then \(c=1\) and \(B=\|\sum S^k S^{*k}\|\).
This is uniform for classes with bounded \(B\).
Already for \(S e_j=e_{j-1}\) for \(j\ge1\), \(Se_0=0\),
any choice in (J3) forces \(B\ge dc\). In fact the \(j,j\)
entry of \(Q_j\) must be at least \(c\) and \(S^j Q_j S^{*j}\le Q_j\)
puts at least that much on the first entry too.
In this example \(C(t)=t^2 S\) so the unconstrained estimate applies
directly to \(F(t^M,C(t))\).

## 2. Allowing analytic comparison operators

Consider the more flexible comparison
\[
 C(t) B_\alpha(t)=B_\alpha(t)\,\psi_\alpha(t,T_\alpha),\qquad
     \sum_\alpha M_{B_\alpha} M_{B_\alpha}^*\le I .              \tag{J4}
\]
Here \(T_\alpha\) are fixed finite-dimensional contractions,
\(\psi_\alpha\) are scalar bidisk algebra functions of norm \(\le1\),
and \(B_\alpha\) are bounded analytic operator functions into
\(\mathbb C^d\) with the corresponding finite-dimensional source
spaces. One can first take finite subfamilies. Boundary evaluation
of the row operator by normalized Hardy kernels gives
\(\sum_\alpha B_\alpha(t) B_\alpha(t)^*\le I\) almost everywhere.
The inequalities for any full family below follow by finite sums.

This comparison would be sufficient for the full estimate if
\[
 \sum_\alpha \|M_{B_\alpha}^* y\|^2\ \ge c\|y\|^2             \tag{J5}
\]
with uniform \(c>0\). Replacing the right side by \(c\|P_My\|^2\)
would even give a uniform exact initial-block bound.
Indeed the unconstrained adjoint bound holds for
\(F(t^M,\psi_\alpha(t,T_\alpha))\), by the same product quotient proof
applied to the parent \(F(t^M,\psi_\alpha(t,u))\). Use the adjoints
of (J4) on the row, square and sum. The maps used in (J1) are included
in this scheme after undoing \(D\) and a common normalization.

## 3. Lacunary jumps prevent even coverage at time zero

Let \(n\ge2\), \(A_j=2(2^j-1)\), \(0\le j<n\), and
\(i_j=A_j-j\). Embed the active chain at positions \(i_j\) in a
matrix of dimension \(d=i_{n-1}+1\). Put
\[
      S e_{i_j}= e_{i_{j-1}}\quad(j\ge1),\qquad
      S e_k=0\quad\text{on all other inputs}.
\]
This is a strictly upper triangular partial isometry. On the active
positions \(C(t)e_{i_j}=t^{A_j-A_{j-1}}e_{i_{j-1}}\).
For **every** family (J4), with an absolute \(C_0\),
\[
 \boxed{\displaystyle
  \sum_{j=0}^{n-1}\sum_\alpha
       \|M_{B_\alpha}^*(1\otimes e_{i_j})\|^2
                   \le C_0\log(2n).}                            \tag{J6}
\]
Thus (J5) is impossible with uniform \(c>0\) even when restricted
to constant functions. The exponent \(M\) is arbitrary, and can
be arbitrarily large compared with \(d\).

### A scalar inequality

For any measurable \(v:\mathbb T\to\overline{\mathbb D}\),
\[
 \sum_{j<n}\left\|\int t^{-A_j}v(t)^j f(t)\,dm(t)\right\|^2
                  \le C_0\log(2n)\int\|f(t)\|^2dm(t)            \tag{J7}
\]
for Hilbert space valued \(f\). The scalar estimate suffices by
orthonormal expansion. By duality it follows from
\[
 \int \sup_{|u|\le1}\left|\sum_{j<n} c_j t^{-A_j}u^j\right|^2dm(t)
                  \le C_0\log(2n)\sum_{j<n}|c_j|^2 .
\]
Assume the coefficients have squared sum one. On the circle a grid
of \(O(n)\) equally spaced points controls this supremum up to factor
two by Bernstein's polynomial inequality and the maximum principle.
For each such point discard the common unimodular factor \(t^2\).
The remaining successive terms are \(c_j u^j t^{-2^{j+1}}\).
Conditionally on \(t^{2^{j+2}}\), the two square roots have equal
probability and later terms are measurable. Hence the conditional
exponential moment of the real part at real parameter \(a\) is
bounded by \(\exp(a^2|c_j|^2/2)\) using the elementary hyperbolic
cosine inequality. Iterate from the first term onwards. Apply the
same argument to the imaginary part and to both signs. The probability
that the grid maximum exceeds \(s\) is bounded by
\(\min(1,C_1 n\exp(-s^2/4))\). Integration of this bound for the
squared maximum proves (J7).

### Applying the scalar inequality

Fix one comparison, omit \(\alpha\), and write \(b_j=e_{i_j}^*B\).
On the boundary (J4) implies
\[
             b_j(t)=t^{-A_j} b_0(t)\psi(t,T)^j .
\]
There are no other terms in the corresponding active rows.
The constant-input squared norm of the adjoint is \(\|b_j(0)\|^2\).
Dilate the fixed contraction \(T\) to a unitary \(U\) by an isometry
\(J\), so that \(\psi(t,T)^j=J^*\psi(t,U)^j J\) by polynomial
approximation in the second variable. In taking the mean of \(b_j\),
drop the final contraction \(J\) for an upper bound. In a spectral
representation of \(U\) apply (J7) to the field of rows
\(b_0(t)J^*\) with the scalar \(v(t)=\psi(t,\lambda)\) at each
spectral point \(\lambda\). Fubini and the isometry give
\[
       \sum_{j<n}\|b_j(0)\|^2
            \le C_0\log(2n)\int\|b_0(t)\|^2dm(t).
\]
Equivalently apply (J7) to the adjoint vectors with conjugated
scalars and frequencies, for which the same proof works.
Sum over \(\alpha\) using the first active diagonal entry of (J4)
on the boundary. This proves (J6).

**Limitation.** Even when (J6) holds, a corona solution can use the
individual data \(F\), and one only needs to test vectors with small
adjoint error for (T10). Constant vectors in this example actually
have adjoint gap \(|F(0,0)|\ge\delta\). The example rules out one
uniform comparison of the entire space, including any weighted
version of (J1) coming from (J4). It provides no singular sequence.
