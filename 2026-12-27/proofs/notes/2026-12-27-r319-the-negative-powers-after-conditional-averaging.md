# R319. The negative powers after conditional averaging

27 December 2026, endpoint. Working proof. Sections 1–3 give unconditional estimates. Sections 4–6 concern the regular tests of [R180](2026-12-26-order-on-conditional-fiber-samples.md) under hypothetical failure and \(s=S_z(m,\delta)\le1\). In particular the obstruction below is conditional. It does not produce such tests independently.

Use \(A=A(\mathbb D^2)\), normalized Haar measures, Euclidean norms, and \(F\in A^{1\times m}\) with \(\delta\le |F|\le1\) on the **closed bidisk**. The constants \(C,c>0\) may change between displays and depend on \(m,\delta\) unless specified. The underlying question is what becomes of the column in [R315 (LD3)](2026-12-27-r315-division-on-losing-edges-and-the-exact-limiting-error.md) after integrating out the competing edge of a star.

## 1. Exponential error against a fixed measure on one axis

For every probability \(\lambda\) on the first circle and \(M\ge2\), one can choose \(G\in A^m\), \(r=1-FG\), with
\[
 \|G\|_\infty\le CM,\qquad \|r\|_\infty\le C,\qquad
 \sup_{w\in\mathbb T}\|r(\cdot,w)\|_{L^2(\lambda)}
                                      \le C e^{-cM}.               \tag{NPA1}
\]
The roles can be exchanged. Two prescribed probabilities in opposite orientations can be handled together by multiplying the residuals. The measure in each orientation is fixed before choosing the column.

Here are the exponent details in [R257 (AP1)–(AP7)](2026-12-26-ambient-approximation-for-product-probabilities.md). Use the direct formula in [R260, Inputs and checks](2026-12-27-r260-parallel-poisson-corrections.md) with the fields of [A036, Lemma 3](../../output/pdf/bidisk-corona-2026-12-24/notes/036-fourier-subspaces.tex). Put \(D=\iota_F\). We have \(FH_z=FH_w=1\), \(H_w-H_z=DB\), the first and second columns analytic in their indicated variables and the bounded bivector \(B\) having no coefficients negative in both variables. All three fields have uniform bounds. For \(\|h\|_\infty\le4\) analytic, set
\[
 U=hH_z+D P_{<0}^w(hB)=hH_w-D P_{\ge0}^w(hB).
\]
The first expression has no negative \(z\) modes and the second has no negative \(w\) modes. This uses preservation of the missing quadrant under analytic multiplication, first for analytic polynomials and then by bounded approximation in product \(L^2\). Also \(FU=h\) by \(D^2=0\).

For dyadic integers \(p\ge4\) we have \(\|U\|_p\le Cp\|h\|_p\) in product Haar measure. For a direct check let \(\mathcal H\) be the circle Hilbert transform with zero constant and multiplier \(-i\,\mathrm{sgn}(n)\). For real trigonometric \(v\), taking the harmonic conjugate in \((v+i\mathcal H v)^2\) gives
\[
  (\mathcal H v)^2=v^2-\left(\int v\right)^2+2\mathcal H(v\,\mathcal H v).
\]
Starting at \(p=2\), a real \(L^p\) bound \(C_p\ge1\) therefore gives a real \(L^{2p}\) bound at most \(2C_p+1\) by Hölder and the quadratic inequality. This proves \(O(p)\) for dyadic \(p\), also for complex data by splitting the two parts. Apply it in \(w\) to the finitely many components of \(hB\) and use the Hilbert transform formula for the Riesz projection.

In the graph norm \(X_M(v)=|v|/M+|Fv|\) the part of \(U\) on \(|U|\le M\) has supremum at most five. On the complement \(X_M(U)^2\le 25 |U|^p/M^p\). The simultaneous splitting of [P01, Appendix A](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex) has constants independent of \(M,p\), since the splitting itself uses just the supremum and second norms. Its bounded analytic part \(P\) thus satisfies
\[
 \|P\|_\infty\le CM,\quad \|h-FP\|_\infty\le C,\quad
 \|h-FP\|_2\le C(Cp/M)^{p/2}\|h\|_p^{p/2}.                     \tag{NPA2}
\]
This is the only input of R257 where the cost of product division enters. No uniform estimate for the weighted operators of (LP1) is required here.

