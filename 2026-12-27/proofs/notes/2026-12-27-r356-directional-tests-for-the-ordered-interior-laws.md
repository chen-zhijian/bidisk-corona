# R356. Directional tests for the ordered interior laws

27 December 2026, endpoint. Unconditional working proof. We refine [R351](2026-12-27-r351-one-family-of-interior-laws-for-ordered-words.md) by choosing the angular template to test products of functions of arbitrary real projections on small squares. Disk matrix actions may now use rational Schur parameters of prescribed degree and products of powered rational inner parameters with no exponent bound. At prescribed finite intermediate dimensions the coefficient of \(1/\sqrt k\) drops to one even for arbitrarily prescribed lengths. A pointwise span condition on the earlier letters suffices in place of the dimension bound. The result includes a test showing why changing the law for an entire two-letter product is more difficult at unrestricted ranks.

## 1. Statement

Use R351 (OWC1)–(OWC2), with \(x=(z,w)\), \(A=A(\mathbb D^2)\), Euclidean norms, operator norms and normalized Haar measures. Fix the parent class \(m\ge1,\ 0<\delta<1\), so \(\delta\le|F|\le1\) on the **closed** bidisk, with rows in \(A^{1\times m}\). Use the individual inverse cost \(C_F=\inf_{FG=1}\|G\|_\infty\) over \(G\in A^m\).

Fix an integer \(K\ge1\). The following are allowed scalar parameters \(p\).

* Any rational contraction in \(A\) of bidegree at most \(K\). We bound the two degrees of both polynomials in a quotient representation.
* Any unimodular constant times a product of at most \(K\) rational inner functions in \(A\) of bidegree at most \(K\), each raised to an arbitrary nonnegative integer power.

An observation is \(a(p(x))\) for a disk algebra matrix contraction \(a\). A letter of the first kind is a bidisk algebra matrix contraction whose output is split into at most \(K\) mutually orthogonal constant blocks. In each output block its action on the full input is one observation, with a separate parameter allowed per block. Sizes are arbitrary and finite. The powered parameters include those in [R278 (RJ1)](2026-12-27-r278-radial-jumps-of-products-and-a-trace-class-obstruction.md).

A group is a product \(T=T_l\cdots T_1\) of \(1\le l\le K\) bidisk algebra matrix contractions with the following properties.

* The final \(T_l\) is a letter of the first kind.
* For \(j<l\) and every numerical input \(y\) of norm at most one, there is a finite expansion
\[
         T_j(x)y=\sum_n c_n f_n(p_n(x))u_n,\qquad
           \sum_n|c_n|\le K^2,\qquad \|u_n\|\le1 .               \tag{QWC1}
\]
Here \(f_n\) are scalar disk algebra contractions and \(p_n\) are allowed parameters. All expansion data may depend on \(y\), and \(c_n,u_n\) are numerical. The number of summands is unrestricted.

In particular (QWC1) holds for any letter of the first kind with
\[
      \dim\operatorname{span}\{T_j(x)y:x\in\mathbb D^2\}\le K
                                      \quad\text{for each } y .
\]
Use an orthonormal basis of this span and split the coefficient for each basis vector by the at most \(K\) output blocks, obtaining at most \(K^2\) scalar observations. This covers intermediate dimensions at most \(K\) and also intermediate operators in a constant linear span of at most \(K\) matrices of arbitrary size.

Take any initial parent \(F_*\), \(\lambda=1/C_{F_*}\), any integer \(k\ge1\), \(0<\alpha<1\), finite \(W\ge0\), and \(\epsilon>0\). There is one composed parent \(F\) with \(C_F\le C_{F_*}\) and one probability
\[
 \nu=\frac1k\sum_{i=1}^k
          \operatorname{law}_{\rho_i\,dm_2}(r_i\zeta,r_i\omega),
 \qquad
 \rho_i(\zeta,\omega)=\rho_0(\zeta^{J_i},\omega^{J_i}),\quad
 J_i=R^i,\quad r_i=r^{1/J_i},\quad 1-\alpha<r_1<\cdots<r_k<1 ,
\]
where \(0<r<1\), \(R\ge2\) is an integer and \(\rho_0>0\) is a trigonometric polynomial probability density with both marginals Haar. The following estimates hold simultaneously, with \(H\) any compatible bidisk algebra matrix contraction into \(\mathbb C^m\). Overlines on columns denote entrywise conjugation.

