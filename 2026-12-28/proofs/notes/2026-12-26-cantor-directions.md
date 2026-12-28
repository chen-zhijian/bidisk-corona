# A family of direction measures with arbitrarily many populated scales

26 December 2026. Application of (M5)–(M8) in
2026-12-26-martingale-inverses.md. All constants below are
independent of the depth of the tree.

## 1. The example

Set \(P(x)=8x^2-7\). Its two inverse branches on \([-1,1]\)
are
\[
        f_\pm(x)=\pm\sqrt{(7+x)/8}.
\]
They have disjoint images in \([-1,-\sqrt{3}/2]\) and
\([\sqrt{3}/2,1]\) and Lipschitz constant at most \(1/12\),
since \(|P'|\ge8\sqrt{3}>12\) on these intervals. Label a finite
binary word \(\sigma\) of length \(d\) by
\[
 x_\sigma=f_{\sigma_1}\circ\cdots\circ f_{\sigma_d}(0),
 \qquad u_\sigma=\exp(i\arcsin(x_\sigma/8)).
\]
The angular coordinate map is injective with Lipschitz constant at
most one. At depth \(d\) use the uniform probability \(\nu_d\)
on these \(2^d\) points. The first \(j\) signs give the partition
at level \(j\), and \(a_{j-1}\le2\cdot12^{-(j-1)}\).
One may choose any point in each depth-\(d\) interval instead,
keeping these estimates. We use the displayed choice for definiteness.

For every prescribed \(0<\tau<1\) and every \(j\le d\), analytic
polynomials in \(u\) approximate the \(j\)-th cell indicators to
uniform error \(\tau 2^{-2j}\) on the whole support. Their
degrees can be bounded by
\[
                     L_j\le C_\tau (1+j)2^j .                   \tag{C9}
\]
Indeed the sign at time \(s+1\) is the sign of \(P^{\circ s}(x)\)
on the set in question. On \(\sqrt3/2\le |y|\le1\), approximate
\(\operatorname{sgn}(y)\) by
\[
            y\sum_{k=0}^n 4^{-k}{2k\choose k}(1-y^2)^k.
\]
The error is at most \(2\cdot4^{-n-1}\), by the binomial series.
The approximation has modulus at most one on the entire real
interval \([-1,1]\) by positivity and comparison with the infinite
series away from zero. Use \((1\pm\operatorname{sgn})/2\)
with this approximation at the iterates \(s=0,\ldots,j-1\),
and multiply the resulting \(j\) factors. On the support the error
is at most \(j4^{-n-1}\). Take \(n\le C_\tau(1+j)\) large enough
to make this \(\le\tau 2^{-2j-1}\).

The product is a polynomial \(Q(x)\) of degree at most
\(l=(2n+1)(2^j-1)\). To substitute
\(x=4(u-u^{-1})/i\) and keep nonnegative powers, first consider the
resulting holomorphic function on \(|u-1|\le1/2\).
Its supremum there is at most \(\exp(C l)\), with a common \(C\).
For instance the coefficient absolute sum of \(P^{\circ s}\) is
at most \(\exp(C_0 2^s)\) by the recurrence
\(b_{s+1}\le8 b_s^2+7\). On the indicated disk the substituted
\(x\) has bounded modulus. The sign approximation has coefficient
absolute sum at most \(2^{n+1}\), giving the claimed bound on
multiplying the factors. The chosen directions satisfy
\(|u-1|<1/4\). Taylor truncation about 1 to degree
\(C'(l+j+\log(2/\tau))\) therefore costs at most
\(\tau 2^{-2j-1}\), by the geometric tail estimate on the two disks.
This proves (C9).

Each cell has mass \(2^{-j}\). For scalar labels,
\(\sum |c_I|\le2^j(\sum2^{-j}|c_I|^2)^{1/2}\).
The uniform polynomial approximation proves (M5), and (C9)
and the diameter bound prove (M6). The degree and supremum bounds
on the polynomials on the full circle are finite for each fixed
\(j,\tau\), though the latter need not be uniform in \(j\).
The same is true of the first derivative bounds for each fixed
\(j,\tau\). Both follow from this construction with no dependence
on \(d\).

Thus (M7) holds at one common budget per accuracy for all these
measures on moving directions \(w=\varphi(z)u_\sigma\) with
arbitrary inner \(\varphi\), and for all admissible parent rows.
For any fixed number of clusters, the points at sufficiently
large depth cannot be covered by that many arcs of comparable
width to \(1/2^d\). Indeed choose a fixed initial level with more
subintervals than the number of clusters. These intervals have
positive pairwise separation, and every interval continues to
carry points at every later depth. This goes beyond the geometry
of (H1) in the clustered directions note.

## 2. Infinite depths

The same conclusion holds for the image of the fair Bernoulli
probability on infinite sign sequences by the limit of these nested
intervals. For completeness, choose \(Y(z,u)\) jointly measurable
and bounded as in (M2). This is possible for each individual row
by covering the direction circle with finitely many neighborhoods
of frozen directions, on which division of a frozen disk inverse
by its pairing with \(A(z,u)\) costs at most a factor two.
Use a disjoint measurable refinement. Uniform continuity of
\(F\) on the closed bidisk gives this cover, with no size bound
needed. Use the conditional expectations through level \(j\).
They converge in \(L^2(dm\,d\nu)\) to \(Y\) since the partitions
generate the Borel sets of the support. This follows also from
density of functions continuous in the direction and the uniform
shrinking of cells. The wedge martingale converges in that norm
by the squared sum bound, and the bounded \(Y_j\) give convergence
of \((2-A Y_j)Y_j\) to \(Y\). Thus (M3) holds in \(L^2\).
All the errors used in (M8) are absolutely summable with the same
bound, so passage from partial sums in that estimate is valid.
The slot description of \(\mathcal H\) is unchanged since every
fixed polynomial degree still spans a closed finite-dimensional
angular space. This proves the infinite version of (M7).

This is a singular direction measure. A comparison with genuinely
positive trigonometric polynomial densities and (3) requires further
control, since a bound for a singular trace alone gives no uniform
bound for small rotations of that trace.
