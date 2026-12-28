# Phase averaging the perturbed adjoint

26 December 2026. Use the selected parents of
[Analytic perturbations](2026-12-26-stability-under-analytic-row-perturbations.md)
before a change of variables. Only (SAP1) and the descent
inequality giving it are needed. The gap is \(\delta-o(1)\)
on this sequence, with no \(S_z\) assumption. Write
\(\lambda=\lambda(F)\) and \(b=\lambda q(\lambda)\to0\).

## 1. An estimate on all weighted analytic vectors

For any torus probability \(\nu\), use
\(\mathcal H=\overline A^{L^2(\nu)}\). Write
\(T=M_F^*/\lambda\) on this analytic space and
\(J=M_h^*\) for an algebra row \(h\) of norm at most one.
Then for every \(x\in\mathcal H,\ \|x\|\le1\), set
\(d_x=\|T x\|^2-\|x\|^2\ge0\). Whenever \(d_x=o(1)\),
\[
       \boxed{\quad
       \|T y-Jx\|^2\ \ge\
          \|y\|^2-C(b^{2/3}+\sqrt{d_x})(1+\|y\|^2)
                 \qquad (y\in\mathcal H).\quad}                 \tag{PAA1}
\]
In particular **no** bound on \(y\) or a multiplier
generating it is required. The small error is uniform
in the testing law.

Indeed, for \(t\) on the circle of radius \(r\le1\)
the ratio \(\lambda(F-\lambda\bar t h)/\lambda\)
is at least \(1-C b r\) by the comparison with \(p\)
in Section 1 of the preceding note. Apply the adjoint
bound to \(x+t y\) and integrate in the phase of \(t\).
Analyticity in that phase gives the exact comparison
\[
  \|Tx\|^2+r^2\|Ty-Jx\|^2+r^4\|Jy\|^2
      \ge(1-C b r)^2(\|x\|^2+r^2\|y\|^2).                       \tag{PAA2}
\]
After division of the difference by \(r^2\), the losses
are bounded by \(C((b/r+d_x/r^2)+(b r+r^2)\|y\|^2)\).
Use \(r=\max(b^{1/3},d_x^{1/4})\). This proves (PAA1).

At \(x=1\) in an exact norming law, \(d_x=0\).
Taking \(y=P\bar u\) as in (SAP3) gives a quantitative
version with \(\bar u g-P\bar h\) after projection
and row-column identification. It holds also for any
\(u\) in the analytic closure, since \(|g|=1\) a.e.
and the adjoint identity holds by approximation for
each individual test. In particular the proof by
averaging does not need to estimate the pairing of
the second-order term with \(g\).

## 2. A relation lifting obstruction

Put
\[
 \mathcal K=\ker M_F,\quad
 D=\lambda M_F^*(M_F M_F^*)^{-1},\quad P_{\mathcal K}
      \text{ the analytic column projection onto }\mathcal K .
\]
These are defined on the same weighted spaces. The
operator \(D\) is a contraction and \(T D^*=I-P_{\mathcal K}\).
Thus (PAA1) applied to \(y=D^*Jx\) gives
\[
          \|D^*Jx\|^2\le
              \|P_{\mathcal K}Jx\|^2+C(b^{2/3}+\sqrt{d_x}).    \tag{PAA3}
\]
For any normalized algebra inverse \(g_0\) with
\(F g_0=\lambda,\ \|g_0\|_\infty\le2\),
\(D=(I-P_{\mathcal K})M_{g_0}\) by the uniqueness
of a solution orthogonal to \(\mathcal K\). Consequently
\[
        \|M_{h g_0}^*x\|\le
           3\|P_{\mathcal K}Jx\|+C(b^{1/3}+d_x^{1/4}).          \tag{PAA4}
\]
The product \(h g_0\) here is scalar.

Use the second Koszul map
\(K_2:\mathcal H\otimes\bigwedge^2\mathbb C^m\to\mathcal H^m\)
of \(F\), so \(K_2(e_i\wedge e_j)=F_i e_j-F_j e_i\).
Let \(\kappa_2(\nu)\) be the supremum, over unit vectors
in \(\mathcal K\), of the least Hilbert norm of a
preimage under \(K_2\), using zero for empty unit spheres.
It is at most \(1/\lambda\) by wedging with near-minimum
inverses. We have
\[
        \|P_{\mathcal K}Jx\|
                \le \kappa_2(\nu)\,\|M_F^*x\|.                  \tag{PAA5}
\]
Indeed \(K_2^*Jx\) has \(ij\) component
\(M_{h_j}^* M_{F_i}^*x-M_{h_i}^* M_{F_j}^*x\),
by commutation. The map sending a column \(a\) to
\((M_{h_j}^*a_i-M_{h_i}^* a_j)_{i<j}\) is a contraction
by compression of exterior multiplication by \(\bar h\).
Test against near-minimum preimages.

Thus any nonvanishing lower bound on the left of
(PAA4) along some sequence of \(h,x,\nu\) with
\(d_x\to0\) forces
\(\kappa_2(\nu)\gtrsim1/\lambda\) there, of the same
order as the full parent cost. For pairs,
\(\kappa_2(\nu)\le1/(\delta-o(1))\) by the pointwise
column norm and surjectivity onto \(\mathcal K\).
The stronger (SAP6) already applies to pairs.

At higher length the large second cost, if it occurs,
has a concrete witness. For \(k=P_{\mathcal K}Jx\)
with norm bounded below we have
\[
   M_F k=0,\qquad \|K_2^*k\|\le \lambda\sqrt{1+d_x},\qquad
       \lambda\|k\|\le \|K_2^*k\|.                              \tag{PAA6}
\]
Use \(K_2^*P_{\mathcal K}=K_2^*\) and (PAA5)'s proof
for the upper bound. The lower bound uses the lift
of \(k\) by wedging with an inverse. In particular for
each entry \(i\), the adjoint of the original row on
\(k_i\) need not be assumed small. The conclusion
concerns the alternating array. No bound excluding
(PAA6) for \(m>2\) is obtained here.

## 3. A longer identity

For \(y_0,\ldots,y_N\in\mathcal H\) extend by
\(y_{-1}=y_{N+1}=0\). The same argument, now with
\(\sum t^j y_j\), yields
\[
 \sum_{j=0}^{N+1}r^{2j}\|T y_j-Jy_{j-1}\|^2
   \ge (1-Cbr)^2\sum_{j=0}^N r^{2j}\|y_j\|^2
                              \qquad (0<r<c/b).                 \tag{PAA7}
\]
The larger range follows from the same descent inequality,
choosing the absolute constant \(c\) small enough that
the lower factor is positive. There is no dependence on
\(N\). For the recursion \(y_j=D^*J y_{j-1}\) the internal
errors are exactly \(-P_{\mathcal K}J y_{j-1}\). One must
keep the final term \(r^{2N+2}\|J y_N\|^2\), or prove an
estimate allowing its removal. No infinite-chain exchange
is being used.
