# R318. Sharp single-edge error on trees with equal branches

27 December 2026, endpoint. Conditional working proof. At a center with \(d\) neighbors each of degree \(h\) and all further vertices leaves, the sharp universal lower bound on limiting integrated squared error for a specified central edge is \(1/(d h^d)\). The assertion about physical orders assumes hypothetical failure and \(s=S_z(m,\delta)\le1\) at the same fixed pair. We construct the attaining examples by changing the parents. The calculation with auxiliary marks uses failure alone.

## 1. Tests and conclusions

Use normalized Haar measures, Euclidean norms and rows \(F\in A^{1\times m}\), \(A=A(\mathbb D^2)\), with \(\delta\le |F|\le1\) on the **closed bidisk**. Use the regular two-axis tests of [R191](2026-12-26-two-stopped-coordinates.md) and [R302](2026-12-27-r302-ordered-conditional-samples-on-alternating-trees.md). Their probability law \(\mu=\rho\,dm_2\) has strictly positive trigonometric polynomial density and both marginals Haar. For one error row \(E\), both conditional second norms tend uniformly to zero and \(\int(F-E)G\,d\mu=0\) for every algebra column, as in [P01 (19)](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex). Under \(s\le1\) write \(U,V\) for the two physical labels in [R180 (OSF6)](2026-12-26-order-on-conditional-fiber-samples.md), uniform given \(z,w\) respectively.

Fix a finite bipartite tree \(\mathcal T\) with one circle variable at each vertex, using the same letters for vertices and variables. Its law \(\Pi_{\mathcal T}\) has density \(\prod_f\rho(z_f,w_f)\) relative to product Haar. Write \(e=(z,w)\) for the tested edge, \(N(z)\) for the adjacent vertices, \(d=\deg z\), \(h_v=\deg v\) for \(v\in N(z)\), and \(f_v=(z,v)\). Thus \(f_w=e\). The number of edges is \(H\). Write \(F_e=F(z,w)\).

Let \(d_K\) be the infimum of \(\mathbb E|1-F_eG|^2\) at either of the two budgets of [R315 §4](2026-12-27-r315-division-on-losing-edges-and-the-exact-limiting-error.md). In one convention \(G\) is a column in the algebra of **all** vertex variables with uniform norm at most \(K\) on the full torus. In the other convention \(G\) belongs to the analytic second-norm closure and has second norm at most \(K\) on the **whole** tree law. Expectations refer to \(\Pi_{\mathcal T}\), with marks adjoined where specified.

Let \(\mathcal W\) require \(e\) to be latest at its two ends. Define \(\mathcal D\) by the following strict comparisons.

* At \(z\), edge \(e\) is latest for the first label \(U\).
* At **every** \(v\in N(z)\), edge \(f_v\) is latest for the second label \(V\).

There are no further comparisons in \(\mathcal D\). Write \(\mathcal O\) for the full event of R302, where at every vertex its edge toward \(e\) is latest. Thus \(\mathcal O\subseteq\mathcal D\subseteq\mathcal W\).

**Universal bound.** If every vertex is at distance at most two from \(z\) and the \(h_v\) all equal \(h\), then for every such regular test sequence and every fixed \(K<\infty\),
\[
 \liminf d_K\ \ge\ \liminf\Pr(\mathcal O)
        \ \ge\ \frac1{d h^d}.                                   \tag{TSE1}
\]
Here and below the tree is fixed before taking the sequence limit.

**Attainment and a more general formula.** For an arbitrary fixed tree we construct sequences with the joint vector of all physical labels converging in law to independent uniforms, and
\[
 Q=\frac1d\prod_{v\in N(z)}\frac1{h_v},\qquad
 \Pr(\mathcal D)\to Q,\qquad \Pr(\mathcal W)\to\frac1{d h_w},
 \qquad
 \liminf d_K\ge Q\quad(0\le K<\infty),\qquad
 \lim d_K=Q\quad(K\ge 2C).                                     \tag{TSE2}
\]
Here \(C=C(m,\delta)\ge1\) is a disk algebra inverse bound with slack as in [R314 §4](2026-12-27-r314-why-separated-laws-can-require-a-change-of-parent.md). In fact a single algebra column per test satisfies \(\|G\|_\infty\le C(1+o(1))\) and \(F_eG=\mathbf1_{\mathcal D^c}+o_{L^2}(1)\). The sequence of laws can have centered conditional operator tending to zero in every fixed Schatten class of exponent \(q>2\). For deeper trees no universal sharpness of \(Q\) is claimed.

