# R558. Assigned mass at the scale of the inverse cost

28 December 2026. Endpoint. Take a norming law of R099 and the near-real assignment of R557. A fixed fraction of the assigned mass must see log likelihood comparable to the original inverse cost, even in tests with additional analytic factors. The norm bounds on the pairing and on the column must be kept separate when transferring the law.

## 1. Statement

Use (AS1)–(AS3) with \(s=S_z(m,\delta)\le1\), \(M=C_F\) and a law satisfying
\[
       M\left|\int FJ\,d\sigma\right|\le\int |J|\,d\sigma
                                  \quad\text{for all }J\in A^m . \tag{AM1}
\]
Such a law is supplied by (EN1)–(EN2). It has \(h=1/M\) by taking inverses with norm tending to \(M\). The proof also works with any parameter \(1\le M\le C_F\) in (AM1), using \(\xi=\eta+K/M\). Fix \(k\ge0\) integral, and take
\[
             v\in z^{-ka}w^{-kc}A,\qquad \|v\|_\infty\le1.
\]
Let \(L_R\) be (IC1) of R554 formed with \(\sigma\). For \(2\le t\le M\) we have
\[
 \boxed{\quad
 \left|\int_{A_R}v\,d\sigma\right|
   \le C\frac{t}{M}\int_{A_R}|v|\,d\sigma
     + C\int_{A_R\cap\{L_R>c_0t\}} |v|\,d\sigma
     + C e^{-c_0t}+ C_k\xi .\quad}                              \tag{AM2}
\]
Only the last constant depends on \(k\). Constants are independent of all endpoints, grid origins, \(\eta\), the choice of cuts obeying (AS1), and \(M\). In particular for sufficiently large \(M\) and some \(c_1,c_2>0\),
\[
 \sigma(A_R\cap\{L_R>c_1 M\})
           \ge c_2\sigma(A_R)-C(\xi+e^{-c_1 M}).                \tag{AM3}
\]
Take \(k=0,\ v=1,\ t=M/(2C)\) with \(C\ge1\). The same comparison holds with both masses weighted by any nonnegative trigonometric contraction of degrees at most \(ka,kc\), with the error constant depending on \(k\). More generally use a \(v\) whose integral on \(A_R\) is close to its absolute integral. In (AM2) one may replace \(L_R\) by the likelihood computed under \(\alpha/\|\alpha\|\) when \(\alpha={\bf1}_{A_R}\sigma\ne0\), keeping the same costs. This uses different auxiliary columns.

## 2. Transport of bounded pairings

In (AS3) write \(p_i,q_j\) for the coarse partitions and \(\mathcal P=\mathcal P_b^z\mathcal P_e^w\). For any array of algebra columns with \(\|J_{ij}\|_\infty\le B\), \(\|FJ_{ij}\|_\infty\le D\), one has
\[
 \left|\int_{A_R}v\sum p_i q_j\mathcal P(FJ_{ij})\,d\sigma\right|
 \le \frac1M\int_{A_R}|v|\sum p_i q_j |J_{ij}|\,d\sigma
                         +C_k(D+B/M)\xi .                       \tag{AM4}
\]
Indeed replace the indicator by \(P^{k+1}\) from R557, with first-norm error \(C_k\xi\) by telescoping powers. The unsmoothed expression pairs \(F\) against
\(P^{k+1}v\sum p_i q_j J_{ij}\), an algebra column since the \(k\) extra copies of \(P\) pay both shifts of \(v\). Apply (AM1), then undo the power replacement in the absolute integral at cost \(C_k B\xi/M\). For the smoothing error apply R557 §2 to the bounded inputs \(FJ_{ij}\), multiplying the analytic coefficient \(W\) in that proof by \(P^k v\) of norm at most \(C_k\). This costs \(C_k D K/M\), completing the proof.

