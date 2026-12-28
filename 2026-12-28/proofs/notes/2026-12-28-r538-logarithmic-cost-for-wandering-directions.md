# R538. A logarithmic cost for wandering directions

28 December 2026. Endpoint. Working proof conditional on nearly real slice division. R002 and R039 give vanishing in each single fixed or moving wandering direction at \(S_z\le1\). We estimate a whole growing subspace at cost logarithmic in its dimension. More generally a bound on a physical density in the fibers suffices. We include the proof for pure invariant subspaces, in particular for the dual of the angular quotient without any regularization of the measure.

## 1. Setup and bound

Let \(\sigma\) be any torus probability and \(\mathcal H\) a closed subspace of \(L^2(\sigma)\) invariant under the bidisk algebra. Suppose multiplication by an algebra inner function \(p\) on this subspace is a pure shift. Denote its wandering space by \(W\). Identify \(\mathcal H\) with \(H^2(W)\) on a disk of variable \(t\) by \(t=p\), and \(x\in\mathcal H\) with \(X\). A tilde on a Hardy function denotes its physical realization. Under this identification all algebra multipliers have analytic operator symbols, since they commute with the shift. A bound on an operator multiplier gives the same bound on its symbol by testing the adjoint on reproducing kernels. Write \(F\) for the algebra row of fixed length with \(0<\delta\le |F|\le1\) throughout the closed bidisk, and \(h=M_F^*x\).

For given \(0<e<1\), suppose for every \(b\in\mathbb D\) we have
\[
        q_b=1-FG_b \in \beta_b(p) A,\qquad
        \|\Im q_b\|_\infty\le e,\qquad \|G_b\|_\infty\le K ,
        \qquad \beta_b(t)=(t-b)/(1-\bar b t).                  \tag{WD1}
\]
No joint measurability is required. In the bidisk problem \(p=z,w,zw\) admit this at \(s=S_z\le1\) with a uniform \(K=K_p(e,m,\delta)<\infty\). For coordinates use R438 §1 and automorphisms. For the product use A098 (16)–(17) and Proposition 1 as in R002 §1: on regular laws the two successive coordinate octave comparisons on shifted singular vectors give the product octave comparison. The normalized kernel sum on each sequence then vanishes uniformly by (17), so that \(\|M_{\beta_b(zw)}^*x\|\to1\) for unit singular vectors. The separation step gives a residual in that ideal of bound arbitrarily close to 1 at uniform cost. Apply the polynomial in R438 §1 with slack. Only the algebra conclusion is used for arbitrary \(\sigma,\mathcal H\). If inversion holds we can simply take \(q_b=0\).

Let \(E\subset W\) have finite positive dimension \(D\). With \(P_E\) acting on each coefficient,
\[
 \boxed{\quad
       \|P_E X\|_{H^2}\le C\big[e\log(2D)\|x\|+K\|h\|\big].
       \quad}                                                   \tag{WD2}
\]
The numerical constant does not depend on the row length, the law or the spaces. A more general version uses a contractive shift intertwiner \(J:H^2(E_0)\to\mathcal H\), \(Jt=pJ\), where \(E_0\) is any finite-dimensional Hilbert space. Allow real \(D\ge1\), and require a probability \(\rho\) on the physical torus such that for all \(b\),
\[
 \int P_b(p)\,d\rho=1,\qquad
 \int P_b(p) q_b^n\,d\rho=0\quad(n\ge1),\qquad
           P_b(t)=\frac{1-|b|^2}{|t-b|^2}.                   
\]
Here \(q_b^n\) means the power of the **same** coefficient chosen in (WD1). Suppose for every disk algebra column \(a\) in \(E_0\) of supremum Euclidean norm \(\le1\),
\[
                    |Ja|^2\,d\sigma\le D\,d\rho.                \tag{WD3}
\]
Then the right side of (WD2) bounds \(\|J^* x\|\). For the special case take the inclusion on \(E\) and \(\rho=D^{-1}\sum_{i=1}^D|\widetilde v_i|^2\sigma\) for an orthonormal basis \(v_i\) of \(E\). Inequality (WD3) is pointwise Cauchy–Schwarz. For the moments, testing the physical fiber pairing against every power \(p^k,\ k\in\mathbb Z\), shows it coincides with the Hardy fiber pairing times Haar. This follows by shifting one of the two entries in the inner product, using purity. Apply to \(q_b^n\widetilde v_i,\widetilde v_i\). The symbol of \(q_b\) vanishes at \(b\), giving the assertions by analytic Poisson evaluation.

