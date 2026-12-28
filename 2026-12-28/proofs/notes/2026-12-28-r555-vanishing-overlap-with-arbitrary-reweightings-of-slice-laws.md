# R555. Vanishing overlap with arbitrary reweightings of slice laws

28 December 2026. Endpoint. A new conditional restriction at \(S_z\le1\). The law need only have small **absolute** parent moments. Its common mass with **every** reweighting of a slice law tends uniformly to zero. The point is to estimate oscillation of a moving analytic first moment on each arc by a power strictly below one of a single fixed density. The strict inequality makes the maximal estimate integrable even when the marginal weights are concentrated on many scales.

## 1. Statement

Use the row class \(F\in A^{1\times m},\ \delta\le|F|\le1\) on the closed bidisk and any nonconstant algebra inner function \(p\). Assume that for each \(b\in\mathbb D\) there is a column \(G_b\in A^m\) such that
\[
 q_b=1-FG_b\in\beta_b(p)A,\qquad
 \sup\operatorname{dist}(q_b,[0,1])\le\epsilon,\qquad
 \|G_b\|_\infty\le K,\qquad \beta_b(t)=(t-b)/(1-\bar b t).
                                                                  \tag{VO1}
\]
No choice measurable in \(b\) is required. Use \(0<\epsilon<1,\ K\ge1\). Under \(S_z(m,\delta)\le1\), the hypothesis holds for arbitrary fixed \(\epsilon\) with a uniform \(K\) for \(p=z,w\) by the slice conclusion R438 §1 and disk automorphisms. For \(zw\) use the near-unit residual in the justification of R538 (WD1) followed by the same polynomial as in R438. The proof below uses only (VO1).

Let \(\sigma\) be any torus probability, write
\[
 h=\sup_{\|J\|_\infty\le1}\left|\int FJ\,d\sigma\right|,
\]
and let \(\rho\) be a torus probability annihilating \(pA\). Then \(p_*\rho=dm\), circle Haar. For every \(g\ge0\) of Haar integral one put \(\tau=g(p)\rho\). With \(\wedge\) the lesser density relative to a common dominating measure, we have the absolute-constant estimate
\[
                 \boxed{\quad \|\sigma\wedge\tau\|
                                \le C(\epsilon+Kh)^{1/5} .\quad} \tag{VO2}
\]
There are no restrictions on the density of \(p_*\sigma\) or on \(g\). In particular for a sequence with \(h\to0\) and (VO1) at every fixed tolerance, take that limit first, then decrease the tolerance. The common mass tends to zero uniformly in both \(g,\rho\). Compare R461 (RIC2)–(RIC3), which use a relative inequality, and R539 (OB2)–(OB3) for approximation in a reweighted law.

## 2. Local estimate for analytic densities near a ray

Write \(r=2/3\), and \(\|\cdot\|_{r,b}\) for the \(r\)-quasinorm against the probability \(P_b\,dm\). For \(H\in H^1(\mathbb D)\), at each \(b\) there is a number \(c_b\ge0\), which can be taken zero if \(H(b)=0\), such that
\[
   \|H-c_b\|_{r,b}
          \le C\|H\|_{r,b}^{1/2}
                        \|\operatorname{dist}(H,[0,\infty))\|_{r,b}^{1/2}.
                                                                  \tag{VO3}
\]
To see this, precompose with the involution taking zero to \(b\). The new function belongs to \(H^1\) for each fixed \(b\), by composing a harmonic majorant of its modulus, and its boundary distribution is the desired Poisson distribution. We work now at zero. Factor the nonzero function as \(H=B u^2\), with \(B\) inner and \(u\) the analytic square root of the outer factor, in \(H^2\). The zero function is immediate. On the boundary
\[
         |Bu-\bar u|^2=2(|H|-\Re H)
                       \le 4\operatorname{dist}(H,[0,\infty)).
\]
Thus the difference is small in \(L^{2r}\). Since \(2r=4/3>1\), the nonnegative and strictly negative projections are bounded there by the elementary fourth-norm computation of R319 §1 and duality. Applying these projections to \(Bu-\bar u\) gives
\[
     \|Bu-\overline{u(0)}\|_{2r}
              +\|u-u(0)\|_{2r}
        \le C\|\operatorname{dist}(H,[0,\infty))\|_r^{1/2}.
\]
Multiply out \(H-|u(0)|^2\) using these two errors and use Hölder at \(2r\) for the factors, including \(|u(0)|\le\|u\|_{2r}\). This proves the estimate with \(c_0=|u(0)|^2\). If \(H(0)=0\), the first error bounds \(|u(0)|\) by taking the mean. This bounds \(|u(0)|^2\) by the right side of (VO3) and permits \(c_0=0\). The quasi-triangle inequalities used here follow from subadditivity of the \(r\)-th power. Transport back to \(b\).

The use of the nonnegative **ray** is essential for the square identity estimate. Merely small imaginary part in a quasinorm of order less than one is not the same assertion.

## 3. Fixed majorants for all the moving tests

Put \(\nu=\sigma\wedge\tau\), \(p_*\nu=s\,dm\), \(0\le s\le g\), and let \(f\) be the density of the absolutely continuous part of \(p_*\sigma\). Then \(s\le f\). By uniform-norm Hahn–Banach and the representation of continuous linear functionals by measures, there is a row measure \(\mathcal E\) of total variation \(h\) such that \((F\sigma-\mathcal E)\) annihilates all algebra columns. For \(h>0\) let \(f_1\) be the density of the absolutely continuous part of \(p_*(|\mathcal E|/h)\), with \(f_1=0\) for \(h=0\). Write \(f_0=f+f_1\), so \(\int f_0\le2\). We do not require \(\mathcal E\ll\sigma\).

