# R271. The old component of adaptive adjoint energy

27 December 2026, endpoint. Conditional working proofs. Under the hypotheses
of [R225](2026-12-26-energy-comparison-over-all-adaptive-intervals.md)
there is a two-sided comparison after subtracting the gain in the adjoint
projection on a specified earlier part of the physical law. A construction
on the single first axis shows why a reverse estimate for the full gain
needs further hypotheses. The construction changes the guaranteed parent
gap from \(\delta\) to \(\delta/3\) and preserves the filters on the
particular sequence. No strict endpoint estimate follows.

## 1. The comparison

Write \(A=A(\mathbb D^2)\), with Euclidean norms, normalized Haar measures
and \(\delta\le |F|\le1\) on the **closed bidisk**, at fixed length \(m\).
Use \(S_z(m,\delta)\le1\) and the regular dual tests of
[R223 (APH1)–(APH2)](2026-12-26-adaptive-pairs-of-stopped-histories.md).
In particular \((F-E)\mu\perp A^m\) in the bilinear pairing and
\(\|E\|_{2,\mu}=o(1)\). Take the joint histories there, nested in any
finite chain \(\mathcal F_i\), \(0\le i\le n\). Before tilting by the
density of \(\mu\) at the exits, the conditional exit law given each
history is product Poisson from the observed interior centers \(b_i,c_i\).
After tilting, the physical marginal is \(\mu\) and the conditional law is
\[
     \nu_i=P_{b_i}(z)P_{c_i}(w)\mu/\mu(P_{b_i}P_{c_i}).
\]
All expectations below are after tilting. Use also the single-coordinate
version with just \(P_{b_i}\), as in R225. No bound on \(n\) is assumed.

Use [R224 (FSP1)–(FSP6)](2026-12-26-one-fixed-subspace-for-all-pairs-of-centers.md).
In \(H=\overline A^{\,L^2(\mu)}\) put \(K=H\ominus zwH\), or
\(H\ominus zH\) in the one-axis case. Let \(Q_i\) be projection in the
joint second norm onto the space \(\mathcal K_i\) of history-measurable
choices from \(K\), acting entrywise. Use \(\mathcal H_i\) for the
corresponding choices from \(H\). These projections are nested.
At each history they use the current metric \(\nu_i\) and the fixed
complement \(K\) of \(D_iH\), where \(D_i=\beta_{b_i}(z)\beta_{c_i}(w)\)
with the second factor omitted for one axis and
\(\beta_b(z)=(z-b)/(1-\bar b z)\). Put
\[
 X_i=Q_i1,\qquad Z_i=Q_i F^*,\qquad
 B_i^Y=\mathbb E[|Y_i|^2\mid\mathcal F_i],\qquad
 \Delta A_i^Y=\mathbb E[|Y_i-Y_{i-1}|^2\mid\mathcal F_{i-1}],
 \qquad A_0^Y=0.
\]
Write \(\Delta_{ij}A=A_j-A_i\). Take one common choice of the R223
analytic residuals \(q_i\) at the histories, with
\[
 q_i\in D_i A,\quad 1-q_i=FY_i^{\rm slice},\quad
 \sup_i\|\operatorname{dist}(q_i,[0,1])\|_\infty=o(1).
\]
The underlying slice columns can be obtained with slack and Borel
choices on compact subdisks, using local correction as in
[R002 (P2)](2026-12-26-physical-projections.md) and a countable cover. Apply [P01 (16)](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex)
to the residual on each axis, so it stays divisible by the slice factor
and its complement still has a column through \(F\). Multiply the two
residuals for a pair. The accuracies tend to zero slowly enough that
\(\|E\|_2\sup_i\|Y_i^{\rm slice}\|_\infty=o(1)\). Here and below suprema
for the choices include the possible histories. In particular
\[
    q_i=1-X_i+o_2(1),\qquad q_i(1-q_i)=o_2(1)
\]
at any stopping time of the chain, by R223 §2 and R225 §2.
All these optional assertions use the conditional-law hypothesis at
the selected observations, obtained by partitioning over the possible
indices. The error is uniform for a single selected observation.

