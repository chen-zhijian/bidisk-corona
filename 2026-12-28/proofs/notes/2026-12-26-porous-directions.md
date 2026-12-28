# Quadratic approximation on porous doubling directions

26 December 2026. Unconditional result for a class of concentrated
measures. It uses the estimates in
[Porous labels](2026-12-26-porous-labels.md),
[Inner weighted slots](2026-12-26-inner-weighted-slots.md), and
the correction of [Martingale inverses](2026-12-26-martingale-inverses.md).
The time and angular cutoffs are detailed here to make the uniformity
explicit.

Let \(\nu\) be any doubling probability of constant at most \(D_0\)
on an \(a\)-porous support in the circle, in the sense of the label
note. Draw \(v\) with law \(\nu\), and \(u\) with conditional
Poisson law centered at \((1-\eta)v,\ 0\le\eta\le1\), with \(u=v\)
at width zero. Draw \(z\) independently by Haar measure and take
\[
          w=\varphi(z)u
\]
for **any** disk inner function \(\varphi\). Write \(\mu\) for
the law of \((z,w)\). For every \(\varepsilon>0\),
\[
     \boxed{\quad b_{C_\varepsilon}(F,\mu)\le\varepsilon,\qquad
       C_\varepsilon=C(\varepsilon,\delta,m,a,D_0).\quad}        \tag{P21}
\]
Here \(F\) is any bidisk algebra row of length \(m\) with
\(\delta\le |F|\le1\) on the closed bidisk and the admissible
approximants for \(b\) are algebra columns. There is no dependence
on the width, the number of points (even infinite), the positions,
or the inner function. The measures belong to \(\mathcal P_z\):
the conditional analytic moments are multiples of \(\varphi^k\).

If \(\varphi\) is constant, each positive width is covered by ordinary
product division after using the outer factor in \(w\). At width zero
the support omits an arc, so polynomials in \(w\) are dense in the
angular \(L^2\) by the polynomial approximation used in the label note.
Bounded disk inverses depending measurably on the direction then give
the assertion. Assume henceforth \(\varphi\) nonconstant.

## 1. An ambient inverse

Put \(A(z,u)=F(z,\varphi(z)u)\) and \(A^0=A(z,v)\).
All norms here are in the probability just described, with the
hidden variable \(v\) included. The physical subspace \(\mathcal H\)
is the closure of pulled-back algebra functions. In the orthogonal
slots \(\varphi^n K_\varphi\) in \(H^2_z\), the allowable angular
functions are precisely the powers \(0,\ldots,n\) of \(u\) and their
linear combinations with coefficients in \(K_\varphi\), with no
dependence on \(v\). Indeed this is a closed subspace in each slot,
and \(w^j\) times arbitrary \(H^2_z\) gives all the listed components.
Write \(P_{<T}\) for projection to the first \(T\) slots. Multiplication
by a bounded function analytic in \(z\) at each fixed \(u,v\) cannot
lower the starting slot. Negative and positive angular labels alone
commute with all these projections.

Choose a measurable family of bounded analytic disk columns
\(Y(z,v)\) with \(A^0Y=1,\ |Y|\le K=K_{\delta,m}\).
To see measurability, cover the direction circle by finitely many
small arcs, on each of which a single disk solution at its center
can be divided by its pairing with \(A^0\). This works by uniform
continuity of the original \(F\) and gives the common bound after
a factor two. Use the first applicable arc. This construction gives
measurability of the \(H^2_z\) vectors and of their boundary functions
up to null sets.

