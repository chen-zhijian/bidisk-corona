# R278. Radial jumps of products and a trace class obstruction

27 December 2026, endpoint. Working proof. We examine the approximation hypothesis in [R118 (PD1)](2026-12-26-auxiliary-rows-on-product-disks.md), [R119 (TS1)](2026-12-26-trace-class-slices.md) and [006 §51 (120)](../../output/pdf/bidisk-corona-2026-12-24/notes/006-bidisk-theorem-D.tex). The conclusion is negative for a proposed extension of the factorization method. The examples have easy inverses.

## 1. Statement

Allow sums of scalar words
\[
              L\,T_s(p_s)\cdots T_1(p_1)v,                         \tag{RJ1}
\]
where \(T_i\) are holomorphic contractions on the disk, acting between Hilbert spaces of any dimension, and \(\|v\|\le1\). Holomorphicity on each fixed input suffices. Allow each parameter to be an arbitrary product of nonnegative integer powers of disk automorphisms of \(z\) or \(w\), with a unimodular scalar. Constants are absorbed into the matrices. A fixed complexity bound \(M\ge1\) bounds the number of words, their lengths, \(\|L\|\) and the number of distinct powered factors in each parameter. Exponents are unrestricted. Denote this class by \(\mathcal W_M\). No positive division theorem for this enlargement of (120) is needed.

There is a sequence \(f_N\) in the bidisk algebra, of norm at most one and minimum modulus tending to one on the **closed** bidisk, such that for every fixed \(M\)
\[
       \lim_{N\to\infty}\inf_{g\in\mathcal W_M}\|f_N-g\|_\infty=1 .
                                                                    \tag{RJ2}
\]
Here the test norm can be taken on the open bidisk. For the rows \(F_N=2^{-1/2}(f_N,f_N^2)\) and each fixed \(M\),
\[
 \liminf_{N\to\infty}\inf_{\|v\|=1,\ g\in\mathcal W_M}
          \|F_N v-g\|_\infty\ge 2^{-1/2},\qquad v\in\mathbb C^2.   \tag{RJ3}
\]
Nevertheless the Hankel matrices of (TS1) for either variable, uniformly in the other variable and section size, tend to zero in **every fixed** Schatten norm \(S_p,\ p>1\), for both entries and hence the row. In particular replacing \(S_1\) by any such \(S_p\) does not imply the uniform approximation (PD1), even if one entry may first be set aside after a constant unitary rotation. The same obstruction applies to the monomials of (120). It does not disprove division under an \(S_p\) hypothesis.

## 2. Functions and sampling

Use \(N\) large, \(D_N=\lfloor\log N\rfloor\), \(x_l=1-2^{-l}\) and
\[
 B_N(z)=\prod_{l=1}^{D_N}\frac{x_l-z}{1-x_l z},\quad
 b_N=2\lceil N/(2\log N)\rceil,\quad t_N=\frac{\pi}{b_N\log 2},
 \quad c_N=1-2^{-2N},\quad
 f_N=e^{-\pi t_N/2}(1-c_N B_N(z)w)^{\mathrm i t_N}.              \tag{RJ4}
\]
Use the principal logarithm. The modulus is between \(e^{-\pi t_N}\) and one. Thus \(F_N\) eventually qualifies for every fixed gap \(0<\delta<1\), with inverse column \((\sqrt2/f_N,0)^t\).

Angles \(\theta\) are measured in turns. Use a fixed closed arc \(J_0\) of positive length away from \(1\) on the circle. The products converge holomorphically in the disk and through that arc to \(B\), the infinite product, by summability of \(1-x_l\) and the formula for each factor minus one. In particular all derivatives are uniformly bounded near the arc. At \(u=e^{2\pi\mathrm i\theta}\) consider
\[
      z_j=r_j u,\quad w_j=r_j\overline{B_N(u)},\qquad
                 r_j=1-2^{-j}.
\]
For large \(j\le N\), uniformly on the arc,
\[
 2^{-j}\le |1-c_N B_N(z_j)w_j|\le C2^{-j}.
\]
The lower bound uses \(|w_j|=r_j\), the upper bound uses the derivative estimate. At the successive levels \(j=j_l=l b_N/2,\ 1\le l\le n=\lfloor2N/b_N\rfloor\), this gives
\[
                     f_N(z_{j_l},w_{j_l})=(-\mathrm i)^l+O(t_N).
                                                                    \tag{RJ5}
\]
The angles may change at each observation. We will take the midpoint of the level \(j\) dyadic interval containing \(\theta\).

## 3. Choosing one arc for all parameters

