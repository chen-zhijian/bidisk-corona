# R324. A change of the uniform error at depth two

27 December 2026, endpoint. Working proof conditional on hypothetical failure alone. In the setting of [R317](2026-12-27-r317-arbitrarily-many-earlier-samples-at-a-winning-edge.md) the uniform obstruction for arbitrarily many earlier terminal leaves can disappear upon adding **one** earlier child per leaf. All comparisons still favor the edges toward the root. The number of branches grows with the input.

## 1. Statement

Use normalized Haar probabilities, Euclidean norms and the regular marked cells of [R307](2026-12-27-r307-prescribing-the-joint-law-of-the-two-orders.md). Start with any sequence of algebra rows \(F_*\) of fixed length \(m\), \(\delta\le |F_*|\le1\) on the **closed bidisk**, with infimum algebra inverse cost \(1/\lambda\to\infty\). We make additional choices in [R316](2026-12-27-r316-division-on-marked-graphs-without-the-endpoint-assumption.md) and R317. Take \(k=2\). The composed row \(F\) retains the same bounds and has cost \((1+o(1))/\lambda\). Denote the final probability cells by \(\rho_{ij}\), both marginals Haar. Use

* the tested edge \((z,w)\) of cell \((2,2)\),
* any number \(h\) of independent branches with intermediate variables \(v_a\) and first edges \((z,v_a)\) of cell \((1,2)\),
* in the depth-two case one terminal vertex \(t_a\) per branch and edge \((t_a,v_a)\) of cell \((2,1)\).

In each case use the product of the cell densities at the indicated pairs. It is a probability by removing leaves. Use \(d_h^{(i)}(K)\) for the infimum of the **integrated squared error** \(|1-F(z,w)G|^2\) over columns \(G\) in the algebra of all vertex variables with **ambient uniform** norm at most \(K\), at depth \(i=1,2\). Then for each fixed \(K<\infty\),
\[
      \inf_{h\ge1}d_h^{(1)}(K)\longrightarrow 1 ,
    \qquad
      \inf_{h\ge1}d_h^{(2)}(C)\longrightarrow 0,                 \tag{AB1}
\]
where \(C=C(m,\delta)\ge1\) is the bound with slack for genuine frozen disk inverses in R316. The same construction retains (ES1) for **all** earlier terminal marks and mixtures in both orientations. At depth two, every fixed \(h\) still gives \(d_h^{(2)}(K)\to1\) by [R312](2026-12-27-r312-shared-circle-variables-on-simple-graphs.md), or by degree counting. Indeed if \(hD_1\le L_2\) all additional factors have at most this much total negative allowance in \(z\) and none in \(w\). The support assertion (JL1) permits replacement of \(F\) by its cell error in the integral of \(FG\), which is then \(O(\lambda K)\).

Unlike [R320](2026-12-27-r320-chains-of-transfers-on-simple-graphs.md), we do not modify the law by additional mixed frequencies. We use the small opposite-coordinate degrees in the original dispersion. The upper construction actually recovers a character \(\bar z^{qTM}\) by an analytic algebra function of uniform norm at most one on the whole torus. The character supplies the pole allowance of a Laurent inverse.

## 2. Changes in the order of the scales

