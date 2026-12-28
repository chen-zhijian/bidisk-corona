# R434. The commutant orbit at the bottom of the original row

28 December 2026. Endpoint. Conditional estimates and a check of the last normalized arguments. The original inverse cost remains uncontrolled. Section 2 excludes cancellation at the original pair minimum on a larger radius than the bounded-cost assertion of R433, without a commutator hypothesis. Section 3 treats arbitrary vectors at a higher cost.

## 1. Rows, laws, and the selection

Fix length \(m\ge2\) and \(0<\delta<1\). For \(A=A(\mathbb D^2)\) use Euclidean norms on the whole closed bidisk and infimal column costs \(C_F\) in \(A\). Individual finiteness follows since any character evaluates the two coordinates in the closed disk, hence is evaluation by polynomial density. If the ideal were proper a maximal ideal would contain it. Uniform boundedness for the class \(\delta\le |F|\le1\) gives the bounded holomorphic statement with the same infimal bound by normal families on dilations, allowing slack tending to zero. Conversely dilate a bounded holomorphic inverse of continuous data. Its new pairing with \(F\) differs from one by at most the column bound times \(\|F-F_r\|_\infty\). Divide by that pairing for \(r\) near one, then take the infimum. For \(m=1\) the reciprocal suffices.

Assume failure at the given length and gap. Use the sequence in [R199, SAP1](2026-12-26-stability-under-analytic-row-perturbations.md), with
\[
 M=C_F\to\infty,\quad H=MF,\quad\lambda=M^{-1},\quad
 q=(1+\log M)(1+\log(1+\log M))^2,\qquad b=q/M.
\]
For clarity, the reciprocal of cost is 1-Lipschitz on gapped rows by correcting a near-inverse and reversing the roles. For the function \(p\) used in R199, \(p'(v)=1/(vq(v))\) in the reciprocal variable. The successive improvements of \(p\) minus the travel cost bound the sum of the step lengths by \(p(\lambda_0)\), and summability of the positive deficits follows by taking at least half at each step. Completeness and continuity give the limiting comparison on the starting ball of twice this radius. Integrating \(p'\) from \((1-u)\lambda_*\) to \(\lambda_*\) gives a lower bound \(c u/q(\lambda_*)\) for \(0\le u\le1/2\). The smaller shift ball fits since \(q(\lambda_*)^{-1}\le q(\lambda_0)^{-1}=o(p(\lambda_0))\). Dividing the row by \(\max(1,\|F_*\|_\infty)=1+o(1)\) preserves the estimates up to class constants by homogeneity. Thus \(C_{F+W}\le2M\) for every algebra perturbation of size at most \(c/q\). The selected gap is \(\delta-o(1)\), so use \(\delta/2\) on a tail. Contradicting such a necessary sequence would exclude failure in the starting class. The estimates need not hold for every parent in that class.

The selection precedes every choice of law. On an exact original law \(\nu\) of [R099](2026-12-26-exact-norming-law-and-defects.md), set \(X=\overline A^{L^2(\nu)}\). One can obtain the law by separating the convex upper set of continuous real functions majorizing \(|g|^2\) for some algebra \(Hg=1\) from functions strictly below 1 on the torus. The separator is positive by upward closure and normalizes to a probability. Density and correction with a single algebra inverse give the same minimum in \(X^m\). Algebra near-minimizers converge in second norm by orthogonal projection to the unique minimum \(g_0\), with \(|g_0|=1\) a.e. by a subsequence. Write \(T=M_H^*\). Then \(T^*T\ge I\) by near-inverses. The minimum for right side 1 is \(T(T^*T)^{-1}1\), of squared norm \(\langle (T^*T)^{-1}1,1\rangle=1\). Thus \(T1=g_0\). None of this identifies \(\nu\) with the norming law for a tensor power or the phase distance of [R229](2026-12-26-the-phase-in-operator-norm.md).

## 2. A bound even for distinct input and output vectors

Let \(\pi\) be a unital completely contractive Hilbert representation, \(T=\pi(H)^*\). For **pairs**, any algebra \(Hg=1,\ \|g\|_\infty\le2\) admits \(H D_i=g_i,\ \|D_i\|_\infty\le Cb\), by R199 (SAP5). An independent derivation is to differentiate the bounded centered column \((F+x)G(x)=\lambda\) in §4 and take \(D_i=-\lambda\partial_iG(0)\). For any operator row \(U\) of norm at most \(r\), each entry commuting with both represented entries of \(H\), this gives
\[
 U\pi(g)=\pi(H)\sum_{i=1}^2 (I_2\otimes U_i)\pi(D_i),
 \qquad
 \boxed{\quad \|\pi(g)^*U^*x\|\le C b r\|Tx\| .\quad}            \tag{COB1}
\]
In particular \(\|\mathbf1_{[0,A_0^2]}(T^*T)U\pi(g)\|\le C b r A_0\). Only the original entries are commuted. The same proof works for rectangular intertwiners between two representations, using the output representation for \(T\) and the input one for \(g,D_i\). It also works on honest amplifications. No commutation of compressed shifts is presumed.

