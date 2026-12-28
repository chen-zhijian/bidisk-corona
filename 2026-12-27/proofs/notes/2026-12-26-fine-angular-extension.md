# A localized correction for a narrower porous law

26 December 2026, approximation track. Part III. Use
[Local angular norms](2026-12-26-local-angular-norms.md) (LN),
[the higher-order identity](2026-12-26-higher-martingale.md) (HM)
and [Porous directions](../../output/pdf/porous-directions-and-weighted-corona-division.tex)
(PA). All three inputs of PA are as stated there, with no
endpoint hypothesis.

## 1. The correction

Let \(W\ge\sigma_a\) be a sum as in LN, \(R=2^{p_*}\),
\(A=Ra\). For fixed \(B\ge0,L_0\ge1\) take \(g\) as in (HM4)
with
\[
                L=L_0(1+\log A)^B.
\]
Fix \(\epsilon>0\). For all sufficiently large \(A\), choose
\(\kappa(A)>0\), bounded below on bounded subintervals of the
allowed range. Let \(0<b\le a,\ T\ge R\) dyadic with
\(Tb\le\kappa(A)\), or \(b=0,\ T=\infty\). There is a common
physical column \(J_1\) supported in slots \([R/2,T)\) with
\[
 \begin{aligned}
      \sup_{0\le t\le b}\|P_{<T}(g-FJ_1)\|_{\sigma_t}
                                                &\le\epsilon,\\
      \|J_1\|_W\le\epsilon,\qquad
       \sup_{0\le t\le b}\|J_1\|_{\sigma_t}&\le C L,\\
      X_\infty(b,W;J_1)\le\epsilon,\qquad
       X_\infty(b,\sigma_b;J_1)&\le C L\qquad (b>0).
 \end{aligned}                                                    \tag{FE1}
\]
The threshold and constants may depend on \(B,L_0,\epsilon\),
the porosity, \(m,\delta\) and the bound on the number of terms
in (HM4). No number of roots, individual mass or absolute width
enters these choices.

## 2. Quantitative dependence of the angular interpolation

Here is the version of PA (5) used below. Write \(N=2^p\).
For an integer \(l\ge1\), \(0<c\le1\) and
\[
              C_l c^{-2/\beta}\le K\le N/16,
\]
there are polynomials \(L_I\) of powers \(l+1,\ldots,\lfloor cN\rfloor\)
for the cells \(I\) at level \(p\), with
\[
 \begin{aligned}
 |L_I(x)-1_I(x)|&\le C_l e^{-\alpha c K^\beta} k_I(x)
                                                       &&(x\in E),\\
 |L_I(x)|+N^{-1}|L'_I(x)|&\le C_l e^{C_l K} k_I(x)
                                                       &&(x\in\mathbb T),
 \quad k_I(x)=(1+N\operatorname{dist}(x,v_I))^{-3}.              \tag{FE2}
 \end{aligned}
\]
Here \(v_I\) is a representative, \(0<\beta<1\) depends only on
porosity, and constants besides \(c,K,N\) may depend on \(l\)
and porosity. The same holds with all powers negated by conjugation.

