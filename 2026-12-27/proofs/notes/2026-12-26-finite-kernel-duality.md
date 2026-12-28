# Finite kernel duality for the two costs

26 December 2026. Use [A finite rectangle](2026-12-26-a-finite-rectangle-test.md),
including the vector notation (FR1). All budget parameters are
ordinary norms, not squared norms. The conclusions below are exact
at finite height. No uniform bound on the inverse cost is inferred.

## 1. A truncated transfer identity

For an arbitrary polynomial row \(P=\sum p_{ij}z^i w^j\) of
\(w\)-degree at most \(e\), let
\[
       \sigma_h(P)=\min_{t=1}\left\|\sum_{i<h,j\le e}
                                          v_{ij}\otimes p_{ij}^*\right\|.
\]
The minimum uses (FR1). Write \(\equiv_h\) for comparison of
coefficients of \(z^i\) through \(i=h-1\), and on kernels
compare these coefficients in both \(z,\bar a\) independently.
For \(s\ge0\) the following are equivalent.
\[
\begin{array}{rl}
 &s\le\sigma_h(P),\\
 &P(z,w)P(a,b)^*-s^2\equiv_h
       (1-z\bar a)A(z,w)A(a,b)^*+(1-w\bar b)B(z,w)B(a,b)^*,\\
 &P G\equiv_h s,\qquad G\text{ a Schur column on the bidisk}.
\end{array}                                                       \tag{FD1}
\]
The second condition asks for polynomial rows \(A,B\) of degrees
bounded by \((h-1,e),(h-1,e-1)\) and lengths at most
\(h(e+1),he\), with \(B\) empty if \(e=0\). A rational column
with a contractive transfer realization of total state dimension
at most \(h(2e+1)\) is sufficient in the third condition. Its
norm bound is on the open bidisk.

In the finite real vector space of Hermitian coefficient arrays,
the right sides in the second condition form a closed convex
cone. They are the image of two arbitrary positive matrices under
the indicated shifted differences and truncation. With any
\(0<c<1\), pairing the output with the diagonal weights
\(c^{i+j}\) controls the two traces from below by a strictly
positive multiple of their sum. Indeed each forward step
multiplies a weight by \(c\) or leaves the box. Thus convergence
of outputs gives bounded input matrices and a convergent
subsequence. Use the real pairing \((X,Y)\mapsto\operatorname{tr}(X^{\mathsf T}Y)\)
on Hermitian matrices, which pairs corresponding entries without
conjugation. The positive cone is self-dual also for this
pairing. A functional is nonnegative
on this cone just when its matrix satisfies the two shift
inequalities (FR1) without normalization. The first already
implies positivity, by telescoping until the shifted matrix is
zero. A nonzero such matrix has \(t>0\), by both diagonal
inequalities. With Gram entries \(v_{ij}^*v_{kl}\), the indicated
pairing against the left side gives exactly
\(\|\sum v_{ij}\otimes p_{ij}^*\|^2-s^2t^2\).
This proves the first equivalence by separation.

In the second condition compare the row coefficient vectors of
\((s,A,B)\) with those of \((P,z A,w B)\) on the rectangle.
Their two Gram matrices agree. The isometry between their
spans extends by zero to a contraction \(\mathcal U\) acting
on rows from the right, with
\[
    (s,H)\equiv_h (P,H\Delta)\mathcal U,\qquad H=(A,B),\quad
           \Delta=\operatorname{diag}(zI_A,w I_B).
\]
Split the blocks by the displayed two entries on each side.
Substitution gives the formula
\[
  G=\mathcal U_{11}+
      \mathcal U_{12}(I-\Delta\mathcal U_{22})^{-1}
                   \Delta\mathcal U_{21}.                        \tag{FD2}
\]
Inverting is legitimate on the open bidisk and preserves
divisibility of analytic remainders by \(z^h\).
For any row \(x\), put
\(u=x\mathcal U_{12}(I-\Delta\mathcal U_{22})^{-1}\).
Then \((x,u\Delta)\mathcal U=(xG,u)\) proves contractivity.

