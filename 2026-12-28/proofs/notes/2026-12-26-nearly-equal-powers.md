# A uniform obstruction when two large powers almost agree

26 December 2026. Approximation and endpoint. A test for positive laws relevant to [Last-gap moments](2026-12-26-last-gap-moments.md). The estimate uses only scalar Hardy space on a circle, the one-variable Riesz projection in \(L^2,L^4\), and elementary martingale estimates. The laws need not be Jensen.

## 1. Statement

Consider finite analytic processes of points \((Z_j,W_j)\) starting at \((0,0)\) as in [062, §7](../../output/pdf/bidisk-corona-2026-12-24/notes/062-bounded-solutions-with-analytic-moments.tex). At each step the maps on a parameter bidisk are bidisk algebra maps to the closed bidisk, taking the previous value at the center, and the sampling density \(\rho\) represents zero and satisfies \(0<c\le\rho\le C\) relative to product Haar. Use fixed \(c,C\), arbitrary maps, dependences on the past, and arbitrary finite length \(J\). For integers \(n\ge4,\ m\ge1\), put
\[
 D_j=Z_j^n-W_j^m,\qquad
 \eta=(E|D_J|^2)^{1/2},\qquad
             p=\lfloor(n-1)/3\rfloor,\quad \gamma=p/n .
\]
Then
\[
 \boxed{\quad |E\,Z_J^{n-1}\overline{W_J}|
                      \le C_{c,C}\left(\eta^{1/12}+m^{-1/2}\right).\quad}
                                                                    \tag{NP1}
\]
In particular the bound tends to zero for nearly equal powers and growing \(m\), uniformly in \(n\) and in the length. It persists on positive mixtures and weak limits, by concavity in \(\eta^2\) and continuity of the boundary tests. The constants are independent of how the frequencies depend on the process.

For \((n,m)=(N+1,N)\) the last-gap laws (LG2) satisfy \(D_J=0\) on their support but have \(E z^{n-1}\bar w=a\). The same holds for the line version with \((n,m)=(N,N)\) for \(N>2\). Consequently these positive laws with fixed nonzero \(a\) cannot be obtained from the above processes with fixed bounds, even by approximating just the two quantities in (NP1). This also precludes mixtures and arbitrarily many transitions with those bounds. It is a different obstruction from the simultaneous signed separation in (EL1).

## 2. Elementary energy bounds

In each step suppress the time and label preceding values with a subscript 0. Use \(\Delta A=A-A_0\). Write \(\sum E\) for sum over steps with expectation over the past and the actual next law, and \(\sum E_0\int\) for sum over steps with expectation over the past and parameter Haar at this step. Every analytic polynomial of the point is a martingale. In particular
\[
 \sum E|\Delta A|^2\le E|A_J|^2,\qquad
 \sum E|D_0|^2|\Delta A|^2\le4\eta^2 \quad (|A|\le1).            \tag{NP2}
\]
For the second use \(D_0\Delta A=\Delta(DA)-A\Delta D\) and the first for \(DA,D\). Both sums with Haar instead of the new law are bounded by \(1/c\) times their bounds.

For a circle in one parameter at fixed other coordinate write
\(d\omega=(2/\pi)\log(1/|u|)\,dA_{\rm Euclidean}(u)\). Write \(\mathfrak I\) for summation over the steps, the past, integration over the other coordinate with circle Haar, and integration with \(d\omega\) on these disks. The choice of first or second parameter will be made separately, with identical bounds. A prime denotes the derivative on this disk. Green's formula for squared moduli gives
\[
                \mathfrak I |A'|^2\le c^{-1} E|A_J|^2            \tag{NP3}
\]
for point polynomials \(A\). Indeed the slice variance is no greater after integration than the mean square about the preceding value, which is the value at the full center. Hence
\[
 \mathfrak I |D|^2 |W'|^2\le4c^{-1}\eta^2,\qquad
      \mathfrak I |W|^{2k}|W'|^2\le c^{-1}(k+1)^{-2}             \tag{NP4}
\]
for integers \(k\ge0\), using \(DW,D,W^{k+1}\). These extend to the analytic disk restrictions of algebra functions by Hardy limits.

One further bound holds at the preceding points:
\[
               \sum E |W_0|^{2s}|\Delta W|^2\le (1+s)^{-1}
                                           \qquad (s>0).         \tag{NP5}
\]
For \(0<t<1\), the sum with \(\mathbf1_{|W_0|\ge t}\) in place of \(|W_0|^{2s}\) is at most \(1-t^2\), by stopping the bounded martingale at its first visit to \(\{|W|\ge t\}\), and bounding all subsequent squared changes in expectation by the remaining variance. Integrate against \(2s t^{2s-1}dt\).

## 3. Two one-variable projections

