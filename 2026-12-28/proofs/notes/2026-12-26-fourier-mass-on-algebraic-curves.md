# Fourier mass on algebraic curves

26 December 2026. An unconditional strengthening of
[Weak correlation](2026-12-26-weak-correlation-on-every-root-rectangle.md).
All data below are on the closed bidisk with the original
length and lower bound, \(\delta\le |F|\le1\). We give a
version for (3) and another for the simultaneous two-axis
dual test (19) of
[Moving fibers](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex).
The distinction between their moment conditions is essential.

For any fixed integer \(d\ge1\) set
\[
 {\cal C}_d(R)=\sup_{\substack{0\ne Q\in\mathbb R[X,Y]\\\deg Q\le d}}
       \sum_{(k,l)\ne(0,0),\ Q(k,l)=0}|\widehat R(k,l)|.
\]
Use Euclidean norms for rows. In particular all affine lines
are included, with every direction and translation.

## 1. Statements

For **each** \(K>0,\ \epsilon>0\) the supremum of \(b_K\)
over all parents and \(\mathcal P_z\) is unchanged with
the following restrictions on the parent density in (3):
\[
       \rho>0\text{ trigonometric polynomial},\quad
       p(w)=\int\rho(z,w)dm(z),\qquad
          {\cal C}_d(\rho-p)\le\epsilon\sqrt{\min p}.             \tag{FAC1}
\]
Here \(\rho\,dm_2\in\mathcal P_z\), and the degree and
density restrictions with any fixed divergent envelope
and arbitrarily large \(N\) are retained. In the origin
subclass one has the corresponding assertion with \(p=1\).
The same restrictions also work on the torus before
passing to the curves. The conclusions (WR1)–(WR3)
with any prescribed exponent \(q>2\) and tolerance can
be imposed at the same time.

For the dual statement, write \(M_*\) for the supremum
over the parents of the infimum uniform inverse norm in
the algebra. Fix any \(1\le r<\infty\) and prescribed
\(d,\epsilon>0\) with \(d\) integral. Use a positive
trigonometric density \(\rho\) with **both** marginal
densities 1, and a row trigonometric polynomial \(V\)
annihilating all analytic columns under bilinear integration
against Haar. Require
\[
                        {\cal C}_d(\rho)+{\cal C}_d(V)<\epsilon.
                                                                   \tag{FAC2}
\]
Then
\[
 \boxed{\quad
 \inf_{F,\rho,V}
 \max\left\{\sup_z\|E(z,\cdot)\|_{L^r(\rho(z,\cdot)dm)},
            \sup_w\|E(\cdot,w)\|_{L^r(\rho(\cdot,w)dm)}\right\}
              =1/M_*,\qquad E=F-V/\rho .
       \quad}                                                     \tag{FAC3}
\]
One may also demand that each nonconstant frequency
of either polynomial has **both** absolute coordinates
larger than an arbitrary prescribed integer, and that
\(V\) annihilate columns after arbitrary negative shifts
up to this integer in both variables. Under failure, the
same two-axis tests may take \(r\to\infty\) through finite
exponents. The two-coordinate conditional norm requirement
was already available in [066, Theorem 2] of the
[collection](../../output/pdf/bidisk-corona-2026-12-24/proof-map.md).
The additional condition here controls every affine line
and indeed every curve in the statement, and the parent
and row lengths require no augmentation.

## 2. Dispersing one finite list of frequencies

We use the following elementary construction. Fix a finite
list of nonzero integers \(j\). Write \(B(u)=(u-r_0)/(1-r_0u)\)
with \(0<r_0<1\) fixed. For all the listed \(j\) the circle
function \(B(u)^{nj}\) has Fourier coefficients bounded by
\(C n^{-1/3}\), and the sum of their absolute values outside
\([-C_0n,C_0n]\) is at most \(C e^{-n}\) with \(C_0\)
sufficiently large. To check the first assertion use the
phase proof of (WR5), cutting out neighborhoods of radius
\(n^{-1/3}\) around \(0,\pi,2\pi\). The absolute second
derivative of the full phase on the remaining intervals is
at least \(c n^{2/3}\). The portion with derivative below
\(n^{1/3}\) in absolute value has length \(O(n^{-1/3})\).
Integrate by parts with monotone derivative on the other
pieces. For the tail use Cauchy's coefficient bound on
one circle of radius strictly between 1 and \(1/r_0\)
for positive \(j\), and conjugation on the unit circle
for negative \(j\).

