# Weighted division for inner powers by successive coarsening

26 December 2026. This strengthens (Z2)–(Z3) in
[High weighted slots](2026-12-26-high-weighted-slots.md) and removes
the monomial restriction in (E7) of
[All Cantor widths](2026-12-26-all-cantor-widths.md).
The high-slot argument here uses product Hardy division and (Z1).
It needs no power transfer for a general inner function.

## 1. Two inner functions

Let \(P,Q\) be any two scalar inner functions on the bidisk, including
constants of modulus one. Use their boundary values. Fix a probability
\(\nu\) on the circle, \(0<\eta\le1\), and put
\[
         u=Q\bar P,\qquad W_\eta(v)=\int P_{(1-\eta)t}(v)\,d\nu(t),
                 \qquad \|h\|_\eta^2=\int|h|^2 W_\eta(u)\,dm_2 .
\]
The norm is on product Hardy space, equivalent to its ordinary norm at
each fixed \(\eta\) since \(\eta/2\le W_\eta\le2/\eta\).
For \(F\in A(\mathbb D^2)^{1\times m},\ \delta\le |F|\le1\) and
\(p=P\) or \(Q\), the following holds for every \(h\in H^2\)
and integer \(n\ge1\):
\[
      FV=p^n h,\qquad
      \|V\|_\eta\le C_{\delta,m}\big(1+(n\eta)^{-1}\big)\|h\|_\eta .
                                                                 \tag{Z4}
\]
The norms of columns use their Euclidean lengths. Neither inner
function needs a continuous extension. All products below are analytic
multipliers on ordinary Hardy space whenever so specified.

For \(\eta\le\theta\le1\) there is an absolute \(C\) such that
\[
 C^{-1}\eta/\theta\le W_\theta(v)/W_\eta(v)\le C\theta/\eta.
                                                                 \tag{Z5}
\]
Indeed a single Poisson kernel at width \(s\in(0,1]\) is comparable
to \(s/(s^2+|v-t|^2)\) uniformly on the circle, since the actual
denominator is \(s^2+(1-s)|v-t|^2\). Compare at the same center and
integrate. The comparison constants do not depend on how \(u\) is
distributed. The same conclusions hold for a mixture with individual
widths \(s\ge\eta\), replacing \(s\) at the coarser step by
\(\max(s,\theta)\).

Fix \(\alpha=1/8\) and take an integer \(A_0\ge1\) so (Z1), at any
width \(\theta\), gives polynomials \(b,c\) of degree at most
\(L\le A_0/\theta\), with
\[
       |c|\le2\sqrt{W_\theta},\qquad |b|\le2/\sqrt{W_\theta},
                         \qquad |1-bc|\le\alpha .
\]
At one step suppose the remaining target is \(p^j h_j\), with
\(j\ge 8A_0\). Take \(\theta=\max(\eta,8A_0/j)\). Then \(2L\le j/4\).
For \(p=P\) use \(b'=b(u),c'=c(u)\). For \(p=Q\) use
\(b'=\overline{b(u)},c'=\overline{c(u)}\).
In either case \(p^L b'\) and \(p^L c'\) are bounded holomorphic
multipliers by expanding their finitely many terms.

Solve in **ordinary product Hardy space**
\[
             F Y=p^L c' h_j,\qquad
     \|Y\|_2\le C_{\delta,m}\sqrt{\theta/\eta}\,\|h_j\|_\eta .
\]
This uses (Z5) and product Hardy division, for example the degree-zero
case of the homotopy in [Concentrated weights](2026-12-26-concentrated-weights.md).
Set \(V_j=p^{j-L} b' Y\). The second multiplication and (Z5) give
\[
     \|V_j\|_\eta\le C_{\delta,m}(\theta/\eta)\|h_j\|_\eta,\qquad
     p^j h_j-F V_j=p^j(1-b'c')h_j .
\]
One cannot simply divide this column by \(b'c'\) in the bidisk algebra.
Instead put \(j'=\lceil j/2\rceil\) and
\(h_{j'}=p^{j-j'}(1-b'c')h_j\). This is analytic because
\(j-j'\ge 2L\); it has norm at most \(\alpha\|h_j\|_\eta\).
The residual is precisely \(p^{j'}h_{j'}\).

Start from \(j=n,h_n=h\) and repeat until \(1\le j<8A_0\).
At step \(l\), \(j\ge n/2^l\) and \(\|h_j\|_\eta\le\alpha^l\|h\|_\eta\).
The costs are bounded by
\[
          C_{\delta,m}\left(1+\frac{8A_0\,2^l}{n\eta}\right)
                                      \alpha^l\|h\|_\eta .
\]
At the terminal step use ordinary product division and the two pointwise
weight bounds for cost \(C_{\delta,m}\eta^{-1}\alpha^l\|h\|_\eta\),
also bounded by the displayed expression after changing its constant,
since \(n/2^l<8A_0\). The sum converges uniformly since \(2\alpha<1\).
The sum of the columns solves the exact equation, proving (Z4).
The iteration is finite for every \(n\).

## 2. Returning to directions

Take \(P=\varphi(z)\) nonconstant disk inner and \(Q=w\). For the Wold
slots in \(\varphi\) at fixed \(u=w\bar\varphi\), the proof of (Z3)
now works verbatim with (Z4). In detail, split a target supported
in slots at least \(4n\) by a smooth angular cutoff retaining modes
through \(n\), supported up to \(2n\). The kernel has absolute bound
\(C n(1+n|t|)^{-3}\), and angular translation costs at most
\(1+|t|/\eta\). Thus the two portions have norms bounded by
\(C(1+1/(n\eta))\) times the original norm. In the low portion strip
\(\varphi^n\), and in the high portion strip \(w^n\). The allowed
powers \(0,\ldots,l\) in slot \(l\) guarantee membership after
stripping, and both norms are unchanged by the respective divisions.
Consequently
\[
   P_{<4n}h=0\quad\Longrightarrow\quad
      FV=h,\qquad \|V\|_\eta
           \le C_{\delta,m}\big(1+(n\eta)^{-1}\big)^2\|h\|_\eta .
                                                                 \tag{Z6}
\]
For constant \(\varphi\) the angular weight depends only on \(w\),
so multiplication by its outer square root and its inverse gives
a uniform division bound on the entire weighted Hardy space.

Thus (E7) holds with \(z^a\) replaced by **any disk inner function**
\(\varphi\), with the same uniformity in the width, depth and row.
Indeed the entire low-slot proof (E8)–(E12) takes place in the
\(\varphi\)-Wold decomposition and uses no monomial assumption.
Projection to slots commutes with scalar functions of the directions.
At the last step use (Z6) with \(n=T/4\). The remaining invocation of
(11) is only for the ordinary power \(w^M\), exactly as there. No
uniform extension of (11) to arbitrary inner functions is asserted.
At fixed \(\eta\) the infinite tree follows by uniform convergence
of the angular weights, as in that note.

