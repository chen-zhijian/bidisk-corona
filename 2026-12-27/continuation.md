# The bidisk corona problem · Continuation of the research record

## 31 | Overview | What changed after R259

The research paused on 27 December 2026 after R433. The 174 additional drafts contain estimates, equivalences, examples and necessary conditions under hypothetical failure. **The full bidisk corona problem remains unresolved in this record.** The arguments have not undergone independent mathematical review. G01 through G30 retain their December 26 context. The chapters beginning here organize the continuation by question, with the original proofs in volume II.

## Two positive results on moving fibers

The number of Poisson widths in R259 can be arbitrarily large. For a fixed bound \(d\) on the number of components at any one first coordinate, R261 allows every center, weight and width to vary measurably. The first marginal is arbitrary. This includes a single component with a different dyadic width on each of arbitrarily many sets of equal mass. One column works for the given law at a cost independent of the width range.

A different result, R262, allows factor-two spacing of the moment levels for broadened components. It keeps the local point counts and vanishing moments of its underlying laws. The polynomial estimate in R260 pays for a short window of levels at a time. R263 rules out a general covering argument by these majorants. R265 treats additional clustered laws, including the example. G32 gives the hypotheses and methods.

## Tests for the missing estimate

G33 and G42 separate singular counts from the mass on the vectors being tested. R357 gives exponential trace control in finite dimension. A normalized trace may still hide one small singular value. R266 gives a growing-rank criterion which keeps the wandering space in the test. G34 through G40 trace what disk observations can detect on coupled samples and how analytic representatives of adjoints enter the proof.

R347 gives an unconditional equivalence with positive mixed correlation on equal mixtures of interior tori. At each radius both angular marginals are Haar. The number of radii is unbounded. The estimate needed in G41 is uniform in that number. G43 through G46 organize the related rank constraints, graph estimates and tests allowing finitely many moment exceptions. R428 explains why a large delayed Hankel rank alone cannot settle strictness.

## What hypothetical failure would force

Read G47 through G51 with R199. The normalized minimum column in length three would have first projection of squared norm with limsup strictly below \(1/6\) on the original exact laws. The normalized tensor inverse cost would vanish from order \(m\) onwards. The final two notes R432 and R433 give operator perturbation estimates on a growing ball after rescaling. These restrictions still allow the original inverse costs to diverge.

G52 records the precise unresolved implications. All equation labels belong to individual proofs. For example, select R261 and then (MP1), or search for the two together. The guide groups arguments by subject, while the chronological proof map gives the printed location of every draft.

## 32 | Moving fibers and singular tests | Moving Poisson widths and clustered fibers

## What one budget can cover

In P01 (3) the row \(F\) has fixed length \(m\) and satisfies \(\delta\le |F|\le1\) on the closed bidisk. The approximation budget must precede the choice of row, degree and law. The positive estimates in R260–R265 first work in the bidisk algebra, constructing a column of bounded uniform norm with \(\|1-FG\|_{2,\mu}\le e\). A sampling argument then handles certain curve laws. No condition of divisibility by \(z\) is imposed on this error.

Write \(\pi_{u,T}\) for Poisson measure at \((1-1/T)u\), with \(u\) on the circle, \(1\le T<\infty\), and use the point mass at \(T=\infty\). Allow an arbitrary first marginal. Suppose almost every conditional law is a mixture of at most \(d\) such probabilities. Centers, widths and weights may depend measurably on the first coordinate. For a global list of \(q\) finite widths, \(Q=q+1\), \(D=dQ\) and \(0<e<1\), R260 (PC1) gives
\[
 \|G\|_\infty\le C_{m,\delta}Q^8D^8 e^{-4}
                    \log^4(\mathrm e QD/e).
\]
The improvement over R259 comes from applying all corrections to bands of the original residual. Smooth cutoff differences for ordered delays \(n_j=\lfloor cT_j\rfloor\) are divisible by \(w^{n_j}\), including the trivial division at zero. A common delayed column handles each band. At a given width the later errors are small, and earlier band amplitudes vary little around the center. After normalization the pairings are close to a common space of dimension \(D\). Expanding minors of size \(2D\) gains at least \(D\) small factors. The outer majorant and subharmonic selection of R255 then give the polynomial budget.

## Repeated samples remove the list

R261 (MP1) removes \(q\) entirely at fixed \(d\). This covers \(T=2^j\) on any number of sets of equal marginal mass. For a frozen disk column \(U\), put \(f(z,t)=F(z,t)U(t)\). A tridisk algebra column \(V\) makes
\[
 E(z,w,t)=f(z,t)-F(z,w)V(z,w,t)
\]
uniformly bounded and arbitrarily small in \(L^2\) when \(w,t\) are independent draws from the same component. R168 splits the angular difference into blocks with bounds \(C\min(n|w-t|,1/(n|w-t|))\) and the necessary powers of \(w\). The Poisson law of \(w/t\) controls both ends of the sum. R258 controls the intermediate delays.

In (MP6) a normalized analytic functional acts on a product containing one error for every pair of samples. Among \(d+1\) draws two share a label. Their estimate controls that entire product, without a lower bound on the weights. Telescoping and selection among sizes zero through \(d\) complete the proof. R264 (NT1) tests the missing step for unrestricted laws. With \(F=(1,z)/\sqrt2\) and concentrated root measures the delayed local errors can be arbitrarily small while \(|h_k|\ge2^{-k-1}\) at any prescribed fixed \(k\ge2\). The row has an exact bounded inverse.

## Several moment scales

R262 (BD1) takes \(\sigma_i\in\mathcal P_z\) with conditional moments through \(d_i-1\) zero and at most \(b\) points per equal \(d_i\)-cell. For \(d_{i+1}\ge2d_i\), broaden each level by any one Poisson width. One column of cost \(K(b,m,\delta,e)\) handles Haar measure plus their mixture of total weight at most one. Over \(p+1\) neighboring levels (PC1) makes the local cost \(K_p\) polynomial up to logarithms, so \((1+K_p)\sqrt{b2^{-p}}\to0\). R262 (BD4) bounds broad leakage and dilute mass separately. Only after the residual bound \(R_*\) is fixed does the proof choose \(J\) transition intervals. One has mass at most \(1/J\) and costs at most \(R_*/\sqrt J\) to omit. For a curve law \(\lambda\) with Haar first marginal, (BD2) requires \(1\le T_i\le N\) and
\[
 J_N*\lambda_z\le C_1(1+\sum_i a_i J_{T_i}*\sigma_{i,z}),\qquad
 J_T(e^{it})=T/(1+T|t|)^2,\quad |t|\le\pi ,
\]
where \(a_i\) are the mixture weights. Smoothing both column and residual with a cutoff equal to one through degree \(N\) leaves a discrepancy in \(w^{N+1}A\). On \(\gamma_N(t)=(t^N,t^{N+1})\) this begins beyond the conductor \(N(N-1)\). Multiplying it by a disk inverse gives an allowed semigroup correction.

R263 (TC3) defeats these majorants with \(n\) groups of \(n\) points spaced \(n^{-3}\) inside each group, even when all groups rotate with \(z\). With Fejér smoothing at \(n^8\) and \(N^{1/4}\ge2n^8\), the overlap integral of the minimum of the sampled kernel and any such majorant is \(O_{b,C_1}(n^{-1/2})\). R265 (AC1) solves both examples. Its reference roots come from a monic polynomial with bounded holomorphic coefficients in \(z\), roots in the closed disk inside and distinct unimodular roots almost everywhere on the boundary, with at most \(b\) per \(d\)-cell and mass at most \(B/d\) per label under Haar first marginal. Each root may carry an arbitrary mixture of widths. Children within \(C/T\), \(d\le T\le R\), may instead carry individual widths with mass at most \(BT/(dR)\) and at most \(b\) children per \(R\)-cell. Weak tuple inverses and a small analytic target bridge the two levels. The examples use \(d=n,T=n^2,R=n^3\). No uniform bound across arbitrarily many such transitions follows.

## 33 | Moving fibers and singular tests | The mass carried by small singular values

## Replicating the test on the curve

For the P01 envelope \(N^{1/4}\), factor \(p=\rho\circ\gamma_N=|a|^2\) with \(a\) outer. Let \(S\) be the shift truncated below \(c=N(N-1)\). In the R132 model put
\[
 X=a(S)\operatorname{span}\{t^j:j\in\Gamma_N,\ j<c\},\quad
 W=\ker(S^N|_X)^*,\quad R=(F\circ\gamma_N)(S)|_{X^m}.
\]
Write \(A=RR^*\), \(P_h=\mathbf1_{[0,h^2]}(A)\), \(d(h)=\operatorname{rank}P_h\). R266 (SC1) identifies \(B_z\) with the limit as \(h\downarrow0\) of the large-\(N\) upper or lower limit of \(\sup_{F,\rho}s_q(P_h|_W)\), for every \(1\le q=o(N^{1/4})\). Here \(\Gamma_N=\langle N,N+1\rangle\). Singular values are ordered from largest to smallest, and \(N\) tends to infinity first. For the upper bound each unit \(v\in W\) induces an exact moment law by pushing forward \(|v|^2dm\). Conversely, power substitution in both variables copies a fixed torus test onto the \(q\)-by-\(q\) rectangle of low monomials. Rotation averaging separates the copies. The \(w\)-only span lies in \(W\), and (SC2) preserves the original finite budget.

R267 (MS2) instead uses both relaxed moment inequalities of R213 at fixed \(0<r<1\),
\[
 \left|\int zh\,\rho\,dm_2\right|\le r\|h\|_{2,\rho},
 \qquad \left|\int t^N g\,p\,dm\right|\le r\|g\|_{2,p}
\]
for every algebra \(h\) and every \(g\in A_{\Gamma_N}\). The infimum of the \(q^2\)-th **smallest** eigenvalue of \(A^{1/2}\) tends to the infimum of reciprocal uniform inverse costs. A smoothed norming probability of weight \(r^2\) is mixed with an exact slice law. Under hypothetical failure with \(S_z\le1\), (MS6) places squared mass \(r^2\) in a vanishing relative interval at the bottom, simultaneously on the rectangle. The smoothing choices precede sufficiently large \(N\). At \(r=1/2\) the mass is exactly the limiting \(1/4\) that a strict improvement must beat.

## Counting directions

Under \(S_z\le1\), R269 (HCR1) counts directions just above any nonempty low cluster using nearly real commuting cuts, recursive splitting and entropy. R270 (TR1) replaces the entropy loss by a trace calculation along nested projections. For every fixed \(\tau>0\), \(d((1+\tau)h)/d(h)\to\infty\) uniformly where \(d(h)>0\), even for \(R=F(S_1,S_2)\) on any finite commuting contraction pair. Yet (HCR8) allows the extra directions to carry vanishing weight on the tested targets. For \(q=1\) and direct tests with \(\|P_h a\|\to r\) as \(h\downarrow0\), (HCR9)–(HCR11) require analytic masks in \((zw)^D A(\mathbb D^2)\) for \(D\le\exp(h^{-p_0})\) at every fixed \(p_0>0\). The density must have a nonzero Fourier coefficient with both indices at most \(-D\). Writing \(g\) for the projection of \(1\) onto the closure of \(zA\) in \(L^2(\rho\,dm_2)\), the row integral against \(|g|^2\rho\,dm_2\) is \(o(1)\) on the unit \(L^2\) ball of analytic columns for this same measure.

Without assuming \(S_z\le1\), R272 (OT1) uses oblique cuts and a logarithmic trace at a larger fixed threshold ratio. R274 selects a scale at which growth would be slow, sums shift comparisons there, and changes the metric to \(I+A(A+h^2I)^{-1}\). A commutator estimate forces spectral separation and yields all normalized inverse moments. Given lifts
\[
 z^u=FG+z^v b,\quad \|b\|_\infty\le M,\quad
 \|G\|_\infty\le C(1+\log(1+v/(u+1)))^\gamma,\qquad v>u\ge0,
\]
R276 (QT1) obtains stretched exponential decay with exponent \(1/(1+\gamma)\). R279 (SLQ2) improves this by comparing short and long shifts in three metrics and controlling a positive square. With \(n=\dim X\),
\[
 d(h)/n\le C\exp(-c h^{-\rho}),\qquad
 \rho=\min(1,2/(1+2\gamma)).
\]
Some \(0<\gamma<1\) is available unconditionally and \(\rho=1\) follows under \(S_z\le1\).

