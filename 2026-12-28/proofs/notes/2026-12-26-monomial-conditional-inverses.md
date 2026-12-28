# A bounded conditional inverse for every monomial

26 December 2026. Approximation track. The parent is an algebra row
\(F\) with \(\delta\le |F|\le1\) on the **closed bidisk**. Write
\(A=A(\mathbb D^2)\), let \(\nu\in\mathcal P_0\) represent the origin
on the torus and put \(\mathcal H=\overline A^{L^2(\nu)}\).
The uniform input for nonzero levels is
[048, Theorems 1 and 2, (9)](../../output/pdf/bidisk-corona-2026-12-24/notes/048-monomial-curves-and-corona-costs.tex)
in the dated collection. We also use the Hilbert row version of the
one-variable corona theorem. No hypothesis on the slice endpoint
or on the density of \(\nu\) is made.

## 1. The scalar moment problem

Take
\[
 p=\gamma\,\alpha(z)^a\beta(w)^b,\quad a,b\ge0,\quad a+b>0,\quad
 |\gamma|=1,\qquad p(0,0)=0,
\]
with disk automorphisms \(\alpha,\beta\), and integer exponents.
Write \(C_p f=\mathbb E_\nu[f\mid p]\) as a function on the circle.
Then \(p_*\nu\) is Haar by the moments. There is a column
\(Y\in\mathcal H^m\) satisfying
\[
          C_p(FY)=1,\qquad C_p(|Y|^2)\le C_\delta^2
                    \quad\text{almost everywhere}.               \tag{MC1}
\]
The same constant works for all exponents, automorphisms, rows and
laws. This matches a conditional moment exactly. It need not solve
the equation on the fibers pointwise.

Here is a proof allowing a unitary part in the Wold decomposition.
On \(\mathcal H\), let \(U=M_p\), \(W=\ker U^*\), \(e=1\in W\).
Represent the pure part as \(H^2(W)\). Every algebra multiplier
preserves the unitary part \(\bigcap_{k\ge0}U^k\mathcal H\) by
commutation. Hence compression to the pure part is a contractive
unital homomorphism and gives analytic operator symbols \(A_g\),
with \(A_p(t)=t I\). The norm bound holds also for rows and columns.
For any \(f\in\mathcal H\), its conditional expectation has no
negative frequencies by origin representation. The nonnegative
coefficients pair \(f\) against \(p^k e\). Consequently, for a
pure-part column with analytic function \(D\), the conditional
expectation of its product with \(F\) is the disk function
\[
                    L(t)D(t),\qquad L(t)=e^* A_F(t).
\]
Here \(e^*\) denotes the row of inner product against \(e\).
Moreover \(C_p(|Y|^2)=\|D\|^2\) on the circle for the corresponding
physical column \(Y\). Check all Fourier coefficients using the
shift isometry, or first check on polynomials with coefficients in
\(W^m\) and pass to \(L^1\).

We have \(\|L\|_\infty\le1\) and
\(L(0)(e\otimes v)=F(0,0)v\) for constant columns \(v\).
For \(|t|\le\delta/4\), the Taylor coefficient norm bound and
the geometric sum thus give \(\|L(t)\|\ge\delta/2\). Away from
zero there is a stronger full-space bound
\[
        \|A_F(t)^*u\|\ge c_\delta |t|^2 \|u\|,
                      \qquad u\in W,\quad 0<|t|<1 .             \tag{MC2}
\]
For both exponents positive, [048] applied after the two
automorphisms and rotation gives \(F G=1+\beta_t(p)H\)
with \(G,H\) bounded analytic, \(\|G\|\le C_\delta/|t|\).
Here \(\beta_t(v)=(v-t)/(1-\bar t v)\).
When only one exponent \(a>0\) occurs, reduce to \(p=z^a\).
Take disk inverses at the roots \(z_j^a=t\) and multiply them
by the interpolation polynomials
\[
            \left(\frac1a\sum_{k=0}^{a-1}(z/z_j)^k\right)^2 .
\]
The sum of the absolute values is at most \(|t|^{-2}\) by the
finite Fourier identity. The sum of the interpolated columns
therefore has norm \(\le C_\delta |t|^{-2}\) and solves on the
level. Division by \(\beta_t(z^a)\) is bounded by ordinary finite
Blaschke division. The other coordinate gives the same conclusion.

