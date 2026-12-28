# R282. Contractive words, rational slices and one-state feedback

27 December 2026, endpoint. Working proof. We establish two closure properties for the normalized level condition [R281 (LE2)](2026-12-27-r281-iterating-the-scalar-level-extension.md). We also give an absolute oscillation estimate for one-state feedback without a lower bound on the denominator. The distinction between the two estimates matters for further composition.

## 1. Setup and use of the estimates

Use the polydisk, lower order parameters, partitions and trees of R281 §§1–2. All lower order families used below have common bounds in that definition. For \(\phi_t(u)=(u-t)/(1-\bar t u)\) a sufficient test for admitting a new nonconstant disk parameter \(p\) of higher order is the following. For every \(\epsilon>0\) and \(t\in\mathbb D\), produce a tree with queries only on lower order parameters, such that
\[
           \operatorname{osc}_{\text{leaf}}\phi_t(p)\le\epsilon .
                                                               \tag{CR1}
\]
Here and below oscillation means the supremum of the norm of the difference for two points of the same leaf. The depth, overlap and constants in (LE1) must be uniform in \(t\) and the member of the family for fixed \(\epsilon\). In (LE2) at radius \(a\), use \(\epsilon=a/4\). A leaf meeting \(|\phi_t(p)|<a/2\) lies inside \(|\phi_t(p)|<a\), and the other leaves have lower bound \(a/2\). Constants in disk operations are evaluated separately whenever the operation is defined.

The weaker test with just \(t=0\) at every accuracy is called the absolute estimate below. For a Hilbert-valued function this means the same oscillation statement for that function. A bounded number of tests can be made successively, concatenating trees. The partition input is [006 §9 (19)–(20) and §51 (120)](../../output/pdf/bidisk-corona-2026-12-24/notes/006-bidisk-theorem-D.tex). In particular, for a word
\[
 W=T_s(q_s)\cdots T_1(q_1),\qquad \|T_i(\zeta)\|\le1,            \tag{CR2}
\]
the \(T_i\) act between Hilbert spaces and are holomorphic on each input vector. Each \(q_i\) is a previously admitted parameter. Constant contractions can also occur. For a fixed unit ball input \(v\), one obtains an absolute estimate for \(Wv\), uniformly in the spaces and the operators at bounded length \(s\). Partition the first disk for \(T_1(\cdot)v\) at oscillation \(\eta\), choose a representative output in each nonempty support, and continue with the next factor on that fixed vector. After \(j\) factors the error is at most \(j\eta\) by contractivity, hence the oscillation at most \(2j\eta\). This procedure only uses (20) on one fixed input at a time. A bounded linear output multiplies the estimate by its norm.

The division conclusion throughout is [R281 (LE3)](2026-12-27-r281-iterating-the-scalar-level-extension.md). For instance take a row \(F=[g,J]\) with Euclidean bounds \(\delta\le|F|\le1\), one arbitrary scalar \(g\), and \(J\) within a fixed uniform error \(\epsilon_0<\delta/2\) of functions having the absolute estimate. Choose an oscillation strictly below \(\delta-2\epsilon_0\) for the approximant, so \(J\) itself has leaf oscillation below \(\delta\). Then \(FG=1\) with a uniform bounded holomorphic column. For parents in the bidisk algebra require the gap on the closed bidisk. Dilating the column and correcting the scalar pairing costs at most a factor two by R281 §1. This application requires only the absolute estimate for \(J\). Parameters admitted via (CR1) may themselves be queried with arbitrary allowed partitions in subsequent steps.

## 2. Scalar coefficients of contractive words

Suppose \(p=u^*Wv\) in (CR2), \(\|u\|,\|v\|\le1\). Then (CR1) holds with no dependence on dimensions. In fact
\[
 \phi_t(p)=-t+\sum_{n\ge1}c_n p^n,\qquad
 c_n=(1-|t|^2)\bar t^{\,n-1},\qquad \sum_{n\ge1}|c_n|=1+|t|\le2 .
\]
Use the operators \(\widehat T_i=\bigoplus_{n\ge1}T_i^{\otimes n}\), the input \(\widehat v=(|c_n|^{1/2}v^{\otimes n})_n\) and the output functional with blocks \(\operatorname{sgn}(c_n)|c_n|^{1/2}(u^*)^{\otimes n}\), where \(\operatorname{sgn}(c)=c/|c|\) for \(c\ne0\) and zero at zero. The functional and input each have norm at most \(\sqrt2\). This represents \(\phi_t(p)+t\) by a word of the **same** length. The new operators are contractions, holomorphic on fixed vectors by first testing finite sums of elementary tensors and then approximating arbitrary vectors in norm, uniformly in the disk. Section 1 gives (CR1). No bound for the powers or for \(1/(1-|t|)\) enters.

