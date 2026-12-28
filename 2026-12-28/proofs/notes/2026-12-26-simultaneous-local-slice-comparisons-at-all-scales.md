# Simultaneous local slice comparisons at all scales

26 December 2026. Both tracks. The common majorant of
[Local marginals](2026-12-26-local-marginals-on-arcs-of-variable-length.md)
can be used for the **entire law on each strip**, retaining
the analytic moment conditions in the other variable. Variable
lengths in one axis are allowed without any cost for the number
of distinct lengths. A version with a small exceptional mass
works under the conditional error assumption of (19).

## 1. All algebra columns with the same majorant

Use the bidisk algebra \(A\), a torus probability \(\mu\)
with first marginal \(\mu_1\), and an integrable row \(L\)
of length \(m\) satisfying
\[
    L\mu\perp A^m,\qquad
    \mathbb E_\mu(|L|\mid z)\le K,\quad K\ge1.
\]
There is a nonnegative \(\Omega\in L^1(dm_1)\) depending
only on \(\mu_1\), of norm at most an absolute constant,
with the following property. If \(\mu_1\) is normalized
Haar, one may take \(\Omega=1\) up to absolute constants.
For any arc \(J\) of length \(h>0\) in turns, center \(\xi\),
put \(b=(1-h)\xi,\ U=\beta_b(z)\). Use a cutoff
\(0\le\chi\le1\) equal to one on the half arc, supported in
\(J\), with derivatives to order two bounded by
\(C_k h^{-k}\) in turns. For a full circle one may take
\(\chi=1\). Write \(\Omega(J)=\int_J \Omega\,dm_1\).
Then for any column \(Y\in A^m,\ \|Y\|_\infty\le B\), and
any \(H\in a+UA,\ a>0,\ \Re H>0\), one has
\[
  \boxed{\qquad
     \left|\int \chi H L Y\,d\mu\right|
                    \le C K B\,a\,\Omega(J).
               \qquad}                                         \tag{ALS1}
\]

To see this, let \(D\in A^m\) and write \(M_D\) for the
analytic Poisson integral on the disk of the first marginal
of \(LD\mu\). This complex measure annihilates all nonnegative
powers of \(z\), hence the integral is analytic with zero
constant. For \(s\in\mathbb D\) one has
\[
                   M_D(s)=M_{D(s,\cdot)}(s).
\]
For a monomial factor in \(z\), multiplication of the
measure by \(z^n\) multiplies its Poisson integral by
\(s^n\), since there are only strictly positive frequencies.
Approximate a general \(D\) uniformly.

For \(0<r<1\) let \(g_r=P_r\mu_1\). Then
\(|M_D(rt)|\le K\|D\|_\infty g_r(t)\) on the circle.
By subharmonicity of the square root and the Poisson
maximal estimate used in (LMA4),
\[
   |M_D(r\lambda t)|\le
        C K\|D\|_\infty (M\sqrt{g_r}(t))^2
                                  \quad (0\le\lambda<1),
\]
where \(M\) is the centered maximal operator. Use the
pointwise lower limit of the squares on the right along
any fixed sequence \(r\uparrow1\) for \(\Omega\). Fatou
and the second norm maximal inequality prove integrability.
The inequalities before taking limits are simultaneous
for all columns. The identities at interior arguments give
\[
 |M_D(s)|\le C K\,\Omega(t)\,\|D(s,\cdot)\|_\infty,
                  \qquad s=\lambda t .
\]
This argument also treats a singular marginal.

