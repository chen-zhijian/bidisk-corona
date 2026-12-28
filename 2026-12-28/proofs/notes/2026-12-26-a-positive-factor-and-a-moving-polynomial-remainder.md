# A positive factor and a moving polynomial remainder

26 December 2026. Approximation. Two unconditional lemmas for
a conditional Schur polynomial with support in a band
\([s,D]\), at cost depending on \(A_0\ge D/s\). There is
no sparsity or rotation condition inside the band.

## 1. Weighted base estimate

Use the operator \(T_B\) of
[Paraproduct weights](2026-12-26-paraproduct-weights.md),
(U4), at a fixed first coordinate. In particular
\[
 (T_B h)_j=\sum_{k\ge0}\beta((j+1)/(k+1)) B_{j-k}h_k.
\]
Here \(B\) is bounded, \(\beta\) is smooth, one on the
negative half-line and zero from \(1/2\) onwards. If \(Q\)
is an analytic polynomial of degree at most \(D\ge1\),
then
\[
 \|T_B(Qh)-Q T_B h\|_2
  \le C\|B\|_\infty \|Q\|_\infty
       \left(\sum_{k\ge0}|h_k|^2
                      \frac{D^2}{(k+1+D)^2}\right)^{1/2}.       \tag{PF1}
\]
The cost does not involve an absolute coefficient sum of \(Q\).

For \(k+1<D\) use the ordinary bound on \(T_B\) twice.
On the remaining inputs, for the monomial \(w^l\), remove
the output shift \(w^l\). The difference symbol left after
dividing out \(D/(k+1)\) is
\[
 a(x;j,k)=\frac{k+1}{D}
    \left[\beta\left(\frac{j+1+Dx}{k+1+Dx}\right)
                     -\beta\left(\frac{j+1}{k+1}\right)\right],
                       \quad x=l/D .
\]
Cut it off smoothly on \(-1/4<x<5/4\), unchanged on
\([0,1]\), and expand in a Fourier series of period four
in \(x\). The coefficient \(a_n(j,k)\) obeys the elementary
frequency estimate in the proof of (U5) with bounds
\(C(1+|n|)^{-2}\). To see this, on each piece \(k+1\asymp N\)
write the difference by integration of the derivative
along \(0\le t\le1\) at displacement \(tDx\). The integrand
after the prefactor is
\[
    x\,\frac{(k+1)(k-j)}{(k+1+tDx)^2}
                \beta'\left(\frac{j+1+tDx}{k+1+tDx}\right).
\]
On its support \(k+1+tDx\asymp N,\ k-j\asymp N,\ |j+1|\lesssim N\).
The derivatives in the two rescaled frequencies up to order
ten and two additional \(x\)-derivatives are uniformly bounded.
For the extension across \(k+1=D\), insert a smooth cutoff
which is one for \((k+1)/D\ge1\) and zero for
\((k+1)/D\le 1/2\), before enforcing the hard input cutoff.
Integration by parts twice in \(x\) proves the claimed bounds.
Consequently the operator with entries \(a_n(j,k)B_{j-k}\)
costs \(C(1+|n|)^{-2}\|B\|_\infty\). Reinstating the shifts
and summing first over \(l\) multiplies this output by
\(Q(e^{2\pi i n/(4D)} w)\). Sum over \(n\) and use
\(D/(k+1)\le2D/(k+1+D)\) on the retained inputs.
This proves (PF1), first on polynomials and then by density.

For any analytic Schur function \(a\) divisible by \(w^s\),
\(s\ge1\), one has
\[
 \left(\sum_{k\ge0}\frac{|h_k|^2}{(1+\lfloor k/s\rfloor)^2}
               \right)^{1/2}\le 4\|(1-a)h\|_2 .                \tag{PF2}
\]
Indeed let \(J\) be the positive diagonal with entries
\(j_n=1/(1+n)\) on successive blocks of length \(s\)
starting at block zero. The squared norm of \(ah\) in
blocks zero through \(n\) is bounded by that of \(h\) through
\(n-1\), with the empty input zero. Sum with weights
\(j_n-j_{n+1}\) to get
\[
 \tfrac12\|Jh\|^2\le
 \langle Jh,h\rangle-\langle J(ah),ah\rangle
                  \le 2\|Jh\|\|(1-a)h\| .
\]
Here \(j_n-j_{n+1}\ge j_n^2/2\), and the upper bound
expands the quadratic at \(h\), dropping a nonpositive term.

