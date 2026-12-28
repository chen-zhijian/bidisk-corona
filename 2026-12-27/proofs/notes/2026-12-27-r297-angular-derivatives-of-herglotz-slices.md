# R297. Angular derivatives of Herglotz slices on a set of positive measure

27 December 2026, endpoint. Working proof. We give a sufficient condition on a positive measure on the two-torus for the associated Cayley transform to satisfy [R282 §3 (CR4)](2026-12-27-r282-contracting-words-rational-slices-and-one-state-feedback.md) at every normalized level. It suffices to test a set of first angles of arbitrarily small positive Haar measure. The estimate is independent of the number of angular derivatives. Positivity and vanishing of the mixed moments by themselves do not give this coefficient bound.

## 1. Statement

Use \(dm(e^{i\theta})=d\theta/(2\pi)\), \(dm_2=dm\otimes dm\), and \(\widehat\sigma(n)=\int\bar\eta^n\,d\sigma(\eta)\). Let \(T\) be holomorphic on the bidisk with \(\Re T\ge0\), let \(p=(1-T)/(1+T)\), and use the positive Herglotz measure \(\mu\) in
\[
 \begin{aligned}
 \Re T(z,w)&=\int P_z(\xi)P_w(\eta)\,d\mu(\xi,\eta),\qquad
          P_z(\xi)=\frac{1-|z|^2}{|1-z\bar\xi|^2},\\
 \int \bar\xi^a\eta^b\,d\mu&=0\qquad(a,b\ge1).
 \end{aligned}                                                     \tag{AH1}
\]
Let \(\nu\) be the first marginal and \(\mu_\xi\) the conditional probabilities in the second coordinate. Write \(\nu=\rho\,m+\nu_s\) for the Lebesgue decomposition, and use the finite measures \(\sigma_\xi=\rho(\xi)\mu_\xi\) for Haar almost every \(\xi\), taking zero when \(\rho=0\). Their Fourier coefficients are the Haar densities of the absolutely continuous parts of the corresponding moment measures. No assumption is made that \(\nu\) is Haar.

Fix an integer \(d\ge1\). Suppose on a set of \(\xi\) of **positive Haar measure** there is an integer \(k\ge0\), possibly depending on \(\xi\), such that
\[
             \sum_{n\ge1} n^k\,\widehat{\sigma_\xi}(n)\,w^n
       \quad\text{is rational of degree at most }d.                \tag{AH2}
\]
Here numerator and denominator both have degree at most \(d\), allowing cancellation and zero. The condition may be imposed separately on each member of a family, with the same \(d\). For \(t\in\mathbb D\) put \(\phi_t(v)=(v-t)/(1-\bar t v)\). Then
\[
     \phi_t(p(z,w))=\sum_{n\ge0} c_{n,t}(z)w^n,\qquad
     \sup_{t,z\in\mathbb D}\sum_{n\ge0}|c_{n,t}(z)|
                    \le 1+16(1+\pi^{-1})d.                      \tag{AH3}
\]
No bound on \(k\), mass, coefficients, imaginary constant in \(T\), location of poles or reciprocal of the measure of the testing set is used. A purely imaginary constant \(T\) is harmless. The choice of first and second coordinates can be reversed.

In fact \(n^k\) in (AH2) can be replaced by \(L(in)\), where \(L\) is a nonzero real polynomial with only real roots, constants allowed. For each member of the family allow any countable list of such polynomials from which the choice at \(\xi\) is made. The list and all its degrees can vary by member. The power case follows by taking \(L(X)=X^k\), as the scalar \(i^k\) does not affect rationality.

