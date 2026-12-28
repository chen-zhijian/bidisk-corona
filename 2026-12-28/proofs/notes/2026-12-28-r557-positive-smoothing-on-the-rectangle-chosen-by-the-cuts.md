# R557. Positive smoothing on the rectangle chosen by the cuts

28 December 2026. Endpoint. Assume \(S_z(m,\delta)\le1\). We keep a single law of small absolute parent moments. The analytic cuts assign each observation to an interval on each axis. On each resulting rectangle the finer two coordinates must have diverging conditional log likelihood, in probability on **the assigned part**. We prove this by transporting the absolute moment condition to an array of positive laws. This also allows comparison to nonproduct base laws.

## 1. Quantifiers and assignment

Let \(F\) be a bidisk algebra row with \(\delta\le |F|\le1\) on the whole closed bidisk, \(\sigma\) a torus probability. Extend the notation
\[
 h(\lambda)=\sup_{\|J\|_\infty\le1}\left|\int FJ\,d\lambda\right|,
                  \qquad h=h(\sigma)
\]
to finite positive laws, testing algebra columns. Use \(0<\eta<1/8\). For each endpoint \(d>0\) in the first variable take R545 (SP5) at the **absolute** exponent, as in R546:
\[
 E_d\in z^d A,\qquad z^d(1-E_d)=FG_d,\qquad
 \operatorname{dist}(E_d,[0,1])\le\eta,\qquad \|G_d\|_\infty\le K .
                                                                  \tag{AS1}
\]
Take analogous \(\widetilde E_d\) in the other variable, with common \(K=K(\eta,m,\delta)\ge1\), by R438 (NRB3). Use \(E_0=\widetilde E_0=1\). At sufficiently large terminal endpoints depending on the individual row use zero by R486 §1. Put \(D_d=\{\Re E_d\ge1/2\}\), and likewise \(\widetilde D_d\).

For a finite rectangle \(R=[a,b]\times[c,e]\) of R552 put
\[
 A_R=(D_a\setminus D_b)\cap(\widetilde D_c\setminus\widetilde D_e),
 \qquad P=E_a(1-E_b)\widetilde E_c(1-\widetilde E_e),\qquad
                     \alpha={\bf1}_{A_R}\sigma .
\]
Write \(\xi=\eta+Kh\). With constants depending only on the row class and fixed cutoffs,
\[
 \int |P-{\bf1}_{A_R}|\,d\sigma\le C\xi,\qquad
      \sigma(D_j\setminus D_i)\le C\xi\quad(j\ge i).             \tag{AS2}
\]
Indeed \(E_j(1-E_i)\) has a lift of norm at most \(2K\) when \(j\ge i>0\). First take \(j=i\). On projecting \(E_i\) to \(v\in[0,1]\), the product changes by \(O(\eta)\), and the distance of \(v\) to its nearer endpoint is at most \(2v(1-v)\). Thus the first-norm error of \(E_i\) from its indicator is \(O(\xi)\). Now use the ordered product, or the four factors of \(P\), with these errors. The same proof works for the other axis. For \(0\le i<j\le B(i+1)\) we also have \(\sigma(D_i\setminus D_j)\le C_B\xi\). In fact use
\(z^i=FX+z^jY\) with coefficients uniformly bounded in terms of \(B\), and multiply by \((E_i/z^i)(1-E_j)\), with the quotient one at zero. This gives the required lift via (AS1).

Use the R552 partitions \(p_u,q_v\) of degrees at most \(a,c\), indexed by the coarse cells, centered at their midpoints. They are nonnegative and sum to one in each variable. Let \(\mathcal P_b^z,\mathcal P_e^w\) denote ordinary Poisson convolution at radii \(1-1/b,1-1/e\), acting on functions or measures. Our first assertion is
\[
 \boxed{\quad \pi_{uv}=\mathcal P_b^z\mathcal P_e^w(p_u q_v\alpha),
                    \qquad \sum_{u,v}h(\pi_{uv})\le C\xi .\quad} \tag{AS3}
\]
There is no dependence on either grid size. In particular the weights here are applied **before** positive smoothing. We do not claim small moments for restrictions to arbitrary subsets of \(A_R\).

