# R372. Nearly real rank in ordered bands and angular windows

27 December 2026, endpoint. Conditional working proof under \(S_z(m,\delta)\le1\). We use the shifted relative test directly. On an analytic Hankel operator, every bounded number of upper and lower frequency cuts can be taken in any order up to a small **operator norm** error. The common comparison operator is itself Hankel and has an exact small row adjoint. This gives exponential count growth within each such block. Adaptive cuts in successive axes give many blocks separated at their first differing band on a single law. A further estimate sums their ranks across angular windows, with no lower bound on the individual window masses.

The starting points are [R366 (DAG1)](2026-12-27-r366-analytic-weights-for-arbitrary-blaschke-delays.md), [R367 §§2–3](2026-12-27-r367-large-nearly-real-subspaces-of-every-norming-law.md), [Simultaneous tilts (STH3)–(STH7)](2026-12-26-simultaneous-tilts-and-hankel-bands.md) and [R306 §2](2026-12-27-r306-separated-fourier-rectangles-for-the-singular-tests.md). The last section uses the penalty idea in [R369 §2](2026-12-27-r369-bounded-columns-and-nearly-disjoint-witnesses-on-the-same-law.md). The angular statements differ from the general comparison by common mass in [R371](2026-12-27-r371-common-mass-and-nearly-real-rank-on-arbitrary-laws.md). Here the test on each normalized window has a prescribed analytic shift.

## 1. Ordered cuts

Fix \(m,\delta\), let \(A=A(\mathbb D^2)\), and require \(\delta\le |F|\le1\) on the closed bidisk, with \(F\in A^{1\times m}\) and Euclidean norms. Suppose that a torus probability \(\rho\) satisfies
\[
       \left|\int \Delta F G\,d\rho\right|
                 \le\lambda\int |G|\,d\rho \qquad(G\in A^m).       \tag{BAW1}
\]
For the delays use products of two finite Blaschke products, one per axis, with unimodular constants allowed. In particular \(\Delta\) is such a product. Work on \(X=\overline A^{L^2(\rho)}\), with
\[
 E_D=P_{DX},\qquad J=P_X|_{\overline X}:\overline X\to X ,
\]
where \(\overline X\) denotes conjugate functions and the inner product is linear in its first input. Every such delay acts isometrically on \(X\).

Fix \(A_0,\gamma>0\) and a finite bound on list length. Allow \(\Delta\) and each member of the list to have up to
\[
                       M=\exp(\lambda^{-A_0})
\]
distinct zeros counted separately by axis, with arbitrary multiplicities. Take a list of signed products \(D_i\), using the signs to specify
\[
 P_i=E_{D_i^2}\quad(+),\qquad P_i=I-E_{D_i^2}\quad(-).
\]
For any permutation put \(S_\pi=P_{\pi(k)}\cdots P_{\pi(1)}E_{\Delta^2}\). The empty list is allowed. Let \(W\) range over the operators
\[
             S_\pi J,\qquad S_\pi J\,\overline{S_\sigma^*}
\]
with independent orders and the **same** list. The bar denotes the operator on conjugate functions. For every fixed \(0<a<b<1\) and all sufficiently small \(\lambda>0\),
\[
       \boxed{\quad n_{W_2}(a)\ \ge\
             \exp(c\lambda^{-1/\gamma})\,n_{W_1}(b)
                  \qquad\text{for any two choices}.\quad}         \tag{BAW2}
\]
Counts include the threshold and may be infinite. Constants here depend only on the fixed data, including \(a,b\) and the list length bound. We do not assume that the projections commute. For \(\Delta=1\) opposite signs at \(D,U\) with \(D\mid U\) give the exact band \(E_{D^2}-E_{U^2}\) when placed together. Bands on different axes may be interlaced instead.

## 2. The analytic comparison

