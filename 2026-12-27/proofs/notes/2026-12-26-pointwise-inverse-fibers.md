# Why smooth pointwise inverse fibers cannot give one more disk lift

26 December 2026, a negative result for a proposed proof technique.
It concerns the two-list test of [034, §§1–3] and the prospective
use of the convex extension in [002, §§2–4] for an **inverse**
constraint. The examples here have very easy corona solutions.
References in brackets are in the
[December 24 collection](../../output/pdf/bidisk-corona-2026-12-24/proof-map.md).

## 1. The lifting property

Fix \(0<\delta<1\) and the shell \(D=\{q\in\mathbb C^{1\times2}:
\delta<|q|<1\}\). The solutions of \(qG=1\) form an affine complex
line. In a local holomorphic chart write \(G=b(q)+J_q h\), with
\(q b(q)=1\) and \(J_q=(-q_2,q_1)^{\mathsf T}\).
Changes of \(h\) between charts are holomorphic translations.

Suppose a proposed rule assigns a closed allowed set \(K_q\) in
each solution line. Assume its boundaries form a nonempty \(C^3\)
real hypersurface \(\mathcal M\) proper over \(D\), with a defining
inequality \(\rho(q,h)\le0\) locally for the allowed side and
\(\rho_h\ne0\) at every boundary point. Proper means that over
compact subsets of \(D\) the boundary graph is compact. In particular
the hypotheses include smooth families of closed disks of finite
positive radii, with arbitrary smooth centers in the solution lines.

Consider the following weak requirement. Take a small pair of affine
disks
\[
             Q(t,w)=q+\epsilon w e_j+t e_i,\qquad i,j\in\{1,2\},
\]
where \(\epsilon>0\) is small, \(w\in\overline{\mathbb D}\) and
\(t\) is in a sufficiently small open disk about zero. The whole
image stays in a single chart in the shell. Given a disk algebra
function \(h_0(w)\) with
\((Q(0,w),h_0(w))\in\mathcal M\) on \(\mathbb T\), require a
local holomorphic \(H^\infty_w\)-valued lift \(h(t,\cdot)\)
through \(h_0\), with values in the allowed sets on the \(w\)
circle almost everywhere for each small complex \(t\). It suffices
to require this only for \(h_0\)'s close to a constant boundary
point, with their boundary images in a single defining neighborhood.

**Claim (PF1).** No such rule has this lifting property, even if
the radius in \(t\) may depend arbitrarily on all the data. Convexity
of the allowed sets is unnecessary. The condition only involves
the boundary in the second variable, as for the last variable in
a lexicographic list. In particular the result concerns induction
that must continue *every* such choice. It does not exclude
a procedure selecting a smaller set of admissible histories by
a condition on entire functions.

## 2. Analytic tangent vectors forced by saturated columns

At a boundary point write
\[
  P_i(q,h)=-\rho_{q_i}/\rho_h,\qquad
  X_i=\partial_{q_i}+P_i(q,h)\partial_h .                         \tag{PF2}
\]
These are the unique complex tangent lifts of the indicated base
directions. A lift as above necessarily has
\[
       \partial_t h(0,w)=P_i(Q(0,w),h_0(w))
                                      \quad\text{a.e. on }\mathbb T .
\]
Indeed differentiate the defining inequality at its maximum zero
in the two real directions in \(t\). One may use a common full
measure set for a countable dense set of \(t\)'s and the power
series in \(t\) with coefficients in \(H^\infty\), uniformly
summable on smaller disks. In particular the right side has no
negative Fourier coefficient in \(w\).

Fix any \((q,h_*)\in\mathcal M\). There are small attached disks
for \(Q(0,w)=q+\epsilon w e_j\) with
\[
        h_0(w)=h_*+\epsilon P_j(q,h_*)w+o(\epsilon)                \tag{PF3}
\]
uniformly on the circle. To see this in detail use the real Banach
space of complex \(W^{1,2}(\mathbb T)\) functions \(u\) with no
negative coefficients and real constant coefficient. Put
\(h_0=h_*+u/\rho_h(q,h_*)\). The map
\[
 (\epsilon,u)\longmapsto
 \rho(q+\epsilon w e_j,h_*+u/\rho_h(q,h_*))
\]
takes values in real \(W^{1,2}\) near zero and is continuously
differentiable by the chain and product rules and the embedding
in continuous functions. For example Taylor's formula followed by
one angular differentiation bounds the remainder in this norm by
a constant times the squared perturbation on a small ball, using
the \(C^3\) bound. The derivative in \(u\) at zero is \(2\Re u\),
an isomorphism by keeping the positive Fourier part and half the
constant. The implicit function theorem and differentiation in
\(\epsilon\) give (PF3). The analytic boundary functions are in
the disk algebra, for example by Cauchy–Schwarz on coefficients.

