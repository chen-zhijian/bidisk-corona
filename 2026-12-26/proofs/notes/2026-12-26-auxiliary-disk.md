# An auxiliary disk and finite lists of observations

Research draft, 26 December 2026. The estimates here are unconditional. Numbered references are to the December 24 collection. Section 51 of [006] already covers the alternating product example below, with more general monomials. The purpose is a reduction with no extension hypothesis on the parameter, and the consequences for tests that can concentrate.

## 1. Adding an analytic disk row

Let \(X\) be an open set in a polydisk. Write \(\mathcal C_X(R)\) for the infimum of supremum norms of bounded holomorphic columns solving \(RG=1\) on \(X\). Norms are Euclidean on all rows and columns. Suppose \(\|R\|_\infty\le A\), \(p:X\to\mathbb D\) is holomorphic, and \(b:\mathbb D\to\mathbb B^q\) is a bounded holomorphic row of norm at most one. Then
\[
 \sup_{v\in\mathbb D}
 \mathcal C_X([R,b(p)-b(v)])\le L
 \quad\Longrightarrow\quad
 \mathcal C_X(R)\le C(A,L).
 \tag{A1}
\]
The bound is independent of all dimensions, \(X,p,b\). The converse holds with the original cost, by adjoining zero coefficients. A constant parameter on the unit circle can be handled separately if \(b\) has a value there, by working directly with the frozen observation. We use interior parameters below.

On an independent disk with variable \(t\), let
\(D(t,x)=[R(x),b(p(x))-b(t)]\).
Use [020, §6, (9)–(10)] with \(U=D_{\rm Hilbert}=b\), \(R_{\rm Hilbert}=1\), and oscillation \(\eta=1/(8(1+L))\). It gives a smooth locally finite nonnegative partition \(\theta_\lambda\). The sum \(\sigma=\sum|\nabla\theta_\lambda|\) satisfies \((1-|t|)\sigma\le C_\eta\) and \(\sigma dA\) has Carleson norm at most \(C_\eta\). Pick a \(v_\lambda\) on each nonempty support. A column \(G_\lambda\) solving at \(v_\lambda\) of norm at most \(L+1\) gives an actual solution \(G_\lambda/(D G_\lambda)\) near that support because \(|DG_\lambda-1|\le 1/8\) there (enlarge slightly, with \(1/4\) in place of \(1/8\)). Average these columns with the partition to obtain \(G\) smooth in \(t\), holomorphic in \(x\), with
\[
 DG=1,\quad \|G\|\le 2(L+1),\qquad
 \|\partial_{\bar t}G\|\le 2(L+1)\sigma.
\]
Use the scalar integral kernel of [021, §4, 'A bounded correction'] with the same majorant for every \(x\) to solve
\(\partial_{\bar t}V=G\wedge\partial_{\bar t}G\).
It gives \(\|V\|_\infty\le C_\eta (L+1)^2\) for the Hilbert exterior norm. The absolutely dominated integral is holomorphic in \(x\) by Morera. On compact \(t\)-sets the near-diagonal part of the kernel has uniformly integrable \(O(|t-v|^{-1})\) singularity and the rest is dominated, giving the continuous representative. Since \(D\partial_{\bar t}G=0\), \(G-\iota_D V\) is jointly holomorphic and solves the equation. Its bound uses only \(A,L\), as \(\|\iota_D\|\le A+2\). Restrict to \(t=p(x)\). The first block of coefficients solves for \(R\). This proves (A1).

For polydisk algebra rows the cost is unchanged on passing to bounded holomorphic columns. Indeed dilate any such column and use uniform continuity of the given row, then divide by the resulting scalar pairing. Only the existence of an individual dilation is needed.

## 2. The local form and a disk patch

For \(a>0\) one may replace the premise of (A1) by local solvability of the original \(R\) on
\[
 X_v=\{x\in X:\|b(p(x))-b(v)\|<a\}
\]
only if an extension or a separate patching argument is supplied. In (A1) the frozen solutions are **global** solutions for the enlarged row. They are not columns given just on \(X_v\).