In particular at \(B\) proportional to \(M\) there is no error \(B\xi\). Such an error would render the result ineffective. One cannot get (AM4) by testing (AS3) directly on a large column.

## 3. A residual small at low likelihood

Use the first marginal probabilities \(\rho_{uv}\) on the fine cells, conditioned on the coarse pair under \(\sigma\), and arbitrary choices for empty pairs. Form \(f_{ij},f^*_{uv},r_{ij,uv}\) as in R552 §2. The notation \(u,v\) in cell subscripts denotes cells, separate from the analytic factor. Choose \(J_{ij}\) by R319 (NPA1) with parameter \(t\), so
\[
 \|J_{ij}\|_\infty\le Ct,\quad b_{ij}=1-FJ_{ij},\quad
 \|b_{ij}\|_\infty\le C,\quad
                  \sup_w\int |b_{ij}(\cdot,w)| f_{ij}\,dm
                                                     \le C e^{-c t}.
\]
Put \(B_*=\sum p_i q_j\mathcal P|b_{ij}|\), so \(0\le B_*\le C\). For each \(y\subset v\) and coarse pair,
\[
                  \sum_{x\subset u}\rho_{uv}(x)
                          \sup_{\bar x\times\bar y}B_*
                                       \le C e^{-c' t}.         \tag{AM5}
\]
To check this, bound \(p_i q_j\le C d(i,u)^{-2}d(j,v)^{-2}\) on the cell as in R552. Move both Poisson centers to the fine midpoints at uniform cost. Averaging the first kernel gives \(f^*_{uv}\), so the bound for the remaining integral is
\[
 C\min(1,e^{-ct}/r_{ij,uv})
       \le C e^{-ct/4} d(i,u)^{1/2}d(j,v)^{1/2}.
\]
Sum the two exponents \(-3/2\), giving (AM5). This estimate has the coarse partitions **outside** the smoothing, as required in (AM4).

The conditional product distribution of the fine pairs thus gives expectation at most \(C e^{-c't}\) to the displayed cell supremum. On \(L_R\le c_0 t\) the fine law of \(\sigma\) is dominated by \(e^{c_0t}\) times that product within each coarse pair. Take \(c_0=c'/2\). On the rest use \(B_*\le C\). Since \(|v|\le1\), this shows
\[
       \int_{A_R}|v| B_*\,d\sigma
            \le C e^{-c_0t}+ C\int_{A_R\cap\{L_R>c_0t\}} |v|\,d\sigma .
\]
Use \(1=\sum p_i q_j\mathcal P(FJ_{ij}+b_{ij})\) with (AM4). This proves (AM2). To use the assigned law in the likelihood, form the auxiliary probabilities with that law throughout §3. The small error then has an additional factor \(\sigma(A_R)\). Formula (AM4) still uses (AM1) for the original law.

## 4. Interpretation

For any fixed number of leaves balanced as in R557 §4, the contribution at the scale \(M\) is a fixed fraction on **each assigned event** as \(\xi\to0\). The events are asymptotically disjoint, so the sum of these contributions is bounded below independently of the chosen fixed depth. For arbitrary \(t\to\infty,\ t=o(M)\), (AM2) also says that the integral functional of the whole assigned law on the indicated shifted algebra can be approximated in norm by integration against a bounded **complex** density on the high likelihood part. Indeed extend the estimate \(|\ell(v)|\le C\int_H|v|d\sigma+o(1)\|v\|_\infty\) from the diagonal in \(L^1({\bf1}_H\sigma)\oplus C(\mathbb T^2)\) by Hahn–Banach, with \(H=A_R\cap\{L_R>c_0t\}\). No positivity of this replacement or small variation of the discarded probability follows.

In particular a general factor \(v\) cannot be chosen to be the indicator of low likelihood without checking its frequencies or an approximation by the allowed functions. R557 excludes that part in the limit at **fixed** likelihood. The problem at growing likelihood is to separate it with small analytic cost or to exploit positivity in the moment restriction.
