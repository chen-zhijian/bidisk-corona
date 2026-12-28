# R506. Finite rotating graphs with one common pole

28 December 2026. Endpoint. In the setting of R504 there is a reduction to finite observations of a specific form. For pairs the distance formula is exact. For all lengths the loss is at most one frozen disk inverse bound. The order of the pole need not be bounded.

## 1. Observations

Use \(F,G,J,R=G\wedge J,d=\iota_F,K\) from R504 §1, with \(K\ge1\). Fix in advance any function \(P:\mathbb N\to\mathbb N\). Let \(n\ge1,\ p>\max(n,P(n))\) and \(\lambda_i\), \(1\le i\le p\), be all the \(p\)-th roots of unity. Use disk algebra covectors \(h_i(z)\) on the second exterior power, of pointwise absolute sum at most one. Require
\[
 \begin{split}
 h_i(z)\iota_{F(z,\lambda_i z)}&=0
                   \quad\text{on the third exterior power},\\
 \sum_i\lambda_i^k h_i(z)&\in z^{n-k}A(\mathbb D_z)
                         \qquad(0\le k<n) .                      \tag{RG1}
 \end{split}
\]
The vector ideal in the second line is interpreted componentwise. Let \(\mathcal R\) be the supremum of
\[
    \operatorname{dist}_{C(\mathbb T_z)}\left(
          z^{-n}\sum_i h_i(z)R(z,\lambda_i z), A(\mathbb D_z)\right).
                                                                    \tag{RG2}
\]
Then with \(K_2=1\) and \(K_m=K\) for \(m>2\),
\[
          \mathcal R\le\mathcal D(F,G)\le K_m\mathcal R.          \tag{RG3}
\]
Indeed the conditions give a contraction \(T_z v=z^{-n}\sum_i h_i(z)v(\lambda_i z)\) of the type in R504. Apply first to monomials of \(w\), then use the boundary bound and uniform limits. The condition on contraction by the row holds also at zero by continuity. This proves the first inequality.

## 2. A finite Laurent density with exact analytic moments

Fix a test \(T\) in (SO1) of R504 continuous in dual norm. Write \(m_0\) for circle probability. For any \(z\) on the first circle extend \(T_z\) by Hahn–Banach to a measure of variation at most one on the second circle with values in the dual exterior power. Compose this measure pointwise on its input with
\[
                v\longmapsto G(z,w)\wedge d_{z,w}v .
\]
The resulting measure represents the same functional on \(B_2\), since \(v-G\wedge dv=d(G\wedge v)\) and \(G_z\) is analytic in \(w\). Its variation is at most \(K_m\), since the map is the identity in length two. It kills the degree-three image of \(d_{z,w}\) pointwise.

We construct a continuous covector function
\[
 A_D(z,w)=\sum_{j=-D}^{D} a_j(z)w^j,\qquad
 a_{-k}(z)(v)=\big(1-k/(D+1)\big) T_z(w^k v)\quad(0\le k\le D)
                                                                    \tag{RG4}
\]
on the torus, where \(a_j,\ j>0\), are Laurent polynomials of \(z\). Uniformly on the first circle,
\[
 \int |A_D(z,w)|\,dm_0(w)\le K_m+o(1),\qquad
 \int |A_D(z,w)d_{z,w}|\,dm_0(w)=o(1) .                           \tag{RG5}
\]
In the second integral \(d\) acts on degree three. At a fixed \(z\) convolve the preceding measure in \(w\) by the degree \(D\) Fejér kernel. Its moments give exactly (RG4), and its first bound is \(K_m\). The integrated norm after composing with \(d_{z,w}\) is bounded by
\[
   K_m\sup_{z,u}\int k_D(w\bar u)|F(z,w)-F(z,u)|\,dm_0(w)=o(1).
\]
Here \(z,u\) range over the circles. No continuity of the extensions is needed. Use only finitely many centers in \(z\), blending by a continuous partition of unity after convolution. For this fixed \(D\), take the neighborhoods so small that the variation in \(F_z\) is at most \(1/D\) and in \(T_z\) at most \(1/(D+1)^2\). The composition error increases by at most \(K_m/D\). Replace the nonpositive coefficients by the displayed prescribed ones at cost at most \(1/(D+1)\) in uniform norm. Approximate the finitely many positive coefficients by Laurent polynomials at total uniform cost at most \(1/D\). This proves (RG4)–(RG5).

## 3. Sampling and correcting at every graph

Fix \(D\). Choose \(n\ge1\) large enough to offset all negative powers of \(z\) in \(A_D(z,\lambda z)\) for every unit \(\lambda\). It may be increased arbitrarily. For large \(p>\max(D,n,P(n))\) put
\[
            b_i(z)=p^{-1} A_D(z,\lambda_i z).
\]
Then \(\sum_i b_i(z)(v(\lambda_i z))\) is analytic in \(z\) for every \(v\in B_2\). Indeed for \(w^k,\ k\ge0\), a term survives only if \(k+j\) is a multiple of \(p\). A negative multiple is impossible, the zero multiple has the analytic coefficient \(a_{-k}\), and a positive multiple offsets all negative powers in \(a_j\) (for \(j>0\) these powers have order at most \(n+j\), and one can and does take \(p>n+D\)). Use uniform approximation for arbitrary \(v\). This also proves analyticity on every analytic section.

The sums of \(|b_i|\) and \(|b_i d_{z,\lambda_i z}|\) obey (RG5) with errors tending uniformly to zero as \(p\to\infty\) then \(D\to\infty\), by uniform Riemann sums with arbitrary initial angle. Their uncorrected observation on \(R\) converges uniformly to \(T_z(R_z)\). Indeed the integral of \(A_D R_z\) is \(T_z\) applied to the Fejér mean of \(R_z\) in \(w\), by (RG4). Now put
\[
        h_i(z)v=z^n b_i(z)\big(J(z,\lambda_i z)\wedge
                                           d_{z,\lambda_i z}v\big) .
\]
These are analytic, and satisfy (RG1). For the moments use the just-proved analyticity applied to the analytic section \(J\wedge d(w^k v)\), with \(v\) constant. The pointwise absolute sum increases from that of the \(b_i\) on the boundary by at most \(\|J\|\sum_i|b_i d_{z,\lambda_i z}|=o(1)\). The individual inverse is fixed before both limits. The observation on \(R\) is unchanged because \(J\wedge dR=R\).

Normalization by \(K_m+o(1)\) and R504 §2 prove (RG3). The construction gives (RG3) even with any fixed lower bound on \(n\). It uses no extension of \(T_z\) varying analytically as a measure.

## 4. Principal part test

On each rotated graph choose an analytic inverse \(U_i\) of the row there with norm at most \(K\). Write \(J_i=J(z,\lambda_i z)\). By the exterior calculation in R504 §3 the distance in (RG2) differs by at most \(2K^2\) from
\[
     \inf_{V\in A(\mathbb D_z)}
              \left\|\sum_i h_i(U_i\wedge J_i)-z^n V\right\|_\infty . \tag{RG6}
\]
This follows by multiplying the scalar distance by \(z^n\), which has modulus one on the circle. The bound is independent of \(p,n\) and the choices of the graph inverses. Thus bounding only the scalar congruence (RG6) uniformly at a fixed gap and length suffices for full inversion there. It is trivial for fixed \(n\) with a constant depending on \(n\) by solving the finite jet in the first coordinate. The issue is the unbounded order under the cancellations in (RG1).
