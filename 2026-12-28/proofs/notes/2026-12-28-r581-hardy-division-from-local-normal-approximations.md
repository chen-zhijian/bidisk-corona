# R581. Hardy division from local normal approximations

28 December 2026. Endpoint. Working proof. We give a sufficient estimate for all lengths in the disk matrix formulation. It uses the derivative of the row itself. The unbounded moving test in R578 is not required.

## 1. Statement

Let \(E\) be a finite-dimensional complex Hilbert space, \(A=(A_1,\ldots,A_m)\) a row of matrix functions holomorphic on a neighborhood of the closed disk with \(\|A_j\|\le1\) on the disk, commuting pointwise. Suppose that at every point of the closed disk there are \(B_j\) of norm \(\le K\) with \(\sum A_j B_j=I\) and every \(B_j\) commuting with every \(A_i\). No regularity of this selection is assumed.

Put \(u=1-|t|\). Assume that at each interior \(t\) there are \(2m\) matrices \(N_j,D_j\) in one commutative self-adjoint matrix algebra (allowed to depend on the point) such that
\[
 \max_j(\|A_j(t)-N_j\|+\|u A_j'(t)-D_j\|)\le\epsilon(u),\qquad
    0\le\epsilon\le C_0,\qquad J^2=\int_0^1\epsilon(u)^2\,\frac{du}{u}<\infty .
                                                                  \tag{LN1}
\]
Then for every \(x\in H^2(E)\) there is \(y\in H^2(E)^m\) with
\[
              A y=x,\qquad \|y\|\le C(1+J^2)\|x\|.             \tag{LN2}
\]
Here \(C\) depends only on \(m,K,C_0\), independent of matrix size. It suffices in (LN1) to have at each \(t\) an analytic row on \(|s-t|<u/2\) taking all its entries in one such algebra and approximating \(A(s)\) to \(\epsilon(u)\) throughout this disk, up to an absolute change in constants. This follows at once by Cauchy's formula.

## 2. Energy for words of operators

On \(\mathcal E=\bigoplus_{k=0}^m E\otimes\bigwedge^k\mathbb C^m\) let \(d=\sum A_j\otimes\iota_j\) be the Koszul differential, \(\iota_j\) contraction by the \(j\)-th basis covector. We have \(d^2=0\) and at every point \(dL+Ld=I\) with \(L=\sum B_j\otimes(e_j\wedge\,\cdot\,)\). Thus
\[
 S=dd^*+d^*d\ge c(m,K)I,\qquad T=d^* S^{-1},\qquad dT+Td=I .
\]
Indeed pair the first homotopy with a unit vector to bound 1 by \(mK(\|dv\|+\|d^*v\|)\); \(d\) commutes with \(S\). These formulas give a smooth \(T\) without differentiating \(L\).

Call an undifferentiated word any product of a bounded fixed number of \(d,d^*,S^{-1}\) and constant operators on the exterior factor of norm at most one, including identities and degree projections. Constants below may depend on this fixed number. With normalized area, \(\ell=\log(1/|t|^2)\), for such a word \(V\) and an analytic or anti-analytic vector \(f\) of finite boundary second norm,
\[
 \int\ell\big(\|d' V f\|^2+\|(d')^* V f\|^2\big)\,dA
               \le C (1+J^2)\|f\|_{L^2(\mathbb T)}^2 .         \tag{LN3}
\]
For a single component put \(Z=A_j'\otimes I\). Both \(Z,Z^*\) commute past \(V\) at cost at most \(C\epsilon(u)/u\) in operator norm. In fact \(u A_j'\) and \(A_i,A_i^*\) are within \(\epsilon\) of commuting operators of bounded norm, by Cauchy's estimate and (LN1). For \(S^{-1}\) use \([Z,S^{-1}]=-S^{-1}[Z,S]S^{-1}\). Similarly
\[
                   |\|Zf\|-\|Z^*f\||\le 2\epsilon(u)\|f\|/u
\]
by normality of \(D_j\). For analytic \(f\), \(\int\ell\|Z f\|^2\le4\|f\|^2\) follows by differentiating \((A_j\otimes I) f\) and using \(\int\ell\|f'\|^2=\|f\|^2-\|f(0)\|^2\). For anti-analytic \(f\) the same assertion with \(Z^*\) follows by conjugation, using the analytic transpose. The extra error has integrated square at most \(C(C_0^2+J^2)\|f\|^2\), by the radial means and \(\ell\le C u\) for \(|t|\ge1/2\). This proves (LN3) after finite summation.

## 3. One moment equation

It suffices to treat polynomial \(x\) in degree zero. Put
\[
            v=T x,\qquad g=T(\bar\partial T)x .
\]
Thus \(d v=x,\ d\bar\partial v=0,\ d g=\bar\partial v\). The second equation uses holomorphy of \(d\), and the last uses the homotopy. For every analytic polynomial row \(h\) acting on degree two we have
\[
            \left|\int_{\mathbb D} h g\,dA\right|
                  \le C (1+J^2)\|x\|_2\|h\|_2 .                \tag{LN4}
\]
Indeed integrate as \(\int \ell\,\partial(t h g)\,dA\), since \(\partial\ell=-1/t\), the outer boundary term vanishes and the small circular boundary term tends to zero. The terms with \(h\) or \(h'\) multiplying \(g\) are bounded by Cauchy–Schwarz and (LN3), since \(\bar\partial T\) is a sum of words with one \((d')^*\), and \(\int\ell(\|h\|^2+\|h'\|^2)\le2\|h\|_2^2\).

When the derivative hits \(x\), use \(\int\ell\|x'\|^2\le\|x\|_2^2\) and move the single differentiated letter, with its preceding word, to \(h^*\), which is anti-analytic. All other terms are of the form
\[
             h V_0 Z_1 V_1 Z_2 V_2 x,
       \qquad \{Z_1,Z_2\}=\{d',(d')^*\}
\]
with order allowed to vary. This follows by the inverse derivative formula for \(S^{-1}\); no second derivative of a holomorphic entry occurs since \(\partial(d')^*=0\). Pair \(Z_1^* V_0^* h^*\) with the other side and apply (LN3) there and to \(Z_2 V_2 x\), using boundedness of \(V_1\). This proves (LN4).

By Hilbert duality choose a degree-two boundary vector \(b\) with \(\|b\|_2\le C(1+J^2)\|x\|_2\) and
\[
            \int_{\mathbb T} t h b\,dm
                          =\int_{\mathbb D} h g\,dA
\]
for every such \(h\). This is the bounded functional on \(t H^2\) with row values, using the bilinear pairing. For any polynomial row \(a\) on degree one, the identity also applies to \(h=a d\) by uniform approximation and smoothness of \(g\). Hence
\[
       \int_{\mathbb T} t a(v-d b)\,dm
        =\int_{\mathbb D} a(\bar\partial v-d g)\,dA=0
\]
by Stokes with the indicated normalizations. Thus \(y=v-d b\) on the boundary is analytic, \(d y=x\), and it has (LN2). When \(m=1\) degree two is zero and the same formulas apply. General \(x\) follows by polynomial approximation and weak compactness.

## 4. Use and gap

For \(A=F(t,W(t))\) with \(F\) an algebra parent and \(W\) a matrix inner polynomial, pointwise commuting inverses come from the scalar disk corona solutions for each frozen first variable evaluated at the contraction \(W(t)\). One may apply the proof to polynomial parents with a fixed smaller gap, and pass to the limit if the constants in (LN1) are uniform under approximation. The hypotheses on the derivative or on a whole small disk are important. Normality just on the boundary has no quantitative rate uniform over the matrices. The next check is whether frequency concentration of all powers of \(W\) yields (LN1) without dependence on the degree of \(F\).