For precision about the dependence on \(c\), use the proof of
PA pp. 4--5. Keep its fixed window parameter, denoted here by
\(A_w>100\). Use \(n=\lfloor\gamma_0 c K\rfloor\) Fekete nodes,
with \(\gamma_0>0\) sufficiently small and independent of \(c\).
Use the same window exponent \(h=\lfloor cK/(8(A_w+1))\rfloor\)
and replace the leading power \(n+2\) by \(n+l+1\).
The estimate for the positive harmonic function \(G\) in PA
(8)--(10) is independent of \(n,c\): its value at \(2i\) is
bounded below for \(n\ge2\) by (8) after the additive correction.
The path and Poisson constants are unchanged. In passing back
to \(g\) the additive loss is \(O((\log K)/(cK))\).
Since \(cK^\beta\ge C_l^{\beta/2}K^{\beta/2}\) in our range, the
loss is absorbed in \(K^{\beta-1}\). Thus the interpolation error
has exponent \(-\alpha c K^\beta\). The changed leading power
still makes the reciprocal of the window uniformly bounded on
and inside the contour since \(n+l+1=O_l(K)\). With \(\gamma_0\)
small, \(h\) exceeds \(n\) by a fixed positive multiple of \(cK\).
The exterior tail bound in PA is \(C e^{-\alpha' cK} t^{n-h}\)
for \(t\ge1\). It absorbs the localization factor there, as does
the preceding error on the central arc. The largest degree
\(2n+l+1+h(\lceil A_w N/K\rceil-1)\) is at most \(cN\) after
increasing \(C_l\). The crude bound for the interpolant on the
central arc is \(C e^{C_l K}\). The derivative estimate is
unchanged by the same smooth convolution as in PA. This proves
(FE2) with the displayed threshold.

## 3. Conversion of the retained sum

Use (HM7) with parameters \(l,q\) fixed below. Put
\[
         c=2^{-q-4},\qquad N=2^p,\qquad L_p=cN.
\]
Here \(L_p\) is an integer once \(R\) is large and \(p\ge p_*\).
The retained slots at level \(p\) are the interval
\([\max(R/2,2^{p-q}),T)\). At \(s=w_x,\ R_0=F(z,w_x)\)
the entire level times \(g\) on cell \(I\) is one field
\(D_{p,I}(z,w_x)\). In the ordinary \(z,w\) variables,
\(\varphi^{l+1}D_{p,I}\) is in product Hardy space. This uses
the polynomial extension of the disk inverse in HM, so it needs
no replacement of fractional phases after multiplication by
a variable target.

In the \(w^r\) basis split the angular powers of \(D_{p,I}\)
by a smooth cutoff retaining \(j\le L_p\), supported at \(j\le2L_p\)
on the nonnegative powers. Denote the low and complementary parts
by \(D^-_{p,I},D^+_{p,I}\), respectively. Replace the indicator
\(1_I(v)\) on these parts by \(L_I(x)\) and \(\overline{L_I(x)}\),
respectively, then project onto the retained interval.
The angular exponents of \(D_{p,I}\) satisfy \(j\ge0\) and
\(n\ge j-l-1\) in slot \(n\) by applying PA (11) after
multiplication by \(\varphi^{l+1}\). For the low part the new
exponent is between zero and \(3L_p\le 2^{p-q}\), hence permitted
in every retained slot. On the complementary part it is \(j-k\)
where \(j\ge L_p,\ l+1\le k\le L_p\), so \(0\le j-k\le n\).
These checks give physical terms. They apply directly to each
finite slot truncation, since a given slot of \(D_{p,I}\) has
only finitely many angular degrees.

For the estimates suppose \(L_p a\ge1\). At each coarse cell
\(J\in\mathcal I_a\),
\[
       \sup_{x\in J,I}\big(|D^-_{p,I}|_x+|D^+_{p,I}|_x\big)
                \le D_J,\qquad \sum_J W(J)D_J^2\le C_l L^2 .     \tag{FE3}
\]
The field before splitting is a bounded polynomial expression
in \(F\) and the bounded extended columns and increments, times
\(g\). Use (HM4) and the cell envelope for the angular cutoff
in Section 1 of LN. The same envelope may be used for all \(p\);
it also bounds the supremum on a fixed number of neighboring cells.
For fields prior to finite projection the fiber norm is taken
using their continuous-in-angle representatives. The target in
(HM4) has this property by the conditions there.

By separation, \(\sum_I k_I(x)\le C\) uniformly. The two
bounds in (FE2), applied first at \(v\) and then integrated along
the arc to \(x\), give
\[
  \sum_I|L_I(x)-1_I(v)|
       \le C_l\big(e^{-\alpha cK_p^\beta}
                  + e^{C_l K_p}\min(1,N\operatorname{dist}(x,v))\big)
\]
for a common \(K_p\) at level \(p\). The conjugate satisfies
the same bound. Apply (FE3) before slot projection and use
(LN6), allowing \(\operatorname{dist}(x,u)\le b\) as in (HM5).
The error of this conversion in \(\mathcal N_t\), uniformly
over \(0\le t\le b\), is bounded by
\[
          C_l L\big(e^{-\alpha cK_p^\beta}
                         + e^{C_l K_p}\sqrt{Nb}\big).            \tag{FE4}
\]
This is charged once for an entire level of slots.

On the older measure \(W\) there is a different estimate.
By separation the sum of the \(k_I(x)\) is at most
\(C(1+N\operatorname{dist}(x,E))^{-2}\).
For \(Nb\le1\) this bound changes by a factor at most four
when moving within a \(b\)-cell. By (LN5) its square has
average at most \(C (Na)^{-\lambda}\) on every \(a\)-cell,
decreasing \(\lambda\) to be below one if necessary. Indeed
split distances at \(2^j/N\), using the geometric fourth-power
decay on the outer intervals. Use (LN1), (FE2)--(FE3) and
nested grids. The full converted level costs at most
\[
                   C_l L e^{C_l K_p}(Na)^{-\lambda/2}            \tag{FE5}
\]
in \(X_\infty(b,W)\) at positive \(b\), or in the old \(L^2\)
norm at zero width. The constants do not depend on the smallest
cell mass. This estimate uses the porosity of the support of
the finer law. The old measure only needs the comparability (LN1).

## 4. Choosing the parameters

Take \(\omega=\beta/8\), and fix \(l\) so large that
\(l\omega>B+1\). For large \(A=Ra\) choose
\[
    q=\max(2,\lceil\omega\log_2\log(e+A)\rceil),\qquad
    K_*=\lceil\sqrt{\log(e+A)}\rceil .
\]
Consequently \(L2^{-lq}\to0,\ cA\to\infty\), and
\(K_*/c^{-2/\beta}\to\infty\).
At finite \(T=2^J\) put \(P=J+q\), and use
\[
     K_p=K_*+\lfloor\tau\min(p-p_*,P-p)\rfloor ,
\]
omitting \(P-p\) in the infinite case. Choose \(\tau>0\) so
small that \(C_l\tau<\min(1,\lambda)(\log 2)/4\), increasing
\(C_l\) beforehand to cover (FE4)--(FE5). For all retained
levels this gives
\(C_l c^{-2/\beta}\le K_p\le 2^p/16\), since \(R\ge A\)
and the sequence grows at most linearly from \(K_*\).

The sum of the first terms of (FE4) is bounded by
\[
      C_l L(1+c^{-1/\beta}) e^{-(\alpha/2)cK_*^\beta}=o(1).
\]
To see this, count at most two copies of each distance from
the ends, split the exponent in half and compare the remaining
series to an integral. Here \(c K_*^\beta\) grows at least as
a constant times \((\log(e+A))^{3\beta/8}\). The sum of (FE5)
is at most \(C_l L e^{C_l K_*} A^{-\lambda/2}=o(1)\).
For the remaining terms of (FE4), use \(2^P=2^q T\) and the
geometric bound from the other end. They cost at most
\[
                   C_l L e^{C_l K_*}\sqrt{2^q Tb}.
\]
Take for instance \(\kappa(A)=2^{-q-2} e^{-(2C_l+4)K_*}\).
This ensures \(Nb\le1\) on every retained level and makes the
last bound tend to zero. All these limits are uniform as \(A\)
increases, with all earlier constants fixed. They also control
the errors in (HM7).

Sum the converted terms to obtain \(J_1\). Equations (HM7) and
(FE4) give the first assertion of (FE1) and the fine norm bounds
by (HM5), since \(F\) is contractive and slot projections act
fiberwise. Estimate (FE5) gives the old norm bounds. For \(b=0\)
there are only finitely many levels on each finite set of slots.
The full vector is square summable by (HM7), summability of
(FE4) on the singular law, and (FE5) on \(W\). Truncating in
slots proves membership in the common closure. This completes
the proof of (FE1).
