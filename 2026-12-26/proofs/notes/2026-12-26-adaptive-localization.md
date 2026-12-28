# Splitting a given singular test along an adaptive list

Research draft of 26 December 2026. Use [Frequency projections](2026-12-26-physical-projections.md) and [Scalar localization](2026-12-26-scalar-localization.md), with (P1)–(P15) and (L1)–(L8) as there. **Assume \(S_z\le1\)** at the length and lower gap of the original rows \(F_j\). A nonzero limiting singular space requires failure. This note does not establish that hypothesis or rule out failure.

## 1. A partition in the derivative model

Let \(p=z,w,zw\). A sequence of observations consists of finite disk algebra rows \(b\), of variable length and supremum norm at most one. For given \(0<\eta<1\), choose a finite measurable partition \(E_\lambda\) of the disk with values \(c_\lambda=b(v_\lambda)\), \(v_\lambda\in\mathbb D\), so that
\[
 \|b(t)-c_\lambda\|\le\eta\quad(t\in E_\lambda).
\]
The partition can be chosen so that for **all** choices of signs the signed indicator \(\sum_\lambda \pm{\bf1}_{E_\lambda}\) agrees off boxes of bounded packing with a smooth function satisfying (L1), uniformly at this tolerance. Indeed take the labeling of the Whitney rectangles in [020, §6] before smoothing. The nonexceptional rectangles of a single stopping label have values uniformly close to its reference mean, and the exceptional rectangles have fixed further subdivisions. Use the edge and exceptional-box count of (L1)–(L5) with the Hilbert estimates (11)–(13) there in [020]. Include the compact part by a fixed fine subdivision. Change labels arbitrarily on shared boundaries subject to the same oscillation bound. At smaller tolerance first choose actual values on nonempty labels, then merge labels by a finite net in their bounded finite-dimensional range, choosing a fresh representative from each merged set and allowing for the resulting increase in diameter. Smoothing the signs by the original local averaging still gives the claimed bounds. The counts do not depend on the size of the net.

