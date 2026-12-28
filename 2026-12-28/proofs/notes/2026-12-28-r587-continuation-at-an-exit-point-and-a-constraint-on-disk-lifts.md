# R587. Continuation at an exit point and a constraint on disk lifts

28 December 2026. Endpoint. A necessary condition on local stochastic rules for pairs. It makes the graph effect of R586 unavoidable for the class below. The proof attaches a second disk by a moving automorphism. It does not require a universal invariant family of balls as an input.

## 1. Class and result

Fix \(0<\delta<1\), write \(S=|f|^2,\ p=f^*/S,\ v=C-p\) when \(fC=1\). Suppose that on all holomorphic disk rows \(f\) of length two with \(\delta<|f|<1\) on a neighborhood of the closed disk we use the equation
\[
 dC=T(f,C)[f']\,dZ,\quad C_0=p(f(0)),\qquad
 T(f,C)[a]=-p(aC)+v\{\eta(S)(a p)+k(S)(a v)\},                \tag{EC1}
\]
with smooth complex-valued \(\eta,k\) for \(\delta^2<S<1\). Use the Brownian convention of R584. Assume that for all these profiles the processes exist and have a common almost sure bound \(K\) up to exit. The inverse constraint is preserved by the equation. The polynomial formula can be used on all columns for purposes of local existence.

This form includes the smooth unitarily equivariant rules that preserve the constraint, are complex linear in the row increment and holomorphic in the free column variable on the entire fiber. Indeed rotate \(f\) to \((\sqrt S,0)\). The first coordinate of the differential is forced. Rotating the free coordinate \(v_2\) by \(e^{i\theta}\) rotates \(a_2\) by \(e^{-i\theta}\). Hence the coefficient of \(a_1\) in the second coordinate has degree one in \(v_2\), and that of \(a_2\) degree two by their Taylor series. The initial column depending equivariantly only on the starting row must be \(p\).

For every \(S\in(\delta^2,1)\) there is a positive finite \(R(S)\), the supremum of \(|v|^2\) at exit over the supports specified below, such that
\[
 \begin{gathered}
 \eta(S)=S R'(S)/R(S)\ \text{is real},\qquad
 k(S)=1/(S R(S)),\\
 R'(S)\ge R(S)/S+2/S^2,\qquad
 \eta(S)>1.                                                  \tag{EC2}
 \end{gathered}
\]
In particular (GT1) holds for the rule (EC1) with its terminal conditioning as in R584, with a positive constant allowed to depend on the rule. The disk gap and uniform bound requirements are important. There is no statement here about disk solutions that use nonlocal information.

## 2. Exit supports and continuation

For every profile let \((f(Z_T),C_T)\) have its joint law at disk exit \(T\). Let \(\mathcal R\) be the union of these supports followed by closure within \(\delta<|f|<1,\ fC=1,\ |C|\le K\). The frozen-row fiber at each \(f\) is nonempty by the constant profile, compact and equivariant. Every support point for one profile can be realized with a specified exit direction in the joint support including \(Z_T\), by compactness. Precompose by a rotation to take this direction to 1. Rotational invariance and the complex-linear differential give the same law after this identification.

The two continuation facts used below are these.

* From a state \((f_*,C_*)\in\mathcal R\), along every sufficiently short straight row segment in the shell, deterministic transport \(dC=T(f,C)[df]\) takes the state to another state of \(\mathcal R\). One can concatenate segments while the ordinary differential equation stays bounded in the shell.
* Let \(g\) be a new disk profile with \(g(-1)=f_*\), and suppose its deterministic transport along \([-1,0]\) from \(C_*\) is defined with finite range and ends at \(C_1\). Start (EC1) on \(g\) at \(C_1\) instead of its prescribed initial column. Its path is bounded by \(K\) almost surely and its joint exit state belongs to \(\mathcal R\) almost surely.

Here are details justifying the use of supports and the boundedness in the second assertion. First take the state in the support of a single profile \(f\) at 1. With \(0<r<1\) set
\[
 \phi_r(z)=\frac{z-r}{1-rz},\qquad
 h_r(z)=f(z)+g(\phi_r(z))-f_* .
\]
It is an admissible profile for \(r\) sufficiently close to 1. Away from \(1\), \(\phi_r\to-1\) locally uniformly up to the circle, and near \(1\) the \(f\) term stays uniformly close to \(f_*\). Compactness of the two closed-disk row ranges in the open shell proves the claim. In the second coordinate chart \(w=\phi_r(z)\), the profile \(h_r(\phi_r^{-1}(w))\) tends in \(C^1\) to \(g(w)\) on compact sets of the closed disk missing \(-1\).

We record the elementary support details to handle the shrinking region in the first chart.

1. For any tolerance, on a circle of radius \(s<1\) sufficiently near 1 the process for \(f\) can first hit that circle near \(1\) with column near \(C_*\) with positive probability. This follows by almost sure convergence at exit and the joint support. For fixed \(s\) the same open test, slightly enlarged, holds for \(h_r\) as \(r\uparrow1\), by uniform convergence of coefficients and initial values on the smaller disk. For clarity, on compact ranges truncate the column coefficients outside a larger ball to be globally Lipschitz. The second-moment maximal inequality for the stochastic integrals and Gronwall's inequality give convergence in probability uniformly on bounded time intervals. Increase the deterministic time cutoff to cover the stopping time, which is almost surely finite. The known bound makes truncation immaterial.
2. On a fixed profile the process starting from an interior point can with positive probability follow any specified piecewise smooth interior path and its deterministic transport to prescribed accuracy in arbitrarily short time, provided this transport stays finite. Parametrize the path on a unit interval and run it in time \(\varepsilon\). Add its deterministic velocity to the Brownian driver. The law on the finite interval is equivalent to the original one by the exponential density for a deterministic square-integrable drift (or use polygonal paths and the ordinary translated Gaussian increments with unchanged bridges). On rescaling time, the noise has coefficient \(\sqrt\varepsilon\), so the same maximal inequality and the ordinary integral estimate with the path speed give convergence in probability to the prescribed transport. Use a compact neighborhood of the path and truncate before passing to the limit. This also works from a sufficiently small open neighborhood of a starting state. The probabilities need not be bounded below as \(r\uparrow1\).
3. Apply this steering after the hit in step 1. Join to the real point \(s\) by a short path, then follow the diameter from \(s\) to \(r\), the point corresponding to \(w=0\). On the short joining path in \(|z|\le s\) the derivatives of \(h_r\) are bounded by the bound for \(f'\) plus one for sufficiently large \(r\). On the diameter, the variation of \(f\) is at most \((1-s)\|f'\|_\infty\), whereas \(\phi_r\) runs from \(\phi_r(s)\to-1\) to 0. Continuous dependence for the ordinary equation in row variation norm shows that the transported column can be made arbitrarily close to \(C_1\). Indeed one compares to the path \(g\circ\phi_r\), with uniformly bounded total variation, an error of size \(O_f(1-s)\) in values and variation, and the missing initial segment tending to zero. The tolerance for the final steering in the physical disk can be arbitrarily small after \(r\) is fixed, so its endpoint can be taken as close to 0 as desired in the \(w\) chart.
4. Continue from such states with ordinary Brownian motion. Under the automorphism the driver changes to complex Brownian motion with the conformal time change \(d\tau=|\phi_r'(Z)|^2 ds\), by the complex brackets and harmonicity. The chain rule gives exactly (EC1) for \(h_r\circ\phi_r^{-1}\). Equivalently this follows by applying the inverse automorphism to the new driver. The strong Markov property applies at the first stop followed by the prescribed finite steering time on its positive-probability event. Conditional on almost every resulting state, the future has the bound \(K\) and its exit pair lies in \(\mathcal R\), since these properties hold for the original profile \(h_r\). Choose such a state for each successively smaller tolerance. The future laws converge, with column cutoff outside \(K+1\), to the law for \(g\) started at \(C_1\). To see this, couple the new drivers by the same Brownian increments. Exit times from starting points tending to 0 converge almost surely to the exit time from 0, since the path immediately visits the exterior after reaching the circle, by the one-dimensional normal projection. The limiting path up to exit stays a positive distance from \(-1\) almost surely by compactness and the nonatomic exit law. Localize away from that point and at a bounded time, and apply step 1's estimate on the common time interval. On the vanishing remaining time the localized bounded coefficients give a vanishing error in probability by the same inequality. Then remove the localization. Hence the limit stays within \(K\), so the column cutoff is inactive, and the exit pair belongs to the relatively closed set \(\mathcal R\). No positive lower bound on the probability of attachment was used.

For the deterministic transport assertion take \(g\) affine along the new diameter with its endpoints the two prescribed rows, for a sufficiently short segment. Steer in the second chart from 0 nearly to 1, and finish by Brownian exit. For a fixed smooth profile the latter column displacement tends to zero in probability as the starting point tends to 1 by the expected exit time \(1-|w|^2\) and a stopped coefficient bound. The exit location tends to 1 in probability. This yields the endpoint in \(\mathcal R\) by closure. For a state in the closure of the original supports use approaching states, replacing \(g\) by \(g+f_*^{(j)}-f_*\) at each attachment. Ordinary continuous dependence and the bounded-coefficient argument in step 4 prove both assertions in the limit.

## 3. Consequences of the continuation

Define \(R(S)=\max\{|v|^2:(f,C)\in\mathcal R\}\) for each fixed row of squared length \(S\); this is independent of its direction by equivariance. It is positive. From \((f,p)\) with \(f=(\sqrt S,0)\), transport along a small segment with increment in the second row coordinate. At the start the column differential is zero, while the second component of \(p\) changes to first order by the conjugate of the second increment divided by \(S\). A subsequent real radial change restores the length and keeps the free component nonzero.

On \(f=(\ell,0)\), radial complex transport satisfies
\[
                       d v_2=\eta(|\ell|^2)v_2\,d\ell/\ell .
\]
Short segments and their reverses preserve the endpoint fibers bijectively, since for these segments the equation is linear on the free component. Thus their multipliers give the same ratio for the maximal radii. Along the positive real line this gives smoothness and \(S R'/R=\Re\eta\). Along an imaginary infinitesimal displacement of \(\ell=\sqrt S\) the derivative of this radial maximum is zero, giving \(\Im\eta=0\).

Now start at a maximizing column with \(v=(0,\sqrt{R(S)})^t\). Move along \((\sqrt S,x)\) with complex increment \(dx\) at \(x=0\). The differential of \(|v|^2\) there is
\[
          2\Re\left[\sqrt{R(S)}(k(S)R(S)-1/S)\,dx\right].
\]
Since the upper bound \(R(S+|x|^2)\) changes only to second order, this must vanish in every direction. It gives the value of \(k\) in (EC2).

## 4. The stochastic restriction

Write \(L(S)=1/S+R(S)\). For any fixed row \(f\), maximizing \(C\), and row direction \(a\), let \(g(z)=f+\epsilon a z(z+1)\). This stays in the shell for small \(\epsilon\). From \(-1\) to 0 it goes out and retraces a straight segment, so the deterministic transport there returns the same \(C\). Apply §2 to start at the center with that column. The exit norm squared is bounded by \(L(|g|^2)\). Taking expectation and using Itô's formula at small \(\epsilon\) gives
\[
   \|T(f,C)[a]\|^2\le L'(S)|a|^2+L''(S)|a f^*|^2 .             \tag{EC3}
\]
In detail the mean column square is \(L(S)\) plus the integral in expectation of \(\epsilon^2|2Z+1|^2\|T(g,C_s)[a]\|^2\). The common bound and smoothness give \(C_s\to C\) in probability up to exit by the maximal inequality. Divide the increase by \(\epsilon^2\) and use dominated convergence for time times probability, noting the exit time has finite mean. The limit is \(2\|T(f,C)[a]\|^2\), by the mean square of \(z(z+1)\) on the circle. The mean increase of \(L(|g|^2)\) divided by \(\epsilon^2\) tends to twice the right side in (EC3) by Taylor expansion, since the mean and pure second moment of \(z(z+1)\) vanish.

Taking \(f=(\sqrt S,0)\), \(a=(0,1)\) gives \(L'\ge R/S+1/S^2\), or (EC2). Retaining both directions gives the stronger restriction
\[
 S R\,\eta'(S)\left(\frac{\eta(S)-1}{S}
                            -\frac{2}{S^2 R}\right)
                          \ge\frac{(1+\eta(S))^2}{S^2}.       \tag{EC4}
\]
Indeed in variables \(\alpha=a p,\ \beta=a v\), \(|a|^2=S|\alpha|^2+|\beta|^2/R\), and the left side of (EC3) is
\(|\alpha+\beta|^2/S+R|\eta\alpha+k\beta|^2\). The two diagonal entries of the difference of forms are the two factors on the left in (EC4), with off-diagonal entry \(-(1+\eta)/S\). Both diagonals must be positive.

## 5. The graph effect

For (GT2) compute \(T((a+b,b),C)[(1,1)]\) in the notation of R586 §3. Its second-coordinate derivative in \(\bar b\) at \(b=0,\ C=(1/a,0)^t\) is
\[
                         -(1+\eta(a^2))/a^3 <0 .
\]
All smooth polynomial-in-column estimates there apply on a fixed compact range by the common path bound. The polynomial coordinate change, occupation estimates and identification of the boundary test in R586 apply without alteration. This proves (GT1) for every rule in §1.

The path bound is stronger than boundedness of an analytic solution after conditioning. Formula (EC3) comes from an exit-state maximum and may not be imposed on an arbitrary solution chosen for each whole row. Thus the obstruction does not apply to the unrestricted corona problem. One further question is whether a family of local rules with parameters changing with the aperture could have a common path bound and escape the graph estimates. The constants in R586 involve derivatives of the rule, while (EC4) is a one-sided curvature restriction.
