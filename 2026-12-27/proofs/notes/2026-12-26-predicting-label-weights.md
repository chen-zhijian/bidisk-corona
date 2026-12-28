# Predicting label weights from first-coordinate stops

26 December 2026. Assume (19), strictly positive polynomial
test densities, \(S_z\le1\) at the original length and gap,
and use \(U,\sigma_t,b_t,\zeta\) as in
[Ordered samples](2026-12-26-order-on-conditional-fiber-samples.md)
and [Changing the law](2026-12-26-changing-the-law-of-the-label.md).
The assertions refer to sequences of tests. Let \(\mathcal F_s\)
be the Brownian filtration. For a scalar circle function \(a\)
write \(P_-a\) for its strictly negative Fourier projection and
\[
 \Delta_t a=a(\zeta)-\mathbb E[a(\zeta)\mid\mathcal F_{\sigma_t}],
 \qquad
 {\cal N}(r)=
     \sup_{G\in A^m,\ \|G\|_{L^2(\mu)}\le1}
                \left|\int r\,F G\,d\mu\right| .
\]
The conditional expectation is Poisson evaluation at the
stopping point, even though the stop depends on the testing law.

## 1. A necessary condition and a converse

Let \(r=r(\zeta,w)\) be an arbitrary moving complex weight
with \(|r|\le1\), and put
\[
          a_t(\zeta)=\int_{\{U\le t\}}r(\zeta,w)d\mu_\zeta(w).
\]
Then
\[
    {\cal N}(r)=o(1)\quad\Longrightarrow\quad
    \sup_{0<t<1}\|\Delta_t P_- a_t\|_2=o(1).                    \tag{PLW1}
\]
Set \(\sigma_t=0\) if \(t\le x(0)\). For **real** \(r\)
the projection \(P_-\) may be dropped. There is no
requirement of a constant conditional mean.

The converse holds under the following approximation property.
For \(I_j=((j-1)/k,j/k]\) let
\[
        c_j(\zeta)=k\int_{U\in I_j}r(\zeta,w)d\mu_\zeta(w).
\]
Suppose
\[
  \lim_{k\to\infty}\limsup_{\rm tests}
      \left\| r-\sum_{j=1}^k c_j(\zeta)\mathbf1_{\{U\in I_j\}}
                                                      \right\|_2=0.
                                                                  \tag{PLW2}
\]
Then it suffices in (PLW1) to have convergence at **each fixed
rational** level in \((0,1)\). For instance (PLW2) holds for
any fixed finite sum of bounded moving coefficients of \(\zeta\)
times fixed square-integrable functions of \(U\), provided
the resulting weight is bounded by one. It also holds with
a common modulus of continuity in \(U\) for weights depending
only on \(\zeta,U\).

In particular, for a fixed \(0\le a<b\le1\), with \(|c|\le1\)
and \(c\) allowed to change with every test,
\[
   \boxed{\quad
   {\cal N}(c(\zeta)\mathbf1_{\{a<U\le b\}})=o(1)
    \quad\Longleftrightarrow\quad
   \|\Delta_v P_- c\|_2=o(1)
             \quad\text{for every fixed } a<v<1 .
   \quad}                                                       \tag{PLW3}
\]
There is no restriction at the lower endpoint itself.
For \(c=\bar\zeta^{\,n}\), \(n\ge1\) moving, the right
side means precisely
\(\mathbb E(1-|b_v|^{2n})=o(1)\) for each such \(v\).
The same condition works for \(\Re\zeta^n\).

## 2. Why the negative frequencies are predicted

