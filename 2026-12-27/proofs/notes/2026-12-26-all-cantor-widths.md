# Removing the width restriction for monomial motion

26 December 2026. Research proof combining (M2)–(M4) of
2026-12-26-martingale-inverses.md, the local label estimate (E1)
in 2026-12-26-local-cantor-labels.md and high-slot division (Z3)
in 2026-12-26-high-weighted-slots.md.

## 1. The result

Let \(\nu\) be any of the fair depth-\(d\) probabilities of
2026-12-26-cantor-directions.md, with \(d\) arbitrary, or its
infinite-depth limit. For \(0\le r<1\), \(a\ge1\) an integer, set
\[
 \varphi(z)=z^a,\quad W(u)=\int P_{rv}(u)\,d\nu(v),\qquad
                   d\mu=W(w\bar z^a)\,dm_2 .
\]
Then for every \(\varepsilon>0\) there is a common \(K_\varepsilon\)
depending only on \(\varepsilon,m,\delta\) such that
\[
                b_{K_\varepsilon}(F,\mu)\le\varepsilon .         \tag{E7}
\]
Here \(F\) is an arbitrary algebra row with the original closed
bidisk gap \(\delta\le|F|\le1\). The bound is uniform in
**all** the widths \(1-r\), depths and \(a\). Unlike (C11) it
requires monomial motion for the use of (Z3). This note proves
uniform quadratic approximation, not exact division in the
whole weighted space.

## 2. Hidden directions and a bounded ambient column

First take finite depth. Use the law \(dm(z)d\nu(v)P_{rv}(u)dm(u)\),
and \(w=\varphi(z)u\). The norm below is in this probability, with
the subscript \(z\) indicating the \(z\)-variable alone when used.
Write \(\eta=1-r\), \(A=A(z,u)=F(z,\varphi(z)u)\),
\(A^0=A(z,v)\). Physical columns are in the pulled-back analytic
closure \(\mathcal H^m\) of (Z3); in particular they do not use
the hidden variable \(v\).

Choose bounded analytic disk inverses \(Y(z,v)\) of \(A^0\),
with common bound \(K\). Use (M2)–(M3) in the hidden direction
and call the resulting column \(G\). Thus
\(A^0G=1,\ \|G\|\le K+K^2\), and \(G\) is independent of \(u\).
For a cell \(I\) let \(Y_I\) be the conditional mean over \(I\),
\(d_I=Y_I-Y_{I^-}\) on nonroot cells and \(Y_\emptyset\)
the overall mean. Using the groups of (E1), write
\[
 \begin{split}
   H_*(R)&=(2-R Y_\emptyset)Y_\emptyset,\\
   H_p(R)&=\sum_{I\in\mathscr C_p}
            \mathbf1_I(v)\,(2-R(Y_I+Y_{I^-}))d_I,\\
   G&=H_*(A^0)+\sum_p H_p(A^0),\\
   e_p^2&=\sum_{I\in\mathscr C_p}m_I\|d_I\|_{H^2_z}^2,
               \qquad \sum_p e_p^2\le K^2 .
 \end{split}                                                     \tag{E8}
\]
All complete groups up to a given \(p\) form an initial subtree:
a pair of siblings has the same parent radius, and the group index
strictly increases down each path. For any such initial part,
the truncated expression \(H_*(R)+\sum_{p\le b}H_p(R)\) equals
\[
           (2-R Y_{\rm stop})Y_{\rm stop}
                        -\iota_R\mathcal B_{\rm stop} ,          \tag{E9}
\]
with \(Y_{\rm stop}\) the mean on the last cell reached, and
\(\mathcal B_{\rm stop}\) the sum of the wedges
\(Y_{I^-}\wedge d_I\) on the retained cells along the path.
This is the finite telescoping identity, valid for any \(R\).
The stopped mean is bounded by \(K\) and the wedge sum has norm
at most \(K^2\), by angular martingale orthogonality: at each
generation the retained parents are a union of whole cells at
the preceding generation.

