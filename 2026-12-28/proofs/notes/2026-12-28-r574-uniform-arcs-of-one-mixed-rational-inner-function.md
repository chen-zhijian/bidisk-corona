# R574. Uniform arcs of one mixed rational inner function

28 December 2026. Approximation and endpoint. Working proof. At every finite second-norm budget, \(B_z(K)\) can be tested on uniform distributions over a single arc preimage. The mixed inner function depends on the test, and the arcs can have arbitrarily small length. A direct proof of the fixed-degree limit uses varying algebraic level curves. A second comparison uses R573.

## 1. A family preserving the slice moments

Let \(A=A(\mathbb D^2)\), \(F\) be an algebra row of length \(m\) with \(\delta\le|F|\le1\) on the closed bidisk and \(K<\infty\) fixed. Use \(b_K\) from R573. Let \(\rho>0\) be a mean-one trigonometric polynomial of bidegree at most \(d\) annihilating \(zA\) as a density. Write \(x=\bar z,\ y=w\) on the torus. By reality and the forbidden moments,
\[
                     \rho=\Re H(x,y),\qquad H(x,0)=1
\]
for an analytic polynomial \(H\) of the same degree bound. The real part is strictly positive throughout the closed bidisk by the product Poisson integral. For \(N>d\), set \(T=(xy)^N\), \(H^\#=T\overline H\) on the boundary, extended as a polynomial. Define
\[
       U(x,y)=\frac{H-1+H^\#+T}{H+1+H^\#-T}.                     \tag{RA1}
\]
The denominator has no zero on the closed bidisk since \(|(H^\#-T)/(H+1)|=|H-1|/|H+1|<1\) on the torus and the quotient is analytic. The numerator is its reflection in degrees \((N,N)\). Thus \(U\) is rational inner, \(U(x,0)=0\), and each \(y\)-slice for \(x\) unimodular is a degree \(N\) finite Blaschke product. For the degree use that on the \(y\)-circle the quotient equals \(T\) times the conjugate denominator divided by the denominator, whose winding is zero.

Use \(0<\alpha<\pi\), \(I_\alpha=\{e^{it}:|t|<\alpha\}\), and define
\[
           d\nu_{N,\alpha}=(\pi/\alpha)
                 \mathbf1_{\{U(\bar z,w)\in I_\alpha\}}dm_2.     \tag{RA2}
\]
Here \(m_2\) is product probability Haar. The laws lie in \(\mathcal P_z\) exactly, with first marginal Haar and total conditional arc length \(2\alpha\) for every \(z\). For the marginal, each \(y\)-slice sends Haar to Haar by its value at zero. For the moments, approximate the normalized indicator by its Fejér means in the \(U\) variable. Each positive power is supported in nonpositive \(z\) and strictly positive \(w\) indices, and each negative power in nonnegative \(z\) and strictly negative \(w\) indices. Neither has a coefficient in the forbidden quadrant. The means converge in \(L^1\) by the marginal assertion. Each conditional set consists of \(N\) arcs, by the positive angular derivative of a finite Blaschke product, the sum of the Poisson kernels of its zeros.

## 2. The level at 1

At fixed \(z\), use the phase \(t=U(\bar z,w)\) as conditioning variable. The conditional probability on its \(N\) roots \(w_i\) has weights \(1/|U_y(\bar z,w_i)|\) by change of variables. The weights sum to 1 for all \(t\) by continuity and the Haar marginal. Denote the joint law after integration over \(z\) by \(\mu_{N,t}\). At \(t=1\) the equation is \(w^N=z^N\). At each root the denominator in (RA1) equals \(2\rho\) and the difference of numerator and denominator is \(2(T-1)\). Therefore
\[
         d\mu_{N,1}=\rho\,d\mu_N,\qquad
   \mu_N=\tfrac1N\sum_{\xi^N=1} (z\mapsto(z,\xi z))_*m_1 .       \tag{RA3}
\]
Here \(m_1\) is Haar probability on one circle. The factor \(1/N\) in the weights is essential.

## 3. Continuity at this level, including moving columns

For each fixed \(N>d\),
\[
            \lim_{\alpha\downarrow0}b_K(F,\nu_{N,\alpha})
                                = b_K(F,\rho\,\mu_N).            \tag{RA4}
\]
To prove this let \(t\) range over a sufficiently small closed arc about 1. The equation in the original coordinates is
\[
 z^N\left[(1-t)(H+H^\#)+(1+t)(T-1)\right](1/z,w)=0.
\]
All coefficients are polynomials in \(z\) before monic normalization. At \(t=1\) the equation is \(2(w^N-z^N)=0\). Its leading coefficient in \(w\) therefore stays uniformly away from zero for \(|z|\le1\) if \(t\) is sufficiently close. Dividing gives a monic relation with disk algebra coefficients varying continuously in \(t\).

Write \(v(w)=(1,w,\ldots,w^{N-1})\). On \(\mu_{N,t}\), a column of coefficient functions \(a(z)\) represents \(v(w)a(z)\), with matrix weight
\[
              D_t(z)=\sum_i \frac{v(w_i)^*v(w_i)}
                                      {|U_y(\bar z,w_i)|}.
\]
These weights are continuous in \(z,t\) and uniformly bounded above and below by positive multiples of the identity on that small arc at this fixed \(N,H\). Indeed local continuous roots suffice for the symmetric sum, the weights are positive and the Vandermonde matrix is invertible at each point. Thus the analytic closures identify with one fixed \(H^2_z(\mathbb C^N)\) endowed with varying equivalent norms continuous in \(t\). The monic relation reduces every polynomial to this form; conversely polynomial coefficients are included. Multiplication by \(z\) is the shift and by \(w\) the companion matrix. Consequently in the fixed unweighted model each algebra multiplier is operator-norm continuous in \(t\), first by the monic formula for polynomials and then by uniform approximation and the norm comparisons. The target 1 is the first coordinate. The operator mapping a column to its product by \(F\) is denoted by \(R_t\).

In particular for every \(\epsilon>0\) there is a neighborhood of 1 on which, in the equivalent norms, the row adjoint norms and test vector norms of any **fixed polynomial** \(x(z,w)\) differ from their \(t=1\) values by less than \(\epsilon\). Indeed the norms are given by the positive invertible Toeplitz metric \(P_+^z D_t|_{H^2_z}\), varying in operator norm along with its inverse. Adjoint formulas and the continuous coefficient reduction give the assertion. There is no uniform neighborhood in \(N\) assumed.

Use a fixed polynomial \(x\) in the dual distance formula of R573 §4. For every algebra column \(J\), conditioning in (RA2) and Cauchy–Schwarz give
\[
 |\langle FJ,x\rangle_{\nu_{N,\alpha}}|
 \le \|J\|_{2,\nu_{N,\alpha}}
       \left(\fint_{I_\alpha}\|R_t^*x\|_{2,\mu_{N,t}}^2\,dm_1(t)\right)^{1/2},
\]
where the bar on the integral means division by the arc measure. The test vector norm and its pairing with 1 converge to their values at \(t=1\). Use test vectors with arbitrarily small slack in that law to obtain the lower limit in (RA4). This handles the possibility that the competing columns change with the arc, with budget allocated differently at different phases. The upper limit follows from a fixed polynomial near-solution with budget slack at 1 by continuity. At \(K=0\) the result is immediate.

## 4. Limits and an independent comparison

R573 (CW5) and (RA3) now give
\[
             \lim_{N\to\infty}\lim_{\alpha\downarrow0}
                    b_K(F,\nu_{N,\alpha})=b_K(F,\rho\,dm_2).    \tag{RA5}
\]
In fact the joint limit holds. On the boundary off \(T=1\), writing \(b=\Im H(\bar z,w)\) and \(T=e^{i\theta}\),
\[
             \frac{1+U}{1-U}=i\{b+\rho\cot(\theta/2)\}.
\]
Hence (RA2) has support \(|b+\rho\cot(\theta/2)|>\cot(\alpha/2)\) up to the null level. For \(R=\cot(\alpha/2)\to\infty\) take \(B=R+\|b\|_\infty+\max\rho+1\). The set \(|\sin(\theta/2)|<\rho/B\) is contained in this support for large \(R\), since \(|\rho\cot(\theta/2)|>\sqrt{B^2-\rho^2}\). The density (RA2) dominates that of (CW1) times \(2/(\alpha B)\to1\). The two laws thus converge to one another in total variation as \(\alpha\downarrow0\), uniformly for \(N>3d\). For the lower budget estimate use the **one-sided domination**: a column of norm \(K\) or less has norm at most \(K/\sqrt c\) in the chord law and its error in (RA2) is at least \(\sqrt c\) times the chord error, with \(c=\min(1,2/(\alpha B))\). The error function is 1-Lipschitz in budget by rescaling and \(\|F\|\le1\). Apply (CW5). For the reverse inequality fixed polynomial columns and weak convergence suffice. This proves the joint limit without needing the level-continuity argument.

Taking suprema and using R573 §4, the entire \(B_z(K)\) equals its supremum on (RA2) laws, even with any finite lower bound on \(N\) and arbitrarily small upper bound on \(\alpha>0\) prescribed after \(\rho,F,K\). This statement is at fixed budget, before the limit defining \(B_z\). The rational inner function is allowed to vary. Its phase 1 has a particularly simple level, but (RA3) retains variable weights along the rays. The next test is to use the metric of the companion matrix family, including the common marginal, in trying to control the wandering vector in R266.
