# All dyadic scales of conditional atoms

26 December 2026. Approximation. A working proof of the
ambient approximation estimate on a mixture over all
dyadic scales. The spacing of the scales is now fixed
before the tolerance. This uses the polynomial dependence
in [A polynomial budget](2026-12-26-a-polynomial-budget-for-conditional-points.md),
(PB1), to treat overlapping supports.

## 1. Statement

Let \(F\in A(\mathbb D^2)^{1\times m}\),
\(\delta\le|F|\le1\) throughout the closed bidisk.
Fix \(b\ge1\). For a positive integer \(d_i\) let
\(\nu_i\in\mathcal P_z\) have its first \(d_i-1\) positive
conditional moments zero and be supported conditionally
on at most \(b\) points per equal angular \(d_i\)-cell.
Let \(a_i>0,\ \sum_i a_i\le1\). If
\[
              d_{i+1}\ge2d_i ,
\]
then for each \(\epsilon>0\) there is
\(K=K(\epsilon,b,m,\delta)\) with
\[
   G\in A(\mathbb D^2)^m,\qquad\|G\|_\infty\le K,\qquad
      \|1-FG\|_{L^2(m_2+\sum_i a_i\nu_i)}\le\epsilon .           \tag{DA1}
\]
There is no restriction on the number of laws. A fixed
bound on the number per dyadic band also suffices, by
combining each band first, taking its gap \(2^j\) and
enlarging \(b\) by a fixed factor. In particular any
prescribed ratio greater than one suffices. A countable
sum follows by using slack on a finite initial sum and
the uniform ambient bound on the remaining mass.

All references to (SC) and (FR) below are to
[Summing separated corrections](2026-12-26-summing-separated-conditional-corrections.md)
and [Fixed ratios](2026-12-26-fixed-ratios-for-many-conditional-laws.md).
We give details for a finite sequence. Take \(0<\epsilon<1\).
Set
\[
     t_j=\sum_i 2^{-|i-j|/2}a_i .
\]
Thus \(a_j\le t_j\le1,\ \sum_j t_j\le6\) and
\(d_j/t_j\) increases by factors at least \(\sqrt2\).

## 2. Local columns for overlapping points

Take a large integer \(p\), put \(P=p+1,\ h=2^{-p-4}\)
and write
\[
    J_i=\{j\le i:d_i\le 2^p d_j\},\qquad
    E_j=\{(z,w):{\rm dist}(w,\operatorname{supp}\nu_{j,z})
                                                      \le h/d_j\}.
\]
The supports are finite and the sets are measurable.
Each \(J_i\) has at most \(P\) indices. For each \(j\)
let \(\mu_j=\sum_{i:j\in J_i} a_i{\bf1}_{E_j}\nu_i\).
In a \(d_j\)-cell the conditional support of \(\mu_j\)
has at most \(6 b^2 P\) points. Indeed only atoms of
\(\nu_{j,z}\) in this cell and its two neighbors can
contribute neighborhoods. For each such atom each
relevant \(d_i\)-grid has at most two cells meeting
that neighborhood of radius \(h/d_j\). This uses the
angular count assumption on the actual conditional laws.

For \(0<\tau<1\), apply (PB1) to normalized restrictions
of \(\mu_j\) to each three-cell patch, taking zero on null
patches. Use the smoothed partition of (BP3) of
[Bounded extension on patches](2026-12-26-bounded-extension-on-patches.md).
We get Laurent columns with
\[
 \begin{split}
   &Q_j\in w^{-r_j}A^m,\qquad r_j\le C_{p,\tau} d_j,\qquad
        \|Q_j\|_\infty\le K_p,\\
   &\int |1-FQ_j|^2d\mu_j\le\tau^2\mu_j(\mathbb T^2),\qquad
     K_p\le C_{b,\delta}\left(\frac P\tau
                                 \log\frac{e P}{\tau}\right)^2 . \tag{DA2}
 \end{split}
\]
The row length is suppressed in constants. Indeed use
the individual tolerance \(\tau/4\), then choose the
Fejér degree large enough compared to
\(d_j(1+K_p)^2/\tau^2\), to absorb the contribution from
outside each enlarged patch. The partition is positive
and sums to one. Summing the masses on the right of
(DA2) over \(j\) costs at most \(P\).