For clarity, in R257 §3 the first of the two square sums is bounded by an absolute constant. In the second,
\[
 \sum_j 2^j\|h_j\|_p^p
 \le 4^{p-2}\sum_j 2^j \int d_j^2\,dm\le C4^{p-2}
\]
by (AP3), with the same bound for the primed sum. Their product is square rooted in Cauchy–Schwarz. Thus one may use \(\alpha=C(C_1 p/M)^{p/2}\) in (AP6)–(AP7), increasing the constants independently of \(p\). The variation terms from (AP5) still cost \(C\alpha\). In the convolution step the commutator is absorbed with \(p,M,\alpha\) fixed. The subsequent separation gives ambient bounds \(CM,C\) and product error \(C\alpha\), then the finite convex combination in §4 gives the sectional estimate with the same bounds up to absolute slack. The dual step only tests the bounded analytic \(P\) against absolutely continuous measures, allowing radial approximation there. The separated columns are in \(A^m\). For large \(M\) take the largest dyadic \(p\le M/(2C_1)\), so \(p>M/(4C_1)\). For bounded \(M\) use the zero column and increase \(C\). This proves (NPA1).

## 2. A direct interpolation consequence

Let \(I(z),J(w)\) be finite Blaschke products of total degree \(d\), with phases of degree zero allowed. There are \(G\in A^m\) and \(T\in IJ A\) with
\[
                 T=1-FG,\qquad
 \|G\|_\infty\le C\log(e+d),\qquad \|T\|_\infty\le C.             \tag{NPA3}
\]
In fact §3 improves the exponent on the first bound. We include this separate argument for the relation between the weight in (NPA1) and interpolation.

For \(I\) of degree \(n>0\) list its zeros \(a_j\), with multiplicities. In \(K_I=H^2\ominus I H^2\) take the orthonormal basis
\[
 e_j(z)=\frac{\sqrt{1-|a_j|^2}}{1-\bar a_j z}
                  \prod_{i<j}\frac{z-a_i}{1-\bar a_i z}.
\]
This follows successively from the one-zero evaluation kernel and \(K_{UV}=K_U\oplus U K_V\) for inner \(U,V\). On the boundary \(\sum |e_j|^2=n\ell\), where \(\ell=n^{-1}\sum P_{a_j}\) integrates to one. Use the outer \(a\) with \(|a|^2=\ell\), invertible in the disk algebra since \(\log\ell\) is smooth. Apply (NPA1) to \(\lambda=\ell\,dm\), getting \(G_0,r\). Then
\[
       L=a^{-1}P_{K_I}(ar),\qquad
       r-L\in IA,\qquad \|L\|_\infty\le C\sqrt n e^{-cM}.
\]
Indeed the coefficients of the projection in \(z\) are disk algebra functions of \(w\). Use Cauchy–Schwarz in this basis and cancel \(|a|=\sqrt\ell\). The vanishing jets in \(z\) give divisibility in the algebra by successively dividing out the zeros, using Cauchy's formula near each zero. No uniform control of \(a^{-1}\) is used. With \(M=C'\log(e+n)\) we have \(\|L\|_\infty\le1/2\). Take \(G=G_0/(1-L)\) for the one-axis assertion. For the other axis repeat with \(J\). Combine solutions by \(G_1+(1-FG_1)G_2\), whose residual is the product. A constant factor needs no correction.

## 3. Keeping the residual bounded in the layer argument

For some \(0<\gamma<1\) depending only on \(m,\delta\), the conclusion strengthens to
\[
 1-FG=T\in IJ A,\qquad \|G\|_\infty\le C[\log(e+d)]^\gamma,
                         \qquad \|T\|_\infty\le C.               \tag{NPA4}
\]
[A011, Theorem 2](../../output/pdf/bidisk-corona-2026-12-24/notes/011-corona-test-dimension.tex) gives a sublogarithmic bound on the **whole** solution for the augmented row \((I,F)\) with a gap on that row. Compare also [A037, §3](../../output/pdf/bidisk-corona-2026-12-24/notes/037-cyclic-cover-interpolation.tex). Here the gap is on \(F\). We use lifts through \(F\) alone, beginning at the first positive layer, and arrange the first cutoff to belong to \(IA\). This gives a degree-independent bound for the last coefficient \(T/(IJ)\) along with the power saving. For coordinate powers [P01 (11) and Proposition 4](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex) already give sharper residual bounds.