Although the compression was defined on the algebra, apply it to
the equations after common radial dilation by \(s<1\). For this
fixed test \(F_s\to F,\ (\beta_t(p))_s\to\beta_t(p)\) uniformly,
and \(A_{\beta_t(p)}(t)=0\). The dilations of \(G,H\) stay bounded.
Thus \(A_F(t)A_{G_s}(t)\to I\) in norm, which proves (MC2).
Only the fixed-test dilation limit was used.

It follows that \(\inf_{t\in\mathbb D}\|L(t)\|\ge c'_\delta>0\).
Solve \(LD=1\) in the disk with \(\|D\|_\infty\le C_\delta\).
The corresponding pure-part column gives (MC1).

## 2. Quantitative separation from single-variable profiles

For \(\psi\in H^2(\mathbb T)\), the column \(\psi(p)Y\)
belongs to \(\mathcal H^m\) by (MC1) and polynomial approximation,
has norm at most \(C_\delta\|\psi\|_2\), and
\(C_p(F\psi(p)Y)=\psi\). In particular
\[
          \|M_F^*\psi(p)\|\ge C_\delta^{-1}\|\psi\|_2.           \tag{MC3}
\]
If \(x\in\mathcal H\), \(u=C_p x\), and \(D_p=\|x-u(p)\|_2\),
then
\[
         C_\delta^{-1}\|u\|_2\le\|M_F^*x\|+D_p,\qquad
         \|u\|_2^2+D_p^2=\|x\|^2.                               \tag{MC4}
\]
This controls projections onto arbitrary measurable functions of
\(p\), since the full conditional mean of \(x\) is analytic.
For \(\|x\|\to1,\ \|M_F^*x\|\to0\),
\[
             \liminf \inf_p D_p^2\ \ge\ (1+C_\delta^2)^{-1}.    \tag{MC5}
\]
No slow-growth restriction on \(p\) or on the profile is needed.

Apply this to [Quadrant residuals, (QR1)–(QR3)](2026-12-26-quadrant-residuals.md)
under the hypothesis \(s>1\) there. Use \(d^2=1-r^2,\ r=1/s\).
The map \(v\mapsto d/(1-r_jv)\) is Lipschitz on the closed disk
with constant at most \(d r/(1-r)^2\) when \(0<r_j\le r\).
Use the profile \(d/(1-r_j C_p h)\) as a competitor and (QR3).
Then
\[
 \liminf\inf_p\int |h-(C_p h)(p)|^2d\nu
       \ \ge\ \frac{(1-r)^4}{d^2 r^2(1+C_\delta^2)}>0 .         \tag{MC6}
\]
This excludes even moving measurable profiles of any one of these
monomials. In particular the law cannot make \(h\) asymptotically
determined by one such coordinate. It leaves open general
two-variable phases and does not prove \(S_z\le1\).

## 3. What the shift identities alone allow

For comparison use product Haar on the torus and \(h=z^D w^D\).
The unit vector \(x=d/(1-rh)\) satisfies the identities in (QR4)
exactly for every indicated shift. The independent-label distance
in (QR5) also holds exactly for the distance to the closed ideal
\((h-r)H^2\) in place of the budgeted range. Indeed after reducing
labels the old monomial is \(h_0=zw\). For each positive target,
or for the analytic part of each negative target, the scalar
function in \(h_0\) is multiplied by a unit wandering monomial
\(1,h_0/z,h_0/w\) or \(h_0/(zw)\) for \(M_{h_0}\).
Projecting to the orthogonal complement of \((h_0-r)H^2\) in
this shift copy gives squared norm \(d^2|Q(r)|^2\). The negative
constant part \(\bar\mu P(0)\) is perpendicular to the entire
analytic space. The shift is a direct sum of these one-variable
copies over its wandering basis, so there is no further reduction
from competitors in other copies. The scalar generator here has
interior zeros. By (MC3) the vector in this model cannot be an
approximate null vector for rows with a uniform parent gap.
