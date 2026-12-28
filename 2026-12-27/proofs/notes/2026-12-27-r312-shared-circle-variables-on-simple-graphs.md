# R312. Shared circle variables on simple graphs

27 December 2026, endpoint. Working proof. We use [R307 (JL1)–(JL3)](2026-12-27-r307-prescribing-the-joint-law-of-the-two-orders.md). This extends a conclusion of [R302 (OTR1)](2026-12-27-r302-ordered-conditional-samples-on-alternating-trees.md) to cycles on specially constructed laws, with only the comparisons touching the tested edge. Unlike [R310 (FC6)](2026-12-27-r310-preserving-the-degree-in-the-budget-measure.md), the variables are shared physical points. There is a sharper estimate for a matching. We detail the graph normalization because a vanishing correlation norm by itself would not control products of the unbounded densities.

## 1. Marked simple graphs

Assume failure at fixed \(m,\delta\), and start with any sequence of parents \(F_*\) with \(\delta\le|F_*|\le1\) on the closed bidisk and inverse costs \(C_*\to\infty\). Put \(\lambda=1/C_*\). Take the composed parents \(F\) of R307 with the same bounds. The degree lists, cell densities \(\rho_{ij}\), rows \(V_{ij}\), errors \(E_{ij}=F-V_{ij}/\rho_{ij}\), and constants \(a,B\) are those of (JL1)–(JL3), with the exponent there tending to infinity. Let \(Y\) be \(\lambda\) times the composition of any original inverse of norm at most \((1+o(1))C_*\). Thus
\[
                         FY=\lambda,\qquad \|Y\|_\infty\le1+o(1).
\]
For fixed grid and every fixed \(1\le p<\infty\), uniformly on the cells,
\[
    \|E_{ij}/\lambda-Y^*\|_{L^p(\rho_{ij})}=o(1),\qquad
                 \||Y|-1\|_{L^p(\rho_{ij})}=o(1).               \tag{SG1}
\]
Indeed \(\int (E_{ij}/\lambda)Y\rho_{ij}\,dm_2=1\) by annihilation. The two factors have second norms at most \(1+o(1)\), giving both claims in second mean, using the uniform bound for the second claim. For larger exponents use interpolation with the higher bounds of (JL2).

Let \(\mathcal G\) be any **fixed finite simple bipartite graph**, one circle variable per vertex. Give each edge \(e\) a prescribed mark \(i_e,j_e\) in the grid. With \(dm_{\mathcal G}\) product Haar and subscripts denoting evaluation on the corresponding pair with its mark, use the unnormalized law
\[
                         d\Pi=\prod_e\rho_e\,dm_{\mathcal G}.
\]
Write \(h\) for the number of edges. Condition by fixing the two variables at the ends of any one edge \(e\). Uniformly in their values we have
\[
          \int\prod_{f\ne e}\rho_f\,dm_{\mathrm{others}}
                     =1+O_h(a B^h)=1+o(1).                     \tag{SG2}
\]
In fact replace by 1, one at a time, each edge factor with neither endpoint fixed. With all variables except that factor's two arguments held fixed the other factors split as a constant times one function of each argument, by simplicity. The product of the constant and the two supremum bounds is at most \(B^h\). Integrating the centered factor against them costs at most \(a B^h\) by the operator norm, with complex conjugations if necessary. The remaining factors are two disjoint stars, integrating to 1 by the Haar marginals and bipartiteness. This proves (SG2). Thus \(\Pi\) has mass \(1+o(1)\) and every edge marginal has density ratio \(1+o(1)\) to its own law **uniformly**. The same telescoping without fixed vertices works for total mass, including the empty graph.

## 2. Latest edges