R273 constructs abstract commuting cuts with hereditary trace estimates and a collapsing minimum. They lack a uniformly gapped scalar realization. In a fixed actual representation R275 (AMP1) shows that finite amplification and adjoint restriction cannot improve the maximum bottom fraction over invariant subspaces of the original adjoints. R277 (OTL1) takes \(P\) equal to one of the coordinates or their product, allowing independent disk automorphisms, with spectral radius below one. It bounds the tails of \(\|A^{-1/2}y\|/\|y\|\) on \(y=P^i x\) and \(\|y\|/\|R^*y\|\) on \(y=P^{*i}x\), with mass \(\|y\|^2[t^i](1-t)^{-\alpha}\). A ratio \(T\) at index zero forces a weighted orbit mass at least \(C^{-1}\exp(c\alpha T^{1/\gamma})\) times its initial mass for fractional exponent \(0<\alpha\le1\). The argument gives no uniform upper bound on that mass ratio.

## Why an energy bound also needs the row

R268 (CE1) realizes the first-axis filters of P01 (20) with commuting scalar data and coupled energy \(3/32\) at \(\delta=1/2\), above the R002 threshold. The row has a constant entry and fails the whole-row smallness in (19). Under R225's adaptive hypotheses, R271 (OEC2) compares conditional squared increments of the constant and adjoint projections on all intervals after subtracting the adjoint gain on the part already reached at each block start. The expected comparison error is \(O(\sqrt h)\) after the test limit at block threshold \(h\). A conditional one-axis construction disperses the discarded gain across many steps while reducing the guaranteed gap to \(\delta/3\).

## 34 | Observations and variation | Adaptive disk observations and analytic division

## Gluing inverses from local data

R281 (LE1)–(LE3) allows a finite-depth tree to query a holomorphic disk parameter \(p\) using a countable locally finite smooth nonnegative partition of unity \((\theta_\lambda)\). The query and partition may depend on earlier labels. Each leaf consists of the points with \(\theta_\lambda(p)>0\) all along its path. The depth, support overlap \(B\) and constant \(K\) are bounded, with a density at each node satisfying
\[
 \sum_\lambda|\nabla\theta_\lambda|\le\sigma,\qquad
 (1-|s|)\sigma(s)\le K,\qquad
 \int_{S(I)}\sigma\,dA\le K|I|
\]
on every Carleson box. Coordinates have order zero. A family qualifies at the next order if for every fixed \(0<a<1\) and every \(t\in\mathbb D\), earlier orders suffice to make
\[
 Q=\phi_t(p)=(p-t)/(1-\bar t p)
\]
satisfy either \(|Q|<a\) throughout each leaf or \(|Q|\ge c(a)>0\) throughout it. At fixed accuracy all tree bounds and positive lower bounds must be uniform in \(p,t\), recursively at the lower orders.

For \(|F|\le1\), a common bound on holomorphic inverse columns on these open leaves gives a bounded global inverse, uniformly at fixed order and tree bounds, independently of row length. In particular, with gap \(\delta\), write \(F=[g,J]\) with one arbitrary scalar \(g\). Diameter at most \(\tau<\delta\) for \(J\) on every leaf suffices. A value of norm at least \((\delta+\tau)/2\) gives a fixed direction with nonvanishing pairing. Otherwise use \(1/g\).

The extension step preserves \(H-h=QL\) with bounded holomorphic \(L\) on a smaller tube around the level. Thus differences of extensions divided by \(Q\) remain bounded on overlaps. Induction removes restrictions using Jones kernel corrections and measurable choices of bounded holomorphic extensions. The room around the level matters. R280 §2 uses \(p=z\psi(w^2)\), \(\psi(u)=(c+u)/(1+cu)\), \(0<c<1\). On \(p=\psi(r^2)\), \(r/w\) has norm at most one. At \(w=\pm2r\) the same \(z\) gives opposite values, forcing extension cost at least \(1/(4r)\) for small \(r\).

## Products, words and countable sums

R280 (TGE1)–(TGE2) gives cost \(C(\delta,\epsilon,d,M)\) when \(J\) is uniformly approximated within \(\epsilon<\delta/2\) by at most \(d\) terms
\[
 L T_s(p_s)\cdots T_1(p_1)v,\qquad
 p_i=\alpha_i(z)\beta_i(w),\quad s\le d.
\]
The disk Schur factors are arbitrary, the Hilbert space contractions are holomorphic on fixed vectors, \(\|v\|\le1\) and \(\|L\|\le M\). Partitioning successive vectors avoids any dimension cost. For closed bidisk algebra parents, dilating the column and correcting its scalar pairing costs at most a factor two.

R282 (CR1) uses tensor powers and the absolute coefficient sum of \(\phi_t\) to normalize scalar contractive words without increasing their length. Bounded rational degree in just the second variable of a bidisk Schur function also gives normalized tests by finite Hankel rank. R286 (NS1)–(NS2) allows each entry of \(J\) to be a fixed-depth countable sum of sums, ending in uniformly bounded functions with arbitrarily small oscillation on such trees at each fixed accuracy. At every internal node require pointwise
\[
 \sum |a_j|\le K,\qquad \sum_{|a_j|<s}|a_j|\le\omega(s)\to0 .
\]
Character localization retains finitely many large children at a time.

## What the partitions miss

R278 (RJ2)–(RJ3) gives rows \((f_N,f_N^2)/\sqrt2\) with minimum modulus tending to one and slice Hankel norms tending uniformly to zero in every fixed \(S_p\), \(p>1\). Yet every unit projection has limiting lower distance at least \(1/\sqrt2\) from fixed complexity words using products of powered coordinate automorphisms. The examples use a small imaginary power of \(1-c_N B_N(z)w\) with \(c_N\uparrow1\) and Blaschke degree growing like \(\log N\). The radial jumps defeat that approximation even though \(1/f_N\) stays bounded.

R284 (RV3) separates orders one and two by \(B_N(zw)\) with zeros of \(B_N\) at \((1-2^{-12l})^2\). Alternating radial samples exceed the integrated variation available to coordinate trees. R285 (CD1) shows that resolving even one unit projection of the R120 lacunary rows to diameter \(1/5\) needs coordinate depth \(\Omega(\log N)\). Binary search achieves \(O(\log N)\) for the whole row at fixed accuracy. R289 (PQ2) shows why the coupled samples used there cannot bound changes for product queries. One \(z\beta(w)\) with inner \(\beta\) makes a two-label partition alternate eventually almost surely along a deterministic subsequence.

Even fixed higher orders have a limitation. R283 (DS1)–(DS10) uses
\[
 f_n=\frac16\sum_{j=1}^n
 \frac{(z^{64^j}-w^{64^j})^2}{64^j(z-w)},\qquad
 F_n=(f_n,f_n^2-b^2)/3,\quad b=10^{-3}/200 .
\]
Pass to a subsequence of trees. For almost every \(\xi\), fix \(r\) sufficiently close to one. Then every sufficiently late tree has a leaf containing the product of pseudohyperbolic disks of radius \(1/2\) about \(r\xi\). The image contains \(|y|\le b\) at suitable radii. Every constant direction then vanishes somewhere on that leaf under pairing with \(F_n\). The varying column \(3(f_n,-1)^t/b^2\) solves the row exactly.

## 35 | Observations and variation | Character values, connected sets and feedback

## A criterion with one free scalar

On a countable disjoint union \(X\) of bidisks let \(U_X\) be the complement of the closure of point evaluations in the maximal ideal space of \(H^\infty(X)\). R287 calls a family uniformly rigid if every assignment of members to the copies has constant character value on each compact connected \(C\subset U_X\). With fixed row length and positive uniform gap, rigidity of all entries except one scalar \(g\) suffices for uniform division. A common zero character would have a component in
\[
 \{\psi:\psi(g)=0,\ |\psi(J)|\le t\},\qquad 0<t<\delta ,
\]
where \(J\) collects the remaining entries. The component misses the threshold. A clopen neighborhood avoiding that threshold contradicts the zero-set lemma of 006 §15. Assembling a sequence on \(X\) gives uniformity. The argument does not presume any such \(C\) exists.

R287 (CL1)–(CL5) tracks characters after adding a countable index. For \(\sum_j|a_j|\le K\) pointwise, nonzero values of the indexed function over \(\chi\) are reciprocals of zeros of
\[
 P_{\chi,a}(t)=\chi\Big(\prod_j(1-ta_j)\Big).
\]
Restriction of characters is open at these lifts. A connected component cut off at a positive modulus threshold projects onto \(C\) if it avoids the threshold itself. Constancy on lifted continua therefore fixes the zeros and multiplicities. The quotient of two products on \(C\) is \(e^{bt}\). The small-value tail in R286 forces \(b=0\), giving constancy of the sum. For \(n\) equal terms \(z/n\) on copy \(n\), ultralimits of evaluations give \(e^{-zt}\). This demonstrates the possible linear loss within the evaluation closure.

## Keeping a branch through successive observations

R290 (RP2)–(RP3) rounds a disk partition to a smooth one supported where the original labels exceed \(1/(4B)\). Exactly one weight equals one outside a closed exceptional set covered by fixed-radius pseudohyperbolic disks with separated centers and Carleson packing. Whitney boxes inherit a label until its weight drops. The gradient estimate controls the number of changes weighted by box size, and later edge lengths form a geometric sum.

R291 (CO1)–(CO5) uses interpolation on the exceptional region and a Jones correction elsewhere. A connected lift on path-indexed copies projects onto \(C\). Each lifted character individually extends to the algebra on the open leaves for R281 trees. Leaf diameter \(\epsilon\) gives diameter at most \(2\epsilon\) on \(C\).

R292 §1 equates rigidity of every moving power \(p^n\), propagation of a zero of \(\phi_t(p)\) across \(C\), and rigidity of every disk substitution \(H(p)\). Integers, targets and disk Schur functions may vary by copy. R294 (VG1)–(VG4) evaluates independent-variable trees on the graph of finitely many such inputs. R295 (AL1)–(AL8) treats actual leaves with labels above \(1/(4B)\). For a single connected lift and every bounded global scalar \(g\), its character value belongs to the closure of its range on the selected leaves. Thus uniformly bounded global columns chosen by path with local residual at most \(\tau<1\) suffice. Several unrestricted scalars yield only rational hull membership. Columns defined solely on these leaves require additional justification.

## Feedback with and without a state bound

For a bounded-length word of Hilbert contractions on R281 parameters, write
\[
 W=\begin{pmatrix}a&b\\c&d\end{pmatrix},
 \qquad U=a+b(I-d)^{-1}c .
\]
R288 (FL1)–(FL15) localizes \(\phi_t(U)\) at a character for fixed state count and pointwise invertible \(I-d\). Two scales and a lattice sum select an approximate state. Three scalar compressions recover the normalized output. R292 (MC4)–(MC11) clears denominators before evaluating bounded identities on connected lifts, obtaining arbitrary disk substitution. Fixed numbers of these operations can be iterated.

R293 (HF1) reduces \(a(x)+b(x)Y(y)(I-d(x)Y(y))^{-1}c(x)\) for disk contractions \(W(x),Y(y)\) with pointwise invertible \(I-d(x)Y(y)\) to at most \(e+2\) states if \(\operatorname{rank}(d(x)-d(0))\le e\). For \(Y=yI\), a different hypothesis \(d^m=R+B\), \(\|R\|\le\rho<1,\ \|B\|_{\rm HS}\le L\), gives normalized slice Hankel trace norm at most \(M^2\) and absolute coefficient sum at most \(1+2M^2\), \(M=(3\sqrt m+L)/(1-\rho)\). Normality alone permits sums of order \(\sqrt N\) on \(N\) coefficients.

R297 (AH2)–(AH3) gives a further test for \(p=(1-T)/(1+T)\), \(\Re T\ge0\). Multiply the conditional probabilities of the Herglotz measure of \(T\) by the Haar density of the absolutely continuous part of its first marginal to obtain \(\sigma_\xi\). On a set of positive Haar measure suppose \(\sum_{n\ge1}n^k\widehat{\sigma_\xi}(n)w^n\) is rational of degree at most \(d\), with integer \(k\ge0\) depending on \(\xi\). Analytic uniqueness for minors and Rolle's theorem give absolute coefficient sum at most \(1+16(1+\pi^{-1})d\) for every \(\phi_t(p(z,\cdot))\). Positive densities between \(1/2\) and \(3/2\) with vanishing mixed moments alone admit unbounded sums by (AH8).

## 36 | Observations and variation | Frequency prefixes and variation along a path

## Selecting part of a sum

