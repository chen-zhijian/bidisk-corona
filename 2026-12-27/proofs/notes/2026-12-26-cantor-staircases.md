# Clusters and a limitation of the staircase estimate

26 December 2026, endpoint track. The support estimate in
[GS2](2026-12-26-geometric-staircases.md) extends to fixed numbers
of nested decompositions. Allowing even uniformly porous sets of
jumps in both coordinates, without a bound on the nesting, gives a
sharp logarithmic obstruction to the support estimate. It does not
give an obstruction to division.

## A recursive upper bound

Use the array notation of (GS1). Start with an interval of integers,
possibly the entire line. In the interval choose a cut and intersect
with the dyadic intervals on either side from (GS1). Each nonempty
intersection can itself be processed with a new cut. Suppose that
after at most \(d\) such operations on any branch every remaining
interval has at most \(M\) distinct rows. Then the bound for division
in (GS1) is
\[
                   C_{m,\delta}(1+d+\log(1+M)).                 \tag{CS1}
\]
For \(d=0\) and an unbounded first row group one may first intersect
the construction with a finite interval to estimate the matrix, or
use the argument below with one additional cut to make the groups
finite. Split each terminal interval into groups as in (GS2).
For the operator \(\sum_{I<J}P_I B P_J\) on these groups, separate
each pair at the first branching where it splits. Within one parent
the contribution is the compression to the parent of (GS2) for
the dyadic intervals themselves, with \(M=1\). At one depth this is
a direct sum both on input and on output. The terminal binary
splittings cost at most \(\lceil\log_2 M\rceil\|B\|_\infty\)
by the same direct sum argument. Infinite families are handled by
testing finite Fourier sums. Now use Section 3 of the proof of (GS1).

## A lower bound for support alone

Fix an integer \(L\ge4\), let \(d\ge1\), \(P=L^{d+1}\), and put
\[
 \Lambda=\left\{\sum_{j=1}^d\epsilon_j L^j:
                   \epsilon_j\in\{0,1\}\right\},\quad
 \mathcal H=\sum_{a\in\Lambda} z^a w^{P-a} H^2(\mathbb D^2).
\]
All first-coordinate changes are in \(\Lambda\), all second-coordinate
changes in \(P-\Lambda\). After division by \(P\) they are in the
fixed base-\(L\) Cantor set with digits 0 and 1 and its reflection.
For example, in any interval of length \(s\le1\) choose a full
base-\(L\) cell of length \(h\) with \(s/(2L)<h\le s/2\).
Its last child, with endpoints removed, misses the set. Thus the
porosity can be taken independent of \(d\).

Let \(P_{\mathcal K}\) be the projection onto the orthogonal complement
in the two-sided Fourier space. For \(T_B\) in (GS2) take consecutive
groups of equal rows or any refinement of them. There are scalar
trigonometric polynomials \(B\) with no negative-negative terms and
\(\|B\|_\infty\le1\) for which
\[
                 \|P_{\mathcal K} T_B|_{\mathcal H}\|
                       \ \ge\ c\,d=c\log_2|\Lambda|.             \tag{CS2}
\]
In fact put \(t=w/z\) and take unit vectors
\[
       h=2^{-d/2}\sum_{a\in\Lambda}z^a w^{P-a},\qquad v=t h.
\]
The vector \(v\) is in \(\mathcal K\) since its first exponents are
one below multiples of \(L\) on the line of total degree \(P\).
For \(B=f(t)\), each input index \(a\) begins a new row. An output
index \(a'-1\) is in a strictly earlier group exactly when \(a'\le a\).
Consequently
\[
 \langle T_B h,v\rangle
    =\int f(t)\bar t\,P_{\le0}W(t)\,dm(t),\qquad
       W(t)=|h|^2=\prod_{j=1}^d(1+\cos L^j\theta),\quad t=e^{i\theta}.
\]
The supremum over the stated polynomials is \(\|P_{\le0}W\|_1\)
by Fejér means of the maximizing phase. The phase is continuous
since \(\Re P_{\le0}W=(1+W)/2\).

Here \(\int W=1\), \(\int W\cos L^j\theta=1/2\), by uniqueness of
signed digits with entries in \(\{-1,0,1\}\) for \(L\ge4\). Also
\(V=\prod(1+\tfrac14\cos L^j\theta)\) has integral one. Jensen's
inequality and \(\log(1+s)\ge s-s^2\) for \(|s|\le1/4\) give
\[
                  \int W\log W\ge\int W\log V\ge d/16.
\]
Write \(H=W+i\widetilde W\) for the analytic polynomial with
\(H(0)=1\). Apply the mean value property to
\((H+\epsilon)\log(H+\epsilon)\), take real parts and pass to
\(\epsilon\downarrow0\) by continuity at zero. Since
\(|\arg(H+\epsilon)|\le\pi/2\), this gives
\[
       \int W\log W\le\int W\log|H|
            \le(\pi/2)\|\widetilde W\|_1
            \le\pi\|P_{\le0}W\|_1 .
\]
This proves (CS2).

For the actual fields of a two-entry row, [036, (22)](../../output/pdf/bidisk-corona-2026-12-24/notes/036-fourier-subspaces.tex)
prevents (CS2) on this pair of test vectors. Indeed their total
degrees agree, so only the diagonal mean of the negative-first part
can contribute by [036, (20)]. The distinction between a bounded
mixed Fourier symbol and one satisfying the equations of the
corona row is essential.
