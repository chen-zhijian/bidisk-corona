# R552. Local exponential corrections and information inside a rectangle

28 December 2026. Endpoint. The entropy in R551 can be counted only between the two ends of each interval in a finite rectangular test. We give a single correction which works on **every** coarse cell, with a separate prescribed distribution in each such cell. It also controls the supremum over each fine cell. The correction is a trigonometric polynomial, so no absolute continuity assumption on the testing law is needed.

## 1. Formulation

Use the finite endpoints of R549, \(0\le a<b<\infty,\ 0\le c<e<\infty\) integers. Use the following numbers of cells on the first and second circles, respectively:
\[
 L=2^{\lfloor\log_2(a+1)\rfloor},\quad B_0=2^{\lceil\log_2 b\rceil},
 \qquad K=2^{\lfloor\log_2(c+1)\rfloor},\quad E_0=2^{\lceil\log_2 e\rceil}.
\]
Use equal nested cells with arbitrary common origin on each circle, half open for probabilities. Write \(u,v\) for the coarse cells at \(L,K\), and \(x,y\) for the fine cells at \(B_0,E_0\). For a continuous field \(T\) write \(|T|_{xy}=\sup_{\bar x\times\bar y}|T|\).

Let \(Q,Q'\) be the polynomials of (MF1). We only need that their bidegrees are at most \(8b,8e\), \(Q\) is analytic in \(w\), \(Q'\) is analytic in \(z\), and \(\|Q-Q'\|_\infty\le C_0\). The following estimate works for any such pair in a fixed finite-dimensional space. The constants depend only on dimension, \(C_0\), and the fixed cutoff.

For **each** coarse pair \((u,v)\) prescribe probabilities \(\rho_{uv}\) on the \(x\subset u\), and \(\lambda_{uv}\) on the \(y\subset v\). There exists a common polynomial \(W\) of bidegrees at most \(16b,16e\) with both indices bounded below by \(-a,-c\), respectively, such that
\[
 \begin{split}
  \sup_{u,v}\sup_{y\subset v}
       \sum_{x\subset u}\rho_{uv}(x)\exp(c_0|Q-W|_{xy})&\le C,\\
  \sup_{u,v}\sup_{x\subset u}
       \sum_{y\subset v}\lambda_{uv}(y)\exp(c_0|Q-W|_{xy})&\le C .
 \end{split}                                                       \tag{LI1}
\]
In particular \(W\in z^{-a}w^{-c}A_2\) for the bivectors in (MF1).

For any probability \(\mu\) write \(U,V,X,Y\) for the four cell indices and set
\[
             \mathcal I_\mu[a,b;c,e]=I_\mu(X;Y\mid U,V).
\]
This is the average of the finite relative entropies of the conditional joint fine-cell laws against the products of their conditional marginals. Then
\[
 \begin{gathered}
 \inf_{W\in z^{-a}w^{-c} A_2}\int |Q-W|\,d\mu
                    \le C(1+\mathcal I_\mu[a,b;c,e]),              \tag{LI2}\\
 \boxed{\quad \mathcal I_\mu[a,b;c,e]\ \ge\
                    c_1/h-C(1+\kappa)\quad\text{under (RB1)} .\quad} \tag{LI3}
 \end{gathered}
\]
Here constants for the row may depend also on \(m,\delta\). By entropy of a finite set the left side of (LI3) is at most \(\log\min(B_0/L,E_0/K)\). The estimate distinguishes dependence between the two fresh groups of digits from dependence already visible at the two lower endpoints.

## 2. Localization and construction

It suffices first to get just the first line of (LI1). All distances on circles are in turns. For a coarse grid with \(L\) cells, at the centers \(\zeta_i\), take
\[
      p_i(z)=\left|\frac1L\sum_{k=0}^{L-1}(z/\zeta_i)^k\right|^2 .
\]
They sum to one by root averaging, have degrees at most \(a\), and are bounded by \(C(1+L\,\operatorname{dist}(z,\zeta_i))^{-2}\). Write \(q_j\) for the analogous second partition. Compare the higher power used in [the localized product estimate (LM2)](2026-12-26-localized-product-measures.md).

For each fine first cell \(x\), let \(P_x\) be the Poisson kernel with center direction its midpoint and radius \(1-1/b\), and likewise \(P_y\) at radius \(1-1/e\). Use the conventions at \(b=1\) or \(e=1\), giving the constant 1. With \(d(i,u)=1+\) circular index distance, we have
\[
        \int P_x p_i\,dm\le C d(i,u)^{-2}\quad(x\subset u),
 \qquad \int P_y q_j\,dm\le C d(j,v)^{-2}\quad(y\subset v).      \tag{LI4}
\]
For bounded index distance use the unit mass. Otherwise the center separation is comparable to \(d(i,u)/L\). Within half the separation of the Poisson center use the decay of \(p_i\). Outside use \(P_x\le C L^2/(b\,d(i,u)^2)\) and \(\int p_i=1/L,\ L\le b\). This proves the first bound and the other is identical.

For the smooth multiplier \(S=S^z_{8b} S^w_{8e}\) of R547, its kernel at any point of \(\bar x\times\bar y\) is bounded in absolute value by \(C_* P_x P_y\) as a function of the integration variables. Indeed the first kernel is at most \(Cb/(1+b\,\operatorname{dist})^2\) by the trivial sum and two finite differences, and the center changes by at most \(1/b\). The Poisson kernel has the matching two-sided estimate. The same applies to the other factor. Also \(SQ=Q\).

For each \(i,j\) form a strictly positive continuous first density
\[
  f_{ij}=\sum_{u,v} r_{ij,uv} f_{uv}^*,\qquad
  f_{uv}^*=\sum_{x\subset u}\rho_{uv}(x)P_x,\qquad
  r_{ij,uv}=\frac{d(i,u)^{-2}d(j,v)^{-2}}
                  {\sum_{u',v'}d(i,u')^{-2}d(j,v')^{-2}} .
\]
The denominator lies between 1 and an absolute constant. For \(D\) chosen by R551 §2 using \(f_{ij}\), let
\[
 W_{ij}=D^{-1}P_{\ge0}^z(DQ),\qquad
 Q-W_{ij}=D^{-1}P_{<0}^z(D(Q-Q')) .                              \tag{LI5}
\]
In the second identity \(Q'\) has nonnegative first frequencies. In the first formula \(W_{ij}\) belongs to the bidisk algebra because \(Q\) is analytic in \(w\), and the part removed from \(DQ\) has finitely many first frequencies. By (PE6)
\[
         \int f_{uv}^*(z)\exp(c_2|Q-W_{ij}|(z,w))\,dm(z)
                         \le C/r_{ij,uv}\quad\text{for every }w .
\]
Now take
\[
                         W=S\sum_{i,j}p_i q_j W_{ij} .
\]
This is a polynomial with the claimed lower and upper frequency bounds. Using \(SQ=Q\), positivity of the partitions and the absolute kernel estimate, Jensen gives
\[
       \exp(c_0|Q-W|_{xy})
       \le\sum_{i,j}\int P_x P_y p_i q_j
                    \exp(\theta c_2 |Q-W_{ij}|)\,dm_2
\]
when \(c_0=\theta c_2/C_*\). The estimate is uniform over points in the closed cell before taking its supremum. Take \(\theta=1/8\). Averaging in \(x\) with \(\rho_{uv}\) replaces \(P_x\) by \(f_{uv}^*\). At each \(w\), Hölder with \(p_i\le1\), (LI4) and (LI5) bounds the first integration in the term \(i,j\) by
\[
                    C d(i,u)^{-2(1-\theta)} r_{ij,uv}^{-\theta}.
\]
The second integration supplies \(C d(j,v)^{-2}\). The double sum is bounded uniformly since the powers of \(d(i,u),d(j,v)\) are \(-2+4\theta,-2+2\theta\), both strictly below \(-1\). This proves the first line of (LI1).

## 3. Simultaneity, entropy, and checks

For the two lines together, use finite convex separation as in R551 §3. Every weighted average of the proposed constraints, with nonnegative weights summing to 1, is integration of \(\exp(c_0|Q-W|_{xy})\) against a probability on the fine pairs. Conditional on any coarse pair of positive mass this law is
\[
        t_{uv}\rho_{uv}\otimes\lambda'_{uv}
         +(1-t_{uv})\rho'_{uv}\otimes\lambda_{uv},
\]
where the primed probabilities and \(t_{uv}\) can depend on the weights. Apply the first line with first probabilities \(t_{uv}\rho_{uv}+(1-t_{uv})\rho'_{uv}\) to get an average at most \(2C\), using the two second probabilities separately. The supremum of a norm is convex, hence so is each constraint. Separating the convex upper set from the open box with all coordinates less than \(3C\) would violate this averaged bound.

For (LI2) prescribe the two conditional marginals of \(\mu\) at each coarse pair, arbitrarily filling empty pairs. The conditional product average of the exponential is bounded by (LI1). Jensen with the finite likelihood ratio, as in (PE2), gives the bound \(c_0^{-1}(\log C+I(X;Y\mid U=u,V=v))\) for the conditional expectation of \(|Q-W|_{XY}\). Average over the coarse pairs. In (MF2) take \(v=1\) and this one \(W\), and use \(\|d\|\le1\) pointwise to get (LI3). Thus neither (MF4) nor smoothing the law of the row equation is required.

As a check, arbitrary dependence **inside** each fine pair, including deterministic graphs there, has no effect on the estimate. If the fine indices are conditionally independent given the two coarse indices, the cost in (LI2) stays bounded even when the coarse indices are identical and have unbounded entropy. In particular the lower test needs substantial dependence within both specified ranges. For one fixed law the sum of the block informations on separated rectangles can be compared to total information. The current difficulty is that R550 supplies different laws. The next test is to track the change of density in the minimization of R545 and compare the entire list to the original norming law.
