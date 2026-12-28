# Exact division on a porous set of directions

26 December 2026, approximation track. **The zero-width estimate
can be made exact in the weighted Hardy closure.** The row can
have any fixed length. The constants are uniform in the root
degree and in the inner function. The proof works by approximating
an exterior product. The error is used to bound the norm of an
exact solution, so it only has to be bounded, not arbitrarily small.

We use the slot rule and the two division inputs of
[Porous directions](../../output/pdf/porous-directions-and-weighted-corona-division.tex)
(PA), the [higher martingale identity](2026-12-26-higher-martingale.md)
(HM), and [the variable parameter labels](2026-12-26-fine-angular-extension.md)
(FE2). We recall all uses below. The power transfer (11) of Moving
fibers is not needed.

## 1. Statement

Let \(\nu\) be any probability supported on a compact \(a\)-porous
subset \(E\) of the unit circle, \(a>0\). Take \(z\) Haar and \(x\)
of law \(\nu\) independently, and \(w\) uniform among the roots
of \(w^d=\varphi(z)x\) for a disk inner \(\varphi\) and integer
\(d\ge1\). Denote this probability by \(\mu\), and the closure of
the bidisk algebra in \(L^2(\mu)\) by \(\mathcal H_\mu\). For
\(F\in A(\mathbb D^2)^{1\times m}\) satisfying
\(\delta\le |F|\le1\) on the closed bidisk, we have
\[
 \boxed{\quad
 h(z,w)=\sum_{r=0}^{d-1} w^r h_r(z),\quad
 \sum_{r=0}^{d-1}\|h_r\|_{H^2_z}^2\le1
 \quad\Longrightarrow\quad
 FG=h,\quad G\in\mathcal H_\mu^m,\quad
 \|G\|_\mu\le C_{m,\delta,a}.\quad}                              \tag{XP1}
\]
The target norm here is exactly its \(L^2(\mu)\) norm by root
orthogonality. In particular this includes 1. The solution can be
chosen linearly on this target space by taking the minimum norm
one. It is not asserted here that the same bound holds for every
target of unit norm in the whole closure.

If \(\varphi\) is constant, the measure is a product. Use that
the \(w\)-support misses an arc. Analytic polynomials are dense
in its continuous functions by polynomial approximation on a
proper closed subset of a circle (or approximate \(1/w\) there
and use trigonometric polynomials). Use bounded, measurable disk
inverses in \(z\) for each \(w\) from disk corona, chosen by
a finite cover of the \(w\)-circle and correction by the nearby
pairing. Multiplying the input by that column gives the claimed
solution in \(L^2_w(H^2_z)\), which is this closure. Assume
\(\varphi\) nonconstant henceforth.

## 2. An exact ambient inverse with well controlled partial sums

We can take \(E=\operatorname{supp}\nu\). Use the cut in a gap
of \(E\), and write \(w_x=\xi x^{1/d}\), with \(\xi^d=\varphi(z)\),
using the uniform roots. At each \(x\), the orthonormal root
basis \(w_x^r,\ 0\le r<d\), identifies the fiber space with
\(d\) copies of \(L^2_z\). Write \(|f|_x\) for its Hilbert norm.
Use the bilateral Wold decomposition
\(\bigoplus_{n\in\mathbb Z}\varphi^n K_\varphi\) in each copy,
and denote the slot projections by \(P_J\), for an index set
\(J\). Slot \(n\) of a product Hardy function has \(n\ge0\)
and is an analytic polynomial in \(x\) of degree at most \(n\)
in this basis. Conversely each such slot belongs to
\(\mathcal H_\mu\), by writing \(x^j\varphi^n=w^{dj}\varphi^{n-j}\)
there and approximating the remaining \(z\)-coefficients in
\(H^2_z\). For a general product Hardy function this rule holds for Haar-a.e.
angle. For functions approximable uniformly in boundary essential
supremum by polynomials in \(w\) with bounded analytic coefficients
of \(z\), it holds on every angular fiber, by direct substitution
and passage to the limit. This includes all fixed-cell products used
below after clearing their negative powers of \(\varphi\).
A product Hardy function divided by \(\varphi^k\) starts
in slot \(-k\) and has angular degree at most \(n+k\) at slot \(n\).
Multiplication of two bounded analytic factors after such divisions
adds the lower bounds, with a possible extra nonnegative carry.
The rule is valid on \(H^2\) inputs by continuity.

