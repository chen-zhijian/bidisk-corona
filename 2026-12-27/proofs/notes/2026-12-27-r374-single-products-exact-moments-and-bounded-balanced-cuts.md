# R374. Single products, exact moments and bounded balanced cuts

27 December 2026, endpoint. Working proof. We impose arbitrary linear equations on **every proper subproduct** of a single product representing one modulo the parent. The number of factors can grow without an extra cost. The construction combines the finite Blaschke product sphere of [A011 §6](../../output/pdf/bidisk-corona-2026-12-24/notes/011-corona-test-dimension.tex) with [R366 (DAG1)](2026-12-27-r366-analytic-weights-for-arbitrary-blaschke-delays.md). A torus action permits independent conditions on many products, including mixed moments. This leads to the double exponential list size of [R369](2026-12-27-r369-bounded-columns-and-nearly-disjoint-witnesses-on-the-same-law.md) with the bounded scalar polynomials and relative estimates of [R370](2026-12-27-r370-bounded-scalar-cuts-on-the-original-norming-law.md). In the last section we also extend [R373 (FLP1)](2026-12-27-r373-factoring-every-target-through-linear-constraints.md) to matrix targets with dimension-free operator bounds and strong synthesis control.

## 1. A single product with prescribed tests

Let \(A=A(\mathbb D^2)\), fix \(m,\delta\), and let \(\delta\le |F|\le1\) on the closed bidisk for an algebra parent of length \(m\). Use the Euclidean norm. Set \(s_0=\max(1,S_z(m,\delta))\), and fix
\[
       \epsilon>0,\qquad \gamma>1-\frac2\pi\arcsin(1/s_0).
\]
In particular any fixed \(\gamma>0\) is allowed under \(S_z\le1\). Take any \(k\ge2\) and \(N\ge0\). For each of \(N\) tests choose a nonempty proper subset \(I\) of \(\{1,\ldots,k\}\) and a complex linear functional \(\ell\) on scalar analytic polynomials in two variables. Repetitions are allowed. Then there exist scalar polynomials \(u_1,\ldots,u_k\) and \(G\in A^m\) such that
\[
 \boxed{\begin{split}
    1&=FG+\prod_{i=1}^k u_i,\qquad
      \|G\|_\infty\le C_{\epsilon,\gamma}
                      [1+\log(1+N)]^\gamma,\\
    \|u_i\|_\infty&\le1\ (i<k),\quad
                 \|u_k\|_\infty\le s_0+\epsilon,\qquad
     \ell\left(\prod_{i\in I}u_i\right)=0
                         \quad\text{for every prescribed test}.
 \end{split}}                                                     \tag{TPC1}
\]
All \(u_i\) for \(i<k\) can be taken in one prescribed coordinate. Constants can depend on \(m,\delta\). There is no dependence on the number of factors outside the total number of tests. The leading norm estimates permit an arbitrarily long product without raising the slack to a growing power. No continuity of the tests is assumed. More generally one may test any monomial in the \(u_i\) and their conjugates whose **net exponents** (analytic minus conjugate) are not all equal, with a linear functional on the corresponding polynomials in coordinates and conjugates.

Here is an operator-norm interpretation that preserves coefficients. Take fixed compatible matrices \(A_1,\ldots,A_k\) with entries in \(A\) and let \(P=A_1\cdots A_k\). Set \(U_i=u_i A_i\). Then
\[
       P=\sum_{j=1}^m F_j(G_j P)+U_1\cdots U_k.                 \tag{TPC2}
\]
Any \(N\) complex linear tests of proper ordered subproducts of the \(U_i\) can be prescribed, since each pulls back to a test of the scalar factor. Fixed matrix insertions between the factors are permitted in the tests. In particular each factor can be required to belong to a separate subspace, paying their summed codimensions. The factors obey the bounds of (TPC1) times the pointwise operator norms of the corresponding \(A_i\), and the Euclidean sum of the operator norms of \(G_jP\) is at most the stated cost times \(\|P(x)\|_{\rm op}\) pointwise. The coefficients need not be contractions. If the coefficients are polynomials so are the output factors. For polynomial-only tests and an arbitrary contractive matrix target \(P\), one may take \(A_i=I\) except for the last factor, approximate \(P\) by a contractive polynomial matrix for that factor and correct the target error with an individual algebra inverse, as in §7. This latter version gives absolute norm bounds.

Constraints on the entire product are different. For instance the condition that its integral against \(\nu\) vanish would force \(1\le D_F(\nu)\|G\|_\infty\), with \(D_F\) defined in §5. This would already give a uniform lower bound on the dual test at \(N=1\).

For the one-axis constructions, any exponent in [R359 (LRC1)](2026-12-27-r359-a-localized-rank-estimate-at-the-reciprocal-power-transfer-exponent.md) works with \(s_0\) in the norm bounds replaced by \(\max(1,M_0)\), where \(M_0\) is the coefficient bound in that input. Indeed in R366 §2 use that power estimate on one axis, available also after any disk automorphism. In §§3–6 there take \(B_1=\max(1,M_0)\). The fractional partition, small sublevel correction and gluing use just this preceding one-axis estimate. More explicitly for degree at most \(D\) and target one, all preceding powers are zero, the parameter \(T\) is at most \(D^{1/\alpha}\), and the sum of the absolute partition weights is at most \(\sec(\pi\alpha)\). Taking \(\alpha\) small, then the sublevel constant large, makes the final bound at most \(B_1+\epsilon\) by the quotient estimate in R366 §5. The logarithmic power exponent is unchanged.