This includes arbitrary absolutely convex sums of scalar words with a common list of queried parameters, by a direct sum over the words and the same square-root weighting of the endpoints. The list may be padded by identity factors. In particular the conclusion applies to scalar bilinear pairings of two holomorphic Hilbert ball maps on earlier parameters. For a general bounded word representation with product of norm bounds greater than one the tensor-power argument may charge an exponential factor. Mere boundedness of the represented scalar by one does not justify dropping that factor.

## 3. A rational degree bound in one variable

Let \(P(x,y)\) be any scalar bidisk Schur function. Suppose that, for every fixed \(x\), the disk function \(P(x,\cdot)\) is rational of degree at most \(e\), allowing cancellation and constants. There is no degree bound in \(x\). Then for any two earlier parameters \(q,r\)
\[
                         p=P(q,r)                               \tag{CR3}
\]
satisfies (CR1), uniformly for fixed \(e\). A more general sufficient condition is the uniform coefficient bound
\[
   \phi_t(P(x,y))=\sum_{k\ge0}a_{k,t}(x)y^k,\qquad
           \sup_{t,x}\sum_{k\ge0}|a_{k,t}(x)|\le L .             \tag{CR4}
\]
A uniform bound on the trace norms in [R119 (TS1)](2026-12-26-trace-class-slices.md) for **all normalized functions** \(\phi_t(P)\) suffices as well. We detail the argument of [006 §52 (121)](../../output/pdf/bidisk-corona-2026-12-24/notes/006-bidisk-theorem-D.tex) to include bounded holomorphic data directly.

For a fixed \(t,x\), write \(a_k=a_{k,t}(x)\). In the rational case, if \(P(x,\cdot)=A/B\) is reduced with \(B(0)\ne0\), then
\[
              \phi_t(P(x,\cdot))=(A-tB)/(B-\bar t A).
\]
The denominator at zero is nonzero and degrees are still at most \(e\). As in R119 (TS4), \(H=(a_{i+j+1})_{0\le i,j<N}\) has rank at most \(e\) by the coefficient recurrence expressing every column \(j\ge e\) in terms of the preceding \(e\). Its norm is at most one by compression of multiplication from the modes \(-1-j\) to the modes \(i\) of the circle. Equivalently use radial dilations and take a finite matrix limit. Thus \(\|H\|_{S_1}\le e\). For the trace norm hypothesis use its bound \(E\) instead of \(e\).

Take \(D_{ij}=\operatorname{sgn}(a_{i+j+1})/(i+j+1)\) when \(i+j+1\le N\), zero otherwise. With weights \((j+1)^{-1/2}\), the portions \(j\le i\) and \(j>i\) of the absolute weighted row sum are each bounded by \(2(i+1)^{-1/2}\), by summing \((j+1)^{-1/2}/(i+1)\) and \((j+1)^{-3/2}\), respectively. Symmetry and the Schur test give \(\|D\|\le4\). Consequently
\[
       \sum_{k=1}^N |a_k|=\operatorname{tr}(HD^*)\le4\|H\|_{S_1}.
\]
Letting \(N\) increase gives (CR4) with \(L=1+4e\) or \(1+4E\).

To use (CR4), fix \(t\), omit it in the indices and factor the analytic coefficient functions as
\[
 a_k=b_k d_k,\qquad
       \sup_x\sum_k |b_k(x)|^2,\quad
       \sup_x\sum_k |d_k(x)|^2 \ \le L .                         \tag{CR5}
\]
For completeness choose radii \(r_j\uparrow1\) missing the moduli of all zeros of the countably many nonzero functions \(a_k\). For each such \(k\) remove the finite Blaschke product of the zeros of \(a_k(r_j x)\) on the open disk, with multiplicities. The resulting quotient is holomorphic and zero-free on a neighborhood of the closed disk and has a holomorphic square root there, shrinking to a slightly enlarged disk if needed. Use that square root for one factor and multiply it by the Blaschke product for the other. Use zero factors for identically zero coefficients. On the unit circle the squared modulus of each factor is \(|a_k(r_j x)|\). For each finite partial sum the bounds in (CR5) follow on the disk by subharmonicity. A diagonal Montel subsequence gives the desired analytic factors of all \(a_k\), retaining the bounds first on all finite partial sums and then on the full sums. The vectors are Hilbert holomorphic by the local norm bounds and finite-coordinate testing.

