# Bounded inverse moments on products of modulated cusp laws

26 December 2026. Approximation and endpoint. Combine [Tilted variation](2026-12-26-tilted-variation.md) and [Lifted cusp transitions](2026-12-26-lifted-cusp-transitions.md) with the marginal identity of [060, (11)–(16)](../../output/pdf/bidisk-corona-2026-12-24/notes/060-transport-through-representing-measures.tex). Use \(m_2\) for Haar probability on the torus. The gap \(\delta\le|F|\le1\) is on the full closed bidisk, \(F\in\mathcal A^{1\times m}\).

## 1. A modulated factor

Take the base law \(\lambda\) of \((t^a,t^b)\) under \(D(t)\,dm_1(t)\) as in (LC1), \(g/a\le C_0\). In particular the uniform diagonal \(a=b=1,\ D=1\) is permitted. Let \(\Phi(z,w;u,v)\) be a nonnegative trigonometric polynomial on the four-torus with mean one in \(u,v\) at every \(z,w\). Use
\[
 W(z,w)=\int \Phi(z,w;z^n/\xi,w^l/\omega)\,d\lambda(\xi,\omega),
             \qquad J=1+\beta(W-1),\qquad 0\le\beta<1 .          \tag{MP1}
\]
Here \(n,l\) can be taken as large as required after \(\Phi,\beta\). All nonconstant frequencies of \(W\) have strictly mixed signs with both absolute indices at least \(n-d,l-d\) respectively, for \(d\) the maximum degree in the first pair of \(\Phi\) and \(n,l>d\). This follows by expanding the last pair and using the mixed support of the nonconstant coefficients of \(\lambda\). Thus \(J\) is a strictly positive origin density. No uniform lower or upper bound on \(J\) is assumed.

For an interior point \((x,y)\), let \(P=P_x P_y\) and \(0\le A<P\) as in (LC3). Then
\[
                 (P+A(W-1))m_2                                  \tag{MP2}
\]
represents \((x,y)\) and has property (LC2) there, with the same dependence on \(C_0,m,\delta\). Take \(n>8(d+\deg_z A),\ l>8(d+\deg_w A),\ l\ge(b/a)(d+\deg_w A)\) and the lower thresholds for the tails of (LC8) and Section 5 of that note. None depend on the data row.

Indeed write \(\mu_{u,v}\) for (LC1) with \(z^n=u t^a,\ w^l=v t^b\). The following is an identity of measures:
\[
          W m_2=\int \Phi(z,w;u,v)\,\mu_{u,v}\,dm_2(u,v).
\]
It follows by Haar change of variables at each \(t\), using the uniform independent roots. Apply the proof of (LC2) with \(A\Phi(\cdot,\cdot;u,v)\) in place of \(A\) on each such piece, then integrate the pieces before the cutoff. For clarity, the low rectangle in (LC4) holds for the whole law (MP2) by the mixed support just proved. For (LC5) the first norm bound uses positivity and the pointwise exterior identity on each piece. For (LC6) the first-pair degrees are increased by at most \(d\), absorbed in the displayed thresholds. The auxiliary disk solutions can be chosen measurably in the rotations. For fixed \(n,l\), take Borel roots, and view the disk data as continuous functions of the two resulting phases. On the compact phase torus use a finite cover with fixed disk solutions \(Y_i\) at centers. At nearby parameters use \(Y_i/(fY_i)\), where \(f\) is the new disk row and \(|fY_i|\ge1/2\) on the closed disk, taking the first valid patch. The integrated measure has a bounded density for each fixed set of parameters. The remainder \(P-A\) and (LC8) are unchanged. This proves (MP2) by (LC7)–(LC11). As before the thresholds may be uniform on compact sets when the polynomial approximations have common degree and a common positive minimum of \(P-A\).

## 2. Exact finite products with one bound

Choose a sequence of factors \(J_j\) as in (MP1), each with its own parameters but a common \(C_0\). Inductively choose \(n_j,l_j\) sufficiently large relative to the earlier choices and the new parameters. All restrictions on the new pair are lower bounds. For every prefix \(D_k=\prod_{j\le k}J_j\) one obtains a probability \(D_km_2\) representing the origin and satisfying
\[
  FZ=1,\qquad \|Z\|_\infty\le C_{m,\delta,C_0},\qquad
       \int hZ D_k\,dm_2=h(0,0)p(F(0,0))\quad (h\in\mathcal A).
                                                                    \tag{MP3}
\]
The constant is independent of the length, the modulations, the concentrations, and the powers. The same holds for weak limits of the products. The construction realizes each finite product by point processes with the one-step bound of (TV1).

