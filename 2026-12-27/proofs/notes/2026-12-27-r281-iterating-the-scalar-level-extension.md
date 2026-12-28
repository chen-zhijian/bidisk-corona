# R281. Iterating the scalar level extension by removing lower order parameters

27 December 2026, endpoint. Working proof. This treats repeated compositions and products with arbitrary disk functions, including arbitrary powers between successive compositions. It also gives a sufficient condition in terms of oscillation on a tree of disk partitions. We use ordinary area in the disk integrals, Euclidean row norms, and the disk results [006 §9 (19)–(22)](../../output/pdf/bidisk-corona-2026-12-24/notes/006-bidisk-theorem-D.tex). The argument was motivated by the thick level construction of R280. We give a separate proof without a simultaneous graph extension theorem.

## 1. The assertion and a recursive class of parameters

On a polydisk \(\Omega=\mathbb D^n\), start with coordinate projections of order zero. A disk parameter is a nonconstant holomorphic function into the open unit disk. Constants in compositions can be evaluated in advance. Use
\[
           \phi_t(v)=\frac{v-t}{1-\bar t v},\qquad t\in\mathbb D.
\]
A disk partition is a countable, smooth, locally finite, nonnegative partition of unity \((\theta_\lambda)\) on the disk, with overlap of supports at most \(B\), with \(\sum|\nabla\theta_\lambda|\le\sigma\), where
\[
  (1-|s|)\sigma(s)\le K,\qquad
        \int_{S(I)}\sigma\,dA\le K|I|                             \tag{LE1}
\]
for every boundary arc, using normalized length and the box above it of depth \(|I|\). We use Borel densities. A tree of depth at most \(D\) queries one disk parameter \(p\) at each node with such a partition, taking one child per label. Subsequent parameters and partitions may depend on the labels. A leaf set is the intersection along the path of the conditions \(\theta_\lambda(p)>0\). We require uniform \(D,B,K\), allowing arbitrary branching.

Inductively we allow families of parameters \(p\) of order \(l\ge1\) with the following property. At every fixed \(0<a<1\), for every \(t\in\mathbb D\), there is a tree using parameters of strictly smaller order such that on every leaf
\[
 \begin{array}{ll}
 \text{either} & |\phi_t(p)|<a\ \text{throughout},\\
 \text{or} & |\phi_t(p)|\ge c(a)>0\ \text{throughout}.
 \end{array}                                                       \tag{LE2}
\]
The alternatives can overlap. The tree bounds and \(c(a)\) are uniform over the family and \(t\). The lower order families used at fixed \(a\) have common bounds in this definition at every subsequent tolerance. No uniformity in the order is asserted. It suffices to have oscillation below \(a/3\) for \(\phi_t(p)\) on each leaf. There is no measurability requirement on the choice of trees as \(t\) varies.

**Division theorem.** Suppose a finite holomorphic row \(F\) has \(|F|\le1\) and admits a tree of the preceding kind with parameters of bounded order, on each of whose leaf sets it has a holomorphic inverse column of norm at most \(L\). Then
\[
                   FG=1,\qquad \|G\|_\infty\le C                  \tag{LE3}
\]
on \(\Omega\). The bound depends only on the uniform tree and family bounds, order and \(L\). It is independent of row length. In particular, if \(\delta\le |F|\le1\), \(F=[g,J]\) with one arbitrary scalar \(g\), it suffices that the oscillation in norm of the vector \(J\) on each leaf be at most \(\tau<\delta\), meaning the norm of any difference is at most \(\tau\). Indeed choose \(b=(\delta+\tau)/2\). Where a value of \(J\) has norm at least \(b\), its constant unit dual direction has scalar pairing bounded below in modulus by \(b-\tau\) on the leaf. Otherwise use \(1/g\), bounded by \(1/\sqrt{\delta^2-b^2}\). Empty leaves require no data.

For the bidisk use the parents in \(A(\mathbb D^2)\) with the gap on the **closed bidisk**. A bounded holomorphic solution gives an algebra solution with budget \(2C\) by radially dilating the column and correcting the scalar pairing. The required radius can depend on the parent, by its individual uniform continuity. Conversely a uniform algebra theorem on the entire class would cover arbitrary bounded holomorphic parents with the open bidisk bounds by applying it to the radial dilations, then taking a normal limit with fixed length. In using a subclass theorem by dilation one must also check the uniform class assumptions on those dilations.

## 2. Domains, disk integration and choices

