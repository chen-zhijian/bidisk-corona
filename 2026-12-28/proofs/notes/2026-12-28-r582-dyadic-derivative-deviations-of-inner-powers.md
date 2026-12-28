# R582. Dyadic derivative deviations of inner powers

28 December 2026. Endpoint. Working proof. R581 gives uniform division on the following matrix class for all parent lengths. The hypothesis is on the powers of just the matrix inner function and the estimate is uniform in both degrees of the row. We use positive slope; the constants are allowed to depend on it.

## 1. Result

Take a finite square polynomial inner function \(W(t)\) and \(c>0\). For dyadic \(M=1,2,4,\ldots\) put
\[
 \Delta_M=M^{-1}\sup_{|t|=1}
          \|t(W^M)'(t)-c M W(t)^M\|,\qquad
 J^2=\sum_M\Delta_M^2 .                                      \tag{DD1}
\]
For every algebra parent of length \(m\) and closed-bidisk gap \(\delta\), the Hardy right inverse cost satisfies
\[
                K(F(t,W(t)))\le C_{m,\delta,c}(1+J^2).          \tag{DD2}
\]
In particular if all dyadic powers have Taylor indices within \(C M^\alpha\) of \(cM\), for any fixed \(0\le\alpha<1\), there is a bound depending only on \(m,\delta,c,C,\alpha\). Indeed multiply the boundary polynomial by \(t^{-\lfloor cM\rfloor}\). It has frequencies in \([-D,D]\), \(D=\lceil C M^\alpha\rceil+1\), and norm 1. Its angular derivative has norm at most \(C' D\): extend in complex angle, bound by \(e^{D|\Im\theta|}\) by the maximum principle on either side, and use Cauchy's estimate. Thus \(\Delta_M\le C'' M^{\alpha-1}\). The square sum in (DD1) allows other rates too.

## 2. Passing from one power at a time to bounded polynomials

Put \(E_M=M^{-1}\sum_{L\le M} L\Delta_L\) with dyadic indices. By convolution with the geometric sequence,
\(\sum E_M^2\le4 J^2\). For a scalar polynomial \(g\) of degree at most \(2M\) the analytic function
\[
 \mathcal D_g(t)=t(g(W(t)))'-c W(t) g'(W(t))
\]
satisfies
\[
                     \|\mathcal D_g\|_\infty
                               \le C M E_M\|g\|_\infty .        \tag{DD3}
\]
The constant is absolute. Estimating all its Taylor terms separately could lose a factor growing with \(M\).

Fix a boundary point. Write \(V=W(t)\), \(H=tW'(t)V^*-cI\), self-adjoint by boundary unitarity. Put \(\mathcal U Z=VZV^*\) and \(S_j=\sum_{a=0}^{j-1}\mathcal U^a H\), \(S_0=0\). The product rule gives \(S_j=(t(W^j)'-c j W^j)V^{*j}\). For \(j\le M\), binary decomposition into intervals of dyadic lengths, each length used at most once, gives \(\|S_j\|\le M E_M\). Now
\[
 H=(I-\mathcal U)X+Y,\qquad X=\frac1M\sum_{j=0}^{M-1} S_j,\qquad
                           Y=S_M/M .
\]
The derivative of the polynomial map \(V\mapsto g(V)\) in direction \(HV\) is exactly \(\mathcal D_g\). The first part gives \([X,g(V)]\). For the second part differentiate \(g(e^{izY}V)\) at \(z=0\). On \(|z|=1/(2M\|Y\|)\) its norm is at most \(e\|g\|_\infty\), by applying the contraction inequality after scaling the argument by \(e^{-1/(2M)}\) and using the polynomial growth bound outside the unit circle. The case \(Y=0\) needs no estimate. Thus the derivative in direction \(YV\) has norm \(\le2e M\Delta_M\|g\|_\infty\). This proves (DD3) on the circle and then in the disk.

## 3. Freezing the unitary on a local disk