Here are the choices and proof. Let \(\mathcal T_c\) multiply the Fourier coefficients at \((i,j)\) by \(c^{|i|+|j|}\). Put \(D_0=1\) and start at radius zero. At a step with previous radius \(\rho<1\) and angles \((u,v)\), write \(r\in(\rho,1]\) for the next radius and \((z,w)\) for the new angles. When \(\rho=0\) use \(u=v=1\). Write
\[
 P_s=P_{su}(z)P_{sv}(w),\qquad s=\rho/r.
\]
Choose a real polynomial \(A=A(z/u,w/v)\) close to \(P_\rho\) from below, with a strictly positive remainder. Here \(P_\rho\) in this notation means \(P_{\rho u}(z)P_{\rho v}(w)\). Choose an integer \(h\) at least the two degrees of the previous product \(D_*\), and use
\[
 Q=\sum_{|i|,|j|\le h}
             \rho^{|i|+|j|} r^{i-j}(z/u)^i(w/v)^j .
\]
At \(r=1\), \(Q\) is real and approximates \(P_\rho\) uniformly as \(h\to\infty\). The choices of \(A,h\) are made before the new powers \(n,l\). Take the powers large enough for (MP2) uniformly for \(r\) in a fixed short interval ending at 1, with \(A<P_s\) there, and so \(n-d,l-d>2h\). Write \(W-1=\Re G\) with \(G\) supported at negative first and positive second indices. Use the transition density
\[
               K=P_s+\beta\Re[Q\,G(rz,w/r)] .                   \tag{MP4}
\]
All terms added to \(P_s\) have strictly mixed signs. Thus the transition represents \((su,sv)\) on the angles. For a global test the new value \(h_1(rz,rw)\) has preceding mean \(h_1(\rho u,\rho v)\).