Put \(L=(d+1)(d+2)/2\) and fix an integer \(h>3(L-2)\),
at least two. For each \(n\) there is a \(2\times h\)
matrix \(A\) of **positive integer** entries, injective
on the box \(\mathcal B=[-C_0n,C_0n]^h\cap\mathbb Z^h\),
such that for any curve of degree at most \(d\) in the
definition, any translate \(v+A\mathcal B\) has at most
\[
                         (2C_0n+1)^{L-2}                         \tag{FAC4}
\]
points on it. Round the box size upwards to an integer if
necessary. Indeed for each \(L\) affinely independent
points in the box, require their projected points to have
nonsingular evaluation matrix on the \(L\) monomials of
total degree at most \(d\). This determinant is a nonzero
polynomial in the entries of \(A\). An affine projection
can take those points to any prescribed set of \(L\)
points, and translation of the output preserves nonsingularity.
An example of a nonsingular set is the integer triangle
\(i,j\ge0,\ i+j\le d\), by successive division by
\(Y,Y-1,\ldots\) of a vanishing polynomial. Require
injectivity by the corresponding nonzero squared-distance
polynomials. The product of finitely many nonzero polynomials
cannot vanish throughout the positive integer grid, by
induction on the number of variables. The preimages of
the points of any one curve must now lie in an affine
space of dimension at most \(L-2\). Some coordinate
projection of that dimension is injective there, giving
(FAC4).

Write the columns of \(A\) as \((p_i,q_i)\) and take
\[
             D(z,w)=\prod_{i=1}^h B(z^{p_i}w^{q_i})^n .
\]
This is an algebra contraction unimodular on the torus.
Replace \(D^j\) there by the product \(W_j\) of the
individual truncated Fourier series above. Use
\(W_{-j}=\overline{W_j}\) and \(W_0=1\). The uniform
error is \(O(e^{-n})\), for fixed \(h\) and list.
By injectivity each coefficient in the product is at most
\(C^h n^{-h/3}\). Consequently for **every** translate
of the spectrum of \(W_j\), \(j\ne0\), the sum of the
absolute coefficients on any of our curves is
\[
                           O(n^{L-2-h/3})=o(1),                 \tag{FAC5}
\]
even including the origin. No control of the size of the
entries of \(A\) is required.

## 3. Retaining the weighted budget

Begin with a fixed positive polynomial density \(P\)
in \(\mathcal P_z\) with second marginal \(p_0\).
As in Section 2 of Weak correlation these suffice. Take
the first indices \(a\ne0\) occurring in \(P\) for the
list in Section 2 here. For each fixed \(n,A,D\) and
a much larger \(M\), put
\[
   \pi_M=(z^M D(z,w),w^M),\qquad
   \rho(z,w)=\sum_{a,b}\widehat P(a,b) z^{Ma}w^{Mb}W_a(z,w).
                                                                    \tag{FAC6}
\]
For large \(n\) this is positive by uniform approximation
to \(P\circ\pi_M\). Since in \(P\) all terms with \(a\ne0\)
have \(ab<0\), their frequencies remain strictly mixed
for sufficiently large \(M\). The terms with \(a=0\)
give precisely \(p(w)=p_0(w^M)\). Thus we have exact
normalization, the required moment condition and (FAC1)
by (FAC5), since \(\min p_0>0\) was fixed. The kernel
\(\rho-p\) has sums of absolute Fourier coefficients in
each row and each column \(o(1)\) by the line case, and
bounded Hilbert–Schmidt norm by the uniform upper bound.
The Schur test, then interpolation of the singular values
as in (WR8), give all the stated correlation bounds
upon taking \(n\) large enough. Use the identical finite
Fourier argument from Section 4 there on root rectangles.

Here \(\pi_M\) is generally **not** a group covering.
Nevertheless for fixed \(n,A,D\) we have
\[
    \lim_{M\to\infty} b_K\big(F\circ\pi_M,
                       (P\circ\pi_M)dm_2\big)=b_K(F,P\,dm_2).     \tag{FAC7}
\]
Use the same infimum for the finite positive measures
on the left, without normalizing. Haar pushed forward by
\(\pi_M\) tends weakly to Haar, since each nonconstant
character gives a fixed continuous factor times a
frequency tending to infinity. This and pullback of fixed
columns with slack prove the upper bound. For the opposite
bound take near-minimizing columns \(G_M\) along a lower
limit. They are bounded in unweighted second norm by
the fixed positive minimum of \(P\). On a subsequence
the functionals
\[
        T\longmapsto\int (T\circ\pi_M)^*G_M(P\circ\pi_M)dm_2
\]
converge on a countable uniformly dense family of
continuous columns, hence on all of them. The limit has
norm at most \(K\) in \(L^2(P\,dm_2)\) by Cauchy–Schwarz
and weak convergence of the pushforwards. Represent by
a column \(G\) there. Use the test \(T=u^a v^b/P\) in
each entry, in the old variables \(u,v\). If \(a<0\)
or \(b<0\), the corresponding coefficient of \(G\)
vanishes. In fact \((u^a v^b)\circ\pi_M\) has a fixed
torus factor \(D^a\) times the character at \((Ma,Mb)\).
Approximating the fixed factor uniformly by trigonometric
polynomials shows that the analytic projection tends to
zero in unweighted second norm. Thus \(G\) is analytic
in the closure. Pairing the residuals with pullbacks of
fixed continuous scalar tests gives
\(\|1-FG\|_{L^2(P)}\) at most the lower limit of their
norms by the same duality. This proves (FAC7).