Here is a valid local variant for an independent coordinate. Let \(X=\mathbb D_t\times Y\), \(b=b(t)\) a holomorphic row of norm at most \(A\), \(R=R(t,y)\) bounded by \(A\). Suppose \(R\) has an inverse of norm \(L\) on \(\{\|b(t)\|<a\}\times Y\). Then
\[
 \mathcal C_X([R,b])\le C(A,L,a).
 \tag{A2}
\]
Take the partition for \(b/\max(1,A)\) with oscillation in \(b\) smaller than \(a/8\). At a representative of norm below \(a/2\) use the given inverse. Otherwise use \(b(t_0)^*/(b(t)b(t_0)^*)\) on the patch, which has norm at most \(4/a\). Average and correct exactly as before, now using the row \([R,b(t)]\) and solving in \(t\). The empty set case is included. In particular for one scalar \(g\) and Hilbert rows \(b(z),c(w)\) of bounded norm, the pointwise lower bound \(\delta\) on \([g,b,c]\) gives a uniform inverse independent of the row lengths. On the product of the two sublevel sets of height \(\delta/4\), use \(1/g\). First apply (A2) in \(w\) with \(z\) restricted to its sublevel set, then in \(z\) with \(w\) unrestricted.

## 3. Tests preserving finite lists

For every bounded list of successive observations there is the following contrapositive. Suppose \(\|R_j\|_\infty\le A\) and \(\mathcal C(R_j)\to\infty\) on the bidisk. At each of \(d\) stages, choose \(p_{ij},b_{ij}\) as in (A1). These choices may depend on all earlier selected values for that \(j\). One can select \(v_{ij}\) so that
\[
 \mathcal C([R_j, b_{1j}(p_{1j})-b_{1j}(v_{1j}),\ldots,
                  b_{dj}(p_{dj})-b_{dj}(v_{dj})])\to\infty.
 \tag{A3}
\]
Indeed at each stage use a cost at least half its supremum if finite and positive, or at least \(j\) if infinite. By (A1) no bounded subsequence can occur. The row bound after \(i\) steps is at most \((A^2+4i)^{1/2}\). For predetermined strategies even the depth can increase sufficiently slowly, by a diagonal choice. We have no bound uniform in arbitrary depth.

If all data are in the bidisk algebra, the full-cost identity (T3) in 2026-12-26-triangular-tests.md gives triangular tests with unit vectors \(y_j\) such that
\[
 \|R_j(U,V)^*y_j\|^2+
 \sum_{i=1}^d
 \|b_{ij}(p_{ij})(U,V)^*y_j-b_{ij}(v_{ij})^*y_j\|^2\to0.
 \tag{A4}
\]
Here constant columns are tensored with \(y_j\). The number of entries can grow with \(j\), since each finite individual identity is exact. Tests may change. Neither retention of the initial block nor retention of a preassigned singular vector follows. For observations of \(z,w\) separately, the selected values are approximately realized simultaneously at some \((z_j,w_j)\) for any fixed depth. Otherwise a disk observation row in one coordinate has a uniform pointwise gap along a subsequence, and (A2) with the empty sublevel set gives a uniform inverse for it. This would contradict (A3).

## 4. Alternative proof of a known application

Let the row have the form \([g,R]\) where \(g\) is any scalar Schur function, and \(R\) consists of a fixed number of bounded finite sums of products
\[
 L\,T_s(p_s)\cdots T_1(p_1)v,\qquad p_i\in\{z,w\},
 \tag{A5}
\]
with analytic contractions \(T_i\), \(\|v\|\le1\), and \(\|L\|\) bounded. Take fixed upper bounds on the lengths, numbers of sums and terms, but arbitrary finite Hilbert dimensions. A uniform pointwise gap on \([g,R]\) gives a uniform inverse.

In a putative failing sequence freeze each successive \(T_i(\cdot)v_{i-1}\) by (A3), starting at \(v_0=v\). Use coordinates to regard these vector-valued maps as rows. Denote the selected vector by \(v_i\), and collect all observation errors by variable as \(b(z),c(w)\). On \(\|b\|,\|c\|<a\) each product differs from \(Lv_s\) by at most \(s\|L\|a\), by telescoping. More strongly each entry of \(R\) minus its selected constant is a linear combination of those errors with coefficient column of uniformly bounded norm on the full bidisk, using the remaining contractions.

If the norm of the selected constant row is at least \(\delta/4\), this linear combination gives a uniform inverse of the augmented row. Otherwise choose \(a\) depending only on the stated bounds and \(\delta\) so that \(\|R\|\le\delta/2\) on the product of sublevel sets. Then \(1/g\) is uniformly bounded there. Apply (A2) twice to solve \([g,b,c]\), again contradicting (A3). This proof applies to any finite dimensions without approximating the operators in operator norm. The stronger monomial version in [006, §51] uses extension arguments. The reduction (A1) allows arbitrary \(p\), but the final product-of-sublevels argument here uses the independent coordinates.

