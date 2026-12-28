# R380. Positive tilts with relative cost and common moments

27 December 2026, endpoint. Working proof. Starting with a relative first-norm law, we obtain a very large family of positive laws on the same space. **All** algebra columns pass the relative test for every new law. At the non-strict endpoint the relative constant increases by an arbitrarily small fixed *factor*, even for unbounded lists of columns. The laws have one common set of prescribed moments and occupy nearly disjoint parts of the space. We use the continuous one-axis lift of [R374 (TPC4)](2026-12-27-r374-single-products-exact-moments-and-bounded-balanced-cuts.md), a finite cyclic action and a convex minimization in the analytic closure. In particular, we test the centered **whole products** at the end of the minimization. Their common moment value is a variable of the construction.

## 1. Statement

Use \(A=A(\mathbb D^2)\), fixed \(m,\delta\), the Euclidean norms and parents \(F\in A^{1\times m}\) with \(\delta\le |F|\le1\) throughout the closed bidisk. Write \(s_*=\max(1,S_z(m,\delta))\). Fix
\[
 \gamma>1-\frac2\pi\arcsin(1/s_*),\qquad L>s_*,\qquad
 0<\beta<1/L,\qquad \alpha=1-\beta,\qquad 0<\theta<1-\beta L,\qquad
 d=\frac{1-\theta-\beta L}{\alpha L}.
\]
Thus \(0<d<1\). Use total variation norm with full mass. Fix an integer \(q\ge2\). For all sufficiently small \(\lambda>0\) take
\[
      B=q\left\lfloor q^{-1}\exp(c\lambda^{-1/\gamma})\right\rfloor,
       \qquad K=B^2 ,
\]
where \(c>0\) and the threshold depend only on the fixed parameters. Allow up to \(B\) probabilities \(\nu\) on the closed bidisk for the **same** parent. Each must have the property of [R369 (DNP1)](2026-12-27-r369-bounded-columns-and-nearly-disjoint-witnesses-on-the-same-law.md) at its own \(\lambda_\nu\le\lambda\),
\[
       \left|\int FY\,d\nu\right|\le\lambda_\nu\int |Y|\,d\nu
                    \qquad(Y\in A^m).                            \tag{VCT1}
\]
This includes the norming laws in [R367 §1](2026-12-27-r367-large-nearly-real-subspaces-of-every-norming-law.md). For each law prescribe up to \(B\) bounded complex Borel functions \(f\), with no common bound required.

There is **one** Borel partition \(D_1,\ldots,D_K\), depending only on a chosen coordinate, with the following conclusions simultaneously. For each \(\nu\) there are positive measures \(\mu_i\ll\nu\) and a probability \(\rho=\sum_i\mu_i\), depending on \(\nu\), such that
\[
 \boxed{\begin{aligned}
    &\mu_i(1)=1/K,\qquad
           K\int f\,d\mu_i=\int f\,d\rho &&\text{for every prescribed }f,\\
    &\left|\int FY\,d\mu_i\right|
             \le\beta^{-1}\lambda_\nu\int |Y|\,d\mu_i
                                       &&(Y\in A^m),\\
    &\sum_i\|\mu_i-1_{D_i}\rho\|_{\rm TV}\le C_d B^{-2},\\
    &\|\rho-\nu\|_{\rm TV}
       \le 2\sqrt{2(1-d^2)}+2(1-d^2),\qquad
                    \|\rho\wedge\nu\|\ge \beta d^4/4 .
 \end{aligned}}                                                   \tag{VCT2}
\]
Here \(\rho\wedge\nu\) uses the lesser density. The cost in the second line applies to every positive combination, including combinations chosen after seeing all the measures. Each of the probabilities \(K\mu_i\) therefore requires first-norm cost at least \(\beta/\lambda_\nu\) for exact division. The third line uses a **sum**, so for instance all except an \(O_d(B^{-1})\) fraction of the probabilities \(K\mu_i\) have mass at least \(1-B^{-1}\) on their respective disjoint \(D_i\).

