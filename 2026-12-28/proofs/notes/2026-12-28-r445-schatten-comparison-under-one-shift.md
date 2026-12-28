# R445. Schatten comparison under one shift

28 December 2026, approximation. Working proof. R363 (WSC2) gives a comparison under two inequalities on the weight. For the adjoint problem at \(2\le p<\infty\), one of them suffices. The proof uses long blocks of a Hankel matrix, with a base exponential in \(p\) so that the passage to all blocks costs an absolute constant. The estimate is useful even when the second coordinate does not act on the input. It does not assert R363 (WSC1) under this weaker hypothesis.

## 1. Result

Fix length \(m\), gap \(0<\delta<1\) on the entire closed bidisk, and commuting contractions \(S_1,S_2\) on a separable Hilbert space \(\mathcal X\). For an algebra row with \(\delta\le |F|\le1\) use
\[
    R=F(S_1,S_2),\qquad N=S_1^* .
\]
Use any fixed available constants \(M,M_1\ge1,\ \gamma>0\) of R359 (LRC1), so uniformly for all parents and integers \(v>u\ge0\)
\[
  z^u=FG+z^v b,\quad \|b\|_\infty\le M,\quad
  \|G\|_\infty\le M_1[1+\log(1+v/(u+1))]^\gamma .
\]
In particular R353 (EOC1) gives any \(\gamma>1-(2/\pi)\arcsin(1/S_z)\) when \(S_z\ge1\). If \(S_z<1\) uniform inversion immediately gives the comparison.

Let \(H:\mathcal D\to\mathcal X\) be bounded and suppose just
\[
                  N H H^*N^*\le HH^* .
\]
Then, with constants independent of dimensions, \(p\), the parent and \(H\),
\[
 \boxed{\displaystyle
     \|H\|_{\mathcal S_p}\le C p^\gamma\|R^*H\|_{\mathcal S_p},
                \qquad 2\le p<\infty.}                          \tag{OS1}
\]
The same holds for the norm
\[
  \|H\|_{p,\mathrm w}=
        \sup_{n\ge1} n^{1/p-1/2}
                  \left(\sum_{j=1}^n s_j(H)^2\right)^{1/2} .
\]
At \(p=2\) this is the Hilbert–Schmidt norm. At \(p>2\) it is equivalent to the usual weak norm with equivalence loss at most \((1-2/p)^{-1/2}\). For every positive trace-class \(D\) with \(N D N^*\le D\) this gives
\[
                        \operatorname{tr} D\le C\operatorname{tr}(RR^*D).
                                                                    \tag{OS2}
\]
There is no assumption on \(S_2^*D S_2\). Either coordinate can be used by symmetry.

In the proof \(\|\cdot\|_*\) denotes either norm in (OS1). We may assume the right side finite and hence the left side finite by individual algebra inversion, without using its constant in any estimate. In particular the operators are compact. We can discard any superfluous input kernel. The two-contraction calculus used below is that of R270 §3 and R363 §1.

## 2. Shift reduction

There is a contraction \(T\) with \(NH=HT\), by extending \(H^*x\mapsto H^*N^*x\) continuously and by zero on the remaining complement, then taking adjoints. Dilate \(T\) to an isometry \(U\) on a space containing \(\mathcal D\), with \(P_{\mathcal D}U=T P_{\mathcal D}\). Explicitly send \((x,d_0,d_1,\ldots)\) to \((Tx,(I-T^*T)^{1/2}x,d_0,d_1,\ldots)\) using copies of the defect space. Replace \(H\) by \(H P_{\mathcal D}\), preserving all nonzero singular values in both norms. Thus \(NH=HU\).

