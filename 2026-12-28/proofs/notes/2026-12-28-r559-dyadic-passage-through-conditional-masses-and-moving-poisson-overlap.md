# R559. Dyadic passage through conditional masses and moving Poisson overlap

28 December 2026. Endpoint. We give a quantitative first-norm alternative to the all-level argument R093. This works with the absolute moment defect, without a regular base law or a wandering-space hypothesis. It controls the amount of any moving Poisson component in a hard law, and even components dominated by exponentially large multiples of such kernels. Hypotheses on the availability of near-real slice tests are explicit.

## 1. Formulation

Use the closed-bidisk row class \(m,\delta\), a probability \(\sigma\) on the torus, and
\[
                   h=\sup_{\|J\|_\infty\le1}|\int FJ\,d\sigma|.
\]
Assume (VO1) of R555 with \(p=z,\ 0<\epsilon<1/8,\ K\ge1\), and set \(\xi=\epsilon+Kh\). At \(S_z\le1\) we have this for each fixed tolerance with a uniform budget. Write \(\sigma=\sigma_1(dt)\sigma_t(dw)\). Let \(\Pi_c\) be the Poisson law at \(c\in\mathbb D\), and a point mass when \(c\in\mathbb T\).

There is an absolute \(a>0\) with the following property. Given any probability \(\tau=\tau_1(dt)\tau_t(dw)\) suppose its conditional law is a mixture of at most \(d\) probabilities, each dominated by \(\exp(a/\epsilon)\Pi_c\) for its **own** \(c\). The centers, widths, mixing weights and dominated distributions can all vary measurably in \(t\). Then
\[
 \boxed{\qquad
       \|\sigma\wedge\tau\|\le C_{m,\delta}\,d\,\xi^{1/15} .\qquad} \tag{DP1}
\]
There is no dependence on the first marginal of either measure. Comparison can be in the other direction by assuming (VO1) for \(w\). A whole conditional law need not have a finite decomposition for the estimate on a **common part**. For fixed \(d\), on sequences with \(h\to0\) and the uniform budgets at every tolerance, take this limit first and then \(\epsilon\downarrow0\).

The proof will give conditional partitions with the following property. For \(\xi\) sufficiently small one may use an integer \(J\ge2\) comparable to \(\xi^{-1/15}\). Outside first coordinates of \(\sigma_1\)-mass \(O_{m,\delta}(1/J)\), there are at most \(2J\) functions \(Q_l(t,\cdot)\) in the disk algebra with range in the \(2\epsilon\)-neighborhood of \([0,1]\), selected measurably. After deleting conditional mass \(O(1/J)\) they are each within \(1/8\) of binary values, which increase weakly in the order of the functions. Each resulting pattern has conditional mass \(O(1/J)\). The functions are chosen before the comparison law. Compare (AN6) of [R093](2026-12-26-all-level-nonconcentration.md) and the single-component approximation (MP1) of R261.

## 2. Interval centers

Use the row error measure \(\mathcal E\), the density \(f\) of the absolutely continuous part of \(\sigma_1\), and \(f_0=f+f_1,\ A_*=(\mathcal M f_0^r)^{1/r}\), \(r=2/3\), of R555 §3 with \(p=z\). Thus \(\int A_*\,dm\le C\), and on each dyadic interval \(I\) with center point \(b_I\) at depth \(|I|\) in turns,
\[
      \|f_0\|_{r,b_I}\le C\inf_I A_*,\qquad
                   P_{b_I}\ge c/|I|\quad\text{on }I.
\]
The singular mass of \(\sigma_1\) is \(O_{m,\delta}(h)\) by R556 §2. All statements below at fixed first coordinates concern the absolutely continuous part. Use a common full-measure set for countably many tests.

For each \(I\) take \(Q_I=FG_I=1-q_{b_I}\) from (VO1), so \(1-Q_I\) vanishes at \(z=b_I\). We may use \(2K,2\epsilon\) and arrange for this particular row that \(Q_I\) is uniformly close to 1 on \(I\times\mathbb T\) as \(|I|\to0\). Indeed choose a single \(u<1\) sufficiently close to one so that \(K\sup |F(z,w)-F(uz,w)|\le\epsilon/100\), and replace
\[
            G_I(z,w)\ \text{by}\
             G_I(uz,w)/\big(F(b_I,w)G_I(ub_I,w)\big).
\]
The denominator is within \(\epsilon/100\) of one. The new pairing is within \(\epsilon\) of the old one at \((uz,w)\), with the required slice value exactly one. Uniform equicontinuity in the first coordinate follows by the fixed dilation, the column bound and continuity of \(F\). The rate is allowed to depend on this row. Division by the vanishing factor \(z-b_I\) of \(1-Q_I\) is valid in the algebra.