Use the partitions of Section 3 of Porous labels. Put
\(Y_p=\mathbb E_p Y,\ d_p=Y_p-Y_{p-1},\ e_p=\|d_p\|_2\), with
\(Y_0\) the mean. Conditional expectation is in \(v\), independently
of \(z\). These expectations converge in \(L^2\) to \(Y\) since
the diameters tend to zero (approximate first by continuous functions).
In particular \(\sum e_p^2\le K^2\). Write
\[
 \begin{split}
  \mathcal B_b&=\sum_{p=1}^b Y_{p-1}\wedge d_p,\qquad
  H_*(R)=(2-RY_0)Y_0,\qquad
  H_p(R)=(2-R(Y_p+Y_{p-1}))d_p,\\
  H_*(R)+\sum_{p\le b}H_p(R)&=(2-RY_b)Y_b-\iota_R\mathcal B_b .
 \end{split}                                                     \tag{P22}
\]
This is the telescoping identity (M3), valid for every row \(R\).
The martingale differences of \(\mathcal B_b\) are orthogonal and
\(\|\mathcal B_b\|_2\le K^2\). Consequently at \(R=A^0\) the left
side converges in \(L^2\) to \(G=Y-\iota_{A^0}\mathcal B_\infty\)
with \(A^0G=1,\ \|G\|_2\le K+K^2\). The convergence of the quadratic
part uses also the uniform bounds on \(Y_b,Y\).

Two estimates are needed. For \(p\ge2\),
\[
 \|P_{<N}H_p(A^0)\|\le C_K N\,2^{-p}e_p,\qquad
 \|P_{<N}((A-A^0)Z)\|\le C\sqrt{N\eta}\|Z\|,                   \tag{P23}
\]
where \(Z\in H^2_z(L^2(\nu))\) is independent of \(u\).
Use the second for fixed-size tensor contractions as well.
In the projection replace \(F\) by its degree \(2N\) smooth
cutoff in \(w\) retaining powers through \(N\), since the omitted
part always has a factor \(\varphi^N\). Differences in direction
now cost \(C\min(1,N\operatorname{dist}(u,v))\) by Bernstein.
For the first bound use
\(1-A^0Y_j=\mathbb E_{t\in I_j(v)}[(A(z,t)-A^0)Y(z,t)]\)
with \(j=p,p-1\) and the parent diameter. For the second integrate
the squared minimum against the conditional Poisson law. This is
the calculation of (M4) and (E10). In particular replacing \(A^0\)
by \(A\) in an entire initial part in (P22) costs
\(C_K\sqrt{N\eta}\) after projection. The same bound holds for
\(P_{<N}(1-A G)\).

## 2. Low slots at a prescribed accuracy

Given \(\beta>0\), we claim there are \(M\ge1,\ \kappa_0>0\)
depending only on \(\beta,\delta,m,a,D_0\) such that, for
\(T\ge4\) a power of two and \(T\eta\le\kappa_0\),
\[
               \operatorname{dist}(w^M P_{<T}G,\mathcal H^m)
                                            \le\beta.            \tag{P24}
\]
At width zero one may take \(T=\infty\) as well.
Use the blocks \(2^t\le n<2^{t+1}\) in the slots, and slot zero
separately. Fix an integer \(q\ge1\) and \(0<\tau<1\); use (P20)
with \(c=2^{-q-2}\) and all \(p\ge p_0\), increasing \(p_0\)
to at least \(q+2\). Retain all \(p<p_0\), and on block \(t\)
also \(p_0\le p\le t+q\).

Omitting the others costs at most \(C_K2^{-q}\) over all blocks.
Indeed their total norm on block \(t\) is bounded by
\(C_K\sum_{l>q}2^{-l} e_{t+l}\) by (P23), so use the triangle
inequality on shifts in \(\ell^2_t\). At zero all differences
vanish since \(A^0\equiv F(z,0)\) modulo \(\varphi\) and
\(A^0Y=1\). Replace \(A^0\) by \(A\) on each retained initial
part, at total cost \(\le C_K\sqrt{T\eta}\) by (P22)–(P23)
and the sum of the squared block bounds. At zero take the root
and \(p<p_0\), with no replacement error. At width zero all
expressions with \(T\eta\) in this proof are interpreted as zero.

The root term is physical. For the finitely many initial levels,
replace indicators of cells on the labels \(2d_p\) and
\(d_p(Y_p+Y_{p-1})^{\mathsf T}\) by the **conjugates** of the
polynomials of the last paragraph of Porous labels. The number
of labels in these levels is uniformly bounded. The error can be
made as small as desired on \(E\), and the conditional Poisson change
to \(u\) costs \(C_{\rm early}\sqrt\eta\) by the fixed derivative
bounds, before multiplication by \(A\). Estimate the errors on
the whole projection \(P_{<T}\) just once. Take \(M\) at least
the largest of these initial degrees. The approximants become
physical after multiplication by \(w^M\), since
\(w^M u^{-k}=\varphi^M u^{M-k}\) for \(0\le k\le M\) and the
basis labels commute with projection.

