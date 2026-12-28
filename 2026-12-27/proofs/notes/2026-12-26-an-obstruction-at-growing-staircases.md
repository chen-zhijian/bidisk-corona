# A limit on extending the overlap formula by individual cuts

26 December 2026. This is a comparison example for (OL5) of
[Overlap with positive moment laws](2026-12-26-overlap-with-positive-moment-laws.md).
It satisfies the scalar identities (SF1) of
[Scalar filters](2026-12-26-scalar-filters-without-a-common-row.md)
in three coordinates. It has **no common row** as in (19).

## 1. The regular test

Take \(n\to\infty\), \(L=n^{12},\ A=n^{40}\), and
\[
       N_j=A^j,\qquad M_j=A^{2n+1-j},\qquad
                p_j=z^{N_j}w^{M_j}\qquad(1\le j\le n).
\]
Use \(f_L,h_L,c_L\) of (SF2), in particular
\[
     h_L(u)=\frac{\sum_{l=1}^L(1-l/(L+1))u^l}
                {(\sum_{l=1}^L(1-l/(L+1))^2)^{1/2}}.
\]
As there take \(x=(1+\sum_j f_L(p_j))/
\sqrt{(n+1)^2+nc_L^2}\), and \(\mu=|x|^2m_2\).
This is a probability, with positive polynomial density and
both marginals Haar. Multiplication by \(x\) identifies its
analytic closure with ordinary product \(H^2\), since
\({\rm Re}\,x\) is bounded below by a positive constant for
each test. Under this identification 1 corresponds to \(x\).

The proof of (SF1) applies unchanged, reordering the terms
when necessary. For the \(z,w,zw\) models respectively the
lists of power exponents and remaining exponents are
\[
             (N_j,M_j),\qquad(M_j,N_j),\qquad(N_j,M_j-N_j).
\]
The first entries in each list increase by \(A\) after sorting.
The second entries multiplied by \(1,\dots,L\) are distinct
over the entire list, also in the last case by separation.
They give identically unit fiber norm and leave the remaining
monomials wandering. These and the monomial form are the only
properties of those lists used in (SF2)–(SF5). Thus the
separate lifts, conditional annihilation errors, and (20)
all hold in the stated senses, including the Haar \(zw\)
marginal. The three families of lifts may have different errors.

## 2. An ideal with many incomparable generators

Fix \(0<c\le10^{-6}\). Put \(a=\lfloor cL\rfloor\ge1\)
for all sufficiently large tests, \(r_j=aN_j,\ s_j=aM_j\)
and take \(I=\sum_j z^{r_j}w^{s_j}A(\mathbb D^2)\).
Use (OL2), writing \(L_I\) for the product to distinguish
it from the polynomial order \(L\).
All the projections **commute exactly** in this example
since the ambient model is product \(H^2\).
The orthant for index \(j\) retains precisely the exponents
of \(p_j^l\) with \(l\ge a\) and no other monomials in \(x\).
A smaller index has first exponent too small, and a larger
one has second exponent too small. Consequently
\[
 \max_j\|E_{r_j}^z E_{s_j}^w x\|^2\le1/n,\qquad
       \|L_I x\|^2\longrightarrow 1-(1-c)^3\le3c .              \tag{OS1}
\]
The limit is the ratio of the integrals of \((1-t)^2\)
on \([0,c]\) and \([0,1]\). Every individual moving
coordinate cutoff selects whole terms up to one term
of norm at most \(1/\sqrt n\), apart from the small constant.
This also makes its physical selection transparent by (SF2)
and the next estimate.

However the common mass with positive probabilities
annihilating \(I\) satisfies
\[
       \liminf_n\sup_{\nu\in C_I,\ \|\nu\|=1}
         \|\mu\wedge\nu\|\ \ge\ \frac{\sqrt c}{10\pi}>3c .      \tag{OS2}
\]
Indeed
\[
      \left\|\mu-\frac1n\sum_j |h_L(p_j)|^2 m_2\right\|_{\rm TV}
                                                 \longrightarrow0.
\]
The constant term in \(x\) is \(o(1)\) and its removal with
renormalization costs \(o(1)\) by Cauchy–Schwarz. Different
\(p_i,p_j\) are independent Haar variables in pairs, by the
nonzero determinant of their integer exponent matrix. Thus
the total variation of all cross terms is at most
\(n\|h_L\|_1^2\le C n(1+\log L)^2/L\) by (SF2) or the
elementary pointwise bounds for the sum. This also shows
that sums from disjoint index lists have vanishing overlap
of squared moduli, uniformly over the choices.

Use
\[
                 \nu=\frac1n\sum_j
                  \frac1a\left|\sum_{l=0}^{a-1}p_j^l\right|^2 m_2 .
\]
Every negative exponent pair here lies strictly short of
every orthant in at least one coordinate, by the same
separation. Hence \(\nu\in C_I\). The lesser of two sums of
nonnegative numbers is at least the sum of the pairwise
minima. It suffices to bound the one-circle common mass.
For \(u=e^{it}\) the numerator in \(h_L\) is
\[
       \frac{u}{1-u}\left(1-\frac1{L+1}\sum_{l=0}^L u^l\right).
\]
When \(8/L\le |t|\le1/(\sqrt c L)\), the mean of the
geometric sum has modulus at most \(\pi/8\).
Thus \(|h_L|^2\ge1/(4L t^2)\ge cL/4\), and
\(a^{-1}|\sum_{l<a}u^l|^2\ge4a/\pi^2\ge cL/5\)
for large \(L\), using \(a|t|\le1\).
The two intervals together have normalized length at least
\(1/(2\pi\sqrt c L)\). This proves (OS2).

This disproves the proposed unbounded-count version of (OL5)
from the separate filter and projection hypotheses even in
a model with exactly commuting projections. It does not
disprove it on true singular tests. In fact \(x\) in this
model cannot be singular for any fixed-gap, fixed-length
sequence of parent rows, by the usual product \(H^2\)
division bound applied to \(x\). The example also explains
why the sum of errors over the corners cannot be dropped
without an additional argument.
