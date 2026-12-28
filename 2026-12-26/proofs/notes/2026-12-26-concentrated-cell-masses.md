# Concentrated masses at a scale determined by the parent row

26 December 2026. Approximation and endpoint tracks. This uses
[Determinant means](2026-12-26-determinant-means.md)
and [Homogeneous moment estimates](2026-12-26-homogeneous-moment-estimates.md).
The only corona input in Sections 1–4 is the one-variable theorem.

## 1. Statements

Let \(F\in A(\mathbb D^2)^{1\times m}\) with \(\delta\le|F|\le1\)
on the **whole closed bidisk**. Let \(\nu\) be a probability on the
torus, with arbitrary first marginal \(\sigma\) and conditional
laws \(\nu_\zeta\). Consider either of these definitions of \(p_i\):

* For arbitrary \(F\), use the atom masses of \(\nu_\zeta\),
  assuming purely atomic conditional laws.
* For a polynomial of degree at most \(D\) in \(w\), use the
  masses under \(\nu_\zeta\) of the \(D+1\) equal angular cells in
  \(w\), with any fixed endpoint convention. The conditional laws
  can now be arbitrary. There is no bound on the degree in \(z\).

Put \(Q(\zeta)=\sum_i p_i(\zeta)^{1/3}\). For fixed \(m,\delta,A_0\)
and every \(\epsilon>0\), one has
\[
  \boxed{\quad \int Q^3\,d\sigma\le A_0
       \quad\Longrightarrow\quad b_K(F,\nu)\le\epsilon
             \quad\text{for }K=K(m,\delta,A_0,\epsilon).\quad}   \tag{CM1}
\]
One may first **discard** a submeasure of total mass at most
\(\eta=\eta(m,\delta,A_0,\epsilon)>0\) from the conditional laws
in these definitions. The masses used are then subprobability
masses, without renormalizing. The approximation remains in the
original law. All choices of submeasures are measurable.
No upper bound on the number of atoms, or the number of occupied
cells, is used.

There is a second conclusion under the weaker mass hypothesis
\(\int(\sum_i p_i^{1/2})^2d\sigma\le A_0\) on a sequence of tests,
with discarded mass tending to zero. Then uniformly for bounded
scalars \(y\), \(\|y\|_{L^\infty(\nu)}\le1\),
\[
   \sup_{\|G\|_{L^2(\nu)}\le1,\ G\in A^m}
           \left|\int \bar y F G\,d\nu\right|\longrightarrow0
               \quad\Longrightarrow\quad \int\bar y\,d\nu\to0.   \tag{CM2}
\]
In particular (CM2) excludes the bounded dual profiles of
[Quadrant residuals, (QR3)](2026-12-26-quadrant-residuals.md)
under this mass condition. This conclusion alone does not give
the full (CM1) for that exponent.

For the semigroup law \(z=t^N,\ w=t^{N+1}\) with positive weight,
use the actual conditional atom masses at fixed \(z\), or group
them at the degree scale in \(w\). Restriction of the column to
this curve gives exactly the same quadratic norm and error and
the required semigroup spectrum. In particular the budget is
independent of \(N\). Equally weighted atoms spread over \(s\)
distinct cells give \(Q^3=s^2\). Thus concentration is allowed,
but the estimates do not include arbitrary distributions over
unboundedly many such cells.

## 2. Finite lists of bounded inverse columns

We give the contradiction proof along a sequence failing (CM1),
with discarded mass tending to zero and budgets tending to infinity.
Use \(y,h\) as in HM, Section 2, so \(\|y\|_2\le1,\ \|h\|_2=o(1)\)
and \(\Re\int\bar y\,d\nu\) is bounded below by a positive number.
For (CM2) take \(h\) to be the analytic projection of \(F^*y\)
and rotate the pair by a common constant. Then the same conditions
hold, with \(|y|\le1\). The argument with the singular marginal
in HM, Section 2, applies in both cases.

For a tolerance \(\xi>0\) tending to zero choose a finite list
of disk algebra columns \(R_i(w)\) bounded by a common disk constant
so for each \(|t|\le1\) some index \(i\) satisfies
\[
                 \|F(t,\cdot)R_i-1\|_\infty\le\xi .              \tag{CM3}
\]
Use compactness after choosing frozen disk inverses. The list size
is unrestricted. In the polynomial cell case the columns can
all be chosen analytic and uniformly bounded up to
\(|w|\le1+c_\delta/(D+1)\), with a positive \(c_\delta\), and
the same is true for \(F\), with changed norm bound. Indeed the
polynomial growth bound for the row outside the disk is \(|w|^D\),
by the reversed polynomial. Cauchy's estimate then gives derivative
bound \(C(D+1)\) on the disk of radius \(1+1/(D+1)\).
Choosing \(c_\delta\) sufficiently small preserves gap \(\delta/2\)
on the enlarged disk, and one uses the disk theorem there.
Bounded analytic disk solutions can be taken in the algebra by
individual dilation and correction.

