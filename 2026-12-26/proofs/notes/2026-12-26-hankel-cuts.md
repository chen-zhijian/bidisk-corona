# A norming Hankel operator and simultaneous cuts

26 December 2026. Working proof for the endpoint track. The first part
uses only a hypothetical failure for fixed \(m,\delta\).
The projection conclusion in Section 2 assumes \(S_z\le1\) at those
parameters. Throughout, \(A=A(\mathbb D^2)\) and the row \(F\) satisfies
\(\delta\le |F|\le1\) on the closed bidisk.

## 1. A choice of tests for any fixed row length

Let \(K=K(F)\) be the infimum of algebra supremum norms in \(FG=1\).
It is finite for each row by the maximal ideal theorem. Consider a
sequence with \(K\to\infty\), write \(\lambda=1/K\), and take algebra
columns \(g\) with \(Fg=\lambda,\ \|g\|_\infty\le1+o(1)\).
There are probabilities \(\sigma\) on the torus, having positive
polynomial densities if desired, with
\[
      \inf\{\|Y\|_{L^2(\sigma)}:Y\in A^m,\ FY=\lambda\}=1+o(1).
                                                               \tag{H1}
\]
Indeed use the convex separation of continuous pointwise majorants
of squared solution norms from the open set below \(1-\epsilon\).
The separating functional is positive since the majorants are upward
closed. Normalize it and let \(\epsilon\downarrow0\) along the sequence.
To impose regularity use the smoothing and rotational transfer in
[Triangular tests, §4](2026-12-26-triangular-tests.md) for each fixed
row. More explicitly, if arbitrarily fine positive approximate identities
allowed norms below the original infimum by a fixed amount, average to
find a rotation tending to the identity retaining a fixed improvement.
Correct the rotated row error by the fixed algebra inverse of the
original row. This contradicts the original infimum.

Write \(\mathcal H=\overline A^{L^2(\sigma)}\),
\(\mathcal R=\ker M_F\subset\mathcal H^m\), and
\(\mathcal L=L^2(\sigma;\mathbb C^m)\ominus\mathcal R\).
Let \(U_a\) denote multiplication by \(a\in A\) on \(\mathcal H\),
and \(C_a=P_\mathcal L M_a|_\mathcal L\). These compressions form a
contractive representation because \(\mathcal R\) is invariant. Set
\[
     D=P_\mathcal L M_g|_\mathcal H .
\]
Then
\[
 \begin{split}
  &\|D\|\le1+o(1),\qquad D1=g+o(1),\qquad \|D1\|=1+o(1),\\
  &D U_a=C_a D,\qquad
    D U_{F_i}=C_{F_i}D=\lambda P_\mathcal L J_i|_\mathcal H .
 \end{split}                                                     \tag{H2}
\]
Here \(J_i\) inserts in the \(i\)-th component. The first line follows
from (H1) by Pythagoras, since algebra solutions are dense among Hilbert
solutions by approximation and correction by a fixed inverse. The
second follows from \(F_i g-\lambda e_i\in\ker M_F\).
In particular \(\|D^*D1-1\|=o(1)\) by the norm bound. Though \(D\)
takes values in \(\mathcal H^m\ominus\mathcal R\), using the larger
space \(\mathcal L\) makes \(C_p^*\) an isometry for any inner
coordinate \(p=z,w\). Put \(U=U_p,\ V=C_p^*\), so \(D U=V^* D\).
This is the Hankel identity. On the pure shift parts the matrix of
\(D\) is constant on each anti-diagonal.

Projection onto the unitary part of \(V\) contributes \(o(1)\) in
operator norm. To see this choose an individual \(N\) with \(p^N=FZ\)
at uniformly bounded cost by
[Power chains, §1](2026-12-26-power-chains.md). Then
\(\|V^{*N}D\|=\|D U^N\|\le C\lambda\) by (H2). The same argument
applies to any unitary part in the source, though \(U\) is pure for
regular measures.

For a pair one may alternatively take the scalar symbol of [060, §6].
Normalize the symbol by its distance to \(A\) and subtract an algebra
approximant to approach norm one. The distance diverges under failure
by the displayed correction there. Multiplying that symbol by either
entry of \(F\) gives distance \(o(1)\) to \(A\), by the defining
decomposition. A norming annihilating measure and projection onto
\(\mathcal H^\perp\) then give a scalar Hankel operator of norm tending
to one with the smallness in (H2). The column construction above avoids
choosing a phase or imposing any conclusion about analytic powers of it.

## 2. A uniform operator estimate at equality

Assume \(S_z\le1\). For either coordinate, let
\(P_N=I-U^N U^{*N}\) and \(Q_N=I-V^N V^{*N}\). Then
\[
 \boxed{\quad\sup_{N\ge1}\|Q_N D-D P_N\|\to0,\qquad
 \sup_{N\ge1}\big(\|D(P_{2N}-P_N)\|+
                    \|(Q_{2N}-Q_N)D\|\big)\to0 .\quad}          \tag{H3}
\]
Also \(\|D P_1\|+\|Q_1 D\|\to0\). All are operator norms, including
on inputs which need not themselves be singular.

