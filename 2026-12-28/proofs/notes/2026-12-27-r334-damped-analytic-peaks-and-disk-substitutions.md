# R334. Damped analytic peaks and a dichotomy for disk substitutions

27 December 2026, endpoint. Working proof. We give a condition on the adjoint actions of the **normalized parameters** \(\beta_b(p)\) that permits a choice. One can either pass to a nonzero singular test on which some normalized parameter tends to zero, or obtain the full Poisson comparison (P7) in maximal second norm and the derivative representation (P9) for all disk substitutions on a remaining invariant subspace. Only in this latter case do we claim that representation on the given vectors. The proof uses a bounded analytic row of peaks even with arbitrarily many nested scales. It does not estimate a sum by multiplying an individual error by the number of centers.

## 1. Hypotheses and statement

Use \(A=A(\mathbb D^2)\), fixed parent length \(m\), closed bidisk gap \(\delta\le |F|\le1\), regular physical probabilities as in [R326](2026-12-27-r326-physical-partitions-for-arbitrary-singular-vectors.md), and \(\mathcal H=\overline A^{L^2(\mu)}\). Put \(T_g=M_g^*\), using Hilbert direct sums for rows. Work with a nonconstant inner \(p\in A\), allowed to move. Then \(U=M_p\) is a pure shift by norm equivalence with ordinary Hardy space and interior point evaluation on \(\bigcap U^j\mathcal H\). Use \(u\leftrightarrow X\in H^2(W)\) and \(G\leftrightarrow A_G\) for vectors and multiplier symbols in this shift. Write
\[
  \beta_b(t)=(t-b)/(1-\bar b t),\qquad
  D_{G,X}(b)=X(b)^*A_G(b)-\int P_b X^* A_G\,dm .
\]
Use [R002 (P7)–(P10)](2026-12-26-physical-projections.md) for the notation.

Use a free ultraproduct along the tests and the closed singular space \(\mathcal K=\ker (T_F)_{\mathcal U}\) as in [R003 §3](2026-12-26-scalar-localization.md). Vectors are represented by bounded sequences and equalities there mean errors tending to zero along the ultrafilter. Include arbitrary moving finite auxiliary Hilbert spaces by identity amplifications. Assume

* For every choice of moving \(b\in\mathbb D\), the action on the singular space of \(T_{\beta_b(p)}\) is normal. We use this also in direct sums of any finite number of copies in each test with separate choices of \(b\) on the copies.

The hypothesis holds under \(s\le1\) for inner scalar coefficients of fixed-length contractive words in \(z,w\), with disk factors and arbitrary finite dimensions. Indeed [R282 §2](2026-12-27-r282-contracting-words-rational-slices-and-one-state-feedback.md) resolves each \(\beta_b(p)\) to any fixed oscillation accuracy \(\eta\) on coordinate trees with uniform bounds. By [R330 (LQ7)–(LQ10)](2026-12-27-r330-a-local-quotient-bound-and-physical-adaptive-partitions.md), on each singular input the action is within \(\eta\) times its norm of multiplication by the conjugate list of constants on physical pieces. For normality one needs the opposite multiplication too. At each node take the kernel of [R328 (UP4)](2026-12-27-r328-one-physical-point-before-all-disk-tests.md) for the incoming vector and form analytic coefficients
\[
               C_j=\sum_a L_a\chi_j(b_a)
\]
in that notation. In uniform absolute sum they are within \(o(1)\) of probabilities. On the incoming vector they assign its physical child up to vanishing squared error by (UP4) and (LQ8), first for the assigned entry and then in absolute sum since the probabilities add to one. Use the choices from R330 on this node. For the assigned entry, the comparison is between two approximations of \((T_{B_j}x_v)_j\). As there, discard nodes of large relative singularity error, using fixed probability coefficients on those nodes. The total squared error summed over the generation still vanishes. Replace \(x_v\) by the physical restriction of the input using (LQ8). The same choices work on any fixed finite list of inputs by stacking. Products of the \(C_j\) along paths are now within vanishing absolute-sum error of probabilities uniformly, and in weighted second norm of the physical indicator list on that stack. Indeed telescope, using the actual indicator path on earlier factors and the uniform bound on later sums. Thus either list of constants, conjugated or not, times the input is approximated by the adjoint of a bounded analytic scalar combination of these products. Both are singular. These arguments apply in direct sums by taking separate choices and using the relative-error normalization of R330.

For each input, take successively better accuracies tending slowly to zero. The opposite multiplication gives a candidate for the adjoint on the singular space. To see that its pairing is correct against arbitrary singular vectors, use the same physical pieces on two inputs by stacking. On the given input the candidate agrees in norm with any previous candidate in the limit, since its conjugate multiplier on this same input approximates the prescribed action and the norm of the difference is unchanged by conjugating the scalar multipliers. Hence the adjoint has the same norm on every input as the action, proving normality. This argument only uses the hypothesis \(s\le1\) to supply this example of the normality assumption.