Use restrictions \(\theta_i(q_i)>b_i\), where \(q_i\) are parameters and \(\theta_i:\mathbb D\to[0,1]\) smooth with \(|\nabla\theta_i|\) bounded by a density as in (LE1). Use \(0\le b_i<1\). A pair \(X\Subset_* X'\) means the same finite list with thresholds on \(X\) increased from those on \(X'\) by at least a fixed positive amount. This does not require relative compactness. Empty lists and repeated parameters are allowed. We may take any fixed finite number of intermediate thresholds. If \(\theta_i(s)\) exceeds a higher threshold then a whole disk \(\{v:|\phi_s(v)|<r\}\) lies above the lower threshold, with \(r>0\) depending only on the gap and \(K\). This follows by integrating the gradient bound along a segment of length at most \(2r(1-|s|)/(1-r)\) for small \(r\). Conversely a fixed pseudohyperbolic disk may be used as a coordinate restriction with two radii by a smooth cutoff in \(|\phi_t|^2\). Its gradient can be supported in a fixed smaller-than-unit pseudohyperbolic disk at \(t\), with size \(O((1-|t|)^{-1})\). This is admissible uniformly in \(t\), since its support has area \(O((1-|t|)^2)\) at boundary distance comparable to \(1-|t|\).

For (LE1) use the Jones kernel of 006 (22) with
\[
    \bar\partial_s K_\sigma(s,v)=\delta_v,\qquad
               \int|K_\sigma(s,v)|\sigma(v)\,dA(v)\le C K.
\]
Suppose \(D(v,x)\) is Borel, holomorphic in \(x\) on a fixed open set \(Y\subset\Omega\), with norm at most \(L\sigma(v)\). For any nonconstant parameter \(p\),
\[
 U(x)=\int K_\sigma(p(x),v)D(v,x)\,dA(v),\quad
 \|U\|\le CKL,\qquad \bar\partial U=D(p(x),x)\,d\bar p            \tag{LE4}
\]
in distributions. Indeed the integral is continuous by splitting off a small neighborhood of the diagonal, using local boundedness of \(\sigma\), the local \(C/|s-v|\) kernel estimate and dominated convergence off that neighborhood. Off the critical locus use \(p\) as a local coordinate and Fubini, as in 006 §9. To extend the identity across it, for each coordinate \(x_j\) work on almost every parallel complex line. The right side is locally bounded since \(\sigma\) is locally bounded. The critical set has discrete intersection on almost every line, using any one nonzero holomorphic partial derivative and the zero-measure property of its zero set. On those lines the one-variable identity off the discrete set follows by Fubini on a countable cover of regular open boxes, by testing the partial distribution there on product test functions. Bounded solutions with locally bounded right side extend distributionally across isolated points by cutting out disks of radius \(\epsilon\) with cutoff derivative \(O(1/\epsilon)\). Integrate back on the lines. The same reasoning applies componentwise for finite-dimensional Hilbert outputs. In particular no lower bound on a derivative, restriction away from zero, or absence of critical levels is required.