## 2. The smoothing estimate

Test (AS3) with arbitrary \(J_{uv}\) of norm at most one. Phases may be included independently to estimate the sum. Write \(H_{uv}=FJ_{uv}\). The integral in question is the sum of the integrals of
\(p_u q_v\mathcal P_b^z\mathcal P_e^w H_{uv}\) on \(\alpha\). By (AS2) we may replace \(\alpha\) by \(P\sigma\) at total cost \(C\xi\). For the unsmoothed terms \(P\sum p_u q_v J_{uv}\) is an algebra column of bounded norm, since \(P\) pays both lower shifts. These terms cost \(Ch\).

For the difference from the identity use
\[
 I-\mathcal P_b^z\mathcal P_e^w
                =(I-\mathcal P_b^z)+(I-\mathcal P_e^w)\mathcal P_b^z .
\]
In the first term, on analytic inputs of sup norm at most one, split \(I-\mathcal P_b^z\) into a term of norm \(O(1)\) supported in first frequencies at least \(b/2\), and terms supported at frequencies at least \(d\) of norm \(O(d/b)\) for dyadic \(1\le d\le b\), with bounded repetition. For a direct verification let \(B\) be the largest dyadic integer at most \(b\). Use \(I-S_B\), the differences \(S_{2d}-S_d\) from \(1\) up to \(B\), and \(S_1\), with the cutoffs of R547. Apply \(I-\mathcal P_b^z\) to each. The last piece loses its constant and starts at one. For polynomials bounded by \(C\) of degree at most \(4d\), radial displacement by \(1/b\) costs \(Cd/b\) by the circle Bernstein bound, also obtained by differentiating the reproducing smooth cutoff. The first piece has the asserted uniform bound including \(b=1\).

For one such piece \(T H_{uv}\) of norm at most \(A_d\) and initial frequency \(d\), write
\[
 \begin{split}
 P\sum p_u q_v\,T H_{uv}
 &=z^d(1-E_b) W,\\
 W&= E_a\widetilde E_c(1-\widetilde E_e)
                  \sum p_u q_v\,z^{-d}T H_{uv}.
 \end{split}
\]
Here \(W\in A\), \(\|W\|_\infty\le C A_d\), by the two lower powers and the positive partitions. Use the upper piece with \(d=B\). The identity
\[
 z^d=FX+z^bY,\qquad \|X\|\le C(1+\log(b/d)),\quad \|Y\|\le C
\]
follows from P01 (11) or R353 (EOC1) with fixed slack, using the trivial identity at equality. Thus \(z^d(1-E_b)\) has lift \(X(1-E_b)+Y G_b\). The total moment cost is bounded by
\[
 Ch\left(K+1+\sum_{1\le d\le B\ {\rm dyadic}}
                   (d/b)(1+K+\log(b/d))\right)\le CKh.
\]
The second difference uses the same proof in the other variable, since \(\mathcal P_b^z H_{uv}\) is still an analytic contraction. This proves (AS3). In particular a positive kernel need not have any exactly flat part in frequency. The displacement on a low band compensates for the cost of lifting that band.

## 3. Comparison on cells

