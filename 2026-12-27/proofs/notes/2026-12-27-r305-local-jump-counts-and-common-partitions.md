# R305. Local jump counts and common partitions

27 December 2026, endpoint. Working proof. We characterize when dyadic frequency prefixes admit one disk partition in the first coordinate at every accuracy, with oscillation measured uniformly in the second coordinate. The input is a jump count on just a positive fraction of each arc, using the tail starting at its dyadic level. The positive fraction is fixed before the jump threshold. We give two applications, full character selection and analytic inverse columns of controlled variation.

We use the disk partitions, Jones kernel and ordered disk families of [006 §§9, 67 (19)–(22), (180)–(184)](../../output/pdf/bidisk-corona-2026-12-24/notes/006-bidisk-theorem-D.tex), the actual leaves in [R295 (AL1)–(AL3)](2026-12-27-r295-absolute-estimates-on-the-actual-leaves.md), the selection question in [R296 (BT2), §4](2026-12-27-r296-selecting-a-frequency-prefix-by-a-binary-subdivision.md) and [R301 §§2–3, 6](2026-12-27-r301-selection-in-a-variation-algebra-and-the-lifting-obstruction.md), and the disk inverse estimate [R300 (VP1)–(VP3)](2026-12-27-r300-disk-division-preserving-variation.md). The new criterion concerns the bidisk with an additional hypothesis. It does not follow just from the pointwise variation in R301.

## 1. A criterion for dyadic prefixes

On each bidisk take a finite list of bounded holomorphic scalars or rows \(A_0,\dots,A_n\), using Euclidean norms. The lengths need not be uniformly bounded. Assume \(A_0\) is independent of \(z\) and for fixed \(0<c\le C<\infty,\ M\ge1\),
\[
   \|A_i\|_\infty\le M,\qquad
   \operatorname{spec}_z(A_i-A_{i-1})\subset[c2^i,C2^i]
                          \quad(1\le i\le n).                    \tag{LJ1}
\]
Here the spectrum means the Taylor frequencies in the first coordinate. The windows may overlap. Boundary values in \(z\) exist in supremum norm by polynomiality. No degree condition in \(w\) is imposed.

Fix a nonempty subset \(W\subset\mathbb D\) of the second coordinate on each copy, with \(W=\mathbb D\) the default. Use
\[
              \|A_i(z)\|_W=\sup_{w\in W}|A_i(z,w)|
\]
and the corresponding norm of differences. This is the norm of the restriction to \(W\) in the Banach space of bounded functions there. We can take any prescribed \(W\) per copy, with all resulting bounds uniform. For \(\zeta\in\mathbb T\), define
\[
 N_s(j,\zeta;W)=\max\left\{b:
   j\le l_1<r_1\le l_2<r_2\le\cdots\le l_b<r_b\le n,\
   \|A_{r_u}(\zeta)-A_{l_u}(\zeta)\|_W\ge s\quad(1\le u\le b)\right\}.
                                                                    \tag{LJ2}
\]
Allow zero jumps, using zero also for \(j\ge n\). The norm is continuous in \(\zeta\) since the functions are polynomials with bounded coefficient functions, so the counts are measurable. Distinct jumps may use different witnessing \(w\)'s.

**Theorem.** The following three assertions are equivalent uniformly over the given family. Here \(m\) is normalized circle measure and arcs \(J\) are dyadic in the angular coordinate modulo one, with \(|J|=2^{-j}\), \(j\ge0\).

