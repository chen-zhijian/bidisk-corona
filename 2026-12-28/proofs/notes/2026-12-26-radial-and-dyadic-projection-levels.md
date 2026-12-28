# Radial and dyadic projection levels

26 December 2026. Endpoint. Assume (19) and \(S_z\le1\)
as in [Labels and energy](2026-12-26-labels-and-derivative-energy.md).
This note uses only the properties in (LE2) of the one-disk
profile \(x=\|X\|^2\), with \(X\) a Hilbert-valued analytic
polynomial of norm at most one and unit boundary norm. In
particular \(x(0)=o(1)\). All estimates hold in the other
disk with its profile. Dyadic arc lengths use normalized
Haar measure \(m\). Write \(d(a)=1-|a|\) and \(\rho\)
for pseudohyperbolic distance.

## 1. Slow variation and radial order

For each fixed \(0<R<1\), set
\[
    e_R(a)=\sup_{\rho(a,b)\le R}|x(b)-x(a)|.
\]
For one ordinary disk Brownian motion \(B\) from zero
with exit time \(T\),
\[
 \mathbb E\sup_{s<T}e_R(B_s)=o(1),\qquad
 \mathbb E\sup_{0\le s\le t\le T}
                   (x(B_s)-x(B_t))_+=o(1).                    \tag{RDP1}
\]
The second follows directly from (LE2). For the first
the expected terminal bracket of the martingale part
of \(x(B_s)\) is \(o(1)\) by (LE2). At any stop \(a\)
the conditional expected remaining bracket is the Green
integral of \(|\nabla x|^2\) at \(a\), with the Brownian
normalization. On pulling back by a disk automorphism
taking zero to \(a\), this controls the integral of the
squared gradient of the pullback on the Euclidean disk
of radius \((1+R)/2\), with a fixed positive coefficient.
The pullbacks have uniformly bounded first and second
derivatives there by Cauchy estimates on the vector
functions. If \(e_R(a)\ge\eta>0\), then at some point
in the radius \(R\) disk the gradient has size at least
\(\eta\) by the line segment estimate. Its square integral
on the larger disk has a positive lower bound depending
only on \(R,\eta\), by the second derivative bound.
Use the first hitting time of that oscillation threshold.
For each test \(e_R\) is continuous inside with zero
limit at the boundary. This proves the first assertion.

There are also deterministic radial estimates
\[
 \boxed{\quad
  \int\left\{\sup_{0\le r<1} e_R(r\zeta)+
   \sup_{0\le r\le s\le1}(x(r\zeta)-x(s\zeta))_+\right\}
                                      dm(\zeta)=o(1).
        \quad}                                                  \tag{RDP2}
\]
For a radius \(r<1\), the first hit \(a\) of its circle
has law \(a=r\xi,\ dm(\xi)\), and conditionally on the
exit \(\zeta\), its law is \(P_{r\zeta}(\xi)dm(\xi)\).
This assertion can be used at a measurably selected
**rational** radius given the exit, by countable partition.
Except with probability \(O(1/M)\) one has
\(|a-r\zeta|\le M(1-r)\) by integrating the Poisson kernel.
The pseudohyperbolic distance is then bounded by a constant
less than one depending only on \(M\). If the first
supremum in (RDP2) exceeds a fixed threshold, select a
rational witness on that exit. A ball of fixed radius in
the pseudohyperbolic metric about the witness lies in a
possibly larger fixed ball about the path hit. Use (RDP1)
and then \(M\to\infty\). For a radial decrease use a
rational pair of witnesses and the same argument at
both radii, observing that the path hits are ordered.
Continuity and the unit boundary values justify the
countable selections. This proves (RDP2) without
asserting a pathwise nontangential bound on Brownian motion.

## 2. A nested deterministic grid

Use any translated dyadic system, fixed for each test,
of half-open arcs, with root the circle. For an arc
\(I\) use \(z_I=(1-|I|)\xi_I\) with \(\xi_I\) its
angular midpoint. Let \(\mathcal D_t\) be the partition by
the first arcs on each branch with \(x(z_I)\ge t\),
\(0<t<1\). It is finite by the polynomial continuity for
each test, and partitions for increasing \(t\) refine
one another. Write \(I_t(\zeta)\) for its cell. The level
zero uses the root. On an ordinary path let \(a_t\) be the
first hit of \(x=t\), for levels above the starting value,
with \(a_0=0\). Let \(\zeta\) be the exit. Then
\[
 \begin{split}
   x(z_{I_t(\zeta)})&=t+o_{L^1}(1),\\
   \sup_{|r\zeta-z_{I_t(\zeta)}|\le M |I_t(\zeta)|,\
              1-r\ge |I_t(\zeta)|/M}
      |x(r\zeta)-t|&=o_{L^1}(1)\qquad(M\ge4\text{ fixed}).
 \end{split}                                                     \tag{RDP3}
\]
The estimates are uniform for levels in compact subsets
of \((0,1)\). Indeed the cell center, its parent center
and the radial point of depth \(|I_t|\) have bounded
hyperbolic separation. The preceding cell was below
level \(t\). Apply (RDP2), also on the indicated compact
hyperbolic neighborhood. At zero use \(x(0)=o(1)\).