For \(X=\overline A^{L^2(\nu)}\), there are \(C_i\in X\) with
\[
 \begin{split}
    &\int a\,d\mu_i=\int a C_i\,d\nu\quad(a\in A),\qquad
              \beta|C_i|\le d\mu_i/d\nu,\\
    &\Big\|\sum_i C_i-1\Big\|_{2,\nu}\le\sqrt{d^{-4}-1},\qquad
      \Big\|\sum_i t_i C_i\Big\|_{2,\nu}^2
                   \le\frac{\sum_i |t_i|^2}{\alpha d^2 K}.
 \end{split}                                                       \tag{VCT3}
\]
Up to \(B\) additional continuous complex linear functionals on \(X\) per law can have **exactly equal** values on the \(C_i\). In particular, these test centered products representing entire tilted functionals. They do not prescribe the value on \(\sum_i C_i\).

If \(S_z\le1\), take any \(\gamma>0\). For any fixed \(\epsilon>0\), choose \(\beta\) close enough to one that \(\beta^{-1}\le1+\epsilon\), then \(L\) close to one and \(\theta\) small enough that the variation upper bound and the first norm bound in the second line of (VCT3) are below \(\epsilon\). All choices precede the threshold on \(\lambda\). In particular this gives positive tilts with relative first-norm constant \((1+\epsilon)\lambda_\nu\), at the price of changing the barycenter within \(\epsilon\) in variation. Compare [R370 (BCN3), (BCN7)](2026-12-27-r370-bounded-scalar-cuts-on-the-original-norming-law.md) and the exact finite-subspace conclusion of R374 §5. The densities here may be unbounded. Without \(S_z\le1\) the factor \(\beta^{-1}\) can still be any fixed number above \(s_*\), with a lower bound on common mass.

Section 6 sharpens these assertions for every individual cell. In §7 we allow further lists of \(\exp(B)\) Hilbert-valued tests **after** this construction. For those tests the balance is approximate, with exact balance retained on the earlier lists.

## 2. A positive law with an analytic representative

Fix \(\nu\), and let \(Z\) be a bounded algebra function. Minimize over the complex Hilbert space \(X\), viewed as a real space,
\[
     \Phi_Z(U)=\frac\alpha2\int |U|^2d\nu+
            \beta\int |Z||U|\,d\nu-\Re\int ZU\,d\nu .
                                                                    \tag{VCT4}
\]
There is a unique minimizer \(T=T(Z)\). Indeed this continuous functional is coercive and strongly convex with parameter \(\alpha\). The midpoint inequality makes a minimizing sequence Cauchy. Moreover \(\Phi_Z(U)-\Phi_Z(T)\ge\alpha\|U-T\|_2^2/2\) by using convex combinations with \(T\) and passing to a one-sided derivative of the quadratic bound. The minimizer depends continuously on \(Z\) in second norm. On a bounded set of \(Z\)'s the minimizers are bounded by coercivity, and the functionals vary uniformly on bounded sets of \(U\) by Cauchy–Schwarz. Apply the last strong convexity bound.

Define
\[
         w=\alpha|T|^2+\beta|Z||T|,\qquad P=ZT.
\]
For every algebra function \(a\), the curve \((1+t a)T\) lies in \(X\). At real \(t=0\) differentiate (VCT4) along this curve and then use \(ia\) in place of \(a\). The derivative of the absolute value term uses \(|T||1+t a|\), which also works where \(T=0\). Boundedness of \(a\) gives domination. It follows that
\[
          \int a w\,d\nu=\int aP\,d\nu,\qquad
          w\ge\beta|P|,\qquad
          \Phi_Z(T)=-\frac\alpha2\|T\|_2^2 .                       \tag{VCT5}
\]
In particular
\[
    \|T\|_2^2\le\int |Z||T|\,d\nu,\qquad
    \|T\|_2^2\le\int w\,d\nu\le\|Z\|_2\|T\|_2.
\]
The first inequality follows from the identity at \(a=1\) after subtracting the term with coefficient \(\beta\). The maps to \(w\in L^1(\nu)\) and to \(P\in X\) are continuous when \(Z\) varies in the uniform norm.

