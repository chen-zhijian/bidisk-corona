# Domination by one exact moment law

26 December 2026. Both tracks. This applies to arbitrary
closed ideals and also to the semigroup algebra in (3).
It concerns the **first norm** moment tolerance, not the
quadratic tolerance in (QMS1). No slice endpoint assumption.

Let \(A\) be a unital uniform algebra of continuous functions
on a compact metric space \(X\), \(I\) a proper closed ideal.
Measures are probabilities unless indicated. Set
\[
 {\cal P}_I=\{\sigma:\sigma\perp I\},\quad
 {\cal P}_{I,d}=\{\nu:|\int h\,d\nu|\le d\int |h|\,d\nu
                                      \quad(h\in I)\},\quad
 C_I(f)=\sup_{\sigma\in{\cal P}_I}\int f\,d\sigma .
\]
Write \(C_I(L)=C_I(\mathbf1_L)\) for Borel sets. The parameter
\(0\le d<1\) gives
\[
          \beta=\frac{2}{\pi}\arcsin d,\qquad
          \alpha_*=1-\beta,\qquad p_*=1/\beta
\]
with \(p_*=\infty\) at zero.

## 1. A single law, and the critical set bound

For any \(\nu\in{\cal P}_{I,d}\) and any \(1<p<p_*\)
there exists **one** \(\sigma\in{\cal P}_I\), allowed to
depend on \(p,\nu,I\), with
\[
  \boxed{\quad
      \nu\ll\sigma,\qquad
      \left\|\frac{d\nu}{d\sigma}\right\|_{L^p(\sigma)}
          \le C_{p,d}=\frac{1+d}{1-d/\sin(\pi/(2p))} .
      \quad}                                                     \tag{DEL1}
\]
For \(p\ge2,\ pd\le c_0\) one may replace the right side by
\[
                           1+C p d^2                           \tag{DEL2}
\]
with absolute constants. In particular at \(p=2\) in this
range the centered ratio has second norm at most \(C d\).
There is also the following **endpoint** estimate, now with
a supremum over the exact laws for each individual set:
\[
 \boxed{\qquad
   \nu(L)\le \frac{1+d}{1-d}
      \left(\frac{1+\alpha_*}{2\alpha_*}\right)^{\alpha_*}
        C_I(L)^{\alpha_*},\qquad L\text{ Borel}.
       \qquad}                                                  \tag{DEL3}
\]
In particular the leading constant in this set estimate
tends to one as \(d\to0\). The exponent cannot be increased
in general, and strong \(L^{p_*}\) in (DEL1) fails in general
for \(0<d<1\).

### Positive majorants and sector powers

The exact laws exist. For example a character vanishing on
\(I\) has a norm-one extension to \(C(X)\) with value one
at one, hence a representing probability. For continuous
\(f\ge0\) and \(a>C_I(f)\) one can choose
\[
                       Z\in a+I,\qquad \Re Z>f .               \tag{DEL4}
\]
Otherwise separate the affine real subspace from the open
cone \(f+C(X)_{++}\) in the real continuous functions.
The resulting nonzero positive functional annihilates
\(\Re I\) and after normalization contradicts the choice
of \(a\). Functions of \(Z\) holomorphic on the open right
half-plane used below belong to \(A\) and are congruent
modulo \(I\) to their values at \(a\). Indeed one disk
centered at a sufficiently large positive real number,
of radius strictly smaller than that center, contains
\(Z(X)\) and \(a\) in its interior. Use Taylor series there.

By first norm duality there is a complex measurable \(e\)
with \(|e|\le d,\ (1-e)\nu\perp I\). Take
\(\alpha=1-1/p\), so \(\cos(\alpha\pi/2)>d\). For
\(\Re z>0\),
\[
       \Re z^\alpha\ge(\Re z)^\alpha,\qquad
       \Re z^\alpha\ge\cos(\alpha\pi/2)|z|^\alpha .
\]
The first follows from concavity of \(\log\cos\) on the
argument interval. Thus
\[
 \begin{split}
  (1-d/\cos(\alpha\pi/2))\int f^\alpha d\nu
    &\le\Re\int (1-e)Z^\alpha d\nu\\
    &=a^\alpha\Re\int(1-e)d\nu\le(1+d)a^\alpha .
 \end{split}
\]
Taking \(a\downarrow C_I(f)\) gives
\(\int f^\alpha d\nu\le C_{p,d}\, C_I(f)^\alpha\).

