# R294. Using disk substitutions as inputs to further observations

27 December 2026, endpoint. Working proof. Sections 1–3 independently obtain the graph statement of [R293 §1](2026-12-27-r293-disk-substitution-and-growing-state-spaces.md). Section 4 records the simultaneous vector test on the selected copies. Use [R292 §1](2026-12-27-r292-moving-powers-disk-substitutions-and-finite-feedback.md) for disk substitution, [R291 (CO1)–(CO5)](2026-12-27-r291-constancy-of-adaptive-disk-observations.md) for connected lifts, [R281 (LE1)–(LE5)](2026-12-27-r281-iterating-the-scalar-level-extension.md) for the independent parameter domains and [R287 (CL1)–(CL2)](2026-12-27-r287-connected-lifts-detected-by-a-summable-family.md) for nonzero indices.

## 1. Statement

Let \(p_1,\ldots,p_l\) be families of holomorphic maps from the bidisk to the open disk with disk substitution, with \(l\) fixed. Each assignment to a countable disjoint union \(X\) of bidisks is arbitrary. One can include \(z,w\) among the inputs by R291. Let \(S=\mathbb D^l\).

* If bounded functions \(f\) of the independent variables in \(S\) admit trees of R281 with arbitrarily small oscillation on each leaf, uniformly at each tolerance over the family, the functions
\[
                  f(p_1,\ldots,p_l)                              \tag{VG1}
\]
are uniformly rigid on the bidisk. If \(f\) are themselves admissible parameters of R281 with common bounds, the outputs have disk substitution.
* In particular, bounded-length words of holomorphic Hilbert contractions in any of these inputs have scalar coefficients with disk substitution, independently of the dimensions. The same holds after feedback on a fixed number of states with pointwise invertible state denominator in the bidisk. These operations can be repeated a bounded number of times, interspersed with arbitrary one-disk substitutions.

The hypotheses on the \(p_i\) are character statements. We need no scalar extension (LE5) for them. The oscillation in the first assertion is in the independent variables on the indicated leaves. We do not infer a lifting result for arbitrary domains cut out by the \(p_i\) in \(X\).

## 2. Graph characters and one step of enlargement

Set \(Y=X\times S\). For \(\chi\in M(H^\infty(X))\) write
\[
             \chi^p(H)=\chi\big(H(x,p(x))\big),\qquad
                       H\in H^\infty(Y) .                        \tag{VG2}
\]
This is a homeomorphism onto the compact set of characters killing the kernel of graph restriction, since functions of \(x\) alone give a right inverse to restriction. For nonempty compact connected \(C\subset U_X\), its image \(C^p\) projects into \(U_X\). In any further union of copies keep \(p\) unchanged on the copies and use the same graph convention.

We lift \(C^p\) using R291 on \(Y\), with each query a function of \(s\in S\). We spell out the changes, including a condition on the entire kernel in (VG2). The argument to be proved for a tree is that there is a compact connected set on enlarged ambient copies projecting onto \(C^p\), consisting of graph characters, each of which has a lift to the union of the leaf domains in those copies. As in R291 one can keep earlier domain restrictions with strictly positive margins. A lift to the domains is only required as a character on the restricted algebra. The graph condition is imposed on the ambient projection.

For one query \(q\) the test we need on a graph continuum is
\[
 \widehat{\phi_t(q)}=0\ \text{somewhere}
        \quad\Longrightarrow\quad
 \widehat{\phi_t(q)}=0\ \text{throughout}.                         \tag{VG3}
\]
This is needed also after any countable copying and for \(t\) varying by copy. At a coordinate \(s_i\) this follows from R292 property 2 for \(p_i\). The projected continuum is still outside the evaluation closure on the enlarged union of bidisks by projection to \(X\).

Assume (VG3) for the query. Apply R291 §§2–5 to it. The individual passage (CO3) works on \(Y\) with the full list of earlier restrictions, using R281 only for the parameters on \(S\), also admitted on the larger polydisk by ignoring \(x\). In the interpolation case of R291 §5 use (VG3) in place of (CO5). To see that the lifted component still consists of graph characters, for each of its members apply R287 §2 with the graph. The product identity there commutes with graph restriction, by pointwise convergence of the products. More explicitly, for the member above \(\chi^p\) with nonzero indexed value take the perturbation separating its value in the fiber as in R287 §1. The same product after restriction to the graph gives a zero at \(\chi\). By (CL1) in the enlarged union of bidisks it has an indexed lift there, whose graph character is the specified one by uniqueness. This proves the needed version for a graph map as well as for copies of inclusions. The old domain lifts persist separately by R287 §2.

