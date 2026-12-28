# Two-variable inner functions from products and automorphisms

26 December 2026. Fix the parent length and gap, with the conventions
of [Uniform division on moving levels](2026-12-26-uniform-division-on-moving-levels.md).
We call the estimate (UL1) *full* when it holds with \(a=0\).
The function \(\beta_c(v)=(c-v)/(1-\bar c v)\) may be multiplied by a
unimodular constant. The cost \(\mathcal S\) refers to the last
coefficient in [098, (1)](../../output/pdf/bidisk-corona-2026-12-24/notes/098-the-slice-endpoint-and-constant-disk-limits.tex).
All products and compositions below have bounded expression size,
except where arbitrary powers or Blaschke products are specifically
allowed. All parameters may vary with the instance.

## 1. A basic class, without the endpoint hypothesis

Start with \(z,w\), take products of a fixed number of entries, and
apply arbitrary disk automorphisms to individual outputs at any step.
Then for every fixed bound on the number of operations **and input
occurrences** the resulting class satisfies full (UL1).                        (IP1)

Indeed the starting variables have the property by disk division.
Automorphisms preserve it by composition. For a product apply (UL2)
to get all levels bounded away from zero. At zero multiply the
zero-level identities for the factors. If \(FG+P Y=1\) there with
budget \(K\ge1\), the perturbed right side after replacing \(P\)
by \(P-c\) is \(1-cY\), invertible at cost two for \(|c|\le1/(2K)\).
One can then pass to \(\beta_c(P)\) with another factor at most two.
A fixed finite union of families causes no difficulty. A unimodular
constant as an additional factor is harmless. Constant unimodular
outputs alone can be treated by scalar division.

In particular this applies to all
\[
   P(z,w)=\tau\,\frac{\widetilde Q(z,w)}{Q(z,w)},\qquad
   \widetilde Q=zw\,\overline{Q(1/\bar z,1/\bar w)},             \tag{IP2}
\]
where \(|\tau|=1\), \(Q\) has bidegree at most \((1,1)\) and no
zeros on the closed bidisk. There is no lower bound required on
the minimum modulus of \(Q\).

To verify this write \(Q=q(z)-w r(z)\). The affine polynomial \(q\)
is nonvanishing on the closed disk and \(f=r/q\) maps it strictly
inside the unit disk. If \(f\) is constant the quotient in (IP2)
is a product of two disk automorphisms, since \(Q=q(z)(1-fw)\).
If \(f\) is nonconstant its disk image is a Euclidean disk with
closure inside the unit disk. It is a pseudohyperbolic disk. For
example rotate its diameter on the line through 0 to the real axis
and move the hyperbolic midpoint of its endpoints to zero. An
automorphism \(\psi\) therefore centers this disk at zero, and
for some automorphism \(\phi\),
\(\psi\circ f\circ\phi=\lambda z,\ 0<\lambda<1\).

Here are the details of this change on the denominator. For
\(\omega(w)=e^{i\theta}(w-b)/(1-\bar b w)\), substitution and
clearing the \(w\)-denominator changes the ratio \(f\) to
\[
        \frac{\bar b+e^{i\theta} f}{1+e^{i\theta} b f}.
\]
These are all disk automorphisms of \(f\). Do the same for
\(\phi\) in \(z\), clearing its denominator as well. The resulting
multiaffine polynomial \(q_1(z)-w r_1(z)\) has
\(r_1(z)=\lambda z q_1(z)\), so \(q_1\) is a nonzero constant.
On the circle \(u\,\overline{(1-\bar b u)}=u-b\), hence reflection
of the cleared polynomial is the cleared reflection times a phase,
by doing the two variables successively. Thus the transformed
quotient is a phase times \(\beta_\lambda(zw)\). This proves
the claimed uniformity even for degenerating sequences in (IP2).

## 2. The sharper calculation under the non-strict endpoint

For the rest of the note assume \(S_z\le1\). For statements about
sharp cost one may assume also failure of full division, since
otherwise all such costs are zero. Work with arbitrary sequences
of admissible \(F\), probabilities \(\sigma\) with densities positive
and bounded above and below individually, and vectors in the analytic
closure with
\[
                 \|x\|\le1,\qquad\|M_F^*x\|\to0 .
\]
These regular probabilities suffice for the upper bounds by
[Frequency projections, Section 3](2026-12-26-physical-projections.md)
and [098, Proposition 1]. For an algebra inner function \(P\) put
\(T=M_P^*\). A nonconstant \(P\) gives a pure isometry \(T^*\)
by equivalence with the Hardy norm and point evaluations in the
open bidisk. Define two tests on a family, uniformly in the member,
\[
\begin{split}
 &\sup_{n\ge1}(\|T^n x\|^2-\|T^{2n}x\|^2)=o(1),                 \tag{IP3}\\
 &\|x\|^2-\|Tx\|^2=o(1).                                      \tag{IP4}
\end{split}
\]
They are both true for the coordinates by [098, §6]. Each test
separately passes to bounded products by telescoping. For (IP3),
for instance, successively double one exponent at a time, applying
the test to the vector after all the other adjoint powers. These
vectors are bounded and have vanishing adjoint error, by commutation.
Moreover (IP3) passes to the family of **all positive powers**
by restricting the supremum. This last assertion is not made
for (IP4).

