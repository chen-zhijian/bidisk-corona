# Multiple widths in the separated sampling estimate

26 December 2026. Approximation. This gives a direct
uniform estimate in (3) for a number of independently
broadened conditional laws that need not be bounded.
The argument uses the residual bound in (FR3) twice.
The separation required is independent of the widths
and mixture weights.

## 1. Result

Fix \(b,m,\delta,C_1\) and \(0<\epsilon<1\).
Let \(\sigma_i\in\mathcal P_z\) be supported conditionally
on at most \(b\) points per equal angular \(d_i\)-cell
with the first \(d_i-1\) conditional moments zero.
Take \(a_i>0,\ \sum_i a_i\le1\). Put
\(J_T(x)=T/(1+T\,{\rm dist}(x,1))^2\).
There exist finite constants \(L,K\), depending only on
the fixed parameters, such that if
\[
         d_{i+1}\ge Ld_i,\quad 1\le T_i\le N,\qquad
    J_N*\lambda_z \le C_1\big(1+\sum_i a_i J_{T_i}*\sigma_{i,z}\big)
                                                                  \tag{MW1}
\]
then for every parent row \(F\in A(\mathbb D^2)^{1\times m}\),
\(\delta\le|F|\le1\) throughout the closed bidisk,
\[
      g\in A_{\Gamma_N}^m,\qquad
      \|g\|_{L^2(\lambda)}\le K,\quad
      \|1-\widetilde Fg\|_{L^2(\lambda)}\le\epsilon               \tag{MW2}
\]
is attainable. Here \(N\ge2,\ T_i\) are integers,
\(\lambda\) has first marginal Haar and is carried on
\(w^N=z^{N+1}\), and use the usual curve parametrization.
As in (SB5) of
[Singular bands](2026-12-26-singular-bands-and-direct-semigroup-sampling.md),
one can use the conditional grid probabilities
\[
       N^{-1}\left(1-\sum_i a_i+
             \sum_i a_i(\Phi_{T_i-1}*\sigma_{i,z})(\omega)\right)
              \quad(\omega^N=z^{N+1}).                          \tag{MW3}
\]
Indeed convolution with \(J_N\) and the discrete kernel
bound of (SB5) prove (MW1) with an absolute constant.

For the proof define the nonnegative normalized polynomial
\[
  V_T(e^{it})=\frac{|\sum_{j=0}^{T-1}e^{-j/T} e^{ijt}|^2}
                     {\sum_{j=0}^{T-1}e^{-2j/T}}\asymp J_T(e^{it}).
\]
Use the geometric sum and \(1-e^{-1}\le|1-e^{-1+iTt}|\le2\).
Write \(p_i=V_{T_i}*\sigma_{i,z},\ d\nu_i=p_i\,dm_2\).
We prove a common ambient bound and any prescribed
residual norm in \(m_2+\sum_i a_i\nu_i\).
The sampling proof of (SB4), Section 2, applies verbatim
with that measure in the estimate of the smooth cutoff,
giving (MW2) at the adjusted tolerance.

## 2. One broadened conditional law with an ambient bound

Omit \(i\) temporarily. The first moment gap gives
\(\sigma_z(I)\le C(m(I)+1/d)\) on every arc, as in (FR3).
Consequently \(p\le C(1+T/d)\) by integration in
concentric dyadic shells. Also \(\nu\in\mathcal P_z\)
and has the same gap by convolution. If \(T\le d\),
then \(p=1\). Suppose \(T>d\). We show that for every
\(\tau>0\) one can choose
\[
        Q\in A^m,\qquad\|Q\|_\infty\le C_\tau,\qquad
                    \|1-FQ\|_{\nu}\le\tau,                      \tag{MW4}
\]
where \(C_\tau\) may depend on \(b,m,\delta\) but is
independent of \(T,d\).

First divide \(w^T\) approximately. At most
\(C_b(1+B)d\) cells of the \(T\)-grid meet the arcs
of radius \(B/T\) around the atoms of \(\sigma_z\).
Their union misses \(\nu_z\)-mass at most \(C/B\).
Thus with \(p_T(z,w)\) the conditional cell mass for
\(\nu_z\), \(\nu\{d p_T<u\}\le C/B+C_b(1+B)u\).
Use (HC1) of
[Moment cutoffs](2026-12-26-moment-cutoffs-for-high-powers.md)
with \(n=T,\ M=\beta T/d\).
The bounded analytic polynomial \(h\) there, with analytic
bounded first-variable coefficients, satisfies
\[
     \|w^T-h\|_{\nu}^2\le C/B+C_b(1+B)u+C\beta/u,\qquad
     \int|h|^4dm_2\le d/(\beta T).
\]
Apply (ST1) of
[Scaled tuple approximation](2026-12-26-scaled-tuple-approximation.md).
By the density bound the squared error of \(FP\) from
\(h\) in \(\nu\) is at most \(C\xi^2/\beta\), with
\(\|P\|_\infty\le C_\xi\).
Choose \(B,u,\beta,\xi\) in this order. Radial approximation
with slack is legitimate since \(\nu\) is absolutely
continuous. This gives (LC5) at any tolerance with a
uniform ambient bound.

