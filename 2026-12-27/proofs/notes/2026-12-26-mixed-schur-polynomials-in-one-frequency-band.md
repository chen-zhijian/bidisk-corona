# Mixed Schur polynomials in one frequency band

26 December 2026. Approximation. New unrestricted-height
subclass for (3). This is an unconditional working proof,
using earlier lemmas in the project. It does not handle
arbitrarily large ratios of last to first frequency.

## 1. The result

Write \(A=A(\mathbb D^2)\), \(m_2\) for normalized product
Haar measure and \(dm(z)\) for circle Haar. Fix
\(A_0\ge1\), a gap \(\delta>0\), length \(m\) and
\(\epsilon>0\). Let \(1\le s\le D\le A_0s\) and
\[
 \Theta(z,\bar w)=\sum_{j=s}^D a_j(z)\bar w^j,\qquad
       a_j\in A(\mathbb D),\quad \|\Theta\|_\infty<1,\qquad
 p=\Re\frac{1+\Theta}{1-\Theta}.
\]
Use \(F\in A^{1\times m}\) with \(\delta\le|F|\le1\)
on the whole closed bidisk. There is a single \(K\) depending
only on the four fixed parameters such that
\[
  \exists G\in A^m:\quad
   \|G\|_{L^2((1+p)m_2)}\le K,\qquad
   \|1-FG\|_{L^2((1+p)m_2)}\le\epsilon.                         \tag{MB1}
\]
In particular \(p\,dm_2\in\mathcal P_z\), by expansion of
the geometric series, and its peaks have no height restriction.
The number of moving poles and the absolute degrees can
grow. No divisibility of the exponents by a common integer
greater than one, or analytic labeling of roots, is used.
This is simultaneous approximation in the moment law and
Haar. The sign of \(\bar w\) in this assertion is essential
to the proof.

## 2. Two earlier approximation inputs

We give the exact forms used here.

(i) For any \(\xi>0\) one can find \(U\in A^m\) with
\[
     H=1-FU,\quad \|H\|_\infty\le C_0,\quad
     \|H\|_{L^2(m_2)}\le\xi,\quad \|U\|_\infty\le C_\xi .       \tag{MB2}
\]
Here \(C_0\) depends only on the length and gap. This is
[Scaled tuple approximation](2026-12-26-scaled-tuple-approximation.md)
(ST1) at target 1, or the end of Appendix A of
[Moving fibers](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex).
For an \(H^\infty\) column use radial approximation with a
little slack and the uniform continuity of each \(F\).
The radial difference between the two residuals costs at
most the row modulus of continuity times \(C_\xi\).

(ii) Let \(\sigma\) be a probability on
\(\mathbb T\times\overline{\mathbb D}\) with at most \(d\)
conditional points in the second variable. For every
\(\tau>0\) there is \(V\in A^m\) with
\[
      \|V\|_\infty\le C(d,\tau,m,\delta),\qquad
             \|1-FV\|_{L^2(\sigma)}\le\tau.                    \tag{MB3}
\]
Here is the justification for allowing points in the open
second disk. Use the arbitrary-first-marginal version of
(FV1) from
[Homogeneous moment estimates](2026-12-26-homogeneous-moment-estimates.md),
Sections 2–3, with the finite matrix argument in
[Finitely many conditional values](2026-12-26-finitely-many-conditional-values.md).
In that proof the conditional measures can be on the closed
second disk throughout. Conditional pairing is bounded by
Cauchy–Schwarz, and each disk algebra function in the pairing
has norm there at most its boundary norm. The measures
annihilating the first-variable algebra and the outer
normalization (HM3) involve the boundary of the **first**
disk only. The freezing formula (FV3) uses uniform polynomial
approximation on the closed second disk. The determinant
error at the boundary uses only the covering error of the
row values and the bound on the testing functions.
The interior seminorm quotient and the disk inverses use
the gap on the whole parent, which is retained here.
The compact matrix and maximum arguments therefore do not
change. This yields the small-covering-error statement for
measures on the indicated larger compact space. To get (MB3)
apply [Bounded extension on patches](2026-12-26-bounded-extension-on-patches.md),
Section 1, mixing \(\sigma\) with a small fixed fraction
of an arbitrary boundary law. The original covering error
is zero and the error after mixing is at most twice the
new fraction. The separation gives the ambient supremum
bound exactly as there.

