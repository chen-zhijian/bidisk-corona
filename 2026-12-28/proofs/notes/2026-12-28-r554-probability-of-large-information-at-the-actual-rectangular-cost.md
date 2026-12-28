# R554. Probability of large information at the actual rectangular cost

28 December 2026. Endpoint. We give a capped version of the test of R552 using the ambient approximation of R319. It works directly on algebra jets. In particular we can bound the probability of a large information density, including for **all** leaves together at a choice of partition made in advance.

## 1. The information variable

Take \(M=C_F\), the row and finite nondegenerate endpoints of R553, and any torus probability \(\sigma\). Use the dyadic coarse and fine cells of R552 with arbitrary fixed origins. Write \(p_{xy},p_{uv},p_{xv},p_{uy}\) for the corresponding probabilities, using \(x\subset u,\ y\subset v\). Put
\[
             L_R=\log\frac{p_{xy}p_{uv}}{p_{xv}p_{uy}}
                \quad\text{on a fine cell of positive mass},    \tag{IC1}
\]
where \(R=[a,b]\times[c,e]\). Values on null cells are immaterial. Its expectation is \(\mathcal I_\sigma[R]\). Under \(\Pi_R\), use the same coarse-pair distribution and the product of the two conditional fine marginals inside every coarse pair. Then \(\exp L_R\) is the likelihood ratio of the actual fine law with respect to \(\Pi_R\) on its support, and \(\sigma(L_R<-t)\le e^{-t}\) for \(t\ge0\). On the endpoints of R553 the variables (IC1) themselves add exactly under any sequence of rectangular splits, by cancellation of the four logarithms.

For every \(t\ge2\) there is a representation as in (BC1) whose cost \(X_R=|J|+\kappa|U|+\kappa|V|\) satisfies
\[
 \begin{gathered}
   X_R(z,w)\le C\kappa(t+M B_R(x,y))
                \quad ((z,w)\in\bar x\times\bar y),\\
         0\le B_R\le1,\qquad \mathbb E_{\Pi_R} B_R\le C e^{-c_0 t}.
                                                                  \tag{IC2}
 \end{gathered}
\]
The same last estimate holds conditionally on each positive coarse pair, even with the fine second cell fixed and the first averaged in the conditional first marginal. Constants in (IC2) depend only on \(m,\delta\) and the fixed cutoffs. For every \(1\le p<\infty\) this yields
\[
 K_p(R)\le C\kappa\left(t+M\big[\sigma(L_R>c_1 t)
                                  +C e^{-c_1 t}\big]^{1/p}\right)
                       \qquad(c_1=c_0/2).                       \tag{IC3}
\]
In fact use \(B_R^p\le B_R\), changing law only where \(L_R\le c_1t\).

## 2. From an exact delayed solution to a jet

Here is a useful pointwise form of (RB2) combined with smoothing. Suppose \(Y\in A^m\) satisfies \(FY=z^a w^c\). Then there is a jet as in (BC1) with
\[
       X_R\le C\kappa\left(1+\int P_x P_y |Y|\,dm_2\right)
                                 \quad\text{on }\bar x\times\bar y, \tag{IC4}
\]
with \(P_x,P_y\) from R552. Indeed take \(T=S_b^z S_e^w Y\) in the notation of R547. The analytical error \(E=z^a w^c-FT=F(Y-T)\) belongs to \(z^b A+w^e A\) by the missing Taylor coefficients. Set
\[
       E_0=S^z_{b/2}E,\qquad E_1=E-E_0,\qquad r=\lceil b/2\rceil .
\]
Then \(E_0\in w^e A,\ E_1\in z^r A\). With \(z^r=FJ_0+z^b U_0\) at uniform cost, use
\[
             J=T+J_0 E_1/z^r,\quad
             U=U_0 E_1/z^r,\quad V=E_0/w^e .
\]
At \(r=b\) use \(J_0=0,\ U_0=1\). On the torus \( |E|\le1+|T|\). The absolute kernels at \(b,b/2\) in \(z\) are dominated by a fixed multiple of the Poisson kernel at radius \(1-1/b\) and likewise for \(e\) in \(w\). For \(b=1\) both first kernels have bounded absolute size. The convolution of two of these Poisson kernels in \(z\) has radius \((1-1/b)^2\), at comparable depth. Moving the centers to the fine midpoints costs a uniform factor. Hence \( |T|+|E_0|+|E_1|\) is bounded by \(C\) times the parenthesis in (IC4), proving it. This proof does not apply an unsmoothed Fourier projection to the error on \(\sigma\).

## 3. The capped approximation

