# Holomorphic selection of a power at different angular depths

26 December 2026. Approximation and endpoint tracks.
Use the closed-bidisk bounds \(\delta\le|F|\le1\) for a row
of length \(m\) in \(A=A(\mathbb D^2)\). Let \(\gamma\in(0,1)\)
be any exponent allowed in (11) of
[Moving fibers](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex)
at fixed positive slack. Under \(S_z\le1\) one may take any
fixed positive \(\gamma<1\), changing the constant.

Use the measures, stopping arcs, leaf depth \(k=k(z,w)\)
and crowding ratio \(Q\) of
[Stopping arcs](2026-12-26-stopping-arc-division.md).
In the torus case assume a bounded density with respect to
product Haar, with no uniform bound. In the curve case
assume the second marginal is Haar. Both assumptions hold
in the polynomial point reduction (PC1) followed by
Theorem 1 of the live supplement at sufficiently large \(N\).
For the second marginal this follows also by exact quadrature
in \(z\) at fixed \(w\) with degree \(<N+1\).

## 1. The adaptive estimate

Take \(b>2\gamma\) and \(\epsilon>0\). Put
\[
 \mathcal E_b(\ell)=\sup_{\lambda\in\mathcal P_0}
     \int(1+\ell)^b(1+\log(1+\ell))^{1+\epsilon}\,d\lambda .
\]
For an origin probability \(\nu\) in
either class and any continuous nonnegative function
\(\ell\) on the distinguished boundary one has
\[
 \boxed{\quad
 FY=1,\quad
 \|Y\|_{L^2(\nu)}\le C_{b,\epsilon}\left[
   \mathcal E_b(\ell)^{\gamma/b}
   +\|(k-\ell)_+\|_{L^2(\nu)}+\|\log^+ Q\|_{L^2(\nu)}
                        \right].\quad}                           \tag{HS1}
\]
Here \(Y\in\mathcal H_\nu^m\) and constants can depend on
\(m,\delta,\gamma,b,\epsilon\). The supremum really is over **all**
origin probabilities. In particular it is not estimated
by the single moment under \(\nu\).

There is a useful alternative if the second marginal is
Haar, even without the other moment conditions. For every
nonnegative measurable \(\ell(w)\), every \(\epsilon>0\),
one has
\[
 \begin{split}
 FY=1,\quad \|Y\|_{L^2(\nu)}\le C_\epsilon\bigg[
  &\left(\int_{\mathbb T}(1+\ell)^{2\gamma}
                   (1+\log(1+\ell))^{1+\epsilon}\,dm_1\right)^{1/2}\\
  &+\|(k-\ell(w))_+\|_{L^2(\nu)}
                   +\|\log^+Q\|_{L^2(\nu)}\bigg].               \tag{HS2}
 \end{split}
\]
The same estimate works if \(\ell\) depends on \(z\) and its
marginal too is Haar. The choice of direction for constructing
the stopping arcs is kept fixed. For example the leaves may
have one depth \(k(w)\) per fiber and arbitrary depth from
fiber to fiber. If \(\log^+Q\) stays bounded in quadratic
mean, any uniformly bounded \(b\)-moment of \(k(w)\), with
\(b>2\gamma\), suffices for one budget. Under \(S_z\le1\)
this allows **any fixed positive** power moment. The
equation is exact in the analytic closure.

## 2. A simultaneous family of true solutions

Use \(H_z,H_w,B,D\) and \(B_j\) from (SA3).
For \(l=1,2,\ldots\), put \(L=2^{l+2}\) and
\(R_l=\sum_{j\ge l} B_j\). Then
\[
           W_l=z^L(H_w-D R_l),\qquad F W_l=z^L                 \tag{HS3}
\]
is in product \(H^2\). It is analytic in \(w\) by the
formula and in \(z\) by using \(H_z+D(B-R_l)\), since all
retained negative frequencies of \(B-R_l\) have magnitude
at most \(2^l\). There is a uniform constant \(C\) with
\[
 \frac1{|I|}\int_I \exp(c X_k(z,w))\,dm_1(z)\le C,\qquad
 X_k=\sup_{l\ge\max(k,1)}|R_l|,\qquad |I|\ge2^{-k}              \tag{HS4}
\]
for almost every \(w\), all \(k\ge0\).