## 2. The exponential tail and oscillation

For fixed \(b\) write \(q=q_b\). From the moments,
\[
     \int P_b(p) \exp(|q|/e)\,d\rho \le 2\exp(1)/\cos(1).       \tag{WD4}
\]
Indeed both exponentials \(\exp(\pm q/e)\) have mean one in this metric by their absolutely convergent series. Their real parts dominate \(\cos(1)\exp(\pm\Re q/e)\). This is the only source of the logarithm. Write \(V(t)\) for the contractive analytic symbol of \(J\), and \(R(t)\) for that of \(M_q\). Write \(\mathbb E_b\) for disk Poisson averaging. The conditional squared norm of \(Ja\) on the \(p\)-circle is \(\|V(t)a(t)\|^2\le1\). By the same pairing assertion, \(\|R(t)V(t)a(t)\|^2\) is the conditional second moment of \(q\) with the measure \(|Ja|^2\sigma\) pushed to the circle, using Haar as reference. Its square is bounded by the corresponding fourth moment by Cauchy–Schwarz. Equivalently use densities of the three pushed measures with weights \(1,|q|^2,|q|^4\) relative to \(|Ja|^2\sigma\) before pushing. Consequently
\[
    (\mathbb E_b\|R V a\|^4)^{1/4}
    \le\left(\int P_b(p)|q|^4 |Ja|^2\,d\sigma\right)^{1/4}
    \le C e\log(2D).                                            \tag{WD5}
\]
For the last estimate the mass where \(|q|/e>u\) in the tilted \(|Ja|^2\) measure is bounded by \(\min(1,CD\exp(-u))\). Integrate against \(4u^3\,du\) starting the exponential tail at \(\log(CD)\). A constant column is included.

Use the same letter \(h\) for its Wold function. Let \(A_F,A_G\) be the symbols of the row and \(G_b\). The boundary row \(L=X^* A_F-h^*\) is analytic with zero constant term by the definition of the adjoint. Put \(f=J^*x\); \(X^* V-f^*\) is likewise analytic with zero constant. Testing against the analytic function \(a-a(b)\) kills this latter analytic part in the Poisson mean. Since \(I=R+A_F A_G\),
\[
\begin{split}
  \mathbb E_b[(f-f(b))^* a]
    &=\mathbb E_b[X^* V(a-a(b))]\\
    &=\mathbb E_b[(X^* R+h^* A_G) V(a-a(b))].
\end{split}
\]
Indeed \(L A_G V(a-a(b))\) has value zero at \(b\). By (WD5) and Hölder,
\[
 \left|\mathbb E_b[(f-f(b))^*a]\right|\le d(b),\qquad
 d(b)=C e\log(2D)\,(\mathbb E_b\|X\|^{4/3})^{3/4}
                            +2K\,\mathbb E_b\|h\|.             \tag{WD6}
\]
At zero, testing against constants in the decomposition before subtraction gives \(\|f(0)\|\le d(0)\) by \(L(0)=0\). The nontangential maximal function \(d^*\) of fixed large aperture satisfies
\[
               \|d^*\|_2\le C(e\log(2D)\|x\|+K\|h\|)
\]
by the scalar maximal inequalities at \(3/2,2\). This argument keeps the uniform coefficient \(K\) off the logarithm.

## 3. Recovering the second norm without a dimension loss

Here is a short Hilbert-valued version of the scalar comparison in R039. By composing with the disk automorphism interchanging \(b,0\), (WD6) bounds the functional on the disk algebra of columns represented by \(g=(f-f(b))\circ\phi_b\), at zero in the new variable. Extend by Hahn–Banach and represent by a vector measure of total variation at most \(d(b)\). Testing monomials gives \(g\) as its Cauchy transform, taking conjugates in the representation if needed. It follows that
\[
            \mathbb E_b\|f-f(b)\|^{1/2}\le C d(b)^{1/2}.         \tag{WD7}
\]
For a scalar positive measure its Cauchy transform has positive real part and value equal to its mass at zero. The real part of the square root majorizes \(2^{-1/2}\) times the square root of the modulus. Use the mean value identity and split complex measures into four positive ones. For vector measures take scalar pairings with independent standard complex Gaussian coordinates in an orthonormal basis. Expected total variation of this scalar measure is at most a numerical constant times the original variation by integration of the unit density. Expected square root of the modulus of each pairing is a fixed positive multiple of the square root of the vector norm. Apply the scalar inequality and Jensen on each radius, then Fatou, proving (WD7).

