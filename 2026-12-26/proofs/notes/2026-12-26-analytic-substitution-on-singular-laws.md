# Analytic substitution and distance ordering on singular laws

26 December 2026. Assume \(S_z(m,\delta)\le1\) and (DL1) of
[Distance localization](2026-12-26-localization-at-the-distance-to-a-graph.md).
Rows have the original gap on the bidisk. Write \(A_j=A(\mathbb D^j)\)
and \(A=A_2\). We allow **every moving** \(a=a(z,w)\in A\)
with \(\|a\|_\infty\le1\). Set
\[
             u_a=a/w,\qquad d_a=|w-a|\quad\text{on the torus}.
\]
For \(H\in A_3\), write \(H_a=H(z,w,a(z,w))\) and
\(H_w=H(z,w,w)\).

## 1. Statement

For each \(a\) there are Borel indicators \(P_a\) with the
following properties. The errors tend to zero along the tests
uniformly over the indicated choices. All integrals use the
**same** \(\mu\).

* \(P_a\) is approximated in \(L^1(\mu)\) by elements of \(A\)
  of absolute bounded norm. Moreover
\[
           D_F(P_a\mu)+D_F((1-P_a)\mu)=o(1).                    \tag{AT1}
\]
* The complementary part is unchanged by substitution in
  bounded analytic tests, even with the original variables
  retained:
\[
    \sup_{\|H\|_{A_3}\le1}
      \left|\int (1-P_a)(H_a-H_w)\,d\mu\right|=o(1).
                                                                  \tag{AT2}
\]
  In particular \(D_{F(z,a)}((1-P_a)\mu)=o(1)\).
* The full norm of the difference is
\[
    \sup_{\|H\|_{A_3}\le1}\left|\int(H_a-H_w)\,d\mu\right|
                       =2\int P_a\,d\mu+o(1).                    \tag{AT3}
\]
  The test giving the lower bound has values near opposite
  constants on the selected part.
* For every fixed \(C\ge1\) and arbitrary contractions \(a,b\),
\[
    \boxed{\quad
        \mu\{P_a=1,\ P_b=0,\ d_a\le C d_b\}=o(1).
        \quad}                                                  \tag{AT4}
\]
  No ordering is required on the complement of this event.
  Thus where the two distances are comparable, the two
  indicators agree up to vanishing mass.

For a graph \(a=t(z)\), the disk theorem and (AT2) give
\(\int P_a\,d\mu\to1\), as in (DL3). This also holds if
\(F(z,a)\) has any uniformly bounded algebra inverse.
For \(a=w\), \(P_a=0\). We make no assertion that \(P_a\)
is constant for general maps.

## 2. Direct construction at the reciprocal distance

Use \(h,\theta_n,\Phi_n\) and the dyadic index convention
of (DL5). For a fixed integer \(K\ge8\), choose factors as
in (DL2) with
\[
     q_n\in w^{Kn}A,\qquad w^{r_n}(1-q_n)=FJ_n,\quad
     r_1=0,\quad r_n=n\ (n\ge2).                                \tag{AT5}
\]
We fix one default array with \(K=8\) for all maps. At \(d_a>0\)
let \(N_a\) be the least positive dyadic index with \(N_a d_a\ge1\).
It satisfies \(1\le N_a d_a\le2\). Take
\(P_a=\mathbf1_{\{\Re q_{N_a}\ge1/2\}}\), with \(P_a=0\)
at \(d_a=0\). For **any** array in (AT5), including one with
larger fixed \(K\) and its own slow choice of accuracy, we claim
\[
             \int\sum_n h(n d_a)|q_n-P_a|\,d\mu=o(1).           \tag{AT6}
\]

Here are the details. If \(q,\widetilde q\) are two such arrays,
then for \(l=n,2n\), both
\(q_n(1-\widetilde q_l)\) and
\(\widetilde q_l(1-q_n)\) are within \(o(1)\) of \([0,1]\).
For either product \(V_n\) we have
\(\int\sum_n h(nd_a)|V_n|\,d\mu=o(1)\).
Indeed for \(n\ge B\), \(B\) fixed dyadic,
\(\theta_{n/B}(u_a)V_n\) is \(F\) times an analytic column:
use the lift of the complementary factor and cancel the
negative powers by the delay in the first factor. At most
\(2n+2n\) powers are required. The column norms sum to at most
\(C\sup_n(\|J_n\|_\infty+\|\widetilde J_n\|_\infty)\)
pointwise on the torus by (DL5). (DL1) and positivity imply
the estimate first with \(\Re\theta_{n/B}\), then with \(h(nd_a)\)
as in (DL9), including the finitely many small indices by
\(\theta_1\). Only analyticity and contraction of \(a(z,w)\)
were used. In particular this works with \(q=\widetilde q\)
and \(l=n\), proving the corresponding vanishing for the
distance of \(q_n\) to \(\{0,1\}\), since
\(\min(|v|,|1-v|)\le2|v(1-v)|\).

