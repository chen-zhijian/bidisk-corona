# R436. Four columns for the two-coordinate mixed test

28 December 2026. Endpoint. Working proof for arbitrary row length. We give matching upper and lower values up to arbitrary design errors on one family of interior laws. A three-column score on the physical circles yields a sufficient condition for full inversion. The condition still needs a strict quantitative gain.

## 1. The joint optimization

Use [R347, ICT1](2026-12-27-r347-a-mixed-test-on-interior-circles.md) with both conjugate columns, of arbitrary finite sizes, and the analytic matrix in operator norm. Write \(A=A(\mathbb D^2)\), use Euclidean norms and normalized Haar, and require \(\delta\le|F|\le1\) on the whole closed bidisk for fixed \(m\ge1,\ 0<\delta<1\). Fix any parent \(F_*\), torus probability \(\sigma\), and two points \(a,b\in\mathbb D\). Let
\[
 \mathcal B_{00}=A,\quad \mathcal B_{10}=\mathcal L_a,\quad
 \mathcal B_{01}=\mathcal R_b,\quad \mathcal B_{11}=C(\mathbb T^2),
\]
using the trace algebra of [R435](2026-12-28-r435-exact-one-coordinate-test-on-a-family-of-templates.md) and its transpose. Thus \(\mathcal L_a\) is continuous on the torus and analytic in \(w\), with its trace at \(w=a\) analytic in \(z\). Interchange \(z,w\) and use \(z=b\) for \(\mathcal R_b\). Identify the disk algebra with its boundary values. For \(t\in[0,1]^4\) in the displayed order put
\[
   C(t)=\sup\Re\int F_*\sum_s t_s D_s\,d\sigma,\qquad
   D_s\in\mathcal B_s^m,\quad \|[D_{00},D_{10},D_{01},D_{11}]\|_\infty\le1 .
 \tag{FTC1}
\]
This function is increasing coordinatewise by individual phasing and Lipschitz in Euclidean norm with constant \(A_*=\int|F_*|\,d\sigma\). Put \(\lambda_0=C(1,0,0,0)\). Write \(C_+(t)=C(0,t_{10},t_{01},t_{11})\).

For \(k\ge1\) take two simplex points \(x,y\) on \(0,\ldots,k\), and put \(U_i=\sum_{j=0}^i x_j,\ V_i=\sum_{j=0}^i y_j\). At \(1\le i\le k\) use the weights
\[
 t_i=\left(\sqrt{U_{i-1}V_{i-1}},\sqrt{x_iV_{i-1}},
                  \sqrt{U_{i-1}y_i},\sqrt{x_i y_i}\right).
\]
Define
\[
 W_k=\max_{x,y}\frac1k\sum_i C(t_i),\qquad
 W_k^+=\max_{x,y}\frac1k\sum_i C_+(t_i).
 \tag{FTC2}
\]
The difference is between zero and \(\lambda_0\). Further
\[
 \boxed{\qquad W_k^+\le A_*/\sqrt k,\qquad
           \sum_{s\ne00}t_{i,s}^2=U_iV_i-U_{i-1}V_{i-1}.\qquad}   \tag{FTC3}
\]
This follows immediately by the operator norm, telescoping and Cauchy–Schwarz. The coefficient one in the coarse upper bound for the tensor test also follows from [R356, QWC3](2026-12-27-r356-directional-tests-for-the-ordered-interior-laws.md), taking two groups of one coordinate letter each. It is important to distinguish tensors from products of arbitrary matrices as in R361. Here we seek the joint functional, the matching lower bound and an observable replacement for the coarse coefficient.