For the list in a proposed approximant, there is a dyadic arc \(J\subset J_0\) of length bounded below in terms of \(M,J_0\) only, on which every nonconstant parameter has boundary phase
\[
 p(u,\overline{B_N(u)})=e^{2\pi\mathrm i X(\theta)},\qquad
                  c d\le |X'(\theta)|\le C d,\qquad
 d=\sum a(1-|x|^2)>0 .                                           \tag{RJ6}
\]
Here \(a\) is each exponent and \(x\) the zero of its automorphism, over both variables. All its zeros stay a fixed distance from the corresponding arc of boundary inputs. The constants hold for all sufficiently large \(N\).

To prove this, take any sequence with \(N\to\infty\), pass to fixed counts, and extract limits of all zeros in the closed disk and of the weights \(a(1-|x|^2)/d\). Exclude the finitely many points on \(J_0\) corresponding to limiting boundary zeros, using that \(B\) is nonconstant and holomorphic through the arc. On compact subarcs of what remains the normalized derivatives converge. Their limits are
\[
  \sum_z\frac{\lambda_x}{|u-x|^2}
     -\frac{u B'(u)}{B(u)}
                       \sum_w\frac{\lambda_y}{|B(u)-\overline y|^2},
 \qquad \sum_z\lambda_x+\sum_w\lambda_y=1.
\]
This follows by differentiating each automorphism on the circle. Neither a single nonempty side with positive weights nor the difference of two such sides can vanish identically. For the difference, an identity would give
\[
              Q(z)=B'(z)R(B(z)),                                  \tag{RJ7}
\]
with nonzero rational \(Q,R\) obtained by summing
\(\lambda_x/((z-x)(1-\overline x z))\) and its counterpart with conjugated zeros. Indeed divide by \(u\) on the circle and continue meromorphically into the disk. Between consecutive real zeros \(x_l,x_{l+1}\) of \(B\) is a critical point. At each, if the local mapping degree is \(k>1\), the order on the right of (RJ7) is \(k-1+k\,\mathrm{ord}_{B(z)} R\), never zero. A nonzero rational function cannot have infinitely many zeros or poles. This proves the assertion. Choose one closed dyadic subarc avoiding all exceptional points and all zeros of the finitely many limiting derivatives. The estimates hold there along the subsequence with fixed positive constants. A sequence violating the claim with lower constants and minimum length tending to zero and upper constants tending to infinity would contradict this argument.

For \(\theta\in J\) and \(j\) large enough depending only on the uniform constants, write \(p_j=p(r_j u,r_j\overline{B_N(u)})\) and \(\ell_j=d2^{-j}\). Uniformly
\[
 -\log |p_j|\asymp\ell_j,\qquad
 \left|\arg p_j/(2\pi)- X(\theta)\right|_{\mathbb R/\mathbb Z}
                           \le C\ell_j .                           \tag{RJ8}
\]
Indeed \(1-|\alpha_x(r u)|^2=(1-r^2)(1-|x|^2)/|1-\bar x r u|^2\), and the radial logarithmic derivative has modulus bounded by \(C(1-|x|^2)\) away from the zero and reflected pole. Sum these bounds with their powers. This argument allows arbitrarily small \(d\).

## 4. A square estimate for one factor

Evaluate the ray at the midpoint of the dyadic cell of level \(j\) containing \(\theta\), and let \(T_j(\theta)\) be the resulting \(T(p_j)\). For a dyadic interval \(I\subset J\) of level \(j_0\), any increasing list \(j(1),\ldots,j(a)\ge j_0\) of sufficiently large levels and fixed input \(v\), we claim
\[
 \sum_{l<a}\int_I\|(T_{j(l+1)}-T_{j(l)})v\|^2\,d\theta
                              \le C |I|\|v\|^2 .                  \tag{RJ9}
\]
All constants are independent of the number of levels, exponents and Hilbert spaces. For \(\ell_j\ge1\), subtract \(T(0)\). The difference has norm at most \(2e^{-c\ell_j}\) by (RJ8) and Schwarz on scalar pairings. The squares sum to a bounded constant, and there is at most one crossing. For the remaining levels replace \(T(\cdot)\) first by \(T(r\,\cdot)\) with \(r<1\), so the boundary data below are continuous. For any finite list we can then pass to \(r\uparrow1\).

Change variable to \(x=X(\theta)\), unrolling the circle to the real line. By (RJ6) its Lebesgue measure is comparable to \(d\,d\theta\). Extend \(X\) monotonically to the line with the same two derivative bounds almost everywhere by affine continuation. The images of dyadic intervals are nested partitions with lengths comparable to \(\ell_j\). Let \(\mathbb E_j\) be averaging on those intervals with respect to \(dx\), \(I'=X(I)\), and \(g(x)=T(e^{2\pi\mathrm i x})v\) with the preliminary dilation understood. Under this change \(T_j v\) is the Poisson average \(P_j g\) on the line at one point per cell. Indeed the line kernel \(a/(\pi(a^2+(y-x_0)^2))\) periodizes to the circle Poisson kernel of radius \(e^{-2\pi a}\), by its Fourier transform. We have \(a\asymp\ell_j,\ |x_0-x|\le C\ell_j\) on that cell by (RJ8), choosing its lift there. Thus the kernel \(K_j(x,y)\) and its \(y\) derivative satisfy
\[
 |K_j(x,y)|\le C\ell_j/(\ell_j+|x-y|)^2,\qquad
 |\partial_y K_j(x,y)|\le C\ell_j/(\ell_j+|x-y|)^3
\]
for \(x\in I'\). We show
\[
 \sum_{j\ge j_0,\ \ell_j<1}\|(P_j-\mathbb E_j)g\|_{L^2(I')}^2
       \le C |I'|\,\|v\|^2,                                      \tag{RJ10}
\]
restricting to sufficiently large levels throughout. The \(\mathbb E_j g\) themselves have squared jumps bounded by \(|I'|\|v\|^2\) on any such subsequence, by orthogonality on \(I'\). This proves (RJ9).

For (RJ10), discard \(g\) outside the concentric triple of \(I'\), at pointwise cost \(C2^{j_0-j}\|v\|\) on \(I'\) by the kernel bound. Expand the remaining \(L^2\) function on the line into \(g_{j_0}=\mathbb E_{j_0}g\) and \(g_k=(\mathbb E_k-\mathbb E_{k-1})g,\ k>j_0\), using the localized \(g\). If \(k>j\), the box average vanishes and cancellation on each level \(k-1\) interval, with the derivative estimate, gives
\[
 \|P_j g_k\|_{L^2(I')}\le C2^{j-k}\|g_k\|_2.
\]
In detail, subtract the kernel at the midpoint of the interval. Its length is at most \(C\ell_k\le C\ell_j\), so the difference is dominated by \(C\ell_k\ell_j/(\ell_j+|x-y|)^3\), whose convolution norm has the asserted bound.

For \(k\le j\) the box average is \(g_k\) itself. A function \(h=g_k\) constant on consecutive cells of lengths at least \(c\ell_k\) satisfies
\[
       \|h(\cdot+u)-h\|_2\le C\min(1,\sqrt{|u|/\ell_k})\|h\|_2 .
\]
For small translations integrate on the strips of length \(|u|\) at the ends of the cells, bounding squared differences by twice the two squared values. For larger translations use the triangle inequality. Integrate this inequality against \(C\ell_j/(\ell_j+|u|)^2\), using unit mass of the original Poisson kernel to subtract \(h(x)\). This gives \(C2^{-(j-k)/2}\|g_k\|_2\) for the error in \(L^2(I')\). Discrete convolution with the two summable geometric bounds, followed by orthogonality of the input differences, proves (RJ10).

## 5. Products with changing inputs

Use probability measure \(d\theta/|J|\) on \(J\). Write \(Y_l\) for the evaluated vector after \(s\) factors at a list of \(a\) increasing levels as in (RJ9), starting after the level of \(J\). We claim
\[
         \left(\sum_{l<a}\|Y_{l+1}-Y_l\|_2^2\right)^{1/2}
              \le C_s(1+\log a)^{s-1},\qquad s\ge1 .             \tag{RJ11}
\]
Here the \(2\)-norm integrates the squared Hilbert norm. Constants may depend on \(M\). The initial case is (RJ9). To append one factor write \(A_l=T_{j(l)}\) for it. The increment of \(A_lY_l\) is
\[
          A_{l+1}(Y_{l+1}-Y_l)+(A_{l+1}-A_l)Y_l .
\]
Only the second term needs work. Its part with \(Y_1\) in place of \(Y_l\) is controlled by (RJ9) on the level \(j(1)\) cells, since \(Y_1\) is constant there. For the rest, decompose each prefix of the increment indices \([1,l)\) by its binary expansion into aligned blocks, taking the largest lengths first. At a fixed length these are disjoint or identical over all prefixes, aligned starting at 1, and at most one occurs in each prefix. A block \([u,v)\) contributes \(Y_v-Y_u\), constant on the level \(j(v)\) cells. It occurs only with \(l\ge v\). By (RJ9) on those cells, summing the squared contributions of this block over all its occurrences costs at most \(C\|Y_v-Y_u\|_2^2\). At a fixed length, the sum of these last squares is bounded by (RJ11) squared for the subsequence of distinct block endpoints. Now sum the square roots of the bounds over at most \(1+\log_2 a\) lengths. This proves the induction.

Apply (RJ11) to all terms in (RJ1) at the \(n\) levels of (RJ5). Drop up to three final levels and center each group of four by subtracting its mean. This is an orthogonal projection in the averaged square norm over levels and angles. The centered values of \(g\in\mathcal W_M\) have norm at most \(C_M(1+\log n)^M/\sqrt{n-3}=o(1)\), by bounding deviations within each block by the three consecutive jumps. By (RJ5) the centered values of \(f_N\) have norm \(1+O(t_N)\). Those of \(F_N v\) have norm \(2^{-1/2}+O(t_N)\) since the two sequences of fourth roots and their squares are orthogonal and centered on each block. The uniform error dominates the projected square norm of the difference. This gives (RJ2) and (RJ3), using the zero approximant for the scalar upper bound.

## 6. Checking the slice norms

For \(0<t\) small, write \(a_k=[v^k](1-v)^{\mathrm i t}\). For \(k\ge1\),
\[
 |a_k|\le\frac{t}{k}\prod_{l\ge1}(1+t^2/l^2)^{1/2}\le Ct/k,
 \qquad
 a_k=c(t)\int_0^1 s^{k-1-\mathrm i t}(1-s)^{\mathrm i t}\,ds,
 \quad |c(t)|\le Ct .
\]
The coefficient recursion has ratio \((k-\mathrm i t)/(k+1)\), as does the integral by integration by parts. For \(k=1\) the integral tends to one and \(a_1=-\mathrm i t\). Thus for \(|q|\le c_N\) the Hankel matrix of \((1-qv)^{\mathrm i t}\) has operator norm at most \(Ct\), by comparison with the Hilbert matrix. For instance use Schur weights \((j+1)^{-1/2}\), splitting the sum at \(j=i\). Its trace norm is at most
\[
 Ct\int_0^1\frac{|q|}{1-|qs|^2}\,ds\le C t (1+N),
\]
since the integral represents the matrix by rank one matrices built from \(((qs)^j)_{j\ge0}\). Consequently its \(S_p\) norm for \(p>1\) is at most \(C t(1+N)^{1/p}\) by summing singular values to power \(p\).

For the \(w\) variable this applies directly with \(t=t_N,2t_N\). For \(z\), first take \(v\) as variable with \(q=c_N w\), then compose with \(B_N\). The full Hankel matrix is the block of multiplication from \(L^2\ominus H^2\) to \(H^2\) in the monomial bases, using negative powers in decreasing order. Composition with \(B_N\) replaces this block, up to unitary equivalence, by \(D_N\) copies. Indeed \(K=H^2\ominus B_N H^2\) has dimension \(D_N\) by the independent vanishing conditions at the zeros. The spaces \(B_N^j K,\ j\in\mathbb Z\), are orthogonal, those with \(j\ge0\) span \(H^2\) after closure since \(\bigcap_{j\ge0}B_N^j H^2=0\), and all together span \(L^2\). For the last assertion, orthogonality to every \(B_N^{-j}H^2,\ j\ge0\), puts the conjugate of the vector in every \(B_N^j zH^2\). In this decomposition multiplication by \(B_N\) shifts one step. Polynomial approximation gives the claim for the composed symbol.

Thus for either power, both directions and every finite section, we have
\[
               \|H\|_{S_p}\le C t_N[(1+N)D_N]^{1/p}=o_p(1)
                     \qquad(1<p<\infty\text{ fixed}).             \tag{RJ12}
\]
For the row use isometric embeddings of the component outputs and the triangle inequality. At \(p=1\) the upper bound grows, consistent with (TS1). No limiting estimate at \(p=1\) is used.

## 7. Scope and next test

This is an obstruction even when uniformly bounded norms on individual factors are allowed, by absorbing the product of these bounds into \(L\). The Hilbert dimensions and all powers may grow with \(N\). The number of factors is essential. On the other hand allowing the single parameter \(B_N(z)w\) of unrestricted Blaschke degree immediately represents the example. A different question is whether division can be proved uniformly for such parameters by using analytic data on a whole neighborhood of each level set. The level set extension estimate used for monomials in 006 requires separate checking in that setting. Neither unrestricted approximation nor strictness follows here.