In a single representation let \(x\) be unit, \(\tau=\|Tx\|\) and take \(\|g\|_\infty\downarrow1\) at this parent. Since \(\pi(g)^*Tx=x\), one obtains
\[
 \|(T-U^*)x\|\ge 1-Cbr\tau,\qquad
 \|(T-U^*)x\|^2
 \ge \tau^2+\|U^*x\|^2-2Cbr\tau-2\sqrt{\tau^2-1}\|U^*x\| .
                                                               \tag{COB2}
\]
For the second inequality expand the square after observing
\(\|Tx-\pi(g)x\|^2\le\tau^2-2+\|g\|_\infty^2\). There is no convergence assertion about the columns in general representations. At \(x=1\) on the actual original norming law,
\[
 \left|\|(T-U^*)1\|^2-1-\|U^*1\|^2\right|\le 2C b r .
                                                               \tag{COB3}
\]
Thus for every \(r=o(M/q)\), even shifts of unrestricted mutual commutator cannot cancel any fixed fraction on this vector. If their residual tends to one there, their adjoint output tends to zero. Coordinate tests with just a single operator give \(|\langle U_i^*1,(g_0)_j\rangle|\le C b r\) for all \(i,j\). As a sharp scaling check \(U=c\pi(H)\) gives correlation \(c\) in modulus for \(c\ge0\), at norm at most \(cM\). Removing the commutation condition altogether allows the rank-one column \(U^*x=\langle x,1\rangle g_0\) of norm one, with zero residual. By (COB3) it cannot obey the commutation condition on a late pair.

For general \(m\), if \(H^{\otimes j}D_i=g_i\) with \(\|D_i\|_\infty\le a\), the same argument bounds \(\|\pi(g)^* U^*x\|\) by \(m a r\|T^j x\|\), with ordered iteration. [R425 (XDT7)](2026-12-27-r425-descent-through-exterior-degrees-and-the-mth-tensor-cost.md) gives \(j=m-1,\ a=C b^{3^{2-m}}\) using constant slack. This higher iterate need not be small at the original minimum. In fact for \(m\ge3\) the product of the rate and the norm of this iterate is bounded below there by R427 (OBV2).

## 3. Removing the commutator restriction at the price of a growing bound

For every fixed \(\eta\in(0,1)\) and integer \(n\ge2\) with \(n\eta>1\), the selected pairs admit an operator right inverse of \(\pi(H)-U\) of norm
\[
                     C_{\eta,n,\delta}\,q^{n-2}
        \quad\text{for }\|U\|\le M^{1-\eta}                     \tag{COB4}
\]
on a tail. Here and below a bound on a cost denotes an upper bound. All the commutations with \(H\) are retained. No small commutator of the letters is assumed and no center is prescribed in (COB4). At \(n=3\) this gives cost \(O(q)\) beyond the square-root scale up to \(r=o(M^{2/3}q^{-2/3})\).