Fix \(0<h<1\), \(M=\lceil h^{-2}\rceil\). Start the first block at
\(\tau=0\). End each block at the first \(i>\tau\) for which
\[
       p_i=\mathbb E[|X_i-X_\tau|^2\mid\mathcal F_i]\ge h
\]
and use \(n\) if there is no such index. Set \(p_\tau=0\).
Call the endpoint \(\sigma\). Restart at \(\sigma\) until \(n\) or
the cap of \(M\) blocks. These are stopping times because
\(p_i\) is an observable conditional integral on \(\{\tau\le i\}\).
On each block set
\[
      W_i=Q_i[(1-q_\tau)F^*],\qquad
      \Delta A_i^O=\mathbb E[|W_i-W_{i-1}|^2\mid\mathcal F_{i-1}]
                 \quad(\tau<i\le\sigma).                         \tag{OEC1}
\]
Concatenate these increments, starting at zero, and put them equal
to zero after the cap. The two \(W\)'s on each edge use the same
choice of \(q_\tau\), also on the first edge after a restart. Equivalently
use the increments of \((Q_i-Q_\tau)[(1-q_\tau)F^*]\).
The clock \(A^O\) measures the gain on the part already reached at
the start of a block, up to the R223 approximation of \(1-q_\tau\)
by an indicator.

Let \(K_0\ge1\) be a disk corona bound with slack at \(m,\delta\) and
\(c=(2K_0+K_0^2)^{-1}\), or \(c=1/K_0\) on one axis. Then for
\(J=A^Z-A^O\),
\[
 \boxed{\quad
 \limsup_{\rm tests}\mathbb E\max_{0\le i\le j\le n}
  \left\{(c^2\Delta_{ij}A^X-\Delta_{ij}J)_+
                  +(\Delta_{ij}J-\Delta_{ij}A^X)_+\right\}
       \le C\sqrt h .
 \quad}                                                        \tag{OEC2}
\]
The constant is absolute. The test limit is uniform over the stated
chains. Take it first for fixed \(h\), then send \(h\) to zero.

## 2. Proof, including a terminal jump in a block

Throughout this section \(o_h(1)\) tends to zero at fixed \(h\).
Use the two bounded processes
\[
  U_i=Q_i q_\tau,\quad \widehat p_i=B_i^U,\qquad
  G_i=B_i^Z-B_i^W,\qquad \tau\le i\le\sigma .
\]
In the paired case an earlier vector need not have a uniformly bounded
norm in a later metric. This is why we use \(\widehat p\) and the
difference of the two current conditional squares here. In particular
we need no uniform upper bound on \(p_i\) at the terminal jump.

At any stop \(i\) in the block,
\[
 U_i=X_i-X_\tau+o_2(1),\qquad
 Q_i(q_\tau F^*)=Q_i[F^*(X_i-X_\tau)]+o_2(1).
\]
For the first identity project \(q_\tau=1-X_\tau+o_2(1)\).
For the second, \(Q_i\) commutes with \(q_\tau\) and \(q_i\) up
to operator norm \(o(1)\) by R225 §2. Indeed both multipliers preserve
the analytic space and its \(D_i\)-multiple, and have uniformly small
imaginary part. Also \(q_i Z_i=o_2(1)\) since \(Q_i q_i Z_i=0\).
Now use \(X_i-X_\tau=q_\tau-q_i+o_2(1)\). Furthermore the two
vectors \(Q_i(q_\tau F^*)\) and \(W_i\) have conditional inner product
of first norm \(o(1)\). After commuting the factors it suffices to
bound \(\|q_\tau(1-\bar q_\tau)Z_i\|_2\), which is \(o(1)\) by
commuting again onto the bounded input \(F^*\) and using almost reality
and \(q_\tau(1-q_\tau)=o_2(1)\). Since the vectors sum to \(Z_i\),
\[
 \mathbb E|\widehat p_i-p_i|=o(1),\qquad
 \mathbb E\{(G_i-\widehat p_i)_++(c^2\widehat p_i-G_i)_+\}=o(1).
                                                               \tag{OEC3}
\]
For the latter use the conditional bounds \(c,1\) on
\(u\mapsto Q_i(F^*u)\) for \(u\in\mathcal K_i\), applied to \(U_i\).
The lower bound is in the current metric. As in R225, the two frozen
disk columns \(Y_b(w),Y_c(z)\) give \(Y_b+(1-FY_b)Y_c\) of norm
at most \(2K_0+K_0^2\) inverting \(F\) modulo \(D_i A\).
Compression of the analytic multipliers respects this product, so
the compressed row times its adjoint is at least \(c^2 I\).
The same proof uses \(Y_b\) alone on one axis.

