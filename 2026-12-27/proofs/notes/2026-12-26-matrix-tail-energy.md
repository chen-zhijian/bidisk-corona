# Matrix tail energy and a bound independent of the kernel dimension

26 December 2026. Working proof extending [the scalar tail
estimate](2026-12-26-tail-inverses-and-projection-energy.md)
to all the blocks of [the matrix construction](2026-12-26-separated-analytic-matrix-rotations.md).
Use the notation (MR3), (MR6), with diagonal blocks of sizes
\(n,k\). The row \(F_N\) has \(n\) outputs and \(n+k\)
columns. In particular \(n=1\) gives ordinary scalar corona
division for rows of arbitrary finite length in this class.

## 1. A uniform result

As in (TE1)–(TE2) let \(M_0=1\), and use products of a disk
inner in each variable, in the algebra, with
\(M_j\bar M_{j-1}^2\in A\). Assume (MR3),
\(\|A_j^{-1}\|_\infty,\|C_j^{-1}\|_\infty\le1/\kappa\) in
the algebra, and
\[
 \begin{split}
   &M_j\bar M_{j-1} A_j^*,\quad M_j\bar M_{j-1} C_j^*,\quad
       M_j B_j^*,\quad M_j D_j^*,\\
   &\bar M_{j-1}^2 B_j,\qquad \bar M_{j-1}^2 A_j^*B_j\in A .
 \end{split}                                                       \tag{ME1}
\]
The final condition is local to one step. We do not need the
condition involving \(Z_j\) in (MR4). Then
\[
 F_N F_N^*\ge\delta^2 I_n\ \text{on the closed bidisk}
       \quad\Longrightarrow\quad
 F_N G=I_n,\quad \|G\|_\infty\le C(n,\delta,\kappa)              \tag{ME2}
\]
with algebra coefficients, independently of \(k,N\).
In fact it suffices to assume the bound on \(A_j^{-1}\) and
algebra invertibility of \(C_j\), since the smallest singular
values of \(A_j,C_j\) agree on the torus by unitarity.

## 2. Bounded representatives by scalar determinants

Set
\[
 S_j=A_N\cdots A_{j+1},\qquad R_j=C_{j+1}\cdots C_N,\qquad
                    \lambda_j=\det S_j .
\]
Use identity matrices for the empty products. The quotient of
\(\det R_j\) by \(\lambda_j\) is a unimodular constant by
(MR3), invertibility and the maximum principle for both ratios.
Since \(F_N-S_j F_j\) is divisible by \(M_j\) with quotient
norm at most two, \(S_j S_j^*\ge(\delta/2)^2 I\) on
\(|M_j|<\delta/4\). Indeed \((S_j F_j)^*\) is bounded below
there and \(F_j^*\) is contractive. Hence
\(|\lambda_j|\ge(\delta/2)^n\) on this set. As in Section 2
of the scalar proof, each of \(\lambda_j,\det R_j\) has a
bounded analytic inverse modulo \(M_j A\), denoted by \(U_j,V_j\)
respectively, with norm at most \(K(n,\delta)\).

There are matrix representatives
\[
 \begin{split}
 X_j &= A_j^{-1}\operatorname{adj}(S_j)\lambda_j U_j^2
                      \equiv S_{j-1}^{-1} \pmod {M_j A},\\
 Y_j &= C_j^{-*}\operatorname{adj}(R_j^*)\overline{\det R_j}
             \bar V_j^2\equiv R_{j-1}^{-*}\pmod{\bar M_j\bar A},
 \end{split}                                                       \tag{ME3}
\]
where \(L^{-*}=(L^*)^{-1}\). Their norms are pointwise at most
\(K^2|\lambda_j|/\kappa\) on the torus since the adjugate
of a contraction has norm at most one, by singular values.
On the torus
\[
       \|B_j\|^2=\|D_j\|^2\le1-|\det A_j|^2,\qquad
       \sum_j (1-|\det A_j|^2)|\lambda_j|^2\le1 .
\]
The first uses the least singular value of \(A_j\), the second
telescopes. This gives a pointwise bound \(K^4/\kappa^2\)
for each of \(\sum_j\|D_j^*X_j\|^2,\sum_j\|B_jY_j\|^2\).
The determinant of the small block governs both quantities.

