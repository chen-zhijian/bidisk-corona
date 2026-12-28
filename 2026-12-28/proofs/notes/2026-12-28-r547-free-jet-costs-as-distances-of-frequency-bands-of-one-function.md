# R547. Free jet costs as distances of frequency bands of one function

28 December 2026. Endpoint. Use R504 §1 and R545 (SP1)–(SP2). For pairs, the costs at **all** intervals are equivalent, up to fixed constants and a bounded term, to distances of frequency bands of one scalar function. The lower estimates hold in first norm on the individual laws of R545. There is no dependence on degree, the inverse cost, or the ratio of endpoints in the comparison. We also give the unfiltered quotient identity for every length.

## 1. A quotient identity for any number of entries

Fix \(m\ge2,\ \delta\le |F|\le1\) on the whole closed bidisk. Use continuous algebra functions, exterior spaces and contraction \(d=\iota_F\) as in R504. Thus \(A_j\) consists of algebra functions with values in \(\bigwedge^j\mathbb C^m\), \(X_j\) has the same values and is continuous in the first circle with entries in the second disk algebra. Fix
\[
   J\in A_1,\quad G\in X_1,\qquad FJ=FG=1,\quad\|G\|\le K,
   \qquad R=G\wedge J,\quad dR=J-G .
\]
Here \(K=K(m,\delta)\) is the frozen disk bound of R504, chosen with slack. For \(0\le a<b\le\infty\) use the free cost \(N_{a,b}\) of R545. With terms at the infinite right endpoint dropped, we have
\[
 \boxed{\quad
 N_{a,b}=\operatorname{dist}_{X_1}
              (J,\ d(z^{-a}A_2)+z^{b-a}A_1).
 \quad}                                                        \tag{FD1}
\]
Consequently replacing \(J\) by \(dR\) in this distance changes it by at most \(K\).

Indeed \(Y=z^a(J-dV-z^{b-a}H)\) for \(V\in z^{-a} A_2,\ H\in A_1\) satisfies \(FY=z^a-z^b FH\). Conversely for \(z^a=FY+z^b U\), use \(H=JU\). The column \(B=z^a J-Y-z^bH\) is killed by \(F\), so \(B=d(J\wedge B)\). Take \(V=z^{-a}J\wedge B\). These correspondences preserve the norm of \(Y\) on the torus. If \(\mu\) satisfies (SP1) on the given interval, all compared columns before taking the distance have first norm at least \((h^{-1}-\kappa)/(1+\kappa)\), using \(|U|\le1+|Y|\). Thus the lower bound also holds in first norm, with subtraction of \(K\) for \(dR\). The second space on the right in (FD1) consists of analytic columns with the indicated delay.

## 2. One scalar and smooth bands for pairs

Now \(m=2\), and \(R\) is identified with the scalar determinant. For each fixed \(w\in\overline{\mathbb D}\) take a disk algebra inverse \(K_w\) in \(z\) with norm at most \(K\). There is no selection condition in \(w\). Write \(H_w=K_w\wedge J(\cdot,w)\), analytic in the first disk. On the first circle,
\[
 \|R(\cdot,w)-H_w\|_\infty\le2K^2,\qquad
               d H_w=J(\cdot,w)-K_w .                         \tag{FD2}
\]
In fact \((G-K_w)\wedge(J-K_w)=0\) since the pointwise kernel is a line, so \(R-H_w=(G-K_w)\wedge K_w\). This is the constant-graph case of R504, retaining the actual analytic approximant and the identity after contraction.

Fix one even smooth cutoff \(\chi\) supported in \([-2,2]\), equal to one on \([-1,1]\). Write \(S_t\) for the multiplier \(\chi(k/t)\) on all integer frequencies in \(z\) when \(t>0\), with \(S_0\) the first-circle mean and \(S_\infty=I\). Put
\[
 Q_b=S_{4b}R,\qquad R_{a,b}=Q_b-S_{a/2}R,\qquad
 \mathcal E_{a,b}=\operatorname{dist}_{X_2}(R_{a,b},z^{-a}A_2).
\]
The distance is unchanged using \(Q_b\) since \(S_{a/2}R\in z^{-a}A_2\). The same holds in any first norm on the torus. For finite \(b\), the band is supported where \(a/2<|k|\le8b\), including the exclusion of zero at \(a=0\). Every fixed smooth compactly supported multiplier of \(k/t\) has operator norm on continuous sections bounded by a constant independent of \(t>0\), by Fourier inversion and integration of rotations against its integrable transform.

With constants depending only on \(\delta\) and the fixed cutoffs,
\[
 \boxed{\quad N_{a,b}\le C+\mathcal E_{a,b},\qquad
                  \mathcal E_{a,b}\le C(1+N_{a,b}) .\quad}       \tag{FD3}
\]
In addition any law passing (SP1) at this interval satisfies
\[
  \boxed{\quad
 \operatorname{dist}_{L^1(\mu)}(R_{a,b},z^{-a}A_2)
            \ \ge\ \frac{h^{-1}-\kappa}{1+\kappa}-C .
 \quad}                                                        \tag{FD4}
\]

## 3. Constructing the jet without a large commutator

