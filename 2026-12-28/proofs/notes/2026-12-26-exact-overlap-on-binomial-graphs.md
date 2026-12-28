# Exact overlap of the actual tests with binomial graph laws

26 December 2026. Endpoint and approximation. Conditional on
\(S_z(m,\delta)\le1\). Use arbitrary torus probabilities \(\mu\)
and parents with the original length and gap, with
\(\rho=D_F(\mu)\to0\) as in (DL1). No moment, marginal or
density assumptions are imposed on \(\mu\). Take
\[
     v=w^d,\quad t=z^l,\quad u=v/t,\quad g=v-\eta t,\quad
     d,l\ge1,\quad 0\le\eta\le1,\quad I=\overline{gA}.
\]
All parameters can vary. Absorb phases by rotation.
Let \(\mathcal C_I\) be the cone of finite positive torus
measures annihilating \(I\), and \(\mathcal P_I\) its probabilities.
Write \(b_I(\mu)\) for the supremum of \(|\int R\,d\mu|\)
over the uniform unit ball of \(I\). Total variation uses
full mass, and \(\|\lambda\wedge\nu\|\) denotes common mass.

Divide \(\mu\) as follows, using the two power indicators
constructed in Section 1.
* \(H\) is the part high in \(w^d\), of mass \(h\).
* \(C\) is low in \(w^d\) and high in \(z^l\), of mass \(c\).
* \(A_0\) is low in both, of mass \(a=1-h-c\).

These are restrictions to disjoint sets, with no change of
the underlying law. Let \(P_\eta\) denote the probability on
the unit circle of density \(p_\eta(u)=(1-\eta^2)/|1-\eta u|^2\)
relative to normalized Haar \(m\) if \(\eta<1\), and a unit
mass at 1 for \(\eta=1\). Then
\[
 \boxed{\quad
 \begin{aligned}
   b_I(\mu)&=h+\eta c+o(1),\\
   \sup_{\nu\in\mathcal P_I}\|\mu\wedge\nu\|
          &= a+\|c\,m\wedge (1-a)P_\eta\|+o(1),\\
   \inf_{\nu\in\mathcal C_I}\|\mu-\nu\|_{\rm TV}
          &= h+c\,\tfrac4\pi\arctan\eta+o(1).
 \end{aligned}\quad}                                           \tag{BO1}
\]
The distance to probabilities is twice one minus twice their
maximal common mass. When \(c=1\), this distance is
\((4/\pi)\arcsin\eta+o(1)\), whereas the distance to the cone
uses the arctangent. At \(\eta=1\) the defect is \(1-a+o(1)\)
and the probability overlap is \(a+o(1)\). At \(\eta=0\) they
are \(h+o(1)\) and \(1-h+o(1)\).

## 1. Power indicators

