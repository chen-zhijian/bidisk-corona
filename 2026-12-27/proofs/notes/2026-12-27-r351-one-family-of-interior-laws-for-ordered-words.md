# R351. One family of interior laws for ordered words of every length

27 December 2026, endpoint. Unconditional working proof. We extend [R347 (ICT4)](2026-12-27-r347-a-mixed-test-on-interior-circles.md) from tensor columns to successive disk matrix actions of arbitrary sizes. The input vector to each successive action may depend on the other coordinate. We also allow the spectrum of each output row to lie in its own strip about an affine line, of arbitrarily prescribed finite width. The main device is to arrange that every angular law has a large gap in the nonconstant frequencies of **each** variable, including when the other variable is tested without any frequency bound. A separate dispersion on lines through zero gives the version with strips.

## 1. Result

Let \(A=A(\mathbb D^2)\), \(x=(z,w)\), with Euclidean norms, operator norms and normalized Haar measures. Fix \(m\ge1,\ 0<\delta<1\). Use \(F\in A^{1\times m}\) with \(\delta\le|F|\le1\) on the **closed** bidisk, and put \(C_F=\inf_{FG=1}\|G\|_\infty\) over \(G\in A^m\). These individual costs are finite by the character space of \(A\).

For \(d\ge1\) and \(0\le W<\infty\) let
\[
    B(x)=A_d(x)\cdots A_1(x)v,\qquad
    \mathcal T_{d,W}(F,\nu)=
       \sup_{B,H}\left|\int F(x)H(x)\overline{B(x)}\,d\nu(x)\right|.
                                                                   \tag{OWC1}
\]
The \(A_j:L_{j-1}\to L_j\) are bidisk algebra matrix contractions. For each output row require the union of the Taylor supports of all its entries to lie within distance \(W\) in the maximum norm of some real affine line in \(\mathbb R^2\). The line can vary with the layer and the row. Even \(W=0\) allows arbitrary homogeneous polynomial rows of different total degrees, and disk algebra rows evaluated on monomials \(z^a w^b\) with arbitrary nonnegative integer exponents. The bound is on the full matrix at every point. The numerical \(v\in L_0\) has norm at most one and \(H:L_d\to\mathbb C^m\) is a bidisk algebra matrix contraction. All auxiliary dimensions are finite with no bound. This includes (ICT8) of R347 and the coordinate words in [R346 (OMX1)](2026-12-27-r346-mixed-estimates-for-conjugates-of-ordered-matrix-words.md), without any singular-space hypotheses. Here the letters act on physical points.

For **every** initial parent \(F_*\), \(k\ge1\), \(0\le W<\infty\), \(\epsilon>0\), and \(0<\alpha<1\), put \(\lambda=1/C_{F_*}\). There is a common composed parent \(F\) with \(C_F\le C_{F_*}\) and a probability
\[
 \begin{aligned}
   \nu&=\frac1k\sum_{i=1}^k
       \operatorname{law}_{\rho_i\,dm_2}(r_i\zeta,r_i\omega),\qquad
   \rho_i(\zeta,\omega)=\rho_0(\zeta^{J_i},\omega^{J_i}),\\
   J_i&=R^i,\qquad r_i=r^{1/J_i},\qquad
   1-\alpha<r_1<\cdots<r_k<1 ,
 \end{aligned}                                                       \tag{OWC2}
\]
where \(0<r<1\), \(R\ge2\) is an integer and \(\rho_0>0\) is a single trigonometric polynomial probability density with both marginals Haar. The estimate is simultaneous for **all** integers \(d\ge1\),
\[
           \boxed{\quad
           \mathcal T_{d,W}(F,\nu)\le\lambda+\frac{2d-1}{\sqrt k}
                                              +\epsilon .\quad}   \tag{OWC3}
\]
For \(k=1\) the radius condition just uses \(1-\alpha<r_1<1\). The template, \(r\) and \(F\) can depend on the given data. In fact the template and \(r\) can be chosen before taking any sufficiently large \(R\), with \(F\) allowed to change with \(R\). The template and \(r\) are independent of \(W\), which enters only in the lower bound on \(R\).