For \(0\le t<s<1\) fixed, take either choice at each level,
independently of the choice at the other level,
\[
     d_t=d(a_t)\quad\text{or}\quad |I_t(\zeta)|,
     \qquad
     d_s=d(a_s)\quad\text{or}\quad |I_s(\zeta)|.
\]
One may even draw the two path histories independently
conditional on the **same** exit. Then
\[
                  d_s/d_t\longrightarrow0
                               \quad\text{in probability}.       \tag{RDP4}
\]
The conclusion is uniform when the two levels are
separated by a fixed positive amount and both are in
a fixed compact subinterval of \((0,1)\).
Indeed \(x((1-d_t)\zeta)=t+o(1)\) in probability in
both cases. For a path hit this follows by the Poisson
exit estimate \(|a_t-\zeta|\le M d_t\) except for
probability \(O(1/M)\), and (RDP1) or (RDP2).
If \(d_s\ge d_t\), use the second term of (RDP2).
If \(d_s/d_t\) lies between a fixed positive number and
one, use the first term of (RDP2). This gives (RDP4).

Two consequences will be useful. For \(s>t\), the arc
\(I_t(\zeta)\) can be read with probability \(1-o(1)\)
from \(a_s\), using the cell of \(a_s/|a_s|\). Indeed
the angular error is \(o(|I_t|)\) in probability, and
the relative boundary strips of width \(\eta\) in
the stopping partition have total Haar measure at most
\(2\eta\). Also for each fixed \(M\ge1\),
\[
 \max_{\substack{J\in\mathcal D_s\\
           {\rm dist}(J,I_t(\zeta))\le M |I_t(\zeta)|}}
              \min(1,|J|/|I_t(\zeta)|)=o_{\Pr}(1),              \tag{RDP5}
\]
where distances are shorter circular arc distances.
To verify this, exclude the root case of \(J\) for
late tests. If such a \(J\) has length at least
\(h |I_t|\) for a fixed \(h>0\), then \(z_J\)
lies within bounded hyperbolic distance, depending
on \(M,h\), of \((1-|J|)\zeta\). Thus the latter has
profile at least \(s-o(1)\) by (RDP2). It cannot be
radially earlier than the depth \(|I_t|\) point by
(RDP2)–(RDP3), and cannot be within a fixed depth
ratio of it either. The suprema in (RDP2) make this
argument simultaneous over the neighboring arcs.

## 3. What remains after resampling at a coarser level

Let \(a=a_t\), draw an exit independently with Poisson
law \(P_a dm\) given that center and all extra data.
The marginal of this new exit is again Haar. The hit
and new exit have their ordinary joint distribution.
For \(s>t\) fixed, conditional on all the extra data,
the hit and the new exit's cell \(I_s\), replace the
new exit by uniform measure on \(I_s\). Then the
**joint** variation distance before and after replacement
is \(o(1)\). Indeed the distance is bounded by
\[
         \mathbb E_a\int|P_a-\mathbb E_{\mathcal D_s}P_a|\,dm
                                =o(1).                           \tag{RDP6}
\]
On arcs of length at most \(\eta d(a)\), the relative
oscillation of \(P_a\) is \(O(\eta)\) by the derivative
of its logarithm. On the other arcs use twice their
original mass, whose expectation tends to zero by (RDP4).
This proof also works on subevents of the extra data with
the **unnormalized** errors and the same majorant.

There is a continuous version. From the new exit draw a
new ordinary history conditional on it, independently
given the exit. Observe through \(b=a_s\). Conditional
on both the coarse data and this history, the exit law
is \(P_a P_b\,dm/M_{a,b}\), where
\(M_{a,b}=(1-|a|^2|b|^2)/|1-\bar a b|^2\). It differs
from \(P_b\,dm\) in variation by at most
\[
     2\sqrt{\frac{|a|^2(1-|b|^2)}{1-|a|^2|b|^2}} .              \tag{RDP7}
\]
To check this take \(z=(b+\xi)/(1+\bar b\xi)\) with
\(\xi\) Haar. The likelihood ratio becomes \(|h(\xi)|^2\)
for an analytic outer factor
\[
 h(\xi)=\sqrt{\frac{1-|a|^2}{1-|a|^2|b|^2}}\,
                    \frac{1+\bar b\xi}{1-\overline{\beta_b(a)}\xi}.
\]
Its second norm is one, by the displayed integral for
\(M_{a,b}\) or the geometric series. Since
\(\int |h|\ge h(0)\), Cauchy–Schwarz on
\((|h|-1)(|h|+1)\) proves (RDP7). Its expectation is
\(o(1)\) by (RDP4). This comparison is with the new
history, and without any conditioning on a fine label
event of small probability. It does not give variation
closeness before making the initial Poisson replacement.