It suffices by multiplication to treat \(I\) of degree \(n>0\). In the disk write \(d_z=1-|z|\) and
\[
 H(z)=\sum_{i=1}^n
          \left(\frac{1-|z|^2}{|1-\bar a_i z|}\right)^{1/2}.
\]
Use A011 (5)–(7). In particular \(H\le\sqrt2 n\), \(|\nabla H|\le CH/d_z\), \(1-|I|^2\le2\sqrt2 H\), and the densities \(d_z^{-1}\mathbf1_{\{u\le H\le4u\}}\) have uniformly bounded Carleson box norms for all \(u>0\). Recall the last estimate follows by integrating each summand of \(H/d_z\) on a box \(Q_L\) to get at most \(C|L|\) times its value in \(H\) at the center of the base angle and depth \(|L|\). For the angular integral compare denominators when the center denominator exceeds \(20|L|\), and otherwise integrate the inverse square root of angular distance. On the top half of each dyadic subbox \(H\) is comparable to its value at that reference point by the gradient bound. Select the maximal subboxes with reference value \(\le C_0 u\), covering the layer for large enough \(C_0\). On them dominate the density by \(H/(u d_z)\), then sum over disjoint bases.

Set \(u_j=2^{j-1}u_*\) for \(1\le j\le l\), stopping when \(u_l\ge\sqrt2 n\). Take \(u_*>0\) a sufficiently small absolute constant that \(H\ge4u_*\) on \(|I|\le3/4\). Let \(\chi_j=\psi(H/u_j)\), with a smooth decreasing \(\psi\) equal to one through 1 and zero from 2 onwards. Then \(\chi_l=1\). Every \(\bar\partial\chi_j\) is dominated by a constant times the layer density at \(u_j\), and \(\chi_{j+1}-\chi_j\) is supported on that layer. For \(i<j\), \(\chi_i(1-\chi_j)=0\). For \(i=j\) this product is supported on the \(i\)-th layer. Each layer is compactly contained in the disk for the individual finite \(I\).

Use the smooth inverse \(a\) of **\(F\)** with values in the \(w\)-disk algebra from [R233 §1](2026-12-26-exact-division-from-a-carleson-integral.md). It satisfies \(|a|+d_z|\bar\partial_z a|\le C\). It is obtained by patching normalized disk inverses on disks of radii comparable to \(d_z\). For the following \(\bar\partial_z\) equations use the integral of A011 §2 on the indicated finite sums of layer densities. Its uniform bound follows there by splitting off a disk of radius \(d_z/2\) and using the bound on \(d_z\) times the density there, then integrating the exponential against a radial tail on the remaining part. The solutions are holomorphic in \(w\) and continuous up to both boundaries for these compactly supported smooth data with disk algebra values. Indeed for each individual test the auxiliary measure is compactly supported in the disk. The Cauchy singularity is locally integrable uniformly in the evaluation point for these individual bounded densities, and away from it continuity follows under the integral. Smoothness in the interior for smooth data follows locally by subtracting a smooth Cauchy solution.

Choose uniformly bounded \(v_j\) with \(\bar\partial_z v_j=a\bar\partial_z\chi_j\), taking \(v_l=0\). At \(j=1\) take **\(v_1=I y\)**, where \(\bar\partial_z y=a(\bar\partial_z\chi_1)/I\). On this support \(|I|>3/4\) and the right side is extended by zero near the zeros. Thus
\[
     b_j=\chi_j-Fv_j\in A,\quad b_l=1,\quad
     b_1=I(\chi_1/I-Fy)\in IA,\quad \sup_j\|b_j\|_\infty\le C.
\]
The quotient at the first layer is analytic because its \(\bar\partial_z\) derivative vanishes, and \(\chi_1/I\) is zero near the zeros of \(I\).

The consecutive differences \(b_{j+1}-b_j\) for \(j\ge1\) and all products \(b_i(1-b_j)\) for \(1\le i\le j\) have uniformly bounded lifts through \(F\) as in A011 (8). Explicitly begin with, respectively,
\[
 W=(\chi_{j+1}-\chi_j)a-v_{j+1}+v_j,\qquad
 W=\chi_i(1-\chi_j)a-(1-\chi_j)v_i+\chi_i v_j-(Fv_i)v_j .
\]
Their pairings are the stated scalars. In the difference \(\bar\partial_z W=(\chi_{j+1}-\chi_j)\bar\partial_z a\). In the product the derivative of \(a\) has the displayed localized coefficient, and all other terms are bounded by a fixed multiple of the two layer densities. Hence \(F\bar\partial_z W=0\), and solving \(\bar\partial_z V=a\wedge\bar\partial_z W\) gives \(W-DV\in A^m\) of the same pairing and uniformly bounded norm.