## 3. Approximation at a thin family of interior points

Here \(D\) can be arbitrary and the lists can be merely
measurable. For almost every \(z\in\mathbb T\) suppose there
are at most \(d\) points \(b\) in each of the \(D\) equal
angular cells, all with \(e^{-2c/D}\le|b|\le1\). Set
\[
    \|h\|_{\mathcal B}^2=
                  \int \frac1D\sum_{b}|h(z,b)|^2\,dm(z) .
\]
Given \(\eta>0\) and any prescribed \(c_{\max}>0\), choose
\(0<c\le c_{\max}\) depending only on
\(\eta,d,m,\delta,c_{\max}\). For every such list and every
\(\xi>0\) there is \(G_0\in A^m\) with
\[
 \|G_0\|_\infty\le C_{\eta,\xi},\qquad
      \|1-FG_0\|_{2}\le C_\eta \xi,\qquad
      \|1-FG_0\|_{\mathcal B}\le\eta+C_\eta\xi .                \tag{MB4}
\]
The unmarked 2-norm uses product Haar. The constants in
the last two inequalities are independent of \(\xi,D\)
and of the particular points.

For the proof choose \(U,H\) by (MB2). For each angular
cell \(I_j\) use the sample measure on it and its two
neighbors, normalized when nonzero. It has at most \(3d\)
conditional points. Use (MB3) at tolerance \(\tau\)
to get \(V_j\) with common supremum bound \(B_\tau\),
using zero columns for empty patches. With a positive
normalized Fejér kernel \(\Phi_L\) of degree at most \(L\)
let \(\psi_j={\bf1}_{I_j}*\Phi_L\), viewed as Laurent
polynomials, and put
\[
                         Q=\sum_j\psi_j V_j .
\]
On the outer circle these masks sum to one and are
nonnegative. At \(\omega=b/|b|\), the sum over patches
missing \(\omega\) is at most \(C D/L\) by the Fejér tail
outside angular distance \(2\pi/D\), and is zero if the
enlarged arcs cover the entire circle individually.
Using the weights \(\psi_j(\omega)\) with the actual interior
values \(V_j(z,b)\), convexity bounds the squared sample
error by
\[
                   3d\tau^2+ C d(1+B_\tau)^2 D/L .
\]
Indeed the total measure of samples counted in all enlarged
patches is at most \(3d\). The change to \(\psi_j(b)\)
costs at most \(B_\tau\sqrt d(e^{2c L/D}-1)\) in sample norm.
To prove the last bound, apply the circle Bernstein inequality
repeatedly to \(\sum\gamma_j\psi_j\) with \(|\gamma_j|\le1\),
which has supremum at most one. Expand at the real angle
of \(\omega\) by its entire Taylor series in the angle.
The imaginary increment is at most \(2c/D\). Taking the
supremum over the phases gives the sum of the absolute
mask differences. Choose \(\tau\) small, then
\(L=\lceil C_\tau D\rceil\) large enough, then \(c\)
sufficiently small so that
\[
        \|1-FQ\|_{\mathcal B}\le\eta/(1+C_0),\qquad
                       \|Q\|_{\infty,\mathbb T^2}\le B_\tau.
\]
All these choices precede that of the Haar tolerance \(\xi\).

