# R531. An injectivity lemma for transverse Fourier supports

28 December 2026. Endpoint. Working proof on the plane, for testing (LA1) by rescaling. The key issue is that an analytic distribution need not be a function at any boundary point. Full support of a measure alone would not justify canceling it in a distributional equation. We use both Fourier signs and give the continuation argument.

## 1. Statement and conventions

Let \(Q=[0,\infty)^2\). Fix \(0<\kappa<1/\sqrt2\) and put
\[
  C_+=\{\xi:\ \xi_1\ge\kappa|\xi|,\ -\xi_2\ge\kappa|\xi|\},
       \qquad C_-=-C_+,\qquad C=C_+\cup C_- .
\]
For tempered distributions \(P,\nu\) on \(\mathbb R^2\) suppose
\[
   \operatorname{supp}\widehat P\subset Q,\qquad
   \operatorname{supp}\widehat\nu\subset C,\qquad
   \nu\text{ is real and }\operatorname{supp}\nu=\mathbb R^2 .
\]
The product \(P\nu\) here is defined by convolution of their Fourier transforms. Then
\[
                        \boxed{\quad P\nu=0\ \Longrightarrow\ P=0.\quad}
                                                                    \tag{TI1}
\]
Positivity and doubling are not needed for this lemma. We use the Fourier convention in which \(e^{ix\cdot\xi}\) has transform the unit point mass at \(\xi\).

Here are details about the distribution operations used below. By compactness and \(Q\cap(-C)=\{0\}\),
\[
                |\xi+\eta|\ge c_\kappa(|\xi|+|\eta|)
                         \quad(\xi\in Q,\ \eta\in C).             \tag{TI2}
\]
Thus to pair the convolution against a Schwartz function \(b\), pair the tensor product against \(b(\xi+\eta)\) times a smooth cutoff equal to one near \(Q\times C\), supported outside a fixed ball only where (TI2) holds with half the constant. One may take a homogeneous angular cutoff there. This is a Schwartz test and the result is independent of the cutoff. In particular the product agrees with ordinary multiplication for finite exponential sums \(P\). With these fixed support restrictions the product passes to limits in tempered distributions for sequences converging weakly and bounded by common Schwartz seminorms. Indeed tensor products then converge on separated tests with common seminorm bounds on the full space, by applying the two bounds in succession. Finite sums of separated tests approximate each Schwartz test, first by smooth compact cutoff and then by the Fourier series on a larger box multiplied by separate smooth cutoffs. This also explains why both signs must be bounded away from the axes in (TI2).

For a distribution \(V\) with Fourier support in one of the closed convex cones \(Q,C_+,C_-\), write its holomorphic representative on the tube
\[
        \{Z:\ \Im Z\cdot \xi>0\text{ for every nonzero }\xi
                                      \text{ in that cone}\}
\]
as \(\langle\widehat V(\xi),e^{i Z\cdot\xi}\rangle\). Use a smooth cutoff equal to one near the cone and vanishing at large radii outside a slightly larger cone where there is still strict exponential damping, locally uniformly in the tube. This defines a holomorphic function by differentiation on Schwartz tests. It has distributional boundary \(V\) along every fixed interior direction by damping the Fourier test and taking the limit, using the cutoff and Schwartz decay. Hence it cannot vanish identically for \(V\ne0\). On overlaps, products of representatives agree with the representative of the convolution product whenever the sum support is in the asserted cone and the direction is strictly positive on both original cones. Indeed the exponential on \(\xi+\eta\) factors and decays in both variables there. These facts also follow by smooth compact spectral truncations.

## 2. Two analytic continuations

Write \(\nu=H_++H_-\), with \(H_-=\overline{H_+}\) and Fourier supports in \(C_+,C_-\), respectively. To split at zero take a smooth homogeneous degree-zero cutoff off zero equal to one near the first cone and zero near the second. In pairing \(\widehat\nu\) against the cutoff times a test, first subtract from the test its Taylor polynomial at zero through order \(k\) times a bump equal to one near zero. Choose \(k\) larger than a finite order bound for \(\widehat\nu\) in the unit ball. The cutoff product then extends with the required derivatives zero at the origin and can be tested by approximation. This produces a tempered extension supported in \(C_+\), agreeing with the desired piece away from zero. Take its reflected conjugate for the other piece. Split the residual at frequency zero equally between the two, which preserves the symmetry.

