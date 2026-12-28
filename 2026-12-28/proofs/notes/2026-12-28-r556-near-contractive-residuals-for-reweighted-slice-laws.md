# R556. Near-contractive residuals for reweighted slice laws

28 December 2026. Endpoint, conditional on (VO1) of R555 at every fixed tolerance. We keep a uniform norm bound arbitrarily near one on the residual while achieving arbitrarily small error on a prescribed reweighting of **all** the base laws. This strengthens the ambient estimate R539 (OB3) in this respect. At \(p=z,w\) the prescribed marginal may also have a singular part, with completely arbitrary conditionals there.

## 1. A general separation statement

Let \(\mathcal T\) be a nonempty compact convex set of torus probabilities (weak star topology). Let \(F\) be a bidisk algebra row as in R555. Suppose that for all torus probabilities \(\sigma\) and all \(\tau\in\mathcal T\)
\[
 \|\sigma\wedge\tau\|\le C_0(\epsilon+K h_\sigma)^{1/5},\qquad
       h_\sigma=\sup_{\|J\|_\infty\le1}\left|\int FJ\,d\sigma\right|.
                                                                  \tag{RS1}
\]
For \(L\ge1,\ 0<\eta\le1/4\), assume \(K\ge1,\ 0<\epsilon\le c\eta^{10}L^{-5}\) with \(c=c(C_0)>0\). There is a column \(G\in A^m\) with
\[
 \|1-FG\|_\infty^2+
          L\sup_{\tau\in\mathcal T}\|1-FG\|_{2,\tau}^2\le1+C\eta,
       \qquad \|G\|_\infty\le C L^5\eta^{-10}K .                  \tag{RS2}
\]
The constants depend only on \(C_0\). No upper bound on the degree or on an individual inverse enters.

Fix two arbitrary probabilities \(\mu,\nu\), and a member \(\tau\) of \(\mathcal T\). Use the analytic closure \(X\) in the second norm of
\[
                        \Lambda=\mu+L\tau+\eta\nu .
\]
For a unit vector \(x\in X\), let \(d\sigma_x=|x|^2d\Lambda\). Then
\[
       h_{\sigma_x}\le\|M_F^*x\|,\qquad
       \sqrt L\int|x|d\tau\le\int\sqrt{d\sigma_x\,d\tau}
                       \le\sqrt{2\|\sigma_x\wedge\tau\|}.        \tag{RS3}
\]
The first inequality uses the column \(Jx\in X^m\), of norm at most one when \(\|J\|_\infty\le1\). The second follows from \(\Lambda\ge L\tau\), and the last from Cauchy–Schwarz on the smaller and larger of the two densities. Thus
\[
 \begin{split}
 |\langle 1,x\rangle_X|
 &\le\sqrt{1+\eta}+\sqrt{2LC_0}\,
                    (\epsilon+K\|M_F^*x\|)^{1/10}\\
 &\le 1+C\eta+C L^5\eta^{-9}K\|M_F^*x\| .
 \end{split}                                                     \tag{RS4}
\]
This uses the elementary linear majorant of the concave tenth power at a positive threshold. By homogeneity insert \(\|x\|\) on the constant term for arbitrary \(x\). Separating in \(X\) from the sum of the error ball and the image of the column ball gives an approximant to 1 with error at most \(1+C\eta\) and column norm at most \(B=C L^5\eta^{-9}K\) in the second norm of \(\Lambda\). One may either use weak compactness of the balls or allow slack. Approximate by algebra columns, adjusting the constants. In particular, with \(\beta=\eta^2/B^2\),
\[
 \inf_{G\in A^m}\left(\int |1-FG|^2\,d(\mu+L\tau)
                       +\beta\int |G|^2\,d\nu\right)\le1+C\eta
\]
since \(\int |G|^2d\nu\le B^2/\eta\) for that approximant. The estimate holds uniformly in \(\mu,\nu,\tau\). Minimax on their compact convex product gives the same bound with the three separate suprema inside the infimum. Indeed the expression is continuous affine in the laws and continuous convex in the algebra column. Allow slack \(\eta\) and use \(\beta^{-1/2}=B/\eta\). This proves (RS2).

## 2. Application with a prescribed marginal