## 2. A simultaneous zero lemma

We give the topological argument explicitly. Take \(r\ge1\) and a list of nonzero characters \(\alpha_j\in\mathbb Z^r,\ 1\le j\le N\), so that \(t^{\alpha_j}=\prod_i t_i^{\alpha_{ji}}\) for \(t\in\mathbb T^r\). Choose nonnegative integers \(n_i\) with \(\sum_i n_i=N\) such that the coefficient of \(\prod X_i^{n_i}\) in
\[
                           \prod_{j=1}^N\left(\sum_{i=1}^r\alpha_{ji}X_i\right)
\]
is nonzero. Such a term exists since the product polynomial is nonzero. Let \(X=\prod_i S^{2n_i+1}\), with the \(i\)-th circle multiplying every complex coordinate of the \(i\)-th sphere. Every collection of continuous functions
\[
               f_j:X\longrightarrow\mathbb C,\qquad
               f_j(tx)=t^{\alpha_j} f_j(x)                      \tag{TPC3}
\]
has a common zero. The empty list requires nothing.

Suppose otherwise. By compactness we may approximate by smooth functions and average each against its character to retain equivariance and the absence of common zeros. On each sphere let \(\theta_i=\Im\sum_\ell\bar z_\ell\,dz_\ell\), pulled back to \(X\), and put \(\omega_i=d\theta_i\). These forms are invariant. On the infinitesimal generator of circle \(a\), \(\theta_i\) evaluates to \(\mathbf1_{i=a}\) and \(\omega_i\) vanishes upon contraction. Call forms vanishing upon every such contraction horizontal. Their exterior products of total degree above \(2N\) vanish. Differentiating an invariant horizontal form preserves horizontality, by the formula for the Lie derivative.

Put \(\Omega_j=\sum_i\alpha_{ji}\omega_i\). On \(\{f_j\ne0\}\) the invariant one-form
\[
              b_j=\Im(df_j/f_j)-\sum_i\alpha_{ji}\theta_i
\]
is horizontal by (TPC3), and \(db_j=-\Omega_j\). Take invariant smooth cutoffs \(\chi_j\) supported inside these sets and equal to one on open sets which together cover \(X\). For example use smooth steps in \(|f_j|^2\) since their maximum is bounded below. Replace \(\Omega_j\) by \(\Omega_j+d(\chi_j b_j)\), extending the product by zero. Each new form vanishes on its designated open set, so the product of the new forms is zero. But the integral
\[
             \int_X \theta_1\wedge\cdots\wedge\theta_r
                       \wedge\Omega_1\wedge\cdots\wedge\Omega_N
\]
is unchanged by successive replacements. In each difference use Stokes. The other two-forms are closed, and differentiating any \(\theta_i\) gives horizontal degree \(2+1+2(N-1)>2N\) in the resulting term. The original integral is nonzero. Only the chosen exponent vector contributes by dimension, and each \(\theta_i\wedge\omega_i^{n_i}\) is a nonvanishing volume form. The latter assertion follows by unitary invariance and evaluation at \((1,0,\ldots,0)\). This contradiction proves the lemma, also when some spheres are circles.

## 3. Polynomial delays with continuous lifts

For fixed integers \(n_i\) and powers \(a_i\ge1\), choose for each \(i\) an axis \(x_i=z\) or \(w\). Write
\[
                  D=\sum_i a_i n_i,\qquad
                  \Lambda_D=[1+\log(1+D)]^\gamma .
\]
We construct continuous families \(Q_i\) of contractive disk polynomials on the respective spheres, and \(H,G\) on their product, with
\[
   1=FG+QH,\quad Q=\prod_i Q_i(x_i)^{a_i},\quad
   \|G\|_\infty\le C_{\epsilon,\gamma}\Lambda_D,\quad
   \|H\|_\infty\le s_0+\epsilon .                                \tag{TPC4}
\]
Here all the axes must coincide unless \(S_z\le1\), in which case both may occur. The column \(G\) is algebra-valued and \(H\) is polynomial-valued of a common finite degree, which may depend on the entire instance. Under \(t\in\mathbb T^r\), \(Q_i\) is multiplied by \(t_i\), \(H\) by \(t^{-a}\), and \(G\) is invariant. Continuity refers to the uniform norm.

Use the sphere of scalar polynomials \(p_i\) of degree at most \(n_i\) with Euclidean coefficient norm one. Following A011 §6 write \(p_i=B_{p_i}O_{p_i}\) with \(B_{p_i}\) finite Blaschke, \(O_{p_i}\) polynomial, zero-free in the disk and positive at zero. Reflect the interior zeros to do this. The outer factor depends continuously on the coefficients. Indeed \(|O_p|=|p|\) on the circle bounds the coefficients and determines every subsequential limit by Hurwitz and uniqueness. Boundary zeros of two possible limits cancel with identical orders by the modulus identity, and the ratio and its reciprocal then have modulus at most one by the maximum principle. Hence when \(p'\to p\), \(B_{p'}\to B_p\) uniformly on compact subsets of the **closed** disk off the finitely many boundary zeros of \(O_p\). Also \(B_{tp}=tB_p\).