Now \(\phi_t(P(q,r))\) equals the product of the row \((d_k(q))_k\), the diagonal operator with entries \(r^k\), and the column \((b_k(q))_k\), using bilinear pairing. This is a word of length three with endpoint norms at most \(\sqrt L\) each. The diagonal is holomorphic on each fixed vector by truncation. Apply the absolute estimate of §1 **after** the normalization. This proves (CR1) without tensoring factors of norm greater than one.

Two examples are useful.

* For the stable polynomial reflections \(\widetilde Q/Q\) of [R111 (BI1)](2026-12-26-bounded-bidegree-inner-levels.md), the torus modulus is one and the denominator is zero-free on the closed bidisk. The maximum principle gives contractivity and the second degree bound \(e\) suffices in (CR3), allowing the first degree to vary. This conclusion concerns admissible parameters for R281. It does not assert an unrestricted auxiliary identity (BI1) for a separate arbitrary parent of many entries when the first degree grows.
* Let \(\left(\begin{smallmatrix}D(x)&C(x)\\ B(x)&A(x)\end{smallmatrix}\right)\) be an arbitrary holomorphic disk contraction on \(\mathbb C\oplus\mathbb C^e\). The transfer
  \[
           P(x,y)=D(x)+yC(x)(I-yA(x))^{-1}B(x)
  \]
  is admissible in (CR3). Indeed the inverse exists for \(|y|<1\), and with \(s=(I-yA)^{-1}B\), the contraction sends \((1,ys)\) to \((P,s)\), giving \(|P|\le1\). The determinant and adjugate formulas give numerator and denominator degrees at most \(e\) in \(y\). The case \(e=0\) uses \(D\) alone. No bound on the matrix derivatives, pole distances or radii of earlier parameters is needed.

## 4. A single feedback state in a contractive word

Here the entire colligation can depend on several earlier parameters. Use (CR2) between Hilbert spaces with one extra scalar coordinate on each side, and write
\[
        W=\begin{pmatrix}A&b\\ c&d\end{pmatrix}:
        \mathcal H\oplus\mathbb C\longrightarrow
        \mathcal K\oplus\mathbb C,\qquad
        U=A+b(1-d)^{-1}c .                                      \tag{CR6}
\]
For \(d\equiv1\) set \(U=A\), since both off-diagonal blocks vanish. If \(|d|=1\) anywhere in the polydisk, the scalar maximum principle and contractivity likewise give \(U=A\). In all other cases \(U\) is a holomorphic contraction on fixed inputs, because \(W(v,s)=(Uv,s)\) for \(s=cv/(1-d)\).

**Absolute estimate.** For each fixed \(\|v\|\le1\), the functions \(Uv\) have the absolute estimate of §1, uniformly in \(v\), the Hilbert spaces and the word at each bounded length. The queries use the original parameters and, if nonconstant, the scalar word coefficient \(d\) admitted by §2. There is no uniform lower bound required for \(|1-d|\).

First partition the \(d\)-disk into cells with a label \(h=2^{-k}\), \(k\ge-1\), satisfying on each support
\[
           h/2\le |1-d|\le2h,\qquad
                    \operatorname{diam}(\text{support})\le\eta h, \tag{CR7}
\]
where \(0<\eta<1\) will be chosen. To construct the partition take nonnegative smooth dilates of a bump in \((1/2,2)\) positive on \([2/3,3/2]\), applied to \(|1-d|/h\), normalizing by their sum. These intervals cover \(0<|1-d|<2\) with a uniform positive lower bound on the normalizing sum. At scale \(h\) multiply by a planar grid partition of diameter at most \(\eta h\) with derivative sum at most \(C/(\eta h)\), obtained by rescaling smooth normalized translates of a fixed square bump. Restrict to the disk. The partition is locally finite with bounded overlap and derivative sum at most \(C_\eta/|1-d|\). This density satisfies (LE1). In fact \(1-|d|\le|1-d|\), and any box above an arc of normalized length \(l\) has area at most \(2\pi l^2\). Integrate \(1/|1-d|\) on its portion in \(|1-d|<l\) by polar coordinates about 1, and use \(1/l\) on the rest. The sum is at most \(4\pi l\). For constant \(d\) in the disk choose one label and omit the query.

