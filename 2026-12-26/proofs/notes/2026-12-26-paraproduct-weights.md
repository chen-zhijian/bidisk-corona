# A common weighted solution operator and variable-width mixtures

26 December 2026. Working proof. References (5) of [036 in the December
collection](../../output/pdf/bidisk-corona-2026-12-24/notes/036-fourier-subspaces.tex),
(C2), (C7) of [Concentrated weights](2026-12-26-concentrated-weights.md),
and (G1) of [Nested grids](2026-12-26-nested-grids.md).
Fix the original closed-bidisk Euclidean gap \(\delta\le |F|\le1\),
\(F\in A(\mathbb D^2)^{1\times m}\). Use normalized Haar measures.

## 1. Result

For every integer \(p\ge0\) there is a **single** linear solution on
product Hardy cycles for the Koszul differential \(D=\iota_F\) that obeys
\[
 \|\mathcal T h\|_{W}\le C_{p,m,\delta}\|h\|_{W},\qquad
                         D\mathcal T h=h\quad(Dh=0)              \tag{U1}
\]
simultaneously for weights of the form
\[
 W(z,w)=\int_\Lambda c_\lambda(z)
      \prod_{i=1}^{p_\lambda}|w^{d_{\lambda i}}-q_{\lambda i}(z)|^2
                                                         \,d\gamma(\lambda).
                                                                    \tag{U2}
\]
Here \(0\le p_\lambda\le p\), all degrees are arbitrary positive integers,
\(c_\lambda\ge0,\ |q_{\lambda i}|\le1\), with measurable parameters,
positive measure and well-defined integrals. Analyticity of the centers
is unnecessary in (U2). There is no nesting condition, no bound on
the number of terms in a positive sum, and no dependence on the
degrees. Initially (U1) refers to product \(H^2\) elements, with the
weighted integral allowed to be infinite on the right. For weights
bounded above and below by individual positive constants this is the
whole weighted Hardy space. The same operator works for all \(p\).

A consequence is uniform division for the sums
\[
 W_{\rm mix}=a(z)+b(z)\frac{1-|q(z)|^2}{|w^d-q(z)|^2},
 \qquad q\in H^\infty(\mathbb D),\quad \|q\|_\infty<1,              \tag{U3}
\]
where \(a,b\) are nonnegative bounded measurable functions and \(a+b\)
is bounded away from zero individually. In particular \(a=1-\eta\),
\(b=\eta\), \(0\le\eta\le1\) constant, gives a probability in
\(\mathcal P_z\) with a variable-width family of peaks, with no
loss as \(|q|\) approaches one. The proof is in Section 5.

## 2. A smooth replacement for a negative-frequency projection

Use \(w\) alone for now. For a bounded scalar symbol \(B\) and analytic
input \(h=\sum_{k\ge0}h_k w^k\), choose a fixed smooth cutoff \(\beta\)
equal to 1 on \((-\infty,0]\) and 0 on \([1/2,\infty)\). Put
\[
 (T_B h)_j=\sum_{k\ge0}\beta\big((j+1)/(k+1)\big) B_{j-k}h_k ,
 \qquad j\in\mathbb Z.                                            \tag{U4}
\]
All negative output coefficients are those of \(Bh\), and only
strictly negative coefficients of \(B\) occur. In particular, when
\(B(z,w)\) has no negative-negative Fourier coefficients and \(h\)
is product analytic, \(T_B h\) is analytic in \(z\). This follows
first on polynomials, then by the bounds below.

Write \(S_d\) here for multiplication by \(w^d\) on input and output
and \(\Delta_d T=T S_d-S_d T\). For the iterated commutator,
\[
 \big\|\Delta_{d_1}\cdots\Delta_{d_s}T_B h\big\|_2
 \le C_s\|B\|_\infty
       \left(\sum_{k\ge0}|h_k|^2
           \prod_{i=1}^s \left(\frac{d_i}{k+1+d_i}\right)^2
       \right)^{1/2}.                                              \tag{U5}
\]
The empty case asserts ordinary boundedness. We prove the required
Fourier estimate explicitly to keep the constants independent of all
shift lengths.

### An elementary frequency estimate

