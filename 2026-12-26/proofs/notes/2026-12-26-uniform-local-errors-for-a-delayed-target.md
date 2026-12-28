# Uniform local errors for a delayed target

26 December 2026. Approximation. The result here is a
consequence of
[Ambient approximation](2026-12-26-ambient-approximation-for-product-probabilities.md),
(AP1). There is one column simultaneously for all
centers, including those varying with the first coordinate.

Let \(F\) be a bidisk algebra row of length \(m\) with
\(\delta\le|F|\le1\) throughout the closed bidisk. For
\(n\ge0,\ M\ge2,\ 4\le p<\infty\), there is a bidisk
algebra column \(Y\) with
\[
  \|Y\|_\infty\le CM,\quad R=w^n-FY,\quad\|R\|_\infty\le C,
 \qquad \sup_{z,u\in\mathbb T}
 \left(\int |R(z,w)|^2 J_{n+1}(w/u)\,dm(w)\right)^{1/2}
                          \le C_p M^{-p/2},                     \tag{UL1}
\]
where \(J_L(e^{it})=L/(1+L|t|)^2,\ |t|\le\pi\).
The constants allow dependence on \(m,\delta\).

Use \(L=n+1\), and the polynomials of (LM2) from
[Local product measures](2026-12-26-localized-product-measures.md)
in \(w\). In particular for the \(L\)-th roots \(u_j\)
there are nonnegative trigonometric polynomials \(\psi_j\)
of degree \(\le n\) such that
\[
     \sum\psi_j=1,\qquad
       \psi_j(w)\le C(1+L\,{\rm dist}(w,u_j))^{-6}.
\]
Indeed take the normalized sixth powers of absolute
geometric sums of length \(\lfloor n/3\rfloor+1\) at these
rotations. The sum is constant by the degree and is at
least one with each geometric sum divided by its length.
For each \(j\) apply (AP1) with the normalized probability
\(J_L(w/u_j)dm(w)/\int J_L dm\), obtaining \(G_j\).
Put \(Y=w^n\sum_j\psi_j G_j\). This is analytic and the
two ambient bounds follow by convexity. By the triangle
inequality for angular distance,
\[
 J_L(w/u)\psi_j(w)
      \le C(1+L\,{\rm dist}(u,u_j))^{-2}J_L(w/u_j).
\]
Use convexity of the square, apply (AP1) and sum the
uniformly bounded series over the grid. This proves
(UL1). In particular the error for a Poisson probability
of radius \(1-1/T\), centered anywhere, is bounded by
\[
      C_p \max(1,\sqrt{T/(n+1)})M^{-p/2}                        \tag{UL2}
\]
when \(T\ge n+1\). For \(1\le T<n+1\), convolve the
Poisson kernel at radius \(1-1/(n+1)\) with a suitable
Poisson kernel to get the bound with factor one.
For \(T\ge n+1\) use the comparison with \(J_T\) and
\(J_T\le (T/(n+1))J_{n+1}\).

For any algebra residual \(r=1-FU\), use a smooth
coefficient cutoff \(P_n\) in \(w\), equal to one
through degree \(n\), zero from \(2n\), with uniform
kernel first norm. At \(n=0\) use just the constant term.
Write
\[
  U'=U+Y(r-P_n r)/w^n,\qquad
  1-FU'=P_n r+ R\,w^{-n}(r-P_n r).                               \tag{UL3}
\]
The quotient belongs to the algebra. On each first
boundary or interior fiber the new residual supremum
is at most an absolute constant times the old one
(with the fixed parent parameters). At every point of
the first disk where the old fiber residual vanishes
identically, the new one does too. The column bound
can grow with \(M\), while the residual bound does not.
Formula (UL3) is used in the last conditional-width
calculation. The power in (UL1) cannot be canceled
inside the analytic algebra.