From (VCT1) and (VCT5),
\[
       \left|\int FY w\,d\nu\right|
          =\left|\int FY P\,d\nu\right|
          \le\lambda_\nu\int |Y||P|\,d\nu
          \le\frac{\lambda_\nu}{\beta}\int |Y|w\,d\nu .            \tag{VCT6}
\]
Indeed \(P\in X\) since \(Z\in A\). Approximate \(P\) in second norm by algebra elements and multiply by the given bounded \(Y\) to use (VCT1). This extension does not require a common sup bound for a varying family of \(Y\)'s. No invertibility of \(T\) or pointwise derivative at a zero of \(T\) has been used.

## 3. The finite cyclic zero argument

We give the topological detail because the tests of the variational output need not be homogeneous under a full circle. For a prime \(p\), put \(\omega=e^{2\pi i/p}\). Suppose \(N\ge1\) complex continuous functions on the unit sphere of \(\mathbb C^{N+1}\) satisfy
\[
                 f_j(\omega x)=\omega^{a_j} f_j(x),\qquad
                             1\le a_j\le p-1 .
\]
They have a common zero. Otherwise normalize their vector to length one. On the equator \(\mathbb C^N\times\{0\}\) it gives a self-map \(u\) of \(S^{2N-1}\) of degree zero, since the sphere there contracts in the larger sphere. Compare with
\[
                 v(z)= (z_j^{a_j})_{j=1}^N/
                                      |(z_j^{a_j})_{j=1}^N|.
\]
This has degree \(\prod_j a_j\). For example, the map before normalization has a unique zero at the origin, whose local degree is computed by a sufficiently small regular value with all entries nonzero. There are \(\prod_j a_j\) preimages near zero, all with positive real Jacobian determinant. The normalized boundary map has this degree by the degree formula.

Here are details that the two degrees agree modulo \(p\). Smooth \(u\) by uniform approximation, averaging with its prescribed target action and normalizing, which gives a homotopic equivariant smooth map. Join it to \(v\) by the straight homotopy in \(\mathbb C^N\). Perturb equivariantly in the interior to be transverse to zero. Explicitly, zeros are confined away from the end collars. Cover the remaining compact middle cylinder by finitely many small open patches disjoint from their own nonidentity translates. Use smooth bumps in these patches positive on a subcover, multiplying each by an independent parameter vector in \(\mathbb C^N\), and extend each perturbation over its translates by the target action. The supports avoid the ends. The derivative in the parameters is onto on the covered middle cylinder, and small perturbations have no zeros elsewhere. The implicit function theorem and Sard's theorem for the projection of this joint zero manifold to the parameter space give arbitrarily small regular parameter choices. At such a parameter the homotopy has only isolated regular zeros, finitely many by compactness. The signed count equals the difference of the boundary degrees up to sign, by deleting small balls about the zeros. Each orbit has \(p\) points and identical signs, since the domain and target actions preserve orientation. Thus the degrees are congruent. Primality makes \(\prod_j a_j\) nonzero modulo \(p\), a contradiction.

Consequently for any list of \(r\) continuous complex vectors \((b_j(x))_{j\in\mathbb Z/p}\) with \(b_j(\omega x)=b_{j-1}(x)\), a sphere with \(N=r(p-1)\) suffices to make each vector constant in \(j\) simultaneously. Use the \(p-1\) nonconstant discrete Fourier coefficients of each. This works for real vectors as well, without optimizing the number of conditions.

## 4. Rotating a family of whole products

Choose a prime \(B^8<p\le2 B^{16}\). To check availability, put \(n=B^8,\ m'=n^2\). If every prime dividing \(\binom{2m'}{m'}\) were at most \(n\), that coefficient would be at most \((2m')^n\), since in each prime valuation the contribution from each successive power is zero or one by the factorial formula. But it is at least \(2^{2m'}/(2m'+1)\), larger for large \(n\). This gives the desired prime.