In the identity after (PF2) take the coefficient of \(\bar w\)
on the right. Its first variation in \(\epsilon\) is
\[
         \partial_{\bar q_j}P_i+\overline{P_j}\,\partial_{\bar h}P_i
                         =\bar X_j P_i \quad\text{at }(q,h_*).
\]
This tangential derivative is independent of the local extension
of \(P_i\) off the hypersurface. The coefficient vanishes for every
small \(\epsilon>0\), hence \(\bar X_jP_i=0\) for all \(i,j\).

## 3. Global consequence of tangency

The last relations and their conjugates give
\([X_i,\bar X_j]=0\). The bracket \([X_i,X_j]\) is vertical,
of type \((1,0)\) and tangent to \(\mathcal M\), hence zero since
\(\rho_h\ne0\). Thus the four real vector fields
\(X_i+\bar X_i,\ \mathrm i(X_i-\bar X_i)\) commute. They project
onto the four coordinate fields on the base. Their short flows
through every point give a local section of \(\mathcal M\)
with \(\partial_{\bar q_i}h=0\), uniquely determined by the
initial value. These statements are intrinsic by uniqueness in
(PF2).

Such sections continue along every piecewise smooth path in
\(D\). The lifted ordinary differential equation uses the four
fields with the real base velocities as coefficients. It cannot
escape the compact part of \(\mathcal M\) over the path. Local
flow uniqueness gives agreement of the germs on continuation.
Since \(D\) retracts to a three-sphere, it is simply connected,
so continuation yields a global holomorphic column \(G\) with
\(qG(q)=1\) on \(D\). Equivalently, subdivide a fixed contraction
of a loop into small rectangles and use the commuting local
flows over each rectangle. Compactness over the homotopy gives
a common local chart size after a finite cover.

This is impossible already by the constant coefficient on product
tori. The mean of each \(q_i G_i(q)\) is independent of the two
positive radii in the shell by local Cauchy deformation and
connectedness of the region of radii. Choose the other radius
strictly between \(\delta\) and 1 and the \(i\)-th radius small.
Then that mean is zero by the disk mean property in \(q_i\).
Their sum would have mean one. This proves (PF1).

## 4. An explicit affine test for the circular rule of [016]

In the affine balls of [016, (3)] the center is \(q^*/|q|^2\)
and the radius in column norm is \(M|q|\sqrt{1+|q|^2}\).
Take \(Q(t,w)=(a(w)+t,0)\), \(a(w)=A+B w\), with \(A,B>0\),
\(A-B>\delta,\ A+B<1\). The first entry of a solution is forced
and the second is bounded by
\(M|a+t|\sqrt{1+|a+t|^2}\).
Choose \(c>0,\ d\in(0,1)\) such that
\(c^2(1+d^2)=1+A^2+B^2,\ c^2d=AB\).
These exist by solving the quadratic for \(c^2\) and taking its
larger root. At \(t=0\) take the second entry
\(u_0=M a\,c(1+d w)\). This is invertible and saturates the
bound on the circle. A lift \(u(t,w)\) would require
\[
 \frac{\partial_tu(0,w)}{u_0(w)}
      =\frac{1}{a(w)}+\frac{\overline{a(w)}}{1+|a(w)|^2}.
\]
The second term is \((A w+B)/(c^2(1+d w)(w+d))\).
It has a nonremovable pole at \(-d\). Indeed \(B=Ad\)
would give \(c^2=A^2\) and contradict the first equation.
The right side therefore cannot be the boundary of a bounded
analytic disk function. This is an explicit failure through a
particular column for every \(M>0\). The column with second
entry zero works on the entire bidisk after rescaling \(t\)
to a small disk. The example leaves the prescribed-value result
of [016] at a *single point* intact.
