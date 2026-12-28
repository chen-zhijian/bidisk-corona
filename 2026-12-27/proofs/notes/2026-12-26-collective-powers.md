# Collective power transfer and record increases

26 December 2026. Research proof. Use \(A=A(\mathbb D^2)\),
\(F\in A^{1\times m}\) with \(\delta\le |F|\le1\). The length and gap
are fixed. Use (11) of [Moving fibers](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex)
with \(s=S_z=S_w\), and write \(T_{n,m'}=M_{z^nw^{m'}}^*\).
Individual tests are \(\mathcal H_\sigma=\overline{A}^{L^2(\sigma)}\)
for positive finite \(\sigma\) on the torus. No control on its density
or marginal is needed in Sections 1 and 2.

## 1. A simultaneous inequality

Let \(a_i=z^{n_i}w^{m_i}b_i\) be a finite list, \(n_i,m_i\ge0\),
\(b_i\in A,\ \sum_i|a_i|^2\le1\) on the torus. Put \(Y_i=M_{a_i}^*x\).
For fixed integers \(k\ge1,\ \epsilon>0,\ S=\max(1,s+\epsilon)\),
\[
 \left(\sum_i\|Y_i\|^2\right)^{1/2}
 \le S^2\left(\sum_i\|T_{k n_i,k m_i}Y_i\|^2\right)^{1/2}
                    +C_{k,\epsilon}\|M_F^*x\| .                 \tag{C1}
\]
For just one positive index per term one can use \(S\) in place of
\(S^2\), and if all indices in that coordinate are positive then
\(s+\epsilon\) works. The constants also depend on the corona parameters,
never on the number of terms, the powers, or the test.