Indeed use the homogeneous tensors \(V_n,D_{n-1}\) of [R409, HST7–HST8](2026-12-27-r409-holomorphic-shift-families-and-inverse-costs-of-every-tensor-power.md) for the **physical** row. Use \(\mathcal D_j\) for its symmetric tensors here to avoid confusion with §2. They have
\[
 F V_n=\mathcal D_{n-1},\qquad
 F^{\otimes(n-1)}\mathcal D_{n-1}=1,\quad
 \|V_n\|\le C M(C'q)^{n-1},\quad
 \|\mathcal D_{n-1}\|\le C M(C'q)^{n-2}.
\]
For pairs these follow directly by expanding the centered column for \(F-z^t\), divided by \(\lambda\). Split every monomial equally among its words in the nondistinguished slots. The polynomial recurrence says the first contraction is the symmetrization of the previous tensor. This first contraction saves one factor \(q\).

Put \(B_n=V_n\) and \(B_j=F B_{j+1}\) in descending order, contracting the first slot only. Thus \(B_0=1\) and \(\|B_j\|\le C M(C'q)^{n-2}\) for \(1\le j<n\) by pointwise contraction. Define \(s=r/M<1,\ A_i=U_i/M\) and form a column \(Z\) by summing for \(j=1,\ldots,n\) the terms with component \(a\)
\[
 \sum_{i_1,\ldots,i_{j-1}}
 A_{i_1}\cdots A_{i_{j-1}}\pi((B_j)_{a i_1\ldots i_{j-1}}).
\]
The row of words has norm at most \(s^{j-1}\) by iteration. The cancellation is exact through level \(n-1\), leaving
\[
 \|I-(\pi(F)-A) Z\|\le s^n\|V_n\|,\qquad
 \|Z\|/M\le C(C'q)^{n-2}/(1-s)+C s^{n-1}(C'q)^{n-1}.
\]
The first bound tends to zero in (COB4). Right multiplication of \(Z/M\) by the inverse of the pairing proves the assertion. The same finite argument for length \(m\) uses the factor \((M/q)^{2m-4}\) on the right of both estimates from R409 (HST1), taking \(n\eta>2m-3\). It is particularly inefficient for large \(m\). As a check, replacing \(\pi(H)\) by \(\pi(F)\) in the conclusion changes the allowed radius to \(r/M\) and multiplies the inverse cost by \(M\).

## 4. Checks of the conditional proofs

For [R432](2026-12-27-r432-infinite-ordered-lifts-and-operator-perturbations.md) the essential uniformity is before passing to infinite depth. In [R400](2026-12-27-r400-uniform-division-of-exterior-products-of-near-inverses.md), a cycle \(Z\) of degree \(m-2\) is pointwise a simple vector in the kernel of \(F\), so also belongs to the kernel of the exterior test row \(h\). The determinant class with \(p_s\) is independent of the shifted solution by replacement with an algebra inverse in a difference. The double-pole integral of the constant in (ECD6) vanishes also on the diagonal. The resulting lift costs \(O(q)\) through \(F\), hence \(O(b)\) through \(H\). For \(m=2\) the cycle is a scalar and the same conclusion also follows by differentiation. In R425 the bounded mesh overlaps and derivative bounds in (XDT5) are independent of the disk radius, and \(\Theta=(1+s hG)\partial_{\bar s}G-s(h\partial_{\bar s}G)G\) satisfies \(H\Theta=0,\ h\Theta=h\partial_{\bar s}G\). A degree \(k\) cycle \(W\) equals \(\iota_H(g\wedge W)\). Retaining the lifted index last gives the finite-depth recursion in [R431](2026-12-27-r431-controlling-every-partial-contraction-in-the-exterior-descent.md), with \(S\mapsto S^3\) and disk cost \(O(S^2)\). At depth \(n\) in R432 use the norm on inputs induced by the weighted sum of lifts, equivalent to the algebra norm at fixed \(n\). Boundary lifts cost \(O((1+rL)/R_k)\) by prepending the scalar chain. Area costs \(O(R_k^2(1+r E_{k+1}))\). Neither constant depends on depth. For \(w_1=r,\ R_k=A_0 r w_k,\ w_{k+1}=rR_k^2 w_k\) the powers obey \(\ell_{k+1}=3+3\ell_k\), hence \(\ell_{m-1}=p+1,\ p=(5\cdot3^{m-2}-5)/2\). Boundary fractions pay \(O_m(L/A_0)\). Choose \(A_0\) first, then shrink \(c\) in \(r\le c b^{-1/(p+2)}\) for the final \(O_{m,A_0}(b r^{p+2}L)\). The sum is empty for pairs. At half the radius repeat the finite block by appending its end tensor on the right. The ratio \(r^n\|B_n\|\le C 2^{1-n} r(2r)^p\) can be made at most \(1/2\). This proves the infinite chain with prescribed initial column. The substitution in §3 above verifies the order also in (IOL5).

For [R433](2026-12-27-r433-commutator-corrections-for-shifts-of-a-pair.md) the determinant lift [A045 (2)](../../output/pdf/bidisk-corona-2026-12-24/notes/045-trace-powers-and-corona-measures.tex) allows the prescribed zeroth determinant of \(g/\lambda\) with \(p=F^*/|F|^2\). Lift the other Taylor coefficients within twice the quotient norm and shrink the polyradius by a constant. Multiplication by \(\lambda\) gives a bounded \(G(x)\) with \(G(0)=g\). With the notation of R433, differentiating the wedge gives \(U=F\operatorname{adj} N,\ D=\operatorname{adj}N=TI+B\) and \(JN^t=DJ\). The error \(R=U-hF\) has size \(\lambda/|F|\). Squaring \(FB=(h-T)F+R\), using \(B^2=P I\) and the second derivative lifts for the entries, gives \(P-(h-T)^2=O_\delta(\lambda q)\). Telescoping and the two binomial expansions give (CC2) with \(\Lambda=C_\delta q\), including the second expansion of A045 (14). In (CC3), the plus sign for \(c_j F\) follows from \(J^t J=I\). The linear coefficient is \(V=-\lambda(T^jD+c_j I)J\), hence \(V_{21}-V_{12}=2\lambda(T^{j+1}+c_j)\). Symmetrizing the two possible orders costs one half, giving the positive \(\lambda K W\) term of (CC4). At degree \(l\ge2\), at most \(l\) swaps per insertion give a total bounded by
\[
 C\|W\|\Lambda^j\|K\|\sum_{l\ge2}l(l+1)r^{l-1}(\lambda\Lambda)^l
       \le C\|W\|t r\lambda\Lambda^{j+5}.
\]
The correction \(-\lambda^2KW\pi(X_{j+1})/(j+1)\) has the required sign. In every term the new words precede \(W\), which precedes the represented coefficient. The choice \(W_j=(-\lambda K)^j/j!\) leaves \(-W_d\pi(T^d-FZ_d)\) after the terminal correction. Only this analytic difference is represented. Its norm before applying \(W_d\) is at most \(q C_\delta'{}^d+C\lambda\Lambda^{d+3}\) by (CC2). For \(d=\lfloor\eta\log M/(4\log\Lambda)\rfloor\) and \(t\le c_{\eta,\delta}\log M/\log\log M\), choose the constant so \(e C_\delta't/d\le1/2\). Then \(q2^{-d}=o(1)\) and \((1+t)e^t r\lambda\Lambda^{d+6}=o(1)\) for \(r\le M^{1-\eta}\). The surviving sum is \(\|g\|_\infty\sum_{j\ge0}(at)^j/(j+1)!\) up to \(o(1)\), \(a=\|h\|_\infty\le4/\delta\). This checks the quotient at zero, the \(o(1)\) distance for \(t=o(1)\) and bounded cost at \(r=O(\sqrt M)\).

For [R430](2026-12-27-r430-noncommuting-moments-of-pointwise-zero-products.md) the same mesh with a coordinate row gives (NKM2) by testing the scalar Cauchy–Green formula, with boundary cost \(C t_2/R\) and disk cost \(C R^2\sup_K|u^*L(K)v|\). With \(t_2\le B\), pass to a finite-dimensional Hausdorff limit first at fixed \(R\), then let \(R\to\infty\). This gives \(D_0v\in Sv\) and trace one. A nonzero eigenvalue is inherited by some element of \(S\). If \(S\) commutes, the joint generalized eigenspaces admit triangular flags. The inclusion preserves those flags for \(D_0\). Choosing a vector with one coordinate per block and averaging over the choices gives trace zero, a contradiction. Perturb the nonnilpotent element within \(S\) by a small multiple of one member of a noncommuting pair, then rescale into the balanced convex limit set. Both inequalities survive approximation. For triples the moved row keeps a fixed fraction of the shift radius, so (ECD6) with its cycle at the moved row costs \(O(b)\) through \(H_s\). Contracting its bivector in the shifted coordinate uses only unchanged entries. This gives \(1\le C(t_2/R+bRt_3+bR^2t_2)\), and \(R=C_1t_2\) gives (NKM4), with the oversized case covered by \(t_2^3\). The exact tensor law gives \(t_2=M^2/M_2\), without imposing \(T1=g_0\) there. The small projection \(O(b/\epsilon)\) from (XDT14) costs up to \(M\) on multiplying by \(H_i\), leaving \(O(q/\epsilon)\). The commutator upper bound is still missing.

The phase law in R229 uses a different distance \(D\), a centering \(a\), and a unimodular \(h\perp X\). The compressed form in R394 retains the full adjoint norm. In R405 and R407 the spectral corrections may vary with the center. Neither (COB1) nor equal forward multiplication norms compares the two adjoint outputs in R407 (ARM1). No conclusion about that comparison is used.

## 5. Next test

In original units (COB4) still costs at least the normalization factor in the bound. The direct mixed test in R347 has a different possibility of removing that factor. Check the template upper loss and whether a single analytic matrix choice can exceed the one-letter threshold on the same radial templates. For triples a separate unresolved question is whether averaging products on an exact tensor law restricts the span in R430 further.