The two positive violations in (OEC3) and \((\widehat p_i-p_i)_+\)
are bounded because the three projected inputs defining
\(\widehat p,B^Z,B^W\) are bounded. Their maxima on the block tend
to zero in second norm. Indeed stop at a first crossing of a fixed
positive threshold or the endpoint and use (OEC3), then use boundedness.
This applies also to the maximum over the at most \(M\) blocks at
fixed \(h\). We have \(\widehat p_\tau=0\) and \(G_\tau=o_2(1)\).

On each block \(\widehat p,B^Z,B^W\) are bounded nonnegative
submartingales with predictable parts given by the conditional squared
increments of their vectors. The projected input is fixed from \(\tau\)
onwards. On \(\{\tau<i\le\sigma\}\) projection orthogonality to the
earlier space can be tested against earlier bounded history multipliers.
This proves the conditional square identity. The edge event is
\(\mathcal F_{i-1}\)-measurable. For estimates on one block one may
extend the scalar processes by zero before \(\tau\) and hold them
constant after \(\sigma\). The nonnegative jump at entry preserves the
submartingale property and is omitted from the block increments.

Concatenate the drifts of \(\widehat p\) on the covered edges into
\(A^U\). There
\[
  \mathbb E\sum_{\rm covered}|\Delta A_i^U-\Delta A_i^X|=o_h(1).
                                                               \tag{OEC4}
\]
In fact on a block, \(\Delta U_i-\Delta X_i\) is
\((Q_i-Q_{i-1})(q_\tau-1+X_\tau)\) on each included edge.
The joint vector in parentheses has norm \(o(1)\). The projections
\(Q_i-Q_{i-1}\) are mutually orthogonal, so summing the squared errors
on this block costs \(o(1)\), even after restriction to the edge events.
This identity on an edge follows by localization since the multiplier
\(q_\tau\) and vector \(X_\tau\) have become available by \(i-1\).
Cauchy–Schwarz and \(\mathbb E A_n^X\le1\) give (OEC4).
Likewise \(\sum_{\rm blocks}\mathbb E p_\sigma\le1\) by stopped
projection orthogonality for \(X\). Consequently
\[
 \sum_{\rm blocks}\mathbb E\widehat p_\sigma\le1+o_h(1),\qquad
 \mathbb E A_n^O
   =\sum_{\rm blocks}\mathbb E(B_\sigma^W-B_\tau^W)
   \le\mathbb E A_n^Z+o_h(1)\le1+o_h(1).
\]
For the second inequality use \(G_\sigma\ge-o(1)\) in first mean
and \(G_\tau=o_2(1)\) on each block.

Consider either \(V=G-\widehat p\) or \(V=c^2\widehat p-G\).
It starts at \(o_2(1)\), is at most \(o_2(1)\) maximally, and is at
least \(-\widehat p-o_2(1)\) maximally by (OEC3). Thus it is bounded
below by \(-h-o_2(1)\) before the endpoint, even if the last step
overshoots \(h\). Raise **only the terminal value** to
\(\widetilde V_\sigma=\max(V_\sigma,-h)\). Elsewhere on the block
let \(\widetilde V=V\). This adds a nonnegative predictable drift,
since the added process is a single nonnegative jump at \(\sigma\).
For empty blocks use no increments. We obtain
\[
 \left\|\max_{\rm blocks,\ i}(|\widetilde V_i|-h)_+\right\|_2=o_h(1),
 \qquad
 \sum_{\rm blocks}\mathbb E|\widetilde V_\sigma|^2
       \le h\sum_{\rm blocks}\mathbb E\widehat p_\sigma+o_h(1).
\]
The last estimate uses the negative part bounded by both \(h\)
and \(\widehat p_\sigma+o_2(1)\). The positive part has vanishing
maximal second norm.