1. For all \(d\ge1\), \(B=A_d\cdots A_1v\) with numerical \(\|v\|\le1\), each \(A_j\) either a group or a letter satisfying the affine strip hypothesis of R351 §1 with width \(W\),
\[
             \left|\int FH\overline B\,d\nu\right|
                     \le\lambda+\frac{2d-1}{\sqrt k}+\epsilon .
                                                                  \tag{QWC2}
\]
The strip condition requires the Taylor supports across each output row to lie within maximum-norm distance \(W\) of a real affine line that may vary with the row.
2. For \(B=\bigotimes_{h=1}^a (T^{(h)}v_h)\) with \(1\le a\le K\), each \(T^{(h)}\) one group and \(\|v_h\|\le1\),
\[
             \left|\int FH\overline B\,d\nu\right|
                     \le\lambda+\frac1{\sqrt k}+\epsilon .         \tag{QWC3}
\]

Thus for prescribed lengths and intermediate dimensions the order of the letters of the first kind costs nothing in (QWC3). The first and last spaces have no dimension restrictions. For a product of \(n\le K\) such letters one may cut after each of the \(b\) nonfinal letters failing (QWC1) and get the coefficient \(2b+1\) in (QWC2). Any finite \(K=K(k)\) can be chosen before the law. There is no claim of (QWC3) uniformly over \(K\) **after** the law is chosen.

## 2. Angular template

Fix \(L\ge2\) and \(\sigma,\tau,\gamma>0\). In addition to (OWC4)–(OWC5) with \(\tau,\gamma\), we can impose
\[
 \left|\int_Q\big(\rho_0(e^{it})-1\big)
        \prod_{j=1}^L f_j(t)\frac{dt}{(2\pi)^2}\right|\le\sigma ,
 \qquad Q=[0,2\pi]^2.                                             \tag{QWC4}
\]
Here \(e^{it}=(e^{it_1},e^{it_2})\) and each \(f_j\) is a Borel function of one real linear projection of \(t\), bounded by one in modulus. Repetitions and constants are allowed. The projection need not descend to the torus. All constants below are chosen before the powers \(J_i\).

### Oscillatory estimate

Let \(m_0=L+1\) and choose \(m_0+1\) distinct positive integers \(h_l\). Set
\[
 \mathfrak b(t)=\frac{t-1/2}{1-t/2},\qquad
 e^{\mathrm i\Phi(t)}
     =\prod_{l=1}^{m_0+1}\mathfrak b(e^{\mathrm i(t_1+h_l t_2)}).
\]
Use the real analytic lift that is a sum of one-variable arguments. It is linear plus a periodic real analytic function, since the derivative of each argument is the Poisson kernel at \(1/2\), of mean one. For each integer \(q\ne0\),
\[
 \sup_{b\in\mathbb R^2,\ f_j}
   \left|\int_Q e^{\mathrm i b\cdot t+\mathrm i n q\Phi(t)}
                 \prod_{j=1}^{m_0}f_j(t)\,dt\right|
                       \longrightarrow0\qquad(n\to\infty) .      \tag{QWC5}
\]
Use the projection tests of (QWC4) with \(m_0\) factors. Extend the functions by the same projections on the plane, bounded by one. Choose unit directions \(v_j\) along which the respective factors are invariant.

To prove (QWC5), include \(1_Q\) in the oscillatory integrand and integrate on the plane. At step \(j\) translate the full integral by \(s v_j\) and average \(0\le s\le1\). The factor invariant along \(v_j\) comes outside the average. Cauchy–Schwarz in the space variable removes it at the cost of a bound on the area of a fixed bounded enlargement of \(Q\). The squared average expands with two independent parameters in \([0,1]\). Each remaining test becomes a product of translates and conjugates, still invariant along its original direction. To iterate, take absolute values of the inner integrals and use Cauchy–Schwarz on the preceding shift parameters, which have probability measure. After \(m_0\) steps the \(2^{m_0}\)-th power of the modulus is at most
\[
 C_{m_0}\int_{[0,1]^{2m_0}}
     \left|\int_{\mathbb R^2}\left(\prod_{\eta\in\{0,1\}^{m_0}}
          1_Q(t+t_\eta)\right)
       \exp\left(\mathrm i n q
           \sum_{\eta\in\{0,1\}^{m_0}}(-1)^{|\eta|}
                                 \Phi(t+t_\eta)\right)\,dt\right|\,ds,
 \quad t_\eta=\sum_j s_{j,\eta_j}v_j .
\]
The linear phase cancels since \(m_0\ge2\).

