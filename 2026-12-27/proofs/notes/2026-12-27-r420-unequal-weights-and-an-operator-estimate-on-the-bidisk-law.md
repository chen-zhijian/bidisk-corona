# R420. Unequal weights and an operator estimate on the bidisk law

27 December 2026. Endpoint. We modify the ordered equations of [R417](2026-12-27-r417-ordered-derivatives-and-simultaneous-estimates-on-a-bidisk-law.md). The gain here is a bound for **all second norm analytic inputs**, including unbounded ones, applied to an initial segment of the array carrying almost all the mass. Both the law and array are on the bidisk. We give the finite estimate first. This also gives a logarithmic bound on the first component alone for any individually gapped parent, with no stability assumption. That component can have small norm.

## 1. Weighted identities

Use the notation of R417 §§1–2, including \(M,n,k,E_l,T,X,P,J\). Fix \(0<r_i\le1/2\), \(1\le i\le k\). Set
\[
    S_p=\prod_{i=1}^p r_i,\quad S_0=1,\qquad
    R_{p,j}=S_{p+j}/S_p\quad(0\le p\le k-j).
\]
In the uniform infimum \(L\) replace \(F Y_l=sY_{l-1}\) by \(F Y_l=r_l Y_{l-1}\) for \(1\le l\le k\), retaining \(F Y_0=1\). Then
\[
             M\le L\le (4/3)^{1/2}M_{k+1}                         \tag{UWO1}
\]
by the same contraction, using \(Y_l=S_l\) times the corresponding partial contraction of the last inverse. Write \(\lambda=1/L\). On any probability attaining the second norm cost, take the normalized minimum \(G\), with \(\sum|G_l|^2=1\) almost everywhere, \(F G_0=\lambda,\ F G_l=r_l G_{l-1}\). Existence and the full-cost property follow exactly as for (ORD2), since all weights are fixed and positive. The compression argument for (ORD4) now gives
\[
          Z_0=1,\quad T Z_l=\lambda G_l+r_{l+1}Z_{l+1}
             \ (0\le l<k),\qquad T Z_k=\lambda G_k.
\]
For \(1\le j\le k\) we obtain
\[
 \begin{aligned}
 W_j&=\sum_{p=0}^{k-j}
                \frac{R_{p,j}}{S_j}[G_p^*G_{p+j}],
          & Z_j&=P W_j,\\
 T^j1&=P B_j,\qquad
 B_j=\lambda\sum_{i=0}^{j-1} S_i
     \bar F^{\otimes(j-1-i)}\otimes G_i+S_j W_j .
 \end{aligned}                                                    \tag{UWO2}
\]
Here \([G_p^*G_{p+j}]\) contracts the first \(p+1\) slots of \(G_{p+j}\) and \(\bar F\) is regarded as a column. For the first formula start with \(\lambda Z_j=M_{G_0}^*T Z_j\). After term \(p\), substituting \(M_{G_{p+1}}^*T=r_{p+1}M_{G_p}^*\) introduces the factor \(r_{j+p+1}/r_{p+1}\) on the next term. Their product is \(R_{p,j}/S_j\) at term \(p\). The last term uses \(T Z_k=\lambda G_k\). Iterating from \(Z_0\) gives the next formula with the usual analytic compression.

For \(0\le l\le k-j\) and any \(u\in X\) one therefore has
\[
 J(uG_l)=P\bigg(\frac{\bar u}{R_{l,j}}\,
                \overline{G_{l+j}}\mathbin{\lrcorner}_j B_j\bigg),  \tag{UWO3}
\]
where the last operation contracts the first \(j\) slots with \(B_j\), without further conjugation. Indeed \(F^{\otimes j} G_{l+j}=R_{l,j}G_l\) on the first slots. Use (UWO2) and drop the intermediate projection against analytic multipliers. First take algebra \(u\), then use density and the boundedness of all displayed coefficients at this fixed system. Formula (UWO3) leaves the possibly unbounded input outside the uncompressed coefficients.

## 2. Geometric decrease

Take \(r_i=s e^{-ti}\), \(0<s\le1/2,\ t>0\). Choose integers \(h,D\) with \(1\le D\le h,\ 2h+D\le k\), and suppose \(thD\le C_0\). Write \(G_{<D}\) for the column of levels \(0,\ldots,D-1\). Then for every \(u\in X\),
\[
 \boxed{\quad
 \|J(u G_{<D})\|\le C(C_0)
   \left(\frac{\lambda}{S_{2h}}+
          \frac{\sqrt{D(1+(th)^{-1})}}{h}\right)\|u\|_2 .
                  \quad}                                         \tag{UWO4}
\]
The constant is independent of dimension and of the choice of attaining probability.