Here the graph conclusion applies on the entire set cut out by \(|\widehat a|\ge1/2\) over the original continuum, before using (VG3) on its component. Thus there is no assumption on non-graph characters in (VG3).

In the case avoiding the exceptional region, the construction (CO4) proves the graph assertion directly. Let \(h_j(x,s)\) be an arbitrary bounded family on the enlarged ambient copies, vanishing when \(s=p(x)\). In (CO4) the derivative data at the disk integration point \(v\) are
\[
             \sum_j\partial_{\bar v}\omega_j(v) h_j(x,s).
\]
They vanish when \(s=p(x)\) for **every** \(v\). The split by the \(f_i(v)\) and the Jones integrals in (LE4) preserve this vanishing since \((x,s)\) is fixed throughout the integration. The uncorrected weighted sum also vanishes on the graph. Thus \(H\) of (CO4) is in the graph kernel, and the projected lift annihilates \(h\). This holds for all such families, even with no common regularity in the labels. In both cases R291 gives the connected lift with the domain margins for another step.

## 3. Induction and consequences

At order zero the preceding proof handles each node, including an interpolating zero if one occurs. Inductively let \(q\) be a positive-order query, and apply the assertion for entire trees of lower orders to the alternatives (LE2) for \(q\) at every fixed \(a\) and target \(t\). Exactly as in (CO5), the indicator of the lower-bound alternative is constant as a character value on the connected lift, and cannot be one if a character kills \(\phi_t(q)\). Otherwise the reciprocal on those domains gives a contradiction. The other alternative bounds the character moduli by \(a\) everywhere by projection and the individual lifts. Decreasing \(a\) proves (VG3). This induction concerns the ambient independent variables even though the continuum consists of graph characters. Orders varying by copy can be separated by finitely many idempotents. This proves the tree assertion.

On a tree giving oscillation \(\epsilon\) for \(f\), choose a value per leaf as in (CO1). The lifted continuum has a single character value on this list, and the restricted domains give diameter at most \(2\epsilon\) for \(\widehat f(C^p)\). Use (VG2) and decrease \(\epsilon\) to obtain rigidity. If \(f\) is admissible, (VG3) proves R292 property 2 for \(f(p)\), giving disk substitution.

For the word assertion apply [R282 §§1–2 (CR1)–(CR2)](2026-12-27-r282-contracting-words-rational-slices-and-one-state-feedback.md) on the independent variables, including the tensor-power normalization there. Constant outputs pose no issue by the convention of R292. The proof of R292 §6 now applies on the actual bidisk, since all fixed scalar compressions at zero states have disk substitution, with arbitrary input and output choices per copy. Pointwise invertibility on the entire independent polydisk is unnecessary. The closure under fixed finite iterations follows. R287 §5 gives the corresponding uniform inverse theorem with one free scalar and fixed row length and gap, including the closed-bidisk version.

## 4. What the graph argument does and does not preserve

For instance, a uniformly bounded holomorphic Hilbert column \(v(s)\) of one disk variable can be replaced, at any \(\epsilon>0\), by one fixed vector per label of the enlarged union in a character pairing with **any** unit bounded holomorphic row \(b(x)\). Use the partition of [006 §9 (20)](../../output/pdf/bidisk-corona-2026-12-24/notes/006-bidisk-theorem-D.tex) and the lift for this single partition. For every lifted graph character \(\psi^p\) above \(\chi^p\),
\[
    \left|\chi\big(b(x)v(p_i(x))\big)-
              \psi\big(b(x)v_{\rm label}\big)\right|\le\epsilon . \tag{VG4}
\]
The estimate follows on the restricted domain for \(b(x)(v(s_i)-v_{\rm label})\), then by (VG2). The lift did not depend on the row. A new row varying with the labels is also allowed if the first term is evaluated at \(\psi\) on those same indexed copies. This is a vector estimate via scalar tests and involves no summation of individual character errors.

An arbitrary function on the graph cut down by a leaf need not extend to the independent leaf domain. The graph kernel retained above concerns globally bounded functions, and the individual lift to a restricted domain is not asserted to factor through restriction to the part of the graph inside that domain. Thus replacing an arbitrary \(f(x)\) by an expression valid only where \(p(x)\) satisfies the labels needs a separate argument. Nor does a word estimate at each bounded length give an assertion for growing length or unbounded feedback state count.