Now let \(\Theta(w)=\sum_{s\le j\le D}a_j w^{-j}\)
with modulus at most one, \(1\le s\le D\le A_0s\).
Use
\[
          W=2(1-\Re\Theta),\qquad W\ge |1-\Theta|^2 .
\]
There is an analytic polynomial \(Q\) of degree at most \(D\)
with \(|Q|^2=W\), \(\|Q\|_\infty\le2\).
For instance factor the nonnegative trigonometric polynomial
by pairing reciprocal conjugate roots and taking half the
multiplicity at circle zeros, then adjust a positive scalar.
Apply (PF2) with \(a=\bar\Theta\). Since
\(D/(k+1+D)\le C A_0/(1+\lfloor k/s\rfloor)\),
(PF1) and the ordinary bound on \(T_B(Qh)\) give
\[
          \|T_B h\|_{L^2(W)}
               \le C A_0\|B\|_\infty\|h\|_{L^2(W)} .           \tag{PF3}
\]
No analytic dependence of \(Q\) on the first coordinate is
required. Thus the **same** bidisk division operator
\(\mathcal T\) of (U9), for fixed parent length \(m\) and
closed bidisk gap \(\delta\), divides analytic cycles with
bound \(C_{m,\delta}A_0\) in the integrated \(W\) norm.
Indeed its two other fields have the pointwise bounds of
(U9), and (PF3) applies entrywise at almost every first
coordinate. This also works for positive mixtures of such
weights. Only ordinary product Hardy inputs are needed here.

## 2. Boundary norm of the polynomial part

Assume now \(\|\Theta\|_\infty<1\). Put
\[
   P(w)=w^D(1-\Theta(w)),\quad
   p=\Re\frac{1+\Theta}{1-\Theta},\qquad
                  |P|^2(1+p)=W .                              \tag{PF4}
\]
All roots of \(P\) are inside the disk by the strict
inequality on the circle. Its degree is \(D\), including
when the coefficient at \(w^{-D}\) vanishes. Let \(R_P h\)
be the remainder polynomial of degree \(<D\) which agrees
with an analytic \(h\) at the roots to their multiplicities.
For \(h\in H^2\) this is well-defined. With \(E\) the
orthogonal projection to indices \(0,\ldots,D-1\),
\[
         R_P h= E\big[(1-\Theta)E(h/(1-\Theta))\big].          \tag{PF5}
\]
Indeed \(h/P\) decomposes into its analytic part and its
strictly negative Fourier part. Multiplication by \(P\)
of the negative part is analytic of degree \(<D\), being
\(h\) minus \(P\) times the analytic part. In its nonnegative
coefficients only the first \(D\) negative terms can occur.
This proves (PF5).

The first \(s-1\) positive coefficients of \(p\) vanish and
it has mean one. On each block of \(s\) consecutive powers
the \(p\)-norm is the Haar norm. Hence
\[
 \|b\|_{1+p}\le \sqrt{1+\lceil A_0\rceil}\|b\|_2
                   \qquad(\deg b<D).                          \tag{PF6}
\]
Also
\[
             \|R_P h\|_2\le C(A_0)\|h\|_{1+p}.                 \tag{PF7}
\]
Indeed \(E(ph)\) has norm at most
\(\sqrt{\lceil A_0\rceil}\|h\|_p\) by duality with the
polynomials in (PF6). The difference from \(E(h/(1-\Theta))\)
is \(E(h\sum_{j\ge1}\bar\Theta^j)\), of norm at most
\(\lceil A_0\rceil\|h\|_2\) by the starting frequency. Use
(PF5). Here the subscripts \(p,1+p\) refer to weights.

## 3. Only the roots near the outer circle cost extra

There are \(c_0>0,C<\infty\) depending only on \(A_0\)
such that for \(0<c\le c_0\) the roots with
\[
           e^{-2c/D}\le |b|<1
\]
are simple and number at most \(C\) in each of the \(D\)
equal angular cells. Moreover
\[
 \|R_P h\|_2\le C(c,A_0)\|h\|_2+
       C(A_0)\left(\frac1D\sum_{e^{-2c/D}\le |b|<1}
                                  |h(b)|^2\right)^{1/2}.        \tag{PF8}
\]
In particular the second constant is independent of \(c\).
All statements are for a single boundary fiber and permit
arbitrarily many or multiple roots farther inside.