For any sequence of directions take a subsequence with limits \(v_j^0\). At least one \(u=(1,h_l)\) has nonzero dot product with every \(v_j^0\). The limiting alternating phase is periodic and has nonzero Fourier coefficient at \(u\) for almost every \(s\). Indeed its first partial derivative there has coefficient
\[
        \tfrac12\prod_j
        (e^{\mathrm i s_{j,0} u\cdot v_j^0}
                   -e^{\mathrm i s_{j,1} u\cdot v_j^0})
\]
by the Poisson formula and the distinct slopes. This excludes only null sets of shifts. For fixed remaining shifts the limiting phase is nonconstant real analytic, hence its gradient is nonzero almost everywhere. The zero-set fact follows locally by a convergent power series in one variable with a nonzero analytic coefficient in the other, using one-variable isolated zeros and Fubini.

For these shifts the phase sums converge in \(C^2\) on bounded sets and the indicator products converge in first norm by translation continuity. Approximate the limiting indicator product in first norm by smooth compactly supported functions on the open set where the limiting gradient is nonzero. On each fixed such support integrate by parts along the varying phase gradient divided by its squared norm, at cost \(O(1/n)\) since the gradients are uniformly bounded away from zero there. Thus the inner integral tends to zero. Dominated convergence and the subsequence argument prove (QWC5) uniformly.

### Simultaneous dispersion along lines

Use R351 §2 through (OWC6), including the concentrated trigonometric pair \(P>0,Q_*\) (there denoted \(P,Q\)), the gates \(b,c\), \(\beta,h_2\) and \(F^\circ\). As in R351 §3 choose trigonometric polynomial approximations to \(|F^\circ P-Q_*|\) and \(h_2P\) with twice their uniform errors less than \(\gamma/8,\beta/8\), respectively. Let \(D_*\ge1\) bound the absolute indices of these polynomials and \(P,Q_*\). Choose integers \(H_*,h_*>D_*\). Put
\[
 \begin{aligned}
   \Delta(z,w)&=\left(\prod_{l=1}^{m_0+1}
                   \mathfrak b(zw^{h_l})\right)^n
                                \mathfrak b(zw^{h_*})^{n_*},\\
   \Pi=(X,Y)&=(z^M w^J\Delta,\ z^J w^M\Delta^{H_*}).
 \end{aligned}
\]
The character with nonzero index \((u,v)\) in the box becomes
\[
 e^{\mathrm i(Mu+Jv,Ju+Mv)\cdot t}
          e^{\mathrm i n q\Phi(t)}
          \mathfrak b(e^{\mathrm i(t_1+h_*t_2)})^{n_* q},
                  \qquad q=u+H_*v\ne0 .
\]
The last factor takes just the extra projection in (QWC5), even for negative \(q\). Choose \(n\) large enough for \(P\circ\Pi-1\) to satisfy (QWC4) with \(\sigma/2\) for all remaining choices.

For each such \(q\) truncate \(e^{\mathrm i n q\Phi}\) to a finite Fourier polynomial \(D_q\) on the torus, symmetrically for opposite signs. Then choose \(n_*\) large enough that
\[
    \sum_{(u,v)\ne0}|\widehat P(u,v)|\,\|\widehat D_q\|_{\ell^1}
                  \sup_j|(\mathfrak b^{n_*q})^{\wedge}(j)|
                       \le\tau .
\]
The uniform coefficient decay follows from the elementary phase derivative estimate in R351 §3. Truncate the last one-variable factors symmetrically in frequency, with opposite signs conjugate. Keep 1 for the constant character. All truncations can have arbitrarily small uniform error at the indicated stage, by smooth periodicity. For errors \(e_1,e_2\) the product error is at most \(e_1+(1+e_1)e_2\). Use these truncated packets for \(P,Q_*\) to get \(\rho_0,V_0\) respectively.

