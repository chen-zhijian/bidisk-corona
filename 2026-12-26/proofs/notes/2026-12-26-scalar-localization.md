# Scalar localization on the limiting null space

Working note, 26 December 2026. Notation, (P1)–(P15) and references are from
[Frequency projections](2026-12-26-physical-projections.md). Assume throughout
that \(S_z\le1\) for the indicated length and gap. The consequences for a
nonzero limiting null space are conditional on failure.

## 1. A commutation estimate

Fix \(p=z,w\) or \(zw\) and work in its Wold model, with a sequence (P1).
Let \(g\) be any scalar bidisk algebra function of norm at most one.
Write \(A=A_g,\ Y=M_g^*X,\ D=D_g\) in the model.
Then \(Y\) satisfies (P1) by adjoint commutation.
The map \(J X=(X(0),X')\) is unitary onto \(W\) plus the analytic subspace of
\(L^2(\ell\,dA;W)\), where \(\ell(b)=\log(1/|b|^2)\).
Write \(\Pi\) for its analytic projection in the second component.

Suppose \(\theta\) is smooth in the open disk, \(|\theta|\le1\).
Use the dyadic Whitney boxes of [098, Section 5], or their angular
subdivisions by fixed factors. Suppose that
\[
 (1-|b|)|\nabla\theta(b)|\le C,\qquad
 \{\text{boxes meeting }\operatorname{supp}\nabla\theta\}
            \text{ have packing constant }\le C.               \tag{L1}
\]
A fixed inner disk is immaterial, with the same derivative bound there.
These bounds may depend on a fixed tolerance but must be independent of the
sequence. The function \(\theta\) may vary. Write
\[
            V_\theta X=J^{-1}(0,\Pi(\theta X')) .
\]
Then, uniformly for the above \(g,\theta\),
\[
          \|M_g^* V_\theta X-V_\theta M_g^* X\|=o(1).            \tag{L2}
\]
In particular \(V_\theta X\) satisfies (P1), by applying (L2) to all
entries of the fixed-length row \(F\).

To prove (L2), use a unit test function \(f\in H^2(W)\).
The pairing of the left difference against \(f\), in row-times-column
order, is
\[
 \int_{\mathbb D}\ell\,\bar\theta
       (X'^*(Af)'-Y'^* f')\,dA
   =\int_{\mathbb D}\ell\,\bar\theta\,
             \partial\big((\bar\partial D) f\big)dA,              \tag{L3}
\]
since \(\bar\partial D=X'^*A-Y'^*\).
The left integrand without \(\bar\theta\) is absolutely integrable
by Green and Cauchy–Schwarz.
First compute on \(|b|<R\) using \(\ell_R=\log(R^2/|b|^2)\).
Integrating \(\partial\) by parts, the outer boundary vanishes. At
zero excise a disk and use \(r|\log r|\to0\). There are two terms,
\[
  -\int\ell_R(\partial\bar\theta)(\bar\partial D)f\,dA,\qquad
        \int\frac{\bar\theta}{b}(\bar\partial D)f\,dA .           \tag{L4}
\]
On \(|b|\ge1/2\) the first is bounded in modulus by
\[
 C_1 \left(\int_{\operatorname{supp}\nabla\theta}
           \ell(\|X'\|^2+\|Y'\|^2)dA\right)^{1/2}
      \left(\int |\nabla\theta|\,\|f\|^2dA\right)^{1/2}=o(1).
\]
Here \(\ell_R|\nabla\theta|\le C_1\) there, and
\(|\nabla\theta|dA\) has bounded Carleson norm by (L1).
Use [098, Lemma 2] on both singular vectors. The compact disk costs
\(o(1)\) by (P3), the uniform bound on \(f\) on compact subsets, and
integrability of \(\ell\).

Integrate the second term by parts in \(\bar\partial\).
The center term is bounded by \(\|D(0)\|\|f(0)\|\).
The outer boundary term tends to zero for each test as \(R\uparrow1\)
by \(\|D(R\cdot)\|_2\to0\) and the bound on \(f\).
The remaining integral is bounded by
\[
              \int_{\mathbb D}
              \frac{|\nabla\theta|}{|b|}\|D\|\,\|f\|dA=o(1).
\]
Indeed use (P7) on a compact disk, and off it use the Carleson
embedding for the maximal norm of \(D\) and the Hardy norm of \(f\).
The resulting bound is uniform after taking the radius limit
for each test. This proves (L2).

## 2. From the projected derivative to a multiplication operator

For the same \(\theta\),
\[
            J V_\theta X=(0,\theta X')+o(1)                     \tag{L5}
\]
in the full weighted space. In fact the kernel of \(\Pi\) is
\((1+b\bar t)/(1-b\bar t)^3\). The absolute kernel restricted to
pseudohyperbolic distances larger than \(r\) has norm tending to zero
as \(r\uparrow1\), by the weighted Schur test in [098, Section 12].
On the rest, \(\theta(t)\ne\theta(b)\) implies that \(t\) lies in
a fixed hyperbolic enlargement of the boxes in (L1). For fixed \(r\)
such enlargements are covered by boxes of bounded packing constant
depending on \(r,C\), since their sizes are comparable and each has
boundedly many neighbors. Apply [098, Lemma 2] on those inputs to the
kernel with the additional factor \(\theta(t)-\theta(b)\).
First let the sequence index tend to infinity and only then let
\(r\uparrow1\). This proves (L5).

The same conclusions hold for **any** bounded scalar disk analytic
\(a\) of norm at most one used as \(\theta\), or its conjugate, uniformly
in \(a\). For fixed tolerance use [021, Section 4] to approximate \(a\)
uniformly by \(\sum c_i\theta_i\), \(|c_i|\le1\), by choosing a value of
\(a\) from each support. To see the packing in (L1) for these smooth
approximants, use the actual construction there. The changed boxes of
the dyadic labeling occur in the exceptional family or on thickened
edges of stopping rectangles. For a stop of length \(l\), boxes along
its bottom-to-top vertical edges have total length at most \(C l\)
by a geometric sum. Those meeting the horizontal edge cost \(C l\).
For a testing arc of width \(b\), sum this estimate over the stops
of length at most a fixed multiple of \(b\) in a fixed enlargement.
The larger stops have vertical boundary points on a common dyadic
grid of spacing comparable to \(b\), so within the enlargement only
boundedly many such vertical lines are counted. Exceptional boxes
and their fixed subdivisions have the packing proved in [021].
The smooth approximation therefore has (L1) for fixed tolerance.
The errors introduced in (L2) and (L5) are bounded by a constant
times that tolerance, which can now decrease to zero.

## 3. Normality

Take a free ultraproduct of the test spaces, and let
\(\mathcal K=\ker (M_{F_j}^*)_{\mathcal U}\) be the closed subspace
of classes with adjoint errors tending to zero along the ultrafilter.
The preceding estimates pass to this setting by their sequential
uniformity, or by extracting violating subsequences.
On \(\mathcal K\), the operators
\[
 \pi(g)=(M_{g_j}^*)_{\mathcal U}|_{\mathcal K}
\]
for bounded bidisk scalar algebra sequences commute and form a
conjugate-linear unital representation. For each sequence
\(a_j\) in the disk algebra unit ball, **\(\pi(a(p))\) is normal**,
and its adjoint commutes with every \(\pi(g)\).
Indeed (P9) identifies it under \(J\) with multiplication by \(\bar a\)
on the derivative image of \(\mathcal K\). By (L2), (L5) this image is
also invariant under multiplication by \(a\). Thus the image reduces
this normal multiplication operator. Equations (L2) and (L5) give the
commutation for the adjoint as well. These statements hold
simultaneously for all three coordinates \(p=z,w,zw\).

Consequently the \(C^*\)-algebra on \(\mathcal K\) generated by all
the disk actions for these three choices is commutative and lies in
the center of the \(C^*\)-algebra generated by the bidisk actions.
For a more general \(\theta\) in (L1), (L2) and (L5) show that
\(V_\theta\) acts on \(\mathcal K\) by pointwise multiplication in
the indicated derivative model, and it and its adjoint commute with
all the analytic actions. This by itself does not put \(V_\theta\)
in the generated algebra for an arbitrary nonanalytic \(\theta\).

The conclusion about disk sequences is stronger than normality of
fixed coordinate powers. It still leaves a gap for a general sequence
of bounded bidisk functions. No uniform approximation of that unit
ball by a bounded number of separated products is implicit here.

## 4. A one-coordinate degree bound on a moving tail

For a sequence \(N_j\ge1\), abbreviate \(N=N_j\) and use \(p=z\).
Write \(E_N\) for the operator \(U^N T^N|_{\mathcal K}\) in the
ultraproduct, as distinct from a measurable set in (P11).
By (P12)–(P14) this is a central orthogonal projection, equal to
\(\pi(z^N)^*\pi(z^N)\), and \(E_{kN}=E_N\) for fixed integers \(k\ge1\)
by (P3). On \(E_N\mathcal K\), multiplication by \(z^{kN}\)
is the inverse of \(\pi(z^{kN})\). In particular it preserves
singularity there. These assertions have direct sequential readings.

Suppose \(g_j\) is a sequence of scalar bidisk algebra functions of norm
at most one, polynomial in \(z\) of degree at most \(C N_j\).
There is no restriction on its dependence on \(w\).
Then **\(\pi(g)E_N\) is central** in the generated \(C^*\)-algebra.
For any fixed length row \(G\) with this degree restriction and
\(\delta\le |G|\le1\) on the bidisk, one has
\[
                \|\pi(G)x\|\ge\delta\|x\|\quad (x\in E_N\mathcal K),  \tag{L6}
\]
where \(\pi(G)x\) denotes the column of the adjoint actions.

Here are details about increasing multiplicities in this assertion.
For any sequence of finite direct sums of the individual test spaces,
use the null space \(\mathcal K'\) formed with the componentwise row
adjoints. A uniform bounded linear estimate whose error is \(o(1)\)
on unit singular sequences applies collectively in squared norm.
Indeed, for each fixed tolerance it is valid with that tolerance on
unit inputs of sufficiently small adjoint error, along the given
sequence or ultrafilter. For any remaining components the sum of their
squared input norms is bounded by the total squared adjoint error
divided by the fixed error threshold squared.
This applies to (P3), (P12), (P14), (P9) for scalar functions and
(L2), (L5) with component-dependent scalar functions. Hence on
\(\mathcal K'\) a diagonal list of scalar disk functions of \(w\)
acts normally and commutes, as does its adjoint, with all componentwise
scalar bidisk actions. A diagonal list of disk rows of fixed length with
pointwise lower bound \(\delta\) acts with this same lower bound by
(P10). For (L2) on varying functions use its uniformity at fixed
tolerance, then take that tolerance to zero.

Fix an integer \(k\ge1\) and put \(L=kN\). For the \(L\)-th roots
\(\omega_l\) of unity let
\[
 b_l(z)=\frac{1}{L}\sum_{a=0}^{L-1}(\bar\omega_l z)^a,\qquad
             Bx=(M_{b_l}^*x)_l .
\]
On \(|z|=1\), \(\sum |b_l|^2=1\) by the finite Fourier identity.
Thus \(B\) is contractive, and it is isometric on \(E_N\mathcal K\)
since \(x\) there lies in \(z^L\mathcal H\) up to \(o(1)\) and
\(M_{b_l}^* x=\bar b_l x\) on that range. It maps this tail into the
corresponding tail in \(\mathcal K'\), by adjoint commutation and
\(E_{(k+1)N}=E_N\) (strip \(L+N\) powers first). It intertwines all
\(\pi(h)\) with the repeated diagonal actions.

On this latter tail its adjoint is \(v\mapsto\sum_l b_l v_l\).
To verify the assertion and the reverse intertwining, write this
expression as
\[
            \sum_l M_{\widehat b_l}^* U^L v_l,\qquad
            \widehat b_l(z)=z^L\overline{b_l(z)}\quad (|z|=1).
\]
The sum of the adjoint actions is contractive, by pointwise
Cauchy–Schwarz for the adjoint column of multipliers.
It preserves singularity by commutation with \(M_F^*\), as \(U^L\)
on the tail does by (P12). The expression is in the tail also directly,
since multiplication by each \(b_l\) preserves \(z^N\mathcal H\).
On that tail \(U^L\) commutes with all adjoint actions as the inverse
of \(T^L\). This proves the reverse intertwining on \(\mathcal K'\).
All statements about a tail in this paragraph refer to its
ultraproduct subspace, with fixed \(k\).

Let \(D_g\) in this paragraph alone denote the diagonal list of
actions for \(g(\omega_l,w)\) on this latter tail. Uniformly,
\[
                  \| B\pi(g)-D_g B\|\le C_1\sqrt{(1+C)/k}.       \tag{L7}
\]
In fact the squared left side is bounded by
\(\sup\sum_l |b_l(z)|^2|g(z,w)-g(\omega_l,w)|^2\) on the torus.
Writing \(d_l\) for angular distance, use
\(|b_l|\le\min(1,C_2/(L d_l))\) and
\(|g(z,w)-g(\omega_l,w)|\le\min(2,CN d_l)\)
by Bernstein. There are boundedly many points per interval of length
\(1/L\) in the distance variable. Summing up to distance
\(1/((1+C)N)\) and beyond gives \(O((1+C)/k)\), with a trivial
constant bound for small \(k\).

The compression \(B^* D_g B\) on \(E_N\mathcal K\) commutes with
every adjoint action and its adjoint by both intertwinings and
normality of the diagonal disk action. Taking \(k\to\infty\)
in (L7) proves the centrality claim, using that \(\pi(g)E_N\)
itself belongs to the generated algebra. Applying (L7) componentwise
and the disk lower bound proves (L6).

## 5. Radial dilations of the original row

Let \(0\le r_j<1\) be arbitrary and put \(N_j=\lceil 1/(1-r_j)\rceil\).
With the same conventions as above, the column action of
\(F_r(z,w)=F(r_j z,w)\) has central entries and satisfies
\[
  \boxed{\quad \delta^2 E_N\ \le\ \pi(F_r)^*\pi(F_r)\
                          \le\ E_N .\quad}                     \tag{L8}
\]
In particular the cutoff is attained by the support projection of a
radially rescaled row, uniformly over the scale.

On the tail, approximate \(F_r\) uniformly to tolerance \(\eta>0\)
by a polynomial in \(z\) of degree at most \(C_\eta N\),
retaining the bidisk norm bound. For example convolve in the first
angle with the normalized square of a Fejér kernel, whose first
absolute angular moment is \(O(1/L)\) at order \(L\).
This follows by bounding the normalized square by
\(C L(1+L|\theta|)^{-4}\). The derivative of \(F_r\) in that
angle has norm at most \(C N\) by Cauchy's estimate.
Use (L6) with gap \(\delta-\eta\), then decrease \(\eta\) to zero.

On \((I-E_N)\mathcal K\) the assertion is \(\pi(F_r)=\pi(F)=0\).
If \(N\) is bounded that subspace is zero, by (P3).
Otherwise take \(L=\lfloor\eta N\rfloor\ge1\), for a fixed
\(0<\eta<1\). The vector is supported in degrees \(<L\) up to
\(o(1)\) by (P3). Apply a smooth cutoff in the **first coordinate**
to \(F\), equal to one on frequencies up to \(L\), zero above \(2L\),
with bounded convolution norm (a de la Vallée Poussin mean suffices).
The part removed from \(F\) and its radial dilation is divisible by
\(z^L\), hence its adjoint vanishes on those low Wold degrees.
The norm of the difference of the two retained parts is
\(O(L(1-r))=O(\eta)\) by Bernstein. This proves the assertion.
The reasoning applies on each subsequence where \(N\) is bounded
or tends to infinity and hence in the ultraproduct.

The corresponding conclusion with the roles exchanged holds for
\(F(z,r_j w)\). For simultaneous radial dilations \(r_j,s_j\)
the support in (L8) becomes the union
\(E_N^z+E_M^w-E_N^z E_M^w\), \(M=\lceil1/(1-s_j)\rceil\).
Use the tail argument in either coordinate, and on the intersection
of the low subspaces replace one dilation at a time.
These are central projections and the fixed lower gap on their
union is unchanged.

The radial support identities are statements for **every sequence**
of radii on the limiting null space. They do not give norm continuity
there along a sequence of paths reaching the outer boundary. A unit
vector can split between complementary cutoffs and its squared output
norm can have an intermediate value.
