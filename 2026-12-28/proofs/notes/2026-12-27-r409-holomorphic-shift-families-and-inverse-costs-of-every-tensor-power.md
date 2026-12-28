# R409. Holomorphic shift families and inverse costs of every tensor power

27 December 2026. Endpoint. Working proof. We use a family of individually bounded inverses, with no compatibility assumption between parameters. Our construction gives one holomorphic family on a smaller parameter polydisk. For two entries it recovers the selection without a power loss of [R199 §3](2026-12-26-stability-under-analytic-row-perturbations.md), now with several independent parameters. For any fixed length the exponent of the original inverse cost needed for **all** tensor powers is bounded. The price also involves the radius of stability. We keep these two dependences separate.

## 1. Selection estimate

Let \(A=A(\mathbb D^2)\), \(C=C(\overline{\mathbb D}^2)\), with their uniform norms, and use Euclidean norms for numerical columns and exterior vectors. Let \(m\ge2\), \(d\ge1\), \(F,H_j\in A^{1\times m}\), with \(\delta\le |F|\le 1\) throughout the closed bidisk and \(\|H_j\|_\infty\le1\). For complex independent parameters set
\[
       R(t)=F-\sum_{j=1}^d t_jH_j,\qquad
       0<r\le\delta/(4d).
\]
Assume that for every \(|t|_\infty\le 2r\) there is a column \(Y_t\in A^m\) satisfying \(R(t)Y_t=1,\ \|Y_t\|_\infty\le M\), with \(M\ge1\). Then there is a holomorphic \(A^m\)-valued function \(Y(z)\) on a neighborhood of \(|z|_\infty\le r/4\) with
\[
 \boxed{\qquad
       R(z)Y(z)=1,\qquad
       \sup_{|z|_\infty\le r/4}\|Y(z)\|_\infty
             \le C_{m,d,\delta} M (1+rM)^{2\min(d,m-2)} .
       \qquad}                                                    \tag{HST1}
\]
The entries of \(H_j\) need no degree or derivative bounds. Only uniform algebra norms on the original bidisk appear. This proof also works for a closed unital subalgebra of continuous functions on a compact space when the stated algebra inverses are given.

For \(d=m,\ H_j=e_j^t\) this implies, for **all** \(n\ge1\), algebra columns \(D_n\) in the symmetric part of \((\mathbb C^m)^{\otimes n}\) with
\[
 \boxed{\quad
       F^{\otimes n}D_n=1,\qquad
       \|D_n\|_\infty\le
       C_{m,\delta} M(1+rM)^{2m-4}
              (4/r)^{n-1}.
       \quad}                                                     \tag{HST2}
\]
The tensor row lists ordered products, including repetitions. Before final symmetrization of the new column, contraction in its distinguished slot gives exactly the preceding symmetric column.

## 2. Smooth choices and a quotient complex

On a neighborhood of \(|t|_\infty\le r\) choose a smooth \(A^m\)-valued \(Y_0(t)\) with
\[
      R(t)Y_0(t)=1,\qquad
      \|Y_0(t)\|_\infty\le 2M,\qquad
      \|\partial_{\bar t_j}Y_0(t)\|_\infty\le C_d M^2 .           \tag{HST3}
\]
Indeed use a smooth partition of unity at side length \(c_d/M\) in real parameter coordinates. For example normalize translates on this lattice of one scaled nonnegative smooth bump positive on the unit cube and supported in the doubled cube. The overlap is bounded in terms of \(d\), and first derivatives are bounded by \(C_d M\). For each relevant cube pick a parameter \(u\) from its support meeting \(|t|_\infty\le 2r\). On the support the local solution \(Y_u/(1+(R(t)-R(u))Y_u)\) is holomorphic and bounded by \(2M\) for small enough \(c_d\), by geometric series in \(A\). Blend those local solutions. Only cubes meeting a neighborhood inside \(|t|_\infty\le 2r\) are needed. The use of support points instead of lattice centers permits \(rM\) arbitrarily small.

