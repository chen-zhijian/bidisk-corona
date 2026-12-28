# R527. Analytic square functions at a fixed frequency ratio

28 December 2026. Endpoint. We strengthen R518 in two ways. The spacing can be chosen once independently of the length. For smooth analytic columns the right side can use the squared norm for the final product, even if the column has very large uniform norm. The main point is a dual test which removes just the density factors near one degree band. We allow any finite base list. As in R518, all torus integrals use normalized product Haar \(dm\) unless indicated.

## 1. Setup and claim

Use a finite set of strictly positive real trigonometric polynomials of mean one with all nonconstant frequencies \((p,q)\) strictly mixed, \(pq<0\). Choose one such polynomial \(r^{(i)}\) per step and put
\[
 r_i=r^{(i)}(z^{M_i},w^{M_i}),\qquad
 \rho_j=\prod_{i=1}^j r_i,\qquad \rho_0=1.
\]
There is \(R_0\ge2\) depending only on the list such that the results below hold for every length \(n\), positive integers \(M_1,\ldots,M_n\), \(M_{i+1}\ge R_0 M_i\). All constants can depend on the list. Use \(\|f\|_a^2=\int |f|^2 a\,dm\) for positive densities \(a\). For a Hilbert-valued analytic polynomial \(P\) and \(u\in C^2(\overline{\mathbb D}^2)\) complex satisfying (BD1), we claim
\[
      \boxed{\quad
       \left|\int u\rho_n\,dm-u(0,0)\right|
                      \le C\|P-P(0,0)\|_{\rho_n}^2 .
        \quad}                                                     \tag{FR1}
\]
The analytic column need only be smooth on the closed bidisk. For bounded analytic \(P\) one can always use \(C\|P\|_\infty^2\) by simultaneous dilation. In fact the right side of (FR1) holds with the ordinary \(H^2\) boundary values for each fixed finite product and \(P\in H^2\), by convergence of dilations and boundedness of that density. The constants do not use its individual maximum or minimum.

Write \(D\ge1\) for a bound on the absolute degrees of the base list and \(K\ge2\) for a common bound on all \(r^{(i)},1/r^{(i)}\). Take \(R_0>8D+8\). Every nonconstant frequency in every subproduct has opposite signs and both magnitudes in \([M_i/2,2D M_i]\), where \(i\) is the last nonconstant contributing factor. This follows by summing earlier degrees. Each subproduct represents the origin. Two analytic polynomials in total degrees \([L/2,2L]\), \([J/2,2J]\) are orthogonal for any such subproduct if \(L/J\) or \(J/L\) exceeds a list-dependent constant. Indeed in a mixed difference one sign has magnitude at most twice the smaller scale, forcing the other to be at most \(8D\) times that scale. The sum of the two signed indices cannot then be the difference of the total degrees.

## 2. Slow factors

For dyadic \(L=1,2,4,\ldots\) take
\[
   A_L=\prod_{M_i\le eL} r_i,\qquad
   B_L=\prod_{eL<M_i\le 16L} r_i ,
\]
where \(0<e<1\) is a sufficiently small fixed real parameter, not the exponential base. Write \(a\) for any subproduct with \(M_i\le H\). At torus distance \(d\) between \(x,y\), using maximum angular distance,
\[
 \frac{a(x)}{a(y)}\le C(1+Hd)^C,\qquad
 |\log a(x)-\log a(y)|\le C H d.                                \tag{FR2}
\]
The second bound follows by differentiation and the geometric sum. For the first, use the second on factors through \(1/d\). Each remaining ratio costs at most \(K^2\) and there are at most \(1+\log_2^+(Hd)\) of them. Both bounds are uniform in \(e\) and all \(R_0\) as above.

Choose a smooth real function \(t\) supported in \([1/2,2]\) giving a dyadic partition of unity at all positive integers. For instance subtract two adjacent low cutoffs. On analytic frequencies let \(T_L\) be the multiplier \(t((p+q)/L)\). Use a real smooth compactly supported extension in \((p/L,q/L)\), equal to this on the positive quadrant, vanishing for total degree outside \([L/2,2L]\). It defines a self-adjoint multiplier on unweighted \(L^2\). Its kernel is bounded by \(C_b L^2(1+Ld)^{-b}\) for every fixed \(b\), by periodizing the scaled inverse Fourier transform. Consequently
\[
  \|T_L f\|_{A_L}\le C\|f\|_{A_L},\qquad
  \|A_L^{-1/2}[T_L,A_L]A_L^{-1/2}\|_{2\to2}\le C e .             \tag{FR3}
\]
For the second estimate the normalized weight difference in the kernel is at most \(C e Ld(1+Ld)^C\) by (FR2) and the mean value estimate in log coordinates. Integrate the kernel in each variable. These constants are independent of \(e\).

