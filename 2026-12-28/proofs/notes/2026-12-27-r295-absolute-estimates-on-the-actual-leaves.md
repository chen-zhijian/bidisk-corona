# R295. Absolute estimates on the actual leaves of disk substitution trees

27 December 2026, endpoint. Working proof. The inputs are [R287 §5](2026-12-27-r287-connected-lifts-detected-by-a-summable-family.md), [R292 §1](2026-12-27-r292-moving-powers-disk-substitutions-and-finite-feedback.md), [R290 (RP1)–(RP3)](2026-12-27-r290-rounding-a-disk-partition-with-carleson-packing.md), [R291 §2](2026-12-27-r291-constancy-of-adaptive-disk-observations.md) and the disk integral of [R281 §2](2026-12-27-r281-iterating-the-scalar-level-extension.md). This addresses the question after [R294 (VG4)](2026-12-27-r294-using-disk-substitutions-as-inputs-to-further-observations.md). It also works directly for queries on the original bidisk.

## 1. Statement

Let \(X\) be a countable disjoint union of full open bidisks, \(A_X=H^\infty(X)\), \(U_X\) the complement of the closure of the point evaluations in \(M(A_X)\), and \(C\subset U_X\) nonempty, compact and connected. A bounded scalar function is rigid if its character value is constant on every such continuum. A family is uniformly rigid when every assignment to countably many bidisks is rigid. A family of holomorphic maps \(q\) into the open disk has **disk substitution** when all \(H(q)\) are uniformly rigid, with arbitrary disk Schur functions \(H\) varying by copy. A common finite bound on the \(H\)'s suffices by rescaling.

On each bidisk use an adaptive tree as in R281 §1 with uniform depth \(D\), overlap \(B\) and partition bounds \(K\) in (LE1). Each query is a function on the **full bidisk** from a family with disk substitution, allowed to depend on the copy and the preceding labels. The family condition is required also for arbitrary assignments and repetitions of the queries at a given depth. Finite unions of such families are allowed by partitioning the copies with finitely many idempotents. There is no (LE5) assumption for these queries.