Take ordered holomorphic increments \(a_i\) with uniformly bounded prefixes \(A_j=\sum_{i\le j}a_i\), \(A_0=0\), and total \(f=A_n\). Lengths may vary across a countable union of bidisks. For each character with \(\beta=\chi(f)\ne0\), R296 (BT2) seeks a character \(\psi\) on copies indexed by edges, preserving all base values, and \(t\in[0,1]\) with
\[
 \lambda=\psi((A_{i-1}+t a_i)_i),\qquad
 |\lambda|>|\beta|/2,\qquad \lambda\ne\beta .
\]
In a binary subdivision independent of the evaluation point, write \(L,R\) for the changes on the two children of each interval. A uniform pointwise bound on \(\sum_i|a_i|^3+\sum|LR|\) suffices. R299 (OH1) replaces this by
\[
 \sum_i|a_i|^r+
 \sum_{\rm splits}|LR(L+R)|(|L|+|R|)^{r-3}
\]
for any fixed odd integer \(r\ge3\). The factor \(L+R\) comes from the defect of additivity of an odd power. The proof telescopes in quotients by the closed ideal generated by the base character kernel.

R296 gives division for a gapped row when each entry is a uniformly rigid summand plus at most \(d\) such totals. Require a common subdivision estimate on every suffix, allowing different trees. Require also \(\liminf V_k/\sqrt k=0\), where \(V_k\) bounds the sum of absolute changes on at most \(k\) edge-disjoint intervals at one point. Finally on every suffix, with prefixes restarted at zero, impose
\[
 f-A_{i-1}-t a_i=\sum_\ell q_\ell U_{\ell,t}
\]
with bounded count and norms, and \(q_\ell,q_\ell A_{i-1},q_\ell A_i\) uniformly rigid. Frequency windows with earlier degrees through \(i\) at most \(Cn_i\) and later frequencies from \(i\) at least \(n_i\) allow \(q=z^{n_i}\). A nonzero tail fixes the selected prefix on connected sets. Orthogonal changes of row value cost \(16\epsilon^2\) in squared norm per move. Choose \(k\) on the small subsequence so that at \(\epsilon=\delta/(32\sqrt{mdk})\) one has \(V_k<k\epsilon/(2d\sqrt m)\). Then \(mdk\) selections force a violation of the variation bound. R299 (OH8) separately permits one arbitrary entry if each controlled total satisfies the rigid tests and admits only boundedly many disjoint changes exceeding \(\rho\) in supremum norm, with \(2d\sqrt{m-1}\rho<\delta\). This uses just one threshold.

## The cost of absolute values

Write \([A]_p\) for the maximum \(\ell^p\) norm of changes on edge-disjoint intervals. For \(1<p<2\), \([A]_p\le1\) gives \(V_k\le k^{1-1/p}\). Yet R298 (TPV2)–(TPV3) gives optimal worst cost \((\log n)^{1-1/p}\) up to constants for \(\sum|LR|\), even for randomized subdivisions chosen in advance. Dyadic polynomial bands realize the lower bound under one positive polynomial law in \(\mathcal P_z\) for all trees.

R301 (YV3)–(YV4) uses signed Young summation to select in a smaller indexed algebra controlling \(q\)-variation, \(p\le q<p/(p-1)\). Moving powers need not belong to it. Lifting can fail on domains of growing dimension. R303 (AIY2) quantifies another obstruction. On the open unit balls for \([A]_p,[h]_q\), \(h_0=0\), represent \(\sum a_i h_i\) by holomorphic coefficients times arbitrary interval changes of \(h\). The optimal absolute sum grows as \((\log n)^{1-1/q}\) for \(q=p\) and \((\log n/\log\log n)^{1-1/q}\) for \(p<q<p/(p-1)\).

## When a common disk partition exists

R300 (VP3) preserves bounded pointwise \(p\)-variation of uniformly bounded, uniformly gapped disk rows in simultaneous analytic inverses for \(1\le p<\infty\). A common partition and Jones kernel control the exterior products. On the bidisk \(|\partial_z F_j|\le b_1 N\) gives the common target \(z^N\). Different delays require separate control of \(z^{-N_j}T_j\) in (VP6). R304 (BJC5) shows that branchwise gradient bounds can coexist with unbounded simultaneous variation of primitives. In that example contraction removes the obstruction. Given simultaneous inverses with bounded branchwise \(q\)-variation for \(1<p<2,\ 1\le q<p/(p-1)\), (BJC13) recovers \(p\)-variation.

R305 (LJ1)–(LJ6) takes bounded prefixes starting independently of \(z\), with increments in \(z\)-bands \([c2^i,C2^i]\). On each dyadic arc of length \(2^{-j}\), count disjoint changes from index \(j\) of size at least \(s\) in supremum norm over \(w\). A common \(z\)-partition at every accuracy is equivalent to bounded mean counts at every \(s>0\), equivalently bounded counts on a fixed positive fraction of each arc, chosen in size before \(s\). Pointwise absolute summability alone allows different witnessing \(w\)'s at every step. With these local counts, totals are rigid. Adding bounded pointwise \(p\)-variation gives full selection at any modulus \(b|\beta|\), \(0<b<1\), for scalar lists starting at zero, and simultaneous inverses of controlled variation for row lists gapped throughout.

## Ordering conditional draws

R302 (OTR1) is a separate conditional tree estimate under \(S_z\le1\) and the two-axis tests of R191. On a fixed finite bipartite tree draw neighbors independently given their predecessor from the edge law. The positive polynomial edge laws have Haar marginals and satisfy P01 (19) in each direction. Root at an edge and use the two conditional uniform labels of each draw. On the event that the parent edge has latest label at every vertex, the root row integrated against any joint analytic column of unit \(L^2\) norm gives \(o(1)\). Brownian stops at rational label cuts permit successive leaf removal. This estimate requires the order event and gives no uniformity in tree size.

## 37 | Samples and localization | What the order of frequencies can detect

## Two ways of separating the tests

Fix \(m,\delta\) and suppose uniform inverse bounds fail for rows with \(\delta\le |F|\le1\) on the closed bidisk. The frequency separation of R306 and the comparisons of physical orders also assume \(S_z(m,\delta)\le1\). R306 starts with a probability \(\mu\) whose density is a trigonometric polynomial. It assumes \(d=\sup_{\|G\|_\infty\le1}|\int FG\,d\mu|\to0\) over algebra columns. P01 (11), (16) give analytic masks for every \(n\ge1\)
\[
 q_n\in z^{Bn}A,\qquad z^n(1-q_n)=FJ_n,\qquad
 \sup_n\|\operatorname{dist}(q_n,[0,1])\|_\infty+
 d\sup_n\|J_n\|_\infty=o(1)
\]
with \(B\to\infty\) slowly. One can cut both axes into a fixed number \(k\) of bins, each of marginal mass \(1/k+o(1)\), preserving the parent. Positive smoothing gives cells of bidegree at most \((D_i,D'_j)\) allowing analytic tests shifted down by \((L_i,L'_j)\), with \(D_i/L_{i+1}\to0\) and likewise on the other axis. The sum of the cells approximates the original law on bounded analytic tests. Their joint mass table is unspecified.

R310 (FC1) keeps the second norm budget on the corrected cells themselves. Extend the shifted pairing of norm \(e\) by Hahn–Banach, then convolve its measure with products of signed kernels reproducing the required frequencies. The positive majorants add mass at most \(9e+\tau\) for arbitrary \(\tau>0\), at most doubling each degree. The corrected density \(P\) admits a row \(V\) annihilating the shifted tests, with \(\int |F-V/P|^r P\,dm_2\le2^r(9e+\tau)\) for finite \(r\ge1\).

R307 changes the parent by analytic substitutions, beginning with copies localized by peaks and disk automorphisms. Under failure alone it produces a common parent and positive probability cells, each with Haar marginals. The conditional errors in either direction are at most \(\lambda+o(\lambda)\) in (JL2), where \(\lambda\) is the reciprocal original cost. Finite exponents may grow slowly. The new inverse cost divided by the original tends to one. Under the additional endpoint hypothesis, mixing by any table from a probability with uniform marginals on the square realizes that limiting joint law of the R180 labels. R314 (IP1) explains the change of parent. On certain failing parents two cells with Haar first marginals cannot have both vanishing unshifted pairing on the early cell and vanishing shifted pairing on the late cell if the first degree of the former is below the shift of the latter. Even with only the aggregate marginal approaching Haar, an equal mass split satisfying these degree and pairing conditions has its early mark determined up to vanishing error by a semicircle in (IP10). In any coupling preserving first angles up to vanishing error in probability, it disagrees with the original median with probability \(1/2+o(1)\).

## What can go wrong before smoothing

On regular P01 (19) laws R309 sets \(a_n(\zeta)=\max_{0\le r\le1-1/n}\|X(r\zeta)\|^2\) for the Wold polynomial representing one. For the conditionally uniform label \(U\), the mask predicts \(U>a_n(\zeta)\) uniformly in the chosen single index. The special construction in (RLM4) controls the supremum inside the integral away from any fixed transition margin. Arbitrary masks can fail that stronger test. The index in this estimate may thus depend measurably on the sample. A column chosen that way still requires an analytic realization.

For fixed numbers of independent samples, R306 (SFR11) gives vanishing pairings against Laurent tests with nonnegative total powers on each axis when the tested sample wins both comparisons on smoothed cells. It uses an enlarged budget measure, removable by R310 after correction. Integrating out the earlier samples limits the negative powers by their degrees. Before smoothing R308 (MRC2) obtains pairings at least \(\delta^2/(256m)\) in the lower limit. For both sums zero and a low cell close in mass to a fixed product set, R313 (ZSM1) proves vanishing if the centered conditional operator tends to zero in Schatten fourth norm. R308 shows why a larger exponent fails. Moving physical cells can retain a single mixed monomial even with decay at every fixed exponent above two.

R311 gives a separate warning about coordinating lifts. For the constant row \((1,0)\), smooth prescribed lifts with summable changes and normalized derivatives can force compensated variation at least \((n-1)^{1/q}\) for \(1\le q<\infty\) when corrections preserve the specified common power of \(w\). The lower Taylor coefficients survive contraction. The row itself has a constant inverse.

## 38 | Samples and localization | When additional samples change the error

## The latest edge at each vertex

In R312 the variables are shared. Put a circle at each vertex of a fixed simple bipartite graph and multiply the marked R307 densities over its edges, then normalize. An edge wins when its mark at each end strictly exceeds every competitor there. Winners form a matching. Assuming failure, the norm of the pairing against the tensor of \(d\) winners is \((1+o(1))\lambda^d\) for fixed \(1<q<\infty\) on the analytic \(L^q\) unit ball, with \(\lambda\) the reciprocal original cost. In (SG3)–(SG5) one can allow half the two downward shifts on each winner. The other densities consume at most the remaining half. The centered conditional operators are chosen to have norm tending to zero even after multiplication by any fixed power of the maximum density. Integrating out the other edges gives approximately the original edge marginal, even around cycles. Parallel edges would invalidate the argument.

R316 extends the marked calculation to \(a\) tested edges, using concentration on short arcs and frozen disk inverses of cost \(C=C(m,\delta)\). Let \(d_b\) count tested edges having no strictly later competitor in assignment \(b\). Given any scalar table \(|c_b|\le1\), one algebra column \(G\) of cost \((1+o(1))C^a\) satisfies
\[
       \max_b\|\lambda^{-d_b}F_SG-c_b\|_{L^p(\mathbb E_b)}=o(1),
              \qquad 1\le p<\infty,
\]
where \(F_S\) is the tensor over the tested edges and \(\mathbb E_b\) uses the law of that assignment. With unique maxima this determines the exponent by (MG2).

Assume also \(S_z\le1\). R315 compares two edges across a fixed cut by a Brownian integral. On the later edge a vanishing factor cancels the Poisson pole on the earlier edge at their common vertex. Combining finitely many such comparisons gives division where every tested edge loses. For R180 stars, R312 special physical graphs and R310 corrected samples with common rotations, the optimal integrated squared error approaches the probability that a tested edge wins, in the successive limits of (LD7), tests first and then budget tending to infinity. This holds at ambient uniform and whole-law second norm budgets.

## How far a comparison can travel

On general regular physical trees R318 shows why local winners alone can overestimate error. For a center of degree \(d\) with all neighbors of degree \(h\) and no vertices farther than two steps, the sharp universal limiting lower bound for a specified central edge at fixed budget is
\[
                          1/(d h^d).
\]
Attaining examples use independent limiting labels and mixed frequencies. At \(d=h=2\) the error reaches \(1/8\) for budget \(2C\), although the local winning probability tends to \(1/4\). R320 directs transfers of powers along paths, allowing cycles in simple graphs. Following arrows backwards until a loss is found determines survivors. On assignments with distinct first and distinct second marks globally, (CTG1)–(CTG2) give the R316 exponent with only tested survivors counted.

## Growing stars and the cost of removing variables

Under failure alone, special earlier terminal leaves in R317 preserve the central uniform pairing norm \((1+o(1))\lambda\) simultaneously for all finite counts. Analytic continuation of conditional moments into an annulus controls the average. At any \(1\le p<\infty\), repeating one available earlier cell instead permits arbitrarily small squared error at whole-law \(L^p\) budget \(2C\). R324 recovers a conjugate character even at ambient budget \(C\) by adding one earlier child per branch and increasing the count.