By R282 (CR4)–(CR5), (AH3) gives the normalized partition test (CR1) in the two independent coordinates. Thus nonconstant \(p\) are admissible parameters of [R281 §1 (LE2)](2026-12-27-r281-iterating-the-scalar-level-extension.md). In particular [R291 (CO1)](2026-12-27-r291-constancy-of-adaptive-disk-observations.md) gives uniform rigidity. This means that on any countable disjoint union \(X\) of bidisks, with one member on each copy, the character value is constant on each compact connected subset of the complement of the evaluation closure in \(M(H^\infty(X))\). Arbitrary disk Schur postcompositions, varying by copy, have this same property as in [R292 §1](2026-12-27-r292-moving-powers-disk-substitutions-and-finite-feedback.md), with the constant convention there. By [R294 §3](2026-12-27-r294-using-disk-substitutions-as-inputs-to-further-observations.md), one can also insert two inputs with the disk substitution property into these independent parameters. The criterion [R287 §5](2026-12-27-r287-connected-lifts-detected-by-a-summable-family.md) therefore gives uniform division with one further arbitrary scalar, fixed row length, and a fixed positive Euclidean gap. For algebra parents this requires the gap on the **closed** bidisk and uses the usual dilation and scalar correction.

## 2. The measure and the boundary equations

For completeness, take weak limits along \(r\uparrow1\) of the positive measures \(\Re T(r\xi,r\eta)\,dm_2\), all of mass \(\Re T(0,0)\). The product Poisson formula gives the first identity of (AH1) and the Taylor expansion gives the second. The coefficients of the product Poisson integral determine all Fourier coefficients of the measure, giving uniqueness. Conversely, given a finite positive \(\mu\) with the indicated mixed moments zero, the product Poisson expansion has only nonnegative frequencies in both variables and their conjugates. Doubling the nonconstant nonnegative terms and adding the real constant \(\mu(\mathbb T^2)\) gives a holomorphic \(T\) of the required real part, up to an arbitrary imaginary constant. The series converge absolutely on compact subbidisks.

Write \(T(z,w)=T_0(z)+\sum_{n\ge1}a_n(z)w^n\), and set \(\nu_n(E)=\int_{E\times\mathbb T}\bar\eta^n\,d\mu\). Comparing the positive \(w\)-frequencies gives
\[
       a_n(z)=2\int P_z(\xi)\,d\nu_n(\xi),\qquad
       |a_n(z)|\le 2\Re T_0(z),\qquad
       \lim_{r\uparrow1}a_n(r\xi)=2\widehat{\sigma_\xi}(n)
                    \quad\text{a.e.}                              \tag{AH4}
\]
The radial assertion holds simultaneously for all \(n\) by Poisson differentiation. In detail, at a Lebesgue point of the density where the singular variation has derivative zero, the variation of \(\nu_n-\widehat{\sigma_\xi}(n)m\) on arcs of radius \(s\) about \(\xi\) is \(o(s)\), by the Lebesgue differentiation theorem for finite measures. With \(h=1-r\), the kernel is bounded by \(C h/(h+|\theta|)^2\) for angular displacement \(|\theta|\le\pi\) and \(r\ge1/2\). On the central arc of radius \(h\) and dyadically doubled arcs within a fixed small radius the resulting bounds sum to at most a constant times the supremum of those variation-to-radius ratios. Outside the small radius the integral tends to zero. This proves the assertion.

## 3. Propagating rationality from positive measure

For a sequence \(b_n,\ n\ge1\), its generating series is rational of degree at most \(d\) precisely when all the determinants
\[
                \det(b_{m_i-j})_{1\le i\le d+1,\ 0\le j\le d}
                         =0 \quad (m_i>d)                        \tag{AH5}
\]
vanish. In one direction multiply by a denominator. Conversely the rows \((b_m,\ldots,b_{m-d})\), \(m>d\), have a common nonzero annihilating column. The polynomial of its entries in ascending degree order multiplies the series to a polynomial of degree at most \(d\). Any zero of the multiplier at zero can be canceled. This also proves measurability of the test for each fixed polynomial \(L\).