Split the isometry as its unitary part and its unilateral shift part by orthogonal differences of successive ranges. Each part is estimated separately. On the unitary part \(H_0\), put \(A=H_0^*H_0\) and write \(U_0\) for the restricted unitary. Then \(U_0^* A U_0\le A\) implies equality by compactness. Indeed the positive top eigenspace of the smaller operator must lie in the top eigenspace of the larger and their dimensions agree. Continue on the complement, accounting for all positive eigenvalues. Thus \(U_0\) preserves the finite-dimensional positive eigenspaces of \(A\), and \(H_0\) sends an eigenbasis there to eigenvectors of \(N\) with unimodular eigenvalues. Such eigenspaces of \(N\) are orthogonal for different eigenvalues and invariant under \(S_2^*\) by commutation. On the eigenspace for \(\bar\zeta\), the restriction of \(R^*\) is the adjoint disk calculus of \(F(\zeta,\cdot)\) at the adjoint of the restricted \(S_2^*\). The uniform one-variable inverse gives a lower bound \(c_{m,\delta}>0\) there, also on the orthogonal sum since the image components stay in their respective eigenspaces. This proves the desired estimate on \(H_0\).

On the remaining part keep the symbol \(H\) and identify its input with \(\ell^2(\mathbb N_0;\mathcal E)\) with right shift \(U\). Then \(N^l H x=H U^l x\to0\) for every \(x\) by weak convergence and compactness. The map
\[
        J y=\big((I-N^*N)^{1/2}N^i y\big)_{i\ge0}
\]
is isometric on the closure of the range of \(H\) by telescoping. Hence \(JH\) has the same singular values as \(H\) and is a block Hankel matrix, since its \((i,j)\) block is
\((I-N^*N)^{1/2}N^{i+j}H|_{\mathcal E_0}\).
The output defect dimension need not equal the input multiplicity.

## 3. Two block estimates

For disjoint column blocks \(P_j\),
\[
                   \|\bigoplus_j L P_j\|_*\le\|L\|_*             \tag{OS3}
\]
where \(LP_j\) denotes restriction to the block. Indeed its input square after the direct sum is a pinching of \(L^*L\), with possible compression. For finitely many blocks average diagonal sign changes and use either the Schatten \(p/2\) norm or the sum of the first \(n\) eigenvalues. Pass to finite sections for countably many blocks. The row version follows by adjoints. Thus retaining rectangles with mutually disjoint row blocks, or mutually disjoint column blocks, then taking their direct sum, is contractive. The norms are unitarily invariant and obey the triangle inequality, the latter for the weak version by the supremum over input subspaces of dimension \(n\) in the Hilbert–Schmidt norm. Repeating an operator \(L\) in a direct sum \(k\) times increases the norm by **at least** \(k^{1/p}\), by using \(kn\) terms in the weak formula.

Choose an integer \(B=\lceil 8^p\rceil\) and index blocks by
\[
             I_{-1}=\{0\},\qquad I_j=[B^j,B^{j+1})\cap\mathbb Z
                                \quad(j\ge0),
\]
with corresponding input projections \(P_j\). For a block Hankel matrix \(L\),
\[
                \|L\|_*\le C_0\|\bigoplus_j L P_j\|_*           \tag{OS4}
\]
with an absolute \(C_0\). To see this, split by the **signed** difference of the two block indices. The norm on one such block diagonal equals the norm of the direct sum of its rectangles. The three differences of size at most one cost at most the right side without \(C_0\), each. At absolute difference \(g\ge2\), let \(j\) be the larger index and \(a=B^j\). Translate the smaller block forward by \(l\) and the larger backward by \(l\), where \(a/4\le l\le a/2\) is integral. Each rectangle is unchanged after identification, since the sum of the two indices is unchanged entrywise. The shorter index interval has length at most \(B^{j-g+1}\), also for index \(-1\). We can use \(k=\lfloor B^{g-1}/8\rfloor\) such translates with the shifted short intervals disjoint. Every translated input interval lies in \([a/4,Ba)\), hence within the union of blocks \(j-1,j\).

For fixed \(j\), the direct sum of the \(k\) rectangles is therefore contractively bounded in (OS3) by the restriction to the two input blocks, using disjoint rows if the short interval was on the output and disjoint columns otherwise. More precisely these are block pinching and compression operations on each such restricted matrix, so the same estimate applies to the direct sum over \(j\). Splitting the two-block inputs by the triangle inequality costs at most twice \(\|\bigoplus_j L P_j\|_*\), since either list of single input blocks has no repetition. Dividing by \(k^{1/p}\) bounds this signed diagonal by
\(2\cdot16^{1/p}B^{-(g-1)/p}\|\bigoplus_j L P_j\|_*\).
The series over both signs is summable with absolute constant. The sum gives \(L\) by entrywise identification, or use finite sections followed by the singular value variational principle. This proves (OS4).

