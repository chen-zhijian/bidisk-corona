# Ring products and the angles of the moving projections

26 December 2026. Endpoint track. Use [098, Proposition 1], the
power estimate (11) in [Moving fibers](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex)
and (D3) of [Power chains](2026-12-26-power-chains.md).
These are working deductions under failure for fixed length \(m\)
and fixed gap \(0<\delta\le |F|\le1\) on the closed bidisk. Put
\(s=S_z\ge1\). The family coefficient \(\mathcal S(\mathscr B)\)
is defined in [098, (1)]. At any fixed strict excess over a finite
upper bound below, one budget for \(G\) works in \(FG+BY=1\),
uniformly in the row and \(B\in\mathscr B\).

## 1. Statement

Fix a nonconstant finite Blaschke product \(b\) with
\(a=|b(0)|\in(0,1)\), and write
\[
                    S(b)=\mathcal S(\{b(z^N): N\ge1\}).
\]
On every Hilbert ultraproduct of tests of [098, §2] use the
singular subspace \(\mathcal K=\ker (M_{F_j}^*)_{\mathcal U}\).
For a moving power \(N=(N_j)\), let \(C\) be the restriction
of \((M_{z^{N_j}}^*)_{\mathcal U}\) to \(\mathcal K\),
and \(E\) the image of the algebraic idempotent \(e_N\)
in (D3) under the multiplier adjoints. Define
\[
 \kappa=\sup\|I-E\|
\]
over these tests and powers. The supremum allows varying
probabilities, rows and free ultrafilters. Then
\[
 \begin{gathered}
      1\le \kappa\le s,\qquad
      \max(s,1/a)\le S(b)\le s/a,                                \tag{RP1}\\
      \kappa=1\ \Longrightarrow\ S(b)=\max(s,1/a),\\
      s>1:\qquad S(b)=s/a\ \Longleftrightarrow\ \kappa=s .         \tag{RP2}
 \end{gathered}
\]
In particular attaining the upper endpoint for one such
product under \(s>1\) is equivalent to attaining it for all.
There is also a limit uniform in the choice of the fixed product,
\[
                    |a S(b)-\kappa|\le a s .                    \tag{RP3}
\]
The word "fixed" precedes the budget quantifier. No uniform
budget over all products of arbitrary degree follows.

For \(b(t)=(a-t)/(1-at)\), [098, (27)] already gives the
answer under \(s=1\). The zeros of \(b(z^N)\) form a uniformly
interpolating family of sets for each fixed \(a\). If
\(b_i^N=a\), the cardinal polynomials
\[
        \left(\frac1N\sum_{j=0}^{N-1}(z/b_i)^j\right)^2
\]
have sum of absolute values at most \(a^{-2}\) on the disk,
by root orthogonality. Even for these products an upper bound
independent of \(a\) fails under failure. The interpolation
constant in this observation depends on \(a\).

## 2. Operator calculation

The restriction to \(\mathcal K\) is well defined and factors
conjugate-linearly through the quotient (D3), since multiplier
adjoints commute componentwise. After a phase and conjugating
Taylor coefficients write the operator for \(b\) as \(B=b(C)\)
with \(b(0)=a>0\), reusing the letter \(b\). This passage is
legitimate by uniform polynomial approximation for the fixed
product. Formula [098, (3)] says that \(S(b)\) is the supremum
of the norms of the inverses of these operators once invertibility
has been checked. Indeed every ordinary test has a subsequence
realizing its liminf, and every ultraproduct unit vector can be
represented by an ordinary subsequence to any prescribed sequence
of accuracies for these finitely many norms and the null test.

Set \(L=\ker C=\ker E\). By (D3) the range of \(C\) is that
of \(E\), and for every fixed \(k\ge1\)
\[
     \|E\|\le s,\qquad
     \|C^{-k}E\|\le s .                                         \tag{RP4}
\]
The inverse is on the range, using (D3) at \(kN\), whose
idempotent is the same. Relative to \(L\oplus L^\perp\) write
\[
 E=\begin{pmatrix}0&W\\0&I\end{pmatrix},\qquad
 C=\begin{pmatrix}0&WD\\0&D\end{pmatrix}.
\]
The range is a graph, and \(D\) is an invertible contraction
on \(L^\perp\). The norm of either nontrivial projection is
\((1+\|W\|^2)^{1/2}\), with the zero and identity cases separate.
One can attain \(E=0\) with \(\mathcal K\ne0\) by taking a
failing sequence and powers sufficiently large in (D1) for
uniform division of the power. This proves \(1\le\kappa\le s\).
For \(v\in L^\perp\) put
\[
 \langle Pv,v\rangle=\lim_{n\to\infty}\|D^n v\|^2 .
\]
The decreasing limit gives a positive operator and
\[
   s^{-2}(I+W^*W)\le P\le I,\qquad D^*P D=P .                   \tag{RP5}
\]
Indeed apply (RP4) to \((0,D^n v)\). Thus \(D\) is unitary
in the equivalent \(P\) norm. Functional calculus on this
unitary shows that \(A=b(D)\) is invertible and \(P\)-unitary.
The matrix and inverse for \(B\) are
\[
 B=\begin{pmatrix}aI&W(A-aI)\\0&A\end{pmatrix},\qquad
 B^{-1}=\begin{pmatrix}a^{-1}I&W(Z-a^{-1}I)\\0&Z\end{pmatrix},
                       \qquad Z=A^{-1}.
\]
In particular the range-supported term
\(B^{-1}-a^{-1}(I-E)\) has norm at most \(s\), by (RP5)
applied to \(Zv\). This gives (RP3).

