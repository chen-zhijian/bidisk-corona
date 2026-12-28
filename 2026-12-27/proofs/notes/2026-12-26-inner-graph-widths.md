# All widths for inner fibers and an interchange of the two variables

26 December 2026. This extends
[the graph theorem](2026-12-26-all-graph-widths.md), denoted GW.
The other working inputs are
[inner paraproducts](2026-12-26-inner-paraproducts.md),
[paraproduct weights](2026-12-26-paraproduct-weights.md)
and [021, Theorem B](../../output/pdf/bidisk-corona-2026-12-24/notes/021-matrix-inverses-on-branched-covers.tex).
The argument below includes a uniform approximation at all boundary
fibers to handle inner functions with singular boundary data.

## 1. Allowed laws

Let \(B\) be any nonconstant inner function of \(w\),
\(E=K_B\), \(t=B(w)\), and \(q_1,\ldots,q_k\) scalar Schur functions
of \(z\). For a fixed \(\epsilon>0\), say that a nonconstant finite
Blaschke product \(b\) satisfies the branch condition when there is
a scalar Schur function \(p\) such that
\[
        \operatorname{osc}_{\{s:\rho(s,a)<1/2\}}p\ge\epsilon
          \quad\text{for every critical value }a\in\mathbb D
                  \text{ of } b,                                 \tag{IG1}
\]
where \(\rho\) is the pseudohyperbolic distance and oscillation is
Euclidean diameter. For each \(i\) assume at least one of these
hypotheses, with a fixed \(r<1\).

* \(B\) is a finite Blaschke product satisfying (IG1).
* \(q_i\) is a finite Blaschke product satisfying (IG1).
* \(q_i\) is a constant, or its range lies in a pseudohyperbolic
  disk of radius \(r\) about some \(a_i\in\mathbb D\).

The last alternative for a disk of radius \(r\) will use a change
of parameter, not just perturbation on one small disk. All these
conditions can more generally be replaced by (IG5) below with a
specified uniform constant.

For \(F\in A(\mathbb D^2)^{1\times m}\) with
\(\delta\le |F|\le1\) on the closed bidisk, the conclusions
(GW2)–(GW3) hold with \(w^d\) replaced by \(B(w)\) and the uniform
root measures replaced by the probability normalizations of the
measures \(\sigma_t\) in (IG3). More explicitly the allowed
positive densities at a fixed boundary \(z\) are the product
\[
           \prod_{i\in J} P_{\lambda_i}(B(w)),\qquad
   |\lambda_i-q_i(z)|\le A(1-|\lambda_i|),\quad
   J\subset\{1,\ldots,k\},\quad A\ge2,                            \tag{IG2}
\]
divided by its own integral in \(w\). The empty product gives
Haar measure. Include the fiber at \(t=q_i(z)\) for
\(|q_i(z)|=1\) and all probability mixtures as in GW.
Constants may depend on \(m,\delta,k,A,\epsilon,r\), with no
dependence on \(B(0)\), either degree or the widths. In particular
\(q_i(z)=a_i z^{n_i}\) with \(|a_i|=1,\ n_i\ge1\) permits
an arbitrary inner \(B\).

## 2. The Wold coordinates including the boundary

Use the unitary \(J:H^2_t(E)\to H^2_w,\ J(t^j e)=B^j e\).
Let \(b=B(0)\), \(e_0=1-\bar b B\), and let \(S^*\) denote
the usual backward shift in \(w\). Write \(\mathcal W(t)\) for
the multiplier representing multiplication by \(w\). Then
\[
     \kappa(t)=(J^{-1}1)(t)=e_0/(1-\bar b t),\qquad
     \mathcal W(t)e=P_E(we)+t\kappa(t)\langle e,S^* B\rangle .
\]
Indeed \(we\perp w B H^2\), so its projection on \(BH^2\) is
\(B\langle we,B\rangle\). Thus \(\mathcal W\) is analytic on a
neighborhood of the closed disk. It is contractive by multiplier
norm. The section corresponding to a scalar polynomial \(p\) is
\(p(\mathcal W(t))\kappa(t)\). It is continuous on the closed disk.
The same holds for the disk algebra by polynomial approximation
and the disk contraction inequality.

