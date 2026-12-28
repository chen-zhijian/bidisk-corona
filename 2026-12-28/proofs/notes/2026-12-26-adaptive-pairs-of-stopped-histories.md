# Adaptive pairs of stopped histories

26 December 2026. Endpoint. Assume \(S_z(m,\delta)\le1\)
and a sequence of regular simultaneous tests (19) on both
axes for this class, with both marginals Haar. Use
[Two stopped coordinates](2026-12-26-two-stopped-coordinates.md)
and the pathwise range conclusion (RSS1) of
[The range](2026-12-26-the-range-on-every-stopped-slice.md).
This note allows either disk to be advanced on the basis of
the **joint** history. A transition region remains when the
rule can nearly predict a label.

## 1. Admissible observations and the law

Under a reference probability take independent planar
Brownian motions from zero stopped at their circle exits
\((\zeta,\omega)\). Work with a pair of observations
\(h\) with a sigma field \(\mathcal F_h\), including both
histories through interior points \(b,c\) on the two paths.
Require that, conditionally on \(\mathcal F_h\) in the
reference experiment, the joint exits have product
Poisson law from \(b,c\). For example one can advance one
disk at a time, deciding from both observed histories
which to run, and stopping it by a rule based on the
new segment and all the previous observations. Any finite
number of such steps works by conditioning and the
strong Markov property. The number may be unbounded along
the sequence. Extra independent randomization is allowed.
For nested observations require inclusion of the sigma
fields. The estimates below only use the stated conditional
exit property and the availability of the histories.

Tilt the full path probability by the torus density of
\(\mu\) at the exits. Denote expectations for this tilted
law by \(\mathbb E\). Its physical marginal is \(\mu\),
and each full path separately has its ordinary law.
The joint law of the histories and exits is
\[
     d\Lambda=d\lambda(h)P_b(\zeta)P_c(\omega)
                                          d\mu(\zeta,\omega),    \tag{APH1}
\]
where \(\lambda\) is the reference law of the observations.
In particular the two Poisson factors integrated against
\(\lambda\) give one for almost every pair of exits under
Haar product, and hence under the regular law \(\mu\).
This is an exact all-scale summation. A uniform bound on
either conditional density is not required. The same
identities hold without regularity if the disintegration
and integration-to-one property hold for the actual law.

Write \(D_z=\beta_b(z), D_w=\beta_c(w), D=D_zD_w\).
The analytic tests below may depend measurably on the
joint observations. Their norms unless indicated otherwise
are **joint** second norms in (APH1). Use Borel choices
with bounded uniform norm for each individual test when
needed, or take limits by density. In all estimates the
little-oh is uniform in the admissible observations.

## 2. A decreasing physical event

There are events \(C_h\) measurable from the observations
and exits with
\[
  \boxed{\begin{split}
   \sup_{\|Y\|_2\le1}|\mathbb E\,\mathbf1_{C_h} FY|&=o(1),\\
   \sup_{\|g\|_2\le1}|\mathbb E\,(1-\mathbf1_{C_h})Dg|&=o(1).
  \end{split}}                                                  \tag{APH2}
\]
For any two nested observations \(h\prec k\),
\[
                       \Pr(C_k\setminus C_h)=o(1).              \tag{APH3}
\]
The second statement is uniform for each such comparison,
without a sum over an increasing number of pairs.

Take the near-real slice columns from (20) and (16),
and denote their scalar products with \(F\) by \(Q_b,R_c\).
They are uniformly within \(o(1)\) of \([0,1]\), equal
to one on their respective slices. Put
\[
          q_h=(1-Q_b)(1-R_c)\in DA,\qquad
          1-q_h=F Y_h .
\]
Their column budgets can be chosen to grow so slowly that
\(\|E\|_{2,\mu}\sup_h\|Y_h\|_\infty=o(1)\), with the analogous
bounds for each single filter. Use the same single filters
at all observations in a given test. At fixed observations
\(P_bP_c q_h\) extends to the algebra by cancellation of
the two poles. In particular
\[
          \mathbb E q_h(1-q_h)=\mathbb E q_h E Y_h=o(1).
\]
Since \(q_h\) stays uniformly near \([0,1]\), this gives
\(q_h=\mathbf1_{C_h}+o_{L^2(\Lambda)}(1)\) for
\(C_h=\{\Re q_h>1/2\}\). For the first pairing in (APH2)
use \(P_bP_c q_h\), for the second use \(P_bP_cD\)
and \(1-q_h=FY_h\), applying (19) at fixed observations
in both cases. Cauchy–Schwarz in (APH1) bounds the errors.
For (APH3) use the **later** cancellation for
\(\mathbb E q_k(1-q_h)=\mathbb E q_k E Y_h=o(1)\);
the earlier column is available at the later observations.
This argument avoids multiplying the indicator approximation
error by the growing column budget.