Now use (LC4)–(LC6) of
[Local cluster counts](2026-12-26-approximation-from-local-cluster-counts.md)
with \(R=d,\ \alpha=1\).
The conditional \(d\)-cell masses are at most \(C/d\)
by the gap. For (LC4), in each \(d\)-cell use all atoms
of that cell and its two neighbors for \(\sigma_z\), and
in addition the nearest atom in each direction outside
the cell if such atoms exist. This gives at most \(3b+2\)
centers. Indeed the closest atom outside is among the
two extreme choices as seen from the endpoints of the
cell in the two directions. Thus the displacement has
tail \(C/B\) in units \(1/T\). In (LC6) take \(h=1\).
All columns and the factor \(b\) of that equation are
uniformly bounded in the ambient norm for fixed tolerance.
The descent from \(T\) to \(\lfloor cT\rfloor\) there
uses (11) with bounded ratio. The approximate division
of \(w^T\) just established has the same ambient property,
so the product in that proof and radial approximation give
(MW4). Only the augmented low part of the row is evaluated
at the centers in (LC4). No regularity bound on \(F\)
at this scale was used.

## 3. Dilute and concentrated summands

Use \(t_i\) of (FR1) in
[Fixed ratios](2026-12-26-fixed-ratios-for-many-conditional-laws.md)
and write \(x_i=t_i T_i/d_i\). Two estimates will be needed.

* If \(\mathcal D\) consists of indices with \(x_i\le R,\ R\ge1\),
then
\[
                 \left\|\sum_{i\in\mathcal D} a_i p_i\right\|_{L^2(m_2)}
                                      \le C\sqrt R .             \tag{MW5}
\]
In fact a test function \(f\) can be replaced in its
integral against each \(p_i\) by the truncation to
\(|k|\le M_i=\lceil R d_i/t_i\rceil\) in \(w\).
By Cauchy–Schwarz over the laws, (FR4) for these truncations
gives (MW5). For clarity, use \(M_i=\lceil 4 R d_i/t_i\rceil\)
if needed for successive ratios at least two. The proof
of (FR4) works on both frequency signs separately, with
the two blocks \([0,d_i)\) and \((-d_i,0)\) at cost
\(2\|f\|_2\); on a shell the coefficient is at most
\(C\sqrt R (2^j/M_i)^{1/2}\). It uses only the bounds of
the multipliers on coefficients. This proves the stated
dependence by duality.

* For each \(\eta\in(0,1/4)\) there are \(\rho>0\)
and \(X_\eta<\infty\), depending only on \(b,\eta\),
such that \(x_i\ge X_\eta\) implies (FR2).
Couple each point of \(\sigma_i\) to its \(V_{T_i}\)
displacement. Parent atoms of mass below \(\rho/d_i\)
cost at most \(b\rho\); displacements over \(c t_i/d_i\)
cost at most \(C/(c x_i)\). Choose \(\rho\) small first,
then \(X_\eta\) large with the \(c\) of (FR2).

Fix an overall norm tolerance \(e>0\). Take (MW4) at
\(\tau\) so small that \(C_0\tau<e/10\) in (FR3),
and fix \(C_\tau,R_\tau\) there, allowing slack.
Choose a finite integer \(J\) so large that
\(R_\tau/\sqrt J< e/10\).
Starting from \(R_0=1\), inductively choose \(\eta_j\)
small and \(R_{j+1}>\max(R_j,X_{\eta_j})\)
for \(0\le j<J\).
Choose \(\eta_j\) to make the corresponding terms
of the last two lines of (FR3) less than \(e/20\),
and in addition so that
\[
       C R_\tau\sqrt{R_j}\,
              (C C_\tau C_0\sqrt{\eta_j})<e^2/100               \tag{MW6}
\]
with the constants of (MW5) and (FR3). All choices are
made before seeing the laws. Make \(L\ge8\) large enough
to control the \(b/L\) contribution at cost \(e/20\);
then make \(\xi\) small to give the same required bounds
for the remaining terms at all these finitely many choices.

There is an interval \((R_j,R_{j+1}]\) carrying total
\(a_i\)-mass at most \(1/J\).
Apply (FR3) only to \(x_i>R_{j+1}\) with \(\eta_j\),
\(\rho\) as above, and the original \(t_i\).
It gives the required small error there and on Haar.
The omitted interval costs at most \(R_\tau/\sqrt J\)
in norm. For \(x_i\le R_j\), the squared error by (MW5)
is at most
\[
  C\sqrt{R_j}\|1-FG\|_4^2
       \le C\sqrt{R_j}\, R_\tau \|1-FG\|_2 ,
\]
using Haar norms. This is small by (MW6) and the choice
of \(\xi\). The empty concentrated family uses (MB2)
alone. This proves the assertion. In particular no
inequality between two successive widths \(T_i\) has
been assumed.

The argument still uses a lower bound on \(d_{i+1}/d_i\)
chosen for the tolerance. Even at arbitrarily large
spacing the individual \(\sigma_i\) require a bounded
local count and a moment gap.