For \(R\) the central shift divided by the earlier degree, R325 (BC1) bounds the least counts to reach squared error \(1/2\) at budget \(2C\) by
\[
 c_0 pR\le H_1(p)\le pR^{1+o(1)},\qquad
 c_0\min(pR,R^2)\le H_2(p)\le\min(pR,R^2)R^{o(1)}.
\]
The bounds are uniform for \(2\le p<\infty\). At infinity \(H_1=\infty\) and the second estimate persists. Weighted contour bounds and analytic products supply the two directions.

Averaging need not preserve analyticity. On regular endpoint stars R319 (NPA7) bounds the squared distance of combinations of the averaged cut columns from the analytic closure from below by the quadratic form of the positive definite matrix \((1-s)(1-t)\min(s,t)\) at distinct interior cuts, up to vanishing error for fixed coefficients. Separately (NPA1) gives second norm error \(Ce^{-cM}\) at cost \(CM\) for any one fixed first marginal, uniformly at every second coordinate. This does not allow a different marginal at each coordinate.

## 39 | Samples and localization | Which adjoints admit a common point of evaluation?

## From radial hits to moving disk tests

Assume \(S_z(m,\delta)\le1\). Write \(H=\overline A^{L^2(\mu)}\), \(T_gx=P_H(\bar g\otimes x)\) componentwise, and let \(M_g^*\) denote the usual multiplier adjoint with the matching matrix dimensions. For regular P01 (19) tests under hypothetical failure, one has \(T_F1=o_{L^2}(1)\). In the first shift model let \(X\) represent one. At the conditionally uniform R180 level \(U\), take the first radial hit \(p\) of \(\|X\|^2=U\) towards the exit \(\zeta\), and the Brownian first hit \(b_U\), using zero below the initial level.

R321 (RSP1)–(RSP2) gives
\[
 \|T_{a(z)}1-\overline{a(p)}\|_2^2+\mathbb E|a(b_U)-a(p)|^2=o(1)
\]
uniformly over moving contractive disk rows of arbitrary finite length. The value and its conjugate admit algebra representatives with uniform norms at most \(1+o(1)\) and uniform conjugacy defect tending to zero, in the sense of second mean approximation of both values. R322 works with simultaneous tests and both hits. Projecting the conjugate of \(u(z)^Tv(w)\) yields its conjugated evaluation at \((b_U,c_V)\) up to vanishing second norm, uniformly over disk vectors taking values in the same finite dimensional Hilbert unit ball. A comparison with lower histories on a fixed grid precedes optional sampling, which bounds each vector's mean square change by \(1/k\) on a grid of size \(k\). Arbitrary disk contractions of \(zw\) can already defeat the prescribed tie rule.

R323 supplies a separate estimate for arbitrary moving Blaschke products \(I\) of degree \(n\) in one variable. Geometric layers and nearly positive complex measures give \(1=FG+IH\) with \(\|H\|_\infty\le S_z+\epsilon\) and cost \(C_{\epsilon,\gamma}\log^\gamma(e+n)\) for some \(0<\gamma<1\) unconditionally and every \(\gamma>0\) at the non-strict endpoint. For two finite Blaschke products of arbitrary degrees on opposite axes, (MB2) uses the sum of their degrees and, when \(S_z>1\), permits coefficient \(S_z^2/\sqrt{1+t_0^2}+\epsilon\) with \(t_0>0\) from R237 (DG11). Under \(S_z\le1\), (MB18) shows that the target \(I^k\) permits residual \(I^{k+D}H\) with coefficient at most \(1+\epsilon\) and bounded cost if \(k\ge Dn^{a_0}\) for fixed \(a_0>0\).

## A choice before the observations

Now allow any probability individually comparable to product Haar and any Hilbert array \(x\) with \(\|x\|\le1\), \(\|T_Fx\|\to0\). R326 lifts smooth disk partitions transitioning on packed Whitney boxes with first and second derivatives controlled at the boundary distance scale. The lifted adjoints split the Wold derivative in summed squared norm. R328 constructs one disk point before all observations of a chosen coordinate or \(zw\), including on every translate \(y=M_h^*x\) by an algebra matrix contraction.

R327 treats the original vector. R332 extends the estimate to its translates and obtains one radial pair \(P_*\) giving
\[
       \sup_{h,g}\|T_g y-\overline{g(P_*)}\otimes y\|_2=o(1)
\]
for each fixed word length bound, with \(g=A_l(p_l)\cdots A_1(p_1)v\), contractive disk matrices, a unit ball vector and arbitrary moving nonconstant monomials \(p_i\). Sampling \(k\) words bounds the chance of lowering either depth minimum on one extra draw by \(2/(k+1)\). Finite minimax and analytic approximations give jointly chosen product kernels in (PK1)–(PK3). Independently valid marginal conclusions cannot ensure this. In R331 an admissible choice of grids gives discrepancy tending to one for a polynomial of \(zw\), under every coupling of those two kernels.

## Local bounds for unrestricted symbols

R329 transfers the first restriction to a new Hilbert test before imposing the second. R330 and R333 allow matrices. For boundedly many selected lifts satisfying \(M_{1-B_i}^*x=o(1)\), take the product region where on each axis the product of selected weights exceeds \(1/2\). Suppose \(G=JD+(F\otimes I)L+E\) with uniformly bounded holomorphic factors on this region and globally bounded algebra matrices \(G,J\). Then
\[
          \|M_G^*x\|\le\|D\|_\infty\|M_J^*x\|+
                         \|E\|_\infty\|x\|+o(1).
\]
Stacking the input and its adjoint observation retains the coefficient one. Adaptive trees may branch without bound at fixed depth. The missing estimate is bounded local division on the regions retaining significant mass.

## 40 | Mixed tests | Normal substitutions and analytic representatives of adjoints

## Normality after disk automorphisms

Fix a parent sequence \(F\) with the closed bidisk bounds at \(m,\delta\). For laws individually comparable to product Haar, take the kernel \(K\) of the ultraproduct of \(M_F^*\) on the analytic second norm spaces. The action \(\pi(g)=M_g^*|_K\), with passage to the ultraproduct understood, is conjugate-linear. Its Hilbert adjoint is taken on \(K\). Auxiliary finite sums of growing size must be formed before taking limits.

For a moving disk-valued algebra parameter \(p\) suppose the actions of
\[
              \beta_b(p)=(p-b)/(1-\bar b p)
\]
are normal for every moving interior center \(b\). Under \(S_z\le1\) the coordinates supply examples. R334 first considers inner parameters. Damped analytic peaks on packed boxes either lead to a new singular vector on which some normalized parameter tends to zero, or give the maximal second norm Poisson comparison (DP2) on the remaining invariant space. Changing vectors can lose the very defect being tested.

R337 (NS1) proves normality of every moving disk substitution on the original space, including for noninner parameters by dilation. It synthesizes the complementary space from normalized spectral pieces, approximating synthesis by adjoints of analytic rows. R336 (GME7) illustrates the needed distinction. For normalized vector kernels with full scalar packing constant \(D\), if the maximum row Euclidean norm on off-diagonal pairs at pseudohyperbolic distance at least \(r<1\) is \(\epsilon\le1/4\), the corresponding matrix has norm at most \(C_{D,r}\epsilon^{1/16}\). Pairwise small entries alone do not suffice. R338 extends normality to \(\sum a_i(p)B_i\) for contractive Hilbert columns if every moving frozen sum \(\sum a_i(c)B_i\) acts normally.

## One representative for every law

Work now with all regular laws, subsequences and free ultrafilters. Use
\[
          \mathcal Q=\ell^\infty(A)/\overline{F\ell^\infty(A^m)} .
\]
R339 (UAL1) identifies the corresponding column quotient norm with the supremum over tests of the norm of the row of component adjoints. Separation and smoothing recover laws witnessing the lower bound. Scalar normality in every test is equivalent to a unique class \(p^\sharp\) acting as \(\pi(p)^*\) everywhere, of norm \(\|[p]\|\). For contractions one can choose representatives of both classes with uniform norms at most \(1+\epsilon\) and conjugacy error at most \(\epsilon\).

R335 supplies a dimension-independent factorization for disk columns to arbitrary accuracy by \(V\operatorname{diag}(B_i)b\) with \(\|V\||b|\) absolutely bounded and finite Blaschke products of uniformly separated zeros in the product sense. The analogous full matrix claim fails. For parameters satisfying the normalization hypothesis in every test, R341 handles fixed-length matrix words applied to one numerical vector. The representative of the adjoint exchanges both orientations. Its row action equals the adjoint of the original column action, and conversely. R340 uses square roots of smooth disk partitions satisfying (MPL1) to get algebra weights summing to one within arbitrary absolute-sum distance of probabilities, before choosing the laws. Its quotient comparison allows varying analytic comparison columns per label. The physical comparison (MPL4) uses constant comparison vectors.

## The independent variables in the bound

Assume each \(p_j\) satisfies the normalization hypothesis in every test. Write \(x=(z,w)\), \(B(t)=A_k(t_k)\cdots A_1(t_1)v\) for contractive disk matrices, \(|v|\le1\), and \(q\) for a representative of \(B(p)^\sharp\). For uniformly operator-bounded jointly analytic algebra matrices \(H\), R346 gives
\[
 \|[H(p(x),x)(q(x)\otimes I)]\|
 \le \limsup_n\sup_{t,x}\|H_n(t,x)(\overline{B_n(t)}\otimes I)\|.
\]
The operator norm quotient allows changing dimensions at fixed \(k\). R342 stops according to the conjugated disk column alone. R343 transfers stopped functionals to enlarged algebras one variable at a time. R344 keeps the remaining tensor factors in positive input weights.

For parameters mapping the open bidisk into the open disk, R345 proves exact graph cancellation for local holomorphic extensions. For a smooth cutoff satisfying (GLC1), a uniformly bounded local inverse on \(\{\chi(p)>c\}\) kills the singular projection at levels at least \(d>c\) if its data on each transition fiber extend uniformly to the bidisk as in (GLC12). A scalar kernel corrects the cutoff derivative. Such extensions remain an assumption. The independent supremum above cannot simply be replaced by a graph supremum, and the original parent entries themselves have zero class.

## 41 | Mixed tests | A mixed correlation on finitely many interior circles

## An unconditional equivalence

For fixed \(m,\delta\) retain the closed bidisk bounds and write \(C_F\) for the infimum inverse cost. R347 tests
\[
   \mathcal T(F,\nu)=
   \sup_{H,b,c}\left|\int FH(\overline{b(z)}\otimes\overline{c(w)})\,d\nu\right|,
\]
where the two disk algebra columns are Euclidean contractions of arbitrary finite lengths and the algebra matrix \(H\) is an operator contraction with \(m\) outputs. Use equal mixtures of \(k\) laws of \((r_i\zeta,r_i\omega)\) at increasing interior radii. At each radius the angular density is a strictly positive trigonometric polynomial with both marginals Haar.

By (ICT3), uniform division is equivalent to a positive lower bound independent of \(k,F,\nu\). Taking constant disk columns and scaling an inverse to norm one proves the forward implication. Conversely, from any parent of reciprocal cost \(\lambda\), a composed parent and a law of this form achieve at most \(\lambda+2/\sqrt k+\epsilon\), even in any prescribed outer collar. Separated shifts absorb low frequencies. Disjoint frequency ranges charge the remaining two disk columns to their Haar second norms.

R351 uses one template \(\rho_0(\zeta^{R^i},\omega^{R^i})\) at radii \(r^{1/R^i}\). For the conjugate of a length \(d\) product of contractive matrices applied to a numerical unit vector, the corresponding bound is
\[
                         \lambda+(2d-1)/\sqrt k+\epsilon .
\]
It holds simultaneously for all \(d\) if every output row has Taylor support in an affine strip of prescribed width. R356 allows groups of disk observations of bounded-degree rational parameters and products of boundedly many powered rational inner parameters of bounded degree. With prescribed bounds on length, block count and intermediate spans as in (QWC1), a whole group costs just \(1/\sqrt k\) beyond \(\lambda+\epsilon\). Those bounds precede the law. A free bidisk column would give correlation at least \(\delta^2\) by testing the parent itself.

## What can be recovered on radial bands

Allow any probability on the closed bidisk supported where \(t_i/2\le1-|z|\le2t_i\) for some one of \(k\) prescribed \(0<t_i\le1\). R348 under \(S_z\le1\) uses a balanced tree of delayed masks and conjugated powers of \(z\) to achieve uniform mixed error \((2k)^{-M}\) for any fixed \(M>0\). The pointwise absolute sum of analytic coefficients costs \(C_a(2k)^a\) for arbitrarily small \(a>0\) at fixed \(M\). The disk column still costs up to order \(\sqrt{k\log(2k)}\). R350 obtains an unconditional correlation lower bound \(c k^{-1+\eta}\) for some \(\eta>0\) by discrete Hilbert transforms.

