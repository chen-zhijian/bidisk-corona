# R466. Angular distance from the analytic interval and total degree

28 December 2026. Endpoint. Working proof. This strengthens [R465](2026-12-28-r465-large-angular-degrees-in-the-quotient-on-rotating-lines.md) for every angular law there. We can use just one power transfer in an interval of total degrees. A partition depending on the desired slope avoids an extra logarithm.

## 1. Statement

Keep \(m,\delta,N,\beta,\mathcal K,X\) and \(H=(I-P_X)Ny\) as in R465. In particular \(N\in A(\mathbb D^2)^{m\times1},\ \delta\le|N|\le1\) on the closed bidisk. Write
\[
 \mathcal L_{n,d}=\operatorname{span}\{t^j:-d\le j\le n+d\}
   \subset L^2(\beta),\qquad
 E_{n,d}= P_{\mathcal L_{n,d}}-P_{\mathcal L_{n,d-1}}
             \quad(n\ge0,\ d\ge1).
\]
We call \(d\) the distance index. The increments are orthogonal even when individual powers are dependent. They exhaust \(\mathcal P_n^\perp\). Fix any available exponent \(\gamma>0\) in [R359 (LRC1)](2026-12-27-r359-a-localized-rank-estimate-at-the-reciprocal-power-transfer-exponent.md), in particular some \(\gamma<1\) unconditionally and every \(\gamma>0\) at \(S_z=1\) by [R353 (EOC1)](2026-12-27-r353-exponential-weights-at-many-ordered-cuts.md). Uniformly in all these \(N,\beta\), all real \(B\ge1\) and \(y\in\mathcal K\),
\[
 \boxed{\quad\sum_{\substack{n\ge0,\ d\ge1\\ n\le B d}}
       \|E_{n,d} y_n\|^2
   \le C(1+\log(1+B))^{2\gamma}\|H\|^2 .\quad}                 \tag{ADI1}
\]
The constant depends only on the fixed transfer data. We allow throughout the larger analytic spaces with degree \(n\) interval \([-l,n+r]\) for two fixed nonnegative integers \(l,r\), adding the same endpoints to \(\mathcal L_{n,d}\) and changing \(H\) accordingly. The constants are independent of these integers.

## 2. Propagation of the orthogonal increments

If \(s,t'\) are integers and \(j=n-s-t'\ge0\), multiplication by the monomial \(z^s w^{t'}\) from degree \(j\) to degree \(n\) acts by \(t^{t'}\) on coefficients. Suppose \(s,t'\ge-a\), \(s,t'\le b\), with \(a,b\ge0\). Then
\[
 t^{t'}\mathcal L_{j,d}\subset\mathcal L_{n,d+a},\qquad
 t^{-t'}\mathcal L_{n,d}\subset\mathcal L_{j,d+b}.             \tag{ADI2}
\]
In the first inclusion the right endpoint increases by \(-s\) relative to \(n\), and in the second by \(s\) relative to \(j\). Both follow just from the endpoints and also hold with \(l,r\). Since \(t\) is unitary for **every** \(\beta\), the second inclusion controls the contribution from the orthogonal complement. In particular a monomial of degree one in \(z,w\) maps distance \(d\) only to \(d,d-1\), allowing distance zero for the analytic interval.

## 3. Estimate on a rectangle

Take \(R=\max(4,\lceil B\rceil)\) and \(D=R^i,\ i=0,1,\ldots\). Consider the output rectangle
\[
                 D\le d<RD,\qquad 0\le n\le K=R^2D .
\]
Use \(a=\lfloor D/2\rfloor,\ v=a+K+1\). The transfer with the row \(N^{\mathsf T}\) gives on the torus a Laurent row \(U=z^{-a}G^{\mathsf T}\) with
\[
 UN=1-z^{K+1}b_0,\qquad
 \|U\|_\infty\le C(1+\log(1+R))^\gamma .
\]
Here \(G,b_0\) are algebra functions and \(v/(a+1)\le 2R^2+2\) also at \(D=1\). The identity \(y=UNy+z^{K+1}b_0 y\) holds in \(L^2\). The last term has no output in the rectangle. Terms of \(U\) that reach this rectangle from \(\mathcal K^m\) necessarily satisfy
\[
                s+t'\le K,\quad s\ge-a,\quad t'\ge0,
                       \qquad\max(s,t')\le K+a .
\]
There are finitely many such pairs, so no summation hypothesis on Taylor coefficients is needed. The image of \(P_X Ny\) is killed in the rectangle by (ADI2) since \(a<D\). The same inclusions show that we can replace the remaining input \(H\) by its orthogonal restriction to
\[
        0\le j\le K+a,\qquad D-a\le d'\le RD+K+a .               \tag{ADI3}
\]
Indeed the degrees \(d'<D-a\) stay below \(D\), and those above the upper endpoint in (ADI3) are orthogonal to all output tests after multiplication. Apply the **full** bounded multiplier \(U\) to this restriction before projecting. This yields the rectangle bound with right side \(C(1+\log(1+R))^{2\gamma}\) times the squared norm in (ADI3).

For each fixed \(d'\ge1\), (ADI3) implies \(D/2\le d'\le 2R^2D\). The number of possible powers \(D=R^i\) is at most four for \(R\ge4\). Summing proves (ADI1), since \(n\le Bd,\ D\le d<RD\) implies \(n\le K\). Dyadic \(D\) with \(R\) growing would instead repeat the input on order \(\log R\) rectangles.

## 4. Consequences and limit of the argument

If \(y\perp X,\ \|y\|=1,\ h=\|H\|\to0\), then the mass in \(n\le B d\) goes to zero even for growing \(B\) with \(h(1+\log(1+B))^\gamma\to0\). More quantitatively it is at most \(1/4\) for \(B=\exp(c h^{-1/\gamma})\) and small \(h\) with \(c>0\) sufficiently small. This applies to the normalized vectors of R465 (RAQ4) whenever those exact costs tend to infinity. At \(S_z=1\) one may use \(B=\exp(h^{-p})\) with any fixed \(p>0\) in the vanishing statement. For the constant column the full quotient is bounded below directly by \(\delta\), so no such sequence exists.

For an interval starting at degree \(a_0\), delete the earlier coefficients of \(y\), divide by \(\zeta^{a_0}\) and use the enlarged interval with \(r\) increased by \(a_0\). This gives
\[
 \sum_{\substack{n\ge a_0,\ d\ge1\\n-a_0\le B d}}
       \|E_{n,d}y_n\|^2
 \le C(1+\log(1+B))^{2\gamma}
   \sum_{n\ge a_0}\left\|(I-P_{\mathcal L_{n,0}})
             \left(H_n-(N y_{<a_0})_n\right)\right\|^2 .        \tag{ADI4}
\]
The projection and \(H\) on the right use the original intervals. The rectangle version keeps (ADI3) relative to the new origin. The extra term from earlier times is essential to this proof. A bounded multiplier may send early input to much later times without a large change in distance, for example terms in \(z^k\) acting on the negative side of the angular interval for Haar \(\beta\). The proof gives no uniform estimate on all rectangles after varying the origin separately for each one. The next question is whether the crossing terms in (ADI4) have additional cancellation for the same parent, or can be absorbed by a different use of local division.
