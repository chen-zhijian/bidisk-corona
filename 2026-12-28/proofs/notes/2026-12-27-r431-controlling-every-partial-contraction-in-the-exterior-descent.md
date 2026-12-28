# R431. Controlling every partial contraction in the exterior descent

27 December 2026. Endpoint. Working proof conditional on failure. We strengthen [R425](2026-12-27-r425-descent-through-exterior-degrees-and-the-mth-tensor-cost.md) by tracking the **intermediate ordered lifts**. The initial inverse can be prescribed. This gives a sublinear gain relative to the elementary cost of the whole finite array, and permits errors in every step of the adjoint iteration. No symmetry is imposed on the lifts.

## 1. Statement

Take \(H=F/\lambda\), \(\lambda=1/M\), \(b=q/M\), \(q=(1+\log M)(1+\log(1+\log M))^2\) for the selected failing sequence in [R199 §1](2026-12-26-stability-under-analytic-row-perturbations.md). The fixed row length is \(m\ge3\). The closed bidisk bounds are \(\delta-o(1)\le |F|\le1\) with fixed \(\delta>0\). All arrays below have entries in the bidisk algebra, with supremum of the Euclidean norm in ordered tensor slots. Each \(H\) contracts the first slot. Put \(\beta=3^{2-m}\).

For every inverse \(g\) of \(H\) with \(\|g\|_\infty\le2\) and every \(1\le S\le b^{-\beta}\), there are arrays \(Y_j\) in \(j+1\) slots satisfying
\[
 \boxed{\begin{gathered}
      Y_0=g,\qquad H Y_j=Y_{j-1}\quad(1\le j\le m-1),\\
      \|Y_j\|_\infty\le C S^{3^j-1}\quad(0\le j\le m-2),
             \qquad\|Y_{m-1}\|_\infty\le C/S .
 \end{gathered}}                                                  \tag{PCD1}
\]
Here and below constants depend only on the original class. For instance at \(m=3\), one can lift the prescribed column to a matrix of norm at most \(C S^2\) and **this same matrix** through \(H\) to a third tensor of norm at most \(C/S\).

At \(S=b^{-\beta}\) the final tensor gives the \(m\)-slot estimate of (XDT1). In contrast, starting with only its norm bound and contracting backwards directly can charge \(\|H\|_\infty\le M\) at every step and need not give the prescribed \(g\).

## 2. Chains for coefficients of exterior vectors

We use cycles and coefficient notation of (XDT3). A chain of length \(n\) for a scalar \(a\) means tensors \(B_j\) in \(j\) slots, \(B_0=a,\ HB_j=B_{j-1}\) for \(1\le j\le n\). Chains add and can be multiplied by the same algebra scalar at every level. On fixing a parent, chains with given positive norm allowances in each slot define a norm on scalar inputs by the infimum of the maximum of the ratios of the norms to the allowances. This norm is equivalent to the algebra norm if the level zero allowance is included. Indeed tensor powers of any fixed inverse yield chains. Thus estimates on chains pass to continuous integrals of **inputs** by the triangle inequality, with no selection of lifts depending continuously on the input.

For \(1\le k\le m-1,\ n=m-k\), let
\[
             a=[Z\wedge g]_J,\quad |J|=k,\quad
  \iota_H Z=0,\quad \deg Z=k-1,\quad \|Z\|_\infty\le1 .
\]
Allow all the inverses \(g\) of §1. We claim there is a chain for \(a\) with
\[
   \|B_j\|_\infty\le C S^{3^j-1}\quad (0\le j<n),\qquad
   \|B_n\|_\infty\le C/S,\qquad 1\le S\le b^{-3^{1-n}} .           \tag{PCD2}
\]
For \(n=1\), use [R400 (ECD2)](2026-12-27-r400-uniform-division-of-exterior-products-of-near-inverses.md): a coefficient of \(Z\wedge g\) has a lift through \(H\) of norm \(O(b)\), and \(b\le1/S\). The input norm is bounded by two.

Suppose \(n\ge2\), and apply (PCD2) at \(k+1\) using \(S^3\), which fits the allowed range there. Every coefficient of a unit \(k\)-cycle \(W\) has a chain of length \(n\) with
\[
    \|B_0\|_\infty\le1,\quad
    \|B_j\|_\infty\le C S^{3^j-3}\quad(1\le j<n),\qquad
    \|B_n\|_\infty\le C/S^3 .                                     \tag{PCD3}
\]
Indeed \(W=\iota_H(g\wedge W)\). Use the first lift given by the appropriate signed coefficients of \(g\wedge W\), retaining the first lifted index as the **last** slot in every later tensor. On those coefficients use the chains at \(k+1\), with a sign from switching \(g\) and \(W\) if needed. A fixed number of entries costs only a class constant.