For \(s=S_z\ge1\) put \(a(s)=2\arcsin(1/s)/\pi\). R353 exponentiates a strip transform and integrates a positive harmonic majorant. Its correlation lower bound is \(c_\gamma(2k)^{-\gamma}\) for every \(\gamma>1-a(s)/2\). For \(D>n\ge0\) it also gives
\[
 z^n=FG+z^DH,\quad \|H\|_\infty\le s+\epsilon,\quad
 \|G\|_\infty\le C_{\epsilon,\gamma}(1+\log(1+D/(n+1)))^\gamma
\]
for every \(\gamma>1-a(s)\). This improves the optimal binary coefficient exponent \(\log_2(1+\sqrt{1-s^{-2}})\) of R352 when \(s>1\). Common domination of the separated laws in (BCD8) on integrals of absolute values of analytic functions costs at least \(c_\beta k^\beta\) for every \(\beta<a(s)\) at sufficiently small errors, even after small analytic moment changes.

## Where the powers are sharp

R349 (OM7) forces a positive power beyond \(\sqrt k\) for refactoring certain fixed delayed filters satisfying (OM6), even for a parent of cost one. R354 and R355 consider holomorphic weights normalized to equal one at their respective steps of ones followed by zeros on the polydisk of radius \(S>1\). For \(1\le p<\infty\) the supremum of their \(\ell^p\) norm costs at least \(k^{(1-a(S))/p}\) for product weights, with the same exponent up to \(o(1)\) for the two-value restrictions of (TSR1) with mean degree and logarithmic growth \(o(\log k)\). R355 finds a corresponding inverse moment threshold \(1/(1-a(S))\) for exact nested projections bounded by \(S\) with intertwining and bounded lifts of adjacent differences. Neither restricted sharpness result determines the optimal correlation of an arbitrary parent. Even at \(s=1\) the estimates give no uniform control of the constants as the delayed division exponent tends to zero.

## 42 | Rank and norming laws | What a small singular value forces

## The cost in dimension

Throughout these chapters the parent belongs to the bidisk algebra and satisfies \(\delta\le |F|\le1\) on the closed bidisk. Constants may depend on \(m,\delta\). Write \(s=S_z\). For commuting contractions \(S_1,S_2\) in dimension \(n\), let \(R=F(S_1,S_2)\), \(A=RR^*\), and \(d(h)\) count eigenvalues of \(A\) at most \(h^2\). Individual algebra division gives invertibility of \(A\). The question is how many other singular values must accompany a small one.

The input is a uniform transfer
\[
 z^u=FG+z^v b,\quad
 \|G\|_\infty\le C(1+\log(1+v/(u+1)))^\gamma,\quad
 \|b\|_\infty\le C,\qquad v>u\ge0
\]
for integers \(u,v\). Some \(\gamma<1\) works unconditionally. For \(s\ge1\), R353 gives every \(\gamma>1-(2/\pi)\arcsin(1/s)\). R357 (SPC1) obtains \(d(h)/n\le C\exp(-c/h)\) by taking powers of differences of smoothed positive operators. Every mixed product containing separated short and long pieces has a small factor. A fixed power absorbs the remaining error. R358 uses the ratio-two transfer of P01 (11) under \(s\le1\). A delayed multiplier of norm \(1+\eta\) acting almost identically on a vector has adjoint error of order \(\sqrt{\eta+hK_\eta}\) in the relevant contraction metrics. This gives every fixed exponential rate in \(1/h\).

R359 (LRC2) sharpens both conclusions. For some fixed \(L>2\),
\[
 d(h)\le C e^{-c h^{-1/\gamma}}d(Lh),\qquad
 n^{-1}\operatorname{tr}\exp(c A^{-1/(2\gamma)})\le C .
\]
The long shift length depends on the local rank ratio. Corrections in the finite Hilbert space reduce mixed products to high order, and a spectral projection replaces the fixed power. A commutator bound controls leakage across the narrow interval from \(h\) to \((1+h^\sigma)h\), \(\sigma>1/\gamma\). Telescoping the trace of \(x^2/2-x^3/3\) on compressed increasing projections then forces rank growth by a factor \(1+1/288\) whenever the local ratio is too small. R365 (NRI1) allows \(L=1+\tau\) for every fixed \(\tau>0\) and every \(\gamma>0\) under \(s\le1\). Comparing adjoints in two metrics confines the delayed lift to this smaller spectral interval. Constants deteriorate with \(\tau\).

R363 extends the comparison to a weight \(D=HH^*\). If \(S_i^*DS_i\le D\) for both axes, then \(\|H\|_{\mathcal S_p}\le Cp^\gamma\|R^*H\|_{\mathcal S_p}\), \(1\le p<\infty\). With \(S_iDS_i^*\le D\), one gets \(\|A^{-1/2}H\|_{\mathcal S_p}\le Cp^\gamma\|H\|_{\mathcal S_p}\). On the R132 curves even a single unit vector \(y\) with \(\|R^*y\|\le h\) generates exponentially many singular values above a fixed threshold for the projected multiplication map \(b\mapsto P_X(yb)\) on conjugate semigroup polynomials with weight \(1+|y|^2+h^{-2}\sum_j|F_j(S)^*y|^2\). Dropping the last term permits large counts from just two monomials. The growing orbit still allows a small singular value.

## Tests of the mechanisms

On R351's \(k\) interior radii, R360 (RS3) bounds correlation against a contractive column by inspecting passive disk realizations on each orbit of \(J_i\) rotations. For the constructed parent and law, disk states \(s_q\), and orbit subspaces \(V_q\) of dimensions \(e_q\) on axes \(q=z,w\), the bound for \(|\int FH\overline B\,d\nu|\) with contractive matrix \(H\) and column \(B\) is
\[
 \lambda+\epsilon+\sqrt{2/k}+
 \left(\mathbb E\frac{4(e_z+e_w)+\min_q\operatorname{dist}(s_q,V_q)^2}{J_i}\right)^{1/2}.
\]
Here \(\lambda\) is reciprocal inverse cost of the starting row. The subspaces are fixed on their respective orbits, while the choice of axis can use both sampled states. For a nonconstant starting parent, the construction can force nearly full state rank on both axes through most samples, even with a bounded constant inverse.

R361 (AWK1) realizes aggregate squared radial increments of order \(\min(d^2,k)\) for products of \(d\) disk matrix contractions, even in prescribed alternating order. For length two the limiting supremum is \(\min(2,k)\). Appending and prepending labels to increasing sequences aligns phases, while subtracting sibling means preserves contractivity. The actual correlation can reach \(\delta^2\min(1,d/\sqrt k)/100\) for \(d\ge2\). This concerns selected templates.

R362 and R364 test the ordered interpolation behind power transfers. Evaluate coordinate \(j\) of a holomorphic unit \(\ell^p\) vector at the sign pattern \(+r\) before cut \(j\), \(-r\) thereafter. For the supremal output norm, take its upper growth exponent in the number of leaves, divide by \(r\), then take the upper limit at zero. Retaining random children and recovering constant and linear terms together bounds this slope by \(1.601\) for \(p=1\) and \(\sqrt6/\pi\) for \(p=2\). The latter is sharp for the local recovery rule even with arbitrary Fourier modes. The unrestricted slope may still exceed the product lower bound \(4/(\pi p)\).

## 43 | Rank and norming laws | Nearly real functions and positive pieces of a norming law

## Measuring the analytic directions

Suppose a probability \(\nu\) on the closed bidisk satisfies
\[
 \left|\int FG\,d\nu\right|\le\lambda\int|G|\,d\nu
 \qquad(G\in A(\mathbb D^2)^m).
\]
For exact norming laws, \(1/\lambda\) is the infimal uniform inverse norm. Let \(X\) be the analytic closure in \(L^2(\nu)\), \(J=P_X|_{\overline X}\), with the bar denoting conjugate functions. The bilinear form of \(J\) integrates analytic products. The displayed estimate gives \(\|M_F^*J\|\le\lambda\). Under \(s\le1\), for fixed \(0<b<1,\gamma>0\), R367 (ARN2) obtains
\[
 n_J(bt)\ge C^{-1}\exp(c(t/\lambda)^{1/\gamma})n_J(t),
 \qquad 0<t\le1 ,
\]
where counts include the threshold. The estimate persists after transporting a norming law on an interior product torus by product Poisson probabilities. The real subspace obtained from the symmetric pairing has imaginary energy at most \((1-b)/2\) on every unit vector. Tilting the original law by normalized squared evaluations retains first-norm cost at least \(b/\lambda\).

For arbitrary laws smoothed at widths \(u,v\), R368 bounds \(n_J(b)\) by \(4/(b^2uv)\), sharp in order for fixed \(b\) even on a measurable graph with Haar marginals before smoothing. If \(u,v\le e\) and \(e\) is small, the supremum at \(1-e\) lies between \(ce/(uv\log^4(1/e))\) and \(Ce/(uv\log^3(1/e))\). Intersections of rectangles at three independent ranges of scales give the upper bound.