There are positive measures \(\sigma_t\) on the \(w\)-circle,
weakly continuous in \(t\in\mathbb T\), such that
\[
 \begin{split}
      \int P_a(w)\,d\sigma_t(w)&=P_{B(a)}(t),\quad a\in\mathbb D,\\
      \int |p|^2\,d\sigma_t
                &=\|p(\mathcal W(t))\kappa(t)\|^2.               \tag{IG3}
 \end{split}
\]
The first line defines them by the positive harmonic representation,
with mass \(P_b(t)>0\). Continuity follows by testing the Poisson
kernels, whose span is uniformly dense by integration against
trigonometric polynomials in the angular parameter. It also shows
that the average of \(\sigma_t\) is Haar. The joint measure
\(dm(t)d\sigma_t(w)\) equals the image of \(dm(w)\) under
\(w\mapsto(B(w),w)\). Indeed the integrals of \(t^j P_a(w)\)
agree for all nonnegative integers \(j\) by harmonic extension of
\(B^j\), and hence for all integers by conjugation. The second
line follows initially for almost every \(t\) by the Wold isometry,
testing against \(t^j\) and using \(J M_t=M_B J\). Continuity
then gives every \(t\), for each polynomial and then by uniform
approximation for each \(p\) in the disk algebra.

We need the following explicit density assertion:
\[
  t^j e,\quad e\in E,\ j\ge0,\quad \text{is a uniform limit on }
  \mathbb T\text{ in }E\text{ of } J^{-1}p\text{ with }p
                      \text{ scalar polynomials}.                \tag{IG4}
\]
For any fixed boundary \(t\), the measure \(\sigma_t\) is singular.
Indeed the radial limit of \(P_{B(a)}(t)\) is zero for Haar-a.e.
boundary point, by innerness and boundary uniqueness for \(B-t\).
The Poisson boundary differentiation theorem gives singularity.
At \(\sigma_t\)-almost every \(w\) its mass on centered arcs divided
by their length tends to infinity, by differentiation of Haar
measure relative to \(\sigma_t\). The Poisson kernel lower bound on
arcs of length \(1-s\) therefore gives \(P_{B(sw)}(t)\to\infty\)
as \(s\uparrow1\). In particular \(B(sw)\to t\) there. By (IG3),
for each fixed scalar polynomial \(p\) and integer \(j\ge0\) the
continuous nonnegative functions
\[
       l_s(t)=\|J^{-1}(p(w)B(sw)^j)(t)-t^j (J^{-1}p)(t)\|^2
             =\int |p(w)|^2 |B(sw)^j-t^j|^2\,d\sigma_t(w)
\]
are bounded by \(4\|p\|_\infty^2\max_{\mathbb T}P_b\) and tend to
zero at every \(t\). For the equality apply (IG3) for fixed \(t\)
to the disk algebra function \(p(w)(B(sw)^j-t^j)\).
Along any sequence \(s\uparrow1\) this gives weak convergence to
zero in \(C(\mathbb T)\) by bounded convergence against finite
measures. Convex combinations of the \(l_s\) have arbitrarily
small uniform norm, by Hahn–Banach separation. Convexity of
squared norm gives the requested approximation for \(t^jJ^{-1}p\)
using the same combinations of the sections. Approximate the
corresponding disk algebra functions by polynomials. Finally
\(P_E p=p-B P_+(\bar B p)\), with \(P_+(\bar B p)\) a polynomial,
and \(P_E p\) ranges over a dense subspace of \(E\). Apply the
preceding approximation at \(j\) and \(j+1\). This proves (IG4).
The constants for density can depend on \(b\), without any
appearance in the division norm.

## 3. The inverse and the two possible orderings

The precise operator input is a bounded analytic column
\(Y_i(z): E\to E^m\) with
\[
    F(z,\mathcal W(q_i(z)))Y_i(z)=I_E,\qquad
                         \|Y_i\|_\infty\le C.                    \tag{IG5}
\]
It suffices to establish this for polynomial rows with gap and
norm bounds adjusted by fixed factors. If \(B\) satisfies (IG1)
and \(q_i(\mathbb D)\subset\mathbb D\), this is [021, Theorem B].

