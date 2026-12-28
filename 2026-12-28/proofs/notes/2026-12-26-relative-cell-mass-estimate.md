# A relative cell mass bound with a common exact semigroup column

26 December 2026. Working proof for (3), using
[(CB1)–(CB7)](2026-12-26-common-conditional-budgets.md)
and the finite sampling idea in
[(C1)–(C2)](2026-12-26-concentrated-weights.md). No condition on
the degree of the bidisk row or regularity of the masses is used.

## 1. Statement

Let \(F\in A(\mathbb D^2)^{1\times m}\) have
\(\delta\le |F|\le1\) on the closed bidisk.
Fix \(a>1,\ A<\infty,\ k,L,B\) as in (CB1), and allow \(N\ge2\)
and \(d\ge1\) arbitrary. For fixed \(N,d\) and monic analytic
\(Q\) as in that note, consider **all** probabilities \(\nu\)
supported on the curve \((z,w)=(x^N,x^{N+1})\), \(x\in\mathbb T\),
with first marginal Haar. Let \(I_j\) be the \(N\) equal cells
in \(w\), with a fixed convention for endpoints. Put
\(p_j(z)=\nu_z(I_j)\). Suppose there is a reference law
\(\mu\in\mathcal M(Q,d,L,B)\), allowed to depend on \(\nu\),
with \(b_j(z)=\mu_z(I_j)\) satisfying
\[
      \int\sum_j \frac{p_j(z)^a}{b_j(z)^{a-1}}\,dm(z)\le A.
                                                                  \tag{RCM1}
\]
Use zero for a zero numerator and infinity for positive mass
over zero reference mass. Then there is one column
\(g\in A_{\langle N,N+1\rangle}^m\) such that
\[
        F(x^N,x^{N+1})g(x)=1,\qquad
                    \sup_{\nu}\|g\|_{L^2(\nu)}\le
                       C(m,\delta,a,A,k,L,B).                  \tag{RCM2}
\]
We identify each \(\nu\) with its pullback to the circle
under this injective parametrization. The budget is independent
of the row, \(N,d,Q\), and all the variable measures. The
column may depend on the row and \(N,d,Q\). Haar first marginal
is automatic for the laws in (3). The proof only needs that
marginal and the support restriction.

## 2. Smearing at the cell size

