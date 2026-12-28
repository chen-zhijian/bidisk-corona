# First norm budgets and inexact moments

26 December 2026. Working theorem. The gap and length on the
parent stay **exactly** those of (3). This argument uses
[JRI6](2026-12-26-joint-tests-for-a-row-and-its-inverse.md)
on an auxiliary row. It does not use analytic perturbations,
the selection in (SAP1), or a strict estimate at a smaller gap.
The \(p=2,r=0\) case with second norm budget is (1) of
[Moving fibers](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex).

## 1. The formula

Use the parent class \(\delta\le |F|\le1\) on the whole closed
bidisk, with fixed length \(m\), and write \(s=S_z(m,\delta)\).
Let \(0\le r<1\), \(1\le p<\infty\), and let
\(\mathcal P_{z,r}\) consist of all torus probabilities satisfying
\[
            \left|\int z h\,d\nu\right|
                       \le r\int|h|\,d\nu\qquad(h\in A).         \tag{FNM1}
\]
Here \(A\) is the bidisk algebra. In particular
\(\mathcal P_{z,0}=\mathcal P_z\). Let \(\mathcal L_r\) be
the identical one-circle condition with \(z\) replaced by
the circle variable \(\xi\) and \(A\) by the disk algebra.
With normalized Haar \(dm\), \(P_a(\xi)=(1-a^2)/|1-a\xi|^2\)
for real \(0<a<1\), put
\[
 C(a,r)=\sup_{\substack{w\,dm\in\mathcal L_r\\
                 w>0\ {\rm trigonometric\ polynomial}}}
       \exp\int_{\mathbb T} P_a\log(w/P_a)\,dm .                 \tag{FNM2}
\]
This is a disk constant with no reference to the parent.

For any column budget exponent \(1\le q\le\infty\) we have
\[
 \boxed{\quad
 \lim_{K\to\infty}\ \sup_{F,\nu\in\mathcal P_{z,r}}
       \inf_{\substack{G\in A^m\\ \|G\|_{L^q(\nu)}\le K}}
                   \int |1-FG|^p\,d\nu
   =
   \begin{cases}
          0,& s\le1,\\
          C(1/s,r),&s>1 .
   \end{cases}\quad}                                            \tag{FNM3}
\]
The same answer holds with the infimum taken **before**
the supremum in the law, one common algebra column at
each parent with uniform norm at most \(K\). The left side
uses the **power** of the residual norm.

In particular \(C(a,0)=1-a^2\). Thus in (3) it suffices
to get arbitrarily small **first norm** residuals using
a **first norm** column budget. The column can depend
on the law. No quantitative conversion at the same finite
budget is asserted. The limiting statement already gives
a common uniformly bounded column at each prescribed
accuracy if the first norm errors go to zero.

## 2. Disk minimax

We first check
\[
       C(a,r)=\inf_{u(a)=1}\ \sup_{\pi\in\mathcal L_r}
                                    \int |u|^p\,d\pi,           \tag{FNM4}
\]
using disk algebra \(u\). The order can be exchanged as
in [096, Section 2](../../output/pdf/bidisk-corona-2026-12-24/notes/096-conditional-variance-and-the-half-radius-threshold.tex).
Indeed \(\mathcal L_r\) is weakly compact and convex by
testing continuous functions and all phases. Use a finite
cover at any value strictly above the supremum of the
infima, then separate the compact convex set of payoff
vectors from the upper orthant at that value. The resulting
convex combination of the finitely many functions still
has value one at \(a\), and convexity bounds its payoff.

For fixed \(\pi=w\,dm\) as in (FNM2), Jensen for \(\log |u|\)
at \(a\), followed by the arithmetic-geometric mean bound
against \(P_a\,dm\), gives the lower bound in (FNM2).
Write \(c_w\) for that exponential. Factor \(w=|d|^2\)
with \(d\) a polynomial having no closed disk zeros, by
pairing the roots in the positive trigonometric polynomial.
Then the zero-free analytic function
\[
           u(t)=\left(\frac{c_w(1-a^2)}
                         {(1-at)^2 d(t)^2}\right)^{1/p}
\]
has \(|u(a)|=1\) by harmonic integration of the logarithm,
and attains the lower bound after a constant rotation.