Take a positive integer \(l\) to be fixed below. Recall the
inverse supplied by [021, Theorem A] and PA (16). It gives
\(\mathcal Y_v(z,s)\), polynomial in \(s\) of degree \(<2d\),
uniformly bounded on the unit circle, with coefficients in
\(\bar\varphi H^\infty_z\) and
\[
        F(z,w_v)\mathcal Y_v(z,w_v)=1
                       \quad\text{for a.e. }(z,\xi,v).
\]
The formula is \((\varphi v)^{-1}\mathcal T_d Z(z,v)\) of HM,
where the matrix inverse need not commute with the cyclic shift.
On the chain partitions \(\mathscr P_p\) of PA with cells of
diameter at most \(2^{-p}\), let \(Y_p(z,s,x)\) be the conditional
mean of \(\mathcal Y_v(z,s)\) on the cell containing \(x\).
All these polynomials have the same bounds. Put \(d_p=Y_p-Y_{p-1}\).
Use \(p=0\) for the single initial cell (a fixed finite number of
initial levels may be absorbed there). In expressions at \(x\), set
\(s=w_x,\ R=F(z,w_x),\ e_p=1-RY_p\), and set
\[
 H_0=(1+e_0+\cdots+e_0^l)Y_0,\qquad
 H_p=\left(\sum_{i=0}^l e_p^i e_{p-1}^{l-i}\right)d_p,\qquad
                        A_j=\sum_{p=0}^j H_p.                  \tag{XP2}
\]
The identity (HM1) gives \(A_j=(1+e_j+\cdots+e_j^l)Y_j-D B_j\),
where \(D=\iota_R\) and
\[
 B_j=\sum_{p=1}^j
 \frac{P(e_p)-P(e_{p-1})}{e_p-e_{p-1}}Y_{p-1}\wedge d_p,
                          \qquad P(t)=1+\cdots+t^l .
\]
Use the polynomial divided difference even at equal arguments.
The coefficient bounds (HM3) apply before evaluating \(s=w_x\).
For each fixed \(z,\xi\), martingale orthogonality at fixed \(s\)
and the one-dimensional Sobolev estimate on the arc of length
\(2\pi/d\) give convergence in \(L^2_\nu\) of the coefficients
of \(B_j\) as formal polynomials in \(R\), uniformly on that arc
in the sense of the squared supremum norm. The predictable terms
are martingale transforms and the rest are bounded by a constant
times sums of squares of increments, as in (HM2). The same arc
argument applies to the \(Y_j\), whose limit evaluated at \(w_x\)
is \(\mathcal Y_x(z,w_x)\) by martingale convergence. Consequently
\[
         A_j\longrightarrow A\quad\text{in }L^2(\mu)^m,\qquad
         F A=1,\qquad
         \mathbb E_\nu |A(z,\xi x^{1/d})|^2\le C_l
                     \quad\text{for a.e. }z,\xi .                \tag{XP3}
\]
Here and below the constants can also depend on \(m,\delta,a\).
In particular
\[
                          \|A h\|_\mu\le C_l .                   \tag{XP4}
\]
Indeed for fixed \(z\), on each of the \(d\) arcs with endpoints
given by the cut and the roots, bound the supremum squared of \(h\)
by a constant times the normalized arc integral of
\(|h|^2+d^{-2}|\partial_\theta h|^2\). Average the bounds over
the \(d\) roots. The arcs partition the circle, and Plancherel in
\(w\) bounds the result by \(C\sum_r|h_r(z)|^2\). Use (XP3).
The argument includes \(d=1\).

## 3. One algebra inverse with a product norm bound

First take polynomial \(h_r\). There exists a column
\(V\in A(\mathbb D^2)^m\) with
\[
                    FV=h,\qquad \|V\|_{L^2(dm_2)}\le C.          \tag{XP5}
\]
Indeed ordinary product Hardy division, PA Input I, gives a
solution with this norm. Also \(F\) has an algebra inverse \(V_0\)
of possibly very large norm, by the maximal ideal space of
the bidisk algebra. Approximate the Hardy solution in product
norm by a polynomial column \(U\). Take \(V=U+V_0(h-FU)\)
with the approximation sufficiently close for this individual
\(V_0\), losing at most 1 in the bound. No supremum norm bound
on \(V\) is used in the uniform estimates.

