# An extension estimate in sloping Fourier bands

26 December 2026, endpoint track. This strengthens the monomial
case of [036, (22)](../../output/pdf/bidisk-corona-2026-12-24/notes/036-fourier-subspaces.tex)
for the fields associated to a two-entry row. It allows frequencies
a fixed fraction of the way into a half-plane and all the way to
infinity in the opposite direction. The bound is independent of
the slope and of the width. This is a necessary estimate for actual
fields, in contrast with the support example in
[CS2](2026-12-26-cantor-staircases.md).

## Statement

Use \(F=(f_1,f_2)\) in the bidisk algebra with
\(\delta\le |F|\le1\), \(N=(-f_2,f_1)^t\), and bounded \(B,H_z,H_w\)
from [036, (5)] with \(H_w-H_z=NB\) and common bound \(K\).
Here \(R=P_{a<0}B\), using Fourier indices \((a,b)\) in \((z,w)\).
Then
\[
            G=H_w-NR=H_z+N(B-R)\in H^2(\mathbb D^2)^2 .
\]
Fix a real even smooth cutoff \(\chi\) equal to 1 on \([-1,1]\)
and supported in \([-2,2]\). Let \(p,q,D,L\) be positive integers
with \(pL\ge8D\). There is \(J\in L^\infty(\mathbb T^2)\),
of norm at most \(C_\delta K\), satisfying
\[
       \widehat J(a,b)=(1-\chi(a/L))\widehat R(a,b)
                  \qquad(pa+qb\le D).                          \tag{SB1}
\]
The same holds for \(D=0\). The bound may depend on the one fixed
cutoff. In particular one can prescribe \(R\) itself on
\(a\le-2L,\ pa+qb\le D\) with zero first-positive coefficients in
that half-plane. At \(p>8D\), choose \(L=1\). The part with \(a=-1\) can also be
included by adding that single bounded angular coefficient of \(B\).
All these assertions concern extension. The original \(R\) need
not be known to be bounded.

## Proof

Pull back to \((s,v,t)\in\mathbb T^3\) by \(z=s t^p,\ w=v t^q\).
Use the same letters for the pullbacks. An analytic bidisk function
then has \(t\)-indices \(n\ge0\) and \(s\)-indices \(0\le a\le n/p\).
On almost every slice with \(s,v\) fixed, \(G\) is in \(H^2_t\),
by Parseval or approximation with analytic polynomials. By the disk
corona theorem choose a row \(A\) bounded by \(C_\delta\), analytic
in \(t\), with \(AN=1\). One can do this measurably. For each
\((s,v)\) there is a rational-coefficient polynomial row of norm
bounded by twice a disk constant with residual smaller than \(1/2\)
in sup norm, by dilating a bounded inverse and using continuity of
\(N\). Take the first one in a fixed enumeration that works and
divide it by its product with \(N\).

Write
\[
        R=U+V,\qquad U=AH_w,\quad V=-AG,\qquad
                   NV=C-G,\quad C=H_w-NU .
\]
Thus \(U,C\) are bounded by \(C_\delta K\), and \(V,C\) are
analytic in \(t\). No regularity of \(A\) in \(s,v\) is needed.

Use \(S_L\) for the cutoff \(\chi(a/L)\) in \(s\) and \(Q=I-S_L\).
Write \(T_D\) for the cutoff \(\chi(n/D)\) in \(t\). All the smooth
cutoffs have uniformly bounded circle kernel norms by summation by
parts. We first prove
\[
                      \|T_{2D} N QV\|_\infty\le C_\delta K       \tag{SB2}
\]
for \(D\ge1\). Indeed \(T_{2D}QNV=T_{2D}QC\), since \(G\) has
\(0\le a\le4D/p\le L/2\) on the retained \(t\)-frequencies.
In \(T_{2D}[N,Q]V\), analyticity in \(t\) of both factors lets us
use only the terms of \(N\) with \(n\le4D\), hence \(0\le a\le L/2\).
Consequently the commutator sees only \(s\)-indices \(k\) of \(V\)
with \(L/2\le|k|\le 5L/2\). Outside these limits the cutoff values
on input and output agree. Insert on \(V\) a smooth angular
multiplier equal to 1 on that annulus, supported in
\(L/4\le|k|\le 3L\). This piece is bounded by \(C_\delta K\).
Indeed \(V=R-U\), and the negative annulus of \(R\) is just a
smooth piece of \(B\), while the positive annulus vanishes.
After insertion, use the full \(N\) in the norm estimate. This
proves (SB2). The frequency computations are valid in \(L^2\)
by truncating the analytic factors for the finitely many \(t\)
coefficients in question.

Since \(N QV\) and \(A\) are analytic in \(t\),
\[
         T_D QV=T_D(A\,T_{2D}(N QV)).
\]
Hence \(Q U+T_D QV\) is bounded by \(C_\delta K\) and agrees with
\(QR\) through all \(t\)-indices \(\le D\), including all negative
ones. To descend to two variables average this bounded function at
\((s,v,t)=(z t^{-p}, w t^{-q}, t)\) in \(t\). This preserves the
prescribed coefficients and proves (SB1). For \(D=0\) one can
instead use \(U\) plus the \(t\)-constant of \(V=-AG\). That
constant is bounded by \(C_\delta|G(0,0)|\le 2C_\delta K\).
Apply \(Q\) and descend as before.

## A local row count

Consider any graded array as in [GS1](2026-12-26-geometric-staircases.md).
Write \(\mathcal K=\mathcal H^\perp\). Suppose every first-index
interval of \(4L\) consecutive integers has at most \(M\) distinct
rows. For finite Fourier sums \(h\in\mathcal H\), \(v\in\mathcal K\)
supported respectively in
\[
                  pa+qb\ge c,\qquad pa+qb\le c+D
\]
we have
\[
          |\langle R h,v\rangle|
               \le C_\delta K(1+\log(1+M))\|h\|_2\|v\|_2 .       \tag{SB3}
\]
In the pairing the high angular part is exactly accounted for by
\(J\) from (SB1). The remaining symbol is the negative-first part
of \(S_L B\). Split the first coordinate into blocks of length
\(2L\). Only output in the same or the immediately preceding
block is possible. The preceding block costs \(C K\) by direct
sums of compressions of \(S_L B\). Within a block only strictly
earlier groups of equal rows matter. In fact on one such group
every contributing negative-first term has nonnegative second
index, so preserves the row and pairs to zero with \(v\).
Use the binary splitting of (GS2) within each block. This proves
(SB3) also for noncommuting projections at incomparable positions.
Interchanging variables gives the corresponding estimate in the
second direction by writing \(R=B-P_{a\ge0}B\), or applying the
construction to the reversed fields with the two coordinates
interchanged and discarding analytic terms in the pairing.

In particular for a pair, the singular behavior of the projected
symbol cannot occur inside any one band of width \(D\) if the
number of row changes at length \(O(1+D/p)\) stays bounded.
The estimate allows all negative weighted differences at once.
There is as yet no estimate for summing the positive differences
over unrestricted scales. The use of \(AN=1\) here is scalar on
the exterior source and does not give the same proof for a
general exterior contraction with kernel.