These smooth laws suffice on the supremum side. For an
arbitrary \(\pi\) first mix in a fraction \(\eta>0\) of Haar.
The infimum of integrals decreases by at most the factor
\(1-\eta\) in the lower estimate. Convolve the mixture by
Fejér kernels. Both operations preserve the condition in
(FNM1) in the disk version, by rotation and convexity.
For the smoothed laws, near minimizers have bounded
\(H^p\) norm in terms of \(\eta\), since \(u=1\) is feasible.
Their values at \(e^{it}a\) differ from 1 by at most
\(C(a,\eta)|t|\) by the disk Cauchy formula. For each
rotation the original mixed-law integral of
\(|u(e^{it}\cdot)|^p\) is at least its original infimum
times \(|u(e^{it}a)|^p\), by homogeneity. Average over
the kernels and then let \(\eta\downarrow0\).
This proves (FNM4) without a formula for a singular density.

The bounds \(1-a^2\le C(a,r)\le1\) follow by using Haar
and \(u=1\). At \(r=0\) only Haar is allowed, and
\(\exp(-\int P_a\log P_a)=1-a^2\).
When \(r\ge a\) one has \(C=1\) by taking \(P_a\,dm\)
in (FNM4) and using evaluation at \(a\).
If \(r<a\), testing (FNM4) at \(p=2\) on
\(u(t)=1+\epsilon(t-a)\), for sufficiently small
\(\epsilon>0\), shows \(C<1\).

## 3. Upper bound, including the endpoint