Use \(r\) vector tests in §3, one for mass, one reserved for §6 and one for each prescribed function or linear functional on each law, so \(r\le B(2+2B)\). Take \(N=r(p-1)\) and the sphere in \(\mathbb C^{N+1}\). Apply R374 (TPC4) on the selected axis with one exponent \(p-1\), slack \(L-s_*\) and \(D=N(p-1)\). At each parameter we have
\[
  1=FG+Q^{p-1}H,\quad |Q|\le1,\quad |H|\le L,\quad
  \|G\|_\infty\le C_{L,\gamma}[1+\log(1+D)]^\gamma .
\]
Here \(Q\) is a disk polynomial in the chosen coordinate and \(H\) is a bidisk polynomial. The lifts are continuous, and replacing the parameter \(x\) by \(\omega x\) replaces \(Q\) by \(\omega Q\). R374 §3 uses the one-axis case of [R366 (DAG1)](2026-12-27-r366-analytic-weights-for-arbitrary-blaschke-delays.md) and the correction near lost boundary zeros. In particular the above bound is uniform over all parameters, including the zeros of the test system still to be chosen. Since \(D\) is at most a fixed power of \(B\) eventually, choose \(c\) small and then the threshold on \(\lambda\) so that \(\lambda\|G\|_\infty\le\theta\). By (VCT1) we have
\[
                        \Re\int Q^{p-1}H\,d\nu\ge1-\theta
\]
on every law at every parameter.

Put \(a_k=(2/(p+1))^{1/2}\sin((k+1)\pi/(p+1))\) for \(0\le k<p\), so \(\sum a_k^2=1\). Use the unitary discrete Fourier transform with the opposite phases below.
\[
 \begin{split}
   Z_j &=\frac1{\sqrt p}\sum_{k=0}^{p-1}a_k\omega^{-jk}Q^k,\\
   U_j &=\frac H{\sqrt p}\sum_{k=0}^{p-1}a_k\omega^{jk}Q^{p-1-k},
                              \qquad j\in\mathbb Z/p .
 \end{split}
\]
The functions obey
\[
      \sum_j |Z_j|^2\le1,\qquad \sum_j|U_j|^2\le L^2,\qquad
      \sum_j Z_j U_j=Q^{p-1}H,\qquad
                      Z_j(\omega x)=Z_{j-1}(x).                  \tag{VCT7}
\]
For each law apply §2 to every \(Z_j\), and write \(T_j,w_j,P_j\) for its outputs. The uniqueness of the minimizer implies that all these lists rotate in the same way as \(Z\). Use §3 with the lists
\[
              \left(\int w_j\,d\nu\right)_j,\qquad
              \left(\int f w_j\,d\nu\right)_j,\qquad
                           \left(\ell(P_j)\right)_j
\]
for all laws and tests simultaneously. They are continuous by §2. Fix a common parameter where each list is constant. Thus the centered whole products \(P_j-p^{-1}\sum_l P_l\) obey the prescribed linear equations. One can instead spend some of the vector tests on any continuous cyclically permuted list with the same transformation law, including nonlinear functions of the entire family. For example, a testing function selected continuously in the sup norm and invariant under cyclic reindexing can be paired with every \(w_j\). Continuity and the transformation rule must hold throughout the parameter sphere.

We verify that the common mass does not collapse. For each law write
\[
                  M=\sum_j\int w_j\,d\nu,\qquad
                  R^2=\sum_j\|T_j\|_2^2 .
\]
Evaluating the sum of the objectives (VCT4) at \(t U_j,\ t\ge0\), gives
\[
       -\frac\alpha2 R^2
          \le\frac\alpha2 L^2t^2-(1-\theta-\beta L)t .
\]
Use (VCT7) and Cauchy–Schwarz. Minimizing in \(t\) yields \(R\ge d\), and (VCT5) then gives
\[
       d^2\le R^2\le M=\Re\int\sum_j Z_j T_j\,d\nu
            \le R\left(\int\sum_j |Z_j|^2d\nu\right)^{1/2}
            \le1.                                                \tag{VCT8}
\]
Indeed \(R^2\le\int\sum|Z_j|^2\le1\) by §2. Each \(\int w_j\,d\nu=M/p\).

