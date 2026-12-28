# Moving graphs reduced to disk products

26 December 2026. Both tracks. There is an exact comparison
behind [Common product](2026-12-26-a-common-product-for-moving-graph-values.md).
This proof gives the **same** improvement as (DG1) of
[Degree-independent gap](2026-12-26-a-degree-independent-gap-after-the-budget-limit.md),
without the additional loss of (GP1). It also compares the
coefficients whether or not \(s>1\).

Keep the closed bidisk gap \(\delta\le|F|\le1\), length \(m\),
\(A=A(\mathbb D^2)\). Let \(S_{D,B}\) refer to products
\(p(z)q(w)A\) of finite Blaschke products of degrees at most
\(D,B\), both positive. Let \(S_{D;b}^{\rm gr}\) refer to
\[
         p(z)J,\quad J=\overline{\prod_{i=1}^b(w-a_i(z))A},
          \qquad 1\le\deg p\le D,\quad \|a_i\|_\infty\le1
\]
with disk algebra \(a_i\). These are limiting uniform residual
coefficients. Use the corresponding \(B\) notation for the
quadratic coefficients in (GR3) of
[Graph residual](2026-12-26-graph-residual-and-slice-coefficient.md).
Then for **each** \(D\ge1\),
\[
 \boxed{\quad
   \sup_{b\ge1}S_{D;b}^{\rm gr}=\sup_{B\ge1}S_{D,B},\qquad
   \sup_{b\ge1}B_{D;b}^{\rm gr}=\sup_{B\ge1}B_{D,B}.\quad}        \tag{MPG1}
\]
The suprema follow the budget limits, as in (DG1). The proof
uses only one auxiliary product in the second variable, without
conditioning or projection for the main construction.

## 1. A polynomial close to a real partition

For every fixed \(b\) and \(\eta>0\) there is a polynomial \(R\)
of some degree \(n=n(b,\eta)\) with
\[
 R(0)=1,\qquad R(1)=0,\qquad
 \left|\prod_{i=1}^b R(v_i)\right|+
 \left|1-\prod_{i=1}^b R(v_i)\right|\le1+\eta
                      \qquad (|v_i|\le1).                       \tag{MPG2}
\]
First use \(R(v)=(1-v)^\tau\) for \(0<\tau<1\), with the
principal power and zero at one. Its product has modulus bounded
by \(2^{b\tau}\) and argument of absolute value at most
\(b\tau\pi/2\) when nonzero. Its distance to \([0,1]\) tends
uniformly to zero as \(\tau\downarrow0\). The sum of the two
moduli is bounded by one plus twice that distance. Choose
\(\tau\) with slack and approximate this disk algebra function
uniformly by polynomials, correcting the two values by linear
interpolation. The product perturbation is uniformly small for
the fixed count, giving (MPG2).

## 2. Gluing with a common denominator

Put \(M_D=\sup_B S_{D,B}\), so \(s\le M_D\le s^2\) under
failure by individual costs and multiplication. First suppose
there are no identically unimodular \(a_i\). Use (GP3),
namely take the finite Blaschke product \(q(w)\) through all
the values \(a_i(\lambda_k)\) with \(\lambda_k\) the list
of zeros of \(p\), repeated with multiplicity. Thus
\(\deg q\le bD\) and \(c_i(z)=q(a_i(z))\in p A(\mathbb D)\).
For \(N=bn\) set
\[
     Q=q(w)^N,\qquad
     T=Q\prod_{i=1}^b R(c_i(z)/q(w)).
\]
Clearing the powers gives an algebra polynomial in \(q,c_i\).
Then
\[
    T\in J,\qquad Q-T\in p A,\qquad
    \|\,|T|+|Q-T|\,\|_{C(\mathbb T^2)}\le1+\eta.                \tag{MPG3}
\]
For the first property, each cleared factor contains
\(q(w)-q(a_i(z))\), a multiple of \(w-a_i(z)\) in the
algebra by rational division. For the second property
all nonconstant terms in the product contain some \(c_i\),
and the constant term is exactly one. For the last property
use \(|Q|=1\) on the torus and (MPG2).