On each branch take \(n=\max(1,\lfloor1/(4h)\rfloor)\). Two further word outputs on fixed vectors, followed by constant contractions, are
\[
          B_n=\sqrt n\, d^{\,n-1} b,\qquad
          C_n=\sqrt n\, d^{\,n-1} cv .                           \tag{CR8}
\]
For \(B_n\) use the tensor power \(W^{\otimes n}\) on the tensor power of the last unit input. In \((\mathcal K\oplus\mathbb C)^{\otimes n}\), project onto the orthogonal sum of the \(n\) subspaces with exactly one \(\mathcal K\) slot and scalar slots elsewhere. Identify this sum with \(\mathcal K^n\), then sum the entries divided by \(\sqrt n\), a contraction. The result is \(B_n\). For \(C_n\) take the input which sums the \(n\) tensors with \((v,0)\) in one slot and the last unit vector in all other slots, divided by \(\sqrt n\). Orthogonality gives norm at most one. Apply \(W^{\otimes n}\) and take the all-scalar output. This gives \(C_n\). In both cases each original factor is simply replaced by its tensor power, preserving length and contractivity. In particular both outputs have norm at most one.

With \(d^0=1\) put
\[
         D_n(d)=n(1-d)d^{2n-2},\qquad
                 Uv=Av+B_n C_n/D_n(d).                           \tag{CR9}
\]
On (CR7), \(1/8\le nh\le2\). If \(n>1\), then \(h\le1/8\), \(|d|\ge1-2h\), and \(\log(1-2h)\ge-4h\). Hence \(|d|^{2n-2}\ge e^{-2}\) by \(nh\le1/4\) in this case. The bound holds trivially when \(n=1\). Thus \(|D_n|\ge\kappa=e^{-2}/16\). Along a segment joining any two values in a cell, \(|d|\le1\) and \(|1-d|\le2h\) still hold, so
\[
       |D_n'(d)|\le n+4n(n-1)h\le 9n .
\]
For \(n=1\) this uses the derivative of \(1-d\) directly. The oscillation of \(D_n\) is at most \(18\eta\), and that of its reciprocal at most \(18\eta/\kappa^2\), by using the endpoint lower bounds only.

Apply §1 to \(Av,B_n,C_n\) at oscillation \(\eta\) each. By (CR9) the total oscillation is at most
\[
               \eta(1+2/\kappa+18/\kappa^2).
\]
Choose \(\eta\) accordingly. Only the tensor exponent depends on the dyadic label. The constants of the queried partitions and the tree depths at this accuracy remain uniform. This proves the absolute estimate.

**Consequences.** A bounded number of factors of type (CR6), interspersed with the original disk contractions, can now be applied successively to a fixed input for the absolute estimate. At each stage freeze the new output on that branch for the previously chosen fixed input. The preceding error is propagated with factor at most one by contractivity. Hence bounded sums of bounded linear images of such outputs are admissible approximants to \(J\) in §1, with uniform bounds on the lengths, counts and norms.

If \(p=u^*Uv\), \(\|u\|,\|v\|\le1\), is uniformly bounded in modulus by a fixed \(\rho<1\), then (CR1) follows as well. Indeed \(|\phi_t'(s)|\le(1-\rho)^{-2}\) for \(|s|\le\rho\). In particular one can admit all \(\lambda u^*Uv\) with \(|\lambda|\le\rho\) as new parameters when nonconstant. The same strict range observation applies to any scalar family with the absolute estimate.

## 5. Checks and the unproved step

The tensor normalization in (CR8) uses exactly one nonscalar input or output slot. A bound by \(1/\sqrt n\) on each original off-diagonal term alone gives no small feedback error. For example take a constant unitary
\[
    W=\begin{pmatrix}-r&\sqrt{1-r^2}\\ \sqrt{1-r^2}&r\end{pmatrix},
      \qquad 0<r<1 .
\]
Then \(U=1\), although \(A=-r\) and both off-diagonal entries tend to zero. Cutting off the feedback at any fixed number \(M\) of geometric terms loses \((1+r)r^M\) as \(r\uparrow1\). Thus a uniform truncation argument for this class already fails on constants.

Section 4 leaves open (CR1) for the unrestricted scalar output of (CR6) when \(t\) may approach the boundary. Absolute accuracy alone would have to resolve differences of order \(1-|t|\) near \(t\). For example \(s=t\) and \(s'=t-(1-t)\) with \(t\) real tending to 1 have vanishing difference while \(|\phi_t(s')|\to1/3\). The missing uniformity is independent of removing the singular denominator at 1 in (CR9). One further test is to form the normalized scalar transfer by attaching \(\phi_t\) at the output, and estimate absolute oscillation for the resulting two-state feedback with constants independent of the state contraction. No such general estimate, unrestricted approximation theorem or strict endpoint conclusion is asserted here.