Put \(u=\|f-f(0)\|^{1/2}\) on the circle. For a dyadic arc \(I\), take \(b_I\) on its central radius with depth its normalized length. By (WD7), comparison with the constant \(\|f(b_I)-f(0)\|^{1/2}\) shows that
\[
       \fint_I |u-u_I|\le C\inf_I(d^*)^{1/2}
\]
where \(u_I\) denotes the average. At the root \(u_{\mathbb T}\le C d(0)^{1/2}\). For completeness, stop from each selected arc \(I\) at the first strict descendants where the average of \(|u-u_I|\) is greater than four times its average on \(I\). If that average is zero no further stop is needed. Children so selected have total length at most \(|I|/4\), and their mean differences from \(u_I\) are at most eight times that average by the dyadic parent. Differentiation and telescoping bound \(|u|\) almost everywhere by the root average plus
\[
                C\sum_{I\ {\rm selected}}\mathbf1_I
                                     \inf_I(d^*)^{1/2}.
\]
The sum has fourth norm bounded by \(C\|(d^*)^{1/2}\|_4\). Pair with a nonnegative test, replace its average on each selected interval by the infimum there of its dyadic maximal function as an upper bound, and integrate on the disjoint sets left after deleting the stop children, enlarging the bound by \(4/3\). Use Hölder and maximal boundedness at \(4/3\). Squaring the fourth norm estimate gives \(\|f-f(0)\|_2\le C\|d^*\|_2\). Together with the constant this proves (WD2) and its stated extension.

## 4. The parallel directions in R537

In the angular setting let \(\mathcal H=\overline{L^2(\sigma)\ominus X_\beta}\), with the bar here denoting **complex conjugation**. This space is invariant under the algebra. The shift \(p=zw\) is pure there because the union of \(\bar p^k X_\beta\) is dense in \(L^2(\sigma)\) by Laurent polynomials. For \(x=\bar y\), \(y\in Y\) as in R537, \(F=N^{\mathsf T}\), we have \(\|M_F^*x\|=\|P_Y Ny\|\). Conjugating turns each component into the projection of \(N_j y\) off \(X_\beta\); there are no negative total degrees.

The wandering space is the conjugate of \(\bar p X_\beta\ominus X_\beta\). For a fixed integer \(j_0=n+2d\ge2\), multiplying the angular increments at \(n+2d=j_0\) by \(p^{d-1}\) identifies all of them with the same space
\(\zeta^{j_0-2} E_{j_0-2,1}\)
inside \(\bar p X_\beta\ominus X_\beta\), of dimension at most two. Indeed the angular intervals translate by \(d-1\), as in R537 §1. These spaces for different \(j_0\) are orthogonal by total degree. Thus for every set \(J_0\) of \(k\ge1\) integers, with \(\mu\) the energy distribution of a unit \(y\) as in R537,
\[
   \boxed{\quad \mu\{n+2d\in J_0\}^{1/2}
      \le C\big[e\log(4k)+K_{zw}(e,m,\delta)\|P_Y Ny\|\big].
         \quad}                                                 \tag{WD8}
\]
This uses (WD1), in particular it holds at \(s=1\). It uses no inversion of moment matrices, dual law, doubling or support-size hypothesis. For fixed \(k\) the mass vanishes on every near-null sequence by taking the sequence limit first. More generally a fixed fraction of the mass requires at least \(\tfrac14\exp(c/e)\) labels when \(K_{zw}(e)\|P_Y Ny\|\) is sufficiently small relative to that fraction. The constants can depend on the fraction.

## 5. Scope

Formula (WD8) rules out the single long chain with constant \(n+2d\) considered after R537. A long chain can still change this index arbitrarily often. The same argument works in (WD3) for arbitrary input dimension with a common physical envelope, so it is useful to look for an envelope adapted to many directions at once. Bounding it by the unweighted number of directions alone cannot exclude a diffuse sequence. We have no uniform control of \(K_{zw}(e)\) as \(e\downarrow0\), and (WD1) with arbitrarily small \(e\) is not established at \(s>1\).
