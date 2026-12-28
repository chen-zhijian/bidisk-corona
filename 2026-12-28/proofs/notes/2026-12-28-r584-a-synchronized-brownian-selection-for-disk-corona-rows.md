# R584. A synchronized Brownian selection for disk corona rows

28 December 2026. Endpoint. Working proof. We use the infinitesimal form of the rule in A002, (32), with the balls in A016, (3). For continuous time a negative curvature term controls the difference of two lifts on the same Brownian path. This gives a single choice of disk solutions with a uniform scale-dependent continuity estimate. There is no holomorphic dependence on a second parameter asserted here.

## 1. Statement and convention

Let \(f\) range over all holomorphic rows in one disk, with \(m\) entries and \(\delta\le |f|\le1\). For every fixed \(0<\alpha<1\) there is a rule \(f\mapsto Y_f\) with
\[
        fY_f=1,\qquad \|Y_f\|_\infty\le C,\qquad
 |Y_f(t)-Y_g(t)|
      \le C\min\left(1,\left(\frac{h}{1-|t|}\right)^\alpha\right),
 \qquad
       h=\sup_{z\in\mathbb D}(1-|z|)\,|f(z)-g(z)| .             \tag{BS1}
\]
All columns are holomorphic in the disk variable. The constant depends only on \(m,\delta,\alpha\). In particular the choice is continuous in the compact-open topology, since the tail defining \(h\) is uniformly small. The loss in the denominator in (BS1) matters. For example for the rows \(f_\lambda(z)=F(z,\lambda z)\) with an admissible bidisk parent and \(|\lambda|=1\), it gives (BS1) with \(h\) replaced by \(C|\lambda-\mu|\), by the Cauchy derivative estimate on segments of radius \(\le|z|\).

Let \(Z\) be complex Brownian motion from zero with \(dZ\,d\bar Z=ds,\ (dZ)^2=0\), generator \(\partial\bar\partial\) in time \(s\). Stop at the exit \(T\) of the disk. Write \(\tau_r\) for the first hit of radius \(1-r\), \(0<r<1\). We use the harmonic measure of the disk and the occupation formula
\[
             \mathbb E\int_0^T b(Z_s)\,ds
                         =\int_{\mathbb D} \ell b\,dA,\qquad
           \ell=\log(1/|z|^2),
\]
with normalized area, for nonnegative functions. This is the disk Green formula for the indicated generator; up to \(\tau_r\) one can use the full formula as an upper bound. All stochastic calculations can first be made up to \(\tau_r\) and a bounded time and then localized. The region strictly inside the stopping circle has bounded coefficients for each fixed \(f,r\).

## 2. The bounded process

At \(z=Z_s\) use the notation
\[
 S=|f|^2,\quad p=f^*/S,\quad \Pi=I-p f,\quad
 R^2=M^2 S(1+S),\quad a=f',\quad
 \eta=\partial\log R^2,\quad \kappa=\partial\bar\partial\log R^2 .
\]
Then
\[
 \eta=(a f^*)(1/S+1/(1+S)),\qquad
 \kappa=|a\Pi|^2/S+\frac{|a|^2}{1+S}
                -\frac{|a f^*|^2}{(1+S)^2}
           \ge |a\Pi|^2/S+|a|^2/4 .                          \tag{BS2}
\]
Start \(C_f(0)=p(0)\). For \(v=C_f-p\), take the complex Itô equation
\[
      d C_f=\left(-p a C_f+\eta v+
                           \frac{a v}{S R^2}v\right)dZ .       \tag{BS3}
\]
It has a unique local solution by local Lipschitz continuity. The defect \(f C_f-1\) satisfies a linear equation with coefficient \(\eta+a v/(S R^2)\) times \(dZ\), hence vanishes identically. Thus \(\Pi v=v\) and \(p\perp v\).

For large \(M=M(\delta)\) or larger, \(|v|\le R\) up to exit. In fact let \(D=|C_f|^2-1/S-R^2=|v|^2-R^2\). Its \(dZ\) coefficient is
\((\eta+a v/(S R^2))D\), and the \(d\bar Z\) coefficient is the conjugate. Its drift is
\[
 \frac{|a C_f|^2}{S}
    +\left|\eta+\frac{a v}{S R^2}\right|^2 |v|^2
     -\partial\bar\partial(1/S)- R^2(|\eta|^2+\kappa) .
\]
At \(D=0\) it is at most
\(R^2(|a\Pi|^2/S-\kappa)+C_\delta(M+1)|a|^2\).
By (BS2) this is negative by a fixed multiple of \(M^2|a|^2\) for \(M\) large. By continuity on the compact ranges after normalizing \(a\) to unit size, the drift stays nonpositive on a band about zero. It is zero when \(a=0\). This proves invariance: the real linear noise term proportional to \(D\) can be removed by dividing by its strictly positive stochastic exponential. The quotient has nonpositive drift and no noise while in that band, so cannot cross zero from below. This also rules out explosion of the local equation. Thus \(C_f\) is a bounded martingale with terminal value \(C_f(T)\).