For each of a fixed finite list of inner functions \(p_i\) with (VO1) at every tolerance, choose a fixed \(g_i\ge0,\ \int g_i dm=1\). Consider
\[
      \mathcal T_i=\{ g_i(p_i)\rho:\ \rho\perp p_i A,\quad
                                     \rho\text{ a torus probability}\}.
                                                                  \tag{RS5}
\]
The sets considered are nonempty. Each is compact convex. For compactness the mapping on the base laws is weak-star continuous, by approximating \(g_i\) in first norm by continuous functions and using the common Haar marginal. The convex hull of the finite union is compact since each member uses just one element per set with mixture coefficients in a compact simplex. For nonnegative densities \(\min(x,\sum y_i)\le\sum\min(x,y_i)\), so (RS1) follows from (VO2) with \(C_0\) enlarged by at most the list size. Use a common \(K\) over the list. The same conclusion holds with any compact convex family each member of which is dominated by \(D\) times a member of this hull, at additional factor \(D\ge1\) in \(C_0\).

For \(p_i=z\) or \(w\) one may replace Haar density \(g_i\) in (RS5) by an arbitrary prescribed probability \(\lambda_i=g_i dm+\lambda_i^s\). Use the family of sums
\[
          g_i(p_i)\rho+\tau_s,\qquad (p_i)_*\tau_s=\lambda_i^s ,
                                                                  \tag{RS6}
\]
where \(\tau_s\) is positive, otherwise unrestricted. The family is again compact convex. The absolutely continuous part uses (VO2) after normalizing its mass, omitting a zero part. The singular part of the marginal of \(\sigma\) has mass at most \(C h_\sigma\) in this case. To see this for \(p_i=z\), take the error row measure \(\mathcal E\) of R555 §3. For every algebra column \(J\), \(z_*((F\sigma-\mathcal E)J)\) has zero analytic moments and hence vanishes on the singular support. Use a Borel Haar null set \(S\) carrying the singular part of \(z_*\sigma\). On \(z\in\mathbb T\) choose a uniformly bounded column \(V(z,\cdot)\), continuous in \(z\) in disk algebra norm, with \(FV=1\). This follows from uniform disk division at each boundary parameter and a partition of unity after local correction. Approximate it uniformly by sums of products of continuous functions of \(z\) with algebra columns in \(w\). The vanishing on \(S\) thus gives
\[
             \sigma(z\in S)=\int_{z\in S} d\mathcal E\, V
                               \le C h_\sigma
\]
in absolute value. The other axis is symmetric. This extends (RS1) since \(h_\sigma\le1\).

Consequently, assuming \(S_z\le1\), for any fixed \(0<\alpha<1\) the budget can be chosen uniformly so a **single** column satisfies
\[
     \|1-FG\|_\infty\le1+\alpha,\qquad
             \sup_{\tau\in\mathcal T}\|1-FG\|_{2,\tau}\le\alpha
                                                                  \tag{RS7}
\]
for the families just described with \(z,w,zw\), restricting the singular additions to the two axes. Choose \(L\) sufficiently large and \(\eta\) small, then \(\epsilon\), and then \(K\) from (VO1). The fixed densities and singular measures may vary arbitrarily from row to row. The choice of column may depend on them, and is independent of the base laws in (RS5) and of all conditionals in the singular part. For instance with \(p=z\) and an arbitrary first marginal this handles all its products with arbitrary second laws at once, and many additional dependent laws.

One may also replace the supremum bound in (RS7) by
\[
             \sup\operatorname{dist}(1-FG,[0,1])\le\alpha         \tag{RS8}
\]
while keeping the second-norm bound. Use the polynomial of R438 §1 fixing zero and one and taking \(|v|\le1+\xi\) into this neighborhood, for some \(\xi>0\). Apply (RS7) first with tolerance small enough for its disk and for the bound on the polynomial divided by \(v\). The resulting \(1-\mathrm{polynomial}(1-FG)\) has an algebra lift by the other divided difference at one.

## 3. Checks and scope

For a varying \(\tau\) with no prescribed marginal, the union over all marginal profiles need not be convex. The argument would need (RS1) on its **entire convex hull**. With point masses allowed in (RS6) that hull already contains all finite laws, so replacing the optimization order would decide the full problem. No such interchange was made. For \(L=1\) the extra term of (RS2) costs little at large inverse cost because every uniformly budgeted residual then has supremum tending at least to one.

The same proof in the reverse direction at the qualitative level is useful. If (RS8) and small second norm hold at every fixed tolerance with uniform budget on a family, then for any law with \(h_\sigma\to0\), \(FG\) has first norm at most \(2\alpha+h_\sigma\|G\|_\infty\) on \(\sigma\), using its distance to the real interval. Integrating \(1\le |FG|+|1-FG|\) over the common part of \(\sigma,\tau\) shows its mass tends to zero. Thus vanishing overlap captures precisely the separation needed for such a convex family, up to the order of limits. A further test is the effect on saturation in the quadratic-moment problem, where only part of a hard law can remain outside a slice base.
