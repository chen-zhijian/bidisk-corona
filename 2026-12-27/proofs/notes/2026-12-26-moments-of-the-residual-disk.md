# Analytic averages from a point extremum

26 December 2026. Conditional calculations and a test of their scope.
Use the strict-gap class with constant axes of
[Point coefficients](2026-12-26-point-coefficients.md). Assume its
common limiting coefficient is \(s>1\). Use (QR1)–(QR3) of
[Quadrant residuals](2026-12-26-quadrant-residuals.md), with
\(r_j\to r=1/s,\ 0<r<1\). Omit \(j\) except on \(r_j\).
All small errors refer to the same sequence. The sector
\(zwA\) is used only to obtain \(h\), with \(h(0,0)=0\).

## 1. A positive family and its Taylor coefficients

Write \(B_c(u)=(c-u)/(1-cu)\) for \(0<c<1\), and put
\[
 v=B_{r_j}(h),\qquad
 P_b(u)=\Re\frac{1+\bar b u}{1-\bar b u},\qquad
 \Lambda_t(a)=\int a P_{B_{r_j}(t)}(h)\,d\nu,\qquad
 d\mu=P_{r_j}(h)d\nu .                                         \tag{DA1}
\]
Thus \(v\) is a Schur multiple of the row in the sense
\(v=F r_j G/(1-r_jh)\). Its representing column need not be
uniformly bounded. Every density in (DA1) gives a probability.
Uniformly on compact \(t\)-disks they are bounded above and below
relative to \(\nu\). For \(a\in\mathcal H_\nu\), the integral
against \(P_b(h)\) equals \(\int a/(1-b\bar h)d\nu\), since
\(\nu\) represents the origin. In particular \(\Lambda_t(a)\)
is analytic, \(\Lambda_{r_j}(a)=a(0,0)\) in the extended sense,
and
\[
 \sup_{\|Y\|_{L^2(\nu)}\le1}
        |\Lambda_0(FY)|=o(1),\qquad Y\in\mathcal H_\nu^m.        \tag{DA2}
\]
This follows by pairing against \(x/d\) in (QR1),(QR3).

For each \(R<1\), uniformly for \(|t|\le R\), analytic \(a\)
of \(L^2(\nu)\)-norm at most one and disk algebra Schur \(p\),
\[
 \begin{split}
 \Lambda_t(p(v)a)&=p(t)\Lambda_t(a)+o_R(1),\\
 \Lambda_t(a)&=\int \frac{a}{1-t\bar v}\,d\mu+o_R(1).
 \end{split}                                                     \tag{DA3}
\]
Indeed the first identity follows from the corresponding assertion
in the \(h,b\) coordinates. There,
\((h-b)/(1-b\bar h)=h-b(1-|h|^2)/(1-b\bar h)\).
The divided difference of a Schur function at \(b\) is bounded by
\(2/(1-|b|)\), so the first term integrates to zero and (QR3)
bounds the other one. For the second identity the ratio
\(P_{B_{r_j}(t)}(h)/P_{r_j}(h)\) equals \(P_t(v)\) on \(|h|=1\)
and differs from it by \(O_R(1-|h|^2)\) elsewhere by the uniform
smoothness on the closed disk for large \(j\). The extra positive
powers of \(v\) in \(P_t(v)\) contribute \(o_R(1)\) by the first
identity at zero. These bounds also hold for Hilbert-valued tests
by scalar pairing. Cauchy's formula gives each fixed Taylor
coefficient, with an error uniform in these same tests. Finally
\(\int(1-|v|^2)d\mu=o(1)\), so \(v_*\mu\) converges to Haar.

## 2. Joint tensor bounds