Choose the boundary value of \(Y_f\) to be \(\mathbb E(C_f(T)\mid Z_T)\). This is bounded and analytic in the sense of boundary values: \(Z^j C_f\) is a bounded martingale for \(j\ge1\), so all negative coefficients vanish. The holomorphic Poisson extension gives the column. For the inverse identity, \(f(Z_s)\) is the conditional expectation of its bounded disk boundary function at \(Z_T\); hence \(f(Z_s)\) converges to that function at exit. Passing to the limit in \(f(Z_s)C_f(s)=1\) and conditioning gives \(fY_f=1\). These arguments use neither a randomized choice of a pre-existing inverse nor a pathwise boundary limit independent of the path.

## 3. Stability up to a stopping circle

Choose an even integer \(q>3\) with \(1-1/q\ge\alpha\), fix \(1/2<\beta<1\), and allow \(M\) to increase depending on these parameters and the gap. Use the same \(Z\) for \(f,g\), set \(U=C_f-C_g,\ w=f-g,\ u=1-|z|\), and keep the unmarked coefficients for \(f\). We will show, uniformly in boundary directions \(\xi\) and \(0<r\le1/2\),
\[
       \mathbb E\!\left[ |U_{\tau_r}|^q P_\xi(Z_{\tau_r})\right]
                  \le C \min\{1,(h/r)^q\},\qquad
 P_\xi(z)=\frac{1-|z|^2}{|1-\bar\xi z|^2}.                     \tag{BS4}
\]
Here \(h\) is as in (BS1). Cauchy's formula gives
\[
        |w|\le h/u,\quad |w'|\le C h/u^2,\quad
                                 |a|+|g'|\le C/u .
\]
Subtract (BS3) to write
\[
       dU=(\eta U+L)\,dZ,\qquad
 L=-p a U+L_1+L_2,\quad
 |L_1|\le C_\delta M^{-1}|a||U|,\qquad |L_2|\le C_{\delta,M} h/u^2.
\]
Indeed vary the old column first with \(f,a\) fixed. The quadratic term has Lipschitz constant \(C_\delta |a|/M\) on the ball of radius \(C_\delta M\). The remaining terms vary by \(C_{\delta,M}(|w'|+(|a|+|g'|)|w|)\), by the explicit formulas with denominators bounded away from zero. Also \(fU=-w C_g\), so in \(-p a U\) we may replace \(U\) by \(\Pi U\) at the expense of an additional \(L_2\) term.

Write \(H=|U|^2/R^2\). Its \(dZ\) coefficient is \(b=U^* L/R^2\), and its drift is \(d_0=|L|^2/R^2-\kappa H\) by differentiating the weight. By (BS2) there is an absolute \(c_0>0\) such that
\[
 \begin{split}
 d_0&\le -c_0 |a|^2 H+C_{\delta,M}h^2/u^4,\\
 |b|&\le C_\delta M^{-1}|a| H
                       +C_{\delta,M}\sqrt H\, h/u^2 .           \tag{BS5}
 \end{split}
\]
For the first line the main square costs \(|a\Pi|^2 H/S\), the \(L_1\) terms cost \(O_\delta(M^{-1})|a|^2 H\), and the cross term with \(L_2\) is absorbed by a small fraction of the remaining negative square and a multiple of \(h^2/u^4\). In the second line use \(U^*p=\overline{fU}/S\) to estimate the main term. No Lipschitz constant depending on \(M\) is used on the first term in that line.

Put \(P=P_\xi\). Then
\[
 |\partial\log P|=(1-|z|^2)^{-1},\qquad
        \partial\bar\partial P^\beta
                =-\beta(1-\beta)P^\beta/(1-|z|^2)^2.
\]
For \(l=q/2\), the drift of \(P^\beta H^l\) is bounded above by
\[
               -c P^\beta H^l/u^2+C P^\beta h^q/u^{q+2}.        \tag{BS6}
\]
To check this, divide the drift by \(P^\beta\). It is the sum of
\(lH^{l-1}d_0,\ l(l-1)H^{l-2}|b|^2\), the displayed negative weight term times \(H^l/P^\beta\) when written using \(\partial\bar\partial P^\beta\), and a cross term of size at most \(2l\beta H^{l-1}|b|/u\). By (BS5) and \(|a|\le C/u\), terms with no \(h\) other than the negative ones cost \(O_{\delta,l}(1/M)H^l/u^2\). Choose \(M\) large after fixing \(\beta,l,\delta\). The other positive terms are bounded by constants times \(H^{l-1}h^2/u^4\) and \(H^{l-1/2}h/u^3\), so Young's inequality with a small coefficient gives (BS6), including at \(H=0\).