The squared norm of the projection of 1 onto the closure
of the tests \(Dg\) in the joint analytic space is
\(\Pr(C_h)+o(1)\), by (APH2) and \(q_h\in DA\) fiberwise.
Also \(\Pr(C_h)\) gives the squared error of the displayed
approximation column and a lower bound up to \(o(1)\)
on that of **every** column of fixed joint second norm,
by (APH2) and testing against \(\mathbf1_{C_h}\).
For the latter assertion use
\(\|1-FY\|^2\ge2\Re\langle 1-FY,\mathbf1_{C_h}\rangle
-\|\mathbf1_{C_h}\|^2\).

## 3. Brackets in terms of both physical labels

Use the labels \(U,V\), profiles \(x,y\) and near-real
realizations \(U^0,V^0\) of (RSS1) on the two axes.
For every fixed \(\eta>0\),
\[
 \boxed{\begin{split}
  \Pr\big(C_h\cap\{U<x(b)-\eta\ \text{or } V<y(c)-\eta\}\big)
      &=o(1),\\
  \Pr\big(C_h^c\cap\{U>x(b)+\eta,\ V>y(c)+\eta\}\big)&=o(1).
 \end{split}}                                                   \tag{APH4}
\]
No freedom to choose an arbitrary future-dependent point
from a path is used.

Indeed use a fixed fine grid of interior levels in the first
coordinate of mesh below \(\eta/3\) including the end gaps.
When \(x(b)\ge r\) for a grid level \(r\), the first hit \(d\)
of \(r\) is known from the observed history for all late
tests, since \(x(0)=o(1)\). At this ordinary single-coordinate
hit \(Q_d=\mathbf1_{\{U\le r\}}+o_{L^2}(1)\) under the full
tilted law by (OSF3), (CLL2) and (20). The marginal law of
the full first path and the physical pair is unchanged
by the observation procedure. Inserting the observation
event \(\{x(b)\ge r\}\), the expectation of \(q_h Q_d\)
on that event is \(o(1)\) by pole cancellation for \(q_h\)
and the budget of the column for \(Q_d\). Thus the event
\(C_h,\ x(b)\ge r,\ U\le r\) has probability \(o(1)\).
The fixed grid and interchanged argument prove the first
line of (APH4).

For the second put
\[
      Z=U^0(z,w)-U^0(b,w),\qquad
      W=V^0(z,w)-V^0(z,c).
\]
Both are uniformly bounded and almost real and \(ZW\in DA\).
Consequently \(\mathbb E(1-\mathbf1_{C_h})|ZW|^2=o(1)\)
by the second line of (APH2) applied to \((ZW)^2/D\)
and almost reality. On the event in the second line
of (APH4), both factors have modulus at least \(\eta/2\)
except for probability \(o(1)\), by (RSS1) and the physical
label approximations. The path supremum and the **whole
disk** in the range upper bound in (RSS1) are essential.
An estimate at each separate stopping time in one disk
would not justify this step for the adaptive pair.

## 4. Tests on the regions of strict separation

Take \(A_-=\{U<x(b)-\eta\},\ A_+=\{U>x(b)+\eta\}\)
and \(B_-,B_+\) in the second coordinate. In (APH2) one
may insert any fixed bounded continuous function of
\((U-x(b),V-y(c))\). Use uniform polynomial approximation
on the real square, substituting \(U^0,V^0\) for the labels,
and Cauchy–Schwarz for the bounded approximation errors
in second norm. One may also insert coordinatewise continuous
cutoffs of the four quantities separately. For a continuous
weight \(0\le f\le1\) of this type supported on the region
indicated, one has
\[
 \begin{array}{ll}
 A_+B_+:&\mathbb E f FY=o(1),\\
 A_-B_+:&\mathbb E f D_z g=o(1),\\
 A_+B_-:&\mathbb E f D_w g=o(1),\\
 A_-B_-:&\mathbb E f D_zD_w g=o(1).
 \end{array}                                                     \tag{APH5}
\]
These are uniform on the joint unit balls of analytic tests.
The first and fourth follow from (APH4). On \(A_-B_+\)
one has \(\Re W\ge\eta/2\) except for probability \(o(1)\).
Choose real polynomials \(p\) approximating a continuous
function equal to \(1/t\) there on the bounded positive
range, extended continuously over the full real range.
Apply the second line of (APH2) with the extra analytic
factor \(D_z W p(W)/D\), uniformly bounded for each fixed
polynomial, and with the weight \(f\). Use (APH4),
then take the polynomial error to zero. This proves
the second line, and the third follows by interchanging
variables.

If the probabilities of being within \(\eta\) of either
threshold tend to zero as \(\eta\downarrow0\) after the
sequence limit, (APH5) gives all four indicator tests
of (TSC2) by continuous cutoffs. This holds in particular
when the profiles at the observations belong to fixed
finite sets up to \(o(1)\) in probability, by the uniform
marginal labels. In general uniformity given the first
path alone does not imply uniformity given both histories.
No assertion here omits the transition region for arbitrary
jointly chosen thresholds.