By countability choose one \(L\) for which the hypothesis holds on a set of positive measure. For each \(n\) the function
\[
                       b_n(z)=\frac{L(in)a_n(z)}{1+T_0(z)}
\]
is bounded holomorphic by (AH4), with a bound allowed to depend on \(n,L\). For any fixed list in (AH5) its determinant is bounded holomorphic in \(z\). Its radial limit is zero on the testing set up to a null set. Indeed the determinant before division has radial limit zero by (AH4)–(AH5), and \(|1+T_0|\ge1\). Bounded analytic uniqueness now gives identically zero. To recall the argument, for a nonzero bounded holomorphic function remove any zero at zero, rescale to norm at most one, and apply the submean inequality to the logarithm of its modulus. The integrals of the negative logarithm on concentric circles are bounded above by its finite value at zero, contradicting Fatou's lemma on a positive-measure set of radial zeros.

Applying (AH5) at every interior \(z\) proves that
\[
                   \sum_{n\ge1} L(in)a_n(z)w^n
        \quad\text{is rational of degree at most }d .             \tag{AH6}
\]
The common scalar \(1+T_0(z)\) was restored here. There is no claim that the rational coefficients must admit simultaneous holomorphic choices in \(z\).

## 4. Uniform variation at all normalized levels

Fix \(z\) and \(0<r<1\), write \(D=\partial_\theta\), and set
\[
               T(z,r e^{i\theta})=u(\theta)+iv(\theta).
\]
By (AH6), \(L(D)T\) on this circle is the restriction of a rational disk function of degree at most \(d\), adding the constant \(L(0)T_0\). Hence \(D L(D)T\) is the restriction of a rational function of degree at most \(2d\), by the quotient rule and the multiplier \(iw\) before the \(w\)-derivative. The reduced denominator has no zero in the disk. Each of the real and imaginary parts on the circle either vanishes identically or has at most \(4d\) distinct zeros. Indeed, after multiplying by the squared modulus of the denominator one has a real trigonometric polynomial of degree at most \(2d\).

The number of monotonicity intervals of each of \(u,v\) is at most \(4d\), counting cyclically. To see this for \(u\), start with \(u'\) and apply each factor \(D-\lambda\) of \(L(D)\), \(\lambda\) real. All intermediate real functions have mean zero by periodicity. A nonzero one cannot map to zero identically, since a periodic solution of \(f'=\lambda f\) of mean zero is zero. Between every two consecutive zeros, including the wrapping interval, \(e^{-\lambda\theta}f(\theta)\) has a derivative zero by Rolle's theorem. Thus the number of distinct zeros cannot decrease. These are real analytic periodic functions, so their zero counts are finite unless identically zero. The final output is the real part of \(D L(D)T\). Its bound therefore applies to \(u'\), unless \(u\) is constant, which needs no estimate. The imaginary part gives the same conclusion for \(v\). This counting step has no factor depending on the degree of \(L\).

