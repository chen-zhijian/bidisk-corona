# R575. An unbounded derivative trace with the prescribed matrix power

28 December 2026. Endpoint. Working counterexample to a proposed summation in the wandering-vector problem. It uses the actual power relation of R508, including cyclicity. No bad corona row is obtained.

## 1. Two derivative tests

Take positive probability weights on all \(n\)-th roots of unity \(\lambda\), forming \(\beta\), and take the law \((z,w)=(\zeta,\zeta\lambda)\) with independent Haar \(\zeta\). It represents the origin. On its analytic closure model \(z\) by the disk shift in \(t\) and \(w\) by an \(n\)-by-\(n\) analytic matrix \(B(t)\), with \(e\) the constant vector for 1. Then \(B\) is polynomial inner, \(B(t)^n=t^n I\), and \(e\) is cyclic for \(B(0)\). Use normalized area \(dA\), \(\ell(t)=\log(1/|t|^2)\). A possible test of differentiation after a moving frozen multiplier is
\[
 \mathcal M(B,e)=\int_{\mathbb D}\ell(t)
   \sup_{h\in A(\mathbb D),\ \|h\|_\infty\le1}
                  \|B'(t)h(B(t))e\|^2\,dA(t).
\]
The supremum here is inside the integral. It is bounded above by
\[
 \mathcal S(B,e)=\sum_{j\ge0}\int_{\mathbb D}\ell(t)
                          \|B'(t)B(t)^j e\|^2\,dA(t)              \tag{DT1}
\]
by the coefficient second norm and Cauchy–Schwarz. For the polynomial case this comparison is direct and the general one follows by dilation and approximation. We show
\[
               \sup_{n,\beta}\mathcal S(B,e)=\infty .            \tag{DT2}
\]
The statement does not assert the divergence of \(\mathcal M\). Each individual test with fixed \(h\) outside the integral is bounded independently of \(n,\beta\), even for all matrix inner \(B\). Indeed the analytic vectors \(h(B)e,\ B h(B)e\) have norm at most 1, and
\(B'h(B)e=(Bh(B)e)'-B(h(B)e)'\). The first derivative identity \(\int\ell\|v'\|^2=\|v\|_{H^2}^2-\|v(0)\|^2\) gives a bound of 4 by the triangle inequality. The test of (DT1) allows an arbitrary moving unit vector of coefficients instead of a single moving Schur function, and also sums the squared singular values.

## 2. Explicit coefficient formula

Use the orthonormal polynomials \(p_i\), positive leading coefficient, for \(\beta\) as in R467 (FAD4), starting with \(p_0=1\). Put
\[
 U_{il}=\langle\lambda p_l,p_i\rangle_\beta,\qquad
 c_{lj}=\langle\lambda^j,p_l\rangle_\beta .
\]
With inner product linear in the first variable, \(U\) is unitary and upper Hessenberg. The decomposition in R465 gives wandering basis \(\zeta^i p_i(\lambda)\), \(0\le i<n\). In these coordinates
\[
 B_{il}(t)= U_{il}t^{l+1-i},\qquad
 (B^j e)_l=t^{j-l}c_{lj}.
\]
Zero coefficients with negative exponents are omitted. In particular \(B(0)\) is the forward weighted shift with strictly positive subdiagonal, \(e=e_0\), proving cyclicity. The boundary diagonal unitary change of basis gives innerness and the power identity follows from the root support. Consequently
\[
 \int\ell\|B' B^j e\|^2dA
    =\sum_{0\le i\le\min(j,n-1)}
     \left|\sum_{l=i}^{\min(j,n-1)}
            \frac{l+1-i}{j+1-i}\,U_{il}c_{lj}\right|^2 .          \tag{DT3}
\]
This uses \(\int\ell |t|^{2(j-i)}dA=(j+1-i)^{-2}\). For any fixed finite list of \(j\)'s below \(n-1\) the formula depends continuously on the moments through the largest \(j+1\) on the positive definite locus. It is also valid at those orders for infinite-support laws.

## 3. A new group of contributions

Start with any prescribed reflection coefficients \(\alpha_1,\ldots,\alpha_d\) of moduli less than 1, allowing the empty list. Extend them by zeros first. By R468 §4 the resulting law is \(d\lambda_d=|p_d^*|^{-2}dm_1\), with \(p_d^*(\lambda)=\lambda^d\overline{p_d(\lambda)}\) on the circle. Write
\[
 b_s=\langle\lambda^{d+s},p_d\rangle_{\lambda_d}
        =\int\lambda^s/\overline{p_d^*}\,dm_1,\qquad
                            \sum_{s\ge0}|b_s|^2=1 .              \tag{DT4}
\]
Indeed \(1/p_d^*\) is analytic on the closed disk and the Haar integral of its squared modulus is 1. Choose \(S\) so that \(\sum_{0\le s\le S}|b_s|^2\ge3/4\).

Insert a coefficient \(\alpha_L=1/2\) at \(L>d+S+1\) with all other coefficients after \(d\) through \(L+S+1\) zero. For \(j=L-1+s,\ 0\le s\le S\), look in (DT3) at outputs \(0\le i\le d\). For \(l\ge d\) in that sum the only column with a contribution is \(l=L-1\). In fact the other columns in this range are pure forward shifts by (FAD4), and
\[
 \lambda p_{L-1}=\tfrac12 p_d^*+\tfrac{\sqrt3}2 p_L,\qquad
 p_{L-1}=\lambda^{L-1-d}p_d,\qquad c_{L-1,j}=b_s .
\]
The last equality uses the unchanged moments through \(d+S<L\). Thus this column contributes \(\tfrac12 b_s\) times the unit coefficient vector of \(p_d^*\), with its \(i\)-th entry multiplied by \((L-i)/(L+s-i)\to1\). The remaining columns \(l<d\) together have norm \(O_d(1/(L-d))\) in the displayed output, since all raw coefficients have modulus at most 1 and the numerators are at most \(d\). Summing the retained squares as \(L\to\infty\) gives a lower limit at least \(3/16\). Choose a finite \(L\) giving at least \(1/8\).

Iterate with the new prefix through \(L+S+1\). Future choices do not change any old term since only the prescribed moments are used. After \(k\) steps the sum of finitely many terms is at least \(k/8\). Take the final zero-tail law, a positive continuous density by R468. Approximate it weakly by its positive samples on all \(n\)-th roots, normalized to mass one. For sufficiently large \(n\) the retained sum is at least \(k/9\) by continuity of the finite Gram calculations. This proves (DT2) in the stated class.

## 4. Check on the flat case and missing inference

For equal weights \(B\) is a cyclic shift with the single return weight \(t^n\); only \(j=n-1+kn\) contributes and the value in (DT3) is \(1/(k+1)^2\). This also checks powers past one cycle. In §3 the first contribution of a new group with \(s=0\) can decay, since \(|b_0|=\prod_{j\le d}\sqrt{1-|\alpha_j|^2}\). The divergent trace depends on keeping the other \(s\)'s and using the full second norm in (DT4).

The next test is whether the same vectors can be paired by a single Schur function at each parameter. For the main coefficient of one late reflection, the second norm in (DT4) would be replaced by a first-norm upper bound involving \(1/|p_d^*|\). A claim for the actual moving Schur supremum must justify the summation with that restriction.