Let \(Z\in H^2(\mathcal W)\) represent the analytic orthogonal
projection of \(\bar r\) in the physical space. Then
\(\|Z\|\le1\), and \(\|M_F^*Z\|={\cal N}(r)\) in Wold
notation. We need the uniform estimate
\[
                  \int\|Z(\zeta)\|^4dm(\zeta)\le 2.             \tag{PLW4}
\]
Indeed take the conditional pairings of \(\bar r\) with the
wandering functions. This gives a measurable vector \(f(\zeta)\)
of norm at most one since the conditional wandering map is
an isometry. The common null set can be chosen using a
countable dense family. Then \(Z=P_+f\) by the definition
of the Wold coefficients. For polynomial \(f\),
\(P_+\|Z\|^2=P_+(Z^* f)\), since \(Z^*(f-Z)\) has only
negative frequencies. For real functions the full squared
norm is at most twice the squared norm of their nonnegative
projection. Thus \(\int\|Z\|^4dm\le2\int\|Z\|^2dm\le2\).
Use Fejér means and Fatou for general \(f\).

Take any stopping time \(\sigma<T\), \(b=B_\sigma\), and
use common filters \(Q_b\) from (P2) of
[Physical projections](2026-12-26-physical-projections.md),
sufficiently slow for both singular vectors \(1,Z\).
By the first line of (P4),
\[
                  \mathbb E\|A_{Q_b}(\zeta)Z(\zeta)-Z(b)\|^2=o(1)
                                                                  \tag{PLW5}
\]
uniformly over these stops. To verify the averaging, the
terms \(m_b,n_b\) in (P4), for \(Z\), have expectations
\(\|Z\|^2,\|M_F^*Z\|^2\) by the conditional exit law.
Use Cauchy–Schwarz and the slow budget choice. Also
\(\mathbb E\|(I-A_{Q_b}(\zeta))X(b)\|^2=o(1)\)
by the half-disk inequality at the constant input, or
(TM1) and its proof. The same is true with \(A_{Q_b}^*\)
in place of \(A_{Q_b}\), since we can use (16) to make
\(Q_b\) uniformly close to the real segment. The difference
of the operator and its adjoint is bounded by twice the
imaginary uniform bound, by compression of multiplication.
This also holds fiberwise, as follows by the conditional
pairings. All filters may be chosen Borel as in (OSF3).

It follows that
\[
       \mathbb E\left|X(b)^*Z(\zeta)-X(b)^*Z(b)\right|^2=o(1).
                                                                  \tag{PLW6}
\]
Indeed insert \(A_{Q_b}\) on \(Z\), use (PLW5), and use
(PLW4) with Cauchy–Schwarz on the error. The adjoint
difference on \(X(b)\) is uniformly bounded in norm and
small in second mean, hence small in fourth mean. This
argument does not assume that \(Z\) is bounded pointwise.

Fix rational \(0<t<1\). With \(Y_t\) the Wold function
of \(R_t\) in (OSF11), we have
\(\mathbb E\|Y_t(\zeta)-X(b_t)\|^2=o(1)\), as in (LE4)
of [Labels and energy](2026-12-26-labels-and-derivative-energy.md).
Here \(\|Y_t(\zeta)\|\le1+o(1)\). In conditional pairings,
\[
 \overline{a_t(\zeta)}=Y_t(\zeta)^*f(\zeta)+o_{L^2(dm)}(1),
 \qquad
 P_+\overline{a_t}=P_+(Y_t^* Z)+o_{L^2(dm)}(1).
\]
The first error uses the bound on \(r\) and (OSF11).
The second identity uses that \(Y_t^*(f-Z)\) has only
strict negative frequencies. If the filters in (PLW5)
are slower than the original ones for \(U\), (PLW6)
is unchanged since \(X(b_t)\) is intrinsic. By (PLW4)
and (PLW6), \(Y_t^*Z\) is within \(o(1)\) in second
mean of the variable \(X(b_t)^*Z(b_t)\), measurable at
\(\sigma_t\).