For the original \(Z\) form \(hv=[Z\wedge v]_J\). Use (XDT5) on \(|s|\le R=2S\), with \(G(0)=g\). Here \(n\ge2\) ensures \(2S\le 2b^{-1/3}\le c/b\) on a tail. Write \(a_s=hG(s)\), \(U_s=\partial_{\bar s}G(s)\). The construction by uniformly overlapping disks of fixed small radius gives
\[
       (H-sh)G(s)=1,\qquad
       \|G(s)\|_\infty+\|U_s\|_\infty\le C .
\]
By Cauchy–Green the input \(a=a_0\) is the boundary average of \(a_s\) minus the area integral of \(\partial_{\bar s}a_s/s\) with measure \(dA(s)/\pi\).

* On the circle, \(a_s=H(G(s)-g)/s\), so the first lift has norm at most \(C/R\). Lift successively by prepending \(g\). This gives \(O_m(1/R)\) at every positive level, while the input itself has norm \(O(1)\).
* In the disk,
\[
        \partial_{\bar s}a_s=[Z\wedge\Theta_s]_J,\qquad
  \Theta_s=(1+s a_s)U_s-s(hU_s)G(s).
\]
Indeed \(H\Theta_s=0\), \(h\Theta_s=hU_s\). The \(k\)-vector \(Z\wedge\Theta_s\) is a cycle of norm \(O(1+|s|)\), so its coefficient has the estimates in (PCD3) scaled by that factor. At positive levels integration costs at most \(C\int_0^R(1+r)\,dr\le C' S^2\). This gives \(C S^{3^j-1}\) for \(1\le j<n\) and \(C/S\) at \(n\).

For precision at level zero one may first use the norm of chains with allowance \(S^2\) there and the intended allowances at the other levels. The input of the resulting chain is \(a_0\) exactly, hence its level zero norm is at most two regardless of that intermediate allowance. The area integral can first omit a disk of radius tending to zero, by integrability in the fixed norm. Take a chain within constant slack of the infimum. This proves (PCD2), and taking \(k=1,\ Z=1\) on each coordinate of \(g\) proves (PCD1).

## 3. Weighted arrays and inexact adjoint orbits

For \(1\le r\le1/b\) choose
\[
                             S=r^\beta
\]
in (PCD1). This gives
\[
     \left\|\left(\sum_{j=0}^{m-1} r^{2j}|Y_j|^2\right)^{1/2}
                       \right\|_\infty
                         \le C r^{m-1-\beta} .                   \tag{PCD4}
\]
Indeed \(S^{3^j}\le r\) for \(j\le m-2\) and \(j+1\le m-1\). Equivalently the system of [R417](2026-12-27-r417-ordered-derivatives-and-simultaneous-estimates-on-a-bidisk-law.md) at physical ratio \(\lambda r\) and depth \(m-1\), with prescribed algebra initial inverse \(M g\), costs at most \(C M r^{m-1-\beta}\). The value \(r^{m-1}\) in the elementary relative bound comes from taking powers of \(g\).

For a unital completely contractive representation as in R425 §5 let \(T=M_H^*\). Take vectors \(Z_j\) with \(j\) ordered slots, \(Z_0=x\), \(Z_m=0\), and set \(e_j=T Z_j-Z_{j+1}\) for \(0\le j<m\). For \(1\le S\le b^{-\beta}\),
\[
 \boxed{\quad
  \|x\|\le C\left(\sum_{j=0}^{m-2} S^{3^j-1}\|e_j\|
                                   +S^{-1}\|e_{m-1}\|\right).
       \quad}                                                     \tag{PCD5}
\]
Indeed \(\sum_{j=0}^{m-1}M_{Y_j}^*e_j=x\) by (PCD1), since \(M_{Y_j}^* T=M_{Y_{j-1}}^*\) for \(j\ge1\). Complete contractivity and the triangle inequality give the claim. On the exact orbit take \(Z_j=T^j x\) through \(j=m-1\) and \(S=b^{-\beta}\). One recovers the lower bound \(c b^{-\beta}\|x\|\) for \(\|T^m x\|\). The tradeoff here applies even when the intermediate vectors are not exact iterates. For \(m=3\) it gives, for instance,
\[
   \|x\|\le C\big(\|Tx-y\|+S^2\|Ty-z\|+S^{-1}\|Tz\|\big).
\]
A direct substitution of approximate iterates in (XDT15) could cost powers of \(M\) on the errors.

## 4. Limitation of a single polynomial

A prescribed central value is useful for comparisons on the original exact laws. Summing the homogeneous terms on a relative shift ball \(|u|\le r\) leaves a residual bounded by \(C r^m/S\). Thus (PCD4) alone does not give a small residual for growing \(r\). Taking \(S\) of order \(r^m\) when admissible does give a joint inverse by dividing by the pairing, but pays \(C r^{m/\beta-2}\) in the relative column bound from the penultimate term. A next test is to treat the boundary contribution and the cycle contribution of the chain estimates at different depths to control **all** orders jointly, with smaller growth. The weighted bound here is for a finite depth. It does not force the original inverse cost to be bounded.
