# R310. Preserving the degree in the budget measure

27 December 2026, endpoint. Working proof. The finite-moment lemma below is unconditional. Its application to [R306](2026-12-27-r306-separated-fourier-rectangles-for-the-singular-tests.md) retains the original parent and removes the extra unrestricted-frequency probability in (SFR4). This changes the smoothed cells by vanishing total variation. As in R306 the change from the initial law to the smoothed cells need only be small on analytic tests.

## 1. An exact correction

Write \(A=A(\mathbb D^2)\), use normalized Haar measure \(dm_2\) and Euclidean norms. Let \(\|F\|_\infty\le1\), \(F\in A^{1\times m}\). Let \(p\ge0\) be a trigonometric polynomial of degrees \((D,D')\) (upper bounds), and \(0\le L\le D,\ 0\le L'\le D'\) integers. Put
\[
   e=\sup_{\|G\|_\infty\le1,\ z^L w^{L'} G\in A^m}
                         \left|\int FG p\,dm_2\right|.
\]
For every \(\tau>0\) there exist a strictly positive polynomial \(P\ge p\) of degrees at most \((2D,2D')\) and a continuous row \(V\) such that
\[
\begin{split}
 &\int(P-p)\,dm_2\le 9 e+\tau,\qquad
 \operatorname{supp}\widehat V\subset
              \{(a,b):a>L\ \text{or}\ b>L'\},\\
 &|FP-V|\le2(P-p),\qquad
   \int |F-V/P|^r P\,dm_2\le 2^r(9e+\tau)
                                      \quad(1\le r<\infty).       \tag{FC1}
\end{split}
\]
If needed \(V\) can be taken polynomial of unrestricted degree with arbitrarily small additional uniform error in \(V/P\), preserving its support restriction.

Indeed Hahn–Banach on the shifted space gives a row measure \(E\) of variation \(e\) agreeing with \(Fp\,dm_2\) on all these columns. In frequency notation
\[
           \widehat E(a,b)=\widehat{Fp}(a,b)
                                  \quad(a\le L,\ b\le L').       \tag{FC2}
\]
Within that quadrant the common coefficients vanish if \(a<-D\) or \(b<-D'\), by analyticity of \(F\). For \(D\ge1\) take \(K_D=2\mathcal F_{2D-1}-\mathcal F_{D-1}\) with \(\mathcal F_j\) the Fejér kernel of degree \(j\). Its multiplier equals 1 for \(|a|\le D\), including the endpoints. Let \(B_D=2\mathcal F_{2D-1}+\mathcal F_{D-1}\). For \(D=0\) take both kernels equal to 1. Define
\[
     R=(K_D\otimes K_{D'})*E,\quad
     P=p+(B_D\otimes B_{D'})*|E|+\tau,\quad V=Fp-R.
\]
The smoothed row \(R\) preserves **all** of (FC2), by the vanishing just noted. Thus \(V\) has the required support. We have \(|R|\le P-p\) by the kernel majorants and \(\int(P-p)\le9e+\tau\). Now (FC1) follows from \(FP-V=F(P-p)+R\) and \(0\le(P-p)/P\le1\). For the last assertion apply product Fejér averaging to \(V\) sufficiently finely using \(\min P>0\) for this one instance. No uniform polynomial degree for the row is asserted.

## 2. The improved cells

Assume failure with \(s\le1\) and use any sequence satisfying (SFR1) of R306 with polynomial densities. The parents retain their original bounds \(\delta\le|F|\le1\) on the closed bidisk. Use the global thresholds and the positive smoothed cells \(\sigma_{ij}=p_{ij}\,dm_2\) of R306 §3, temporarily using \(p_{ij}\) for **densities**. At each fixed grid size \(k\) their (SFR3) errors \(e_{ij}\to0\). Apply (FC1) to each with the same \(\tau=o(1)\), then divide all \(P_{ij},V_{ij}\) by the common sum of the new masses. Write \(\widetilde\sigma_{ij}\) for the resulting positive measures and \(\widetilde\sigma=\sum\widetilde\sigma_{ij}\). Then
\[
 \sum_{ij}\|\widetilde\sigma_{ij}-\sigma_{ij}\|_{\rm TV}
               \le 2\sum_{ij}(9e_{ij}+\tau)=o(1),\qquad
 \deg\widetilde\sigma_{ij}\le(2D_i,2D'_j).                       \tag{FC3}
\]
Here variation is total mass of the absolute measure. The new degrees still satisfy (SFR2) for sufficiently late tests. The normalized rows obey the simultaneous support restriction of (FC1) at \(L_i,L'_j\), and the errors \(E_{ij}=F-V_{ij}/P_{ij}\) satisfy
\[
       |E_{ij}|\le2,\qquad
       \sum_{ij}\int|E_{ij}|^r\,d\widetilde\sigma_{ij}=o(1)
                                 \quad(1\le r<\infty).           \tag{FC4}
\]
The rows here are continuous. For polynomial approximations replace the bound 2 by \(2+o(1)\). R306's analytic moment comparison and recovery of the marks persist by (FC3). For \(1<q<\infty\), \(r=q/(q-1)\), we have
\[
 \left|\sum_{ij}\int FG_{ij}\,d\widetilde\sigma_{ij}\right|
 \le o(1)\left(\sum_{ij}\int|G_{ij}|^q\,d\widetilde\sigma_{ij}\right)^{1/q},
 \qquad z^{L_i}w^{L'_j}G_{ij}\in A^m.                           \tag{FC5}
\]
Indeed subtract the annihilating rows separately, then use Hölder on the marked space. This even allows the tests and their budgets to use the actual cell index. A slow diagonal gives these statements with \(k\to\infty\) and any prescribed finite list of exponents at each stage. They concern unnormalized cell errors. Dividing by an arbitrarily small cell mass without further control is not justified.

## 3. Conditioning on relative phases

Use independent marked samples with law \((\widetilde\sigma_{ij})\) on each of the edges of a fixed finite bipartite graph, allowing parallel edges. Pick a root edge with endpoints of types \(z,w\). Let \(C\) be the event on the marks that the root bin is strictly later in each coordinate than every other bin incident to the respective endpoint. There are no other order requirements. Change torus coordinates as follows. Keep the actual root variables \(z,w\). For every other edge incident to the first root vertex replace its first variable by its ratio to \(z\). For every other edge incident to the second replace its second variable by its ratio to \(w\). Keep all other variables unchanged. Denote all the other parameters, including marks, by \(y\). This transformation preserves product Haar on the continuous variables, since it is a rotation on each other circle for fixed \(z,w\).

For fixed marks and \(y\), the full density relative to the changed Haar variables has the form
\[
              P_{ij}(z,w) Q_y(z,w),\qquad Q_y\ge0,
\]
where \((i,j)\) is the root mark. On \(C\), for sufficiently late tests the degrees of \(Q_y\) in the root variables are at most \(L_i/2,L'_j/2\). Indeed these degrees add over the other incident edges and (FC3), (SFR2) give the bound even with any fixed small positive fraction instead of \(1/2\). A missing predecessor at an endpoint means there are no other edges there on \(C\). Thus for **each section** where its norm is defined, and \(z^{\lfloor L_i/2\rfloor}w^{\lfloor L'_j/2\rfloor}G_y\in A^m\),
\[
              \int V_{ij}G_y Q_y\,dm_2=0 .
\]
Let \(\mathbb E\) refer to the whole changed probability. Then
\[
 \left|\mathbb E\,\mathbf1_C F(z,w)G_y(z,w)\right|
    \le \left(\sum_{ij}\int |E_{ij}|^r\,d\widetilde\sigma_{ij}\right)^{1/r}
                 \big(\mathbb E\,\mathbf1_C|G_y|^q\big)^{1/q}.   \tag{FC6}
\]
The tests may be arbitrary measurable functions of \(y\) subject to these section and norm conditions. The estimate follows by integration of the exact zero and Hölder, using the original root marginal for the error. It passes to the restricted \(L^q\) closure. Only the norm **on the event itself** is charged. At zero shifts this includes (SFR10) on parallel edges and the two corresponding vertex constraints for general graphs. For instance one may let the analytic test depend on all other phase ratios, with no bound on their Fourier degrees.

In probability, on \(C\), the conditional \(r\)-th mean of \(|E_{ij}|\) given \(y\) tends to zero for each fixed finite \(r\). Explicitly, the mass of \(y\)'s in \(C\) with conditional \(r\)-norm above \(b>0\) is bounded by the sum in (FC4) times \(b^{-r}\). No positive lower bound on the probability of \(C\), or uniform estimate for every \(y\), follows. The statement uses the marks directly. Replacing the event by recovered labels in a small-error conclusion is also valid for bounded full-law \(L^q\) norms on common admissible tests by Hölder. A norm measured only on the recovered event need not control the missed set.

The comparison with R306 governs positive smoothing **followed** by the correction. It gives no variation estimate at the initial unsmoothed law. Crossed pairs and a strict endpoint bound remain open.