Define the fine measures and their sum by
\[
                 d\tau_j=w_j\,d\nu/M,\qquad
                 \rho=\sum_j\tau_j,\qquad
                 V=\sum_jP_j .
\]
Thus \(\tau_j(1)=1/p\), and \(\rho\) is a probability. By (VCT5), \(\int V\,d\nu=M\), and \(|V|^2\le\sum_j |T_j|^2\) by (VCT7). Hence \(\|V/M-1\|_2^2\le M^{-2}-1\). Also \(d\rho/d\nu\ge\beta |V|/M\). The integral of \(|V|\) on \(\{|V|>2/M\}\) is at most \(M/2\) by its second moment, so on the complement the integral is at least \(M/2\). There \(\min(1,\beta |V|/M)\ge(\beta M/2)|V|\), proving the lower overlap bound.

For the upper bound in variation put \(S=\sum_j |Z_j|^2\le1\). By (VCT8),
\[
        \int(1-S)\,d\nu\le1-d^2,\qquad
        \sum_j\|T_j-\bar Z_j\|_2^2\le 2(1-M).
\]
Cauchy–Schwarz applied to
\[
        |w_j-|Z_j|^2|\le
             (\alpha|T_j|+|Z_j|)\big||T_j|-|Z_j|\big|
\]
bounds the sum of their first norms by \(2\sqrt{2(1-M)}\). Normalizing the positive sum costs another \(1-M\) in variation. This proves the variation estimate in (VCT2).

## 5. Physical concentration and grouping

We give the argument also when \(s_*>1\), so \(T\) and \(\bar Z\) need not be close. Extend the coefficients \(a_k\) by zero. Pointwise on the closed bidisk,
\[
        \left(\sum_j |(1-\omega^{-j}Q)Z_j|^2\right)^{1/2}
                                \le C/p .
\]
Indeed the polynomial for this difference uses coefficients \(a_k-a_{k-1}\) for \(0\le k\le p\). Each difference is at most \(C p^{-3/2}\) by the sine formula including both endpoints. Parseval for the cyclic transform bounds the squared norm by twice the sum of squares of these differences, since only indices zero and \(p\) coincide modulo \(p\). For any integer \(l\ge1\), use \(|1-y^l|\le l|1-y|\) on the disk. Test (VCT5) at \(1-(\omega^{-j}Q)^l\) and use Cauchy–Schwarz with (VCT8) to get
\[
     \sum_j\int (1-\Re((\omega^{-j}Q)^l))\,d\tau_j
                           \le C l/(pM).                          \tag{VCT9}
\]
The integrands on the left are nonnegative. Thus no cancellation among distant labels is needed.

Write \(\vartheta=\arg Q/(2\pi)\) in \(\mathbb R/\mathbb Z\), with value zero at a zero of \(Q\). In the joint probability assigning measure \(\tau_j\) to label \(j\), the index is uniform. With \(n=B^4\), averaging (VCT9) for \(1\le l\le n\) gives
\[
          \Pr\{\operatorname{dist}(\vartheta,j/p)>C_0/n\}
                                 \le C n/(pM).
\]
In fact for \(y=\omega^{-j}Q\ne1\) the modulus of the averaged powers is at most \(2/(n|1-y|)\). On the event in question this is at most \(1/2\) for a large absolute \(C_0\), by \(|1-r e^{2\pi i t}|\ge c\,\operatorname{dist}(t,\mathbb Z)\) for \(0\le r\le1\). At \(Q=0\) the averaged powers vanish.