Write \(T\) for the concatenated predictable drift of \(\widetilde V\)
on covered edges. Its expected total variation \(\mathbb E\operatorname{Var}(T)\) is at most \(C+o_h(1)\)
by the bounds on the three increasing parts above and the terminal
addition of expected size at most \(\mathbb E\widehat p_\sigma+o(1)\)
per block. Its total variation is also bounded in second norm for
fixed \(h\), by the estimate for bounded submartingales in R225 §3 applied
blockwise, including the single-jump addition. Expanding scalar squares
separately on the blocks now yields
\[
 \mathbb E\sum_{\rm covered}|\Delta\widetilde V_i|^2
 \le \sum_{\rm blocks}\mathbb E|\widetilde V_\sigma|^2+
  2\mathbb E\left[\max_{\rm blocks,\ i}|\widetilde V_i|\,
                   {\rm Var}(T)\right]\le Ch+o_h(1).
\]
Center the increments conditionally. They concatenate into martingale
differences with maximal partial sum of first norm \(\le C\sqrt h+o_h(1)\)
by Doob. On any interval the sum of the actual \(\widetilde V\)
increments is at most \(h+o_h(1)\) in maximal first mean. Indeed the
first starting value is at least \(-h-o_2(1)\), all block endpoints
and the last partial endpoint are at most \(o_2(1)\), and each new
starting value is \(o_2(1)\). There are at most \(M\) blocks. Subtract
the martingale and discard the added nonnegative drift. The two
choices of \(V\), followed by (OEC4), prove (OEC2) on covered edges.

If the cap leaves uncovered edges, \(M\) endpoints have \(p_\sigma\ge h\).
The probability is at most \(1/(Mh)\). On this event use
\(A_n^X+A_n^Z\) for the remaining interval loss. The second norms
are bounded absolutely by R225 §3, which costs at most \(C\sqrt h\)
in first mean. This finishes the proof of (OEC2).

A reverse comparison \(\Delta A^Z\le C_1\Delta A^X\) in maximal
positive-part first mean would give the same comparison for \(A^O\)
with constant \(C_1-c^2\), up to the error in (OEC2). Conversely such
a bound for \(A^O\) with constant \(C_2\) gives one for \(A^Z\) with
constant \(1+C_2\). Use the order of limits of (OEC2) throughout.

## 3. Finite Blaschke products between two profile levels

For the obstruction below use the single first coordinate and the
regular form of [P01 (19)–(20)](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex).
Here \(d\mu=dm(\zeta)d\mu_\zeta(w)\) has strictly positive trigonometric
polynomial density, and we assume the stronger conditional bound
\(\operatorname*{ess\,sup}_\zeta\|E\|_{L^2(\mu_\zeta)}=o(1)\).
Only this one direction is needed. Under hypothetical failure take the
tests of (19) from [096 §§2–3 and 17–18, (21)](../../output/pdf/bidisk-corona-2026-12-24/notes/096-conditional-variance-and-the-half-radius-threshold.tex),
then smooth **before** choosing any centers, as in the proof of (20). Convolve \(\mu\) and \((F-E)\mu\) by the same strictly
positive polynomial approximate identity, and define the new error by
subtracting the resulting vector density relative to the new law from
\(F\). The vanishing analytic moments and Haar first marginal persist.
Conditional Jensen preserves the error bound for the transported \(E\),
and uniform continuity of this individual parent permits the conditional
second norm of the change of \(F\) to be made arbitrarily small. For the
latter, average first over the original fiber and translation in the
second coordinate, then in the first coordinate against the kernel with
Haar first marginal. A product kernel suffices. No common degree or
density bounds are needed. The argument below starts with these regular
tests and does not replace them by singular limits.

Use the Wold model \(H^2(K)\) for the first coordinate,
\(1\leftrightarrow X(b)\) in the notation for the analytic function
representing \(1\). Put \(x(b)=\|X(b)\|^2\). In the single-axis metric
\(P_b\,d\mu\), projection of \(1\) onto \(K\) is the physical constant
wandering vector \(V_b\) represented by \(X(b)\). This follows by
Poisson evaluation against constant Wold vectors. In particular
\(X_i=V_{b_i}\) and \(B_i^X=x(b_i)\). The norm of any fixed \(v\in K\)
is unchanged by any of these metrics, by orthogonality to its positive
shifts. By [R083 §1](2026-12-26-rescaling-a-projection-level.md),
\(X\) is polynomial for each regular law, since \(M_z^{*k}1=0\) beyond
the first degree of the density. Thus \(x=1\) everywhere on the circle
by continuity and the Haar first marginal. Also \(x(0)=o(1)\) by (20).

