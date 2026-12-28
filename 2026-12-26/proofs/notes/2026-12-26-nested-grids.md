# Weighted transfer on nested cyclic grids

26 December 2026. A further class of estimates for (3) in [the supplement](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex), with notation (C1)–(C9) from [Concentrated weights](2026-12-26-concentrated-weights.md). All estimates use the original Euclidean gap on the closed bidisk.

## 1. Change of a weight

Let \(D=\iota_F\) and say that \(W\) has bound \(K\ge1\) if every \(D\)-cycle in the analytic \(L^2(W\,dm_2)\) complex has a preimage of norm at most \(K\) times its norm, in every exterior degree. At top degree require that all cycles be zero. The weights below are individually bounded above and away from zero, without fixed bounds on the two numbers.

Suppose that a weight \(W\) has bound \(K\) and is invariant under \(w\mapsto\omega w\) for all \(d\)-th roots of unity \(\omega\). Put \(y=w^d\) and take \(p\in H^\infty(\mathbb D)\) with \(\|p\|_\infty<1\). Then both
\[
 W\,|y-p(z)|^2,\qquad W\,|y-p(z)|^{-2}
 \quad\text{have bound at most } C_{m,\delta}K .
 \tag{G1}
\]
Indeed group coefficients by their residues modulo \(d\), as in (C4). In every exterior degree the squared boundary norm becomes the integral of the squared Euclidean coefficient norm against the same scalar weight in \((z,y)\). In the grouped model the differential is \(D(z,y)\) from (C7). The analytic homotopy \(S(z)\) for \(D(z,p(z))\) has norm at most \(C_{m,\delta}\) on each of the three spaces by scalarity of the weight. No estimate is needed on a change of \(d\)-dimensional norm.

For the numerator multiply a cycle \(h\) by \(u=y-p\), solve \(Da=uh\) in the initial weight and take \((a-D(Sa))/u\). At the graph \(a\) is a cycle and \(D(Sa)=a\), so the numerator vanishes there. For the denominator take \(Sh\) first, solve \(Da=(h-D(Sh))/u\) in the initial weight and take \(Sh+ua\). The divided expressions belong to the analytic Hardy space by the bounded divided difference operator for this individual \(p\), and the indicated norms after cancellation give (G1). Neither construction uses a bound for that divided difference uniform in \(p\). The same proof applies after exchanging \(z,w\).

There is an immediate extension to weights with a uniform comparability bound rather than exact invariance. If
\(\max_{\omega^d=1} W(z,\omega w)\le B\min_{\omega^d=1} W(z,\omega w)\)
almost everywhere, comparison with the averaged weight gives a crude bound with an additional factor \(B^2\), since the ratio to that average is between \(1/B\) and \(B\) and the comparison is used twice. A direct use of \(S(z)\) costs only \(\sqrt B\) up to the fixed constant. In fact on each orbit the Fourier change of basis is unitary for the unweighted norm and has condition number at most \(\sqrt B\) from the unweighted norm to the weighted one. The operator \(S(z)\) occurs only once in each expression in (G1).

## 2. Iteration and slopes

Let \(d_{i+1}\mid d_i\) for \(1\le i<k\), with repeated values allowed, and let the signs \(\epsilon_i\) be \(+1\) or \(-1\). The weights
\[
 W=|a(z)|^2\prod_{i=1}^k |w^{d_i}-p_i(z)|^{2\epsilon_i}
 \tag{G2}
\]
have bound \(C_{m,\delta}^{1+k}\). Here \(a,1/a\in H^\infty(\mathbb D)\). Start with the product bound transferred by \(a\). Each step has the needed symmetry since all preceding exponents are divisible by \(d_i\). There is no restriction on the ratios of the successive degrees, on the strict centers \(p_i\), or on possible overlaps of their peaks. Moreover one may append any finite list of graph factors
\[
 |w-q(z)|^{\pm2},\qquad |z-s(w)|^{\pm2}
 \tag{G3}
\]
in either order, with one additional factor \(C_{m,\delta}\) per step. In the scalar case no symmetry remains necessary. The same rule (G1) can start from any other known weight with the required symmetry and bound.

Take a positive polynomial density \(\rho\,dm_2\in\mathcal P_z\) satisfying (C1) and the degree restriction there. If \(\rho\le C_0 W\), \(\int W\,dm_2\le C_1\) for such a weight, constant right side division and then (C2) give zero infimum in (3) at a budget depending only on \(m,\delta,A,C_0,C_1\) and an upper bound on the number of factors. This dependence does not include \(N\), the individual row, or the locations, degrees or relative widths of the peaks.

Here is a two-slope example. Let \(d,e,a,b\) be positive integers, \(d\mid e\), \(db\ne ea\), and \(L,J\ge2\). Assume
\(e>(L-1)d,\ b>(L-1)a\). Use
\[
 \rho=\tfrac14(1+\mathcal F_L(w^d\bar z^a))
                (1+\mathcal F_J(w^e\bar z^b)).
 \tag{G4}
\]
It integrates to one because the two monomials are independent Haar variables, by the nonzero integer determinant. It has Haar first marginal and all nonconstant Fourier indices have opposite nonzero signs: in the presence of a nonzero second frequency it dominates the first in both coordinates. Thus \(\rho\,dm_2\in\mathcal P_z\). Dominate each normalized factor by the corresponding half Haar and half Poisson mixture as in (C9), using \(r=1-1/L\) and \(s=1-1/J\), respectively, and an absolute constant. By (C6) the product majorant is of type (G2) with four factors, and has integral one by the same independence. One may take \(N\) as large as needed to meet the slow envelope and (C1).

This example can escape the tail condition. For instance choose \(d=a=1,\ e=2L,\ b=2L+1,\ J=L\). In \(|\arg(w\bar z)|\le1/L\) the first factor is bounded below by \(cL\) and the second normalized factor is at least \(1/2\). Hence a fixed positive mass lies on arcs of lengths tending to zero, with conditional density there at least \(c'L\). On the curve take \(N\) large enough that the number of points in these arcs in every rotation is bounded below by \(c'' N/L\). The same lower bound on total mass in cells with \(N\) times the cell mass tending to infinity follows as in (C9).

## 3. Why this argument does not yet give the general case

The Cauchy corrections in (G1) give a multiplicative cost for each factor. No uniform bound as \(k\to\infty\) follows, even with widely separated degrees. The iteration uses exact divisibility or a uniform comparison of the angular weights at each step. There is also no proof that a fixed number of such factors with bounded integral dominates general positive densities obeying the mixed Fourier restriction.

