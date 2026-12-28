# Separated analytic matrix rotations

26 December 2026. Working extension of [the chain estimate
and iterated reflections](2026-12-26-lacunary-inner-pairs.md).
All matrix norms here are operator norms except the two
Hilbert space norms in the dual proof. We write \(A\) for
the bidisk algebra on the torus. The symbols \(M_j\), with
\(M_0=1\), are arbitrary scalar algebra inner functions with
\(M_j\bar M_{j-1}^2\in A\).

## 1. A block version of the Paley estimate

Suppose \(\Phi_j\) are continuous matrices of a common rectangular
size \(k\times n\), and
\[
      M_j\Phi_j\in A,\qquad \bar M_{j-1}^2\Phi_j^*\in A .         \tag{MR1}
\]
Membership of a matrix in \(A\) is entrywise. Put
\[
    c^2=\|\textstyle\sum\Phi_j^*\Phi_j\|_\infty,\qquad
    r^2=\|\textstyle\sum\Phi_j\Phi_j^*\|_\infty,\qquad
    b=\sup_j\|\Phi_j\|_\infty .
\]
Then
\[
        {\rm dist}_\infty(\textstyle\sum_j\Phi_j,A^{k\times n})
                    \le c+r+b .                                  \tag{MR2}
\]
In particular a pointwise square sum suffices in the scalar case.

Pad with zeros to a common square size \(d\). The square and
rectangular distances agree by compression. Any norm-one
functional annihilating analytic matrices is represented by
\(\langle T x,y\rangle\), with \(x,y\) unit vectors in
\(L^2(\sigma; S_2^d)\), the space of Hilbert-Schmidt matrices
with a probability weight. Indeed apply Riesz representation
entrywise, take variation in trace norm and factor the matrix
density of trace norm one as \(xy^*\) by its polar decomposition.
The total mass of this variation is the functional norm, by
operator and trace norm duality and continuous approximation
of bounded measurable matrix contractions in the integral.
Multiplication acts on the left.

Let \(\mathcal H=\overline{A^{d\times d}x}\). Then
\(x\in\mathcal H\), \(y\perp\mathcal H\). Denote by \(E_j,H_j\)
the orthogonal projections onto \(\bar M_j\mathcal H\) and
\(M_j\mathcal H\), and let \(e_j=E_j-E_{j-1}\),
\(h_j=H_{j-1}-H_j\). The first part of (MR1) gives
\(\Phi_j\mathcal H\subset E_j L^2\) and
\(\Phi_j H_j L^2\subset\mathcal H\). The second part gives
\(\Phi_j^* E_{j-1}L^2\subset H_{j-1}L^2\). Consequently
\[
  \langle\Phi_j x,y\rangle
   =\langle\Phi_j x,e_j y\rangle+
     \langle\Phi_j h_j x,y\rangle-
     \langle\Phi_j h_j x,e_j y\rangle .
\]
Indeed the \(E_{j-1}\) pairing sees only \(H_{j-1}x\), and
its \(H_jx\) part vanishes. Cauchy-Schwarz and orthogonality
bound the three sums by \(c,r,b\), respectively. This proves
(MR2) by duality.

## 2. The matrices and the hypotheses

Take analytic blocks \(A_j,B_j,C_j,D_j\) such that on the torus
\[
  U_j=\begin{pmatrix}A_j&B_j\\-D_j^*&C_j^*\end{pmatrix}
       \quad\text{is unitary},\qquad
     A_j\in A^{n\times n},\quad C_j\in A^{k\times k}.             \tag{MR3}
\]
Assume \(A_j,C_j\) are invertible in the matrix algebra over
\(A\). Put \(P_0=I_n,\ Q_0=I_k\),
\[
       P_j=A_j P_{j-1},\qquad Q_j=Q_{j-1} C_j,\qquad
       Z_j=Q_{j-1}B_j^* P_j=Q_j D_j^* P_{j-1}.
\]
The last equality uses \(B_j^*A_j=C_jD_j^*\).
Here are sufficient frequency assumptions, all entrywise in \(A\).
\[
 \begin{split}
  &M_j\bar M_{j-1} A_j^*,\quad M_j\bar M_{j-1} C_j^*,\quad
        M_j B_j^*,\quad M_j D_j^*,\\
  &\bar M_{j-1}^2 B_j,\qquad \bar M_{j-1}^2 Z_j^* .
 \end{split}                                                      \tag{MR4}
\]
In particular these are explicit polynomial support tests if
the \(M_j\)'s are monomials and the blocks are polynomials.
They hold in (LP5) with \(A_j=C_j=a_j\) and
\(B_j=D_j=b_j M_j\).