Choose common positive integers \(J,M\) so that for every nonzero \((u,v)\) above the support translated from \((Mu+Jv,Ju+Mv)\) has both coordinates nonzero and preserves the sign of each nonzero original coordinate. Indeed if the total packet offsets are bounded by \(N\) in maximum norm, take \(J>N,\ M>JD_*+N\). Also require every translate of \((Mu+Jv,Ju+Mv)\) by a frequency of \(D_q\) to miss the line spanned by \((1,h_*)\). This is possible by further increasing \(M\) since \(h_*u-v\ne0\). Thus for each fixed term of \(D_q\) the remaining one-variable packet meets each line through the origin at most once. The coefficient bound gives the line estimate of (OWC4), and the support gives its other assertions. In particular the truncated polynomials preserve means exactly, including when applied to the two approximating polynomials above.

Choose the earlier truncation errors sufficiently small that \(\|\rho_0-P\circ\Pi\|_\infty<\min(\sigma/2,\min P/2)\). This gives positivity and (QWC4). Also require the cost from replacing \(P\circ\Pi,Q_*\circ\Pi\) by \(\rho_0,V_0\) in each integral of (OWC7), **plus** the mean error from replacing the composed approximating polynomial by its truncation, to be less than \(\gamma/8,\beta/8\) respectively. All these requirements concern a fixed finite list with known coefficient sums before \(n_*,J,M\), and are possible independently of the carriers. Using (OWC6) and the two uniform approximation costs now gives (OWC7). Mean preservation for the untruncated packets was unnecessary.

Both \(X,Y\) are inner, zero at the origin. Apply R351 §4 without any further changes. In particular the earlier gate errors under \(\rho_i\) use the two coordinate gaps and the Haar pushforwards of \(X,Y\). The recursion (OWC9) gives a parent with the stated gap and cost, and (OWC5)
\[
         \|F\rho_i-V_i\|_1\le\lambda+\gamma,\qquad
         V_i=V_0(\zeta^{J_i},\omega^{J_i})                       \tag{QWC6}
\]
for all sufficiently large \(R\). This proves the template assertion.

## 3. One real direction on almost all small squares

Fix the template and \(D\ge1\) bounding the two degrees of \(\rho_0,V_0\). Fix \(0<\theta<1\), \(r=e^{-\theta/D}\), and take \(r_i=r^{1/J_i}\), \(r_0=0\), \(s_i=(1+r_{i-1})/2\). As in R351 §6 the intervals \([s_i,r_i]\) are disjoint and increasing for large \(R\), with \(J_i(1-s_i)\to\infty\) uniformly in \(i\). Split the angular torus into \(J_i^2\) squares
\[
               t=t_0+y/J_i,\qquad y\in Q ,
\]
where \(t_0\) has coordinates in \(2\pi\{0,\ldots,J_i-1\}/J_i\). In these coordinates \(\rho_i=\rho_0(e^{\mathrm i y})\). Each square has the same mass under both laws.

For (QWC1) we need a localized estimate since the numerical input can change with position. Take an integer \(M_i\to\infty\) with \(M_i/[J_i(1-s_i)]\to0\), for example the integer part of \(\sqrt{J_i(1-s_i)}\). Join adjacent squares into tiles of \(M_i\times M_i\) squares, omitting at most a fraction \(2M_i/J_i=o(1)\) of squares at the edges. At \(s_i\) every bidisk algebra matrix contraction is within \(o(1)\) of a constant contraction on each **tile**, by the disk Cauchy estimate.

For every fixed \(K\) and tolerance \(\kappa>0\), uniformly in the allowed parameters and tiles, on all but a fraction \(o(1)\) of the squares **in that tile** as \(R\to\infty\), there is a projection of \(y\) onto a real line such that **every** matrix observation
\[
                a(p(r_i e^{\mathrm i t}))
\]
is within \(\kappa\) in supremum operator norm on that square of a contraction depending only on the projection. The projection may depend on the square and parameter.