For \(i<j<k\), let \(L,R\) be lifts of \(b_j-b_i,b_k-b_j\), respectively. With \(v=\lambda(2b_j-1)\) use
\[
                 \frac{(1+v)L+(1-v)R}{1+\lambda}.
\]
The scalar still to be lifted, multiplied by \(1+\lambda\), is
\[
       2\lambda\big[(1-b_j)(b_j-b_i)+ b_j(b_k-b_j)\big].
\]
Both summands have bounded lifts by the ordered product bounds. The cost multiplier for \(\max(\|L\|_\infty,\|R\|_\infty)\) is at most
\[
       q=\frac{2\sqrt{1+\lambda^2(2\sup_j\|b_j\|_\infty+1)^2}}{1+\lambda}
\]
using a fixed uniform upper bound in this formula. Choose \(\lambda>0\) small so \(1<q<2\). Balanced recursion on \(l-1\) intervals gives a lift of \(1-b_1\) of norm \(C l^{\log_2 q}\), including all bounded additive costs. This is the reversed ordering of the two signs in [R233 §3](2026-12-26-exact-division-from-a-carleson-integral.md), since here the cutoffs are increasing. As \(l\le C\log(e+n)\), this proves (NPA4).

The same bound holds with the maximum group degree in each coordinate in place of its total degree for finitely many groups satisfying [A037 (10)](../../output/pdf/bidisk-corona-2026-12-24/notes/037-cyclic-cover-interpolation.tex), with constants also depending on the separation bound. In one variable this means that at each disk point omission of one group leaves the product bounded below by a fixed \(\kappa>0\) in modulus. For any assignment of signs form the positive and negative group products \(P,Q\). At least one has modulus \(\ge\kappa\), so solve \(P a+Q b=1\) in the disk algebra at uniform cost by disk division and radial approximation with correction. Then \(Qb-Pa\) equals the assigned sign modulo each group. Its first sign coefficients \(h_i\) have \(\sum |h_i|^2\le C_\kappa\) by Bessel and are congruent to \(\delta_{ij}\) modulo the \(j\)-th group. For the individual solutions \(G_i\) take \(G=\sum h_i^2G_i\). Both \(\|G\|_\infty\) and \(\|FG\|_\infty\) obey the corresponding individual bounds up to \(C_\kappa\). The residual is divisible by the full product since different groups have no common zero. This argument permits an unbounded number of groups along a sequence.

## 4. A distance estimate for averaged columns

From here on assume \(s\le1\) and a sequence of regular tests of [P01 (19)](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex) as in [R180](2026-12-26-order-on-conditional-fiber-samples.md). In detail \(d\mu=dm(z)d\mu_z(w)\) has a positive trigonometric polynomial density for each test, and the error rows \(E\) satisfy
\[
 \operatorname*{ess\,sup}_z\|E(z,\cdot)\|_{L^2(\mu_z)}\le\rho\to0,
 \qquad \int (F-E)Y\,d\mu=0\quad(Y\in A^m).
\]
Let \(\mathcal H_\mu\) be the analytic closure in \(L^2(\mu)\), and \(U=U(z,w)\) the R180 label exactly uniform conditionally on \(z\). Use \(\chi_t=\mathbf1_{\{U\le t\}}\) for fixed rational \(0<t<1\). For any fixed \(f\) in the linear span of the corresponding step functions on \([0,1]\) and the constant function, there are uniformly bounded \(g,h\in A\) with
\[
                  g=\overline{f(U)}+o_{L^2(\mu)}(1),\qquad
                  h=f(U)+o_{L^2(\mu)}(1)
\]
by (OSF11). The bounds may depend on the fixed function.

