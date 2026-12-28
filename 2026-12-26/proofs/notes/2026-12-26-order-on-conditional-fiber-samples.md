# Ordering independent samples from one fiber

26 December 2026. Conditional on \(s=S_z(m,\delta)\le1\)
and the tests (19) of
[Moving fibers](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex).
The gap and length are fixed on the original parent. Use
a regular test law \(d\mu=dm(\zeta)d\mu_\zeta(w)\), with
positive polynomial density as allowed by smoothing there.
All convergence statements refer to a sequence of such tests.
This is an extension of (20) and
[Physical transport](2026-12-26-transport-of-the-physical-measures.md).
There is no dimension estimate on the Wold multiplicity.

## 1. Statement

There are Borel functions \(U=U(\zeta,w)\) with **exactly uniform**
distribution on \([0,1]\) under \(\mu_\zeta\) for almost every
\(\zeta\). These are single-sample functions, common to all
statements below. For each fixed \(k\ge1\) use the law
\[
       d\Gamma_k=dm(\zeta)\prod_{j=1}^k d\mu_\zeta(w_j),
              \quad U_j=U(\zeta,w_j),\quad F_j=F(\zeta,w_j).
\]
Let \(f\in L^2([0,1]^k)\) be **fixed** and supported on
\(\{t_i>\max_{j\ne i} t_j\}\), with the condition vacuous
for \(k=1\). Then
\[
 \boxed{\quad
    \sup_{\|G\|_{L^2(\Gamma_k)}\le1}
       \left|\int f(U_1,\ldots,U_k) F_i G\,d\Gamma_k\right|
                                                 \longrightarrow0 .
    \quad}                                                       \tag{OSF1}
\]
Here \(G\) ranges over algebra columns in **all** \(k+1\)
variables, and by continuity their analytic closure. The
only row factor required is on the latest sample. The
norm on \(G\) is on the full law. In particular with a fixed
number of samples one may use any ordering event, integrating
against the row on its last coordinate. The events have mass
exactly \(1/k!\) for any specified complete ordering.
The claim allows no arbitrary moving oscillations of \(f\).
It is uniform on compact sets of such \(L^2\) functions.

For comparison, (19) alone gives
\[
  \left|\int (F_1\otimes\cdots\otimes F_k)\,G\,d\Gamma_k\right|
       \le ((1+\rho)^k-1)\|G\|_{L^2(\Gamma_k)} .                 \tag{OSF2}
\]
In this formula use tensor columns. Replace each row by
\(F_j-E_j\), expanding the error and applying the conditional
second norm bound and independence. The remaining term
integrates to zero since for each nonnegative \(l\) the
moments \(\int(F-E) w^l\,d\mu_\zeta\) are bounded analytic
in \(\zeta\) with zero constant by (19), and one can first
test with monomials. This simple argument provides all row
factors together. We prove the single-row assertion below.

## 2. A level is almost determined by the physical point

Use the pure first Wold model and (TM1)–(TM2) with common
error \(\tau\to0\). In particular \(X\) represents the
function 1, \(x_b=\|X(b)\|^2,\ V_b\) is the physical
wandering function of the **constant** vector \(X(b)\), and
\(q_b\) is an indicator. We use
\[
 \begin{gathered}
     \|q_b-V_b\|_{L^2(\mu_b)}\le\tau,\qquad
     \int(1-q_b)|v|^2d\mu_b\le\tau^2\|v\|^2
                         \quad(v\text{ wandering}),\\
     \|X(b)^*A_F(b)-L(b)\|\le\tau,\qquad
     d\mu_b=P_b(\zeta)d\mu,\quad x_0=o(1).                     \tag{OSF3}
 \end{gathered}
\]
Here \(L\) is the bounded analytic row obtained from \(F-E\)
in (TM2). For each fixed wandering function \(v\) the squared
conditional norm equals \(\|v\|^2\) almost everywhere. With
the polynomial density \(X\) is a vector polynomial and the
\(V_b\)'s are in a common finite span for each individual
test, as shown in [Rescaling](2026-12-26-rescaling-a-projection-level.md).
We may take jointly measurable versions. In particular
\(x_\zeta=1\) everywhere on the circle by continuity.