Finally the uniform relative error of \(\rho\) compared
with \(P\circ\pi_M\) tends to zero with \(n\), independently
of \(M\). Scaling budgets as in (WR6) transfers the
conclusion to (FAC6). The order is to choose \(n\)
for the tolerance and then \(M\) for the fixed \(n\).
The parent \(F\circ\pi_M\) retains the full closed
bidisk gap. Take \(N\) last using Theorem 1 of Moving
fibers. This proves the first statement.

## 4. Both coordinates in the dual problem

For a fixed row \(F\) with infimum inverse cost \(C_F\),
choose a probability \(\sigma\) and a row \(v\) of norm
one almost everywhere such that
\((F-v/C_F)d\sigma\) annihilates the algebra columns.
One proof is to norm an inverse in the quotient by the
kernel of \(F\), extend to continuous columns and represent
by \(v\,d\sigma\). Testing \(G-YFG\) with any one inverse
\(Y\) gives the assertion. Smooth both measures by the
same strictly positive product trigonometric approximate
identity. This gives polynomials \(P>0,R\), with
\(\int P=1\) and \(R\) still annihilating. For any
prescribed \(\gamma>0\),
\[
                 \|F-R/P\|_{L^r(P\,dm_2)}< C_F^{-1}+\gamma       \tag{FAC8}
\]
is obtained by sufficiently fine smoothing. Indeed apply
conditional Jensen in the random rotation and uniform
continuity of \(F\), with \(r\) finite and fixed here.

Take a uniform trigonometric approximation \(S\) to the
continuous function \(|F-R/P|^r P\) within \(\gamma\).
Choose an integer \(H\) so large that \(a+Hb\ne0\) for
all nonzero frequencies in \(P,R,S\). Use these indices
\(j=a+Hb\) in Section 2. Choose \(J\) larger than all
absolute frequency coordinates of the \(W_j\)'s plus
the prescribed shift cutoff. Then choose \(M\) much
larger than \(J\) times the maximum input degrees plus
the same widths and cutoff. Take the holomorphic map
\[
       \Pi=(z^M w^J D,\ z^J w^M D^H).
\]
For each polynomial \(T=P,R,S\), put
\[
       [T]=\sum_{a,b}\widehat T(a,b)
           z^{Ma+Jb} w^{Ja+Mb} W_{a+Hb}(z,w).
\]
This approximates \(T\circ\Pi\) uniformly within \(O_T(e^{-n})\).
Nonconstant frequencies have both absolute coordinates
above the cutoff. Any positive old coordinate remains
positive above the cutoff in the same coordinate, by
dominance of \(M\). Thus \(\rho=[P]\) is positive for
large \(n\), with both marginals exactly one, and
\(V=[R]\) has the required annihilation even after the
indicated shifts. Equation (FAC5) gives (FAC2).
In addition every slice integral of \([S]\) in either
direction is exactly its old constant \(\int S\,dm_2\).
The function \(|F\circ\Pi-V/\rho|^r\rho\) is uniformly
within \(\gamma+o(1)\) of \([S]\), by the fixed positive
minimum, for \(n\to\infty\) with these old inputs fixed.
This gives the two upper bounds in (FAC3) by (FAC8)
and then \(\gamma\downarrow0\). Finally vary the old
parent. Pairing any actual solution for the new parent
with the test gives the reverse inequality since \(V\)
annihilates all analytic columns. This proves (FAC3).

The line bound in (FAC2) also gives arbitrarily small
centered correlation in \(\mathcal S^q\) for each fixed
\(q>2\), by the same Schur estimate and the finite old
upper bound in each approximation. All directions here
are spectral directions. These restrictions do not make
\(\rho\) close to 1 in variation or in second norm.
No statement about strictness of \(S_z\) follows just
from imposing them.
