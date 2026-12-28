# Simultaneous approximation on porous directions and product Haar measure

26 December 2026, approximation track. This extends
[Porous directions and weighted corona division](../../output/pdf/porous-directions-and-weighted-corona-division.tex),
referred to as PA. All equation numbers without a letter refer to
that paper. We use its hypotheses, including the three inputs on
its second page. We retain the parent bidisk gap throughout.

## 1. Statement and notation

With \(F\in A(\mathbb D^2)^{1\times m}\), \(\delta\le |F|\le1\) on
the closed bidisk, let \(\sigma\) be the angular law in PA. This is
any probability on an \(a\)-porous \(E\subset\mathbb T\), followed
by Poisson smoothing at common width \(0\le\eta\le1\), including
no smoothing at zero. With \(z\) Haar and \(w\) uniform among
\(w^d=\varphi(z)u\), write \(\mu_\sigma\) for the measure obtained
when \(u\) has law \(\sigma\), independent of \(z\). Write \(m_0\)
for normalized circle Haar measure and \(\mu_0=\mu_{m_0}\) for
product Haar measure. For every \(\epsilon>0\) there is
\(K=K(\delta,m,a,\epsilon)\) such that one and the same algebra
column satisfies
\[
   \|G\|_{L^2(\mu_0+\mu_\sigma)}\le K,\qquad
   \|1-FG\|_{L^2(\mu_0+\mu_\sigma)}\le\epsilon .                 \tag{PB1}
\]
Thus one can allow arbitrary mixtures of the porous law and a
background with density bounded by a fixed constant relative to
product Haar, with the budget depending also on that constant.
The average of the two measures is in \(\mathcal P_z\).
Neither (PB1) nor the domination assertion is a formal consequence
of solving the problems separately. If \(\varphi\) is constant,
the law is a product with an arbitrary probability in \(w\).
For the particular sum here there is Haar background. The product
case follows also from the argument at the end of Section 6 below.

Assume henceforth that \(\varphi\) is nonconstant. Use the variables
and slot projections of PA. For each fixed \(u\), write \(|f|_u\)
for the norm in \(z\) and the uniform roots, including any component
indices. Define
\[
       \|f\|_{[s]}=\left(\int |f|_u^s\,dm_0(u)\right)^{1/s},
        \qquad
       \|f\|_\sigma^2=\int |f|_u^2\,d\sigma(u).
\]
Use the basis \(w^r,\ 0\le r<d\), on the roots. It is orthonormal
at every fixed \(z,u\). The change from \(\xi^r\) is a phase
\(u^{r/d}\), so the slots in each coefficient are unchanged.
In this basis (11) permits precisely the angular polynomials of
degree \(0,\ldots,n\) in slot \(n\). A slot projection contracts
every norm just defined. We use the closure for the sum of the
measures, so when \(\eta=0\) the trace on \(E\) has to be controlled
by the very same polynomials as on Haar.

## 2. A bounded polynomial concentrating near the porous set

There are \(b>0\) and \(C<\infty\) depending only on \(a\), and for
all integers \(N\ge 2\) analytic polynomials \(\psi_N\) of degree
at most \(\lfloor N/4\rfloor\), such that
\[
   \|\psi_N\|_\infty\le1,\qquad
   \|\psi_N\|_{L^4(m_0)}\le C N^{-b},\qquad
   \|1-\psi_N\|_{L^2(\sigma)}\le C N^{-b}\quad(\eta N\le1).       \tag{PB2}
\]
Indeed \(m_0(E_s)\le C s^\lambda\) for \(0<s\le1\), where \(E_s\)
denotes the \(s\)-neighborhood, for some \(\lambda>0\).
Start with a fixed finite cover by arcs of lengths at most 1,
subdivide each into \(B\) equal subarcs with \(B>4/a\), and
retain only those meeting \(E\). At least one is lost at each
step, including its endpoints. Enlarging the cells of length
comparable to \(s\) by \(s\) proves the estimate.

Take \(s=N^{-1/2}\), \(H=N^{\lambda/8}\) and an analytic function
\(g\) with real part the Poisson extension of \(1_{E_s}\) and
real value at zero. Then \(\|g\|_{H^2}\le 2m_0(E_s)^{1/2}\).
The function \(\psi=Hg/(1+Hg)\) is bounded by 1, has
\(\|\psi\|_2\le C N^{-\lambda/8}\), and
\(|1-\psi|\le 1/H\) almost everywhere on \(E_s\).
Take its Fejér mean of order \(\lfloor N/4\rfloor\).
It is bounded by 1, its fourth power has integral at most
\(\|\psi\|_2^2\), and on \(E_{s/2}\) its difference from 1 is
at most \(H^{-1}+C/(Ns)\) by the Fejér kernel tail.
The Poisson law gives \(\sigma(\mathbb T\setminus E_{s/2})\le
C\eta/s\), which also holds at zero width. This proves (PB2), for
example with \(b=\min(\lambda/16,1/4)\).

## 3. A product solution that is small in the other norm