Here are details. In the chart \(w=\exp(i\alpha-\lambda/D)\)
the polynomial in \(w^{-1}\) becomes the entire function
\(T(\lambda)=\Theta(\exp(i\alpha-\lambda/D))\), with
\[
 |T(\lambda)|\le
 \begin{cases}e^{\Re\lambda/A_0},&\Re\lambda\le0,\\
               e^{\Re\lambda},&\Re\lambda\ge0 .
 \end{cases}
\]
Use the zero of order \(s\) at zero in the reciprocal
variable and the usual polynomial growth outside the disk.
This family, including all rotations \(\alpha\), has compact
closure for locally uniform convergence by Cauchy's estimates.
At a point on the imaginary axis with \(T=1\), differentiation
from the left gives \(\Re T'\ge1/A_0\), also for every limit.
Thus every zero of \(1-T\) in a sufficiently thin closed
strip \(0\le\Re\lambda\le 3c_0\) has
\(|T'|\ge1/(2A_0)\). Otherwise translate vertically and
pass to a limit as the strip shrinks. Uniform bounds for
second derivatives give uniform separation of these zeros.
This proves the root assertions and
\[
   |(1-\Theta)'(b)|\ge D/(2A_0|b|).
\]
After decreasing \(c_0\) if necessary, the integral of
\(|1-T|^{-1}\) over \(0\le\Re\lambda\le2c_0\) and any
imaginary interval of length \(2\pi\) is uniformly bounded.
Indeed a contrary sequence after translation has a limit
with only finitely many simple zeros on this rectangle.
On small disks about them the approximating functions
factor as distance to a nearby simple zero times a factor
bounded below in modulus, by uniform convergence on the
disk boundaries and the zero count. Off the disks there
is a positive lower bound. The reciprocal distance is area
integrable.

Pair the inner projection \(E(h/(1-\Theta))\) in (PF5)
with a polynomial \(b_0\) of degree \(<D\), \(\|b_0\|_2=1\).
The pairing is the circle integral, with factor \(1/(2\pi i)\),
of
\[
     \frac{h(w)b_0^\sharp(w)}{1-\Theta(w)}\,\frac{dw}{w},
         \qquad b_0^\sharp(w)=\overline{b_0(1/\bar w)} .
\]
Use polynomial \(h\) first. Move the circle to
\(|w|=e^{-x/D}\), and average over \(c\le x\le 2c\).
Radii through poles are omitted, a null set. The residues
have total absolute value at most
\[
            \frac{2A_0}{D}\sum_{b}|h(b)b_0^\sharp(b)|.
\]
The sum is over the stated outer roots. The mean of the
squared cell suprema of \(b_0^\sharp\) on the entire annulus
\(e^{-2c_0/D}\le |w|\le1\) is bounded by \(C(A_0)\).
For clarity, in the reciprocal conjugate plane, use disks
of radius a fixed small multiple of \(1/D\) around maximizing
points, one per cell. They have bounded overlap, and the
integral of \(|b_0|^2\) on their union is at most \(C/D\)
by radial integration and the degree. The submean bound
proves the assertion. Similarly on the smaller annulus
\(c\le x\le2c\) the mean squared cell suprema of \(h\) are
bounded by \(C(c,A_0)\|h\|_2^2\), using disks of radius
a sufficiently small multiple of \(c/D\) inside the disk.
The averaged inner circle integral on each cell is bounded
by \(C(c,A_0)/D\) times the product of these two suprema,
by the reciprocal integral in the chart. Cauchy–Schwarz
for cells and for residues now proves (PF8) via (PF5).
Pass to \(H^2\) by polynomial approximation for each fixed
strict parameter.

For numerical checks with \((s,D)=(1,3),(9,24),(32,68),(51,103)\),
take coefficients \(0.42,0.31,0.25\) at the low, middle
and high indices and random normalized complex polynomials
of length \(3D\). A grid of 262144 nodes gave coefficient
discrepancy below \(3.1\cdot10^{-15}\) between (PF5) and
ordinary polynomial division, and errors below
\(2.3\cdot10^{-15}\) in (PF4). Coarser grids at sharper
peaks exhibited substantial aliasing. No sampled assertion
is used for (PF8).
