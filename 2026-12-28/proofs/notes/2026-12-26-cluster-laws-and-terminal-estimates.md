# Terminal estimates and curved laws with a fixed number of clustering steps

26 December 2026. Working proof. We use the preceding
[transfer lemma](2026-12-26-transfer-between-root-scales.md)
and its notation. The scales are integers. The following
bounds make the final hypothesis checkable without knowing
the density of the entire law explicitly.

## 1. Removing exceptional mass

At the last link let \(D\le R\le T\) be as in (TR2).
In the coupling discard the pairs for which \(T\,{\rm dist}(w,v)>B\)
and those for which the \(R\)-cell of \(v\) has reference mass
greater than \(M/D\). The removed mass is at most
\(b=\tau(B)+\eta(M)\). On a semigroup curve with \(N\) cells,
each \(w\)-cell is now reached from at most
\(C(1+R/N+BR/T)\) reference cells. Thus the retained
conditional mass \(p_I^g\) on the cell satisfies
\[
       (D/T) N p_I^g\le C M(1+B)(1+N/T).                      \tag{CL1}
\]
If \(N/T\) is bounded, (TR8) follows. Indeed on every cell
where the original scaled mass exceeds twice the right side,
at least half the mass was discarded. The integral of the
original masses over those cells is at most \(2b\). First
choose \(B,M\) for any prescribed small loss. No absolute
continuity condition on the coupling is needed in this case.

For (TR7), suppose instead the transition to \(w\), given
\(z,v\), has density \(k(z,v,w)\) relative to Haar, with
\[
                   \sup\Pr\{k/T>Q\}\longrightarrow0.            \tag{CL2}
\]
Here the probability uses the coupling. Remove this exceptional
part too. For any \(w\), at most \(C(1+BR/T)\) reference cells
can contribute. The retained density is at most
\(C(1+B) M Q T/D\). Apply the same doubling argument pointwise.
This proves (TR7) for \(\alpha=D/T\). The argument also proves
(TR8) for arbitrary \(N\ge T\) with (CL2) relative to the
uniform \(N\)-point fiber, since there is one point per
half-open \(N\)-cell. In all these assertions one may remove
an additional part of mass tending uniformly to zero as the
thresholds increase.

## 2. A family of examples for (3)

For construction only, use angular distance in turns. Fix the
number \(s+1\ge1\) of links, integers \(D_0\ge2,\ b_1,\ldots,b_s\ge2\),
and define
\[
  R_0=D_0,\qquad T_j\ge8R_j,\quad
       D_{j+1}=b_{j+1}D_j,\quad R_{j+1}=b_{j+1}T_j .             \tag{CL3}
\]
The last two assignments apply when \(j<s\).
Start at the \(D_0\) equally spaced directions on the circle.
Replace each direction at level \(j\) by the \(b_{j+1}\)
midpoints of equal subintervals of the arc of length \(1/T_j\)
centered there. Each level has spacing at least \(1/R_j\).
Indeed within a cluster this holds by construction, and
distinct clusters have gap at least \(1/R_j-1/T_j\)
when passing from level \(j\) to \(j+1\).
Any descendant lies at distance at most \(1/T_j\) from
its ancestor by the geometric sum.

Use any initial masses \(p_i\) of sum one with a common
uniform tail for \(D_0p_i\) in the law \(p_i\), and split
each mass equally among its children at each step. At each
level \(j\), take the reference roots to be \(z\) times the
directions there, with the specified descendant masses.
These are roots of a monic polynomial with analytic coefficients
and have the required disk bound. The scaled atom masses
\(D_j p_{j,i}\) have exactly the original distribution in
the reference law. The spacing gives (ST2) for all levels,
and \(\alpha_j=D_j/R_j\) agrees with the input of (TR3).