Here are details of the maximal assertion. Use (SA5) with
\(h=1\) so the corresponding tails are just \(R_j\),
including \(R_0\). For \(l\ge k\), \(R_l\) is the smooth
high frequency part of \(R_{k'}\), with \(k'=\max(k-3,0)\):
the multiplier for the removed terms is a fixed smooth
low cutoff rescaled to \(2^l\), on the negative frequencies.
Choose a dyadic partition made by differences of nested
cutoffs so this is literal, including the fixed low terms.
Then \(X_k\le C(|R_{k'}|+\mathcal M_z R_{k'})\).
The average of \(|R_{k'}|\) on every arc of length at least
\(2^{-k}\) is bounded by (SA5), since at most three bounded
bands separate \(k'\) from \(k\). For \(z\in I\), averages
in the maximal operator on arcs of length \(\ge |I|\) are
therefore bounded. The shorter ones use only \(3I\).
For each \(q\ge2\), the \(L^q\) maximal bound has an absolute
constant independent of \(q\), by the \(L^2\) bound and
\(L^\infty\) contraction. Thus (SA5) on \(3I\), adding at
most three bounded bands if needed, gives
\(\|X_k\|_{L^q(I,dm_1/|I|)}\le Cq\). Expanding the exponential
or using integer moments proves (HS4).

On the curve use the cutoff \(T\) through \(M=N+1\) as
in Section 3 of the stopping arc note. Replace \(W_l\) by
the restriction of \(TW_l\) plus the disk inverse times
the restriction of \(z^L-F(TW_l)\). For each \(l\) this
is a legitimate semigroup solution. Indeed (HS4) at zero
gives uniform \(H_z^2\) bounds for almost every \(w\), so
\(TW_l\) is a polynomial in \(z\) with bounded analytic
coefficients in \(w\). The correction before restriction
is bounded analytic and divisible by \(z^{M+1}\) by (HS3).
Substitution into the disk gives the required order past
the conductor. The resulting bounded analytic disk column
lies in the analytic closure on the grid. For instance the
pullback measure has density at most \(M\) with respect to
Haar in \(t\), by the second marginal and the \(M\)-point
fibers, so disk radial approximation with the same
semigroup support suffices. These trace identities use
only countably many bounded \(w\)-coefficients and the
second marginal. The bounds below use
\(X_k\) replaced on the grid by convolution with the
absolute cutoff kernel, evaluated at the nodes.
This version satisfies (SA7) by (HS4). In either setting,
\[
       \|X_{k(z,w)}\|_{L^2(\nu)}
                     \le C(1+\|\log^+ Q\|_{L^2(\nu)})          \tag{HS5}
\]
by (SA6), with the grid convention when appropriate.

For each \(l\) write \(F G_l+z^L H_l=1\) by (11) with
\(\|G_l\|_\infty\le C l^\gamma,\ \|H_l\|_\infty\le C\).
Then \(Y_l=G_l+H_l W_l\), using the corrected \(W_l\) on
the curve, satisfies
\[
             FY_l=1,\qquad
 |Y_l(z,w)|\le C\big(l^\gamma+(k-l)_++X_k(z,w)\big).             \tag{HS6}
\]
For \(l<k\), sum the bounded bands of \(B\) between \(l\)
and \(k\). For \(l\ge k\), use just (HS4). On the curve
the same inequality follows by the absolute kernel estimate
with bounded mass, the uniform disk inverse, and \(|z^L|=1\).
All inequalities hold simultaneously off one null set.

## 3. An analytic partition with summable absolute values

Let \(\alpha>0,\ 0<\theta<1\) with \(c_0=\alpha\theta>\gamma\).
Use a holomorphic \(U\) of positive real part as specified
below. We require boundary values with
\[
      \Re U\ge(1+\ell)^\alpha(1+\log(1+\ell))^{1/\theta}.
                                                                    \tag{HS7}
\]
Put \(V=C_0 U^\theta\), using the branch positive on positive
reals. It satisfies \(\Re V\ge c_\theta |V|\). Choose a fixed
\(C_0\) large enough that
\(\Re V\ge 4(1+\ell)^{c_0}(1+\log(1+\ell))\) on the boundary.
For \(l_i=2^i,\ i\ge0\), take
\[
       A_i=\exp(-V/l_i^{c_0}),\qquad D_i=A_i-A_{i-1},
                 \qquad A_{-1}=0 .
\]
The bounded analytic multipliers \(D_i\) sum to one pointwise
where \(U\) is finite. Their boundary values satisfy
\[
 \sum_i |D_i|\le C,\qquad
 \sum_i l_i^\gamma|D_i|\le C |U|^{\gamma/\alpha},\qquad
                    \sum_i(\ell-l_i)_+|D_i|\le C .              \tag{HS8}
\]
For the first two estimates integrate
\(|V|\exp(-t\Re V)\) on successive intervals
\([l_i^{-c_0},l_{i-1}^{-c_0}]\), with first upper endpoint
infinite. For the second estimate include the weight
\(Ct^{-\gamma/c_0}\) on intervals with \(i\ge1\), and use
\(|V|\ge1\) separately for the first term. The integral is
finite because \(\gamma<c_0\). For \(l_i<\ell\), (HS7) gives
\(|D_i|\le2(1+\ell)^{-4}\). There are at most
\(1+\log_2^+\ell\) such indices when \(\ell>1\), proving the
last estimate. In particular no count of the occupied scales
is lost.

Use \(Y=\sum_{i\ge0}D_iY_{l_i}\). By (HS6)–(HS8),
\[
 |Y|\le C\big(|U|^{\gamma/\alpha}+(k-\ell)_++1+X_k\big) .       \tag{HS9}
\]
The same majorant holds for the series of absolute norms.
Whenever the right side is square integrable, the series
therefore converges in the analytic closure, provided each
multiplier acts there. This will hold in both constructions
below. The equation \(FY=1\) follows by summing the scalar
identity.

## 4. Constructing the majorant

For (HS1) set \(\alpha=b\) and choose \(\theta<1\) so close
to one that \(1/\theta\le1+\epsilon\) and \(b\theta>\gamma\).
For every real continuous \(g\) on the torus,
\[
   \inf\{\Re U(0,0): U\in A,\ \Re U\ge g\}
                =\sup_{\lambda\in\mathcal P_0}\int g\,d\lambda .
\]
Indeed the left side is a finite sublinear functional on
continuous real functions. A supporting linear functional at
\(g\) is positive by testing nonpositive functions and agrees
with origin evaluation on real parts of algebra functions
by testing both signs. Its representing probability belongs
to \(\mathcal P_0\). The opposite inequality follows by
integration. Use this with the right side of (HS7), normalize
the imaginary constant at zero, and allow one unit slack.
Then \(U\in A\) has real part at least one throughout the
closed bidisk, and \(U(0,0)\le2\mathcal E_b(\ell)\).
All multipliers are algebra functions. Since \(p=2\gamma/b<1\),
\[
       \int |U|^p d\nu\le\frac{\Re U(0,0)^p}{\cos(p\pi/2)}
\]
by the sector inequality and origin representation for \(U^p\).
Equations (HS5) and (HS9) prove (HS1).

For (HS2) take \(\alpha<2\gamma,\ \theta<1\) sufficiently
close to \(2\gamma\) and to one respectively that
\(\alpha\theta>\gamma,\ 2\gamma/(\alpha\theta)\le1+\epsilon\).
Let \(U\) be the disk Herglotz integral in \(w\) of the
right side of (HS7). With \(p=2\gamma/\alpha>1\), its boundary
values satisfy
\[
          \int |U|^p dm_1\le C_p
            \int (1+\ell)^{2\gamma}
                  (1+\log(1+\ell))^{2\gamma/(\alpha\theta)}dm_1
\]
by the \(L^p\) bound for harmonic conjugation. We may assume
the last integral finite. The real part agrees with (HS7)
almost everywhere. Each \(D_i\) acts by multiplication on the
analytic closure, since its disk dilations are uniformly bounded
and converge almost everywhere for Haar in \(w\), hence also
for \(\nu\). Use dominated convergence on any fixed vector.
The argument for \(z\) uses its own Haar marginal in this step.
Now (HS5), (HS9) prove (HS2).

The strict distinction between the two moment exponents in
the analytic majorant arguments is needed. Representation at
the origin controls powers strictly below one of a positive
real part function. The one-variable \(L^p\) conjugation bound
was used only strictly above one.

These are conditional-on-scale estimates, with hypotheses
on the data of the test. For measures requiring large depths
on a large part of both marginals they can still be unbounded.
They do not settle the unrestricted approximation or either
strictness problem.