Write \(P_{<N}\) for slots \(0,\ldots,N-1\) in \(\varphi\) at
fixed \(v,u\). For a scalar or vector \(Z(z,v)\) in the ambient
Hardy space **independent of \(u\)** we have the multiplication
estimate
\[
     \|P_{<N}((A-A^0) Z)\|
                     \le C\sqrt{N\eta}\,\|Z\|.                   \tag{E10}
\]
This includes entrywise tensor contractions of fixed size.
Cut off \(F\) in \(w\) at \(N\) as in (M4).
At fixed \(v,u\) the resulting norm bound is
\(C\min(1,N|u-v|)\|Z(\cdot,v)\|_{H^2_z}\).
The conditional integral of the squared minimum is
\(\le C N\eta\) by the Poisson bound in the label note, splitting
at distance \(1/N\). In particular, by (E9), replacing \(A^0\)
by \(A\) in **an entire initial subtree together** costs at most
\(C_K\sqrt{N\eta}\) in the first \(N\) slots, independently of
the number of terms. Also
\[
                     \|P_{<N}(1-A G)\|\le C_K\sqrt{N\eta}.       \tag{E11}
\]

## 3. Constructing a physical column in the low slots

Let \(T\ge4\) be a power of two. We prove that for any tolerance
\(\beta>0\) there is a common integer \(M\ge1\) and a number
\(\kappa_0>0\) such that whenever \(T\eta\le\kappa_0\),
\[
    \operatorname{dist}\big(w^M P_{<T} G,\mathcal H^m\big)
                                                  \le\beta .     \tag{E12}
\]
All constants in this construction are independent of \(T\)
and the depth.

Use the dyadic slot blocks \(\Lambda_t=[2^t,2^{t+1})\), \(t\ge0\),
below \(T\), together with slot zero separately. Fix an integer
\(q\ge1\), then \(0<\tau<1\). Apply (E1) with
\(c=2^{-q-2}\) and \(\tau\). Increase \(p_0\) so \(p_0\ge q+2\).
On block \(\Lambda_t\) keep all \(p<p_0\) and all \(p\ge p_0\)
with \(p\le t+q\).

*Discarded groups.* By (M4) on each parent, using the group
diameter bound \(2\cdot2^{-p}\) and disjointness of its child cells,
the cost for one omitted group on this block is
\(\le C_K 2^{t-p}e_p\). The norm of the total discarded part
over all blocks is at most \(C_K 2^{-q}\).
Indeed the block norms are bounded by
\(C_K\sum_{l>q}2^{-l} e_{t+l}\); apply the triangle inequality
to this sum of shifts in \(\ell^2_t\), using (E8).
At slot zero every nonroot difference is zero, since
\(A(z,v)\equiv F(z,0)\) modulo \(\varphi\) and \(A^0Y=1\).

*The row on the retained groups.* Replace \(A^0\) by \(A\)
in the retained expression, including the root. On block \(t\)
the cost is \(\le C_K\sqrt{2^{t+1}\eta}\) by (E9)–(E10).
Use all \(p<p_0\) and the root at slot zero, with the same replacement
(which is exact on this slot). Orthogonality gives total cost
\(\le C_K\sqrt{T\eta}\).

*Finitely many initial groups.* The root \(H_*(A)\) is physical,
and its projection to slots below \(T\) is physical. For \(p<p_0\)
there are only finitely many possible words, independent of depth,
by (E2). For each, use the analytic indicator polynomials of
the Cantor directions note to arbitrary fixed accuracy on the
whole support for every depth where that word occurs. Use their
conjugate bases at \(u\) on the two labels \(2d_I\) and
\(d_I(Y_I+Y_{I^-})^{\mathsf T}\) in \(H_p(A)\), before projection.
Each interpolation error on the support can be made as small as
desired uniformly, and the change from \(v\) to \(u\) costs
\(C_{\rm early}\sqrt{\eta}\) in norm by (C12) with the fixed
derivative bounds. The labels themselves are bounded by a constant
depending only on \(K\). Thus the total error of these finitely
many groups can be made \(<\beta/5\) by first fixing the polynomials
and then taking \(\kappa_0\) sufficiently small. Choose \(M\ge1\)
at least as large as all their degrees. After multiplication by
\(w^M\), the projected approximants lie in \(\mathcal H^m\).
Indeed each monomial of a label is \(u^{-k}\), \(k\le M\),
multiplying a physical function. It commutes with the \(z\)-slot
projection, and \(w^M u^{-k}=\varphi^M u^{M-k}\) is physical.
The finite-group errors are estimated **once** on the whole
projection \(P_{<T}\).