Choose \(M_0\) dyadic with \(\Delta_{M_0}\le\eta_c\) and \(\log M_0\le C_c(1+J^2)\), possible by counting if \(J<\infty\). Take \(\eta_c>0\) sufficiently small below. For \(0<u=1-|t|\le1/(8 M_0)\), \(\zeta=t/|t|\), and \(|s-t|<u/2\), define
\[
                        V_s=(s/\zeta)^c W(\zeta)
\]
by the local branch with argument near zero. For \(g\) as above,
\[
       \|g(W(s))-g(V_s)\|\le C u M E_M\|g\|_\infty .              \tag{DD4}
\]
Use a path from \(\zeta\) along the circle to \(s/|s|\) and then radially to \(s\), of length \(O(u)\). On it \(|s/\xi|\le1\). The derivative in \(\xi\) of \(g((s/\xi)^c W(\xi))\) is \(\mathcal D_{g_\xi}(\xi)/\xi\) where \(g_\xi(w)=g((s/\xi)^c w)\) is frozen in taking \(\mathcal D\). Its norm on the scalar disk is at most \(\|g\|_\infty\). This proves (DD4).

We also have
\[
                   \|W(s)^a\|+\|V_s^a\|\le C_c e^{-c' u a}
                                             \quad(a\ge0).       \tag{DD5}
\]
For the first term, take the radial path from \(s/|s|\) to \(s\) and \(g(w)=w^{M_0}\). In (DD3) for this one monomial the bound is \(M_0\Delta_{M_0}\) directly. Writing \(v=1-|s|\) gives
\[
    \|W(s)^{M_0}\|\le |s|^{c M_0}+2v M_0\eta_c
                              \le1-c'' v M_0 ,
\]
since \(0<v M_0<1\) and \(1-e^{-c x}\ge(1-e^{-c})x\) there. Choose \(2\eta_c<(1-e^{-c})/2\). Iterate in groups of \(M_0\) and use contraction on the leftover factors. The \(V_s\) assertion is direct. This step uses the smallness of just one dyadic deviation.

For a scalar contraction \(f\) in the bidisk algebra, split \(f(s,w)\) into smooth dyadic \(w\)-pieces \(g_M(w)\), the first supported up to 2 and each other one on \([M/2,2M]\), all of norm bounded absolutely. For example use a smooth even cutoff equal to one through 1 and zero past 2, at scale 1 followed by successive dyadic differences. The circle kernel norms are uniformly bounded by summation by parts. For \(M\ge4\) factor \(g_M=w^{M/4} w^{M/4} b_M\); \(\|b_M\|_\infty=\|g_M\|_\infty\). Compare the three factors successively using (DD4). At each difference there is at least one remaining large power, so (DD5) gives
\[
 \|f(s,W(s))-f(s,V_s)\|
           \le C_c\sum_M u M e^{-c' u M/4} E_M=:\epsilon_1(u).
                                                                  \tag{DD6}
\]
The two small scales are absorbed by increasing the constant. The equality of the summation with the original analytic calculus follows by uniform approximation, or first take \(f\) polynomial. The error estimate holds also for all \(s\) in the indicated local disk with the same central \(u\). The square integral of \(\epsilon_1\) against \(du/u\) from 0 to 1 is at most \(C_c J^2\): the sum of \(u M e^{-c' u M/4}\) is uniformly bounded, so apply weighted Cauchy–Schwarz and integrate each weight.

## 4. Completing the estimate

For fixed \(t\) the comparison row \(F(s,V_s)\) is analytic throughout the local disk and belongs to the commutative self-adjoint algebra generated by the one unitary \(W(\zeta)\). Its entries are contractive. Take the lesser of 2 and the bound (DD6), and then Cauchy's estimate, to get (LN1) with an absolute \(C_0\). For \(u>1/(8M_0)\) compare to zero and use the ordinary Cauchy bound; the additional square integral is \(O(1+\log M_0)\). At each point of the closed disk the commuting right inverse condition of R581 follows by scalar disk division of the frozen row followed by the contraction calculus. In the disk algebra formulation use dilation and uniform continuity to correct the scalar pairing, with a harmless enlargement of the disk constant. This proves (DD2) by R581 for polynomial parents. Approximate an algebra parent by polynomial contractions of gap at least \(\delta/2\) and pass by the boundary contraction calculus to the adjoint lower bound. All constants remain uniform.

The argument also applies to matrices merely holomorphic near the closed disk and inner there. For R580's linear matrices the quantities in (DD1) are deviations of sums of successive conjugates of one projection. Nondecaying deviations on a common reducing summand with a different scalar slope need not be bad for division. A further test is to separate the common slopes and estimate what happens on the remaining part.
