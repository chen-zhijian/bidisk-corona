# R446. Relative singular counts under one shift

28 December 2026, approximation. Working proof. The one-axis hypothesis of R445 also suffices in the adjoint case of R363 (WSC1), with a fixed enlargement. We use a finite-index invariant subspace and a Hankel approximation, proving the needed versions below. Neither invariance nor approximation is asserted for the pair of shifts acting together.

## 1. Result

Use R445 §1 with the given \(m,\delta,M,M_1,\gamma\) and set
\[
          N=S_1^*,\quad R=F(S_1,S_2),\qquad
          n_T(t)=\operatorname{rank}{\bf1}_{[t,\infty)}(|T|).
\]
Only \(NHH^*N^*\le HH^*\) is required. For fixed \(c,C>0,\ L>1\) depending only on the given data, every bounded \(H\) as above, and every \(t,\lambda>0\),
\[
 \boxed{\displaystyle
      n_H(t)\le n_{R^*H}(\lambda)
           + C\exp[-c(t/\lambda)^{1/\gamma}]\, n_H(t/L).}      \tag{OC1}
\]
Counts may be infinite. The first count on the right has coefficient one. As in R363 §3, integration and absorption now give the one-axis (OS1) in **all** \(1\le p<\infty\), also for \(\sup_t t n_T(t)^{1/p}\). Explicitly put \(\lambda=t/(D p^\gamma)\), choose \(D\) so large that \(C\exp(-cD^{1/\gamma}p)L^p\le1/2\), and integrate against \(pt^{p-1}dt\) or take the supremum after multiplying by \(t^p\). Individual inversion supplies the needed finiteness when the right-hand norm is finite.

The proof does not produce \(L=1+\epsilon\), nor does it invoke R365 at \(S_z>1\).

## 2. Two finite-index tools