Subtract the two products to get vanishing for
\(|q_n-\widetilde q_l|\) with the same weights. For any fixed
dyadic ratio of the indices, telescope along adjacent indices.
Weights \(h(nd_a)\) change by at most a fixed factor at
bounded ratios. On \(\lambda\le nd_a\le L\), \(N_a/n\) has
only finitely many possible values. Compare with the default
factor at \(N_a\), then use its distance to \(\{0,1\}\).
The two tails cost \(O(\lambda+1/L)\) in total.
This proves (AT6).

By (DL5), (AT6) and the chosen value at \(d_a=0\),
\[
             Q_a=\sum_n\theta_n(a/w)q_n=P_a+o_{L^1(\mu)}(1).
                                                                  \tag{AT7}
\]
Each partial sum is an algebra function of uniformly bounded
norm. The pointwise sums can be replaced by finite sums with
arbitrarily small additional first norm error, separately at
each test. This proves (AT1) by (DL1), including multiplication
by any unit algebra column. More generally a fixed number of
these indicators and their complements may be multiplied
together and used as bounded analytic factors in the integral,
up to \(o(1)\) on uniformly bounded integrands.

## 3. Transport and the sharp norm

The decomposition (AS1) of [Angular sum](2026-12-26-angular-sum-on-any-analytic-graph.md)
applies to \(H_w-H_a\) for the entire unit ball of \(A_3\).
Hold \((z,w)\) fixed as parameters while making the smooth
cutoffs in the **last** variable. Evaluate the result at
\(w,a(z,w)\). The algebraic cancellations still give
\(D_n\in w^{r_n}A\), with
\(|D_n|\le C h(nd_a)\), to arbitrary uniform approximation
by a finite sum. The first index is renamed 1. Insert the
factors \(q_n\) in this sum. The difference is \(F\) times
a column of norm at most \(C\sup\|J_n\|_\infty\).
Pair it with \(1-Q_a\) by bounded partial sums, using (DL1)
and (AT5), to obtain \(o(1)\). The original difference of
the two sums has bounded norm, so the replacement of \(Q_a\)
by \(P_a\) costs \(o(1)\). The remaining sum after insertion
paired with \(1-P_a\) is \(o(1)\) by (AT6).
This proves (AT2). For the assertion about the row use
\(H(z,w,v)=F(z,v)G(z,w)\) and (AT1).

For (AT3) the upper bound now follows. For the lower bound
use finite sums in the three variables
\[
              Q(z,w,v)=\sum_{n\le L}\theta_n(v/w)q_n(z,w).
\]
These are analytic after cancellation. They vanish at \(v=w\),
and can be chosen with \(Q_a=P_a+o_{L^1}(1)\), here denoting
the substitution of the finite sum. On the full tridisk
\(-C\epsilon\le\Re Q\le1+C\epsilon\) by (DL5), the near-real
property and the maximum principle. Their norms have an
absolute bound. Compose with
\[
          v\longmapsto
             \tan\left(\frac{\pi}{2}\frac{v-1/2}{1+2C\epsilon}\right).
\]
The modulus is at most one since the real part of the argument
lies in \([-\pi/4,\pi/4]\). This is a bounded analytic test
with limits \(-1,1\) at \(0,1\) and bounded derivative on
the relevant strip. Thus its integral difference tends to
\(2\int P_a\,d\mu\) up to \(o(1)\). This proves (AT3).

## 4. Ordering on an arbitrary event

For \(J\ge1\) fixed use
\[
      U_n(v)=\frac1J\sum_{j=1}^J(1-\Phi_{2^j n}(v)).
\]
On the disk \(0\le\Re U_n\le1,\ |\Im U_n|\le C/J\).
Indeed \(\Re\Phi_L\) is harmonic with boundary values in
\([0,1]\), and
\(|\Im\Phi_L(v)|\le C h(L|1-v|)\) by the tent difference
estimate at long distances and the derivative bound at one.
Also \(|U_{2n}-U_n|\le C/J\) by telescoping.
If \(n|1-v|\ge1/C\), then \(|1-U_n(v)|\le C'/J\)
with \(C'\) depending only on \(C\).

Take (AT5) with \(K>2^J+4\). The functions
\[
         H(z,w,v)=\sum_n \theta_n(a/w)\,q_n\, U_n(v/w)
\]
are interpreted by finite truncation and bounded convergence.
Every partial sum is analytic on the tridisk by the delay,
uniformly bounded by (DL5), and zero at \(v=w\).
Apply (AT2) for \(b\) and then (AT6) for \(a\). We obtain
\[
       \int (1-P_b)P_a
           \sum_n\theta_n(u_a) U_n(u_b)\,d\mu=o_J(1).           \tag{AT8}
\]
At \(d_a>0\), the sum differs from \(U_{N_a}(u_b)\)
by at most \(C''/J\), because
\(\sum_n h(nd_a)|\log_2(n/N_a)|\le C'''\) and (DL5) holds.
The latter \(U\) has nonnegative real part everywhere and
real part at least \(1-C'/J\) wherever \(d_a\le C d_b\).
At \(d_a=0\) the factor \(P_a\) is zero.
Take real parts in (AT8), pass to the sequence limit at fixed
\(J\) and then let \(J\to\infty\). This proves (AT4).

Thus the ordering uses only a bounded number of algebra
operations per fixed smoothing parameter, with no count of
the angular scales. These are restrictions on a putative
failure sequence at equality. They do not yet rule it out.

