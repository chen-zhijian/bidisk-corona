# A pair symbol for general rows of length two and a test on its spectral tails

26 December 2026. Approximation. All identities refer to one algebra
pair \(F=(f_1,f_2)\) with \(\delta\le |F|\le1\) on the closed
bidisk, and hold with arbitrary torus probabilities \(\sigma\). Write
\(A=A(\mathbb D^2),\ H=\overline A^{L^2(\sigma)}\),
\(J_F=(-f_2,f_1)^t,\ s=|F|^2,\ p=F^*/s\). Here \(s\) is a
function, unrelated to the number \(S_z\). This refines the use of a
scalar symbol in [033, §6], [036, §6] and [060, §6] of the
[dated collection](../../output/pdf/bidisk-corona-2026-12-24/notes)
and [the homogeneous test](2026-12-26-riesz-projection.md). In
particular the input can change when approximating 1 at finite budget.

## 1. A sum of determinants without the nonlinear recurrence

Take any algebra inverse \(G\) of \(F\), available for this
individual row, and put
\[
                b=\det(p,G),\qquad G=p+J_F b .
\]
The class of \(b\) modulo \(A\) is independent of \(G\). In
fact for a second column \(G'\) take the determinant of
\(G'-G\) against \(G\) to obtain the coefficient in the kernel.
In particular
\[
  \delta\,{\rm dist}_\infty(b,A)\le K(F)
       \le\sqrt{\delta^{-2}+{\rm dist}_\infty(b,A)^2}.           \tag{PS1}
\]
Here \(K(F)\) is the infimum of the uniform algebra inverse norms.
Use \(|p+J_F h|^2=s^{-1}+s |h|^2\) and the maximum principle.

For a polynomial pair there is a construction of this symbol up
to a bounded summand, using **only** one-variable inverses and
scale-matched powers. Use the successive cutoffs (V4) of
[Frequency variation](2026-12-26-frequency-variation.md)
in the \(z\)-variable. Renumber them \(F_i\) with \(F_0=F(0,w)\)
and \(F_N=F\). Let \(n_i\ge1\) be nondecreasing integers with
\[
      F_i-F_{i-1}\in z^{n_i}A^2,\qquad
          \|\partial_z F_i\|_\infty\le C_\delta n_i
                    \qquad (1\le i\le N).
\]
This follows from the fixed plateau and support by Bernstein's
inequality. Choose a bounded algebra inverse \(q_0\) of \(F_0\).
For each \(i\ge1\) choose any uniformly bounded boundary inverses
\(q_i\) of \(F_i\) such that \(z^{\lfloor n_i/3\rfloor}q_i\in A^2\).
Such choices exist by (V1), using its proof also when the
derivative is bounded by a fixed multiple of the power. For
\(n_i<3\) solve for \(z\) and combine this with the disk inverse
at zero, by writing \(1-F_i q_0=z a\) with uniformly bounded \(a\).
Then
\[
   B=\sum_{i=1}^N\det(q_i,q_{i-1}),\qquad
                 q_N+J_F B\in A^2,\qquad
             b=B+\det(p,q_N)\pmod A .                           \tag{PS2}
\]
Indeed with \(D_i=F_i-F_{i-1}\) one has
\[
   q_i-q_{i-1}+J_{F_i}\det(q_i,q_{i-1})=-(D_i q_{i-1})q_i .
\]
The last term is analytic since the two poles cost at most
\(2n_i/3\). For the same reason one can replace \(F_i\) by \(F\)
in the left side, since \(F-F_i\) is divisible by \(z^{n_i}\).
Sum, and use the inverse \(q_N+J_F B\) to compute \(b\).
Thus **with endpoints fixed** all intermediate choices give
the same class. No two-sided frequency restriction, or simultaneous
bounds on the two degrees of \(F\), are needed here.
For the chains of [the exterior recurrence](2026-12-26-exterior-kernel-correction.md)
with the chosen \(q_i\) the same calculation works, using the
two-coordinate bounds there. In that case \(B=W_N-N_*\pmod A\)
directly by (EK7) and the pole bounds in Section 4 of that note.
The signed sum matters. A bound for the sum of the absolute values
of the summands in (PS2) is not necessary.

## 2. Exact identity in a weighted space

Let \(H_s=\overline A^{L^2(s\sigma)}\) with projection \(\Pi_s\);
as sets of functions \(H_s=H\), with equivalent norms. Define
\[
          L:H\to H_s^\perp\subset L^2(s\sigma),\qquad
                     Lx=(I-\Pi_s)(b x).
\]
Changing the chosen algebra inverse does not change \(L\).
For \(x\in H\) the exact minimum is
\[
 \begin{split}
    \inf_{u\in H^2_{\rm col},\,Fu=x}\|u\|_{L^2(\sigma)}^2
       &=\int |x|^2 s^{-1}\,d\sigma+\|Lx\|_{L^2(s\sigma)}^2,\\
       (M_FM_F^*)^{-1}&=T_{1/s}+L^*L,\qquad
                      I\le T_{1/s}\le\delta^{-2}I .            \tag{PS3}
 \end{split}
\]
Here \(H^2_{\rm col}=H\oplus H\), and \(T_{1/s}\) compresses
multiplication by \(1/s\) to \(H\). Indeed all solutions
are \(Gx-J_F h\) with \(h\in H\), by the determinant with \(G\).
Minimize using the pointwise orthogonality in (PS1). The operator
identity follows by polarization since \(M_F\) is onto with
bounded right inverse \(M_G\). The minimizing column is
\(p x+J_F Lx\). This expression lies in \(H\oplus H\) because
it also equals \(Gx-J_F\Pi_s(bx)\).
For any bounded boundary inverse \(q\) with \(G=q+J_F B\),
one may use \((I-\Pi_s)M_B\) in place of \(L\) with a change of
operator norm at most \(\|q\|_\infty\), by
\(s^{1/2}|\det(p,q)|\le |q|\).

## 3. Which singular values matter for the approximation question

Consider any family of these tests with the same \(\delta\).
For each test use \(D=L\), or an operator on the same source
whose output norms satisfy
\[
       \left|\|D x\|-\|Lx\|\right|\le C\|x\|
                            \qquad(x\in H) .                    \tag{PS4}
\]
The constant must be uniform. Let \(\mathbf1_{>R}(|D|)\) denote
the spectral projection of \((D^*D)^{1/2}\). Then
\[
   \boxed{\quad
    \lim_{K\to\infty}\sup b_K(F,\sigma)=
          \lim_{R\to\infty}\sup
                   \|\mathbf1_{>R}(|D|)\,1\|_H .\quad}          \tag{PS5}
\]
For fixed budgets one can minimize over \(H\) instead of the
algebra by slack and density. For the upper bound divide the
low spectral projection of 1 by (PS3) with budget
\(R+C+\delta^{-1}\). For the other direction use
\(x=Fu,\ \|u\|\le K\) and \(\|1-x\|\le1+o(1)\), so
\(\|x\|\le2+o(1)\). Then
\[
 \|\mathbf1_{>R}(|D|)\,1\|
      \le\|1-x\|+(K+(2+o(1))C)/R .
\]
Take the infimum, the supremum and the limit in \(R\) for each
fixed \(K\) before letting \(K\) tend to infinity.
This proves (PS5) without any exchange of the row and budget
limits. For arbitrary algebra pairs use \(L\) itself. For
polynomial pairs the sum (PS2) gives another \(D\).

For the family in (3) of [Moving fibers](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex),
the left side is \(B_z\) at row length two. Vanishing of the
right side tests the non-strict endpoint. A uniform bound for
the *whole* operator \(L\) over arbitrary laws would give the
full estimate by minimax. Control of the tails at vector 1
alone in (PS5) provides no such bound in this argument.