Let \(\iota_t=\iota_{R(t)}\) denote exterior contraction by the indicated row, with no conjugation, and \(\iota_j'=\iota_{H_j}\). These are well defined on the quotient spaces of \(C\)-valued exterior vectors by their \(A\)-valued subspaces. The quotient is a module over \(A\). We take products in \(C\) **before** passing to the quotient, indicated by brackets. Put
\[
  p=F^*/|F|^2,\qquad p_t=p/(R(t)p),
             \qquad U=\bar\partial Y_0 .
\]
Here \(p_t\) is \(C^m\)-valued and holomorphic in the parameters up to the larger closed polydisk, with norm at most \(2/\delta\), and \(R(t)p_t=1\). We have \(\iota_t U=0,\ \bar\partial U=0\).

Use the exterior product separately in the vector and differential-form slots, with the two slots commuting. For \(1\le j\le m-1\) form the quotient-valued \((0,j-1)\)-forms with exterior vector degree \(j+1\)
\[
              C_j=[p_t\wedge Y_0\wedge U^{j-1}].
\]
Here \(U^0=1\). They satisfy
\[
  \begin{split}
      \iota_t C_1&=-[p_t],\\
      \iota_t C_j&=-\bar\partial C_{j-1}\quad(2\le j\le m-1),\\
      \bar\partial C_{m-1}&=0,\qquad
      \|C_j\|\le C_{m,d,\delta}M^{2j-1} .                       \tag{HST4}
  \end{split}
\]
The bounds are coefficientwise. For the contractions the term \(Y_0\wedge U^{j-1}\) is algebra-valued, and the other term is \(-p_t\wedge U^{j-1}\). For the last differential the expression \(p_t\wedge U^{m-1}\) is unchanged on replacing \(p_t\) by \(Y_0\), since each vector coefficient of \(U\) and their difference \(p_t-Y_0\) lies in the same pointwise kernel of dimension \(m-1\). Thus this last expression is algebra-valued. This top-degree cancellation saves a power of \(M^2\) in the selection.

## 3. Integrals over parameter faces

A direct integral formula keeps the radius factor \(r^2\) at each step. For \(S\subset\{1,\ldots,d\}\) in increasing order, write \(\iota'_S\) for the product of the \(\iota_j'\) in that order, with the rightmost applied first. Write \(L_S\) for the product of the following coordinate integrals, acting on coefficients \(B(t)\):
\[
 \begin{array}{ll}
 j\in S:&\displaystyle\int_{|t_j|<r} B(t)\,\frac{dA(t_j)}{\pi},\\[4pt]
 j\notin S:&\displaystyle\frac1{2\pi i}\int_{|t_j|=r}
                               B(t)\frac{dt_j}{t_j-z_j}.
 \end{array}
\]
Use ordinary planar area for \(dA\) and positive boundary orientation. Each integral is taken only once in its coordinate. Smoothness justifies all the iterated integrals and the following identity by the planar Stokes formula:
\[
              L_S((t_j-z_j)B)=L_{S\cup\{j\}}
                         (\partial_{\bar t_j}B)\quad(j\notin S).
                                                                    \tag{HST5}
\]
Vector integration commutes with constant bounded linear maps, so the identity can be checked on scalar functionals.

Write \((C_j)_S\) for the coefficient at the ordered differential indexed by \(S\). For \(0\le k\le b_0=\min(d,m-2)\) put
\[
       B_k(z)=\sum_{|S|=k}\iota'_S L_S\big((C_{k+1})_S\big).
\]
These are quotient-valued bivectors holomorphic for \(|z|_\infty<r\), with bounds \(C_{m,d,\delta}r^{2k}M^{2k+1}\) on \(|z|_\infty\le r/2\). For \(k\ge1\) put
\[
      E_k(z)=\sum_{|S|=k}\iota'_S L_S
                           \big((\bar\partial C_k)_S\big)
\]
through \(k=b_0+1\), so the last \(E_k\) vanishes by lack of indices or by (HST4). Then
\[
 \begin{split}
       \iota_z B_0&=-[p_z]+E_1,\\
       \iota_z B_k&=(-1)^{k+1} E_k+E_{k+1}
                                  \qquad(1\le k\le b_0).        \tag{HST6}
 \end{split}
\]
Indeed move \(\iota_z\) past the \(k\) contractions, paying \((-1)^k\), and write
\(\iota_z=\iota_t+\sum_j(t_j-z_j)\iota'_j\).
The first contribution uses (HST4) and at \(k=0\) the Cauchy formula for \(p_t\). In the rest, indices in \(S\) contribute zero. If \(j\) occupies position \(l\) of the enlarged set, moving the appended contraction to its position costs \((-1)^{k+1-l}\). The total sign \((-1)^{l-1}\) is exactly the differential sign in (HST5) after collecting the terms. This proves (HST6).

Consequently, with \(w_0=1,\ w_k=(-1)^k w_{k-1}\), the bivector \(B=\sum_{k=0}^{b_0}w_k B_k\) satisfies
\[
 \iota_z B=-[p_z],\qquad
 \sup_{|z|_\infty\le r/2}\|B(z)\|
                 \le C_{m,d,\delta} M (1+rM)^{2b_0}.
\]
Lift its Taylor coefficients to continuous bivectors with norms at most twice the quotient norms. Cauchy estimates and the product geometric series give a holomorphic lift \(\widetilde B\) on \(|z|_\infty<r/2\), bounded on \(|z|_\infty\le r/4\) by at most \(2^{d+1}\) times the preceding bound. Define
\[
                    Y(z)=p_z+\iota_z\widetilde B(z).
\]
It is algebra-valued by the quotient identity, holomorphic into that closed subspace, and \(R(z)Y(z)=1\) by \(\iota_z^2=0\). This proves (HST1). In particular no bounded linear section of the quotient map was required.

## 4. All tensor powers with the same prefactor

Take \(H_j=e_j^t\), \(1\le j\le m=d\). Write \(Y=\sum_{k\ge0} Y^{[k]}\) in homogeneous terms. Then
\[
           F Y^{[0]}=1,\qquad
           F Y^{[k]}(z)=z^t Y^{[k-1]}(z)\quad(k\ge1).            \tag{HST7}
\]
These are polynomial identities with coefficients in \(A\). Substituting \(z=F^t\) into each **polynomial** gives \(F Y^{[k]}(F^t)=1\) for every \(k\). We never evaluate the infinite series there.

Make a tensor \(V_{k+1}\) from \(Y^{[k]}\) by taking the output as the first slot and sharing the coefficient at \(z^\alpha\) equally among the \(\binom{k}{\alpha}\) words with that count in the remaining slots. Let \(D_{k+1}\) be the full orthogonal symmetrization. Polynomial evaluation proves \(F^{\otimes(k+1)}D_{k+1}=1\), and (HST7) says contracting the first slot of \(V_{k+1}\) by \(F\) gives \(D_k\), with \(D_0=1\). Indeed the remaining slots are symmetric and their polynomial is \(z^tY^{[k-1]}(z)\) at \(k\ge1\).

At each point \(x\) of the closed bidisk use Parseval in the independent parameters at radius \(r/4\). This gives the stronger simultaneous bound
\[
 \sup_x\sum_{k\ge0}(r/4)^{2k}|D_{k+1}(x)|^2
 \le \sup_x\sum_{k\ge0}(r/4)^{2k}|V_{k+1}(x)|^2
 \le C_{m,\delta}^2 M^2(1+rM)^{4m-8}.                            \tag{HST8}
\]
Each squared coefficient in the tensor norm carries weight \(1/\binom{k}{\alpha}\le1\) compared to the polynomial coefficient. This proves (HST2) without a dimension factor depending on \(n\).

## 5. Consequences for selected parents and a test for the converse

Suppose uniform inversion fails for the class \(m,\delta\). Choose the parents of R199 (SAP1), with preserved closed bidisk gap \(\delta-o(1)\). Let \(M_*=1/\lambda\to\infty\) be the infimum inverse cost at the selected row, \(q=(1+\log M_*)(1+\log(1+\log M_*))^2\). In (HST1)–(HST2) we may use gap \(\delta/2\), \(M=3M_*\) and \(r=c/q\) for sufficiently small class constant \(c>0\). Indeed \(2dr\) fits in the shift radius of (SAP1) and there is slack in the inverse budget. For every \(n\) on this same sequence the infimum algebra inverse cost \(M_n\) of \(F^{\otimes n}\) satisfies
\[
       M_*\le M_n\le
          \min\left\{M_*^n,\ C M_*^{2m-3} q^{-(2m-4)}
                                       (C' q)^{n-1}\right\}.     \tag{HST9}
\]
Contracting all but one slot gives the lower bound and tensoring individual near-minimal inverses gives the first upper bound. Thus \(M_n/M_*^n\to0\) for each \(n>2m-3\), and even uniformly for \(n\ge2m-2\) since \(C' q/M_*\to0\). For pairs this applies already to \(n=2\).

For example in every Hilbert representation by a completely contractive unital homomorphism \(\pi\), and every unit vector \(x\),
\[
   \left(\sum_{i_1,\ldots,i_n}
        \|\pi(F_{i_1})^*\cdots\pi(F_{i_n})^*x\|^2\right)^{1/2}
       \ge 1/M_n .                                                \tag{HST10}
\]
This follows by applying the adjoint of an algebra inverse identity. In particular the selected rows do not admit even one unit vector for which the left side stays \(O(M_*^{-n})\) at any fixed \(n>2m-3\). This does not require any norming hypothesis on that vector.

In the other direction take any single algebra tensor \(D\) solving \(F^{\otimes n}D=1\), \(\|D\|_\infty\le K\), and \(0<s<1\) with \(s^n K<1\). For \(|z|_2\le s\) one gets a holomorphic solution for \(F-z^t\) at cost
\[
                 \frac{K}{(1-s)(1-s^n K)} .                     \tag{HST11}
\]
Indeed telescope \(F^{\otimes n}-(z^t)^{\otimes n}\) one slot at a time against \(D\), leaving the differing slot free. The column has norm at most \(K\sum_{j=0}^{n-1}s^j\), and division by \(1-(z^t)^{\otimes n}D\) is by a geometric series. The lead cost \(K\) persists.

One quantitative next test is whether a failure sequence must contain a unit vector with size \(O(M_*^{-n})\) in (HST10) for \(n=2m-2\), or more generally \(o(M_*^{-(2m-3)}q^{2m-3-n})\). The minimum on a single step does not by itself give such repeated smallness. Another test is to improve the coefficient in (HST1) by controlling the top quotient form for stable shifts. The holomorphic family here is not shown to have a near-minimizing central value. Its derivative cannot be identified with a division of the specified minimizing column in R398. These results neither give a uniform bound for \(M_*\) nor establish strictness.