Every normalized disk map \(f(w)=\phi_t(p(z,w))\) is, up to a constant of modulus one,
\[
                   \frac{T(z,w)-b-i y}{T(z,w)+b-i y},
          \qquad b+i y=\frac{1-t}{1+t},\quad b>0 .
\]
On the circle,
\[
      |D f|\le
       \frac{2b|u'|}{(b+u)^2}
             +\frac{2b|v'|}{b^2+(v-y)^2}.                        \tag{AH7}
\]
Indeed the exact denominator is \((b+u)^2+(v-y)^2\), and \(u\ge0\). On any interval of monotonicity of \(u\), the first summand has integral in \(d\theta\) at most \(\int_0^\infty 2b/(b+x)^2\,dx=2\). The second has integral at most \(2\pi\) on each monotonicity interval of \(v\), by integrating the shifted kernel over the real line. It follows that
\[
                 r\int_{\mathbb T}|f'(r\eta)|\,dm(\eta)
                     \le 4(1+\pi^{-1})d .
\]
Letting \(r\uparrow1\) and using monotonicity of integral means of the derivative modulus yields the same bound for \(\|f'\|_{H^1}\).

For clarity, if \(f(w)=\sum c_n w^n\) then \(\sum_{n\ge1}|c_n|\le4\|f'\|_{H^1}\). For \(f'\not\equiv0\), choose \(s\uparrow1\) avoiding its zero moduli. Factor \(f'(sw)=U(w)V(w)\) by removing the finite Blaschke product of its zeros and taking a holomorphic square root of the zero-free factor, putting the Blaschke product into one of the two factors. This gives
\(\|U\|_2\|V\|_2=\int |f'(s\eta)|\,dm(\eta)\).
Writing \(U_i,V_j\) for their coefficients gives
\[
     \sum_{n\ge1}|c_n|s^{n-1}
          \le \sum_{i,j\ge0}\frac{|U_i|\,|V_j|}{i+j+1}
          \le 4\|U\|_2\|V\|_2 .
\]
For the last inequality use the Schur test with weights \((i+1)^{-1/2}\). The weighted row portions \(j\le i\) and \(j>i\) are each bounded by \(2(i+1)^{-1/2}\), by summing \((j+1)^{-1/2}/(i+1)\) and \((j+1)^{-3/2}\), respectively. Pass to the limit and use \(|c_0|\le1\) to get (AH3).

## 5. Examples of the hypothesis

In each example impose (AH1) as well. The following conditions on \(\sigma_\xi\) only need to hold on a set of positive Haar measure in \(\xi\). All statements about derivatives of measures use \(D=d/d\theta\) in distributions, so \(\widehat{D\sigma}(n)=in\,\widehat\sigma(n)\).

* At most \(d\) atoms suffice with \(k=0\). An atom of mass \(a\) at \(\lambda\) contributes \(a\bar\lambda w/(1-\bar\lambda w)\). A constant Haar density can be added with no effect on these positive coefficients.
* More generally suppose \(D^k\sigma_\xi\) is a sum of at most \(d\) signed atoms, allowing an additional constant multiple of Haar. Then the same formula applied after differentiation gives (AH2) with the same \(d\), independent of \(k\). For example take a periodic piecewise polynomial density of degree at most \(k-1\) with at most \(d\) knots, continuous through derivative order \(k-2\) when \(k\ge2\). Its derivative of order \(k-1\) is piecewise constant, and one more derivative gives precisely atoms at the jumps. For \(k=1\) the initial density itself can have jumps.
* If lower derivatives may also jump, take a piecewise polynomial density of bounded degree \(e\) and at most \(s\) knots, plus at most \(a\) atoms. After \(e+1\) derivatives, repeated distributional differentiation gives a sum at the knots of derivatives of atoms through order \(e\), and derivatives of the original atoms of order \(e+1\). For the derivative of order \(j\) of an atom, the generating series for the positive frequencies is obtained by applying \((iw\partial_w)^j\) to the preceding single-atom formula. Its denominator divides \((1-\bar\lambda w)^{j+1}\), with numerator degree at most \(j+1\) over that denominator, by differentiating the quotient. Hence \(d=(e+1)s+(e+2)a\) suffices, increasing zero to one if necessary.
* For the polynomial \(L\) version, suppose a periodic density has \(s\) knots and is a solution of \(L(D)f=0\) between them, with all one-sided derivatives finite and matching through order \(\deg L-2\). Assume \(\deg L\ge1\). Then \(L(D)(f\,dm)\) consists only of the jumps in the next derivative, times the leading coefficient with the measure normalization. This gives the same bound with \(d=\max(1,s)\). This includes real exponential polynomials with repeated real characteristic roots when the indicated matching conditions hold. The countable-choice requirement on \(L\) remains in force.

Here is an explicit two-variable example for unbounded orders \(k\ge1\). Let \(f_1(e^{i\theta})=\mathbf1_{(0,\pi)}(\theta)-1/2\) for \(\theta\in[0,2\pi)\). Let \(f_k\) for \(k>1\) be the mean-zero periodic primitive of \(f_{k-1}\), which exists since the latter has mean zero. Thus
\[
 D^k(f_k\,dm)=\frac{\delta_1-\delta_{-1}}{2\pi},
       \qquad \widehat f_k(n)=\frac{1-(-1)^n}{2\pi(in)^k}
                            \quad(n\ne0).
\]
Take \(0<c_k\le1/(2\|f_k\|_\infty)\) and define
\[
          d\mu_k(\xi,\eta)=(1+c_k f_k(\xi\eta))\,dm_2(\xi,\eta).
\]
The first marginal is Haar, the density lies between \(1/2\) and \(3/2\), and the nonconstant Fourier support is on the diagonal, so (AH1) holds. Since \(\widehat{\sigma_\xi}(n)=c_k\xi^n\widehat f_k(n)\) for \(n\ge1\), (AH2) holds with \(d=2\) at every first angle. With real constant term \(1\), the corresponding \(T\) has \(w\)-coefficients \(2c_k z^n\widehat f_k(n)\) for \(n\ge1\). For fixed \(z\ne0\) these are not the coefficients of a rational function. Indeed a finite denominator would give a nonzero constant-coefficient recurrence on a tail. After dividing out \(z^n\), on each parity of \(n\) it would give a sum of fixed multiples of \((n-j)^{-k}\) over shifts \(j\) of the opposite parity, vanishing for infinitely many \(n\). This rational identity forces each multiple to be zero by the distinct poles. Using both parities contradicts a nonzero denominator. The Cayley transform is nonrational there as well, by the inverse Möbius map. The example tests the degree hypothesis on the slices, without asserting failure of other methods for these particular functions of \(zw\).

## 6. Limits of the coefficient method

The mixed moments and a uniformly bounded strictly positive density alone do not imply (AH3) with any uniform constant. The following example also tests the real-root condition in Section 1. Start with \(A_0=B_0=1\) and define
\[
      A_{j+1}=A_j+w^{2^j} B_j,\qquad
      B_{j+1}=A_j-w^{2^j} B_j .
\]
With \(M=2^j\), both polynomials have coefficients of modulus one in exactly the degrees \(0,\ldots,M-1\) by induction on the disjoint blocks. On the circle \(|A_j|^2+|B_j|^2=2M\) by the parallelogram law. Put
\[
      q_j(z,w)=\frac{z\,w^M A_j(w)}{2\sqrt{2M}},\qquad
      T_j=1+q_j,\qquad p_j=\frac{-q_j}{2+q_j}.
\]
Then \(|q_j|\le1/2\), \(\mu_j=(1+\Re q_j) m_2\) satisfies (AH1), and its density lies between \(1/2\) and \(3/2\). At \(t=0\) the \(w\)-coefficients of \(p_j\) in degrees \(M,\ldots,2M-1\) are exactly those of \(-q_j/2\), since higher powers start at \(2M\). Their absolute sum is
\[
                       \frac{|z|\sqrt M}{4\sqrt2}.               \tag{AH8}
\]
This diverges even for \(z=1/2\).

If nonreal roots were allowed without any further restriction in the \(L\) version, take \(L(X)=\prod_{n=M}^{2M-1}(X^2+n^2)\) on copy \(j\). The positive conditional moments vanish off this band and \(L(in)\) kills the band, so the tested generating series is identically zero. Thus (AH8) would contradict the extended coefficient conclusion even with \(d=1\).

The \(p_j\) themselves have disk substitution by [R292 §2](2026-12-27-r292-moving-powers-disk-substitutions-and-finite-feedback.md), since \(q_j\) is a product of disk Schur functions in the separate coordinates and \(s\mapsto-s/(2+s)\) maps the disk into itself. The failure in (AH8) is specific to this sufficient estimate. A further test is whether one can replace the single derivative condition by an estimate after holomorphic changes of the second variable, with unbounded degrees allowed in those changes. No uniform test for all positive Herglotz measures, unrestricted approximation, or strict endpoint is established here.