Given index \(j\), sample a uniform \(u\) in the arc \([j/p,(j+1)/p)\), independently of the physical point conditional on \(j\). Its unconditional law is Haar. Divide the unit circle in turns into \(K\) equal half-open arcs \(I_i\). Let \(b_{ij}\) be the probability of \(u\in I_i\) given \(j\), so that
\[
         \sum_i b_{ij}=1,\quad \sum_j b_{ij}=p/K,\quad
         D_i=\{\vartheta\in I_i\},\quad
         \mu_i=\sum_j b_{ij}\tau_j,\quad C_i=M^{-1}\sum_j b_{ij}P_j.
\]
This fractional assignment removes any divisibility requirement. The chance of different bins for \(u\) and \(\vartheta\) is bounded by
\[
           C n/(pM)+2K(C_0/n+1/p)\le C_d B^{-2}.
\]
Use the preceding probability bound and the Haar mass of the boundary strips. The sum of variation errors in (VCT2) is at most twice this mismatch probability, by integrating the difference of the two bin indicator vectors. All choices of \(D_i\) are common across laws.

The mass, relative estimate and exact moment assertions now follow from (VCT5)–(VCT6) and the constant lists in §4. For (VCT3) we have \(\sum_i C_i=V/M\), and
\[
 \begin{split}
  \Big\|\sum_i t_i C_i\Big\|_2^2
       &\le M^{-2}\sum_j\left|\sum_i b_{ij}t_i\right|^2
                                        \int |T_j|^2d\nu\\
       &\le \frac{1}{\alpha M p}\sum_{ij} b_{ij}|t_i|^2
        =\frac{\sum_i |t_i|^2}{\alpha M K}.
 \end{split}
\]
Use \(\sum |Z_j|^2\le1\), \(\alpha|T_j|^2\le w_j\) and Jensen. In fact \(\int |T_j|^2d\nu\le M/p\) by (VCT5), so the factor \(\alpha\) in this denominator can be omitted. This completes the proof of §§1–5.

## 6. All cells at once and a nearly isometric copy of the indicators

The following strengthening costs just one extra vector test per law in §4. In particular it does not change the parameter order. Set \(A_0=\{|Q|\ge1/2\}\) and \(V_i=A_0\cap D_i\). We can require, uniformly for every \(i\),
\[
 \begin{split}
   &d^2-O_{\beta,d}(B^{-1})\le K\nu(V_i)\le1+O(K/p),\qquad
       K\|\mu_i-1_{V_i}\rho\|_{\rm TV}\le C_d/B,\\
   &K\|\mu_i-1_{V_i}\nu\|_{\rm TV}
       \le\sqrt{\beta^{-2}-1}+\sqrt{d^{-2}-1}+o(1).
 \end{split}                                                       \tag{VCT10}
\]
All little-oh terms here are uniform as \(B\to\infty\) with fixed parameters. In particular when \(S_z\le1\), **every** probability \(K\mu_i\) can be made as close as desired in variation to the corresponding normalized restriction of \(\nu\) to \(V_i\). The normalization costs at most \(|K\nu(V_i)-1|\). The \(V_i\) are disjoint, with no need to assign the remaining initial mass. For all complex coefficients \(t\),
\[
 \boxed{\begin{aligned}
    (1-o(1))\sum_i|t_i|^2
       &\le K\Big\|\sum_i t_i C_i\Big\|_{2,\nu}^2
         \le d^{-2}\sum_i |t_i|^2,\\
    K\Big\|\sum_i t_i(C_i-1_{V_i})\Big\|_{2,\nu}^2
       &\le (d^{-2}-1+o(1))\sum_i|t_i|^2 .
 \end{aligned}}                                                    \tag{VCT11}
\]
Thus the analytic representatives approximate the indicators in synthesis norm for \(d\) close to one. On \(\sum_i t_i=0\) the synthesized analytic function also obeys every designated homogeneous condition \(\ell=0\).