Thus for every fixed \(d,W\), the infimum over parents and laws of (OWC2) of \(\mathcal T_{d,W}\) equals \(\inf_F 1/C_F\). The lower bound uses the constant word 1 and normalized near-minimizing inverses. The upper bound takes \(k\) arbitrarily large. The same equality holds if the letters are restricted to any prescribed list of \(d\) single coordinates. In case of failure one sequence can make the correlations tend to zero simultaneously for every length \(d=o(\sqrt k)\) and every choice of the letters and analytic coefficient under these assumptions. The width bound can even be prescribed separately at each \(k\), before selecting the laws.

## 2. A common angular template and infrequent peaks

We will construct (OWC2) with a shifted test. Fix small \(\gamma,\tau>0\). We give a template \(\rho_0\) and a trigonometric polynomial row \(V_0\), of degrees at most \(D\ge1\) in both variables, with the following properties.
\[
 \begin{aligned}
 &\widehat\rho_0(0,0)=1,\qquad
    \widehat\rho_0(a,b)=0\quad\text{if }ab=0,\ (a,b)\ne(0,0),\\
 &\sup_{\ell\ {\rm line\ through}\ 0}
       \sum_{\substack{h\in\ell\cap\mathbb Z^2\\h\ne0}}
                                      |\widehat\rho_0(h)|\le\tau,\\
 &\widehat V_0(a,b)=0\qquad(a\le0,\ b\le0).
 \end{aligned}                                                       \tag{OWC4}
\]
We use the frequency convention \(\zeta^a\omega^b\) for index \((a,b)\). For all sufficiently large \(R\) the constructed parent will satisfy
\[
          \int_{\mathbb T^2}|F\rho_i-V_i|\,dm_2\le\lambda+\gamma ,
      \qquad V_i=V_0(\zeta^{J_i},\omega^{J_i}) .
                                                                    \tag{OWC5}
\]
In particular \(V_i\) annihilates \(\zeta^{-(J_i-1)}\omega^{-(J_i-1)}A^m\) in bilinear integration. Every nonconstant frequency of \(\rho_i\) has **both** absolute indices at least \(J_i\). This is stronger than just the two Haar marginals.

Use the probability \(\sigma\) on \(\mathbb T^2\) and unit row \(v_*\), \(\sigma\)-almost everywhere, from [R307 (JL5)](2026-12-27-r307-prescribing-the-joint-law-of-the-two-orders.md), so \((F_*-\lambda v_*)\,d\sigma\) annihilates \(A^m\). Indeed a norming functional for the inverse coset modulo \(\ker F_*\) extends to boundary columns and is represented by \(v_*\,d\sigma\). For inverses \(G\) of norms decreasing to \(C_{F_*}\), \(v_*G\) converges to \(C_{F_*}\) in second norm by the upper bound and its mean. Testing on \(J-GF_*J\) for any \(J\in A^m\) gives the assertion.

Choose \(\beta>0\) sufficiently small that for random pairs in the closed bidisk, expected sum of absolute coordinate differences below \(\beta\) implies expected norm of the difference of their \(F_*\)-values below \(\gamma/2\). This follows by the modulus of continuity, Markov's inequality and the bound 2. For \(0<a<1\) use the two analytic functions
\[
    b(t)=\left(\frac{(1-a)(1+t)}{2(1-at)}\right)^2,\qquad
    c(t)=\left(\frac{(1+a)(1-t)}{2(1-at)}\right)^2 .
\]
On the circle \(|b|+|c|=1\) by expansion. This sum is at most one on the disk by the maximum principle applied with arbitrary constant phases. At 1 we have \(b=1,c=0\). On the circle off 1 the limits as \(a\uparrow1\) are \(0,1\), respectively. With
\[
                  g=|b|+|1-c|,\qquad h=|1-b|+|c|
\]
choose \(a\) so that \(\int g\,dm<\beta/(16k)\) by bounded convergence.