Here is a sequential proof of the assertion at \(r_i\). Take arbitrary sequences of indices, tiles and parameters. In each coordinate with tile center angle \(\phi\), use the automorphism
\[
        \mathcal D(\zeta)=e^{\mathrm i\phi}\frac{c'+\zeta}{1+c'\zeta},
 \qquad c'=\frac{1-h}{1+h},\qquad
                   h=\tan\!\left(\frac{\pi M_i}{2J_i}\right).
\]
It maps the fixed arc of angles \([-\pi/2,\pi/2]\) onto the corresponding tile interval by the tangent half-angle formula. Angular derivatives there are comparable to \(h\), so the image of normalized tile area by the inverse chart has density bounded by an absolute constant against Haar. A small square has inverse image of diameter \(O(1/M_i)\). At points moved to radius \(r_i\) the inverse image changes by at most \(C(1-r_i)/h=o(1)\), by the explicit derivative. Compose the parameter with the two coordinate charts. This preserves the degree bounds and the product and inner conditions. For the compactness argument below write \(p\) for the composed parameter and \(z,w\) for the chart variables. Constants cause no difficulty. For rational Schur parameters of bounded degree, first replace \(p\) by
\[
              S=\frac{p-c}{1-\bar c p},\qquad c=p(0,0),
\]
absorbing the inverse automorphism into \(a\). The degree bounds persist. Normalize numerator and denominator jointly to maximum absolute coefficient one and pass to coefficient limits \(P_0,Q_0\). The denominator is not identically zero since \(|P_0|\le |Q_0|\) in the bidisk. Away from its zeros the quotients and their derivatives converge locally uniformly. The limiting quotient \(S_0\) is bounded by \(\max(|z|,|w|)\) in the open bidisk wherever defined, by Schwarz on radial disks before passage to the limit. This excludes a unimodular constant limit.

On the torus off a null set either \(|S_0|<1\) almost everywhere or \(|S_0|=1\) almost everywhere, by the trigonometric polynomial \(|P_0|^2-|Q_0|^2\). In the first case on compact subsets of the strict inequality away from poles the compositions have uniformly bounded angular derivatives by the disk Cauchy estimate, so constants suffice on small squares by the diameter bounds. In the second case the limiting vector
\[
    g=\frac{(z\partial_z S_0,w\partial_w S_0)}{S_0}
\]
is real and coordinatewise nonnegative on smooth torus neighborhoods where the denominator is nonzero. Reality follows by angular differentiation of the boundary modulus. Nonnegativity follows by decreasing one radius from one and using the bound by one, also for one coordinate on the circle by continuity there. Its norm is positive almost everywhere by nonconstancy and rationality. Thus the logarithmic gradient of \(S\) converges off null sets to a nonzero real vector, uniformly on compact good sets including approach from nearby radii.

For a powered product, omit constant factors and zero powers. Pass to a fixed number of factors. Write the inner factors as \(p_h=(S_h+c_h)/(1+\bar c_h S_h)\) as above and denote the powers by \(n_h\). Pass to limits in the normalized quotients and the \(c_h\). Each limiting normalized quotient is unimodular on the torus off null sets, by the polynomial boundary modulus identity before passage to the limit. Pass also to limits of the weights
\[
         w_h=\frac{n_h(1-|c_h|^2)}{\sum_b n_b(1-|c_b|^2)} .
\]
Divide the logarithmic gradient \((z\partial_z p,w\partial_w p)/p\) by the denominator of these weights. The resulting vector is
\[
      \sum_h w_h\frac{(z\partial_z S_h,w\partial_w S_h)}
                        {(S_h+c_h)(1+\bar c_h S_h)} .             \tag{QWC7}
\]
The denominators in the limit are nonzero off null sets by nonconstancy and unimodularity. On the torus each limiting summand before multiplication by the weight is the corresponding real logarithmic gradient divided by \(|S_{h,0}+c_{h,0}|^2\), with subscript 0 indicating the limits. It is coordinatewise nonnegative and nonzero almost everywhere. Hence the limiting vector in (QWC7) is again real and nonzero almost everywhere. The convergence holds locally uniformly near every such good point, regardless of whether the product values become tiny.