Assume \(P\nu=0,\ P\ne0\). Put
\[
                   A=P H_+=-P H_- .
\]
The first expression has Fourier support in the half-space \(\xi_1\ge0\) and the second in \(\xi_2\ge0\). Consequently \(A\) has support in Fourier space in \(Q\). Use the same symbols for holomorphic representatives. On the upper product tube \(\Im z,\Im w>0\) define a meromorphic function \(B=A/P\). It agrees with \(H_+\) on the overlap with its tube and with \(-H_-\) on the other overlap. These equalities are meromorphic identities, following from the product rule in §1. The tubes of \(C_+\) and \(C_-\) are disjoint. On the lower product tube put
\[
                  B(z,w)=-\overline{B(\bar z,\bar w)} .
\]
Since \(H_-=\overline{H_+}\) on the real plane in distribution sense, this agrees with the mixed tubes. The resulting meromorphic function is defined on all of
\[
                         \mathbb C^2\setminus\mathbb R^2 .
\]
Indeed if the imaginary parts have opposite signs, or just one is zero and the other nonzero, one of the mixed tubes applies. The positive angle margin is used at the axes.

## 3. Extension across a real open set

We give a disk argument to show that \(B\) extends holomorphically near some nonempty open part of the real plane. In the coordinates
\[
                  z=x_0+t,\qquad w=y_0+u+i t^2
\]
with \(x_0,y_0\) real, the missing set is
\[
             t\text{ real},\qquad \Im u=-t^2 .                   \tag{TI3}
\]
On the slice \(u=0\), choose \(x_0,y_0\) so that neither of the denominators used for \(B\) in the upper and lower product tubes vanishes identically on any component of its part of this slice. Indeed the upper region in \(t\) is \(\Im t>0,\ \Re(t^2)>0\) and the lower region is \(\Im t<0,\ \Re(t^2)<0\). Pick one fixed \(t\) in each of the finitely many sectors, of modulus less than \(1/4\). For that \(t\) the translated denominator is a nonzero real analytic function of the two real translations, by holomorphic uniqueness on an open totally real rectangle. Finitely many open dense conditions can be met together.

Avoiding the countable sets of absolute radii of their isolated zeros, take \(1/2<r<1\). On \(|t|=r,u=0\), the product formulas where both imaginary parts have the same strict sign and the mixed tubes everywhere else give holomorphic germs. By compactness there is an annulus about \(|t|=r\) and \(|u|<b\) on which \(B\) in these coordinates is holomorphic. Write \(B_0(t,u)\) for it. For \(u=i\epsilon,\ 0<\epsilon<b\) sufficiently small, this function on the annulus extends meromorphically through the \(t\)-disk by the already constructed \(B\), since (TI3) is absent. To check restriction of denominators, the regions of equal strict signs now have \(\Im t>0,\ (\Im t)^2<(\Re t)^2+\epsilon\), or \(\Im t<0,\ (\Im t)^2>(\Re t)^2+\epsilon\). Each is connected inside the disk and contains a previously selected point with denominator still nonzero. Hence the slice has only isolated poles and finitely many inside the circle, using holomorphy on the annulus.

Consider holomorphic functions of \(u\)
\[
       b_j(u)=\frac{1}{2\pi i}\int_{|t|=r} t^j B_0(t,u)\,dt,
                                \qquad j\ge0 .
\]
For each of the preceding \(i\epsilon\), the Hankel matrix \((b_{j+k})_{j,k\ge0}\) has finite rank: multiplying by the polynomial killing all the poles makes all nonnegative moments vanish and gives a constant-coefficient recurrence at that parameter. On an uncountable subset of the interval the rank has a common finite upper bound. All minors one size higher vanish identically on \(|u|<b\), by the one-variable identity theorem. Thus there is a polynomial \(Q_0(t,u)\) in \(t\) with holomorphic coefficients in \(u\), not identically zero, whose multiplication kills all the moments for all \(u\). Explicitly, take a largest minor not identically zero and add one further column. Use that minor and its column replacements as coefficients on these columns, with the Cramer signs. Vanishing of each extended minor gives the relation in every row. For rank zero take \(Q_0=1\).

The negative Laurent coefficients of \(Q_0 B_0\) in \(t\) now vanish. Its remaining series extends holomorphically to \(|t|<r,\ |u|<b\), by Cauchy estimates on the circle. Division by \(Q_0\) gives a meromorphic extension agreeing with \(B\) wherever originally defined in this box. Indeed the overlap off (TI3) is connected, since each \(t\)-disk with \(u\) fixed loses at most two points and meets the annulus. Some nonempty real open patch in the original coordinates here avoids the zeros of \(Q_0\), again by uniqueness on real rectangles.

On that patch the boundary values of \(H_+\) and \(-H_-\) are the same holomorphic trace, by the meromorphic identities and §1. Thus \(\nu=H_++H_-\) vanishes on the patch, contradicting full support. This proves (TI1).

## 4. Checks and next test

Without full support one can take length measure on \(x=y\), with Fourier support on the opposite diagonal, and \(P=e^{ix}-e^{iy}\). Without transversality, even the distributional product used in (TI1) may have no canonical definition via proper convolution. The present lemma says nothing quantitative yet. For a failed (LA1), one needs a rescaling with nonzero analytic band, uniformly tempered control and vanishing product modulo a constant multiple of the measure. Small total norm alone need not be small compared with one selected band. The intended additional tests are localized mean-zero averages against the measure at every dyadic scale.