Write \(\langle R\rangle(t)=\int R(t,w)d\sigma_t(w)\) and \(u_I\in[0,1]\) for the nearest point of \([0,1]\) to \(Q_I\) on the torus. For some constants \(c_I\ge0\), with \(c_{\mathbb T}=0\), we have, for **any** other interval \(L\), including \(L=I\),
\[
 \begin{split}
  \|f\langle u_I\rangle-c_I\|_{r,b_I}
                         &\le C\sqrt{\xi}\|f_0\|_{r,b_I},\\
  \|f\langle u_L(1-u_I)\rangle\|_{r,b_I}
                         &\le C\sqrt{\xi}\|f_0\|_{r,b_I}.
 \end{split}                                                       \tag{DP2}
\]
For the first line use (VO3) on the analytic density of \(z_*((F\sigma-\mathcal E)G_I)\). This differs from \(f\langle u_I\rangle\) by at most \(C\xi f_0\). Its value at zero vanishes. For the second use \(G_L(1-Q_I)\); the density also vanishes at \(b_I\), since multiplication by \(1-Q_I\) factors through \(z-b_I\) with the remaining column in the algebra. The product \(Q_L(1-Q_I)\) differs from \(u_L(1-u_I)\) by \(O(\epsilon)\), and the column costs \(O(K)\). This gives (DP2) including the choice of zero constant in the second line. The estimates are for each pair, with no assertion on the norm of a supremum over \(L\).

For dyadic neighbors consisting of a child \(I\) and its parent \(L\), on any point \(t\in I\) of the good set,
\[
                    |c_I-c_L|\le C\sqrt{\xi}\, A_*(t).          \tag{DP3}
\]
Indeed compare both first estimates on \(I\), using the parent Poisson lower bound there as well. The absolute difference of the two conditional means times \(f\) is at most the sum of the two cross products in the second estimate. The reverse cross product uses the parent as its center. This proves (DP3) by the quasi-triangle inequality in normalized \(L^r(I)\). For almost every \(t\), along shrinking intervals containing \(t\),
\[
                 \limsup |c_I-f(t)|\le C\sqrt{\xi}\, A_*(t).
                                                                  \tag{DP4}
\]
Use the terminal uniform convergence in §2, differentiation of \(f\) in first mean, and the first estimate of (DP2) restricted to \(I\). These two assertions use only **local** errors, with no sum over the number of scales traversed.

## 3. Summing over all heights

Assume \(\xi\) sufficiently small, \(J=\lfloor\xi^{-1/15}\rfloor\). Discard \(A_*>J f\) at cost \(C/J\) in \(f\,dm\). At each dyadic height \(T=2^k\), \(k\in\mathbb Z\), consider
\[
                 E_T=\{T\le f<2T,\ A_*\le Jf\}.
\]
For each integer \(1\le l\le 2J\), stop down the dyadic tree at the first interval with \(c_I\ge lT/J\), keeping those meeting \(E_T\) in positive measure. These intervals are disjoint for each \(l,T\). On such an interval the overshoot is at most \(C\sqrt{\xi}\,JT\) by (DP3). In particular two levels cannot be crossed at once. Every earlier level was reached on a unique strict ancestor. At almost every \(t\in E_T\), the number \(n\) of levels reached satisfies
\[
                  f(t)-nT/J\le T/J+C\sqrt{\xi}\,JT              \tag{DP5}
\]
by (DP4), also if all levels are reached. There may be decreases between levels. We use only the order of **first** crossings.

For each retained interval the first line of (DP2) implies \(f\ge T/(2J)\) on at least half its length. In fact \(c_I\ge T/J\) and the exceptional proportion is at most \(C(\sqrt\xi J^2)^r<1/2\) for small \(\xi\). Thus for each \(l\),
\[
       \sum_T\sum_{I\ {\rm retained\ at}\ l,T} T |I|
                     \le2\sum_T T\,m\{f\ge T/(2J)\}\le C J,
                                                                  \tag{DP6}
\]
by a pointwise geometric sum. Set \(\gamma=J^{-2}\). In each retained \(I\) delete from \(E_T\cap I\) the points where any of the following exceeds \(\gamma T\):
\[
     |f\langle u_I\rangle-c_I|,\qquad
      f\langle u_I(1-u_I)\rangle,\qquad f\langle u_L(1-u_I)\rangle ,
\]
with \(L\) the preceding first crossing, omitting the last term at \(l=1\). It is fixed on this interval, so (DP2) applies. By that estimate the deleted length is at most \(C(\sqrt\xi J/\gamma)^r |I|\). Its cost in the law summed over all heights and levels is at most
\[
                    C J^2(\sqrt\xi J^3)^{2/3}
                                  =C J^4\xi^{1/3}\le C/J .
\]
Thus these deletions and the initial exceptional sets meet the stated bound.