Use a common choice of masks \(q_D\), one for each allowed product including \(\Delta\). We can require
\[
 q_D\in D^2 A,\qquad
 \operatorname{dist}(q_D,[0,1])\le\eta,\qquad
 D(1-q_D)=F G_D,\qquad \|G_D\|_\infty\le K,\qquad
                       \eta+\lambda K=o(1).                     \tag{BAW3}
\]
All little-oh terms refer to \(\lambda\downarrow0\), uniformly over the allowed data. For \(\Delta=1\) and other constant products use the mask one. At \(S_z=1\) apply (DAG1) with \(P=D,\ Q=D^2\), taking each available multiplicity in \(P\). For preceding multiplicity \(k\), the ratio \(2k/(k+1)\) is at most two. Thus for each fixed slack, the budget is at most \(C[1+\log(1+M)]^\beta\) with any fixed \(0<\beta<1/A_0\). Apply the polynomial of [P01 (16)](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex) to \(D^2H\), first fixing the desired distance, then taking the slack sufficiently small. The ellipse in (16) shrinks to the segment, the polynomial vanishes at zero and its difference from one factors by \(1-t\). This preserves the budget up to a fixed factor. Let \(\eta\) decrease sufficiently slowly. At \(S_z<1\) use uniform inversion with zero mask for nonconstant products. The proof below only needs (BAW3) until additional transfers are specified.

For \(f\in A\) put \(H_f\bar v=P_X(\bar f\bar v)\), so \(\langle u,H_f\bar v\rangle=\int fuv\,d\rho\). Let
\[
       \chi=q_\Delta\prod_{i:+}q_{D_i}
                         \prod_{i:-}(1-q_{D_i}).
\]
We claim
\[
 \sup_W\|W-H_\chi\|=o(1),\qquad
       \|M_F^*H_\chi\|\le\lambda\|\chi\|_\infty
                            \le(1+o(1))\lambda .                \tag{BAW4}
\]
The relative estimate extends to products of two analytic second-norm functions, one a column, by approximation and Cauchy–Schwarz. Since \(\chi/\Delta\in A\) has the same boundary modulus as \(\chi\), this proves the second assertion exactly.

For the first assertion, if \(\|f\|_\infty\le C\) and \(Df\in\Delta A\), then
\[
          E_{D^2}H_f=H_{q_D f}+O_C(\eta+\lambda K).
\]
Indeed \(H_{q_D f}=M_{q_D}^*H_f\), whereas \(M_{q_D}^*\) differs from \(M_{q_D}\) by at most \(2\eta\) by compression on the torus. The range of \(M_{q_D}\) is in \(D^2 X\). Also \(E_{D^2}H_{(1-q_D)f}\) has norm at most \(C\lambda K\), by pairing against \(D^2u\) and using \(D^2(1-q_D)f=F G_D D f\) in (BAW1). Start with \(D=\Delta,\ f=1\), and thereafter every accumulated \(f\) is in \(\Delta^2 A\). Subtraction gives the low cuts. This proves the first assertion for \(S_\pi J\).

Moreover \(E_{\Delta^2} H_\chi=H_\chi+o(1)\) and \(P_iH_\chi=H_\chi+o(1)\) for every \(i\). For a high factor use \(M_{q_D}^*=M_{q_D}+O(\eta)\) on the form with that factor removed. For a low factor use the preceding pairing with \(f\) equal to the remaining product, still divisible by \(\Delta\). Thus \(S_\sigma H_\chi=H_\chi+o(1)\). Transpose the symmetric form to get \(H_\chi\,\overline{S_\sigma^*}=H_\chi+o(1)\). This proves (BAW4).