For each coarse pair choose any probability \(\tau_{uv}\) of the form \(g(p)\rho\) in R555 for \(p=z\), where the reweighting and base may both vary with the pair. One can instead use \(w\) or \(zw\) wherever (VO1) holds. Write \(p_{uv}=\sigma(u\times v)\) and use \(K'\) from (VO1) at tolerance \(\epsilon\). Then
\[
 \sum_{u,v}\|\pi_{uv}\wedge(p_{uv}\tau_{uv})\|
                     \le C(\epsilon+K'\xi)^{1/5}.               \tag{AS4}
\]
For a nonzero summand let \(s_{uv}=\|\pi_{uv}\|\) and \(t_{uv}=\max(s_{uv},p_{uv})\). Bounding by \(t_{uv}\) times the overlap of the two probabilities would introduce \(t_{uv}/s_{uv}\) in the moment error. Here \(s_{uv}\) may be much smaller than \(p_{uv}\). To handle this, apply (VO2) with the first measure divided by \(t_{uv}\) **as a subprobability**. Its proof works without change: both densities \(f,g\) have mass at most one, the majorant in §3 has integral at most two and the Hahn–Banach error has variation \(h(\pi_{uv})/t_{uv}\). This proves the summand bound \(C t_{uv}(\epsilon+K'h(\pi_{uv})/t_{uv})^{1/5}\) with zero terms omitted. Sum using concavity, \(\sum t_{uv}\le2\), and (AS3).

For the product comparison use \(\tau_{uv}\) with the two conditional fine marginals of \(\sigma\) in \(u,v\), made uniform by Haar on each fine arc. These product laws are allowed in (AS4), using Haar in the first variable as base and the prescribed second marginal, then reweighting the first variable. On \(\bar x\times\bar y\), \(x\subset u,\ y\subset v\), the density of \(\pi_{uv}\) is at least
\[
                     c B_0 E_0\,\alpha(x\times y).
\]
Indeed \(p_u,q_v\ge4/\pi^2\) throughout their own cells by the sine formula, and the two Poisson kernels are bounded below by \(c b,c e\) between any points of the same fine arcs, including at parameter one. Here \(B_0,E_0\) are the fine grid sizes of R552 and each is at most twice the corresponding upper exponent. On the same fine pair the density of \(p_{uv}\tau_{uv}\) is \(B_0 E_0 p_{xv}p_{uy}/p_{uv}\) on positive coarse pairs, in the notation of R554. Therefore, for \(L_R\) as in (IC1), every \(T\ge0\) satisfies
\[
 \boxed{\quad \sigma(A_R\cap\{L_R\le T\})
                   \le C e^T(\epsilon+K'\xi)^{1/5} .\quad}      \tag{AS5}
\]
On such cells the conditional product mass is at least \(e^{-T}\) times the actual mass, which in turn dominates the assigned mass. This checks the order of the likelihood ratio. In (AS4) one may also vary the comparison probability within its allowed class at every coarse pair to maximize overlap. There is no convex hull over profiles at a single pair.

## 4. Consequences and limits

For \(h\to0\) choose \(\eta\to0\) slowly so \(K(\eta)h\to0\). First let \(\xi\to0\) with \(\epsilon\) fixed in (AS5), then let \(\epsilon\to0\). Thus for every fixed \(T\), uniformly over the endpoints, \(\sigma(A_R\cap\{L_R\le T\})\to0\). On any fixed finite recursive partition from zero to sufficiently large terminal endpoints, the events \(A_R\) for its leaves cover the space and are disjoint up to \(o(1)\) by (AS2). This follows also by following the binary decisions, since for the finitely many comparable cuts violations of inclusion have total probability \(o(1)\). Hence the likelihood on the leaf selected by the decisions tends to \(+\infty\) in probability. Slowly increasing finite lists are possible by a diagonal choice. For a single given rectangle the statement is meaningful even if other rectangles are not tested.

One may ensure positive assigned mass on each of any fixed number of leaves. For example split a current rectangle of mass \(p>0\) by the first dyadic endpoint where the assigned left mass reaches \(p/2\), including zero and two as initial choices when appropriate. Here the left mass counts \(A_R\setminus D_j\) in a first split. At the outer endpoints it is zero and \(p\). The comparison at consecutive endpoints in §1 bounds its jumps by \(C\xi\), regardless of how many endpoints were passed. The two child events differ from the corresponding parts of \(A_R\) by \(O(\xi)\) using (AS2) only at the chosen split. Thus each has mass \(p/2+O(\xi)\), and the split is interior for small \(\xi\) and \(p\) bounded below. Repeat in the axis of choice. This selection is separate from R553, where the quantity balanced is a primal cost.

The test of (AS5) is qualitative in the large likelihood because \(K'\) depends on \(\epsilon\). No estimate relating its threshold to \(1/h\) follows from the limit as stated. Also the assignment permits different samples to select different leaves. A next test is to use the original relative norming condition of R099 on each assignment, so that a **positive fraction** can be required at likelihood of order \(C_F\), and to ask whether the hard laws on the different assignments can be combined.