Conversely, for any (FR1) matrix use (FR5) and \(y\) in (FR6).
A Schur column \(G\) with \(PG=s+z^h E\) has bounded analytic
\(E\), by the disk Schwarz lemma in \(z\) for \(PG-s\).
Dilate both variables by \(r<1\) before evaluating at
\((z,W(z))\). The dilated identity acts on the Hardy space
by bounded multipliers with the column norm at most one.
On taking adjoints at \(y\), the remainder vanishes since
\(M_z^{*h}y=0\). Thus
\(s\|y\|\le\|M_{P(rz,rW(z))}^*y\|\).
The polynomial multiplier converges in norm as \(r\uparrow1\).
This gives the first condition and uses no boundary evaluation
of a general Schur column on singular laws.

## 2. Two scalar parameters

In the previous notation
\[
 \boxed{\displaystyle
 C_h(F)^{-1}=\sigma_h(F),\qquad
 R_{h,K}(F)^2=\sup_{M>K}
       (1-K^2/M^2)\,[1-\sigma_h((MF,z))^2]_+ .}                  \tag{FD3}
\]
In fact for \(p,a\ge0\)
\[
     (p-Ka)_+^2=\sup_{0<u<1}
           (1-u)[p^2-K^2a^2/u]_+.
\]
When \(0<Ka<p\) take \(u=Ka/p\), and use limits or zero in
the other cases. Now take the supremum over (FR1), interchange
the two suprema, use homogeneity and \(u=K^2/M^2\). Since
\(p^2=t^2-\|v_{10}\|^2\), the remaining minimum is exactly
the second row test in (FD3). The argument covers \(h=1\).

At optimality the two positive matrices in (FD1) are orthogonal
in this pairing to the respective two Gram differences at
**every** minimizing (FR1) matrix. In particular
\[
 \sum_{ij} Dv_{ij}\otimes A_{ij}^*=0,\qquad
 \sum_{0\le i<h,\,0\le j<e} Lv_{ij}\otimes B_{ij}^*=0,                          \tag{FD4}
\]
where the second sum runs over all \(i<h\) and \(0\le j<e\).
Here \(D,L\) denote the defects in (FR5), and \(A_{ij},B_{ij}\)
are row coefficients. This follows from the two nonnegative
squared norms summing to zero. If for one \(|w|=1\) the
lower triangular block Toeplitz row \(P(J_h,w)\) has
\(P(J_h,w)P(J_h,w)^*\succ s^2 I_h\), then
\(\operatorname{rank}D\le he\) at the optimum \(s=\sigma_h(P)\).
Indeed summing the first kernel difference after shifts in \(z\)
gives
\[
   [A_i(w)]_{i<h}[A_i(w)]_{i<h}^*
                 =P(J_h,w)P(J_h,w)^*-s^2 I_h .
\]
The \(h\) coefficient rows evaluated at \(w\) are independent,
so the full coefficient array of \(A\) has rank at least \(h\).
Apply (FD4). Here \(J_h\) denotes the forward shift on \(h\)
coefficients. If \(e=0\) this strict inequality at the optimum
is impossible, consistently with the rank assertion.

Finally for **every** unitary extension in (FR5) the vector
\(y\) of an optimal matrix satisfies, with \(\Pi_h\) the
projection onto the first \(h\) coefficients,
\[
      \Pi_h M_{P(z,W)} M_{P(z,W)}^* y=s^2 y .                     \tag{FD5}
\]
Indeed every unit vector supported in those coefficients is
itself admissible for (FR1) via its two adjoint orbits. Hence
the compressed product is at least \(s^2 I\) and \(y\) attains
its lower bound. This uses only the commuting analytic
multipliers, not a simultaneous choice of their extensions.