There is a countable enlarged union \(X'\) of full copies labeled by paths, allowing repetitions. Write \(Y\subset X'\) for the union of the actual sets on the labeled copies cut out by
\[
        \theta_{\lambda}(q(x))>1/(4B)
             \quad\text{at each query along the path}.             \tag{AL1}
\]
These sets lie in the usual leaves where the weights are positive. There is a compact connected \(C'\subset U_{X'}\) projecting homeomorphically onto \(C\) under restriction to the original functions. There are finitely many rigid \(d_i\in A_{X'}\) and \(b>0\) such that
\[
  \widehat d_i|_{C'}=0,\qquad
            \sum_i |d_i(x)|\ge b\quad (x\in X'\setminus Y).       \tag{AL2}
\]
The list and the bound can depend on \(C\) and the trees. For every \(\psi\in C'\) one has
\[
             \psi(g)\in\overline{g(Y)}
                          \qquad(g\in A_{X'}).                    \tag{AL3}
\]
The same lift works for **all** scalar tests, including arbitrary bounded holomorphic families varying by path. In particular \(\|g\|_Y\le\epsilon\) implies \(|\psi(g)|\le\epsilon\), and a scalar lower bound in modulus also passes to every \(\psi\). No common sequence of points realizing several free scalar values is asserted.

## 2. One free scalar

Suppose a finite list of rigid \(d_i\in A_X\) vanishes at a character \(\chi\). Put \(d(x)=\sum_i|d_i(x)|\). Then
\[
       \inf_{x\in X}\big(|g(x)-\chi(g)|+d(x)\big)=0
                            \qquad(g\in A_X).                    \tag{AL4}
\]
Otherwise the row \(g-\chi(g),d_1,\ldots,d_k\) has a uniform positive Euclidean gap on \(X\), by finiteness. R287 §5 gives a bounded holomorphic inverse, contradicting the character values. In particular, a holomorphic \(g\) with \(|g|\le M d\) has \(\chi(g)=0\). Applying (AL4) on \(X'\) proves (AL3) from (AL2), since every sufficiently good approximating point must be in \(Y\).

## 3. A single query

Write \(X_1\) for the union of single disks indexed like \(X\). By disk substitution all \(\chi\in C\) induce one and the same character \(\xi\) on \(H^\infty(X_1)\), via \(h\mapsto\chi(h(q))\). All disk data below can vary by copy. We construct a bounded linear map \(T:A_{X\times\mathbb N}\to A_X\) such that
\[
                     \psi_\chi(h)=\chi(T(h))                     \tag{AL5}
\]
is a character projecting onto \(\chi\), together with (AL2) for one step. Finite label sets can be padded by repeating a chosen label for unused indices and using zero coefficients there. In each case the map \(\chi\mapsto\psi_\chi\) is continuous by (AL5), with inverse on its image given by projection. Its image is in \(U_{X\times\mathbb N}\), since projection takes point evaluations to point evaluations.

### 3.1. Interpolation

Suppose \(\xi(B_0)=0\) for the Blaschke product of a family of uniformly interpolating lists \((v_j)\), with the conventions of R291 §2. Use \(l_j\) from (CO2), so \(\sum |l_j|\le L^2\), and set
\[
                    T(h)(x)=\sum_j l_j(q(x))h_j(x).
\]
The sums here and below are holomorphic by local normality of the partial sums and pointwise absolute convergence. For a fixed \(x\), put \(T_s(h)=\sum_j l_j(s)h_j(x)\) on its parameter disk. At every genuine node \(v_i\) this equals \(h_i(x)\). Hence the bounded disk functions
\[
  T_s(hg)-T_s(h)T_s(g),\qquad T_s(\mathbf1)-1,\qquad
                      \sum_j l_j(s)\phi_{v_j}(s)
\]
vanish at every node, where \(\phi_v(s)=(s-v)/(1-\bar v s)\). Their moduli are bounded by \(|B_0(s)|\) times, respectively, \((L^2+L^4)\|h\|\|g\|,\ 1+L^2,\ L^2\), by Blaschke division. Dummy indices have \(l_j=0\) and may have \(v_j=0\). Empty lists use \(B_0=1\). Substitute \(s=q(x)\) and apply (AL4) with the rigid \(B_0(q)\) annihilated throughout \(C\). This proves multiplicativity, unitality and
\[
                  \psi_\chi\big((\phi_{v_j}(q))_j\big)=0.
\]
Diagonal functions are preserved in character value because \(T\) commutes with multiplication by them.

For each index choose a label \(\lambda(j)\) with \(\theta_{\lambda(j)}(v_j)\ge1/B\). By the gradient bound in (LE1) there is a uniform \(r>0\) such that \(|\phi_{v_j}(q)|<r\) implies (AL1), as in R281 §2. The indexed function \((\phi_{v_j}(q))_j\) is rigid by disk substitution on the enlarged union. It supplies (AL2).

### 3.2. Avoidance

Otherwise use R290 to round the partition into \(\omega_j\), with closed exceptional region \(E\) on each parameter disk. By R291 §2, \(\xi\) misses the closure of evaluations of \(E\) in \(M(H^\infty(X_1))\). Thus there are finitely many \(f_i\in H^\infty(X_1)\), annihilated by \(\xi\), such that \(\max_i |f_i|\ge b_0>0\) on \(E\). Indeed take a basic neighborhood missing that compact set and subtract the character values of its defining functions. For empty \(E\) use one zero function and \(b_0=1\). Put \(e(s)=\sum_i|f_i(s)|\).

Construct bounded holomorphic disk functions \(\Omega_j\) satisfying
\[
        \sum_j|\Omega_j(s)-\omega_j(s)|\le M e(s),\qquad
        \sum_j|\Omega_j(s)|\le 1+M\|e\|_\infty=:P.                \tag{AL6}
\]
On \(E\) choose the first \(i=i(v)\) with \(|f_i(v)|\ge b_0\). Put
\[
 D_{ij}(v)=\mathbf1_{\{i=i(v)\}}
           \partial_{\bar v}\omega_j(v)/f_i(v)
\]
on the selected piece and zero everywhere else, with no division on unselected pieces. Then \(\sum_i f_iD_{ij}=\partial_{\bar v}\omega_j\). By (RP2) there is a common admissible derivative density \(\sigma\) with \(\sum_j|D_{ij}(v)|\le b_0^{-1}\sigma(v)\). Use the Jones kernel of R281 §2 on the parameter disk and define
\[
       V_{ij}(s)=\int K_\sigma(s,v)D_{ij}(v)\,dA(v),\qquad
       \Omega_j(s)=\omega_j(s)-\sum_i f_i(s)V_{ij}(s).
\]
Equation (LE4) with the identity parameter gives holomorphy of \(\Omega_j\). The absolute integral bound gives \(\sum_j|V_{ij}(s)|\le M\) by summing under the absolute integral, with \(M\) independent of the disk and the index \(i\). This proves (AL6). The functions \(V_{ij}\) themselves are never tested by a character.

Now take
\[
 T(h)(x)=\sum_j\Omega_j(q(x))h_j(x),\qquad
 A(h)(x)=\sum_j\omega_j(q(x))h_j(x).
\]
Thus \(\|T\|\le P\) and \(|T(h)-A(h)|\le M e(q)\|h\|\). Off \(q^{-1}(E)\), \(A\) selects one label and is pointwise multiplicative. On \(q^{-1}(E)\) its multiplicative defect is at most \(2\|h\|\|g\|\), while \(e(q)\ge b_0\). Consequently
\[
 |T(hg)-T(h)T(g)|
       \le \big(M(2+P)+2/b_0\big)e(q)\|h\|\|g\|,
       \qquad |T(\mathbf1)-1|\le M e(q).
\]
The functions \(f_i(q)\) are rigid and killed on \(C\). Apply (AL4) to the holomorphic defects to obtain a character in (AL5), again preserving diagonal functions.

On the enlarged union take \(h_j=\Omega_j(q)\). Off \(q^{-1}(E)\) the selected weight is one, so \(|A(h)-1|\le M e(q)\) by (AL6). On the exceptional preimage the bound \(P+1\) suffices. Thus \(|T(h)-1|\le [MP+M+(P+1)/b_0] e(q)\), and \(\psi_\chi(h)=1\) by (AL4). The rigid list on the enlarged union consists of the diagonal \(f_i(q)\) and the indexed \(1-\Omega_j(q)\). Each is killed throughout the lifted continuum. Where (AL1) fails for the chosen index \(j\), (RP2) gives \(\omega_j(q)=0\). Thus
\[
           1\le |1-\Omega_j(q)|+M e(q),
\]
which implies (AL2) with \(b=1/\max(1,M)\). For padded indices use \(\omega_j=\Omega_j=0\), so the same bound holds regardless of their assigned label.

## 4. Iteration and closure

Pad to a common depth by trivial one-label partitions. At each step apply §3 on the current countable disjoint union of full bidisks. Every earlier separator is a bounded disk function of a query, with both assigned by copy. Its pullback to any further copies remains rigid by the arbitrary repetition hypothesis on disk substitution. Projection alone would only give that the preimage of \(U_X\) lies outside the evaluation closure upstairs. Earlier vanishing persists by projection of the chosen continua. Concatenate all finite lists and use the minimum of their positive bounds. A point outside (AL1) fails at some step, so (AL2) holds. At depth zero the list can be empty and \(Y=X\). This completes the proof of (AL1)–(AL3).

Here are consequences for families, always with uniform tree bounds at each fixed tolerance and the full assignment hypothesis for queries.

1. If on each actual leaf a global scalar \(g\) is within \(\epsilon\) of a bounded global scalar \(h_{\rm label}\) on the indexed full copy, then
   \[
       |\chi(g)-\psi_\chi(h_{\rm label})|\le\epsilon.             \tag{AL7}
   \]
   Use (AL3) on their difference. A uniform bound is needed for the indexed family over the union. In particular a bounded scalar family with actual-leaf oscillation tending to zero on such trees is uniformly rigid. Choose a constant from each nonempty leaf and zero for empty leaves. Every bounded copywise constant list is constant as a character value on the lifted continuum by uniform approximation by finite-range lists and connectedness. Thus the diameter is at most \(2\epsilon\). The same argument works for uniformly rigid indexed approximants. A norm error of bounded holomorphic Hilbert columns on the leaves yields (AL7) after pairing with any bounded holomorphic indexed row of norm at most one, using the global scalar difference after pairing. The lift is independent of these rows.
2. Suppose an open-disk-valued family \(p\) satisfies the alternatives (LE2) on the **actual** leaves of these trees, with \(a>0\) arbitrarily small and \(c(a)>0\) uniform over the family and the moving target \(t\). Then \(p\) has disk substitution. Indeed put \(Q=\phi_t(p)\). Let \(I\) be the copywise indicator of leaves assigned the lower bound \(|Q|\ge c(a)\), choosing one alternative in cases of overlap. Its character value is constant and either zero or one on the lifted continuum. If one, apply (AL3) to \(IQ+(1-I)\) to get \(|\chi(Q)|\ge\min(c(a),1)\) throughout \(C\). If zero, apply (AL3) to \((1-I)Q\) to get \(|\chi(Q)|\le a\) throughout. A zero somewhere forces the second case at every tolerance. This gives property 2 of R292 §1, hence disk substitution. This closure can be iterated through any fixed finite number of stages.
3. A finite holomorphic row \(F\) on \(X\) with \(0<\delta\le |F|\le1\) has a bounded holomorphic inverse if there is a tree as above with bounded indexed **global** columns \(G_{\rm label}\) satisfying \(|1-FG_{\rm label}|\le\tau<1\) on the corresponding actual leaves. Otherwise a character killing the row belongs to \(U_X\) by the gap. Use this singleton for \(C\) and (AL3) for the residual, a contradiction. A common bound on the indexed global columns, fixed \(\tau<1\), row length, gap, tree and family hypotheses give a uniform inverse bound for the class by assembling a sequence of putative counterexamples on \(X\). For algebra parents with the gap on the closed bidisk the dilation and scalar correction of R281 §1 give the algebra conclusion in this class. Columns defined only on individual leaves require a further argument.

## 5. Limits of the transfer

By (AL3) each \(\psi\) gives a well-defined contractive character on the uniform closure in \(H^\infty(Y)\) of \(A_{X'}|_Y\). In fact for any finite list \(h=(h_1,\ldots,h_k)\) of rigid functions on \(X'\) and one free \(g\in A_{X'}\),
\[
                  (\psi(g),\psi(h))\in
                         \overline{(g,h)(Y)}.                    \tag{AL8}
\]
Append \(h_i-\psi(h_i)\) to the list (AL2) in (AL4). This proves (AL8) and transfers any closed constraint on one free scalar and these rigid tests, including absolute estimates depending continuously on their values.

For several unrestricted bounded global scalars \(g_1,\ldots,g_k\), applying (AL3) to each polynomial in them puts their character tuple in the rational hull of the compact closure of their joint range on \(Y\). This says every polynomial evaluated at the tuple takes that value somewhere on the compact set. It gives no joint approximating sequence. Joint approximation for arbitrary finite lists, even at depth zero, would put the character in the closure of evaluations. The one-free-scalar argument (AL4) does not prove it.

There is also an elementary obstruction to exact extension of all bounded data from a graph restricted to a leaf without a margin. Use \(p(z,w)=z^2\) and the disk leaf \(O=\{\Re s>0\}\), given by the positive set of \(\theta(s)=\exp(-1/\Re s)\) for \(\Re s>0\) and zero otherwise. The two weights \(\theta,1-\theta\) satisfy (LE1) by bounded gradient. The bounded holomorphic function \(\operatorname{sgn}(\Re z)\) on \(p^{-1}(O)\) is constant on each of its two components. If \(H(z,w,s)\) on \(\mathbb D^2\times O\) extended it with norm \(M\), the odd part in \(z\) of \(H(z,0,r^2)\) would have value one at \(r\), for every \(0<r<1\). Schwarz's lemma gives \(1\le Mr\), impossible. This example does not exclude extension after a fixed shrinking of the leaf. Nor does it settle extension of characters to all of \(H^\infty(Y)\).

The remaining division question is whether a useful uniform tree or a stronger transfer with genuinely local columns is available for arbitrary parents. Neither unrestricted approximation nor strictness follows here.
