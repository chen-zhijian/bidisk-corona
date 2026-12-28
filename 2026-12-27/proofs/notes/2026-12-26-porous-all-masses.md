# Arbitrary masses and every common Poisson width on porous supports

26 December 2026. This note strengthens (BR1) of
[Branched porous directions](2026-12-26-branched-porous-directions.md).
It uses [Localized porous labels](2026-12-26-localized-porous-labels.md)
in place of the doubling estimates. It is a second proof of the
zero-width result (AB1) with different estimates.

Let \(m\) be fixed and \(F\) a row in the bidisk algebra with
\(\delta\le |F|\le1\) on the **whole closed bidisk**. Fix \(a>0\).
Choose independent Haar \(z\) and \(v\) with **arbitrary probability
law** \(\nu\) supported on any compact \(a\)-porous subset \(E\) of
the circle. Conditional on \(v\), let \(u\) have Poisson law at
\((1-\eta)v\) for \(0<\eta\le1\), and \(u=v\) for \(\eta=0\),
independently of \(z\). Finally choose uniformly among the roots of
\(w^d=\varphi(z)u\), where \(d\ge1\) is arbitrary and \(\varphi\)
is any disk inner function. For the law \(\mu\) of \((z,w)\),
\[
 \boxed{\quad b_{C_\epsilon}(F,\mu)\le\epsilon,\qquad
                   C_\epsilon=C(m,\delta,a,\epsilon).\quad}      \tag{PA1}
\]
As in (BR1), the conditional moments put \(\mu\) in \(\mathcal P_z\).
No supporting cell must have a prescribed amount of mass, relative or
absolute. Take \(E=\operatorname{supp}\nu\) if necessary, which
preserves the hole condition. We use the notation and proofs of
(BR2)–(BR10), including the convention for a constant inner motion.
Here are the complete changes in the approximation argument.

## 1. Angular scales and errors

Use the chain partitions in Section 3 of
[Porous labels](2026-12-26-porous-labels.md). At level \(p\ge1\)
the cells meet the hypotheses of (PL1) for \(N=2^p,\ b=a/16\).
On a short arc the points of any chain component are consecutive
in the angular order: an intervening point can be joined to the
chain, and the two external holes confine it to that arc.
The only place the estimates for doubling masses had been used
in (BR1) was the approximation of labels on the deep levels.
The orthogonal martingale identities and (BR6) are unchanged.
In particular \(\sum e_p^2\le K_{\rm inv}^2\), with \(K_{\rm inv}\)
the common bound in (BR4); we reserve \(K_p\) below for the
adjustable parameter in (PL1).

For the low slot range \(n<T\), with \(T=2^J\ge4\) at positive
width and \(T=\infty\) at zero width, fix \(q\ge1\) as in Section 3
of Branched porous directions. Retain \(p\ge p_0\) on blocks
\(2^t\le n<2^{t+1}\) for which \(t+q\ge p\), and omit these deep
levels on \(-2\le n<1\). Keep the earlier levels and the root on
all blocks. The total error for omitted terms is
\(C(2^{-q}+2^{-p_0})\) by the shifted square sums of (BR6).
The replacement of \(R(v)\) by \(R(u)\) in each retained initial part
costs \(C\sqrt{T\eta}\) in all, using (P22) times \(L\) and (BR6).
This is zero at \(T=\infty,\eta=0\). The early labels and the
fractional phase replacement by \(b_I^{-r/d}\) at deep levels have
the bounds given in Section 3 there; neither estimate requires
doubling.

