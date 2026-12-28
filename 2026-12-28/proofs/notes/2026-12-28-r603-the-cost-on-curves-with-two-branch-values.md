# R603. The cost on curves with two branch values

28 December 2026. Endpoint. Use \(F\in A(\mathbb D^2)^{1\times m}\), \(\delta\le |F|\le1\) on the closed bidisk, and write \(M(F)\) for the infimum algebra inverse norm. The test below uses smooth versions of the intersecting rays of R507. Compare the equation in A001 §1, (2). The data here are always the restrictions of a fixed parent, with the full parent gap. No inverse on a punctured covering is used.

## 1. Two costs

Write \(\beta_a(x)=(x-a)/(1-ax)\), \(0<a<1\). For \(p\ge2\) let
\[
 X_{p,a}=\{(z,w)\in\mathbb D^2:w^p=\beta_a(z^p)\},
 \qquad K_{p,a}(F)=\inf_{FG=1}\|G\|_{H^\infty(X_{p,a})}.       \tag{BV1}
\]
Use Euclidean norms throughout. The surface is smooth since the two branch values of \(x=z^p\) are distinct. For \(0\le a<1\), define \(L_a(F)\) by minimizing the essential supremum of a column \(H(x,z,w)\) on the three-torus subject to
\[
 \begin{gathered}
 FH=1,\quad H\ \text{analytic in }x,\qquad
 H(0,\cdot,\cdot)\ \text{analytic in }z,\qquad
 H(a,\cdot,\cdot)\ \text{analytic in }w.                    \tag{BV2}
 \end{gathered}
\]
Analyticity means absence of strictly negative frequencies in the indicated variable. Evaluation in \(x\) uses the bounded disk extension on almost every fiber. Equivalently pair against all first-norm tests in the other variables. These are weak-star closed conditions on bounded balls. The constant-in-\(x\) extension of a bidisk inverse is admissible. Also \(L_0(F)=M(F)\), since the value at zero then has bidisk spectrum and bounded holomorphic extension with the same bound. As in R507 §1 one dilates that extension and divides by its pairing with the continuous parent, with arbitrarily small cost increase.

For any sequence \(a_p\in(0,1)\) with \(a_p\to a<1\),
\[
 \boxed{\displaystyle\lim_{p\to\infty}K_{p,a_p}(F)=L_a(F).}    \tag{BV3}
\]
In particular for \(a=0\) the right side is the original inverse cost, with **no rate** of approach required. The same conclusion holds for the infimum with boundary continuity on the curve. The convergence here is for each fixed parent. Uniform bounds for (BV1) along any one null sequence of branch separations, for all parents of the given length and gap, would suffice for the whole problem at that length and gap.

## 2. The lower bound

A bounded holomorphic column on \(X_{p,b}\) has the unique representation
\[
 G=\sum_{0\le i,j<p} z^i w^j g_{ij}(x),\qquad
 x=z^p,\quad \|g_{ij}\|_\infty\le\|G\|_\infty .             \tag{BV4}
\]
Take the Fourier averages under independent rotations by \(p\)-th roots of unity. The character component divided by \(z^i w^j\) descends to the punctured base. At zero the expansion in the local coordinate \(z\) starts at degree at least \(i\). At \(b\) use \(w\) and \(j\). Thus the punctures are removable. On \(|x|\to1\) the denominators have modulus tending uniformly to one for this fixed \(p,b\). This proves the bound. Conversely the displayed expression with bounded analytic coefficients is holomorphic. Its norm equals the essential supremum over the boundary grids \(z^p=x,\ w^p=\beta_b(x)\), with Haar \(x\). For example the maximum of the norms over the finite fiber is bounded subharmonic on the base, by local branches and removable extension at the two exceptional points, and has the indicated radial limits by (BV4).

Give each boundary grid its uniform probability and integrate against Haar in \(x\), retaining the base coordinate. The resulting probabilities tend weakly to Haar on the three-torus. This follows on characters since every nonconstant fixed character in \(z,w\) averages to zero for all sufficiently large \(p\). Along a subsequence realizing the lower limit, multiply these measures by near-minimizing columns. A weak limit has density \(H\) in the ball of that limiting radius, by testing continuous vector fields. The equation passes to the limit since \(F\) is continuous. For any fixed integers \(i,j\), once \(p>|i|+|j|\), the conditional integral of \(G\bar z^i\bar w^j\) at \(x\) is
\[
      x^{[i<0]}\beta_{a_p}(x)^{[j<0]}
          g_{i\bmod p,\,j\bmod p}(x).                        \tag{BV5}
\]
Indeed average the expansion (BV4) on the grid. The factors converge uniformly on the circle, and the remaining functions are uniformly bounded analytic. Consequently every such Fourier coefficient of \(H\) in \(z,w\) is analytic in \(x\), vanishes at zero for \(i<0\) and vanishes at \(a\) for \(j<0\). This proves (BV2). At coalescence a coefficient negative in both variables even has a double zero. Only the value is needed.

## 3. Recovery

At \(a=0\) restriction gives the upper bound directly. Suppose \(a>0\). Smooth an admissible \(H\) with product Fejér kernels in \(z,w\) to a finite sum \(H_d=\sum z^i w^j h_{ij}(x)\). This preserves the norm bound. Uniform continuity of \(F\) gives
\[
 \|F H_d-1\|_\infty
 \le\|H\|_\infty\int k_d(u)k_d(v)
       \sup_{z,w}|F(z,w)-F(uz,vw)|\,dm(u)dm(v)\ \longrightarrow 0.
\]
Each \(h_{ij}\) factors as \(x^{[i<0]}\beta_a(x)^{[j<0]}\) times a bounded analytic function, since the zeros required are distinct. Replace \(\beta_a\) in these factors by \(\beta_{a_p}\). At fixed \(d\) this changes the boundary norms by \(o(1)\). If boundary continuity is desired, first radially dilate each remaining bounded analytic quotient with radius \(r\uparrow1\). On the boundary this changes the result from \(H_d(rx,z,w)\) by \(o_r(1)\) at fixed \(d\) before varying \(a_p\), since the extracted factors are continuous. The bounds on \(H_d\) and its pairing error apply also at \(rx\).

For \(p>d\) substitute \(x=z^p,\ \beta_{a_p}(x)=w^p\) on the curve. The extracted factors cancel every negative power. The boundary estimates apply on the grids by continuity in \(z,w\), and the norm principle in §2 now bounds the column and pairing error throughout the curve. Divide by the pairing and let the errors go to zero, first choosing \(d\), then \(r\) if needed, then \(p\). This proves (BV3).

As a check on the hypotheses, the row \((z,w)\) has no parent gap. On the curve alone its inverse norm is at least \(1/a\) by taking character zero of \(zG_1+wG_2\) and evaluating at \(x=0\) in (BV4). Its gap there can stay bounded below as \(a\downarrow0\) by taking \(p\) sufficiently large, since \(a\le |x|+|\beta_a(x)|\) up to an absolute factor. Thus curve gaps alone cannot suffice. What is missing is a bound for **restrictions** exploiting the full parent. Next test the price of interpolating the two one-axis inverses in (BV2), including the order in which their norms and their separation can be optimized.
