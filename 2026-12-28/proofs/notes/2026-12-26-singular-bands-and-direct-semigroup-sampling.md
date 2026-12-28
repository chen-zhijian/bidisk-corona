# Singular bands and direct semigroup sampling

26 December 2026. Approximation. This extends
[Mixed Schur polynomials in one frequency band](2026-12-26-mixed-schur-polynomials-in-one-frequency-band.md),
(MB1), to the closed parameter ball and supplies explicit
tests on the curves of (3). We include a family escaping
the uniform tail condition in (10) at every fixed threshold.

## 1. Singular conditional laws

Keep \(s,D,A_0,m,\delta\) as in (MB1), but now take
\(a_j\in H^\infty(\mathbb D)\) and
\[
          \Theta(z,\bar w)=\sum_{j=s}^D a_j(z)\bar w^j,\quad
                  \|\Theta\|_\infty\le1 .
\]
At almost every first coordinate define \(\nu_z\) as the
probability in \(w\) with positive moments determined by the
power series in \(v\)
\[
     1+2\sum_{j\ge1}\nu_z(w^j)v^j
                 =\frac{1+\Theta(z,v)}{1-\Theta(z,v)} .
\]
It exists by taking the weak limit for the strict parameters
\(r\Theta,\ r\uparrow1\). The coefficients converge because
each uses only finitely many powers. Uniqueness and weak
measurability follow from polynomial density. The full
law \(\nu=dm(z)d\nu_z(w)\) is in \(\mathcal P_z\).
For every \(\epsilon>0\) there is one budget
\(K=K(\epsilon,A_0,m,\delta)\) for
\[
     G\in A^m,\qquad
     \|G\|_{L^2(m_2+\nu)}\le K,\qquad
     \|1-FG\|_{L^2(m_2+\nu)}\le\epsilon .                        \tag{SB1}
\]

Use \(P=w^D(1-\Theta)\) and \(W=2(1-\Re\Theta)\). The proof
of (PF4) by passage to weak limits gives the measure identity
\[
              |P|^2(dm(w)+d\nu_z)= W\,dm(w)                    \tag{SB2}
\]
on each such fiber, since the corresponding factors converge
uniformly in \(w\). The low moments still vanish, giving
(PF6). The outer zeros, now including those of modulus one,
are simple by the same chart argument. Inequality (PF8)
holds for every **polynomial** \(h\) using those outer roots.
Indeed take the remainders for \(r\Theta\), which converge
coefficientwise by ordinary monic division. Every limit of
outer roots belongs to the closed annulus in question.
By simplicity, after extraction, no root is counted twice.
This gives the required upper bound even at the inner rim
of the annulus. A bound on the Haar norm alone for evaluation
at a boundary root is not used.

Apply (MB4) with these lists, to get \(G_0\) and \(h=1-FG_0\).
Approximate \(h\) uniformly by a bidisk polynomial \(h_0\)
to accuracy at most \(\xi\), decreasing it as needed.
The change in the sample norm is at most \(\sqrt d\,\xi\).
Use exact polynomial division \(h_0=R+P g\) in the second
variable, with bounded analytic coefficients in the first.
The same order of choices as in (MB5) makes
\(\|R\|_{m_2+\nu}\) small. The \(L^2\) norm with measure
\(m_2+\nu\) is meant here and below. Every such polynomial
with \(H^\infty\) coefficients is in the analytic closure
since the first marginal is twice Haar and only finitely
many powers occur.

The map \(Y\mapsto P Y\) from product Hardy space to this
closure is defined by polynomial approximation, with
\(\|P Y\|_{m_2+\nu}=\|Y\|_{Wm_2}\le2\|Y\|_2\) by (SB2).
It commutes with \(F\) by density and uniform approximation,
and agrees with multiplication on the finite polynomial \(g\)
above by approximation of the first-variable coefficients.
In (PF3) take the product solution \(\mathcal T g\).
Then \(G_0+P\mathcal T g\) has residual \(h-h_0+R\) in the
closure, with the same uniform norm control as in (MB1).
Use slack and pass to an algebra column. This proves (SB1)
without tracing any arbitrary product Hardy function onto
a singular fiber.

## 2. A local condition for sampling

Let \(N\ge2\), and \(\lambda\) be **any** probability carried
on \(w^N=z^{N+1}\) with first marginal Haar. Write
\(\lambda_z\) for its conditional law on that grid.
Use angular distance and the kernel
\[
  J_M(x)=M(1+M\,\operatorname{dist}(x,1))^{-2}
                       \qquad (x\in\mathbb T,\ M\ge1).
\]
Suppose that for some \(1\le M\le N\), some fixed \(C_1\)
and a band law \(\nu\) of Section 1,
\[
       (J_N*\lambda_z)(w)\le
                   C_1(1+J_M*\nu_z(w))                         \tag{SB3}
\]
for almost every \(z\) and every \(w\). Convolution is in
the angular variable only. Then for every \(\epsilon>0\)
one has a column \(g\in A_{\Gamma_N}^m\) with
\[
         \|g\|_\lambda\le K',\qquad
         \|1-\widetilde Fg\|_\lambda\le\epsilon,\qquad
       K'=K'(\epsilon,A_0,C_1,m,\delta).                         \tag{SB4}
\]
As usual use the parametrization \((t^N,t^{N+1})\).
All gaps are on the full parent row \(F\).