Fix \(0<t<1\). Stop Brownian motion from zero at the first
hit of \(x_b=t\), for tests with \(x_0<t\). Let \(\beta_t\)
be the law of this hit. It is supported in the open disk on
a compact set for the individual test, by continuity at the
circle. Given this point the eventual exit law is \(P_b\,dm\).
In particular
\[
    \int P_b(\zeta)\,d\beta_t(b)=1,\qquad
    \int \Re\frac{1+\bar b c}{1-\bar b c}\,d\beta_t(b)=1
                                                  \quad(c\in\mathbb D).
                                                                    \tag{OSF4}
\]
The second equality is Poisson extension of the first.
One can equivalently use harmonic measures of successive
level domains. In this argument the history of finitely
many hits, in increasing level order, also has conditional
exit law \(P_b\,dm\) given the history through its last hit \(b\).

Draw \(\zeta\) with Haar law, then two independent hits \(b,c\)
given \(\zeta\), each with distribution
\(P_b(\zeta)d\beta_t(b)\) in its own variable, and \(w\)
independently with distribution \(\mu_\zeta\). We claim
\[
                       \mathbb E |V_b-V_c|^2=o(1).             \tag{OSF5}
\]
Here and below wandering functions are evaluated at
\((\zeta,w)\). The estimate is uniform in all admissible
levels. Write \(s_b=1-|b|\). Restrict first to \(s_b\ge s_c\)
and \(|\zeta-c|\le R s_c\) for fixed \(R\ge2\). There
\[
       P_b(\zeta)\le (1+R)^2
                     \Re\frac{1+\bar b c}{1-\bar b c},
\]
since \(|1-\bar b c|\le |1-\bar b\zeta|+R s_b\) and
\(|1-\bar b\zeta|\ge s_b\). For fixed \(b,c\) integrate
\((1-q_c)|V_b|^2\) with \(P_c\,d\mu\) after making this
replacement and dropping the restrictions. Its integral
is at most \(\tau^2 t\) by (OSF3). Thus by (OSF4) the
restricted expectation is at most \((1+R)^2\tau^2\).
On the part \(|\zeta-c|>R s_c\), the integrand has
conditional mean in \(w\) at most \(t\); the probability
is \(O(1/R)\) by the Poisson kernel and (OSF4). As
\(\mathbb E|q_b-V_b|^2\le\tau^2\), it follows that
\[
           \mathbb E\mathbf1_{\{s_b\ge s_c\}}q_b(1-q_c)
                     \le C(R^2\tau^2+1/R).
\]
On **any** event determined by \(\zeta,b,c\), the two
indicator integrals differ by at most \(4\tau\), by
replacing each indicator by the squared modulus of its
wandering function, whose conditional integral is \(t\).
This gives the same bound plus \(4\tau\) for the opposite
mismatch on this half. Interchange \(b,c\) for the other
half. Take \(R\to\infty\) after the sequence limit and use
(OSF3). This proves (OSF5).

Consequently
\[
       W_t(\zeta,w)=\int V_b(\zeta,w)P_b(\zeta)d\beta_t(b),
       \qquad B_t=\mathbf1_{\{\Re W_t\ge 1/2\}}
\]
satisfy \(\mathbb E|B_t-V_b|^2=o(1)\) for a single hit
and its terminal physical point. Indeed use conditional
variance in (OSF5), then round to the nearer indicator
using (OSF3). In particular the conditional mass of \(B_t\)
differs from \(t\) by \(o(1)\) in first mean. The two
extreme levels may use \(B_0=0,\ B_1=1\).

## 3. One exactly uniform label

