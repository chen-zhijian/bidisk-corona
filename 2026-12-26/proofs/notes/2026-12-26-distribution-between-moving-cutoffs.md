# Distributions between two arbitrary moving cutoffs

26 December 2026. Conditional on \(S_z(m,\delta)\le1\).
Use the regular test notation (P1), (P3), (P11)–(P14) from
[Frequency projections](2026-12-26-physical-projections.md).
Let \(\|x\|\le1,\ \|M_F^*x\|\to0\), with the original bidisk
bounds \(\delta\le |F|\le1\). Let \(E_R^w\) be the projection
onto \(w^R\mathcal H\), and similarly in \(z\).

Take arbitrary integers \(1\le R\le N\), allowed to move,
and set
\[
   y=(E_R^w-E_N^w)x,\qquad \lambda=|y|^2\sigma.
\]
We may also apply any fixed number of Wold projections or their
complements on either axis to \(x\) before forming \(y\), since
these operators preserve approximate nullity. Let \(I_i\) be the
\(R\) equal coarse arcs and \(J_j\) the \(N\) equal fine arcs
of the \(w\)-circle, with arbitrary translations and no alignment
assumption. Disintegrate \(\lambda=d\lambda_1(z)d\lambda_z(w)\),
and set \(p_{ij}(z)=\lambda_z(I_i\cap J_j),\
p_i(z)=\lambda_z(I_i)\). This includes the zero law by convention.

## 1. Two simultaneous restrictions

We have
\[
\begin{split}
   &\int\sum_i\max_j p_{ij}(z)\,d\lambda_1(z)=o(1),              \tag{MCF1}\\
   &\sup_{\kappa_i}\int\sum_{i,j}
       \min\big\{p_{ij}(z),p_i(z)(\kappa_i)_z(J_j^L)\big\}
                                d\lambda_1(z)=o(1).              \tag{MCF2}
\end{split}
\]
Here \(L\) is any fixed nonnegative integer and \(J_j^L\)
is enlarged by that many neighbors on both sides. Each
\(dm(z)d(\kappa_i)_z\in\mathcal P_z\) can be chosen
independently. The estimates hold uniformly in the four scales
given by the two grid sizes and their two shifts. There is no
degree condition on either variable.

In particular choose \((\kappa_i)_z\) uniformly distributed on
\(I_i\), independent of \(z\), and take \(L=1\). If \(I_i\)
meets \(J_j\), the enlarged fine arc contains at least one
fine length of \(I_i\) since \(N\ge R\). Thus
\[
        \int\sum_{i,j}\min\{p_{ij},(R/N)p_i\}\,d\lambda_1=o(1).
                                                                  \tag{MCF3}
\]
Consequently for a point sampled with \(\lambda\), the relative
cell mass \(p_{ij}/p_i\) tends to zero in measure while
\((N/R)p_{ij}/p_i\) tends to infinity in measure. Precisely,
the mass with the first ratio \(\ge c>0\) is at most the first
left side divided by \(c\). The mass with the second ratio
\(\le M\) is at most \(1+M\) times the third left side.
Cells of zero mass are disregarded. One may also compare
with the actual second marginal in each coarse arc, by taking
\(\kappa_i\) independent of \(z\) and equal to that marginal
normalized to a probability. When \(\|y\|\) stays bounded
below, this last statement forces the joint distribution of
\(z\) and the fine cell, conditional on the coarse cell,
to separate in variation from conditional independence.

## 2. Proof

Take \(r=e^{-1/N}\), \(U(z,w)=F(z,rw)\). We claim
\[
       E_R^w y=y,\qquad \|M_U^*y\|=o(1).                         \tag{MCF4}
\]
The first is exact. For the second, \(y\) still has vanishing
adjoint error for \(F\), and \(E_N^w y=0\).
By (P3), \(\|E_{\lfloor cN\rfloor}^w y\|\to0\) at each fixed
\(0<c<1\) when \(N\to\infty\); for bounded \(N\), \(\|y\|\to0\).
Split \(F\) at \(k=\lfloor cN\rfloor\) by a smooth cutoff
through degree \(k\), supported through \(2k\), of bounded
norm. Its difference under dilation has norm \(O(c)\) by
Bernstein. The rest and its dilation are both divisible by
\(w^k\) with bounded norm and thus cost \(o_c(1)\) on taking
adjoints against \(y\). Send \(c\downarrow0\). This is also the
low part of (L8) in
[Scalar localization](2026-12-26-scalar-localization.md).

By (MCF4) apply (LT1) in
[Localized tests](2026-12-26-localized-singular-tests.md)
with row \(U\), vector \(y\), and only the high projection
and grid in \(w\). Hence for uniform coarse translation,
\(\mathbb E\sum_i D_U(\lambda|_{\mathbb T\times I_i})=o(1)\).
At every fixed tolerance, the normalized restrictions except
for expected total mass \(o(1)\) satisfy the threshold in (CS3)
of [Conditional separation](2026-12-26-conditional-separation-after-smoothing.md).
Apply it, integrating separately against the normalized first
marginal proportional to \(p_i d\lambda_1\). This proves (MCF2)
in expectation, with the supremum permitted after translation.
For measurability one may work with the threshold for each
individual restriction and the sum of \(D_U\)'s as a measurable
majorant, then select a good translation. For (MCF1) use (AN3)
with the substituted (FP2) for \(U\) as in (CS1): the derivative
bound is \(C\eta N\) by (CH5), so a whole fine cell has the same
binary pattern on the good set of (AN6). Use (LT3) and the
smoothing argument of (AN3) on the resulting finite grid.
This gives (MCF1) for a good translation as well.

For clarity about translation in (MCF2), a fixed coarse arc
\(I_i\) is covered by at most two arcs \(I'_k\) of the good grid.
Split \(p_{ij}\) into the intersection masses \(b_{ikj}\) from
those arcs. Bound \(\min(\sum_k b_{ikj},v)\) by the sum of the
corresponding minima. Fix \(0<\alpha<1\). Whenever
\(\sum_j b_{ikj}<\alpha p_i\), estimate the contribution by
this sum. Its total over all \(i,k,j\) is at most \(2\alpha\)
on each fiber. Otherwise \(p_i\le p'_k/\alpha\), and
\[
  \min\{b_{ikj},p_i(\kappa_i)_z(J_j^L)\}
    \le\alpha^{-1}
          \min\{p'_{kj},p'_k(\kappa_i)_z(J_j^L)\}.
\]
Each good arc meets at most two fixed arcs. Use (MCF2) on the
good grid twice, allowing a different choice of kernel in each
pass. The upper limit is at most \(2\alpha\); send
\(\alpha\downarrow0\). For (MCF1) the ordinary subadditivity
of a maximum suffices.

## 3. Scope

The same proof works for the low projection \(y=(1-E_N^w)x\)
without coarse localization, taking just the whole circle for
the coarse cell. The roles of the variables can be exchanged.
The estimates sum over arbitrary numbers of angular cells with
a single pair of frequency cutoffs. They do not sum the errors
over arbitrary numbers of pairs of cutoffs. For example, the
two mass inequalities (MCF1) and (MCF3) by themselves allow
about \(\sqrt{N/R}\) equal occupied cells in a coarse arc.
This counting observation makes no claim about (MCF2) or
the existence of a row with a singular test.