To check positivity and the uniform one-step estimate, arrange
\[
  \left|\beta\Re[Q\,G(rz,w/r)]-\beta A(W-1)\right|
                                   \le (1-\beta)P_s/2 .          \tag{MP5}
\]
At \(r=1\) this holds with \(1/4\) instead of \(1/2\) by choosing \(A,h\) above with the required accuracy, using \(\|W-1\|_\infty\le1+\|\Phi\|_\infty\) independent of the powers and \(\min P_\rho>0\). After fixing the powers it holds for all \(r\) sufficiently close to 1 by compactness and continuity, with \(A<P_s\) still true. Thus \(K\) is a mixture of (MP2) with coefficient \(\beta\) and a representing density \(K'\) satisfying \(P_s/2\le K'\le 3P_s/2\). For \(K'\) conjugate by the two disk automorphisms carrying zero to \(su,sv\) respectively. The law in these coordinates represents zero and its density is between \(1/2\) and \(3/2\). Use [062, Theorem 1](../../output/pdf/bidisk-corona-2026-12-24/notes/062-bounded-solutions-with-analytic-moments.tex) for one step and the pulled back row \(F(rz,rw)\), still gapped on the full parameter bidisk. The output can be centered at \(p(F(\rho u,\rho v))\) by the correction in Section 3 of (TV1)–(TV5). Both components now have uniform bounds and the same prescribed moments, so their mixture does also, by linearity of the dual inequality.

Inductively the new angular density is \(\mathcal T_{1/r}(D_* J)\). The first term of (MP4) gives \(\mathcal T_{1/r}D_*\) since the previous angular density is \(\mathcal T_{1/\rho}D_*\) for \(\rho>0\). The integral of \(Q\) against the previous angular law is exactly \(D_*(rz,w/r)\), by the degree restriction and cancellation of the factors \(\rho^{|i|+|j|}\). All frequencies of \(D_*G\) have negative first and positive second indices, so \(r^{i-j}=r^{-|i|-|j|}\) on this product. Taking the real part gives precisely the remaining marginal. For \(\rho=0\) both computations use \(D_*=Q=P_s=1\).

At each step retain a choice \(r<1\) sufficiently close to 1 to allow further steps. To terminate at any prefix simply use \(r=1\) at its last step, leaving every previous choice unchanged. Formula (TV2) and conditioning on the terminal point now prove (MP3). For a weak limit take a weak-star cluster point of the vector measures \(Z D_km_2\) for fixed \(F\). Its total variation on each Borel set is bounded by the same constant times the limiting law there, by testing continuous vector functions. The Radon–Nikodym derivative gives the required solution with moments, using continuity of \(F\) and the tests.

For the resulting law \(\nu\), every \(a\) in the \(L^1(\nu)\) closure of the algebra with \(\int a\,d\nu=0\) has \(a\nu\perp\mathcal A\), and \(Y=aZ\nu\) satisfies
\[
                FY=a\nu,\qquad Y\perp\mathcal A,\qquad
                \|Y\|_{\rm TV}\le C_{m,\delta,C_0}\|a\|_1 .      \tag{MP6}
\]
This follows first by (MP3) on the algebra and then by first-norm approximation, subtracting the means.

## 3. The separated law and arbitrary weighted tests

One can choose \(\nu\) satisfying (MP3) and (MP6), the separation in [(EL1)](2026-12-26-one-exceptional-law.md), and simultaneously **the second assertion** of [(UW1)](2026-12-26-universal-weighted-model.md) and its consequences (UW3) and the essential gap formula. The first assertion of (UW1), with the substitutions alone, is not used or asserted here.

For the separation stages take \((a,b,D)=(3,4,1-\Re t^5)\). Choose \(\Phi\) independent of its first pair, a product of Fejér kernels on the rotation torus, and add an arbitrarily small Haar part by \(1-\beta\). As the kernels concentrate and \(\beta\uparrow1\), the unpowered densities tend weakly to the indicated cusp law. Exactly as in [(FM6)](2026-12-26-fractional-means.md), for the fixed exponent \(q<1\) of each separation stage one thus obtains a fixed positive polynomial origin density \(\rho_0\) satisfying the strict fractional mean inequality in Section 2 of [Small analytic components](2026-12-26-small-analytic-components.md). Each factor \(\rho_0(z^k,w^k)\) is (MP1) with \(n=l=k\).

In that construction choose the amplitude, number of rows, number of iterations and approximations on independent variables before the powers. In particular \(L_j\) in (EL2) and all the estimates in (EL4) are available independently of the individual powers. Choose the outer \(M_j\) in (EL3) above the degree of the previous product and above \(L_j\). At each individual substitution increase \(m_{ih}\) to meet the additional lower bounds of Section 2 above with \(n=l=M_jm_{ih}\). The choices in (SC5)–(SC12) already permit successive lower bounds on these integers. Choose the intermediate radii after each factor. The previous products do not affect the required integral of \(B_j\) by the root average at \(M_j\), and the later products preserve it by the growing frequency gaps. This gives (EL1) with (MP3). In particular \(z\nu\) has the bounded annihilator division (MP6) even though all fixed-bound signed hulls assign zero variation to the set carrying it.

Between separation stages use the diagonal base \(a=b=1,\ D=1\). The trigonometric polynomial
\[
  P(z,w;t)=1+2\Re\sum_{k=1}^L r(z,w)^k t^k
\]
in (UW6) is strictly positive on the full three-torus. Take \(\beta<1\) so close to 1 that \(1-\beta<\min P\), and
\[
                \Phi(z,w;u,v)=1+(P(z,w;u/v)-1)/\beta.
\]
This is positive and normalized. With \(n=l=N\), (MP1) gives exactly \(J=P(z,w;z^N/w^N)\). The parameters \(\epsilon,r,L,\beta\) are all fixed before \(N\), which can meet the bounds in Section 2 as well as the approximation requirements of (UW6)–(UW7). The countable scheduling and tail estimate (UW4) are therefore unchanged for these insertions. This proves the simultaneous assertion. The common \(C_0=5/3\) suffices for every stage.

## 4. Quantifier left open

The measurable \(Z\) for a given \(F\) is shared by all the analytic multipliers of (MP6). The transfer of arbitrary probabilities uses **squared** moduli of high-frequency polynomials. It does not show that an arbitrary signed annihilator can be approximated at bounded cost by \(a\nu\) with \(a\) in the analytic first-norm closure. In fact, on this fixed \(\nu\) these tests alone cannot give all annihilators even by weak-star closed linear span. The frequencies with second index \(1\) in \(\nu\) stabilize after finitely many factors, uniformly in the first index, because each later change has both absolute indices bigger than one. Thus there is \(D_1<\infty\) so that \(\hat\nu(i,j)=0\) for \(i<-D_1,\ j\le1\), using also that \(\nu\) represents the origin. The same vanishing holds for \(a\nu\), by convolution and first-norm approximation. But \(\bar z^{D_1+1}w\,m_2\) for integer \(D_1\) is an annihilator violating it. The hypotheses here give neither \(\|M_F^{\nu *}x\|\gtrsim\|x\|\) for arbitrary \(x\), nor a solution \(Z\) in \(\mathcal H_\nu\). In particular this construction does not establish \(B_z=0\) or \(S_z<1\).

