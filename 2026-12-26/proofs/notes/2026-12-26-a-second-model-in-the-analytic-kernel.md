# A second model in the analytic kernel

26 December 2026. Use (MAS1) in
[Minimum adjoint error](2026-12-26-minimum-adjoint-error-on-label-subspaces.md),
and assume \(S_z\le1\) under failure. Work in the first Wold
model from (19)–(20) of
[Moving fibers](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex).
The statements also hold for the second model by symmetry.

## 1. A conjugate direction in the kernel

Write \(\mathcal H=\overline A^{L^2(\mu)}\),
\(\mathcal W=\mathcal H\ominus z\mathcal H\) and set
\[
       \mathcal K=\ker(M_F:\mathcal H^m\to\mathcal H),\qquad
       \mathcal V=\mathcal K\ominus z\mathcal K .
\]
This invariant subspace has pure shift since the ambient
shift is pure. Its Wold identification sends \(z^j v\)
to the corresponding power times the constant vector
\(v\in\mathcal V\). The inclusion into the ambient column
space is represented by an analytic isometric multiplier
\(\Theta:H^2(\mathcal V)\to H^2(\mathcal W^m)\), using the
same letter for its function. This follows by intertwining
the two shifts. Its boundary values are isometries a.e.
by testing the inner products of shifted constants.

Define the analytic row \(H\) on the first disk by the
boundary formula
\[
                  H(\zeta)v=\int(E/\lambda)v\,d\mu_\zeta,
                             \qquad v\in\mathcal V.              \tag{AKM1}
\]
Here \(v\) in the integral is a physical column, and
the pairing is bilinear. Its conditional norm equals
\(\|v\|\) a.e. by the wandering property. Consequently
\(\|H\|_\infty\le1+o(1)\). Analyticity with \(H(0)=0\)
follows from (19) tested on \(z^j v\), \(j\ge0\), using
\(Fv=0\) and density. For \(Z\in H^2(\mathcal V)\)
with physical column \(k\in\mathcal K\),
\[
                    H(b)Z(b)=\int(E/\lambda)k\,d\mu_b,
                              \qquad d\mu_b=P_b(\zeta)d\mu.     \tag{AKM2}
\]
First use polynomials in \(z\) with coefficients in the
wandering space, then second norm convergence at fixed
\(b\). Conditional pairings can be taken simultaneously
on countable dense sets, as in the ordinary Wold model.

Let \(V_b\) be the physical wandering vector for \(X(b)\)
in the original space, and let \(W_b\) be the column in
\(\mathcal V\) representing the **constant** \(H(b)^*\)
in the kernel model. The new direction is anti-analytic
as a function of the center. Then
\[
 \boxed{\quad
      \sup_{b\in\mathbb D}
       \left(\left|\|H(b)\|^2-x_b\right|
                    +\|W_b-g V_b\|_{L^2(\mu_b)}\right)=o(1).
       \quad}                                                    \tag{AKM3}
\]
Here \(g\) is the normalized near-minimum inverse
\(Fg=\lambda\) of (MAS1). The estimate controls the
same physical label in two different invariant spaces.

### Proof

Take the common filters \(Q_b=FG_b\) with
\(Q_b(b,w)=1,\ \|Q_b\|_\infty\le1+o(1)\) and
\(\lambda\sup_b\|G_b\|_\infty=o(1)\), using (20).
We have uniformly
\[
    \|V_b-Q_b\|_{L^2(\mu_b)}=o(1),\qquad
      \int Q_b\,d\mu_b=x_b+o(1),\qquad
      \int |Q_b|^2d\mu_b=x_b+o(1).                              \tag{AKM4}
\]
For any \(v\in\mathcal V\), the column \((1-Q_b)v\)
is divisible by \(\beta_b(z)\) **in the kernel**, by
the algebra divisibility and invariance under multipliers.
Thus (AKM2) is unchanged if we replace the constant \(v\)
by \(Q_b v\). By (MAS1), (AKM4) and Cauchy–Schwarz with
\(\|v\|_{L^2(\mu_b)}=\|v\|\),
\[
   |H(b)v|=\left|\int(E/\lambda)Q_b v\,d\mu_b\right|
                    \le(\sqrt{x_b}+o(1))\|v\|.
                                                                    \tag{AKM5}
\]
Indeed the squared second norm of \(Q_b E/\lambda\)
is \(x_b+o(1)\), using the uniform bound on \(Q_b\)
and the uniform conditional first norm comparison
of \(|E/\lambda|^2\) with 1.