Let \(h=\sum_{r<d} w^r\ell_r(z)\) with
\(\ell_r\in H^2_z,\ \sum_r\|\ell_r\|_2^2\le1\), so that
\(|h|_u\le1\) for every \(u\). There is a product Hardy solution
\(FY=h\) with
\[
                    \|Y\|_{[s]}\le C_{m,\delta,s}
                                   \quad(2\le s<\infty).         \tag{PB3}
\]
Use the specific formula of Input I,
\(Y=H_z h+D P^w_{<0}(B h)\). At fixed \(z\), writing in the
\(w^r\) basis, projection on negative \(w\)-indices is exactly
the negative Riesz projection in \(u\) on every coefficient.
Indeed \(w^{jd+r}=w^r\varphi(z)^ju^j\) with \(j\in\mathbb Z\).
The other factors act pointwise in \(z,w\). The usual circle
\(L^s\) bound for the Riesz projection extends to Hilbert values,
for instance by applying the scalar bound after pairing finite
vectors with a standard Gaussian, integrating the \(s\)-th powers
and passing to the closure. This proves (PB3) uniformly in \(d\).

Take a dyadic \(R\ge4\). Let \(T=\infty\) at zero width, or
\(T\ge R\) dyadic with \(T\eta\le1\). Split \(P_{<T}Y\) into
the slots \(0\le n<R\) and the blocks \(N\le n<2N\) for dyadic
\(R\le N<T\). Call the first block \(Y_*\). In a later block
split its angular powers into \(k<N/2\) and \(k\ge N/2\) to get
\(Y_N^-,Y_N^+\). This costs at most \(C_s\) in (PB3) by the
modulated Riesz projection. In the root basis each resulting
Hilbert-valued polynomial has angular degree at most \(2N\)
(use \(N=R\) for \(Y_*\)), so
\[
       \sup_u |Y_N^\pm|_u\le C_s N^{1/s},\qquad
                       \sup_u |Y_*|_u\le C_s R^{1/s}.            \tag{PB4}
\]
This follows by convolution with a smooth cutoff of kernel
\(L^{s/(s-1)}\) norm at most \(C_s N^{1/s}\).

For any integer \(M\ge R\) form
\[
 V_0=y^M\left((1-\overline{\psi_R})Y_*+
       \sum_{R\le N<T}\big((1-\psi_N)Y_N^-+
                               (1-\overline{\psi_N})Y_N^+\big)\right),
                 \qquad y=w^d .                                \tag{PB5}
\]
All sums over \(N\) are dyadic. The two later pieces respect the
allowed angular powers in each slot even before multiplication
by \(y^M\). For the initial block the shift compensates every
negative power, since \(y^M\bar u^k=y^{M-k}\varphi^k\).
By (PB2)--(PB4) and Hölder, choosing \(s>\max(4,2/b)\) gives
\[
 \|V_0-y^M P_{<T}Y\|_{[2]}\le C R^{-b},\qquad
                    \|V_0\|_\sigma\le C R^{-b/2}.               \tag{PB6}
\]
For the first inequality use the \(L^4\) size of the polynomial
and the bound (PB3) at exponent four on each piece. For the
second use the supremum bounds (PB4) and the last part of
(PB2), then sum \(N^{-b+1/s}\). At \(T=\infty\) these estimates
and orthogonality of the original blocks on Haar prove convergence
in both norms. The finite sums and hence the limit belong to
the common physical closure. As multiplication by \(F\) does not
lower slots, (PB6) gives an error at most \(C R^{-b}\) on Haar
for the target \(y^M h\) below \(T\).

## 4. The porous construction has a bounded fourth norm on Haar

A refinement of the low-slot part of PA is useful here. Given
\(\gamma>0\), choose a fixed integer \(M_1\ge2\),
\(0<\kappa\le1\), and \(C_\gamma\), all depending only on
\(\gamma,m,\delta,a\). For \(T=\infty\) at zero width, or any
dyadic \(T\ge4\) with \(T\eta\le\kappa\), the same \(h\) admits
a common physical column \(V_1\) satisfying
\[
 \|P_{<T}(y^{M_1}h-FV_1)\|_\sigma\le\gamma,\qquad
                 \|V_1\|_\sigma+\|V_1\|_{[4]}\le C_\gamma .      \tag{PB7}
\]
Use (20) and the construction on PA p. 14 through the last
sentence **before** the high-slot correction. The only change
is to reduce the sizes of the interpolation parameters in (25)
to
\[
 K_p=\min\left\{\lfloor 2^p/16\rfloor,\,
                 K_*+\lfloor\tau p\rfloor,\,
                 K_*+\lfloor\tau(P-p)\rfloor\right\},           \tag{PB8}
\]
omitting the last entry at zero width. As in PA, \(T=2^J\),
\(P=J+q\) when \(T<\infty\). Take \(\tau>0\) sufficiently small
in terms of the constants in (5), (24) and \(\lambda\) from
Section 2. The first sum in (26) gains at most another copy of
the convergent sum over nonnegative integers in that display.
The second sum only decreases. Thus the choices on PA p. 13
are still available, with the same order of dependence.