At any \(s'>\max(s,1)\) choose algebra \(H\) at a common
uniform budget so that \(W=(1-FH)/s'\in zA\) is Schur.
Let \(a'=1/s'\). Push \(\nu\in\mathcal P_{z,r}\) forward
by \(W\) and then to the unit circle by Poisson measure
at the image, using point masses on the circle. The
result belongs to \(\mathcal L_r\). Indeed the numerator
in (FNM1) on the circle is \(|\int W h(W)d\nu|\).
Apply (FNM1) to \((W/z)h(W)\), use \(|W/z|\le1\)
on the torus, and then use submean for \(|h|\).
Likewise \(\int |u(W)|^p d\nu\le\int |u|^p d\pi\)
for that circle law.

For any \(u(a')=1\) put \(L(t)=(1-u(t))/(1-s't)\)
with the singularity removed. It is in the disk algebra.
The column \(G=H L(W)\) has residual \(u(W)\) and a
uniform budget independent of the law, with fixed \(s',u\).
For \(s>1\) take a near minimizer in (FNM4) at \(a=1/s\),
divide it by its value at \(a'\), and let \(s'\downarrow s\).
This proves the desired upper bound. If \(s<1\) one can
invert by division. If \(s=1\), use
\(u(t)=(1-(a')^2)/(1-a't)\) and let \(a'\uparrow1\).
These functions are bounded by 2 and tend to zero
uniformly away from 1. The compact family \(\mathcal L_r\)
has uniformly vanishing mass on shrinking arcs at 1.
Indeed each member has zero atom there, by testing (FNM1)
on \(((1+t)/2)^n\) and using \(r<1\).
Weak compactness gives the uniform version by testing
closed arcs. This settles the upper bound at equality.

## 4. Obtaining a pointwise first norm obstruction

Suppose \(s>1\), set \(a=1/s\), \(b=1-a^2\).
Choose \(s_j\downarrow s\) from above and bounds \(K_j\)
such that any parent permits
\[
      \|H_j\|_\infty\le K_j,\qquad
                   W_j=(1-FH_j)/s_j\in zA,\quad |W_j|\le1 .
\]
Choose \(\epsilon_j>0\) with \(\epsilon_j K_j\to0\).
For every \(\epsilon_j\), the supremum over parents of
the inverse cost of the augmented row \([F/\epsilon_j,z]\)
is at least \(s\). Otherwise its inverses would give a
uniform budget on \(G\) and a uniform strict improvement
in \(FG+z h=1,\ \|h\|_\infty<s\).
Choose \(F_j\) making this cost at least \(s-o(1)\).
By (JRI6) we can use probabilities \(\sigma_j\)
and rows \(E_j\) and scalars \(e_j\) with
\[
 \begin{gathered}
    (F_j-E_j)\sigma_j,\quad (z-e_j)\sigma_j
                              \text{ annihilating},\\
       |E_j|\le(a+o(1))\epsilon_j,\qquad |e_j|\le a+o(1)
                                             \quad\text{a.e.}   \tag{FNM5}
 \end{gathered}
\]
Only the original \(F_j\) are used as parents.

Drop \(j\). In \(L^2(\sigma)\) write \(x=P_{\overline{zA}}1\),
\(u=1-x\), \(\beta=\|u\|^2\). Then
\(\|x\|\le a+o(1)\) by the second test in (FNM5).
The first gives \(\int W\,d\sigma=a+o(1)\).
Thus \(\|W\|_2\to1\), and expanding the square gives
\[
 \|x-aW\|_2=o(1),\qquad \beta\longrightarrow b,\qquad
               d\nu=|u|^2d\sigma/\beta\in\mathcal P_z.         \tag{FNM6}
\]
For the last assertion use \(z h u\in\overline{zA}\) and
orthogonality. Also \(\int(1-|W|^2)d\nu=o(1)\), since
\(|u|^2\) is within \(o(1)\) in first norm of the bounded
function \(|1-aW|^2\). The pushforwards \(W_*\nu\) tend
weakly on the closed disk to Haar on the circle. In fact
all nonconstant positive moments vanish by \(W\in zA\).

Here is the additional step that permits **first norm**
budgets. The square \(u^2\) belongs to the \(L^1(\sigma)\)
closure of the algebra. Hence in the first identity
of (FNM5) we may multiply by \(u^2/(1-aW)^2\), by approximation
and the pointwise error estimate. It follows that
\[
 \begin{gathered}
      \int Y(F-E)G\,d\nu=0\quad(G\in A^m),\qquad
       Y=\frac{\beta}{(1-aW)^2}\frac{u}{\bar u}\quad(u\ne0),\\
           \|Y\|_\infty\le\frac{\beta}{(1-a)^2},\qquad
         \left\|Y-\frac{b}{|1-aW|^2}\right\|_{L^1(\nu)}=o(1).
                                                                    \tag{FNM7}
 \end{gathered}
\]
Use zero at zeros of \(u\). For the last estimate multiply
through by \(|u|^2/\beta\) and use
\(u=1-aW+o_{L^2(\sigma)}(1)\) together with (FNM6).
Only multiplying by the **first** power of the wandering
vector can leave an unbounded functional on \(L^1(\nu)\).
Here the ratio of its two phases has unit modulus.

## 5. Changing the phase law and matching the disk constant

Fix \(w\,dm\in\mathcal L_r\) as in (FNM2), and write \(w^h\)
for its Poisson extension, continuous through the circle.
Let
\[
                        d\nu'=w^h(W)d\nu .
\]
This is a probability since \(\nu\in\mathcal P_z\) and
\(W\in zA\). It belongs to \(\mathcal P_{z,r}\) **exactly**.
To see this, (FNM1) on the circle and Hahn–Banach give
a function \(v\), \(|v|\le r\), such that
\(\int \xi f(\xi)(1-v)w\,dm=0\) for all disk algebra \(f\).
The Poisson extension \(D\) of \((1-v)w\) is bounded analytic,
since all its negative coefficients vanish. At radius
\(0<t<1\), \(|w^h(tW)-D(tW)|\le r w^h(tW)\).
Also \(D(tW)\in A\), so \(\int z h D(tW)d\nu=0\).
Let \(t\uparrow1\) in the resulting inequality, using
continuity of \(w^h\). This avoids assuming boundary limits
of \(D\) on the physical law.

Write \(w=|d|^2\) as before and take a zero-free disk
algebra function
\[
           J(t)=\gamma
             \left(\frac{d(t)^2(1-at)^2}{b}\right)^{1/p},
              \qquad J(a)=1,\quad |\gamma|=c_w^{-1/p}.
\]
The modulus of \(\gamma\) follows by harmonic integration.
Use the functional with density
\(Z=Y J(W)/w^h(W)\) in the new probability. It satisfies
\[
 \int Z\,d\nu'\longrightarrow1,\qquad
  \left|\int ZFG\,d\nu'\right|
      \le O_{a,w,p}(\epsilon_j)\|G\|_{L^1(\nu')},\qquad
             \limsup\|Z\|_{L^{p'}(\nu')}\le c_w^{-1/p},         \tag{FNM8}
\]
where \(1/p+1/p'=1\). The first limit follows from
(FNM6)–(FNM7) and Poisson evaluation of \(J(a)\).
The second follows from (FNM7) with the analytic multiplier
\(J(W)\) and the positive minimum of \(w\).
For \(p>1\) the last bound follows by the same weak limit,
since on the circle the limiting modulus is
\(c_w^{-1/p}(P_a/w)^{1-1/p}\) and the limiting probability
is \(w\,dm\). For this use the boundedness of all the factors
at the fixed \(w,a,p\) and the first norm approximation in
(FNM7). For \(p=1\) use instead the exact identity
\[
            |Z|\le(\beta/b)c_w^{-1}
                                |d(W)|^2/w^h(W)
                   \le(\beta/b)c_w^{-1} ,
\]
by submean, including points inside the disk. A weak
limit of the phase alone would not justify an infinity
norm estimate.

Apply Hölder to \(Z(1-FG)\). At any fixed budget \(K\)
for the first norm of \(G\) the lower limit of the
infimum of the \(p\)-th power of the error is at least
\(c_w\), by (FNM8). Now take the supremum over the
permitted fixed \(w\), then the budget limit. This gives
(FNM3) even with the weakest budget and completes the proof.

## 6. Passing to (3) with first norms

For clarity the version directly on the semigroups, with
\(r=0,\ p=q=1\), is
\[
   \lim_{K\to\infty}\sup_{N,F,\rho}
   \inf_{\substack{G\in A_{\Gamma_N}^m\\
              \int |G|p_N dm\le K}}
       \int |1-F(t^N,t^{N+1})G(t)|p_N(t)\,dm(t)
   =
    \begin{cases}0,&s\le1,\\1-s^{-2},&s>1,\end{cases}            \tag{FNM9}
\]
with \(p_N(t)=\rho(t^N,t^{N+1})\), any prescribed divergent
envelope and exactly the controls of Theorem 1 of Moving
fibers. One may require \(N\) arbitrarily large. In particular
the right side is \(B_z^2\) in case of failure, including
\(s=1\).

Indeed all four transfer steps of that theorem work at the
same fixed first norm budget. For a fixed positive polynomial
\(\rho\), the moments are unchanged by restriction to the
curve for large \(N\), and the upper limit follows by
testing fixed columns with slack. In the reverse direction
use the same product Fejér averaging into a polynomial
\(J\) of degrees less than \(N\). Analyticity follows from
the same frequency line. With \(c=\min\rho\) and the same
\(a_D\) as in that proof, one has
\[
 \|J\|_{L^1(\rho)}\le(1+a_D)K,\qquad
 \|1-FJ\|_{L^1(\rho)}
       \le(1+a_D)\|1-FG\|_{L^1(\rho\,d\tau_N)}+e_D K ,
\]
where now
\[
        e_D=c^{-1}\sup_y\int |F(x)-F(y)|\rho(x)
                                \Phi_D(x/y)\,dm_2(x)\to0 .
\]
Use triangle inequalities, then divide \(J\) by \(1+a_D\).
The resulting cost in the residual is at most \(a_D K\).
Finally smooth any initial \(\nu\in\mathcal P_z\) by
a product polynomial approximate identity. Averaging
the column back to \(\nu\) bounds its first norm by the
budget. For the error involving the variation of \(F\)
one needs care: a direct appeal to continuity integrated
against an approximate identity with a **moving** first
norm column would not suffice.

Use instead a continuous probability kernel supported
on a neighborhood of the identity of radius \(\eta\).
Write \(\nu_0\) for this convolution and mix it with
a fraction \(\eta\) of product Haar. This gives a
continuous density bounded below by \(\eta\). Smooth
the mixture by a polynomial Fejér kernel sufficiently
fine that the result \(\rho\,dm_2\) dominates
\((1-\eta)^2\nu_0\). All three operations preserve
the exact moments. Transfer a feasible column for
\(\rho\,dm_2\) back by only the first, supported
average. Its first norm at \(\nu\) is at most
\(K/(1-\eta)^2\), and the residual at most
\[
 \frac{\|1-FG\|_{L^1(\rho)}+\omega_F(\eta)K}{(1-\eta)^2}
\]
with the rotation modulus of continuity at this fixed
parent. Multiply the output by \((1-\eta)^2\) for
the exact budget and let \(\eta\downarrow0\).
Finally take \(N\) after the polynomial density is fixed.
Uniform approximation by finite monomials permits either
the original columns or the semigroup algebra on the curve,
with slack if needed. This proves the assertion at each
fixed budget and then (FNM9).

The proof does not give the vanishing in (FNM9) for
unrestricted weights. It identifies another norm in which
that vanishing would suffice and quantifies the effects of
the inexact moment condition. In particular exact vanishing
would only give \(s\le1\), not \(s<1\).