Define the contraction \(B:\mathcal H\to\bigoplus_\lambda\mathcal H\), in the Wold model for this \(p\), by
\[
 B_\lambda X=J^{-1}(0,\Pi({\bf1}_{E_\lambda}X')),\qquad
 BX=(B_\lambda X)_\lambda .
\]
With \(x\) satisfying (P1) we claim
\[
 \sum_\lambda\|J B_\lambda X-(0,{\bf1}_{E_\lambda}X')\|^2=o(1),
 \qquad \|Bx\|^2=\|x\|^2+o(1).
 \tag{I1}
\]
For any scalar bidisk algebra contractions \(g\), write \(T_g=M_g^*\) and let a superscript \(\oplus\) denote repetition. Then
\[
 \|B T_gx-T_g^\oplus Bx\|=o(1),\qquad
 \|B^* T_g^\oplus y-T_g B^*y\|=o(1)
 \tag{I2}
\]
whenever \(\sum_\lambda\|y_\lambda\|^2\le1\) and
\(\sum_\lambda\|T_F y_\lambda\|^2=o(1)\), where \(T_F\) is the column of row adjoints. In particular \(B,B^*\) both preserve the limiting singular spaces and \(B\) is an isometry there. These statements also hold componentwise for prior direct sums with partitions, coordinates and scalar multipliers chosen separately per prior component. In (I2) the multipliers on new children repeat the parent multiplier.

To see this, (L2), (L5) hold for every signed indicator as above, by discarding the bounded packing family on both \(X\) and \(T_gX\). Use (P3) and the Carleson packing conclusion of [098, Lemma 2] for these singular vectors. Take independent signs \(\epsilon_\lambda\) and write \(V_\epsilon=\sum\epsilon_\lambda B_\lambda\). Then \(V_\epsilon\) is selfadjoint by orthogonal compression, and (I1) and the first part of (I2) follow by averaging squares. For the second assertion use
\[
 B^*y=\mathbb E_\epsilon V_\epsilon\sum_\lambda\epsilon_\lambda y_\lambda.
\]
The two expected squared norms, for the signed input and for its adjoint error, are respectively bounded and \(o(1)\). Uniformity follows by the same good and bad component argument as in (L6). In detail, at arbitrary tolerance \(\xi\) the commutator on unit inputs has norm at most \(\xi\) for sufficiently small adjoint error along the sequence, uniformly over admissible signs and multipliers. The remaining signed inputs, where the error exceeds that fixed threshold times the norm, have expected squared norm \(o(1)\). This also proves the prior direct sum assertion with no dependence on the number of components. Applying (I2) to each entry of \(F\) gives preservation of singularity in both directions. All limits here first fix \(\eta\).

By (P9) for disk rows and (I1),
\[
 \left(\sum_\lambda
   \|T_{b(p)}(Bx)_\lambda-c_\lambda^*\otimes(Bx)_\lambda\|^2\right)^{1/2}
 \le\eta\|x\|+o(1).
 \tag{I3}
\]
Indeed (P9) applies in total squared norm to the new components, uniformly in row length. The pointwise difference on each derivative piece costs at most \(\eta\), and the derivative projection errors have already been summed in (I1).

## 2. Retention of earlier observations

The forward intertwining in (I2) is also uniform when \(T_g\) is the adjoint of a **row** of arbitrary length and norm at most one, and \(B\) on its output acts componentwise. First use (L3)–(L4) with an arbitrary unit column \(f\) of matching size. Then \(D_g\) has the bound (P7), the vector \(Y=T_gX\) is collectively singular by adjoint commutation, and its packing energy and compact terms remain small by the direct sum argument. All the integrals in (L4) use only Euclidean Cauchy–Schwarz and the norm bound for \(f\). Thus (L2) holds for the row. The discarded packing sets cost \(o(1)\) on \(Y\) in total, and averaging signs gives the result. In particular the estimate is valid for each preceding observation row repeated across its descendants.

Compose \(d\) such splittings, using any chosen one of the three coordinates and any disk observation at each node, depending on the previous labels. For fixed \(d,\eta\) the total map \(B_{\rm tree}\) has (I1) in the norm sense and both intertwinings in (I2) for repeated scalar multipliers. For the terminal vector \(y=B_{\rm tree}x\) one has
\[
 \left(\sum_{\lambda}
  \sum_{i=1}^d
  \|T_{b_{i,\lambda}(p_{i,\lambda})}y_\lambda
                -c_{i,\lambda}^*\otimes y_\lambda\|^2\right)^{1/2}
 \le \sqrt d\,\eta\|x\|+o(1).
 \tag{I4}
\]
Here \(\lambda\) now denotes a leaf, and the label at a step is repeated on all its descendants. At later steps each error in (I3) is carried forward by contractions up to \(o(1)\) by the row intertwining. The estimate also preserves all repeated scalar adjoint inner products on the limiting singular space, since the overall isometry intertwines on that space. Where the constant term of an observation is a vector, the splitting commutes exactly with tensoring by that vector.

If all \(p_i\) are either \(z\) or \(w\), there exist points \((s_\lambda,t_\lambda)\) of the open bidisk with
\[
 \sum_\lambda\|y_\lambda\|^2
   \sum_{i=1}^d
   \|b_{i,\lambda}(p_{i,\lambda}(s_\lambda,t_\lambda))
                         -c_{i,\lambda}\|^2
 \le (d+1)\eta^2\|x\|^2+o(1).
 \tag{I5}
\]
For a leaf, stack the observation errors involving \(z\) into one row of norm at most \(2\sqrt d\), and likewise for \(w\). Apply (P10) to these rows, including empty groups with the zero convention, in total across all leaves. The cost for each group dominates its pointwise squared infimum times the squared leaf norm up to errors summing to \(o(1)\). Choose both coordinates separately to within \(\eta^2/2\) of their respective squared infima. No assertion about joint realization for three dependent coordinates is needed for (I5).

## 3. Consequences for successively evaluated operators

Use (A5) of [An auxiliary disk](2026-12-26-auxiliary-disk.md), now with \(p_i\) chosen from \(z,w,zw\) and disk algebra matrix contractions of arbitrary varying dimensions. Then on the singular space \(\mathcal K\) in (L6) **every scalar action obtained by a uniformly bounded number of these operations is central** in the \(C^*\)-algebra generated by all scalar bidisk actions. Finite sums with uniformly bounded scalar coefficients and fixed bounds on their lengths are included.

Indeed use (I4), with the next observation chosen as the next matrix applied to the selected vector at the preceding stage. For a product \(a\) let \(a_\lambda^0\) be the final frozen scalar. Telescoping as in (A5) writes \(a-a_\lambda^0\) as a sum of bounded analytic columns paired against the observation error rows on this leaf. Taking adjoints gives
\[
 \|B_{\rm tree}\pi(a)x-
     \operatorname{diag}(\bar a_\lambda^0) B_{\rm tree}x\|
 \le C\eta\|x\|
 \tag{I6}
\]
on the ultraproduct, using the forward intertwining and (I4). Both intertwinings imply that
\(B_{\rm tree}^*\operatorname{diag}(\bar a_\lambda^0) B_{\rm tree}\)
commutes on \(\mathcal K\) with every \(\pi(g)\) and every \(\pi(g)^*\). Use the Hilbert space adjoints of the restricted intertwiners, which is legitimate by preservation in both directions. Since \(B_{\rm tree}\) is isometric there, (I6) and \(\eta\downarrow0\) prove the assertion. No limit of the actual partitions is needed.

For a fixed-length row of such expressions using **only \(z,w\)**, a pointwise lower bound \(\delta'\) is retained with the **same constant** on the limiting singular space. Take all products in a single tree. By (I5) and ordinary pointwise telescoping, the diagonal constants in (I6) may be replaced at cost \(O(\eta)\|x\|\) by actual joint values at \((s_\lambda,t_\lambda)\). The choice may depend on the input. Apply the pointwise gap and decrease \(\eta\). The proof works for vector outputs of varying dimension as well when a uniformly bounded number of operator products start at vectors and end at vectors, by the row intertwining and the same telescoping.

The first two sections allow arbitrary fixed finite adaptive branching depth, with no bound on the number of labels. Uniformity in unrestricted depth and a way to treat general bidisk rows remain missing. This is a conditional localization of the **given** singular test. It is separate from the unconditional existence of some tests in (A4).