Set \(q=n-1-p\), so \(q-p\ge p\), \(1/6\le\gamma\le1/3\), and \(q/p\le4\). These follow by checking \(n=3p+1,3p+2,3p+3\), \(p\ge1\). Form on each parameter torus
\[
                  B=\rho\,\Delta(Z^p)=H_1+H_2,
                  \qquad H_1=P_{>0}^{(1)}B .
\]
Since \(B\) has no nonpositive-nonpositive coefficients by representation, \(H_2\) has strictly positive second indices. Each \(H\) in its own variable has zero constant and is a Hardy function. By the circle Riesz projection bounds applied in the first coordinate,
\[
        \sum E_0\int |H|^2\le C_{c,C},\qquad
        \sum E_0\int |H|^4\le C_{c,C}.                           \tag{NP6}
\]
Here and below the unmarked integral with \(E_0\) is product Haar. Use \(|\Delta Z^p|\le2\) and (NP2). Also, for \(0\le\eta\le1\),
\[
                         \sum E_0\int |DH|^2\le C_{c,C}\eta .    \tag{NP7}
\]
For the part with \(D_0\), use the conditional second-norm estimate for \(H\) and (NP2), costing \(C_{c,C}\eta^2\). The part with \(\Delta D\) costs at most a constant times \(\eta\) by (NP6) and Cauchy–Schwarz on the entire sum, since \(\sum E_0\int|\Delta D|^4\le16 c^{-1}\eta^2\). This avoids a smallness requirement uniform in the past or a loss in the number of steps.

For each disk function \(h\in H^2\) and scalar analytic contraction \(L\), one has
\[
       \int |h|^2|L'|^2d\omega\le4\|h\|_2^2
\]
by applying Green separately to \(hL\) and \(h\). Apply this to \(H\) and \(DH\) on the slices, with \(L=W\) or \(W^{k+1}\). Equations (NP6)–(NP7) give
\[
 \mathfrak I |H|^2|D|^2 |W'|^2\le C_{c,C}\eta,\qquad
 \mathfrak I |H|^2 |W|^{2k}|W'|^2\le C_{c,C}(k+1)^{-2}.         \tag{NP8}
\]
The choice of \(\mathfrak I\) matches the variable of analyticity of \(H\).

Using \(|Z|^{2p}\le |D|^{2\gamma}+|W|^{2m\gamma}\), Hölder with (NP4), (NP8) and \(k=\lfloor m\gamma\rfloor\) yields
\[
 \begin{split}
 \mathfrak I |Z|^{2p}|W'|^2
                      &\le C_{c,C}(\eta^{2\gamma}+m^{-2}),\\
 \mathfrak I |H|^2 |Z|^{2p}|W'|^2
                      &\le C_{c,C}(\eta^\gamma+m^{-2}).         \tag{NP9}
 \end{split}
\]
The same argument with (NP2),(NP5) gives
\[
          \sum E |Z_0|^{2p}|\Delta W|^2
                     \le C(\eta^{2\gamma}+m^{-1}).              \tag{NP10}
\]
The restriction \(\eta\le1\) causes no loss for (NP1).

## 4. The covariance sum

By martingale orthogonality the left pairing of (NP1) is
\[
    \sum E\big[\big((\Delta Z^p) Z^q+
                       Z_0^p\Delta Z^q\big)\overline{\Delta W}\big] .
\]
The second term costs \(C(\eta^\gamma+m^{-1/2})\) by (NP2),(NP10). In the first term use \(B\) above and replace \(\overline{\Delta W}\) by \(\bar W\), since the other term vanishes by representation. For either \(H\) the contribution is
\[
       \sum E_0\int H Z^q \bar W
                     =\mathfrak I\big[(H Z^q)'\overline{W'}\big].
\]
This is Green polarization on the slices, with zero central value for \(H\); it applies to these \(H^2\) products by their coefficient identity or radial limits. The term with \(H'\) costs at most
\[
        (\mathfrak I |H'|^2)^{1/2}
                    (\mathfrak I |Z|^{2p}|W'|^2)^{1/2}
                            \le C_{c,C}(\eta^\gamma+m^{-1}).
\]
In the other term use \((Z^q)'=(q/p)Z^{q-p}(Z^p)'\). It costs at most
\[
      4(\mathfrak I |(Z^p)'|^2)^{1/2}
          (\mathfrak I |H|^2|Z|^{2p}|W'|^2)^{1/2}
                           \le C_{c,C}(\eta^{\gamma/2}+m^{-1}).
\]
With \(\gamma\ge1/6\), this proves (NP1).

The argument also works if the sampling densities are bounded above and have no common positive lower bound, **provided** one has common control of the Haar sums in (NP2)–(NP3) by the indicated terminal second moments for the polynomials used. No such control is assumed for an arbitrary representing law. In particular the last-gap laws demonstrate that the conclusion cannot hold for all origin measures. This obstruction does not address signed tests with arbitrary variation, and does not imply a counterexample to corona.