1. For every \(s>0\) there is \(B_1(s)<\infty\) such that
\[
                 \int_J N_s(j,\zeta;W)\,dm(\zeta)\le B_1(s)|J| . \tag{LJ3}
\]
2. There is a **single** \(0<\nu\le1\) such that for every \(s>0\) there is \(B_2(s)<\infty\) with the following property on every \(J\). There is a measurable \(E_J\subset J\), allowed to depend on \(s\) and the copy, with
\[
             |E_J|\ge\nu |J|,\qquad
                    N_s(j,\zeta;W)\le B_2(s)\quad(\zeta\in E_J).   \tag{LJ4}
\]
3. For every \(0<\epsilon<1\) there is a common \(z\)-disk partition on each copy satisfying
\[
   \sup_{0\le i\le n}\ \sup_{z,z'\in\operatorname{supp}\theta_\lambda}
                \|A_i(z)-A_i(z')\|_W\le\epsilon
                                         \quad\text{for all }\lambda. \tag{LJ5}
\]
Use smooth nonnegative functions summing to one, locally finite, with bounded overlap of supports, constant on a disk about zero, and \(\sum_\lambda|\nabla\theta_\lambda|\le\sigma\) with
\[
   (1-|z|)\sigma(z)\le K,\qquad
   \int_{\{z=r\zeta:\ \zeta\in I,\ 1-r\le|I|\}}\sigma(z)\,dA(z)\le K|I|
                                                                    \tag{LJ6}
\]
for all arcs \(I\), including the circle, and ordinary area \(dA\). The overlap, \(K\) and the positive radius are uniform at fixed \(\epsilon\).

The implication from 1 to 2 uses Markov's inequality with \(\nu=1/2\) and \(B_2(s)=2B_1(s)\), treating a zero mean separately. We prove the remaining implications. The proof from 2 to 3 uses \(B_2\) at only one threshold for each \(\epsilon\), chosen after \(\nu\).

## 2. From local counts to the common partition

Use the boxes in 006 §9. For a dyadic interval \(I\) of length \(\ell=2^{-k}\), set
\[
 B_I=\{e^{2\pi i(x+iy)}:\ x\in I,\quad \ell/2\le y\le\ell\}.
\]
Use closed boxes in all oscillation tests. For \(\epsilon\) in (LJ5) take \(a=\epsilon/200\) and an integer \(h\ge1\) large enough that
\[
           4\pi C M 2^{-h}\le a,\qquad
                2M\exp(-\pi c\,2^{h+1})\le a .
\]
Write \(u(k)=\min(n,\max(0,k-h))\), \(v(k)=\min(n,k+h)\), abbreviated \(u,v\). Call \(I\) exceptional if for some \(u<i\le v\) and some \(z\in B_I\),
\[
                            \|A_i(z)-A_u(z)\|_W>a.
\]
Off the exceptional boxes, for every \(\zeta\in I,\ z\in B_I\) and every index \(i\),
\[
             \|A_i(z)-A_{\min(i,u)}(\zeta)\|_W\le3a.              \tag{LJ7}
\]
Indeed \(|z-\zeta|\le4\pi\ell\). For \(1\le i\le u\) apply Bernstein's inequality to the polynomials of degree at most \(C2^u\) paired with any unit vector at fixed \(w\), extending the derivative bound to the disk. For \(i=0\) there is no change. For the middle block use nonexceptionality. For \(i>v\) the tail \(A_i-A_v\) is bounded by \(2M\) and divisible by \(z^{\lceil c2^{v+1}\rceil}\). The disk maximum principle and \(|z|\le e^{-\pi\ell}\) give the other chosen bound. This proves (LJ7).

### Charging exceptional boxes

If \(I\) is exceptional, choose a witnessing index \(i\), a point \(z\) and a \(w\in W\) where the strict inequality holds. Choose a scalar unit pairing of \(A_i-A_u\) there, and divide by \(2M\), to get an analytic scalar \(b\) of norm at most one with \(|b(z)|>a/(2M)\). The logarithmic submean inequality gives
\[
                   \int_{\mathbb T}\log(1/|b|)\,d\omega_z
                                   \le \log(2M/a).
\]
Here \(\omega_z\) is harmonic measure. Its density with respect to \(m\) on \(I\) is at least \(\kappa/\ell\) for \(\kappa=(1-e^{-2\pi})/(16\pi^2)\), using \(1-|z|^2\ge1-e^{-2\pi\ell}\) and the distance bound above. Hence on all but a set of measure at most \((\nu/4)|I|\),
\[
        \|A_i(\zeta)-A_u(\zeta)\|_W\ge s_0,\qquad
              s_0=2M\exp\left(-\frac{4\log(2M/a)}{\kappa\nu}\right).
                                                                    \tag{LJ8}
\]
This step uses just the one \(w\) fixed in that box. In particular it works without any regularity of \(W\).

Set \(s=\min(s_0,14a)\), \(B=B_2(s)\). Make actual stops starting with the top box. The center of the last stopped box is the reference on a branch. Stop at a descendant \(I\) when the list at its center \(z_I\) differs from that at the reference by more than \(20a\) in the maximum over \(i\) of the \(W\)-norms. Reset the reference to \(z_I\) at a stop. These rules apply also to exceptional boxes. The actual stops are defined independently of all \(E_J\).

### Packing on a testing interval

Test on any \(J\) of length \(2^{-j}\) and take \(E_J\) from (LJ4) at \(s\). Retain the subtree over \(J\) up to but excluding the maximal subintervals on which the density of \(E_J\) is less than \(\nu/2\). The excluded subtrees have roots of total length at most
\[
                         q|J|,\qquad q=\frac{1-\nu}{1-\nu/2}<1 ,
\]
by applying the complementary density bound to those disjoint roots. Every retained interval has density at least \(\nu/2\). Count the initial \(h+1\) generations \(j\le k\le j+h\) separately at a cost at most \((h+1)|J|\) for either collection of boxes.

Below those generations every retained exceptional box has a set of length at least \((\nu/4)|I|\) in \(E_J\cap I\) witnessing (LJ8). At a fixed such \(\zeta\), each charged interval of indices \([u(k),i]\) lies in \([k-h,k+h]\), with \(u(k)\ge j\). Indeed an exceptional box requires \(u<n\). Group the levels \(k\) by residue modulo \(2h+1\). The index intervals are edge-disjoint within each group, so at most \((2h+1)B\) boxes can charge that \(\zeta\), ignoring dyadic endpoints. Thus the sum of lengths of the retained exceptional intervals at these deeper levels is at most
\[
                       L_E |J|,\qquad L_E=4(2h+1)B/\nu .
\]

To count actual stops along a branch through \(\zeta\in E_J\), consider consecutive runs of retained nonexceptional boxes below the initial generations. For each pair of consecutive actual stops in one run at levels \(k<k'\), (LJ7) at the two centers gives some \(i\) with
\[
         \|A_{\min(i,u(k'))}(\zeta)-A_{\min(i,u(k))}(\zeta)\|_W>14a.
\]
Necessarily \(i>u(k)\), so this is a change on a subinterval of \([u(k),u(k')]\). The changes for all such pairs, also across different runs, are edge-disjoint because \(u\) is nondecreasing. There are at most \(B\) such pairs. If the number of exceptional boxes on the branch in this part of the tree is \(e\), the first stop in each run and possible stops in exceptional boxes add at most \(1+2e\). These counts may first be made to finite depth. Integrate over \(E_J\) and use the density bound for each retained interval to obtain the length bound
\[
                     L_S |J|,\qquad L_S=2(1+B+2L_E)/\nu
\]
for the deeper retained stops. There is no requirement that the stop defining the first reference lie inside \(J\).

Restart the **count** on each excluded root, keeping the actual stops and exceptional flags unchanged. The bounds form a geometric series. In every \(J\) the sum of lengths of all stopped and exceptional intervals underneath, counted with possible duplication, is at most
\[
            \frac{2(h+1)+L_E+L_S}{1-q}\,|J| .                    \tag{LJ9}
\]

### Smoothing

Give a nonexceptional box the label of its most recent actual stop. By (LJ7) its internal oscillation is at most \(6a\), and its center is within \(20a\) of the reference. Thus boxes of the same such label have values within \(26a\) of one common value. Subdivide each exceptional box into a bounded number of rectangles of diameter at most \(c_1(a/M)\ell\) in the \((x,y)\) coordinates, with distinct new labels. Here and in the smoothing below \(c_1>0\) may be chosen sufficiently small by the absolute Cauchy derivative bound \(O(M/y)\) for the whole list in the maximum \(W\)-norm.

Use the smoothing of 006 §9, second page. In a fixed collar smooth the indicator functions of label regions using a common nonnegative mollifier of radius \(c_1(a/M)y\), reducing \(c_1\) if necessary. Each enlarged support gains at most \(a\) in the distance from its old values. The resulting oscillation is at most \(54a<\epsilon\). Only boundedly many comparable boxes and subrectangles meet a smoothing disk. The sum of absolute gradients is bounded by a constant times \(1/y\), and is supported in thickened exceptional boxes and along the thickened edges of the stopped rectangles \(I\times(0,|I|]\). In a testing box of width \(b\), the integral of \(dx\,dy/y\) over each such thickened box or top edge of length \(\ell\lesssim b\) is \(O(\ell)\). A vertical edge costs \(O(\min(b,\ell))\), since its thickness is \(O(y)\). Use (LJ9) on the smaller scales inside a fixed enlargement of the testing interval, covered by boundedly many dyadic intervals of length comparable to \(b\). Larger dyadic endpoints lie on a common grid of spacing comparable to \(b\) or larger, so only boundedly many different vertical lines matter there. The collar estimates transfer to (LJ6) since \(y\asymp1-|z|\) there. Complete by a finite partition on the compact inner disk, constant near zero, and blend with distinct labels by a fixed radial cutoff as in 006 §9. The bounds use just \(M,c,C,\epsilon,\nu,B_2(s)\). This proves (LJ5).

## 3. Recovering the mean jump bound from a partition

The low frequencies of the terminal function determine part of each prefix. An additional multiplier of integral zero recovers the rest, which allows overlap between consecutive frequency windows.

Choose real-line smooth compactly supported functions \(H,Q\) with \(H=1\) near zero, \(\operatorname{supp}H\subset(-2c,2c)\), \(H+Q=1\) on \([0,C]\) and \(Q(0)=0\). For example subtract \(H\) from a smooth compactly supported function identically one on a neighborhood of \([0,C]\) to get \(Q\). Write \(D_i\) for the multiplier \(D(2^{-i}k)\) on the \(z\)-frequency \(k\). Then
\[
                       A_i=H_i A_n+Q_i A_i,\quad 0\le i\le n.     \tag{LJ10}
\]
Indeed \(H_i\) kills \(A_n-A_i\), while the spectrum of \(A_i\) is contained in \([0,C2^i]\).

For \(D=H,Q\), \(1\le u\le2\), let
\[
     K_{D,u}(t)=\frac1{2\pi}\int_{\mathbb R}
                             e^{-its}e^{us}D(s)\,ds .
\]
Integration by parts gives uniform rapid decay in \(t\). Define finite constants
\[
      L_D=\int_{\mathbb R}(1+|t|)^2
                            \sup_{1\le u\le2}|K_{D,u}(t)|\,dt .
\]
For \(r_i=2^{-i}\), write
\[
 \mathcal T_{D,i}U(\zeta)
   =\int_1^2\int_{\mathbb R} K_{D,u}(t)
             U(e^{(-u+it)r_i}\zeta)\,dt\,du .
\]
For a holomorphic polynomial \(U\) this equals \(D_i U(\zeta)\) by Fourier inversion on each monomial. The integral of \(K_{Q,u}\) in \(t\) is zero. We will also apply the integral to smooth, bounded, possibly nonholomorphic functions of \(z\) with values in the normed space on \(W\).

Fix \(s>0\), and take (LJ5) at \(0<\epsilon<1\) so small that \((L_H+L_Q)\epsilon\le s/4\). Choose \(z_\lambda\) in each nonempty support and set
\[
                 B_i(z)=\sum_\lambda\theta_\lambda(z)A_i(z_\lambda).
\]
These are locally finite sums, with \(\|A_i-B_i\|_W\le\epsilon\) pointwise and real differential of operator norm at most \(M\sigma\). By (LJ10),
\[
 A_i(\zeta)=P_i(\zeta)+R_i(\zeta)+E_i(\zeta),\quad
 P_i=\mathcal T_{H,i}B_n,\quad R_i=\mathcal T_{Q,i}B_i,\quad
                       \|E_i\|_W\le s/4 .                        \tag{LJ11}
\]
The same \(B_n\) occurs in every \(P_i\).

We claim for each dyadic \(J\) at level \(j\le n\) that
\[
 \int_J\left(\sum_{i=j}^{n-1}\|P_{i+1}-P_i\|_W+
                          \sum_{i=j}^{n}\|R_i\|_W\right)dm
                   \le C_0 M K (L_H+L_Q)|J|                      \tag{LJ12}
\]
for an absolute \(C_0\). We detail the use of the area bound in (LJ6). For a nonnegative density and \(\zeta\in J\), points of the form \(e^{-\rho+i\tau(\rho)}\zeta\), \(0<\rho\le2|J|\), \(|\tau(\rho)|\le |t||J|\), lie in the Carleson box of a concentric enlargement of \(J\) of length at most \(4(1+|t|)|J|\), using the whole circle if necessary. This uses \(1-e^{-\rho}\le\rho\). At each \(\rho\), angular rotation preserves circle measure, and \(dA=2\pi e^{-2\rho}d\rho\,dm\) in polar coordinates, with \(e^{-2\rho}\ge e^{-4}\). Thus
\[
 \int_J\int_0^{2|J|}\sigma(e^{-\rho+i\tau(\rho)}\zeta)\,d\rho\,dm(\zeta)
                      \le C_1 K(1+|t|)|J|                       \tag{LJ13}
\]
for any such measurable \(\tau\), with an absolute \(C_1\). The estimate applies as well to subranges, with arbitrary admissible extension elsewhere.

For \(P_{i+1}-P_i\) keep \(u,t\) fixed and integrate the differential of \(B_n\) along \(e^{(-u+it)r}\zeta\), \(r_{i+1}\le r\le r_i\). The speed is at most \(2+|t|\). The ranges are disjoint up to their endpoints. After \(\rho=ur\) we have \(dr\le d\rho\) and \(\tau(\rho)=t\rho/u\) on the relevant range \(0<r\le |J|\). Apply (LJ13) and integrate against \(|K_{H,u}(t)|\,dt\,du\) to get the first term of (LJ12).

For \(R_i\) subtract \(B_i(e^{-ur_i}\zeta)\) under the integral, using \(\int K_{Q,u}(t)\,dt=0\). Integrate the differential along the arc from angle zero to \(tr_i\) about the origin, giving the upper bound
\[
  M\int_{\mathbb R}\sup_{1\le u\le2}|K_{Q,u}(t)|
       \int_0^{|t|}\int_1^2
           \sigma(e^{-ur_i+i\,\operatorname{sgn}(t)v r_i}\zeta)
                                       r_i\,du\,dv\,dt
\]
for \(\|R_i\|_W\). Now \(\rho=ur_i\) gives \(r_i\,du=d\rho\), and the ranges \([r_i,2r_i]\) have disjoint interiors over \(i\). For fixed \(v,t\) the rotations in (LJ13) can be taken piecewise constant on these ranges. Their angles have modulus at most \(|t||J|\). The \(v\) integral contributes \(|t|\). This proves the second term of (LJ12). Averaging over \(u\) in the multiplier representation was important in this step. An area bound for \(\sigma\) would not by itself bound its traces on prescribed circles.

Each jump in (LJ2) now costs at least \(s/2\) for the sum \(P+R\). Across edge-disjoint intervals the changes of \(P\) are bounded by its total variation and each endpoint of \(R\) occurs at most twice. Thus
\[
      \frac{s}{2}N_s(j,\zeta;W)
        \le\sum_{i=j}^{n-1}\|P_{i+1}-P_i\|_W+
                         2\sum_{i=j}^n\|R_i\|_W .
\]
This gives (LJ3) with \(B_1(s)=4C_0 M K(L_H+L_Q)/s\), with \(K\) taken at the chosen accuracy. For \(j>n\) the count is zero. This proves the equivalence.

As a check, if \(C<2c\), one can take \(H=1\) on \([0,C]\) as well as near zero, so \(A_i=H_i A_n\). Then a partition at all accuracies just for \(A_n\) in \(W\)-norm already implies (LJ3), by using only \(P_i\) and the first estimate in (LJ12). The general proof uses (LJ5) for all prefixes.

## 4. Earlier leaves, rigidity and full selection

Use the common bounds in (LJ1) on the full bidisks. The default hypothesis is (LJ3) or (LJ4) for \(W=\mathbb D\). We also allow the following **earlier leaves**. On each copy first use a tree of disk partitions with the hypotheses of R295 §1, including common bounds on depth, overlap and partition constants and the uniform disk substitution property of the full-domain queries under arbitrary assignments and repetitions. For each resulting path let \(Y\) be its actual set in the bidisk, using (AL1) for these earlier queries. Take
\[
                  W=\{w\in\mathbb D:\ (z,w)\in Y
                                      \text{ for some }z\}.
\]
One may enlarge this \(W\) inside the disk. Require (LJ3) or (LJ4) with the same bounds over all such nonempty paths. In this test \(w\) ranges over the whole indicated subset independently of \(\zeta\), and the \(z\)-polynomials are always taken on the full disk. Empty actual sets require no estimate and can be continued by trivial partitions. Taking no earlier queries gives the default case.

For each path append the partition in \(z\) from (LJ5), choosing a reference \(z_\lambda\) in each nonempty support. At every point of the new actual leaf one has
\[
                \sup_i |A_i(z,w)-A_i(z_\lambda,w)|\le\epsilon .   \tag{LJ14}
\]
Indeed that \(w\) lies in \(W\) and that \(z\) belongs to the indicated support. To retain exactly the earlier actual sets, keep the original threshold at each earlier level in the proof of R295 §3, using its original overlap bound \(B_k\) there and its own \(1/(4B_k)\). That proof gives the separator for each such level before concatenation, and R295 §4 takes the minimum of the positive lower bounds. No single equal threshold across levels is needed. As a stronger alternative, one may assume the hypotheses on the projections of the larger leaves where the earlier weights are positive, which works under any later choice of thresholds.

### 4.1. Rigidity and a free entry

For the family of totals \(A_n\), and for any choice of one prefix per original copy, (LJ14) suffices for uniform rigidity as defined in [R287 §5](2026-12-27-r287-connected-lifts-detected-by-a-summable-family.md). Indeed the reference functions are bounded global functions of \(w\) alone, hence uniformly rigid by [R291 §1](2026-12-27-r291-constancy-of-adaptive-disk-observations.md). Apply R295 (AL7) to a compact connected set off the closure of evaluations on an arbitrary countable union. The diameter of the scalar values is at most \(2\epsilon\), and \(\epsilon\) is arbitrary. No variation assumption is used here.

Consequently a finite row of fixed length, gapped by \(\delta>0\) and bounded above by one on the bidisk, has a uniform holomorphic inverse if all but one entry are such uniformly controlled totals, or sums of boundedly many of them and uniformly rigid terms. This uses R287 §5 on a sequence of possible counterexamples with common bounds. The hypotheses and trees may be different for different summands subject to the stated uniform controls. For parents in \(A(\mathbb D^2)\) require the gap and upper bound on the closed bidisk. The usual dilation near one for each parent followed by division by its pairing with the undilated row gives an algebra inverse at most twice the holomorphic budget.

### 4.2. Selection with every base value preserved

Now take scalar lists with \(A_0=0\), \(f=A_n\). Assume in addition the pointwise bound
\[
    \sup_{z,w\in\mathbb D}
      \max_{\mathcal I}
       \left(\sum_{[l,r]\in\mathcal I}|A_r(z,w)-A_l(z,w)|^p
                         \right)^{1/p}\le L,\qquad 1\le p<\infty ,\tag{LJ15}
\]
for edge-disjoint intervals, uniformly over the copies. This bound is required on the **full** bidisk also when earlier leaves are used. Let \(X\) be any countable disjoint union of the copies, \(B=H^\infty(X)\) and \(\chi\in M(B)\) with \(\beta=\chi(f)\ne0\). Restrict to nonempty lists, selected by their indicator. Let \(E\) be the bounded holomorphic algebra on the union of copies indexed by edges \(1\le i\le n\).

For any \(0<b<1\) there are a character \(\psi\in M(E)\) extending \(\chi\) and a single \(t\in[0,1]\) with
\[
              \big|\psi((A_{i-1}+t(A_i-A_{i-1}))_i)\big|
                            =b|\beta|.                           \tag{LJ16}
\]
In particular \(b=3/4\) gives (BT2) in the full indexed algebra of R296, including the matching in R301 §3.

If \(\chi\) lies in the closure of evaluations, take an approximating net of points. Eventually the modulus of the final value exceeds \(b|\beta|\). The polygonal path of prefix values starts at zero and reaches that modulus on some edge. Use evaluation on that indexed copy and the corresponding fraction. Compactness in \(M(E)\times[0,1]\) gives the assertion by taking a subnet.

Otherwise, after the \(z\)-partition of (LJ14), append a \(w\)-partition from 006 §67 (182) for the simultaneous list \(A_i(z_\lambda,w)\) at accuracy \(\epsilon\). This is a bounded disk list of ordinary vectors as in that proof. The required counts at any threshold \(s>0\) are at most \((L/s)^p\) on the disk by (LJ15), and pass to almost every boundary point by radial limits for each finite list. The partition constants are therefore uniform. The queries in the two appended levels are coordinates, so the hypotheses of R295 persist. For each final label \(\gamma\), choose \(w_\gamma\) from the indicated \(w\)-support. The constants \(a_{i,\gamma}=A_i(z_\lambda,w_\gamma)\) have common bound \(M\), start at zero, and satisfy
\[
                   |A_i(z,w)-a_{i,\gamma}|\le2\epsilon
\]
for every \(i\) on that actual leaf. Assign zero constants on unused labels. We may choose nonempty supports whenever their labels are used on a nonempty actual leaf.

Apply R295 (AL1)–(AL3) with the singleton \(\{\chi\}\). It gives a character \(\chi'\) on the full union of labeled copies preserving all base values and satisfying (AL3) on the final actual leaves. In particular \(|\chi'((a_{n,\gamma})_\gamma)-\beta|\le2\epsilon\). Choose \(2\epsilon<(1-b)|\beta|\). The indicator of the labels with \(|a_{n,\gamma}|>b|\beta|\) has character value one. Otherwise the complementary indicator has value one and would bound \(|\chi'((a_{n,\gamma})_\gamma)|\) by \(b|\beta|\).

On those selected labels choose an edge \(i_\gamma\) and \(t_\gamma\in[0,1]\) where the constant polygon meets the circle of radius \(b|\beta|\). Assign arbitrary choices on the other labels. Pull back each \(H\in E\) to the full labeled copies by taking \(H_{i_\gamma}\) there and then apply \(\chi'\). This defines a character \(\psi_\epsilon\) extending \(\chi\). A character on bounded copywise constant lists takes a value in the closure of the entries, by taking the bounded reciprocal outside that closure. Thus \(t_\epsilon=\chi'((t_\gamma)_\gamma)\in[0,1]\), and the character value of the selected constant polygon points has modulus \(b|\beta|\), using the indicator of value one. By (AL3) applied to the scalar difference and by multiplicativity,
\[
 \left|\ \big|\psi_\epsilon((A_{i-1}+t_\epsilon(A_i-A_{i-1}))_i)\big|
                                    -b|\beta|\ \right|\le2\epsilon .
\]
This makes the fraction a single real number in the character formula. Although the auxiliary labels may change as \(\epsilon\) tends to zero, \(E\) is fixed. Take a cluster point in \(M(E)\times[0,1]\). The evaluation in (LJ16) is continuous in these two variables since it is affine in the fraction with fixed bounded coefficients. This proves (LJ16).

For a suffix subtract its initial prefix and pad earlier positions by zero changes. This keeps (LJ1) with at most twice the bound \(M\), preserves (LJ15) and cannot increase any count (LJ2), by contracting the zero part to the initial prefix. In (LJ16) a positive modulus excludes a selected zero part by its indicator. Thus the original suffix also has the stated selection. For the masks of R296 §4 one can take \(q_i=z^{\lceil c2^i\rceil}\). The fractional tail is divisible by this power with uniformly bounded quotient, and the two prefix products lie in comparable \(z\) windows. The power and the two products are uniformly rigid there. Taking \(b=3/4\) makes the tail value nonzero, so \(\psi((q_i)_i)\ne0\) and one endpoint has modulus at least \(3|\beta|/4\). This supplies the required freezing step. No quantitative lower bound for this mask value is needed.

## 5. Varying holomorphic inverse columns

For this section require (LJ3) or (LJ4) for \(W=\mathbb D\) itself, without earlier restrictions. Take \(A_i=F_i\) rows of fixed length \(m\) satisfying (LJ1), (LJ15) with Euclidean changes, and
\[
                \delta\le |F_i(z,w)|\le M
                      \quad(0\le i\le n,\ z,w\in\mathbb D).
\]
There are bounded holomorphic columns \(G_i\) on the full bidisk such that
\[
   F_iG_i=1,\qquad
   \sup_{z,w}\left(\max_i |G_i(z,w)|+
       \max_{\mathcal I}
       \left(\sum_{[l,r]\in\mathcal I}|G_r(z,w)-G_l(z,w)|^p
             \right)^{1/p}\right)\le K_* .                       \tag{LJ17}
\]
The bound depends only on \(m,\delta,M,c,C,p,L\) and the uniform count data. In particular no negative powers in the first coordinate are required for these columns.

Write \(\|\cdot\|_{p,*}\) for the pointwise list norm in parentheses, as in R300 (VP1). For any scalar, vector or exterior product of bilinear norm at most one, the list norm of the product is at most the product of the list norms, by writing each difference with two terms and using Minkowski. For scalars bounded away from zero by \(a>0\), the variation of the reciprocals is bounded by \(a^{-2}\) times the variation of the original list.

At any fixed first coordinate, R300 (VP3) supplies simultaneous disk inverses in \(w\) bounded in this list norm by \(M_0=M_0(m,\delta,M,p,L)\). Choose (LJ5) with \(\epsilon<\min(1,1/(2M_0))\). At the representatives \(z_\lambda\) take those disk inverses \(C_i^\lambda(w)\). On the corresponding supports use
\[
                  D_i^\lambda(z,w)=
           \frac{C_i^\lambda(w)}{F_i(z,w)C_i^\lambda(w)} .
\]
The denominator differs from one by at most \(\epsilon M_0<1/2\). The columns are holomorphic on a neighborhood of the support times the \(w\)-disk, with the neighborhood in the \(z\)-disk obtained by continuity of the finite polynomial list in the supremum norm over \(w\). Their list norms on the support are bounded by a common constant \(K_1\) by the product and reciprocal bounds. The pointwise sum
\[
                  Y_i=\sum_\lambda\theta_\lambda(z)D_i^\lambda
\]
uses zero extensions of products off the supports. It is smooth in \(z\), holomorphic in \(w\), satisfies \(F_iY_i=1\) and obeys
\(\|Y\|_{p,*}\le K_1,\ \|\bar\partial_z Y\|_{p,*}\le K_1\sigma\), where \(\bar\partial_z\) denotes \(\partial/\partial\bar z\) in the data.

Use the Jones kernel \(K_\sigma\) of 006 (22) with (LJ6) in the first coordinate and ordinary area. Put
\[
 U_i(z,w)=\int_{\mathbb D}K_\sigma(z,v)
          Y_i(v,w)\wedge\bar\partial_vY_i(v,w)\,dA(v),\qquad
                    G_i=Y_i-\iota_{F_i}U_i,
\]
where \(\iota_F(x\wedge y)=(Fx)y-(Fy)x\). The absolute kernel integral against \(\sigma\) is bounded by a constant depending only on \(K\). The list norm of \(U\) is therefore uniformly bounded by Minkowski and the exterior product bound. The integral is holomorphic in \(w\) by domination. Its distributional \(\bar\partial_z\) equals the prescribed data, and \(F_i\bar\partial_zY_i=0\). Hence \(\bar\partial_zG_i=0\) and \(F_iG_i=1\). One may use continuity of the integral locally, by the local bound on \(\sigma\) near the pole and dominated convergence away from it as in 006 §9. Joint holomorphy follows from separate holomorphy. The list bound now follows from the contraction estimate and (LJ15), proving (LJ17).

For \(F_i\in A(\mathbb D^2)^{1\times m}\) with the same hypotheses on the closed bidisk, one can take all \(G_i\) in that algebra with uniform list bound. For the individual finite list choose \(r<1\) sufficiently near one that \(F_i(z,w)G_i(rz,rw)\) differs from one by less than \(1/2\) for every \(i\) on the closed bidisk, by uniform continuity of the rows. Divide each dilated column by this pairing. The product and reciprocal rules give the new list bound with constants independent of the radius and list length. This procedure requires the gap at all the rows in this section. It gives no implication of the intermediate gaps from a terminal row alone.

## 6. Tests of the hypotheses

Let \(\xi_i\), \(1\le i\le n\), be the distinct \(n\)-th roots of unity, and put
\[
       l_i(w)=\left(\frac1n\sum_{k=0}^{n-1}(\bar\xi_i w)^k\right)^2.
\]
Then \(l_i(\xi_j)=\mathbf1_{\{i=j\}}\) and \(\sum_i|l_i(w)|=n^{-1}\sum_{k=0}^{n-1}|w|^{2k}\le1\) on the closed disk by Fourier orthogonality, as in [R299 §5](2026-12-27-r299-odd-powers-and-counting-supremum-norm-changes.md). In both examples start at \(A_0=0\) and use \(W=\mathbb D\).

**Pointwise variation alone.** With \(A_i-A_{i-1}=z^{2^i}l_i(w)\) one even has pointwise absolute sum at most one. On the whole \(z\)-circle every individual change has \(W\)-norm one by approaching \(\xi_i\) in the disk. Thus at \(s=1/2\) the count on the whole circle is \(n\) everywhere. This violates (LJ3) and rules out uniform (LJ5). This example is already covered by the absolute sum criterion of R296. It tests the demand for one common first-coordinate partition.

**The local condition allows large counts near one point.** Now use
\[
         A_i-A_{i-1}=z^{2^i}
                    \left(2^{-i}\sum_{v=0}^{2^i-1}z^v\right)l_i(w).
\]
The windows lie in \([2^i,2^{i+1})\), and the same absolute sum bound holds. At \(z=1\) every change again has \(W\)-norm one. For each \(n\) the count at \(1/2\) is \(n\) on an open arc, by continuity. On any \(J\) of length \(2^{-j}\) remove the arc of normalized distance less than \(2^{-j}/4\) from one. The remaining set has measure at least \(|J|/2\). There \(|1-\zeta|\ge 2^{-j}\) by the elementary sine bound. The geometric sum then gives
\[
       \sum_{i>j}\|A_i(\zeta)-A_{i-1}(\zeta)\|_W
                                 \le \sum_{i>j}2^{1+j-i}=2.
\]
Thus (LJ4) holds with \(\nu=1/2,\ B_2(s)=2/s\). No uniform essential supremum of the full count is needed. Either example can be used in the second entry of the gapped rows \((\delta,\sqrt{1-\delta^2}\,A_i)\), \(0<\delta<1\), with all bounds on the closed bidisk.

**Remaining issue.** The first example shows that the pointwise variation in (LJ15) can coexist with persistent jumps after taking the supremum over \(w\) before counting. The earlier-leaf version in §4 permits that supremum to be restricted using preceding labels. A next test for dyadic windows is whether one can construct uniformly bounded trees of such preceding labels at the needed precision, or remove the part already controlled by absolute sums and obtain the local counts for the remainder. No such reduction for general pointwise variation is proved here. Neither unrestricted uniform approximation nor the strict endpoint follows.