On a physical law of (OWC2) in [R351](2026-12-27-r351-one-family-of-interior-laws-for-ordered-words.md), use the following score at the \(i\)-th circle. In (FTC1) omit column 00, use \(\rho_i\,dm_2\) and \(F(r_i\zeta,r_i\omega)\) in place of \(\sigma,F_*\), and allow columns
\[
           d_{10}(\zeta,r_i\omega),\quad
           d_{01}(r_i\zeta,\omega),\quad d_{11}(\zeta,\omega) .
\]
These functions are continuous on the corresponding products of circles and closed disks and analytic in the disk variable, without a trace constraint. Require the three-column matrix to be contractive **at the samples** and, for the first two individual columns, norm at most one on their full domains. Denote the supremum by \(C_{i,+}^{\rm obs}(t)\) and its substitution in (FTC2) by \(W_k^{\rm obs}\). The optimization here is just a numerical comparison statistic. The actual mixed test always uses one common bidisk algebra matrix and two disk algebra columns.

**Claim.** Given all the initial data, \(0<\alpha<1,\epsilon>0\), there are a strictly positive trigonometric polynomial probability density \(\rho_0\) with Haar marginals and \(0<r<1\) such that for every sufficiently large integer \(R\), with
\[
 J_i=R^i,\quad r_i=r^{1/J_i},\quad
 \rho_i(\zeta,\omega)=\rho_0(\zeta^{J_i},\omega^{J_i}),\qquad
 \nu=\frac1k\sum_i\operatorname{law}_{\rho_i\,dm_2}(r_i\zeta,r_i\omega),
\]
one has \(r_1>1-\alpha\) and a composed parent \(F\) satisfying
\[
 \begin{split}
    &C_F\le C_{F_*},\qquad
       |\mathcal T(F,\nu)-W_k|<\epsilon,\qquad
       |W_k^{\rm obs}-W_k^+|<\epsilon,\\
    &\left|\int|F|\,d\nu-A_*\right|<\epsilon .                   \tag{FTC4}
 \end{split}
\]
All errors below denoted by \(o(1)\) can be made arbitrarily small for the fixed data. We give a construction preserving both trace points.

## 2. Three torus variables carried by two

