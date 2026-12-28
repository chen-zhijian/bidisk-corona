# R487. Ordered matrix compressions at a character

28 December 2026, endpoint. A necessary condition under failure, without an endpoint assumption. This explains how the rectangular inverse of R486 can act even on a space defined using numerical vectors alone. The character evaluates a restricted class of matrix products multiplicatively. It need not evaluate all products this way.

## 1. The ordered matrix lifts

Take the unsmoothed chain of R486 §1, with exponents \(0=a_1<a_2<\cdots<a_{d-1}=N\), final zero at \(d\). Use \(E=\operatorname{diag}(e_i)\). For a lower triangular analytic \(d\)-by-\(d\) matrix \(L\) of operator supremum at most one there are analytic \(J_l\) with
\[
             E L(I-E)=\sum_l F_l J_l,\qquad
                          \max_l\|J_l\|_\infty\le C .                \tag{OC1}
\]
Use the common factors in R423 §5. Ignore the last row, which gives zero, and truncate the last column. In entry \(i,j\), \(i\ge j\), multiply \(L_{ij}\) by \(H_{a_i} z^{a_i-a_j}(G_{a_j})_l\). On the torus this is just left and right multiplication by bounded diagonal matrices. The result is analytic, so the op bound extends inside. By transposing, \((I-E)L^T E\) has the same bound for lifts. Allowing a fixed number of diagonals on the other side changes only the constant, by (RI1) and telescoping. For example the assertion extends to lower triangular block matrices on any repeating list with arbitrary multiplicities, since the same diagonal factorization applies without change on those blocks.

## 2. Character compression

Take a sequence of parents with no common uniform inversion budget, and sizes \(d\) as above depending on the sequence index. The algebra of bounded sequences of bidisk algebra functions has a character \(\chi\) killing all \(F_l\), by the proper ideal test. Its restriction to numerical scalar sequences is the limit along a free ultrafilter \(\mathcal U\), since no individual parent fails. Use the Hilbert space \(\mathcal H=\prod_{\mathcal U}\mathbb C^d\) of bounded numerical vector sequences modulo those tending to zero in norm along \(\mathcal U\).

For a bounded sequence of analytic matrices \(D\), with these sizes or other growing sizes, set
\[
        \langle y,\Gamma(D)x\rangle=\chi(y^*D x) .                 \tag{OC2}
\]
Here \(x,y\) are numerical vectors, the first input of the pairing is conjugate-linear, and \(\Gamma\) acts between the corresponding Hilbert spaces. The estimate by \(\lim_\mathcal U\|D\|_\infty\) follows by discarding any set outside the ultrafilter. Numerical matrices act as their usual Hilbert ultraproducts and can be taken outside either side of \(\Gamma\). Every uniformly lifted parent product maps to zero, by the finite number of entries of \(F\).

For any moving index \(i\) in the list, \(\chi(e_i)=0\) or 1 by (RI1). Equalities and inequalities of indices here are taken along \(\mathcal U\). The indices with value one form an initial part \(I\), those with value zero a final part \(J\), and neither part has a point next to the other, again by (RI1). In particular \(d\to\infty\) along \(\mathcal U\). For positive exponent entries, membership in \(I\) is equivalent to \(\chi(z^{a_i})\ne0\) by the two defining relations for \(e_i\). No modulus test on this scalar is needed.

Let \(\mathcal H_I\) be the closed span of all sequences supported on \([1,i]\) for some \(i\in I\). Define \(\mathcal H_J\) by the intervals \([j,d]\) with \(j\in J\). Then
\[
 \mathcal H=\mathcal H_I\oplus\mathcal H_J,\qquad
 P=\operatorname{proj}_{\mathcal H_I},\quad \Gamma(E)=P,\qquad
 \boxed{\quad \Gamma(ED)=P\Gamma(D),\qquad
                \Gamma(DE)=\Gamma(D)P .\quad}                      \tag{OC3}
\]
For the decomposition take a unit numerical vector sequence. For a fixed integer \(k\), mark the first positions at which cumulative squared mass reaches \(l/k\), \(1\le l\le k\), and add the first and last positions. These finitely many moving indices are ordered, with repeats allowed. Between the last marked \(I\) position and the first marked \(J\) position, the squared mass **excluding both marks** is at most \(1/k\). Thus the two orthogonal subspaces have dense sum. Large individual atoms cause no problem.

For \(y\) supported up to \(i\in I\), multiply \(y^*(I-E)Dx\) by \(e_i\) before applying \(\chi\). This leaves its character value unchanged and gives a uniformly lifted product by the diagonal lifts of \(e_i(1-e_l)\) for \(l\le i\). For \(y\) supported from \(j\in J\) onwards multiply \(y^*EDx\) by \(1-e_j\) and use the ordered lifts in the other direction. Density proves the left formula, and the right formula follows identically on the input. This part uses only (RI1), also for the smoothed list. Formula (OC1) controls the entire analytic matrix before applying (OC2).

## 3. An obstruction to operator norm approximation

Call an operator internal here if it is the Hilbert ultraproduct of a uniformly bounded sequence of numerical matrices. The exact distance of \(P\) from the internal operators is
\[
                          \operatorname{dist}(P,\mathrm{internal})=1/2. \tag{OC4}
\]
The upper bound uses \(I_{\mathcal H}/2\). If an internal matrix were closer than \(1/2\), its real diagonal entries would have to be strictly above \(1/2\) in the limit at every \(I\) position and strictly below at every \(J\) position. In each list take the first position where the real part is at most \(1/2\), using the last position by default. On an ultrafilter set such a position exists and is not first, so this moving position and its predecessor would be in different parts, impossible. In particular no sequence of probability measures on the individual bidisks can uniformly approximate all the \(\chi(e_i)\) to within a common error strictly below \(1/2\) on all moving indices. This does not rule out approximation on each fixed finite test list.

For the square \(T\) of R486, use the diagonal projection \(P\) extended by zero on the extra position and the numerical one-place backward shift. Then (OC3) computes \(\Gamma(T)\) as the identity on the initial space and the negative backward shift on the final space, including the extra position. That shift has no loss at the lower end of the final space, since each final position has a final predecessor. Its range misses just the last coordinate. The transpose maps to the adjoint. Thus even though \(\Gamma\) need not preserve arbitrary products, the rank-one defect survives on these numerical Hilbert ultraproducts. The missing property for a contradiction by (OC4) is operator norm approximation, not weak approximation on finite sets of vectors.
