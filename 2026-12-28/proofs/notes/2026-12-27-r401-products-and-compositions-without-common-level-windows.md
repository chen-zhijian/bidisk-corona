# R401. Products and compositions without common-level windows

27 December 2026. Endpoint. Working proof. We remove the common-level window assumption in [R396](2026-12-27-r396-one-regular-side-at-each-blaschke-level.md) for a class of Blaschke products on **just one side**. In particular, the class includes
\[
       B(x)=\prod_{i=1}^r U_i\!\left(V_i(x)^{n_i}\right),
                \qquad n_i\ge1,                                   \tag{RGP1}
\]
with fixed \(r\), arbitrary powers and independently moving finite Blaschke products \(U_i,V_i\) whose critical points have uniformly bounded packing with multiplicity. Each factor can more generally be a composition of a bounded number of arbitrary powers and such products, in any order. The opposite side \(t(y)\) can be any disk algebra contraction. Under the nonconstancy condition below the scalar target one admits the full angular difference estimate. Section 7 gives an example where the low evaluation levels in common fill out the whole image disk in the limit.

## 1. The graph theorem and its converse under failure

Use \(A=A(\mathbb D^2)\), \(m\) fixed, \(0<\delta<1\), Euclidean norms and arbitrary \(F\in A^{1\times m}\) with \(\delta\le |F|\le1\) on the closed bidisk. All Blaschke products called maps here are finite and nonconstant. Write \(\rho\) for pseudohyperbolic distance and \(D(v,R)\) for its open disks.

Consider any family of pairs \(B,t\) as above. Assume there is **no sequence** from the family and disk automorphisms \(\alpha_j,\beta_j,\gamma_j\) such that
\[
    \gamma_j B_j\alpha_j\longrightarrow0,\qquad
    \gamma_j t_j\beta_j\longrightarrow0
                    \quad\text{locally uniformly in the disk}.   \tag{RGP2}
\]
Juxtaposition in (RGP2) denotes composition. The same \(\gamma_j\) acts on both image disks. Equivalently, there are \(0<\epsilon,R<1\) for which
\[
  \rho(B(x),t(y))<\epsilon
    \quad\Longrightarrow\quad
       \max(o_B(x,R),o_t(y,R))\ge\epsilon ,
  \quad o_P(a,R)=\sup_{z\in D(a,R)}\rho(P(z),P(a)).                \tag{RGP3}
\]
Only open input disks are used here. For \(t\) a unimodular constant the premise never holds, taking its distance to interior values to be one. For the equivalence, if (RGP3) fails take \(R\uparrow1,\epsilon\downarrow0\), center the arguments at the witnesses and postcompose by the disk automorphism taking \(B(x)\) to zero. Conversely take the two input centers in (RGP2) and use invariance of \(\rho\).

**Claim.** There exist \(G\in A^m\) and \(D\in A(\mathbb D^3)\), the latter polynomial in its last variable, with
\[
 \boxed{\begin{aligned}
    1-FG &= D(x,y,B(x))-D(x,y,t(y)),\\
    \|G\|_\infty+\|D\|_\infty &\le K .
 \end{aligned}}                                                    \tag{RGP4}
\]
The same result holds for all first maps satisfying the condition of §2. The budget depends only on \(m,\delta,R,\epsilon\) and the uniform constants of that condition. For (RGP1) those additional constants depend only on \(r\), the number of composition steps and the packing bounds. There is no bound required on the degrees of \(B,t,D\). In particular \(1-FG\in(B-t)A\), and [R391 (UGD16)](2026-12-27-r391-uniform-graph-differences-with-one-critical-factor.md) applies verbatim to this residual with target one, by the polynomial identity of [R168 §1](2026-12-26-angular-sum-on-any-analytic-graph.md). There is no hypothesis on \(S_z\).

For any family admitting (RGP2), a common bound in (RGP4) for all parents implies the full uniform inverse theorem for this fixed \(m,\delta\). Indeed \(|1-FG|\le2K\rho(B,t)\) by Schwarz–Pick, and R396 §5 applies also to the present \(t\). More explicitly apply the estimate to \(F(\alpha_j^{-1}(x),\beta_j^{-1}(y))\), compose back and take a normal limit. The error tends locally to zero. Dilating the limit column and dividing by its pairing with the fixed continuous parent gives an algebra inverse at cost \(2K\). Applying this uniform result to dilated open-bidisk parents and taking normal limits gives the bounded holomorphic conclusion. The converse implication from the full theorem to (RGP4) always holds with \(D=0\). Thus under hypothetical failure, (RGP3) is necessary and sufficient on the class in this note.

## 2. A condition allowing replacement of a map on part of the disk