Let \(r=1-1/N\). Convolve in \(w\) with the Poisson kernel of
radius \(r\); denote the laws by primes. Then \(\mu'\) belongs
to \(\mathcal M(Q,d,L,B+1)\). Indeed a moment tail annihilated
by the polynomial with roots \(\lambda_i\) in (CB1) acquires
roots \(r^d\lambda_i\), still within the enlarged aperture,
including when \(|\lambda_i|=1\). This also works for mixtures.

Let \(f=p_j/b_j\) on \(I_j\) at fixed \(z\), zero if \(b_j=0\).
The law \(f\mu\) has the same cell masses as \(\nu\).
Two Poisson kernels at this radius centered within the same
cell are comparable by an absolute constant at every point:
their denominator distances are at least \(1/N\) and differ
by at most \(2\pi/N\). Consequently
\[
       \nu'\le C(f\mu)',\qquad
       \left\|\frac{d\nu'}{d\mu'}\right\|_{L^a(\mu')}
                                      \le C A^{1/a}.             \tag{RCM3}
\]
For the second bound use Jensen for the averaging kernel
normalized at each output by the \(\mu'\)-density, then use
that the Poisson kernel integrates to one and (RCM1).
By (CB7) there exist common algebra columns \(P\) of uniformly
bounded \(L^2(\nu')\) norm with \(\|1-FP\|_{L^2(\nu')}\)
arbitrarily small, uniformly for all the resulting \(\nu'\).

## 3. Returning to the curve

Take the smooth convolution \(T\) in \(w\) from (C2), with
multiplier one on \([-N,N]\) and supported in \([-2N,2N]\).
Its kernel satisfies
\[
        |L_N(u)|\le C N(1+N|\arg u|)^{-4}
                                    \le C P_r(u)
\]
for principal arguments. Cauchy-Schwarz with the absolute
kernel followed by Fubini gives
\(\|Th\|_{L^2(\nu)}\le C\|h\|_{L^2(\nu')}\) for every algebra
input. This avoids a derivative condition on any density.

Take \(J=TP,\ h=T(1-FP)\), and \(v=1-FJ-h\).
The first \(N+1\) Taylor coefficients in \(w\) of \(v\)
vanish, because the Taylor exponents of \(F,P\) are nonnegative.
Write a tilde for restriction to the curve. Choose a disk
algebra inverse \(Y\) of \(\widetilde F\) with norm at most
\(C_{m,\delta}\) by the disk theorem, dilation and correction
of the pairing. Then
\[
                     g_1=\widetilde J+Y\widetilde v
\]
has uniformly bounded \(L^2(\nu)\) norms and
\(1-\widetilde Fg_1=\widetilde h\) with these residual norms
arbitrarily small. The second term starts at degree at least
\((N+1)^2\), beyond the conductor \(N(N-1)\). Thus \(g_1\)
belongs to the stated semigroup algebra by polynomial
approximation. Finally let \(G_0\) be any one bidisk algebra
inverse of the fixed row. Take \(P\) accurate enough that
\(\sup_\nu \|\widetilde h\|_{L^2(\nu)}\le
(1+\|G_0\|_\infty)^{-1}\). Then
\(g=g_1+\widetilde G_0\widetilde h\) proves (RCM2),
adding at most one to the budget. Neither choice of accuracy
nor the nonuniform auxiliary inverse enters the asserted
constant. Only the first disk inverse uses the parent gap.

## 4. Examples and limitation

With \(Q(z,t)=t-z^{N+1}\), \(d=N\), and uniform conditional
weights on the \(N\) roots, the hypothesis is a uniform
\(L^a\) bound for the density relative to the uniform grid.
With other \(Q,d\) the reference can have very high peaks on
a moving small fraction of the cells, and the actual law can
favor an unbounded range of heights relative to those peaks.

For example take \(d\mid N,\ M=N/d\), and the reference uniform
on \(w^d=z\). These roots meet exactly \(d\) cells, separated
by the same number of steps. Assign to those cells masses
proportional to \(j^{-\beta},\ 1\le j\le d\), with
\(0<\beta<1/a\), ordering the roots measurably by argument,
and put those masses on the unique curve points in each cell.
Then \(\sum p_j^a b_j^{1-a}\) is bounded in \(d\) by comparison
of power sums, while the maximum ratio to the reference grows
as \(d^\beta\). If \(M\to\infty\), every occupied cell has
\(Np_j\gtrsim_\beta M\), so the tail assumption (10) fails.
This example tests the more general Haar-marginal assertion;
no analytic moments are asserted for the reassigned masses.

The estimate has no demonstrated reduction of all (3) laws
to a bounded \(k,L,A\) and some fixed \(a>1\). In particular
it is not an unrestricted uniform approximation proof.

## 5. Positive trigonometric examples in the actual class of (3)

Use \(d=2^D,\ J\ge2,\ 0<\beta<1/a\), normalized Fejér kernels
\(\mathcal F_n\) of degree \(n-1\), and \(y=w\bar z\). Take
\[
 \begin{split}
     v_d(y)&=c_d\sum_{j=0}^{D-1}2^{-j(1-\beta)}
                                      \mathcal F_{2^j}(y),\\
     \rho(z,w)&=J^{-1}+(1-J^{-1})v_d(y)\mathcal F_J(y^d),
 \qquad
     U(z,w)=\tfrac12\big(1+P_{1-1/J}(y^d)\big).
 \end{split}                                                     \tag{RCM4}
\]
Choose \(c_d\) for mean one, so \(c_d\asymp_\beta1\).
The degree of \(v_d\) is below \(d\); its average over each
\(d\)-root orbit is one. Thus \(\rho\) has mean one at every
\(z\) and its nonconstant Fourier indices have opposite signs.
In particular \(\rho\,dm_2\) belongs to \(\mathcal P_z\).
The reference \(U\,dm_2\) is allowed with \(Q(z,t)=t-z^d\)
and \(k=L=1\). Since \(\mathcal F_J\le C P_{1-1/J}\),
\[
       \int \rho^a U^{1-a}\,dm_w\le C_a\int (1+v_d^a)U\,dm_w
                                        \le C_{a,\beta}.         \tag{RCM5}
\]
For the last bound, the geometric sum split where
\(2^j|\arg y|=1\) gives
\(v_d\le C_\beta \min(d^\beta,|\arg y|^{-\beta})\)
by \(\mathcal F_n(e^{ix})\le C\min(n,1/(n x^2))\).
On any \(d\)-point orbit at most a bounded number of nodes
have distance in each angular shell of width \(1/d\) about
1. Their normalized \(a\)-power sum is bounded by a constant
times \(d^{a\beta-1}\sum_{l=1}^d l^{-a\beta}\), which is
bounded. At \(y=1\) the ratio \(\rho/U\) grows as \(d^\beta\).

For fixed \(d,J\), choose \(N\) arbitrarily large above the
degree of \(\rho\). On the curve take \(\nu=\rho\,d\tau_N\).
The equally spaced conditional grid has exactly one point
per cell and integrates \(\rho\) exactly, so the first marginal
is Haar. The cell masses are the sampled \(\rho/N\) and,
for the reference, the integrals of \(U\) over the cells.
By continuity, strict positivity and compactness, take \(N\)
so large that the sampled \(\rho\) is at most twice its value
anywhere in the same cell, uniformly in \(z\). Jensen and
(RCM5) give (RCM1) with an absolute factor \(2^a\) in its
constant. Taking \(N\) still larger preserves these conclusions
and meets any prescribed divergent envelope for the degree
and the upper and reciprocal lower bounds.

Let \(d,J\to\infty\), choosing \(N\) sufficiently large at each
step. For every fixed \(M\), the mass on cells with
\(N p_j\le M\) is at most the uniform grid average of
\(\min(\rho,M)\). For fixed \(d,J,M\) the latter tends,
uniformly in the rotation, to its circle integral. To bound the
integral split at \(|\arg(y^d)|\le J^{-1/2}\). The contribution
there is at most \(M/(\pi\sqrt J)\); off this set use the
orbit mean of \(v_d\) and the Fejér tail estimate to obtain
\(J^{-1}+C/\sqrt J\). Taking \(N\) to give averaging error
at most \(1/J\) for the integers \(M\le J\) suffices for
every fixed threshold in the limit. Thus these laws escape
(10) with limiting tail mass one and still obey (RCM2).

A finite check used \(\beta=0.4,\ a=2,\ J=d/2,\ N=16dJ\)
on the rotation \(y_j=\exp(2\pi i(j+0.33)/N)\). The entries
in the moment column use sampled \(U\) as in (RCM5), not
cell averages. They illustrate the example only.

| \(d\) | grid mean of \(\rho\) | grid mean of \(\rho^2/U\) | mass at \(\rho>8\) | maximum \(\rho/U\) |
|---:|---:|---:|---:|---:|
| 8 | 1 | 1.369 | 0.000 | 3.27 |
| 32 | 1 | 2.887 | 0.588 | 11.56 |
| 128 | 1 | 4.554 | 0.871 | 27.01 |
| 512 | 1 | 5.898 | 0.930 | 52.34 |