## 4. Transferring the column blocks

Put \(K=\lceil(8M)^p\rceil\). For each \(j\ge0\) write \(a=B^j,\ u=\lfloor a/2\rfloor\). Use \(K\) integer shifts
\[
             L_{jl}=(K+l)Ba,\quad 0\le l<K,\qquad v=u+L_{jl}.
\]
For index \(-1\) take \(u=0,\ L_{-1,l}=K+l\). In every case \(v/(u+1)\le 1+4KB\). The adjoint of the power transfer followed by \(H\) gives
\[
       H U^u=\widehat G R^*H+\widehat b H U^v ,
\]
where the hats denote adjoints of the evaluated multipliers and the coefficients may depend on \(j,l\). Restrict to the input interval \(I_j-u\), thereby estimating the original block \(H P_j\) in terms of \((R^*H)|_{I_j-u}\) and \(H|_{I_j+L_{jl}}\), with harmless isometric relabeling. All \(\|\widehat G\|\le C p^\gamma\) and \(\|\widehat b\|\le M\).

The intervals \(I_j-u\) are disjoint within each parity of \(j\) (index \(-1\) is also disjoint from the positive slots). The intervals \(I_j+L_{jl}\) are disjoint over **all** \(j,l\), since at given \(j\ge0\) their lengths are less than \(Ba\), they lie between \(KBa\) and \(2KBa\), and the singleton list is below \(2K\). Taking direct sums for all \(j,l\) and using (OS3) therefore yields
\[
 K^{1/p}\|\bigoplus_j H P_j\|_*
       \le C p^\gamma K^{1/p}\|R^*H\|_*+ M\|H\|_* .             \tag{OS5}
\]
For the weak norm the upper bound for \(K\) repetitions used here is also exactly \(K^{1/p}\). For \(n/K\) nonintegral, the partial sum of repeated squares equals \(K\) times the linearly interpolated partial sum at \(n/K\). This is bounded by \(K\|L\|_{p,\mathrm w}^2(n/K)^{1-2/p}\) by concavity, including the first segment from zero.

For absorption one can replace \(8M\) in \(K\) by \(8(1+C_0)M\), which leaves every cost estimate unchanged up to a fixed multiplicative constant. Apply (OS4) to \(JH\), noting that \(J\) preserves the norm on each input block, and absorb \(C_0 M K^{-1/p}\|H\|_*\). This proves (OS1) by adding the unitary part. Use \(H=D^{1/2}\), \(p=2\) for (OS2).

## 5. A check on a single orbit and the limitation

For \(x\in\mathcal X\) put \(H_x e_j=N^j x\). When the right side is finite, (OS2) implies
\[
             \sum_{j\ge0}\|N^j x\|^2
               \le C\sum_{j\ge0}\|(N^{\oplus m})^j R^* x\|^2. \tag{OS6}
\]
Individual inversion gives finiteness on the left first. Independently apply (LRC1) with \(u=j-\lfloor j/2\rfloor,\ v=u+K(j+1)\) to \(N^{\lfloor j/2\rfloor}x\). Upon squaring and summing, the row terms have bounded duplication and the delayed terms at indices \(j+K(j+1)\) sum to at most \(1/(K+1)\) of the full left side by monotonicity. Taking \(K+1>4M^2\) gives (OS6).

Increasing the block base with \(p\) is essential to this proof of the exponent. Keeping a fixed dyadic base in (OS4) would give a loss of order \(p\) by the same summation. Neither (OS1) nor (OS6) compares the operator norms at \(p=\infty\). In the wandering problem one must still control how much singular mass of the one-coordinate orbit is carried by the actual parent terms at remote indices. The next test is the exact extremal identity of P04 with this orbit, including changes of disk center and earlier shifts.
