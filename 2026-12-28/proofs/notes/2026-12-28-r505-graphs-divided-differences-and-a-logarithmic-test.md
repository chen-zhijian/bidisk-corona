# R505. Graphs, divided differences and a logarithmic test

28 December 2026. Endpoint. This test separates classes of observations in R504 for general symbols. The symbol giving the logarithm does **not** satisfy the necessary tests on actual pair inverses. We give a positive estimate for divided differences of actual pair data, including arbitrarily high order collisions.

## 1. The symbol

For \(0<\rho<1\) put
\[
         Q_\rho(z,w)=-\log(1-\rho\bar z w),\qquad
             |z|=1,\quad |w|\le1,\qquad l_\rho=\log(1/(1-\rho)).
\]
Use the branch given by the series at zero. In \(X=C(\mathbb T_z,A(\mathbb D_w))\) its distance to \(A=A(\mathbb D^2)\) is at least \(l_\rho/2\), while for every disk algebra contraction \(\psi\)
\[
          \operatorname{dist}_{C(\mathbb T)}
            (Q_\rho(z,\psi(z)), A(\mathbb D_z))\le\pi .        \tag{GD1}
\]
For the lower bound average over rotating \(z,w\) by the same phase. The symbol is unchanged, and only the constant of an analytic approximant survives. The values at \(w=0\) and \(w=z\) differ by \(l_\rho\). Independently, the disk algebra contraction
\[
          (T p)(z)=\frac{p(z)-p(0)}{2z}
\]
evaluated on the fibers gives \(l_\rho/(2z)\), of disk distance \(l_\rho/2\) by its first negative coefficient.

For (GD1), \(z-\rho\psi(z)\) has one simple zero \(a\) in the disk by Rouché, so it factors as \((z-a)H(z)\) with \(H\) invertible in the disk algebra. It has a disk algebra logarithm, for instance by dilating and then correcting the small relative change. Thus modulo disk algebra functions the symbol on the graph is \(-\log(1-a\bar z)\), by continuity up to a constant multiple of \(2\pi i\). Subtract \(-\log(1-\bar a z)\). The difference has modulus at most \(\pi\), since \(1-\bar a z\) is in the right half-plane. Consequently the entire family of analytic weighted sums (SO4) with pointwise absolute sum at most one gives distance at most \(\pi\), by subtracting the corresponding weighted sum of analytic approximants.

## 2. General analytic disks see the growth

Let \(v\) be a continuous unimodular function of \(t\in\mathbb T\) equal to one exactly on a closed semicircle and with a continuous real argument. Then
\[
    \frac{-\log(1-\rho v)}{l_\rho}\ \longrightarrow\
            {\bf1}_{\{v=1\}}\quad\text{in first mean}.
\]
Use pointwise convergence and boundedness for \(\rho\) close to one, since the real part before division is between \(-\log 2\) and \(l_\rho\) and the imaginary part is bounded. The first negative Fourier coefficient of the limit has modulus \(1/\pi\).

Such \(v\) is uniformly approximable by ratios \(\psi/\phi\) of finite Blaschke products, allowing constants. Indeed approximate the real argument by a real trigonometric polynomial and write \(i\) times this polynomial as \(p-\bar p\) with \(p\) analytic polynomial. Approximate \(\exp p\) by a polynomial \(h\) having no zeros on the closed disk. Then \(h/\bar h=t^d/(\widetilde h/h)\) on the circle, with \(d=\deg h\) and \(\widetilde h(t)=t^d\overline{h(1/\bar t)}\). The denominator \(\widetilde h/h\) is rational inner. For each \(\rho\) choose the approximation sufficiently close **after** fixing \(\rho\). This yields
\[
  \sup_{\phi,\psi}\operatorname{dist}\big(Q_\rho(\phi,\psi),A(\mathbb D)\big)
                                \ge (1/\pi-o(1))\,l_\rho .      \tag{GD2}
\]
Here \(\phi,\psi\) are both finite Blaschke products. Thus this symbol cannot be \(R=G\wedge J\) in R504 at a fixed gap and uniform \(\|G\|\) as \(\rho\uparrow1\), by (SO6). No inference against the corona theorem follows.

## 3. Permitting a common divisor

For an actual pair \(F\), let \(\psi_1,\psi_2\) be disk algebra contractions, and \(B\) a finite Blaschke product such that \(\psi_1-\psi_2\in B A(\mathbb D)\). Abbreviate \(F_i(z)=F(z,\psi_i(z))\) and likewise \(G_i,J_i,R_i\) on the boundary. Then
\[
         \operatorname{dist}_{C(\mathbb T)}\left(
                        \frac{R_1-R_2}{B},A(\mathbb D)\right)
                                    \le C_\delta .             \tag{GD3}
\]
There is no degree dependence. Indeed \(F_1-F_2,\ J_1-J_2\) are divisible by \(B\) by polynomial approximation and closedness of the inner ideal. Choose disk inverses \(U_i\) of cost \(K\) as in R504. Keep \(U_1\), and replace \(U_2\) by
\[
             V_2=U_1+U_2(1-F_2U_1).
\]
It solves the second equation, has norm at most \(K+K(1+K)\), and agrees with \(U_1\) modulo \(B\). Thus \(U_1\wedge J_1-V_2\wedge J_2\) is divisible by \(B\). Subtract the quotient on the boundary. As in R504 §3 the two remaining terms are bounded by a fixed constant because the wedge of two kernel columns is zero. Division on the boundary costs one. This also handles in particular the observation \(T\) of §1.

The same replacement works for any number of graphs all congruent modulo the same \(B\), with a fixed reference \(U_1\), for analytic weights of pointwise absolute sum at most one whose sum is divisible by \(B\). The next test is a shared denominator with general moment cancellations that do not require pairwise congruence.