We claim that there is \(X_b\in X_1\) of uniformly bounded norm such that
\[
                    J-dQ_b-X_b\in z^b A_1 .                    \tag{FD5}
\]
At infinity take \(X_\infty=G\). For finite \(b\), write \(W=J-dQ_b\). Its spectrum in \(z\) starts at or above \(-8b\). Use a fixed smooth compactly supported cutoff \(\psi\) equal to one on \([-8,1]\) and zero on \([2,\infty)\). Let \(X_b\) be its multiplier at \(k/b\) applied to \(W\). This gives (FD5) by the lower support and preservation of the second disk algebra. For instance, approximate in the first circle by Fejér means after shifting by \(z^{-b}\) to check membership in \(A_1\).

For the uniform bound freeze \(w\) **after** defining this common \(X_b\). Write
\[
    W(\cdot,w)=K_w+d(I-S_{4b})H_w
                          -d S_{4b}(R(\cdot,w)-H_w).
\]
The first and third terms are bounded by (FD2). The middle term is analytic with frequencies strictly above \(4b\), since \(d\) multiplies by analytic functions **after** filtering. It is killed by \(\psi(k/b)\). This proves the desired bound without trying to estimate the full commutator of \(S_{4b}\) with \(d\).

For any \(V\in z^{-a}A_2\), (FD5) gives a jet column
\[
                 Y=z^a(X_b+d(Q_b-V)).
\]
Indeed \(Y=z^a J-d(z^aV)-z^{a+b}H\) with \(H\in A_1\) when \(b\) is finite, and the last term is omitted at infinity. Its norm on the torus is at most \(C+|Q_b-V|\) pointwise. Taking infima and using the relative lower bound in §1 proves the first inequality in (FD3) and (FD4).

## 4. Recovering the band distance from any jet

Let \(z^a=FY+z^b U\). Wedging the decomposition from §1 with \(G\) gives
\[
                  R=z^{-a}G\wedge Y + V + z^{b-a}U R,\qquad
                        V\in z^{-a}A_2 .                       \tag{FD6}
\]
Here \(G\wedge dV=V\) since \(d(G\wedge V)=0\) in dimension two and \(FG=1\). At infinity this already proves the second inequality in (FD3).

For finite \(b\) apply \(S_{4b}\). The first term costs at most \(C\|Y\|\) and the second remains in the comparison space. For the last, use a smooth function \(\sigma\) equal to one on \((-\infty,0]\) and zero on \([1,\infty)\). The multiplier
\[
                       \chi(k/(4b))\sigma((k+a)/b)             \tag{FD7}
\]
has uniformly bounded norm, since the symbols in the variable \(k/b\) have uniformly bounded support and first two derivatives for \(a/b\in[0,1]\). The difference from \(S_{4b}\) has outputs in \(z^{-a}A_2\) on \(X_2\). At each fixed \(w\), (FD7) kills \(z^{b-a}U H_w\) by its lower frequency. Thus its application to the last term of (FD6) costs at most \(C\|U\|\) by (FD2). No projected \(H_w\) is used as an analytic function of \(w\). Now \(\|U\|\le1+\|Y\|\), so taking the infimum proves (FD3). The gap in (FD7) has width \(b\) even for consecutive endpoints.

## 5. Consequences and checks

For a pair sequence with \(M\to\infty\) choose \(J\) with norm at most \(2M\), so the **one** function \(R\) has norm at most \(2KM\). If \(S_z\le1\), for every fixed \(P>0,\ 0<\epsilon<1\), for all sufficiently large \(M\) there are at least \(M^P\) disjoint first-coordinate frequency bands of this function such that
\[
     \operatorname{dist}_{L^1(\mu_i)}(R_{a_i,a_{i+1}},z^{-a_i}A_2)
                                      \ \ge\ M^{1-\epsilon}.    \tag{FD8}
\]
Take R545 (SP10) at exponent \(P+1\) and tolerance \(\epsilon/2\), apply (FD4), and use every other interval. Indeed \(a_{i+2}>16a_{i+1}\) on every such successive pair of selected intervals for large \(M\), by R545 §5. The laws have common absolute continuity with respect to the original norming law. R546 (BI8)–(BI9) can be imposed on the very same family, by keeping the other intervals in the construction and extending unused labels by zero. Unconditionally R545 §5 and (FD4) give at least a fixed positive power of \(M\) many disjoint bands with first-norm distances \(\gtrsim\sqrt M\), since fixed bounded endpoint ratios have bounded cost.

A direct check is the product Haar bound. For each fixed \(w\), (FD2) bounds the entire negative-frequency part of \(R(\cdot,w)\) in second norm by \(2K^2\). Thus the sum of squared **Haar** distances of the disjoint bands to their comparison spaces is bounded uniformly, by subtracting the frequencies at or above \(-a_i\) in second norm and applying Parseval. The same holds with Haar in \(z\) and any probability on \(w\). This leaves a large discrepancy between these products and the changing laws in (FD8).

We have not controlled that discrepancy for actual norming laws. For \(m>2\) the unfiltered (FD1) persists, but the vanishing wedge in (FD2) can have size of order \(M\). A next test for pairs is to use the bounded first-variable analytic approximation at every fixed \(w\), simultaneously with the relative tests on the disjoint bands. In particular one can ask what restrictions on the conditional first-circle laws could force the Haar estimate to persist.