Stop and take expectations. Since \(H(0)^{1/2}\le C h\), the bound is
\[
 \mathbb E[P^\beta H^l]_{\tau_r}
         \le C h^q\left(1+\int_{|z|\le1-r}
                     \ell(z) P_\xi(z)^\beta u^{-q-2} dA(z)\right)
         \le C h^q r^{1-\beta-q}.
\]
The angular mean of \(P^\beta\) is \(\le C_\beta u^{1-\beta}\) for \(\beta>1/2\), by integrating the kernel, and \(\ell\lesssim u\) near the boundary. On the stopping circle \(P\le2/r\), so \(P\le(2/r)^{1-\beta}P^\beta\), proving (BS4) with the second alternative. The bound by a constant follows from boundedness and harmonicity of \(P\).

## 4. Comparing successive circles

For \(t\in\mathbb D\) put \(v_0=1-|t|\) and
\[
           K_t(z)=\frac{1-|t|^2|z|^2}{|1-\bar t z|^2},\qquad
           A_r=\mathbb E\big[K_t(Z_{\tau_r})U_{\tau_r}\big].
\]
The kernel is the harmonic extension in \(z\) of the boundary Poisson kernel at \(t\); in particular it is a probability mixture of the \(P_\xi\). Hence (BS4) holds with \(K_t\) as weight. For \(0<r\le v_0/2\) we claim
\[
       |A_{r/2}-A_r|\le C\min\{1,h/r\}(r/v_0)^{1-1/q}.          \tag{BS7}
\]
Write \(X=Z_{\tau_r}, Y=Z_{\tau_{r/2}}\). By optional sampling the difference is \(\mathbb E[(K_t(Y)-K_t(X)) U_{\tau_{r/2}}]\). The first factor in weighted Hölder's inequality comes from (BS4) at \(Y\). With \(q'=q/(q-1)\) the remaining estimate needed is
\[
      \mathbb E |K_t(Y)-K_t(X)|^{q'} K_t(Y)^{1-q'}
                                                     \le C r/v_0 .
\]
The angle of \(X\) is Haar; the increment \(\theta\) to the angle of \(Y\) is independent of it and has Poisson density of radius \((1-r)/(1-r/2)\), bounded by \(C r/(r^2+\theta^2)\) on \([-\pi,\pi]\). For \(|\theta|\le v_0\), the two kernel values differ by at most \(C(r+|\theta|) K_t(Y)/v_0\), by the logarithmic derivatives of the Poisson kernel with denominator scale at least \(v_0\). Average in the orientation, using mean 1, and integrate \(((r+|\theta|)/v_0)^{q'}\) against the indicated density on this interval. The result is \(O_q(r/v_0)\) since \(q'>1\). For \(|\theta|>v_0\) the ratio \(K_t(X)/K_t(Y)\le C (|\theta|/v_0)^2\), by comparison of numerators and the triangle inequality for denominators. The orientation mean of the integrand is then at most \(C(1+(|\theta|/v_0)^{2(q'-1)})\), using mean 1 of each kernel. Its integral against the increment density is \(O_q(r/v_0)\) since \(2(q'-1)<1\). This proves (BS7).

At \(r_0=v_0/2\), \(|A_{r_0}|\le C\min(1,h/v_0)\). Sum (BS7) over \(r=2^{-j}r_0\). For \(h<v_0\) the two geometric sums split at \(r=h\) give \(C(h/v_0)^{1-1/q}\). For \(h\ge v_0\) boundedness suffices. As \(r\downarrow0\), \(A_r\) tends to \(Y_f(t)-Y_g(t)\) by bounded martingale convergence and continuity of the fixed harmonic kernel. This finishes (BS1).

## 5. What this supplies

In the rotating family \(F(t,\lambda t)\) the low radial information in the selected inverse is thus stable when the angle changes much less than \(1-|t|\). For \(f=g\) the same rule gives identical columns, and for a constant row the process stays at its initial column. Neither the pointwise balls nor (BS1) force nonnegative angular Fourier indices. A natural next test is to truncate angular frequencies on each dyadic disk band with an explicit bound on the high-frequency tail. The cost of summing errors in the supremum norm across the bands must be tracked.