For any \(B\), a constant \(q_i=a\in\mathbb D\) gives (IG5) by
[021, Section 3]. The map
\[
          e\mapsto J\big(\sqrt{1-|a|^2}(1-\bar a t)^{-1} e\big)
\]
intertwines the adjoints of multiplication in \(w\) with the
adjoints at \(a\). Tensor with \(H^2_z\), use product Hardy division
and then the one-variable lifting proved in [021]. For \(|a|=1\)
take bounded weak analytic limits from the interior, using the
operator norm continuity of \(\mathcal W\). This proof does not
need finite dimension. For the disk of radius \(r<1\), use the
partition of [021, Section 4] on \(\beta_{a_i}\circ q_i\) with
oscillation small in terms of \(r\) and the constant inverse bound.
Two points of an ordinary disk of radius \(r\) at the origin
have pseudohyperbolic distance at most their Euclidean distance
divided by \(1-r^2\). The fixed-parameter inverse therefore works
by the small perturbation in [021, (6)] on a neighborhood of each
label. The correction in [021, Section 5] applies since the
pointwise commuting inverse is given by disk division in \(w\)
evaluated at \(\mathcal W(q_i(z))\). For a polynomial row it can
be chosen in the disk algebra, by dilation and uniform correction.
All spaces are separable. For the integral correction one can also
apply the scalar integral matrix entrywise on finite compressions.
The uniform bound on pairings extends to the whole operator and
the equation holds weakly. The final bounded weakly analytic
operator is analytic in norm by the Cauchy formula.

Suppose now that \(q=q_i\) is a nonconstant finite Blaschke product
satisfying (IG1), and \(B\) is arbitrary. Let \(E_q=K_q\),
and let \(\mathcal Z(s)\) denote multiplication by \(z\) in the
\(q\) coordinates. The row multiplier on \(H^2_z(E)\) in (IG5)
becomes, by this Wold transformation in the first coordinate,
\[
               F\big(\mathcal Z(s)\otimes I_E,
                        I_{E_q}\otimes\mathcal W(s)\big)
             \quad\text{on }H^2_s(E_q\otimes E).                \tag{IG6}
\]
On the other hand (IG6), after exchanging the tensor factors, is
the row on \(H^2_w(E_q)\) given by
\(F(\mathcal Z(B(w)),w)\). The identities follow for polynomials
using the uniformly convergent series for the matrices on the
unit circle, and extend to the bidisk algebra by approximation
in the boundary multiplier representation. The second row has
an analytic right inverse by [021, Theorem B] with the coordinates
interchanged. Hence (IG6), and so the first row, has a uniformly
bounded right inverse on Hardy space. Apply the one-disk lifting
of [021, Section 3] in \(z\) to obtain (IG5). This last step matters
since the interchanged inverse need not commute with \(z\).

The second alternative of Section 1 also holds if \(q_i\) is a
locally uniform limit of such finite products with fixed
\(\epsilon\). Indeed \(\mathcal W(q_i^{(n)}(z))\) converges locally
in operator norm. Take weak locally uniform limits on a countable
dense set of pairings in (IG5), extend by the uniform bound and
pass to the row identity.

## 4. Arbitrary powers in the grouped paraproduct

In the inner paraproduct note, keep exactly the operator \(T\)
of (N6), with the smooth cutoff equal to 1 on
\((-\infty,1/16]\) and 0 on \([1/2,\infty)\). For shifts \(S^d\)
in \(t\) write \(\Delta_d T=T S^d-S^d T\), using bilateral output.
One has
\[
 \|\Delta_{d_1}\cdots\Delta_{d_s} T h\|_2
 \le C_s\|L\|_\infty
 \left(\sum_{j\ge0}\|h_j\|^2
         \prod_{\ell=1}^s
              (d_\ell/(1+j+d_\ell))^2\right)^{1/2}.              \tag{IG7}
\]
The empty case is exactly (N6). At step \(s>0\) on the input
\(d_*=\max d_\ell\le(1+j)/(64s)\), shift the output indices back by
the total increment. As for (U5), integrate the \(s\)-th derivative
of \(\beta((i+1+u)/(j+1+u))\) on the increment box. On its support
\(i+1\asymp j+1\) by the margin \(1/16\) in \(\beta\). After
dividing by the factors on the right the amplitude has uniformly
bounded derivatives in rescaled dyadic variables. To use smooth
extensions on a full box, on an intersecting dyadic block
\(M\le j+1<2M\) we have \(\sum d_\ell\le M/32\). Extend slightly
to \(j+1\ge 3M/4\), where the comparability still holds. The
block Fourier expansion of (N6) gives the bound, with bounded
overlap of output blocks before undoing the common shift.
On the complementary input remove one largest commutator and
use induction on the original and shifted input. Its discarded
factor is at least \(1/(64s+1)\), and shifting the input only
decreases the remaining weights. This proves (IG7).