Write \(p_\mathrm{bad}(\zeta)\) for the discarded mass and
\(Y_\zeta=\|y\|_\zeta,\ D_\zeta=\|h\|_\zeta\).
In the first case set \(T=1+Y_\zeta(1+Q^{3/2})\), in the second
set \(T=1+(\sum_i\sqrt{p_i})^2\). Both have bounded integral against
\(\sigma\), by Cauchy–Schwarz in the first case. Choose \(\xi\downarrow0\)
sufficiently slowly that \(\int (D_\zeta+Y_\zeta\sqrt{p_\mathrm{bad}})
\,d\sigma=o(\xi)\). With \(\rho\) as in HM use the outer function
of boundary modulus
\[
             |O|=1+\rho\left(T+
           (D_\zeta+Y_\zeta\sqrt{p_\mathrm{bad}})/\xi\right).
\]
It is zero-free with bounded \(H^1\) norm and \(|1/O|\le1\).
Let \(L(G)\) denote the analytic density obtained from
\(\rho C[(\bar y F-h^*)G]/O\). As in HM,
\[
 \|L(G)\|\le(1+\xi)\|G\|_\infty,\qquad
    \|L(J)\|\le\xi\|J\|_\infty\ (FJ=0),\qquad
             L(G)(t)=L_t(G(t,\cdot)).
\]
All these functions vanish at zero. Define the analytic vector and
symmetric matrix
\[
 v_i=L(R_i),\qquad H_{ij}=
        \tfrac12[L(R_i(FR_j))+L(R_j(FR_i))] .
\]
They have uniform entry bounds depending only on the disk constants.
Their difference from the unsymmetrized version is \(O(\xi)\)
since the difference of columns is killed by \(F\).

For (DM1) at an interior point choose the index \(s\) in (CM3) and
set \(g=v_s(t)\). By freezing, \(H_{is}=v_i+O(\xi)\) for every \(i\),
including \(i=s\). On the boundary put \(g=\rho C\bar y/O\).
Here \(v_s=g+O(\xi)\) by (CM3), and \(H_{is}=v_i+O(\xi)\) directly.
It follows that (DM1) holds with error \(C_k\xi\) in both places,
irrespective of matrix size.

## 3. Estimating the minors

On the boundary write \(u_i(w)=F(\zeta,w)R_i(w)\). Up to errors
\(O(\xi)\) entrywise we have
\[
             H_{ij}=\frac{\rho}{O}\int_{\rm kept}
                           \bar y\, u_i u_j\,d\nu_\zeta .         \tag{CM4}
\]
The integral means integration against the retained submeasure.
For each atom or cell \(l\) let
\[
        b_l=\frac{\rho}{|O|}\int_{\text{kept in }l}|y|\,d\nu_\zeta .
\]
Then \(\sum_l\sqrt{b_l}\le1\). Indeed for (CM1) write \(a_l\)
for the square root of the corresponding integral of \(|y|^2\)
without \(\rho/|O|\). By Hölder,
\[
   \sum_l\sqrt{b_l}\le
      (\rho/|O|)^{1/2}\sum_l p_l^{1/4} a_l^{1/2}
       \le(\rho/|O|)^{1/2} Q^{3/4}Y_\zeta^{1/2}.
\]
For (CM2) use \(b_l\le \rho p_l/|O|\).

In the atom case (CM4) is thus a sum of rank-one matrices
\(\sum_\ell r_\ell a_\ell b_\ell^{\mathsf T}\) with nonnegative
numbers \(r_\ell\), each vector entry of modulus at most one, and
\(\sum_\ell\sqrt{r_\ell}\le C_\delta\). Here the vectors
\(b_\ell\) are local notation distinct from the scalar masses.
For the cell case subdivide each cell into a fixed number, depending
only on \(c_\delta\), of arcs so small that for the midpoint \(\omega\)
on the circle and \(r=c_\delta/(2(D+1))\) we have
\(|w-\omega|\le r/2\). This subdivision costs a fixed factor in
the sum of square roots. On each subarc expand the first factor
\(u_i\) in \((w-\omega)/r\). The coefficients are bounded by a
common constant by Cauchy, and the integrated second factor in (CM4)
at order \(p\) has modulus at most \(C_\delta 2^{-p}\) times
the corresponding subarc mass with \(\rho |y|/|O|\).
This proves the same rank-one sum bound by the geometric series.
The vectors need not be symmetric in this decomposition.

Cauchy–Binet and the Hadamard determinant inequality give, for
every fixed \(k\ge1\),
\[
           D_k\le k^k e_k(r)+C_k'\xi .                           \tag{CM5}
\]
Indeed the two determinants in each term have absolute values at
most \(k^{k/2}\) each. Pass from finite partial sums by absolute
convergence. The \(r_\ell\)'s can be taken to be fixed constants
times the indicated masses and geometric factors. They are
measurable, using any measurable enumeration of the atoms or
decreasing rearrangement. For example an enumeration can be obtained
from the conditional distribution function using all rational
quantiles, suppressing duplicates and entries of mass zero.