Indeed for each \(i\) write
\[
 z^{n_i}=F G_i+z^{(1+k)n_i}H_i,\qquad
 w^{m_i}=F J_i+w^{(1+k)m_i}L_i
\]
by (11), using \(G_i=0,H_i=1\) or the analogous convention at zero.
Here \(\|G_i\|,\|J_i\|\le C_{k,\epsilon}'\) in supremum norm, and
\(|H_i|,|L_i|\le S\). Then
\[
 a_i=F B_i+ a_i z^{k n_i}w^{k m_i} H_i L_i,\qquad
 B_i=b_i(w^{m_i}G_i+z^{(1+k)n_i}H_i J_i).
\]
On the torus \(\sum_i|B_i|^2\le (1+S)^2(C_{k,\epsilon}')^2\).
Thus \((M_{B_i}^*M_F^*x)_i\) has the requisite direct sum bound, by
testing against a column and using pointwise Cauchy–Schwarz. This
proves (C1). Also \(\sum_i\|M_F^*Y_i\|^2\le\|M_F^*x\|^2\) by commutation.

In particular if \(\|x\|\le1,\ \|M_F^*x\|\to0\) and \(s\le1\), then
\[
       \sum_i \|(I-M_{z^{k n_i}w^{k m_i}}T_{k n_i,k m_i})Y_i\|^2
                         \longrightarrow0 .                    \tag{C2}
\]
Use the isometry of multiplication by monomials and take the sequence
limit before \(\epsilon\downarrow0\). These estimates also hold with
different bounded ratios \(k_i\) in each slot, by the monotonicity
of the backward shift norm.

## 2. Selecting a test for moving thresholds

Suppose unit \(x\) are singular, that is, \(\|M_F^*x\|\to0\), with
arrays varying freely along the sequence. For any fixed \(0<\tau<1\)
and \(k\ge1\), one can pass to a subsequence and find unit singular
\(y\) and moving nonnegative integers \(n,m'\) for which
\[
 \begin{split}
 \sum_{i:\ n_i>n\ \text{or}\ m_i>m'}\|M_{a_i}^*y\|^2&\le\tau,\\
           \|T_{kn,km'}y\|&\ge\frac{1}{2\max(1,s)^2}.
 \end{split}                                                     \tag{C3}
\]
Here the choice of test can depend on the thresholds sought. They are
the two coordinate maxima in a word of bounded length selected below.
The empty word has maxima zero.

Form the finite tree of words in which each successive index increases
at least one of the previous coordinate maxima. At a word \(v\) use the
vector \(x_v=M_{a_v}^*x\), where \(a_v\) is the product of the listed
functions. At depth \(d\), let \(A_d=\sum_{|v|=d}\|x_v\|^2\).
Then \(A_0=1\) and
\[
 A_d\le\sup_{\mathbb T^2}\sum_{|v|=d}|a_v|^2
                 \le 2^d/\lfloor d/2\rfloor! .                 \tag{C4}
\]
For a specified assignment of each step to an increasing coordinate,
the indices at its positions assigned to the more frequent coordinate
are strictly increasing in that coordinate. In the unrestricted
product sum the proportion meeting that ordering is at most the
reciprocal factorial of the number of those positions, by permutation
symmetry. Ties only decrease this bound. Sum over assignments.

Stop a word if its total child mass is at most \(\tau\|x_v\|^2\).
Writing \(B_d\) for the mass of stopped words at depth \(d\) in the
full tree, \(A_{d+1}\ge\tau(A_d-B_d)\). Choose a fixed \(D\) with
\(2^D/\lfloor D/2\rfloor!<\tau^D/2\). Then
\(\sum_{d<D} B_d/\tau^d\ge1/2\). The mass of stopped words at depths
below \(D\) is bounded below by a positive constant depending only
on \(\tau\). On a subsequence one depth supplies such mass.
At that depth discard the words for which
\(\|M_F^*x_v\|>\sqrt{\|M_F^*x\|}\|x_v\|\). Their mass is at most
\(\|M_F^*x\|\) by adjoint commutation and contractivity of the
product array. In the zero-error case there are none.

Apply (C1) to the remaining stopped words with \(n_v,m_v\) their
two coordinate maxima. Indeed \(a_v\) is divisible by the product
of these powers even when the two maxima are at different positions.
By taking \(\epsilon\) sufficiently small, the lower bound for total
mass ensures that some nonzero \(x_v\) has the second inequality in
(C3) upon normalization. The first is the stop condition. This
proves (C3).

By a diagonal choice one can achieve a first bound \(o(1)\) and the
second bound simultaneously for every fixed \(k\) along a subsequence.
If \(s\le1\) the second bound can then be replaced by convergence to
one, by (C2) and the same mass argument. None of this compares the
new tests with the original \(x\) in norm.

## 3. A conditional consequence for rectangular bands

Assume \(s\le1\), individual regularity of the measures as in
[Physical projections](2026-12-26-physical-projections.md), and use
\(\mathcal K,\pi\) as in
[Scalar localization](2026-12-26-scalar-localization.md).
Suppose \(a_i\) have the support and norm assumptions of Section 1
and are polynomials of bidegrees at most \((C n_i,C m_i)\).
If \(n_i=0\) require independence of \(z\), and likewise for \(m_i=0\).
Let \(d_i\) be another polynomial array with the same **upper** degree
bounds and \(\sum_i|d_i|^2\le1\). Then
\[
      \pi\left(\sum_i a_i d_i\right)
        \ \text{belongs to the center of }C^*(\pi(g):g\in\ell^\infty A).
                                                                  \tag{C5}
\]
Array lengths and degree pairs can vary without bound.

Work in the collective singular space \(\mathcal K'\) on the direct
sums. Let \(\mathcal L\) be its intersection with the ranges of all
diagonal tail projections at \((k n_i,k m_i)\) for fixed \(k\ge1\).
Here the ranges are in the ultraproduct. On this space the diagonal
backward shifts by \((k n_i,k m_i)\) act unitarily with inverses the
corresponding multiplications, and both commute with all repeated
scalar actions. Indeed the one-coordinate results (P12)–(P14) apply
collectively, by the squared-error argument in Section 4 of Scalar
localization. The corresponding one-coordinate projections commute
on \(\mathcal K'\). The intersection of the one-coordinate tails
equals the joint tail on this space. To see the latter assertion,
a vector in both one-coordinate tails can be shifted back by the
first power while staying in the second tail by (P14), and recovered
by the forward shift. These arguments include zero powers.

The contraction \(\Pi_a:x\mapsto(M_{a_i}^*x)_i\) maps \(\mathcal K\)
to \(\mathcal L\) by (C2) and intertwines the scalar actions. Choose
a fixed integer \(l>C+1\), set \(Z_i=z^{l n_i} w^{l m_i}\), and
write \(\widehat f_i=Z_i\bar f_i\) on the torus for either list
\(f=a,d\). These are analytic polynomials. For \(y\in\mathcal L\)
the adjoint is
\[
                \Pi_a^* y=\sum_i a_i y_i
                    =\sum_i M_{\widehat a_i}^* M_{Z_i} y_i.
\]
Indeed the latter expression lies in \(\mathcal K\) and intertwines
the repeated scalar actions in reverse. The diagonal shift preserves
\(\mathcal L\), and the sum of adjoints is contractive by the array
norm and preserves singularity by commutation. This verifies the
adjoint assertion without dropping a needed orthogonal projection.
Thus \(\Pi_a\) and its adjoint intertwine both the scalar actions
and their adjoints. The same holds for \(\Pi_{\widehat d}\), which
meets the hypotheses for \(a\) with constant \(l\).
Finally, for \(y\in\mathcal L\),
\[
            \sum_i M_{d_i}^* y_i
                 =\Pi_{\widehat d}^*\operatorname{diag}(M_{Z_i}^*)y .
\]
On the full range of the diagonal multiplication by \(Z_i\) this is
the identity \(\bar d_i Z_i=\widehat d_i\) in each component.
The errors on the orthogonal complement tend to zero in direct sum
norm before the bounded summations. Applying to \(y=\Pi_a x\)
establishes (C5), since the product belongs to the generated algebra
and commutes with it.

Even when the array is long, (C2) controls the entire discarded mass.
The argument has not produced such a bounded array decomposition
of an arbitrary bidisk row. Centrality by itself also does not give
the pointwise bidisk lower bound for an arbitrary polynomial array.