Put \(T=T_s\), let \(\omega_i\) denote the final directions,
and write \(K_T(t)=T^{-1}|1+t+\cdots+t^{T-1}|^2\) on the
circle. Set
\[
  \rho(z,w)=T^{-1}+(1-T^{-1})\sum_{i=1}^{D_s}
          p_{s,i}\,K_T(\overline{\omega_i}\bar z w).            \tag{CL4}
\]
Both \(\rho\,dm_2\) and \(\rho\,d\tau_N\) for every \(N\ge T\)
are probability laws in \(\mathcal P_z\). This follows by
the frequencies of the ratio and Theorem 1 of [Moving fibers](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex).
Given \(z\), choose a final direction by its mass and draw
\(w\) from the corresponding shifted Fejér kernel with the
same uniform admixture. This is a normalized kernel also on
the rotated \(N\)-point grid since \(T-1<N\). Its density
relative to Haar or uniform grid is at most \(T+1\), and
the fraction farther than \(B/T\) from the chosen root is
at most \(C/B\), for \(B\ge1\). Indeed a band of width \(1/T\)
contains at most \(1+N/T\) points and
\(K_T(e^{2\pi i x})\le C T/(1+T^2{\rm dist}(x,\mathbb Z)^2)\).
The uniform component costs at most \(1/T\) if \(B<T/2\)
and nothing otherwise. Couple to each ancestor by the same
choice of final direction. This proves (TR2) at every level,
and (CL2) at the last. The transfer lemma gives **one budget**
for (3) for every fixed tolerance, row length, bidisk gap,
initial tail modulus and \(s\), independent of all the integer
parameters, the admissible masses and the parent row.

For \(T_s/D_s\to\infty\), the normalized mass in (10) over
the cells with \(N p_I>M\) tends to one for every fixed \(M\).
In fact the union of the \(B/T_s\) neighborhoods of the
final directions has uniform grid proportion at most
\(C(1+B)D_s/T_s\) after rotation, and carries mass at least
\(1-C/B\). Its points with density at most \(M\) carry at most
\(CM(1+B)D_s/T_s\). First let \(T_s/D_s\to\infty\), then
\(B\to\infty\). By choosing \(N\) sufficiently large at each
stage, (CL4) also fits any prescribed divergent envelope
\(L(N)\) of Theorem 1, since \(1/T\le\rho\le T+1\).

## 3. An initial mass distribution without a power bound

Take \(D=D_0\to\infty\) and \(p_i\) proportional to
\(1/(i\log^2(eD/i))\) for \(1\le i\le D\).
The normalizing sums are bounded above and below by positive
absolute constants. To see this, separate indices with
\(2^{-k-1}<i/D\le2^{-k}\). Their total unnormalized mass
is at most \(C/(1+k)^2\) per block, and the first block
gives a uniform lower bound. On the first \(K\) blocks
\(Dp_i\le C2^K\), so the required tail is uniform.
On the other hand \(\sum_i p_i(Dp_i)^{a-1}\to\infty\) for
every \(a>1\), already from \(i=1\). This concerns the
specified reference with equal counting weights. It does
not exclude a different representation.

The proof keeps the number of links fixed. The step constants
from (TR5) recur before the next tolerance is determined, so
no assertion about arbitrarily long sequences of links follows.

## 4. A numerical normalization check

For \(D_0=4,\ b_1=b_2=2\), the weights in Section 3,
initial directions \(i/4\), \(T_j=rR_j\), and the grid
of turns \((i+0.317)/(2T+1)\), direct summation gives the
following checks. Here the tail is at ordinary density 10
and the maximum uses density multiplied by \(16/T\).

| \(r\) | \(N\) | mass | tail | scaled maximum |
| --- | --- | --- | --- | --- |
| 8 | 16385 | 1.0000000 | 0.9492907 | 1.1538147 |
| 12 | 55297 | 1.0000000 | 0.9747809 | 1.1519610 |
| 16 | 131073 | 1.0000000 | 0.9849295 | 1.1510617 |
| 24 | 442369 | 1.0000000 | 0.9924272 | 1.1501869 |
| 32 | 1048577 | 1.0000000 | 0.9951488 | 1.1497602 |

The checks concern the weights. The approximation estimates
come from the proofs above.
