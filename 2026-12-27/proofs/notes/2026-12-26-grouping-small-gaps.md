# Successive rectangles with arbitrary jumps between them

26 December 2026. Working proof combining
[the small-gap estimate](2026-12-26-small-relative-gaps.md),
[the partial-row correction](2026-12-26-repairing-partial-rows.md)
and the exterior-square induction of
[033, Theorem 2](../../output/pdf/bidisk-corona-2026-12-24/notes/033-successive-frequency-blocks.tex).
In particular [033, Theorem 1] already covers the large-gap
conclusion of [the earlier alternative proof](2026-12-26-separated-frequency-rectangles.md).
The new issue here is the absence of a gap on the intermediate
rows when the frequency separation is small.

## 1. Delayed inversion with a nonconstant initial row

Suppose (RP1), (AV2), (AV3) hold with common constants for
all probabilities and analytic closures, except that \(F_0\)
can be a polynomial row of degrees at most \(U_0,V_0\) and
is required to have the gap \(\delta\) on the closed bidisk
as well as the final row \(F_n\). Put \(M_t=z^{U_t}w^{V_t}\).
For every fixed \(\tau>0\) we have a uniform algebra solution
\[
             F_n Y=z^{\lfloor\tau U_0\rfloor}
                           w^{\lfloor\tau V_0\rfloor},
        \qquad \|Y\|_\infty\le C_\tau .                         \tag{GR1}
\]
Here we use a **single chain** for all the tests. Constants may
depend on the common bounds in the hypotheses.

First use (RP2)–(RP9). For the nonconstant term \(g(F_0)\)
in (RP3) convolve it by the same product of normalized
squared Fejér kernels. The additional error in (RP3) is
\(O_g(\lambda^{-t})\) by the degree bound on \(F_0\), which
has summable squares. This suffices for (RP4). The remaining
proof of the correction is unchanged. In using the resulting
gapped chain we absorb the fixed enlargement of degree bounds
into the symbols \(U_t,V_t\) and \(M_t\) temporarily.

Now use [the averaging construction](2026-12-26-averaging-frequency-boundaries.md).
At the initial step, by (V1) solve \(F_0 Q_0=M_0\)
with a uniform bound, including a zero last entry if (RP8)
was used. Start with \(c_0=Q_0/M_0\), and enlarge the fixed
factor in the definition of \(M\) in (AV6) so that this column
lies in the prescribed ball throughout \(\Omega_0\) for genuine
adjoints. This is possible since \(M_0\) has modulus at least
\(e^{-2\eta}\) there. The collar proof includes the perturbation
for starting index zero, with size \(C\eta\lambda^{-t}\).
Besides this first term, the positive starting indices have
spacing \(J\). Even for the first short group the geometric
sum has at most one extra contribution with factor \(A_0\),
so a fixed decrease of \(\eta\) suffices. All the rational
functions of the initial history are now bounded holomorphic
on the interior of \(\Omega_0\), continuous on its closure.