For each \(b\), the complex measure
\[
                   p_*\big((F\sigma-\mathcal E)G_b\big)
\]
has all nonnegative analytic moments zero. By the F. and M. Riesz theorem it has an analytic \(H^1\) density \(H_b\), with \(H_b(0)=0\). Take absolutely continuous parts after pushing forward. With \(\lambda=\epsilon+Kh\), we get
\[
 \begin{split}
 \operatorname{dist}(H_b(t),[0,f(t)])&\le\lambda f_0(t),\\
 \Re H_b(t)&\ge s(t)-g(t)R_b(t)-\lambda f_0(t),\\
          R_b(t)&=\int |q_b|\,d\rho_t,\qquad
                   \int P_b R_b\,dm\le C\epsilon .               \tag{VO4}
 \end{split}
\]
Here \(\rho_t\) are the conditional probabilities of \(\rho\) over \(p=t\). Indeed \(FG_b=1-q_b\) is within \(\epsilon\) of \([0,1]\), and on the part \(\nu\) its real part is at least \(1-|q_b|\). The latter absolute error pushes to a density dominated by \(gR_b\) because \(\nu\le\tau\). For the last inequality, \(P_b(p)q_b\) has integral zero on \(\rho\): on the circle \(P_b(t)\beta_b(t)=(1-|b|^2)t/(1-\bar b t)^2\). Thus \(|q_b|\le\Re q_b+2\epsilon\) suffices. All pointwise assertions are almost everywhere for the particular \(b\). We will need only countably many.

Assume \(\lambda\) small, since otherwise (VO2) follows from the total mass. By (VO3) applied separately to each \(H_b\), there is a \(c_b\ge0\), with \(c_0=0\), such that
\[
              \|H_b-c_b\|_{r,b}\le C\sqrt\lambda\,\|f_0\|_{r,b}.
                                                                  \tag{VO5}
\]
In particular there is a **single integrable majorant** for the size factor at all arcs. Let \(A=(\mathcal M f_0^r)^{1/r}\) with the uncentered arc maximal operator. Then
\[
      \int A\,dm\le C,\qquad
          \|f_0\|_{r,b_I}\le C\inf_I A
\]
for the point \(b_I\) below the midpoint of an arc \(I\) at depth its length in turns. The first assertion uses the strong \(L^{1/r}\) maximal estimate as in R551 §2. The second follows by decomposing the Poisson kernel into doubled arcs, with coefficients bounded by \(C2^{-j}\) on their normalized averages. We have \(f_0\le A\) almost everywhere.

## 4. Level sets

Put \(R=\lambda^{-1/5}\). Discard the set where \(A>R s\) or \(g>R s\), at cost at most \(C/R\) in the integral of \(s\). At each dyadic height \(T=2^k\) let
\[
             E_k=\{ T\le s<2T,\ A\le R s,\ g\le R s\}.
\]
We show
\[
                m(E_k)\le C\alpha\,m\{f_0\ge T/8\},
                           \qquad \alpha=C_0\lambda^{1/5},       \tag{VO6}
\]
where \(C_0\) is a sufficiently large absolute constant. Assume \(\lambda\) small enough that \(\alpha<1/4\).

Take any dyadic interval \(I\) on which \(m(E_k\cap I)\ge\alpha |I|\), and use \(b=b_I\). Then \(\|f_0\|_{r,b}\le C R T\). The proportion of \(I\) where \(|H_b-c_b|>T/8\) is at most \(C(R\sqrt\lambda)^r=C\lambda^{1/5}\) by (VO5). The same bound holds on the dyadic parent of \(I\), if present, since \(P_b\) there is bounded below by a fixed multiple of the reciprocal parent length. On \(I\) the proportion with \(R_b>1/(8R)\) is at most \(C R\epsilon\) by (VO4). Choose \(C_0\) large. Some point in \(E_k\cap I\) avoids both exceptions and satisfies all the density bounds. There \(\Re H_b\ge T-2RT/(8R)-2\lambda R T\), so \(c_b\ge T/2\) for small \(\lambda\). In particular \(I\) cannot be the whole circle, since \(c_0=0\). On most of its parent, say at least half, \(|H_b|\ge3T/8\), and hence \(f_0\ge T/8\) by (VO4).

Take the maximal intervals with the stated \(E_k\) density. They cover \(E_k\) up to a null set by differentiation. Among their parents keep the maximal ones. These are disjoint, each has \(E_k\) density below \(\alpha\) by the original maximality, and each has \(f_0\ge T/8\) on at least half its length. This proves (VO6). Now
\[
       \int s\,dm\le C/R+\sum_k 2^{k+1}m(E_k)
                  \le C/R+C\alpha\int f_0\,dm\le C\lambda^{1/5}.
\]
The dyadic height sum is bounded pointwise by a geometric series. This finishes (VO2).

## 5. Scope

The singular part of \(p_*\sigma\) cannot contribute to the overlap with \(\tau\), and was never assumed absent. At the other extreme \(g\) may be supported on arbitrarily short arcs. A direct first-norm maximal bound on \(f_0\) in §3 would introduce an uncontrolled logarithm, hence the analytic factorization step.

The conclusion excludes positive common mass, even when \(\sigma\) has an unrelated second component of comparable size. It does not prove existence of such common mass on a general failure law. The next test is separation with an arbitrary extra cost measure. The variation probability of a singular Hilbert vector has small **absolute** parent moments, which is enough for (VO2). This should yield near-contractive residuals small on each reweighted class.