The operator with matrix \(a(j,k)B_{j-k}\), \(k\ge0,\ j\in\mathbb Z\),
has norm at most \(C\|B\|_\infty\) if, on each smooth dyadic piece
\(k+1\asymp N=2^n\), the symbol has the following properties.
Its support lies where \(|j+1|\le C_0 N\) and
\(c_0 N\le k-j\le C_0N\), and in the variables
\(((k+1)/N,(j+1)/N)\) it has a smooth compactly supported extension
in a fixed box with bounded derivatives through order ten. Constants
depend on these uniform bounds. Hard restrictions of the **input**
to any subset may be made after establishing the estimate. Boundedly
many small indices may also be handled by the finite matrix bound.

Indeed insert a smooth annular multiplier \(B_n\) on the negative
frequencies of \(B\) equal to the identity on the indicated band, and
smooth cutoffs of \(h\) to its enlarged annulus and of a test \(v\)
to \(|j|\lesssim N\). Use a smooth dyadic partition in \(k+1\).
Expanding the rescaled symbol in a Fourier series on a larger fixed box
bounds the pairing by a sum with coefficients
\(C(1+|u|+|l|)^{-8}\), \(u,l\in\mathbb Z\), of expressions bounded by
\[
 \left(\sum_n\|h_n\|_2^2\right)^{1/2}
 \left(\sum_n\int |B_n(e^{it})|^2
              |v_{\le n}(e^{i(t+\alpha l/N)})|^2\,dm(t)\right)^{1/2}.
\]
Here \(\alpha\) is fixed. Translation on the \(h_n\) factor costs
nothing and the first factor is \(\le C\|h\|_2\). We justify that
the second is at most \(C(1+|l|)^2\|B\|_\infty\|v\|_2\).

For every arc \(I\),
\[
 \sum_{1/N\le |I|}\int_I |B_n|^2\,dm
                      \le C\|B\|_\infty^2 |I|.
\]
For the part on \(3I\) use Plancherel and bounded overlap of the
frequency annuli. Off \(3I\) use the kernel estimate
\(C_M N(1+N|t|)^{-M}\) and a geometric series, with circular distance
and fixed harmless normalization constants. The kernel estimate follows
by finite differences of the smooth cutoffs. The same kernel bound for
the low cutoff gives
\[
 |v_{\le n}(e^{i(t+\alpha l/N)})|
   \le C(1+|l|)^2\inf_{|s-t|\le c/N} Mv(e^{is})
\]
by summing over concentric arcs, with \(M\) the Hardy–Littlewood
maximal operator. At each level use the components of the maximal
superlevel set. Every counted point has its arc of radius \(c/N\)
inside one such component. The preceding packing estimate, allowing
a fixed dilation of each component and the full circle if needed,
now gives the asserted bound by layer integration and \(L^2\) maximal
boundedness. This proves the frequency estimate.

### Proof of (U5)

For \(s=0\) the negative part of (U4) is bounded by \(\|Bh\|_2\).
For nonnegative output use the frequency estimate, inserting a smooth
cutoff to \((j+1)/(k+1)>-1\) equal to 1 on the required nonnegative
range, then projecting on the nonnegative output. This proves the
empty case.

For \(s>0\) shift the output back by \(\sum d_i\). The resulting
coefficient is \(B_{j-k}\) times the mixed forward difference in the
increments \(d_i\) of
\[
                     u\longmapsto \beta((j+1+u)/(k+1+u))
\]
at zero. Suppose first \(d_i\le k+1\) for every \(i\). Divide by
\(\prod d_i/(k+1+d_i)\). The resulting amplitude has the bounds in the
frequency estimate, with constants depending only on \(s\). Indeed
express the difference as the integral of the \(s\)-th derivative
over the increment box. Each derivative costs \(O_s(1/(k+1))\)
on its support, and there \(0\le(j+1+u)/(k+1+u)\le1/2\), so
\((k+1)/2\le k-j\le(s+1)(k+1)\). In rescaled variables the same
calculation gives all required derivatives. On any contributing
dyadic block \(d_i/N\) are bounded, so one uses the formula on the
full smooth block with enlarged constants and restricts the input
afterward.

On the remaining input \(k+1<d_*\), where \(d_*=\max d_i\), remove
one commutator with that degree. Apply the induction hypothesis to the
unchanged input and to \(S_{d_*}h\). All the other coefficient weights
are decreasing under the shift, while the removed factor is at least
\(1/2\) on the unchanged input. Combining the two ranges proves (U5).