As in [Local counts](2026-12-26-approximation-from-local-cluster-counts.md),
use a smooth two-sided Fourier cutoff \(T_L\) in the second
variable equal to one for frequencies in \([-L,L]\) and
zero outside \([-2L,2L]\), with a uniform kernel first norm.
For instance use a difference of two Fejér means giving
the de la Vallée Poussin multiplier. Set
\[
          J=T_L(HQ),\qquad G_0=U+HQ-J .
\]
All negative powers cancel. The result is in \(A^m\),
by multiplying first by \(w^L\) and subtracting the low
terms before division by \(w^L\). Its supremum has the
claimed bound. Also
\[
  1-FG_0=H(1-FQ)+FJ,\qquad \|J\|_2\le C B_\tau\xi .
\]
On the sample set \(\|J\|_{\mathcal B}\le C_\eta\xi\).
Indeed \(w^{2L}J\) is polynomial of degree at most \(4L\)
in \(w\) and the factor removed costs at most \(e^{4cL/D}\)
at the samples. For each \(z\), the mean of the squared cell
suprema of this polynomial in the thin annulus is at most
\(C_\eta\) times its squared circle norm. Use disks of
radius \(1/(10D)\) at maximizing points and bounded overlap,
with the polynomial growth bound in the surrounding annulus
as in the proof of (PF8). We may take \(c_{\max}\le1/10\)
by reduction before the construction. This proves (MB4).

## 4. Removing the polynomial remainder

Apply [Positive factor and moving remainder](2026-12-26-a-positive-factor-and-a-moving-polynomial-remainder.md),
(PF3)–(PF8), on each fiber to \(P=w^D(1-\Theta)\).
These estimates supply \(d=d(A_0)\), \(c_{\max}=c_0(A_0)\)
and the constants in (PF8). The roots in its thin annulus
give the lists of Section 3. Measurability follows from
continuity of the root multiset of a monic polynomial, then
measurable ordering, for example lexicographic sorting of
the real and imaginary parts. No such ordering is used in
a holomorphic expression.

Put \(h=1-FG_0,\ R=R_P h\), varying on these fibers.
By (MB4), (PF6) and (PF8),
\[
       \|R\|_{1+p}\le C(A_0)\eta+C(c,\eta,A_0)\xi .             \tag{MB5}
\]
In particular the first coefficient is fixed before \(\eta\)
or \(c\). First choose \(\eta\) small, then use Section 3
to fix \(c\), and finally choose \(\xi\) small. This yields
\(\|R\|_{1+p}<\epsilon/2\) without an implicit inequality
involving any unknown growth of the approximation budgets.

Both \(R\) and \(g=(h-R)/P\) are in the bidisk algebra.
For polynomial \(h\) in \(w\) this follows by monic division,
since the \(a_j(z)\) are analytic. For a general \(h\in A\)
use uniform approximation. At fixed data (PF5) is continuous
in the uniform norm since the projections are finite and
\(1-\Theta\) is bounded away from zero, and division by \(P\)
on the boundary also preserves this convergence.
With the product solution on cycles \(\mathcal T\) of (U9),
use
\[
                      G=G_0+P\,\mathcal T g .
\]
Here \(g\) is a scalar target. Then \(1-FG=R\) and (PF3)
gives
\[
 \|P\mathcal T g\|_{1+p}=\|\mathcal T g\|_W
     \le C_{m,\delta} A_0\|g\|_W
     = C_{m,\delta} A_0\|h-R\|_{1+p}.
\]
The right side is bounded using \(\|G_0\|_\infty\), (MB5)
and total mass two. At fixed data \(1+p\) is bounded so
the product Hardy column can be approximated in this
weighted norm by polynomial columns. Use the error slack
and increase the budget by one. This proves (MB1).

## 5. What is and is not uniform

The same proof covers \(a_j\in H^\infty(\mathbb D)\) with
a common strict bound on \(\Theta\) for each instance.
Indeed the monic division then yields \(H^\infty\) remainders
and quotients and the same Hardy approximation at the end.
The strict bound may depend on the instance. We have not
passed to a singular law by taking weak limits of these
solutions.

The new estimate includes arbitrary exponents between \(s\)
and \(D\) with \(D/s\le A_0\). For example use three
coefficients at \(s,s+1,2s\) with a common analytic factor
in \(z\), and positive scalar coefficients summing to a
number tending to one. The first conditional moments vanish
to order \(s-1\) and the peak at aligned phases can be
arbitrarily high. A representation using \(w^s\) alone is
not required. The proof does not bound \(A_0\to\infty\),
and an arbitrary law of (3) need not admit such a Schur
representation. It does not imply \(B_z=0\) or strictness
under failure.