## 3. A common choice of nearly idempotent values

Take small parameters \(0<\gamma<1/4,\ 0<\eta<1/4\)
and \(A>1\). For \(0\le x\le A\) put \(\beta=\eta e^{-x}\).
With \(H_j(z,v)\) the conditional Herglotz function of
\(\nu_j\) as in (SC4), form
\[
       C_j(z,v)=\frac{\beta t_j H_j(z,v)}
                              {1+\beta t_j H_j(z,v)} .
\]
First fix \(\rho=\gamma^2/(2b)\). Use radii
\(r'_j=1-c t_j/d_j\) with
\(0<c<\min(1/10,\gamma\rho\eta e^{-A}/4)\).
Crucially the argument \(r'_j\bar w\) does not vary
with \(x\). By the lower Poisson estimate at atoms of
mass at least \(\rho/d_j\), the norm of
\(1-C_j(z,r'_j\bar w)\) in \(\nu_j\) is at most \(2\gamma\).
Take positive polynomial averages as in (SC4) within
uniform error \(\gamma\), of degree
\(N_j\le C_{\gamma,\eta,A,b}d_j/t_j\), to obtain \(A_j\)
at \(v=\bar w\). The kernel can be fixed over \(x\).
As before \(b_j=1-A_j,\ B_j=\prod_{k<j}b_k,\ S_j=B_j A_j^2\).
In particular \(\sum |S_j|\le2\) and
\(\int\sum |S_j|\,dm_2\le6\eta\).

Three estimates control the interactions.

(i) If \(j_0=\min J_i\), then
\[
     \|1-B_{j_0}\|_{\nu_i}\le C\sqrt{\eta+b\,2^{-p}},\qquad
                    \|b_i\|_{\nu_i}\le3\gamma.                 \tag{DA3}
\]
Indeed apply the rational product estimate of (FR3)
with the previous degrees \(b\sum_{k<j_0}d_k\le
2b\,2^{-p}d_i\), and \(\sum_k (A_k)_0\le6\eta\).
It only uses the moment gap on the testing law.
Thus by (SC5) the sum of \(|S_j|\) outside \(J_i\)
has norm at most \(C(\sqrt{\eta+b\,2^{-p}}+\gamma)\).

(ii) Off \(E_j\) we have
\[
                      |A_j|\le C\eta/h^2+\gamma .               \tag{DA4}
\]
In fact at \(r_0=1-1/d_j\) the Herglotz function is
bounded by an absolute constant. To see this, apply
Schwarz's lemma of order \(d_j\) to \((H_j-1)/(H_j+1)\)
using the moment gap. At \(r'_j\), subtract the integrand
at \(r_0\). At angular distance \(t\) from an atom its
absolute difference is at most
\(C/[d_j\, t (t+1/d_j)]\) for \(t>0\), by the denominators
of the two fractions. On \(h/d_j\le t\le 1/d_j\) use
the mass \(O(1/d_j)\), and on
\(2^k/d_j\le t<2^{k+1}/d_j,\ k\ge0\), the mass
\(O(2^k/d_j)\), both from the gap. This bounds the
absolute value of \(H_j\) by \(C/h^2\) (in fact \(C/h\)
suffices). Since \(\Re H_j\ge0\), the rational fraction
and the chosen smoothing error give (DA4).

(iii) There is a single \(x\) such that
\[
     \sum_i a_i\int\left(\sum_{j\in J_i}
                               |A_j b_j|\right)^2d\nu_i
                               \le C P^2(A^{-1}+\gamma).        \tag{DA5}
\]
Before smoothing, \(|C_j(1-C_j)|\) at the indicated
argument is at most \(\min(y,1/y)\) for
\(y=\eta t_j|H_j(z,r'_j\bar w)|e^{-x}\), with value zero
at \(y=0\). The integral over \(x\in[0,A]\) is at most
two. Smoothing changes the product by at most \(2\gamma\).
Average the left hand side of (DA5) and use the number
of terms, each bounded by one. This proves the claim.
Fix that value of \(x\). Since
\(\sum_{j\in J_i} B_j A_j=B_{j_0}-B_{i+1}\), the norm of
\(1-\sum_{j\in J_i} S_j\) in the direct sum with masses
\(a_i\nu_i\) is at most
\[
    C\left(\sqrt{\eta+b\,2^{-p}}+\gamma+
                                  P\sqrt{A^{-1}+\gamma}\right). \tag{DA6}
\]
This handles near coincidences at which a previous
factor can be large. A pointwise assertion that the
\(S_j\) sum to one would be false.

## 4. Analytic correction and parameters

Take \(H=1-FU\) as in (MB2) with
\(\|H\|_{m_2}\le\xi,\ \|H\|_\infty\le C_0,\ \|U\|_\infty\le C_\xi\),
where \(C_0\) is fixed. Use (SC7),
\[
           G=U+\sum_j S_j Q_j(H-T_jH),
\]
where \(T_j\) is the smooth cutoff at
\(M_j=\lceil C_* d_j/t_j\rceil\).
The constant may depend on the parameters of the construction,
but is independent of the number and weights of the laws
and of \(\xi\). Choose it to give ratios at least \(6/5\)
and \(M_j\ge r_j+2N_j+\sum_{k<j}N_k\), possible by the
geometric increase. Analyticity and radial approximation
in \(z\) are as in (SC7); the ambient bound is
\(C_\xi+C C_0 K_p\), and \(\|1-FG\|_\infty\le C_0(1+C K_p)\).

For each offset \(0\le l\le p\), the proof of (FR4)
gives
\[
     \sum_{j:\,j\in J_{j+l}}a_{j+l}
                 \|T_jH\|_{\nu_{j+l}}^2\le C_{*,p}\xi^2,        \tag{DA7}
\]
summing only existing indices. Indeed the conditional gap
is at least \(d_j\), \(a_{j+l}\le 2^{p/2}t_j\), and the
row and column sums of the shell coefficients
\((2^k/M_j)^{1/2}{\bf1}_{2^k<2M_j}\) are bounded.
This also follows by splitting into a fixed number of
subsequences with cutoff ratios at least two.

On \(\nu_i\) write the residual using the near indices as
\[
 \begin{split}
   H(1-\sum_{j\in J_i}S_j)
   &+H\sum_{j\in J_i} S_j(1-FQ_j)
    +\sum_{j\in J_i}S_j FQ_j T_jH\\
   &-\sum_{j\notin J_i}S_j FQ_j(H-T_jH).
 \end{split}
\]
The first term is controlled by (DA6), the last by
(DA3) and (SC5). In the second term, on \(E_j\) use
(DA2) and Cauchy–Schwarz with \(\sum|S_j|\le2\).
Off \(E_j\) use (DA4). Use (DA7) for the third term.
Thus the norm over the mixture is bounded by
\[
 C C_0\left[(1+K_p)(\sqrt{\eta+b2^{-p}}+\gamma)
    +P\sqrt{A^{-1}+\gamma}+\sqrt P\,\tau
    +P(1+K_p)(C\eta/h^2+\gamma)^2\right]+C_{*,p,K_p}\xi .
                                                                    \tag{DA8}
\]
The Haar norm is at most \(\xi+C C_0 K_p\sqrt\eta\)
by (SC5) and the integrated bound on the masks.

Take \(\tau=c_1\epsilon/(C_0 P)\) with \(c_1\) a small
absolute constant. By (DA2), \(K_p\) grows at most
polynomially in \(P\) for fixed \(\epsilon\), so we may
choose \(p\) large to make
\((1+K_p)\sqrt{b\,2^{-p}}\) as small as needed. Now take
\(\eta,\gamma\) small and \(A\) large. The radius constant,
smoothing degrees and \(C_*\) can be fixed next. Finally
take \(\xi\) small. This proves (DA1).

This theorem still requires a bounded number of points
per cell for the separate moment laws. It does not say
that every test in (3) decomposes into such a mixture.