Now put
\[
                      k_b=Q_b g-\lambda G_b\in\mathcal K .
\]
Its squared second norm in \(\mu_b\) is \(x_b+o(1)\).
If \(Z_b\) denotes its kernel Wold function, (AKM2) and
(MAS1) give
\[
   H(b)Z_b(b)=\int(E/\lambda)(Q_b g-\lambda G_b)d\mu_b
                        = x_b+o(1).
\]
The last expression uses
\(\int |Eg/\lambda-1|d\mu_b=o(1)\) uniformly.
The physical pairing of \(W_b,k_b\) under \(\mu_b\)
is exactly \(H(b)Z_b(b)\), by the conditional Wold
pairing and Poisson evaluation. Therefore
\[
        0\le\|W_b-k_b\|_{L^2(\mu_b)}^2
           =\|H(b)\|^2-x_b+o(1)\le o(1)
\]
by (AKM5), with no division by \(x_b\). Finally
\(\|k_b-g V_b\|_{L^2(\mu_b)}=o(1)\) by (AKM4).
This proves (AKM3).

## 2. Identities in the two multiplier models

Write \(A_g\) for the normalized inverse symbol from
\(\mathcal W\) to \(\mathcal W^m\), and \(Y=A_g X\).
The physical vector identity in (AKM3), evaluated at
the same center by the Poisson bound, gives
\[
                    Y(b)=\Theta(b)H(b)^*+o(1)                  \tag{AKM6}
\]
uniformly. Moreover
\[
              K_1^{-1}\sqrt{x_b}-o(1)
                         \le\|Y(b)\|\le(1+o(1))\sqrt{x_b}       \tag{AKM7}
\]
for a constant \(K_1=K_1(m,\delta)\).
To verify the lower bound, choose a disk column \(p(w)\)
of norm at most \(K_0(m,\delta)\) with \(F(b,w)p(w)=1\).
The matrix \(C=(Fp)I_m-pF\) maps the ambient column
space into the kernel with norm at most \(2K_0\). Its
map into the kernel model is a multiplier \(\Psi\)
of that bound, with \(\Theta\Psi=A_C\). On \(\mathcal K\)
the matrix acts as scalar multiplication by \(Fp\).
At the center \(b\) that multiplier is the identity
by divisibility of \(1-Fp\) by \(\beta_b\). Consequently
\(\Psi(b)\Theta(b)=I\). Use \(K_1=2K_0\) and (AKM3).
Only the **one-variable** disk inverse was needed for
this lower bound. The upper follows directly from \(Y=A_gX\).

There are also algebra columns \(k_b\) in the kernel with
supremum norm at most \(1+o(1)\), as constructed above.
Let \(B_b\) denote their multiplier symbol from the
original model into the kernel model. Then
\[
          \Theta B_b=A_{k_b},\quad
          \|B_b\|_\infty\le1+o(1),\qquad
          B_b(b)X(b)=H(b)^*+o(1),\qquad
          B_b(b)^*H(b)^*=X(b)+o(1).                             \tag{AKM8}
\]
For the first vector identity use \(Z_b=B_b X\)
and the preceding squared error estimate. For the
second expand the square using (AKM3) and contractivity
up to \(o(1)\). The symbol \(B_b\) **depends on the
center**. In particular (AKM8) is not a single analytic
mapping carrying \(X\) to the anti-analytic direction
on the entire disk.

## 3. Common physical transitions

For any fixed grid of first-disk hits \(b_j\) as in
(OLP2), including the initial point and with terminal
vectors interpreted as \(V_{\zeta}=1,\ W_\zeta=g\),
\[
     \mathbb E\int \sum_j
       \left|(W_{b_j}-W_{b_{j-1}})
          - g\,\mathbf1_{\{(j-1)/k<U\le j/k\}}\right|^2d\mu_\zeta
                                                    =o_k(1).    \tag{AKM9}
\]
Use (AKM3) with the exit law and (OSF6) at the finitely
many interior hits. At zero \(H(0)=0\). For the terminal
convention, \(\Theta(\zeta)H(\zeta)^*=Y(\zeta)+o(1)\)
a.e. in fiber norm with uniform error by passing radially
in (AKM6), or in boundary second norm by dominated
convergence first for each test. The exact equality
\(W_\zeta=g\) in (AKM9) is only a notation for the
terminal physical term, not a claim that \(g\) is a
kernel vector. Thus one may also use the boundary vector
of the kernel directions in the averaged version.

These relations exhibit simultaneous analytic and
anti-analytic directions of the same sizes. No
contradiction follows solely from equality of their
profiles. Controlling the dependence of the lift in
(AKM8) on the center remains an issue.
