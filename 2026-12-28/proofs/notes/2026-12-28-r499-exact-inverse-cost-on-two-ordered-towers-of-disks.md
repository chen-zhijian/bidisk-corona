# R499. Exact inverse cost on two ordered towers of disks

28 December 2026. Endpoint. This gives the full limiting problem suggested by R498. The two lengths below count **circles**, independently of the row length \(m\). All algebras have the uniform norm. The exact cost limit and the comparison at a single cut are unconditional.

## 1. The ordered algebras

For \(d\ge1\), order \(\mathbb Z^d\) by the sign of the last nonzero entry as in R456. Write \(\mathcal L_d\) for the continuous functions on \(\mathbb T^d\) with frequencies nonnegative for this order, and \(\mathcal A_{d,e}\) on \(\mathbb T^d\times\mathbb T^e\) for the functions with frequencies nonnegative in **each** group. Product Fejér means give density of the allowed Laurent polynomials. Set \(\mathcal L_0=\mathbb C\). The character space of \(\mathcal L_d\) consists of disks with coordinates
\[
       (x_1,\ldots,x_{i-1},a,0,\ldots,0),\qquad
            |x_l|=1,\quad |a|\le1,\quad 1\le i\le d .           \tag{OD1}
\]
For evaluation, average away later variables, then extend analytically in variable \(i\). This rule is contractive and multiplicative because the last positive index of a product cannot be canceled by another allowed index at that position with no later entries. Conversely the images of the coordinate functions in a character have modulus at most one. If \(i\) is the first with modulus strictly less than one, every monomial with last index after \(i\) factors off arbitrarily high powers of \(x_i\) at unit norm. Its character value must vanish. In all remaining monomials any negative powers occur only in earlier unimodular coordinates, where multiplication by the compensating positive powers determines the value. The case with all coordinates unimodular is immediate by the same multiplication. For the product algebra the character space is the product of these spaces by density of sums of separated polynomials. Call a pair of the disks in (OD1), with earlier phases fixed, a cell.

Let a row \(Q\) in this product algebra obey \(\delta\le|Q|\le1\) on **every closed cell**. It has an individual algebra inverse by the character test. Write \(M_{\mathcal A}(Q)\) for the infimal uniform Euclidean norm of such columns. The same convention applies to one tower. Bounds only on the product of all the boundary circles would not suffice.

## 2. Transfer to actual parents, with the exact limit

For an allowed Laurent polynomial row write
\[
 Q_N(z,w)=Q(z,z^N,\ldots,z^{N^{d-1}};\ w,w^N,\ldots,w^{N^{e-1}}).
\]
Use the expression on the torus first. For all sufficiently large integers \(N\) it is an actual polynomial since bounded indices keep their last sign under this substitution. Then
\[
 \boxed{\quad
 \min_{\overline{\mathbb D}^2}|Q_N|\to\min_{\rm cells}|Q|,
 \quad \|Q_N\|\le\|Q\|,\qquad
                  M(Q_N)\to M_{\mathcal A}(Q).\quad}           \tag{OD2}
\]
There is a one-coordinate version with disk costs.

For the lower limit of the gap, take convergent subsequences of the arguments on the right along points in the closed bidisk. If some coordinate has limiting modulus below one, all subsequent powers have limit zero. A monomial whose last index is after the first such coordinate vanishes in the limit: its total exponent is at least half the leading positive power for large \(N\). Earlier negative powers when still needed are evaluated at arguments bounded away from zero. This proves convergence of the values to the character rule, including when an argument is zero. Conversely all the lists (OD1) can be approximated simultaneously. In one group choose the radius with \(r^{N^{i-1}}=|a|\) for \(0<|a|<1\). For \(a=0\) or \(|a|=1\) replace \(|a|\) by \(\exp(-\sqrt N)\) or \(\exp(-1/\sqrt N)\), respectively. The phases up to \(i\) can approximate arbitrary prescribed phases as \(N\to\infty\). Indeed their joint laws for the initial phase uniform tend to product Haar by testing any fixed Fourier index and using the last sign. Every fixed neighborhood of the requested tuple has positive limiting mass. This proves the gap claim. The upper bound on the norm follows on the torus.