For fixed \(M\ge1\),
\[
               \sup_{x\in\mathbb T}|P_{<M}V|_x\le C\sqrt M.      \tag{XP6}
\]
In fact the slot vector is a polynomial of angular degree \(<M\)
and has \(L^2_x\) norm bounded by (XP5) when \(x\) is Haar.
Apply Cauchy–Schwarz to the coefficients. For clarity, using
\(V\) in the algebra ensures both that (XP6) refers to its
actual values and that \(A\wedge V\) is a well-defined \(L^2(\mu)\)
bivector, even though the norm of that product need not be
uniform.

## 4. The low-slot error improves with the order

Write \(k=l+1\), and let \(N\ge1\). At \(x\) in each cell and
for every \(p\ge2\), we have
\[
        |P_{<2N}(H_p\wedge V)|_x
                       \le C_l \sqrt N\,(N2^{-p})^l.             \tag{XP7}
\]
As usual the estimate is for a.e. \(x\); the same proof works
where the root and mean identities have representatives.
Each \(H_p\) starts in slot \(-k\). Thus the input \(V\) may be
projected to slots \(<2N+k\) before multiplying. In \(e_p\) and
\(e_{p-1}\) write
\[
  1-RY_j=
     \mathbb E_{v\in I_j(x)}\big[
      (F(z,w_v)-F(z,w_x))\mathcal Y_v(z,w_v)
       + F(z,w_x)(\mathcal Y_v(z,w_v)-\mathcal Y_v(z,w_x))
                              \big] ,
                    \qquad j=p,p-1 ,
\]
where the mean is normalized on the indicated cell. Cut off all
row occurrences smoothly in \(w\) through degree \(d(2N+k+1)\)
with support through twice this degree. The change in any one
row starts in slot at least \(2N+k+1\) even at \(w_v\), since
\(w_v\) is \(w_x\) times a scalar phase, with the same choice
of \(\xi\). All column factors together lose at most \(k\) slots.
The projected product is therefore unchanged. The cutoff row
has a uniform supremum bound. Bernstein for it and for the
polynomial extension of \(\mathcal Y_v\) gives supremum bound
\(C_l N2^{-p}\) for each displayed mean after cutoff. The angles
of \(w_v,w_x\) differ by at most \(C_a 2^{-p}/d\), by the cut
in a fixed gap. Multiply the bounds, use the bounded \(d_p\),
and apply (XP6) with \(M=2N+k\). This proves (XP7).

On any set of slots \(n<2N\), (XP7) sums geometrically over
\(p>j\). The sum represents the projected difference between
\(A\wedge V\) and \(A_j\wedge V\) by (XP3) and boundedness of
\(V\) for the individual test. In particular
\[
  |P_{[N,2N)}((A-A_j)\wedge V)|_x
                    \le C_l\sqrt N\,(N2^{-j})^l\qquad(j\ge2).   \tag{XP8}
\]

## 5. Producing a physical bivector on the support

