# Critical values on separate parts of a Blaschke cover

26 December 2026. Working argument. Inputs are the two disk
lemmas, frozen-parameter inverse and exterior correction of
[021, §§3–5](../../output/pdf/bidisk-corona-2026-12-24/notes/021-matrix-inverses-on-branched-covers.tex).
Applications to widths use [IG](2026-12-26-inner-graph-widths.md).

## A local sufficient condition

Let \(B\) be a nonconstant finite Blaschke product. Fix
\(0<s<1/16,\ 0<\epsilon<1\). Choose a scalar Schur function
\(p_0\) on the parameter disk, with the identity as one option.
For \(c\) in the closed unit disk and every connected component
\(C\) of
\[
        \{w\in\mathbb D:|p_0(B(w))-c|<2s\}
\]
assume there is a scalar Schur function \(p_C\) (it can depend on
\(c\)) such that
\[
 \operatorname{osc}_{\rho(t,a)<1/2} p_C(t)\ge\epsilon
 \quad\text{for }a\in\{B(w):w\in C,\ B'(w)=0\}.                 \tag{BC1}
\]
Empty sets impose no condition. In particular a uniformly bounded
number of distinct critical values per component suffices, by
[021, §6] or the argument below. Write \(E=K_B\), \(\mathcal W(t)\)
for multiplication by \(w\) in the \(B\)-Wold frame, and \(q\)
for any Schur function with values in the open disk. For a row
\(F\) of length \(m\) with \(\delta\le|F|\le1\) on the bidisk,
bounded and holomorphic there, put \(A(z)=F(z,\mathcal W(q(z)))\).
Then
\[
      AY=I_E,\qquad Y\in H^\infty(\mathbb D;\mathcal L(E,E^m)),
      \qquad \|Y\|_\infty\le C(\delta,s,\epsilon).              \tag{BC2}
\]
In particular there is no dependence on the degree, the number
of components, \(m\), the map \(q\), or the chosen Schur functions.
For the disk algebra version, constant boundary \(q\)'s follow by
approach from the interior as in IG.

Here are details for a set of at most \(K\) distinct critical
values. Take \(p_C\) to be the product of the corresponding
Blaschke factors. In coordinates sending any one of these values
to zero the product vanishes at zero. Along any sequence with at
most \(K\) factors a subsequence of the transformed products
converges locally uniformly to a nonzero finite product times a
unimodular constant. This follows by compactness of the closed
disk of zeros, with factors tending to unimodular constants for
boundary parameters. The limiting product still vanishes at zero,
so the oscillation has a positive lower bound depending only on
\(K\).

## Projections onto groups of roots

Fix \(c\), restrict to \(t\) with \(|p_0(t)-c|<s\), and write
\(P_C(t)\) for the spectral projection of \(\mathcal W(t)\) onto
the generalized root spaces of \(B(w)=t\) in \(C\), zero if
absent. All these projections commute with the entries of
\(F(z,\mathcal W(t))\), and are holomorphic by local contour
integration, since no root can cross the interior boundary of
\(C\). On each connected region in this parameter set only a fixed
finite list is active. Indeed the individual ranks are locally
constant and their sum is \(\dim E\).

Put \(r=s/4\). The set
\(\{w:\rho(B(w),t)<r\}\) lies in the union of the components since
\(|p_0(B(w))-p_0(t)|\le2\rho(B(w),t)\). For scalars
\(|\alpha_C|\le1\) prescribe the constant \(\alpha_C\) there in
\(C\). The sublevel interpolation of [021, p. 9] for
\(\beta_t\circ B\) supplies a disk function of norm \(\le L(s)\)
agreeing at all roots **with multiplicities**. This last assertion
follows from the construction \(\theta u-(\beta_t\circ B)U\)
with \(\theta=1\) near the roots and \(U\) holomorphic there.
Functional calculus and contractivity now give
\[
       \left\|\sum_C\alpha_C P_C(t)\right\|\le L(s).
                                                                    \tag{BC3}
\]
Averaging independent signs, and doing so also for the adjoints,
gives
\[
     \sum_C\|P_C x\|^2\le L(s)^2\|x\|^2,\qquad
     \left\|\sum_C P_C x_C\right\|^2
                         \le L(s)^2\sum_C\|x_C\|^2.              \tag{BC4}
\]
Both inequalities tensor with the identity in every Hilbert
space. In particular summing analytic solutions on the groups
will cost only a constant depending on \(s\).

## A solution on a single group

Let \(\Omega\) be a nonempty connected component of
\(\{z:|p_0(q(z))-c|<s\}\). It is simply connected by the maximum
principle applied on Jordan curves. Work in a disk coordinate of
\(\Omega\), using the corresponding compositions of \(A,F,q\)
and \(P=P_C(q)\). The goal is a bounded analytic column \(Y_C\)
with
\[
                A Y_C=P,\qquad
                Y_C=(I_m\otimes P)Y_C P.                       \tag{BC5}
\]
Use the disk partition [021, (8)] for \(p_C\circ q\). Its scale
is small enough for the dichotomy [021, p. 10] with just the
critical values in (BC1). Specifically, set
\(r_0=1/(8C_0)\) for the frozen inverse constant \(C_0=C_0(\delta)\).
Some \(\tau>0\) depending only on \(r_0,\epsilon\) ensures that
a connected image in the parameter disk of oscillation under
\(p_C\) less than \(\tau\) lies in a pseudohyperbolic disk of
radius \(r_0\) about one such critical value, or stays at
pseudohyperbolic distance at least \(\eta=r_0/4\) from all of
them. To see this, otherwise center at a critical value approached
within \(\eta\) and pass to a normal limit. That limit is
nonconstant by (BC1), but takes the same value on at least one
point of every radius between \(r_0/3\) and \(2r_0/3\), by
connectedness and compactness. This is impossible.

Take the partition oscillation less than \(\tau/8\), and enlarge
each support to the preimage of an open Euclidean disk of radius
\(\tau/4\) centered at an image point of the support. Each
connected component is simply connected and has the dichotomy.
For the first alternative take the full frozen inverse from
[021, (6)] on the component and multiply on the right by \(P\).
For the second alternative the roots in \(C\) admit individual
holomorphic labels there. Indeed they are simple, their number
is constant, and they continue on all paths by properness of
\(B\) and the strict outer margin. Solve the scalar row equation
on each branch by disk corona after conformal parametrization.
Form the column of their spectral values, extended by zero on
the other generalized root spaces. It is holomorphic by the
spectral projections for the individual simple roots. It is
uniformly bounded by the same sublevel argument as (BC3), with
radius \(\min(r,\eta/2)\). Every sublevel component inside \(C\)
maps properly onto the parameter disk of that radius, without
critical points. It therefore contains one simple root. Give it
the corresponding constant column and give all other components
zero. No regularity of the roots outside \(C\) is needed.

Both local columns \(\Psi_\nu\) satisfy \(A\Psi_\nu=P\).
For their partition average \(\Psi\), the derivative
\(L=\partial_{\bar z}\Psi\) in the disk coordinate satisfies
\(AL=0\) because \(P\) is holomorphic, and is bounded by a
constant times the gradient sum of [021, (8)]. The exterior
correction [021, (9)] applies without any change to \(L\).
It uses a measurable commuting pointwise inverse \(D\) obtained
from disk division in \(w\), solves
\(\partial_{\bar z}V=D\wedge L\) with uniform norm by the
disk lemma, and gives \(A(\Psi-\iota_A V)=P\).
Compress this analytic column on the left by \(I_m\otimes P\)
and the right by \(P\). Commutation with the entries of the row
and (BC3) give (BC5) with the required bounds in the original
coordinate.

## Assembly and application

Now \(\sum_C Y_C\) on \(\Omega\) solves the full equation with a
uniform bound by (BC4)–(BC5). Use a disk partition for
\(p_0\circ q\) with oscillation \(<s/2\), taking \(c\) to be an
image point of each support. The construction on the components
of its enlarged neighborhood gives local full solutions. The
same exterior correction, now with \(P=I\), proves (BC2).

Consequently in (IG1)–(IG2) one may impose (BC1) in place of
(IG1), on either finite Blaschke product in that result. On the
\(q_i\) side this uses (IG6) with the variables exchanged. The
number of factors in (IG2) and the aperture remain fixed. The
argument does not replace a general conditional measure by one
of the permitted mixtures.

## Separation from the global hypothesis

Here is a sequence for which \(p_0(t)=t,\ s=1/100\) work and
there is at most one distinct critical value per component in
(BC1), while the global (IG1) cannot hold with any uniform
positive oscillation. For \(j=14,\ldots,J\) take \(h_j=2^{-j}\),
and prescribe the targets
\[
         (1-h_j)\exp(i k h_j),\qquad 0\le k h_j\le 1/100,
         \quad k\text{ a nonnegative integer}.                   \tag{BC6}
\]
Fix this finite list for now and write it as
\((1-h_l)e^{i\theta_l}\), \(1\le l\le n\), reindexing the
depths. Let \(\alpha_l>0\) be such that, with
\(x_l=\sqrt{\alpha_l^2+2\alpha_l}\),
\[
              e^{-x_l}\frac{x_l-\alpha_l}{x_l+\alpha_l}=1-h_l.
\]
The expression decreases continuously from one to zero since
\(x_l\) and \(\alpha_l/x_l\) increase. In particular
\(\alpha_l\le\frac12(-\log(1-h_l))^2<10^{-7}\).
For integers \(M\to\infty\) choose \(\xi_l\in\mathbb T\) with
\(\xi_l^M=e^{i\theta_l}\) tending to distinct fixed points on the
circle, and set
\[
 r_l=e^{-\alpha_l/M},\qquad
 B_M(w)= w^M\prod_{l=1}^n
               \frac{r_l-\bar\xi_l w}{1-r_l\bar\xi_l w}.
                                                                    \tag{BC7}
\]
In the chart \(w=\xi_l e^{-x/M}\) on the right half-plane,
\(B_M(w)\) converges uniformly on compacta to
\[
             e^{i\theta_l} e^{-x}(x-\alpha_l)/(x+\alpha_l).
\]
The derivative converges as well, and the limit derivative has a
simple zero at \(x_l\), by direct differentiation. Thus there is
a critical point in this chart with \(x\to x_l\), of value tending
to the prescribed target. These \(n\) simple critical points and
zero of multiplicity \(M-1\) exhaust the critical points in the
disk. Indeed \(wB_M'(w)/B_M(w)>0\) on the circle, so the argument
principle gives \(M+n-1\). Choose one sufficiently large \(M\)
for each \(J\) so the values are within pseudohyperbolic distance
\(1/20\) of the targets and the following separation holds.

All the new critical values are within \(1/40\) of 1. Each new
critical point is in the angular sector containing \(\xi_l\)
between the consecutive rays \(M\arg w=(2k+1)\pi\). These sectors
are distinct for large \(M\). On every separating ray the image
is within \(1/20\) of the segment \([-1,0]\). To see this, the
angular distances from \(\xi_l\) are at least \(3/M\).
For \(0\le u\le1\) and angles of absolute value at least \(3/M\)
in \([-\pi,\pi]\), \(|1-u e^{i\phi}|\ge 1/M\) for large \(M\)
by minimizing over \(u\). Thus a factor in (BC7) differs from
one by at most \(2M(1-r_l)\le2\alpha_l\). At most one center
can be within a fixed small angular distance of the ray, chosen
in terms of the minimum separation of the fixed limiting points
(for one point omit this restriction). For all others the sum
of the differences tends uniformly to zero with \(M\) for this
fixed list. Telescoping gives the assertion. Therefore any
parameter disk of radius \(2s\) meeting a new critical value
misses the images of all separating rays, including zero. A
component in (BC1) can contain at most one new critical point,
and no point over zero in this case. All remaining parameter
disks can contain at most the critical value zero.

Finally, for a Schur function \(p\),
\[
              \int_{\mathbb D}(1-|t|^2)|p'(t)|^2\,dA(t)\le C
                                                                    \tag{BC8}
\]
by its Taylor coefficients. Oscillation at least \(\epsilon\)
on the pseudohyperbolic half-disk about \(a\) forces the part
of this integral on the disk of radius \(3/4\) to be at least
\(c\epsilon^2(1-|a|)\). Center at zero by an automorphism, use
a derivative lower bound on a segment in the half-disk and the
mean inequality on a Euclidean disk of radius \(1/8\), and use
conformal invariance of \(|p'|^2 dA\). The enlarged disks for
the actual new critical values have uniformly bounded overlap.
Indeed they lie in fixed pseudohyperbolic disks of radius
less than \(9/10\) about the targets. Depths in such a disk are
comparable to the center depth and angular distance is \(O(h_j)\).
This gives boundedly many possible levels at a point and
boundedly many targets per level. But the sum of depths of the
actual new critical values is bounded below by \(c(J-13)\).
Thus any global oscillation in (IG1) is \(O((J-13)^{-1/2})\).
The choice of \(M\) after \(J\) affects none of the constants
in (BC1)–(BC2).

This construction separates two sufficient conditions. It gives
no lower bound on the inverse norm itself.
