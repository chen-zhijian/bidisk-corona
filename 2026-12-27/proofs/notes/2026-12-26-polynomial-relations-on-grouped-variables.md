# Division modulo a polynomial relation in the grouped variable

26 December 2026. Working proof. This strengthens the matrix
parameter result for fixed \(m\), by constructing bounded analytic
operators in **both** variables, modulo a polynomial. It uses no
labeling of the roots and no lower bound on their mutual distances.
The method also applies to positive weights and to all exterior
degrees. The constants still depend on the degree of the relation.

Write \(A=A(\mathbb D^2)\). Fix \(m,k,\delta\) and allow
\(d\ge1\) to be arbitrary. Suppose \(F\in A^{1\times m}\) satisfies
\(\delta\le |F|\le1\) on the closed bidisk. Group the powers of
\(w\) by residues modulo \(d\), with \(t=w^d\), and put
\[
      R(z,t)=F(z,S_d(t)),\qquad D(z,t)=\iota_{R(z,t)} .
\]
Here \(S_d(t)\) is the cyclic shift with last weight \(t\)
in [the matrix parameter note](2026-12-26-matrix-parameters-on-root-curves.md).
The differential \(D\) on the finite exterior complex with
coefficients in \(\mathbb C^d\) squares to zero. We have
\(\|R\|_\infty\le1,\ \|D\|_\infty\le C_m\) by the unitary fibers
on \(|t|=1\). Let
\[
     P(z,t)=t^k+\sum_{j<k}p_j(z)t^j,\qquad p_j\in H^\infty(\mathbb D),
       \qquad \sup_{z\in\mathbb D}\max_{P(z,\lambda)=0}|\lambda|
                                  \le r<1 .                     \tag{PR1}
\]
The individual \(r\) may tend to one. There is a bounded analytic
operator \(S(z,t)\) of exterior degree \(+1\) with
\[
 \boxed{\quad
    D S+S D=I+P E,\qquad
       \|S\|_\infty\le C(m,k,\delta),\qquad E\in H^\infty.
       \quad}                                                    \tag{PR2}
\]
There is **no** uniform bound asserted for \(E\). Dependence of
\(\|E\|\) on \(r\) is harmless in the weighted transfer below.
The two dimensions in each exterior map are binomial coefficients
times \(d\). The estimates are in the corresponding operator norms.

## 1. Scalar division modulo the relation

For any fixed length \(l\), let \(h=(h_1,\ldots,h_l)\) be a bounded
analytic row on \((z,t)\in\mathbb D^2\) with
\(b\le |h|\le B\). Then
\[
         h v=1\pmod {P H^\infty},\qquad
                        \|v\|_\infty\le C(k,l,b,B).             \tag{PR3}
\]
To see this, use an indeterminate vector \(\xi\in\mathbb C^l\)
and write
\[
 \prod_{P(z,\lambda)=0} (s-h(z,\lambda)\xi)
               =\sum_{j=0}^k a_j(z,\xi)s^j,\qquad a_k=1 .
\]
Roots are repeated by multiplicity. The coefficients in \(\xi\)
are bounded analytic in \(z\). For example the power sums are
integrals of \((h(z,v)\xi)^n P_v(z,v)/P(z,v)\) over a circle
of radius in \((r,1)\) divided by \(2\pi i\); here \(P_v\) is
the derivative. Newton identities give analyticity, and the
product gives the bounds independently of \(r\). The coefficient
vector of the homogeneous polynomial \(a_0(z,\xi)\) has a
uniform positive lower bound. The product of \(k\) linear
forms with coefficient norms in \([b,B]\) is nonzero, and
the set of such tuples is compact. Apply the ordinary disk
corona theorem to this coefficient vector.

On substituting \(s=h(z,t)\xi\), each coefficient of the left
side vanishes modulo \(P\), since for a root of multiplicity
\(j\) at least \(j\) factors vanish there. In detail the
quotient by \(P\) is analytic in \(t\) for each \(z\).
A Cauchy integral over a circle outside all roots gives joint
analyticity through the roots. On \(|t|>(1+r)/2\) division
is bounded for the given test, hence on the entire bidisk by
the maximum principle. The same reasoning applies coefficientwise.
Each coefficient of \(a_0\) therefore equals a linear combination
of \(h_i\) modulo \(P\) with bounded analytic coefficients of
uniform norm, by using the terms \(j\ge1\) on the right and
factoring one \(h_i\). Combine with the disk solution. This proves
(PR3) including colliding roots.

## 2. Contractibility tested at one central element