Here is the extension property to be proved. Given \(X\Subset_* X'\), a target parameter \(p\), \(t\in\mathbb D,\ 0<a<1\), set \(Q=\phi_t(p)\). For \(h\) bounded holomorphic on \(X'\cap\{|Q|<a\}\), find \(H\) on \(X\) and \(L\) on \(X\cap\{|Q|<a'\}\) bounded holomorphic, with
\[
        H-h=QL,\qquad
        \|H\|_\infty+\|L\|_\infty\le C\|h\|_\infty,\quad a'>0.     \tag{LE5}
\]
The constants depend on the uniform parameters, list lengths, threshold margins and \(a\), with \(a'<a\). We require uniformity for every finite-dimensional Hilbert output. A bounded estimate \(|H-h|\le C\|h\|_\infty |Q|\) on the indicated tube suffices, by holomorphic removability for bounded quotients. For clarity, on a small polydisk choose a complex line direction on which \(Q\) through the center is not identically zero and a circle there avoiding zeros. The quotient extends on all nearby parallel disks by the one-dimensional removable singularity theorem and depends holomorphically on the other variables by the Cauchy integral on that circle.

Whenever (LE5) is known with common bounds for a Borel family of inputs with varying \(t\) and fixed \(X,X',p\), the \(H\)'s can be chosen jointly Borel. After normalizing the input to norm at most one, use the compact metrizable ball \(\|H\|_\infty\le C\) of holomorphic functions on \(X\) with the compact-open topology, by Montel. Impose the closed inequalities \(|H-h|\le C |Q|\) on a countable dense subset of \(X\) whenever \(|Q|<a'\). They suffice by continuity. Nonemptiness in any fixed compact subset of the ball is Borel in the parameter, since it is equivalent to feasibility of every finite subsystem by compactness, and the minimum of the largest positive violation for each finite subsystem equals the infimum over a fixed dense sequence in that compact subset. Choose successively the first meeting member of finite covers by closed sets of diameters tending to zero, retaining all previous restrictions. Their nested intersections give a Borel choice, also jointly Borel by evaluation. The same argument works with other Borel indices and a common pointwise majorant by rescaling, choosing zero at zero majorant. Only existence and the estimates are needed before making these choices.

## 3. Removing a partition while preserving a scalar quotient

Fix a target \(Q=\phi_t(p)\). Suppose a partition \(\theta_\lambda\) on a parameter \(q\) gives local bounded holomorphic \(H_\lambda\) on
\(Y'\cap\{\theta_\lambda(q)>b\}\), \(0\le b\le1/(8B)\).
Suppose also that \(H_\lambda-h=Q L_\lambda\) there for \(|Q|<u\), with \(h\) common and the \(L_\lambda\) bounded holomorphic. Use a common bound \(A\) on \(H_\lambda,L_\lambda\). Assume (LE5) is available with target \(q\) on \(Y\Subset_*Y'\) at every fixed radius. We produce \(H,L\) on \(Y\) and its tube with the same property and a controlled bound.

Reweight the partition by \(\omega_\lambda=\psi(\theta_\lambda)/\sum_\mu\psi(\theta_\mu)\), where \(\psi\) is smooth nonnegative, zero through \(1/(4B)\), one from \(1/(2B)\) onward and bounded by one. The denominator is at least one and the new derivative sum is bounded by \(C_B\sigma\). For each \(v\) choose the first label \(\mu\) with \(\theta_\mu(v)\ge1/B\) in a fixed enumeration. Wherever \(\omega_\lambda\) or its derivative is supported at \(v\), both corresponding local functions \(H_\lambda,H_\mu\) are defined throughout
\[
                 Y'\cap\{|\phi_v(q)|<r\}
\]
for a common \(r>0\) by the margins and Section 2. The difference divided by \(Q\) is bounded holomorphic there, since on \(|Q|<u\) it is \(L_\lambda-L_\mu\), and elsewhere its norm is at most \(2A/u\). Define on this neighborhood
\[
       d(v,x)=\sum_\lambda \partial_{\bar v}\omega_\lambda(v)
                       \frac{H_\lambda(x)-H_\mu(x)}{Q(x)} .       \tag{LE6}
\]
The data are Borel and bounded by \(C_{B,u}A\sigma(v)\). By (LE5) with target \(q\), extend to \(D(v,x)\) holomorphic on \(Y\), retaining the values when \(q(x)=v\), with the controlled bound. Select as in Section 2. Apply (LE4) with parameter \(q\), calling its integral \(U\). Now set
\[
 H=\sum\omega_\lambda(q)H_\lambda-QU,\qquad
 L=\sum\omega_\lambda(q)L_\lambda-U
                    \quad\text{for the second formula on }|Q|<u .
\]
Both are holomorphic. Indeed \(\sum\partial_{\bar v}\omega_\lambda=0\), so the coefficients of \(d\bar q\) before correction are \(Qd(q,x)\) and \(d(q,x)\), respectively. We have \(H-h=QL\) on the full indicated smaller tube. In particular no extension theorem on a domain cut out by an additional \(Q\)-tube was used to obtain \(L\). The scalar quotient in (LE6) is crucial.

For a tree of depth \(D\), pad leaves to that depth by constant partitions. Work in reverse order, tightening every prefix threshold from zero to \(j/(8B(D+1))\) after \(j\) steps. At the same times increase any existing domain thresholds in equal steps from those of \(X'\) to those of \(X\). When removing a node, \(Y',Y\) are the old and new prefix domains including the other restrictions, with that node omitted. The children use the same partition because the branch up to the node is fixed. At each step take maxima of uniform bounds, never sums over branches. This implements the preceding gluing under (LE5) for the parameters queried, on the indicated prefix pairs.

## 4. Induction for (LE5)

Count the occurrences of strictly positive orders among the target and the full list of restrictions, comparing vectors of counts lexicographically from highest order down to one. At a given count vector, prove the positive-order target cases first, then the coordinate target cases. The assertion at each stage is for every fixed bound on the number of order-zero restrictions, every fixed margin, radius and list of uniform family bounds. Thus a call at a smaller vector can add a bounded number of lower order constraints, or change fixed radii. This order is well founded for each fixed maximal order.

**Positive-order target.** Use (LE2) with the given \(a\). On a leaf of the first type use \(H=h\) on its intersection with \(X'\) and \(L=0\). On a leaf of the second type use \(H=0\), with the quotient assertion vacuous for \(|Q|<u\), where \(u=\min(a/2,c(a)/2)\). Apply Section 3 up the tree. Every (LE5) call drops the target \(p\), keeps the original restrictions and adds only the queried parameter and its prefix, all of strictly smaller order than \(p\). This proves (LE5) for this target. If a tree has depth zero simply restrict the leaf output to \(X\).

**Coordinate target, no positive orders.** Write \(p=x_j\). The domains are products of open sets in each coordinate. For interpolation at \(t\) use \(h\) evaluated with \(x_j=t\) if \(t\) belongs to the larger \(j\)-th set, and zero otherwise. On \(X\) with \(|\phi_t(x_j)|\) sufficiently small the first case holds, by the uniform margins. Moreover a fixed pseudohyperbolic disk about \(t\) lies in the larger \(j\)-th set and in the original tube in that case whenever such a point exists. This follows by taking the smaller radius less than one fourth the common disk radius given by the margins and \(a\), and using the pseudohyperbolic triangle inequality. Schwarz's lemma in this disk on the difference gives (LE5). With no restrictions on that coordinate the same proof uses the original radius \(a\) alone.

**Coordinate target with positive-order restrictions.** Again \(p=x_j\). Select one positive-order restriction with parameter \(q\) and write
\[
 X'=Y'\cap\{\theta(q)>b'\},\qquad
 X=Y\cap\{\theta(q)>b\},\qquad b>b'.
\]
Use \(Y\Subset_* Y_1\Subset_*Y'\) for the remaining restrictions. Choose \(\chi(v)\) by a smooth cutoff in \(\theta(v)\), zero below the first trisection of \([b',b]\) and one above the second. Its gradient is controlled by a uniform admissible density. Normalize \(\|h\|_\infty\le1\). On \(Y'\cap\{|Q|<a\}\) put \(h_0=\chi(q)h\) with zero extension wherever necessary. For \(v\) in the support of the derivative, the fixed-radius disk \(\{s:|\phi_v(s)|<r\}\) lies in \(\{\theta>b'\}\) by the margin. Apply (LE5) with target \(q\), level \(v\), to the data \(\partial_{\bar v}\chi(v)h\) on
\[
              Y'\cap\{|Q|<a\}\cap\{|\phi_v(q)|<r\}.
\]
Use \(Y_1\cap\{|Q|<a/2\}\) as the new domain. The pair of coordinate tubes can be included by a cutoff as in Section 2. This call has the **same** count vector, but the target now has positive order, already treated. The result \(D(v,x)\), set to zero off the derivative support, has norm bounded by \(C|\partial_{\bar v}\chi(v)|\) and matches the input on \(q=v\). Use the choices in Section 2.

Put \(U=\int K_\sigma(q,v)D(v,\cdot)\,dA(v)\), using a common density from (LE1). By (LE4),
\(h_1=h_0-U\) is holomorphic on \(Y_1\cap\{|Q|<a/2\}\). Apply (LE5) with target \(x_j\), level \(t\), from that tube to \(Y\), both to \(h_1\) and to each \(D(v,\cdot)\). These calls have a smaller count vector since the restriction on \(q\) is gone. Obtain \(\widetilde h_1,\widetilde D\) with bounded quotient estimates at a common smaller radius, preserving the indicated pointwise majorant up to a constant. In particular we keep zero off the derivative support. Define on \(X\)
\[
 H=\widetilde h_1+\int K_\sigma(q,v)\widetilde D(v,\cdot)\,dA(v).
                                                                    \tag{LE7}
\]
The integral is holomorphic there since the derivative support is disjoint from \(\{\theta>b\}\). We have \(\chi(q)=1\) on \(X\), so subtracting \(h\) on its smaller tube gives \(\widetilde h_1-h_1\) plus the integral of \(\widetilde D-D\). Each difference is bounded by \(C|Q|\) times the respective input bound. The absolute kernel estimate and removability give (LE5). This completes the induction with uniform constants at every fixed vector and fixed set of input bounds.

## 5. Proof of division

At a node with inverse columns \(G_\lambda\) for its children use \(\omega_\lambda\) from Section 3 and the same margins, domains and threshold schedule. Let \(q\) be the parameter there. Put
\[
    A(x)=\sum_\lambda\omega_\lambda(q(x))G_\lambda(x).
\]
For fixed \(v\) use the columns on the neighborhood of \(q=v\) as in Section 3, and there set
\[
 a(v,x)=\sum_\lambda\omega_\lambda(v)G_\lambda(x),\qquad
 b(v,x)=\sum_\lambda\partial_{\bar v}\omega_\lambda(v)G_\lambda(x).
\]
Only labels with support containing \(v\) are needed. We have \(Fa=1,\ Fb=0\). If the child bound is \(A_0\), the exterior two-vector \(a\wedge b\) has norm at most \(C_B A_0^2\sigma(v)\). Use (LE5) with target \(q\) on the prefix domains to extend it from this neighborhood to \(Y\), matching values on the fiber \(q=v\). Select Borel choices and use (LE4) for the resulting two-vector data. The integral \(U\) satisfies
\[
 \bar\partial U=A\wedge\bar\partial A,\qquad
       G=A-\iota_F U,\qquad \bar\partial G=0,\quad FG=1.
\]
Indeed \(\iota_F(a\wedge b)=(Fa)b-(Fb)a\), and contraction twice is zero. Its operator norm on exterior powers is at most \(|F|\) by a unitary change of basis. All constants are therefore independent of the number of entries. Reverse the tree as in Section 3, obtaining (LE3).

## 6. A class closed under repeated disk operations

The following operations yield families with (LE2) at successive finite orders.

* Apply any scalar disk Schur function to one earlier parameter. For each \(t\), use the disk partition (20) of 006 §9 directly on the composition of the Schur function with the output automorphism \(\phi_t\).
* For \(k\) earlier parameters \(p_i\) use \(p=P(p_1,\ldots,p_k)\), where \(k\) is bounded and the sum of absolute Taylor coefficients of \(P\) is at most one. This includes products, arbitrary nonnegative powers and absolute convex combinations. More generally it suffices for the coefficient sums of **all** \(\phi_t\circ P\) to be bounded by a common \(M\). In the first case \(M=3\) works by the geometric expansion
\[
      \phi_t(P)=-t+(1-|t|^2)\sum_{j\ge1}\bar t^{\,j-1}P^j.
\]
For the general coefficient assumption write \(\phi_t(P)=\sum_\alpha c_\alpha x^\alpha\). Partition each \(p_i\) using the Hilbert disk map
\[
             s\longmapsto
       \big((|c_\alpha|/M)^{1/2}s^{\alpha_i}\big)_\alpha .
\]
For points in the same leaf, telescoping the monomials and applying Cauchy–Schwarz in the weights \(|c_\alpha|\) bounds oscillation of the composed function by \(k M\) times the maximum oscillation of these maps. Apply (20) with sufficiently small fixed tolerance. The use of a countable Hilbert space is justified directly by its dimension-free proof, or by truncating the coefficient series for the individual data with a uniformly small tail error.

In particular any bounded-size expression using arbitrary one-variable Schur functions between products is allowed. Here the bound counts operations and input occurrences, without counting the disk degrees or the sizes of powers. No condition is made on critical values. In (LE3) one may take \(J\) uniformly approximable at one fixed accuracy \(\epsilon<\delta/2\) by bounded sums of words \(L T_s(p_s)\cdots T_1(p_1)v\) with these parameters, bounded lengths and outside norms, input of norm at most one and disk contractions between Hilbert spaces. This follows by the adaptive freezing in [006 §51 (120)](../../output/pdf/bidisk-corona-2026-12-24/notes/006-bidisk-theorem-D.tex). At each step use the partition (20) on the next factor applied to the fixed previous label vector and choose a new label vector among its values. The error after \(s\) steps is at most \(s\) times the individual tolerance by contractivity. Concatenate the finitely many procedures, so the oscillation of the approximant is at most twice the sum of these errors times the respective outside norms. Choose the tolerance to make this strictly less than \(\delta-2\epsilon\). This yields the preceding leaf test for \(J\) itself. In particular the scalar function of \(B_N(z)w\) in [R278 (RJ4)](2026-12-27-r278-radial-jumps-of-products-and-a-trace-class-obstruction.md) is covered using an order-one parameter and one disk contraction.

## 7. Where this stops

The use of smaller orders in (LE2) is essential to the induction as given. Declaring a general entry to be its own parameter by partitioning its values in the disk would reintroduce the very extension problem in (LE6). A concrete next test is to examine whether a fixed number of such observations can separate the large-entry regions of general Schur rows, allowing arbitrary depth within each disk function. A negative answer for approximation by a class of formulas alone need not exclude the weaker leaf condition. No uniform tree for arbitrary parents, unrestricted approximation, or strict endpoint has been proved.