## 3. Pairing the inverse tails

By (MR6), which requires only the first five conditions of (ME1),
\[
               T_N=-\sum_j R_j^{-1}D_j^* A_j^{-1}S_j^{-1}.
                                                                    \tag{ME4}
\]
For the matrix distance to \(A\) use the representation in the
proof of (MR2), with \(x,y\) of unit Hilbert-Schmidt \(L^2\)
norm, of sizes \(n\times d,k\times d\) respectively. They may
be obtained by factoring the rectangular polar density of the
annihilator. For each output size \(s\) take
\(H_s=\overline{A^{s\times n}x}\). Thus \(x\in H_n,\ y\perp H_k\)
and analytic rectangular multipliers map the spaces into each
other. Put
\[
 \begin{array}{ll}
 x_j=P_{H_n\ominus M_j H_n}S_j^{-1}x,&
  v_j=A_j^{-1}x_j=x_{j-1}+h_j,\\
 y_j=P_{\bar M_j H_k\ominus H_k}R_j^{-*}y,&
  v'_j=C_j^{-*}y_j=y_{j-1}+h'_j .
 \end{array}
\]
We have \(h_j\in M_{j-1}H_n,\ h'_j\in\bar M_{j-1}H_k^\perp\),
and \(v_j-X_jx\in M_j H_n,\ v'_j-Y_jy\in\bar M_j H_k^\perp\).

Exactly (TE6)–(TE7) hold with
\[
     u_j=\|h_j\|,\quad t_j=\|D_j^*v_j\|,\quad
     r_j=\|D_j^*X_jx\|
\]
and in the second space with \(h'_j,B_j v'_j,B_jY_jy\).
Indeed \(I-A_j^*A_j=D_jD_j^*\) and \(I-C_j C_j^*=B_j^*B_j\).
The substitutions in the low terms are valid because
\(M_j\bar M_{j-1}D_jD_j^*\) is analytic and
\(\bar M_j M_{j-1} B_j^* B_j\) is coanalytic. For the former
use \(M_j\bar M_{j-1}A_j^*\in A\) and for the latter its
counterpart for \(C_j\). In each case the contraction factor
is \(\rho=\sqrt{1-\kappa^2}\) since
\(\|D_j\|,\|B_j\|\le\rho\). Thus the square sums of both
increments, of \(D_j^*v_j\), and of \(B_j y_{j-1}\) are
uniformly bounded.

Project in the pairing of each summand in (ME4), using
\(M_jD_j^*\in A\), to get
\[
   \langle D_j^* A_j^{-1} x_j,y_j\rangle
              =\langle C_jD_j^*v_j,v'_j\rangle .
\]
The low-low term vanishes by (ME1) since
\(C_jD_j^*=B_j^* A_j\). The part with \(h'_j\) is bounded by
\(\|D_j^*v_j\|\,\|h'_j\|\), and the part with \(h_j,y_{j-1}\)
by \(\|h_j\|\,\|B_j y_{j-1}\|\). Cauchy-Schwarz and duality
give the required distance bound. Add \(W_N^* H\) to \(G_N\)
as in the proof of (MR5), proving (ME2).

For polynomial matrices with constant determinant of \(U_j\)
on the torus, invertibility of \(C_j\) follows from invertibility
of \(A_j\). In fact the block Schur complement gives
\(\det U_j=\det A_j/\det C_j\) wherever both are nonsingular.
This identity extends as \(\det A_j=(\det U_j)\det C_j\) on
the torus by complementary minors for a unitary matrix.
Hence with constant determinant the two determinants are
constant multiples in the algebra. If the polynomial degrees of
\(A_j\) and the delays in \(B_j\) satisfy (TE9)–(TE10),
the final gap forces the bound for each \(A_j^{-1}\) by the
same argument as in Section 5 of the scalar proof, now testing
the least singular value and applying the polynomial derivative
bound to scalar pairings. This latter conclusion assumes
the indicated frame analyticity. Without initial invertibility
it follows, for example, by additionally requiring
\(\bar M_{j-1}D_j\in A\) along with (ME1). No factorization
of an arbitrary gap row by such matrices is assumed.
