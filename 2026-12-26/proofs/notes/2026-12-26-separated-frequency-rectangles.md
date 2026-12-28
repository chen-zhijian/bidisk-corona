# Uniform corona division for separated frequency rectangles

26 December 2026. Working proof. The row need not have constant
norm on the torus or an iterated rotation representation. We use
the prescribed-value formula of [016, §1](../../output/pdf/bidisk-corona-2026-12-24/notes/016-holomorphic-selection.tex)
with the interior modification of [002, §10](../../output/pdf/bidisk-corona-2026-12-24/notes/002-analytic-staircase-extension.tex),
and the scale-matched division [estimate (V1)](2026-12-26-frequency-variation.md).
The dual estimate uses two nested projection families as in
[the tail-energy argument](2026-12-26-tail-inverses-and-projection-energy.md).
All statements are unconditional.

## 1. Result

Fix \(m,\ 0<\delta\le1,\ 1\le L<\infty\). There are constants
\(R=R(m,\delta,L)\ge 8\) and \(K=K(m,\delta,L)\) with this
property. Let
\[
       F=F_0+\sum_{j=1}^N d_j,\qquad
      {\rm supp}\,\widehat d_j\subset [p_j,u_j]\times[q_j,v_j],
                                                                    \tag{FRa1}
\]
where \(F_0\) is a constant row and the bounds on frequencies
are positive integers. Assume
\[
  p_{j+1}\ge R u_j,\qquad q_{j+1}\ge R v_j,\qquad
              \min(u_j/p_j,v_j/q_j)\le L .                       \tag{FRa2}
\]
The last condition is imposed on each rectangle, and the
coordinate with bounded ratio may change. If the length-\(m\)
row satisfies \(\delta\le |F|\le1\) throughout the closed
bidisk, then it has a bidisk algebra inverse of norm at most \(K\).

There is no bound on the number of blocks, no condition on
their slopes, no control required on the ratio in the other
coordinate, and no summability assumption on their amplitudes.
The restricted parent inverse solves the semigroup tests with
zero error at that same budget \(K\), for every probability
weight. The proof below gives the stronger variant where the
last condition in (FRa2) is replaced by uniformly bounded
columns solving a delayed equation (FRa4) for the partial rows.

## 2. Partial rows and delayed equations

Write \(F_j=F_0+\sum_{k\le j}d_k\), \(u_0=v_0=0\). With \(R\)
large enough in terms of \(\delta\) we have
\[
                  \delta/2\le |F_j|\le2 .                         \tag{FRa3}
\]
Indeed for \(j<N\) use \(r=(\delta/100)^{1/p_{j+1}}\).
The tail at \((rz,w)\) has norm at most
\((\delta/100)(1+\|F_j\|_\infty)\) by divisibility by
\(z^{p_{j+1}}\). The polynomial derivative bound
\(\|\partial_z F_j\|_\infty\le e u_j\|F_j\|_\infty\)
follows by scalar testing, reversal outside the disk and
Cauchy at radius \(1/u_j\), with zero for degree zero.
Hence \(\|F_j(z,w)-F_j(rz,w)\|_\infty\le
 e R^{-1}\log(100/\delta)\|F_j\|_\infty\).
Take this coefficient at most \(\delta/100\). The upper bound
follows by absorbing the terms involving \(\|F_j\|_\infty\),
and then the lower bound by comparison with \(F(rz,w)\).
This proves (FRa3) and in particular \(\|d_j\|_\infty\le4\).

Put \(L_j=z^{p_j}w^{q_j}\). There are algebra columns \(Y_j\)
with
\[
              F_j Y_j=L_j,\qquad \|Y_j\|_\infty\le B .          \tag{FRa4}
\]
Here \(B\) depends only on \(m,\delta,L\). Indeed if
\(u_j\le Lp_j\), apply (V1) to the power \(z^{p_j}\) using
the derivative estimate above and then multiply by \(w^{q_j}\).
The other case is symmetric. In the variant with (FRa4) supplied,
all subsequent constants depend only on \(m,\delta,B\).
Use \(Z_j=Y_j/L_j\) away from the coordinate axes. The columns
\(Z_j\) invert \(F_j\) and are uniformly bounded on the torus.
Most importantly, **each product \(d_{j,l} Z_j\) is analytic
and bounded by \(4B\)**, for every entry \(l\).

## 3. A bounded boundary solution

