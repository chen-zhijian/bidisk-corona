# Reciprocal matrices for the weighted semigroup test

26 December 2026. Approximation. We retain the parent gap
\(\delta\le |F|\le1\) on the closed bidisk throughout.
Use the notation of [Moving fibers, (3)](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex)
and [the last gap](2026-12-26-last-gap-moments.md):
\[
  f(t)=F(t^N,t^{N+1}),\quad p(t)=\rho(t^N,t^{N+1}),\quad
  \Gamma=\langle N,N+1\rangle,\quad c=N(N-1),\quad d=c-1 .
\]
The argument applies to each positive trigonometric polynomial \(p\)
of mean one, and does not use a uniform lower bound. The rows \(f\)
are in the disk algebra with support in \(\Gamma\). We write
\(H_\Gamma\) for the closed span of those monomials in the disk
Hardy space. This set of functions is unchanged by weighting by \(p\)
for each test.

## 1. The finite matrix and the budget

Use the outer polynomial \(a\) with \(p=|a|^2,\ a(0)>0\). For
completeness, multiply \(p\) by \(t^r\) for \(r=\deg p>0\).
The resulting polynomial has nonzero constant, degree \(2r\),
and zeros paired by reciprocal conjugation with no unit roots.
Take the \(r\) exterior zeros for \(a\), normalize by a positive
factor to match \(p\), and choose the phase at zero. This proves
the stated factorization, including \(1/a\) in the disk algebra.
For \(p=1\) use \(a=1\).

Let \(S\) be the forward shift on polynomials of degree at most
\(d\), discarding the last output coefficient, and \(P_{<c}\)
the coefficient truncation. Use the ordinary Euclidean inner product,
linear in its first argument. Put
\[
 \begin{split}
  X&={\rm span}\{t^j:0\le j<c,\ j\in\Gamma\},\quad
           X_a=a(S)X,\quad u=P_{<c}a,\\
  Vx&=P_{<c}(a x),\qquad
  R_a(f)=f(S)|_{X_a^m}:X_a^m\longrightarrow X_a .               \tag{RM1}
 \end{split}
\]
The subspace \(X_a\) is invariant for each \(S^j,\ j\in\Gamma\).
It has dimension \(c/2\) by \(j\notin\Gamma\iff d-j\in\Gamma\).
The map \(V:H_\Gamma\to X_a\) is the quotient by
\(t^c H^2\) with its **exact** weighted norm. In fact
\[
                  a H_\Gamma=X_a\oplus t^c H^2 .
\]
Use that \(a(t^c H^2)=t^c H^2\) and every integer \(\ge c\)
lies in \(\Gamma\). Thus any \(v\in X_a\) has the lift \(v/a\)
of norm \(\|v\|\). The intertwining identity is
\(V(fg)=R_a(f)Vg\). Moreover \(\|R_a(f)\|\le1\), and
\(R_a(f)\) is onto by the nonzero value of some entry at zero
and nilpotence on the complement of its constant term.

Write \(e_K=\inf_{\|v\|\le K}\|u-R_a(f)v\|\) and use a disk
inverse \(q\) with \(f q=1,\ \|q\|_\infty\le D=D(m,\delta)\).
The disk corona theorem gives the same bound up to a fixed factor
in the disk algebra by dilation and scalar correction.
Then the error \(b_K\) of (3) satisfies
\[
               b_{K+D(1+K)}\le e_K\le b_K .                    \tag{RM2}
\]
The second inequality is quotient contraction. For the first take
the lift \(g=v/a\). Decompose the residual into
\[
        1-fg=(u-R_a(f)v)/a+y,\qquad y\in t^c H^2 .
\]
The two terms are orthogonal in \(L^2(p)\), so
\(\|y\|_p\le1+K\). Add \(q y\) to \(g\). This column correction
lies in the conductor \(t^c H^2\) in every entry. Use density with
slack at the given budget for the algebra infimum. All bounds are
independent of the condition number of \(a(S)\).

In particular, for any family of the tests,
\[
 \boxed{\quad
 \lim_{K\to\infty}\sup b_K
      =\lim_{h\downarrow0}\sup
        \|\mathbf1_{[0,h]}((R_a(f)R_a(f)^*)^{1/2})\,u\| .\quad} \tag{RM3}
\]
Indeed solve exactly for the component of \(u\) above \(h\)
with budget \(1/h\). Conversely the projection of \(R_a(f)v\)
onto the low subspace has norm at most \(hK\). Take \(h\downarrow0\)
first in this converse. The comparison (RM2) proves (RM3).

For (3) we may fix, for example, the envelope \(L(N)=N^{1/4}\).
For all large \(N\) we have \(\deg a\le(2N+1)L(N)=o(c)\).
Thus \(\|u\|=1\), and the exact \(z\)-moment constraint becomes
\[
                        u\perp S^N X_a .                        \tag{RM4}
\]
This follows from pairing \(a\) with \(t^{N+j}a\) for
\(j\in\Gamma\), without a truncation error since \(a\) has
degree at most \(d\). No analogous condition for \(w\) follows
from the first marginal alone. With this envelope and all
the inherited \(F,p\), (RM3) is \(B_z\) by Theorem 1 there.

## 2. The reciprocal space and a scalar matrix for pairs