For a slack \(\xi>0\) choose
\[
  U=1-FG\in p Q A,\quad \|U\|_\infty\le M_D+\xi,\qquad
  V=1-FB\in Q J,\quad \|V\|_\infty\le s+\xi,
                      \qquad \|G\|_\infty,\|B\|_\infty\le K .  \tag{MPG4}
\]
The first bound uses \(S_{D,bDN}\). The second uses
[Unions of graphs, (SGR1)](2026-12-26-sharp-cost-on-unions-of-graphs.md)
with at most \(bDN+b\) factors, since Blaschke denominators are
algebra units. Thus \(K\) is uniform for fixed \(D,b,\eta,\xi\).
Take \(U=Q U_1,\ V=Q V_1\). We have \(U_1\in p A,\ V_1\in J\)
and the norms are unchanged, since \(Q\) is inner. Define
\[
                    H=T U_1+(Q-T)V_1 .
\]
Then \(H\in p J\) by (MPG3) and
\[
                    \|H\|_\infty\le(1+\eta)(M_D+\xi).          \tag{MPG5}
\]
We verify that it is a residual at a single uniform budget.
Write \(D_1=U_1-V_1\), so \(Q D_1=F(B-G)\). A direct identity
gives
\[
       1=Q U_1+FG,\qquad
       D_1=F\big(U_1 B-V_1 G\big),\qquad
       1-H=F\big(B-T(U_1 B-V_1 G)\big).                     \tag{MPG6}
\]
Indeed \(H=V+T D_1\). Consequently the column on the right
has norm at most
\[
             K\big(1+2(1+\eta)(M_D+\xi)\big).
\]
No division by a small value of \(Q\) is used in this norm.
Equivalently, before taking any budget limit, whenever (MPG4)
holds with two norm bounds at most \(M\), the conclusion holds
with residual bound \((1+\eta)M\) and budget
\(K(1+2(1+\eta)M)\).

## 3. Boundary graphs and limits

For completeness include constant graphs \(a_i=\xi_i\in\mathbb T\).
In a singular unit sequence for (GR3) the corresponding
indicators of \(w=\xi_i\) are reducing projections on the
analytic closure: take the strong limit of
\(((1+\bar\xi_i w)/2)^n\) separately for each law. On each
such subspace the row has the disk inverse of \(F(z,\xi_i)\)
of uniformly bounded norm. Thus the norm of the projection
of \(x\) is at most this bound times \(\|M_F^*x\|\). Deleting
the factor changes the projection norm by \(o(1)\), since in
the remaining ideal closure the closure of the range of multiplication
by that factor means precisely the vectors vanishing on the
atom. To see the latter, multiply by
\((w-\xi_i)/(t w-\xi_i)\) and let \(t\uparrow1\) by dominated
convergence. The norm bound of these multipliers on the
torus stays bounded. Repeat at most \(b\) times and pass to a
subsequence with fixed remaining count. If the count is zero
the single \(p\) constraint has cost at most \(s\). This gives
the upper bound \(M_D\) for the full family under failure,
by (GR3), (MPG5) and arbitrary positive slacks. The boundary
argument need not preserve the specific finite budget of (MPG6).

The reverse supremum inequality follows by constant interior
graphs, with repetitions to reach the degree bound if needed
since imposing a smaller ideal can only increase the cost.
The quadratic comparison follows by (GR3) and monotonicity.
Uniform division makes all coefficients zero. This proves
(MPG1). As a consequence of (DG1), when \(s>1\) we have
\(\sup_{D,b} S_{D;b}^{\rm gr}\le s^2/\sqrt{1+t_0^2}\)
with the original \(t_0\) from (DG11). The proof gives no
equality between that supremum and \(s\).
