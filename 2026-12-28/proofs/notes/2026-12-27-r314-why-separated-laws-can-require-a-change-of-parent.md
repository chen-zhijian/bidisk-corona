# R314. Why separated laws can require a change of parent

27 December 2026, endpoint. Conditional working proof. Assume failure for fixed length \(m\) and \(0<\delta<1\). Sections 1–4 use no hypothesis on \(s=S_z(m,\delta)\). Sections 5–6 additionally assume \(s\le1\). The question comes from [R307 (JL1)–(JL2), (JL10)](2026-12-27-r307-prescribing-the-joint-law-of-the-two-orders.md). Can one keep a given failing parent, separate two cells in first frequency, and retain Haar first marginals on both cells? Can the cells still mark the first half of the original [R180](2026-12-26-order-on-conditional-fiber-samples.md) order if one drops the individual Haar condition?

## 1. Two uniform lower bounds

Write \(A=A(\mathbb D^2)\), use normalized Haar measures and Euclidean norms, and put
\[
 D_F^{(l)}(\nu)=\sup_{\substack{\|G\|_\infty\le1\\z^lG\in A^m}}
              \left|\int FG\,d\nu\right|,\qquad D_F=D_F^{(0)} .
\]
Here \(\nu\) is a probability on \(\mathbb T^2\), and the columns are boundary functions. Write \(C_F=\inf\{\|Y\|_\infty:Y\in A^m,\ FY=1\}\).

Under failure we construct a sequence of rows \(F\in A^{1\times m}\) with \(\delta\le |F|\le1\) on the **closed bidisk**, \(C_F\to\infty\), and integers \(n\to\infty,\ b\ge n\) with \(b/n\to\infty\). The rows admit regular tests with both Haar marginals, both conditional errors of (JL2) at most \((1+o(1))/C_F\), and (JL3). For some \(c_0=c_0(m,\delta)>0\), for all sufficiently late inputs and **every** \(\nu\) with Haar first marginal,
\[
 \boxed{\qquad
 \nu\perp z^b A\ \Longrightarrow\ D_F(\nu)\ge c_0,\qquad
                                 D_F^{(n)}(\nu)\ge c_0 .
 \qquad}                                                       \tag{IP1}
\]
The notation \(\nu\perp z^b A\) means \(\int z^b g\,d\nu=0\) for all \(g\in A\). In particular this holds if the first degree of a trigonometric density is less than \(b\). The same bounds eventually hold along any sequence with first marginals converging weakly to Haar, with the annihilation assumption for the first one. In this extension the starting index can depend on the sequence.