## 3. Weighted estimates

For an analytic vector \(h\) put \(v_d(k)=d/(k+1+d)\). For \(|q|\le1\)
and any nonnegative decreasing sequence \(\omega(k)\),
\[
 \|\omega v_d h\|_{\ell^2}
          \le 2\|\omega ((1-\bar q w^d)h)\|_{\ell^2}.              \tag{U6}
\]
Here sequence weights act on coefficients. On each residue class
\(k=a+jd,\ 0\le a<d\), recover \(h_k\) by a geometric partial sum
from \((1-\bar q w^d)h\). Decreasing weights can be placed inside the
sum after taking absolute values and \(v_d(k)\le 1/(j+1)\). The ordinary
discrete Hardy inequality gives (U6). Thus for any subset \(I\)
of the factors,
\[
 \|(\prod_{i\in I} v_{d_i})h\|_{\ell^2}\le 2^{|I|}
           \|(\prod_{i\in I}(1-\bar q_i w^{d_i}))h\|_2.             \tag{U7}
\]
This uses (U6) repeatedly, with the remaining weights decreasing.

Set \(p_i=1-\overline{q_i} w^{d_i}\), with \(z\) still fixed, and move
all the \(p_i\) through \(T_B\) from the left. Expanding by subsets
gives operators \((\prod_{i\in I}\Delta_{d_i})T_B\) on
\((\prod_{i\notin I}p_i)h\), with scalar factors of modulus at most
one. By (U5) and (U7) each term costs at most
\(C_p\|B\|_\infty\|(\prod p_i)h\|_2\). As
\(|p_i|=|w^{d_i}-q_i|\), this gives
\[
         \|T_B h\|_{W}\le C_p\|B\|_\infty\|h\|_{W}                 \tag{U8}
\]
for each product in (U2). The operator is the same for all of them.
Use integration in \(z\) and in the positive mixture to obtain (U8)
in general. Only scalar estimates, or a fixed finite sum of them
depending on \(m\), have been used.

## 4. Division

Use \(H_z,H_w,B\) of [036, Lemma 3]. In particular
\(F H_z=F H_w=1,\ D B=H_w-H_z\), the two columns are analytic
in the indicated variables, and \(B\) has no negative-negative
coefficients. Define on cycles
\[
 \mathcal T h=H_z\wedge h+D T_B h
      = H_w\wedge h-D(B\wedge h-T_B h),                           \tag{U9}
\]
where (U4) is applied entrywise with the wedge signs. The first
description is analytic in \(z\) and the second in \(w\). They agree
because \(Dh=0\). Both expressions are product \(L^2\), and
\(D\mathcal T h=h\). The weighted estimates are exactly (U1) by
(U8) and the boundary bounds. In top degree a closed vector is zero
by the pointwise gap.

## 5. Variable-width mixtures and the budget in (3)

Apply (U1) with
\[
              W=a(z)|w^d-q(z)|^2+b(z)(1-|q(z)|^2).
\]
This weight is invariant under all \(d\)-th root rotations. Apply
the **denominator** step (G1) with this base and the graph
\(w^d=q(z)\). The result is (U3), with uniform all-degree bound.
This avoids any requirement that a pointwise spectral factor of
the numerator be analytic in \(z\).

More generally, any weight (U2) invariant under this rotation, bounded
above and below individually, can serve as the numerator for (G1).
For instance one may take arbitrary positive sums of products of a
bounded number of factors of degrees that are multiples of \(d\).
The number of further denominator steps still enters the cost, and
their required symmetry must be checked at each step.

For a positive polynomial density \(\rho\) as in (C1) dominated by
\(C_0 W_{\rm mix}\), with \(\int W_{\rm mix}\le C_1\), the initial
cycle 1 has a solution of \(L^2(\rho)\) norm at most
\(C_{m,\delta}\sqrt{C_0 C_1}\). The reduction (C2) gives zero infimum
in (3) at a budget depending only on the same constants and the
sampling constant in (C1). There is no dependence on \(N,d,q\) or on
the particular admissible \(F\). An arbitrary probability in
\(\mathcal P_z\) has not been brought under this bound.