Use \(p_i,q_j,r_{ij,uv},f^*_{uv},f_{ij}\) of R552 §2 with \(\rho_{uv}\) the conditional first probabilities on the fine cells, filled arbitrarily at empty pairs. By R319 (NPA1) choose \(G_{ij}\in A^m\) with
\[
       \|G_{ij}\|_\infty\le Ct,\quad
       b_{ij}=1-FG_{ij},\quad \|b_{ij}\|_\infty\le C,\qquad
       \sup_w\int f_{ij}|b_{ij}(\cdot,w)|\,dm\le Ce^{-c_2 t}.
\]
The last bound follows from the corresponding second norm. Take an individual algebra inverse \(G_*\) with \(\|G_*\|\le2M\). The column
\[
         Y=z^a w^c\sum_{i,j}p_i q_j(G_{ij}+G_* b_{ij})
\]
is in the algebra since the negative indices of each partition are offset by the monomial. It has pairing \(z^a w^c\). In (IC4) its contribution is at most \(Ct+CM B_R(x,y)\) up to constants, where
\[
           B_R(x,y)=C_3^{-1}\sum_{i,j}
                              \int P_x P_y p_i q_j |b_{ij}|\,dm_2
\]
and \(C_3\ge1\) bounds all residuals. This gives the first line of (IC2) and \(0\le B_R\le1\).

For \(y\subset v\) held fixed and \(x\) averaged under \(\rho_{uv}\), replace \(P_x\) by \(f^*_{uv}\). In the first integration use \(|b_{ij}|\le C_3^{1-\theta}|b_{ij}|^\theta\), \(\theta=1/8\), and Hölder. The term \(i,j\) after both integrations is bounded by
\[
     C e^{-c_2\theta t}\,
                  d(i,u)^{-2+4\theta}d(j,v)^{-2+2\theta}
\]
by (LI4) and \(f_{ij}\ge r_{ij,uv} f_{uv}^*\). Summing proves the remaining assertion of (IC2). Thus the large ambient term is proportional to the original row cost \(M\), regardless of the degrees or size of the grids. There is no claim of a cap proportional to the possibly much smaller \(K_p(R)\).

## 4. Consequences for the same law

On a leaf with \(K_p(R)=k\ge4C\kappa\), take \(t=k/(2C\kappa)\) in (IC3), with the same \(C\) enlarged if needed. Then
\[
          \sigma\{L_R>c k/\kappa\}
               \ \ge\ (k/(2C\kappa M))^p-Ce^{-c k/\kappa}.      \tag{IC5}
\]
For example on the balanced leaves of R553 at an R099 law, \(k\ge M q^{-1/p-\xi}\). For \(s\le1\), given \(P,\epsilon>0\), \(0<\epsilon<1\), one can use \(M^P\le q<2M^P\) leaves with a fixed finite \(p\), and on **each** leaf obtain for sufficiently large \(M\)
\[
                 \sigma\{L_R>M^{1-\epsilon}\}
                                  \ge c q^{-1-\epsilon}.         \tag{IC6}
\]
Choose \(p\) so \(P/p<\epsilon/3\), then \(\xi\) so \(P\xi<\epsilon/3\) and \(p\xi<\epsilon\). Fixed constants may depend on these choices.

For a simultaneous bound take **any** binary recursive partition of a sufficiently large root as in R553, with \(q\) leaves and maximal depth \(l\). Use (IC2) at every leaf and glue the actual jets using the pointwise bound of (BC3). The root cost is at most \(A_0^l\max_R X_R\). Replace the two root residuals by high-power lifts as in R553. If \(\sigma\) is an R099 law, testing this exact inverse gives
\[
       M\le C\kappa A_0^l\left(
               t+M\left[\sigma\{\max_R L_R>c_1t\}
                                  +Cq e^{-c_1 t}\right]\right).
                                                                  \tag{IC7}
\]
Indeed on the complement of the indicated event use \(\max B_R\le\sum B_R\) with the individual likelihood bounds. Elsewhere use \(\max B_R\le1\). Thus if \(s\le1\), for any \(P,\epsilon>0,\ \epsilon<1\), for all sufficiently large \(M\) and every such partition with \(l\le P\log_2 M\),
\[
                    \sigma\{\max_R L_R>M^{1-\epsilon}\}
                                         \ge M^{-\epsilon}.      \tag{IC8}
\]
Choose \(A_0\) with \(P\log_2 A_0<\epsilon/2\), and then \(t=M/(2C\kappa A_0^l)\). All constants precede \(M\). The event may depend on the partition.

The estimates test more than the sum of expected informations. They still allow the responsible leaf to vary with the sampled point. In particular (IC6) cannot be summed as if the events were disjoint. The next question is whether many simultaneous leaf costs are compatible with a law in which large information is carried on a different part of the space for each leaf, retaining the analytic structure of the cuts and one common row.