At a remaining first coordinate use \(Q_l=Q_{I_l}\) for its successive crossings. The mean of the binary variable \({\bf1}_{u_{I_l}\ge1/2}\) is within \(C(\gamma+\sqrt\xi J)\) of \(lT/(Jf)\). This follows from the overshoot and \(\min(u,1-u)\le2u(1-u)\). The conditional probability of any single backward step is at most \(4\gamma\), by the cross product. Also the probability that \(Q_l\) differs from the indicated endpoint by more than \(1/8\) is at most \(C\gamma\), since \(2\epsilon\) is small. Discarding all these failures costs \(C J\gamma\). The two extreme monotone patterns have mass \(O(1/J)\) by the first mean and (DP5) at the last mean. For each other pattern use the difference of adjacent binary means, adding back the probability of that backward step. This proves the conditional partition assertion. In particular it requires no measurable disintegration by a level varying continuously in \(t\).

## 4. Poisson concentration

For a disk algebra function \(Q\) with \(|\Im Q|\le2\epsilon\), both analytic functions
\[
          \exp\big(\pm(Q-Q(c))/(8\epsilon)\big)
\]
have real part at least \(\cos(1/2)\) times their modulus, and value one at \(c\). Their means under \(\Pi_c\) are one. Hence
\[
        \Pi_c\{|Q-Q(c)|>1/4\}\le C\exp(-a_0/\epsilon)             \tag{DP7}
\]
for some absolute \(a_0>0\) when \(\epsilon\) is small. The imaginary difference is at most \(4\epsilon\), so one can use the real threshold \(1/8\). The boundary point case is immediate. Choose \(a=a_0/2\). Every allowed component except for mass \(C J\exp(-a/\epsilon)\) therefore differs from its fixed vector of center values by at most \(1/4\) in each of the at most \(2J\) positions. Among the retained binary patterns it can meet at most one there, since \(2(1/8+1/4)<1\).

To pass to the two laws, at each good first coordinate keep the at most \(d\) patterns so selected, together with the conditional exceptional set of \(\sigma_t\). The \(\sigma\)-mass used is at most \(C(d+1)/J\) including the bad coordinates. The \(\tau\)-mass outside is at most \(C J\exp(-a/\epsilon)\) on the common first coordinates. For precision, use the lesser first marginal \(\sigma_1\wedge\tau_1\) to choose simultaneous versions of the conditional descriptions, keeping the \(\sigma_1\)-full good-or-discarded set and ignoring any remaining singular part of \(\tau_1\) relative to \(\sigma_1\). Equivalently disintegrate both laws relative to \(\sigma_1+\tau_1\) and estimate the lesser conditional densities by the first law on the selected sets and the second on their complements. The latter exponential error is \(O(1/J)\) since \(\epsilon\le\xi\). This proves (DP1), enlarging the constant for the remaining values of \(\xi\).

## 5. Scope

For any prescribed finite list of the comparison laws, R556 §1 now gives uniform-budget approximation with near-contractive, and then near-real, residual under \(S_z\le1\). For this qualitative assertion choose \(\epsilon\) sufficiently small for the list and then use the corresponding \(K\). Indeed the proof of (RS3)–(RS4) works with the fifteenth power root in (DP1), using the thirtieth power root after taking the Hellinger integral and changing the budget accordingly. A fixed convex class with the same component bound also works. Optimizing over arbitrary mixtures of a moving number of different comparison laws would require a new estimate. The conclusion neither gives a rate for \(K(\epsilon)\) nor excludes arbitrarily many components.

The passage through levels uses a single coordinate. The labels were obtained without a Wold model and were tested at the actual conditional laws, including atomic parts. A next test is whether the conditional pattern must also be typical under the first marginal in a cell where the analytic density is nearly constant, allowing the use of the same absence of overlap on restricted laws.