For any Hilbert row \(Q\) with \(|Q|\le1\) and
\(\|\int Q^{\otimes n}d\mu\|=o(1)\) for each fixed \(n\ge1\), one has
for fixed \(0<\rho<1\) and all scalar \(a\in L^2(\mu)\)
\[
 |\textstyle\int a\,d\mu|^2+
 \sum_{n\ge1}\rho^n\left(
 \|\textstyle\int a\,Q^{\otimes n}d\mu\|^2+
 \|\textstyle\int a\,\bar Q^{\otimes n}d\mu\|^2\right)
 \le (1+o_\rho(1))\|a\|_2^2 .                                   \tag{DA4}
\]
Use the symmetric nonnegative kernel
\(\Re[(1+\rho Q(x)Q(y)^*)/(1-\rho Q(x)Q(y)^*)]\).
The row integrals are \(1+o_\rho(1)\) uniformly by geometric
summability. Integrate \(2|a(x)a(y)|\le |a(x)|^2+|a(y)|^2\)
and expand the quadratic form. No bound on the length of \(Q\)
is needed. With exact vanishing, \(\rho\uparrow1\) is allowed
directly by monotone convergence of the series.

Pass to a subsequence with \(F(0,0)\to c\) and with limits
\[
 D_{\ell n}=\lim [t^\ell]\Lambda_t(F^{\otimes n})
      =\lim\int\bar v^\ell F^{\otimes n}d\mu,\qquad \ell,n\ge1 .
\]
View \(D_{\ell n}\) as a row on tensor columns. Then
\[
 \|D:\bigoplus_{n\ge1}(\mathbb C^m)^{\otimes n}
        \to\ell^2(\mathbb N_+)\|\le1,\qquad
 \sum_{\ell\ge1}r^\ell D_{\ell n}=c^{\otimes n}.                 \tag{DA5}
\]
Indeed (DA2) gives all required moments for \(Q=F\). Test (DA4)
on \(\sum_{\ell=1}^k a_\ell\bar v^\ell\), retain any finite block,
pass to the limit and then let \(\rho\uparrow1\). The second
identity follows from (DA1), boundedness on the entire \(t\)-disk
and geometric summability at \(r_j\). In particular
\[
 \sum_n\|D_{1n}\|^2\le1,\qquad
 \sum_n\|c^{\otimes n}-rD_{1n}\|^2\le r^4/(1-r^2).
\]
If \(|c|=r\), Schwarz equality for the limiting first moment gives
\(D_{11}=c/r\). Thus \(\int|F-vc/r|^2d\mu\to0\).
More generally Schwarz–Pick applied to the projection along \(c\)
of the limiting first moment divided by \(t\) gives
\(\|D_{11}\|\ge\max(0,(|c|/r-r)/(1-|c|))\).

For \(0\le u\le1\) take \(Q=(\sqrt u\,v,\sqrt{1-u}\,F)\).
Its moments vanish asymptotically by (DA2),(DA3). Taking
\(a=\bar v^k\) for fixed \(k\ge1\) gives
\[
 u^k+\sum_{n\ge1}\sum_{b=0}^{k-1}
 {n+b\choose b}u^b(1-u)^n \|D_{k-b,n}\|^2\le1 .                \tag{DA6}
\]
Use the orthogonal tensor positions of the \(v\) entries and
\(\int(1-|v|^2)d\mu=o(1)\), retaining only the indicated terms.
The order of limits in (DA5) and (DA6) matters. These arguments do
not bound the tails of the original unweighted series uniformly.

## 3. A branch point test

These moment identities alone do not imply a derivation on
products. Take \(v\) Haar under \(\mu\) and give equal conditional
weights to the two roots of
\[
                   q^2=v(v-r)/(1-rv).
\]
Set \(h=B_r(v),\ d\nu=P_r(v)d\mu\) and use the closed algebra
generated by \(v,q\) on the resulting curve. Conditional averaging
of a polynomial kills odd powers of \(q\) and gives a disk algebra
function of \(v\). The family (DA1) is exactly evaluation of that
average at \(v=t\). In particular \(\nu\) represents \((v,q)=(r,0)\)
and \(\mu\) represents \((0,0)\). The row
\(F=(\alpha v,\sqrt{1-\alpha^2}\,q)\), \(0<\alpha<1\), has boundary
norm one, \(v\) belongs to its ideal, and its value at the first
point has norm \(\alpha r>0\). But
\([t]\Lambda_t(F_2^2)=-(1-\alpha^2)r\).
Here the row vanishes at the second point. This example tests only
the moment argument and does not furnish a gapped bidisk row.