R369 penalizes extra mass in both Hilbert norms and applies minimax. With fixed accuracy \(\epsilon\), small \(\lambda\) and \(D=\exp(c\lambda^{-1/\gamma})\), it produces a contractive polynomial column \(B\) with \(\Re\int B^{\mathsf T}B\ge1-\epsilon\) and covariance norm at most \(1/D\), where \(\gamma>0\) is fixed and \(s\le1\). R371 damps the column by a fractional power depending on \(B^{\mathsf T}B\). A comparison law sharing fixed positive mass must then have at least \(c'D\) directions at any fixed threshold below one. The result tolerates small errors on analytic products and restriction to an ideal containing a contraction of mean close to one. Under the same hypothesis on \(s\), R372 treats shifted tests on the torus. A bounded list of projections onto \(D_i^2 X\) or their complements, for two-axis Blaschke products with up to \(\exp(\lambda^{-A_0})\) distinct zeros per axis and fixed \(A_0>0\), can be reordered on the Hankel form with small operator error. R372 (BAW9) sums ranks over angular windows satisfying its cell mass and concentration tests without a lower bound on window mass.

## Exact constraints and positive measures

R373 separates a vector target using a complex measure and different penalties on the two inputs. It gives \(p=FG+\sum u_jv_j\) for contractive targets of arbitrary dimension, with both factors subject to linear constraints of codimension at most \(n\) per side, column cost \(O((1+\log(1+n))^\gamma)\) and squared synthesis norms at most \(1/n\) on prescribed laws. R374 extends this to operator-norm matrix targets. Its single product theorem imposes \(N\) arbitrary linear tests on proper subproducts of \(u_1\cdots u_k=1-FG\) at that logarithmic power cost in \(N\), independently of \(k\). A torus action on Blaschke parameters enforces the zeros. The first factors are contractive and the last costs \(s_0+\epsilon\), where \(s_0=\max(1,s)\), for \(\gamma>1-(2/\pi)\arcsin(1/s_0)\). R376 uses two factors to obtain absolute counts below \(1/s_0\) with only one intertwining inequality. For \(\nu\in\mathcal P_z\) and \(a\in\mathbb D\), tilting by \(\Re((1+\bar a q)/(1-\bar a q))\) with contractive \(q\in zA\) raises each approximation number \(x\) of \(J\) at most to \((|a|+x)/(1+|a|x)\).

Under \(s\le1\), R370 and R374 (TPC5) construct bounded polynomial partitions with positive real parts, exact means and approximate balance for \(\exp(D)\) Hilbert-valued tests on up to \(D\) laws with small uniform dual test. For laws satisfying the relative first-norm estimate at the start of this chapter, R380 uses cyclic symmetry and convex minimization to achieve relative constant \((1+\epsilon)\lambda\) for all algebra columns. After rounding \(D\) as in (VCT2), the \(D^2\) positive pieces have equal moments on up to \(D\) prescribed bounded functions. Their barycenter may change by \(\epsilon\) in variation. The common moments are determined during construction.

R388 shows why uniqueness alone cannot exclude these pieces. Exact domination of an analytic representative by its positive density forces equality and places it in the bottom eigenspace. Yet with \(m=3,\delta=9/25,\lambda=1/3\), a unique norming law and simple isolated bottom allow arbitrarily many nearly optimal pieces as the parent varies. No uniform relative spectral gap survives.

## 44 | Graphs and relaxed moments | From powers to moving graphs and finite covers

## One exponent for many delays

Assume \(s=S_z=S_w\ge1\). Fix \(\epsilon>0\) and \(\gamma>1-(2/\pi)\arcsin(1/s)\). For one active axis set \(B_1=s\). For two set \(B_2=1\) when \(s=1\), and \(B_2=s^2/\sqrt{1+t_0^2}<s^2\) otherwise, with \(t_0\) from R237 (DG11). All estimates use algebra coefficients for the closed-bidisk parents. At \(s<1\) uniform inversion suffices.

In R366 (DAG1), \(Q\) is a product on one or both axes \(x\) of powers \(\phi_{b_i}(x)^{D_i}\) of disk automorphisms. A contractive target \(P\) contains the corresponding product with multiplicities \(k_i\ge0\). For sufficiently small fixed \(\alpha>0\),
\[
 P=FG+PQH,\qquad \|H\|\le B_p+\epsilon,\qquad
 \|G\|\le C[1+\log(1+T)]^\gamma,\qquad
 T=\max_x\left(\sum_{i\text{ on }x}
      (D_i/(k_i+1))^\alpha\right)^{1/\alpha}.
\]
Here \(p\) counts axes and \(k_i\ge0,D_i\ge1\) are integers. Normalized fractional powers of \((k_i+1)\phi_{b_i}'\) give analytic weights with absolute sum at most \(\sec(\pi\alpha)\). The common radial factor cancels. Correction on a small sublevel then costs only one application of the power exponent, regardless of relative depths.

For \(b\) arbitrary disk algebra contractions \(t_i\), R375 solves
\[
 1=FG+\prod_i(w-t_i(z))H,\qquad\|1-FG\|\le s+\epsilon
\]
at cost \(C[\log(2b)]^{1+\gamma}\). Angular smoothing makes the weights polynomial in \(v_i=t_i(z)/w\). Delays clear their negative powers. The logarithmic variation comes from summing all changes absolutely. R377 (ESG1) reduces the exponent to \(\gamma\) by cutting according to the decreasing count \(\sum_i(1+x|1-v_i|)^{-\alpha}\) as \(x\) increases. In the ordered recursion each interior exponential weight omits its two adjacent endpoints. Thus the errors require only strict ordered pairs and adjacent differences. Repetitions and boundary contacts retain literal product divisibility. The quotient norm is unrestricted. A terminal product of polynomial factors enforces exact divisibility even if separate approximations at nearby graphs would agree only within a tolerance.

R378 changes the angular speeds according to root orders. R379 combines these changes with R377 and allows unordered sheets. On each axis \(x\) with other coordinate \(y\), take factors \(x^{a_j}-t_j(\tau)\) over all \(\tau\) solving \(B_j(\tau)=y\), with finite Blaschke \(B_j\), integer \(a_j\ge1\) and disk algebra contractions \(t_j\). Let \(g\) multiply all factors with multiplicity and include powers \(x^{\ell_x}\). With \(P=\prod x^{h_x}\), nonnegative integer delays and \(b=\sum\deg B_j\), R379 (UOS1) gives
\[
 P=FG+PQ,\quad Q\in gA,\quad \|Q\|\le B_p+\epsilon,\quad
 \|G\|\le C[1+\log(1+b+\max_x(\ell_x+\max_{j\text{ on }x}a_j)/(1+h_x))]^\gamma .
\]
Individual solutions need not agree where sheets meet. Symmetric sums descend after clearing powers and extend through branch values.

## What the model matrix can supply

For a degree \(d\) finite Blaschke product \(B\), write \(B'=C_BO\) with \(C_B\) inner. Divide an orthonormal basis row of \(H^2\ominus BH^2\) by \(\sqrt O\) to obtain \(E\). R381 uses bounded subharmonic powers of \(L=|E|^2\) to control a Carleson integral. For \(a\) any automorphic postcomposition of \(B\), a target of norm at most \(L^\beta|a|^{n-1}\) lifts modulo \(a^D\) at joint cost \(C(1+\beta^{-1}+\log^+(D/n))\), independently of degree and target dimension. This includes \(C_B a^{n-1}\).

R383 constructs holomorphic right inverses of \(F(y,S_B(q(y)))\) for any holomorphic disk parameter \(q\), where \(S_B\) represents multiplication by the disk coordinate. Refining local partitions once and making one exterior correction costs \(C_\delta\log(2d)\), independently of row length. Only packing of critical values near the parameter image enters the sharper bound. R384 converts a matrix budget \(K\) into scalar division modulo \(B(x)-t(y)\) at cost \(C(K+\log^\gamma(2d))\). Evaluation and summation by parts keep the costs additive.

R385 tests universal linear conversion to commuting columns. For \(B=U^N\), target \(C_U U^{j-1}\), \(1\le j\le N\), and \(a=\inf|q|\), the left-module cost is comparable to \(\min(\sqrt{N/j},1/a)\), exactly \(\sqrt{N/j}\) for inner \(q\). The two-sided cost is \(j/N+(N-j)/(Na)\), omitting the last term at \(j=N\). These lower bounds apply to conversion, leaving open the cost of a specially chosen inverse.

## 45 | Graphs and relaxed moments | The role of critical points in graph division

## Why a critical factor matters

Uniformly lifting \(I\) modulo \(I^M\) for all finite Blaschke products and even \(M=2\) would imply uniform division by R232. R382 separates the obstruction at zero from the behavior elsewhere. Assume \(s\ge1\) and use the fixed \(\epsilon,\gamma\) of the preceding chapter. Let \(d>0\) be the smallest modulus of a constant locally uniform limit of \(B_j\circ\alpha_j\), with \(B_j\) from a family of finite Blaschke products and arbitrary disk automorphisms \(\alpha_j\). Take \(p\) a unimodular multiple of a product of nonnegative powers of coordinate automorphisms, at least one positive. For \(I=p^k B(p)\) and fixed \(M\ge2\),
\[
 I=FG+I^M H,\qquad
 \|G\|+\|H\|\le C\begin{cases}
 |B(0)|^{1-M},&k=0,\ B(0)\ne0,\\
 1,&\text{otherwise}.
 \end{cases}
\]
Here \(M\ge2\) is fixed. At \(k=0\), under hypothetical failure and allowing all \(p=z^n\), a uniform budget requires all nonzero \(|B(0)|\) bounded away from zero. At \(s=1\) under failure the limiting worst last coefficient is \(\max(d^{1-M},a^{1-M})\) for this block, with \(a\) the infimum of the nonzero moduli together with one. For \(k\ge1\) it is \(d^{1-M}\).

R387 replaces \(p\) by any finite Blaschke map \(a(x)\) and puts \(C_a\) on the target. The cost for \(C_a I=FG+I^M H\) is uniform even for small nonzero \(B(0)\). More generally, take a fixed-length tuple of disk algebra contractions with set \(\mathcal C\) of simultaneous constant limits using the same input automorphism. For fixed polydisk algebra \(P,Q\), assume \(Q(c,v)\ne0\) for \(c\in\mathcal C\) and every auxiliary closed-polydisk value \(v\). At \(s=1\),
\[
 C_a a^j P(B(a),t)=FG+a^D Q(B(a),t)H,\qquad
 \|H\|\le\max_{c,v}|P(c,v)/Q(c,v)|+\epsilon
\]
at uniform column cost for \(D\le K(j+1)\), fixed \(K\), and arbitrary auxiliary algebra contractions \(t\). The vector adjoint comparison concentrates the relevant energy at simultaneous limits.

For one or two distinct axes R386 first uses powers \(C_x^M\) with \(M\) at most polynomial in \(L\). R390 (SCF1) gives the stronger form
\[
 \prod_x C_x B_x^{k_x}=FG+\prod_x B_x^{D_x}H,\qquad
 \|G\|\le C(1+\log L)^\gamma,\qquad \|H\|\le B_p^*+\epsilon ,
\]
where \(C_x=C_{B_x}\), \(1\le D_x\le L(1+k_x)\), \(L\ge1\), and \(B_p^*\) denotes the preceding chapter's one- or two-axis bound. Two vector approximations have disjoint exceptional levels. Their product error is small enough for exact correction. The critical factor remains on the left.

## Removing the matrix cost

R391 partitions by small oscillation of normalized evaluation. On the resulting injective charts an independent disk variable survives in the error. For \(0<\beta\le1,\ |f|\le L_B^\beta\), with \(L_B=|E_B|^2\), one obtains
\[
 f=FG+D(x,y,B(x))-D(x,y,t(y)),\qquad
 \|G\|+\|D\|\le C\beta^{-2}.
\]
Here \(D\) is polynomial in its last variable and \(t\) is any disk algebra contraction. Applying this to \(C_B\) eliminates the matrix cost in R389 and R392. For the R379 sheets, replace \(x^{a_j}\) by \(B_j(x^{a_j})\) with independent finite Blaschke covers. Now count \(b=\sum_j\deg B_j\deg A_j\), where \(A_j(\tau)=y\) parametrizes the sheets, and set \(T=\max_x(\ell_x+\max_{j\text{ on }x}a_j)/(1+h_x)\). The same \(O([1+\log(1+b+T)]^\gamma)\) cost survives. One common critical product includes each label only once.

R396 obtains degree-independent target-one division for \(B(x)-T(y)\) if at every common level one entire fiber has \(L\) bounded below uniformly. The residual is bounded by a constant times pseudohyperbolic distance \(\rho(B,T)\). R401 gives the full difference formula when the first map is a bounded product of bounded-length compositions of powers and maps with bounded critical-point packing. It requires that separate input automorphisms and one common output automorphism cannot send both maps locally to zero. Otherwise normal limits of the division estimates would give full inversion.

R406 allows growing products \(B=\prod U_i(V_i^{n_i})\) under this noncollapse condition and uniform positive lower bounds on \(L_{U_i},L_{V_i}\). On \(|B|\ge1/2\), (VPR2) has two requirements. Write \(P_i=U_i(V_i^{n_i})\), and require uniform bounds on
\[
 \sum_{n_i>1}(1-|V_i|^{2n_i}),\qquad
 \sum_{n_i=1\ \mathrm{or}\ |V_i|^{n_i}>1/4}
 \left(\frac{1-|P_i|^2}{1-|B|^2}\right)^\alpha ,
\]
where \(\alpha=\log(2)/(40000(1+\log(1/l)))\) for the common lower bound \(l\) on the evaluations \(L_{U_i},L_{V_i}\). The recursive example (VPR22) stays uniformly nonconstant everywhere but has unbounded critical-point packing. It defeats bounded-cost partitions by regular replacements and packed image windows. The graph estimate itself remains open there.

## 46 | Graphs and relaxed moments | Paying for localization and removing finitely many moment tests

## The cost after the charts are chosen

For a finite Blaschke map \(B\), write \(W=E_B^*E_B/L_B\) for projection onto the evaluation line, \(M_B=1+\log(1/\inf L_B)\), and
\[
 u=1-\left(\frac{(1-|z|^2)|B'(z)|}{1-|B(z)|^2}\right)^2.
\]
R412 uses the exact overlap
\[
 \|W(z)W(w)\|^2=\frac{1-\rho(z,w)^2}{1-\rho(B(z),B(w))^2}.
\]
The Green integral of \(u^2 W(z)\) weighted by the Poisson ratio \(P_z(\xi)/P_a(\xi)\) at pole \(a\) is bounded in positive operator order independently of degree. For analytic columns the corresponding squared projection estimate needs just \(u\). R412 §9 shows by finite Blaschke examples that this improvement fails for the positive kernel itself.

Partitioning by evaluation lines reduces the R391 graph cost for \(|f|\le L_B^p\), \(0<p\le1\), to \(C/p\). For \(B(z)=z\prod_{i=1}^j\phi_{1-1/n_i}(z^{n_i})\) in R406, \(M_B\asymp\log(2+j)\) independently of the exponents. For the uniformly nonconstant examples, this order is necessary for the specified partition gradients and for the squared analytic budgets of the projective localization tests.

R418 makes the final gluing cheaper. For a density \(\sigma\) with \((1-|x|)\sigma\le1\) and Carleson tent bound \(M\ge1\), choose about \(M\) cutoffs from one to zero, with \((1-\chi_i)\chi_j=0\) for \(i<j\). Each gradient and each \((\chi_{i-1}-\chi_i)\sigma\) has absolute pointwise and tent bounds in the same normalization. Correcting to analytic masks preserves controlled lifts of strictly ordered products. Omitting adjacent endpoints from the recursion avoids any estimate for a mask times its own complement. Consequently
\[
 f=FG+H(x,y,t(y))-H(x,y,B(x)),\qquad
 \|G\|+\|H\|\le C p^{-\gamma}
\]
for some \(0<\gamma<1\), and for every fixed \(\gamma>0\) if \(s\le1\). The latter uses the mixed calculus of R342 to recenter masks modulo the parent. Taking \(p=1/M_B\) and rescaling gives \(C'M_B^\gamma\) for every contractive target.

## From a slice budget to rank

R423 keeps the constants as the exponent varies. Under \(s\le1\) the gluing factor is at most \(C\gamma^{-1}(1+K_{c\gamma})M^\gamma\) for \(0<\gamma\le1\), where \(K\) measures mask adjustment. For power transfers use a separate \(Q(\tau)\), one plus the infimal uniform column bound of at least one for P01's slice residual at \(s+\tau\). Set \(\Lambda_\tau=Q(\tau/16)+\log(e/\tau)\). At \(s=1\) for \(D>n\ge0\), \(L=1+\log(1+D/(n+1))\), one can take
\[
 z^n=FG+z^D H,\quad\|H\|\le1+\eta,\qquad
 \|G\|\le C(\Lambda_\eta+\gamma^{-2}\Lambda_{c\gamma^2}L^\gamma)
\]
for \(0<\eta,\gamma\le1\). Binary splitting leaves the middle two differences unweighted. More generally a nondecreasing power cost \(\mathcal B(L)\ge1\) with fixed terminal bound gives \(d(h)\le e^{-T}d(L_0h)\) when \(T\ge1,\ h\le c/\mathcal B(CT)\). The short corrections and polynomial degree both vary. If additionally \(Q(\tau)\le C\tau^{-\beta}\), the inverse norm in dimension \(d\) is \(O([\log(e+\log d)]^{2+2\beta})\). This rate assumption remains open.

## A larger class in the direct test

Fix \(D\ge1,k\ge0\), take \(B=z^D\), or also \((zw)^D\) for \(s\le1\). Write \(N_\nu(H)=\sup_{\mu\sim\nu}\|H\|_{2,\mu}\) over laws sharing analytic moments. For a linear subspace \(Y\subset\mathbb C[z]\), take the supremum of \(|\int BQH\,d\nu|\) over \(N_\nu(H)\le1\) and contractive \(Q\in Y\). R428 takes the infimum over all \(Y\) of codimension at most \(k\). For this infimum at most \(r\in[0,1]\), R213's limiting worst integrated error remains \(E^2\), for every finite error power at least one and every column norm from first to uniform. For \(s\ge1,\ a=1/s\),
\[
 E=\sqrt{(1-r^2)(1-a^2)}+ra\quad(r<a),\qquad E=1\quad(r\ge a).
\]
For \(s<1\) it is zero. The proof lifts the delay together with the constrained polynomial and uses a resolvent estimate on moment-equivalent laws. Analytic quadrature carries it to the curves.

For saturation under the original tolerance at \(s=1,r=1/2\), R428 (RHM8)–(RHM10) require approximation numbers at least \(1/2-o(1)\) with a one-coordinate input and \(1-o(1)\) with both inputs unrestricted on analytic closures. Precisely, the error norm must stay at least \(E-o(1)\) for all columns of norm \(o(1/h)\) as \(h\downarrow0\). Both estimates hold at index \(k+1\) on every law with the same analytic moments. Here \(D+k\le\exp(h^{-p_0})\) is allowed for every fixed \(p_0>0\) at \(s=1\). Smoothed positive laws in \((zw)^M\) realize both thresholds even with Haar marginals. A constant parent can accompany them and has zero error. Rank alone leaves the strict gain below \(1/4\) unresolved.

## 47 | Normalized inverse costs | The first projection on the original norming law

## A shared convention for the final investigations

For the conditional results use the selected rows of R199 (SAP1). For a fixed class of length \(m\ge2\) and initial gap \(\delta>0\), failure would give algebra rows with \(\delta-o(1)\le |F|\le1\) on the closed bidisk. Write
\[
 M=\inf_{FY=1}\|Y\|_\infty\longrightarrow\infty,\quad
 \lambda=1/M,\quad q=(1+\log M)(1+\log(1+\log M))^2,\quad b=q/M .
\]
The inverse cost of \(F+W\) is at most \(2M\) for all algebra rows of perturbations of norm at most \(c/q\). The sequence is selected before choosing a norming probability. None of these consequences of selection establishes failure.

On any original exact law \(\nu\), let \(X\) be the second norm closure of the algebra, \(Jv=P_X\bar v\), and \(g\) the normalized minimum column. Thus \(M_F^*1=\lambda g,\ Fg=\lambda,\ |g|=1\) almost everywhere. The question here concerns the squared length of \(Jg\). An algebra bound on a multiplier passes to second norm limits of uniformly bounded algebra approximants, called global bounds in the drafts. An essential bound on the law alone need not provide those approximants.

## Separating degrees

R393 assumes the constant perturbation bound (SGH1) with \(a\ge1/2\). A window of nearby degrees gives a squared adjoint estimate of order \(1/n\) on \(P_X\bar u\) for every \(u\in X\), with the factor \(\|u\|^2\). In particular the Poisson sweeps in that note approach Haar with a Hölder estimate of order \(n^{-1/2}\). R395 uses a separated net of lines and bounded polynomial tests. For a global algebra contraction \(v\) with \(Fv=c\lambda,\ 0<c\le1\), on its specified representations and at a unit vector \(x\) with \(d=\|M_F^*x/\lambda\|^2-1\), it gives
\[
 \sum_{|\alpha|=n}\binom n\alpha\|M_{v^\alpha}^*x\|^2
 \ \le C_m(n^{-1}+b+d+1-c).
\]
R397 constructs signed kernel tests before the representation is chosen. R398 applies the perturbation twice, first to columns and then to rows of the assembled matrix. On the original laws this yields the stronger bound \(C_m b\) for the sum of \(\binom n\alpha\|J(g^\alpha)\|^2\) at **every** \(n\ge2\), even if the degree grows with the parent. The input is the constant one. There is no such conclusion here at degree one.

## The length-three obstruction to equality

For \(p=\|Jg\|^2\), R398 gives an upper limit of \(24(m-2)/(24(m-2)+79)\). Dualizing the trace tests against second norm inputs in R402 improves this to \(88(m-2)/(343+88(m-2))\). R403 tracks a growing direction bound \(D\) by finite kernel minimization. R404 retains the cost of tangency through the full series of alternating projections. With \(Q\) projecting onto \(F^*-\lambda g,\ \Pi=I-gg^*-Q\), and \(L=\log(1/(bD^2))\) large, a row \(h\) of global bound \(D\ge1\) and second norm at most one satisfies
\[
 2\sum_{j\ge1}(1+C_0/L)^{-j}\|J^j(hg)\|^2
          \le\|h\Pi\|^2+C_1/L .
\]
The transverse projection \(\Pi\) has rank one for triples. Its trace defect in R408 and the second moment in R422 lead first to \(3-2\sqrt2\) and then to \(0.1713\). R424 obtains \(1/6\) and describes equality. In the limiting Hilbert space it would require \(x=J^2g=g\bar u\), both \(u,\bar u\) analytic in second norm, and \(\|x\|^2=2p^2\). R429 tests a matrix perturbation against both weights. Their moduli agree, so the same transverse error works for both. The resulting (WPT3) gives
\[
 \|J(hg)\|^2\le (3-2\sqrt2)\|h\|^2
\]
for every input with its conjugate also in the limiting analytic space. Equality above would give ratio \(1/3\) for \(h=\bar u\). Thus the limsup, including the supremum over the original exact laws, is **strictly below one sixth**. No numerical size of the strict improvement is asserted. Vanishing and a strict slice bound remain separate questions.

## 48 | Normalized inverse costs | What the corrected trace can detect for pairs

## A test on the positive part

Assume failure in length two and retain the selected sequence. The exact phase law of R229, obtained from A045, has its own analytic closure \(H\), orthogonal projection \(P\), unimodular \(h\perp H\) and trace multiplier \(T\) of bound \(\Lambda=C_\delta q\). In this chapter \(T\) denotes the trace. The minimum column law and this phase law need separate normalizations.

For \(0<\alpha<1\) put \(E=\mathbf1_{[0,M^{-2\alpha}]}(M_F M_F^*)\). On \(EH\) test the difference \(\|E M_T x\|^2-\|M_T^*x\|^2\), retaining the entire adjoint output. For \(0<\gamma<1-\alpha\), let
\[
 e=\max_{2\le j\le\lfloor\gamma\log M/\log\Lambda\rfloor}
       (1-1/j)\|(I-P)h^j\|_2 .
\]
An upper bound \(\theta I\), \(\theta\ge0\), on that form forces \(4e^4/(1+4e^2)\le\theta+o(1)\) by R394. Under the additional non-strict endpoint hypothesis in (PCT2), the same conclusion survives discarding up to \(\lfloor\exp(M^A)\rfloor\) positive directions for any fixed \(A>0\). A trace estimate admitting cancellation of signs would not supply this hypothesis.

## Moving centers

Fix \(0\le\beta<1\). In the multiplier algebra \(H\cap L^\infty\) take \(B=T+FD\) with \(D\in H\oplus H\) and \(\|D\|_2\le M^\beta\). Write \(d_B(z)\) for distance to its spectrum and \(d_*(z)\) for the supremum at the fixed pair and law. The upper limiting distance at zero is \(x_*=\sqrt2-1\). R399 controls the second-order increase at a single center and proves a linear decrease on opposite centers with the same correction, taking the parent limit first. It describes limiting circle densities at equality. The abstract moment example leaves a nonzero third moment possible.

R405 allows a separate correction at each center. When \(s\downarrow0,\ (\log\Lambda/\log M)^2=o(s)\), the mean of \(d_*(su)\) on a rotated regular grid of \(N\) unit directions is at most \(x_*-c_Ns+o(s)\), where
\[
 c_2=1/(2\sqrt2),\qquad c_3=0.4589,\qquad c_N=1/2\quad(N\ge4).
\]
The last bound also holds for circular measure. A common correction has a stronger circular estimate. R407 takes a Fourier coefficient of the resolvents. A mean at least \(x_*-0.55s-o(s)\) forces a positive commutator difference of order at least \(s^2 M^{-2\beta}\) on the actual test in (ARM1). The requisite opposite upper bound is missing.

## Costs forced by a hole

Let \(D_0\) denote the phase distance called \(D\) in R410, and \(M_n\) the algebra inverse cost of \(F^{\otimes n}\). A distance \(d>0\) at zero supplies the test in (TCR1) by using \(dB^{-1}\). With \(v=\min\{d/(1-d^2),1/2\}\), on a tail R410 gives simultaneously
\[
 \frac{M_n}{\sqrt n\,M D_0}
 \ge \frac{2}{1+\sqrt{1-4v^2}}
   -O_{\beta,\delta}(\log\Lambda/\log M),\qquad n\ge2 .
\]
The leading coefficient reaches two at \(x_*\). In the opposite extreme, convergence of the ratio to one along orders tending to infinity forces the limiting joint law of \(F,h\) to be uniform on the three-sphere times Haar. R416 and R421 track the additional cost of centering a holomorphic lift under a critical trace hypothesis. R421 distinguishes a lift extending to a fixed larger parameter polydisk from the small scales of a single lift on radius \(c/q\). Its slope and direction tests require their stated rates. None of these arguments proves the existence of a spectral hole or a failing pair.

## 49 | Normalized inverse costs | Holomorphic shifts, tensor powers and derivatives

## Selecting one family

R409 starts with an unconditional statement. Let the row \(F\) have closed bidisk gap \(\delta\), upper bound one and length \(m\ge2\). For algebra rows \(H_j\) of norm at most one, \(1\le j\le d\), put \(R(t)=F-\sum t_jH_j\). If \(0<r\le\delta/(4d)\) and each \(R(t)\) on \(|t|_\infty\le2r\) has an algebra inverse of norm at most \(M_0\ge1\), one may select a holomorphic inverse near \(|t|_\infty\le r/4\) of cost
\[
 C_{m,d,\delta}M_0(1+rM_0)^{2\min(d,m-2)}.
\]
The individual choices need no parameter continuity. Patch local geometric series smoothly and correct their barred derivatives in a quotient of continuous exterior vectors by algebra vectors. The continuous pointwise inverse can be used before passing to this quotient. R411 identifies what transporting the moving kernels would require for independent coordinate shifts. It also gives centered selection for certain shifts constructed from exterior cycles.

On the selected failure sequence of R199, coordinate shifts with \(r=c/q\) and homogeneous coefficients give, for all integers \(n\ge1\),
\[
 M\le M_n\le\min\{M^n,\ C M^{2m-3}q^{-(2m-4)}(C'q)^{n-1}\}.
\]
Constants in the exponential factor matter when \(n\) grows. R413 separates the fixed tensor cost on the bidisk from the joint cost \(K(r)\) of \(F-rt^t\) on the larger polydisk. On one subsequence the two exponents
\[
 \alpha_n=\lim\frac{\log M_n}{\log M},\qquad
 \phi(a)=\lim\frac{\log K(M^{-a})}{\log M}
\]
exist for all \(n\ge1,\ a>0\) and \(\lim_{a\downarrow0}\phi(a)=\lim_{n\to\infty}\alpha_n\le2m-3\). The comparison uses coefficient extraction in one direction and a geometric series from a fixed tensor in the other. The first projection decay after the radius selection in R414 is on a row using \(m\) additional variables.

## Retaining derivatives on the bidisk

R415 keeps only \(FY=1,\ FV=sY^t\) in the base algebra. Let \(L(s)\) be the infimum of the uniform square sum norm of the two arrays. The reciprocal square is a minimum over probabilities of the resolvent expression (JET2). If \(R(u)=L(\lambda\sqrt u)^2/M^2\), R419 identifies
\[
 R'(0+)=\max_\nu\langle (T^*T)^{-1}g,g\rangle,
 \qquad T=M_F^*/\lambda ,
\]
on the original norming laws, at each fixed row. For selected triples the separate small-parameter estimate is
\[
 R(u)\le (1+\sqrt{1+u})/2+O\!\left(u/\log(1/(b+u))\right).
\]
It avoids differentiating a limit of parents. The leading upper slope \(1/4\) controls a larger quantity than the first projection alone.

R417 uses \(FY_i=sY_{i-1}\) in ordered slots. A separating probability realizes the cost of the array and gives adjoint identities for its normalized minimum. R420 allows unequal \(0<r_i\le1/2\) in place of \(s\), obtaining operator tests for all analytic second norm inputs on an initial portion carrying almost all the mass. The new norming law can differ from an original one. The first component alone can have small norm.

## A symmetric alternative

For \(t\ge1,\ k\ge1\), R426 instead imposes
\[
 FY_0=1,\qquad FY_i=\lambda\sqrt{i/t}\,P_iY_{i-1}\quad(1\le i\le k),
\]
where \(P_i\) symmetrizes all \(i\) slots of the previous tensor. The new tensor keeps one distinguished slot. Gaussian creation operators and compression off the normal direction give a cost at most \(M/\sqrt D\) when \(D=1-(m-1)/t-Cb\sqrt{(k+m)/t}>0\). Hence \(M_{k+1}/M^{k+1}\le\sqrt{t^k/(k!D)}\). This factorial gain uses commutation. Removing the symmetrizer changes the equations.

## 50 | Normalized inverse costs | Descent through exterior degrees and singular vectors

## Why the row length is a threshold

For selected failing rows put \(H=MF\), so the infimum cost of an algebra inverse of \(H\) is one. R400 proves an algebra division estimate for a top exterior coefficient. If \(Fg=\lambda,\ \|g\|_\infty\le L\), \(v\) is an algebra column of norm at most one and \(Z\) an algebra exterior vector of degree \(m-2\), then
\[
 [Z\wedge v\wedge g]=FD,\qquad
 \|D\|_\infty\le C_L q(\|Z\|_\infty+\lambda^{-1}\|\iota_F Z\|_\infty).
\]
Contraction is complex linear. A cycle has \(\iota_FZ=0\), so a unit cycle costs \(O(b)\) through the normalized \(H\). R425 descends through successive degrees. For \(\beta=3^{2-m}\) it gives
\[
 \frac{M_n}{M^n}\le (C b^\beta)^{\lfloor n/m\rfloor},\qquad n\ge1 .
\]
This lowers the first degree of vanishing from \(2m-2\) in R409 to \(m\). For triples \(M_3\le C M^{8/3}q^{1/3}\). The high-order estimate in R409 remains useful.

For the descent, test a coefficient \(hv=[Z\wedge v]_J\). Choose a smooth bounded inverse \(G(s)\) of \(H-sh\) with prescribed value at zero and bounded barred derivative \(U_s\), using uniformly overlapping disks of fixed radius. On the circle of radius \(R\), \(hG(s)=H(G(s)-G(0))/s\). In the disk,
\[
 \Theta_s=(1+s hG(s))U_s-s(hU_s)G(s),\qquad
 H\Theta_s=0,\qquad h\Theta_s=\partial_{\bar s}(hG(s)).
\]
Cauchy–Green therefore trades an \(O(R^{-1})\) boundary lift for \(O(R^2)\) times the cost of the next cycle. The identity \(W=\iota_H(g\wedge W)\) for a cycle supplies an extra slot. Balancing at each step takes a cube root. Tensoring the resulting block proves the estimate at all orders.

## What the adjoint must do

Let \(T=M_H^*\) in a unital completely contractive representation and \(t_j=\|T^j x\|\) for a unit vector, using ordered iteration. These numbers are nondecreasing. A separate estimate in R425 gives
\[
 t_m\prod_{j=2}^{m-1}t_j^{\,2\cdot3^{m-1-j}}\ge c/b .
\]
R427 applies to the torus analytic closures and finite commuting contraction pairs. For \(m\ge3\), with \(d=t_1^2-1\), its signed kernel test and lift show
\[
 t_{m-1}\ge c\min\{d^{-1/2},b^{-\beta}\}.
\]
Read \(d^{-1/2}\) as infinity at zero. Thus one order earlier already diverges near the first minimum. For triples R430 strengthens the individual tradeoff to \(t_2t_3+t_2^3\ge c/b\).

If \(t_2\le B\) stays bounded, R430 also forces two unit-bounded kernel columns \(K,U\) with
\[
 \rho(L(K))\ge c_B,\quad \|[L(K),L(U)]\|\ge c_B,\qquad
 L(V)_{ij}=\langle M_{H_i V_j}x,x\rangle .
\]
The pointwise matrix products vanish, but the vector state need not preserve products. In the limiting finite-dimensional span the directional inclusions (NKM3) and trace one contradict simultaneous commutativity. This necessary condition leaves room for a noncommuting span. R425 (XDT12) would give \(M_2/M^2\to0\) if every entry of every unit kernel column admitted uniformly small lifts through \(H\). That additional statement remains open for general \(m\ge3\).

## 51 | Normalized inverse costs | Ordered lifts and the final operator estimates

## From a finite chain to every order

Use \(H=MF,\ b=q/M\) for the selected rows of R199. Prescribe **any** algebra inverse \(g\) of \(H\) with norm at most two. For \(m\ge3\) and \(1\le S\le b^{-3^{2-m}}\), R431 constructs ordered tensors \(Y_j\) in \(j+1\) slots with
\[
 Y_0=g,\qquad H Y_j=Y_{j-1},\qquad
 \|Y_j\|_\infty\le C S^{3^j-1}\ (0\le j<m-1),\qquad
 \|Y_{m-1}\|_\infty\le C/S .
\]
All contractions are in the first slot. The control at intermediate orders permits an error at each step of an approximate adjoint orbit, as in (PCD5). The norm of the final tensor alone would lose powers of \(M\) when contracted backwards.

R432 treats \(m\ge2\). Write \(p=(5\cdot3^{m-2}-5)/2\). The same initial prescription admits an infinite ordered chain with
\[
 \sum_{j\ge0}r^j\|Y_j\|_\infty\le C r^p,\qquad
 1\le r\le c b^{-1/(p+2)}.
\]
Here all links in a single chain must hold together. First work at finite depth \(n\). Let \(L\) be the infimum cost for input one with weights \(r^{j-1}\) at positive levels \(1\le j\le n\). Every first lift of norm \(a\) extends at cost at most \(a(1+rL)\) by prefixing this scalar chain. On the parameter circle in the proof of R425 this costs \(C(1+rL)/R_k\) at exterior degree \(k\). The disk term has the factor \(R_k^2\) and passes to the next degree. In the expanded inequality choose
\[
 w_1=r,\qquad R_k=A r w_k,\qquad w_{k+1}=rR_k^2w_k .
\]
Taking \(A\) large absorbs the boundary terms. Then \(w_{m-1}=C_{A,m}r^{p+1}\), and taking \(c\) small absorbs the last term involving \(b\). This also bounds the cost with the prescribed first lift. At twice the desired radius a long finite block ends with \(r^n\|B_n\|\le1/2\). Repetition gives a convergent geometric sum in the algebra, avoiding a compactness assumption on uniformly bounded algebra columns.

## Noncommuting operators

In a unital completely contractive representation \(\pi\), the row \(\pi(H)-U\) has a right inverse of cost at most \(C r^p\) if the operator row norm of \(U\) is at most \(r\) and every \(U_i\) commutes with every \(\pi(H_j)\). Evaluate the ordered coefficients by putting words \(U_{i_1}\cdots U_{i_j}\) on the left. The row of all words of length \(j\) has norm at most \(r^j\). Multiplication by the represented row contracts the first index and telescopes. Mutual commutation of the shifts is unnecessary.

For pairs, R433 improves the scale to \(O(\sqrt M)\) at bounded cost. At \(o(\sqrt M)\) one can remain within \(o(1)\) of the prescribed \(\pi(g)\). More precisely with \(t=\|[U_1,U_2]\|/M\), \(0<\eta<1\), \(1\le r\le M^{1-\eta}\) and \(t\le c_{\eta,\delta}\log M/\log\log M\), (CC1) gives cost at most
\[
 (1+o(1))\|g\|_\infty\frac{\exp(a t)-1}{a t},\qquad
 a=\|g^t J F^*/|F|^2\|_\infty,\qquad
 J=\begin{pmatrix}0&1\\-1&0\end{pmatrix}.
\]
Read the quotient as one at zero. Symmetrization creates a leading commutator. Two trace identities from A045 correct it recursively and control the terminal error. This is an operator right inverse for a normalized row. For \(F\) the shift radius is divided by \(M\) and the inverse cost is multiplied by \(M\).

## 52 | Open estimates | What still separates the estimates from a solution

## Uniform division and the two thresholds

For fixed \(m\) and \(0<\delta<1\) let \(A=A(\mathbb D^2)\). All parent rows satisfy \(\delta\le |F|\le1\) on the entire closed bidisk. The goal is one bound \(C(m,\delta)\) for an algebra column solving \(FG=1\). Such a bound for every class passes to bounded holomorphic data on the open bidisk by applying it to dilations \(F(rz,rw)\) and extracting a locally uniform subsequence of columns as \(r\uparrow1\). Conversely a uniform holomorphic bound transfers to the algebra on continuous data by dilating the inverse, using uniform continuity of \(F\), and dividing by the resulting pairing when its error is below one. G03 spells out the normalization.

In P01 the probabilities for \(B_z\) annihilate \(zA\). The residual has no ideal constraint. For \(s=S_z\), require \(1-FH\in zA\) and take the uniform norm for both budget and error. The record gives
\[
 B_z=0\ \Longleftrightarrow\ s\le1,\qquad
 s<1\ \Longleftrightarrow\ \text{uniform inversion}.
\]
Under failure \(s\ge1\) and \(B_z^2=1-s^{-2}\). In particular solving the first approximation problem by itself leaves equality.

## Three tests with different quantifiers

1. **Unrestricted weighted approximation.** With \(L(N)=N^{1/4}\), \(p=\rho(t^N,t^{N+1})\) and \(f=F(t^N,t^{N+1})\), take the exact polynomial laws of P01 (3) and G04. For each \(\epsilon>0\) choose \(K\) before \(N,F,\rho\). One then needs \(g\in A_{\langle N,N+1\rangle}^m\) of second norm at most \(K\) and error at most \(\epsilon\) in \(p\,dm\). R261 cannot take \(d=N\) with a uniform cost. R262 and R265 require additional structure. A count of exceptional cells does not control their mass. P04 permits a worst-law first norm budget at mean absolute error \(\epsilon^2/2\), with second norm budget \(2K/\epsilon^2\). This alternative still needs a uniform first norm estimate.

2. **Direct strict test.** For all torus probabilities satisfying \(|\int h\,d\nu|\le\|h\|_{2,\nu}/2\) for every \(h\in zA\), seek a fixed finite budget with worst integrated squared error at most \(1/4-\eta\) for some \(\eta>0\). By R213 this suffices directly. The mixture with weights \(3/4,1/4\) of an exact law and an arbitrary probability remains a test. R428 gives further necessary conditions at saturation. The examples realizing the spectral thresholds need not saturate division. At hypothetical equality the derivative lower bound of R002 also lacks a contradictory upper bound over all scales.

3. **Mixed correlation.** In R347 (ICT1) through (ICT4) a uniform positive lower bound over all the indicated radial mixtures is already equivalent to uniform inversion. A bound deteriorating to zero with the number of radii is insufficient. The growing tensor, derivative and commutator constraints in G47 through G51 have not supplied that positive constant.

The independent Theorem D route in G29 still needs bounded joint costs along exponents tending to zero in its stated problem \(FG_a+hH_a=h^a\). An upper bound that grows sublogarithmically does not justify the limit. No counterexample in this collection disproves the full theorem.