In fact \(J_M\) is comparable by absolute constants to the
Poisson kernel at radius \(r=1-1/M\), by the elementary
denominator formula (separating \(1\le M\le2\)).
The Poisson convolution of \(\nu_z\) is the strict band
density \(p_r\) for \(\Theta(z,r\bar w)\). At \(M=1\)
take the constant density. Use (MB1) for \(1+p_r\).
Let \(T\) be the second-variable smooth multiplier equal to
one through absolute index \(N\), zero from \(2N\), as in
[Concentrated weights](2026-12-26-concentrated-weights.md)
(C2). Its kernel is bounded in modulus by \(C J_N\)
and has bounded first norm. Cauchy–Schwarz and (SB3) give
\[
              \|T f\|_\lambda
                  \le C\sqrt{C_1}\|f\|_{(1+p_r)m_2}
\]
for continuous \(f\). For the algebra column \(G\) in (MB1)
set \(U=T G,\ H=T(1-FG),\ k=1-FU-H\).
The analytic Taylor coefficients through \(w^N\) cancel,
so \(k\in w^{N+1}A\). Choose a uniformly bounded ordinary
disk algebra inverse \(Y\) of the restricted row by the
disk theorem and radial approximation with correction.
Then \(g=\widetilde U+Y\widetilde k\) has the required
spectrum, since \((N+1)^2\ge N(N-1)\) and all integers
from \(N(N-1)\) belong to \(\Gamma_N\).
The residual is \(\widetilde H\) and the norm of \(k\)
on the curve is bounded by \(1+\|U\|_\lambda+\|H\|_\lambda\).
Choose the tolerance in (MB1) with the sampling constant
included. This proves (SB4) without requiring a bound on
the degree or continuity modulus of \(F\).

## 3. Examples and the tails in (10)

Condition (SB3) permits rounding every point in \(\nu_z\)
to a grid point at distance at most \(C_2/N\), with any
randomization within that distance. Take \(M=N\) and
compare the kernels by the triangle inequality.
It also permits the conditional grid masses
\[
       \lambda_z(\{\omega\})=\rho(z,\omega)/N,\qquad
 \rho(z,w)=a+(1-a)(\Phi_{M-1}*\nu_z)(w),\quad 0\le a\le1,         \tag{SB5}
\]
where \(M\) is an integer in \([1,N]\) and \(\Phi_{M-1}\)
is the normalized Fejér kernel of degree \(M-1\). Their sum
is one. Indeed \(\Phi_{M-1}\le C J_M\), and for grid points
\(\omega\),
\[
       \frac1N\sum_\omega J_N(w/\omega)J_M(\omega/u)
                                       \le C J_M(w/u).
\]
For the proof put \(d=\operatorname{dist}(w,u)\). The
averages of each kernel alone on the grid are uniformly
bounded by shell summation. If \(Md\le1\), use
\(J_M\le M\). Otherwise the terms with distance from \(\omega\)
to \(u\) at least \(d/2\) admit \(J_M(\omega/u)\le C J_M(w/u)\).
For the others \(J_N(w/\omega)\le C/(Nd^2)\le C J_M(w/u)\).
Integrate against \(\nu_z\). This proves the claim.
For polynomial \(a_j(z)\), (SB5) is a trigonometric polynomial
with the required slice moments. In using the envelope in
Theorem 1 one imposes its size and degree bounds as well.

For clarity, the following choices within that envelope
show genuine escape. Fix \(A_0=2\), let \(s\to\infty\)
through integers at least two, and use \(a=1/2\) with
\[
  \Theta_s(z,v)=z v^s(1-\gamma_s+\gamma_s v),
          \quad M=s^3,\quad \gamma_s=M^{-3}.                   \tag{SB6}
\]
Here the mass which stays near the \(s\) moving roots can be
checked without any pole calculation. The \(s\)-th moment
is \(z(1-\gamma_s)\), so
\(\int |w^s-z|^2\,d\nu_z(w)=2\gamma_s\).
Thus all but \(O(\gamma_s M^2/s^2)\) lie within angular
distance \(1/(100M)\) of an \(s\)-th root of \(z\), uniformly
in \(z\), by the elementary chord bound.
The first \(s-1\) moments vanish. Consequently each such
arc has mass at most \(C/s\), by integrating the Fejér kernel
of order \(s-1\) centered at the root. At least a fixed
positive total mass therefore lies in arcs with individual
mass at least \(1/(4s)\).
For each of these, (SB5) has \(\rho\ge c M/s\) throughout
the concentric arc of radius \(1/(100M)\), using the lower
Fejér bound on the inner part. If \(N/M\to\infty\),
the union of these arcs has \(\lambda_z\)-mass bounded below
by a fixed positive constant by counting grid nodes.
Thus for any fixed threshold the tail of \(N\lambda_z(\{\omega\})\)
above it retains a positive mass for all sufficiently large
\(s\). This is the failure of uniform integrability in (10).
The \(w\)-degree is below \(M\) and the \(z\)-degree at most
\(M/s\) by expanding the moments. For any divergent envelope
choose \(N\) large enough that \(L(N)\ge M\) and \(N/M\to\infty\).
The lower and upper pointwise bounds then hold as well.
The common budget of (SB4) does not depend on these choices.

No dominating band law with fixed \(D/s\) in (SB3) has been
constructed for an arbitrary density in (3).