## 3. Removing the factors near each band

For any analytic polynomial \(P\),
\[
  \boxed{\quad
   \|P\|_{\rho_n}^2 \asymp
       |P(0,0)|^2+\sum_L\|T_L P\|_{A_L}^2 .
   \quad}                                                        \tag{FR4}
\]
For the upper bound on the left, reconstruct by the partition and use the orthogonality in §1 for separated bands. The constant is orthogonal to all positive degrees. In the square of a single band one may drop the product past \(16L\) by frequency separation. The remaining \(B_L\) is bounded above and below by constants depending on \(e\) and the list.

For the converse subtract the constant and denote the square root of the sum on the right by \(X\). Put \(W_L=T_L^2P,\ V_L=W_L/B_L\). In the pairing
\[
       \langle P,V_L\rangle_{\rho_n}=\langle P,W_L\rangle_{A_L}
                                                                    \tag{FR5}
\]
every term from a later factor has a mixed frequency with **both** magnitudes greater than \(8L\), including the effect of \(A_L\). It cannot pair, as one sign of a difference between an analytic index of \(P\) and one of \(W_L\) has magnitude at most \(2L\). Thus arbitrary high terms in \(P\) are allowed. Also
\(\|V_L\|_{\rho_n}\le C_e\|W_L\|_{A_L}\le C_e'\|T_LP\|_{A_L}\), bounding \(1/B_L\) first and dropping the future product. For \(J/L\) large enough depending on \(e,D\), \(B_L,B_J\) are disjoint subproducts. In the cross pairing of the two \(V\)'s they cancel completely, leaving a subproduct against \(W_L,W_J\). This vanishes by §1. Finite overlap now gives \(\|\sum_L V_L\|_{\rho_n}\le C_e X\).

Move one \(T_L\) in (FR5) across \(A_L\). The principal term is \(\|T_LP\|_{A_L}^2\). In the commutator pairing against \(T_LP\) we may replace \(P\) by \(\sum_{1/8\le J/L\le8}T_JP\): the total frequencies of \(A_L\) have magnitude \(<L/8\) for \(e\) small, by the degree sum. For such neighboring bands \(A_J/A_L\) and its reciprocal are bounded independently of \(e\), since the number of differing factors is bounded. By (FR3) and Cauchy–Schwarz the sum of absolute errors is at most \(C e X^2\). Hence
\[
        X^2\le C_e\|P\|_{\rho_n} X+C e X^2 .
\]
Fix \(e\) so the last term absorbs. This proves (FR4) without requiring the constants involving \(B_L\) to be small. In particular no product of error constants over the length is used.

For an infinite sequence of factors every fixed Fourier coefficient stabilizes, so the probability measures converge weakly by polynomial density. For analytic polynomials (FR4) passes to this limit. This statement concerns closure of the polynomials and requires no assertion about radial traces of arbitrary bounded analytic functions for a singular limiting law.

## 4. Summing the energies

With the notation in R518 §2 we show for any fixed \(c>0\)
\[
 \sum_i M_i^2\iint_{x,y>0} e^{-cM_i(x+y)}
       \sum_{j=1}^2\|x_j(D_jP)_{x,y}\|_{\rho_{i-1}}^2\,dx\,dy
          \ \le\ C_c\sum_L\|T_LP\|_{A_L}^2 .                     \tag{FR6}
\]
Here \(x_1=x,\ x_2=y,\ D_1=z\partial_z,\ D_2=w\partial_w\) and \(P_{x,y}\) denotes evaluation at \((e^{-x}z,e^{-y}w)\). Put \(M=M_i,\ s=Mx,\ t'=My,\ l=L/M\). Enlarge the fixed ratio so \(\eta=\log K/\log R_0<1/2\). Pointwise,
\[
      \rho_{i-1}/A_L\le C_e\max(l,l^{-1})^\eta.                 \tag{FR7}
\]
Indeed factors that differ lie between \(eL\) and \(M\), with endpoint inclusion handled by allowing one extra factor. Use (FR7) on the output when \(L\le M\), working first in \(A_L\). When \(L>M\) work in \(\rho_{i-1}\), using (FR7) on the input. In either intermediate norm \(a\), (FR2) applies with \(H=\min(L,M)\).

On a band \(P_L=T_LP\) the intermediate multiplier bound is
\[
   \|x_j(D_jP_L)_{x,y}\|_a
   \le C(1+s+t')^C
       \min(1,l(s+t'))e^{-c_1 l\min(s,t')}\|P_L\|_a              \tag{FR8}
\]
for an absolute \(c_1>0\). Here are kernel details. If \(L(x+y)\le1\), use a smooth compact cutoff in the two scaled frequencies equal to one on the band in the positive quadrant. All fixed orders of derivatives of the scaled symbol are \(O(L(x+y))\). Kernel integration with (FR2) gives the claim. Otherwise put \(d_0=\min(x,y)/2\). On the same band factor out \(\exp(-d_0(p+q))\), using a cutoff supported where the scaled total frequency is at least \(1/4\). Each finite collection of scaled derivatives is bounded by \(C\exp(-c_1 L\min(x,y))\), absorbing polynomial factors in the exponential. For the remaining separate dampings take smooth Schwartz extensions of \(e^{-v}\) or \(v e^{-v}\) from \(v\ge0\) on each real line. Use the scales \(x-d_0,y-d_0\), and a prefactor at most two for the derivative. Their periodic convolution kernels have weighted \(L^1\) norms with weight \((1+H d)^b\) bounded by \(C_b(1+H(x+y))^b\) in each coordinate, by scaling and periodization. The factor with the band cutoff has the same bound with \(1/L\) in place of \(x+y\). Apply (FR2) to each convolution. Since \(H\le L,M\), this proves (FR8), including \(x\gg y\) and \(y\gg x\).

After squaring and integrating in \(s,t'\) against \(e^{-c(s+t')}\), the multiplier in (FR8) costs \(C_c l^2\) for \(l\le1\) and \(C_c/l\) for \(l>1\), the latter by splitting according to which variable is smaller. Thus each block from the \(L\)-input into the \(i\)-output of (FR6) costs in norm at most
\[
    C_c\begin{cases}
      l^{1-\eta/2},&l\le1,\\
      l^{-(1-\eta)/2},&l>1 .
    \end{cases}
\]
Both row and column sums are bounded by geometric series, giving (FR6). The choice of intermediate norm avoids a large ratio cost at either end of the range. Constants of \(P\) contribute nothing.

## 5. Completing the discrepancy estimate

In (BD5) use \(\nu_i=\rho_i-\rho_{i-1}\). For (BD8) one needs uniform complex shift estimates for \(\rho_{i-1}\). At signed imaginary angular shifts of lengths \(a,b\) the ratio of the shifted \(r_j\) in modulus to the unshifted one is at most
\[
         1+C M_j(a+b)e^{C M_j(a+b)}
                         \le e^{C' M_j(a+b)} .
\]
Use the finite expansion, the lower bound and integration of the derivative along the shift. The analogous shifted derivatives of orders \(k=1,2\), divided by unshifted \(r_j\), cost \(C M_j^k e^{C'M_j(a+b)}\). By the product rule the bounds for \(\rho_{i-1}\), divided by itself before shifting, are therefore
\[
    C\left(\sum_{j<i}M_j\right)^k
                \exp\!\left(C'(a+b)\sum_{j<i}M_j\right),
                       \qquad k=0,1,2 ,
\]
with the zeroth power one. Since \(\sum_{j<i}M_j\le M_i/(R_0-1)\), one fixed increase of \(R_0\) gives the damping in (BD8). The sign condition there is exactly the one in §1 here.

Now (BD6)–(BD9) and (FR6) bound \(\sum_i |E_i(u)|\) by \(C\|P-P(0,0)\|_{\rho_n}^2\). Apply the same estimate to \(u_0=|P-P(0,0)|^2\). Its boundary discrepancy is precisely the squared norm on the right. By (BD5) its nonnegative radial Levi integral is bounded by the same quantity up to a constant. Positivity of the interpolated density in (BD5) and (BD1) for \(u\) prove (FR1). The analytic energy estimates first pass from polynomials to dilates by smooth approximation. This justifies their use without approximating a pair \((u,P)\) in a way that might destroy (BD1).

The products detecting (LC7) in R526 can use such a fixed ratio. In particular if the scalar \(P_-\!B\) there is given any smooth extension satisfying (BD1) with a bounded analytic column, the squared uniform norm of that column is at least \(c\log N\), by comparison with product Haar as in R518. The next test is whether exact division on the products can use (FR4) directly, eliminating the length-dependent separation in R520. A bound for every mixed origin law has not been proved here.