Define \(\mathcal C v=t^d\bar v\) on the circle, an antiunitary
involution on these polynomials. Write \([x,y]=\langle x,\mathcal C y\rangle\),
the coefficient of \(t^d\) in \(xy\). Then
\[
 X_a^\perp=\mathcal C X_{1/a},\qquad
      X_{1/a}=a(S)^{-1}X,\qquad
      S^N\mathcal C u\in X_{1/a}\ \text{under (RM4)}.            \tag{RM5}
\]
The first relation follows because \([X,X]=0\) by the missing
last gap, multiplication transfers across the form, and the
dimensions agree. The last follows by
\(\mathcal C S^N\mathcal C=S^{*N}\) and (RM4).
If \(p\) represents the origin, \(S^j\mathcal C u\in X_{1/a}\)
for every nonzero \(j\in\Gamma\), and
\(\mathcal C u\perp X_{1/a}\).

Let \(m=2\). Take any individual algebra inverse \(G\) of the
parent, restricted to the curve, and define the disk algebra scalar
\[
          B=\det(q,G),\qquad G=q+J_f B,\qquad
                       J_f=(-f_2,f_1)^t .
\]
Set
\[
 \begin{split}
   D_a(B)&=(I-P_{X_a})B(S)|_{X_a},\\
   \langle D_a(B)x,\mathcal C y\rangle
       &=[B(S)x,y]=[t^d](B x y)
               \qquad (x\in X_a,\ y\in X_{1/a}).               \tag{RM6}
 \end{split}
\]
Here the final bracket denotes coefficient extraction.
Thus \(D_{1/a}(B)\) is the transpose with the two spaces
exchanged, and the two matrices have the same singular values.
Only coefficients \(B_k\) at gaps \(k\) in \([0,d]\) can
contribute. They are uniquely determined from
\[
      (f_1 B)_k=-(q_2)_k,\qquad (f_2 B)_k=(q_1)_k
                       \quad(k\notin\Gamma,\ 0\le k\le d).     \tag{RM7}
\]
Use any nonzero component of \(f(0)\), and note that subtracting
a member of \(\Gamma\) from a gap cannot give a member of \(\Gamma\).
This is a triangular computation, requiring no prior quantitative
bound for \(G\). The second equation is consistent by existence of
an individual \(G\). A different bounded \(q\) only changes the
operator by a bounded amount by the determinant identity between
the two disk inverses.

For every scalar \(h\in H_\Gamma\),
\[
    {\rm dist}_{L^2(p)}(B h,H_\Gamma)=\|D_a(B)Vh\| .             \tag{RM8}
\]
Indeed \(B h\in H^2\), so after multiplication by \(a\) the
orthogonal error is entirely in the first \(c\) coefficients.
All solutions of \(f g=h\) in \(H_\Gamma^2\) have the form
\(q h+J_f(B h-k)\) with \(k\in H_\Gamma\), by the determinant
with \(G\). Hence their minimum norm \(m(h)\) satisfies
\[
  \delta\|D_a(B)Vh\|-D\|h\|_p\le m(h)
                      \le D\|h\|_p+\|D_a(B)Vh\| .              \tag{RM9}
\]
Consequently for any family of the pair tests,
\[
 \boxed{\quad
   \lim_{K\to\infty}\sup b_K=
        \lim_{R\to\infty}\sup\|\mathbf1_{>R}(|D_a(B)|)\,u\| .
             \quad}                                             \tag{RM10}
\]
For the upper bound take \(h=1-(\mathbf1_{>R}(|D_a(B)|)u)/a\).
Its norm is at most one by the orthogonal quotient splitting,
and (RM9) gives budget \(D+R\). For the reverse, any feasible
\(g\) has \(h=fg\) of norm at most \(K\), so
\(\|D_a(B)Vh\|\le(1+D)K/\delta\) by (RM9).
Project \(u-Vh\) and then let \(R\) grow for fixed \(K\).
This also gives the finite version of [the spectral criterion](2026-12-26-pair-symbol-and-weighted-spectra.md).

For comparison, the restriction \(f_j(S)|_{X_a}\) satisfies
\[
              \|D_a(B) f_j(S)|_{X_a}\|\le D,\qquad j=1,2 .     \tag{RM11}
\]
Here we used (RM7), which gives the compression exactly as
that of a signed component of \(q\). The transpose gives the
corresponding output estimate. These are strong restrictions on
an abstract matrix of the form (RM6). No proof of uniform decay
in (RM3) or (RM10) for the parent class has been obtained by
this reduction. In particular the powers lost in a disk solve
are only repaired here in the conductor, after solving the
finite problem.

## 3. Finite checks

[The verification script](../../tmp/pdfs/check_reciprocal_semigroup_matrices_20261226.py)
checks the coefficient reversals, reciprocity, triangular recovery,
the projection in (RM8) and the two signed identities in (RM11)
for \(N=3,5,8,12,18\) and normalized factors
\(a\propto\sum_{j<N}(r e^{0.61 i}t)^j\), with
\(r=0,0.75,0.999995\). These weights come from functions of
\(w/z\) of degree at most \(N-1\), positive on the torus, with
both marginals Haar. They test the identities beyond the need for a
slow envelope. Maximum absolute matrix or vector discrepancy was
below \(2\cdot10^{-13}\) in this run, using Euclidean and Frobenius
norms. The chosen row has an explicit inverse. These are sign and
index checks only.