For a scalar \(u\in L^2(dm)\), conditional variance at
any stopped point splits orthogonally between \(P_+u\)
and \(P_-u\). Indeed after subtracting the respective
Poisson values, the cross term integrates to zero by
the mean value formula for a product of two analytic
Hardy functions, after conjugating the negative part.
Consequently \(\|\Delta_t P_+u\|_2\le\|\Delta_t u\|_2\).
Apply this to \(Y_t^* Z\) and conjugate to obtain (PLW1)
at each rational level. For real \(a_t\) the two variance
terms are equal. For uniformity use
\(\|a_t-a_s\|_\infty\le|t-s|\) by conditional uniformity
of \(U\), and \(\|\Delta_t u\|_2\le\|\Delta_s u\|_2\)
for \(s\le t\) by ordering of the stopping times. A fixed
rational grid and the bound \(t\) near zero suffice.

## 3. Testing a predictable coefficient

For fixed rationals \(0<v<w\le1\) suppose \(|c|\le1\) and
\(\|\Delta_v P_-c\|_2=o(1)\). Then
\[
              {\cal N}(c(\zeta)\mathbf1_{\{v<U\le w\}})=o(1).
                                                                  \tag{PLW7}
\]
For the part \(P_+c\), use the same fourth-norm bound as
in (PLW4), and replace the indicator by \(R_w-R_v\)
with \(R_1=1\). The difference tends to zero in fourth
norm by boundedness and (OSF11). Hence the product error
tends to zero in second norm. The replaced product is
analytic in the closure, but we need its pairing against
\(FG\) with \(G\) of unit second norm. In detail, (19)
permits this multiplier: first test polynomial \(G\) and
approximate \(P_+c\) in \(H^2\) by polynomials. The bound
on the integrated error is
\[
  \left|\int E(P_+c)(R_w-R_v)G\,d\mu\right|
       \le (2+o(1))\rho\,\|P_+c\|_2\|G\|_{L^2(\mu)}
\]
by conditional Cauchy–Schwarz and then Cauchy–Schwarz on
the circle. This also gives the result by density.

For the other part, replace \((P_-c)(\zeta)\) by
\(C=\mathbb E[(P_-c)(\zeta)\mid\mathcal F_{\sigma_v}]\)
at cost \(o(1)\) in second mean. The fourth norms of
\(P_-c,C\) are bounded by (PLW4) for the scalar projection,
the triangle inequality and Jensen. For either \(j=v,w\)
replace \(\mathbf1_{\{U\le j\}}\) by \(\bar V_{b_j}\)
when \(j<1\), or keep 1 at \(j=1\). In this replacement
\(C\) can first be clipped at any large fixed bound, using
(OSF6) for the clipped part. For the remainder, the squared
conditional norm in \(w\) of either factor is at most one
for almost every terminal point given the path. Thus the
second norm cost of the remainder is at most twice the
second norm of the tail of \(C\), uniformly small. It
follows that the replacement error after multiplication
by \(C\) is \(o(1)\) in second mean.
Use the difference of the two tails \(1-\bar V_{b_j}\),
using zero for the final tail. Given the path through
\(b_j\), (OSF7) bounds the resulting integral against
\(FG\) by
\((\tau+\rho)|C|\|G\|_{L^2(\mu_{b_j})}\).
Averaging costs at most \((\tau+\rho)\|C\|_2\|G\|_{L^2(\mu)}\)
by the conditional exit law. This proves (PLW7).

## 4. The approximation step

Fix \(k\). By (PLW1) at fixed rational points and the
ordering of the stops, each \(P_-c_j\), \(j<k\), has
prediction error \(o_k(1)\) at \(j/k\), using a difference
of two prefixes and \(a_0=0\). Apply (PLW7) to \(c_j\)
on the **next** interval \(I_{j+1}\), and put zero on
the first interval. For this new sum \({\cal N}=o_k(1)\).
It approximates \(r\) in the iterated limit of (PLW2).
Indeed first approximate \(r\) to fixed tolerance by a
sum for some fixed grid \(k_0\). Taking bin averages
and shifting them right by one bin is a contraction from
\(L^2(\mu)\) to \(L^2(\mu)\) by conditional uniformity.
On the fixed \(k_0\) sum the averaging and shift change
values only within \(2/k\) of its endpoints, with
absolute error at most two. Let \(k\to\infty\) after the
test limit and then decrease the tolerance. The functional
\({\cal N}\) is Lipschitz in the second norm by \(|F|\le1\).
This proves the converse. For (PLW3) note
\(a_t=|[0,t]\cap(a,b]|c\), which proves both directions.