We record the elementary averaging needed here. Let \(D\ge1\) be a fixed frequency bound in three torus variables, \(H>2D+1\) an integer. Write \(\mathfrak b(t)=(t-1/2)/(1-t/2)\), and with \(s\in\mathbb T\) put
\[
 \Delta_s=\mathfrak b(szw)^n,\qquad
 (X_s,Y_s,Z_s)=(z^M w^J\Delta_s^H,\ z^J w^M\Delta_s^{H^2},\
                                   z^B w^B\Delta_s).
\]
Subscript 1 denotes the unmodulated map, also written \((X,Y,Z)\). For a polynomial \(P'\) on the three-torus define
\[
     (P')^\#(z,w)=\int_{\mathbb T} K_N(s)
                       P'(X_s,Y_s,Z_s)\,dm(s)
\]
with the circle Fejér kernel of degree \(N\). For nonzero \((u,v,d)\) of absolute indices at most \(D\), let \(l=d+Hu+H^2v\ne0\). Its image has frequencies
\[
              (Mu+Jv+Bd+j,\ Ju+Mv+Bd+j),\qquad |j|\le N,         \tag{FTC5}
\]
with coefficients \((1-|j|/(N+1))\widehat{\mathfrak b^{nl}}(j)\), using boundary conjugation for negative powers.

First take \(n\) so large that all these individual coefficients are arbitrarily small, uniformly even before truncation. To see this, the derivative of the argument of \(\mathfrak b(e^{it})\) is \((3/4)/|1-e^{it}/2|^2\). Off arcs of size \(n^{-1/3}\) about \(0,\pi\), the second derivative of the phase of a power after any linear modulation has constant sign on each remaining arc and magnitude at least \(c n^{2/3}\). The part with first derivative of magnitude at most \(n^{1/3}\) has length \(O(n^{-1/3})\). On the remaining pieces integration by parts and monotonicity give the same bound. Thus the Fourier coefficients are \(O(n^{-1/3})\) for the finite list. Next take \(N\) large for uniform approximation of each of the finitely many polynomials evaluated at \((X,Y,Z)\) by its averaged image. The cost is independent of \(B,J,M\) since their powers are phases independent of \(s\). Finally take
\[
                 B>N,\quad J>BD+N,\quad M>JD+BD+N .
\]
The indices in (FTC5) are both nonzero. The first has sign of the first nonzero member of \(u,v,d\), the second of \(v,u,d\). Thus any averaged polynomial in the box has the original mean and constant marginals. Averaging preserves positivity and pointwise matrix contraction. In particular a strictly positive input retains its positive minimum.

A further consequence for **any** angular scalar functions \(f_1,f_2\) of one variable in \(L^2\) and any positive integer \(L'\) is
\[
 \left|\int\left((P')^\#(\zeta^{L'},\omega^{L'})-\widehat{P'}(0)\right)
                      f_1(\zeta) f_2(\omega)\,dm_2\right|
   \le \kappa\|\widehat{P'}\|_{\ell^1}\|f_1\|_2\|f_2\|_2 .        \tag{FTC6}
\]
Here \(\kappa\) bounds the single coefficients above. Indeed for each old character, as \(j\) varies the first indices are all different and so are the second indices. Use Parseval and Cauchy–Schwarz, then sum over characters. This gives a small error for products of scalar Gram entries of large columns, independent of their lengths. Positivity in this argument is available from the common averaging in \(s\), without a separate truncation of signed densities.

## 3. Preparing the data

Use disk automorphisms taking \(b,a\) to zero in the two coordinates, respectively. In these coordinates write the row as \(f\), law as \(\widetilde\sigma\). The transported spaces 10 and 01 have respective Fourier supports
\[
  v>0\ \text{or}\ (v=0,\ u\ge0),\qquad
  u>0\ \text{or}\ (u=0,\ v\ge0).
\]
Column 00 has the analytic quadrant. Choose maximizing simplex points for both problems in (FTC2), and almost optimizing matrices for the resulting finitely many functionals. After transport approximate them by product Fejér means preserving contraction and supports. Smooth \(\widetilde\sigma\) by product Fejér convolution and a small Haar mixture into \(P\,dm_2\) with strictly positive polynomial \(P\). As in R435 §2, preserve the finite integrals and the mean of \(|f|\) within \(o(1)\), while the functional on all four-column tests grows by at most \(o(1)\), uniformly on the weight cube. This uses rotation invariance of the zero-trace-point spaces and the modulus of continuity of \(f\).

Use the two gate functions \(b_0,c_0\) of R435 §2 with \(g=|b_0|+|1-c_0|\) of small Haar mean. Take a strictly positive trigonometric polynomial probability \(p\) on the third circle concentrating near 1 so the \(p\)-mean of \(h=|1-b_0|+|c_0|\) is small. Use the product kernel \(K\) of two Fejér kernels with \(\|K*(fP)-fP\|_\infty=o(1)\). In §2 take \(D\) sufficiently large for the following finite data:

* \(Pp\), the test matrices (independent of the third variable), and \(K(y/(\cdot,\cdot))p\) for every \(y\in\mathbb T^2\).
* Polynomial approximations to the continuous functions \(Pp\,|f|\), \(Pp\,h\) with \(h\) in the third variable, and the products of \(Pp\, f\) with the selected test columns.

Take the coefficient tolerance in (FTC6) as small as necessary **after** these choices, then the Fejér averaging degree and carriers in §2. Use \(\rho_0=(Pp)^\#\), and the kernel
\[
              K_y^\#=(K(y/(\cdot,\cdot))p)^\# .
\]
Each \(K_y^\#\) is a nonnegative probability with constant marginals, and the bound in (FTC6) is uniform in \(y\). For the finite data, averaging at subscript 1 against Haar recovers the original means to within \(o(1)\) by uniform approximation and (FTC5). Also \(\rho_0\) is uniformly close to \(P(X,Y)p(Z)\).

Put \((X_i,Y_i,Z_i)=(X,Y,Z)(z^{J_i},w^{J_i})\). Use the recursion of R435 (OCT7) with the gate variable replaced throughout by \(Z_i\) and the target variables \(X_i,Y_i\) using the two inverse automorphisms just chosen. In particular \(e_i=b_0(Z_i)\prod_{l<i} c_0(Z_l)\), \(\sum_i|e_i|\le1\), and the composition into \(F_*\) preserves the gap and inverse cost bound. Take \(r\) close to one after all fixed functions and powers in §5 have been chosen, then \(R\) sufficiently large. With \(x'=(\zeta,\omega)\),
\[
 \mathbb E_i\left(|F(r_i x')-f(X_i(x'),Y_i(x'))|^2+
                                      |1-e_i(r_i x')|\right)=o(1).
 \tag{FTC7}
\]
As in (OCT8), the active error uses the \(h\)-mean estimated above. Earlier errors use Haar for \(Z\), which is inner with zero constant term, and uniform polynomial approximation of \(g(Z)\) with frequency gap \(J_i\) for the later density. Radial changes in the fixed functions at earlier and active scales are small by \(r^{J_l/J_i}\in[r,1]\) for \(l\le i\). Later scales are used only through contractivity. This proves also the last mean estimate of (FTC4).

## 4. The upper bounds

Take any disk columns \(b_1,b_2\) and analytic matrix \(H_0\) in (ICT1). At the \(i\)-th circle split \(b_1(r_i\zeta)=l+u\) and \(b_2(r_i\omega)=l'+u'\) at frequencies \(<J_i\) and \(\ge J_i\). Denote by \(v_s\) the four columns
\[
     \overline l\otimes\overline{l'},\quad
     \overline u\otimes\overline{l'},\quad
     \overline l\otimes\overline{u'},\quad
     \overline u\otimes\overline{u'}
\]
and set \(a_s=\|v_s\|_{L^2(dm_2)}\). Each norm is the product of the corresponding circle norms. Their Haar Gram matrix is \(\operatorname{diag}(a_s^2)\).

All individual split columns have uniformly bounded \(L^4\) norm. For instance write \(f_1=\zeta^{-J_i} b_1(r_i\zeta)\) and \(g_1=P_{\ge0} f_1\), so \(|g_1|=|u|\). Since \(f_1-g_1\) has only strictly negative frequencies, using the inner product linear in its first argument,
\[
 P_{\ge0}|g_1|^2=P_{\ge0}\langle f_1,g_1\rangle,\qquad
 \int |g_1|^4\le2\|P_{\ge0}|g_1|^2\|_2^2\le2.
\]
Here \(g_1\) is continuous in this application, and the factor two uses reality of \(|g_1|^2\). Subtracting the high part bounds \(l\). The same proof works for the other disk column. Consequently every Gram entry factors into two scalar circle functions bounded in \(L^2\) independently of dimensions. By (FTC6) the Gram matrix for the probability
\[
                  K_y^\#(\zeta^{J_i},\omega^{J_i})\,dm_2
\]
is at most \(\operatorname{diag}(a_s^2+\eta)\) for arbitrarily prescribed small \(\eta>0\), by taking \(\kappa\) small in advance. There are only sixteen Gram entries.

Average the columns \(H_0(r_i x')v_s/\sqrt{a_s^2+\eta}\) against this kernel, calling the resulting matrix \(D(y)\). Jensen and the Gram bound give \(\|D(y)\|\le1\) on the torus. It is polynomial in the two angles of \(y\). At a kernel index \((u_0,v_0)\), the tested physical frequencies are (FTC5) for these indices and the frequencies \(d\) of \(p\), multiplied by \(J_i\). More explicitly the characters in \(K(y/(\cdot,\cdot))\) give negative indices on the inputs, so taking the negative in extracting the physical coefficient amounts to reversing \(d,j\) in the symmetric boxes. A low first factor prohibits every first frequency \(\le-J_i\) by analyticity of \(H_0\), and likewise for a low second factor. Thus column 00 has the analytic quadrant, column 10 the second-coordinate-first order of §3, and column 01 the transposed order. This is exact, including when one of the two old indices is zero.

Put \(\widetilde t_s=\sqrt{a_s^2+\eta}\). The pairing on this circle, up to \(o(1)\), is
\[
                \int_{\mathbb T^2} f(y)P(y)
                         \sum_s\widetilde t_s D_s(y)\,dm_2(y).
\]
Indeed move the kernel to \(fP\). The resulting weight on the physical angles is the averaged image of \((K*(fP))p\) evaluated at powers \(J_i\). It differs in first norm by \(o(1)\) from \(f(X_i,Y_i)\rho_i\) by the kernel approximation and continuity in the averaging phase. For the kernel approximation the factor \(p\) has averaged integral one by (FTC5). For the continuity error one may take \(N\) large also for \(fP\,p\) by uniform continuity in the phase, independently of the carriers. The replacement by the physical row then uses (FTC7). All these errors are paired with \(H_0\sum_s v_s\), of norm at most one. Replacing the four weights by \(a_s\) costs at most \(2\sqrt\eta\). We can now use (FTC1) by §3, allowing a common phase. This proves the upper bound with \(C((a_s)_s)+o(1)\) on the circle.

Use simplex entries for \(b_1\) given by the Fourier masses on \([J_j,J_{j+1})\), \(j\ge1\), with \(J_{k+1}=\infty\), and all slack in \(x_0\), and similarly for \(b_2\) and \(y\). As in R435 §3 the low norms are at most \(\sqrt{U_{i-1}},\sqrt{V_{i-1}}\), the high ones at most \(\sqrt{x_i}+r^R,\sqrt{y_i}+r^R\). Hence \(a_s\le t_{i,s}+O(r^R)\). This proves the asserted upper bound for \(\mathcal T\) by monotonicity. For the observable tests, average the three columns directly with the same kernel. Their matrix is already contractive on the samples. Analyticity in each required coordinate gives exactly the same support conclusions. This proves the upper bound for \(W_k^{\rm obs}\), uniformly in the simplex points.

## 5. The reverse bounds

Use the finite test matrices in §3 for the maximizing simplex points. For each matrix apply \(\#\) with *no dependence on the third argument*. The resulting Laurent polynomial matrix \(D^\#\) is a contraction on the torus. By (FTC5), column 00 is analytic, 10 has no negative \(w\)-index, 01 no negative \(z\)-index. Thus for a single sufficiently large fixed integer \(n'\) the matrix of columns
\[
   D_{00}^\#,\quad z^{n'}D_{10}^\#,\quad
             w^{n'}D_{01}^\#,\quad z^{n'}w^{n'}D_{11}^\#
\]
is analytic and contractive on the bidisk by boundary phases and the maximum principle. Use all the finite tests in choosing \(n'\), before \(r\).

For the problem with four columns take
\[
  b_1(z)=(\sqrt{x_0},\sqrt{x_j} z^{n'J_j}:1\le j\le k)^{\mathsf T},
 \qquad
  b_2(w)=(\sqrt{y_0},\sqrt{y_j} w^{n'J_j}:1\le j\le k)^{\mathsf T}.
\]
For cell \(i\) evaluate the shifted matrix for its chosen test at \((z^{J_i},w^{J_i})\). Multiply on the right by the tensor product of two two-row matrices. The first has row zero equal to \((b_{1,j}(z)/\sqrt{U_{i-1}})_{j<i}\) padded with zeros, interpreted as zero for zero denominator, and row one the coordinate row at \(i\). Use the corresponding construction for \(b_2\) with \(V\). Order the four rows as \(00,10,01,11\). These matrices are contractions by disjoint supports. Denote the resulting analytic matrix by \(H_i\). As in R435 §4 use \(H_0=\sum_i e_i H_i\) common to the \(k\) circles. The mean cost of replacing it on sample \(i\) by \(H_i\) is \(o(1)\).

On the torus the pairing of \(H_i\) with \(\overline b_1\otimes\overline b_2\) gives exactly \(\sum_s t_{i,s}D_s^\#(\zeta^{J_i},\omega^{J_i})\), as all introduced powers cancel. At the sampled radius the error is uniformly small by \(r\uparrow1\) for the fixed polynomials and the indices \(j\le i\). For the observable problem use its chosen three shifted columns directly at the sampled points, multiplying 10 by \(\bar\zeta^{n'J_i}\), 01 by \(\bar\omega^{n'J_i}\), and 11 by both. This preserves the matrix norm, and each of the first two individual columns is contractive on its full domain by the shifted matrix construction with the first, respectively second, variable fixed at the indicated sample. Again the torus identity holds up to a uniformly small error on the sample.

Finally use (FTC7) and replace \(D^\#,\rho_0\) by their evaluations before phase averaging with the small uniform errors from §2. The product means against \(f\) are the chosen means up to \(o(1)\) by the polynomial approximations of §3, since raising two angles to powers \(J_i\) preserves Haar. This proves both reverse bounds. All approximation errors requiring small \(\eta\), then \(\kappa\), then large averaging degree, carriers and \(n'\), then \(r\) close to one and \(R\) large, have the indicated order. No parameter of the design uses the dimensions or the Fourier degrees of the competing tests in §4.

## 6. What this gives for inversion

On a norming law for \(F_*\) as in R347 §2, \(\lambda_0=1/C_{F_*}\). Thus at **one** fixed \(k\ge2\), a bound
\[
            \mathcal T(F,\nu)\ge W_k^{\rm obs}(F,\nu)+\tau
                       \quad(\tau>0)                              \tag{FTC8}
\]
for every row and template law of (OWC2) implies \(C_{F_*}\le1/\tau\) for every starting row. Indeed by (FTC4) the margin is at most \(\lambda_0+2\epsilon\) on the constructed data. The implication allows an arbitrarily thin prescribed collar. Conversely, given a uniform inverse bound, such a \(k\) exists. The constant conjugate columns give \(\mathcal T\ge1/\sup C_F\), and \(W_k^{\rm obs}\le1/\sqrt k\) by contractivity and (FTC3). One can also use the stronger sufficient condition with \(\int|F|\,d\nu/\sqrt k\) in place of \(W_k^{\rm obs}\), by (FTC3)–(FTC4).

There are limits to omitting parts of this score. Let \(L_z=C(0,1,0,0),\ L_w=C(0,0,1,0)\), and \(L=\max(L_z,L_w)\). One has
\[
               W_k^+\ge \frac{\sqrt{A_*^2+(k-1)L^2}}{k}.
 \tag{FTC9}
\]
Indeed for \(L=L_z\) put all \(y\) mass at 1 and none of the \(x\) mass at 0. The first cell uses just 11, whose value is \(A_*\) by the normalized pointwise adjoint of \(F_*\). Later cells use just 10. Optimize the unit vector \((\sqrt{x_i})\) by Cauchy–Schwarz. The other case is symmetric. In particular the unrestricted component 11 really can be synthesized at a single scale with both conjugates, although inserting a conjugate bidisk column directly in (ICT1) would be invalid. For \(k=1\) the formula gives \(W_1=A_*\). For a constant row of norm \(d\), \(C(t)=d\|t\|\), \(W_k=d\) and \(W_k^+=d/\sqrt k\) by choosing equal increments of \(U_iV_i\) from zero to one.

No uniform margin in (FTC8) has been shown. The equality of the limiting upper and lower formulas on these laws prevents a strict improvement based solely on changing the high-frequency loss while ignoring the first column. One next test is whether in the trace algebras of (FTC1) the bound for the joint test of 10 and 01 can be estimated by the larger of the two separate norms, and how much the common analytic first column contributes when its value is small.