For an integer \(J\ge2\) dilate \(B_p\) by \(\rho_J=1-1/J\), truncate at degree \(J^2\), and divide by \(1+\rho_J^{J^2+1}/(1-\rho_J)\). Use these polynomials for \(Q_i\). They are continuous in the sphere parameter, transform with the same character, and are contractive by the coefficient bound one. Along any sequence \(J\to\infty,\ p'\to p\) they converge to \(B_p\) uniformly on compact subsets off the indicated finite set. This avoids using uniform continuity of the undilated Blaschke family at degenerating boundary zeros.

We first verify existence of lifts in (TPC4) at every parameter for all sufficiently large \(J\), allowing slack for the continuous selection below. If \(S_z<1\) use a uniform algebra inverse. Otherwise argue by subsequences at fixed \(F,r,n_i,a_i\). For any convergent sequence of parameters and \(J\to\infty\), let \(Q_0\) be the product of the limiting Blaschke powers. Its total degree is at most \(D\). By R366 (DAG1) at target one,
\[
                1=FG_0+Q_0 H_0,\quad
      \|G_0\|_\infty\le C_{\epsilon,\gamma}\Lambda_D,\qquad
      \|H_0\|_\infty\le s_0+\epsilon/4 .
\]
For a constant \(Q_0\) use its reciprocal. For two axes with \(S_z=1\) one may simply multiply the one-axis identities at smaller slack. No coefficient in this bound depends on the number of distinct boundary zeros lost in the limit.

Let \(E_J=(Q_0-Q)H_0\). Its sup norm is at most \(2(s_0+\epsilon/4)\) and it tends uniformly to zero on the torus outside any fixed neighborhoods of finitely many vertical and horizontal circles. We explain the correction since it is needed for discontinuous polynomial tests. For a finite exceptional list of \(z\)-values \(\xi\) and an arbitrary \(\tau>0\), use disk-algebra inverses \(U_\xi(w)\) of \(F(\xi,w)\) with bound \(C_{m,\delta}\). This follows from the one-variable disk theorem and radial approximation as in R370 §2. In disjoint arcs about these values the pairing errors are at most \(\tau\) by continuity. With analytic peaks \(b_\xi(z)=((1+\bar\xi z)/2)^l\), take \(l\) so large that the sum of the absolute tails outside their respective arcs is less than \(\tau\) at every point. Then \(Z=\sum b_\xi U_\xi\) has norm at most \(2C_{m,\delta}\) for \(0<\tau<1\). On smaller neighborhoods of each exceptional value, \(|1-FZ|\le C_{m,\delta}'\tau\), using \(b_\xi(\xi)=1\). Construct \(W\) likewise for the \(w\)-axis, with zero column for an empty list. The column \(T=Z+(1-FZ)W\) is uniformly bounded independently of both counts and has \(|1-FT|\le C_{m,\delta}''\tau\) near the union. Thus
\[
                   E_J=F\{T E_J+V(1-FT)E_J\}
\]
for a fixed individual algebra inverse \(V\) of \(F\). Choose \(\tau\) sufficiently small for that inverse, then \(J\) large along the subsequence. The second column in braces has norm at most one by the torus bound. Add both terms to \(G_0\) and retain \(H_0\). This proves the asserted uniform budget along every such subsequence, hence for all parameters for all sufficiently large \(J\) by compactness. The aperture of the arcs and the final degrees are unrestricted.

Fix such a \(J\). At each parameter replace its \(H_0\) by a sufficiently close polynomial and solve with the same polynomial on a neighborhood by adding \(V(Q_{\rm center} H_0-Q H_{\rm poly})\) to the column for the center. The added cost can be made below one and the polynomial norm at most \(s_0+\epsilon\). Combine finitely many choices by a continuous partition of unity in the parameters. This preserves the identity and the bounds. Finally average \(G(tx)\) and \(t^a H(tx)\) in the parameter torus, where \(x\) now denotes the parameter tuple. The identity for \(tx\) ensures the averaged pair still solves (TPC4) at \(x\). This gives the desired transformation laws, with no further degree cost.

## 4. Enforcing the conditions

In (TPC1) set \(r=k-1,\ a_i=1,\ u_i=Q_i\) for \(i<k,\ u_k=H\). A monomial with net powers \(c_i\) has character \((c_i-c_k)_{i<k}\), nonzero in every permitted case. Choose the sphere dimensions by §2 for these characters, then make the families of §3 with \(D=N\). The tests are continuous on the parameter space because all polynomial degrees here are bounded on that space. Apply (TPC3). This proves (TPC1) and the more general version for net powers. It also proves (TPC2) by multiplication.

We will also use the following consequence. With general powers \(a_i\), one may prescribe \(N\) continuous scalar zero tests with nonzero characters on \(Q_1,\ldots,Q_r,H\), including nonanalytic tests, as long as the characters are fixed before selecting the sphere dimensions. The budget uses \(D\le N\max_i a_i\). In particular invariant factors such as a polynomial in \(QH\) do not change the character of any test. These claims require no estimate on the degrees of the testing polynomials.

## 5. Bounded cuts with exact tests and large lists

Assume \(S_z\le1\) and write
\[
       D_F(\nu)=\sup_{\|Y\|_\infty\le1}
                    \left|\int FY\,d\nu\right|,\qquad Y\in A^m.
\]
Fix \(\gamma>0,\ q\ge2,\ 0<\epsilon<1/4\). For some \(c>0\) depending only on the fixed data, and all sufficiently small \(\lambda>0\), set
\[
                        B=\exp(c\lambda^{-1/\gamma}).
\]
Take up to \(B\) probabilities \(\nu^a\) on the **closed bidisk**, all with \(D_F(\nu^a)\le\lambda\) for the same parent. For each probability prescribe up to \(\exp(B)\) Borel, Hilbert-valued functions \(f\) of second norm at most one, in arbitrary finite dimensions. Separately prescribe up to \(B\) arbitrary complex linear functionals \(\ell\) on the analytic polynomials. Then there are scalar analytic polynomials \(W_1,\ldots,W_q\) and a Borel partition \(E_1,\ldots,E_q\) such that
\[
 \boxed{\begin{gathered}
    \sum_j W_j=1,\qquad \Re W_j>0,\qquad
            |\Im W_j|\le\epsilon\Re W_j
                           \quad\text{on the closed bidisk},\\
    \int W_j\,d\nu^a=1/q,\qquad \ell(W_j-1/q)=0,\\
    \sum_j\|W_j-1_{E_j}\|_{2,\nu^a}\le\epsilon,\qquad
    \left\|q\int_{E_j} f\,d\nu^a-\int f\,d\nu^a\right\|
                     \le\epsilon .
 \end{gathered}}                                                  \tag{TPC5}
\]
Include \(f=1\) for every law. All conclusions hold simultaneously. The partition may depend on just the first coordinate or just the second. Alternatively one can use both axes. The intermediate construction then gives two separate coordinate labels whose **joint** finite law is close in total variation to the product of the two discrete uniform laws, on each probability.

Under a relative hypothesis as in R370 (BCN2) on any of these probabilities, all of R370 (BCN3) and §4 apply on it, with its own relative first-norm constant. In particular the measures \(q\Re W_j\,d\nu^a\) are positive probabilities averaging exactly to \(\nu^a\). The alternative polynomials \(W_j/\|W_j\|_{2,\nu^a}\) have sup norm at most \((1+\epsilon)\sqrt q\). For these consequences use (TPC5) first at smaller error depending only on \(q,\epsilon\), since R370 §4 uses each test separately with uniform bounds. No relative conclusion is inferred from \(D_F\) alone.

There is an exact finite-dimensional consequence. Suppose a law \(\nu\) in the list satisfies \(|\int FY\,d\nu|\le\lambda_0\int |Y|\,d\nu\) on all algebra columns. Before the construction choose a subspace \(\mathcal V\subset A^m\) of dimension at most \(B\). For every color we can retain the **same constant \(\lambda_0\)** on \(\mathcal V\) for \(d\sigma_j=q\Re W_j\,d\nu\), using one of the available exact tests per dimension. Indeed Hahn–Banach in the first norm gives a measurable row \(E\) of essential sup norm at most \(\lambda_0\) with \(\int(F-E)Y\,d\nu=0\) on all algebra columns. Use the tests \(P\mapsto\int P\,\overline{(F-E)Y}\,d\nu\) on a basis of \(\mathcal V\). Their values at one vanish. By (TPC5), \(\int\bar W_j(F-E)Y\,d\nu=0\) on \(\mathcal V\). The same equality with \(W_j\) holds by the original annihilation, so \(\int FY\,d\sigma_j=\int EY\,d\sigma_j\) on that space. Neither a norm bound on the basis nor any regularity of \(E\) is required. Several laws and subspaces may share the total exact test budget.

### A common collection of fine cells

Use \(p=1\) or \(2\) axes. Let \(b=q\lceil B^2\rceil\), \(M=b^4\). On \(\mathbb T^p\) use the \(b^p\) half-open cells \(C\) obtained by dividing each circle into \(b\) equal arcs. In §3 take \(r=p,\ a_i=M\) on the selected distinct axes, at small slack \(\xi>0\). Write
\[
       V=H/(1+\xi),\qquad T=V\prod_i Q_i^M=(1-FG)/(1+\xi).
\]
Thus \(|V|,|Q_i|,|T|\le1\). Choose a fixed polynomial \(\beta\) with \(\beta(0)=0,\ \beta(1)=1\) and distance at most \(\eta\) from \([0,1]\) on the closed disk, for arbitrarily small fixed \(\eta>0\). See R370 §2 for the approximation of \(1-(1-t)^\theta\). Put \(\beta_1(t)=\beta(t)/t\), a polynomial of disk norm at most \(1+\eta\) by the maximum principle.

For all nonzero integer vectors \(d\) with \(|d_i|\le M\) impose the equations
\[
 \begin{split}
    &\int \prod_i Q_i^{d_i^+}\bar Q_i^{d_i^-}\,d\nu^a=0,\\
    &L\left(\beta_1(T)V\prod_i Q_i^{M+d_i}\right)=0
           \quad\text{for }L=\ell\text{ or }L(g)=\int g\,d\nu^a .
 \end{split}                                                       \tag{TPC6}
\]
Here \(d_i^\pm=\max(\pm d_i,0)\). Each test transforms with the **same nonzero character \(d\)** in both lines, since \(T\) is invariant and \(V\) has character \((-M,\ldots,-M)\). Apply §§2–4 to the entire list, size \(N\le3B(2M+1)^p\), so \(D=MN\). Both \(N,D\) are at most fixed powers of \(B\) for \(B\) large. Consequently
\[
    \int(1-\Re T)\,d\nu^a
          \le \xi+C_{\xi,\gamma}\lambda[1+\log(1+D)]^\gamma
          \le \xi+C'_{\xi,\gamma}c^\gamma                        \tag{TPC7}
\]
eventually. At fixed \(\eta,\beta\), the right side can be made arbitrarily small, first choosing \(\xi\), then \(c\), then taking \(\lambda\) small. In particular \(T\) is close to 1 in second norm, since \(|1-T|^2\le2(1-\Re T)\).

Use \(\theta_i=Q_i/|Q_i|\) as the physical circle labels with value one at zero, and write \(D_C=\{\theta\in C\}\). Let \(A_0\) be the good set where \(1-|Q_i|\le1/M\) for every \(i\). On its complement \(|T|\le e^{-1}\), so its omitted mass is arbitrarily small by (TPC7). There is a constant \(C_p\) independent of all choices such that
\[
      \nu^a(A_0\cap D_C)\le C_p b^{-p},\qquad
      \nu^a(A_0\cap\{\theta\text{ within }b^{-2}
                   \text{ of any grid boundary}\})\le C_p/b .    \tag{TPC8}
\]
To see this, given a physical point sample independent phases with Poisson laws centered at the \(Q_i\), taking point masses on the circle. Add independent angular increments with the Fejér kernel of degree \(M\) on each axis. The resulting phase vector has **exactly** product Haar law under each \(\nu^a\), by the first line of (TPC6) and the finite Fourier support. Conditional on the good set pointwise, the probability of final angular distance above \(b^{-2}\) from \(\theta\) in any axis is \(O_p(b^2/M)\). Indeed the Poisson density at angle \(t\ne0,\ |t|\le\pi\) from its center direction is at most \(C(1-|Q_i|)/t^2\) there, and the Fejér density is at most \(C/(Mt^2)\). Integrate outside half the threshold. On the good set, membership in any cell thus puts the final phase in its \(b^{-2}\) enlargement with conditional probability at least \(1/2\) eventually. The same applies to the boundary strips with doubled width. Their Haar measures give (TPC8). The probability that the final cell differs from the physical one is at most the bad mass plus \(O_p(1/b)\), proving the joint total variation assertion with arbitrarily small tolerance.

### Analytic weights for all the cells at once

Write \(f_C\) for the convolution of \(1_C\) with the product Fejér kernel of degree \(M\), and put
\[
      P_C(y)=\sum_{|d_i|\le M}\widehat f_C(d)
                         \prod_i y_i^{M+d_i},\qquad
      Z_C=\frac{1-\beta(T)}{b^p}+\beta_1(T)V P_C(Q).
                                                                    \tag{TPC9}
\]
These are polynomials with \(\sum_C Z_C=1\), since \(\sum_C f_C=1\). Every prescribed functional, including integration on every law, annihilates \(Z_C-b^{-p}\) by (TPC6), since the constant coefficient of \(f_C\) is \(b^{-p}\).

At every point of the closed bidisk the list \(Z=(Z_C)\) lies within \(2\eta\) in first norm of a probability vector. Indeed view \(Q_i,V\) as independent complex disk variables. On their distinguished torus
\[
                 Z_C=(1-\beta(T))b^{-p}+\beta(T) f_C(Q).
\]
Replace \(\beta(T)\) by the nearest point of the real segment. This gives the claim there, and Poisson averaging gives it everywhere by convexity. In particular \(\sum |Z_C|\le1+2\eta\).

There is also **summed** second-mean control. For any desired \(e>0\), the choices above may ensure
\[
             \left\|\sum_C |Z_C-1_{D_C}|\right\|_{2,\nu^a}\le e
                                \quad\text{for every }a.         \tag{TPC10}
\]
Here are details to keep the growing number of cells out of the error. Every scalarization \(\sum_C t_C P_C,\ |t_C|\le1\), has polydisk norm at most one by its torus values. Its derivative in each coordinate has norm at most \(C M\), by the one-variable Cauchy estimate at radius \(1/M\) and polynomial growth at most \((1+1/M)^{2M}\) on that larger disk. The growth bound follows by applying the maximum principle to the reversed polynomial. Taking the supremum over the \(t_C\) gives
\[
     \sum_C |P_C(Q)-P_C(\theta)|
          \le C_p\min(1,M\max_i(1-|Q_i|))
          \le C'_p(1-|T|).
\]
The last inequality uses \(|T|\le\min_i |Q_i|^M\). The same estimate holds for the monomial \(\prod_i y_i^M\). Since \(P_C(\theta)=(\prod_i\theta_i^M) f_C(\theta)\), equation (TPC9) gives
\[
         \sum_C |Z_C-f_C(\theta)|
           \le 2|1-\beta(T)|+C_p(1+\eta)(1-|T|).
\]
This is arbitrarily small in second mean by (TPC7) and continuity at one. Off the bad set and boundary strips in (TPC8), the summed distance between \(f_C(\theta)\) and the cell indicators is at most \(C_p b^2/M\) by the Fejér tail estimate. Everywhere it is at most two. This proves (TPC10). The cell construction has exact prescribed moments and small aggregate error before any coloring.

## 6. Simultaneous balance by coloring

Group the \(b^p\) cells in arbitrary disjoint blocks of \(q\). Independently in each block assign the colors \(1,\ldots,q\) by a uniform random permutation. Thus each color has exactly the same number of cells. Let \(E_j\) be the union of cells of color \(j\) on the physical law. For one test \(f\), one law \(\nu\) and one color put \(v_C=\int_{D_C\cap A_0}f\,d\nu\). Then
\[
     \sum_C\|v_C\|^2\le C_p b^{-p},\qquad
     X=q\sum_{C\text{ of color }j}v_C-\sum_C v_C,\qquad
     \mathbb E X=0,\quad \mathbb E\|X\|^2\le q C_p b^{-p}.
\]
The first bound follows by Cauchy–Schwarz and (TPC8). The last follows by independence and the second moment in each block before centering. Changing the permutation in block \(I\) changes \(\|X\|\) by at most \(c_I=2q(\sum_{C\in I}\|v_C\|^2)^{1/2}\). For fixed \(u>0\),
\[
       \Pr\{\|X\|-\mathbb E\|X\|>u\}
          \le \exp\left(-2u^2/\sum_I c_I^2\right).
\]
Indeed successive conditional expectations have increments of conditional mean zero in intervals of length at most \(c_I\). Their conditional log moment generating functions at \(t\) are at most \(t^2 c_I^2/8\), since the second derivative is a tilted variance at most \(c_I^2/4\). Iterate and optimize exponential Markov. Zero total bound means a constant variable. Hence a failure above any fixed tolerance costs at most \(\exp(-c_{u,q,p} b^p)\) eventually, using the second moment to control the mean. The bad set contributes at most \((q+1)\nu(A_0^c)^{1/2}\) to the physical balance error, deterministically. Choose it small by (TPC7). A union bound over \(qB(\exp(B)+1)\) tests and colors leaves a successful coloring for large \(B\).

Sum the \(Z_C\) by color to get \(Z_j'\). These polynomials sum to one, and every designated functional annihilates \(Z_j'-1/q\) by the exact color counts. The first-norm discrepancy from a probability vector is at most \(2\eta\) everywhere. Set
\[
                     W_j=(1-\alpha) Z_j'+\alpha/q .
\]
Then \(\Re W_j\ge\alpha/q-2\eta,\ |\Im W_j|\le2\eta\). First choose \(\alpha\) sufficiently small for the prescribed errors, then \(\eta\) sufficiently small for the sector and positivity, then the cutoff \(\beta\). Use (TPC7) at the needed slack for the good set and (TPC10), choosing \(\xi,c\) and then the threshold on \(\lambda\) in that order. The summed second-norm error for the fixed \(q\) colors is at most \(q e+q\alpha\) by (TPC10) and comparison with the indicators. This proves (TPC5).

## 7. Synthesis control with short lists

We return to the general hypotheses of §1, including the one-axis variant. The following gives another proof of R373 (FLP1)–(FLP2). It also gives **length \(O(h)\)** for a squared synthesis bound \(1/h\), independently of the number \(n\) of linear conditions per side and the target dimension. The cost is
\[
                       C_{\epsilon,\gamma}
                     [1+\log(1+n+h)]^\gamma                      \tag{TPC11}
\]
for positive integers \(n,h\). The squared pointwise bounds on both lists are \(L=s_0+\epsilon\). One may prescribe different probabilities \(\pi_1,\pi_2\) on the closed bidisk for the two synthesis bounds.

Specifically let \(p\in A^d,\ \|p\|_\infty\le1\), and require \(u_j\in Y\subset A,\ v_j\in Z\subset A^d\), each subspace of codimension at most \(n\). First assume \(p\) polynomial. Take one variable delay \(Q\) and \(a_1=M=\lceil L h\rceil\) in §3 so \(1=FG+Q^M H,\ \|H\|_\infty\le L\). For \(1\le j\le M\) set
\[
          u_j=\sqrt{L/M}\,Q^j,\qquad
          v_j=\frac{H Q^{M-j}p}{\sqrt{LM}} .                    \tag{TPC12}
\]
Impose membership in the indicated subspaces on every such term, and \(\int Q^j d\pi_i=0\) for both laws throughout this range. The test characters are \(j,-j,j\), respectively. The number of tests is at most \(2M(n+1)\), giving (TPC11) since \(D\le 2M^2(n+1)\). The product sum is \(Q^M H p\). Thus the correction array consists of \(G_i p\), bounded in flattened norm by the same cost. The squared pointwise bounds follow by summation.

For either probability \(\pi\), the map
\[
            (c_j)_{j=0}^M\longmapsto\sum_{j=0}^M c_j Q^j
                             \quad\text{into }L^2(\pi)
\]
is contractive. Indeed average the Poisson measures centered at \(Q\) under \(\pi\). Their mixture has the first \(M\) moments zero, so the corresponding monomials on the circle are orthonormal there. Take the conditional mean to recover the display. Multiplication by \(Hp\) has norm at most \(L\), so both squared synthesis bounds in (TPC12) are at most \(L/M\le1/h\), even on both laws. If \(d=1,\ Y=Z\), use instead the identical lists consisting of \((u_j+v_j)/2\) and \(i(u_j-v_j)/2\) for all \(j\). Their square sum is the product sum. The pointwise squared norm is the average of the original two, and the synthesis bound follows from the scaled unitary change on the concatenated list. This gives at most \(2M\) terms.

For a general \(p\) approximate uniformly by a contractive polynomial column, by approximation and scalar rescaling. Correct the target difference by multiplying it by a fixed individual algebra inverse of \(F\), choosing the approximation so this costs at most one. This leaves the factors polynomial and is legitimate even when the constraints are defined only on polynomials. The same correction works with a matrix target in operator norm.

For example the scalar square representation of one can now have \(O(n)\) entries at the cost in R373 with synthesis bound \(1/n\). If \(\pi\) is such that the budget times \(D_F(\pi)\) is at most \(1/2\), at least \(n/2\) entries are necessary for this particular conclusion. Indeed \(1=FG+\sum_j u_j^2\) gives \(\sum_j\int |u_j|^2d\pi\ge1/2\), and each summand is at most \(1/n\). There is no claim of an unconditional supply of laws meeting this smallness requirement at every \(n\).

The short-list construction also combines with arbitrarily many middle factors. In (TPC12) replace \(Q\) by \(Q_1\), and in (TPC4) take \(a_1=M,\ a_i=1\) for \(2\le i<k\), all on one coordinate. Insert the common contractive factors \(Q_2,\ldots,Q_{k-1}\) between \(u_j\) and \(v_j\) in each summand. The sum of these \(k\)-fold products is exactly \((1-FG)p\). For each fixed \(j\), a proper nonempty subproduct has nonzero character. Indeed the first and last factors have characters \(j e_1\) and \(-j e_1-\sum_{i=2}^{k-1}e_i\) while each middle factor has character \(e_i\). Therefore up to \(n\) tests of arbitrary such subproducts **per summand** can be imposed, alongside the endpoint constraints already imposed. Fixed compatible matrix coefficients in the products being tested are allowed by pullback. At most \(M(3n+2)\) conditions and \(D\le M^2(3n+2)\) suffice. There is no dependence on \(k\) in (TPC11) or the endpoint synthesis bounds. For middle factors acting separately on the summands, the associated diagonal operator is contractive.

## 8. Arbitrary matrix rank with operator bounds

For \(P\in A^{d\times e}\) of pointwise operator norm at most one and \(Y\subset A^d,\ Z\subset A^e\) of codimensions at most \(n\), there is a factorization
\[
 \begin{split}
     P&=\sum_{i=1}^m F_i G_i+U V^{\mathsf T},\qquad
     \sup_x\left(\sum_i\|G_i(x)\|_{\rm op}^2\right)^{1/2}
                    \le C_{\epsilon,\gamma}[1+\log(1+n+h)]^\gamma,\\
     \|U\|_{\infty,{\rm op}},\ \|V\|_{\infty,{\rm op}}
          &\le L,\qquad
       \int U^*U\,d\pi_1\le h^{-1}I,\qquad
       \int V^*V\,d\pi_2\le h^{-1}I .                            \tag{TPC13}
 \end{split}
\]
Here \(L=s_0+\epsilon\), \(G_i\) are algebra matrices, and the columns of \(U,V\) are polynomials belonging to \(Y,Z\), respectively. The synthesis norm uses the full Euclidean output at each point, with no normalized trace. The common column count is at most \(C_L h\min(d,e)\). If \(P=P^{\mathsf T},\ Y=Z\), one can take \(U=V\). The bound \(L\) here is on the norms, hence \(L^2\) on their squares. In particular the squared bounds can be made arbitrarily close to one under \(S_z\le1\). No added dimension occurs in the budget.

For the proof write \(P=A C^{\mathsf T}\) with \(A,C\) contractive polynomial matrices having \(r\) columns, first for polynomial targets. Use \(A=P,\ C=I\) or the transposed choice for \(r=\min(d,e)\). In the symmetric case take
\[
         A=C=\left[(I+P)/2,\ i(I-P)/2\right].
\]
Then \(AA^{\mathsf T}=P\) and \(AA^*=(I+PP^*)/2\le I\). We give the construction for general such \(A,C\).

If \(r\le n\), use a single scalar square representation \(1=Fg+b^{\mathsf T}b\) of §7 with synthesis bound squared \(1/h\) on both laws. For each entry \(b_j\) impose all the constraints on every column of \(b_j A,b_j C\), costing at most \(2nr\le2n^2\) tests per entry. Then \(U=[b_j A]_j,\ V=[b_j C]_j\) and \(G_i=g_i P\) suffice. Their operator norms are bounded by \(\sqrt L\) for the two factors, and the synthesis estimate follows by applying the scalar one to each input component, then multiplying by \(A,C\). The length is at most \(C_L h r\). We now suppose \(r>n\).

Take a scalar square representation at target one from §7, with no subspace conditions, on both laws, and squared synthesis bound \(1/h'\) where \(h'=\lceil (1+L)h\rceil\). Write it as
\[
               1=F g_0+b^{\mathsf T}b,\qquad
                        |b|^2\le L .
\]
Put \(A_0=[b_j A]_j,\ C_0=[b_j C]_j\), concatenating blocks horizontally. Then \(A_0 C_0^{\mathsf T}=(b^{\mathsf T}b)P\), and the squared synthesis bounds of \(A_0,C_0\) are at most \(1/h'\) by applying the bound of \(b\) separately to each of the \(r\) input components and then multiplying by the contractions. Also \(A_0 A_0^*\le L AA^*\) and likewise for \(C_0\).

On the common real coefficient space of the columns impose \(A_0 v\in Y,\ C_0 v\in Z\). These conditions cost at most \(4n\) real dimensions. Choose real isometric matrices \(J,K\) onto the resulting subspace and its orthogonal complement, respectively, so
\[
            JJ^{\mathsf T}+KK^{\mathsf T}=I,\qquad
                         r_0=\operatorname{rank} K\le4n.
\]
Keep the paired blocks \(A_0J,C_0J\). For the remaining \(r_0\) columns \(A_1=A_0K,\ C_1=C_0K\), make a second scalar square representation
\[
                     1=Fg_1+b'^{\mathsf T}b'
\]
with the same bounds on both laws. Require each entry of \(b'\) to belong to the scalar subspace of polynomials \(u\) for which all columns of \(u A_1\) belong to \(Y\) and all columns of \(u C_1\) belong to \(Z\). This costs at most \(2n r_0\le8n^2\) complex conditions, which still gives the order (TPC11). When \(r_0=0\) omit this step. Set
\[
        U=[A_0J,\ (b'_j A_1)_j],\qquad
        V=[C_0J,\ (b'_j C_1)_j].
\]
Real coefficients ensure that the transpose gives the desired splitting. Direct multiplication gives
\[
          U V^{\mathsf T}=(1-Fg_0)P-(Fg_1) A_1 C_1^{\mathsf T}.
\]
Hence \(G_i=(g_0)_iP+(g_1)_i A_1 C_1^{\mathsf T}\), and \(\|A_1 C_1^{\mathsf T}\|_{\rm op}\le L\) gives the required cost. Pointwise
\[
        UU^*\le L A_0 A_0^*\le L^2 AA^*,\qquad
        VV^*\le L^2 CC^* .
\]
The new second block of \(U\) has squared synthesis norm at most \(L/h'\), since \(\|A_1\|_{\infty,{\rm op}}\le\sqrt L\) and \(b'\) has the scalar synthesis bound on each component. The kept block has squared norm at most \(1/h'\). Cauchy–Schwarz across the two blocks gives \((1+L)/h'\le1/h\), and the same proof works for \(V\). The length bound follows from §7 and \(r_0\le4n<4r\). For arbitrary targets apply the final correction of §7, taking a symmetric polynomial approximation when needed. This proves (TPC13).

The same conditional length check as in §7 now gives at least \(dh/2\) columns for \(P=I_d\) and \(\pi_1=\pi_2=\pi\) if the correction budget times \(D_F(\pi)\) is at most \(1/2\). Indeed use the trace of the identity. The scalar column of traces of \(G_i\) has sup norm at most \(d\) times the budget. Thus \(d/2\le\Re\int\operatorname{tr}(UV^{\mathsf T})\,d\pi\), while Cauchy–Schwarz and the two synthesis bounds make the right side at most the common column count divided by \(h\).

## 9. Checks and limits

On reviewing R373 (FLP1)–(FLP7), the use of different penalties and polar pairs is consistent with the stated transpose convention. The two orthonormal lists permit a common **real** coefficient restriction after polynomial approximation, costing \(4n\) dimensions. The cross-block synthesis estimates use Cauchy–Schwarz after stacking with square roots of the convex weights. In the last separation the radius \(\kappa\) gives the needed lower threshold on \(s\) there. Exact correction uses only an individual inverse after a finite number of rounds. We found no extra continuity or dimension assumption needed for those steps. The independent proof here uses scalar power transfers and the sphere argument.

Neither the full product nor any invariant test of that product is forced to vanish by §2. In (TPC5) the analytic weights are bounded even for very large lists, but the sector tolerance is chosen before the final smallness threshold on the laws. Relative first-norm control of order \(o(\lambda)\) for unrestricted outputs is still missing. Also a polynomial family having many zero moments under a law with \(D_F\) small does not remove the need to handle singular mass at finer scales. A next test is to apply the exact mixed moments of (TPC6) conditionally on fixed comparison functions and to seek a covering of the physical law by cells carrying a uniform inverse budget. No full corona result follows here.
