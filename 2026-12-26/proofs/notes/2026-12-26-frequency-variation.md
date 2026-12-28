# A corona bound from the pointwise variation of smooth frequency cutoffs

26 December 2026. Research proof independent of either endpoint
hypothesis. The row is in \(A(\mathbb D^2)^{1\times m}\), with
\(\delta\le |F|\le1\) on the closed bidisk. All vector norms are
Euclidean. Coordinate roles may be exchanged. This note gives a
sufficient condition for a uniform *exact* bidisk inverse.

## 1. A single power with the scale matched to the row

Suppose an algebra row \(P\) satisfies
\[
        a\le |P|\le b,\qquad \|\partial_z P\|_\infty\le b N,
        \qquad N\ge1\text{ an integer}.
\]
There is an algebra column \(T\) with
\[
                 PT=z^N,\qquad \|T\|_\infty\le C(a,b,m).        \tag{V1}
\]
Only the scale-matched version is needed. Here is a direct proof, so
no bound for widely separated powers is required.

For every \(z_0\) in the closed disk choose a disk algebra column in
\(w\) inverting \(P(z_0,w)\) with norm \(\le K(a,b,m)\). This is the
one-variable corona theorem with dilation and division by a near-one
pairing. On \(|z-z_0|\le c/N\), for a sufficiently small fixed \(c\),
divide this column by its pairing with \(P(z,w)\). This gives a local
holomorphic inverse with norm \(\le 2K\). Patch by a smooth
partition of unity in \(z\) alone at scale \(c/N\) with bounded
overlap and gradients \(O_{a,b,m}(N)\). Such a partition is obtained
from a maximal \(c/(4N)\)-separated set and smooth radial cutoffs.
The resulting \(Y\) is analytic in \(w\), satisfies \(P Y=1\),
and has \(|Y|\le C,\ |\bar\partial_z Y|\le C N\).
Then \(\iota_P(Y\wedge\bar\partial_z Y)=\bar\partial_z Y\).