Start with any constant unitary matrix with first \(n\)
rows \(F_0\) and remaining \(k\) rows \(W_0\), then form
\[
        \binom{F_j}{W_j}=U_j\binom{F_{j-1}}{W_{j-1}} .
\]
Write \(K_A=\|P_N^{-1}\|_\infty,\ K_C=\|Q_N^{-1}\|_\infty\).
Then \(F_N\) is an analytic row of blocks, and
\[
        \inf_{F_N G=I_n,\ G\in A^{(n+k)\times n}}\|G\|_\infty
              \le \big(1+9 K_A^2 K_C^2\big)^{1/2}.               \tag{MR5}
\]
The bound has no length or dimension factor. Also \(K_C\le K_A^n\)
since \(|\det C_j|=|\det A_j|\) pointwise on the torus by
\(C_j C_j^*=I-B_j^*B_j\) and \(A_j A_j^*=I-B_j B_j^*\),
and \(Q_N\) is contractive. The maximum principle applies to
the inverses by assumption.

## 3. Proof of (MR5)

First \(F_j,W_j^*,M_jF_j^*,M_jW_j\) are analytic by induction
using (MR4). In the term \(D_j^*F_{j-1}\) in \(W_j\)
use \(D_j=A_j^{-1}B_j C_j\), from the orthogonality of
the block rows. This gives \(D_j/M_{j-1}^2\in A\).
The remaining terms follow by the indicated single factors.

Put \(G_0=F_0^*\), \(T_0=0\), and inductively set, omitting
subscripts \(j\) on the four blocks in this display,
\[
 \begin{split}
 G_j&=G_{j-1}A^{-1}
       -F_{j-1}^* A^{-1}B T_{j-1} A^{-1},\\
 T_j&= C^{-1} T_{j-1} A^{-1}-D^* A^{-1}.
 \end{split}                                                      \tag{MR6}
\]
Then \(F_j G_j=I_n\), \(W_j G_j=T_j\). For the second equality
use \(C^*+D^*A^{-1}B=C^{-1}\), obtained from (MR3) by the
block inverse formula. Since \(M_jT_j\) is analytic by
induction, \(\bar M_{j-1}^2 B_j\in A\) makes the formula for
\(G_j\) analytic. In particular these identities already give
an algebra inverse before the uniform estimate.

Multiplying the second recursion on the left by \(Q_j\) and
on the right by \(P_j\) gives the exact telescoping identity
\[
               Q_N T_N P_N=-\sum_{j=1}^N Z_j .                  \tag{MR7}
\]
We have (MR1) for \(Z_j\) by (MR4). Furthermore on the torus
\[
 \begin{split}
 Z_j^*Z_j &\le P_{j-1}^*(I-A_j^*A_j)P_{j-1},\\
 Z_jZ_j^* &\le Q_{j-1}(I-C_j C_j^*)Q_{j-1}^* .
 \end{split}
\]
For the first line use \(Z_j=Q_jD_j^*P_{j-1}\), contractivity
of \(Q_j\) and \(D_jD_j^*=I-A_j^*A_j\). For the second use
\(Z_j=Q_{j-1}B_j^*P_j\) and \(B_j^*B_j=I-C_j C_j^*\).
Both sums telescope, giving \(c,r,b\le1\).
By (MR2) and (MR7), the distance of \(T_N\) to analytic
matrices is at most \(3K_AK_C\). Finally the analytic inverses
\(G_N+W_N^*H\) with \(H\in A^{k\times n}\) have squared norm
\(1+\|T_N+H\|_\infty^2\) by unitarity on the torus.
This proves (MR5).

## 4. Examples and the gap condition

One may take constant diagonal blocks, \(B_j=M_j L_j\)
for arbitrary **constant** rectangular strict contractions
\(L_j\), \(D_j=B_j\),
\(A_j=(I-L_jL_j^*)^{1/2}\), \(C_j=(I-L_j^*L_j)^{1/2}\).
If all \(M_j\) vanish at a common point of the bidisk
(\(j\ge1\)), a gap \(\delta\) for \(F_N\) at that point
bounds \(K_A\) by \(1/\delta\) because \(F_N=P_N F_0\) there.
This gives a bound depending only on \(n,\delta\) and in
particular independent of \(k,N\) for scalar parents.
One may replace \(M_jL_j\) by arbitrary inner matrix blocks
times scalar constants for \(k=n\), keeping (MR4).

For a scalar example with varying diagonal entries take
\(A_j=C_j=\alpha_j\), \(B_j=D_j=R_j\beta_j\), where
\(R_j\) is a monomial and \(\alpha_j,\beta_j\) are analytic
polynomials with \(|\alpha_j|^2+|\beta_j|^2=1\) on the
torus and \(\alpha_j\) invertible. Use a componentwise degree
bound \(d_j\) on both. Let \(l_j\) be the bidegree of
\(M_j\) and \(q_j\) the bidegree of \(R_j\). Then (MR4)
holds for example if
\[
       q_j\ge 2l_{j-1}+2\sum_{i\le j}d_i,\qquad
       l_j\ge q_j+d_j,\qquad l_0=(0,0).
\]
Indeed the low factors in \(Z_j^*\) require at most
\(2\sum_{i\le j}d_i\) powers in either coordinate, interpreted
componentwise. The bound here depends on
\(\|1/\prod\alpha_j\|_\infty\). A gap for the final row alone
has not been shown to control that product for variable
diagonal entries. Nor is a factorization (MR3)–(MR4) of
arbitrary boundary-inner rows established.
