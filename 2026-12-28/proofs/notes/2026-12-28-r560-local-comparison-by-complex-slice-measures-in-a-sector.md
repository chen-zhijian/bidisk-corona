# R560. Local comparison by complex slice measures in a sector

28 December 2026. Endpoint. We extend R555 (VO2) to laws having local comparisons which can change completely from one arc to the next. An entropy bound is enough. The comparison may use the **variation** of a complex measure in a fixed strict sector with analytic conditional moments. The aperture restriction is tested below.

## 1. Local condition and overlap

Use \(F,p,\sigma,h,\epsilon,K\) from R555 §1 with (VO1), and \(\xi=\epsilon+Kh\). A comparison kernel on the fibers \(p=t\) is obtained as follows. Let \(B_t\) be measurable finite complex measures there, with \(\int\|B_t\|\,dm(t)<\infty\), nonzero for a.e. \(t\), and
\[
     |\arg(dB_t/d|B_t|)|\le\pi/2-\theta,\qquad
     t\longmapsto\int v\,dB_t\ \in H^1(\mathbb T)\quad (v\in A).
                                                                \tag{LS1}
\]
Here \(0<\theta\le\pi/2\) is fixed, and \(A\) is the bidisk algebra. We take \(\lambda_t=|B_t|/\|B_t\|\). For example a probability \(\rho\) annihilating \(pA\) has Haar marginal and its conditionals qualify. More generally one may multiply them by any \(W\in\overline A^{L^1(\rho)}\) whose values satisfy the sector condition and which gives nonzero conditional norm a.e. Indeed each moment of the approximants has vanishing strictly negative frequencies by \(\rho\perp pA\), and the moments converge in first norm. Taking \(W=(1-\psi)^{-\alpha}\) with any algebra \(\|\psi\|<1\) and any fixed \(0<\alpha<1\) allows constants independent of the distance of the range of \(\psi\) from one. Positive convex mixtures of normalized kernels are also allowed in the local condition.

Write \(\tau=\int g(t)\tau_t\,dm(t)\) for a probability on the torus, \(p=t\), \(g\) arbitrary, specifying conditionals on the zero set of \(g\) to suit the condition. There are constants \(a_\theta>0,\ C_\theta<\infty\) as follows. Suppose on each dyadic interval \(I\), including the whole circle, one can choose a comparison kernel or a fixed mixture of them, \(\lambda^I\), with
\[
  \frac1{|I|}\int_I
      \|(\tau_t-\exp(a_\theta/\epsilon)\lambda_t^I)_+\|\,dm(t)
                         \le\omega .                             \tag{LS2}
\]
Here the positive part is the excess of two measures, and mixing coefficients in each such mixture are independent of \(t\). Then
\[
          \boxed{\quad\|\sigma\wedge\tau\|
                   \le C_\theta(\xi^{1/5}+\sqrt\omega).\quad}     \tag{LS3}
\]
In particular if the mean of the conditional relative entropies on each such interval is bounded by \(D\), for the respective comparisons, one may take \(\omega=C_\theta\epsilon(D+1)\). For probability densities \(u=d\tau_t/d\lambda_t^I\) the integral of \(u\log u\) over \(u<1\) is at least \(-1/e_{\rm nat}\), while on \(u>\exp(a_\theta/\epsilon)\) the integrand dominates \(a_\theta u/\epsilon\). This proves the assertion, with infinite entropy when absolute continuity fails. A selection of one of \(d\) fixed kernels depending arbitrarily on \(t\) also works with \(\omega=0\) when \(d\le\exp(a_\theta/\epsilon)\), by comparing to the uniform mixture. For general \(S_z\le1\) use (VO1) at any fixed small tolerance for \(p=z,w,zw\), first sending \(h\) to zero with this budget fixed.

## 2. Exponential estimate on the fibers

For \(b\in\mathbb D\), set \(q=q_b\) from (VO1) and \(u=\theta/(2\epsilon)\). The two boundary functions
\[
                   D(t)=\int dB_t,\qquad
                   N(t)=\int e^{u q}dB_t
\]
are in \(H^1\), and their analytic values at \(b\) agree since \(e^{u q}-1\in\beta_b(p)A\). They lie in the sector of half-angle \(\pi/2-\theta/2\), by \(|\Im q|\le\epsilon\), and have strictly positive real part in the disk by Poisson averaging. The analytic square root \(V=\sqrt{N/D}\) with the difference of the two arguments halved has
\[
      V(b)=1,\qquad \Re V\ge\sin(\theta/2)|V|,\qquad
      |V(t)|\ge\left(\sin(\theta/2)
                        \int e^{u\Re q}d\lambda_t\right)^{1/2}
\]
on the boundary for the last inequality. This uses \(|D(t)|\le\|B_t\|\) and the sector lower bound on the real part of the numerator. The mean against \(P_b\) of the boundary real part of \(V\) is at most one, by positivity and Fatou applied on expanding circles. No inverse norm or outer assumption on \(D\) is used. It follows, by bounding a probability by its square root, that
\[
        \int P_b(t)\lambda_t\{\Re q>1/4\}\,dm(t)
                          \le C_\theta e^{-\theta/(16\epsilon)}.  \tag{LS4}
\]
Mixtures retain this estimate by positivity. With \(a_\theta=\theta/32\), (LS2) and the Poisson lower bound on \(I\) give
\[
   \frac1{|I|}\int_I \tau_t\{\Re q_{b_I}>1/4\}\,dm(t)
                         \le\omega+C_\theta e^{-a_\theta/\epsilon}.
                                                                  \tag{LS5}
\]
Only this last statement on a single interval at a time will be needed.