Take \(Q_w\in I\) by (RG1) of [Root graphs](2026-12-26-sharp-delayed-division-on-root-graphs.md)
with a power threshold \(r_w=\lceil d/N\rceil\), composing
with the polynomial of (16) as in (RG9). Take \(Q_z\) by
(11) and (16) in \(z\), at \(r_z=\lceil l/N\rceil\).
For fixed \(N\) and accuracy we can require
\[
 \begin{gathered}
    Q_w\in w^{Nd}A\cap I,\qquad Q_z\in z^{Nl}A,\qquad
      w^{r_w}(1-Q_w)=F G_w,\quad z^{r_z}(1-Q_z)=F G_z,\\
    {\rm dist}(Q_w,[0,1])+{\rm dist}(Q_z,[0,1])\le\epsilon .
 \end{gathered}
\]
Use \(L=N^2\) in (RG1). Send \(N\to\infty,\epsilon\downarrow0\)
slowly so \(\rho(\|G_w\|_\infty+\|G_z\|_\infty)\to0\).
Then \(\int Q_j(1-Q_j)d\mu=o(1)\) by the powers and (DL1).
Thus \(Q_j\) is within \(o(1)\) in \(L^1(\mu)\) of the
indicator \(B_j=\mathbf1_{\{\Re Q_j\ge1/2\}}\) by real rounding.
Use \(B_w,\ (1-B_w)B_z,\ (1-B_w)(1-B_z)\) for the three parts.
Any other choices with these bounds give the same indicators
in mass up to \(o(1)\) by testing both cross products
\(Q_j(1-Q'_j), Q'_j(1-Q_j)\).

All three restrictions still have \(D_F=o(1)\) by replacing
the indicators by the bounded analytic factors. On a part
low in \(w^d\) the integral of any unit element of \(w^k A\)
is \(o(1)\) for \(k\ge r_w\), by using the factor \(1-Q_w\)
and the column \(G_w\), including the factor in the other
coordinate. Likewise at \(z^l\). In particular for fixed
integer \(j\ge0\) and arbitrary bounded \(S\in A\),
\[
              \int v u^j S\,dC=o(1).                           \tag{BO2}
\]
Insert \(Q_z\) at \(o(1)\) cost on \(C\), cancel the negative
\(z\)-powers, and use the low-\(w\) assertion. The same proof
gives \(\int u^j\,dC=o(1)\) for \(j\ge1\). Thus the pushforward
of \(C\) by \(u\) has asymptotically the moments of \(c\,m\).

For **every** \(\nu\in\mathcal C_I\) of bounded mass,
\[
 \int |Q_w|\,d\nu=o(1),\qquad
    \int u^j Q_z\,d\nu=\eta^j\int Q_z\,d\nu\quad(j\ge1\ \text{fixed})
                                                                  \tag{BO3}
\]
eventually. The first assertion follows from near-reality and
\(Q_w\in I\); for the second cancel the powers in
\((u^j-\eta^j)Q_z\) to obtain divisibility by \(g\).
Replacing \(Q_z\) by its real clipping \(Q_z^+\in[0,1]\)
costs \(o(1)\) in the moments.

## 2. Defect and approximation by positive measures

For \(R\in I\) of norm at most one use (LCG2) of
[Low coefficients](2026-12-26-the-low-coefficients-of-a-root-graph.md)
with parameter \(t(z)=\eta z^l\). On \(A_0\) its integral is
\(o(1)\), and on \(C\) it is bounded by
\((1+\xi)\eta c+o_\xi(1)\). Indeed for fixed \(\xi\) the
cutoff exponent is eventually at least \(r_w\).
This gives the upper bound in the first line of (BO1).
Also (OL1) of [Overlap](2026-12-26-overlap-with-positive-moment-laws.md)
approximates \(A_0\) to \(o(1)\) in variation by a measure
in \(\mathcal C_I\) of mass \(a\), since product Haar belongs
to the cone.

For the lower bound let \(\tau>0\). Uniformly in \(\eta\)
there exists a polynomial \(p\) of bounded degree depending
only on \(\tau\), with \(p(0)=\eta,\ p(\eta)=0\) and
\(\sup_{\mathbb T}|p|\le1+\tau\). Indeed take
\((\eta-u)\sum_{j=0}^{K-1}(\eta r u)^j\) with fixed \(r<1\)
near one and \(K\) large, using
\(\sup_{\mathbb T}|(\eta-u)/(1-\eta r u)|
=(1+\eta)/(1+\eta r)\). The last formula follows by
differentiating the squared ratio in \(\Re u\).
The algebra function
\[
            Q_w+(1-Q_w)Q_z p(u)
\]
belongs to \(I\) once the negative powers cancel and has
norm at most \(1+\tau+o(1)\) by the near-interval property.
Its integral is \(h+\eta c+o_\tau(1)\) by (BO2).
This proves the defect formula.

Suppose next along a subsequence that \(\eta\to\eta_0<1\).
There is a measure in \(\mathcal C_I\) within \(o(1)\) in
variation of \(p_\eta(u)C\), with mass \(c\). Indeed this last
measure has mass \(c+o(1)\) by the moments. If \(\|R\|\le1\)
in \(I\), write \(R=gS\), \(\|S\|\le(1-\eta)^{-1}\).
The ideal is closed before taking closure here, by the torus
lower bound on \(|g|\). On the torus
\[
                p_\eta(u)R=(1-\eta^2)v S/(1-\eta u).
\]
Apply (BO2) to every fixed truncation and control the tail
uniformly by geometric decay. The defect tends to zero, so
(OL1) and an \(o(1)\) change of mass give the assertion.
In particular for \(c\) bounded below, one may use any fixed
bounded mass \(D\) instead by comparing to
\((D/c)p_\eta(u)C\).

## 3. Optimizing the overlap

Pass to subsequences so that the three masses and \(\eta\)
converge. In this paragraph use the same letters for their
limits. Given comparison measures \(\nu\) of mass tending to
\(M\le2\), pass to a further subsequence on which
\(\int Q_z^+\,d\nu\to D\), with \(0\le D\le M\).
By (BO3) their common mass with \(H\) vanishes. Their common
mass with \(A_0\) is at most \(\min(a,M-D)+o(1)\), since
\(Q_z^+\) is close to zero there in the measure \(A_0\).
Their common part with \(C\), pushed forward by \(u\),
has subsequential weak limits dominated by both \(c\,m\)
and \(D P_\eta\). For the second domination replace this
common part by its product with \(Q_z^+\) at \(o(1)\) cost,
and use (BO3) and density of trigonometric polynomials.
Thus the limiting common mass is bounded by
\[
                \min(a,M-D)+\|c\,m\wedge D P_\eta\| .            \tag{BO4}
\]
For \(M=1\) this is maximized at \(D=1-a\) since the wedge
term is increasing and 1-Lipschitz in \(D\). For the distance
to the cone we need only \(M\le2\), as zero has cost one.
Subtract twice (BO4) from \(1+M\). The lower bound for the
distance is
\[
                       h+\inf_{D\ge0}\|c\,m-DP_\eta\|_{\rm TV}.
\]
These bounds are attained in the limit when \(\eta<1,\ c>0\)
by using the two positive approximations of Section 2,
summing the measure of mass \(a\) and the appropriate mass
on \(C\). Their mutual leakage costs only \(o(1)\) since
the approximated measures are on disjoint parts. Integrals
of the continuous minima or absolute differences converge
by the moments on \(C\). If \(c=0\) or \(\eta=1\), the
wedge term is zero. Use only the approximation to \(A_0\)
and fill missing probability mass by product Haar when
necessary. The wedge expression is continuous at \(\eta=1\)
since \(P_\eta\) tends to a point mass and \(m\) is nonatomic,
by splitting inside and outside a small arc around 1.

For \(0<\eta<1,\ c>0\) the minimizer is
\(D=c(1-\eta^2)/(1+\eta^2)\). Indeed the arc where
\(D p_\eta>c\) has angle from the center to an endpoint
\(\alpha=\pi/2-2\arctan\eta\) and Poisson mass \(1/2\),
by the half-angle substitution. This gives zero derivative
of the convex distance. The minimum is \(c(1-2\alpha/\pi)\).
At \(D=c=1\) the corresponding half-angle is
\(\arccos\eta\), with Poisson mass \(1-\arccos\eta/\pi\).
These evaluations and the endpoints give (BO1).

The scalar distance evaluations were also checked by midpoint
quadrature on \(2^{19}\) points at eight radii from zero to
0.998. The largest absolute error was below \(2\cdot10^{-9}\).
The upper bounds and limiting argument above are analytic.
The profile does not itself exclude a sequence with the
stated singularity hypothesis.

