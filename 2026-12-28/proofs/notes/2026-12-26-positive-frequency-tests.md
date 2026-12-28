# Positive index tests for nearly agreeing inverses

26 December 2026. Approximation and endpoint tracks. Use [Small angles](2026-12-26-small-angle-moments.md). This note treats pairs \(F=(f,g)\) with the fixed full bidisk gap \(\delta\le|F|\le1\) on the closed bidisk. Use bilinear duality (no conjugation) against product Haar \(\omega\), suppressed in the integrals. Write \(Z,W\) for the \(L^\infty\) spaces analytic in \(z,w\), respectively. Write \(Z_1^+,W_1^+\) for the \(L^1\) spaces with **strictly** positive indices in the named variable and unrestricted indices in the other. They are the preannihilators of \(Z,W\).

## 1. A scalar distance and its dual

Fix one pair of bounded columns \(V\in Z^2,U\in W^2\), \(FV=FU=1\), of norms at most a disk constant \(C_\delta\), and write
\[
         J=(-g,f)^{\mathsf T},\qquad
         V-U=J B,\qquad B=\det(U,V).                            \tag{PF1}
\]
Thus \(\|B\|_\infty\le C_\delta^2\). The field \(B\) has no negative-negative coefficients. Indeed any individual algebra inverse \(G\) gives \(B=\det(G,V)-\det(G,U)\). This is the pair formula in [073, §§1–2](../../output/pdf/bidisk-corona-2026-12-24/notes/073-a-cauchy-integral-test-for-bidisk-corona-rows.tex). Changing either one-sided inverse within a fixed budget changes \(B\) by a bounded sum in \(Z+W\), since the change is \(J\) times its determinant against the old column.

Define a number \(d\) by
\[
 d=\lim_{K\to\infty}\sup_F
       \inf_{\|b\|_\infty,\|c\|_\infty\le K,\ b\in Z,\ c\in W}
                              \|B-b-c\|_\infty .                \tag{PF2}
\]
The choice of the bounded one-sided inverses makes no difference. The equality \(d=0\) is equivalent to (SA6) for pairs, since replacing \(V,U\) by \(V-J b,U+J c\) gives the difference \(J(B-b-c)\). Conversely every changed pair of inverses arises this way with coefficient bounds controlled by the old and new budgets. Use \(|J|\in[\delta,1]\).

For every fixed \(K,F\) the inner infimum equals
\[
 \sup_{\|\xi\|_1\le1}\left\{\left|\int B\xi\right|
         -K\,{\rm dist}_1(\xi,Z_1^+)-K\,{\rm dist}_1(\xi,W_1^+)\right\}.
                                                                    \tag{PF3}
\]
The balls of one-sided functions are weak-star compact. Separate their sum plus a ball of radius strictly below the distance from \(B\), using an \(L^1\) functional. The support function of either ball is the indicated quotient norm times \(K\). This proves (PF3), with the opposite inequality by direct pairing.

Consequently \(d\) is the limit as \(\epsilon\downarrow0\) of the supremum of \(|\int B\sigma|\) over all rows and
\[
 \sigma\in Z_1^+,\quad \|\sigma\|_1=1,\quad
 \widetilde\sigma\in W_1^+,\quad \|\sigma-\widetilde\sigma\|_1\le\epsilon.
                                                                    \tag{PF4}
\]
For the upper bound use (PF3) at any fixed \(K\) and then let \(K\to\infty\). For the lower bound when \(d>0\), choose nearly norming \(\xi\) of norm one at increasing budgets. The distances are \(O_\delta(1/K)\) by the fixed bound on \(B\). Choose near minimizers in both spaces, divide by the norm of the first, and use the bound on \(B\) once more. This also shows for arbitrary sequences with bounded first norm and distances to both spaces tending to zero that
\[
             \left|\int B\tau\right|\le d\|\tau\|_1+o(1).        \tag{PF5}
\]
The error in (PF5) is uniform for any fixed common bound and upper bound on those distances tending to zero. It can equivalently be proved directly by (PF2).

## 2. Saturation and the original gap

Suppose \(d>0\) and take any sequence as in (PF4) with \(\epsilon\to0\) and \(\int B\sigma\to d\), choosing phases. By (PF2), subtract from \(B\) a sum of one-sided terms of sufficiently slowly increasing norms to leave \(B'\) with \(\|B'\|_\infty\le d+o(1)\) and \(\int B'\sigma\to d\). For instance choose budgets tending to infinity with \(K\epsilon\to0\). Then
\[
                   \|B'\sigma-d|\sigma|\|_1\to0 .               \tag{PF6}
\]
Indeed integrate the squared deviation of \(B'\sigma/|\sigma|\) from \(d\) against \(|\sigma|\). In particular
\[
 \sup_{\|G\|_\infty\le1,\ G\in\mathcal A^2}
               \left|\int (FG)|\sigma|\right|\longrightarrow0. \tag{PF7}
\]
To see this use that \(B' F_i\) is a sum of a \(Z\) and a \(W\) function of norms \(O(C_\delta+K)\), by (PF1), and pair with \(G_i\sigma\). This conclusion concerns analytic columns in the supremum ball. It does **not** assert that \(\|M_F^*1\|\) tends to zero in the Hardy space of the weight \(|\sigma|\).

We will also use a high-index version with the original bounded \(B\). If \(\tau\in z^k Z_1^+\) has distance at most \(b\) from \(W_1^+\), then
\[
 \left|\int B(1-h)\tau\right|\le C_\delta b\,\|G\|_\infty,\qquad
        1-h=z^{-k}F G,\quad G\in\mathcal A^2.                  \tag{PF8}
\]
Indeed \(z^{-k}\tau\) still belongs to \(Z_1^+\) and has the same distance from \(W_1^+\). Apply (PF1) as above. A similar bound holds with variables reversed.

## 3. Generic Fourier support is insufficient

For \(L\ge2\), put \(x=z\bar w\) and
\[
       D_L=\sum_{k=1}^L \frac{x^{-k}-x^k}{k}.
\]
These polynomials are uniformly bounded by the elementary sine sum estimate and have no negative-negative terms. Write \(K_L(x)=\sum_{|k|\le L}(1-|k|/(L+1))x^k\) for the Fejér kernel. Put
\[
       u=\sum_{k=1}^L(1-k/(L+1))x^k,\qquad
       v=-\bar u.
\]
Then \(u\in Z_1^+,\ v\in W_1^+,\ \|u-v\|_1=\|K_L-1\|_1\le2\).
Also \(\|u\|_1\le C\log(1+L)\) by writing it as a mean of geometric sums. The integral \(\int D_L u=\sum_{k=1}^L(1-k/(L+1))/k\) grows like \(\log L\), hence the norm of \(u\) has the same lower order. Normalizing by \(\|u\|_1\) gives a positive obstruction (PF4) for this generic family. These are **not** determinants claimed to arise from a gapped row. In fact the corresponding negative part is ruled out for such pairs by [036, (22)](../../output/pdf/bidisk-corona-2026-12-24/notes/036-fourier-subspaces.tex).

The distinction from the full splitting problem persists at every fixed row. For a fixed \(F\), its \(B\) itself splits with some finite budget. The obstruction in (PF2) takes the supremum over parent rows before passing to the limit.