Apply (U6)–(U8) to vector coefficients (take norms in the Hardy
partial sums) and then use (N1). Thus the same operator
\(\mathcal T_B\) is bounded on analytic inputs for all positive
sums of products of a bounded number of factors
\[
                        |B(w)^{d_\ell}-c_\ell|^2,\qquad
                         |c_\ell|\le1,\quad d_\ell\ge1.            \tag{IG8}
\]
As in GW, the estimates on analytic \(w\)-inputs hold fiberwise
at almost every fixed \(z\). The same exceptional set works for
all powers and centers.

## 5. Division and the compatible traces

For a scalar polynomial \(h(z,w)\), let \(H_0(z,t)\) be its
\(E\)-valued section from Section 2. With
\(R(z,t)=F(z,\mathcal W(t))\), start with polynomial \(F\)
and define successively
\[
       U_i(z,t)=Y_i(z)H_{i-1}(z,t),\qquad
       H_i=(H_{i-1}-R U_i)/(t-q_i(z)),\quad
       Q_i=\prod_{\ell\le i}(t-q_\ell(z)).
\]
The numerator vanishes on \(t=q_i(z)\) by (IG5). The sections
extend in \(t\) to a common neighborhood of the closed disk and
are bounded there uniformly in \(z\) for each fixed test, shrinking
the neighborhood finitely many times if needed. This follows from
the difference quotient formula along the segment from \(q_i(z)\)
to \(t\), using the Cauchy bound on a larger disk. They are also
analytic in \(z\). In particular all \(H_i\) represent analytic
product Hardy functions. The norm relations (GW6) hold in \(E\)
pointwise on the two circles, using
\(\|R(z,t)\|\le1\) by scalar disk multiplier norm and (IG5).
Use \(Q_0=1\). In section notation the solution is
\[
       \sum_{i=1}^k Q_{i-1} U_i
           + Q_k J^{-1}\mathcal T_B (J H_k).                    \tag{IG9}
\]
On the allowed singular fibers take the last summand to be zero.

The squared norm for a single positive law at fixed \(z\) is the
integral of the squared section norm against
\[
      \frac{\prod_{i\in J_0} P_{\lambda_i}(t)\,dm(t)}
           {\int P_b(v)\prod_{i\in J_0}P_{\lambda_i}(v)\,dm(v)}
\]
where \(J_0\) is the chosen subset of centers. For the singular
law it is the squared section norm at \(q_i(z)\) divided by
\(P_b(q_i(z))\). These identities are (IG3) on polynomials
and pass to limits. In the positive law, (GW4) gives the required
sum of products in (IG8) after multiplication by \(|Q_k|^2\).
Consequently (IG9) obeys exactly the fiber estimates of GW
and the equation by telescoping. The denominator displayed above
is at least \(4^{-|J_0|}\prod_{i\in J_0}(1-|\lambda_i|)\), since
\(\int P_b=1\); (GW5) remains valid.

For clarity, membership in the common closure follows by two
different approximations. The summands before the last are
bounded analytic in \(z\) and extend to a larger \(t\)-disk with
a bound there for the individual test. Approximate in
\(L^2_z(C(\mathbb T;E))\) by polynomials in \(t\) with coefficients
finite sums of \(z\)-polynomials times fixed vectors, using
Taylor truncation and then ordinary \(H^2_z(E)\) approximation.
For any section \(H\) this norm dominates the supremum over the
allowed laws up to a factor \((\min P_b)^{-1/2}\). Apply (IG4)
to get actual bidisk polynomials. For the last summand first
approximate \(J^{-1}\mathcal T_B (J H_k)\) in product Hardy norm
in \((z,t)\) by \(E^m\)-valued polynomials. Multiply by \(Q_k\):
the errors go to zero simultaneously by (GW5) and are zero
on singular fibers. Each such multiplied polynomial can be
approximated by the first procedure. No boundary value of
\(\mathcal T_B (J H_k)\) at \(t=q_i(z)\) is needed. The denominator
\(\min P_b\) only affects how close to take the approximations.

This proves the polynomial case. The Neumann series (GW8) acts
on this common completion and all the individual completions.
As in GW, localization in \(z\) and countably many parameter
choices in a larger aperture give the all-width bound for a.e.
\(z\) for target 1. At singular fibers the trace is the limit
of the same polynomial sequence in the specified measures.
This finishes the claim in Section 1.

The full two-inner-function matrix problem (IG5) remains open
here when neither side satisfies any of the stated assumptions.
Neither the grouped paraproduct estimate nor a quotient Hardy
estimate has been used as a substitute for (IG5).