Take the exponent \(0<\beta<1\) from (FE2). Fix
\(\gamma=\beta/8\), and choose the integer \(l\) large enough
that \(\gamma l\ge3\). For each sufficiently large dyadic
\(N=2^s\) put
\[
       j=\lceil(1+\gamma)s\rceil,\quad M=2^j,\quad
                  c=N/(8M),\quad K=\lfloor M/32\rfloor .
\]
Then \(C_k c^{-2/\beta}\le K\le M/16\) for large \(N\).
Indeed \(c^{-2/\beta}\le C N^{1/4}\), whereas \(K\gtrsim N\).
Use (FE2), with parameter \(k\) in place of \(l\) there, on
the level \(j\) cells \(I\). This gives polynomials \(L_I\)
with powers in \([k+1,N/8]\) and
\[
    \sup_{x\in E}|L_I(x)-{\bf1}_I(x)|
                    \le C_k e^{-\alpha' N^{\beta-\gamma}}.      \tag{XP9}
\]
Here \(c K^\beta\gtrsim N^{\beta-\gamma}\), and conjugation
gives the negative-power version. There are at most \(C_a M\)
cells because their mutual distances are at least a fixed multiple
of \(1/M\). We do not bound the labels off \(E\).

On each \(I\), keep the conditional coefficients in (XP2) through
level \(j\) fixed to those of the cell and its ancestors, with
\(s=w\) as the polynomial variable and \(R=F(z,w)\). This gives a
field \(A_{j,I}(z,w)\) with
\[
      \varphi^k A_{j,I}\in H^\infty(\mathbb D^2)^m,\qquad
                 \|\varphi^k A_{j,I}\|_\infty\le C_l(1+j)
\]
by the finite sum. Define the block
\[
      D_I=P_{[N,2N)}(A_{j,I}\wedge V).
\]
In the root basis its angular powers at slot \(n\) lie between
0 and \(n+k\). The product Haar norm of the block is at most
\(C_l(1+j)\), by (XP5) and the bound just proved. Split it into
\(D_I^-\) of powers at most \(N/2\) and \(D_I^+\) of the other
powers, by ordinary angular Fourier projection. Both pieces
have product norm at most the same bound, and so
\[
            \sup_x (|D_I^-|_x+|D_I^+|_x)
                         \le C_l(1+j)\sqrt N                     \tag{XP10}
\]
by Cauchy–Schwarz as in (XP6). The degree bound applies to
the entire direct sum of the slots. There is no factor from
the number of roots.

Put
\[
         B_N=\sum_I\big( L_I D_I^-+\overline{L_I}D_I^+\big).
\]
All powers at slot \(n\) are now between 0 and \(n\). For the first
piece the upper bound is \(N/2+N/8\le n\); for the second,
the shift down is at most \(N/8\) and at least \(k+1\).
Thus \(B_N\) is physical. Combining (XP8)–(XP10) gives
\[
 \begin{split}
 \|P_{[N,2N)}(A\wedge V)-B_N\|_\mu
   &\le C_l\sqrt N\,(N/M)^l
      + C_l M(1+j)\sqrt N\,e^{-\alpha' N^{\beta-\gamma}}\\
   &\le C_l N^{-2}.                                              \tag{XP11}
 \end{split}
\]
In this comparison the actual \(A_j\wedge V\) at \(x\in I\)
is evaluated by the field from that cell. Projection in the
slots commutes with multiplication by its scalar angular
indicator. The estimates of \(D_I^\pm\) are made *before*
multiplying by the labels.

For the finitely many earlier slots, including all negative
ones, put the approximant equal to zero. Indeed \(A\) starts
in slot \(-k\), and below the fixed first dyadic threshold the
norm of \(A\wedge V\) is bounded in terms of the fixed parameters:
use (XP7) for the tail \(p>2\) and (XP6) and the fixed supremum
bounds for the first terms. By (XP11) the sum
\(B=\sum_N B_N\) converges in the physical closure. To see
convergence, \(A\wedge V\in L^2(\mu)\) for this individual test,
its projected blocks are orthogonal, and the errors are summable.
We have proved
\[
                   \|A\wedge V-B\|_\mu\le C_{m,\delta,a}.        \tag{XP12}
\]
There is no need for a uniform bound on \(\|B\|_\mu\) itself.

## 6. Returning to the exact equation

Use \(D(A\wedge V)=(F A)V-A(FV)=V-A h\) and \(D^2=0\).
The desired column is
\[
                   G=V-D B=A h+D(A\wedge V-B).
\]
It is physical by the first expression and satisfies \(F G=h\)
exactly. Its norm is uniformly bounded by the second expression,
(XP4), (XP12) and \(\|D\|\le1\) pointwise. This proves (XP1)
for polynomial coefficient targets. The kernel of multiplication
by \(F\) on \(\mathcal H_\mu^m\) is closed. Project the solutions
orthogonally off the kernel to obtain a unique linear right inverse
on those polynomial targets, still with the stated bound. Continuity
gives all the targets of Section 1.

In particular the estimate for target 1 means a single fixed
budget with zero infimum of the residual over algebra columns
(enlarge the budget by 1 for approximation). This conclusion
concerns the indicated singular measures, with domination also
allowed at the cost of the square root of the domination constant.
The exactness is in the Hilbert space, not an assertion of
uniformly bounded holomorphic division on the bidisk. In (XP9)
the growth outside \(E\) may be exponential. Adding even a
positive Haar background requires an additional argument for
this proof. Nothing in the reasoning controls the limit as
the porosity tends to zero.