Let \(b_r\) denote the first hit of \(x=r\) on ordinary disk Brownian
motion from zero, and \(\beta_r\) its law, for \(0<r<1\) fixed and tests
late enough that \(x(0)<r\). In this section the subscript \(r\) on
\(\beta\) denotes a probability, distinct from the disk automorphisms
above. The hitting set is compact in the open disk for each test.
The strong Markov property gives the required Poisson exit law at each
hit with the earlier histories included. The first path retains its
ordinary law under the tilt because the first marginal is Haar.

For fixed \(a>0\) and \(0<v<1\) there are finite Blaschke products
\(B\), depending on the test, with
\[
 \boxed{\qquad
 \mathbb E|B(b_r)-e^{-a/2}|^2=o(1)\quad(0<r<v),\qquad
 \mathbb E(1-|B(b_s)|^2)=o(1)\quad(v<s<1).
 \qquad}                                                      \tag{OEC5}
\]
One product works for any prescribed fixed finite sets of the indicated
levels. No claim is made about its degree.

Use the kernels of [R188 (RSS3)–(RSS4)](2026-12-26-the-range-on-every-stopped-slice.md),
writing \(K_{\rm p}\) to avoid confusion with the wandering space,
\[
 K_{\rm p}(u,b)=\frac{1-|u|^2}{|1-\bar u b|^2},\qquad
 H_{\rm p}(u,b)=\frac{1-|u|^2|b|^2}{|1-\bar u b|^2},\qquad
 k_v(b)=\int K_{\rm p}(u,b)\,d\beta_v(u).
\]
By [R180 (OSF3)–(OSF4)](2026-12-26-order-on-conditional-fiber-samples.md),
\(\int H_{\rm p}(u,b)\,d\beta_v(u)=1\). We need
\[
     \mathbb E k_v(b_r)=o(1)\quad(r<v),\qquad k_v(0)=o(1).
                                                               \tag{OEC6}
\]
For the second assertion take the deterministic earlier center zero.

Here are details of the separated-level argument for (OEC6).
Use the indicator \(e_b\) from [the physical transport estimate (TM1)](2026-12-26-transport-of-the-physical-measures.md),
so
\[
 \|e_b-V_b\|_{2,P_b\mu}\le\varepsilon,\qquad
 \int(1-e_b)|y|^2 P_b\,d\mu\le\varepsilon^2\|y\|^2\quad(y\in K),
 \qquad\varepsilon=o(1).
\]
For an earlier hit \(b\) and later hit \(u\) draw two independent histories
**given the same exit** \(\zeta\), with the physical second coordinate
drawn from \(\mu_\zeta\). Their center law relative to the product of
the two marginal laws has density \(H_{\rm p}(u,b)=\int P_uP_b\,dm\).
Use the same convention if \(b=0\). Write \(s_z=1-|z|\) temporarily.
For \(\alpha>0\) on \(D=\{s_u\ge\alpha s_b\}\) and
\(|\zeta-b|\le R s_b\), one has
\(P_u(\zeta)\le(1+R/\alpha)^2H_{\rm p}(u,b)\).
Hence \(\mathbb E\mathbf1_D(1-e_b)|V_u|^2\) is at most
\((1+R/\alpha)^2\varepsilon^2+O(1/R)\). For the main term apply
(TM1) at \(b\) with \(y=V_u\) and integrate the density \(H_{\rm p}\).
For the exceptional angles the squared conditional norm of \(V_u\)
over \(w\) equals \(v\) almost everywhere by wandering orthogonality.
The exceptional probability is \(O(1/R)\) by the Poisson tail given
\(b\). All conditional pairings here can be taken in the common finite
span of the coefficients of \(X\) for the individual test. Replacing
each indicator by the corresponding \(|V|^2\) costs \(O(\varepsilon)\)
in first mean by the respective one-center marginals. Since
\((1-e_b)e_u\ge e_u-e_b\), this bounds
\((v-x(b))\Pr(D)\) by the displayed errors plus \(O(\varepsilon)\)
with \(x(b)\) deterministic. The gap is bounded below. Take the test
limit and then \(R\to\infty\) to get \(\Pr(D)=o(1)\) at fixed \(\alpha\).
On the complement \(K_{\rm p}(u,b)/H_{\rm p}(u,b)\le2\alpha\), and
this ratio never exceeds one. Sending \(\alpha\downarrow0\) proves
(OEC6) in the independent product integral. This is the use of (RSS4).