Here is why this yields a **single** law. Require
\(\int f d\sigma\ge C_{p,d}^{-1/\alpha}
(\int f^\alpha d\nu)^{1/\alpha}\) for all nonnegative
continuous \(f\). For a finite list the inequalities are
simultaneously feasible on the compact convex set of exact
laws. Indeed, by real separation it suffices to check
nonnegative linear combinations. For \(0<\alpha<1\) the
positive functional \(f\mapsto(\int f^\alpha d\nu)^{1/\alpha}\)
is superadditive on the cone, by normalizing the summands
to value one and using concavity, with zero terms harmless.
Apply the last displayed estimate to the combined test.
Compactness gives the assertion for all \(f\). Using
\(f=|g|^{1/\alpha}\) gives the dual \(L^p\) norm by density
of the continuous functions. This proves (DEL1).

### Quadratic improvement for small d

Take \(a=1\) by scaling the majorant, and write
\(\gamma=(1+\alpha)/2,\ r=\alpha/\gamma,\ W=Z^\gamma\).
For \(p\ge2\) one has \(2/3\le r<1\). The scalar inequality
\[
  1-r+r\Re W-(\Re Z)^\alpha\ \ge\
          \frac{c}{p}\frac{|W-1|^2}{1+|W|}                    \tag{DEL5}
\]
holds pointwise. To check it put \(t=|W|,\ u=|\arg Z|\),
\(x=(\Re Z)^\gamma=t(\cos u)^\gamma\).
The real tangent gap \(1-r+rx-x^r\) is at least
\(c(1-r)(x-1)^2/(1+x)\). On \([0,2]\) integrate the
second derivative \(r(1-r)x^{r-2}\) from one. Above two
use the gap at two and the derivative
\(r(1-2^{r-1})\ge c(1-r)\) there.
In addition
\[
 \Re W-x=t\{\cos(\gamma u)-(\cos u)^\gamma\}
                              \ge c(1-\gamma)t u^2 .
\]
Indeed the derivative of the difference in braces is
\(\gamma[(\cos u)^{\gamma-1}\sin u-\sin(\gamma u)]\).
Integrating the second term of the nonnegative split
\(((\cos u)^{\gamma-1}-1)\sin u+
                  \sin u-\sin(\gamma u)\)
on \(0\le u\le\pi/4\) gives the asserted quadratic bound
there and a constant multiple of \(1-\gamma\) thereafter.
Finally \(|W-x|\le C t u\), \(x\le t\), and both
\(1-r,1-\gamma\) are comparable to \(1/p\).
This proves (DEL5).

Write \(A_0=\int |W-1|^2/(1+|W|)\,d\nu\) and
\(D_0=\int |W-1|d\nu\). Then
\(D_0^2\le A_0(2+D_0)\), so \(D_0\le 2\sqrt{A_0}+A_0\).
Since \(W-1\in I\), integrating (DEL5) bounds the desired
mean by \(1+dD_0-c A_0/p\). For \(pd\le c/2\) this is
at most \(1+C p d^2\) by maximizing a quadratic in
\(\sqrt{A_0}\). Rescale and apply the same single-law
argument as before.

### At the critical exponent

Write \(\alpha=\alpha_*,\ \eta=(1-\alpha)/(2\alpha)\).
Take a compact set \(L\) and \(a>C_I(L)\). There is a
continuous nonnegative majorant of \(\mathbf1_L\) whose
exact-law supremum is strictly below \(a\). For instance
use a sequence of continuous functions decreasing to
the indicator. The closed sets of exact laws on which
their integrals are at least \(a\) decrease to the empty
set by compactness and bounded convergence. Take (DEL4)
for this majorant, and put
\[
                          T=\frac{Z}{1+\eta Z}.
\]
Pointwise on \(X\), \(\Re[(1-e)T^\alpha]\ge0\). In fact
for right half-plane \(t\),
\[
       \Re t^\alpha-d|t|^\alpha
             \ge (1-d)\frac{\Re t}{|t|^{1-\alpha}} .
\]
For \(0\le u<\pi/2\), the ratio
\((\cos(\alpha u)-\cos(\alpha\pi/2))/\cos u\) is at
least its value at zero. Write it as the weighted mean
of \(\alpha\sin(\alpha v)/\sin v\) over
\([u,\pi/2]\) with weight \(\sin v\). This integrand is
nondecreasing since \(v\cot v\) is nonincreasing.

