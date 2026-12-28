# R484. Imaginary powers and bounded quotients

28 December 2026. Endpoint. Working proof with two separate hypotheses. A bounded quotient of two positive-real-part functions may have a denominator which becomes arbitrarily small. A strip argument treats such scalar quotients both for normal actions and for the connected-set test. In the connected-set version this gives a uniform division consequence without an endpoint hypothesis. We distinguish the two conclusions carefully.

## 1. Statement

Consider either of the following settings.

* **Operators.** Use sequences in the bidisk algebra, a fixed parent sequence with fixed length and gap, and all regular-law singular tests of [R339](2026-12-27-r339-universal-analytic-lifts-of-normal-adjoints.md). The ordinary conclusion for a bounded scalar family is normality of the restricted actions \(\pi\) of all moving selections. The substitution conclusion for a disk parameter is ordinary normality for all moving disk algebra Schur postcompositions. Use [R337 (NS1)](2026-12-27-r337-normality-for-all-disk-substitutions.md).
* **Characters.** Use [R287 §5](2026-12-27-r287-connected-lifts-detected-by-a-summable-family.md) on any countable disjoint union of open bidisks \(X\), any assignments from the family and every nonempty compact connected set \(C\subset U_X\), the complement of the closure of evaluations in \(M(H^\infty(X))\). The ordinary conclusion is rigidity, i.e. constant character value on \(C\). The substitution conclusion is rigidity after every disk Schur postcomposition varying by copy. Use [R292 §1](2026-12-27-r292-moving-powers-disk-substitutions-and-finite-feedback.md).

For functions in the right half-plane the substitution conclusion refers to \(p(v)=(1-v)/(1+v)\). In the operator setting all unbounded-size symbols below are individually in the algebra. In the character setting holomorphic unbounded-size symbols need not be bounded even on an individual copy. We only evaluate bounded functions by characters.

Let \(d\) be any family of holomorphic functions in the respective setting with \(|\Im d|\le L<\infty\). Suppose
\[
    e^{itd}\ \text{has the ordinary conclusion for all bounded
                   moving real }t .                             \tag{IQ1}
\]
For every fixed \(\lambda>0\) with \(\lambda L<\pi/2\),
\[
       \boxed{\quad e^{\lambda d}\text{ has the substitution
                        conclusion in the right half-plane}.\quad} \tag{IQ2}
\]
In particular, if \(\Re d\le C\) uniformly then \(e^d\) has the ordinary conclusion. For the latter take \(\lambda=1/N\) for a large fixed integer \(N\). The bounded \(q=e^{d/N}\) is recovered from \(p(q)\) by a rational formula whose denominator has bounded analytic inverse \((1+q)/2\), and then one takes its \(N\)-th power. In the character setting (IQ1) with just one fixed nonzero \(t\) suffices for (IQ2).

For example, for a fixed number of strictly accretive functions \(V_l\) with the substitution conclusion in the chosen setting, form
\[
       d=c+\sum_{l=1}^k a_l\log V_l,\qquad a_l\in\mathbb R,\quad
       \sum_l |a_l|+|\Im c|\le L_0 .                            \tag{IQ3}
\]
All coefficients are numerical, varying by index, with unrestricted \(\Re c\). Use principal logarithms. Then (IQ1) holds and \(|\Im d|\le (1+\pi/2)L_0\). Indeed \(V_l^{it a_l}\) is a uniformly bounded disk function of its Cayley parameter. For the operator version first approximate by radial disk functions separately for each finite index, possible by strict positivity on the compact bidisk. Their common supremum bound stays unchanged, up to arbitrary slack. Products preserve the ordinary conclusion, using normal intertwining for commuting normal actions in the operator case. This verifies the criterion for every bounded quotient \(V_1/V_2\), with no requirement \(|V_1|\le C\Re V_2\). It also gives the substitution conclusion for the quotient itself if the argument of the quotient as given by \(\Im d\) lies in a fixed strict sector about the positive axis.