Suppose \(B\) is a measurable column, possibly depending on the test, with
\[
     \rho\|B\|_\infty=o(1),\qquad
                     FB=f(U)+o_{L^2(\mu)}(1).
\]
For finite Blaschke products \(I(z),J(w)\) put \(\mathcal L_{I,J}=(IJ)^{-1}\mathcal H_\mu^m\) on the torus, so \(\mathcal H_\mu^m\subset\mathcal L_{I,J}\). If \(T=1-FG\in IJ A\) with \(G\in A^m\), \(\rho\|G\|_\infty=o(1)\) and \(\|T\|_\infty\le C_0\) for a fixed positive \(C_0\), then
\[
       \operatorname{dist}_{L^2(\mu)}(B,\mathcal L_{I,J})
                           \ge C_0^{-1}\|f\|_{L^2[0,1]}-o(1).    \tag{NPA5}
\]
Indeed \((F-E)gT\) annihilates \(\mathcal L_{I,J}\) under the bilinear integral, first on algebra columns divided by \(IJ\) and then by continuity. Its norm is at most \(C_0(\|f\|_2+o(1))\). Its pairing with \(B\) is
\[
 \int gT f(U)\,d\mu+o(1)
  =\|f\|_2^2-\int g FG h\,d\mu+o(1)=\|f\|_2^2+o(1).
\]
The \(E B\) term is \(O_f(C_0\rho\|B\|_\infty)\). In inserting \(h\) we use \(\|FG\|_\infty\le1+C_0\). In the final step replace \(F\) by \(E\) using (19), for error at most \(C_f\rho\|G\|_\infty\). This proves (NPA5), trivially true if \(f=0\). In particular the approximating analytic column inside \(\mathcal L_{I,J}\) has **no budget restriction**.

There are three useful ranges.

* For \(I=J=1\), take \(T=1\). The lower bound has factor one.
* For arbitrary moving products of total degree \(d\) such that \(\rho[\log(e+d)]^\gamma\to0\), (NPA4) gives a positive constant factor. With the separated groups of §3, \(d\) can be the sum of the two maximum group degrees for fixed separation. This statement uses the uniform residual in (NPA4). A growing bound on both coefficients in the augmented equation would weaken the distance bound.
* For \(I=z^n,J=w^k\), the factor is one up to \(o(1)\) whenever \(\log(e+n+k)\le\rho^{-a}\) for any fixed \(a>0\). Apply P01 Proposition 4 at initial power zero with any exponent \(0<\beta<1/a\) in each orientation, omitting zero final powers. At fixed slack \(\varepsilon\), multiply the residuals to get \(\|T\|_\infty\le(1+\varepsilon)^2\) and \(\|G\|_\infty\le C_{\beta,\varepsilon}[\log(e+n+k)]^\beta\). Use (NPA5) and let \(\varepsilon\) decrease after the sequence limit. No bound on \(C_{\beta,\varepsilon}\) as \(\varepsilon\downarrow0\) is needed.

## 5. The star and the pole at the first hit