For each such parent, a pair of laws as in (JL1)–(JL2) with first bounds \(D_1<L_2\) is impossible along the sequence, even with only \(o(1)\) error. Indeed, if \(D_1<n\), the early law annihilates \(z^b A\) and its unshifted test contradicts (IP1). Otherwise \(L_2\ge n\) and the late law contradicts (IP1) by the shifted test. For clarity, the first test uses ordinary analytic columns, the second uses columns with \(z^nG\in A^m\). In the second case \(z^{L_2}w^{L'_j}G\in A^m\), so the row density integrates against \(G\) to zero by (JL1). In both cases the integral with \(F\) is bounded by the first mean of the error in (JL2). No restriction on the second marginal or an assignment of labels is needed for this obstruction. R307 changes the parent before producing its separated laws.

## 2. Two arcs and an analytic approximation with long delay

Use fixed opposite open semicircles \(A_s,A_f\) covering the first circle apart from two endpoints. Take smooth circle functions \(0\le\chi_s,\chi_f\le1\) supported compactly in their respective arcs, equal to one there except in strips about the endpoints whose widths tend to zero. Fix a closed subarc of positive length inside \(A_f\) on which \(\chi_f=1\) throughout.

For the input row \(F_0\) used in §3 we will take
\[
       F(z,w)=F_0(\pi(z),w),\qquad
       \pi(z)=z\prod_{\xi^N=1,\ \xi\in A_f}
                    \frac{z-r\xi}{1-r\bar\xi z},\qquad
                            r=1-c/N .                          \tag{IP2}
\]
Choose \(c\to\infty\), then \(n\) sufficiently large depending on the individual input and cutoffs as in §4, then \(N>2c,2n\) arbitrarily large. Put \(b=\lceil N/2\rceil\). In particular \(b/n\) can exceed any prescribed finite factor for each input. These choices are independent of \(\nu\).

We need a uniform version of the arc calculation in [R308 (MRC7)](2026-12-27-r308-mixed-frequencies-in-the-original-cycle-test.md). On a neighborhood of the support of \(\chi_s\), the angular derivative of \(\pi\) has modulus at most \(C_\chi(1+c)\) independently of \(N\). In fact a single factor contributes phase derivative \((1-r^2)/|z-r\xi|^2\), bounded there by \(C_\chi c/N\), and the leading \(z\) contributes one. On the support of \(\chi_f\) the **omitted** factors satisfy the same estimate, including roots at endpoints. The product over all \(N\) roots is
\[
                        \frac{z^N-r^N}{1-r^N z^N}.
\]
On the circle it differs from \(z^N\) by at most \(2e^{-c}/(1-e^{-c})\). Dividing by the omitted product and including the leading \(z\) therefore gives
\[
       \chi_f\pi=z^N g+O(e^{-c}),\qquad
       \|g\|_\infty\le1,\qquad \|g'\|_\infty\le C_\chi(1+c),
\]
where the prime denotes angular derivative. The factor \(\chi_f\) is included in \(g\). Replace \(g\) by its Fejér mean of degree \(\lfloor N/2\rfloor\). Its uniform error is at most \(C C_\chi(1+c)\log(eN)/N\) by the first absolute angular moment of the kernel, using the bound \(C\min(N,1/(N\theta^2))\) for \(|\theta|\le\pi\). Multiplication by \(z^N\) now gives a polynomial \(Q\) with
\[
             Q\in z^b A,\qquad \|Q\|_\infty\le1,\qquad
                       \|\chi_f\pi-Q\|_\infty=o(1).              \tag{IP3}
\]
This uses \(N\) last. No smoothness across a boundary between the two arcs is required of the limiting indicators.

## 3. Regular tests on the constructed parents

For completeness take \(F_*\) with \(C_*\to\infty\), \(\lambda=1/C_*\), and obtain \(F_0\), a positive probability density \(\rho_0\) and a row density \(V_0\) from any one cell of [R307 §§1–3](2026-12-27-r307-prescribing-the-joint-law-of-the-two-orders.md). In particular \(C_{F_0}\le C_*\), \(\rho_0,V_0\) are trigonometric polynomials, \(V_0\,dm_2\) annihilates \(A^m\) by bilinear pairing, and both marginals of \(\rho_0\) are Haar. The row \(F_0-V_0/\rho_0\) has conditional \(L^p\) norms bounded by \(\lambda+o(\lambda)\) in both directions for a chosen finite exponent \(p\ge2\), which may grow along the sequence. The centered kernel \(\rho_0-1\) has integral operator norm \(a_0\) on \(L^2(dm)\) satisfying \(a_0\|\rho_0\|_\infty^h=o(1)\) for each fixed positive integer \(h\).

The self-map in (IP2) preserves the parent gap and \(C_F\le C_{F_0}\). The finite Blaschke product \(\pi\) fixes zero, so it preserves Haar measure on the circle by the zero means of all its positive powers and their conjugates. Pull back both densities through \((\pi(z),w)\). The conditional estimates and marginals persist. Each frequency of \(V_0\) has a strictly positive first or second index. In the former case its first factor after pullback belongs to \(zA\), and in the latter case integration in the second coordinate still kills it against analytic columns. Thus the pulled-back row density annihilates \(A^m\). The new centered operator, integrating in \(w\), is the old one followed by the isometry of composition with \(\pi\) in the first variable.

Finally smooth both pulled-back densities by product Fejér convolution, keeping \(F\) unchanged. This preserves annihilation, both Haar marginals and strict positivity. Convolution does not increase the density maximum or the centered operator norm, since each translate acts on the operator by unitary translations in the two variables. For each input the two densities are continuous with strictly positive probability minimum. The uniform convergence of the two convolutions gives uniform convergence of the weighted \(p\)-th power error integrands for this fixed \(p\). Take the degrees sufficiently large to add at most \(o(\lambda)\) to the two conditional norm bounds. The resulting probability \(\mu\) satisfies
\[
         \lambda\le 1/C_F\le D_F(\mu)\le\lambda+o(\lambda).       \tag{IP4}
\]
The middle inequality follows by testing inverses, the last by annihilation and the conditional error bound. This proves all the input assertions of §1. No separation of the smoothed degrees from \(n,b\) was used.

## 4. Proof of the lower bounds

Let \(C=C(m,\delta)\ge1\) bound the disk algebra inverses of every frozen slice of an admissible row, as in [R002 §5](2026-12-26-physical-projections.md). To pass from the one-variable bounded holomorphic corona theorem to this statement, dilate a bounded holomorphic inverse into the disk algebra. Pairing with the undilated row differs uniformly from one by at most the inverse bound times the uniform dilation error of the row. Make this less than \(1/2\) for the individual slice and divide by the pairing, allowing a factor two in \(C\).

### The unshifted test

Choose \(Y(w)\) of norm at most \(C\) inverting \(F_0(0,w)\). Then
\[
           1-F_0(u,w)Y(w)=u h(u,w),\qquad \|h\|_\infty\le1+C .
\]
The quotient is in the algebra by vanishing at \(u=0\), with the norm checked on the torus. By (IP3),
\[
            \chi_f(1-FY)=Q h(\pi,w)+o_\infty(1)
                                     \in z^b A+o_\infty(1).
\]
Fix a disk algebra function \(H\) with \(H(0)=1\) and \(|H|\le1/[4(1+C)]\) wherever \(\chi_f\ne1\), uniformly in the sequence. Indeed take a smooth nonnegative bump \(\psi\) of positive mean supported in the interior of the fixed subarc in §2. Let \(\Psi\) be the analytic function whose real part is \(\psi\) on the boundary and with \(\Psi(0)=\int\psi\,dm\), obtained by doubling the strictly positive Fourier coefficients and retaining the constant. Set \(H=\exp(t(\Psi-\Psi(0)))\) with \(t>0\) sufficiently large. Write \(M=\|H\|_\infty\ge1\), depending only on \(C\) and fixed choices of arcs and bump.

For the first class in (IP1) we have \(\int H\,d\nu=1\) and \(\int H\chi_f(1-FY)\,d\nu=o(1)\). The complementary integral with \(1-\chi_f\) has modulus at most \(1/4\) by construction. Thus
\[
                   \left|\int FHY\,d\nu\right|\ge3/4-o(1).
\]
This also holds for marginal weak convergence to Haar, since \(H\) is fixed. The test column has norm at most \(CM\).

### The shifted test

There is a column \(G\) satisfying
\[
            z^nG\in A^m,\qquad \|G\|_\infty\le C,\qquad
                           \|FG-\chi_s\|_\infty=o(1).           \tag{IP5}
\]
To see this, at each finite input select a piecewise constant field \(Y_\eta(w)\) of disk algebra columns of norm at most \(C\) with \(\|F(\eta,\cdot)Y_\eta-1\|_\infty=o(1)\) uniformly in \(\eta\). Use a finite partition into sufficiently short arcs and the inverse at one point of each arc. This partition may depend on \(N\). Convolve \(\chi_s(\eta)Y_\eta(w)\) in \(\eta\) with the Fejér kernel of degree \(n\) to obtain \(G\). The norm and allowable negative powers are immediate from positivity and the finite Fourier expansion, with disk algebra coefficients in \(w\).

Here \(n\) can be chosen before \(N\). In the comparison with the Fejér mean of \(\chi_s\), the error from the pairing at \(\eta\) is \(o(1)\) by construction. The other error uses \(|F(z,w)-F(\eta,w)|\) with \(\eta\) in the support of \(\chi_s\). If the angular distance is small enough that the joining short arc stays in the neighborhood from §2, this difference is at most
\[
            \omega_{F_0}(C_\chi(1+c)|\arg(z\bar\eta)|)
\]
for the uniform modulus in the first coordinate. Choose a small angular cutoff using that modulus and the neighborhood. Then take \(n\) large enough that the Fejér mass outside this cutoff is small and the uniform approximation error to \(\chi_s\) is small. All these tolerances can tend to zero per input, independently of \(N\), and the field is chosen afterwards. This proves (IP5).

With Haar first marginal we have \(\int\chi_s\,d\nu=1/2+o(1)\). The same holds along weak convergence to Haar by squeezing between fixed inner subarcs and the closed semicircle, whose endpoints have zero limiting mass. Thus \(|\int FG\,d\nu|\ge1/2-o(1)\). The two estimates prove (IP1), for example with \(c_0=1/(4CM)\).

## 5. All admissible masks on the interval

Now also assume \(s\le1\). For **any** sequence of probabilities \(\nu\) at these parents with \(d=D_F(\nu)\to0\), no marginal condition yet, suppose for \(n\le l\le b\) that
\[
 q_l\in z^l A,\qquad z^l(1-q_l)=FJ_l,\qquad J_l\in A^m,\qquad
 \sup_{n\le l\le b}
   \big(\|\operatorname{dist}(q_l,[0,1])\|_\infty+d\|J_l\|_\infty\big)=o(1).
                                                                    \tag{IP6}
\]
It suffices to use any subset of the interval, including a single moving index. Such arrays exist by [R306 (SFR5)](2026-12-27-r306-separated-fourier-rectangles-for-the-singular-tests.md). Then
\[
 \sup_{n\le l\le b}\int
           \big(\chi_s|q_l|^2+\chi_f|1-q_l|^2\big)\,d\nu=o(1).
                                                                    \tag{IP7}
\]
This is a statement with the supremum outside the integral.

On the slow arc use (IP5) to get \(\int\chi_s q_l\,d\nu=\int F Gq_l\,d\nu+o(1)=o(1)\), since \(Gq_l\in A^m\) has norm at most \(2C\). On the fast arc first take an auxiliary function in the old variable \(u\),
\[
 q_*=u h_*\in u A,\quad 1-q_*=F_0J_*,\quad
 \|h_*\|_\infty\le2,\quad
 \|\operatorname{dist}(q_*,[0,1])\|_\infty+d\|J_*\|_\infty=o(1).
\]
Use [P01 (11), (16)](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex) at powers \(0,1\). More explicitly take a polynomial \(P\) fixing zero and one as in (16), use (11) with slack within the enlargement of the unit disk for this polynomial, and apply \(P\) to the residual \(v=1-F_0Y_*\in u A\). The lift is \(Y_*[(1-P(v))/(1-v)]\), with the bracket evaluated as a polynomial. The shrinking ellipse in (16) ensures the range condition. For fixed tolerance the budget is uniform over the parents, so decrease the tolerance sufficiently slowly for the given \(d\). This choice uses \(d\) of the **new law**. It needs no error estimate on an old law.

After composition, \(\int(1-q_*(\pi,w))\,d\nu=o(1)\) by the pairing bound. The range condition gives \(q_*(\pi,w)=1+o_{L^1(\nu)}(1)\). Thus
\[
 \begin{split}
 \int\chi_f(1-q_l)\,d\nu
    &=\int Q h_*(\pi,w)(1-q_l)\,d\nu+o(1)\\
    &=\int F J_l (Q/z^l)h_*(\pi,w)\,d\nu+o(1)=o(1).
 \end{split}
\]
The first step uses (IP3) and the second uses \(l\le b\). In both arc estimates all errors are uniform over the indicated indices. For bounded quantities at distance \(o(1)\) from \([0,1]\), the squared modulus is bounded by the real part plus \(o(1)\), by projecting to that segment. This proves (IP7).

If the first marginal is Haar or tends weakly to Haar, the omitted strips have vanishing probability. We obtain
\[
       \sup_{n\le l\le b}\int|q_l-\mathbf1_{A_f}(z)|^2\,d\nu=o(1).
                                                                    \tag{IP8}
\]
For a regular test as in [R309 §1](2026-12-27-r309-radial-labels-and-simultaneous-delayed-masks.md) at these parents write \(x(c)=\|X(c)\|^2\) for the first Wold profile representing 1, \(U\) for the R180 label, and \(a_l(\zeta)=\max_{0\le r\le1-1/l}x(r\zeta)\). Such tests have Haar first marginal and \(D_F(\nu)=o(1)\). Choose a full array as in (RLM2). By (RLM3), \(q_l\) agrees in second mean with \(\mathbf1_{\{U>a_l(\zeta)\}}\), uniformly for a preselected index. Conditional uniformity of \(U\) makes the squared distance of this indicator from \(\mathbf1_{A_f}\) exactly \(\int|a_l-\mathbf1_{A_s}|\,dm\). By (IP8) and [R227 (RDP2)](2026-12-26-radial-and-dyadic-projection-levels.md),
\[
 \sup_{n\le l\le b}\int\Big(
   |a_l(\zeta)-\mathbf1_{A_s}(\zeta)|+
   |x((1-1/l)\zeta)-\mathbf1_{A_s}(\zeta)|\Big)\,dm(\zeta)=o(1).    \tag{IP9}
\]
Indeed the radial maximum differs from the last value by at most the maximal downward radial variation there, in the sense of the second supremum in (RDP2). In particular no such sequence can have radial first Wold norms. The \(L^1\) distance on each of these circles from any constant is at least \(1/2-o(1)\).

## 6. The median cell is forced even without individual Haar marginals

Consider any two positive measures \(\sigma_e,\sigma_l\) at these same \(F\), with total a probability whose first marginal tends weakly to Haar. Suppose each mass is \(1/2+o(1)\), the early measure has first degree at most \(D\), and \(D<L\) with
\[
       D_F(\nu_e)=o(1),\qquad D_F^{(L)}(\nu_l)=o(1),
       \qquad \nu_i=\sigma_i/\sigma_i(\mathbb T^2),\quad i=e,l .
\]
These conditions hold for the early and late halves of **any** fixed even grid satisfying (SFR2)–(SFR3) of R306 starting at a law with Haar first marginal. Indeed sum the fixed number of cells in the first \(k/2\) rows and in the remaining rows respectively, use \(D=D_{k/2},\ L=L_{k/2+1}\), and test the global approximation on analytic monomials in \(z\). Conjugation gives the other marginal moments, hence weak convergence.

For the sample with its early or late mark \(I\) we have
\[
                   \Pr(\mathbf1_{\{I=e\}}\ne\mathbf1_{A_s}(z))=o(1).
                                                                    \tag{IP10}
\]
If \(D<n\), take a mask at \(n\) for \(\nu_e\) with (IP6). Its mean under \(\nu_e\) is zero by the degree and the delay, so it tends to zero in second mean. Equation (IP7) gives \(\int\chi_f\,d\nu_e=o(1)\). The strips have vanishing mass for either normalized measure by domination by at most three times the total law. Hence \(\sigma_e\{z\in A_f\}=o(1)\). If \(D\ge n\), use (IP5) and \(L\ge n\) to get \(\int\chi_s\,d\nu_l=o(1)\), so \(\sigma_l\{z\in A_s\}=o(1)\). In either case the complementary mismatch also vanishes since both the early event and \(A_s\) have mass \(1/2+o(1)\). The argument works along either subsequence.

In particular couple such a marked sample to **any** original regular R180 test at these parents, with first angles \(z,\zeta\) tending to one another in probability. Since \(\zeta\) is Haar, the semicircle indicators then agree up to \(o(1)\) in probability. Conditional uniformity gives
\[
              \Pr(\mathbf1_{\{I=e\}}\ne\mathbf1_{\{U\le1/2\}})
                                      =1/2+o(1).
\]
The same conclusion holds after interchanging the two marks. Thus even a coupling preserving the first angle asymptotically cannot reproduce the original median order by these marks. Only the first marginal of the **sum** is required to approach Haar. The separate hypotheses are the marked masses, the early degree and the two pairing bounds.

The obstruction concerns reusing specified parents. It is consistent with the parent changes of R307 and the frequency labels of R306. The first open step for a fixed-parent argument is to exploit the angularly varying orders while keeping the shifted test analytic. A concrete test is to replace global median cuts by separate cuts on the two semicircles and bound the total lift cost after approximating the two arc cutoffs, including their negative first powers. The estimates above give no such construction, no strict endpoint gain and no proof of failure.
