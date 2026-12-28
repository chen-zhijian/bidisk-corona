# R287. Connected lifts detected by a summable family

27 December 2026, endpoint. Working proof. We describe a way to propagate constancy on connected sets through a countable sum. We also obtain an exact nonzero-index lifting result without any uniform tail. The scalar product argument develops [006 §15 (29)–(30)](../../output/pdf/bidisk-corona-2026-12-24/notes/006-bidisk-theorem-D.tex) and [R286 §2](2026-12-27-r286-iterating-countable-sums-with-a-uniform-tail-at-zero.md). No connectedness of the full maximal ideal space is assumed.

## 1. The nonzero values above a character

Let \(X\) be a countable disjoint union of open sets in a polydisk, \(B=H^\infty(X)\), \(B'=H^\infty(X\times\mathbb N)=\ell^\infty(B)\). Write
\(\pi:M(B')\to M(B)\) for restriction to the diagonal copy of \(B\). In particular these are compact Hausdorff spaces. Let \(a=(a_j)\in B'\) with \(\sum_j|a_j(x)|\le K\) pointwise. Define
\[
        P_a(t)=\prod_j(1-t a_j)\in B,\qquad
        P_{\chi,a}(t)=\chi(P_a(t)).
\]
Both are entire with norm bound \(e^{K|t|}\) and value one at zero, by pointwise products, normal families and the parameter Cauchy estimate as in 006 §15. The following hold.
\[
 \{\psi(a):\pi\psi=\chi\}\setminus\{0\}
                  =\{1/t:P_{\chi,a}(t)=0\}.                     \tag{CL1}
\]
For every \(r>0\), only finitely many **characters** over \(\chi\) have \(|\psi(a)|\ge r\). At each \(\psi\) with \(\psi(a)\ne0\), the map \(\pi\) is open in the sense that every neighborhood of \(\psi\) maps onto a neighborhood of \(\pi\psi\) or a larger set.

For the forward implication in (CL1) factor \(P_a(t)=(1-t a_j)\prod_{k\ne j}(1-t a_k)\) in the \(j\)-th copy. The complementary products have uniform bounds, so the factorization holds in \(B'\). For the converse take any zero \(t_0\). Apply (30) in 006 to this product. More explicitly, the functional
\[
 \Lambda_t(H)=\chi\left(\sum_j a_j H_j\prod_{k\ne j}(1-t a_k)\right)
\]
has norm at most \(K e^{K|t|}\) and is entire. On \(\mathbf1\) it equals \(-P'_{\chi,a}(t)\). At a zero of multiplicity \(l\), its first nonzero derivative at \(t_0\) has order less than \(l\). This derivative annihilates both \((\ker\chi)B'\) and \((1-t_0a)B'\) by differentiating
\(\Lambda_t((1-ta)H)=P_{\chi,a}(t)\chi(\sum a_jH_j)\).
Thus the generated ideal is proper, giving the claimed extension by the maximal ideal theorem.

For finiteness, take any finite list of distinct lifts with the same nonzero value \(\lambda\). Choose \(H\in B'\) separating these characters by a linear combination of finitely many separating functions, avoiding finitely many proper hyperplanes. Apply (CL1) to \(a(1+sH)\). For every sufficiently small nonzero \(s\), these characters give distinct reciprocal zeros near \(1/\lambda\). The products converge in norm on compact parameter disks to \(P_a\) as \(s\to0\), by telescoping the pointwise products and using the absolute sum bound. Rouché's theorem bounds the size of the list by the multiplicity at \(1/\lambda\). Only finitely many such zeros have \(|t|\le1/r\).

To prove openness, fix \(\psi\) over \(\chi\), \(\lambda=\psi(a)\ne0\). Choose \(H\) separating all lifts over \(\chi\) with \(|\psi'(a)|\ge|\lambda|/2\). For a sufficiently small nonzero \(s\), the value \(\mu=\psi(b)\) of \(b=a(1+sH)\) occurs only at \(\psi\) over \(\chi\). Indeed take \(|s|\|H\|<1/4\), and avoid finitely many coincidences. Given an open neighborhood \(V\) of \(\psi\), compactness gives neighborhoods of \(\chi,\mu\) whose product misses the image of \(M(B')\setminus V\) under \((\pi,\widehat b)\). For all \(\chi'\) sufficiently near \(\chi\), \(P_{\chi',b}\) has a zero close enough to \(1/\mu\) by Rouché. Convergence of these functions is uniform on compact sets by norm continuity of \(P_b\) and finite nets. Now use (CL1) for \(b\). All these arguments apply on restriction to the inverse image of any compact subset of \(M(B)\).

## 2. Preserving additional domain restrictions

Suppose \(\chi\) has a lift to \(M(H^\infty(Y))\), with \(Y\to X\) given by copies of inclusions. Then **each** \(\psi\) over \(\chi\) with \(\psi(a)\ne0\) has a lift to \(M(H^\infty(Y\times\mathbb N))\) under the corresponding copy map.
Indeed take \(b,\mu\) separating that lift as in Section 1. The characteristic product for \(b\) on the new domains is the restriction of the original product. It still has character value zero at \(1/\mu\) at any prescribed lift of \(\chi\) to \(Y\). Apply (CL1) there. Restriction of the result to \(B'\) gives precisely \(\psi\) by uniqueness. This proves the assertion even with a specified old-domain character. No surjectivity of a general restriction map on spectra was used.

## 3. Propagating a value across a continuum

Let \(C\subset M(B)\) be nonempty, compact and connected. Fix \(\psi\in\pi^{-1}(C)\) with \(\psi(a)\ne0\). For \(0<r<|\psi(a)|\), let \(D\) be the connected component containing \(\psi\) of
\(E_r=\pi^{-1}(C)\cap\{|\widehat a|\ge r\}\).
Then
\[
 D\cap\{|\widehat a|=r\}=\varnothing
                  \quad\Longrightarrow\quad \pi D=C .            \tag{CL2}
\]
In a compact Hausdorff space a component is the intersection of its clopen neighborhoods. Indeed the intersection of the clopen neighborhoods of a point is connected. Otherwise separate its two nonempty compact pieces by disjoint open sets and choose a finite intersection of those clopen neighborhoods contained in their union by compactness. Intersecting with the open set of the piece containing the point produces a smaller clopen neighborhood missing the other piece. This is impossible.

Under the left side of (CL2) there is therefore a clopen neighborhood of \(D\) in \(E_r\) missing the boundary \(|\widehat a|=r\). It is open in \(\pi^{-1}(C)\). Every smaller clopen neighborhood has open image in \(C\) by Section 1, hence projects onto \(C\) by compactness and connectedness. Intersect inside each fiber using compactness to conclude (CL2).

In particular, if \(\widehat a\) is constant on each compact connected subset of \(\pi^{-1}(C)\), then each nonzero value at any lift persists over **all** of \(C\), on a compact connected set of lifts with this value. Moreover,
\[
          P_{\chi,a}\ \text{has the same zeros with the same
                         multiplicities for every }\chi\in C.    \tag{CL3}
\]
The set assertion follows by (CL1)–(CL2). Around each zero take a circle separating it from the rest of this common set. Its multiplicity is locally constant by Rouché and hence constant on \(C\).

## 4. Sums and the possible loss in the first derivative

Under the constancy assumption of Section 3, for every \(\chi,\chi_0\in C\) there is a scalar \(b\) such that
\[
 P_{\chi,a}(t)=e^{bt}P_{\chi_0,a}(t),\qquad
 b=\chi_0\left(\sum a_j\right)-\chi\left(\sum a_j\right).          \tag{CL4}
\]
If in addition
\[
            \sup_{x\in X}\sum_{|a_j(x)|<s}|a_j(x)|\to0
                                  \qquad(s\downarrow0),         \tag{CL5}
\]
then \(b=0\). Thus the sum is constant on \(C\).

Here is an elementary proof. By (CL3) take an entire logarithm \(L\) of the quotient with \(L(0)=0\). On \(|t|=R\) the two logarithms of moduli separately have upper bound \(KR\) and mean at least zero by subharmonicity, using radii missing zeros. Each has absolute first mean at most \(2KR\), so the first mean of \(|\Re L|\) is at most \(4KR\). The \(n\)-th Taylor coefficient of \(L\), \(n\ge1\), is bounded in modulus by \(8KR^{1-n}\) by Fourier integration. This gives \(L=bt\). Differentiate at zero to obtain (CL4). With (CL5) the upper bound \(KR\) is replaced by \(o(R)\) by the split in R286 §2, so the first coefficient also vanishes. Without (CL5), the same proof still gives constancy of all \(\chi(\sum a_j^k)\), \(k\ge2\), by the power series of the logarithm near zero.

The possible loss in (CL4) is real for general test sets. On \(X=\mathbb D\times\mathbb N\) take \(a_j(z,n)=z/n\) for \(j\le n\), zero otherwise. For \(x\in[-1/2,1/2]\) consider the character \(\chi_x\) given by evaluation at \((x,n)\) followed by a fixed free ultrafilter limit in \(n\). This is a continuous family by interior Cauchy estimates. Its products are \(e^{-xt}\), with no zeros, so every lift has \(a\)-value zero by (CL1). Yet \(\chi_x(\sum a_j)=x\). This example lies in the closure of evaluations and says nothing against the corona theorem.

## 5. Application to a sufficient criterion

Take \(X\) a countable union of full bidisks. Write \(U_X\) for the complement in \(M(B)\) of the closure of point evaluations. Call a bounded scalar function on \(X\) rigid here if its character value is constant on every compact connected subset of \(U_X\).

A family of scalar bidisk functions will be called uniformly rigid if assembling any countable sequence from the family gives this property. The criterion is stable under fixed sums and products of uniformly bounded families and under uniform approximation. By Section 4 it is also stable under (NS1) sums with uniformly rigid children. Indeed \(X\times\mathbb N\) is another countable union and \(\pi^{-1}(U_X)\subset U_{X\times\mathbb N}\) by continuity and preservation of evaluations. This works recursively, including sums of different types at any fixed number of levels.

If all but one entry \(g\) of a row on \(X\) are rigid and the finite row has a positive uniform gap, there is a bounded holomorphic inverse on \(X\). Suppose a character \(\chi\) kills the row. Let \(b\) denote the other entries, and take a threshold \(t\) strictly between zero and the Euclidean gap. The compact set
\[
              E=\{\psi:\psi(g)=0,\ |\psi(b)|\le t\}
\]
lies in \(U_X\). Its component at \(\chi\) has \(b\)-value zero throughout. A clopen neighborhood of that component in \(E\) misses \(|\psi(b)|=t\) by Section 3. It is therefore also clopen in the full zero set of \(g\). This contradicts 006 Lemma 1. The uniform budget for families follows by taking a sequence of examples, exactly as in R286. For closed-bidisk parents in the algebra the usual dilation and correction give algebra inverses.

In particular for the unrestricted problem it would suffice to prove that \(U_X\) has no nonsingleton compact connected subset, for a countable disjoint union of bidisks. Conversely if the unrestricted uniform theorem holds, then \(U_X\) is empty. Indeed every finite bounded holomorphic row on the union with a uniform gap can be solved by dilation on each copy and then normal limits with a common bound. Every character outside the closure of evaluations would supply a finite row with a gap by subtracting its values on finitely many functions defining a neighborhood.

The first task in using this criterion is to prove rigidity for adaptive disk observations even when the labels change the next parameter. Formula (CL2) supplies a lift for a detected branch, but requires a reason why the component cannot hit its threshold. The separate issue of passing through an unrestricted sum remains because of (CL4).