Use (PL8) with \(c=2^{-q-3}\), obtaining constants
\(K_0,\alpha,\beta,C\) depending on \(a,q\). For positive width
let \(P=J+q\), and take, for \(p_0\le p\le P\),
\[
 K_p=\min\left(\lfloor 2^p/16\rfloor,\
               K_*+\lfloor\sigma(P-p)\rfloor\right)             \tag{PA2}
\]
where \(\sigma>0\) is fixed with \(C\sigma<(\log 2)/4\), and
\(K_*\ge K_0\) is an integer. Enlarge \(p_0\ge q+4\) so
\(\lfloor 2^{p_0}/16\rfloor\ge K_0\). A level \(P\) retained
on no blocks may be ignored. At width zero put
\(K_p=\lfloor 2^p/16\rfloor\) for all deep levels. In either case
\[
 \begin{split}
 \sum_{p\ {\rm deep}} e^{-\alpha K_p^\beta}
  &\le \sum_{p\ge p_0}e^{-\alpha\lfloor 2^p/16\rfloor^\beta}
         +\sum_{l\ge0}e^{-\alpha(K_*+\lfloor\sigma l\rfloor)^\beta},\\
 \sum_{p\ {\rm deep}} e^{C K_p}\sqrt{\eta 2^p}
  &\le C_q e^{C K_*}\sqrt{\eta T}\qquad (\eta>0).
 \end{split}                                                     \tag{PA3}
\]
The two series on the first line converge with tails tending to zero.
For the second use \(2^P=2^q T\) and the geometric series with ratio
\(e^{C\sigma}/\sqrt2<1\). At zero width the second sum is zero.
In particular the errors in (PL8) can be **summed in norm over
all levels**, even for the maximum of the Hilbert label sizes.

## 2. Using a single conversion on each level

For each deep \(p\) the retained slots are precisely
\(2^{p-q}\le n<T\) when nonempty. Use **one** positive and one
negative polynomial conversion on that entire interval. Take
\(J_p=2^{p-q-3}\) and split the original \(F\) at \(dJ_p\) in
the \(w\)-degree, retaining powers through \(dJ_p\), supported
through \(2dJ_p\). These two pieces have uniform bounds.
Use the positive labels against the low piece and the standalone
array, the conjugate labels against the remainder. Project after
the products to the entire retained interval. The integer angular
degree of positive terms in (BR2) is at most
\(3J_p+1\le 2^{p-q}\); the negative terms have the factor
\(y^j u^{-k}=y^{j-k}\varphi^k\) with
\(2\le k\le J_p\le j\). Thus the projected terms are physical
despite the two possible negative slots in the scalarized arrays.

At fixed \(z\) the Hilbert norms of the coefficients over the root
residues and array indices are bounded by
\(C(\sum_r|\ell_r(z)|^2)^{1/2}\) for every label, as in (BR7).
The phase factors \(b_I^{-r/d}\) have modulus one. By the root
basis isometry the estimate (PL8) applies before the uniformly
bounded multiplications and projection. Integrate in \(z\) to get
the errors in (PA3), times a fixed constant, with no factor from
the number of blocks or the dimension \(d\). Using a different
label for every slot block with these estimates would not justify
that summation.

For completeness the deep phase replacement itself has total cost
\(\le C(2^{-p_0}+\sqrt{\eta(P+1)})\) at positive width by
Cauchy–Schwarz on \(e_p\), and \(\le C2^{-p_0}\) at zero width.
Since \(\eta(P+1)\le C_q\eta T\), it fits the same choices.
The root and the finitely many early levels are handled exactly
as in (BR7), approximating their angular labels times the negative
fractional phases by fixed negative powers starting at \(-2\).
The number of levels and cells, and their derivative bounds, are
fixed before imposing the smallness condition on \(\eta T\).

Thus for a prescribed accuracy in (BR7), choose \(q\) large, then
\(\sigma\) small as above, \(p_0,K_*\) large, and the early
approximations and their common shift \(M\). Last take
\(\kappa>0\) small so that all the terms involving \(T\eta\le\kappa\)
are within the required tolerance. At zero width use the convergent
orthogonal block expansion with the same choices and (PA3).
This proves (BR7) with constants independent of mass ratios.
The proof of (BR8)–(BR10) now gives (PA1). In particular (BR3)
corrects the entire high-slot residual at positive small width
only after the target itself has become physical. For
\(\eta>\kappa/8\) ordinary product division suffices.

## 3. What the conclusion covers

This is uniform in the support, number of points, angular masses,
common Poisson width, motion and number of roots at fixed porosity.
The width is common to the direction law in this proof.
The transfer (C2) of [Concentrated weights](2026-12-26-concentrated-weights.md)
applies to positive polynomial densities under its derivative
hypothesis and one-sided domination by a fixed multiple of these
weights, with a rescaled tolerance and budget. This gives cases
of (3) outside a uniform tail condition on the cell masses.
General measures in \(\mathcal P_z\) need not admit this description,
and (PA1) alone does not imply \(B_z=0\).