For (IP3) alone, uniformly in \(c\in\mathbb D\),
\[
   \|M_{\beta_c(P)}^*x\|^2
    =|c|^2\|x\|^2+(1-|c|^2)\|Tx\|^2+o(1).                      \tag{IP5}
\]
Indeed in the Wold model \(x\leftrightarrow X\) the loss in
squared norm is \((1-|c|^2)\|X(c)\|^2\). Apply [098, (17)]
to the series with the constant coefficient removed. For
completeness, for \(N=(1-|c|^2)^{-1}\) the normalized contribution
of \(1\le k<\eta N\) has norm at most \(\sqrt\eta\) by counting
terms, and that of \(k>L N\) has norm at most \(e^{-L/2}\) by
geometric summation. The interval \(\eta N\le k\le L N\)
of positive integers meets boundedly many dyadic octaves for
fixed \(\eta,L\). Its normalized contribution tends uniformly
to zero by (IP3) and Cauchy-Schwarz. Let the two outside errors
tend to zero. Thus only the constant coefficient remains, of
squared norm \(\|x\|^2-\|Tx\|^2\). This argument also works
with an additional unitary summand by ignoring it in the loss.

Consequently, for \(0<a<1\), any family satisfying (IP3) has
\[
 \mathcal S(\{\beta_c(P): |c|\ge a\})\le 1/a.
\]
For a nonempty family of nonconstant \(P\), if all positive
powers are included, equality holds under failure. Fix one such
\(P\) and let the exponent tend to infinity in a proposed
identity at \(c=a\) with last coefficient norm strictly below
\(1/a\), uniformly bounded first coefficient, and arbitrary
fixed parent. Normal limits give a residual of norm strictly
below one with a uniform budget. This would imply uniform division.
For (IP3) and (IP4) together the bound is one down to \(a=0\),
and is sharp under failure by the same residual principle.

Conversely suppose the last coefficient cost for **all**
\(\beta_c(P)\) is at most one. This implies (IP4), and implies
(IP3) by [098, §§4–6]. To clarify the scope of that implication,
for each \(\epsilon>0\) these identities give (P2) in
[Frequency projections](2026-12-26-physical-projections.md)
with \(p=P\), by a scalar fractional transform of the residual.
They give [098, (7)] directly. In the Wold model the proof of
[098, Lemma 2] uses only the algebra identity at each center,
the norm bound, and purity. It therefore gives vanishing
derivative energy on every uniformly Carleson packed collection
of boxes for this \(P\), including one annulus. Integration on
an annulus of depth comparable to \(1/n\) yields (IP3). The
argument applies to varying \(P\) without a common wandering
dimension. Unimodular constants satisfy the two tests directly.

It follows that (IP3) and (IP4) jointly pass through arbitrary
automorphisms, using composition and the all-center cost. Thus
**every family in (IP1)** has
\[
         \mathcal S(\{\beta_c(P):c\in\mathbb D\})\le1.            \tag{IP6}
\]
No bidegree, law or parameter is fixed in the estimate beyond
the bound on the expression size. Under failure and \(S_z\le1\)
the cost is exactly one. The full conclusions (P2)–(P15)
for nonconstant members follow as in Frequency projections.
For (P15) the uniform operator gap follows from full (UL1)
at the point in the shift model. In particular, the mixed Green
term has the same necessary lower bound with the new gap.
For (P10) and the normality conclusion of
[Scalar localization](2026-12-26-scalar-localization.md),
the Carleson packing input is the preceding extension of
[098, Lemma 2]. All the multiplier commutations are unchanged.
The conclusions hold on the same limiting null space for all
these choices, since the definition of that space uses just
\(F,\sigma\).

## 3. Unbounded degree at the last step

Take any nonconstant inner family with (IP3) and (IP4), and
finite Blaschke products \(b\) satisfying (UL5) as a family.
Then **\(b(P)\) satisfies (IP3)**. To see this use (P10)
for \(u=b^n\) and \(u^2\) in the \(P\) model. Their squared norm
difference is
\[
   \int_{\mathbb D}|u|^2(1-|u|^2)\log(1/|v|^2)
              \|X'(v)\|^2\,dA(v)+o(1).
\]
The energy of \(\epsilon\le|u|\le1-\epsilon\) tends to zero
by the packing argument following (P10), since (UL5) excludes
all constant limits in that band. Off the band the integrand
factor is at most \(2\epsilon\), so the claim follows. If also
no rescaled \(b\) tends to zero locally uniformly, (IP4) follows
by the same argument for \(b\) against the constant 1. Thus
unbounded degree with these two qualifications can occur at
intermediate steps. With (UL5) alone the final output can
still be used in fixed products and arbitrary powers for the
\(1/a\) bound in (IP5). This includes families whose powers
have locally zero limits.

These tests do not give a bound at zero for arbitrary powers,
and do not imply the non-strict endpoint. No classification of
higher bidegree rational inner functions by (IP1) is assumed.