We recall the pointwise version of (4) in [016]. For a row
\(f\), put \(s=ff^*,\ p=f^*/s,\ r^2=M^2s(1+s)\). If \(fc=1\)
and \(|c-p|\le r\), let \(v=c-p\). For \(f'=f+d\) and any
column \(Z\) with \(f'Z=1\), set
\[
 \begin{split}
  u&=f'p,\qquad b=(1+f'f^*)/(1+s),\qquad
              k=d v/(s r^2),\\
  \mathcal U(f,c,d,Z)&=(2-u)p+(1-u)^2 Z
                    +(b+k)\big(u v-(f'v)p\big).                 \tag{FRa5}
 \end{split}
\]
For both row norms in \([\delta/2,2]\) and \(|Z|\le 2B\),
take \(M=C_\delta(1+2B)\) sufficiently large. Then the new
column solves for \(f'\) in the same ball rule, centered at
\(f'^*/|f'|^2\) with squared radius
\(M^2|f'|^2(1+|f'|^2)\). For clarity, on \(|v|=r\)
the term \(b(u v-(f'v)p)\) has squared norm below this
radius squared by at least \(c_\delta M^2 |d|^2\), by
the exterior product bound and
\[
 (1+|f'|^2)(1+s)-|1+f'f^*|^2=|d|^2+|f'\wedge f|^2 .
\]
After subtracting the new center the remaining terms equal
\(k v-(I-pf)d^*/s+O_\delta((1+B)|d|^2)\) by Taylor expansion
(for \(|d|\ge\delta/4\) use direct bounds). The linear part
has real pairing zero with \(v\), and the first term just
estimated differs from \(v\) by \(O_\delta(M|d|)\). The
quadratic margin therefore absorbs the cross terms and the
remaining square for a sufficiently large \(M\). The formula
is holomorphic in \(v\) with the fixed radius in \(k\), so
the same holds inside by the maximum principle on the kernel
ball. The scalar case can simply be inverted directly.

Start with \(c_0=F_0^*/|F_0|^2\) and apply (FRa5) on the
torus to \(F_{j-1},c_{j-1},d_j,Z_j\), writing the result as
\(c_j\). Thus \(F_j c_j=1\) and \(|c_j|\le K_0\) uniformly.
The \(c_j\)'s at this point are continuous boundary columns.
The remaining task is the estimate
\[
                {\rm dist}_\infty(c_N,A^m)=o_{R\to\infty}(1)   \tag{FRa6}
\]
uniformly in all the rows and all \(N\), for fixed \(m,\delta,B\).
We use the freedom to increase \(R\) before the data are given.

## 4. Controlling negative frequencies of the histories

For a small fixed \(\eta>0\), let
\[
  \Omega_i=\{ e^{-\eta/u_i}\le|z|\le1,\quad
                       e^{-\eta/v_i}\le |w|\le1\},\qquad i\ge1 .
\]
All constants below may depend on \(m,\delta,B\).
We claim that \(c_i\) extends holomorphically to the interior
of \(\Omega_i\), continuously to its closure, with a common bound.
Use (FRa5) throughout the recursion through \(i\), replacing
each \(f^*\) by \(f^\sharp(z,w)=f(1/\bar z,1/\bar w)^*\),
including in \(s,p,r^2\). The algebraic identity for the inverse
persists because \(fp=1,\ fv=0\). No conjugates of \(c\)
occur. The denominators are powers of \(s,1+s\) and fixed
constants.

To justify the bounds at any fixed \((z,w)\in\Omega_i\),
compare to the recursion evaluated at that point using the
actual adjoints \(F_k(z,w)^*\). For \(k\le i\),
\[
   |F_k^\sharp-F_k^*|\le
            C\eta(u_k/u_i+v_k/v_i)\le 2C\eta R^{k-i}.
\]
For \(k=0\) the difference is zero. This follows by the
polynomial bounds of Section 2 applied on the slightly enlarged
disks, where the norm is at most \(2e^{2\eta}\) by reversal.
The \(Z_k\)'s at this point have norm at most \(e^{2\eta}B\le2B\).
Thus the comparison recursion is bounded by \(K_0\) using (FRa3)
and (FRa5), with complex values of the coordinates fixed.
For \(\eta\) small, \(s,1+s\) in the modified recursion are
uniformly away from zero. On a unit neighborhood of the bounded
column range, (FRa5) has a common Lipschitz bound \(C_0\) in
the column and the small perturbation of the adjoint. The error
at step \(k\) is bounded by \(C_0\) times the preceding error
plus \(C_1\eta R^{k-1-i}\). With \(R\ge2C_0\) this induction
stays within the unit neighborhood through \(i\), after
decreasing \(\eta\) once. This proves the claim without a
degree or derivative bound for \(Y_k\).

There is a particularly useful expansion of (FRa5). With
\(u=1+dp,\ b=1+d f^*/(1+s),\ f'v=d v\), it gives
\[
 c_j-c_{j-1}=\sum_{\nu}
    d_{j,l(\nu)}\,V_{j,\nu}\,
            H_\nu(F_{j-1},F_{j-1}^\sharp,c_{j-1}).             \tag{FRa7}
\]
The number of terms is fixed. Each \(V_{j,\nu}\) is one,
an entry of \(d_j\), or an entry of \(d_{j,h}Z_j\). All are
bounded analytic functions on the bidisk. The fixed rational
functions \(H_\nu(f,f^\sharp,c)\) have only the denominators
just described. Indeed the increment is the sum of
\[
  -(dp)p+(dp)^2 Z+(b+k-1)v
             +(b+k)\big((dp)v-(d v)p\big) .
\]
Formula (FRa7) holds on the torus and on the indicated
inner neighborhoods using the modified recursion.

Telescope each \(H_\nu\) over histories from \(0\) to \(j-1\).
The initial term contributes only analytic functions.
The difference at \(i\), \(1\le i<j\), is a sum of entries of
\(d_i,d_i^\sharp,c_i-c_{i-1}\), times bounded holomorphic
functions on \(\Omega_i\). This is the finite difference
identity for rational functions, using the denominators at the
two endpoints. It needs no segment of invertible intermediate
rows. Apply (FRa7) once more at \(i\) to the last difference.
Consequently modulo analytic columns each entry of \(c_N\)
is a sum, with bounded multiplicity per pair, of terms
\[
         d_{j,l}\,d_{i,h}^{\pm}\,V_{j,\nu}\,\Psi_{ij},
            \qquad 1\le i<j\le N,                             \tag{FRa8}
\]
where \(d_{i,h}^{\pm}\) is that entry or its conjugate on
the torus, and \(\Psi_{ij}\) is continuous and bounded by
a common constant on \(\Omega_i\), holomorphic inside.
All analytic factors from step \(i\) can be included in
\(\Psi_{ij}\). Having **two** increments in (FRa8) will allow
summation over the whole sequence.

## 5. A one-sided frequency cut

For each \(\Psi=\Psi_{ij}\) there is a uniformly convergent
expansion \(\sum_{a\ge0}\Psi_a\) on the torus such that
\[
 \|\Psi_a\|_\infty\le C e^{-c2^a},\qquad
   z^{2^{a+1}u_i}w^{2^{a+1}v_i}\Psi_a\in A .                   \tag{FRa9}
\]
Here \(c>0\) may depend on \(\eta\). Choose a smooth cutoff
\(\chi\) equal to one on \((-\infty,1]\), vanishing on
\([2,\infty)\), and apply the multipliers
\(\chi(-n/(2^a u_i))\) and \(\chi(-m/(2^a v_i))\) in the two
frequencies. Use the first joint cutoff and the successive
differences of joint cutoffs. We explain why these one-sided
cuts are legitimate in this norm.

The difference of consecutive cuts in one coordinate has smooth
symbol supported at negative frequencies of magnitude between
\(D\) and \(4D\), where \(D=2^a u_i\) in the first coordinate.
Its convolution kernel has uniformly bounded first norm.
Indeed the pointwise bound is
\(C D\min(1,(D|\theta|)^{-2})\) on \([-\pi,\pi]\), by two
finite differences. Apply this band multiplier at the inner
radius \(e^{-\eta/u_i}\). On passing to radius one the norm
falls by at least the factor \(e^{-\eta D/u_i}\), by applying
the maximum principle to a polynomial in the inverse variable
with a zero of order at least \(D\). This estimate is uniform
in the entire second annulus. Thus the individual cutoff equals
the identity minus the uniformly summable higher bands, with
equality by Fourier coefficients. It is uniformly bounded
from the full inner neighborhood to the circle in that variable
times the remaining annulus. The same argument in the other
variable, and a telescoping difference of the two factors,
give (FRa9). A continuous function whose Fourier support is in
the closed positive quadrant belongs to \(A\) by product
Fejér means.

Write
\[
       Q_{i,a}=z^{4\cdot 2^a u_i}w^{4\cdot 2^a v_i}.
\]
For the term in (FRa8) with \(\Psi_{ij}\) replaced by its
\(a\)-th part, multiplication by \(Q_{i,a}\) makes the term
analytic. In fact the term is already analytic if
\(4\cdot2^a\le R^{j-i}\), since \(d_{j,l}\) supplies enough
powers in both variables by (FRa2). This is the only place
where an individual negative tail is discarded.

## 6. Two orthogonal square estimates

Fix any probability \(\sigma\) on the torus and any closed
\(A\)-invariant \(H\subset L^2(\sigma)\).
For a monomial \(M\) let \(P(M)\) project onto \(H\ominus MH\).
Define
\[
    P_i=P(z^{2u_i}w^{2v_i}),\quad P_0=P_{-1}=0,\quad
    E_i=P_i-P_{i-1}\ (i\ge1),\quad E_0=0 .
\]
These differences are mutually orthogonal projections. For
\(x\in H\), with componentwise projections on rows, we have
\[
          d_j P_{j-2}x= E_j(F P_{j-2}x),\qquad
             \sum_j \|d_j P_{j-2} x\|_2^2\le 6\|x\|_2^2 .      \tag{FRa10}
\]
For \(j=1,2\) both sides of the first equality vanish.
For the other indices multiplication by \(F_{j-1}\) takes
\(P_{j-2}H\) into \(P_{j-1}H\), since
\(z^{2u_{j-1}-2u_{j-2}}w^{2v_{j-1}-2v_{j-2}}\overline{F_{j-1}}\)
is analytic componentwise. The same test puts
\(d_j P_{j-2}x\) in \(P_j H\), and divisibility puts it
orthogonal to \(P_{j-1}H\). Later terms lie in
\(z^{2u_j}w^{2v_j}H\). This proves the equality.
Also \(E_j F(I-P_j)x=0\) by invariance, so subtract
\(E_j F(E_{j-1}+E_j)x\) from \(E_j F x\). Orthogonality and
\(\|F\|_\infty\le1\) prove the bound.

For every offset \(l\ge0\) we therefore have
\[
       \sum_{i:\ i+l\le N}
        \|d_{i+l} P(Q_{i,a}) x\|_2^2\le C(1+a+l)\|x\|_2^2 .     \tag{FRa11}
\]
Indeed the two projections \(P(Q_{i,a})\) and \(P_{i+l-2}\)
might not be comparable. Both lie between \(P_{\max(0,i-2)}\)
and \(P_{\min(N,i+a+l+2)}\) when the upper index has not been
truncated. If it was truncated, replace the upper projection
by the identity on \(H\). This follows separately in each
coordinate by the growth in (FRa2). The difference is supported
on the intervening orthogonal increments, including \(I_H-P_N\)
if necessary, with norm at most two. Each increment occurs at
most \(a+l+6\) times. Use \(\|d_j\|_\infty\le4\) on this
difference and (FRa10) on \(P_{i+l-2}\). This proof does not
assume commutation for monomials incomparable by divisibility.

Conjugate the argument for \(H^\perp\), invariant under \(\bar A\).
Then (FRa11) holds for \(y\in H^\perp\) with projection
\(P'(Q)=P_{\bar Q H\ominus H}\), because this is the projection
onto \(H^\perp\ominus\bar Q H^\perp\). Absolute values of the
increments are unchanged.

## 7. The uniform sum

Use \(x\in H,\ y\in H^\perp\) of norm one. For any term \(T\)
from (FRa8) at level \(a\), write \(Q=Q_{i,a}\). Since
\(QT\in A\), we have the exact identity
\[
                \langle T x,y\rangle
                    =\langle T P(Q)x,P'(Q)y\rangle .
\]
Indeed \(TQH\subset H\) and \(TH\subset \bar Q H\).
This pairing is bounded in absolute value by
\[
      C e^{-c2^a}
            \|d_j P(Q_{i,a})x\|_2\,
            \|d_i P'(Q_{i,a})y\|_2 .
\]
Fix \(l=j-i\ge1\) and \(a\). Cauchy-Schwarz in \(i\) and
(FRa11) for the offsets \(l,0\) bound the whole sum by
\(C(1+a+l)e^{-c2^a}\). By the analytic terms in Section 5
it remains only to sum
\[
            C\sum_{\substack{a\ge0,\ l\ge1\\4\cdot2^a>R^l}}
                         (1+a+l)e^{-c2^a}.                       \tag{FRa12}
\]
This tends to zero as \(R\to\infty\). For \(R\ge8\) the
integer \(l\) is at most \(a+2\) in this sum, giving a
summable majorant independent of both \(R\) and \(N\).

For any norm-one measure annihilating \(A\), take its variation
as \(\sigma\), the analytic closure as \(H\), \(x=1\), and
\(y\) the conjugate polar density. This proves (FRa6) entrywise
by duality. The fixed number of entries costs at most a factor
\(\sqrt m\) in passing to Euclidean distance. Choose \(R\)
so that an analytic column \(G_0\) differs from \(c_N\) by
less than \(1/2\). Since \(F c_N=1\) on the torus,
\(\|1-FG_0\|_\infty<1/2\) on the closed bidisk. Divide by
\(FG_0\) to get the promised inverse, of norm at most
\(2(K_0+1)\).

This proof does not treat arbitrary Fourier support. In particular
the orthogonal extraction in (FRa10) and the automatic vanishing
of the terms with \(4\cdot 2^a\le R^{j-i}\) would both require
new estimates if large gaps in the two coordinates were removed.