## 3. The level argument with an exceptional probability

As in R555 §§3–4 put \(p_*(\sigma\wedge\tau)=s\,dm\), take \(f_0\) and the maximal majorant \(A_*\) there of bounded first norm, and use the densities \(H_b\) with constants \(c_b\) as in (VO5), \(c_0=0\). The absolute error in the row pairing is still bounded by \(Kh f_0\) after taking absolutely continuous parts. If \(B_b(t)=\tau_t\{\Re q_b>1/4\}\), the new lower bound is
\[
                  \Re H_b(t)\ge \tfrac34(s(t)-g(t)B_b(t))
                                               -\xi f_0(t).
\]
Indeed we may integrate over the common measure away from the exceptional set, and on all remaining mass use \(\Re(1-q_b)\ge-\epsilon\). The upper bound \(|H_b|\le(1+\xi) f_0\) holds as before.

Take \(R=(\xi^{1/5}+\sqrt\omega)^{-1}\), assuming \(R\) large depending on \(\theta\). On the level \(T\le s<2T\) retain the points with \(A_*,g\le Rs\). The total discarded integral of \(s\) is \(O(1/R)\). If an interval \(I\) has retained proportion at least \(C_\theta'/R\), then \(\|f_0\|_{r,b_I}\le C R T,\ r=2/3\). The proportions where \(|H_{b_I}-c_{b_I}|>T/8\) on \(I\) or on its parent are at most \(C(R\sqrt\xi)^r\le C/R\), by (VO5). The proportion in \(I\) where \(B_{b_I}>1/(8R)\) is at most \(C_\theta R(\omega+e^{-a_\theta/\epsilon})\le C_\theta''/R\) by (LS5). Thus some retained point avoids both tests if \(C_\theta'\) is chosen sufficiently large. Since \(g\le Rs\), it gives \(c_{b_I}\ge T/2\) for \(R\) large. The whole circle cannot qualify. At least half the parent has \(f_0\ge T/8\). Maximal parents and the geometric sum over dyadic \(T\) now bound the retained integral by \(C_\theta R^{-1}\int f_0\,dm\), exactly as for (VO6). This proves (LS3).

When the errors \(\omega\) can be made uniformly small as \(\epsilon\downarrow0\), R556 §1 gives simultaneous near-real residuals small in second norm on any compact convex family obeying these hypotheses, using the additional constant error in the Hellinger estimate before the choice of budget. Explicitly choose \(L,\eta\) there, make \(C_\theta\sqrt L\,\omega^{1/4}\le\eta\), and then impose the other tolerance requirement there at the same \(\epsilon\).

## 4. A test at the limiting angle

For the tail argument the strict aperture matters. With \(p=z,\ b=0\), take Haar conditionals in \(w\), \(B_t(dw)=(1-r t w)^{-1}dm(w)\), \(r\uparrow1\). Put \(L=\log(1/(1-r))\). The analytic test
\[
                  q(z,w)=\log(1/(1-rzw))/L
\]
lies in \(zA\) within \(C/L\) of \([0,1]\), using the principal logarithm. It even comes from \(1-FG\) for \(F=1\). The integral of \(|1-r t w|^{-1}\) is comparable to \(L\), using the angular distance to \(tw=1\). The part at angular distances between \(1-r\) and \((1-r)^{1/2}\) is also comparable to \(L\), and has \(\Re q>1/4\) for large \(L\). Hence (LS4) cannot hold uniformly just from positive real part. This example only defeats the auxiliary tail assertion for the chosen tests. In particular it has an immediate exact inverse.

The main missing point is finding such local comparisons for unrestricted laws. Even with the exponential allowance the hypothesis must hold down to all needed scales. A next check is whether one can obtain a different source of the tail bound using the positivity of the particular norming row on conditioned submeasures, or force many disjoint failures of the comparison by the successive levels in R559.