As in R367, \(H_\chi\) intertwines multiplication by each conjugate coordinate with the corresponding analytic adjoint. In particular \(N H_\chi H_\chi^* N^*\le H_\chi H_\chi^*\) for either coordinate adjoint \(N\). Apply R367 §2 with error bound \(2\lambda\) and intermediate fixed thresholds \(a<a'<b'<b\). It gives \(n_{H_\chi}(a')\ge C^{-1}\exp(c'\lambda^{-1/\gamma}) n_{H_\chi}(b')\). Spectral comparison with the strict slack in (BAW4) proves (BAW2), reducing the exponential constant.

## 3. One positive cell

Write \(B_D=\{\Re q_D>1/2\}\). Define the cell
\[
                 C=B_\Delta\cap\bigcap_{i:+} B_{D_i}
                                \cap\bigcap_{i:-} B_{D_i}^c .
\]
There is a uniform approximation \(\|\chi-1_C\|_{1,\rho}=o(1)\). First \(\int q_\Delta(1-q_\Delta)d\rho=o(1)\) by (BAW1) with the factor \(q_\Delta/\Delta^2\). Project the mask to the segment and use \(\min(t,1-t)\le2t(1-t)\) there. This gives \(\|q_\Delta-1_{B_\Delta}\|_1=o(1)\). For any other mask use
\[
       q_\Delta q_D(1-q_D)=\Delta F G_D
                                    (q_\Delta/\Delta)(q_D/D).
\]
Replacing \(q_\Delta\) by its indicator after integration gives the same rounding estimate on \(B_\Delta\), which suffices. All analytic quotients here have the original sup norm since the factors divided out are inner. Also
\[
             \rho(B_\Delta)=\|E_{\Delta^2}1\|^2+o(1)             \tag{BAW5}
\]
by the first cut estimate on \(J\bar 1=1\), since \(H_{q_\Delta}\bar 1=M_{q_\Delta}^*1=q_\Delta+O_{L^2}(\eta)\).

Fix \(p,\epsilon\in(0,1)\). If \(\rho(C)\ge p\), all choices \(W\) have count at \(1-\epsilon\) at least \(\exp(c\lambda^{-1/\gamma})\). More precisely there is a real space \(V\subset X\) of at least this real dimension, with a basis orthonormal over the complex numbers, such that for each unit vector \(v\in V\)
\[
\begin{split}
   &\|\Im v\|_2+\|1_{C^c}v\|_2+
         \|(I-E_{\Delta^2})v\|_2+\sum_i\|(I-P_i)v\|_2\le\epsilon,\\
   &\|M_F^*v\|\le(1+\epsilon)\lambda,\qquad
             \inf_{FG=1}\int |G||v|^2d\rho\ge(1-\epsilon)/\lambda .
\end{split}                                                       \tag{BAW6}
\]
Constants can also depend on \(p,\epsilon\). The word estimates only concern fixed length.

Indeed \(H_\chi\) has norm at least \(1-o(1)\) by testing on \(\chi\) in both inputs, since \(\int\chi^3d\rho=\rho(C)+o(1)=\int|\chi|^2d\rho+o(1)\). This and (BAW2) give the count. Apply R367 §§2–3 to \(H_\chi\) itself at \(1-h\) for a sufficiently small **fixed** \(h>0\), starting at \(1-h/2\). The real space from the symmetric form has
\[
      \Re\int\chi v^2d\rho\ge1-h,\qquad
          v=H_\chi y,\qquad \|y\|\le(1-h)^{-1}
\]
for every unit vector. The preimage bound follows from the left singular subspace. For the first inequality in (BAW6), each factor of \(\chi\) is uniformly close to \([0,1]\), and the product has modulus at most \(1/2+o(1)\) on \(C^c\). Thus \(\int_{C^c}|v|^2d\rho\le2h+o(1)\). If \(t\) is a nearest point of the segment to \(\chi\), then
\[
       \int \left((1-t)|v|^2+2t|\Im v|^2\right)\,d\rho\le h+o(1)
\]
which controls the imaginary part. The projections follow from the preimage bound and the proof of (BAW4). The second line follows from (BAW4) and application of (BAW1) to \((\chi/\Delta)Gv^2\) for \(FG=1\), by second-norm approximation. Small \(\lambda\) is taken after \(h\).

## 4. Many anisotropic cells on one probability

Suppose now that \(\rho\) is absolutely continuous and \(\|E_{\Delta^2}1\|^2\ge p_0>0\). Fix integers \(q\ge2,\ d\ge1\). Use a rooted tree of depth \(d\) with \(q\) successors per internal node. At each internal node one may choose **any** nonconstant product \(R\) of total degree at most \(M\), independently of the other nodes and even after the earlier cuts. We obtain \(q\) disjoint bands there,
\[
 \begin{gathered}
        P_j= E_{R^{2l_j}}-E_{R^{2n_j}},\qquad
      0=l_1<n_1<l_2<n_2<\cdots<l_q<n_q,\\
        l_{j+1}/(n_j+1)\ge\sqrt M\quad (j<q).
 \end{gathered}                                                    \tag{BAW7}
\]
For **every** leaf take the two signs for each band on the path. The corresponding cell has mass \(\rho(B_\Delta)q^{-d}+o(1)\), so (BAW6) holds in each leaf, as do the counts for any orders at \(1-\epsilon\). The constants now depend also on the fixed tree size and \(p_0\). For depth two take the first axis at the root and the second independently for each first-axis band. This gives all \(q^2\) blocks, with the second list adapted to the first band. We do not claim all cells of a single Cartesian grid have mass.

To prove this consider any parent cell \(C_0\subset B_\Delta\) already constructed, starting with \(B_\Delta\), and set \(s(n)=\rho(C_0\cap B_{R^n})\). It starts at \(\rho(C_0)\). It is decreasing up to a uniform \(o(1)\) since for \(m\ge n\)
\[
       \int q_\Delta q_{R^m}(1-q_{R^n})d\rho=o(1)
\]
by dividing \(q_{R^m}\) by \(R^n\) and using (BAW1). Replace the masks by their indicators on \(B_\Delta\) to bound the mass of the exceptional difference there, even before restricting to \(C_0\).

If \(n<m\le M(n+1)\), the same holds in reverse. At \(S_z=1\) use R366 with \(P=R^n,\ Q=R^{m-n}\) and fixed slack, obtaining
\[
       R^n=F U+R^m V,\qquad \lambda\|U\|_\infty=o(1),\qquad
                       \|V\|_\infty\le2 .
\]
Indeed a root of multiplicity \(r\) in \(R\) contributes ratio \((m-n)r/(nr+1)\le M^2\) since \(r\le M\). There are at most \(M\) roots, so the logarithm in (DAG1) is \(O(1+\log M)\) with fixed auxiliary exponent. Use the same \(\beta<1/A_0\) as before. At \(S_z<1\) uniform inversion suffices. Now use
\[
    R^n(1-q_{R^m})=F[U(1-q_{R^m})+V G_{R^m}]
\]
and multiply by \(q_\Delta(q_{R^n}/R^n)\). Thus \(|s(m)-s(n)|=o(1)\) over this entire range, including the first step from zero.

Finally \(s(n)\le o(1)\) for some arbitrarily large \(n\). For fixed data the bounded analytic functions \(q_\Delta q_{R^n}\) tend to zero on compact subsets of the open bidisk because of the factor \(R^{2n}\). Thus their integrals against \(\rho\) tend to zero by testing against trigonometric polynomials and then approximating the density in first norm. Use the uniform indicator approximation again. There is no uniform bound on the last index.

Choose \(n_j\) for \(j<q\) at the first crossing below or at \((1-j/q)\rho(C_0)\). These values are accurate up to \(o(1)\) by the adjacent estimate. Successive crossings satisfy \(n_{j+1}>M(n_j+1)\) by the longer comparison, since each parent has a fixed positive mass lower bound. Take \(n_q\) sufficiently far with the same spacing and \(s(n_q)=o(1)\). Set \(l_{j+1}=\lceil\sqrt M(n_j+1)\rceil\). The children \(C_0\cap B_{R^{l_j}}\cap B_{R^{n_j}}^c\) have the claimed masses by the two comparisons. These physical sets may have \(o(1)\) overlaps. The **bands** are orthogonal among siblings. Iteration to the fixed depth proves (BAW7). Unit vectors from different leaf spaces have inner product bounded in modulus by \(4\epsilon\) by projection at their first split and (BAW6). Hence one may also make their real sum direct by choosing \(\epsilon\) small compared with the fixed number of leaves.

## 5. Angular windows and summing ranks

Let \(\nu\) satisfy (BAW1) with \(\Delta=1\), as in [R369 (DNP1)](2026-12-27-r369-bounded-columns-and-nearly-disjoint-witnesses-on-the-same-law.md). For any continuous \(u\ge0\) on the torus with \(\Delta u\in A\) on the boundary, the probability \(\rho=u\nu/\int u\,d\nu\), if defined, satisfies (BAW1) with that \(\Delta\), by using \((\Delta u)G\). There is no charge for the normalization. For a partition of unity with common denominator \(\Delta\), write \(m_i=\int u_i\,d\nu\), \(\rho_i=u_i\nu/m_i\), discarding zero masses. Then
\[
         \sum_i m_i(1-\|E_{\Delta^2}^{(\rho_i)}1\|^2)
                         \le 1-\|E_{\Delta^2}^{(\nu)}1\|^2 .
\]
Indeed minimize the squared distance to \(\Delta^2 A\) separately in each window. If \(\Delta\) has **total degree** at most \(M\), the right side is \(o(1)\). In R366 take \(P=1,\ Q=\Delta^2\) with slack tending to zero sufficiently slowly. This gives \(1=F U+\Delta^2 V,\ \lambda\|U\|_\infty=o(1),\ \|V\|_\infty\le 1+o(1)\). The mean of \(\Delta^2 V\) under \(\nu\) is \(1+o(1)\), hence its distance to one tends to zero in second norm. For \(S_z<1\) no such unshifted law exists at sufficiently small \(\lambda\), by testing a uniform inverse. Thus for absolutely continuous \(\nu\) all but \(o(1)\) of the window mass admits (BAW7) with \(p_0=1/2\). This omission estimate does not count the windows.

Here is a bound that **does** count individual windows. Fix \(p,\tau\in(0,1)\). Let \(u_i\) now be any finite family of continuous nonnegative functions with \(\sum_i u_i\le1\), with possibly different denominators \(\Delta_i\) satisfying the distinct-root bound, and \(m_i>0\). Use arbitrary lists as in §1 for each \(\rho_i\), with a fixed common bound on their lengths, giving cells \(C_i\). Keep any windows with
\[
           \rho_i(C_i)\ge p,\qquad
                     \int(1-u_i)d\rho_i\le h_0 .                 \tag{BAW8}
\]
Here \(h_0>0\) is sufficiently small in terms of the fixed data. Take a **common sublist** of the signed products occurring in each retained list, possibly empty. For the operators \(W\) of §1 on the original law \(\nu\) with this sublist and terminal shift one, we have
\[
       \boxed{\quad n_W(1-\tau)\ge
              \#\{\text{retained windows}\}
                             \exp(c\lambda^{-1/\gamma}).\quad}     \tag{BAW9}
\]
The cells and masks for the individual lists are taken from (BAW3) and §3. The constants and the smallness threshold on \(\lambda\) are independent of the number of windows and their masses. This statement also applies with no absolute continuity assumption.

### Proof

In each retained window use the analytic space with norm in \(\omega_i=(2-u_i)\rho_i\), and the symmetric form with numerator \(\int \chi_i v w\,d\rho_i\), where \(\chi_i\) is its product mask. Call the corresponding operator \(H_i\). The two analytic closures have equivalent norms since \(\rho_i\le\omega_i\le2\rho_i\). The operator \(H_i\) intertwines as before and \(\|M_F^*H_i\|\le(1+o(1))\lambda\), since \(\rho_i\le\omega_i\). The two inputs \(\chi_i\) show
\[
         \|H_i\|\ \ge\
       \frac{\rho_i(C_i)-o(1)}{\rho_i(C_i)+(1+o(1))h_0+o(1)}.
\]
Choose a sufficiently small fixed \(h>0\), then \(h_0\) small enough in terms of \(hp\), then \(\lambda\) small enough for this ratio to exceed \(1-h/2\). Apply R367 as in §3 at \(1-h\), obtaining a real space \(V_i\) of dimension at least \(\exp(c'\lambda^{-1/\gamma})\) with \(\Re\int\chi_i v_i^2d\rho_i\ge1-h\) for unit vectors in \(\omega_i\). For such vectors we have
\[
 \begin{split}
   &\int(1-u_i)|v_i|^2d\rho_i\le h+o(1),\\
   &\|\Im v_i\|_{2,\rho_i}+\|(1-L_i)v_i\|_{2,\rho_i}
                                               =O(\sqrt h)+o(1),\\
   &\|E_{D^2}^{(\rho_i)}v_i\|_{2,\rho_i}
                       =O(\sqrt h)+o(1)\quad(D\text{ a low factor}),
 \end{split}                                                       \tag{BAW10}
\]
where \(L_i\) is \(q_{\Delta_i}\) times just the high factors. The first line follows from the norm penalty and \(|\chi_i|\le1+o(1)\). For the second use the segment estimate in §3 and the fact that the product of all the rounded factors in \([0,1]\) is at most the product of just the high ones, including the initial mask. For the last line \(v_i=H_i y_i,\ \|y_i\|\le(1-h)^{-1}\). Against \(D^2 f\) the pairing in \(\omega_i\) is bounded by \(O(\lambda K)\|f\|_{2,\rho_i}\) as follows. Write \(f_i\) for the product after deleting the chosen low factor. Then \(D^2\chi_i=\Delta_i F G_D D (f_i/\Delta_i)\) with analytic uniformly bounded \(f_i/\Delta_i\). Changing the pairing to \(\rho_i\) costs at most \((\sqrt h+o(1))\|f\|_{2,\rho_i}\) by the first line. This proves (BAW10).

For a tuple in \(\bigoplus_{\mathbb R} V_i\) with \(\sum_i\|v_i\|_{2,\omega_i}^2=1\), put
\[
        x=\sum_i u_i v_i/\sqrt{m_i},\qquad
        y=\sum_i u_i L_i v_i/\sqrt{m_i}.
\]
The map to \(x\) has norm at most one from the direct sum of the \(L^2(\rho_i)\) spaces by pointwise Jensen, including a zero input with leftover weight. Consequently \(\|y-x\|_{2,\nu}+\|\Im y\|_{2,\nu}=O(\sqrt h)+o(1)\). Also
\[
  0\le \sum_i\|v_i\|_{2,\rho_i}^2-\|x\|_{2,\nu}^2
             \le 2\sum_i\int(1-u_i)|v_i|^2d\rho_i.
\]
This is the pointwise variance identity followed by \(|a-b|^2\le2|a|^2+2|b|^2\) for distinct inputs. Thus \(\|y\|_{2,\nu}=1+O(\sqrt h)+o(1)\).

Each term of \(y\) belongs to \(X_\nu\) and to every common high range \(D^2 X_\nu\). Indeed \(u_i L_i\) is analytic with these factors because \(\Delta_i u_i\) is analytic, and approximation in \(\rho_i\) suffices since \(u_i^2\le u_i\). For a common low factor \(D\) and \(\|f\|_{2,\nu}\le1,\ f\in X_\nu\),
\[
        |\langle D^2 f,x\rangle_\nu|
       \le (O(\sqrt h)+o(1))\left(\sum_i m_i\|f\|_{2,\rho_i}^2\right)^{1/2}
       \le O(\sqrt h)+o(1)
\]
by (BAW10), homogeneity and Cauchy–Schwarz. The same estimate holds for \(y\). Thus \(W\bar y=y+O(\sqrt h)+o(1)\) in second norm, since every factor and its adjoint in the finite products nearly fixes \(y\), and \(J\bar y\) differs from \(y\) by at most \(2\|\Im y\|\). All errors are uniform on the real unit sphere of the direct sum.

Choose \(h\) so the relative error is strictly less than \(\tau\). The real map to \(y\) is injective and projection of the conjugate image to the right singular subspace at \(1-\tau\) is also injective. Its complex dimension is at least half the real dimension. Absorb that factor in the exponential constant to get (BAW9).

### Example and limits

For a rectangular grid of \(a,b\) equal angular intervals, smooth the interval indicators in the two axes by positive Fejér kernels of degrees \(N-1,T-1\), then multiply across axes. This is a partition of unity with \(\Delta=z^{N-1}w^{T-1}\). When \(a/N+b/T=o(1)\) rotations of the grids can ensure \(\sum_i m_i\int(1-u_i)d\rho_i=o(1)\) for any given \(\nu\). Indeed average over independent uniform rotations. The expected sum is the Haar integral of \(1-\sum_i u_i^2\), bounded by the sum of the two one-axis deficits. On one axis the deficit is bounded by twice the summed first-norm errors against the interval indicators. These errors are bounded in sum by the Fejér average of \(C\min(1,a|t|)\) for angular translation \(t\), which is \(O(\sqrt{a/N})\) by splitting at \(1/\sqrt{aN}\) and using the tail bound \(C/(Nt^2)\). The other axis is identical. For \(N+T\le M\) the total omitted mass in the two window tests tends to zero, using the empty list for the initial cell in (BAW8). With larger degrees one must check the initial high mass separately.

The number of good windows need not follow from their total mass. The cut estimates control fixed-length products and yield approximate joint localization, with no projection onto the exact intersection of noncommuting ranges. Nor do the quantile arguments give a uniform growth rate for tree depth. A next test is to bound the counts in (BAW9) from above on a common band using the analytic moment matrices of the windows, allowing the products in both possible orders. No such upper estimate incompatible with (BAW9) has been proved here. The strict endpoint and the full theorem remain open.
