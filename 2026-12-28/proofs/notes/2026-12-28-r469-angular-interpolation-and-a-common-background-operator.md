# R469. Angular interpolation and a common background operator

28 December 2026. Endpoint. Working estimates for exact Hilbert division with many moving centers. The projection below acts in one coordinate at a time. We include the broad components in the background **before** dividing. There is no bound on its density independent of the number of centers.

## 1. Data

Use normalized Haar and circular distance in turns. Take integers \(n,D\ge1\), fixed \(b\ge1\) integral and \(B\ge1\), and a finite list of points \(u_i\in\mathbb T\) with at most \(b\) entries per equal half-open \(n\)-cell. Write \(\pi_{u,T}\) for Poisson probability at \((1-1/T)u\) when \(1\le T<\infty\), and for the unit mass at \(u\) when \(T=\infty\). For unit \(v\) use the variable \(s=w^D\bar v\). On \(w\) take the lift, uniform over the \(D\) roots at fixed \(s\), of the measure
\[
      m+\sum_i\nu_i,\qquad \nu_i=\int_{[1,\infty]}
          \pi_{u_i,T}\,d\lambda_i(T),\qquad
                \|\lambda_i\|\le B/n,                            \tag{AIB1}
\]
where \(\lambda_i\) are positive. Split at \(n\), calling the components \(T\le n\) broad. Put \(W(s)dm(s)=dm(s)+\sum_i\nu_i^{\rm broad}\) and \(\sigma_i=\nu_i|_{\{T>n\}}\) in the sense of restricting the mixing measure, including the atoms. Use the same notation for lifts. Write \(\mu=Wm+\sum_i\sigma_i\) on either circle when the variable is clear. The bounds below are uniform in \(v,n,D\), the points and the assignments, with dependence on \(b,B\) and any fixed indicated parameters.

## 2. Background and low frequencies

On the \(w\)-circle the following hold with \(P_+\) the nonnegative Fourier projection.
\[
\begin{split}
   \|P_+ f\|_{Wm} &\le C\|f\|_{Wm},\\
   \|P_{[0,M)} f\|_{\mu} &\le C_A\|f\|_{Wm}
                \qquad(1\le M\le A nD).
\end{split}                                                       \tag{AIB2}
\]
These are Hilbert norms and vector versions follow by summing. To see the first estimate begin in \(s\). If \(f=g+\overline h,\ g=P_+f,\ h(0)=0\), the two centered functions \(g-g(a)\), \(\overline{h-h(a)}\) are orthogonal for the Poisson law at \(a\). Their cross product integrates to zero by analyticity. Hence
\[
                   \int |g|^2\,dP_a\le\int |f|^2\,dP_a+|g(a)|^2 .
\]
For the points \(a=(1-1/T)u_i,\ T\le n\), \(|g(a)|\le C\inf_{x\in I_i} M_{\rm HL}g(x)\) with \(I_i\) the \(n\)-cell containing \(u_i\). Indeed its length is at most the radial depth and the Poisson bound follows by summing concentric doubled arcs. Thus the integrated extra term is at most \(C bB\|g\|_2^2\) by the \(L^2\) maximal inequality. Use \(W\ge1\) and the unweighted projection. To lift to \(w\), write a trigonometric polynomial as \(\sum_{r=0}^{D-1}w^r f_r(s)\). Squared norms add on root averages and the mode \(w^r s^l\) has nonnegative \(w\) frequency exactly when \(l\ge0\). Extend by density. Also \(P_{[0,M)}=P_+-w^M P_+\bar w^M\) has the corresponding bound on \(Wm\).

For the remaining measure on \(s\), \(\sum_i\sigma_i(I)\le C/n\) on every \(n\)-cell \(I\). For the adjacent centers use the assigned mass. At distance \(\asymp j/n,\ j\ge2\), the Poisson density for \(T>n\) is at most \(C n/j^2\), and atoms there have no contribution. Sum the bounds by cells. Consequently every polynomial \(Q\) supported on an interval of length \(\le(A+2)n\) satisfies
\[
             \sum_i\int |Q|^2 d\sigma_i\le C_A\|Q\|_2^2.
\]
Indeed modulate to start at zero and sum the cell suprema of \(|Q|^2\) divided by \(n\). This is at most the integral plus \(n^{-1}\) times the total variation, controlled by Cauchy–Schwarz and differentiation of the polynomial. Lift by residues as above to get the second inequality of (AIB2).

The useful comparison for the broad part is
\[
        W(s)\le C(1+n\,{\rm dist}(s,t))^2 W(t).                 \tag{AIB3}
\]
Apply the triangle inequality to each Poisson denominator with radial depth at least \(1/n\), then sum including the constant. For contrast take \(n\) large and \(u_i\) at distances \(j/n,\ 1\le j\le n/4\), along the positive arc from 1 with \(T=n/j\), mass \(1/n\). Then \(W(1)\ge c\sum_{j\le n/4}1/j\). Replacing \(W\) throughout by a fixed multiple of Haar would fail even for this broad part.

## 3. Interpolation at clusters