For the upper limit of the cost approximate a near-optimal inverse by an allowed Laurent polynomial, substitute, and divide by the pairing, uniformly close to one by the torus estimate. For the reverse estimate we give a positive contraction. Let \(k_L\) be the mass-one Fejér kernel of degree \(L\), and average an algebra column \(J(z,w)\) on the distinguished torus with weight
\[
   \prod_{i=1}^d k_L(x_i\bar z^{N^{i-1}})
   \prod_{j=1}^e k_L(y_j\bar w^{N^{j-1}}).                      \tag{OD3}
\]
Denote the result by \(V_{N,L}J(x,y)\). For \(N>4(L+1)\) the mass is one by absence of nontrivial relations at those degrees. Analyticity of \(J\) and the last sign put the result in \(\mathcal A_{d,e}\). Each individual factor has expectation of \(1-\Re(x_i\bar z^{N^{i-1}})\) equal to \(1/(L+1)\) under the product weight, again by absence of relations, now through degree \(L+1\). The same holds for the second group. Thus, for fixed \(Q,d,e\), as \(L\to\infty\) within this constraint,
\[
        \|V_{N,L}(Q_N J)-Q\,V_{N,L}J\|
                                      \le o(1)\|J\|.            \tag{OD4}
\]
Use uniform continuity of the torus polynomial and the sum of the squared chord distances. Apply to uniformly bounded near-inverses with exact pairing for \(Q_N\), available by the upper limit. Divide by the pairing in \(\mathcal A_{d,e}\). This proves (OD2), without assuming any frequency bound on \(J\).

In particular the uniform problem at all gaps for fixed length is equivalent to the same uniform problem, independently of \(d,e\), on the ordered products. The forward implication uses polynomial approximation with arbitrarily small gap loss and rescaling, say to gap \(\delta/2\), then (OD2) and correction by the pairing. The reverse already includes \(d=e=1\). On a single tower the disk corona theorem gives a uniform bound \(K_\delta\) by this argument, independent of its length. In using the disk theorem, dilation and correction of the pairing pass the \(H^\infty\) estimate to algebra columns.

## 3. A single cut, even between long towers

Fix \(1\le p<d\). Separate \(x=(\xi,t)\) into the first \(p\) circles and the remaining \(d-p\). Write \(E\) for averaging all \(t\)-circles. It is a homomorphism on the larger algebra \(\mathcal B=C(\mathbb T^p,\mathcal A_{d-p,e})\) and
\[
       \mathcal A_{d,e}
        =\{J\in\mathcal B:\ EJ\in\mathcal A_{p,e}\}.           \tag{OD5}
\]
This follows directly by frequencies, including the requirement in the entire second coordinate group. Write
\[
    M_0=M_{\mathcal A_{p,e}}(EQ),\qquad
    M_1=\sup_\xi M_{\mathcal A_{d-p,e}}(Q(\xi,\cdot,\cdot)).
\]
For the latter all \(\xi\) are on the torus. Then
\[
       \max(M_0,M_1)\le M_{\mathcal A}(Q)
                    \le M_1+ K_\delta(M_0+M_1) .               \tag{OD6}
\]
Here \(K_\delta\) can be taken to be a fixed one-tower inverse bound with slack. Indeed the lower tests are restrictions. Take \(J_0\) in the earlier product of norm near \(M_0\), and \(H\in\mathcal B\) an inverse near \(M_1\). Such a continuous selection with slack follows by local division by a near-one pairing on a neighborhood of each \(\xi\), then a finite partition of unity in \(\xi\) only. This also shows finiteness without assuming any uniform two-tower solution. Use the same selection for \(T\in C(\mathbb T^p,\mathcal L_e)^m\) inverting \(EQ\), with \(\|T\|\le K_\delta\) by §2. With \(\iota_Q\) exterior contraction set
\[
                  J=H+\iota_Q\big(T\wedge(J_0-EH)\big).
\]
It still inverts \(Q\) since \(\iota_Q^2=0\). The difference \(J_0-EH\) is in the kernel of \(EQ\), and \((EQ)T=1\), so \(EJ=J_0\). This proves membership by (OD5), and (OD6) follows from \(\|\iota_Q\|\le|Q|\) on the exterior powers with their Euclidean norms.

In the R498 example \(d=2,e=1\), the large cost comes from the required lift of the trace, with a bounded upper cost on each later disk times the other variable. In general applying (OD6) along both axes bounds the full cost by a fixed factor times the maximum on the four rectangles of cells after two cuts. Iteration by halves still incurs a factor depending on the lengths. In particular (OD6) alone does not give the required estimate independent of the number of cells. The next test is whether one can reduce to cells with arbitrarily small oscillation and retain an arbitrary initial cost.
