# Changing a disk map at the scale of a delayed solution

26 December 2026. Working proof, both tracks. Put
\(A=A(\mathbb D^2)\), let \(F\) be a row of length \(m\)
with \(\delta\le |F|\le1\) on the closed bidisk, and write
\(c_F(u)=\inf\{\|Y\|_\infty:FY=u,\ Y\in A^m\}\).
For matrix targets use a column for each entry. The norm of
a product can be estimated by solving for either factor.
We use the power bound (11) of
[Moving fibers](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex).
The following statement does not assume \(S_z\le1\).

Suppose \(N\ge1,\ c_F(w^N)\le B\). For \(h\in A,\ \|h\|_\infty\le1\)
put \(u=\|h-w\|_\infty\). There is an analytic matrix \(V\)
in the algebra with
\[
       F(z,h(z,w))=F(z,w)V(z,w),\qquad
       \|V-I\|_\infty\le C_B (1+\log(1+Nu))^\gamma .             \tag{CH1}
\]
Here \(0<\gamma<1\) is as in (11). If \(\|\partial_w F\|_\infty
\le A_0 N\), the right side may be multiplied by
\(C_{A_0}\min(1,Nu)\). Constants can depend on \(m,\delta\).
At the non-strict endpoint one may use any fixed exponent
\(\gamma>0\), with constants depending on it.

In particular (CH1) applies with uniform \(B\) whenever \(F\)
is a polynomial in \(w\) of degree at most \(N\), independently
of the first degree, by the delayed estimate (166) used in
[033, §2](../../output/pdf/bidisk-corona-2026-12-24/notes/033-successive-frequency-blocks.tex).
To go from a bounded analytic lift to an algebra lift of this
one power, dilate in both coordinates and correct the arbitrarily
small uniform error by an individual algebra inverse of \(F\);
that inverse exists by the character space of \(A\).
This operation has arbitrarily small extra cost at each row.

## Proof

First (11) with \(D=N,n=k<N\), followed by the delayed
solution, gives
\[
 c_F(w^k)\le C_B W(k),\qquad
 W(k)=(1+\log(1+N/(k+1)))^\gamma .                              \tag{CH2}
\]
For \(k\ge N\) multiply the given lift. In particular (CH1)
when \(u\ge1/8\) follows by multiplication using \(k=0\).
For smaller \(u\), every \(a_t=(1-t)w+t h,\ 0\le t\le1\),
satisfies the equally uniform bound
\[
                        c_F(a_t^k)\le C_B W(k).                 \tag{CH3}
\]
Indeed on \(|w|\le1/2\) one has \(|a_t|\le5/8\).
The terms of \(a_t^k\) of \(w\)-degree below
\(j=\lfloor k/2\rfloor\) have summed norms at most
\(2^j(5/8)^k\) by Cauchy. Use (CH2) at zero on these terms
and at \(j\) on the remaining multiple of \(w^j\).
Here \(W(j)\le C W(k)\) and
\(W(0)\le C(1+\log(1+k))^\gamma W(k)\).

For a scalar polynomial \(P(z,w)\) in \(w\) of degree at
most \(4k\) and vanishing through degree \(k-1\), \(k\ge1\),
Bernstein and monomial division give
\[
 c_F(P(z,h)-P(z,w))
        \le C_B u k\, W(k)\,\|P\|_\infty .                     \tag{CH4}
\]
Integrate \((h-w)P_w(z,a_t)\) and use (CH3) at \(k-1\).
This is an inequality for the norm \(c_F\), which for each
individual \(F\) is equivalent to the uniform norm by the
individual inverse. Riemann integration in this norm is legitimate
without a uniform bound on that equivalence. A cutoff up to
degree two with no vanishing condition has the same estimate
at \(k=1\).

Choose a dyadic \(K\) with \(K\le\min(N,1/u)<2K\), omitting
\(u=0\) which is immediate. Split a component of \(F\) by
smooth de la Vallée Poussin cutoffs \(T_k\) retaining degrees
through \(k\), supported through \(2k\), of uniformly bounded
norm. Start with \(T_1\), take \(T_{2k}-T_k\) for dyadic
\(1\le k<K\), then the remainder divisible by \(w^K\).
The cost of the differences of the two substitutions on
the low pieces is
\[
 C_B u\sum_{k\le K,\ {\rm dyadic}} k W(k)\le C_B' u K W(K)
\]
by summing \(2^{-j}(1+j)^\gamma\). On the high remainder
use (CH2)–(CH3) at \(K\) on the two substitutions separately.
This proves (CH1) because \(W(K)\le C(1+\log(1+Nu))^\gamma\).
In the derivative version when \(Nu<1\), the remainder has
derivative norm \(O((1+A_0)N)\) by Bernstein on the cutoff,
and the derivative vanishes through degree \(K-2\).
As in (CH4) its difference therefore costs \(O_B((1+A_0)Nu)\).
For derivatives merely bounded in the open disk the argument
uses first radially dilated rows as the functions being split,
with the same \(c_F\), and then continuity at each fixed \(F\).
Choose lifts with slack, assemble the matrix and add \(I\).

## A consequence at the original gap

Assume \(S_z(m,\delta)\le1\) and use (FP2) of
[Fractional estimates](2026-12-26-fractional-projection-errors.md)
for this row. For every \(b\) in the first disk, \(r=e^{-1/N}\),
replace \(Q_b(z,w)\) by \(Q_b(z,rw)\). The values remain within
\(\eta\) of \([0,1]\), the function is still identically one
at \(z=b\), and (CH1) gives the required lift of norm
\(C_B K_\eta\) by multiplying the substituted column by \(V\).
Moreover
\[
                  \|\partial_w Q_b(z,rw)\|\le C\eta N            \tag{CH5}
\]
where the derivative is of the composition. Indeed the imaginary
part is bounded by \(\eta\) on the disk and its harmonic gradient
at radius \(\le r\) is at most \(C\eta/(1-r)\).
This keeps the original hypothesis at \(\delta\), regardless of
the growth of \(K_\eta\). In particular, (AN3) of
[Nonconcentration](2026-12-26-all-level-nonconcentration.md)
holds for \(N\) equal cells under the stated delayed bound:
all the good points on an entire cell have the same selector
in that proof once \(C\eta<1/(4\pi)\), decreasing \(\eta\)
slowly with the adjoint error. The smaller gap used there can
be omitted. The same change applies in (LT6) of
[Localized tests](2026-12-26-localized-singular-tests.md).