Use the notation and construction of R317 §§5–6, including (ES10)–(ES17). In particular the inputs, grid, exponents, accuracy goals including the relative error in (JL2), old peaks, constants for the angular and concentration estimates, and a small admixture weight \(0<\alpha<1/2\) are fixed first. For each such fixed list choose an integer \(l_1\) as large as necessary. Use
\[
 \begin{gathered}
    l_2=l_1^4,\qquad q=l_2^4,\qquad h=q^3,\\
     l'_1=q^{30},\qquad l'_2=(l'_1)^4 .
 \end{gathered}                                                  \tag{AB2}
\]
Use \(q\) as a virtual next first shift after the last cell. In particular the angular estimate of (MG4) for mark 2 has \(\kappa_2=a_4/l_2\) and \(q\kappa_2\to\infty\), with \(a_4>0\) fixed for this input list. This uses only the same continuity of the last inverse automorphism and the small off-arc terms as for mark 1. We retain the corresponding bounds after the two substitutions by increasing \(M,T\) as in R316.

First and second degrees are given by (ES10) with their respective lists. In the first axis keep (ES11) unchanged. In the second axis use the same prescription at the primed scales except that **only for the cell \((2,1)\)** replace \(\alpha\) by \(\alpha q^{-10}\). This is possible because the convolution of the probability and its row measure is chosen separately per cell, with identical convolution on both in that cell. The maps giving \(F\) are common. The change can only reduce the discarded admixture in the old bounds on rotation error. All concentration, variation, and (JL7) requirements of R317 §5.1 are retained. In particular the estimates only improve as regards the discarded probability. Write \(P_{ij}\) for these old probability densities. We have
\[
 \left|c\right|\ge3/4,\qquad
 c=\int u P_{12}(u,v)\,dm_2,\qquad
     \int |v-\xi'_1|^2 P_{21}(u,v)\,dm_2=o(q^{-6}) .            \tag{AB3}
\]
Here the second estimate needs a check beyond fixed-input concentration.

Indeed the first assertion follows already by the old concentration at \(\xi_1\). For the second choose the rotation in the automorphism of the second input as in R317 §5.1 but also require mean squared distance from its center at the first primed mark at most \(8\tau'_1\), where \(\tau'_1=a_2/l'_1\). Averaging in the rotation gives mean \(2\tau'_1\) by the disk mean value formula. The exceptional set of rotations violating the new request has measure at most \(1/4\). The probability request on the small denominator in R317 §5.1 can fail on a set of rotations of measure less than \(1/4\), by averaging and choosing \(a_0\) sufficiently small before fixing the other constants. Choose a rotation after \(l_1\) subject to both requests. The derivative bound and all other constants there are uniform in this choice. The squared displacement of a point under the main Fejér rotation has mean \(2/2^{H'_1}\) by its first Fourier coefficient. The small admixture contributes at most \(4\alpha q^{-10}\). This proves (AB3), with an upper bound \(O(q^{-30}+q^{-10})\) at fixed input. We take \(l_1\) large enough that the estimates after multiplication by \(q^6\) tend to zero on the diagonal.

For clarity, (ES1) survives these choices. In a cell use \(A_0\) in (ES12)–(ES14) equal to the maximum of \((H+1)/\alpha_{\rm used}\) over its two convolution factors. At fixed input this is \(O(\log l_1)\) except at \((2,1)\), where it is \(O(q^{10}\log l_1)\). Only cells of **first** index 1 can be earlier at a first vertex. For these (ES15) has lower bound a positive fixed-input constant times \(l_1^2/(\log l_1)^2\). At a second vertex the earlier cells have second index 1. Even the worse (ES15) lower bound there is a positive fixed-input constant times
\[
                      (l'_1)^2/(q^{20}(\log l_1)^2).
\]
Both tend to infinity. Take common annulus widths given by the smaller of the admissible widths for the relevant cells in each orientation. Since the accuracy in (ES17) is chosen after all these scales, every positivity request on the annuli can be imposed as in R317 §6. The two exponents can exceed any required multiple of \(\log(1/\lambda)\). This proves (ES18)–(ES19) for the same laws, hence the first conclusion in (AB1). The worse admissible first annulus for the exceptional cell is never used there. A common bound on all the factors at the start of the argument would lose this point.

## 3. A statistic of the intermediate vertices

Write \(x=z^T v,\ y=zv^T\) on an intermediate edge, and
\[
  X=x^M y^J D(x,y),\qquad Y=x^J y^M D(x,y)^{H_0}
\]
for the substitution of R307 §3, using \(H_0\) for its auxiliary slope. Include \(uP_{12}(u,v)\) and \(|v-\xi'_1|^2P_{21}(u,v)\) in the finite list for the bracket construction. All comparisons with these compositions can be required at any **absolute** accuracy after the old choices, before \(J,M,T\). The constant term is retained, and every nonconstant bracket frequency has both components nonzero. Therefore
\[
  \sup_z\left|\int X(z,v)\rho_{12}(z,v)\,dm(v)-c\right|\le q^{-3},
 \qquad
         \int |Y(t,v)-\xi'_1|^2\rho_{21}(t,v)\,dm_2=o(q^{-6}).  \tag{AB4}
\]
For example, in the first assertion first compare \(\rho_{12}\) uniformly to \(P_{12}(X,Y)\), then compare \(X P_{12}(X,Y)\) uniformly to its bracket, whose integral in \(v\) is \(c\) for every \(z\). The second uses (AB3) and the same argument with required additive error at most \(q^{-8}\). All minima, maxima and old coefficient sums are known before these requirements, and we may retain all earlier line estimates.

Use an analytic polynomial \(D_0\) of bidisk norm at most one uniformly within \(q^{-3}\) of \(D\), available by the algebra property and rescaling. Set
\[
  \Theta(z,v)=v^M y^J D_0(x,y),\qquad
   A=\frac1h\sum_{a=1}^h\Theta(z,v_a).
\]
Thus \(z^{TM}\Theta\) approximates \(X\). On the branch law, conditionally on \(z\), the \(v_a\) are independent with density \(\rho_{12}(z,\cdot)\). Both \(\Theta\) and \(A\) have modulus at most one on the torus. By (AB4) and conditional variance,
\[
                 \|A-c\bar z^{TM}\|_2\le h^{-1/2}+2q^{-3}.      \tag{AB5}
\]
If \(d_0\) bounds both degrees of \(D_0\), the degrees of \(\Theta\) are at most
\[
                 J+(T+1)d_0,\qquad M+TJ+(T+1)d_0               \tag{AB6}
\]
in the first and second arguments, respectively. Each divided by \(TM\) is arbitrarily small by taking \(M\) and then \(T\) large. The degree \(d_0\) is known before either operation.

## 4. Recovering the character with ambient norm one

On the closed disk use the continuous function
\[
          \Psi(a)=\left(\frac{\bar c}{|c|}
                      \frac{a}{\max(1/2,|a|)}\right)^{q+1}.
\]
It has modulus at most one and Lipschitz constant at most \(4(q+1)\) by the triangle inequality and the power difference formula. Approximate it uniformly within \(q^{-1}\) by a polynomial \(P(a,\bar a)\) bounded by one on that disk, by real polynomial approximation and rescaling. Let \(d\) bound its degree. This uses only \(q,c\), so \(d\) can be fixed before the dispersion. Consequently (AB2) and (AB5) give
\[
           \|P(A,\bar A)-\bar z^{(q+1)TM}\|_2=o(1).
\]
Take \(M,T\) large enough that **both** bounds in (AB6) multiplied by \(d\) are less than \(TM\), in addition to every other requirement. Form the torus function
\[
             H=z^{TM}P(A,\bar A)
                      \prod_{a=1}^h \bar\xi'_1 Y(t_a,v_a).      \tag{AB7}
\]
The conjugate term in \(P\) uses at most \(d\) copies of conjugated monomials from \(\Theta\). At \(z\) the negative allowance is absorbed by the first factor, and at every \(v_a\) it is absorbed by \(Y(t_a,v_a)\in v_a^{TM} A\). There are no negative powers at the \(t_a\). Hence \(H\) is an algebra function, uniformly bounded by one on the full torus. Each last edge has exactly its own cell marginal by the tree law. The product in (AB7) differs from one in second norm by at most the sum of the \(h=q^3\) individual errors of size \(o(q^{-3})\) in (AB4). Thus
\[
                        \|H-\bar z^{qTM}\|_2=o(1)               \tag{AB8}
\]
as claimed. We keep both the normalization by \(c\) and the conjugate variables of the statistic. Raising the unnormalized mean to the power \(q\) can lose nearly all its magnitude. Replacing every occurrence of \(\bar A\) separately by an approximation would also require a bound on the polynomial coefficients. Multiplication by the whole product in (AB7) avoids this loss.

## 5. Division and limitations

Take the Fejér mean \(R\in z^{-qTM}A^m\) in (MG5) of R316, using the virtual next mark \(q\) in (AB2). Explicitly use a piecewise constant field of frozen disk inverses in \(w\) of norm at most \(C\) giving error \(o(1)\) by continuity. In its convolution, on the arc event in (MG4) at mark 2 the local variation is \(o(1)\) and the kernel mass outside the local interval of angular radius \(\kappa_2/(TM)\) is \(O(1/(q\kappa_2))\). The exceptional probability tends to zero. Thus \(\|R\|_\infty\le C\) and \(\|1-FR\|_{L^2(\rho_{22})}=o(1)\). Use the **analytic** column
\[
                          G=H\,(z^{qTM}R).
\]
Its ambient norm is at most \(C\). Since \(z^{qTM} H\) is within \(o(1)\) of one in the full second norm by (AB8), its pairing with the tested row is within \(o(1)\) of one. This proves the second conclusion of (AB1). All degree and accuracy choices are made separately at each input, with the growing count fixed before dispersion. An arbitrarily fine polynomial approximation of the last factors in (AB7), retaining their delays, is possible if polynomial columns are wanted.

The proof gives a reason why extending the positive-moment annulus from R317 through another level is problematic. If the conditional averages of all bounded analytic tests of one whole branch given \(z\) extended by probabilities to a common annulus with \(r^{qTM}=o(1)\), independent branches could be integrated there at norm one. The Laurent coefficient of index \(-qTM\) of the average of (AB7) would be at most \(r^{qTM}\) by the inner-circle estimate of (ES9). It tends to one by (AB8). In this argument the probability extension must represent the analytically continued conditional moments of **all analytic monomials in a branch**. A bound on the original terminal kernel alone is insufficient.

The comparison is for marked laws. No identification of a growing intersection of physical order events is used. The number \(h\) is far beyond the range of the fixed-graph lower bound. There is no analytic operation here for removing the extra variables and maintaining the division estimate. A further test is to bound the minimum number of branches needed for a fixed gain, between the degree lower obstruction \(hD_1\le L_2\) and the sampling construction (AB2). The unrestricted estimate and strictness remain unresolved.