For any fixed finite increasing list of interior levels,
use the actual successive hits and one terminal point.
The indicators \(B_t\) are nested up to a set of \(\mu\)
measure \(o(1)\): the mismatches for \(q_b,q_c\) on
successive hits cost at most \(4\tau^2\) in (TM4), and
the preceding comparison applies to each marginal. Replace
each \(B_t\) by the union through that level, leaving level
zero empty and level one full. This gives nested sets
\(C_t\) with \(\int|\mu_\zeta(C_t)-t|\,dm(\zeta)=o(1)\)
for each listed \(t\).

On a fiber order its points by the first index of entry into
these sets, then by argument of \(w\) in a fixed half-open
interval. Let \(U\) be the conditional probability of the
part preceding the point. This is Borel by finite integration,
and uniform conditionally by atomlessness on each piece.
The initial segment \(C_t\) agrees, up to null sets, with
\(\{U\le\mu_\zeta(C_t)\}\). Thus for each listed level the
symmetric difference between \(C_t\) and \(\{U\le t\}\)
has total mass \(o(1)\).

Use the first \(j\) interior rational levels in an enumeration,
in increasing order for the hits. Let \(j\to\infty\) sufficiently
slowly that all the preceding comparisons on this list have
errors tending to zero. Finitely many initial tests may use
any conditional uniform label. We have, for **every fixed
rational** \(0<t<1\), with \(b\) its hit,
\[
            \mathbb E|\mathbf1_{\{U\le t\}}-\bar V_b|^2=o(1).
                                                                  \tag{OSF6}
\]
Conjugation is allowed since the indicator is real. Formula
(OSF6) uses the original joint law of that hit and the terminal
physical point. The label itself requires no path once it has
been constructed.

## 4. Conditioning on past samples without losing the budget

For fixed \(b\) we first record the following direct consequence
of (OSF3), for any analytic column \(D\) in the full closure:
\[
  \left|\int(1-\bar V_b)F D\,d\mu_b\right|
                   \le (\tau+\rho)\|D\|_{L^2(\mu_b)}.           \tag{OSF7}
\]
If \(Y\) is its Wold function, the integral equals
\((L(b)-X(b)^*A_F(b))Y(b)+\int E D\,d\mu_b\), by the
conditional boundary pairings and analyticity. Poisson
averaging of the squared norm gives the estimate. One may
start with polynomials and pass by density for fixed \(b\).

Take a rational \(a\in(0,1)\) and rational \(0<t_j\le a\)
for \(j\ne i\). We prove (OSF1) for the box
\[
                   U_i>a,\qquad U_j\le t_j\quad(j\ne i).        \tag{OSF8}
\]
Include all these levels in one increasing list along a
Brownian path, let \(b\) be the hit at \(a\) and \(b_j\)
the hits at \(t_j\). Draw the terminal \(\zeta\) and the
\(k\) independent samples. Replace the box indicator by
\[
            (1-\bar V_b(\zeta,w_i))
                            \prod_{j\ne i}\bar V_{b_j}(\zeta,w_j).
                                                                  \tag{OSF9}
\]
The error is \(o(1)\) in the joint second norm. Indeed
telescope and condition on the hits and exit. All unchanged
factors have conditional second norm at most two in their
own sample by wandering orthogonality, and (OSF6) controls
each changed factor after averaging. This also covers
coincident levels. Multiplication by \(F_i G\) and integration
therefore cost \(o(1)\) uniformly in the full unit budget,
by Cauchy–Schwarz. No second norm of \(|V_b|^2\) is needed.

Fix the history through \(b\). Integrate \(G\) against the
earlier factors in (OSF9) in the variables \(w_j,\ j\ne i\),
using their own \(\mu_\zeta\). This gives a column \(D(\zeta,w_i)\).
For a polynomial \(G\) it belongs to the analytic closure
because each conditional moment
\[
       \int w^l\bar V_c\,d\mu_\zeta(w)
                      =X(c)^* A_{w^l}(\zeta)X(\zeta)
\]
is bounded analytic in \(\zeta\) for fixed \(c\). Bounded
analytic functions of \(\zeta\) are in the closure by the
Haar marginal. The norm of \(D\) in \(L^2(\mu_b)\) is at
most the norm of \(G\) in \(L^2(P_b\,d\Gamma_k)\) by
conditional Cauchy–Schwarz, since each fixed earlier
wandering function has conditional squared norm \(t_j\).
This also proves the assertion by density for algebra columns.