In (AV8)–(AV12) keep the initial-history terms apart. For the
averaged unnormalized columns \(g\), all the terms with two
increments still have distance in the uniform norm from the
algebra bounded by
\[
                          C M (1+L)/J.                         \tag{GR2}
\]
Indeed use (AV12) with the *same column for all tests* and
duality as at the end of the rectangle proof. Multiplication
by a monomial does not increase this distance. The initial
\(c_0\) becomes analytic after multiplication by \(M_0\).
The remaining initial terms have, in the normalized formula,
the form
\[
                 D_{r,i} W_{kl,\nu} H_\nu(F_0,F_0^\sharp,a_0),
                \qquad k<r\le l .
\]
Apply (FRa9) to the last factor on \(\Omega_0\). At level
\(a\) the product is already analytic for \(r>C'(1+a)\)
by (AV2), and multiplication by \(M_0^B\) makes it analytic
for every \(r\) if \(2^{a+1}\le B\). For each grouping and
fixed \(r\) the multiplicity is bounded. Thus the additional
distance for \(M_0^B g\) is at most
\[
              C M \sum_{2^{a+1}>B}(1+a)e^{-\kappa2^a}.         \tag{GR3}
\]
Choose first \(J\) and then \(B\) large integers so both bounds
are sufficiently small. Restoring the original \(M_0\) means
multiplying \(B\) by the fixed enlargement factor from (RP8).
We have obtained an algebra column \(Y_1\) of bounded norm
with \(e=M_0^B-F_nY_1\) as small as desired in uniform norm.

To correct this error **without dividing by a possibly vanishing
monomial**, use (11) in the two variables and multiplication as
in (RP5) to write
\[
             F_n V+M_0^{2B} H=M_0^B,\qquad
                        \|V\|+\|H\|\le C_2 ,
\]
where \(C_2\) is independent of \(B,J\) by the fixed ratio.
Then \(F_n(M_0^B Y_1+e V)=M_0^{2B}(1-e H)\). Require
\(\|e\|_\infty<1/(2C_2)\) above and divide by \(1-eH\).
Finally (11) again writes the monomial in (GR1) modulo
\(M_0^{2B}\) as \(F_n\) times a bounded column. The ratios
\(2B U_0/(\lfloor\tau U_0\rfloor+1)\) and its counterpart
are at most \(2B/\tau\). We may increase \(B\) so that the
upper powers strictly exceed the lower ones. This includes
zero lower powers. Substitute the exact solution for
\(M_0^{2B}\) to get (GR1).

## 2. Combining the groups

For a constant plus a finite sum of rectangles satisfying (SG1)
assume the parent bound \(\delta\le|F|\le1\). Write \(F_i\)
for partial rows as before, so \(\|F_i\|\le b(\eta)\).
It suffices that the rectangles can be partitioned into
consecutive nonempty groups with these two properties:

1. Each group ends at a partial row with a uniform positive gap
   \(d\) on the closed bidisk, including the final row.
2. Within each group (SG2) holds with a common \(C\), starting
   from the lower corner of the first rectangle in that group.

Under these conditions \(F\) has a uniform algebra inverse
depending only on \(m,\delta,\eta,d,C\). Indeed, for a group
of indices \([i,j]\) start with the polynomial \(F_{i-1}\)
and the scales \(p_i,q_i\). Its degree bounds fit. The
orthogonal argument for (SG4) still applies with a nonconstant
initial row, since \(R_t=0\) through the first step, and
the preceding polynomial in (SG4) has the same upper bounds
whenever \(R_t\ne0\). Hence (GR1) for \(F_j\) gives, for every
fixed small \(\tau>0\), a solution on the torus with poles
bounded by \((\lfloor\tau p_i\rfloor,\lfloor\tau q_i\rfloor)\)
and uniform norm.

Each group difference has spectrum in
\([p_i,U_j]\times[q_i,V_j]\), and the groups retain (SG1).
Use [033, Theorem 2] for the list of groups. Its proof
explicitly permits (4) of that note instead of the ratio bound.
The previous paragraph gives exactly (4), with any fixed
\(\tau<\min(1/100,\eta/(100(1+\eta)))\). The bounds on
the group-end rows supply (3) there. Thus its exterior-square
induction supplies the inverse. For polynomials the algebra
version follows either directly from that induction or by
radial dilation of a bounded holomorphic solution and division
by the near-one pairing.

## 3. Arbitrary jumps with bounded widths

In particular the uniform conclusion holds under (SG1) and
\[
                U_i/p_i\le A,\qquad V_i/q_i\le A
                                  \quad\text{for all }i,        \tag{GR4}
\]
with **no restriction on slopes, successive upper ratios or
the number of changes between smaller coordinates**.
Choose \(R\) large in terms of \(b,\delta\). End a group
after \(t<n\) whenever
\[
               p_{t+1}\ge R U_t\quad\text{or}\quad
               q_{t+1}\ge R V_t ,                              \tag{GR5}
\]
and also at the end. Each such partial row has gap at least
\(\delta/2\). For a cut in \(z\), compare \(F_t(z,w)\) with
\(F(rz,w)\) for \(r=\exp(-s/U_t)\), first taking \(s\)
small enough that \(e b s<\delta/4\) by polynomial
differentiation. Then \((1+b)e^{-sR}<\delta/4\) makes the
tail sufficiently small. The proof in \(w\) is identical.
Within each group the successive upper ratios are bounded by
\(RA\) in both coordinates, and the first ratio by \(A\).
This gives both properties of Section 2. More generally it
suffices that (SG2) hold within the groups, for example if
in each such group one coordinate has bounded widths, with
the coordinate allowed to vary from group to group.

For countably many rectangles and a bounded holomorphic parent
with gap on the open bidisk, apply the polynomial result to
finite partial sums of \(F(rz,rw)\), \(r<1\). For fixed \(r\)
the sums converge uniformly, so use gap \(\delta/2\) and
upper norm 2 for all sufficiently long sums. Pass to normal
limits and then let \(r\uparrow1\). The bound is unchanged
up to the fixed relaxation of parameters.

The argument does not yet cover unrestricted alternating
widths inside one group in (GR5), even if each individual
rectangle has one bounded width. The case of large frequency
gaps on both axes with those widths is already in [033].