Use the two-edge law \(d\Gamma_2=dm(z)d\mu_z(w)d\mu_z(w')\). With \(\beta_t\) the first-hit probability of R180 and \(P_b(z)=(1-|b|^2)z/((z-b)(1-\bar b z))\) on the circle, write
\[
 G_{ef,t}=\int P_b(z)H_b(z,w)(1-Q_b'(z,w'))\,d\beta_t(b),
 \qquad B_t(z,w)=\int G_{ef,t}(z,w,w')\,d\mu_z(w').               \tag{NPA6}
\]
Here \(Q_b=FH_b\) and \(Q_b'\) are filters as in [R315 (LD3)–(LD4)](2026-12-27-r315-division-on-losing-edges-and-the-exact-limiting-error.md), with both values one at first coordinate \(b\) for every second coordinate. They can initially be the same filter. In particular the second factor cancels the pole before averaging in \(w'\). As in R315 choose accuracies tending to zero sufficiently slowly that the (LD4) errors vanish and \(\rho\sup_b\|H_b\|_\infty\to0\). For a finite list all choices can be made simultaneously. The probability identity \(\int P_b(z)d\beta_t(b)=1\) of (OSF4) bounds the graph budget by \((1+o(1))\sup_b\|H_b\|_\infty\).

By Jensen in this kernel and (LD4) on each edge, \(F(z,w)G_{ef,t}\) converges in second mean to \(\chi_t(z,w)(1-\chi_t(z,w'))\). Conditional expectation contracts this norm. The conditional uniformity in \(w'\) gives
\[
 FB_t=(1-t)\chi_t+o_{L^2(\mu)}(1).
\]
Thus (NPA5) applies to \(B=\sum_t c_t B_t\) with \(f(u)=\sum_t c_t(1-t)\mathbf1_{\{u\le t\}}\) for every fixed finite list. In the factor-one cases the squared leading lower bound is
\[
        \sum_{s,t} \overline{c_s}c_t(1-s)(1-t)\min(s,t).         \tag{NPA7}
\]
It is positive for nonzero coefficients at distinct levels, as follows by examining successive intervals of the step function. This applies to the original (LD3), with no adjustment of the slices. It also applies with \(B_t\) replaced by its negative Fourier part \(P_-^z B_t\). Indeed the density of \(\mu_z\) is a trigonometric polynomial in both variables. Integration in \(w'\) gives a finite Laurent sum in \(z\) with coefficients in \(A\), by taking the finitely many \(w'\) coefficients of the graph column. Consequently \(P_-^z B_t\) is a finite negative Laurent sum with disk algebra coefficients in \(w\), and \(B_t-P_-^z B_t\in A^m\). Here \(P_-^z\) always denotes the strictly negative projection for **Haar** measure in \(z\).

For the slice calculation let \(J_b(w)\) be Borel disk algebra columns with \(F(b,w)J_b(w)=1\) and \(\sup_b\|J_b\|_\infty\le C_J\), allowed to vary with the test. Replace \(H_b\) by
\[
 \widetilde H_b=H_b+(\mathrm{Id}_m-H_bF)(J_b-H_b(b,\cdot)).
\]
This has the same pairing and the prescribed slice. If initially \(\sup_b\|H_b\|_\infty\le C_\alpha\), then the new bound is
\[
            K_\alpha=C_\alpha+(1+C_\alpha)(C_J+C_\alpha).
\]
Assume \(\rho K_\alpha\to0\). Define the boundary columns
\[
 A_t=\int P_b\widetilde H_b\,d\beta_t,\qquad
 S_t[J]=\int P_b J_b\,d\beta_t .
\]
We have \(A_t-S_t[J]\in z A^m\) by cancellation of \(\widetilde H_b-J_b\) at \(z=b\), and \(FS_t[J]-1\in zA\) by the same argument. All integrals exist in the indicated continuous spaces. For each individual test the hit set is compact in the open disk, so division by \(z-b\) after cancellation is uniformly bounded there for that test. One can use Bochner integration with the Borel selections of R180 and the given \(J_b\), in separable algebras. Boundary expansion now gives
\[
 N_t[J]=P_-^z A_t=P_-^z S_t[J]
    =\int\frac{b}{z-b}J_b(w)\,d\beta_t(b)
    =\sum_{j\ge1}\bar z^j\int b^j J_b(w)\,d\beta_t(b).            \tag{NPA8}
\]
Both Fourier parts of \(S_t[J]\) converge uniformly for each test by the same compactness. In particular \(A_t-N_t[J]\in A^m\). The relation \(FA_t=\chi_t+o_{L^2(\mu)}(1)\) follows from (LD4) and Jensen, independent of \(J_b\). Apply (NPA5) to \(A_t\) and then remove its analytic part. This gives the corresponding bound for \(N_t[J]\), with \(f(u)=\mathbf1_{\{u\le t\}}\), also for finite linear combinations. It avoids assuming that \(\rho\|N_t[J]\|_\infty\to0\).

One can relate the prescribed slices directly to actual graph columns in (NPA6). Use \(\widetilde H_b\) there and allow an independently finer second filter \(Q_b'\). Set \(\theta_b(z)=\int Q_b'(z,w')\,d\mu_z(w')\). Then
\[
 \int |\theta_b(z)-t|^2 P_b(z)\,d\beta_t(b)\,dm(z)
   \le \int |Q_b'(z,w')-\chi_t(z,w')|^2 P_b(z)\,d\beta_t(b)\,d\mu(z,w').
\]
Denote the square root of the right side by \(\sigma\). For \(R_t=B_t-(1-t)A_t\) we have
\[
   \max\left(\|R_t\|_{L^2(\mu)},\
                 \sup_w\|R_t(\cdot,w)\|_{L^2(dm_z)}\right)
                           \le K_\alpha \sigma .                 \tag{NPA9}
\]
In fact pointwise \(|R_t(z,w)|\le K_\alpha(\int|\theta_b(z)-t|^2 P_b(z)d\beta_t(b))^{1/2}\), independent of \(w\). For each fixed first budget choose the second tolerance sufficiently fine before passing to sufficiently late tests by (LD4). Hence the product \(K_\alpha\sigma\) can be made \(o(1)\) along a slow diagonal of first budgets. Only the scalar norm of \(Q_b'\) is charged to the graph column. A prescribed growing first budget would require a rate for this comparison.

## 6. Scattered negative modes with prescribed slices

There is a choice of slices in (NPA8) for which all negative coefficients together are exponentially small in sectional Haar norm. Choose \(G,r\) of (NPA1) with \(\lambda=dm_z\) and a parameter \(M\ge2\). Choose Borel disk inverses \(p_b(w)\) of \(F(b,\cdot)\) with uniform bound \(K_0\) by disk division. One may cover the compact hit set by finitely many neighborhoods on each of which a fixed inverse works after dividing by its pairing, and take the first such neighborhood. Put
\[
                   J_b=G(b,\cdot)+p_b r(b,\cdot).
\]
These are exact disk inverses with \(C_J\le CM\). Since \(\int b^j G(b,w)d\beta_t(b)=0\) for \(j\ge1\) by (OSF4) and analytic approximation, the contribution of \(G\) to (NPA8) vanishes. Thus \(N_t[J]=P_-^z D_t\) for
\[
             D_t=\int P_b p_b(w)r(b,w)\,d\beta_t(b).
\]
For every \(w\), Jensen in (OSF4), integration in \(z\) and submean give
\[
 \|N_t[J](\cdot,w)\|_{L^2(dm_z)}^2
 \le\|D_t(\cdot,w)\|_{L^2(dm_z)}^2
 \le K_0^2\int |r(b,w)|^2d\beta_t(b)
 \le K_0^2\int |r(z,w)|^2dm(z)\le C e^{-2cM}.                    \tag{NPA10}
\]
For any \(l\)-dimensional subspace \(V\subset L^2(dm_z)\), possibly varying with the test, write \(\Pi_V\) for its Haar orthogonal projection componentwise. For a column \(Y\) with continuous sections as here,
\[
 \|\Pi_V Y\|_{L^2(\mu)}
             \le\sqrt l\,\sup_w\|Y(\cdot,w)\|_{L^2(dm_z)} .
\]
Indeed use an orthonormal basis \(\phi_j\) of \(V\), Cauchy–Schwarz in its coefficients, and integrate \(\sum|\phi_j(z)|^2\) using the Haar first marginal. Sectional continuity also makes the pointwise representatives in this estimate unambiguous up to a common null set in \(z\).

With \(\rho M\to0\) one may choose the first accuracy slowly so \(\rho K_\alpha\to0\). By (NPA5), (NPA8) and (NPA10),
\[
 \operatorname{dist}_{L^2(\mu)}
       ((1-\Pi_V)N_t[J],\mathcal H_\mu^m)
                    \ge\sqrt t-C\sqrt l e^{-cM}-o(1).             \tag{NPA11}
\]
For example \(M=\rho^{-1/2}\), \(l\le e^{cM}\) are allowed at these slice representatives. In particular the bound holds after deleting any such number of negative frequencies, however scattered. It controls the actual projections of the representative, without asserting a lower bound against arbitrary different coefficients supported in those modes.

For the actual graph average built with these slices we have \(P_-^z B_t=(1-t)N_t[J]+P_-^z R_t\). Applying the sectional estimate (NPA9) and Haar contraction **before** the finite-dimensional projection gives
\[
 \operatorname{dist}_{L^2(\mu)}
   ((1-\Pi_V)P_-^z B_t,\mathcal H_\mu^m)
 \ge (1-t)\sqrt t-C\sqrt l e^{-cM}-\sqrt l K_\alpha\sigma-o(1).   \tag{NPA12}
\]
Here the unprojected lower bound is obtained directly from (NPA7). We have used no uniform weighted bound for \(P_-^z\). The comparison term can be made negligible with \(M,l\) fixed before taking the accuracy and late-test limits, or with both growing sufficiently slowly. In particular one may subsequently take \(M\to\infty,\ l\le e^{cM}\). No rate in \(\rho\) is claimed for (NPA12) with its comparison term omitted.

**Scope.** The uniform obstruction against arbitrary coefficients with prescribed Blaschke denominators is (NPA5)–(NPA7). The scattered-mode assertion uses the specific projections and the chosen slice representatives. Neither argument estimates the optimal approximation of the pole part by a varying low-dimensional space with freely chosen coefficients and no restriction on the denominator. A next test is whether the moment conditions (19) force small correlations with every such space at bounded dimension, beyond the projections in (NPA11)–(NPA12). Unrestricted approximation, strictness, and the full theorem remain open.