On \(L\), \(\Re Z\ge1\), so
\[
      (1+2\eta)\Re T\ge 1+\eta(1+\eta)|T|^2 .
\]
Minimizing the resulting bound for \(\Re T/|T|^{1-\alpha}\)
over \(|T|>0\) gives \((1+\eta)^{-\alpha}\), attained
at \(|T|=1/(1+\eta)\), with the case \(\eta=0\) immediate.
Integration now gives
\[
    (1-d)(1+\eta)^{-\alpha}\nu(L)\le
       (1+d)(a/(1+\eta a))^\alpha .
\]
Let \(a\downarrow C_I(L)\) and use inner regularity of
\(\nu\) for Borel \(L\). This proves (DEL3).
For sharpness use the last example of Sector estimates
on the disk with \(I=zA(\mathbb D)\). The only exact law
is Haar and the density has size comparable to
\(|x|^{-\beta}\) at angle zero. Thus the mass of a short
centered arc is comparable to its length to the power
\(\alpha_*\). The same example on the bidisk is obtained
by adjoining a constant boundary coordinate and looking
at the first marginal for \(I=zA\).

## 2. Simultaneous relative rectangles at the original gap

Use the setting of (SEM1) and write \(U=\beta_b(z)\),
\(V=\beta_c(w)\). If \(F Y=U^n,\ \|Y\|_\infty\le B\),
\(\epsilon B=d<1\), take **any** \(u\ge0\) continuous with
\(UVu\in A\) and the normalized tilt \(\nu\) as there.
Then
\[
           (1-\bar U^n E Y)\nu\perp U^{n+1}V A ,
\]
by cancellation, since \(UVu\) is analytic.
Consequently (DEL1)–(DEL3) apply with this product ideal.
In particular, with \(C_d\) the constant in (DEL3),
\[
 \boxed{\quad
  \nu(L\times M)\le C_d
       \left((n+1)\int_L P_b\,dm_1+\int_M P_c\,dm_1
                                                    \right)^{\alpha_*}.
       \quad}                                                   \tag{DEL6}
\]
Use (SRB1) of
[Sharp rectangles](2026-12-26-sharp-rectangle-bounds-for-product-ideals.md)
for the exact laws. This includes \(u=P_bP_c\), regardless
of the size of the normalizer. The estimate holds with the
roles of the coordinates interchanged. More generally an
inner delay \(D\), an inner tilt factor \(T\) with \(Tu\in A\)
and \(FY=D\) give the exact ideal \(DT A\) for the comparison
law, with the same constants. For a fixed \(u\) a single
comparison law in (DEL1) controls all sets at its exponent.
At \(u=1\) one may omit the tilt factor.

There is a version with **joint** constraints. Suppose
\(U=z,\ V=w\), and \(F Y_z=z^n,\ F Y_w=w^k\) with both
costs at most \(B\). A first norm tolerance on the
**sum** \(z^n A+w^k A\) does not follow by a triangle
inequality on arbitrary decompositions at those same
powers. The next note treats the required simultaneous
estimate separately.

## 3. Exact inverse cost after a moment restriction

For the original pointwise test \(\mu\), take any \(I\)
with \(\mu\in{\cal P}_{I,d}\). In (DEL1) use its single
law \(\sigma\), let \(q=p/(p-1)\). For **every** algebra
column \(G\),
\[
     1\le C_{p,d}
        \left(\|1-FG\|_{L^q(\sigma)}
                          +\epsilon\|G\|_{L^q(\sigma)}\right).
                                                                  \tag{DEL7}
\]
Indeed integrate \(1=(1-FG)+FG\) against \(\mu\), replace
\(F\) by \(E\) in the last term and use Hölder. Thus if
\(\epsilon\) is the reciprocal full inverse cost, and there
is an inner delayed solution costing \(o(1/\epsilon)\),
one may restrict to a probability with the exact delayed
moments and retain a fraction tending to one of the full
cost for exact inverses. This holds even in a norm
\(L^{q_j}\) with \(q_j\downarrow1\), by taking
\(p_j\to\infty,\ p_j d_j\to0\). The law may depend on
that choice. This statement does not substitute the slice
ideal for an unbounded delay.