## 4. The \(H^1\) mean estimate

We must estimate the mean of \(Og\), so we give the homogeneous
version of the argument of DM. Write \(B_k=k^k e_k(r)\),
\(B_0=1\). By Section 3 of DM there is \(A\) fixed with
\(B_k\le(A/k)^k\). For a fixed \(0<a<1\) choose \(N>A/a\).
Use (CM5) and the maximum principle to get
\(D_N\le a^N+C_N'\xi\) throughout the disk. With \(L,l_\Delta\)
and \(R_\Delta\) denoting the scalar quantities in DM, Section 2
(so \(L\) here denotes a maximum of minors), (DM5) becomes
\[
          |g-R_\Delta|\le3a\quad(l_\Delta\ge L/2)
\]
in the disk and on the circle for all sufficiently late tests.
Use a fixed \(P>0\), \(\beta=Pa\le1\), and any unit \(\lambda\).
On the disk take the maximum over the terms \(l_\Delta>L/2\) of
\[
                \Re(\lambda O R_\Delta)
                       +\frac{24a}{\beta}|O|\,l_\Delta^\beta .
                                                                    \tag{CM6}
\]
This is subharmonic. The terms are subharmonic on their open
sets and at a switch a maximizing minor dominates the switching
term strictly, since \(1-2^{-\beta}\ge\beta/2,\ L\ge1\)
and the two real parts differ by at most \(6a|O|\).
The value at zero is nonnegative by the empty minor. For fixed
\(a,N,P\) its absolute value is bounded by \(C(a,N,P)|O|\), with
the bound uniform once the tests are sufficiently late.
The radial upper limit is at most
\[
       \Re(\lambda O g)+3a|O|+(24/P)|O|L^{Pa}.
\]
Use the same finite-minor argument as for DM, at each fixed test.
Radial \(H^1\) uniform integrability permits passage to this upper
bound in the sub-mean inequality.

Pass to a subsequence so the distributions of the decreasing lists
\(r\) under the finite measures \(|O|dm_1\) converge weakly on the
compact space \({\cal R}\) of DM, Section 3. Denote the limit by
\(\omega\). This compactness uses \(\sum\sqrt{r_i}\le C_\delta\).
By (CM5), \(a\log L\le P_a(r)+o(1)\) with \(P_a\) as in DM for
each fixed \(a\). Thus
\[
   \limsup_{\rm tests}\int |O| L^{Pa}\,dm_1
                  \le\int_{\cal R} \exp(P P_a(r))\,d\omega(r).
\]
For fixed \(P\) this right side tends to \(\omega({\cal R})\)
as \(a\downarrow0\) by bounded convergence. First take the test
limit, then let \(a\downarrow0\) with \(P\) fixed, and finally
let \(P\to\infty\). Using \(\lambda=-1\) gives
\(\limsup\Re\int\rho C\bar y\,dm_1\le0\). The singular part
contributes \(o(1)\), giving a contradiction. This proves both
(CM1) and (CM2), including their assertions about discarded mass.

## 5. An additional diffuse part

Both conclusions persist when a further submeasure \(\lambda\le\nu\)
is removed before forming the sums, provided there exist algebra
columns \(G\) at each prescribed tolerance \(r>0\) with
\[
     \|G\|_\infty\le C_r,\qquad
     \|1-FG\|_\infty\le C,\qquad
     \|1-FG\|_{L^2(\lambda)}\le r .                              \tag{CM7}
\]
The residual bound \(C\) is common to all tolerances and tests.
Use the original marginal \(\sigma\) and the retained conditional
subprobabilities throughout. For instance (CM7) holds if the
densities of \(\lambda\) relative to product Haar are uniformly
integrable, by [Moving fibers, (22)](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex)
and the bounded residual there.

In a putative failing sequence take \(r\to0\) slowly enough that
\(\|h\|_2 C_r\to0\), and put \(B=1-FG\). Replace \(\bar y,h^*\)
by \(B\bar y,Bh^*\). The mean changes by \(o(1)\) by the defining
annihilation and the bound on \(G\), and annihilation itself is
preserved. The uniform \(L^2\) bounds, or the \(L^\infty\) bound in
(CM2), change by a fixed factor only. For a discarded conditional
law \(\lambda_\zeta\) add \(\int |B y|\,d\lambda_\zeta\)
to the numerator of the error term divided by \(\xi\) in the
outer modulus. Its integral is \(o(1)\) by Cauchy–Schwarz and
(CM7); here \(\lambda=\int\lambda_\zeta\,d\sigma\). With
\(\xi\) taken slowly enough, all estimates are unchanged up to
fixed constants. This gives the claimed extension. It does not
assert (CM7) for the class in (CM1).