Here is a direct verification. Write \(T=U^*\) or \(T=V^*=C_p\).
On the first space take the adjoint action \(R_a=U_a^*\), and on the
second take \(R_a=C_a\), so \(R_p=T\). These commuting families have
the same bounds under (11) of the moving-fibers supplement, since the
identity can also be used after conjugation of scalars.
On the first side consider any \(u=D^*v\) with \(\|v\|\le1\),
and on the second \(u=Dv\) with \(\|v\|\le1\). In both cases
\(\|R_{F_i}u\|\le\lambda\).
Choose \(F G_N+p^{2N}H_N=p^N\) with
\(\|H_N\|\le1+o(1)\), \(\lambda\sup_N\|G_N\|=o(1)\) by (11)
and a slow diagonal choice independent of \(N\). Put \(a_N=p^N H_N\).
Then
\[
        T^N R_{a_N}u=T^N u+o(1),\qquad
        \|R_{a_N}u\|\le(1+o(1))\|T^N u\|.
\]
The projection onto the range of \(T^{*N}\) is \(T^{*N}T^N\).
Pythagoras gives
\[
                 R_{a_N}u=T^{*N}T^N u+o(1).                    \tag{H4}
\]
Also \(\|T^N u\|\le(1+o(1))\|T^{2N}u\|+o(1)\), giving the
octave estimates. Use \(n=0,D=1\) in (11) for the first slots.
All errors are uniform on the indicated unit balls. Taking adjoints
on the first side of (H4) gives
\[
       D(I-P_N)=D U_{a_N}+o(1)=C_{a_N}D+o(1)=(I-Q_N)D+o(1).
\]
This proves (H3).

In particular if \(X=1,\ Y=D1\), then
\[
 \sup_N |\|P_N X\|^2-\|Q_N Y\|^2|\to0,\qquad
 \sup_N\| Q_N Y-g P_N X\|\to0 .                                \tag{H5}
\]
Indeed \(D^*Q_N Y=P_N D^*D X+o(1)=P_N X+o(1)\). The first equality
of (H5) follows by pairing with \(X\); the second follows by
Pythagoras applied to \(P_\mathcal L(g P_N X)\) and (H3).
These are matching cumulative distributions for a particular
norming pair, with the second frequency counted in the **opposite**
shift. They do not assert matching ordinary Hardy frequencies of
\(1\) and the analytic vector \(g\) on \(\mathcal H^m\).

## 3. A matrix Hankel obstruction

The combination of the Hankel identity, the two operator estimates
in (H3), and norm attainment does not imply vanishing of the whole
operator. Here is an explicit finite-rank example, with both shift
multiplicities \(d\). It does **not** implement (H2) for bidisk rows.

For \(d\ge3\) use \(L_j=2^j,\ 1\le j\le d\). Let \(A_d\) have zero
diagonal and entries \(1/|i-j|\) off it. Its norm is comparable with
\(\log d\), by the maximum row sum and the test on the constant
vector. Write \(B=A_d/\|A_d\|\). On \(H^2(\mathbb C^d)\) use the
Hankel matrix with \((i,j)\) entry at time indices \(a,b\ge0\) given by
\[
       B_{ij}\,\mathbf1_{\{a+b=L_i+L_j\}}.                      \tag{H6}
\]
Each input coefficient is at \(b=L_j+k\) for a unique integer \(k\).
For this \(k\) the output lies at \(a=L_i-k\), giving precisely the
compression of \(B\) to the indicated nonnegative indices. Distinct
\(k\)'s are orthogonal in both domain and range. The norm is one,
attained in the \(k=0\) block.

On the full index list the norm of the rectangle
\(1\le i\le h< j\le d\) in \(A_d\) is bounded independently of \(h,d\).
After reversal of the rows this is a submatrix of
\((1/(s+t+1))_{s,t\ge0}\). Use Schur weights \((s+1)^{-1/2}\),
splitting the sum at \(t=s\). The same bound holds on the transpose.
An individual row or column also has bounded Euclidean norm.
For a cut \(a<N\le b\), in the offset \(k\) block we need
\[
         k\le L_i<N+k,\qquad L_j\ge N-k,\qquad L_j\ge-k .
\]
For \(k\le0\) the lists are ordered across the cut at \(N\).
For \(0<k<N/2\) their overlap is confined to
\([N-k,N+k)\), containing at most two powers of two.
For \(k\ge N/2\) all the allowed rows are in \([k,N+k)\),
again containing at most two powers of two.
Thus these crossing rectangles have norm \(O(1/\log d)\) in \(B\),
by using the ordered estimate and the boundedly many single rows.
The reverse crossing follows by transposition and changing the sign
of \(k\). This proves the first estimate of (H3) for (H6).
For an octave \(N\le b<2N\) one has \(N-k\le L_j<2N-k\).
If \(k<N/2\) there are at most two such powers. If \(k\ge N/2\)
there can be many columns, but \(L_j< 3N/2\) while \(L_i\ge k\ge N/2\).
Use the ordered rectangle and boundedly many overlapping indices
as above. This and transposition prove the other estimate of (H3).
At time zero there is at most one column or row for each offset.
This proves all the assertions.

More quantitatively, a band of \(l\) consecutive dyadic slots can be
controlled on either side of an arbitrary operator with (H3) by
\(O(\sqrt l)\) times the largest octave bound, by Cauchy–Schwarz.
For (H6) the full norm remains one. Thus any exclusion of failure
from (H3) needs more than the two one-variable cut estimates, even
at the operator level. In (H2) there are two commuting coordinates,
a common scalar row with gap, and a column of analytic multipliers.