## 2. Operator proof

Write \(w=\lambda d+\gamma\) with \(\gamma\) an arbitrary moving real constant. Take
\[
     Z(w)=\frac{1-e^w}{1+e^w},\qquad
     A(w)=\frac{e^w}{(1+e^w)^2},\qquad Z^2=1-4A .
\]
On \(|\Im w|\le\theta=\lambda L<\pi/2\), \(Z\) is contractive. Both \(A,ZA\) decay exponentially in \(|\Re w|\) on every closed smaller strip of \(|\Im w|<\pi\). Their restrictions to the real line have Fourier representations with coefficients bounded by \(C_\beta e^{-\beta |s|}\) for \(\theta<\beta<\pi\). Indeed shift the transform of each function to the line at height \(-\beta\) for positive frequency and \(+\beta\) for negative frequency, using the decaying vertical sides in finite rectangles. Fourier inversion and analytic continuation give the representations by \(e^{isw}\) on our strip.

These two functions of \(w\) have the ordinary conclusion. Here is a detail concerning moving frequencies. Truncate the Fourier integrals to a fixed compact frequency interval at cost \(O_\beta(e^{-(\beta-\theta)R})\) for cutoff \(R\). At each index choose a Riemann sum of sufficient accuracy there, with the sum of the absolute coefficients uniformly bounded for the fixed cutoff. The mesh may vary without bound in fineness, since each \(w\) is individually bounded. Every selected \(e^{isw}\) has normal action by (IQ1), with a common scalar bound. The action of the sum commutes with the adjoint of every common scalar action. Indeed on the whole indexed list (UAL6) gives normality of the diagonal action by approximation of its adjoint with commuting analytic diagonals. It commutes with any common scalar action and hence with its adjoint. Sandwich by the numerical row and column obtained by splitting the coefficients by absolute square roots, including their phases on one side. Their norm product is bounded. Passing to the limit gives this commutation for both \(A\) and \(ZA\), hence normality. This does not exchange a test limit with a nonuniform Riemann sum.

Put \(T=\pi(Z(w)),\ D=\pi(A(w))\). The kernel of \(D\) and its orthogonal complement reduce \(T\), since \(D\) is normal and commutes with \(T\). On the kernel \(T^2=I\), so the contraction is unitary there. On the spectral portions \(|D|\ge\epsilon>0\) the operator \(T\) is the product of the commuting normal \(TD\) and the inverse of \(D\). They reduce to these portions by normal intertwining. The union is dense in the kernel complement. This proves normality for every real shift \(\gamma\).

To obtain all normalizations put \(q=e^{\lambda d}\) and consider \(\alpha/(\alpha+q-i b)\) for arbitrary moving \(\alpha>0,\ b\) real. If \(|b|/\alpha\) is bounded, use \(G=(1+q/\alpha)^{-1}\), with normal action just proved, and the expression \(G/(1-i(b/\alpha)G)\). The reciprocal of this new denominator is bounded by \(1+|b|/\alpha\). If the ratio tends to infinity the original normalized function tends uniformly to zero by the strict sector bound on \(q\), splitting at \(|q|=|b|/2\). These cases exhaust each ultrafilter. The normalizations give the disk automorphisms up to affine transformations and numerical phases as in R480 §5. This proves (IQ2) by R337.

## 3. Character proof

Fix any assignment and continuum \(C\). For real moving \(\gamma\), the range of \(Z(w)\) lies in the Cayley image of a fixed strict sector. Thus the only possible boundary character values are \(1,-1\). In fact if a different unimodular number \(\xi\) occurred, the scalar peak polynomial \((1+\bar\xi z)/2\) would have character value one and norm strictly less than one on this image.