Define \(\mathcal K_0\) by requiring of \(x\in\mathcal K\), for **every** moving finite disk algebra row \(l=(l_j)\) of supremum Euclidean norm at most one and arbitrary \(b_j\in\mathbb D\),
\[
  \sum_j\left(\|T_{l_j(p)}x\|^2-
         \|T_{\beta_{b_j}(p)}T_{l_j(p)}x\|^2\right)=o(1).          \tag{DP1}
\]
In particular the test precedes passage to the limit. This is a closed subspace by linearity of the defect operators and their norm bound. The conclusions are as follows.

1. If \(x\notin\mathcal K_0\), one can select a nonzero normalized singular sequence with \(T_{\beta_b(p)}u=o(1)\) for suitable moving centers \(b\). Every prescribed finite set of additional uniformly bounded **scalar** adjoint equations tending to zero on \(x\) can be preserved. On this new sequence \(T_{a(p)}u=\overline{a(b)}\otimes u+o(1)\) uniformly over contracting disk rows.
2. The spaces \(\mathcal K_0\) are invariant under all bounded algebra adjoint rows (including their Hilbert array versions). For \(x\in\mathcal K_0\), with Wold function \(X\), one has
\[
   \left\|\sup_{b\in{\rm cone}(\xi),\,\|G\|_\infty\le1}
                    \|D_{G,X}(b)\|\right\|_{L^2_\xi}=o(1),      \tag{DP2}
\]
where the rows may have arbitrary length and any fixed cone aperture is allowed. The constant and the derivative energy on packed boxes vanish as in [098 (12)](../../output/pdf/bidisk-corona-2026-12-24/notes/098-the-slice-endpoint-and-constant-disk-limits.tex). Consequently \(T_{a(p)}\) has (P9) on these inputs. For moving scalar disk contractions \(a\) the actions restricted to \(\mathcal K_0\) are normal and central among the restricted analytic actions.

## 2. Reading the dichotomy

On the indexed sum use \(S=\operatorname{diag}(T_{\beta_{b_j}(p)})\) on its singular space, and \(y=(T_{l_j(p)}x)_j\). The stack is singular by adjoint commutation and the row norm bound. In the ultraproduct, (DP1) says exactly that \(y\) belongs to the spectral subspace \(|S|=1\), by normality and contractivity. Every amplified adjoint for a common scalar symbol acting componentwise commutes with \(S\), hence with the spectral projections by the normal intertwining theorem. The same holds for a rectangular adjoint row between two such spaces, by applying the theorem to the direct sum, or to the individual finite tests after the direct sum amplification in the hypothesis. Therefore \(\mathcal K_0\) is invariant. In particular
\[
         (M_{\beta_{b_j}(p)}y_j)_j
        \quad\text{is singular and is the inverse image of }y
                    \text{ on } |S|=1 .                          \tag{DP3}
\]
Indeed the latter inverse image has the same norm and maps to \(y\). The full adjoint shift is a coisometry, so equality of norms forces that inverse image to equal its isometric right inverse applied to \(y\).

