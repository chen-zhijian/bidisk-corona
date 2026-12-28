# An exact norming law and two complementary defects

26 December 2026. Work with a fixed algebra row \(F\),
\(\delta\le |F|\le1\) on the closed bidisk. Denote by \(K\) the
infimum of the uniform Euclidean norms of algebra columns solving
\(FG=1\), and put \(\lambda=1/K>0\). Finiteness for each individual
row follows from the maximal ideal theorem. All projections below
are exact. The measure provided here need not be regular and the
limiting extremizing column need not belong to the bidisk algebra.

## 1. Exact attainment in one weighted analytic space

There is a probability \(\sigma\) on the torus with
\(\inf_{Fg=\lambda}\int |g|^2d\sigma=1\) for algebra columns.
Use (H1) of [Hankel cuts](2026-12-26-hankel-cuts.md) for a fixed row,
let the separation slack tend to zero and use weak compactness
against each fixed solution. Equivalently separate directly from the
open set strictly below one. This weighted infimum is unchanged in
\(\mathcal H^m\), \(\mathcal H=\overline{\mathcal A}^{L^2(\sigma)}\).
Approximate by algebra columns then correct by one fixed algebra
inverse. Let \(g\in\mathcal H^m\) be the unique minimizer. Any
algebra \(g_i\) with \(Fg_i=\lambda,\ \|g_i\|_\infty\to1\)
satisfies
\[
 \|g_i-g\|^2=\|g_i\|^2-1\to0,\qquad |g|=1\quad\sigma\text{-a.e.}
                                                                    \tag{EN1}
\]
Indeed \(|g|\le1\) by an a.e. subsequence and its norm is one.
The multiplier \(M_g\) is an isometry into \(\mathcal H^m\).
The multipliers of \(g_i\) and their adjoints converge strongly to
those of \(g\), using the uniform bound and bounded test functions
in the ambient \(L^2\) followed by compression.

Write \(A=M_F M_F^*\), \(\mathcal R=\ker M_F\) on the analytic
column space and \(D=(I-P_\mathcal R)M_g\). Then
\[
 \begin{split}
  &\lambda^2 I\le A\le I,\qquad
      D=\lambda M_F^* A^{-1},\qquad D^*D=\lambda^2 A^{-1},\\
  &D1=g,\qquad A1=\lambda^2 1,\qquad M_F^*1=\lambda g .
 \end{split}                                                       \tag{EN2}
\]
Use \(M_F M_g=\lambda I\) for the first lower bound and use the
unique solution orthogonal to the kernel for \(D\). The contraction
\(D\) attains its norm on 1, hence \(D^*D1=1\). These facts imply
the last two identities. In particular
\(\int F Y\,d\sigma=\lambda\langle Y,g\rangle\) for all analytic
columns. Here the inner product is linear in its first entry.

## 2. Complementary Agler terms

For every \(x\in\mathcal H\) one has
\[
 \begin{split}
 (1-\lambda^2)\|x\|^2
 &=\langle (I-A)x,x\rangle+
    \|(I-M_g M_g^*)M_F^*x\|^2,\\
 \|(I-M_gM_g^*)M_F^*M_a^*1\|^2
 &=\lambda^2\left(\|M_a^*g\|^2-\|M_a^*1\|^2\right)
                 \le\lambda^2\|a\|_\infty^2,\quad a\in\mathcal A .
 \end{split}                                                       \tag{EN3}
\]
The second summand vanishes at \(x=1\), and the second identity
uses (EN2) and adjoint commutation. For rows \(a\) with a common
pointwise square bound, the estimates can be summed over entries
with that same square bound by compression of multiplication.
The first summand is the Agler defect (AG2) of
[Agler defect at moving scales](2026-12-26-agler-defect-at-moving-scales.md)
at the boundary for polynomial inner rows. For arbitrary algebra
rows it is the limit, as \(r,s\uparrow1\), of the *sum* of
the \(Z\) term and the two scaled \(A,B\) terms from (AG2).

There is also a positive Agler decomposition for the second
summand. Choose \(g_i\) as in (EN1), \(c_i=\|g_i\|_\infty\),
\(u_i=g_i/c_i\). The matrix kernel
\(I_m-u_i(z,w)u_i(a,b)^*\) has a decomposition (AG1) with
matrix-valued factors. For the finite point proof one separates
block matrices and uses the same commuting contractions, with
a distinguished vector for each of the \(m\) output coordinates.
The joint dilation bounds the norm of the sum
\(\sum_k \overline{u_{i,k}}(T_1,T_2)\xi_k\) by
\((\sum_k\|\xi_k\|^2)^{1/2}\), where bars conjugate polynomial
coefficients. This contradicts strict separation. The Gram space
construction and compact extension are unchanged. Sandwiching by
\(F(z,w)\) and \(F(a,b)^*\) gives the kernel
\[
                  F(z,w)F(a,b)^*-\lambda^2/c_i^2 .
\]
Here positivity means the two Gram kernels in the Agler formula
are positive. The displayed difference itself need not be a
positive kernel. Evaluate the hereditary identity at \(rU_z,sU_w\)
as in (AG2), including all scaled and projection terms. First
take \(r,s\uparrow1\) at fixed \(i\), using uniform convergence of
\(F,u_i\), then take \(i\to\infty\). The resulting quadratic form
is \(A-\lambda^2 I\), giving exactly the second term of (EN3).
No bound uniform in the degree or in the rate of radial convergence
is asserted.

## 3. A scalar compression for inner pairs

If \(m=2\) and \(|F|=1\) on the torus, set
\(R=(-F_2,F_1)^{\mathsf T}\), \(u=R^*g\).
Then \(\mathcal R=M_R\mathcal H\) with \(M_R\) isometric.
The kernel equality follows from an algebra inverse by the
two-component determinant formula. Pointwise
\[
 g=\lambda F^*+uR,\qquad |u|^2=1-\lambda^2,\qquad u\perp\mathcal H .
\]
Let \(T=P_\mathcal H M_u|_\mathcal H=M_R^*M_g\) and
\(H=(I-P_\mathcal H)M_u|_\mathcal H\), using ambient
multiplication. Then
\[
 \boxed{\quad A=\lambda^2(I-T^*T)^{-1},\quad
 H^*H=\lambda^2(A^{-1}-I),\quad T1=0 .\quad}                       \tag{EN4}
\]
Indeed \(D^*D=I-T^*T\). Exchanging the columns \(g,R\)
and rotating gives, for \(J=(-g_2,g_1)\),
\[
                M_J M_J^*=\lambda^2(I-TT^*)^{-1}.
\]
Use \(JR=\lambda\), \(|g|=1\), and the inverse matrix with
columns \(g,R\) on \(\mathcal H^2\), whose determinant is
\(\lambda\). The kernel of \(M_J\) is exactly \(M_g\mathcal H\).
The spectra away from the bottom value \(\lambda^2\) thus
correspond by polar decomposition. A bottom eigenvector for the
second operator requires \(\ker T^*\ne0\), which has not been
established. The hypothesis of two entries is significant.
The inner completion in (IC4) adds two further entries.