For \(D=HY\), the right half-plane bound in the first
coordinate with \(H(b,w)=a\) implies
\[
     \|D(s,\cdot)\|_\infty\le
       C a B\, h/v,\qquad s=\exp(2\pi i(x+iv)),\
               \exp(2\pi i x)\in J,\quad 0<v\le h .
\]
Indeed \(H\) is at most \(a(1+|U|)/(1-|U|)\) in modulus
by Schwarz, and
\(1-|U(s)|^2=(1-|b|^2)(1-|s|^2)/|1-\bar b s|^2\gtrsim v/h\).
In strip coordinates extend \(\chi\) by
\[
  \widetilde\chi(x,v)=
    (\chi(x)+iv\chi'(x))\,\psi(v/h),
\]
using a fixed smooth height cutoff equal to one on
\([0,1/3]\) and zero above \(2/3\). Its antiholomorphic
derivative is \(O(v/h^2)\) on \(J\times(0,h)\) and zero
elsewhere. Integrate
\(\widetilde\chi(x,v)M_D(e^{2\pi i(x+iv)})\) by the
Cauchy–Green formula over one period between heights
\(\tau>0\) and \(h\). Periodic side terms cancel.
The resulting area integral is bounded by
\[
    C K aB \int_J \Omega\,dm_1\int_0^h (v/h^2)(h/v)\,dv.
\]
As \(\tau\downarrow0\), the boundary measure is the
original marginal of \(LD\mu\), by Poisson convergence
against continuous functions. The change of the cutoff
costs \(o(1)\) at fixed data by bounded first norm of the
Poisson integrals. This proves (ALS1).

## 2. Critical comparison and exceptional mass comparison

Write \(R=LY,\ D_J=C K B\,\Omega(J)\) with the absolute
constant of (ALS1), and \(\tau=\chi\mu\).
If \(|1-R|\le d<1\) on the support of \(\chi\) up to
null sets, the same proof as for (LCR1) in
[Local comparison](2026-12-26-local-comparison-on-arbitrary-rectangles.md)
gives one probability \(\sigma_J\perp UA\) with
\[
 \tau(E)\le 2^\beta\alpha^{-\alpha}\frac{D_J}{1-d}
                      \sigma_J(E)^\alpha
             \quad(E\text{ Borel}),\qquad
 \beta=(2/\pi)\arcsin d,\quad\alpha=1-\beta .                  \tag{ALS2}
\]
The proof only uses (ALS1) on the right half-plane tests
in that argument. In particular
\(\int \chi(\Re H-d|H|)d\mu\le D_J a\).
The case \(D_J=0\) follows by taking \(H=1\).

For an arbitrary \(R\), let \(e_J=\int\chi|1-R|^2d\mu\).
For every \(\theta>0\) there exists a probability
\(\sigma_J\perp UA\) such that
\[
 \boxed{\qquad
 \|(\tau-2(1+1/\theta) D_J\,\sigma_J)_+\|_{\rm TV}
                                  \le (1+\theta)e_J .
            \qquad}                                             \tag{ALS3}
\]
There is no endpoint hypothesis in this estimate. For
\(0\le f\le1\) continuous use (DEL4) for
\(Z\in a+UA,\ \Re Z>f,\ a>C_{UA}(f)\). Put
\(\eta=1/\theta,\ T=Z/(1+\eta Z)\). Then
\[
   \Re T\ge \frac{\Re Z}{1+\eta\Re Z}\ge f/(1+\eta),
                \qquad \Re T\ge\eta|T|^2.
\]
Thus \(X=\int \Re T d\tau\) satisfies by (ALS1)
\[
       X\le D_J\,a/(1+\eta a)+\sqrt{X e_J/\eta}
            \le D_J a+X/2+e_J/(2\eta).
\]
It follows that
\(\int f d\tau\le 2(1+1/\theta)D_J C_{UA}(f)+(1+\theta)e_J\).
One law suffices for all such \(f\). For a finite list
take any convex combination, still in the class of tests,
and separate the vector of lower bounds from the compact
convex set of exact-law integrals if infeasible. Compactness
then gives all the inequalities. Regularity gives the
positive variation in (ALS3).

For (19) take \(L=F-E,\ K=1+\rho\). For any \(\lambda>0\),
\[
   e_J\le (1+\lambda)\int\chi|1-FY|^2d\mu+
               (1+1/\lambda)\rho^2 B^2\mu_1(J).              \tag{ALS4}
\]
On any family of arcs of overlap at most \(A_0\),
\[
      \sum_J D_J\le C K B A_0,\qquad
      \sum_J\mu_1(J)\le A_0
\]
with \(B\) a common bound on the separate columns.
Consequently (ALS3)–(ALS4) control the sum of all exceptional
masses for variable lengths, with coefficient as close
to one as desired on the total local squared residual.
The mass coefficient of the exact laws depends on the
chosen slack and on the common budget.

## 3. Where the all-scale statement stops

For example, use a disk inverse frozen in the first
coordinate at each arc with small oscillation of the row
there uniformly in the second. This gives one uniform
budget for (ALS4) and makes the first term small. By
continuity such a cover exists for each individual row,
of bounded overlap and possibly arbitrarily small lengths.
The comparison laws have first marginal \(P_b\,dm_1\)
at their **own** centers. Neither a uniform comparison
to the law at zero nor an analytic gluing of all the local
columns at the same budget follows. Hence the result does
not by itself bound the increase in (20) strictly below
one. With the coordinates reversed the conditional bound
on \(L\) must be imposed in the reversed orientation.