We record the algebra argument to track the simultaneous bound.
Let \(\mathfrak B\) be a complex unital Banach algebra and \(T\)
a central element of norm at most one. On a bounded complex of
finite free right \(\mathfrak B\)-modules with differential
\(\partial\) acting on the left, assume for each \(|a|\le1\)
there is a degree \(+1\) operator \(L_a\) over the algebra with
\[
       \partial L_a+L_a\partial=I\pmod{(T-a)\mathfrak B}.        \tag{PR4}
\]
The ideal here is algebraic. No uniform bound as \(a\) varies
is required. Then the complex has a contracting homotopy over
\(\mathfrak B\).

Proceed upwards from degree zero. Having solved the identity
through degree \(j-1\), the map
\(Q=I-L_{j-1}\partial_j\) in degree \(j\) projects onto the
cycles \(Z_j\), with \(Q=I\) at degree zero. In particular
\(Z_j\) is a finitely generated projective Banach module.
If \({\rm ran}\,\partial_{j+1}\) is proper in \(Z_j\), choose
an algebraic maximal proper submodule containing it. Such a
submodule exists by finite generation. It is closed. Indeed
a dense submodule contains approximations to the finitely many
projected coordinate columns of \(Q\). Assembling those columns
and restricting to \(Z_j\) gives an endomorphism arbitrarily
close to the identity, hence onto by a Neumann series. This
would put \(Z_j\) in that submodule.

In the resulting nonzero simple Banach quotient the map of
right multiplication by \(T\) has some spectral value \(a\)
of modulus at most one. One can take the maximum coordinate
norm on each free module and the induced and quotient norms.
Centrality makes multiplication by \(T-a\) a module morphism.
A nonzero such map on the simple module is bijective and hence
boundedly invertible, contradicting the spectral choice.
Thus \(T-a\) kills this quotient. For any cycle \(x\), (PR4)
now gives
\[
      x=\partial_{j+1}(L_a x)+(T-a)y .
\]
The notation in the last term uses centrality. Apply \(Q\)
to place \(y\) in \(Z_j\), giving zero class for every cycle,
a contradiction. Hence the differential is onto the cycles.
Lift the finitely many columns of \(Q\) to obtain the required
\(L_j\) with \(\partial_{j+1}L_j=Q\). This works at the last
degree as well, where it forces \(Q=0\). The induction proves
the assertion.

## 3. The product algebra and interior values

Take any sequence of data as in the statement, indexed by \(n\).
Use the product algebra
\[
  \mathfrak B=
    \prod\nolimits_\infty
       \left( H^\infty(\mathbb D^2;M_{d_n})/
                           P_n H^\infty(\mathbb D^2;M_{d_n})\right),
                \qquad T=(t I_{d_n})_n .                         \tag{PR5}
\]
The ideals in the individual factors are closed by the same
outer-annulus bound as in Section 1. The product uses the
individual quotient norms. In particular a uniformly bounded
family of representatives maps to zero as soon as it belongs
to the respective ideals, with no bound on the quotients
after division by \(P_n\). The element \(T\) is central and
contractive. The differentials \(D_n\) give a complex as
in Section 2, of ranks depending only on \(m\).

For any fixed \(a\in\mathbb D\), \(D_n(z,a)\) has a bounded
analytic homotopy in \(z\), uniformly in \(n\). One can use
[(C7)](2026-12-26-concentrated-weights.md) at the constant
parameter. For \(a\ne0\) this requires only diagonalizing
\(S_{d_n}(a)\) by its scaled Fourier basis, with condition
number at most \(1/|a|\), and disk inverses on each root.
At \(a=0\) use the product Hardy Koszul bounds and the quotient
and disk lifting argument in the proof of (C7). Each difference
\(D_n(z,t)-D_n(z,a)\) is \((t-a)\) times a uniformly bounded
analytic matrix for this fixed \(a\), by the Cauchy estimate
in a disk around \(a\) and the uniform bounds elsewhere.
Thus (PR4) holds at every interior value.

## 4. At a boundary value only the diagonal is needed

Fix \(|a|=1\). For each \(d=d_n\) conjugate the shift by a
constant unitary \(U\) diagonalizing \(S_d(a)\). Denote by
\(\widetilde R\) the conjugated row, and by \(h_j(z,t)\) its
\(j\)-th diagonal scalar row of length \(m\). There is an
absolute \(C\) such that
\[
 \left\|\widetilde R-{\rm diag}_{j} h_j\right\|
            \le C|t-a|,\qquad
   |h_j(z,t)|\ge\delta-C|t-a|
                        \quad(|t-a|<1/2).                        \tag{PR6}
\]
To check this, put \(u=\exp(\log(t/a)/d)\), taking the branch
at one. With \(L={\rm diag}(1,u^{-1},\ldots,u^{-(d-1)})\),
\[
    L^{-1}S_d(t)L=u S_d(a),\qquad
    \|L-I\|+\|L^{-1}-I\|\le C|t-a| .
\]
The analogous row for \(u S_d(a)\) is diagonal in the chosen
basis. Its entries are the rows \(F_n(z,u\lambda_j)\), with
\(\lambda_j^d=a\); their lengths are in \([\delta,1]\).
Conjugating back changes the row by at most \(C|t-a|\);
extracting the diagonal is contractive by compression on
each summand. This proves (PR6). There is no derivative bound
on the parent as its arguments approach the circle.