For \(d=h=2\) with no further branches this gives a four-edge path. The limiting optimal error is \(1/8\) at every fixed \(K\ge2C\), while the local winning probability tends to \(1/4\). Thus the extension of R315 (LD7) to all regular physical trees would be false under these hypotheses. The special graph assumptions of [R312](2026-12-27-r312-shared-circle-variables-on-simple-graphs.md) matter.

## 2. Universal calculation

The edge marginals are exactly \(\mu\), by integrating leaves. At each vertex the incident neighbors are conditionally independent given that vertex, each with the single-edge conditional law. By (OTR1) of R302 the integral of \(F_eG\) on \(\mathcal O\) is \(o(1)\) uniformly for each fixed full-law budget. Expanding the squared residual on that event gives \(d_K\ge\Pr(\mathcal O)-o(1)\).

For the equal branches in (TSE1), condition on \(z\) and its neighbors. Integrating out the other \(h-1\) neighbors of each \(v\) gives the weight \(\prod_{v\in N(z)} V(z,v)^{h-1}\) for the comparisons there. The weight is symmetric under permutations of the \(d\) branches. Given \(z\) these branches are identically distributed and independent, and the first labels have no ties. Hence each specified branch wins at \(z\) with exactly \(1/d\) of the total weighted mass. Writing \(A(z)=\mathbb E_\mu[V^{h-1}\mid z]\), we get
\[
 \Pr(\mathcal O)=\Pr(\mathcal D)
    =\frac1d\int A(z)^d\,dm(z)
    \ge\frac1d\left(\int A\,dm\right)^d=\frac1{d h^d} .           \tag{TSE3}
\]
Only unconditional uniformity of \(V\) is needed for the final integral. For unequal degrees and the same depth, replacing every exponent by \(\max_v h_v-1\) gives the corresponding lower bound using the maximum degree.

A weaker explicit bound works at every finite depth. Reveal the pair on \(e\) first, then process vertices outward from \(e\), revealing all child variables of a vertex when it is processed. If the comparisons imposed so far have event \(B\) of mass \(p\), the next comparison at a vertex of degree \(a\) changes the mass to \(\mathbb E[\mathbf1_B X^{a-1}]\), where \(X\) is its incoming label. This follows from conditional independence and uniformity of the new child labels. The unconditional law of \(X\) is uniform, so the new mass is at least \(\int_0^p x^{a-1}dx=p^a/a\), by moving the weight of \(B\) to the initial interval. Iterating this lower bound from \(p=1\) gives a positive bound on \(\Pr(\mathcal O)\) for any fixed tree. No independence of \(X\) and \(B\) is needed.

## 3. Cell data and a mixed frequency at each second mark

For the construction assume failure alone until the physical comparisons in §6. Start with any sequence of parents \(F_*\) with the same length and gap and inverse costs \(1/\lambda\to\infty\). Fix \(k\ge2\). Use [R307 §§2–3](2026-12-27-r307-prescribing-the-joint-law-of-the-two-orders.md) with the additional choices of [R316 §2](2026-12-27-r316-division-on-marked-graphs-without-the-endpoint-assumption.md). All limits in §§3–5 are at fixed \(k\) unless indicated. The old data before the last substitution \(\pi_T=(z^Tw,zw^T)\) are
\[
        F^0=F_1\circ\Pi,\qquad
        \rho^0_{ij}=[P_{ij}],\qquad V^0_{ij}=[R_{ij}]
                   \quad(1\le i,j\le k)
\]
in R307 notation. Here \(V^0_{ij}\) denotes a row density, distinct from the scalar label \(V\). The map \(\Pi\) is the inner map of that construction. The corresponding old data **after** \(\pi_T\) are \(F,\rho_{ij},V_{ij}\). All substitutions giving \(F\) are algebra maps into the closed bidisk, preserving the parent gap. We will take \(T\) last.