## 3. Equivalent decomposition on the product Hardy space

Use \(\mathcal H=\mathbb C^h\otimes H^2_w\), \(Z=J_h\otimes I\),
\(W=I\otimes M_w\), and \(\partial_U X=X-U X U^*\).
If \(Q=P(Z,W)P(Z,W)^*\) then (FD1) holds precisely when
\[
     Q-s^2 I=X+Y,\qquad \partial_W X\succeq0,\quad
                                      \partial_Z Y\succeq0 .       \tag{FD6}
\]
The operators are bounded self-adjoint. Necessity holds with
\(Y\) supported on \(w\)-degrees below \(e\) and
\(\partial_W X\) on degrees at most \(e\). Thus one may also
look for a single matrix \(Y\) on the first \(he\) coordinates
subject to
\[
 \partial_Z Y\succeq0,\qquad
 \partial_W Y\preceq P(Z,W)(I-WW^*)P(Z,W)^*
                                      -s^2(I-WW^*) .              \tag{FD7}
\]
The middle projection acts diagonally on the input components.
Both constraints are finite with the indicated support. The
support of \(Y\) throughout this paragraph means zero on the
orthogonal complement, with range in the indicated space.

For the proof let \(A_c,B_c\) be the coefficient maps from the
constant component spaces to \(\mathcal H\) of the respective
rows in (FD1). Put
\[
  X=\sum_{l\ge0}W^l A_c A_c^* W^{*l},\qquad
  Y=\sum_{k=0}^{h-1}Z^k B_c B_c^* Z^{*k}.
\]
The first sum defines a bounded positive operator by multiplication
by a one-variable matrix polynomial, and converges strongly.
Now apply \(\partial_Z\partial_W\) to the claimed sum identity.
This gives exactly the kernel coefficient identity, since
\(P(Z,W)\) commutes with both shifts in the rectangular sense.
Both differences are injective, by nilpotence or purity of the
shift, proving necessity. Conversely for arbitrary operators in
(FD6), factor the two positive differences as coefficient maps
times their adjoints. Each coefficient row map into the scalars
has norm at most the square root of the operator norm of the
corresponding difference. The resulting row series converge on
the open bidisk and are polynomials in \(z\) of degree at most
\(h-1\). Applying the two differences to (FD6) gives the second
line of (FD1) with these Hilbert rows, initially without degree
bound in \(w\). The same isometry and (FD2) now use all \(w\)
coefficients and closures of spans, giving a Schur column.
Section 1 produces finite polynomial rows again. Finally (FD7)
is obtained by substitution.

The separate positivity of \(Q-s^2 I\) is necessary. The
decomposition (FD6) does not follow by just assigning halves
of that operator to the two terms. For example already for
\(P=1+c zw,\ 0<c<1,\ h=2\), take \(0<s\le 1-c\). The inverse
\(s/P\) is Schur. Yet in the two-dimensional compression to
\(1,zw\), either difference of \(Q-s^2 I\) has matrix
\(\begin{pmatrix}1-s^2&c\\c&c^2\end{pmatrix}\), with negative
determinant. This separates that particular trial from (FD6).

## 4. Numerical checks of the realization

The reproducible NumPy calculation
[verify_rectangle_20261226.py](../../tmp/pdfs/verify_rectangle_20261226.py)
checks (FR5)–(FR6) on twelve examples with heights 2 through 5,
including singular Gram differences and zero second defect.
It factors the differences directly, extends the partial
isometry by singular value decomposition, and tests the
intertwining, the adjoint norm on polynomial parents with gap
at least \(1/2\), and boundary unitarity at nine angles.
With seed 524123 the maximum orbit error was below
\(1.6\cdot10^{-15}\), the largest sampled unitarity error below
\(5.4\cdot 10^{-12}\). These are checks of the finite algebra
only. The equivalence and quantifiers above use no numerical
assumptions.