The condition (PLW2) cannot be suppressed in this proof.
Oscillations within the label or a dependence on \(w\)
invisible in these integrals need separate control. The
criterion identifies some allowed and forbidden changes
to bad tests. Its hypotheses do not include unrestricted
quadratic approximation as a conclusion.

## 5. Real probability changes and a counterexample

Let \(0\le r\le C\) with \(\int r\,d\mu_\zeta=1\) a.e.,
for fixed \(C\). With (PLW2) the following three assertions
are equivalent, after harmless constant rescaling of the
statements for weights in the unit ball:
\[
 \begin{array}{ll}
 {\rm (i)}&{\cal N}(r)=o(1),\\
 {\rm (ii)}&\|\Delta_t a_t\|_2=o(1)
                  \text{ at each fixed interior rational }t,\\
 {\rm (iii)}&\text{there are regular polynomial laws }\nu
           \text{ satisfying (19) for the same }F
                   \text{ with }\|\nu-r\mu\|_{\rm TV}=o(1).
 \end{array}                                                     \tag{PLW8}
\]
Sections 1–4 prove the equivalence of (i),(ii). The implication
(i) to (iii) is (ACB5) of
[Average errors](2026-12-26-converting-average-errors-to-conditional-bounds.md).
For (iii) to (ii), use common slow filters at the old hit
\(b_t\). By (OSF3) for the new law the terminal conditional
mass \(\int q_{b_t}\,d\nu_\zeta\) is within \(o(1)\) in
first mean of \(x^\nu(b_t)\), which is measurable at that
stop. By variation convergence, boundedness of \(r\), and
(CLL2) in the old law the same mass equals \(a_t(\zeta)+o(1)\)
in first mean. All compared masses are bounded, so also in
second norm. This proves (ii). In particular the equivalence
avoids testing an unrestricted column directly against a
variation difference, which would not be justified.

Here is a counterexample to (ii) implying (i) without (PLW2),
on **any** sequence of tests being considered. Take an index
\(j\) with \(\int |F_j|^2d\mu\ge\delta^2/m\), and set
\[
     d_N(\zeta,w)=w^N F_j(\zeta,w),\qquad
     r_N=1+\tfrac14\left(\Re d_N-\int\Re d_Nd\mu_\zeta\right).
\]
This density has conditional mean one and lies between \(1/2\)
and \(3/2\). For each individual test the Riemann–Lebesgue
lemma in the absolutely continuous \(w\)-fibers and dominated
convergence give
\[
 \left\|\int_{\{U\le t\}} d_N\,d\mu_\zeta\right\|_{L^2(dm)}
             \to0,\qquad \int d_N^2d\mu\to0
                                  \quad(N\to\infty).
\]
The first convergence is uniform in \(t\) by a finite grid
and conditional uniformity. Take \(N\) sufficiently large
for each test, giving \(a_t=t+o_{L^2}(1)\) uniformly.
But the column \(w^N e_j\) gives
\[
       {\cal N}(r_N)\ge\left|\int r_N d_N\,d\mu\right|
                        \ge\delta^2/(8m)-o(1).
\]
Since this column is bounded by one, (iii) also fails.
Thus the prediction condition alone cannot control
arbitrarily fine changes of measure, even with upper and
lower density bounds. This example is conditional on the
original sequence. It is not a counterexample to corona.