For one fixed \(t\ne0\) the bounded disk function
\[
                 f(z)=\exp\!\left(\frac{it}{\lambda}
                                  \log\frac{1-z}{1+z}\right)
\]
satisfies \(f(Z(w))=\exp(it\gamma/\lambda)e^{itd}\) by the chosen argument bound. Its character value is constant on \(C\), since constant lists are rigid. At any character with \(\chi(Z(w))=\zeta\) in the open disk, the bounded disk difference quotient \((f(z)-f(\zeta))/(z-\zeta)\) gives \(\chi(f(Z(w)))=f(\zeta)\) by multiplication. A level set of a nonconstant holomorphic disk function is countable. Including the two possible endpoints leaves a countable connected image of \(C\), hence a singleton. We have rigidity of \(Z(w)\) for every shift.

For the zero propagation criterion of R292 §1 take the same \(\alpha,b\) as in §2. On the copies with \(|b|/\alpha\le B\), rigidity of the normalized function follows by the bounded rational formula. On the remaining copies choose \(B\) large enough that \(|\alpha/(\alpha+q-i b)|\le1/4\) by the strict sector bound. Then twice this function minus one cannot have a zero character value on these copies. The continuum selects one side of this finite split by the idempotent of the index subset. These are exactly the two cases needed for propagation of a zero of any normalized disk automorphism. Apply R292 to obtain (IQ2).

## 4. Division and boundaries of the argument

In the character version take any fixed row length and fixed positive gap on the whole bidisk, with norm at most one. Allow one arbitrary scalar and require each other scalar to be a bounded expression \(e^d\) as above, allowing numerical scalings, finite sums or products of such bounded expressions with fixed complexity and uniform factor bounds. The hypotheses on the inputs are those of the character version. For (IQ3) one can start for instance with positive-real-part functions whose Cayley parameters are the finite words or fixed-state feedback parameters of [R294](2026-12-27-r294-using-disk-substitutions-as-inputs-to-further-observations.md), and also use the finite positive sums of R292 §2. Each specified entry is rigid. By R287 §5 this gives uniform bounded holomorphic division. For bidisk algebra data with the gap on the whole closed bidisk, dilate the bounded inverse of the original row and correct the pairing by uniform continuity. This produces a uniform algebra bound. The divergence of the individual logarithms or of the reciprocals of the denominators across the family does not enter the conclusion.

For a check on the meaning of the bounded quotient, take \(V_2=\epsilon+(1-z)\) and \(V_1=\epsilon+2(1-z)\), \(0<\epsilon<1\). Their ratio has norm at most two since it equals \(2-\epsilon/V_2\) and \(\epsilon/V_2\) lies in the disk of diameter \([0,1]\). Meanwhile \(\|1/V_2\|_\infty=1/\epsilon\) and \(\sup |V_1|/\Re V_2\) diverges, as seen at \(z=e^{i\sqrt\epsilon}\). This example alone also has a single disk variable.

In the operator version, if a column in (BN1) of [R483](2026-12-28-r483-normalization-by-an-accretive-scalar-on-each-block.md) has instead \(\sum_j |u_j|\le C|v|\), it is enough to have another strictly accretive \(W\) with the normality hypothesis and
\[
          \sum_j |u_j|\le C'\Re W,\qquad |W|\le C' |v| .
\]
Use (BN2) with \(W\), followed by the ordinary normal scalar \(\sqrt{W/v}\) from (IQ3). Products preserve the two-orientation lift by (UAL2) and (UAL8). One can take \(W=\sum_j u_j\) whenever \(\Re W\ge c\sum |u_j|\), by (CNS1), allowing an arbitrary argument of \(v\) in its half-plane. This still leaves the case of strong cancellation.

The character argument does not infer rigidity from ordinary operator normality. The Fourier argument for the operators needs (IQ1) for bounded moving frequencies, and its scalar conclusion alone provides no dimension-free operator result by summing individual errors. In (IQ3) a growing number of terms would require control of a growing product of imaginary powers. There is no conclusion here for that product or for unrestricted parents.