We specify the Fourier bounds on **both** densities. R307 first chooses unscaled lists \(l_i<d_i\) and \(l'_j<d'_j\), separated so that \((d_i+2)/l_{i+1}\to0\) and \((d'_j+2)/l'_{j+1}\to0\). Before the bracket operation both \(P_{ij},R_{ij}\) have degrees at most \((d_i,d'_j)\) by the Fejér convolution in R307 §2. Every frequency \((a,b)\) of \(R_{ij}\) satisfies \(a>l_i\) or \(b>l'_j\). In the bracket operation a frequency becomes
\[
            (Ma+Jb,Ja+Mb)+(\alpha,\beta),
\]
where \((\alpha,\beta)\) comes from the auxiliary polynomial \(W_{a+H_0b}\) of R307, writing \(H_0\) for its auxiliary integer. The cross terms with the auxiliary corrections have absolute values below \(M/2\) by the choice of \(M\). Thus both old densities before \(\pi_T\) have degrees at most \((M(d_i+1),M(d'_j+1))\), and every row frequency has first index at least \(M(l_i+1/2)\) or second index at least \(M(l'_j+1/2)\).

Put
\[
 L_i=TM l_i,\qquad D_i=TM(d_i+2),\qquad
 L'_j=TM l'_j,\qquad D'_j=TM(d'_j+2).
\]
Taking \(T\) sufficiently large for all fixed preceding data, the transformation \((a,b)\mapsto(Ta+b,a+Tb)\) gives
\[
 \deg\rho_{ij},\ \deg V_{ij}\le(D_i,D'_j),\qquad
 \operatorname{supp}\widehat V_{ij}\subset
          \{(a,b):a>L_i\ \text{or}\ b>L'_j\}.                    \tag{TSE4}
\]
Indeed the cross terms after substitution have absolute values less than \(TM/2\) by increasing \(T\). The old conditional errors \(E_{ij}=F-V_{ij}/\rho_{ij}\) have both conditional \(r\)-norms at most \(\lambda+o(\lambda)\) by (JL2), with \(r\to\infty\) through finite values. The old data also satisfy (MG3)–(MG6) of R316. Those choices precede the extra frequencies below, with every lower bound on the final \(T\) retained.

Let \(P=\max(2,\lfloor\sqrt k\rfloor)\) and \(\mathcal F_{P-1}(\zeta)=P^{-1}|1+\zeta+\cdots+\zeta^{P-1}|^2\) on the circle. Put
\[
 B_j=4M(d'_j+2),\qquad
 R_j^0(z,w)=P^{-1}+(1-P^{-1})\mathcal F_{P-1}(z^{-D_*}w^{B_j}).
\]
The positive integer \(D_*\) is chosen **after** the entire pre-substitution construction, including \(F^0\). Require \(D_*>4M\max_i(d_i+2)\). We impose one more lower bound on \(D_*\) in §5 using only \(F^0\) and the requested accuracy. Set
\[
 \begin{split}
 c_j&=TD_*-B_j,\qquad n_j=TB_j-D_*,\qquad Z_j=z^{-c_j}w^{n_j},\\
 R_j&=R_j^0\circ\pi_T=P^{-1}+(1-P^{-1})\mathcal F_{P-1}(Z_j),\\
 \widetilde\rho_{ij}&=\rho_{ij}R_j,\qquad
 \widetilde V_{ij}=V_{ij}R_j .                                  \tag{TSE5}
 \end{split}
\]
For sufficiently large \(T\) we have simultaneously
\[
 \min_j c_j\ge TD_*/2>2\max_iD_i,\qquad
         3D'_j<n_j<4D'_j,\qquad n_j<L'_{j+1}\quad(j<k),          \tag{TSE6}
\]
where the first two inequalities hold for the entire lists. The last uses the separation of the unscaled primed list for sufficiently late inputs. Require also both degrees of every \(\widetilde\rho_{ij}\) below \(T^2-1\), possible since all degrees grow at most linearly with \(T\) for the fixed preceding data.

We record four consequences.

1. In every nonconstant harmonic \(Z_j^\ell\) of \(R_j\), the added frequencies of each density have strictly mixed signs, by (TSE4)–(TSE6). Thus the new probability densities have both marginals Haar, total mass one and strictly positive minima. In the row density, \(\ell>0\) gives second index at least \(n_j-D'_j>2D'_j>L'_j\), and \(\ell<0\) gives first index at least \(c_j-D_i>D_i>L_i\). The constant harmonic leaves the support condition unchanged. In particular \(\widetilde V_{ij}\) still has the **shifted** annihilation in (TSE4). The second degree of \(\widetilde\rho_{ij}\) is at most \(D'_j+(P-1)n_j\le 5P D'_j\). We have no analogous first degree bound in terms of \(D_i\) alone.
2. The new cell error is still \(E_{ij}\) pointwise. Since \(0<R_j\le P\), its conditional \(r\)-norms in the new cell are at most \(P^{1/r}(\lambda+o(\lambda))\). Take the uniform mixture \(\rho=k^{-2}\sum_{ij}\widetilde\rho_{ij}\), \(V_{\rm row}=k^{-2}\sum_{ij}\widetilde V_{ij}\), and \(E=F-V_{\rm row}/\rho\). Conditional Jensen gives the same bounds. Annihilation follows by linearity. This proves the regular test conditions and also gives \(C_F\ge(1-o(1))/\lambda\) for the inverse cost, by pairing with inverses. The reverse upper bound \(1/\lambda\) follows by composition.
3. On every new cell \(\widetilde\mu_{ij}=\widetilde\rho_{ij}\,dm_2\),
\[
       \int |1-Z_j|^2\,d\widetilde\mu_{ij}
        =2\left[1-(1-P^{-1})^2\right]\le4/P.                    \tag{TSE7}
\]
Indeed every nonzero integral power of \(Z_j\) integrates to zero against the old density by (TSE4), (TSE6). The coefficient of \(Z_j^{-1}\) in \(R_j\) is \((1-P^{-1})^2\). This error is retained explicitly until \(k\to\infty\).
4. Every old second-mean approximation on a cell passes to the new cell at cost at most \(\sqrt P\) in norm. This is a fixed factor at fixed grid. In particular the approximations in (MG3), (MG5) apply to the new cells, and the global bounds on the peak weights and the columns do not change.

## 4. The marked lower bound

Given an assignment \(b=((i_f,j_f))_f\), use the tree law with density \(\prod_f\widetilde\rho_{i_fj_f}(z_f,w_f)\) and denote its expectation by \(\mathbb E_b\). Since every factor has both marginals Haar, removing leaves shows that the total mass is exactly one and the marginal on any specified edge is exactly its new cell. This holds separately for each assignment. Thus the tree law from \(\rho\) is exactly the mixture with independent uniform pairs of marks on all edges.

Define \(\mathcal D_k\) as in §1 using \(i\) at \(z\) and \(j\) at each \(v\in N(z)\), all inequalities strict. For every \(b\in\mathcal D_k\) we claim the exact identity, for sufficiently late inputs,
\[
       \mathbb E_b F_eG=\mathbb E_b E_{i_ej_e}(z,w)G.             \tag{TSE8}
\]
First take a polynomial column in all variables. The difference is its Haar pairing with \(\widetilde V_{i_ej_e}(z,w)\) times the other cell densities. Set \(D_0=D'_0=0\). The separation at fixed \(H,P\) gives
\[
  H D_{i-1}< L_i,\qquad 5HP D'_{j-1}< L'_j
                       \quad(1\le i,j\le k).
\]

For each branch \(f_v\ne e\) expand \(R_{j_{f_v}}\) in harmonics. Any term containing a **positive** harmonic at this branch integrates to zero in \(v\). Indeed, writing \(j=j_{f_v}\), its second index including the old cell is at least \(n_j-D'_j>2D'_j\). All other densities incident at \(v\) have total second degree at most \(5HP D'_{j-1}<L'_j\), since \(f_v\) wins there. The tested row density does not depend on \(v\), and the column contributes only nonnegative powers. This removes every term with such a positive harmonic, regardless of the other branches.

The remaining harmonics on these branches contribute only nonnegative first powers in their modulation factors. Their old densities together have first powers bounded below by \(-H D_{i_e-1}\), since \(e\) wins at \(z\). At \(w\) the total second degree of all other incident densities is at most \(5HP D'_{j_e-1}\), since \(e\) wins there. The factors on edges disjoint from the tested edge are independent of \(z,w\). Consequently in the pairing against \(\widetilde V_{i_ej_e}\) there is no term with first power below \(-L_{i_e}\) or second power below \(-L'_{j_e}\). The support property of §3 gives zero integral. This proves (TSE8) for polynomials. Approximation gives it for algebra columns and for the full-law analytic closure, since each fixed assignment has positive mixture weight and both functionals are continuous in its second norm.

By the edge marginal identity and §3,
\[
 |\mathbb E_b F_eG|
       \le P^{1/r}(\lambda+o(\lambda))
                         \big(\mathbb E_b|G|^2\big)^{1/2}
                  \qquad (b\in\mathcal D_k).
\]
For the common column on the mixture, sum with the assignment probabilities and use Cauchy–Schwarz. Thus on \(\mathcal D_k\) the integral is \(o(1)\) uniformly for either full-law budget at fixed \(K\). In particular
\[
                d_K\ge \Pr(\mathcal D_k)-o(1).                   \tag{TSE9}
\]
No comparisons beyond \(N(z)\) were used.

## 5. Analytic columns off the marked event

Write \(X,Y\) for the coordinates of \(\Pi\circ\pi_T\), \(\xi_i,\xi'_j\) for the centers and \(B_i^{\rm pk},B_j^{\prime\,\rm pk}\) for the disk peaks of (MG3). We need one Laurent column with a negative first power allowance that may exceed every old scale. Specifically put \(N=\min_j c_j\). We can arrange
\[
             z^N A_0\in A^m,\qquad
             \|A_0\|_\infty\le C,\qquad
             \|FA_0-1\|_\infty=o(1).                            \tag{TSE10}
\]
All Laurent norms are on the torus.

For each fixed \(F^0\) choose \(0<a<1\) so that a change in both arguments by angular distances at most \(a\) changes \(F^0\) by at most \(\tau\), where \(\tau\downarrow0\) with the inputs. A change in the first argument of \(F\) by at most \(a/(2T)\) then changes its value by at most \(\tau\), uniformly in the second argument on the circle. At the stage of choosing \(D_*\), require \(1/(aD_*)\le\tau\) in addition to the previous lower bound.

For the final \(F\), take a finite partition of the first circle into sufficiently short arcs. On each choose the disk algebra inverse in \(w\) at a representative first coordinate, yielding a piecewise constant field \(J_\zeta\) with \(\|J_\zeta\|_\infty\le C\) and \(\|F(\zeta,\cdot)J_\zeta-1\|_\infty\le C\tau\) for all \(\zeta\). This uses uniform continuity of the individual row. Use its first-coordinate Fejér mean of degree \(N\) as \(A_0\). The coefficients are finite linear combinations of the disk algebra columns. Positivity and mass one give the norm bound. The part of the kernel at angular distances greater than \(a/(2T)\) has mass \(O(T/(a(N+1)))=O(1/(aD_*))\), by the geometric sum bound on the Fejér kernel and (TSE6). On the remaining part the oscillation costs at most \(C\tau\) in addition to the field error. This proves (TSE10), with no lower bound on \(D_*\) depending on the final \(T\).

Now give each assignment a column \(G_b\) of norm at most \(C\). Use zero on \(\mathcal D_k\). Set aside ties at the vertices involved, also using zero there. For a tie-free assignment outside \(\mathcal D_k\) there are two possibilities.

* If \(e\) loses at \(z\) to \(f\), use (MG6) of R316. Its old Laurent factor in \(z,w\) has negative first allowance \(L_{i_e+1}\), norm at most \(C\) and row pairing tending to one in second norm on the old root cell by (MG5). The multiplier \((\bar\xi_{i_f}X_f)^{l_{i_f}}\) has first order at least \(L_{i_f}\ge L_{i_e+1}\) in \(z\), norm at most one and tends to one on the old cell of \(f\) by (MG3). Thus the product is analytic. By §3 and the exact edge marginals, \(\|F_eG_b-1\|_{L^2(\mathbb E_b)}=o(1)\).
* Otherwise some \(f=f_v=(z,v)\), possibly \(e\), loses at \(v\) to \(g=(u,v)\). Write \(j=j_f<j_g\). Take
\[
            G_b=A_0(z,w)\,z^{c_j}v^{-n_j}
                  \big(\bar\xi'_{j_g}Y(u,v)\big)^{l'_{j_g}} .    \tag{TSE11}
\]
Here \(c_j\ge N\), and \(Y(u,v)\in v^{TM}A\) in its own variables. Its power has order at least \(L'_{j_g}\ge L'_{j+1}>n_j\) in \(v\). This proves analyticity even when \(v=w\). All factors after \(A_0\) have modulus at most one on the torus. The middle monomial is \(\overline{Z_j(z,v)}\), within \(2/\sqrt P\) of one in second norm on the branch by (TSE7). The last factor is within \(o(1)\) of one on the new cell of \(g\) by (MG3) and §3. Hence
\[
                   \|F_eG_b-1\|_{L^2(\mathbb E_b)}
                         \le 2/\sqrt P+o(1).
\]
These estimates use the triangle inequality on the actual joint law, with no independence assertion about the middle and last factors.

Choose the first applicable competitor in a fixed enumeration. The assignment choices are now removed by (MG7). Explicitly put
\[
 W_b=\prod_f B_{i_f}^{\rm pk}(X_f) B_{j_f}^{\prime\,\rm pk}(Y_f),
            \qquad G=\sum_b W_b G_b .
\]
This is a single algebra column. On the full torus \(\sum_b|W_b|\le(1+\epsilon)^{2H}\), with \(\epsilon\to0\) by the peak choices in R316. On assignment \(b\), \(\|W_b-1\|_2=o(1)\) by telescoping the bounded factors and using (MG3), §3 and the edge marginals. The norm of \(\sum_{b'\ne b}|W_{b'}|\) there is \(o(1)\) as well, by subtracting \(|W_b|\) from the uniform bound. Therefore \(\|G\|_\infty\le C(1+\epsilon)^{2H}\) and \(\|G-G_b\|_{L^2(\mathbb E_b)}=o(1)\), uniformly over the finite assignment list. The probability of any tie among marks compared at a common vertex is \(O_H(1/k)\). Altogether
\[
        \|F_eG-\mathbf1_{\mathcal D_k^c}\|_2
           \le 2/\sqrt P+O_H(k^{-1/2})+o(1)                     \tag{TSE12}
\]
on the marked mixture. Analyticity here concerns all vertex variables simultaneously. There is no requirement on the uniform distance of the pairing to a real segment.

## 6. Physical orders and passage to the limit

Assume also \(s\le1\). We justify that the R180 labels on the **new** physical mixture read the marks. This is the argument of [R313 §4](2026-12-27-r313-zero-sums-for-physical-order-masks.md), with domination by \(P\) at fixed grid. The original first degrees in (TSE4) do not bound the new first degrees.

Use the masks of [R306 (SFR5)](2026-12-27-r306-separated-fourier-rectangles-for-the-singular-tests.md) in each coordinate. In the first coordinate they obey \(q_n\in z^n A\), \(z^n(1-q_n)=FJ_n\), uniform distance to \([0,1]\) tending to zero, and \(\lambda\sup_n\|J_n\|_\infty=o(1)\) by choosing the budget slowly. For \(1\le a<k\) let \(I=\mathbf1_{\{i\le a\}}\) be the indicator on a marked pair. On the old single-edge mixture, uniformly for \(D_a<n\le L_{a+1}\), we have
\[
                 1-q_n=I+o_{L^2}(1).
\]
Indeed \(q_n\) has zero mean on each early cell by its delay, and \(1-q_n\) has vanishing mean on every later cell by (TSE4) and the old conditional error bounds. Uniform proximity to the segment gives the second-norm conclusion. It passes to the new cells by domination at fixed \(k\).

In the new physical space \(\mathcal H=\overline A^{L^2(\mu)}\), put \(W_n=P_{\mathcal H\ominus z^n\mathcal H}1\). Since \(q_n\in z^n\mathcal H\), the norm of \(W_n-(1-q_n)\) is bounded by
\[
       2\|\Im q_n\|_\infty+\|E\|_{L^2(\mu)}\|J_n\|_\infty=o(1).
\]
To see this, test \(1-\overline{q_n}\) against \(z^ng\) by bilinear integration with \(\|g\|_2\le1\), replace \(\overline{q_n}\) by \(q_n\), then apply the lift and annihilation in §3. Density allows \(g\in\mathcal H\). Thus \(W_n=I+o_{L^2}(1)\) on the enlarged new space throughout the gap, without any degree hypothesis on the new early cells.

For completeness, write \(1=\sum_l z^l X_l\) in the first Wold model, with \(X_l\) physical wandering functions. The expansion is finite through the first degree of \(\rho\) since \(1\perp z^n\mathcal H\) above that degree. The shift is pure by equivalence to the usual Hardy norm for each fixed positive continuous density. By construction the density is invariant under \((z,w)\mapsto(\alpha z,\alpha^{-T}w)\) for \(\alpha^{T^2-1}=1\). These unitaries preserve the wandering space, so uniqueness gives character \(\alpha^{-l}\) on \(X_l\). The degree bound below \(T^2-1\) makes the characters distinct. Consequently the \(X_l\) themselves are orthogonal and \(x(b)=\|\sum b^l X_l\|^2=\sum b_l|b|^{2l}\), \(b_l=\|X_l\|^2\).

For \(t=a/k\), the sums of \(b_l\) through \(D_a\) and through \(L_{a+1}-1\) both tend to \(t\) by the projections just proved. With \(r_0=\exp(-1/\sqrt{D_aL_{a+1}})\) it follows that
\[
             \sum_l b_l |r_0^{2l}-\mathbf1_{\{l\le D_a\}}|=o(1)
\]
by separation on the low and high blocks and vanishing mass in between. Since \(x(0)=o(1)\) by (OSF3), \(x(1)=1\), the level \(t\) is eventually a circle of radius \(r_t\). Replacing \(r_0\) by \(r_t\) costs at most \(|x(r_0)-t|=o(1)\) in this bound by monotonicity. The first hit has uniform distribution on that circle and conditional weight given the sample equal to the Poisson kernel at \(z\) by (OSF4). Its conditional wandering mean is therefore \(\sum_l r_t^{2l} z^l X_l\). By (OSF6) and conditional Jensen this differs from \(\mathbf1_{\{U\le t\}}\) by \(o(1)\) in second norm, conjugating the comparison if necessary. By orthogonality of the shifted summands and the last displayed bound it is also within \(o(1)\) of \(W_{D_a+1}\). Interchanging coordinates gives the second comparison. Hence
\[
 \mathbf1_{\{U\le a/k\}}=\mathbf1_{\{i\le a\}}+o_{L^2}(1),
 \qquad
 \mathbf1_{\{V\le a/k\}}=\mathbf1_{\{j\le a\}}+o_{L^2}(1).        \tag{TSE13}
\]
The exact marked edge marginals transfer both comparisons to the tree.

Choose a slow diagonal \(k\to\infty\), taking a sufficiently late input for each fixed grid. Include all grid levels and the first \(k\) terms of an enumeration of the interior rationals in the R180 comparisons. Make the total grid mismatch probability in (TSE13) tend to zero, the (OSF6) errors for this finite list tend to zero, \(P^{1/r}\to1\), the separation inequalities of §4 valid and the vanishing errors in §§3–5 tend to zero. These are finite requirements at each stage. The resulting labels satisfy (OSF6) at every fixed rational level. Other labels satisfying those same comparisons agree up to a difference tending to zero in probability, by taking arbitrarily fine fixed rational grids.

The physical labels now converge jointly to independent uniforms, since all the marks are independent and the error per label is at most \(1/k\) outside the grid mismatches. The marked event \(\mathcal D_k\) and the physical event \(\mathcal D\) differ by vanishing probability, since ties of marks at the same vertex have vanishing probability. In the limiting independent family each vertex group uses disjoint label coordinates, giving the two probabilities in (TSE2). Equations (TSE9), (TSE12) give the two budget conclusions, with \(C(1+o(1))\le2C\) eventually. Moreover
\[
         \lim\mathbb E[\mathbf1_{\mathcal W} F_eG]
                     =\frac1{d h_w}-Q.
\]
Thus for the four-edge path the proposed extension of (LD8) fails by \(1/8\) on a common bounded analytic column. This conclusion concerns absolute errors. No comparison to \(o(\lambda)\) is needed in identifying the physical labels.

More generally replace the uniform cell weights by the \(k\times k\) grid masses of a fixed law \(\mathcal C\) on the unit square with uniform marginals. Take the independent product of these weights on edges. The proof is unchanged, omitting zero-weight assignments in the closure argument. Indeed the grid cuts in each axis still have mass \(a/k\), all modified cells still have Haar marginals and ties across edges have the same bound. The limiting pairs are independent with law \(\mathcal C\). The analogue of \(Q\) is then
\[
 \int v^{h_w-1}
      \prod_{t\in N(z)\setminus\{w\}}
        \left(\int_{\{x<u\}}y^{h_t-1}\,d\mathcal C(x,y)\right)
                           d\mathcal C(u,v).                    \tag{TSE14}
\]
This follows by conditioning on the pair \((u,v)\) of \(e\), then integrating the remaining comparisons at each neighbor. In the equal-degree case it still equals \(1/(d h^d)\) by the symmetry argument of §2 in the limiting independent family.

## 7. Centered conditional operator

The additional small norm assertion can be imposed in the same choices, also for (TSE14). Let \(p_{ij}\) be the cell weights and \(T_\rho g(z)=\int\rho(z,w)g(w)\,dm(w)\) on unweighted circle second-norm spaces. Write \(T_1\) for the averaging operator. The kernel of \(T_\rho-T_1\) is
\[
          k^{-1}\sum_j(R_j-1)
                +\sum_{ij}p_{ij}(\rho_{ij}-1)R_j .
\]
The frequencies \(\ell(-D_*,B_j)\), \(0<|\ell|<P\), are distinct for different \((\ell,j)\), by the first coordinate and the strictly increasing \(B_j\). This persists after \(\pi_T\). Each nonconstant coefficient of \(R_j\) has modulus at most one. Thus the first term has squared Hilbert–Schmidt norm at most \(2P/k\).

In R307 §3 choose \(B\ge1\) bounding the old density suprema before requesting a dispersion tolerance \(\xi\). There the sum of absolute Fourier coefficients of each \(\rho_{ij}-1\) on any affine line can be bounded by \(\xi\), arbitrarily small, since \(\pi_T\) is invertible on real frequency space. Multiplication by \(R_j\) translates frequencies with sum of absolute coefficients at most \(P\). Hence the second kernel has all Fourier matrix row and column absolute sums at most \(P\xi\), and operator norm at most \(P\xi\) by the Schur test. Its Hilbert–Schmidt norm is at most \(P\sqrt B\) by \(\|\rho_{ij}-1\|_2^2\le B\) and the triangle inequality. For \(q>2\) its Schatten \(q\)-norm to power \(q\) is at most
\[
                      (P\xi)^{q-2} P^2 B.
\]
Require \(P\xi\le1\) and this bound at \(q=2+1/k\) at most \(1/k\). This is possible before the bracket approximation and the choices of \(M,D_*,T\). Together with \(P/k\to0\) this proves \(\|T_\rho-T_1\|_{\mathcal S^q}\to0\) for every fixed \(q>2\). This argument gives no per-cell small correlation estimate. Indeed (TSE7) shows a large mixed coefficient on each individual modified cell.

## 8. Checks and limits

For the four-edge path with independent marks, the central and opposite comparisons at \(e\) and the additional branch comparison involve three disjoint pairs of uniform integers. At grid size \(k\) their simultaneous strict probabilities for the first two and for all three are \(((k-1)/(2k))^2\) and \(((k-1)/(2k))^3\). As a finite check, enumerate \(0\le n<k^6\), take the six base-\(k\) digits in increasing order of place, and test digits \(1>2\), \(3>4\), then also \(5>6\), referring to positions. For \(k=2,3,4,5,6,10\) the pairs of counts were \((4,1),(81,27),(576,216),(2500,1000),(8100,3375),(202500,91125)\), agreeing with these formulas times \(k^6\). The finite check is independent of the analytic estimates.

The attempt to use just the two comparisons at the tested edge in the lower proof fails because an earlier branch can contribute a negative first power of size \(c_j\). At its opposite endpoint a later competitor supplies enough positive second powers to absorb the cost \(n_j\) in (TSE11). This is exactly the additional case excluded in (TSE8). The construction keeps the shifted row annihilation but loses the first degree separation for the probability densities in R312. It leaves the original single-pair division problem and strictness open.

A next test is to seek sharp lower bounds on deeper trees. R302 uses comparisons all the way to the leaves, while (TSE8) for the constructed law stops after the neighbors of \(z\). At the next depth a further delay would need to travel back in the other direction without destroying either the shifted annihilation at the tested edge or the probability degrees used to eliminate the positive harmonics. Neither a universal shortening of the order conditions nor such a further transfer is proved here.