Here is the estimate on Haar. At a deep level \(p\), put \(N=2^p\).
The localized kernels \(k_I\) of (5) have
\[
       \sup_u\sum_I k_I(u)\le C_a,\qquad
              \int\sum_I k_I\,dm_0\le C_a N^{-\lambda}.
\]
Indeed the centers are separated by \(a/(16N)\) and in \(E\).
Counting disjoint arcs about them inside \(E_{1/N}\) bounds their
number by \(C_a N^{1-\lambda}\). In either sign of the angular
replacement on PA p. 12, (22) and (5) now bound the fiber norm
of an entire level, before projection, by
\(C e^{C K_p}\sum_I k_I(u)\). This includes the terms contracted
against the low and high parts of the row, whose sup norms are
uniform. Projection of the whole level to its retained slots is
contractive at each \(u\). Its fourth norm therefore costs at most
\[
                 C e^{C K_*} e^{C\tau p}2^{-\lambda p/4}.
\]
This is summable if \(C\tau<\lambda(\log 2)/4\).
The finitely many early levels have uniformly bounded angular
polynomials in both norms with constants fixed by the tolerance.
The finite linear combinations and the inner factors on PA p. 14
preserve the asserted bound up to a fixed factor. At zero width
this argument also proves convergence on Haar, simultaneously
with convergence on \(\sigma\). The same finite slot expressions
represent both limits, by the sign and degree checks on PA pp.
11--12. This proves (PB7).

## 5. Combining the columns

Fix a desired error \(\gamma>0\) for a shifted target. Use (PB7)
with error \(\gamma/8\). Choose a dyadic \(R\) sufficiently large
after these choices, put \(M=M_1+R\) and use (PB5) with that \(M\).
In addition take
\[
              V_\sigma=y^R\overline{\psi_R(u)} V_1 .
\]
The prefactor is a bounded analytic multiplier by the identity in
Section 3, of modulus at most one and shifting slots by \(R\).
Thus
\[
 \|V_\sigma\|_{[2]}\le C_\gamma R^{-b},\quad
 \|V_\sigma\|_\sigma\le C_\gamma,\quad
 \|P_{<T}(y^M h-FV_\sigma)\|_\sigma
                       \le\gamma/8+C R^{-b}.
\]
The last inequality uses (PB2) on the target, whose fiber norm is
at most one. It requires no estimate for the supremum of the
porous solution on its support. With \(R\) large, (PB6) gives
\[
 \|P_{<T}(y^M h-F(V_0+V_\sigma))\|_{L^2(\mu_0+\mu_\sigma)}
                           \le \gamma/2 .                       \tag{PB9}
\]
Both columns have bounded norms in the sum measure.

At zero width this finishes the shifted target. For
\(0<\eta\le\kappa/(2R)\) take the largest dyadic
\(T\le\kappa/\eta\). Then \(T\ge R\), \(T\eta>\kappa/2\).
The average measure has angular density given by Poisson smoothing
of \((m_0+\nu)/2\) at width \(\eta\). Estimate (15) does not
require porosity. Apply it to the physical high remainder at and
above \(T\) with \(n=T/4\). It gives an exact correction with
uniform bound, without changing the low error. For
\(\eta>\kappa/(2R)\) use Input I directly, since the density
of the sum measure is bounded above and below uniformly in this
range. The same \(M\) works. We have proved (27) in the sum norm
with a uniform budget for every \(\gamma\).

## 6. Removing the shift and covering the product case

Use (4) with \(N=M\), just as in (28), and then (29). The bound
for \(\|H\|_\infty\) in (4) is independent of \(M\). For every
target of degree \(<d\) in \(w\) the sum norm is \(\sqrt2\)
times the coefficient norm by root orthogonality. Thus every use
of (28) in (29) is valid after normalization, including the
terms \(yB_i\) with the external multipliers \(A_i\). Approximate
in the common closure with slack in the tolerances to obtain
(PB1).

For constant \(\varphi\) take the product of \(H^2_z\) with
the closure of the disk algebra in \(L^2\) of the \(w\)-marginal.
Multiplication by \(w\) is an isometry there. Its shift part in
the Wold decomposition gives copies of product Hardy space,
covered by Input I. On the unitary part use the spectral theorem
and the disk corona theorem in \(z\) at spectral parameters on
the circle. A bounded measurable choice follows by covering the
circle by finitely many neighborhoods on which a fixed disk
inverse has residual less than \(1/2\), taking the first suitable
neighborhood and dividing by the pairing. This proves uniform
division on that whole product space, and finishes (PB1).

## 7. Consequences and scope

For a polynomial density as in the parent reduction, assume
\(\rho\,dm_0^2\le D_0(\mu_\sigma+\mu_0)\) and the sampling condition
(30). By (PB1) and (31) the semigroup problem (3) in Moving fibers
has budget depending only on \(\delta,m,a,A,D_0,\epsilon\).
The power budget in (4) is used at the fixed ratio \(dM/d\).
No bound on the degree of the parent row enters.

The Haar component may have fixed positive mass as
\(\eta\downarrow0\). This adds a class of two-scale laws with
full angular support. A background that itself concentrates at an
unbounded sequence of intermediate scales is not included here.
Neither the unrestricted \(B_z=0\) nor strictness follows.