Partition the points into clusters \(C_\ell\) of cardinality at most \(2b\), diameter at most \(1/n\), mutual distance at least \(c_b/n\). Indeed join successive circular points at distances less than \(1/(8bn)\). A chain of \(2b+1\) points would be contained in an arc of length \(1/(4n)\) meeting at most two cells. If the whole circle list connects with no gap, the same length and count bounds follow by taking a path. Repetitions can be kept together. Choose \(a_\ell\in C_\ell\). For a fixed exponent \(p\ge6\) we can find analytic polynomials \(\chi_\ell(x)\) of degrees at most a common integer \(L\le C_{b,p}n,\ L\ge n\), with
\[
 \begin{gathered}
  \chi_\ell(\bar u_i)=\mathbf 1_{\{u_i\in C_\ell\}},\\
  |\chi_\ell(\bar s)|+n^{-1}|\chi_\ell'(\bar s)|
         \le C_{b,p}(1+n\,{\rm dist}(s,a_\ell))^{-p}.
 \end{gathered}                                                  \tag{AIB4}
\]
Here the derivative is the polynomial derivative. We require no lower bound on distances inside one cluster.

For a \(c_b/n\)-separated set \(x_i\) use
\(K_j(x)=(M^{-1}\sum_{r=0}^{M-1}(\bar x_j x)^r)^{p+3}\)
with integer \(p\) (round up if necessary), \(M=\lceil C_b' n\rceil\). The geometric sum and termwise derivative give
\[
 |K_j(x)|+M^{-1}|K_j'(x)|
       \le C_p(1+M\,{\rm dist}(x,x_j))^{-p-2}.
\]
For matrices use the maximum of column sums of absolute entries weighted by \((1+n\,{\rm dist}(x_i,x_j))^p\). This is a submultiplicative norm. The matrix \(K_j(x_i)\) differs from identity by norm less than \(1/2\) when \(C_b'\) is sufficiently large depending also on \(p\), by summing the separated off-diagonal bound (at most a bounded count per distance interval of length \(c_b/n\)). Its inverse has norm at most two. Combining the kernels with its columns gives exact cardinal polynomials with the decay of (AIB4) around the desired point, by the triangle inequality for distance.

For any \(u\in C_\ell\), color the points in all other clusters by their positions within a cluster, using at most \(2b\) colors. Each color together with \(u\) is separated. Multiply the cardinal polynomials for \(\bar u\) on the conjugate sets over these colors (include a singleton set if no other points). The resulting \(Q_u\) is one at \(\bar u\), zero at every other cluster, and has the required localized bound there and globally around \(u\). Now set
\(\chi_\ell=1-\prod_{u\in C_\ell}(1-Q_u)\).
The cardinal values follow, and expanding the finite products or differentiating gives the decay and degree assertions.

Set \(R(\bar s)=1-\sum_\ell \chi_\ell(\bar s)^2\), and let \(\sigma_\ell'\) be the sum of the \(\sigma_i\) in cluster \(\ell\). The following are measure inequalities on \(s\) and also for the root lifts:
\[
 \begin{split}
 |R|^2\sum_i\sigma_i &\le C m,\\
 \sum_\ell\left(\sum_{j\ne\ell}|\chi_j|^2\right)
                         \sigma_\ell' &\le C m . 
 \end{split}                                                      \tag{AIB5}
\]
The sums of absolute values of the masks and of their derivatives divided by \(n\) are bounded by (AIB4) and separation. At \(u_i\in C_\ell\) the remainder and all other masks vanish. Hence their squared sizes, including the sum of squares in the second line, are at most \(C\min(1,n^2{\rm dist}(s,u_i)^2)\). The atoms disappear. For \(T>n\), the product of this factor with the Poisson density is at most \(C n(1+n\,{\rm dist}(s,u_i))^{-2}\), also when the distance is much smaller than \(1/n\). Sum with weights \(\le B/n\) using the cell count. This proves (AIB5).

Finally put \(c_\ell=W(a_\ell)\ge1\). The bounds (AIB3)–(AIB4) imply
\[
 \sum_\ell c_\ell|\chi_\ell(\bar s)|^2\le C W(s),\qquad
        W(s)\sum_\ell|\chi_\ell(\bar s)|^2/c_\ell\le C .        \tag{AIB6}
\]
Thus the costs can be summed in either direction. Requiring only small, nonzero values of the other masks at an atom would not justify (AIB5).

## 4. Conditional background operator

Take \(v=I(z)\) for a disk inner function (including a unimodular constant) and allow all the mixing measures in (AIB1) to depend measurably on \(z\) with the same bounds. Let \(z\) be Haar. For an algebra row \(F\) with \(\delta\le|F|\le1\) on the closed bidisk the linear operator
\[
        T_0 h=H_z h+\iota_F P^w_{<0}(B_0 h)
               =H_w h-\iota_F P^w_{\ge0}(B_0 h)                \tag{AIB7}
\]
uses the fields of [A036, Lemma 3, (5)](../../output/pdf/bidisk-corona-2026-12-24/notes/036-fourier-subspaces.tex), denoting its bivector by \(B_0\). As verified in [R468 §2](2026-12-28-r468-exact-division-on-intervals-of-the-angular-recurrence.md), it takes product Hardy inputs to product Hardy columns with \(F T_0 h=h\). The output is bounded as a map on \(L^2(Wm)\) on each fiber for almost every \(z\), uniformly in all assignments, by the first line of (AIB2) and the bounded fields. Its first \(M\le A nD\) coefficients in \(w\) have the same bound into \(L^2(\mu)\) by the second line. These statements concern product Hardy inputs and the specified polynomial traces for the low part. They do not assign arbitrary singular traces to \(T_0 h\). The next step is to solve the remaining target by the cluster operators of [R051](2026-12-26-all-graph-widths.md) without losing the analytic \(w\)-powers.
