# Scalar factors at all projection heights

26 December 2026. Endpoint and approximation. Assume for pairs
\(S_z\le1\) at the prescribed parent gap \(\delta\) and \(d>0\)
in (PF2) of [Positive index tests](2026-12-26-positive-frequency-tests.md).
The latter says that even (SA6) fails. It is **not** a consequence
established here of failure of uniform inversion. The conclusions
constrain this possibly smaller class of obstructions.

Use a norming sequence (PF4), denoting the two densities by
\(\sigma\in Z_1^+,\ \tau\in W_1^+\). Thus the first has strictly
positive \(z\) frequencies and the second strictly positive \(w\)
frequencies. Use normalized Haar on all circles. We have
\(\|\sigma\|_1=1,\ \|\sigma-\tau\|_1\to0,\ \int B\sigma\to d\).
The one-sided inverses in (PF1) may be adjusted to \(V\in Z^2\),
\(U\in W^2\), with \(FV=FU=1\), so that
\[
 B'=\det(U,V),\qquad \|B'\|_\infty\le d+o(1),\qquad
                   \big\|B'\sigma-d|\sigma|\big\|_1=o(1).
\]
Their norms may grow sufficiently slowly. Indeed take (PF6), writing
\(B'=B-b-c\) as in (PF2). Replace the old columns by \(V-Jb,U+Jc\)
in the notation of that note. Below \(L\ge1\) bounds the new
column norms and \(K\ge1\) bounds the slice columns. Choose both
slowly enough that \(LK\|\sigma-\tau\|_1\to0\). We can and do
take \(K\) slowly enough for products with the first-norm phase
error to vanish as needed. No common upper bound on the adjusted
one-sided inverses is being assumed.

## 1. A quadratic upgrade

For \(\mu=(|\sigma|+|\tau|)dm_2/(1+\|\tau\|_1)\) there is
\(\rho\to0\) such that
\[
          \left|\int FG\,d\mu\right|
                   \le\rho\|G\|_{L^2(\mu)}\qquad(G\in A^2).
                                                                   \tag{SH1}
\]
In fact \(B'FG=\det(G,V)+\det(U,G)\). Against \(\sigma\) the
first term vanishes and in the second term one can subtract
\(\tau\). With \(m=d\mu/dm_2\), the error is bounded by
\(L\|G\|_{L^2(\mu)}(\int|\sigma-\tau|^2/m)^{1/2}\).
Take \(L^2\|\sigma-\tau\|_1=o(1)\). Also
\(|B'\sigma-dm|\le C m\) and its first norm tends to zero, so
the same weighted Cauchy inequality proves (SH1). Use zero
quotients at zero density. This part does not need \(S_z\le1\).
The use of **both** densities in \(m\) avoids any uniform
integrability assumption on the budgeted columns.

## 2. Pointwise factorization in the physical coordinate

Write \(S(b,w)=P_b^z\sigma(w)\) for \(b\in\mathbb D\), where \(P_b\)
is Poisson probability. This is analytic in \(b\) for a.e. \(w\).
Choose \(u,v\in H^2_z(L^2_w)\) with
\[
   \sigma=uv,\qquad |u|^2=|v|^2=|\sigma|\text{ on the boundary},
               \qquad |v(b,w)|\le |u(b,w)| .
\]
Use the outer square root of the outer part of each section for
\(u\), placing the inner part in \(v\), so \(S=uv\) also inside.
The outer integral with positive value at zero is measurable,
with both factors zero for a zero section. Fubini gives the stated
Hardy membership. This uses only the physical product torus.

Fix \(1/2<p<1,\ r=2p\). Let \(Q_b=FG_b\) be as in (FP2) of
[Fractional projection errors](2026-12-26-fractional-projection-errors.md):
\(Q_b(b,w)=1\), the distance from \([0,1]\) is at most \(\eta\to0\)
throughout, and \(\|G_b\|_\infty\le K\). Use Borel choices. Put
\(q_b=\mathbf1_{\{\Re Q_b\ge1/2\}}\), and let \(\mathbb E_b\)
denote expectation on the \(z\)-circle for Poisson at \(b\).
Write \(\|\cdot\|\) for \(L^2_w\) in the next estimates.

There exist \(e\ge0\) on the \(z\)-circle with \(\int e=o(1)\),
and \(\gamma\downarrow0\), such that, with
\[
 n(\zeta)=\int|\sigma(\zeta,w)|\,dm(w),\quad
 D_b^r=\mathbb E_b[n^p+(e/\gamma)^p],\qquad \int e/\gamma\le1,
\]
one has for \(Y=u,v\)
\[
 \boxed{\quad \mathbb E_b\big[\|q_bY-Y(b)\|^r+
                         \|(Q_b-q_b)Y\|^r\big]\le o(1)D_b^r .\quad} \tag{SH2}
\]
All \(o(1)\) are uniform in the center. In particular
\(\|u(b)\|,\|v(b)\|\le D_b\) and, on planar Brownian paths from
zero to the circle,
\[
                \mathbb E\sup_{b\ \mathrm{on\ path}}D_b^2\le C_p. \tag{SH3}
\]
These follow by submean and Doob's inequality with exponent \(2/r>1\).
Here \(Y(b)\) is the actual function of \(w\), independent of the
first coordinate. This is stronger than identifying a constant
vector in a possibly varying Wold frame.

## 3. Proof of the fractional estimate

We give the argument for \(Q=Q_b\) and \(Q=Q_b^2\) simultaneously,
allowing \(2K\) for the column \(G\) with \(Q=FG\).
Write \(B' Q=A+C\), \(A=\det(G,V),\ C=\det(U,G)\).
Define an analytic scalar function of \(t\) by
\[
 j(t)=d^{-1}\int S(t,w) A(t,w)\,dm(w).
\]
It lies in \(H^1\), by Fubini and the uniform bound at each test.
Its boundary differs from
\(T(\zeta)=\int|\sigma Q|(\zeta,w)\,dm(w)\) by at most \(e(\zeta)\),
where one may take a constant depending on \(d\) times
\[
 \int \big(\big|B'\sigma-d|\sigma|\big|+(LK+1)|\sigma-\tau|
                                  +\eta|\sigma|\big)(\zeta,w)\,dm(w).
\]
In fact \(C\) is analytic in \(w\) and \(\tau\) annihilates it
on almost all the \(z\) sections. Also \(|Q|-Q=O(\eta)\).

We claim
\[
 |j(b)|\le (1+o(1))N_b+
     C_d(\mathbb E_b e^p)^{1/p},\qquad N_b=\int|S(b,w)|\,dm(w).    \tag{SH4}
\]
The fixed function \(H(w)=P_b^z B'(w)-A(b,w)\) is analytic in
\(w\) and bounded by \(d+o(1)+2LK\). To see the analyticity use
any individual algebra inverse \(G_0\) of the parent. Then
\(B'=\det(G_0,V)+\det(U,G_0)\), and the disk columns
\(G_0(b,\cdot),G(b,\cdot)\) differ by \(J(b,\cdot)\) times
a disk algebra scalar. Their difference paired by determinant
with \(V(b,\cdot)\) thus gives a disk algebra scalar, since
\(F(b,\cdot)V(b,\cdot)=1\). The other term remains analytic in
\(w\) on averaging. No norm estimate on \(G_0\) is used.
Now \(\int S(t,w)H(w)\,dm(w)\) is analytic in \(t\) with
boundary modulus at most \(C_d e\), by subtracting \(\tau\).
Apply submean of its \(p\)-power at \(b\). This proves (SH4).
Using an ordinary first power at this step would lose (SH3).

The continuous subharmonic function \(W(z)=\Re((-z)^p)\), cut
on the positive ray as in (FP1), obeys
\(W(t)=-c_p t^p\) for \(t\ge0\) and \(W(z)\ge-c_p|z|^p\)
everywhere, \(c_p=-\cos(\pi p)>0\). Its Hölder estimate and
submean therefore give
\[
 \mathbb E_b T^p\le |j(b)|^p+C_p\mathbb E_b e^p
                          \le N_b^p+o(1)D_b^r .
\]
This uses no sign assumption on \(j(b)\). Take \(\gamma\to0\)
slowly enough as above. Consequently
\[
 \|u(b)\|^r\le\mathbb E_b\|Q u\|^r
       \le (1+O(\eta))\mathbb E_b T^p\le N_b^p+o(1)D_b^r
       \le\|u(b)\|^r+o(1)D_b^r.
\]
Here \(N_b\le\|u(b)\|\|v(b)\|\le\|u(b)\|^2\).
These inequalities show also that the difference between
\(\|u(b)\|^r\) and \(\|v(b)\|^r\) is \(o(1)D_b^r\).
For instance divide by \(D_b^r\) and use compactness of the
normalized scalar norms in \([0,1]\). The same chain up to
\(o(1)D_b^r\) now holds for \(v\).

For \(Y=u,v\) the conditional mean of \(QY\) is \(Y(b)\).
Uniform convexity of \(L^r(L^2_w)\), uniformly in the probability
law, proves \(\mathbb E_b\|QY-Y(b)\|^r=o(1)D_b^r\).
Indeed the midpoint with the mean has norm at least that of the
mean, and both endpoint norms agree up to \(o(D_b)\). This applies
to both powers. Subtraction controls \((Q_b^2-Q_b)Y\), and
\(|Q_b-q_b|\le2|Q_b^2-Q_b|\). This proves (SH2).

## 4. First norm recovery on one or two circles

For \(Y=u,v\), with the same notation,
\[
 \mathbb E_b\|q_bY-Y(b)\|^2
   +\mathbb E_b\|(Q_b-q_b)Y\|^2
             \le o(1)\mathbb E_b n+C_d\mathbb E_b e.
\]
Indeed repeat (SH4) using the ordinary mean, and use
\(\mathbb E_b T\le\Re j(b)+\mathbb E_b e\) instead of the
fractional estimate. The Hilbert identity gives the first
assertion for \(QY-Y(b)\). For \(v\) use
\(\|v(b)\|^2\ge 2N_b-\|u(b)\|^2\).
As before use both powers. In particular
\[
 \mathbb E_b\int |q_b(\zeta,w)\sigma(\zeta,w)-S(b,w)|\,dm(w)
                     \le o(1)\mathbb E_b n_* ,                 \tag{SH5}
\]
where \(n_*=n+e/\gamma\) has integral at most two. Use
\(q_b^2=q_b\) and Cauchy–Schwarz. The estimate holds with \(Q_b\)
in place of \(q_b\) as well.

Exchange \(z,w\), use \(\tau\) in place of \(\sigma\) and switch
the sign of the determinant and the density as needed. Equivalently
use the same determinant and reverse the two terms in its expansion.
The phase error for \(\tau\) is still small. Denote the filters by
\(R_c\), with indicator \(r_c\). Let \(b,c\) have independent laws
in the open disk such that each average of the Poisson probabilities
is Haar. Given them, sample \(\zeta,w\) independently with those
Poisson laws. All the following errors are uniform in these two
laws. Write \(S(b,c)=P_b^z P_c^w\sigma\) and
\(S(\zeta,c)=P_c^w\sigma(\zeta)\). Then
\[
 \boxed{\quad \mathbb E |q_b r_c\sigma-S(b,c)|=o(1),\quad
 \mathbb E \big|q_b r_c|\sigma|-|S(b,c)|\big|=o(1).\quad}              \tag{SH6}
\]
In the second formula the outer absolute value is the absolute
difference of the two nonnegative quantities. To prove this,
(SH5) in both directions yields, in first norm for this joint law,
\[
 q_b r_c\sigma
       = R_c(\zeta,w) S(b,w)+o(1)
       = Q_b(\zeta,w) S(\zeta,c)+o(1).
\]
Replacement of \(\tau\) by \(\sigma\) costs \(o(1)\) by the
marginals. Average both expressions over \(\zeta\), holding
\(b,c,w\) fixed. The latter has mean \(S(b,c)\), because
\(S(\cdot,c)\) is analytic in \(z\) and \(Q_b(b,w)=1\).
Thus \(R_c(b,w)S(b,w)=S(b,c)+o(1)\) in first norm.
Since \(R_c\) lies within \(\eta\) of \([0,1]\), averaging the
absolute value of the first expression over \(\zeta\) differs from
\(|R_c(b,w)S(b,w)|\) by at most \(2\eta|S(b,w)|\).
Consequently \(f(\zeta)=Q_b(\zeta,w)S(\zeta,c)\) has
\(\mathbb E[\mathbb E_b|f|-|f(b)|]=o(1)\), with the outer
expectation in \(b,c,w\). For scalar \(H^1\) functions,
\[
       \mathbb E_b|f-f(b)|
            \le 2\sqrt{2\mathbb E_b|f|\,
                             (\mathbb E_b|f|-|f(b)|)} .
\]
Factor into two \(H^2\) functions of equal boundary modulus.
Each conditional variance is at most
\(2(\mathbb E_b|f|-|f(b)|)\), by Cauchy–Schwarz and the product
of the two values. Use the product difference and Cauchy–Schwarz.
This proves the first identity, and the second follows from it.
No choice of \(b\) based on the sampled \(w\) is implicit here.

## 5. A physical all-scale derivative estimate

Let \(dA=dx\,dy/\pi,\ \ell(b)=\log(1/|b|^2)\). Under the same
hypotheses, for either \(Y=u,v\) we have
\[
 \boxed{\quad
  \int_{\mathbb D}\ell(b)
       \frac{(\int |Y'(b,w)|\,|u(b,w)|\,dm(w))^2}
                    {\|u(b)\|^2}\,dA(b)=o(1),\qquad
  \int_{\mathbb D}\ell(b)
       \frac{\|\partial_b S(b,\cdot)\|_{L^1_w}^2}
                    {\|u(b)\|^2}\,dA(b)=o(1).\quad}             \tag{SH7}
\]
Use zero quotients at zeros. The second estimate follows from the
first by the product rule and \(|v|\le|u|\). Absolute values are
**inside** the first integral in \(w\). Thus the phase in this
pairing may change arbitrarily with \(b,w\). The statement for
\(\tau\) with the variables reversed holds as well.

Here is the stopping proof. The small parameter in (SH2) is taken
to zero with the sequence before the fixed stopping thresholds
below go to zero. For every start \(b\), (SH2) gives
\[
   \mathbb E_b \int |Y(\zeta,w)-Y(b,w)|\,|u(b,w)|\,dm(w)
                           \le o(1) D_b^2.                      \tag{SH8}
\]
For the part with \(q_bY-Y(b)\) use Hölder. For \((1-q_b)Y\)
use Hölder in \(\zeta\) with exponents \(r,r'\) after Cauchy in
\(w\). The first norm is at most \(D_b\) and the second is
\(\le C\eta^{1/r'}\|u(b)\|\). Indeed at each \(w\),
\(\mathbb E_b(1-q_b)\le2\eta\) by the mean value of \(\Re Q_b\)
and its upper bound \(1+\eta\), and \(r'>2\).

Use planar Brownian motion \(B_t\) with generator \(\Delta/2\)
from zero until exit at time \(T\). The occupation formula is
\(\mathbb E\int_0^T f(B_t)dt=\tfrac12\int\ell f\,dA\).
Set
\[
       M_t=\max(1,\sup_{s\le t}D_{B_s}),\qquad
                           \mathbb E M_T^2\le C_p .
\]
Interior paths are continuous. The terminal values of the Hardy
functions are their limits as martingales. We use two elementary
bounds. First, for \(0<\kappa<1\),
\[
 \mathbb E\int_0^T
    \mathbf1_{\{\|Y(B_t)\|\le\kappa M_t\}}\|Y'(B_t)\|^2dt
                         \le C_p\kappa .                       \tag{SH9}
\]
In fact \(H=(\|Y\|^2+\epsilon^2)^{1/2}\) has
\(\Delta H\ge\|Y'\|^2/H\). The increasing drift
\(A_t=\tfrac12\int_0^t\Delta H(B_s)ds\) has bounded second
moment uniformly for \(\epsilon\le1\). Stop first in a compact
subdisk. The second moment of \(H(B_t)\) is bounded at stopping
by submean, and the second moment of the martingale term is
bounded by \(C\mathbb E\int_0^T\|Y'(B_s)\|^2ds\le C\)
using \(|\nabla H|\le C\|Y'\|\) and Green. Pass by monotone
convergence. Thus the left side of (SH9) is bounded by
\(2\mathbb E[(\kappa M_T+\epsilon)A_T]\). Let \(\epsilon\downarrow0\).

Second, from any interior stop \(b\) to any later stop or exit,
\[
 \mathbb E_{\mathrm{path},b}\int
     \int |u(b,w)|
       \frac{|Y'(B_t,w)|^2}{|Y(B_t,w)-Y(b,w)|}\,dm(w)\,dt
                          \le o(1)D_b^2.                       \tag{SH10}
\]
Use the same Laplacian inequality on the scalar difference, multiplied
by \(|u(b,w)|\) and integrated. Bound the expected terminal value
by the exit expectation in (SH8) by submean. One may extend the
integral to exit, apply Green at \(b\), and pass to zero regularization
by Fatou. This also proves the bound for random starts by the
strong Markov property. Denominators at isolated zeros are harmless,
with zero assigned on identically vanishing sections.

Fix \(0<\lambda<\kappa\). Start at zero and restart when \(M_t\)
doubles its value \(R\) at the last start \(b\), or when either
\(\|u(B_t)-u(b)\|\) or \(\|Y(B_t)-Y(b)\|\) first reaches
\(\lambda R\). Include the segment up to exit. Then
\[
                     \mathbb E\sum_{\rm starts}R^2
                                    \le C_p(1+\lambda^{-2}).    \tag{SH11}
\]
Charge a completed interval to its left endpoint. For doubling
intervals the charged \(R\)'s grow geometrically. For the other
intervals sum the second moments of the martingale increments of
\(u,Y\), using orthogonality. The final interval costs at most
\(M_T^2\). Truncating at any finite count proves the bound and
also rules out infinitely many starts, since \(R\ge1\).

On a segment the contribution where \(\|u(B_t)\|\le\kappa M_t\)
is covered by (SH9), since \(\|Y\|\le\|u\|\) and the quotient
in (SH7) is at most \(\|Y'\|^2\). Else replace \(|u(B_t,w)|\)
by \(|u(b,w)|\) in the numerator. In the squared estimate this costs
at most \(2(\lambda/\kappa)^2\|Y'(B_t)\|^2\) in addition to twice
the frozen term. For the frozen term, Cauchy–Schwarz gives
\[
 \left(\int|u(b,w)|\,|Y'(B_t,w)|\,dm(w)\right)^2
 \le \lambda R^2\int |u(b,w)|
    \frac{|Y'(B_t,w)|^2}{|Y(B_t,w)-Y(b,w)|}\,dm(w),
\]
because \(\|u(b)\|\le R\). Divide by \(\kappa^2R^2\), use
(SH10), and sum by (SH11). At fixed \(\kappa,\lambda\) the total
expected frozen term tends to zero. The limsup of the original
quantity is at most \(C_p(\kappa+(\lambda/\kappa)^2)\).
Let \(\lambda\downarrow0\) and then \(\kappa\downarrow0\).
This proves (SH7) on the entire disk.

This argument gives no bound for transporting the denominator
through a \(w\)-dependent change of the \(z\)-scale. Strong
concentration on a small moving subset in \(w\) can still carry
the full scalar derivative energy \(\int\ell\|u'\|^2dA\).

## 6. Normalization by the actual first norm

In fact
\[
         \boxed{\quad \int_{\mathbb D}\ell(b)
             \frac{\|\partial_b S(b,\cdot)\|_1^2}{N_b}\,dA(b)
                                     =o(1).\quad}                \tag{SH12}
\]
Here \(N_b=\int|S(b,w)|dm(w)\). To justify division at low
heights put \(N_\epsilon=\int (|S|^2+\epsilon^2)^{1/2}dm(w)\)
and \(J_\epsilon=\int |S'|^2/(|S|^2+\epsilon^2)^{1/2}dm(w)\).
For convenience one can first take trigonometric polynomial
\(\sigma,\tau\) in (PF4) by sufficiently accurate approximation
for each test. More generally the following calculation is valid
by integrating the scalar inequalities first, with distributional
derivatives if necessary. One has
\[
 \Delta N_\epsilon\ge J_\epsilon,\qquad
 |\nabla N_\epsilon|^2\le N_\epsilon J_\epsilon,\qquad
 \Delta\sqrt{N_\epsilon}\ge J_\epsilon/(4\sqrt{N_\epsilon}).
\]
For a direct smooth justification, truncate the \(w\) integral
to sections with \(\|\sigma(\cdot,w)\|_{H^1_z}\le L_0\)
and add \(\epsilon\) times the omitted measure to \(N_\epsilon\).
This bounds the derivatives on compact disks. Use the same
inequalities and let \(L_0\to\infty\).

Green bounds \(\int\ell J_\epsilon\,dA\) by \(4(1+\epsilon)\).
Thus the gradient of \(\sqrt{N_\epsilon}\) has bounded squared
occupation integral. Its drift has bounded second moment by the
argument for (SH9), using \(N_b\le\|u(b)\|^2\). On the path
where \(N_b\le\kappa^2 M_t^2,\ b=B_t\), one has
\(\sqrt{N_\epsilon(b)}\le\kappa M_t+\sqrt\epsilon\).
Consequently, after the two limits above, the expected occupation
integral of \(J_0\) on this part is \(O(\kappa)\). The integrand of
(SH12) before weighting is bounded by \(J_0\). On the complementary
part, Section 3 gives \(\|u(b)\|^2-N_b=o(1)D_b^2\), so
\(\|u(b)\|^2\le2N_b\) eventually at fixed \(\kappa\). Use (SH7)
and then send \(\kappa\) to zero.

## 7. A necessary loss of every higher conditional moment

Use the **original** uniformly bounded determinant \(B\), and let
\(H(b,w)=P_b^z B(w)\) be its harmonic extension. Set
\[
 d\lambda_b(w)=|S(b,w)|\,dm(w)/N_b,\qquad
       d\Lambda(b)=\ell(b)N_b\,dA(b).
\]
Ignore zero fibers. Then for every fixed \(p_0>2\),
\[
 \boxed{\quad
  \int\|\bar\partial_b H\|_{L^2(\lambda_b)}^2\,d\Lambda\le C_\delta,
 \qquad
  \int\|\bar\partial_b H\|_{L^{p_0}(\lambda_b)}^2\,d\Lambda
                                 \longrightarrow\infty.\quad}   \tag{SH13}
\]
The first estimate follows already from boundedness. For each
\(w\), \(\ell|\bar\partial H|^2dA\) is Carleson uniformly, by
applying Green to \(|H|^2\) at disk centers. On a tent of width
\(h\le1/4\) take the center at depth \(h\) under its midpoint.
The Green function there is at least a constant times \(\ell/h\),
and the remaining large tents use the center zero bound.
Use the scalar embedding on \(u(\cdot,w)\), with \(|S|\le|u|^2\),
and integrate in \(w\).

For the second estimate the exact identity is
\[
 \int B\sigma\,dm_2=\int_{\mathbb D}\ell(b)
            \int \bar\partial_b H(b,w) S'(b,w)\,dm(w)\,dA(b).
\]
Use Green on \(HS\) in the \(z\) disk, since \(S(0,w)=0\).
Absolute convergence follows from the first bound and
\(\int\ell J_0\,dA\le4\). Pass to the boundary by the \(H^1\)
convergence of \(S\) in product first norm and the bounded a.e.
convergence of \(H\). The left side tends to \(d>0\).
But \(S'/S\) has norm tending to zero in
\(L^2(\Lambda;L^1(\lambda_b))\) by (SH12), and bounded in
\(L^2(\Lambda;L^2(\lambda_b))\) by the estimate for \(J_0\).
Use ordinary interpolation on each fiber and then Hölder on the
disk. The norm tends to zero with the inner exponent replaced by
any fixed \(q<2,\ q\ge1\). Taking the exponent conjugate to \(p_0\)
gives the divergence. This also works for any other uniformly
bounded choice of the original one-sided inverses by (PF1), and
applies in the other direction to \(\tau\) after interchanging
the variables.

Hence any proof of a uniform bound at even one higher exponent in
(SH13) for such sequences would exclude \(d>0\) under the non-strict
endpoint. No such bound follows here from the parent gap.

