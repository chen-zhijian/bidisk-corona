# Recursive inner tests and an exactness obstruction

26 December 2026. Both tracks. Keep the original bidisk
algebra row \(F\) with \(\delta\le |F|\le1\) throughout.
Write \(p\) for a nonconstant inner function in the algebra.
Use (MDA1)–(MDA7) of
[Moving monomial actions](2026-12-26-moving-monomial-actions-and-delayed-slices.md)
and (UL1)–(UL5) of
[Uniform levels](2026-12-26-uniform-division-on-moving-levels.md).
Choose \(\beta_c(t)=(t-c)/(1-\bar c t)\) here.

## 1. An equivalence for a whole family

For a family of pairs \((F,p)\), (MDA1) holds if and only if
both of the following hold.

* Every character annihilating the parent in \(\ell^\infty(A)\)
  gives modulus zero or one on every moving power \(p^n\), for
  every sequence of pairs, as in (UL2).
* Every moving power has normal adjoint action on the limiting
  singular space for arbitrary regular laws, with all free
  ultrafilters. A regular law has density bounded above and below
  by strictly positive constants which may depend on the law.

In particular when the second test is known independently,
the only obstruction to (MDA1) is the first one. Equivalently
one may replace normality of the powers in this two-part test by
centrality of **all** moving disk contractions of \(p\).     (RIT1)

For the forward implication take a character value \(c\)
strictly inside the disk, use (MDA2) at this fixed \(c\) along
the sequence, and conclude \(|c|\le\varepsilon\) for every
\(\varepsilon>0\). Normality and centrality follow from
Section 2 of Moving monomial actions. In the converse direction
consider the algebra of adjoint actions restricted to the
limiting singular space. It is a unital conjugate-linear
contractive representation if the space is nonzero. The parent
entries act by zero. Any scalar outside the conjugate of the
character values makes the corresponding resolvent invertible
modulo the parent ideal, by the maximal ideal test. Consequently
normality gives, on this space,
\[
       \pi(p^n)^*\pi(p^n)
        =\pi(p^{2n})^*\pi(p^{2n}) .                             \tag{RIT2}
\]
Choosing moving \(n\) along a violating sequence shows that
(MDA1) holds for regular laws.

For clarity, regular laws suffice here even though the **target**
\(p^k\) varies. Obtain (MDA4) for regular laws and the integrated
solution bound for each, as in Moving monomial actions. Freeze
the data including \(p,k,c,K_t,t\). For any law \(\mu\) convolve
with a probability density supported in a small neighborhood of
the identity and add a small proportion of Haar. Approximate
the resulting solution by algebra functions, keeping the
equation exact by correcting the last component. At some
rotation in that neighborhood the rotated solution has cost
at most \(1+o(1)\) in the original law. Rotating the data back
changes the equation by \(o(1)\) in that law's square norm
by uniform continuity and the integrated bounds. Absorb this
change in the last component. Taking the infimum proves the
same integrated bound for every law. Separation gives (MDA2)
with uniform constants and hence (MDA1) on all laws. The
smoothing scale need not be uniform.

## 2. Iteration

Start with families satisfying (MDA1). The following operations
preserve (MDA1), with arbitrary positive powers at any step and
any fixed bound on expression size.

1. Multiply a fixed number of inputs, allowing unit phases.
2. Replace \(p\) by \(b(p)\), with \(b\) in any family of
   nonconstant finite Blaschke products satisfying (UL5) and
   \(b(0)=0\). One may drop \(b(0)=0\) when \(p\) has uniform
   level division (UL1) including level zero.                  (RIT3)

For products telescope, as in (IP3) of
[Inner products and automorphisms](2026-12-26-inner-products-and-automorphisms.md).
For the second operation the character assertion follows from
(UL1)–(UL5). That argument only needs uniform division at the
levels of the actual inputs paired with the parent. The powers
of \(b(p)\) are normal by the preceding stage, since each is
a disk contraction of \(p\). Apply (RIT1). A slightly larger
rule suffices in place of \(b(0)=0\) if division is missing at
zero. For every compact annulus in the open punctured disk,
all the roots of \(b^n=\lambda\) over that annulus must stay
uniformly away from zero. This follows directly from (UL4).
In particular (RIT3) allows repeated unbounded degrees even
after a power at which the first Wold coefficient need not
vanish. Under \(S_z\le1\) the coordinates and (MDA6) can
serve as initial inputs. There is no dependence on the laws
or individual exponents in the final budget for (MDA2).

## 3. A quantitative separation of the two conclusions

Assume **failure** of uniform corona division at the fixed gap
and length. There are finite Blaschke products \(b_j\)
satisfying (UL5) such that no uniform constant works for
\[
               b_j(z)=F G+b_j(z)^2 L.                          \tag{RIT4}
\]
If also \(S_z\le1\), these very products satisfy (MDA1) and
(MDA2), so exactness in (MDA2) cannot be deduced from (MDA1)
and the non-strict endpoint alone without excluding failure.

More precisely take \(c_j=1/j,\ j\ge2\), and prescribe any
positive bounds \(A_j\uparrow\infty\). Choose a parent \(F_j\)
with no bounded analytic inverse of norm at most
\(2 A_j/c_j\). This is possible by dilation and correction of
algebra data, increasing the budget by an arbitrarily small
factor. For every sufficiently large \(N_j\),
\(b_j(t)=\beta_{c_j}(t^{N_j})\) makes the following impossible:
\[
    b_j(z)=F_j G+b_j(z)^2 L+E,\quad
    \|G\|_\infty\le A_j,\quad \|L\|_\infty\le1/(4c_j),\quad
    \|E\|_\infty\le c_j/4 .                                    \tag{RIT5}
\]
Indeed for a fixed \(j\), along infinitely many feasible
degrees take Montel limits. The limit \(F_jG\) differs
from \(-c_j\) by at most \(c_j/2\), so division by \(F_jG\)
contradicts the choice of parent. Now fix one such degree
for each \(j\).

Here is a check of (UL5) including varying powers. With \(j\)
bounded there are finitely many zero locations up to a disk
automorphism, with a uniform bound on their number, so
the angular-gap argument of Uniform levels applies. When
\(j\to\infty\), if \(|\beta_{c_j}(u_j)|^{n_j}\) tends to
an interior positive constant locally uniformly, then
\(|u_j|^{n_j}\) tends to that same constant. For bounded
\(n_j\) this is uniform convergence of the automorphism
to the identity. For \(n_j\to\infty\) use
\[
 \frac{1-|\beta_{c_j}(u_j)|^2}{1-|u_j|^2}
                    =\frac{1-c_j^2}{|1-c_j u_j|^2}\to1
\]
uniformly, and the logarithm at one. With
\(u_j=\phi_j^{N_j}\) this is impossible for powers of a
single automorphism by the same angular-gap argument and
Montel's theorem. This proves (UL5).
Since \(z\) admits all levels including zero, (RIT3)
applies under the non-strict endpoint.

The obstruction has the quantifiers of failure. It is not an
example of a failed parent. Even with vanishing error allowed,
(RIT5) prevents any rate uniform over *arbitrarily selected*
families with the qualitative (UL5) property. For a fixed such
family the rate may depend on that family.