Since \(B\) is a contraction, maximizing over the first
coordinate in its squared norm inequality yields
\[
     \|W(A-aI)x\|^2\le (1-a^2)(\|x\|^2-\|Ax\|^2).
\]
At \(x=Zv\) this bounds the off-diagonal of \(B^{-1}\) by
\(\sqrt{(1-a^2)(s^2-1)}/a\), since \(\|Z\|\le s\).
The resulting scalar upper triangular majorant has diagonal
\(1/a,s\) and singular values \(s/a,1\), by trace and
determinant of its square modulus. The lower bound \(1/a\)
uses \(E=0\), and \(s\) follows from \(N=1\) and one zero
of \(b\), since a disk automorphism has cost \(s\) and the
remaining factor is a contraction. This proves (RP1).
If \(\kappa=1\), every \(W=0\) and the diagonal formula
gives the asserted equality.

## 3. Rigidity at the upper endpoint

Take \(s>1\). Suprema and operator norms used in an equality
argument can be attained by passing to one more Hilbert
ultraproduct with near-maximizing unit vectors. In doing so
keep \(L,L^\perp,W,D,P\) as separate spaces and operators
with the displayed relations. Only (RP5) and its invariance
are required of \(P\) in this argument, so there is no
interchange of a decreasing limit with an ultralimit.
Polynomial approximation for fixed \(b\) still applies.

Suppose \(S(b)=s/a\). In the scalar triangular majorant
both coordinates of a maximizing input vector of lengths
are positive, since the off-diagonal is positive. Equality
therefore supplies a unit \(v\in L^\perp\) with
\[
 \|Zv\|=s,\qquad
 \|W(Z-a^{-1}I)v\|=\sqrt{(1-a^2)(s^2-1)}/a.
\]
Write \(x=Zv\). Equality in (RP5) and \(P\)-unitarity give
\(Pv=v,\ Px=s^{-2}x,\ Wx=0\). Hence \(x\perp v\) and
\(\|Wv\|=\sqrt{(1-a^2)(s^2-1)}\).

On vectors \(u\) with \(Pu=u\), the contraction \(A\)
preserves norms and stays in this subspace, by
\(A^*P A=P\). Also \(W(A-aI)u=0\).
The vectors \(A^j v,\ j\ge0\), are orthonormal. In fact
for \(j\ge1\)
\[
 \langle v,A^j v\rangle
   =\langle Ax,A A^{j-1}v\rangle
   =\langle x,A^{j-1}v\rangle=0
\]
by equality for \(A^{j-1}v\) in the contraction and the
distinct \(P\) eigenvalues. Thus
\[
 v_0=\sqrt{1-a^2}\sum_{j\ge0}a^j A^j v,\qquad
 \|v_0\|=1,\qquad Wv_0=(1-a^2)^{-1/2}Wv .
\]
It follows that \(\kappa=s\).

Conversely suppose \(\kappa=s\) and take a unit \(v\)
with \(\|Wv\|=\sqrt{s^2-1}\). Put \(l=Wv/\sqrt{s^2-1}\)
and \(y=(Wv,v)\). Identify \(v,l\) with their copies in
the full space. We have \(\|y\|=s\). For every \(n\ge1\),
\[
   \|C^n y\|=\|C^n v\|=1,\qquad
   \|C^{-n}y\|=s .
\]
For the first equality of norms use (RP4) on \(C^n v\),
and for the second on \(v\), with contractivity in both cases.
Negative powers here act on the range of \(E\).
Every \(C^j y,\ j\ne0\), is norm-preserved by \(C\) and
therefore orthogonal to \(L\). Also \(C\) restricted to
the range has minimum modulus at least \(1/s\), attained
at \(y\). Pairing the two equality identities gives for
\(j\ne0\)
\[
 s^{-2}\langle y,C^j y\rangle
     =\langle Cy,C^{j+1}y\rangle=\langle y,C^j y\rangle.
\]
All distinct orbit vectors are orthogonal by shifting the
indices together until one is zero, since at least one
of two distinct indices is a norm-preserved step.

In \(L^\perp\) take \(e_0=v,\ e_j=C^j y\) for \(j>0\),
\(e_j=s^{-1}C^j y\) for \(j<0\). This orthonormal family
is invariant in both directions for \(D,D^{-1}\). On it
\(D e_j=e_{j+1}\) except \(D e_{-1}=s^{-1}e_0\).
Here \(We_j=0\) except \(We_0=\sqrt{s^2-1}\,l\).
Identifying \(e_j\) with the Fourier basis, \(D\) is
\(J M_t J^{-1}\) with \(J\) diagonal equal to \(s\)
at negative indices and \(1\) elsewhere. The inverse
\(Z\) on this span is \(J M_{\bar b}J^{-1}\), by the
unitary calculus or uniform Laurent approximation on the
circle. Use the unit vector
\[
                  f=(1-a b)/\sqrt{1-a^2} .
\]
It is analytic with constant term \(\sqrt{1-a^2}\), and
\(\bar b f\) has only strictly negative frequencies.
Consequently \(\|Zf\|=s,\ WZf=0\), and \(Wf\) has norm
\(\sqrt{(s^2-1)(1-a^2)}\) in direction \(l\).
The two inputs \(l,f\) with a choice of sign realize the
triangular majorant. This proves (RP2).

The calculation supplies no reason for \(\kappa\) to attain
either endpoint when \(s>1\). A unilateral or bilateral model
by itself does not produce a failing bidisk row.