To prove (OEC5), take random zeros with finite intensity
\[
                       d\lambda(u)=a\,d\beta_v(u)/(1-|u|^2).
\]
More explicitly, take a Poisson number of mean \(\lambda(\mathbb D)\),
then independent samples with law \(\lambda/\lambda(\mathbb D)\),
independently of the Brownian path. Normalize each Blaschke factor
positive at zero. The hitting set misses zero. Use the constant one
for the empty product. With \(\mathbb E_0\) denoting the average over
the zeros, the Poisson series gives
\[
 \begin{split}
  \mathbb E_0|B(b)|^2
   &=\exp\left(-a\int K_{\rm p}(b,u)\,d\beta_v(u)\right)
     =\exp\big(-a[1-|b|^2 k_v(b)]\big),\\
  \mathbb E_0 B(0)&=\exp\left(-a\int(1+|u|)^{-1}d\beta_v(u)\right).
 \end{split}                                                    \tag{OEC7}
\]
Indeed the expected product of factors \(f(u)\) is
\(\exp(\int(f-1)d\lambda)\) for \(|f|\le1\), and
\(K_{\rm p}(b,u)+|b|^2 K_{\rm p}(u,b)=H_{\rm p}(u,b)\).
The second line tends to \(e^{-a/2}\) by \(k_v(0)=o(1)\).
For the earlier hits the first line tends in mean to \(e^{-a}\)
by (OEC6). Optional sampling gives \(\mathbb E B(b_r)=B(0)\) for
every fixed product, proving the complex second-mean assertion after
averaging over the zeros. For a later hit \(b_s\) the average of the
integral in the first exponent is \(\int k_s(u)\,d\beta_v(u)=o(1)\)
by (OEC6) with \(v<s\). This proves the later assertion in average.
Choose a realization with the sum of the finitely many nonnegative
errors at most twice its average, with the zero case immediate.
All selected products are in the disk algebra.

## 4. A conditional obstruction dispersed over many steps

Fix \(0<t<1\). For each large integer \(L\) take the \(L\) successive
intervals of equal length \(L^{-2}\) in \([t,t+1/L]\), inside
\((0,1)\). Among them choose one with expected \(Z\)-clock gain at
most \(1/L\). Indeed the total expected gain is at most one by
projection orthogonality, and subdivision preserves the expected
gain. This choice depends on the law and parent, not the path.
Subdivide that interval into \(L\) equal subintervals with successive
levels \(r_0,\dots,r_L\). Write \(b_j\) now for \(b_{r_j}\) and
observe the nested histories through these hits. The finite chain
may start at \(b_0\), or one may include the initial origin and use
the indicated subinterval. By the conditional square identity
\[
             \Delta A_j^X=L^{-3},\qquad
             \mathbb E\sum_{j=1}^L\Delta A_j^Z\le1/L.           \tag{OEC8}
\]
The first formula follows from \(B_j^X=r_j\), since the drift of
\(B^X\) is \(A^X\).

For each midpoint \(v\) of these subintervals take a product from (OEC5)
with \(a=1/L\), with all endpoints included as the earlier and later
levels. Let \(\Phi\) be the product of the \(L\) selected functions.
All estimates are first made at fixed \(L\). The choice among \(L\)
candidate intervals causes no limit issue since the list is finite.
Put \(\Phi_j=\Phi(b_j)\). Then
\[
 \begin{split}
  |\Phi_j|^2&=e^{-(L-j)/L}+o_{1,L}(1),\\
  \mathbb E[|\Phi_j-\Phi_{j-1}|^2\mid\mathcal F_{j-1}]
    &=d_j+o_{1,L}(1),\qquad
     d_j=(1-e^{-1/L})e^{-(L-j)/L}.                              \tag{OEC9}
 \end{split}
\]
Here \(o_{p,L}(1)\) is in \(L^p\) at fixed \(L\). The product estimate
uses contractivity and the first-mean errors for the individual squared
moduli. The second line follows because \(\Phi_j\) is a bounded
martingale by optional sampling. In particular
\(\sum_j d_j=1-e^{-1}\) and \(\max_j d_j\le1/L\).