If (DP1) fails, a nonzero spectral projection on some closed disk of radius \(r<1\) is available on \(y\). For the additional scalar equations in item 1, their adjoints annihilate \(y\) and commute with that projection. Partition the disk into finitely many pieces of diameter below \(\eta\). On a nonzero piece normalize the projected vector and let \(c\) be a point of the piece. There \(S-\!c\) has norm at most \(\eta\). The action of \(T_{\beta_{\bar c}(\beta_{b_j}(p))}\) on the indexed sum has norm at most \(\eta/(1-r)\) on this vector by the resolvent formula. The composed automorphisms differ from \(\beta_{b'_j}\) only by constant phases. First choose the accuracy, then representatives, and take a diagonal with \(\eta\downarrow0\). This yields singular indexed vectors on which the new adjoint norm tends to zero. Select one index by averaging the combined squared errors relative to the component squared norms, and normalize. All statements can be interpreted along the ultrafilter by taking decreasing large sets also restricted to test indices at least the accuracy index. For disk rows divide \(a-a(b)\) by \(\beta_b\) at norm cost at most two. This proves item 1.


## 3. A bounded analytic row for packed kernels

Write \(u_j=1-|b_j|^2,\ a_j(t)=u_j/(1-\bar b_jt),\ k_j=a_j/\sqrt{u_j}\). Take any finite list with positive coefficients \(\alpha_j\) for which the point masses \(\sum\alpha_j u_j\delta_{b_j}\) have Carleson box constant at most \(D\), including the whole disk. Constants below may depend on \(D\). Sort in increasing \(u_j\). For fixed \(\tau>0\) put
\[
 h_j(t)=\omega_j\exp\left(-\tau\sum_{i\le j}
          \alpha_i u_i\frac{1+\bar b_i t}{1-\bar b_i t}\right),
 \qquad l_j(t)=\sqrt{\alpha_j}\, t a_j(t)h_j(t),
\]
where \(\omega_j\) is a constant phase making \(h_j(b_j)>0\). Then
\[
  |h_j|\le1,\qquad E_{b_j}|1-h_j|^2\le C D\tau,\qquad
                 \sup_t\sum_j|l_j(t)|^2\le1/(2\tau).           \tag{DP4}
\]
Here \(E_b\) denotes Poisson mean. Indeed at \(b_j\) the exponent's negative real part is bounded by
\[
  2\tau\sum_i \alpha_i u_i
                   \frac{u_j}{|1-\bar b_i b_j|^2}\le CD\tau
\]
since \(1-|b_i b_j|^2\le 2u_j\) for the terms present. Use the normalized kernel embedding, then \(E_b |1-h|^2\le2(1-\Re h(b))\). On the circle put \(s_j=\sum_{i\le j}\alpha_i|a_i|^2\), \(s_0=0\). The sum of the squares there is
\(\sum_j(s_j-s_{j-1})e^{-2\tau s_j}\le1/(2\tau)\), proving the bound by subharmonicity.

Set \(L_j=t a_j k_j\), so \(|L_j|=\sqrt{u_j}P_{b_j}\) on the circle. For arbitrary analytic operator contractions \(H_j\) with range in the Wold coefficient space, including auxiliary factors, we have
\[
  \sum_j\left\|\int X^*(\sqrt{\alpha_j}L_j-l_j k_j)H_j\,dm
     \right\|^2
     \le C_D\tau^{2/3}\|X\|^2.                                  \tag{DP5}
\]
Indeed each norm is bounded by
\(C\sqrt{\alpha_j u_j}(D\tau)^{1/3}
 (E_{b_j}\|X\|^{3/2})^{2/3}\) by Hölder and (DP4), since \(|1-h_j|\le2\).
The nontangential maximal function of the last Poisson power has second norm at most \(C\|X\|\), by the Hardy–Littlewood bound at exponent \(4/3\). Embed by Carleson packing as in R002 (P8). These estimates use no separation or interpolation constant.

## 4. Two low slots

Take \(x\in\mathcal K_0\). For fixed \(\tau\), use (DP1) with the row from (DP4) after a constant rescaling, and \(Y_j\leftrightarrow y_j=T_{l_j(p)}x\). The squared norm lost by applying \(T_{\beta_{b_j}(p)}\) to \(y_j\) is \(u_j\|Y_j(b_j)\|^2\), the squared norm of the slot \(k_j W\). With \(H_j=I\), the two terms in (DP5) are
\(\sqrt{\alpha_j} u_j^{3/2}X'(b_j)^*\) and \(\sqrt{u_j}Y_j(b_j)^*\). Thus, first in the test limit and then as \(\tau\downarrow0\),
\[
                  \sum_j\alpha_j u_j^3\|X'(b_j)\|^2=o(1).
                                                                    \tag{DP6}
\]
Also \(X(0)=o(1)\) by (DP1) at zero. This gives compact vanishing by integrating the uniform derivative estimate there. The integral of \(\ell\|X'\|^2\), \(\ell(t)=\log(1/|t|^2)\), over a packed family of Whitney boxes is \(o(1)\). Choose a maximizing point on each box away from the fixed compact center, use (DP6) with unit coefficients and note that \(\ell\) times area costs at most \(C u_j^3\). Arbitrary finite subfamilies give the full assertion by positivity. We always use area divided by \(\pi\).

For the second low slot put \(A_j=A_{G_j}\) with \(G_j\) arbitrary contracting algebra rows, and \(H_j=(A_j-A_j(b_j))/\beta_{b_j}\), analytic of norm at most two. Use (DP5) with that factor allowed. Since \(P_{b_j}\beta_{b_j}=L_j/\sqrt{u_j}\) on the circle, the two integrals being compared are now
\[
 \begin{split}
  \int X^*\sqrt{\alpha_j} L_j H_j\,dm
       &=-\sqrt{\alpha_j u_j}D_{G_j,X}(b_j),\\
  \int X^*l_j k_j H_j\,dm
       &=\int Y_j^* k_j H_j\,dm
         =\int(\beta_{b_j}Y_j)^* A_j k_j\,dm .
 \end{split}                                                     \tag{DP7}
\]
In the last equality the subtracted constant matrix contributes zero by reproduction at \(b_j\). The last integral is exactly the low slot of \(T_{G_j}M_{\beta_{b_j}(p)}y_j\), written as a row. Its squared norm summed over \(j\) is \(o(1)\) by (DP3) and normal intertwining on the indexed sum. Consequently
\[
               \sum_j\alpha_j u_j\|D_{G_j,X}(b_j)\|^2=o(1).      \tag{DP8}
\]
Again \(\tau\) was fixed until after taking the test limit. This comparison uses a cancellation against the constant symbol. Estimating a bare normalized kernel in first norm here would lose a logarithm.

To get (DP2), first maximize over an arbitrary finite list of pairs \((b_j,G_j)\) within the cone, with zero included as a possible loss value. Give \(b_j\) weight \(\alpha_j u_j\) equal to the Haar measure of rays selecting this pair, breaking ties measurably and dropping zero weights. A box above an arc of length \(l\) receives weight only from a fixed enlargement of that arc, so the packing constant is uniform. Apply (DP8). For each test the full supremum is obtained by increasing finite lists, by continuity in the center, open cones (enlarge aperture if needed), and separability for each finite row length. Monotone convergence and the uniform finite-list bound give (DP2), even if the list sizes needed for approximation are unbounded.

## 5. Multiplication on the remaining subspace

Apply the Green calculation in R002 (P8)–(P10) with (DP2) and \(X(0)=o(1)\). For every contracting disk row \(a\), \(Y\leftrightarrow T_{a(p)}x\), it gives
\[
    JY=(Y(0),Y')=(0,\bar a\otimes X')+o(1)                       \tag{DP9}
\]
in the direct sum with \(L^2(\ell\,dA)\). In particular the constants for this bound are independent of length. The input used for the cross term is precisely the maximal estimate for \(D\) and the Carleson bound for \(\ell |a'|^2dA\).

For \(\theta\) as in R003 (L1), use \(J V_\theta X=(0,\Pi(\theta X'))\), with \(\Pi\) the analytic projection. The argument of R003 (L2)–(L5) gives
\[
   T_G V_\theta x=V_\theta T_G x+o(1),\qquad
             J V_\theta X=(0,\theta X')+o(1).                    \tag{DP10}
\]
Here \(G\) may be a contracting algebra row of arbitrary length. In (L3) use a unit column test in the corresponding direct sum. The pointwise estimates in (L4) use its Hilbert norm and that of the whole output derivative. The inputs to the two integrations by parts are (DP2), compact vanishing and (DP6), also available for \(T_G x\) by invariance. The projection proof uses only (DP6) and the absolute kernel estimate, unchanged under amplification.

In particular \(V_\theta x\) is singular by (DP10) for \(G=F\). To see that it lies in \(\mathcal K_0\), apply (DP10) to \(l(p)\) and \((\beta_{b_j}l_j)_j(p)\) for an arbitrary row in (DP1), and use (DP9) on \(x\). The defect sum for \(V_\theta x\) equals
\[
      \int\ell|\theta|^2\sum_j |l_j|^2(1-|\beta_{b_j}|^2)
                      \|X'\|^2\,dA+o(1).
\]
The integral with \(|\theta|^2\) removed is \(o(1)\) by (DP1) and (DP9). This proves the claim. For \(\theta=a\) or \(\bar a\) with scalar disk contractions, use the uniform smooth approximation in R003 §2 at each fixed tolerance and then closedness. Thus the derivative image of \(\mathcal K_0\) reduces scalar disk multiplication. Equations (DP9)–(DP10) give the stated normality and commutation.

## 6. What packing does not prove

Consider the abstract shift with
\[
 X_n(t)=n^{-1/2}\sum_{j=1}^n t^{2^j}e_j,\qquad
 B_n(t)=\beta_{1/2}(t^M),\quad M=2^{n+1},
\]
where the \(e_j\) are orthonormal. On \(1/2\le |t|<1\) one has
\(\|X_n'(t)\|^2\le C/[n(1-|t|)^2]\) by a geometric sum up to the reciprocal depth and exponential decay afterwards. On the compact center the squared derivative is \(O(1/n)\). Thus the packed integral above is \(O_D(1/n)\), and \(X_n(0)=0\). The zeros \(a\) of \(B_n\) satisfy
\[
    (1-|a|^2)|B_n'(a)|=
       (1-|a|^2) M |a|^{M-1}/(1-|a|^{2M})\ge1/2
\]
by the geometric sum, giving uniform product separation. Yet
\(T_{B_n}X_n=-X_n/2\) exactly by the frequency cutoff. This example concerns the packed estimate alone. It does not produce a failing parent or contradict normality.

The first alternative in §1 may change the vector. It does not transfer an arbitrary difference of norms to the selected vector. The argument proves invariance of \(\mathcal K_0\) under the analytic adjoints. It has not shown this space reduces them on \(\mathcal K\), or controlled the action on its orthogonal complement. A next test is to localize a nonnormality defect using a row of peak adjoints while retaining a lower norm bound on that defect. The unrestricted endpoint remains open.
