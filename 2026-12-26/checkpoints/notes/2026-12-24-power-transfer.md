# Power transfer and the uniform approximation question

Research note from the Bidisk corona problem chat, 24 December 2026, 02:55 UTC. The argument below is the completed response from that chat, with project-relative references. Its mathematical claims still need independent verification.

I obtained a **sharp power-transfer lemma** that strengthens §13 of the conditional-variance note, together with a simpler equivalent formulation of the endpoint problem. Both are conditional only on the estimates already established in the saved notes.

The full corona problem remains unresolved.

## 1. Sharp power-transfer lemma

Fix the row length and gap, and write \(s=S_z\). Then

\[
\boxed{S_{z^N}=S_z\qquad(N\ge1).}
\]

More generally, for every \(\varepsilon>0\) and integers \(D>n\ge0\), there are solutions of

\[
FG+z^D H=z^n
\]

satisfying

\[
\boxed{
\begin{aligned}
\|H\|_\infty&\le s+\varepsilon,\\
\|G\|_\infty&\le C_{\delta,m,\varepsilon}
 \left(1+\log\left(1+\frac D{n+1}\right)\right)^\gamma ,
\end{aligned}}
\]

where \(0<\gamma<1\) is the exponent in the fractional-kernel note.

Previously, the second coefficient was bounded by an unspecified \(C_\delta\).

### Proof

Put \(d=D-n\), choose \(\tau>0\), and set \(r=e^{-\tau/d}\).

By the definition of \(S_z\) and disk automorphisms, for every \(a=r\xi\) we can choose uniformly bounded columns \(W_a\) satisfying

\[
c_a=1-FW_a\in(z-a)A,\qquad
\|c_a\|_\infty\le s+\eta.
\]

The choices can be made continuous in \(a\) by local continuation and a partition of unity, allowing arbitrarily small slack.

Use the averaging construction from [Powers and projections, lines 679–714](<../../outputs/powers-and-projections.tex#L679>):

\[
T=\int_{\mathbb T}(z/a)^dP_a(z)c_a\,dm(\xi),
\]

\[
V_j=\int_{\mathbb T}
 \left(\frac{z^{d+j}}{a^d}-a^j\right)P_a(z)W_a\,dm(\xi).
\]

Pole cancellation gives \(T\in z^{d+1}A\) and \(V_j\in A^m\). Harmonic averaging gives

\[
z^j(1-T)=FV_j+E_j,
\]

with

\[
\|T\|_\infty\le e^\tau(s+\eta),\qquad
\|E_j\|_\infty\le(1+s+\eta)e^{-\tau j/d}.
\]

The crucial additional step is to apply equation (19) of [Fractional kernels, lines 773–805](<../../output/pdf/fractional-kernels-and-hyperbolic-disk-images.tex#L773>) with \(\Phi(t)=t\), obtaining

\[
z^n=FA+z^{D+j}B,\qquad \|B\|_\infty\le C_\delta.
\]

Multiplying by \(1-T\) gives the exact identity

\[
\begin{aligned}
z^n={}&F\big[A(1-T)+z^DBV_j\big]\\
&+z^D\big[T/z^d+BE_j\big].
\end{aligned}
\]

Consequently,

\[
\|H\|_\infty
\le e^\tau(s+\eta)
+C_\delta(1+s+\eta)e^{-\tau j/d}.
\]

First choose \(\tau,\eta\) sufficiently small, then choose \(j=\lceil L_\varepsilon d\rceil\) sufficiently large. This gives the desired \(s+\varepsilon\) bound while retaining the logarithmic estimate for \(G\).

For disk-algebra data, the bounded holomorphic solutions in (19) can be dilated and their arbitrarily small equation error corrected using an individual algebra inverse of \(F\). This requires no uniform inverse bound.

Taking \(n=0,D=N\) proves \(S_{z^N}\le S_z\). The reverse inequality follows by divisibility. \(\square\)

## 2. A consequence for the supercritical case

Suppose \(s>1\). Applying the new identity to equation (15) in [the conditional-variance note, lines 580–611](<../../output/pdf/conditional-variance-and-the-half-radius-threshold.tex#L580>) gives

\[
\limsup_j\|R_j-T_{j,N}\|_{L^2(\sigma_j)}^2
\le (s+\varepsilon)^2-s^2.
\]

Thus the extremal residual for the original slice can be approximated, in its extremal measure, by residuals divisible by **every prescribed power of \(z\)**.

This holds starting from the first power. The previous result required passing to sufficiently large powers.

## 3. A simpler equivalent endpoint problem

Define the unrestricted quadratic approximation cost

\[
B_z=\lim_{K\to\infty}
\sup_{F,\nu\in\mathcal P_z}
\inf_{\substack{G\in A^m\\\|G\|_{L^2(\nu)}\le K}}
\|1-FG\|_{L^2(\nu)}.
\]

There is no slice constraint here, and the column budget is measured only in \(L^2(\nu)\).

Under failure of the uniform corona bound, I obtain

\[
\boxed{B_z^2=1-\frac1{S_z^2}.}
\]

For the upper bound, take a residual \(R=1-FH\in zA\) of norm at most \(s+\varepsilon\). Since \(\int R\,d\nu=0\), testing \(G=H/s^2\) and letting \(\varepsilon\downarrow0\) gives the result.

For the lower bound when \(s>1\), use the penalty construction in [lines 511–569](<../../output/pdf/conditional-variance-and-the-half-radius-threshold.tex#L511>). Equation (14), with \(D=R_jG\), actually yields

\[
\left|\int F_jG\,d\sigma_j\right|
\le o(1)\|G\|_{L^2(\sigma_j)}.
\]

Here the replacement of \(|R_j|^2\) by \(s^2\) is justified by its \(L^2\) convergence and Cauchy–Schwarz.

Write \(u_j=1-P_{z\mathcal L_j}1\), \(r_j=\|u_j\|_2\), and \(\nu_j=|u_j|^2\sigma_j/r_j^2\). Then

\[
r_j^2\longrightarrow1-s^{-2}.
\]

For every column of fixed \(L^2(\nu_j)\) budget,

\[
r_j\|1-F_jG\|_{L^2(\nu_j)}
\ge\left|\int u_j(1-F_jG)\,d\sigma_j\right|
=r_j^2-o(1).
\]

This proves the reverse bound.

## 4. The next concrete lemma

The endpoint \(S_z\le1\) is therefore equivalent to the following assertion.

> For every \(\varepsilon>0\), there exists \(C_{\delta,m,\varepsilon}<\infty\) such that, for every admissible row \(F\) and every \(\nu\in\mathcal P_z\), some analytic column \(G\) satisfies
> \[
> \|G\|_{L^2(\nu)}\le C_{\delta,m,\varepsilon},
> \qquad
> \|1-FG\|_{L^2(\nu)}<\varepsilon.
> \]

This is a useful target because it removes both the uniform-norm budget and the interpolation constraint from the approximation problem.

The remaining difficulty is uniformity over all restricted measures. Even after establishing this lemma, one must still exclude \(S_z=1\) under failure to obtain the full theorem, as explained in [§19, lines 813–846](<../../output/pdf/conditional-variance-and-the-half-radius-threshold.tex#L813>).