Choose disk automorphisms \(\xi,\xi'\) concentrating the marginals of \(\sigma\) near 1. The maps \((s+\omega_0 t)/(1+s\omega_0 t)\) as \(s\uparrow1\) do so with the exceptional point \(-\bar\omega_0\) chosen off the atoms of the relevant marginal. Use
\[
       F^\circ=F_*(\xi^{-1},(\xi')^{-1}),\qquad
       h_2(u,v')=h(u)+h(v').
\]
Push \(\sigma\) and \((F_*-\lambda v_*)d\sigma\) by \((\xi,\xi')\) and convolve both with a common product Fejér kernel of sufficiently high finite degree. Mix in a small positive proportion of the pair \((1,0)\). The resulting trigonometric polynomials \(P>0\) and \(Q\), a probability density and a row, satisfy
\[
 \int |F^\circ P-Q|\,dm_2<\lambda+\gamma/4,\qquad
 \int h_2 P\,dm_2<\beta/4,\qquad
 \widehat Q(a',b')=0\quad(a',b'\le0).                            \tag{OWC6}
\]
Before convolution the first variation is \(\lambda\). The commutator of convolution with the fixed continuous \(F^\circ\) tends to zero in first norm by uniform continuity. The second bound uses \(h(1)=0\) and concentration before convolution. The annihilation holds by composition and survives convolution, with no modulation necessary.

## 3. Spreading the frequencies

For the coordinate-only assertion it suffices here to take \(\Pi=(z^M w,zw^M)\) for an integer \(M\) larger than twice both degrees of \(P,Q\), and \(M\ge2\). Use \(\rho_0=P\circ\Pi,\ V_0=Q\circ\Pi\). Haar is preserved, and the two support assertions of (OWC4) follow as in R347 §2. In that assertion the line estimate will be unnecessary.

For the general case we need only a simpler version of the line dispersion of [R190 §2](2026-12-26-fourier-mass-on-algebraic-curves.md), since every tested line passes through zero. We construct an analytic map \(\Pi=(X,Y)\) with both components unimodular on the torus and zero at the origin. In either case we will have (with the line bound in the general case)
\[
 \int |(F^\circ\circ\Pi)\rho_0-V_0|\,dm_2<\lambda+\gamma/2,
              \qquad \int(h_2\circ\Pi)\rho_0\,dm_2<\beta/2.      \tag{OWC7}
\]
Fix trigonometric polynomial approximations to \(|F^\circ P-Q|\) and \(h_2 P\) with uniform errors so small that twice these errors are respectively less than \(\gamma/8\) and \(\beta/8\). Let \(D_*\ge1\) bound both absolute indices in their supports and those of \(P,Q\). Choose integers \(H_*,h_*>D_*\). For every nonzero index \((u,v')\) in that box we have \(u+H_* v'\ne0\). Put
\[
       \mathfrak b(t)=\frac{t-1/2}{1-t/2},\qquad
       \Delta(z,w)=\mathfrak b(zw^{h_*})^n,\qquad
       \Pi=(z^M w^J\Delta,\ z^J w^M\Delta^{H_*}) .
\]
First choose \(n\) large, then a truncation degree, then the positive integers \(J,M\), in that order. The \(J\) here is independent of the powers \(J_i\).

For the finitely many nonzero \(q=u+H_*v'\), the Fourier coefficients of the one-variable circle functions \(\mathfrak b^{nq}\) tend uniformly to zero as \(n\to\infty\). Indeed the phase derivative of \(\mathfrak b(e^{it})\) is \((1-1/4)/|e^{it}-1/2|^2\), strictly monotone on each of \((0,\pi),(\pi,2\pi)\) with nonzero derivative there. Delete arcs of total length \(O(n^{-1/3})\) about the endpoints. On the complement the absolute second derivative of the phase of the power, including any Fourier modulation, is at least \(c n^{2/3}\). On each remaining interval the length on which the absolute first derivative is below \(n^{1/3}\) is \(O(n^{-1/3})\). Integration by parts with the monotone derivative gives the same bound on the other parts. Negative \(q\) also follow by conjugation.

Take \(n\) so large that the maximum absolute coefficient times \(\sum_{(u,v')\ne0}|\widehat P(u,v')|\) is at most \(\tau\). For each \(q\) truncate the one-variable Fourier series symmetrically at a common degree \(N\). Use 1 for \(q=0\). The errors for these fixed functions can be arbitrarily small by absolute convergence from analyticity across the circle, or conjugation. In \(P\circ\Pi,Q\circ\Pi\) use these truncations, evaluated at \(zw^{h_*}\), in place of the corresponding phase factors to define \(\rho_0,V_0\). The uniform errors are independent of \(J,M\). Ensure \(\rho_0>0\) by the positive minimum of \(P\) and conjugate symmetry. Take the errors small enough to cost less than \(\gamma/8,\beta/8\) respectively in the two integrals of (OWC7).

Choose \(J>h_*N+N+1\), then \(M\) sufficiently large that \(M>JD_*+h_*N+N+1\) and
\[
        (Mu+Jv',Ju+Mv')\ \text{is not parallel to }(1,h_*)
                 \quad\text{for all the nonzero indices above}.
\]
For the last condition the coefficient of \(M\) in the determinant is \(h_*u-v'\ne0\). Thus the full image of every such input character has zero mean even before truncation. Its frequencies lie on a translated line in direction \((1,h_*)\) missing zero. The average of either approximating polynomial after composition is therefore exactly its old mean. Using the two approximation errors and (OWC6) now proves (OWC7).

After truncation each nonconstant input character has frequencies with both coordinates nonzero, by the sizes of \(J,M\). A positive old coordinate gives a positive corresponding coordinate at every retained frequency. These facts give the constant and support assertions in (OWC4). Each packet from one nonconstant character meets any line through zero at most once since its own affine line misses zero. Summing the coefficient bounds over the old characters gives the line estimate in (OWC4), regardless of any overlap of packets. Fix \(D\ge1\) bounding the two degrees of both resulting polynomials.

## 4. Using all scales in one parent

Let \(J_i=R^i\) and put \(X_i(z,w)=X(z^{J_i},w^{J_i})\) and likewise \(Y_i\). Use the densities \(\rho_i\) of (OWC2). For all sufficiently large \(R\), all \(l<i\) satisfy
\[
              \int g(X_l)\rho_i\,dm_2,\quad
              \int g(Y_l)\rho_i\,dm_2 <\frac{\beta}{8k}.         \tag{OWC8}
\]
In fact \(X,Y\) send torus Haar to circle Haar, since they are unimodular there and the positive moments vanish by evaluation at zero. Approximate the continuous \(g(X),g(Y)\) on the torus uniformly by trigonometric polynomials with error less than \(\beta/(32k)\). If both degrees are below \(R\), the composed polynomials at powers \(J_l\) still have degrees below \(J_i\) and integrate against \(\rho_i\) exactly as against Haar by (OWC4). The two approximation costs and the choice of \(g\) prove (OWC8).

Set \(\phi_{k+1}=\psi_{k+1}=0\) and recursively
\[
 \begin{aligned}
   \phi_l&=b(X_l)\xi^{-1}(X_l)+c(X_l)\phi_{l+1},\\
   \psi_l&=b(Y_l)(\xi')^{-1}(Y_l)+c(Y_l)\psi_{l+1}.
 \end{aligned}
 \qquad
                       F=F_*(\phi_1,\psi_1).                    \tag{OWC9}
\]
These two sequences are algebra contractions by the bound on \(|b|+|c|\). Consequently \(F\) satisfies the required closed-bidisk inequalities and \(C_F\le C_{F_*}\) by composition of inverses.

At every torus point,
\[
   |\phi_1-\xi^{-1}(X_i)|\le
                       \sum_{l<i} g(X_l)+h(X_i).
\]
Indeed the cost from \(\phi_l\) to \(\phi_{l+1}\) is at most \(g(X_l)\), and the cost from \(\phi_i\) to the indicated inverse value is at most \(h(X_i)\). Use the corresponding inequality for \(\psi_1\). Under \(\rho_i\,dm_2\) the expected sum of the two costs is less than \(\beta\) by (OWC8), the second part of (OWC7) and invariance of Haar under taking powers. The definition of \(\beta\) and the first part of (OWC7) imply (OWC5). Later scales occur only through contractions in this comparison. No conditional independence of the powers has been assumed. As a check, pairing (OWC5) with any algebra inverse of \(F\) and using unshifted annihilation gives \(1/C_F\le\lambda+\gamma\), consistent with the lower bound \(\lambda\le1/C_F\) from composition.

## 5. Changing the angular law in a single letter

Take
\[
            R>32D(W+1),\qquad N_i=\left\lfloor\frac{J_i}{8D}\right\rfloor .
\]
Let \(P_i\) be any analytic vector polynomial of both degrees at most \(N_i\). Let \(A_j\) be any letter as in §1 and \(0<s_i<r_i<1\). Write
\[
           E_{j,i}(x)=A_j(r_i x)-A_j(s_i x),\qquad
           \|f\|_{2,i}^2=\int\|f\|^2\rho_i\,dm_2 .
\]
Use compatible dimensions and write \(\|\cdot\|_2\) for the torus Haar norm. We have
\[
              \|E_{j,i}P_i\|_{2,i}^2\le
                         (1+\tau)\|E_{j,i}P_i\|_2^2 .            \tag{OWC10}
\]
For the coordinate case there is equality with \(\tau=0\). Indeed the squared norm in each row has degree at most \(N_i\) in the unused variable. By (OWC4) all the nonconstant frequencies of \(\rho_i\) are missed. This argument does not require the vector \(P_i\) to depend on just one coordinate.

For one output row, denote its affine line by \(l\), and the parallel line through zero by \(l_0\). Let \(f\) be the squared modulus of that row of \(E_{j,i}P_i\). Radial dilation and subtraction preserve the support condition. Products with entries of \(P_i\) add indices in \([0,N_i]^2\). Taking differences of the resulting indices shows that the spectrum of \(f\) lies in
\[
                l_0+[-N_i-2W,N_i+2W]^2 .
\]
This argument first applies to polynomials and then by uniform Fejér approximation of the matrix entries, which introduces no new frequencies. Choose a direction vector \((a,b)\ne0\) of \(l_0\). Suppose \(|a|\ge |b|\), so \(a\ne0\). Every frequency \(J_i(u,v')\) of \(\rho_i\) meeting this symmetric strip satisfies
\[
             |u|,|v'|\le D,\qquad
             |v'-(b/a)u|\le 2(N_i+2W)/J_i .
\]
Any two such integer pairs have determinant of modulus at most \(4D(N_i+2W)/J_i<1\). Hence they all lie on a single line through zero. The case \(|b|>|a|\) uses the other axis. Since \(f\ge0\), \(|\widehat f|\le\int f\,dm_2\). By (OWC4),
\[
          \left|\int f(\rho_i-1)\,dm_2\right|
                                      \le\tau\int f\,dm_2 .
\]
Sum over the output rows. This gives (OWC10) with no dimension factor, also when the individual lines differ.

## 6. Telescoping by prefixes

Take \(0<\theta<1\) and set \(r=\exp(-\theta/D)\), so \(r_i=\exp(-\theta/(DJ_i))\). Put \(r_0=0\) and \(s_i=(1+r_{i-1})/2\). With \(R\) sufficiently large,
\[
                0<s_1<r_1<s_2<r_2<\cdots<s_k<r_k<1,\qquad
                r_1>1-\alpha .
\]
In fact \(1-r_i\le\theta/(DJ_i)\) while \(1-r_{i-1}\ge (1-r)/J_{i-1}\) for \(i\ge2\) by the geometric sum. Thus \(J_i(1-s_i)\ge R(1-r)/2\) for every \(i\), including \(i=1\).

For a test of length \(d\) write \(B_0=v,\ B_j=A_j B_{j-1}\), so \(B=B_d\). All these are contractive Hilbert columns. For \(0\le j\le d\) put
\[
        \Delta_{j,i}(x)=B_j(r_i x)-B_j(s_i x),\qquad
                         \sum_i\|\Delta_{j,i}\|_2^2\le1.         \tag{OWC11}
\]
The bound is Parseval. At total degree \(n\), the multiplier differences \(r_i^n-s_i^n\) are nonnegative and sum to at most one by the disjoint intervals. Their squares also sum to at most one. In particular \(\Delta_{0,i}=0\).

For any fixed \(\eta>0\), by increasing \(R\) in advance we can approximate each \(B_j(s_i\,\cdot)\) uniformly within \(\eta\) by an analytic polynomial column \(P_{j,i}\) of both degrees at most \(N_i\) and of norm at most one. Use the double Fejér means. In either coordinate the translation cost for an angle of size at most \(h\) is at most \(C h/(1-s_i)\) by the disk Cauchy estimate for a contractive column, and at most 2 elsewhere. The kernel mass outside that angle is at most \(C/((N_i+1)h)\) by the formula for the Fejér kernel. With \(h=\sqrt{(1-s_i)/(N_i+1)}\), the sum of both coordinate errors is at most \(C/\sqrt{(N_i+1)(1-s_i)}\). This tends uniformly to zero as \(R\) increases by the preceding bounds. The constant is independent of length and dimension. Take \(P_{0,i}=v\).

The exact prefix identity
\[
    E_{j,i}B_{j-1}(s_i\,\cdot)
          =\Delta_{j,i}-A_j(r_i\,\cdot)\Delta_{j-1,i}
\]
is now used first under Haar. By (OWC10), \(\|E_{j,i}\|_\infty\le2\), and the two polynomial approximation costs, we get
\[
 \begin{aligned}
 \|E_{j,i} B_{j-1}(s_i\,\cdot)\|_{2,i}
    &\le 2\eta+\sqrt{1+\tau}\,\|E_{j,i}P_{j-1,i}\|_2\\
    &\le 2(1+\sqrt{1+\tau})\eta+
          \sqrt{1+\tau}\big(\|\Delta_{j,i}\|_2+\|\Delta_{j-1,i}\|_2\big).
 \end{aligned}
\]
In the full difference \(\Delta_{d,i}\), telescope with the earlier letters at \(s_i\) and the later letters at \(r_i\). The latter are contractions and cost no factor. Sum the last bound and use (OWC11) and Cauchy–Schwarz separately for each prefix. Since the zeroth difference vanishes, this yields
\[
 \frac1k\sum_{i=1}^k\|B(r_i\,\cdot)-P_{d,i}\|_{2,i}
       \le\sqrt{1+\tau}\,\frac{2d-1}{\sqrt k}
                     +\big[1+2d(1+\sqrt{1+\tau})\big]\eta .       \tag{OWC12}
\]
The norm in (OWC11) is the ordinary Haar norm of a vector. No square sum of norms of matrix differences in operator norm is used. The change of law in (OWC10) was made before multiplying by the later letters.

## 7. Returning to the shifted test

In (OWC1) use the polynomials \(P_{d,i}\) in place of the sampled words. The cost in absolute value is at most (OWC12). Put \(Q_i=\rho_i\overline{P_{d,i}}\) on the torus. Its first norm is at most one and its two degrees at most \(2DJ_i\). As in R347 (ICT7), for product Poisson convolution at \(r_i\),
\[
                 \|\mathcal P_{r_i} Q_i-Q_i\|_1
                       \le C\theta\log(e/\theta).                \tag{OWC13}
\]
Indeed translation in one variable by angle \(h\) costs at most \(\min(2,2DJ_i|h|)\) in first norm. Pair translated columns against arbitrary bounded dual functions and apply scalar trigonometric Bernstein to obtain the derivative bound. Integrate the minimum against \(C(\theta/(DJ_i))/((\theta/(DJ_i))^2+h^2)\) for \(|h|\le\pi\) and telescope in the two axes.

Move the Poisson convolution from \(FH\) to \(Q_i\) in the truncated pairing. After (OWC13), the boundary integral is
\[
              \int(F\rho_i-V_i) H\,\overline{P_{d,i}}\,dm_2
\]
by the annihilation following (OWC5), since \(N_i<J_i\). Its modulus is bounded by \(\lambda+\gamma\). This use of the two low degrees puts no restriction on the analytic degrees of \(F,H\).

Choose \(\gamma,\theta\) first so that \(\gamma+C\theta\log(e/\theta)<\epsilon/2\). It is enough to consider \(d\le\sqrt k\) since otherwise the bound by 1 is sufficient. Choose \(\tau,\eta>0\) so small that for all such \(d\) the right side of (OWC12) exceeds \((2d-1)/\sqrt k\) by less than \(\epsilon/2\). Construct the template with \(\gamma,\tau\), determine \(D,r\), then choose \(R\) sufficiently large for (OWC8), the strip width, the radii and the polynomial approximation with error \(\eta\). Use the parent (OWC9). These choices prove (OWC3), all before any word or coefficient is specified.

This proves an equivalence of tests and a quantitative construction from any chosen parent. It does not produce parents of unbounded inverse cost. The estimate gives no decay for unrestricted word lengths. The use of the strip condition on each row in (OWC10) does not extend by this proof to arbitrary bidisk algebra letters. Indeed if a single arbitrary contractive bidisk column were allowed, \(B=F^{\mathsf T}\), \(H=1_{\mathbb C^m}\) would give a pairing at least \(\delta^2\) for every probability. The unrestricted approximation and strict endpoint remain unresolved.
