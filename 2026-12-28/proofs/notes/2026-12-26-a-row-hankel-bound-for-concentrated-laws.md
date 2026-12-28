# A row Hankel condition for arbitrary concentrated laws

26 December 2026. Approximation track. Use
[Mixed resolvents](2026-12-26-changing-the-law-by-a-mixed-resolvent.md)
and the boundary lemma [036, (5)] in
[Fourier subspaces](../../output/pdf/bidisk-corona-2026-12-24/notes/036-fourier-subspaces.tex).
The test below involves just the parent row and the law, without
a choice of inverse. There is no hypothesis on the slice endpoint.

Let \(F\in A(\mathbb D^2)^{1\times m}\) have the bounds
\(\delta\le|F|\le1\) on the **closed bidisk** and
\(\nu\in\mathcal P_z\). With the notation of (MR4), define
\[
 L(z)=\sup_{d\ne0}
    \frac{\|P_{\ge0}^w(F(z,\cdot)d)\|_{L^2(\nu_z)}}
         {\|d\|_{L^2(dm_w)}} ,                                \tag{RH1}
\]
over negative-frequency vector polynomials in \(w\). In the
numerator evaluate the continuous function on the fiber. The
supremum can use rational complex coefficients, hence is measurable.
The value \(+\infty\) is allowed.

## 1. Uniform approximation

For \(M\ge2\) there is an analytic column \(Y\) in the \(L^2(\nu)\)
closure of the algebra satisfying, on a.e. fiber,
\[
  \|Y\|_{\nu_z}\le C\log(eM),\qquad
  \|1-FY\|_{\nu_z}\le
           C\log(eM)\min(1,L(z)/\sqrt M).                      \tag{RH2}
\]
Constants depend only on \(m,\delta\). Consequently a family of
rows and laws has a common budget in (3) at every positive tolerance
if
\[
  \liminf_{T\to\infty}
       \log\log(e^e+T)\ \sup_{F,\nu}m\{z:L(z)>T\}=0 .            \tag{RH3}
\]
This includes uniform integrability of \(\log\log(e^e+L)\)
under the first marginal. It applies to the curve law itself,
using its exact conditional weights, with no loss in the number
of roots or their spacing. The budget depends on a common bound
as in (RH3), not on an individual member. At fixed \(L\le L_0\)
the budget in (RH2) is logarithmic in \(e+L_0/\varepsilon\),
by taking \(M\) a sufficiently large fixed power of that number
when \(0<\varepsilon<1\).

To see how (RH3) suffices, set \(M=T^4\), \(T\ge2\). On the good
fibers the error in (RH2) is \(O(\log(eT)/T)\). Put
\(B=C_1\log(eM)\ge2\), choosing \(C_1\) to dominate both bounds,
and multiply \(Y\) by a disk outer function \(a(z)\) of modulus
one on the good set and \(B^{-2}\) elsewhere, with \(a(0)>0\).
Equivalently take the exponential of the negative Herglotz
integral of \(2\log B\) times the bad-set indicator. The boundary
moduli follow by Poisson convergence. This multiplier preserves
the analytic closure by boundedness and the first marginal.
One has
\[
 \|1-a\|_2^2\le 2(1-a(0))\le4m\{L>T\}\log B,\qquad
     \|a(1-FY)\|_{\nu}\le C\log(eT)/T+B^{-1}.
\]
Use \(1-FaY=1-a+a(1-FY)\) and (RH3) to choose one \(T\).
Approximate the resulting column by the algebra with slack.
On the curve \((t^N,t^{N+1})\) its restriction has frequencies
in \(\langle N,N+1\rangle\), with exactly the required measured
norm and error. The same calculation works for every such law
without any restriction to a curve.

## 2. Proof of (RH2)

Take the bounded \(H_z,H_w,B_0\) of [036, (5)], and let
\(D=\iota_F\) be exterior contraction. The ordinary product
Hardy column
\[
       G=H_z+D P_{<0}^w B_0=H_w-D P_{\ge0}^w B_0,\qquad FG=1
\]
is analytic in \(z\) by the first expression (no negative-negative
coefficients of \(B_0\)), and in \(w\) by the second. In addition
\[
             \int \exp(c|G(z,w)|)\,dm(w)\le C                  \tag{RH4}
\]
for a.e. \(z\). Here and below the bound is for a single choice of
\(G\), simultaneously on all the indicated fibers. Indeed for a
real input \(u\) with \(|u|\le1\), the analytic disk function
\(f\) with real part the Poisson extension of \(u\) and \(f(0)\)
real has its imaginary part equal to the conjugate function.
For \(0<c<\pi/2\), integrate \(\Re \exp(\pm i c f)\) on each
smaller circle. It has mean at most one and is at least
\(\cos(c)\exp(\mp c\Im f)\). Pass to boundary values by Fatou,
using an a.e. convergent subsequence from the \(L^2\) convergence
of the conjugate functions. This proves exponential integrability
of both Riesz projections, with rescaled constants. Apply to real
and imaginary parts in the fixed exterior basis and use Hölder.

Take \(b=(M-1)/(M+1)\). Since \((\nu_b)_z\) is a probability of
density at most \(M\), (RH4) gives
\[
          \|G\|_{(\nu_b)_z}\le C\log(eM).
\]
For example integrate the tail \(\min(1,CM e^{-ct})\) against
\(2t\,dt\). Set \(Y=Q_bG\). By (MR2) this is an analytic column
with the first bound of (RH2). Since \(Q_b1=1\), (MR4) yields
\[
   \|1-FY\|_{\nu_z}
       \le \frac{1-b}{\sqrt{1-b^2}} L(z)\|G\|_{(\nu_b)_z}
       = M^{-1/2} L(z)\|G\|_{(\nu_b)_z}
\]
where \(L(z)<\infty\). The bound \(1+\|Y\|_{\nu_z}\) holds on
every good fiber of disintegration even at \(L=\infty\).
This proves (RH2).

## 3. Direct bounds and a distinction from density control

For a bounded conditional density \(\rho(z,w)\), one may take
\(L(z)\le\|\rho(z,\cdot)\|_\infty^{1/2}\). A different bound is
\[
 L(z)^2\le\int_{\mathbb T}\int_{\mathbb T}
         \frac{|F(z,w)-F(z,u)|^2}{|w-u|^2}\,dm(u)\,d\nu_z(w).
                                                                    \tag{RH5}
\]
Indeed the columns of the operator on monomials are the tails
\(\sum_{j\ge k}F_j(z)w^{j-k}\) for \(k\ge1\), written as continuous
remainders. At fixed \(w\) they are the Taylor coefficients in
\(u\) of \((F(z,w)-F(z,u))/(w-u)\). To justify the norm bound
when the displayed integral at \(w\) is finite, multiply the
boundary quotient by \(w-u\) and compare negative Fourier
coefficients. Their recursion has constant modulus and hence
they vanish by square summability. The nonnegative coefficients
then satisfy the asserted recursion. Apply Parseval, integrate,
and bound the operator norm by the Hilbert–Schmidt norm. In
particular (RH3) can be checked by this expression independently
of the support or density of \(\nu_z\).

The criterion uses the actual parent \(F\). It does not follow
from the bidisk gap alone. The companion example has large (RH1)
despite a simple uniformly bounded scalar inverse. Neither (RH3)
nor the bounded-density criterion is claimed to be necessary.