To see this, in §4 impose equal values of
\[
            \int \chi(|Q|)\,h_p(\vartheta-j/p)\,d\nu ,
       \qquad h_p(t)=\max(0,1-p\,\operatorname{dist}(t,\mathbb Z)).
\]
Here \(\chi\) is continuous, between zero and one, vanishing on \([0,1/4]\) and equal to one on \([1/2,1]\). These integrals are continuous and rotate, since the value near \(Q=0\) vanishes. The sum of the translated hats is one. Each integral is therefore at most \(1/p\). On \(V_i\) only the hats centered in the \(1/p\) enlargement of \(I_i\) are needed. There are at most \(p/K+4\) of them. This proves the upper bound on \(\nu(V_i)\).

In the coupling of §5 now take \(n=B^5\). For a fixed bin \(i\), the discrepancy between the events \(u\in I_i\) and \(\vartheta\in I_i\) costs at most \(C n/(pM)+4(C_0/n+1/p)\), since only the two endpoints of this bin matter. Moreover \(\rho(A_0^c)\le C/(p M)\) by (VCT9) at \(l=1\). This proves the individual variation estimate in the first line of (VCT10).

Let \(J_{ir}=K\int_{V_i} C_r\,d\nu\). Its difference from the identity has absolute row sums and absolute column sums at most \(C_{\beta,d}/B\). Indeed
\[
 \begin{split}
  |J_{ii}-1|&\le(K/\beta)\mu_i(V_i^c),\\
  \sum_{r\ne i}|J_{ir}|&\le(K/\beta)(\rho-\mu_i)(V_i),\\
  \sum_{i\ne r}|J_{ir}|&\le(K/\beta)\mu_r(V_r^c).
 \end{split}
\]
Use (VCT3), the exact integrals, positivity and disjointness. Both types of mass on the right are controlled by the individual variation error just proved. Cauchy–Schwarz gives \(\|J-I\|_{\rm op}\le C_{\beta,d}/B\). Write \(C(t)=\sum t_i C_i\), \(V(t)=\sum t_i1_{V_i}\). Then
\[
       K\int C(t)\overline{V(t)}\,d\nu=t^*Jt,\qquad
       K\|V(t)\|_2^2\le(1+4K/p)|t|^2.
\]
The lower bound of (VCT11) follows by Cauchy–Schwarz. Use the improved upper bound at the end of §5, then expand the squared difference for the second line. Applying Cauchy–Schwarz to \(J_{ii}\) with that same upper bound proves \(K\nu(V_i)\ge d^2-O_{\beta,d}(B^{-1})\).

Finally write \(r_i=d\mu_i/d\nu\). By (VCT3) and the equal integrals of \(r_i\) and \(C_i\),
\[
   \int_{\{r_i>0\}}\frac{|r_i-C_i|^2}{r_i}\,d\nu
                     \le(\beta^{-2}-1)/K .
\]
Consequently \(K\|r_i-C_i\|_1\le\sqrt{\beta^{-2}-1}\). On \(V_i\) use (VCT11) and the upper mass bound to estimate \(K\int_{V_i}|C_i-1|\,d\nu\) by \(\sqrt{d^{-2}-1}+o(1)\). On its complement \(K\mu_i(V_i^c)=o(1)\). This proves (VCT10). The relative first-norm tests hold on the nearby \(K\mu_i\), with no inference for unbounded columns under the restrictions themselves.

## 7. Further tests chosen after the positive laws