*The other retained groups.* For \(p_0\le p\le t+q\) let
\(l=t-p+q\ge0\). The labels in (E1) have degree at most
\(2^{t-2}=L\), an integer since \(t\ge2\) here.
In the block projection of \(H_p(A)\), split \(F\) at \(w\)-degree
\(L\) by the smooth cutoff of (M4). Its low part has degree at most
\(2L\), and the high part has a factor \(w^L\); both are uniformly
bounded. Replace the angular indicators multiplying \(2d_I\)
and the matrices \(d_I(Y_I+Y_{I^-})^{\mathsf T}\) for the low part
by the positive labels, and those for the high part by the negative
labels. Project onto \(\Lambda_t\) **after** multiplication.
In the positive terms the largest angular degree is \(3L\le2^t\).
In a negative term a \(w^a\) power, \(a\ge L\), becomes
\(\varphi^a u^{a-k}\) with \(0\le k\le L\), which satisfies
the slot constraint. Thus the projected approximant is physical
before and after multiplying by \(w^M\). This check also follows
by approximating the high part with polynomials retaining its factor.

Apply (E1) to the labels, using the Hilbert–Schmidt norm on the
matrix coefficients, before multiplying by the bounded row parts.
The norm of the error on this block from this group is at most
\[
    C_K\left(\tau(1+l)^{-2}
             + C_{q,\tau}(1+l)^{A_{q,\tau}}
                    \sqrt{T\eta}\,2^{-l/2}\right)e_p .
\]
We used \(2^p=2^{t+q-l}\) and absorbed \(2^{q/2}\) into the constant.
For fixed \(q,\tau\) the sequence of coefficients in \(l\ge0\)
is summable. As for the discarded groups, take the triangle
inequality on shifts of the \(\ell^2\) sequence \(e_p\).
The resulting error in norm is
\(\le C_K\tau+C_{K,q,\tau}\sqrt{T\eta}\).
All preceding estimates are invariant under the final multiplication
by \(w^M\). The projections on distinct slot blocks are orthogonal
also before this common isometry.

Choose \(q\) sufficiently large, then \(\tau\) sufficiently small,
then the finite initial interpolation accuracy and \(M\), and
finally \(\kappa_0\) sufficiently small. This proves (E12).
The order permits very large constants \(C_{K,q,\tau}\)
without a dependence on \(T\), \(a\) or \(d\).

## 4. From low slots to an actual approximate inverse

Choose \(\beta\) small compared with \(\varepsilon/(1+s)\)
where \(s=S_z=S_w\), and use (E12), decreasing \(\kappa_0\)
to make the right side in (E11) with \(N=T\) at most \(\beta\).
If \(\eta>\kappa_0/8\), the pointwise bounds
\(\eta/2\le W\le2/\eta\) and product Hardy division already give
a common exact solution. Otherwise take the largest power of two
\(T\le\kappa_0/\eta\), and \(n=T/4\). Then \(T\ge4\) and
\(n\eta>\kappa_0/8\). Choose \(V\in\mathcal H^m\)
within \(2\beta\) of \(w^M P_{<T}G\), so
\(\|V\|\le K+K^2+2\beta\). For \(R=w^M-F V\), we have
\[
                  \|P_{<T} R\|\le3\beta .
\]
Indeed bounded analytic multiplication in \(z\) at each \(u\)
does not move slots \(\ge T\) to lower slots, including
multiplication by \(w^M\). Now use (Z3) with \(\kappa=\kappa_0/8\)
to solve \(F V_1=P_{\ge T}R\) exactly, with a uniform bound
since \(\|R\|\le1+\|V\|\).

Use (11) with the coordinates interchanged to write
\(1=F X+w^M H\) with \(\|H\|_\infty\le s+1\) and
\(\|X\|_\infty\) bounded in terms of \(M,\delta,m\).
The column \(X+H(V+V_1)\) has residual of norm at most
\(3(s+1)\beta\) and a common budget. Choose the tolerance with
slack and approximate in the algebra closure. This proves (E7)
at finite depth. At each fixed \(r<1\), the finite probability
convolutions converge uniformly to the infinite one by continuous
dependence of the kernel and shrinking cell diameters. They are
bounded below by \(\eta/2\), so norm comparison gives the infinite
case with a fixed slack in accuracy and budget.

Finally (C2) transfers (E7) to (3) for positive polynomial
densities dominated by a fixed multiple of \(W(w\bar z^a)\)
under its sampling hypothesis. The width restriction in the
example following (C11) is no longer necessary with this motion.
The zero-width singular case itself is covered by (M7).
No estimate for arbitrary angular laws, or for arbitrary mixed
moment densities, follows from the Cantor label construction.