Use a constant unitary \(m\times m\) matrix \(U_0\), for example the
identity, and put
\[
 C(z)=(2I+\Phi(z)U_0)/3,\qquad
 \widetilde F=F C,\qquad \widetilde E=E C.
\]
Throughout the closed disk \(C\) is a contraction with smallest
singular value at least \(1/3\), and \(C^{-1}\) is in the matrix disk
algebra with norm at most three by the convergent geometric series.
Thus
\[
        \delta/3\le|\widetilde F|\le1
       \quad\text{throughout the closed bidisk}.                \tag{OEC10}
\]
The length is unchanged. The dual annihilation of
\((\widetilde F-\widetilde E)\mu\) follows by testing
\((F-E)\mu\) against \(C G\). All conditional error norms from the
original law can only decrease. The same scalar slice filters are
available using \(C^{-1}Y^{\rm slice}\), with the budgets multiplied
by at most three. In particular the proof of (OEC2) applies to this
sequence, using \(c/3\) on one axis by multiplying the frozen
right inverse by \(C^{-1}\) or compressing its product.
No assertion \(S_z(m,\delta/3)\le1\) about the whole enlarged class
is needed. The hypotheses on the original sequence alone supply
these filters. The profile and the \(X\)-clock are unchanged.

Let \(\widetilde Z_j=Q_j\widetilde F^*\) and \(C_j=C(b_j)\).
We have, uniformly in \(U_0\),
\[
 \widetilde Z_j=C_j^* Z_j+o_{2,L}(1),\qquad
         B_j^Z\ge c^2 r_j-o(1),\quad B_j^Z\le1 .               \tag{OEC11}
\]
To check the first claim directly, let \(a_0=(F-E)^*\).
For \(y\in\mathcal K_j^m\), the difference
\((C-C_j)y\) belongs to \(D_j\mathcal H_j^m\) since
\(C(z)-C(b_j)\) vanishes at \(z=b_j\). The quotient by the one
Blaschke factor is analytic in the disk algebra and uniformly bounded
by two on the boundary. By (FSP5), \(a_0\) annihilates this difference.
Consequently \(Q_j C^* a_0=C_j^*Q_j a_0\) exactly, using the
commutation of the history matrix with the projection. The replacement
of \(a_0\) by \(F^*\) costs at most \(2\|E\|_{2,\mu}\) in joint second
norm. This step is specific to dependence of \(C\) on the first
coordinate in the single-axis case.

For the second claim at an individual center \(b\), the Wold vector
of the projection of \(F^*\) onto \(K^m\) in the \(P_b\)-metric is
\(\mathbb E_b[A_F^*X]\), by testing against constant vectors using
the fiber pairing in P01. Here \(A_F\) is the Wold multiplier of \(F\).
By (20) this differs by \(o(1)\) uniformly from \(A_F(b)^*X(b)\)
at fixed length. The latter has norm at least \(c\sqrt{x(b)}\) by
compression of the frozen disk inverse as in §2. This verifies the
uniform lower bound at the random centers. The upper bound is
conditional projection contractivity. The pointwise bound here uses the stronger (19).

Subtract consecutive values in (OEC11). The result is
\[
 \Delta\widetilde Z_j
    = C_j^*\Delta Z_j+
       \tfrac13\overline{\Delta\Phi_j}\,U_0^*Z_{j-1}
        +o_{2,L}(1).
\]
The summed expected squared norms of the first terms are at most
\(1/L\). For the second terms the key exact identity is
\[
       \mathbb E[|Z_{j-1}|^2\mid\mathcal F_j]=B_{j-1}^Z .
\]
Indeed \(Z_{j-1}\) is an earlier history choice of wandering vector,
and its conditional norm at every later first center is the unchanged
\(K^m\) norm. This uses the single-axis Haar setting explained in §3.
Thus the predictable conditional square of the second term is
\(B_{j-1}^Z(d_j+o_{1,L}(1))/9\) by (OEC9), and the summed expected
squares are bounded absolutely. Conditional expectation contracts
the first norm. Expanding the squares and applying Cauchy–Schwarz
on the sum gives
\[
 \boxed{\quad
 \mathbb E\sum_{j=1}^L\left|
       \Delta A_j^{\widetilde Z}
       -\tfrac19 B_{j-1}^Z d_j\right|
             \le C_{\rm abs} L^{-1/2}+o_L(1).
 \quad}                                                       \tag{OEC12}
\]
In particular
\[
 \lim_{L\to\infty}\limsup_{\rm tests}
 \mathbb E\left[
 \left(\frac{c^2t(1-e^{-1})}{9}-
        \sum_{j=1}^L\Delta A_j^{\widetilde Z}\right)_+
                 +\max_{1\le j\le L}\Delta A_j^{\widetilde Z}
            \right]=0 .                                      \tag{OEC13}
\]
The whole \(X\)-clock interval has length \(L^{-2}\).
The conclusion uses conditional expected squares throughout.
One can take a diagonal sequence after these fixed-\(L\) estimates,
with the error in (OEC12) tending to zero and all the stated dual
and filter errors still vanishing. No interchange of the boundary
limit of an individual parent with a sequence limit is involved.