Here are proofs of the forms of invariant selection and Adamyan–Arov–Krein approximation used here. For background on the scalar approximation theorem see [Peller, §6](https://library.slmath.org/books/Book33/files/peller.pdf#page=17). We include arbitrary separable multiplicities.

**Invariant selection.** Let \(U\) be an isometry, \(Z\) an operator on its domain with values in another space, \(U^* Z^*Z U\le Z^*Z\). For \(a>0\) with \(n_Z(a)<\infty\) there is a closed \(U\)-invariant subspace of codimension at most \(n_Z(a)\) on which \(\|Z\|\le 2a\). The factor two can be replaced by any fixed number greater than one.

Choose \(a<b<2a\) outside the spectrum of \(|Z|\), which is possible by the finite count. Then \(B=b^2 I-Z^*Z\) is boundedly invertible and \(U^* B U\ge B\). Split into its positive and negative subspaces with Hilbert norm induced by \(|B|\). The form is now \(\|x_+\|^2-\|x_-\|^2\), and the negative space has finite dimension at most \(n_Z(a)\). In these equivalent norms \(U\) is still bounded below. Seek an invariant graph of a contraction \(K\) from positive to negative. Write \(U\) in these coordinates with blocks \(A,B_1,C,D\). For each such \(K\),
\[
     \|(C+DK)x\|\le\|(A+B_1K)x\|,\qquad
     \|(A+B_1K)x\|\ge c_0\|x\|,\quad c_0>0.
\]
The first inequality uses the form, and the second follows by the first and boundedness below on the graph.

Fix a finite-dimensional subspace \(E\) of the positive space and let \(G\) be the finite-dimensional sum of \(E,AE,\operatorname{ran} B_1\). On the closed ball of contractions \(K:G\to\mathcal X_-\) put \(P=(A+B_1K)|_E,\ Q=(C+DK)|_E\). The map
\[
                     K\longmapsto Q(P^*P)^{-1}P^*
\]
on this ball is continuous and takes values in it by the two estimates. A fixed point exists by Brouwer and satisfies \(KP=Q\). Use the zero map for empty \(E\). Extend by zero to the whole positive space. Along an increasing exhaustion by finite-dimensional spaces with dense union take a pointwise norm-convergent subsequence on a countable dense set and then everywhere, by finite dimensionality of the target and contractivity. The limiting equation is \(K(A+B_1K)=C+DK\) by uniform boundedness and pointwise convergence on fixed vectors. Its graph gives the subspace. The whole-negative case simply uses the zero subspace.

**Block Hankel approximation.** Suppose \(Z U=U_1^* Z\) for unilateral shifts on two vector Hardy spaces. If \(d=n_Z(a)<\infty\), there is a block Hankel operator \(Z_0\) with rank at most \(d\) and \(\|Z-Z_0\|\le 2a\).

By invariant selection, \(Z/(2a)\) on an invariant subspace \(\mathcal M\) of codimension at most \(d\) is a contraction \(Q\) intertwining the indicated shifts. Extend the input shift to multiplication by the coordinate on the bilateral space. Extend \(Q\) successively to \(U^{-1}\mathcal M,U^{-2}\mathcal M,\ldots\). At one step with current domain \(\mathcal M'\), prescribe all but the zeroth output coordinate on \(f\in U^{-1}\mathcal M'\) by the tail \(U_1 Q U f\). This agrees with the old values by intertwining. On \(\mathcal M'\) the zeroth coordinate map has squared norm at \(f\) bounded by
\[
                         \|f\|^2-\|Q U f\|^2 .
\]
This positive form is defined on the larger space. Extend the coordinate by passing to the completed quotient for the form, extending there by zero on the orthogonal complement, and pulling back. This gives the required contraction on the larger space, still intertwining because the tail is prescribed. The increasing union has closure containing the original Hardy space. Indeed the distance of \(U^n f\) to \(\mathcal M\) tends to zero there, by weak convergence and the finite-dimensional complement. Restrict the extended contraction to the original space. Subtract \(2a\) times it from \(Z\) to get \(Z_0\), which intertwines and vanishes on \(\mathcal M\).

## 3. Uniform norm and a small row on an invariant domain

We may assume \(d=n_H(t/L)\) and \(d_1=n_{R^*H}(\lambda)\) are finite, taking \(L\ge 10^4(1+M)\). Assume \(t/\lambda\) is sufficiently large, as the remaining range uses monotonicity. Replace \(H\) by
\[
                  H'=H(I+H^*H/t^2)^{-1/2}.
\]
It has norm at most \(t\), and \(n_{H'}(t/\sqrt2)\ge n_H(t)\). Both counts on the right of (OC1) do not increase. The one-axis inequality persists. In fact \(D=HH^*\) satisfies \(N D N^*\le D\). For invertible \(D\) equivalently \(N^* D^{-1}N\le D^{-1}\), by conjugating to a contraction. Add \(t^{-2}I\) to this latter weight and invert again to obtain the assertion for \(H'H'^*=D(I+D/t^2)^{-1}\). For general \(D\) apply this to \(D+\epsilon I\) and pass in norm.

As in R445 §2 dilate the input to get \(N H'=H'U\) with \(U\) isometric, preserving all positive counts. Put \(Z=R^*H'\). Then \(ZU=N^{\oplus m}Z\), so invariant selection gives a restriction \(T\) of \(H'\) to an invariant input, still intertwining an isometry into \(N\), with
\[
  \|T\|\le t,\quad\|R^*T\|\le2\lambda,\quad
  n_T(t/\sqrt2)\ge n_H(t)-d_1,\qquad n_T(t/L)\le d.              \tag{OC2}
\]
The lower bound is by intersection, requiring no inverse on the selected subspace.

On the unitary part of this isometry the restriction \(T_u\) has norm at most \(t/L\), after taking \(t/\lambda\) sufficiently large in terms of \(L\). Indeed if larger, the positive top eigenvalue of \(T_u^*T_u\) is isolated of finite multiplicity by (OC2), and its eigenspace is preserved by the unitary, by the argument in R445 §2. On it the disk estimate there gives \(\|T_u\|\le C_{m,\delta}2\lambda\), a contradiction.

On the unilateral part write \(T_s\) and keep \(U\) for that shift. Use \(J y=((I-N^*N)^{1/2}N^i y)_{i\ge0}\), a contraction. The matrix \(L_s=JT_s\) is block Hankel and
\[
       \|T_s f\|^2-\|L_s f\|^2
          =\lim_{n\to\infty}\|T_s U^n f\|^2
          \le(t/L)^2\|f\|^2.                                  \tag{OC3}
\]
This uses only the finite spectral count at \(t/L\) and weak convergence of \(U^n f\), not compactness of the entire operator. From the unitary estimate and (OC3),
\[
                        n_T(t/\sqrt2)\le n_{L_s}(t/2).
\]
For example on the high subspace of \(T\), the shifted input component is injective and its image by \(L_s\) has norm at least \((1/\sqrt2-2/L)t\) on unit full inputs.

## 4. Exponentially few exceptional blocks

Let
\[
       K=B=\lfloor\exp(c_1(t/\lambda)^{1/\gamma})\rfloor
\]
with \(c_1>0\) sufficiently small and \(t/\lambda\) large so \(B\ge16\) and
\[
      2\lambda M_1[1+\log(2+4KB)]^\gamma\le t/32 .
\]
Use the intervals \(I_j\) of R445 §3 with this base and the shifts \(L_{jl}\), initial powers \(u\) of §4 there. Let \(e_j\) be the rank at threshold \(t/16\) of \(T_s|_{I_j}\). Every unit vector \(f\) in this high input subspace satisfies for all \(0\le l<K\)
\[
        t/16\le \|T_s f\|\le t/32+M\|T_s U^{L_{jl}}f\| .
\]
Indeed apply the transfer to the input translated down by \(u\), which is legal on this block. This uses \(\|R^*T_s\|\le2\lambda\). The translated high bases are orthonormal over all \(j,l\) since their input intervals are disjoint by R445 §4. Project them onto the spectral input space of \(T_s\) at \(t/L\). Every squared projected norm is at least \((32M)^{-2}-L^{-2}\), since \(\|T_s\|\le t\). Bessel's inequality thus gives
\[
                           \sum_j e_j\le C_M d/K .               \tag{OC4}
\]

Retain just the three signed block diagonals of \(L_s\) with differences \(-1,0,1\), writing \(\mathcal B\) for this linear operation of operator norm at most three. Outside a subspace of codimension at most \(\sum e_j\), meaning on the orthogonal complement of the sum of the exceptional input spaces, \(\mathcal B L_s\) has norm at most \(3t/16\). This follows by orthogonality of the row blocks within each signed diagonal and \(\|J\|\le1\).

Apply §2 to \(L_s\) at \(t/L\). There is a block Hankel \(Z_0\) of rank at most \(d\), norm at most \(2t\), with \(\|L_s-Z_0\|\le2t/L\). Then
\[
              \|(I-\mathcal B) Z_0\|_{\mathcal S_2}^2
                       \le (4/B)\|Z_0\|_{\mathcal S_2}^2
                       \le 16t^2 d/B.                          \tag{OC5}
\]
Indeed on the anti-diagonal of ordinary indices with sum \(n\), every entry block has the same Hilbert–Schmidt square. A discarded slot has smaller index at most \(n/B\), and no slot is discarded unless \(n\ge B\). The two ends contain at most \(4(n+1)/B\) slots altogether. The remaining error \((I-\mathcal B)(L_s-Z_0)\) costs at most \(8t/L\) in operator norm.

After excluding at most \(C d/B\) further dimensions, the term in (OC5) has norm at most \(t/16\). The three bounds sum to less than \(t/2\), proving \(n_{L_s}(t/2)\le C(d/K+d/B)\). Combine with (OC2)–(OC3) to prove (OC1).

## 5. Scope

The Hankel approximation concerns \(JT_s\) on the unilateral part, with target a backward shift. Extending directly into an arbitrary contraction is in general false. For example evaluation of the first nonzero coefficient on \(zH^2\) intertwines the shift there into zero but cannot so extend to \(H^2\). This is why (OC3) is used. Nor may the term \(d/B\) be estimated by the same crude slot count on a general finite-rank spectral part without Hankel structure.

At a law from P04 one can use the input of all functions of the first coordinate only. The second-coordinate invariance required by the original weighted comparison is unavailable there. The remaining problem is to make the count in (OC1) incompatible with the exact square identity or to improve the enlargement. A lower count at a threshold above the reciprocal coefficient times the starting norm would have different consequences from the fixed enlargement used here.