For \(p_0\le p\le t+q\) put \(l=t-p+q\).
The labels from (P20) have degree \(\le L=2^{t-2}\), with \(t\ge2\).
In \(H_p(A)\) split \(F\) by a smooth \(w\) cutoff at \(L\).
Use positive labels for the term \(2d_p\) and for the matrix label
against the low polynomial of degree \(\le2L\). Use negative labels
for the matrix against the remainder divisible by \(w^L\).
Then project onto the indicated slot block. Positive terms have
angular degrees at most \(3L\le2^t\). Negative terms contain
\(\varphi^j u^{j-k}\) for \(j\ge L\ge k\), with factors analytic
in \(z\). Hence every projected term belongs to the physical space;
one can approximate the high remainder by polynomials retaining
the factor \(w^L\) first.

The first error in (P20), before the bounded multiplications,
integrates in \(z\) to give at most \(C_K\tau(1+l)^{-2} e_p\).
Its total over all blocks is bounded by \(C_K\tau\) using shifts
in \(\ell^2_t\). For the second error the maximum of the label
norms is bounded by \(C_K\) **pointwise** in \(z\). At block \(t\)
the sum of these errors is at most
\[
   C_{K,q,\tau,a,D_0}\sqrt{\eta 2^t}
                        \sum_{l\ge0}(1+l)^A 2^{-l/2}.
\]
This totals at most \(C_{K,q,\tau,a,D_0}\sqrt{T\eta}\) in norm
by orthogonality. The common final factor \(w^M\) is isometric.
Choose \(q\) large, then \(\tau\) small, then the early polynomials
and \(M\), and last \(\kappa_0\) small. This proves (P24).
For \(T=\infty,\eta=0\), boundedness of the block approximants
in square sum follows from the same error estimate and \(\|G\|_2\),
so their orthogonal sum belongs to the closed physical space.

## 3. Conclusion

Shrink \(\kappa_0\) so the final bound for \(P_{<T}(1-A G)\)
in (P23) is at most \(\beta\). If \(\eta>\kappa_0/8\), ordinary
product division and the upper and lower weight bounds suffice.
For \(0<\eta\le\kappa_0/8\) use the largest dyadic
\(T\le\kappa_0/\eta\), and otherwise \(T=\infty\) at width zero.
Choose a physical \(V\) within \(2\beta\) of \(w^M P_{<T}G\)
with norm \(\le K+K^2+2\beta\). For \(R=w^M-FV\) we get
\(\|P_{<T}R\|\le3\beta\), since the discarded high part of \(G\)
cannot affect these slots. At positive width solve \(F V_1=P_{\ge T}R\)
by (Z6) with \(n=T/4,\ n\eta>\kappa_0/8\); at zero width take \(V_1=0\).
All costs are uniform after fixing \(\beta\).

Finally (11) of the moving-fibers supplement in the \(w\) coordinate
at powers \(0,M\) gives \(1=F X+w^M H\), with \(\|H\|_\infty\le s+1\),
\(\|X\|_\infty\le C_{m,\delta}(1+\log(M+2))^\gamma\) and no assumption
that \(s=S_z\le1\). The column \(X+H(V+V_1)\) has residual at most
\(3(s+1)\beta\). Choose \(\beta\) with slack for the requested
\(\varepsilon\) and approximate by algebra columns with one unit
of extra budget, proving (P21).

By [Concentrated weights, (C2)](2026-12-26-concentrated-weights.md),
positive polynomial densities dominated by a fixed multiple of these
weights, with the derivative condition there, satisfy the corresponding
uniform estimate (3) on the monomial curves. Neither porosity nor
doubling is implicit in the condition defining \(\mathcal P_z\).
The conclusion does not settle (3) in general.