Consequently \((h_j,t-a)\) has a lower bound depending only
on \(\delta\) and a uniform upper bound on the whole bidisk.
Apply (PR3) at the fixed degree \(k\) to get
\[
             h_j v_j+(t-a)y_j=1\pmod {P_n},
                 \qquad \|v_j\|+\|y_j\|\le C(m,k,\delta).
\]
Use exterior multiplication by \(v_j\) on each diagonal
summand and take the orthogonal sum. The diagonal homotopy
identity holds modulo \(P_n\) and \(t-a\) with a bounded
multiplier of \(t-a\). The off-diagonal terms in (PR6)
are also \((t-a)\) times uniformly bounded analytic matrices,
since \(t-a\) never vanishes in the open disk and away from
the displayed neighborhood the quotient is bounded directly.
Conjugating back proves (PR4) at this \(a\).

Section 2 now supplies a homotopy over (PR5). Lift its finitely
many entries to bounded sequences of representatives, paying
at most one extra unit per entry in the individual quotient
norms. Reassembling them costs a constant depending on the
fixed exterior ranks only. This yields (PR2) with a single
finite bound along the chosen sequence. If no uniform bound
existed at fixed \(m,k,\delta\), we could have chosen the
sequence with minimum possible bounds tending to infinity,
a contradiction. This proves (PR2). It gives existence, not
a numerical value of the uniform bound.

For example if \(Q(z)\) is as in (MP1), first replace it by
\(sQ(z)\) for \(0<s<1\). Use its characteristic polynomial
for \(P\) and evaluate the degree-zero identity at \(t=sQ(z)\).
Cayley-Hamilton kills the error and the disk matrix inequality
preserves the bound on the inverse. Normal limits as \(s\uparrow1\)
recover (MP1) at fixed \(m\). This does not require the finite
matrix partition of the earlier proof.

## 5. Weighted consequence

Say a positive scalar weight \(W\) has all-degree bound \(K\)
as in [Nested grids](2026-12-26-nested-grids.md). Suppose
it is individually bounded above and away from zero and
is invariant under multiplication of \(w\) by any \(d\)-th
root of unity. Then
\[
          W\,|P(z,w^d)|^{2},\qquad W\,|P(z,w^d)|^{-2}
        \quad\text{have all-degree bound } C(m,k,\delta)(1+K).
                                                                  \tag{PR7}
\]
Use the unitary grouping of (C4), for which all three weights
act by scalar multiplication on the \(d\) slots. Thus the
matrix multiplier \(S\) of (PR2) has a uniform norm on each.
All the grouped spaces are ordinary vector \(H^2\) as sets,
with possibly nonuniform equivalence constants. For the
denominator let \(h\) be a cycle, start with \(Sh\), and solve
\[
                     D a=(h-DSh)/P
\]
in the base weight. The right side is analytic by (PR2) and
is a cycle by \(D^2=0\). Its base norm equals the denominator
norm of \(h-DSh\), bounded by the denominator norm of \(h\)
times \(1+C_m\|S\|\). The answer is \(Sh+Pa\).
For the numerator solve \(D a=P h\) in the base weight, then
use \((a-D S a)/P\). Indeed
\(a-D S a=S D a-P E a=P(Sh-E a)\), which proves membership.
Bound its numerator norm by the base norm of \(a-D S a\).
Both constructions cover top degree with the zero space in the
next degree, as the same identities force the input cycle to
be zero there. This proves (PR7) without using a quantitative
bound on \(\|E\|\).

One may start, for instance, with the paraproduct weights
[(U2)](2026-12-26-paraproduct-weights.md) having the indicated
rotation symmetry. In particular the numerator may be any
measurable family, indexed by \(z\), of strictly positive
trigonometric polynomials of bounded degree in \(t=w^d\),
with individual upper and lower bounds. To apply (U2), factor
each by the exterior zeros as in [the finite matrix note](2026-12-26-reciprocal-semigroup-matrices.md),
absorbing a scalar in the measurable coefficient. Roots may
be ordered measurably, for example by successively selecting
the first in lexicographic order on the finite root multiset.
One can also use finite simple approximations of the coefficient
vector, preserving strict positivity and passing by uniform
weight comparison, which avoids a measurable ordering.

The concentration and row degree do not enter (PR7).
The number \(k\) limits the number of roots in the **grouped**
parameter, and need not bound the number \(kd\) of physical
roots. This extends (G1) to polynomials which need not split
over the disk algebra or \(H^\infty\) into analytic linear
factors. The uniform estimate for unbounded \(k\) is not
proved by the use of (PR3).