Fix a tolerance \(\eta>0\). After §§1–6, for each initial law allow up to \(\exp(B)\) additional tests of each of the following types, with arbitrary finite-dimensional Hilbert ranges as follows.
\[
       \|f\|_{2,\rho}\le1,\quad v_i=\int f\,d\mu_i,\qquad
       \|g\|_{2,\nu}\le1,\quad v_i=\int g C_i\,d\nu .
\]
The latter uses complex bilinear multiplication by the scalar representative. Choose one grouping of the \(K\) indices into \(q\) colors, with exactly \(K/q\) indices of each. It can be chosen so that for every law, test and color \(a\),
\[
           \left\| q\sum_{i\text{ of color }a}v_i-\sum_i v_i\right\|
                         \le\eta .                               \tag{VCT12}
\]
Only the threshold on \(\lambda\) may need to decrease. Thus the color probabilities \(\xi_a=q\sum_{i\text{ of color }a}\mu_i\) retain the exact earlier tests, (VCT6) and exact barycenter \(\rho\). For \(E_a=\bigcup_{i\text{ of color }a}D_i\),
\[
     \sum_a\|\xi_a-q1_{E_a}\rho\|_{\rm TV}\le C_d q B^{-2}.
\]
For the second type of test with entries in \(A\),
\[
              \left\|\int g\,d\xi_a-\int g\,d\nu\right\|
                    \le\eta+\sqrt{d^{-4}-1}.
\]
This follows from (VCT3) and Cauchy–Schwarz. The bound allows arbitrary algebra tests of second norm one on the **initial** law, even with no common sup bound. For general bounded Borel tests of norm at most one, use the first type and add \(\|\rho-\nu\|_{\rm TV}\) when comparing to \(\nu\). The estimate for arbitrary \(L^2(\nu)\) data uses the representatives, since (VCT5) is an analytic identity.

To prove (VCT12), in both cases \(\sum_i\|v_i\|^2\le C_d/K\). For the first use Cauchy–Schwarz in each measure of mass \(1/K\), then sum. For the second take the dual of the last estimate of §5, applied componentwise with the appropriate conjugation. Sum the squared estimates over the orthonormal coordinates of the output. Split the \(K\) indices into fixed blocks of \(q\). In each block make an independent uniform permutation of the colors. For any fixed color the vector in (VCT12) before taking its norm is centered with second moment at most \(q\sum_i\|v_i\|^2\). Changing the choice in one block \(J\) changes the norm by at most \(2q(\sum_{i\in J}\|v_i\|^2)^{1/2}\). The bounded-differences argument of R374 §6 therefore gives probability at most \(\exp(-c_{q,d,\eta} K)\) of exceeding \(\eta\) eventually. Explicitly, the conditional expectation increments for the norm lie in intervals of these lengths, with conditional mean zero. Their conditional log moment generating functions at \(t\) are bounded by \(t^2/8\) times the respective squared lengths, by integrating the tilted variance bound. Apply exponential Markov and optimize, using that the expectation of the norm is below \(\eta/2\) eventually. The union bound over at most \(2q B\exp(B)\) choices works since \(K=B^2\).

## 8. Checks and first open step

* The positive density and the analytic representative play different roles. The inequality \(w\ge\beta|P|\) is pointwise even on arbitrarily small exceptional sets. Merely replacing \(w\) by \(\Re P\), or using a mean estimate on their difference, would not justify (VCT6) for columns concentrating there.
* The exact tests involve full products \(Z_j T_j\) through their **differences**, using the nonconstant characters of a permutation action. A zero of the constant Fourier coefficient is not obtained. Indeed for any \(Y\in A^m\), (VCT6) implies
\[
       \left|\int (1-FY) C_i\,d\nu\right|
              \ge K^{-1}\big(1-\lambda_\nu\|Y\|_\infty/\beta\big).
\]
  Thus even forcing a single uncentered zero here requires the inverse scale. The result supplies many witnesses retaining that obstruction. It does not neutralize their common direction.
* For \(S_z\le1\), the tolerance in the barycenter change can be made arbitrarily small before the small-\(\lambda\) limit. We have not proved an exact decomposition of the given \(\nu\) into laws with the multiplicative estimate. Nor is the variation error a uniform comparison on unbounded Borel functions. In particular the actual normalized restrictions to \(D_i\) need not inherit (VCT6).
* A next test is to ask whether the aggregate density \(\sum_j w_j/M\) can be bounded above and below near one pointwise, or replaced by one while preserving (VCT6) with arbitrarily small further fixed multiplicative loss. The variational identity controls its integral and analytic moments, while the quadratic term can be large on small sets. An iteration with increasingly accurate tilts would also require new uniform rates in \(\beta,L,\theta\) at a fixed parent. No assertion of uniform division or exclusion of equality follows here.