Apply (OSF7) and then average in the history. The squared
budget under \(P_b\,d\Gamma_k\) averages to the original
squared budget by (OSF4). This proves the assertion for
(OSF8). For \(k=1\) the same proof applies, or one may also
use (19) at the full interval. Differences of such boxes
give rational subboxes whose latest coordinate lies above
all the other intervals. Their span is dense in the specified
\(L^2\) subspace by fine equal grids and omission of the
ties. Conditional uniformity and independence give the
exact norm \(\|f(U_1,\ldots,U_k)\|_2=\|f\|_2\), so this
approximation is uniform on the unit budget in \(G\).
This proves (OSF1) and the compact-set version.

In particular one can use arbitrarily many projection
levels to define the ordering, with a limiting statement
for a fixed number of samples. We have not obtained a
common estimate over the whole unit ball of label functions,
or for a growing number of samples. Nor does (OSF1) show
that the original single-sample error is small.

## 5. A bounded analytic realization of the same label

The labels above can be detected by a **single algebra
function** \(U^0\in zA\) such that
\[
     \sup_{\mathbb T^2}\operatorname{dist}(U^0,[0,1])=o(1),
               \qquad \|U^0-U\|_{L^2(\mu)}=o(1).                \tag{OSF10}
\]
In particular for every fixed continuous \(f\) on \([0,1]^k\)
there are bounded algebra functions on the \(k+1\) variables
at distance \(o(1)\) uniformly from the set of values of \(f\),
with second norm error \(o(1)\) on \(\Gamma_k\) from
\(f(U_1,\ldots,U_k)\). Their restriction at \(z=0\) may be
specified to equal \(f(0,\ldots,0)\). Indeed use polynomial
approximation on the real cube and correct the constant term,
then substitute \(U^0(z,w_j)\), passing to finer polynomials
sufficiently slowly.

For the proof take the \(Q_b\) behind (OSF3) with values
within \(o(1)\) of \([0,1]\) on the whole torus. This can
be done from the outset by (16) with a slow accuracy choice,
retaining \(Q_b(b,w)=1\), the half-disk estimate and the
bounds needed in (TM1)–(TM2), using the Borel choices there.
The proof of (20) gives \(\|Q_b-q_b\|_{L^2(\mu_b)}=o(1)\)
uniformly in \(b\). For any fixed rational level \(t\)
define on the torus
\[
                    R_t=\int P_b(\zeta) Q_b(\zeta,w)\,
                                                    d\beta_t(b).
\]
It takes values within \(o(1)\) of \([0,1]\) by (OSF4).
Moreover
\[
        1-R_t\in zA,\qquad
        \|R_t-\mathbf1_{\{U\le t\}}\|_{L^2(\mu)}=o(1).           \tag{OSF11}
\]
Indeed on the circle
\[
              P_b(\zeta)=\frac{(1-|b|^2)\zeta}
                                 {(\zeta-b)(1-\bar b\zeta)}.
\]
Thus \(P_b(1-Q_b)\) extends as an element of \(zA\).
The integral exists there since the hit set is compact
in the open disk in this individual test and the choices
are Borel in the separable algebra. The uniform norm of
the result is controlled by the probability identity,
independently of this compact set. The error estimate
is conditional Jensen using (OSF6), (OSF3) and the
comparison of \(Q_b,q_b\).

Approximating \(u=\int_0^1\mathbf1_{\{u>t\}}dt\) by equal
meshes of interior rationals, use averages of \(1-R_t\) for
\(U^0\), with the mesh tending to zero slowly. This proves
(OSF10). The pole cancellation applies to \(1-Q_b\).
It gives no bounded analytic lift of the average \(R_t\)
through \(F\), since the individual column at \(b\) need
not vanish there.