Call an edge a winner if its first mark strictly exceeds those of all other edges sharing its first endpoint and its second mark strictly exceeds those of all other edges sharing its second endpoint. At an endpoint of degree one the comparison is vacuous. The winners form a matching. Take any nonempty subset \(S\) of them, \(|S|=d\), and use tensor products of rows in a fixed order. For a measurable column \(G\) with \(m^d\) entries impose the following requirement for each \(e\in S\). For almost all values of the other variables,
\[
             z_e^{\lfloor L_{i_e}/2\rfloor}
             w_e^{\lfloor L'_{j_e}/2\rfloor}G
           \quad\text{belongs to the bidisk algebra in }(z_e,w_e).
                                                                    \tag{SG3}
\]
There is no analyticity requirement on the vertices off the matching. Write \(\mathbb E\) for normalized expectation under \(\Pi\). For any fixed \(1<q<\infty\),
\[
 \begin{split}
 \mathbb E\big[(\bigotimes_{e\in S} F_e)G\big]
      &=\mathbb E\big[(\bigotimes_{e\in S} E_e)G\big]\\
      &=\lambda^d\mathbb E\big[(\bigotimes_{e\in S} Y_e^*)G\big]
                         +o(\lambda^d)\|G\|_{L^q}.              \tag{SG4}
 \end{split}
\]
Here and below a signed or complex \(o\) term denotes an estimate in absolute value. In particular the norm of the first functional on the indicated unit ball is
\[
                              (1+o(1))\lambda^d.                \tag{SG5}
\]
All statements concern the given laws and finite graph. Only (JL1)–(JL3) and their constructions have been used, with no \(s\le1\) assumption thus far.

For the first equality replace the tested factors one at a time. At an edge \(e\) the difference times its density equals \(V_e\). All other tested row factors, including errors already inserted, are independent of the two variables by the matching property. The product of the other densities has degrees in those variables at most \(h D_{i_e-1},h D'_{j_e-1}\), using zero when the corresponding mark is 1. These are at most \(L_{i_e}/2,L'_{j_e}/2\) by separation. Hence the integral is zero by (JL1) and (SG3). For each test all densities are strictly positive continuous with bounded ratios for that test, so Fubini applies without uniform bounds. For the second equality telescope the tensor product after dividing by \(\lambda^d\), using (SG1), (SG2) and Hölder with exponent \(d q/(q-1)\) on each row factor. The upper bound follows. Take \(G=\bigotimes Y_e\) for the lower bound since the pointwise pairing is \(\lambda^d\) and its norm is at most \(1+o(1)\). This also proves the result on the corresponding second or \(q\)-th norm closure.

For one winner this gives an assertion on most conditional laws given all remaining variables. For instance write \(m_y\) for the conditional probability of its two variables. At every fixed \(1<q<\infty\) the norms of the section functionals \(G\mapsto\int FG\,dm_y\) on the \(L^q(m_y)\) unit balls in (SG3), divided by \(\lambda\), tend to one in probability. The lower bound uses \(Y\) for every section. For the upper bound use the exact substitution of \(E\) on each section, and (SG1)–(SG2) with exponent \(q/(q-1)\) and Markov's inequality on the conditional moments. The conclusion is unchanged with arbitrary measurable cutoffs of the outside variables in the integrated estimate (SG4). This assertion requires no continuity of the cutoffs.

## 3. Arbitrary joint law on each edge

Assume also \(s\le1\). Now use the marks randomly, with the weights \(p_{ij}\) of (JL4) multiplied over all edges before normalization. The resulting physical law has density proportional to the product of the mixture densities. By (SG2) the joint mark law is within \(o(1)\) in variation of independent draws with the prescribed weights, uniformly for any table at a fixed grid. Every physical edge together with its own mark has law within \(o(1)\) in variation of the marked single-edge mixture. By (JL10) the two labels of each edge of the **single-edge construction** therefore identify its two marks with total error probability \(o(1)\) at each fixed grid. These labels remain functions of only their own two physical variables.

Let the grid tend to infinity by the slow diagonal of R307 §5. One may include all finite simple graphs by successively taking finite lists. For each graph the full label vector converges weakly to independent pairs, one pair of law \(\mathcal C\) per edge. In particular the probability of a strict winner at a specified edge tends to
\[
                     \int u^{d_z-1} v^{d_w-1}\,d\mathcal C(u,v)
                                                                    \tag{SG6}
\]
where \(d_z,d_w\) are its endpoint degrees. Indeed all comparisons are between different independent edges with continuous individual marginals, so the boundaries have zero limiting probability. Simplicity makes the two sets of competitors disjoint. The same reasoning shows that mark-based and physical winners disagree with probability tending to zero. For the increasing diagonal law the answer is \(1/(d_z+d_w-1)\).

For the marked winner events one may use (SG4) at **relative** accuracy \(o(\lambda^d)\) by first fixing the grid and making the bounds uniform over the finitely many assignments. A test can depend on all marks. With common analytic tests on the unmarked law and a fixed full-law \(L^q\) budget, passage to physical comparisons by Hölder costs only \(o(1)\) in absolute terms. Thus for a specified edge, testing \(F_e\) on the event that it wins physically at both ends gives \(o(1)\) under these hypotheses, with arbitrary outside parameters as in (SG3) at zero shifts. No order restrictions on other vertices are needed. We have no estimate that the cost of misidentifying a physical mark is \(o(\lambda^d)\).

## 4. Deleting a vertex and testing substitutions

For any one fixed mark assignment, deleting a vertex and taking the marginal on all the others changes the normalized law of the remaining graph by \(o(1)\) in variation. To see this write
\[
          H(\xi_1,\ldots,\xi_b)
                =\int\prod_{\nu=1}^b \rho_{e_\nu}(\xi_\nu,t)\,dm(t)
\]
for the product of the incident factors integrated in the deleted variable, interchanging arguments as appropriate. Its Haar mean is 1 by the marginal conditions. Its Haar second moment is a graph integral with two separate copies of the deleted vertex and the same distinct neighbors. This is a simple graph, so the replacement argument of (SG2) gives \(\int|H-1|^2=O_h(a B^{2h})\). Multiplying the first moment error by at most \(B^h\) for the remaining graph is harmless by (JL3). Normalization changes the result by \(o(1)\).

In particular let \(e=(z,w)\) be latest at the \(z\) endpoint only, of mark \(i,j\). Take any measurable family of disk algebra contractions \(a_y(z)\) indexed by all variables other than \(z,w\). With the **first** coordinate masks of R306 (SFR5), chosen slowly relative to \(\lambda\), we have
\[
 \mathbb E |q_{L_i}(z,w)-1|^2+
                    \mathbb E |q_{L_i}(z,a_y(z))|^2=o(1).      \tag{SG7}
\]
For the first term apply (JL1) with the shift \(L_i\), (JL2) and the near-real segment range as in (JL9), then (SG2). For the second term delete \(w\). With all other variables fixed the new density has \(z\)-degree at most \(h D_{i-1}< L_i\), taking the bound zero for \(i=1\). The substituted function has \(z\)-delay at least \(L_i\) and hence zero integral. Its uniform distance to the segment tends to zero on the whole closed bidisk by convexity and the maximum principle. Consequently the second moment tends to zero on the deleted graph, and the variation comparison gives the assertion. Neither the other vertices nor their marks need any ordering for this comparison.

If \(e\) wins at **both** endpoints, (SG4) with \(d=1\) additionally supplies the singular pairing estimate on most sections given \(y\). For example no choice of the above contractions can place mass bounded away from zero on \(w=a_y(z)\), already by (SG7). The two conclusions have different hypotheses.

This proves a shared-variable cycle statement on specially constructed laws. A parallel edge would join the same two fixed variables in (SG2), and would invalidate that argument. Simultaneous winners are disjoint, so (SG5) gives no multiplication of the inverse cost for multiple rows sharing one coordinate. A next question is whether additional relations exist between the errors on two competing edges. There is no unconditional contradiction or strict gain here.