Thus even inside a shrinking interior profile interval the adjoint
clock can have a definite total gain dispersed over a growing number
of steps. In (OEC2) this forces the old component to carry the gain,
in the sense of the iterated bounds there. For example first take
a diagonal sequence as above, then apply (OEC2) to it at each fixed
\(h\) and send \(h\) to zero. A uniform reverse bound with any finite
constant for all such modulations cannot follow just from the
conditions preserved in (OEC10)–(OEC11), assuming the starting
sequence exists.

## 5. An additional check on changes of direction

For \(m\ge2\) the gain can also survive pointwise removal of the line
spanned by the earlier physical vector. For suitable choices of the
constant \(U_0\),
\[
 \liminf_{L\to\infty}\liminf_{\rm tests}
  \mathbb E\sum_{j=1}^L
  \operatorname{dist}\big(\Delta\widetilde Z_j,
                 \mathbb C\widetilde Z_{j-1}\big)^2
    \ \ge\ \frac{4}{81}(1-1/m)c^2t(1-e^{-1}).                 \tag{OEC14}
\]
Here the distance is in \(\mathbb C^m\) at the physical sample, with
the span of zero equal to \(\{0\}\). The expectation may also be
written as the expectation of the sum of conditional expectations
of these squared distances at the preceding observations.

Indeed write \(v=Z_{j-1}\) pointwise, \(u=U_0^*v\),
\(y=(2v+\bar\Phi_{j-1}u)/3\). The area of the parallelogram, or
the two-vector Gram determinant, gives
\[
     \operatorname{dist}(u,\mathbb C y)
       \ge (2/3)\operatorname{dist}(u,\mathbb C v)
\]
since \(\|y\|\le\|v\|\). Replacing \(y\) by
\(\widetilde Z_{j-1}\) in the distance on the left costs at most
\(6\|y-\widetilde Z_{j-1}\|\). For \(v\ne0\), the projection
of \(u\) onto \(\mathbb C y\) has scalar coefficient of modulus
at most \(\|u\|/\|y\|\le3\). In the reverse comparison the coefficient
is at most six if \(\|y-\widetilde Z_{j-1}\|<\|y\|/2\), and outside
this case the trivial distance bound by \(\|u\|\) suffices.
For \(v=0\) there is no cost. Thus by (OEC11) and the increment
formula, the errors in the summed squares are \(O(L^{-1/2})+o_L(1)\)
by the same second-norm estimate as for (OEC12).

Average over signed permutation matrices \(U_0\) with uniform
permutation and independent uniform signs. For any fixed \(v\),
\(\mathbb E_{U_0}|\langle v,U_0^* v\rangle|^2=\|v\|^4/m\).
Consequently the averaged squared distance of \(u\) to
\(\mathbb C v\) is \((1-1/m)\|v\|^2\). The signed permutations
do not enter \(\Phi\) or \(Z\). Apply (OEC9), the wandering norm
identity and (OEC11) to the terms weighted by \(|\Delta\Phi_j|^2\),
and select a matrix attaining at least the average for the full sum.
This gives (OEC14). The choice is made once per test and \(L\).

## 6. Scope and next question

The construction assumes hypothetical failure with \(S_z(m,\delta)\le1\)
to supply the starting tests. It gives neither an unconditional failing
row nor a contradiction for the original class at the same gap.
The full projection clock can be changed by an invertible one-variable
matrix multiplier of uniformly bounded inverse norm. The calculation
does not provide a reverse comparison for a specially selected
representative of that family, or an upper bound for the coupled
derivative integral of [R002 (P15)](2026-12-26-physical-projections.md).
The first unresolved estimate here is control of (OEC1) for a useful
choice of the sequence. A concrete test is to minimize its total gain
on a prescribed profile interval over invertible first-variable
matrix contractions with a fixed inverse bound, tracking the loss of
the compressed lower constant and requiring one choice for every
subinterval in (OEC2). Even such control would need a further argument
to establish strictness.