Solve \(\bar\partial_z V=f=z^N Y\wedge\bar\partial_z Y\) by
\[
 V(z,w)=\int_{\mathbb D}\frac{f(\xi,w)}{z-\xi}
                   \frac{1-|\xi|^2}{1-\bar\xi z}\,dA(\xi),
 \qquad dA=dx\,dy/\pi .
\]
The holomorphic factor has value one at the pole. This integral is
uniformly bounded. In an annulus \(s/2<1-|\xi|\le s\), \(s=2^{-l}\),
the integral of the absolute kernel is at most \(Cs\) uniformly in
\(z\). Within distance \(s\) integrate \(C/|z-\xi|\). In the shell
of distances \([R,2R)\) with \(R\ge s\) the kernel is at most
\(Cs/R^2\), since \(|1-\bar\xi z|\ge|z-\xi|\), and the area at most
\(C R s\). Sum dyadically. Thus the total with the data is bounded by
\(C\sum_s Ns\,e^{-Ns/2}\le C'\). Analyticity in \(w\) follows by
domination and the equation in \(z\) holds distributionally.
The column \(z^N Y-\iota_P V\) is analytic and solves (V1).
To obtain an algebra column, dilate this bounded solution and use a
fixed individual algebra inverse of \(P\) to correct the uniformly
small pairing error. That inverse exists by the maximal ideal theorem
and polynomial density. The error can be made as small as needed
after fixing the row. This adds at most one to the uniform bound.

## 2. The finite chain

Let \(P_0,\ldots,P_l\) be rows with the same bounds \(a,b\). Assume
\(P_0\) has an inverse of norm \(\le K_0\) and, for \(i\ge1\),
\[
 A_i=P_i-P_{i-1}\in z^{N_i}\mathcal A^{1\times m},\qquad
                \|\partial_z P_i\|_\infty\le b N_i .             \tag{V2}
\]
Write \(\mathcal A=A(\mathbb D^2)\). The integers \(N_i\ge1\)
need not be distinct. The following bound has no length factor:
\[
       {\rm cost}(P_l)\le K_0
         \exp\left(C(a,b,m)\sup_{\mathbb T^2}
                                    \sum_{i=1}^l |A_i|\right).
                                                                    \tag{V3}
\]
Indeed take \(P_i T_i=z^{N_i}\) by (V1) and put
\(R_i=I_m-T_i(A_i/z^{N_i})\). Then
\[
                P_{i-1}=P_i R_i,\qquad
        \|R_i(z,w)\|\le1+C |A_i(z,w)|\quad((z,w)\in\mathbb T^2).
\]
The ordered product \(R_l R_{l-1}\cdots R_1\) carries any inverse
of \(P_0\) to an inverse of \(P_l\). Bound the product **pointwise**
on the torus before taking the supremum. This yields (V3).
No factor is asserted to be invertible as a matrix.

## 3. Keeping the gap at every intermediate row

There is a fixed real smooth compactly supported function \(\chi\)
on \([0,\infty)\), equal to one on \([0,c]\), zero on \([C,\infty)\),
with \(0<c<1<C\), depending only on \(\delta\), such that for
\(F=\sum_{k\ge0} z^k F_k(w)\), the sums
\[
 P_i(z,w)=\sum_{k\ge0}\chi(2^{-i}k)z^kF_k(w),\quad i\ge0,
 \qquad P_{-1}=F_0(w)
\]
satisfy
\[
      \|P_i-F(e^{-2^{-i}}z,w)\|_\infty\le\delta/4,\qquad
      3\delta/4\le |P_i|\le2\quad(i\ge0).                         \tag{V4}
\]
For clarity, to obtain \(\chi\), modify \(e^{-t}\) near zero by
\((1-e^{-t})\phi(t/c)\) with a smooth compactly supported \(\phi\)
equal to one on \([-1,1]\) and zero outside \([-2,2]\). Then cut
the exponential off smoothly past a large \(C/2\), making it vanish
for \(t\ge C\). Extend the two **differences** from \(e^{-t}\) to
the full line by the same small-scale formula at zero and by zero
on the negative half-line for the high tail. The \(L^1\) norms of
their Fourier transforms tend to zero with \(c\downarrow0\) and
\(C\uparrow\infty\). Indeed rescale the first to fixed support with
two derivatives \(O(c)\), and use the \(L^1\) norms of the function
and two derivatives for the exponentially small high tail.
For any such difference \(d\), the multiplier with coefficients
\(d(2^{-i}k)\) is an integral of rotations of \(F\) with norm at
most the Fourier \(L^1\) norm, using the inversion normalization.
This proves (V4). The corresponding \(\chi\) has finite total
variation and the sums converge uniformly to \(F\) as \(i\to\infty\),
by polynomial density and the uniform multiplier bound.

Take \(N_0=1,\ N_i=\max(1,\lfloor c\,2^{i-1}\rfloor)\) for \(i\ge1\).
Every difference \(A_i=P_i-P_{i-1}\) is divisible by \(z^{N_i}\),
including the first difference. The degree of \(P_i\) is at most
\(C'_\delta N_i\), so Bernstein's inequality gives the derivative
bound in (V2) with a larger fixed \(b\). The initial row has the
ordinary disk bound. We conclude
\[
 \boxed{\quad {\rm cost}(F)\le C_{\delta,m}
           \exp(C_{\delta,m}\,\mathcal V_\chi(F)),\qquad
 \mathcal V_\chi(F)=\sup_{\mathbb T^2}
               \sum_{i\ge0}|P_i-P_{i-1}| .\quad}                 \tag{V5}
\]
For finite variation, use (V3) for each partial sum and take \(i\)
large enough that the inverse of \(P_i\) pairs with \(F\) within
\(1/2\) of one. Division gives the bound, absorbing a factor two.

In particular a sufficient condition for a uniform theorem is a
common bound on
\[
                 \sup_{|w|=1}\sum_{k\ge1}|F_k(w)|.               \tag{V6}
\]
Indeed the sum of the absolute cutoff increments at each frequency
is bounded by a constant depending only on \(\chi\). This uses a
pointwise sum in the parameter \(w\), and imposes no restriction on
the individual degrees or the number of frequencies. In (V5) even
the supremum in the \(z\)-angle is outside the sum.

## 4. A limitation

There is no general uniform bound on \(\mathcal V_\chi\). For instance,
fix a nonzero sufficiently small real \(t\) and let
\(f(z)=e^{-\pi |t|/2}(1-z)^{it}\) using the holomorphic logarithm
in the right half-plane. Its norm is at most one and its modulus
is bounded below by \(e^{-\pi |t|}\). The Abel values \(f(e^{-2^{-i}})\)
rotate through an unbounded total angle. More directly for **this**
filter, the smoothed values at 1 for this disk function track the
Abel values to within \(\delta/4\) by the multiplier argument in
(V4), which uses only the bounded norm. Choose \(t\) so that
\(e^{-\pi|t|}>3/4\), take \(\delta=1/2\), and take separated
indices at which the Abel values are alternately near opposite
points. This is possible, for example with \(t\log 2=\pi/k_0\)
for an integer \(k_0\) sufficiently large, by the asymptotic
\(\log(1-e^{-2^{-i}})=-i\log 2+o(1)\) with \(i\) the integer index.
For any fixed finite list of such indices replace \(f\) by \(f(rz)\)
with \(r<1\) sufficiently close to one. These algebra examples retain
the gap and have unbounded variation along the lists. A zero entry
may be appended to make a two-generator row. The example has a
uniform inverse, so it obstructs only the use of (V5) as a general
estimate. Uniform approximation and strictness remain open.