Return to the physical variables. To use physical angles, multiply each component of the chart logarithmic gradient by
\[
      h\,\frac{\mathcal D(\zeta)}{\zeta\mathcal D'(\zeta)}
             =\frac{h(c'+\zeta)(1+c'\zeta)}{(1-(c')^2)\zeta}
          \longrightarrow \frac{(1+\zeta)^2}{4\zeta}.
\]
This gives \(h\) times the physical logarithmic gradient with the same common normalization. The limit is real and strictly positive on the fixed arc. In either gradient case take a compact subset of good points in the fixed product of arcs with arbitrarily small omitted area, with the adjusted limiting vector bounded away from zero. On each square whose inverse image meets that set take a point in the intersection and a real unit vector \(v\) perpendicular to its limiting vector. Choose also a coordinate \(j\) of largest absolute component there. On the entire square at radius \(r_i\) the ratio of the angular derivative along \(v\) of the scalar parameter to its \(j\)-th angular derivative is \(o(1)\), uniformly as the squares shrink, by the gradient convergence. The scalar parameter here is \(S\) in the normalized rational case and \(p\) in the product case, transported back by the inverse charts. The ratios are well defined there for large indices, since in the latter case the factors stay nonzero. The chain rule gives the same proportionality of derivatives for every observation. Its \(j\)-th angular derivative is at most \(C/(1-r_i)\) by applying Cauchy to the **full contraction** in that coordinate. Since \(J_i(1-r_i)\to\theta/D>0\), the derivative in the \(y\)-direction \(v\) is \(o(1)\). Use the value at the midpoint of each chord parallel to \(v\) for the projection function. This is Borel and contractive. In the strict modulus case use the same compact-set argument with the constant approximation. The fraction of squares in the tile missing the compact set in chart variables is at most an absolute constant times the omitted measure. As this is arbitrarily small, the sequential argument proves the asserted uniformity.

## 4. Changing the angular law for a group

Take \(L=2K^2+2\) in (QWC4). Write \(\|\cdot\|_{2,i}\) for the second norm with density \(\rho_i\), and \(\|\cdot\|_2\) for Haar. Fix
\[
                         C_K=4(K+1)^{4K^2+K}.
\]
For \(B\) as in (QWC3),
\[
   \|B(r_i\,\cdot)-B(s_i\,\cdot)\|_{2,i}^2
     \le \|B(r_i\,\cdot)-B(s_i\,\cdot)\|_2^2+C_K\sigma+o(1).
                                                                  \tag{QWC8}
\]
For one group \(T\), with \(Y\) any contractive bidisk algebra column in the input space, we also have
\[
 \begin{aligned}
 D_i(x)&=(T(r_i x)-T(s_i x))Y(s_i x),\\
 \|D_i\|_{2,i}^2 &\le \|D_i\|_2^2+C_K\sigma+o(1).
 \end{aligned}                                                    \tag{QWC9}
\]
The errors tend to zero as \(R\to\infty\) with all preceding parameters fixed, uniformly over tests, including their dimensions and the number of terms in (QWC1).

On one full tile at a time use constant unit-ball inputs, freezing \(Y(s_i x)\) to a value in the tile in (QWC9). This costs \(o(1)\) by §3, independently of the expansion, since the two group values are contractions. By expanding (QWC1) successively on numerical vectors, a group acting on the input gives sums of products of at most \(K-1\) scalar observations times one final vector observation in an output block. The sum of absolute coefficients including splitting into output blocks is at most \(K(K^2)^{K-1}\). In the squared norm difference in (QWC8), expand the four inner products using the tensor factors, with just one group for (QWC9). The expansion has total absolute coefficient at most \(C_K\). Each term uses at most \(K(2(K-1)+1)\) scalar factors of modulus at most one. Besides scalar observations or their conjugates, these factors can include inner products of two final vector observations. Distinct final blocks within one tensor factor are orthogonal. Within a common block the parameter of both vector observations is **the same**, even when the numerical vectors differ. Thus on good squares every such inner product is approximated by a function of one real projection, also for a cross term between \(r_i\) and \(s_i\), where the latter observation is nearly constant.

Each individual term has weighted-minus-Haar integral over the tile, normalized by tile mass, of modulus at most \(\sigma+o(1)\) by §3 and (QWC4). Indeed for any fixed small tolerance the union of the exceptional squares for its bounded list of parameters has relative fraction \(o(1)\) in that tile. The error on other squares is at most a constant depending on \(K\) times the tolerance under each law, by telescoping bounded products. Then let the tolerance decrease. The resulting bound is uniform over terms and tiles. Thus one may sum with the absolute coefficients even though the expansions may differ from tile to tile. The omitted squares cost \(o(1)\) by boundedness and equal masses. This proves (QWC8) and (QWC9).

## 5. Cost of the prefixes

For (QWC2) put \(B_0=v,\ B_j=A_j B_{j-1}\) and \(\Delta_{j,i}=B_j(r_i\,\cdot)-B_j(s_i\,\cdot)\). Each prefix is contractive. Parseval gives
\[
                \sum_i\|\Delta_{j,i}\|_2^2\le1,
\]
since at every total degree the radial multiplier increments are nonnegative and sum to at most one by disjointness. For a group \(A_j\), apply (QWC9) with \(Y=B_{j-1}\). For an affine strip letter use R351 (OWC10) with \(Y(s_i\,\cdot)\) replaced by its double Fejér mean of degrees \(N_i=\lfloor J_i/(8D)\rfloor\). The latter is a polynomial contraction and the replacement costs \(o(1)\) uniformly by R351 §6, since \((N_i+1)(1-s_i)\to\infty\). The strip argument requires \(R>32D(W+1)\), available after \(D,W\) are fixed. For either type, using the Haar identity
\[
    (A_j(r_i\,\cdot)-A_j(s_i\,\cdot))B_{j-1}(s_i\,\cdot)
          =\Delta_{j,i}-A_j(r_i\,\cdot)\Delta_{j-1,i},
\]
the weighted norm of the left side is at most
\[
   \sqrt{1+\tau}\big(\|\Delta_{j,i}\|_2+\|\Delta_{j-1,i}\|_2\big)
                                      +\sqrt{C_K\sigma}+o(1).
\]
Telescope \(\Delta_{d,i}\) using these left sides with all later letters at \(r_i\), hence contractive. Sum over \(i\) and apply Cauchy–Schwarz separately to each prefix, with \(\Delta_{0,i}=0\). This proves
\[
    \frac1k\sum_i\|\Delta_{d,i}\|_{2,i}
       \le\sqrt{1+\tau}\frac{2d-1}{\sqrt k}
                    +d\sqrt{C_K\sigma}+o(1)
\]
uniformly for \(d\le\sqrt k\). For (QWC3), use (QWC8) directly on the full contractive column \(B\) and the same Parseval estimate to obtain the bound \(1/\sqrt k+\sqrt{C_K\sigma}+o(1)\) for the average weighted norm of its radial increments.

For both conclusions replace the sampled \(B(r_i\,\cdot)\) in the correlation by the double Fejér mean \(P_i\) of \(B(s_i\,\cdot)\) at degrees \(N_i\). The cost is at most the preceding average plus \(o(1)\). The column \(\rho_i\overline{P_i}\) has first norm at most one and degrees at most \(2DJ_i\). Move product Poisson convolution at \(r_i\) from \(FH\) to this column. Its change in first norm is at most \(C\theta\log(e/\theta)\) by R351 (OWC13), using the translation bound \(\min(2,2DJ_i|u|)\) in each variable. After the move the integral over the torus is
\[
        \int (F\rho_i-V_i)H\overline{P_i}\,dm_2 .
\]
Indeed every frequency of \(V_i\) has some coordinate at least \(J_i>N_i\). By (QWC6) the modulus is at most \(\lambda+\gamma\).

Choose \(\gamma,\theta\) so that \(\gamma+C\theta\log(e/\theta)<\epsilon/3\). Choose \(\tau,\sigma\) so that \(2(\sqrt{1+\tau}-1)+\sqrt{k C_K\sigma}<\epsilon/3\). Construct the template, then fix \(D,r\), and take \(R\) sufficiently large for the parent construction, the required radii, the strip bound and all uniform errors above totaling less than \(\epsilon/3\). For \(d>\sqrt k\) the trivial bound by one suffices in (QWC2). These choices prove both conclusions. In particular no rate of convergence in the compactness argument in §3 is needed.

## 6. A failure of whole-word replacement at unbounded rank

For each fixed \(0<c\le2\) suppose \(\|\rho_0-1\|_1\ge c\). This holds with \(c=\delta-\lambda-\gamma\) when positive, by (QWC6), \(\int V_i=0\) and \(|F(0,0)|\ge\delta\). For \(\theta>0\) sufficiently small in terms of \(c\) only, and all sufficiently large \(R\), for **each** \(i\) there is a two-letter coordinate word \(B\) in order \(z,w\) with
\[
 \begin{aligned}
   \|B(r_i\,\cdot)-B(s_i\,\cdot)\|_{2,i}^2
             -\|B(r_i\,\cdot)-B(s_i\,\cdot)\|_2^2
                           &\ge c/4 .
 \end{aligned}                                                     \tag{QWC10}
\]
The same holds in reverse order. Thus an additive change of law with arbitrarily small uniform error for the entire increment of an unrestricted two-letter word is impossible here.

To see this put \(f=1_{\{\rho_i>1\}}\), \(n=\lceil A_0 DJ_i\rceil\) and let \(K_n\) be the circle Fejér kernel of degree \(n-1\). We have
\[
       \int f(\rho_i-1)\,dm_2\ge c/2,\qquad
       \|(K_n\otimes K_n)*\rho_i-\rho_i\|_1
                    \le C\sqrt{DJ_i/n}.
\]
Indeed translations in one axis cost at most \(\min(2,DJ_i|u|)\) by Bernstein. Split at \(|u|=(n DJ_i)^{-1/2}\) and use the Fejér tail bound \(C/(n|u|)\) there. Take \(A_0\ge1\) large so the error is at most \(c/16\).

Choose a rotation of the \(n\)-th roots of unity and index by its elements \(\xi\). The first letter is the polynomial column with entries
\[
              u_\xi(z)=\frac{z^n}{n}\sum_{j=0}^{n-1}(z\bar\xi)^j .
\]
Its norm is one on the circle by discrete orthogonality, also after removing \(z^n\). The second letter is the diagonal matrix of polynomial contractions \(g_\xi(w)\) with
\[
                |g_\xi|^2=K_n*f(\xi,\cdot)
\]
on the circle. These exist with degrees at most \(n-1\) by scalar Fejér–Riesz. Explicitly, after multiplying a nonzero nonnegative trigonometric polynomial of actual degree \(a\) by \(w^a\), the roots off the circle pair by reciprocal conjugation and the circle roots have even order. Taking one root from each pair and half the circle multiplicities gives a degree \(a\) factor up to scaling, fixed by the value at any nonzero boundary point of the polynomial. Use zero for the identically zero case.

For the resulting word the squared norm on the torus is
\[
             \frac1n\sum_\xi K_n(z\bar\xi)(K_n*f(\xi,\cdot))(w).
\]
Averaging the rotation gives \((K_n\otimes K_n)*f\), so some rotation gives signed integral against \(\rho_i-1\) at least \(c/2-c/16\) by symmetry of the kernel. This choice uses only measurable squared moduli. Choose the factors after fixing the rotation.

The column has degrees at most \(2n,n\) and norm at most one. By the polynomial Bernstein bound applied against constant unit vectors and the maximum principle, passing to \(r_i\) costs at most \(3n(1-r_i)\) in supremum norm. At \(s_i\) the norm is at most \(s_i^n=o(1)\) by the first shift. Consequently the signed integral of the squared norm changes by at most \(6(3n(1-r_i)+s_i^n)\) when passing to the radial increment, using \(\|\rho_i-1\|_1\le2\). This is below \(3c/16\) for \(\theta\) small enough and \(R\) sufficiently large since \(n(1-r_i)\le(A_0+1)\theta\). This proves (QWC10). Interchange the axes for the other order.

The detecting word depends on \(i\), with intermediate size of order \(DJ_i\). This tests the law replacement in (QWC8), without proving a lower bound for the mixed correlation or for its growth in unrestricted word length. An estimate of order \(\sqrt{d/k}\) at arbitrary intermediate ranks remains open by this argument. The parent construction alone does not establish failure or strictness in the corona problem.

A concrete next test is the unproved aggregate bound
\[
          \sum_i\|B(r_i\,\cdot)-B(s_i\,\cdot)\|_{2,i}^2
                       \le C d+o(1)
\]
with absolute \(C\) for one common length-\(d\) coordinate word of unrestricted dimensions, even just for alternating order. This would suffice by §5 for the corresponding correlation bound with coefficient \(\sqrt{C d}\). The individual change of law in §5 and the triangle inequality only give order \(d^2\) for this sum, and (QWC10) prevents simply charging every full-word increment to its own Haar increment up to a uniformly small additive error.
