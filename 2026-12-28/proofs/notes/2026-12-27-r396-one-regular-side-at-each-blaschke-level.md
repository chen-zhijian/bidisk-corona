# R396. One regular side at each Blaschke level

27 December 2026. Endpoint. Working proof. For two unrelated finite Blaschke products, a bound on critical-point packing on **one side of each common level** suffices for degree-independent scalar graph division with target one. The choice of side can vary arbitrarily with the level. We use [R391 (UGD1)](2026-12-27-r391-uniform-graph-differences-with-one-critical-factor.md) for vector targets, and a separate gluing principle preserving a bound on the residual relative to pseudohyperbolic distance. No analytic selection of the regular side is assumed. Sections 6–7 relax the packing criterion and treat an example with both evaluation lengths vanishing on a common fiber. Section 8 retains the full angular decomposition for both example families and more generally under a one-sided packing condition on images.

## 1. Statement

Use \(A=A(\mathbb D^2)\), fixed \(m,\delta\), \(\delta\le|F|\le1\) on the closed bidisk for \(F\in A^{1\times m}\), Euclidean norms and uniform function norms. Let \(B(x),T(y)\) be nonconstant finite Blaschke products of arbitrary degrees. Write \(\rho\) for pseudohyperbolic distance. For either product \(P\) use the critical factor \(C_P\), evaluation row \(E_P\) and \(L_P=|E_P|^2\) of [R381 (NED1)–(NED2)](2026-12-27-r381-degree-free-division-for-the-inner-derivative.md), so \(0<L_P\le1\) on the closed disk and \(L_P=1\) on the circle. Put
\[
   D_P(a)=\sum_{b:P'(b)=0}(1-\rho(a,b)^2),\qquad
   R_P(v)=\max_{P(a)=v} D_P(a)\qquad(v\in\mathbb D),
\]
counting critical points with multiplicity.

**Claim.** Suppose, for a fixed \(D_0<\infty\), that
\[
                    \sup_{v\in\mathbb D}\min\{R_B(v),R_T(v)\}
                              \le D_0.                            \tag{ORS1}
\]
Then there exist \(G\in A^m,\ H\in A\) satisfying
\[
   \boxed{\begin{aligned}
                1-FG&=(B(x)-T(y))H,\\
      \|G\|_\infty+\sup_{x,y\in\mathbb D}
                     |1-\overline{B(x)}T(y)|\,|H(x,y)|
                       &\le K(m,\delta,D_0).
   \end{aligned}}                                                  \tag{ORS2}
\]
In particular \(|1-FG|\le K\rho(B(x),T(y))\) throughout the open bidisk. No degree-independent bound on \(\|H\|_\infty\) is claimed. The same estimates with bounded holomorphic \(G\) and holomorphic \(H\) on the open bidisk follow for open-bidisk parents by applying the result to radial dilations. For fixed \(B,T\) the weight in (ORS2) is bounded below on compact subsets, so normal limits pass both coefficients and the equation. The claim is independent of \(S_z\).

By [R385 (BMA12)](2026-12-27-r385-optimal-averaging-into-the-model-commutant.md), boundedness in (ORS1) is equivalent for families, up to a change of constants, to a common \(0<\lambda<1\) such that
\[
              \max\{L_B(x),L_T(y)\}\ge\lambda
                      \quad\text{whenever } B(x)=T(y).             \tag{ORS3}
\]
Indeed \(c e^{-D_P(a)/2}/(1+D_P(a))\le L_P(a)\le C/(1+D_P(a))\). At a fixed level failure of both one-sided bounds gives two witnesses at that same level. We prove (ORS2) from (ORS3). The critical points on both sides can include points lying over precisely the same level.

## 2. From an exact level to a full tube

The following implication is uniform in a finite Blaschke product \(P\) and \(v\in\mathbb D\).
\[
 L_P(a)\ge\lambda\ \text{at all } P(a)=v
 \quad\Longrightarrow\quad
    L_P(x)\ge\lambda/4\quad\text{if }\rho(P(x),v)<r_\lambda          \tag{ORS4}
\]
for some \(r_\lambda>0\). The hypothesis concerns the entire fiber. A single root with large evaluation length would not give this implication.

Let \(Q=\phi_v\circ P\), where \(\phi_v(z)=(z-v)/(1-\bar v z)\), and write its zeros \(a_i\) with multiplicities. For each \(a_i\) center the disk at \(a_i\) by an automorphism \(\alpha\) taking zero there. For \(\widetilde Q=Q\circ\alpha\), \(L_{\widetilde Q}(0)=L_P(a_i)\) by the transformation formula of R381 §1 and R385 §8. There are numbers \(0<r<1,\ \eta>0\) depending only on \(\lambda\) such that
\[
                        \sup_{|z|\le r}|\widetilde Q(z)|\ge\eta .
\]
Otherwise a sequence of such centered functions would tend locally uniformly to zero, and their hyperbolic derivatives \(h\) would do the same by Cauchy's estimate. On any fixed smaller disk, (NED2) gives
\[
              \Delta\log L_{\widetilde Q}
                    =4(1-h^2)/(1-|z|^2)^2.
\]
For large indices this is at least half the Laplacian of \(\log(1/(1-|z|^2))\). The circle mean inequality for the difference gives \(0\ge\log\lambda+\tfrac12\log(1/(1-R^2))\) at the chosen radius \(R<1\), which is impossible for \(R\) sufficiently close to one.

At a point \(z\) in that radius-\(r\) disk with \(|\widetilde Q(z)|\ge\eta\) the product formula gives
\[
  \sum_j (1-\rho(a_i,a_j)^2)\le c_r
       \sum_j (1-\rho(\alpha(z),a_j)^2)
       \le 2c_r\log(1/\eta).
\]
The comparison follows by centering at \(a_i\) and using the formula for \(1-\rho^2\). This holds at every zero, hence
\[
                       \sup_x\sum_j (1-\rho(x,a_j)^2)\le C_\lambda.
                                                                    \tag{ORS5}
\]
For details the measure \(\sum_j(1-|a_j|^2)\delta_{a_j}\) has a uniform Carleson bound. In a dyadic tent \(S_J\) take maximal dyadic \(I\subseteq J\) whose upper Whitney box of depths \([|I|/2,|I|]\) contains a zero. For such a zero \(a_i\), \((1-|a_i|^2)/|1-\bar a_i z|^2\ge c/|I|\) on \(S_I\). Thus the mass there is at most \(C_\lambda|I|\). Use half-open angular intervals, with any assignment for zero at the origin. These tents cover all the mass in \(S_J\), so sum over their disjoint bases. Pass to arbitrary arcs by comparable dyadic covers. Summing the kernel on doubled tents starting at depth \(1-|x|\) gives (ORS5).

If all \(\rho(x,a_j)\ge u>0\), then \(-\log |Q(x)|\le C_\lambda/(2u^2)\) by \(-\log t\le(1-t^2)/(2u^2)\) for \(t\ge u\). On the other hand \(\|E_P(x)-E_P(a_j)\|\le2\rho(x,a_j)\) by Schwarz–Pick on scalar projections. Take \(u=\sqrt\lambda/4\) and \(r_\lambda=\exp(-C_\lambda/(2u^2))\), increasing \(C_\lambda\) if necessary. This proves (ORS4).

Under (ORS3), if \(L_B(x)<\lambda/4\), every root of \(T(y)=B(x)\) has \(L_T(y)\ge\lambda\). Thus
\[
  L_B(x)<\lambda/4,\quad L_T(y)<\lambda/4
                \quad\Longrightarrow\quad \rho(B(x),T(y))\ge r_\lambda .
                                                                    \tag{ORS6}
\]
No regularity of the two sets of levels where the sides were chosen is needed.

## 3. A gluing lemma for graph equations

A disk partition here is a finite smooth nonnegative partition of unity on the closed disk, with overlap at most \(N\) and gradient sum \(\sigma\) satisfying, in ordinary area and normalized arc length,
\[
 (1-|s|)\sigma(s)\le K_0,\qquad
                   \int_{S_I}\sigma\,dA\le K_0|I|
\]
for all boundary arcs. Its derivatives are bounded for the individual instance, possibly with no uniform bound near the circle.

Use coordinates \(x,y\), with \(x\) the one to be glued. Allow \(y\) in a relatively open subset \(Y\) of the closed disk. Suppose on neighborhoods of the partition supports in \(x\), times \(Y\), we have continuous pairs \(G_i,H_i\), holomorphic in the interior, satisfying
\[
        1-FG_i=(B-T)H_i,\qquad
        |G_i|+|1-\bar B T|\,|H_i|\le M.                            \tag{ORS7}
\]
On these domains require also an individual finite bound on \(|H_i|\), which need not be uniform in the data or number of labels. Then there is a single such pair on \(\overline{\mathbb D}\times Y\) at cost \(C_{m,\delta,K_0}(1+M)\) in (ORS7). It retains an individual finite bound on the unweighted quotient. The statement is symmetric in the two axes, changing the sign of the quotient when interchanging them.

Write \(\theta_i\) for the partition functions. First take \(G_0=\sum\theta_i G_i,\ H_0=\sum\theta_i H_i\), with zero extension of the products. At \(x=a\) in the open disk write
\[
   u(a,y)=\sum_i\partial_{\bar a}\theta_i(a)G_i(a,y),\qquad
   w(a,y)=\sum_i\partial_{\bar a}\theta_i(a)H_i(a,y).
\]
These give the \(\bar\partial_x\) coefficients in the interior. Also
\[
      F(a,y)u(a,y)=-(B(a)-T(y))w(a,y),
 \qquad |u|+|1-\overline{B(a)}T(y)|\,|w|\le M\sigma(a).
\]
For each \(a\) take a disk algebra inverse \(V(a,y)\) of \(F(a,y)\) in \(y\) on the whole closed disk, uniformly bounded and Borel in \(a,y\). The disk theorem and radial correction first give such inverses at each fixed \(a\). Use a countable cover of small \(a\)-neighborhoods with frozen solutions divided by their pairings, selecting the first neighborhood.

Let \(\kappa_c(z)=(1-|c|^2)/(1-\bar c z)\), \(c=B(a)\). Set
\[
 \begin{split}
 \widetilde w(a,x,y)&=\kappa_c(B(x))w(a,y),\\
 \widetilde u(a,x,y)&=-(B(x)-T(y))V(a,y)\widetilde w(a,x,y)\\
 &\quad +(F(x,y)V(a,y))u(a,y)-V(a,y)(F(x,y)u(a,y)).
 \end{split}                                                       \tag{ORS8}
\]
Both data are holomorphic in the output variables in the interior, continuous up to the relative boundaries for fixed \(a\), and agree with \(w,u\) at \(x=a\). They satisfy \(F(x,y)\widetilde u=-(B(x)-T(y))\widetilde w\) identically. The uniform estimate uses
\[
    |1-\bar z t|\,|\kappa_c(z)|\le 4|1-\bar c t|
               \qquad(|z|,|t|\le1,\ |c|<1).                      \tag{ORS9}
\]
Indeed \(|1-\bar z t|\le |1-\bar c t|+|z-c|\), \(|\kappa_c|\le2\), and \(|z-c|\,|\kappa_c(z)|\le 1-|c|^2\). Also \(|z-t|\le|1-\bar z t|\). Thus \(|\widetilde u|+|1-\overline{B(x)}T(y)|\,|\widetilde w|\le C_{m,\delta} M\sigma(a)\). For a fixed instance \(|\widetilde w|\le C_{\rm inst}\sigma(a)\).

Subtract from \(G_0,H_0\) the respective integrals of \(\widetilde u,\widetilde w\) against the Jones kernel \(K_\sigma(x,a)dA(a)\) of [006 §9 (19)–(22)](../../output/pdf/bidisk-corona-2026-12-24/notes/006-bidisk-theorem-D.tex). The absolute kernel bound \(\int |K_\sigma(x,a)|\sigma(a)dA(a)\le c K_0\) gives the claimed estimates. By [R281 (LE4)](2026-12-27-r281-iterating-the-scalar-level-extension.md) the subtractions cancel the two derivatives. The identity for the data preserves the graph equation exactly. The integrals are continuous up to the specified boundary. Indeed \(\sigma\) is bounded for this instance, and (22) gives \(|K_\sigma(x,a)|\le C/|x-a|\) by the upper bound on the real exponent. For fixed \(a\) the kernel extends continuously in \(x\) up to the circle off its pole. In its defining exponent the integrand in the other area variable \(\xi\) has modulus at most \(2/|x-\xi|\) against a bounded density, so the continuity follows by cutting out a small disk about a boundary limit and using dominated convergence on the rest. The same small-disk argument applies to the final kernel integrals by the individual bounds and continuity of the data. This proves the lemma.

## 4. Local choices and proof of (ORS2)

First, on the full bidisk we have an \(m\)-by-\(\deg B\) matrix \(X_B\) and a row \(Y_B\), with algebra entries, such that
\[
    E_B=F X_B+(B-T)Y_B,\qquad
    \|X_B\|_{\rm HS}+|1-\bar B T|\,|Y_B|\le c_{m,\delta}.           \tag{ORS10}
\]
The norm on the matrix is Hilbert–Schmidt, pointwise. We also have (ORS10) with \(E_T\) in place of \(E_B\), \(X_T,Y_T\) in place of \(X_B,Y_B\), and the same sign of \(B-T\) by negating the other quotient if necessary.

To see this, use R391 with \(p=1/2\) and the row target \(E_B\), of Euclidean norm \(L_B^{1/2}\). In its §7 the initial pair is the same scalar local solution multiplied by the row, one copy for each target entry. Its derivatives in the gluing coordinate carry the same factor since that row is analytic. The bounds on data in (UGD15) therefore hold with Euclidean array norms by the tensor product inequality, with no summation loss in the number of entries. The absolute kernel integral preserves them. Dilation and approximation use a common radius and a common polynomial degree for the finite row, with the final correction by the individual inverse times the row error in Euclidean norm. This gives (UGD1) with a row-valued polynomial difference in the last variable. The difference has norm at most \(2c_{m,\delta}\rho(B,T)\) by applying scalar Schwarz–Pick after normalization on every unit projection. Dividing by \(B-T\) gives an algebra quotient by polynomial divisibility, and the estimate extends by continuity. This proves (ORS10). It is important that the output degree of that polynomial is unrestricted.

For each of the two Schur rows \(E_B,E_T\) take a disk partition of the type in §3 such that on a relatively open neighborhood of each support **either**
\[
       |E_P|<\sqrt\lambda/2
       \qquad\text{or}\qquad
       |E_P c_i|>\sqrt\lambda/8
                \quad\text{for a constant unit column } c_i .     \tag{ORS11}
\]
The overlap and gradient costs depend only on \(\lambda\). In fact by (20) of 006 there is a smooth locally finite partition of the open disk for the Hilbert ball map with oscillation below \(\sqrt\lambda/32\) on each support. To arrange finite partitions smooth through the boundary, use these functions multiplied by a radial cutoff zero through depth \(\tau\), one from depth \(2\tau\) onward. Only finitely many labels remain. Use a grid of mesh \(c\tau\) multiplied by the complementary cutoff with separate labels, taking \(\tau\) sufficiently small using uniform continuity of the individual row on the closed disk. This gives the same oscillation bound. Both the derivative introduced by the radial cutoff and the new grid gradients after summation are bounded by \(C/\tau\) in the strip of depth \(2\tau\), an admissible bound independent of \(\tau\). Use a smooth nonnegative grid partition by normalizing compactly supported translates. At a representative of a support take the first option if the norm is below \(\sqrt\lambda/4\), otherwise use the unit dual column of its value. The margins give (ORS11) on neighborhoods, which may be shrunk to have the same strict bounds on their closures.

On a product of the two neighborhoods choose a pair for (ORS7).

* If the second option in (ORS11) holds in \(x\), take \(G=X_B c_i/(E_B c_i)\), \(H=Y_B c_i/(E_B c_i)\).
* If it holds in \(y\), one can instead use the same formula from \(T\).
* If both labels use the small-norm option, take \(G=0,\ H=1/(B-T)\). By (ORS6) the weighted quotient is at most \(1/r_\lambda\). These neighborhoods have compact closure inside the open disks since the boundary lengths of both rows are one. Thus the unweighted quotient has a finite individual bound too.

All these choices are bounded as in (ORS7) at cost depending only on \(m,\delta,\lambda\). For each \(x\)-label use §3 in \(y\) on the whole \(y\)-disk with that \(x\)-neighborhood retained, using the sign change as indicated. The outputs again have (ORS7) on the \(x\)-neighborhoods times the whole closed \(y\)-disk. Apply §3 in \(x\). Only two uniform gluing constants occur. This gives (ORS2) and proves the claim.

## 5. Examples and a failure diagnostic

**Two growing powers.** For any fixed nonconstant finite Blaschke products \(U,V\) with \(U(0)\ne V(0)\), take
\[
                   B=U(x^n),\qquad T=V(y^k),\qquad n,k\ge1.
\]
Then (ORS2) holds with a common bound. In fact \(L_{U\circ P}=L_U(P)L_P\) by the formula in R381 §1, since the zero-free derivative factors multiply under composition. Also
\[
 L_{x^n}(x)=\frac1n\sum_{j=0}^{n-1}|x|^{2j}\ge |x|^{2n}.
\]
At a coincidence, at least one of \(|x|^n,|y|^k\) is bounded below by a positive constant depending only on \(\rho(U(0),V(0))\), by Schwarz–Pick and the triangle inequality. The two fixed outer products have strictly positive minimum lengths, giving (ORS3). The same proof allows varying outer products with common positive minimum lengths and a uniform positive separation of their values at zero. With \(n,k\to\infty\) neither side separately need have bounded critical-point packing, since each has a critical point of multiplicity at least \(n-1\) or \(k-1\) at zero. The example \(U(z)=z^2,\ V(z)=\phi_c(z)^2,\ 0<c<1\), even gives common critical value zero for every \(n,k\), with both critical factors vanishing at graph points. Dividing only by one of the scalar critical factors at each point would fail this test.

**Loss of (ORS2).** For any sequence of pairs whose required budgets in (ORS2) tend to infinity there must be exact graph points \((x_j,y_j)\) with both evaluation lengths tending to zero and both critical-point sums tending to infinity. This follows by taking the infimum in (ORS3) and applying (BMA12), allowing approximate minimizing points. A stronger sufficient obstruction under hypothetical failure uses common locally constant limits. Suppose for a sequence \(B_j,T_j\) and disk automorphisms \(\alpha_j,\beta_j,\gamma_j\) one has
\[
      \gamma_j\circ B_j\circ\alpha_j\longrightarrow0,\qquad
      \gamma_j\circ T_j\circ\beta_j\longrightarrow0
                 \quad\text{locally uniformly on the disk}.       \tag{ORS12}
\]
If (ORS2) holds with one budget for this sequence and all parents, the full theorem for the fixed class follows. Indeed take any algebra parent \(F\) and apply the estimate to \(F(\alpha_j^{-1}(x),\beta_j^{-1}(y))\). Compose the column back by \(\alpha_j,\beta_j\). Its error is bounded by \(K\) times the distance between the two functions in (ORS12), by invariance under the **common** \(\gamma_j\). This tends to zero on compact subsets. A normal limit is a bounded holomorphic inverse of \(F\) with norm at most \(K\). Radially dilate the column and divide by its scalar pairing, uniformly close to one for each individual parent, obtaining an algebra inverse at cost at most \(2K\). Conversely the resulting uniform algebra theorem gives the bounded holomorphic theorem by applying it to radial dilations of open-bidisk parents and taking normal limits.

For \(B_j=x^j,\ T_j=y^j\) one can even omit the metric error bound in this last argument. Literal divisibility kills every residual Taylor coefficient of total degree below \(j\), so any normal limit of uniformly bounded columns solves the equation. Thus the result for separated powers does not pass to arbitrary coincident powers.

The implication from (ORS3) to absence of (ORS12) also follows directly from §§1–2. At a centered map tending locally to zero, the argument with circle means forces the evaluation length at its center to vanish, and (ORS6) excludes simultaneous vanishing at centers with images approaching one another. The converse fails, as shown in §7.

## 6. Image windows with bounded packing

There is a broader result for a **family** of pairs \(B,T\). Suppose that for fixed \(0<\alpha<1,\ 0<r_0<1,\ D_1<\infty\) each pair has a finite set \(\Lambda\subset\mathbb D\), allowed to depend on the pair, satisfying
\[
 \begin{split}
   &\sup_{v\in\mathbb D}\sum_{\lambda\in\Lambda}
                    (1-\rho(v,\lambda)^2)\le D_1,\\
   &B(x)=T(y),\quad L_B(x),L_T(y)<\alpha
       \quad\Longrightarrow\quad
          \rho(B(x),\lambda)\le r_0\text{ for some }\lambda\in\Lambda .
 \end{split}                                                       \tag{ORS13}
\]
Thus only levels with a small evaluation on **both** sides must be covered. If the family has **no** sequence satisfying (ORS12), then (ORS2) holds uniformly on it. Constants now depend on the family through the bounds in (ORS13) and the quantitative nonconstancy in the next paragraph, in addition to \(m,\delta\). Under hypothetical failure of the full theorem, this gives a criterion in both directions for families satisfying (ORS13), by §5.

Write \(D(a,R)=\{z:\rho(z,a)<R\}\) and
\[
          o_P(a,R)=\sup_{z\in D(a,R)}\rho(P(z),P(a)).
\]
Absence of (ORS12) gives some \(0<R<1\), \(0<\epsilon<1\) such that
\[
     \rho(B(x),T(y))<\epsilon
             \quad\Longrightarrow\quad
          \max\{o_B(x,R),o_T(y,R)\}\ge\epsilon                    \tag{ORS14}
\]
for every pair in the family. Otherwise take \(R\uparrow1,\ \epsilon\downarrow0\), precompose to move zero to the witnessing centers and postcompose both maps by \(\phi_{B(x)}\). The triangle inequality gives (ORS12).

Decrease \(\epsilon\) to be below \(r_\alpha\) in (ORS4). Suppose
\[
               L_B(x),L_T(y)<\alpha/4,\qquad
                                \rho(B(x),T(y))<\epsilon .
\]
By the contrapositive of (ORS4) some \(y'\) with \(T(y')=B(x)\) has \(L_T(y')<\alpha\). Use (ORS13) at \(x,y'\) and the pseudohyperbolic triangle inequality. Both \(B(x),T(y)\) are within distance
\(r_1=(r_0+\epsilon)/(1+r_0\epsilon)<1\) of the same \(\lambda\). By (ORS14) at least one center belongs to the corresponding set
\[
   \mathcal X_P=\{a:L_P(a)\le\alpha/4,\quad
         \rho(P(a),\lambda)\le r_1\text{ for some }\lambda\in\Lambda,
                          \quad o_P(a,R)\ge\epsilon\}.             \tag{ORS15}
\]
These sets are compact in the open disk, since \(L_P=1\) on the circle and the oscillation over a fixed radius is continuous by recentering.

For each of \(P=B,T\) the dyadic Whitney boxes meeting \(\mathcal X_P\) have base lengths satisfying a common Carleson packing bound. Indeed put
\[
       U_P=\sum_{\lambda\in\Lambda}(|\phi_\lambda(P)|^2-1),\qquad
       \mu_P=\sum_{\lambda\in\Lambda}|(\phi_\lambda\circ P)'|^2 .
\]
Then \(-D_1\le U_P\le0,\ \Delta U_P=4\mu_P\), so \((1-|z|)\mu_P(z)dA(z)\) has Carleson norm at most \(cD_1\) by R381 §2. For each \(a\in\mathcal X_P\), choose its \(\lambda\) and put \(R'=(1+R)/2\). Then
\[
             \int_{D(a,R')}\mu_P\,dA\ge c(R,r_1,\epsilon)>0.
                                                                    \tag{ORS16}
\]
After recentering \(a\) at zero in the argument, the function \(\phi_\lambda\circ P\) has modulus at most \(r_1\) at zero, and its Euclidean oscillation from zero on the radius \(R\) disk is at least \((1-r_1)\epsilon\). This follows from invariance of \(\rho\) and \(|1-\bar u v|\ge1-|u|\). A segment gives a derivative of size bounded below in that disk, hence (ORS16) by submean on the derivative and conformal invariance of the area integral of its squared norm.

Use dyadic boxes \(Q_I\) at depths \([|I|/2,|I|]\) as in §2. Select one \(a_I\) per box meeting \(\mathcal X_P\). The disk \(D(a_I,R')\) stays at comparable depth and within angular distance \(C_{R'}|I|\) of the base, allowing the full circle for large boxes. This follows directly by applying the inverse automorphism on the radius \(R'\) disk. Hence these disks have bounded overlap, by the bounded number of comparable dyadic levels and the angular bound at each level. From (ORS16) and the Carleson estimate on enlarged tents we get
\[
          \sum_{\substack{I\subseteq J\\Q_I\cap\mathcal X_P\ne\varnothing}}
                            |I|\le C|J|                            \tag{ORS17}
\]
uniformly for every dyadic \(J\).

On each axis add a partition selecting small neighborhoods on these boxes. Cover each selected box with a bounded number of smooth bumps equal to one on a covering by smaller disks, supported on slightly larger disks of radius \(c_{m,\delta}|I|\) at comparable depth, and with derivatives \(O_{m,\delta}(1/|I|)\). The radius constant can be taken sufficiently small for a uniform local inverse of \(F\) on each support times the whole opposite disk, by a frozen disk inverse and division by the pairing as in R391 §2. The bumps have bounded overlap and admissible gradient sum by (ORS17), since a support meeting a test tent of length \(s\) must have \(|I|\le C s\) and meet a fixed enlargement of its base. There are only finitely many selected boxes in each instance by compactness. For the sum \(g\) of bumps add a complementary bump \(\psi(g)\), where \(\psi\) is one up to \(1/4\), vanishes from \(1/2\) upward and is smooth with values in \([0,1]\). Normalize by their combined sum, at least \(1/4\). The complementary support misses \(\mathcal X_P\), with its own neighborhood missing that set.

Multiply these partitions by the corresponding partitions of (ORS11) with \(\lambda\) there replaced by \(\alpha\). This preserves the required uniform bounds by the product rule. Use the same gluing argument as in §4. Where a new noncomplementary bump is present take the exact local inverse, with zero residual. Where either large evaluation alternative holds use (ORS10). On the remaining neighborhoods both lengths are below \(\alpha/4\) and both centers miss their sets (ORS15), so the preceding implication gives \(\rho(B,T)\ge\epsilon\). Take \(G=0\) there as before. The two uses of §3 prove the stated result.

## 7. A test beyond the exact evaluation criterion

Take \(0<c,d<1\), with arbitrary \(n,k\ge1\), and
\[
         B_n(x)=x\phi_c(x^n),\qquad T_k(y)=y\phi_d(y^k).
                                                                    \tag{ORS18}
\]
These pairs fail (ORS3) uniformly as \(n,k\to\infty\) already at \(x=y=0\). Nevertheless for **\(c\ne d\)** the full family satisfies (ORS2) at a cost depending only on \(m,\delta,c,d\). For \(c=d\) the uniform assertion (ORS2) over these powers is equivalent to the full inverse theorem for the fixed class.

Here are the checks. For \(P(z)=z\phi_c(z^n)\), on the circle
\[
                |P'|=1+n(1-c^2)/|1-c z^n|^2 .
\]
Hence the zero-free derivative factor \(O\) has modulus between \(c_1 n\) and \(c_2 n\) on the closed disk by the two maximum principles, with positive constants depending only on \(c\). This gives \(L_P(0)\le1/(c_1 n)\). Also \(1-|P|^2\ge1-|\phi_c(z^n)|^2\ge c_3(1-|z|^{2n})\), so
\[
                         L_P(z)\ge c_4 |z|^{2n}.                  \tag{ORS19}
\]
The same estimates hold with \(d,k\). Taking \(\alpha\) small, the low \(L_P\) range has \(|z|^n\le1/2\), hence its image stays in a fixed compact subdisk. Thus (ORS13) holds with the single center zero.

Suppose (ORS12) occurs. Write \(x_j=\alpha_j(0)\), \(y_j=\beta_j(0)\). By the circle mean argument of §2 and invariance of \(L\), both lengths at these centers tend to zero. Then (ORS19) gives \(|x_j|^{n_j},|y_j|^{k_j}\to0\), and the exponents tend to infinity since each fixed product has a positive minimum length. In fact \(\alpha_j^{n_j},\beta_j^{k_j}\to0\) locally uniformly. For example \(n_j(1-|x_j|)\to\infty\), since a subsequence with \(n_j(1-|x_j|)\) bounded would force \(|x_j|\to1\) and \(|x_j|^{n_j}\) bounded below. On a fixed compact subdisk \(1-|\alpha_j(z)|\ge c_R(1-|x_j|)\) by the automorphism formula. Pass to subsequences with both precomposing automorphisms converging locally to automorphisms or unimodular constants. The uncentered outputs \(B_{n_j}\circ\alpha_j,\ T_{k_j}\circ\beta_j\) therefore approach \(-c\lim\alpha_j,\ -d\lim\beta_j\) respectively, with values in a compact subdisk on compact sets. Their center values have distance tending to zero, and their oscillations from their respective centers tend to zero by (ORS12) and invariance of \(\rho\). Thus the two limits must be the same constant. This requires both precomposition limits to be unimodular constants and \(c=d\). For \(c\ne d\), §6 now applies.

If \(c=d\), take \(n_j=k_j=j\), both precompositions the same automorphism sending zero to \(1-1/\sqrt j\) with local limit one, and common postcomposition \(\phi_{-c}\). The two maps tend to zero locally after this normalization, giving (ORS12). Section 5 proves the necessity of the full theorem. Sufficiency is immediate with \(H=0\).

## 8. Preserving angular localization under a one-sided condition

Assume there is no sequence (ORS12). Strengthen (ORS13) by requiring the windows to cover **all** the low evaluation images of one of the two products, at a fixed threshold \(\alpha>0\). The side can be chosen per pair. For instance the condition on the first side reads
\[
       L_B(x)<\alpha\quad\Longrightarrow\quad
          \rho(B(x),\lambda)\le r_0
                      \ \text{for some }\lambda\in\Lambda .       \tag{ORS20}
\]
Retain the packing bound in (ORS13). Then we can replace (ORS2) by the stronger estimate
\[
 \boxed{\begin{aligned}
      1-FG&=D(x,y,B(x))-D(x,y,T(y)),\\
      \|G\|_\infty+\|D\|_\infty&\le K ,
 \end{aligned}}                                                    \tag{ORS21}
\]
where \(G\in A^m\) and \(D\in A(\mathbb D^3)\) is polynomial in its last variable. The constants have the dependencies of §6 with the new window bounds. This gives precisely the angular decomposition (UGD16) of R391 with scalar target **one**, by applying [R168 §1](2026-12-26-angular-sum-on-any-analytic-graph.md) in that last variable and substituting \(B,T\). Either side may supply the angular delays.

**A separating row.** There exists a finite Schur row \(A_0(v)\) holomorphic across the closed disk, depending only on the windows, such that
\[
 \rho(v,\lambda)\le r_0\ \text{for some }\lambda\in\Lambda
 \quad\Longrightarrow\quad
 |A_0(v)-A_0(w)|\ge c_{r_0,D_1}\rho(v,w)\quad(w\in\mathbb D).      \tag{ORS22}
\]
For the empty list the assertion is vacuous. Index the centers \(\lambda_j\) by nondecreasing \(u_j=1-|\lambda_j|^2\), breaking ties arbitrarily. Define
\[
    b_j(v)=\left(\frac{u_j}{1-\bar\lambda_j v}\right)^2
       \exp\left[-\sum_{i\le j}
                  u_i\frac{1+\bar\lambda_i v}{1-\bar\lambda_i v}\right].
\]
Write \(t_i= u_i(1-|\lambda_i|^2|v|^2)/|1-\bar\lambda_i v|^2\). Then
\[
   |b_j(v)|\le t_j\exp(-\sum_{i\le j}t_i)
      \le \exp(-\sum_{i<j}t_i)-\exp(-\sum_{i\le j}t_i).
\]
In particular \(\sum|b_j|\le1\). When \(\rho(v,\lambda_j)\le r_0\), one has \(1-|v|^2\asymp_{r_0}u_j\), \(|1-\bar\lambda_j v|\asymp_{r_0}u_j\). For all \(i\le j\) this gives \(t_i\le C_{r_0}(1-\rho(v,\lambda_i)^2)\) since \(u_i\le u_j\). Thus \(|b_j(v)|\ge c_{r_0,D_1}>0\). Take the concatenated row of pairs \((b_j,b_j\phi_{\lambda_j})/\sqrt2\). Subtract \(\phi_{\lambda_j}(w)\) times the first coordinate difference from the second. Up to the normalization this leaves
\(b_j(v)(\phi_{\lambda_j}(v)-\phi_{\lambda_j}(w))\), whose modulus is at least \(c_{r_0,D_1}(1-r_0)\rho(v,w)\). This proves (ORS22) with a change of constant.

**Local differences.** Use the two partitions constructed in §6, refining also by disk partitions on each axis for \(A_0(B),A_0(T)\) with oscillations below \(c_{r_0,D_1}\epsilon/8\) on neighborhoods of their supports, by §4. Use the constant from (ORS22) and \(\epsilon\) of §6. The exact inverse choices have \(D=0\). The large evaluation options of §4 already have a local bounded \(D\) by the proof of (ORS10), using the row-valued polynomial difference before taking the quotient and dividing by the specified scalar evaluation. On each remaining rectangle, both evaluation lengths are small, \(\rho(B,T)\ge\epsilon\), and at least one of the two images lies in the windows by (ORS20). Hence \(|A_0(B)-A_0(T)|\ge c_{r_0,D_1}\epsilon\) there. Take a constant unit column \(u\) norming this difference at one point of the rectangle. The oscillation bounds give a uniform lower bound throughout the rectangle for \(|(A_0(B)-A_0(T))u|\). Take
\[
                   G=0,\qquad
        D(x,y,v)=\frac{A_0(v)u}{(A_0(B(x))-A_0(T(y)))u}.
\]
This has the required bound and difference. All local functions are continuous up to the relative boundaries, and holomorphic inside, including in the auxiliary variable.

**Gluing differences.** In §3 replace \(H_i\) by \(D_i(x,y,v)\) with a uniform bound without a weight, using the identity in (ORS21). Write \(\mathcal D_x f=f(B(x))-f(T(y))\) for differences in \(v\), suppressing \(y\). At \(x=a\) the \(\partial_{\bar x}\) data \(u(a),d(a,v)\) now satisfy \(F(a)u(a)=-\mathcal D_a d(a,\cdot)\). Replace (ORS8) by
\[
 \begin{aligned}
  \widetilde d(a,x,v)&=(F(x)V(a))d(a,v),\\
  \widetilde u(a,x)&=-V(a)\mathcal D_x d(a,\cdot)
                 +(F(x)V(a))u(a)-V(a)(F(x)u(a)).
 \end{aligned}
\]
At \(x=a\) these match \(d,u\), their norms are bounded by \(C_{m,\delta}M\sigma(a)\), and \(F(x)\widetilde u=-\mathcal D_x\widetilde d\). Thus the same subtraction and boundary argument works, with the additional variable merely a parameter for the kernel. Glue in \(y\) and then \(x\), changing the order of the difference and negating \(D\) together as needed. The resulting \(D\) belongs to the tridisk algebra. Approximate it uniformly by a polynomial, using an individual algebra inverse of \(F\) to correct the remaining error times that inverse at cost at most one, as in R391 §7. This proves (ORS21).

The separated compositions in §5 meet (ORS20). Indeed when \(L_{U(x^n)}<\alpha\) and \(\inf L_U\ge l>0\), then \(|x|^n<\sqrt{\alpha/l}\), so by Schwarz–Pick the image is in the window about \(U(0)\) of that radius for \(\alpha<l\). Section 5 excludes (ORS12) for the stated separated families. The family in (ORS18) for \(c\ne d\) also meets (ORS20) by (ORS19). Thus both examples retain the angular differences.

**Unresolved direction.** The covering requirement in (ORS13) remains a restriction in §6. At a near coincidence in a moving window the derivative estimate in (ORS16) is uniform only after postcomposition at that window. The sum over windows is controlled here by the bounded potential \(U_P\). Without (ORS13) this step can lose an unbounded number of image scales. A next test is to see if absence of (ORS12) alone permits local graph inverses when the small-length images of both maps extend over arbitrarily many such scales. This would still leave the families satisfying (ORS12), which include a test of the full theorem.