Use [R381 (NED1)–(NED2)](2026-12-27-r381-degree-free-division-for-the-inner-derivative.md) for a map \(P\),
\[
   P'=C_P O_P,\qquad
   L_P(z)=\frac{1-|P(z)|^2}{(1-|z|^2)|O_P(z)|}=|E_P(z)|^2.
\]
Here \(C_P\) is the inner derivative factor, \(O_P\) is zero-free on the closed disk, and \(E_P\) is the normalized model evaluation row. Thus \(0<L_P\le1\), continuously equal to one on the circle, and \(|E_P(z)-E_P(w)|\le2\rho(z,w)\) by Schwarz–Pick on unit projections. By [R385 (BMA12)](2026-12-27-r385-optimal-averaging-into-the-model-commutant.md), a uniform positive minimum for \(L_P\) is equivalent to boundedness of
\(\sup_z\sum_{P'(b)=0}(1-\rho(z,b)^2)\) with multiplicities.

We ask for the following property of a family of maps \(P\). There must be \(l>0\), **fixed before the accuracy is chosen**. For every \(0<\eta<1/4\) there must be \(b>0,\ 0<r_0<1,\ D_0<\infty\) such that each \(P\) admits a finite disk-algebra Schur row \(U\), of arbitrary length, and a finite list \(\Lambda\subset\mathbb D\) with
\[
         \sup_v\sum_{\lambda\in\Lambda}(1-\rho(v,\lambda)^2)
                         \le D_0.                                \tag{RGP5}
\]
For every \(a\in\overline{\mathbb D}\) let \(W_a=\{z\in\overline{\mathbb D}:|U(z)-U(a)|<b\}\). On each \(W_a\) one of the following alternatives must hold throughout its intersection with the open disk.

1. There is a single map \(Q\) for this set with
   \[
               L_Q(z)\ge l,\qquad \rho(Q(z),P(z))\le\eta .        \tag{RGP6}
   \]
2. All \(P(z)\) lie in \(\bigcup_{\lambda\in\Lambda}\overline{D(\lambda,r_0)}\).

The same row and list are used at all centers \(a\) for one map and accuracy. A set in the second alternative necessarily misses the circle, by continuity and the finite list. A common positive factor in the range bound on a row can always be absorbed by normalization and a change of \(b\).

We will use two more restrictive versions of the second alternative. In the **disk version** there are at most \(J\) centers, and for each such \(W_a\) one of their disks covers all its image. In the **band version** there are \(J\) numbers \(0<s_j\le1\), and for each such \(W_a\) one index \(j\) works throughout in
\[
                       s_j\le1-|P(z)|\le A_0s_j.                 \tag{RGP7}
\]
The count \(J\) and \(A_0\ge1\) may depend on accuracy but are uniform over the family. The disk version implies the band version since depths within a fixed disk of radius \(r_0\) are comparable, with constants depending only on \(r_0\).

Each band admits a cover as in (RGP5) at cost depending only on \(A_0\). Indeed take \(M=\lceil 1/s_j\rceil\) equally spaced points on the circle of radius \(1-s_j\) (just zero when \(s_j=1\)). The nearest angular point has \(1-\rho^2\) bounded below by a positive constant depending only on \(A_0\), by the distance formula. For \(v\) of depth \(u\), the summands of (RGP5) are at most \(C u s_j/((u+s_j)^2+\theta^2)\), with \(\theta\) circular angular distance in radians. This follows by expanding the denominator if both moduli exceed \(1/2\), and by a constant bound on its reciprocal otherwise. Sum the nearest term and compare the rest with \(C u\int_0^\pi ((u+s_j)^2+\theta^2)^{-1}d\theta\). Thus (RGP5) holds uniformly, also for the union over boundedly many bands.

## 3. Proof of the graph estimate from §2

First recall the row form of R391 (UGD1) used in R396 §4. For **any** map \(Q\) one has
\[
        E_Q=F X+Y(x,y,Q(x))-Y(x,y,t(y)),\qquad
        \|X\|_{\rm HS}+\|Y\|_\infty\le C_{m,\delta}.              \tag{RGP8}
\]
The first norm is the supremum of the pointwise Hilbert–Schmidt norm, and \(Y\) is row-valued, polynomial in the last variable. Use \(p=1/2\) and the common local scalar choices of R391 multiplied by the target row, as in the proof of R396 (ORS10). The proof of R391 allows all the present \(t\), including unimodular constants.

Suppose \(W_a\) has (RGP6). Each component of \(W_a\cap\mathbb D\) is simply connected by the maximum principle for \(U-U(a)\) on Jordan interiors. Thus on the whole open part of \(W_a\) there is a holomorphic column \(e\) such that \(E_Q e=1,\ |e|\le C_l\), by conformal change of variable and the dimension-independent Euclidean disk corona theorem used in [A021](../../output/pdf/bidisk-corona-2026-12-24/notes/021-matrix-inverses-on-branched-covers.tex) and R385. On any relatively open set of the closed disk with closure in \(W_a\), we can use \(e(r x)/(E_Q(x)e(r x))\) instead, with \(r<1\) sufficiently near one for this instance. The arguments then stay in the domain by compactness, and the denominator differs from one by at most \(C_l\sup_x|E_Q(x)-E_Q(r x)|<1/2\). This column is continuous up to the stated boundaries, norm at most \(2C_l\), and retains the exact pairing. Multiplying (RGP8) by it gives a local pair \(G_0,D_0'\) for target one with \(Q\) in place of \(B\), bounded by \(M=2 C_l C_{m,\delta}\). In particular there is no need to refine the partition separately for every \(E_Q\), which could lose the uniform gradient bound.

Choose \(\eta\) in §2 so small that \(2M\eta<1/2\). On a set satisfying (RGP6) for \(P=B\), put
\[
     e_0=D_0'(x,y,Q(x))-D_0'(x,y,B(x)).
\]
Its modulus is at most \(2M\eta\), by Schwarz–Pick first in the open disks and then by continuity. Dividing **both** \(G_0,D_0'\) by \(1-e_0\) gives the desired local identity (RGP4). This is why \(l\) is chosen before \(\eta\).

Use the finite disk partitions of R396 §§3–4, first for \(U\) at oscillation below \(b/2\). Each support has a relatively open neighborhood with closure in some \(W_a\), using any representative \(a\) in the support. There are finitely many such neighborhoods. Each first-alternative label therefore has its local identity as just proved.

For second-alternative labels use the following argument from R396 §§6,8. Set \(r_1=(r_0+\epsilon)/(1+r_0\epsilon)\). For \(P=B,t\) take
\[
    \mathcal X_P=\{z:\rho(P(z),\lambda)\le r_1
                  \text{ for some }\lambda\in\Lambda,\
                       o_P(z,R)\ge\epsilon\}.                     \tag{RGP9}
\]
For a unimodular constant \(t\) take \(\mathcal X_t=\varnothing\). These sets are compact in the open disk. Even for a non-inner \(t\), on approach to the circle with image in these finitely many closed disks, uniform continuity and the shrinking Euclidean diameters of \(D(z,R)\) force the oscillation to tend to zero. The sets are relatively closed by recentering the oscillation on a fixed closed disk and using continuity.

The dyadic Whitney boxes meeting \(\mathcal X_P\) have a uniform Carleson packing bound, by R396 (ORS16)–(ORS17). In detail the potential \(\sum_\lambda(|\phi_\lambda(P)|^2-1)\), \(\phi_\lambda(v)=(v-\lambda)/(1-\bar\lambda v)\), lies between \(-D_0\) and zero. Its Laplacian times the depth is Carleson by R381 §2. On a fixed-radius enlargement of a disk in the oscillation test, the integral of the Laplacian is bounded below, since \(\phi_\lambda(P)\) oscillates by at least \((1-r_1)\epsilon\) in Euclidean norm from the center for the indicated \(\lambda\). Apply the derivative submean bound in centered coordinates. Disks for one such point per Whitney box have bounded overlap at comparable depths. This proves the packing. Use the bump partitions in R396 §6 on both axes. A noncomplementary bump gives an exact bounded inverse on its support neighborhood times the whole opposite disk by freezing that coordinate. The complementary neighborhoods miss (RGP9).

On remaining rectangles with a second-alternative \(x\)-label and both complementary neighborhoods, \(\rho(B,t)\ge\epsilon\) by (RGP3) and the triangle inequality. Use the Schur row \(A_0\) of R396 (ORS22) for \(\Lambda,r_0\), so \(|A_0(B)-A_0(t)|\ge c\epsilon\) there. This estimate extends to a unimodular value by continuity in the other argument. Refine both partitions globally for the two rows \(A_0(B),A_0(t)\) at oscillation \(c\epsilon/8\). A single constant unit column \(u\) norming the difference at one interior point then works throughout each rectangle, with lower bound \(c\epsilon/2\). Take \(G=0\) and
\[
        D(x,y,v)=\frac{A_0(v)u}{(A_0(B(x))-A_0(t(y)))u}.
\]
This proves the local identities with uniform norm and continuity to the relative boundaries. Intersecting finitely many partitions with uniform costs preserves the gradient estimate by the product rule when the number of partition **systems** is bounded. Apply the difference gluing of R396 §8 in \(y\) and then \(x\), and its last polynomial approximation and correction. Those arguments use only that \(t\) is a disk algebra contraction. This proves (RGP4).

## 4. A sharp evaluation bound for products

For maps \(P_i,\ i=1,\ldots,r\), we have
\[
                  L_{\prod_i P_i}(a)
                         \ge \frac1r\prod_i L_{P_i}(a)
                      \qquad(a\in\mathbb D).                     \tag{RGP10}
\]
The factor \(1/r\) is attained for \(P_i(z)=z\) at zero. By precomposition invariance it suffices to prove the bound there. We give the details since the geometric mean of a sum need not in general be bounded by the sum of geometric means.

Write \(P=\prod_i P_i,\ v_i=P_i(0),\ q_i=\phi_{v_i}\circ P_i\). On the circle \(|q_i'|\ge1\) by the boundary derivative formula of R381 §1 and the zero at zero. Hence on that circle
\[
      |P'|=\sum_i|P_i'|
       =\sum_i |q_i'| X_i\le \Big(\prod_i |q_i'|\Big)\sum_i X_i,
         \qquad X_i=\frac{1-|v_i|^2}{|1+\bar v_i q_i|^2}.
\]
We claim \(\int\log(\sum_i X_i)\le\log r+\log(1-\prod_i|v_i|^2)\) with normalized Haar measure. Put \(x_i=\bar v_i q_i\) and
\[
     S=\frac1r\sum_i\frac{1-x_i}{1+x_i},\qquad
     H=\frac{1-S}{1+S}
       =\frac{\sum_i x_i\prod_{k\ne i}(1+x_k)}
              {\sum_i\prod_{k\ne i}(1+x_k)} .
\]
Then \(H(0)=0,\ |H|<1\) on the closed disk since \(\Re S>0\), and \(\Re S=(\sum_i X_i)/r\) on the circle. The denominator of the displayed fraction is zero-free there and throughout the disk, with value \(r\) at zero. Its log modulus therefore has mean \(\log r\). The numerator \(N\) has on the circle the same modulus as the analytic function
\[
          \Big(\prod_i q_i\Big)\bar N
              =\sum_i v_i \prod_{k\ne i}(q_k+v_k),
\]
where the equality uses unimodularity there. The function on the right has value \(r\prod_i v_i\) at zero. By Jensen, \(\int\log|H|\ge\log|\prod_i v_i|\) when the product is nonzero. In all cases \(\int|H|^2\ge\prod_i|v_i|^2\). Now
\[
       \int\log \Re S
          =\int\log(1-|H|^2)\le\log(1-\int |H|^2)
          \le\log(1-\prod_i |v_i|^2),
\]
using \(\Re S=(1-|H|^2)/|1+H|^2\) and \(H(0)=0\). This proves the claim.

Finally \(\int\log|q_i'|=\log(1/L_{P_i}(0))\) by the zero at zero, invariance and the mean property for the zero-free derivative factor. Also \(\int\log|P'|=\log((1-\prod_i|v_i|^2)/L_P(0))\). Integrating the log of the derivative inequality proves (RGP10). In particular \(L_P\ge1/d\) for degree \(d\), using the linear factors. Multiplying a map by a phase preserves \(L\). We will also use
\[
     L_{P\circ Q}(z)=L_P(Q(z))L_Q(z),\qquad
     L_{z^n}(z)= n^{-1}\sum_{j=0}^{n-1}|z|^{2j}\ge |z|^{2n}.    \tag{RGP11}
\]
For the first formula multiply the inner and zero-free factors separately in the derivative chain rule. Both products are again of the indicated type.

## 5. Composition and powers

Combining a bounded number of Schur rows into one always means taking their direct sum divided by the square root of their number. By decreasing \(b\) a common neighborhood then lies inside all the required individual neighborhoods, regardless of dimensions. Every family with \(\inf L_P\ge l>0\) has the disk version of §2 by taking \(Q=P\) everywhere. Arbitrary powers \(P=z^n\) also have the disk version. Include \(P\) in the row and test \(|P(a)|\) at \(1/2\). With \(b<1/4\) the small case has image in the radius-\(3/4\) disk about zero, and the other case has \(L_P\ge 1/16\) by (RGP11).

**Composition on the right by a disk-version family.** If \(P\) has any of the three versions in §2 and \(S\) the disk version, then \(P\circ S\) has the version of \(P\). In particular the disk version is closed under composition. Write \(l_P,l_S\le1\) for the two initial lower bounds. Choose input accuracy
\(\eta'<\min(\eta/3,\sqrt{l_P}/4)\), and combine the row for \(S\) with the row for \(P\) evaluated at \(S\). If \(S\) has a disk alternative, its image lies in a fixed-radius disk about a listed center \(c\), so \(P(S)\) lies in the corresponding disk about \(P(c)\) by Schwarz–Pick. These boundedly many disks may also be included in the other two versions, by depth comparability and (RGP5). If the outer alternative holds at the center \(S(a)\) in the form of disks, bands or packed windows, the same holds for \(P(S)\) on the combined neighborhood.

In the remaining case let \(Q,H\) be the maps of (RGP6) for \(P,S\), respectively. Then \(Q\circ H\) approximates \(P\circ S\) to within \(2\eta'\) in \(\rho\) by the triangle inequality and Schwarz–Pick. On this neighborhood, \(|E_Q(H)-E_Q(S)|\le2\eta'\) and \(|E_Q(S)|\ge\sqrt{l_P}\). Hence \(L_{Q\circ H}\ge l_P l_S/4\) by (RGP11), independently of \(\eta\). This proves the assertion.

**Powers after a band-version family.** If \(S\) has the band version, then so does \(P=S^n\), \(n\ge1\) arbitrary. Use the row for \(S\) at accuracy \(\eta'<\min(\eta,1/16)\) together with \(P\) itself, with allowed variation of \(P\) less than \(1/4\). Where the band alternative holds for \(S\), use
\[
      (1-e^{-1})\min\{1,n(1-|S|)\}
                 \le 1-|S|^n\le\min\{1,n(1-|S|)\}.
\]
This gives bands for \(P\) with uniformly bounded ratio. Otherwise (RGP6) holds for \(S\) with some \(H\). When \(|P(a)|<1/2\) the output has depth at least \(1/4\), another single band. In the other case \(|P|\ge1/4\) and \(\rho(P,H^n)\le\eta'\) by Schwarz–Pick, so \(|H^n|\ge1/8\). Thus \(L_{H^n}\ge l_S/64\) by (RGP11).

**Bounded-degree postcomposition.** At the last step one can postcompose a family satisfying the general condition of §2 by any map \(H\) of degree at most \(d_0\). The first alternative passes to \(H\circ Q\) using (RGP11) and \(\inf L_H\ge c_{d_0}>0\) by (BMA12). The image of a list in (RGP5) still has packing at most \(d_0 D_0\). Indeed
\[
        1-\rho(H(\lambda),v)^2
          \le \sum_{H(b)=v}(1-\rho(\lambda,b)^2)
\]
by the product formula for \(\phi_v\circ H\), with multiplicities. Use Schwarz–Pick on the individual windows. This assertion includes moving disk automorphisms.

## 6. Products preserve the band version

Suppose \(P_i\), \(1\le i\le r\), satisfy the band version with lower bounds \(l_i\le1\). Write \(P=\prod_i P_i\). We will use
\[
                  l=r^{-1}\prod_i l_i>0                          \tag{RGP12}
\]
for the output, before choosing \(\eta\). Choose accuracy \(\eta'=\eta/(100r)\) for each input. Use their neighborhood rows simultaneously. Denote the resulting lists of band depths collectively by \(\mathcal S\), using a common upper ratio \(A_0\) for all of them. There are uniformly boundedly many numbers in \(\mathcal S\).

Make two further **global** additions to the row.

* For the union of these bands use the finite window cover in §2 and the Schur row \(A_0'\) of R396 (ORS22). Include \(A_0'(P_i)\) for every \(i\), with variation sufficiently small to ensure
  \[
            \rho(P_i(z),P_i(a))\le\eta'                           \tag{RGP13}
  \]
  on the combined neighborhood whenever \(P_i(a)\) is in one of the bands. The variation required is uniform by the packing bound. The centers of band labels are in the open disk.
* Set \(K_0=100r A_0/\eta\). For each \(s\in\mathcal S\) with \(K_0s<1/4\) include \(P^{M_s}\), \(M_s=\lceil1/(K_0s)\rceil\), with variation at most \(1/32\). On every resulting neighborhood either
  \[
       1-|P|\ge K_0s\quad\text{throughout},\qquad\text{or}\qquad
       1-|P|\le4K_0s\quad\text{throughout}.                      \tag{RGP14}
  \]
  Indeed split according as \(|P(a)|^{M_s}\le1/8\) or \(>1/8\). In the first case \(1-|P|<K_0s\) anywhere would give \(|P|^{M_s}\ge(1-K_0s)^{1+1/(K_0s)}>5/32\), using \(\log(1-u)\ge-u/(1-u)\) for \(0<u<1/4\). In the second case \(|P|^{M_s}>3/32\) everywhere gives \(1-|P|\le\log(32/3)/M_s\). For \(K_0s\ge1/4\) simply use the second option of (RGP14).

On a combined neighborhood, let \(I\) consist of the indices with (RGP6), with maps \(Q_i\). Let \(J\) consist of the others with bands \(s_i\in\mathcal S\). If \(J=\varnothing\), take \(Q=\prod_i Q_i\). It has (RGP12) by (RGP10). Its distance from \(P\) is at most \(r\eta'\) by changing one factor at a time, since multiplication by a disk scalar is contractive for \(\rho\).

Otherwise put \(s=\max_{i\in J}s_i\). Since \(1-|P|\ge s\), the second option of (RGP14) gives the band version of the output with band \(s\) and ratio \(4K_0\). In the first option put
\[
               c=\prod_{i\in J}P_i(a),\qquad H=\prod_{i\in I}Q_i .
\]
Now \(1-|c|\le r A_0s\le (rA_0/K_0)(1-|P|)\), so \(c\ne0\), and \(I\ne\varnothing\) since otherwise \(1-|P|\le r A_0s\) everywhere. By (RGP13) and the factorwise estimate, \(\rho(P,cH)\le r\eta'\). Hence \(1-|cH|\ge (1-|P|)/2\), by the distance formula or the triangle inequality in the hyperbolic metric. With \(\tau=c/|c|\),
\[
    \rho(cH,\tau H)=\frac{(1-|c|)|H|}{1-|c||H|^2}
       \le \frac{1-|c|}{1-|cH|}\le 2r A_0/K_0 .
\]
Thus \(Q=\tau H\) approximates \(P\) within \(\eta\) and satisfies the lower bound (RGP12) by (RGP10). The phases and maps may vary across neighborhoods. The depth list and the enlargement of the row were chosen before the neighborhood, so there is no count loss from these choices. This proves the product assertion and completes the proof for (RGP1) and the stated compositions. It also permits any fixed number of further uses of the product and power operations of §§5–6 on band-version families.

## 7. A family missing the common-level hypothesis

Let \(N\ge4\) tend to infinity. Take
\[
    B_N(x)=x\,\phi_{1-1/N}(x^{N^2}),\qquad
    t_N(y)=y\,\phi_{1-2/N}(y^{N^2}).                             \tag{RGP15}
\]
These pairs satisfy (RGP3). In particular (RGP4) holds uniformly by (RGP1). Yet **no** fixed threshold and fixed window bounds in R396 (ORS13) apply.

For a proof of (RGP3), consider either map \(P_N(z)=z\phi_c(z^n)\), with \(c=1-\kappa/N,\ \kappa=1,2,\ n=N^2\). If its normalized maps tend locally to zero as in (RGP2), the evaluation lengths at the corresponding input centers \(a\) tend to zero by R396 §2. To recall the argument, \(L\) is invariant at the corresponding centers under the two automorphisms, and the normalized hyperbolic derivatives tend to zero on compact sets. From \(\Delta\log L=4(1-h^2)/(1-|z|^2)^2\) with \(h\) the hyperbolic derivative, the circle mean bound \(\log L\le0\) forces \(\log L(0)\to-\infty\) by first taking a radius close to one. In particular a bounded subsequence of \(N\)'s cannot occur. By (RGP10)–(RGP11), \(L_{P_N}(a)\ge |a|^{2n}/2\). Thus \(|a|^n\to0\), implying \(n(1-|a|)\to\infty\). Indeed boundedness of the latter would force \(|a|\to1\) and a positive lower bound for \(|a|^n\).

On any disk \(D(a,R')\) of fixed radius \(R'<1\), \(|z|^n\to0\) uniformly by depth comparability. The map \(P_N(z)\) is within pseudohyperbolic distance \(|z|^n\) of \(-cz\), by contraction under multiplication by \(z\) and automorphism invariance. Thus the same centered maps for \(-cz\) tend locally to zero. Its hyperbolic derivative at \(a\) must tend to zero,
\[
                   \frac{c(1-|a|^2)}{1-c^2|a|^2}\longrightarrow0.
\]
Consequently \(1-|a|=o(1-c)\) and \(1-|P_N(a)|\sim1-c=\kappa/N\). The latter follows since pseudohyperbolic proximity tending to zero implies the ratio of depths tends to one. The two center outputs in (RGP2) would have distance tending to zero while their depths have ratio tending to \(1/2\), impossible.

On the other hand \(P_N\to-z\) locally uniformly. On the circle
\[
              |P_N'|=1+n(1-c^2)/|1-cz^n|^2\ge c_0N
\]
for a fixed \(c_0>0\), so also \(|O_{P_N}|\ge c_0N\) everywhere by the minimum principle. Hence \(L_{P_N}\to0\) uniformly on compact subsets. For every fixed \(0<R'<1\) and all large \(N\), every level \(|v|\le R'\) has preimages under both maps in \(|z|\le(1+R')/2\), by Rouché's theorem. Thus the common low evaluation levels contain the whole radius-\(R'\) disk for large \(N\), for any prescribed positive threshold. A cover with (RGP5) and fixed \(r_0<1\) cannot do this uniformly. Indeed each window has integral of \(dA/(1-|v|^2)\) at most \(C_{r_0}(1-|\lambda|^2)\) by depth and diameter comparability. The total is bounded by (RGP5) at zero, while the integral over \(|v|\le R'\) tends to infinity as \(R'\uparrow1\). This proves the asserted failure of the previous hypothesis.

## 8. A limitation of one-sided replacement and common image tests

We construct pairs of finite products satisfying (RGP3) but **neither** side satisfies §2 uniformly. Even a common finite Schur row of the image variable cannot separate the two lists of almost constant values uniformly, allowing exceptions in any uniformly packed windows. The angular graph equation (RGP4) on these particular pairs still has uniform solutions, by separate choices on the input neighborhoods in §9.

For \(j\to\infty\) form matched pairs in the image disk,
\[
    u_{k,h}=(1-s)e^{2\pi ih/4^k},\qquad
    u'_{k,h}=(1-2s)e^{2\pi ih/4^k},\qquad
    s=4^{-k},\quad 1\le k\le j,\quad 0\le h<4^k.
\]
Move both lists by a single disk automorphism \(\sigma_j\) into \(|v-i|<1/20\), possible by finiteness. Denote the resulting lists by \(v_\ell,w_\ell\), retaining the matching. All cross distances satisfy \(\rho(v_\ell,w_m)\ge1/3\), since before moving, every cross depth ratio is at least two in one direction. The total weight \(\sum_{k,h}s=j\).

Two observations hold uniformly after undoing \(\sigma_j\).

* Any list of windows of bounded packing (RGP5) and fixed radius \(r_0<1\) covers points of either list of total weight at most \(C_{r_0}D_0\). The bound (RGP5) is invariant under disk automorphisms. Each window of center depth \(d\) meets only boundedly many levels with \(s\asymp_{r_0}d\), and at most \(C_{r_0}\) points per level by its angular diameter. Sum the costs \(C_{r_0}d\), using (RGP5) at zero.
* Given any finite Schur row \(A_j(v)\), the matched pairs on which \(|A_j(v_\ell)-A_j(w_\ell)|\ge b_0>0\) have total weight at most \(C/b_0^2\). Indeed \(Z=A_j\circ\sigma_j\) satisfies \(\int(1-|z|)|Z'|^2dA\le C\) by the bounded subharmonic estimate on \(|Z|^2\). Each segment from \(u\) to \(u'\) with the indicated variation has derivative norm at least \(b_0/s\) somewhere. A disk of radius \(s/8\) there costs at least \(c b_0^2s\) by submean. These disks have bounded overlap by angular spacing and comparable depths. This proves the assertion even with no dimension bound.

Thus throwing out covered points on both sides and then trying one common image row cannot give a fixed positive separation. This conclusion also holds if the points are perturbed by \(o(1)\) in \(\rho\), by slightly enlarging the windows and applying Schwarz–Pick to unit projections.

**Realization by finite products.** For each sign \(\tau=1,-1\) use respectively the list \(p_\ell=v_\ell,w_\ell\). We construct \(P=P_{j,\tau}\) taking values near \(p_\ell\) on disks of radii \(R_j\uparrow1\). Choose any distinct circle points \(\zeta_\ell\), put \(a_\ell=r\zeta_\ell\) and
\[
    H_\ell(z)=\mu_\ell\phi_{c_\ell}\big(\phi_{a_\ell}(z)^n\big),
      \qquad P=\tau\prod_\ell H_\ell .                            \tag{RGP16}
\]
Choose \(n\) so large that \(R_j^n<1/(2j)\). For \(u=(-\zeta_\ell)^n\), take \(|\mu_\ell|=1\) and \(c_\ell\in\mathbb D\) satisfying
\[
          \mu_\ell\phi_{c_\ell}(u)=1,\qquad -\tau\mu_\ell c_\ell=p_\ell .
\]
In fact put \(c_\ell=u s'\), \(|s'|=|p_\ell|\). The function \(-s'(1-\bar s')/(1-s')\) winds once around the corresponding circle as \(s'\) does, so it attains \(\bar\tau p_\ell\). These choices are independent of \(r\).

For fixed \(j,n\) let \(r\uparrow1\). Each \(H_\ell\to1\) uniformly off any neighborhood of \(\zeta_\ell\) in the closed disk. On \(D(a_\ell,R_j)\) one has \(\rho(H_\ell,\bar\tau p_\ell)<1/(2j)\) and the other factors tend uniformly to one. For sufficiently large \(r\) this gives
\[
                  \rho(P(z),p_\ell)<1/j
                               \quad(z\in D(a_\ell,R_j)).         \tag{RGP17}
\]
All limiting choices of \(r\) here and below are made separately for each finite instance.

No family with these disks and either of the indicated lists can satisfy §2. Suppose otherwise, with lower bound \(l\). By the circle mean argument in §7, there are fixed \(R_*<1,\ b_*>0\) such that \(L_Q(z)\ge l\) implies \(o_Q(z,R_*)\ge b_*\) for every map \(Q\). Take \(\eta<b_*/10\) in §2. For the row \(U\) there, each of the disks in (RGP17) contains a disk \(D(z,R_*)\) on which \(|U-U(z)|<b\) for all sufficiently large \(j\). Here is a uniform justification. Center \(D(a_\ell,R_j)\) at zero, writing \(Z\) for the recentered row. The energy integral \(\int(1-|v|)|Z'|^2dA\) is bounded absolutely. For \(R''=(1+R_*)/2\) the set of centers \(z'\) with variation at least \(b\) from \(Z(z')\) on \(D(z',R_*)\) has
\(\int dA(z')/(1-|z'|)\le C_{R_*}/b^2\). Indeed such variation costs at least \(c_{R_*} b^2\) in \(\int_{D(z',R'')}|Z'|^2dA\) by conformal invariance, a segment and submean in centered coordinates. Integrate the latter in \(dA(z')/(1-|z'|)\) and use Fubini, since for fixed \(v\) the integral of that weight over \(D(v,R'')\) is \(O_{R_*}(1-|v|)\). The admissible centers with \(D(z',R_*)\subset D(0,R_j)\) contain concentric disks of radii tending to one, with divergent integral of this weight. This proves the assertion.

At such a center \(z\), (RGP6) on \(W_z\) would give \(o_Q(z,R_*)\le2\eta+2/j<b_*\). Therefore \(P(z)\) belongs to the packed windows for every \(\ell\). By (RGP17) the whole list of \(p_\ell\)'s lies in those windows with a slightly larger fixed radius, contradicting the first observation. This proves the announced obstruction to §2 even along subsequences.

## 9. Checking nonconstancy and division for the test

We now take \(r\) in (RGP16) still closer to one so that
\[
  L_P(z)<10^{-6}
      \quad\Longrightarrow\quad
      |P(z)-\tau|<1/8
       \quad\text{or}\quad
      \rho(P(z),p_\ell)<1/100
            \text{ near the corresponding }\zeta_\ell .           \tag{RGP18}
\]
The second alternative here can be confined to arbitrarily small prescribed disjoint neighborhoods of the finitely many \(\zeta_\ell\).

To verify it, along any sequence \(r\uparrow1\) with \(|P(z)-\tau|\ge1/8\), pass to a subsequence with \(z\to\zeta_\ell\) by uniform convergence off the chosen points. In fact \(|z-\zeta_\ell|\le C_j(1-r)\), since otherwise a further subsequence has \(\phi_{r\zeta_\ell}(z)\to-\zeta_\ell\) by the explicit fraction and \(P(z)\to\tau\). At such points
\[
       \log\frac{|O_P(z)|}{|O_{H_\ell}(z)|}
        =\int \log\left(1+\sum_{k\ne\ell}
                   \frac{|H_k'(\xi)|}{|H_\ell'(\xi)|}\right)dP_z(\xi)
                 \longrightarrow0,                               \tag{RGP19}
\]
where \(P_z\) denotes Poisson probability. The identity follows by harmonic extension of the boundary log ratio. For this fixed instance,
\(|H_k'(\xi)|\asymp_j(1-r^2)/|1-r\bar\zeta_k\xi|^2\) by the chain rule on the circle, since the postcomposing automorphisms are fixed. In a small fixed arc about \(\zeta_\ell\), the logarithm is bounded by \(C_j|1-r\bar\zeta_\ell\xi|^2\), whose integral tends to zero. On the rest it is \(O_j(1+\log(1/(1-r)))\) and the Poisson mass is \(O_j(1-r)\). This proves (RGP19).

Consequently \(L_P(z)\ge L_{H_\ell}(z)/2\) for such points and \(r\) sufficiently large, since \(1-|P|^2\ge1-|H_\ell|^2\). But
\[
      L_{H_\ell}(z)\ge |\phi_{a_\ell}(z)|^{2n}
                          =\rho(H_\ell(z),\bar\tau p_\ell)^2
\]
by (RGP11) and automorphism invariance. If \(L_P(z)<10^{-6}\), then \(H_\ell(z)\) is within distance \(0.002\) of \(\bar\tau p_\ell\). For fixed \(j\) this confines it to a compact subdisk. The other factors converge to one, proving (RGP18) by the subsequence argument. Decreasing \(1-r\) as needed preserves (RGP17).

Take \(B=P_{j,1}\), \(t=P_{j,-1}\). At any pair of low evaluation points in (RGP18), the two images have distance at least \(1/4\). For two listed neighborhoods this follows from the cross separation \(1/3\) and the triangle inequality. If either image lies in its base disk \(|P-\tau|<1/8\), the Euclidean difference exceeds one by the placement near \(i\) of all listed values and the opposite base signs. This separation excludes (RGP2) by the evaluation length argument of §7 and hence proves (RGP3).

For completeness the equation (RGP4) can be solved here using different image tests on different input neighborhoods. On the first axis choose the Schur row of entries
\[
             J_\ell(z)=\frac{d}{2(1-(1-d)\bar\zeta_\ell z)}
\]
with \(d>0\) sufficiently small for this finite list. Its norm is at most one since the summands have modulus at most \(1/2\), and off fixed disjoint neighborhoods of their respective points their sum of squares tends uniformly to zero as \(d\downarrow0\). Near each \(\zeta_\ell\) one has \(|J_\ell|>0.4\) and all other entries of modulus below \(0.05\), by first choosing \(d\) and then shrinking the neighborhoods. Choose \(r\) in (RGP18) last to use these neighborhoods.

Partition in the first axis for \(E_B,B,J\) and in the second for \(E_t,t\), all at oscillation \(10^{-5}\) on neighborhoods as in R396 §4. For either evaluation row with norm at a representative at least \(1/2000\), a constant column norming it there gives a local difference from (RGP8) by division, interchanging axes and sign if necessary. On remaining rectangles both lengths squared are below \(10^{-6}\). If the first image is in the base disk at the representative, it remains in that alternative by oscillation of \(B\) and the gap between alternatives. Then \(D(v)=v/(B-t)\), \(G=0\) works there. Otherwise the first image stays near a single \(v_\ell\), by oscillation of \(B\) and \(J\). Use
\[
       G=0,\qquad
       D(v)=\frac{\phi_{v_\ell}(v)}
                  {\phi_{v_\ell}(B)-\phi_{v_\ell}(t)} .
\]
The denominator has modulus at least \((1-1/100)/4\) by invariance of \(\rho\) and the bound on \(\phi_{v_\ell}(B)\). Apply the same two gluings and polynomial correction as in §3. The number of separately chosen tests here may grow, while the partition costs and all norm estimates stay bounded.

**Scope.** No proof of (RGP4) under (RGP3) alone for arbitrary maps follows. Sections 8–9 rule out deducing the one-sided hypothesis of §2 or a uniformly separating common image row from (RGP3). They do not disprove the graph assertion. The first missing step in general is to obtain uniformly controlled local choices even when the small-evaluation regions of both maps have many image scales and cannot be covered by the stated windows. A next test is whether near-constant image neighborhoods on separated pieces of each input can always be distinguished at bounded disk partition cost, as the particular \(J\) does here. Even that extension would leave (RGP2), which includes the full inverse problem.