Indeed \(R_{p,j}=S_j e^{-tpj}\). Apply (UWO3) and average its representatives before compression over \(h\le j<2h\). The factor \(S_j/R_{l,j}\) is at most \(e^{2C_0}\) for \(l<D\). For each \(j\) the Euclidean norm over these \(l\) of the term using \(B_j-S_jW_j\), before multiplication by \(\bar u\), is bounded pointwise by
\(2e^{2C_0}\lambda/S_{2h}\) since \(\sum |G_{j+l}|^2\le1\), \(\sum_i S_i\le2\). For the other part, pointwise,
\[
 \left(\sum_{j=h}^{2h-1}|W_j|^2\right)^{1/2}
 \le \sum_{p=0}^k e^{-thp}|G_p|
          \left(\sum_{j=h}^{2h-1}|G_{p+j}|^2\right)^{1/2}
 \le(1-e^{-2th})^{-1/2}.
\]
Take levels above \(k\) to be zero. The first inequality is the triangle inequality on the direct sum of the different tensor spaces. At each \(l\) Cauchy–Schwarz in \(j\) bounds the averaged representative by \(e^{2C_0}/(h\sqrt{1-e^{-2th}})\), since \(\sum_j |G_{l+j}|^2\le1\). Sum the squares over \(l<D\), multiply by \(\bar u\), take second norm and project. This proves (UWO4).

For example for arbitrary \(F\) with \(M\) large take \(h=\lfloor(\log M)/16\rfloor,\ k=3h,\ D=1,\ s=1/2,\ t=1/h\). Then
\[
 S_{2h}=2^{-2h}\exp(-2h-1)\ge M^{-1/2}
\]
for sufficiently large \(M\). Hence on the associated laws
\[
                   \|J(uG_0)\|\le C(\log M)^{-1}\|u\|_2.           \tag{UWO5}
\]
The normalization is \(FG_0=1/L\). It is important here that \(L\), not \(M\), fixes the pairing.

## 3. A segment of asymptotically full mass

Under failure take the selected parents of [R409 §5](2026-12-27-r409-holomorphic-shift-families-and-inverse-costs-of-every-tensor-power.md), with fixed \(m\) and gap at least half the original gap. There is a choice of weights with \(k=\lfloor\sqrt{\log M}\rfloor\) and \(D\to\infty\) such that simultaneously on all attaining laws, for \(U=G_{<D}\),
\[
 \boxed{\quad
    1-\|U\|_2^2=O((\log\log M)^{-2/3}),\qquad
    \|J(u U)\|\le C(\log\log M)^{-1/3}\|u\|_2\quad(u\in X).
               \quad}                                            \tag{UWO6}
\]
The first coordinate block satisfies \(F G_0=1/L\), and
\(\sum_{l<D}\|F G_l\|_2^2\le L^{-2}+s^2\to0\). Also \(|U|\le1\) almost everywhere. All entries are simultaneous second norm limits of a unit ball of algebra columns, by scaling the near-minimizers of the full system.

To select the weights let \(B=(\log k)^{1/3}\), and use
\[
           2/k\le a\le1/\sqrt k,\qquad s=M^{-a},\qquad t=B a^2 .
\]
Write \(d=\sum l\|G_l\|^2\). At every differentiability point of the log cost along this family,
\[
   -\frac{d}{da}\log L
          =(\log M)d+B a\sum_l l(l+1)\|G_l\|^2
          \ge(\log M)d .
\]
Indeed scale out \(S_l\) in the feasible set. The argument for (ORD3) applies to these smooth positive weights and the log cost is Lipschitz on the fixed compact interval by the same comparison. At a given differentiability point the inequality holds for every attaining law. From (UWO1) and (HST9), \(\log L\) lies between \(\log M\) and \((2m-3+o(1))\log M\) uniformly on the interval. Integrating the negative derivative and using \(\int da/a=\tfrac12\log k-\log 2\), select a differentiability point with
\(a d\le C_m/\log k\) on all such laws.

Now use \(h=\lfloor1/(8a)\rfloor,\ D=\lfloor h/B\rfloor\). Then \(2h+D\le k\), \(h\asymp1/a,\ D\asymp h/B,\ thD\le1\), and \(1/(th)=O(h/B)\). Also
\[
  \log(1/S_{2h})=2ha\log M+B a^2 h(2h+1)
                    \le\tfrac14\log M+O(B).
\]
Thus \(\lambda/S_{2h}\le M^{-1/2}\) eventually and (UWO4) gives \(O(1/B)\). The lost squared mass is at most \(d/D=O(B/\log k)\), as required.

## 4. Scope

Equivalently the operator bound in (UWO6) is
\[
       \left|\int u\,v^t U\,d\mu\right|
            \le C(\log\log M)^{-1/3}\|u\|_2\|v\|_2
\]
for arbitrary analytic second norm scalars \(u\) and columns \(v\) of the matching size. This follows directly by testing the projection. It also bounds \(\|J(u U^{\otimes n})\|\) by the same right side as (UWO6) for every \(n\ge1\), by the contraction of the row of entries of \(U\). The proof does not yield a bound against the integral of \(|u|\,|v|\).

In (UWO6) the large component can be a level strictly above zero. When it is, contracting down to \(G_0\) divides by \(S_l\). Conversely, forcing \(r_1\) so small that a prescribed central inverse extends at negligible cost can destroy the \(\lambda/S_{2h}\) estimate. A next test is to study how much of the logarithmic variation is concentrated in that first ratio and to compare two triangular systems with a common terminal segment. No identification with an original exact norming law or claim of strictness is made.
