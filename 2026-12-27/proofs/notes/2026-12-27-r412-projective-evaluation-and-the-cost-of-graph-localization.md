# R412. Projective evaluation and the cost of graph localization

27 December 2026. Endpoint. Working proof. We test analytic separation of the critical points in [R406 (VPR22)](2026-12-27-r406-variable-products-and-a-limit-of-local-replacement.md). A dimension-free positive operator estimate limits the combined amount of localization by arbitrarily many analytic columns, including tensor powers of the evaluation. This applies even when the requested lower bound is only at the critical points. Section 9 sharpens the defect exponent for analytic columns and gives a finite Blaschke counterexample to the same sharpening for positive kernels. In the other direction, a partition using lines instead of evaluation vectors improves the exponent of [R391 (UGD1)](2026-12-27-r391-uniform-graph-differences-with-one-critical-factor.md) from two to one.

For (VPR22) with \(j\) added powers, the resulting scalar graph bound for **every** opposite disk contraction is \(O_{m,\delta}(\log(2+j))\), independent of all exponents. This is also the order of the least gradient cost of the partitions specified below. The lower estimates are for localization methods. The actual scalar division cost could stay bounded.

## 1. Evaluation lines and a positive operator bound

Throughout \(B\) is a nonconstant finite Blaschke product of degree \(d\). Use [R381 (NED1)–(NED2)](2026-12-27-r381-degree-free-division-for-the-inner-derivative.md) and write
\[
 E=E_B,\quad L=EE^*=\frac{1-|B|^2}{(1-|z|^2)|O_B|},\quad
 W=E^*E/L,\quad h=\frac{(1-|z|^2)|B'|}{1-|B|^2},\quad u=1-h^2 .
\]
Here \(E\) is the model evaluation row divided by \(\sqrt{O_B}\), with \(O_B\) the zero-free part of \(B'\). The projection \(W\) is smooth up to the circle, rank one and of Hilbert–Schmidt norm one. We use ordinary area, \(\Delta=4\partial\bar\partial\), and
\[
 \Delta_h=(1-|z|^2)^2\Delta,\quad dA_h=\frac{dA}{(1-|z|^2)^2},
 \quad \mathcal G_a f=\frac1{2\pi}\int_{\mathbb D}
               \log(1/\rho(a,z))f(z)\,dA_h(z).
\]
The subscript on the first two operators denotes the hyperbolic metric. Write \(D(z,r)\) for the open pseudohyperbolic disk, \(\rho\) for its distance function, \(d_H=\operatorname{arctanh}\rho\) for hyperbolic distance, \(P_z(\xi)=(1-|z|^2)/|\xi-z|^2\) for the Poisson kernel, and \(dm\) for Haar probability. The evaluation kernel identity and the curvature identity give
\[
 \|W(z)W(w)\|=\left(\frac{1-\rho(z,w)^2}
                       {1-\rho(B(z),B(w))^2}\right)^{1/2},
 \qquad \Delta_h\log L=4u,\qquad
               4\mathcal G_a u=\log(1/L(a)).                      \tag{PLG1}
\]
The kernel norm is the absolute inner product of unit spanning vectors. The last equality uses \(L=1\) on the circle. More generally \(\mathcal G_a\Delta_h V\le\sup V-V(a)\) for a smooth bounded subharmonic function, by the centered circle mean formula on disks exhausting the unit disk.

Our main test estimate, in positive operator order, is
\[
 \boxed{\quad
       \mathcal G_a\!\left(u^2\,\frac{P_z(\xi)}{P_a(\xi)} W(z)\right)
                        \le C I_d \quad
               (a\in\mathbb D,\ \xi\in\mathbb T).
 \quad}                                                          \tag{PLG2}
\]
All constants in (PLG2) are absolute. We use operator norm for a product of projections in (PLG1)–(PLG2) and write \(|W_1-W_2|\) for Hilbert–Schmidt distance in the partition arguments. The proof uses a square on the derivative defect and the geometry of evaluation lines at widely separated distances from \(\xi\).

**One centered area estimate.** In disk coordinates centered at any point \(b\), with \(b\) at zero, one has
\[
     \int_{\mathbb D}u(z)^2\,dA(z)\le C u(0),\qquad
     u(z)\le C_r u(0)\quad (|z|\le r<1).                          \tag{PLG3}
\]
Here and below \(u\) in changed coordinates is the defect of the changed map. Postcompose by an automorphism and rotate to have \(B(z)=z v(z)\) with \(|v|\le1,\ v(0)=h(0)\). Since \(h=|v+zv'|/(1+|z|^2(1-|v|^2)/(1-|z|^2))\), Schwarz–Pick applied to \(v\) gives
\[
  1-h(z)\le 1-|v|+|z|\,|v'|+\frac{|z|^2(1-|v|^2)}{1-|z|^2}
            \le C\,\frac{1-|v|^2}{1-|z|^2}.
\]
Taking \(d\nu=\Re(1-v)\,dm\) on the circle yields
\[
 u(z)\le C\min\left(1,\int_{\mathbb T}|\zeta-z|^{-2}\,d\nu(\zeta)\right),
               \qquad \|\nu\|=1-h(0)\le u(0).
\]
This proves the compact-disk bound. Here \(v\) is regular on the closed disk.

For the area estimate use dyadic intervals in turns, including the circle. Put \(a_I=\min(1,\nu(I)/|I|^2)\), using half-open intervals. Then
\[
                       \sum_I |I|^2 a_I^2\le C\|\nu\|.
\]
Indeed stop on the first intervals with \(\nu(I)\ge |I|^2\). Their entire descendant trees, inclusive, cost at most twice their total mass. On unstopped intervals the cost \(\nu(I)^2/|I|^2\) is at most half the sum of the two children's **untruncated** costs. A first stopped child of an unstopped parent has mass at most four times its squared length, so its untruncated cost is at most four times its mass. Summing through a finite generation also costs at most a constant times the mass on the last unstopped generation. Pass to the limit.

On the Whitney box above \(I\) of depth between \(|I|/2\) and \(|I|\), the truncated potential in the preceding display for \(u\) is at most
\[
 C\sum_{J\supseteq I} b_J,\qquad
 b_J=\min(1,\nu(3J)/|J|^2).
\]
Use concentric angular enlargements of the successive ancestors, with circular convention. Points in \(3J\) outside the triple of the preceding smaller ancestor have distance at least \(c|J|\) from the point of the box, and depth supplies this bound in the first term. The sum of \(|J|^2 b_J^2\) is bounded as before by using the two neighbors and \(J\) itself. By Cauchy–Schwarz bound the square of the ancestor sum by \(C\sum_{k\ge0}(3/2)^k b_{I^{(k)}}^2\), omitting nonexistent ancestors. At generation distance \(k\) the total squared lengths of the descendants of \(J\) equal \(2^{-k}|J|^2\). Summation now proves (PLG3).

**Proof of (PLG2).** Change coordinates to \(a=0,\ \xi=1\). Under a disk automorphism the ratio of Poisson kernels transforms into the corresponding ratio in the new coordinates, \(dA_h\) is invariant, and the pulled-back projections still satisfy (PLG1) with the changed map. On \(|z|\le1/2\) boundedness of \(P_z(1)\) and the integrable logarithm suffice. Elsewhere replace \(\log(1/|z|)\) by \(C(1-|z|^2)\), thus majorizing the scalar measure by
\[
              d\mu=C u(z)^2\,\frac{dA(z)}{|1-z|^2}.
\]
Use the upper half plane coordinate \(Z=i(1+z)/(1-z)\). Up to the same absolute constant this is \(u(Z)^2 dA(Z)/|Z+i|^2\). Let
\[
 \mathcal A_k=\{2^k\le |Z|<2^{k+1},\ \Im Z>0\},\qquad
 b_k=i2^k,\qquad e_k=u(b_k)\quad (k\in\mathbb Z).
\]
By (PLG3), \(\mu(\mathcal A_k)\le C e_k\). Indeed the area Jacobian for the disk coordinate centered at \(b_k\) is \(4(2^k)^2/|Z+i2^k|^4\), comparable with \(2^{-2k}\) on the shell. The compact-disk bound in (PLG3), used in reverse, gives \(u\ge c e_k\) on the imaginary-axis segment from \(b_k\) to \(b_{k+1}\).

For \(Z\in\mathcal A_k,\ Z'\in\mathcal A_l,\ l\ge k+2\),
\[
 d_H(Z,b_k)+d_H(b_k,b_l)+d_H(b_l,Z')
                                  \le d_H(Z,Z')+C .
\]
To check this use \(\cosh d_H(U,V)=|U-\bar V|/(2\sqrt{\Im U\Im V})\). The product of the three coshes on the left is at most \(C 2^l/\sqrt{\Im Z\Im Z'}\), and the single cosh on the right is at least a constant times this latter scale by the shell separation. Since \(e^d/2\le\cosh d\le e^d\), this proves the comparison. The image distance is bounded by the length of the image of this broken geodesic. On its axial part the length decreases by at least \(c\sum_{j=k}^{l-1}e_j\) since \(1-h\ge u/2\) and the successive axial lengths are \((\log 2)/2\). The two other legs cannot increase in length. By (PLG1),
\[
            \|W(Z)W(Z')\|\le C\exp\left(-c\sum_{j=k}^{l-1} e_j\right).
\]
For a pair of nearby shells the norm is at most one. Consequently
\[
         \sup_Z\int\|W(Z)W(Z')\|\,d\mu(Z')\le C.
\]
Indeed on each side the series \(\sum e_l\exp(-c\sum e_j)\) is bounded by telescoping the exponentials, with the possible inclusion or exclusion of an endpoint costing an absolute factor as \(0\le e_j\le1\).

Choose measurable unit spanning vectors \(v_Z\) for the projections. On any finite truncation the Gram operator with kernel \(\langle v_{Z'},v_Z\rangle\) on \(L^2(\mu)\) has norm at most \(C\) by the symmetric integral bound. The analysis map \(w\mapsto\langle w,v_Z\rangle\) therefore has squared norm at most \(C\). Exhaust the shells, obtaining \(\int W\,d\mu\le CI_d\), which proves (PLG2).

## 2. Analytic columns, tensor powers and moving replacements

Let \(A(z)\) be analytic, valued in \(\mathbb C^d\otimes\mathcal H\), with \(\mathcal H\) an arbitrary finite-dimensional Hilbert space and \(A\in H^2\). By Poisson averaging of \(A\), Jensen for each fixed projection and (PLG2),
\[
 \boxed{\quad
 \mathcal G_a\left(u^2\|(W\otimes I)A\|^2\right)
    \le C\int_{\mathbb T}\|A(\xi)\|^2 P_a(\xi)\,dm(\xi).
 \quad}                                                          \tag{PLG4}
\]
The same holds with \(W^{\otimes n}\otimes I\) for any \(n\ge1\) on the corresponding space, by positive order on the first factor. Independent choices of \(n\) and the other dimensions can be made in direct sums. This includes arbitrary matrices of analytic columns with the Hilbert–Schmidt squared norm on the right. It also includes symmetric tensors by restriction. In particular a single analytic contraction into this direct sum has total right-hand side at most \(C\). There is no factor for the number of columns.

The total defect mass sampled in (PLG4) satisfies
\[
         \tfrac1{12}\log(1/L(a))
                 \le \mathcal G_a u^2\le\tfrac14\log(1/L(a)).
                                                                    \tag{PLG5}
\]
For the lower bound center the input at a point and the output at zero, writing \(B(z)=\alpha z+\beta z^2+\cdots\). Then \(|\beta|\le1-|\alpha|^2\) by Schwarz–Pick on \(B(z)/z\), and the \(z\bar z\) coefficient in \(h^2\) equals \(4|\beta|^2-2|\alpha|^2(1-|\alpha|^2)\). Thus \(\Delta_h u\ge 8u-24u^2\). Since \(u=0\) at the circle and is smooth on the closed disk (use \(h^2=|C_B|^2/L^2\)), the Green mean formula gives \(8\mathcal G_a u-24\mathcal G_a u^2\le-u(a)\). Now use (PLG1).

There are related tests for replacements and output windows. Fix \(\beta>0\). For a second nonconstant finite Blaschke product \(Q\) let
\[
       s_Q=L_Q^\beta(1-\rho(B,Q)^2)^{1/4}.
\]
For a finite list \(\Lambda\subset\mathbb D\) satisfying
\(\sup_v\sum_{\lambda\in\Lambda}(1-\rho(v,\lambda)^2)\le D_0\) put
\[
       s_\Lambda=\sum_{\lambda\in\Lambda}(1-\rho(B,\lambda)^2)^2 .
\]
If \(w_i=\|A_i\|^2\) with \(A_i\) analytic Hilbert columns and the lists or maps fixed for each \(i\), then
\[
 \begin{split}
 \mathcal G_a\left(u^2\sum_i w_i s_{Q_i}\right)
      &\le C_\beta\sup_z\sum_i w_i L_{Q_i}^\beta ,\\
 \mathcal G_a\left(h^2\sum_i w_i s_{\Lambda_i}\right)
      &\le C_{D_0}\sup_z\sum_i w_i .
 \end{split}                                                       \tag{PLG6}
\]
These tests are uniform in the choice of the analytic weights.

For the first one put
\[
 T=-\log(1-\rho(B,Q)^2),\qquad \Psi=1-\exp(-T/4).
\]
At any point normalize input and both outputs by automorphisms, using a common output automorphism, so that \(B(0)=0,\ Q(0)=t\in[0,1)\). Write \(b=B'(0),\ q=Q'(0)/(1-t^2)\). Differentiation of
\(\log|1-\bar B Q|^2-\log(1-|B|^2)-\log(1-|Q|^2)\) yields
\[
 \partial T(0)=t(q-b),\quad
 \Delta_h T(0)/4=(1-t^2)|q-b|^2+t^2(|q|^2+|b|^2)\ge(h_Q-h)^2.
\]
In particular \(|\nabla_h T|^2\le2\Delta_h T\) for \(|\nabla_h V|=(1-|z|^2)|\nabla V|\). Thus \(\Delta_h\Psi\ge e^{-T/4}\Delta_h T/8\). For \(V_Q=L_Q^\beta e^\Psi\) we have
\[
       \Delta_h\log V_Q\ge c_\beta e^{-T/4}u^2 ,
\]
since \(1-h_Q^2+(h_Q-h)^2\ge c(1-h^2)^2\). The logarithm of a nonzero analytic column's squared norm is subharmonic away from its zeros by Cauchy–Schwarz, so
\(\Delta_h(w_i V_{Q_i})\ge c_\beta w_i s_{Q_i}u^2\), extending across zeros by continuity. Sum and apply the Green inequality to obtain the first bound.

For the second take
\[
      U_\Lambda=\sum_{\lambda\in\Lambda}
                (|\phi_\lambda(B)|^2-1),\qquad
      V_\Lambda=\exp(U_\Lambda),\qquad
      \phi_\lambda(v)=(v-\lambda)/(1-\bar\lambda v).
\]
Then \(-D_0\le U_\Lambda\le0,\ \Delta_h U_\Lambda=4h^2 s_\Lambda\). Use the same argument with \(w_i V_{\Lambda_i}\).

## 3. Lower bounds, including tests only on critical points

Combine the three kinds of analytic tests into
\[
 \mathcal S=\sum_i\|(W^{\otimes n_i}\otimes I)A_i\|^2
           +\sum_j w_j s_{Q_j}+\sum_l w_l s_{\Lambda_l},
 \qquad n_i\ge1,
\]
where each family is finite of unrestricted size. Use as budget
\[
 K=\sup_z\left(\sum_i\|A_i\|^2+\sum_j w_j L_{Q_j}^\beta
                                  +\sum_l w_l\right).
\]
Fix \(0<R_0<1,\ e_0>0\). As in R406 §7 count the critical points \(c\) of \(B\) with multiplicity for which
\[
                  \sup_{z\in D(c,R_0)}\rho(B(z),B(c))\ge e_0 .
\]
Then
\[
 \boxed{\qquad
   \sup_a \sum_{c\ {\rm counted}}(1-\rho(a,c)^2)\mathcal S(c)
                 \le C_{\beta,D_0,R_0,e_0} K .
 \qquad}                                                         \tag{PLG7}
\]

To prove this first decrease all tensor powers to the first projection, retaining the other factors in the auxiliary Hilbert space. This only increases the left side. For a counted \(c\) work in disk coordinates at \(c\). There is an absolute \(r_0\in(0,1/2)\) on whose disk \(u\ge1/2\) since \(h(c)=0\), by Schwarz's lemma twice and Cauchy estimates on the centered map. On this disk the scalar projection of the row \(E\) onto the direction at \(c\) has modulus at least \(\sqrt{(1-r_0^2)L}\) by (PLG1). Divide the composed row by this nonvanishing analytic projection. Its norm is between one and \((1-r_0^2)^{-1/2}\), with norm one at \(c\). Thus submean applied to multiplication of each composed \(A_i\) by this row gives
\[
 \|(W(c)\otimes I)A_i(c)\|^2
          \le C\int_{D(c,r_0)} u^2\|(W\otimes I)A_i\|^2\,dA_h .
\]
For \(s_{Q_j}\) use submean on \(w_j L_{Q_j}^\beta\), which is subharmonic, and comparability of \(1-\rho(B,Q_j)^2\) throughout that disk by Schwarz–Pick, the triangle inequality for \(d_H\) and the formula \(1-\rho^2=1/\cosh^2 d_H\). This gives the corresponding local estimate with \(u^2 w_j s_{Q_j}\) on the right.

For the lists, \(s_{\Lambda_l}\) is likewise comparable there. A concentric annulus of radii in \([r_0/3,2r_0/3]\), of uniformly positive width, exists on which \(h\ge c_0>0\), where the bounds may depend on \(R_0,e_0\). Indeed every local normal limit of the centered maps (center both input and output) is nonconstant by the oscillation test on a fixed compact disk. Its derivative has no zeros on some closed annulus in the indicated range with positive width. Uniform convergence on that annulus and compactness prove the assertion by contradiction. Integrate the circle submean inequality for \(w_l\) over those radii. This yields the local estimate with \(h^2 w_l s_{\Lambda_l}\) on the right.

The disks \(D(c,r_0)\) have bounded overlap with multiplicities. If the count in some disk became unbounded, center the input at its center and the output at the corresponding image. A counted critical point in the disk forces nonconstancy of every local limit by the same oscillation argument in a slightly larger compact disk (the required radius can depend on \(R_0,r_0\)). Derivatives then have bounded zero count in the given disk by the argument principle on a larger circle avoiding limit zeros. On each such disk \(1-\rho(a,c)^2\le C(1-\rho(a,z)^2)\le C'\log(1/\rho(a,z))\). Summing the local bounds and using (PLG4),(PLG6) proves (PLG7).

**Consequences.** Write \(D_*=\sup_a\sum_{B'(c)=0}(1-\rho(a,c)^2)\) with multiplicity and \(M_B=1+\log(1/\inf L)\). For a family with the above oscillation test at all critical points,
\[
                           1+D_*\asymp M_B .                     \tag{PLG8}
\]
One direction follows from [R385 (BMA12)](2026-12-27-r385-optimal-averaging-into-the-model-commutant.md). For the reverse sum \(1-\rho(a,c)^2\) on the same bounded-overlap disks with \(u\ge1/2\) and apply (PLG1). In particular any uniform lower bound \(\mathcal S(c)\ge\tau>0\) on the critical points forces \(K\ge c\tau D_*\). Without the list terms and with a lower bound throughout the disk one always has \(K\ge c_\beta\tau M_B\), without the oscillation assumption, directly by (PLG4)–(PLG6) and \(\mathcal S\le K\).

A fixed positive lower length and a fixed upper distance less than one for a replacement give a fixed positive \(s_Q\). An image within a fixed radius less than one of a list gives a fixed positive \(s_\Lambda\). Thus one may require only a lower bound on the total analytic weight attaining such conditions. No separation of labels is needed. Bounds apply also to tensor tests retaining at least one evaluation projection and any additional contractive factors. On diagonal graph pairs \(B(x)=B(y)\) the columns may depend analytically on both \(x,y\) and the projection can be taken on either side, by restricting to \(x=y=z\). This tests only schemes requiring coverage there.

For a signed synthesis \(\sum_i\langle(W^{\otimes n_i}\otimes I)A_i,D_i\rangle\) with both families analytic of total squared norm at most \(K_A,K_D\), respectively, absolute value at least \(\tau\) on every counted point implies \(K_A K_D\ge c\tau^2 D_{\rm counted}^2\), where \(D_{\rm counted}\) is the corresponding packing supremum. Apply Cauchy–Schwarz twice and (PLG7) to both families, using idempotence. If the second family is merely bounded pointwise in the same squared norm, only \(K_A K_D\ge c\tau^2 D_{\rm counted}\) follows by applying (PLG7) to the first. In particular direct analytic contraction of the normalized row with a single column to a scalar of modulus at least one at these points costs at least \(c\sqrt{D_{\rm counted}}\) in column norm. This last statement uses \(E/\sqrt L\) only to measure sizes at the test points.

## 4. A gradient obstruction without a bound on overlap

Call a nonnegative density \(\sigma\) admissible at cost \(K\ge1\) if \((1-|z|)\sigma\le K\) and \(\int_{S_I}\sigma dA\le K|I|\) on all tents of depth the normalized arc length \(|I|\), including the full disk. Let \((\theta_i)\) be any finite smooth nonnegative disk partition of unity with \(\sum_i|\nabla\theta_i|\) admissible at cost \(K\). On each support in the open disk require one of the following conditions, with common fixed positive thresholds \(\lambda,\eta\).

1. For some unit column \(v_i\), \(|Ev_i|^2\ge\lambda L\).
2. For a replacement as in §2, \(s_{Q_i}\ge\eta\).
3. For a list as in §2, \(s_{\Lambda_i}\ge\eta\).

Then
\[
                             K\ge c M_B                           \tag{PLG9}
\]
if either no lists are used, or \(B\) has the oscillation bound of §3 at every point of the disk. The constant may depend on the fixed thresholds, \(\beta,D_0\) and in the latter case \(R_0,e_0\). It is independent of the overlap. This extends the bounded-overlap obstruction for uniformly nonconstant maps in R406 §7.

For the first type take \(V_i=\log L-\log|Ev_i|^2\). It is smooth near the support, has \(\Delta_h V_i=4u\), and both \(|V_i|\) and \(|\nabla_h V_i|\) are bounded there. To see the derivative bound use \(|Ev_i|^2/L=v_i^* W v_i\) and
\[
        |\nabla W|^2=\Delta\log L,\qquad
        |\Delta W|\le 2\Delta\log L                               \tag{PLG10}
\]
in Hilbert–Schmidt norm. Indeed in unitary coordinates at any point divide the row by its first component to write \((1,g)\) locally with \(g=0\) at the point. There \(\Delta\log L=4|g'|^2\). The off-diagonal entries of \(W\) have derivatives from \(g,g^*\) alone, giving the asserted gradient identity. The Laplacian is block diagonal with blocks \(-4|g'|^2\) and \(4(g')^*g'\).

For the second and third types take respectively \(V_{Q_i}\) and \(V_{\Lambda_i}\) from §2. Their Laplacians are bounded below on the supports by \(c u^2,\ c h^2\), respectively. The functions and their hyperbolic gradients are bounded there. For the second use \(L_Q\ge\eta^{1/\beta}\), the Schur row formula for \(L_Q\), the centered Cauchy estimate and the formulas for \(T\). For the third use
\(|\nabla_h|\phi_\lambda(B)|^2|\le 2(1-|\phi_\lambda(B)|^2)\) and sum.

For these choices we claim
\[
                     \mathcal G_a\sum_i\theta_i\Delta_h V_i
                                      \le C(1+K).                 \tag{PLG11}
\]
Change coordinates so \(a=0\). The transformed gradient sum \(\widetilde\sigma\) has \((1-|z|)\widetilde\sigma\le C K\), and \(\int\widetilde\sigma dA\le CK\). Indeed the last integral in the original coordinates tests the original density against \((1-|a|^2)/|1-\bar a z|^2\), bounded by summation over doubled tents starting at depth \(1-|a|\). On the radius-\(r\) disk put \(J=\log(r/|z|)\) and integrate by parts to get
\[
 \int J\sum_i\theta_i\Delta V_i\,dA
 =\int J\Delta\left(\sum_i\theta_i V_i\right)dA
   +\int\nabla J\cdot\sum_i V_i\nabla\theta_i\,dA
   -\int J\sum_i\nabla\theta_i\cdot\nabla V_i\,dA .
\]
Products on the supports extend smoothly by zero where necessary. The formula follows by integrating the divergence of \(V_i\nabla\theta_i\), with zero boundary term at the circle and vanishing inner term on shrinking circles. The first integral on the right is bounded by the circle mean identity. The others cost \(O(K)\) since \(|\nabla J|=1/|z|\) and \(J/(1-|z|)\) are bounded off the centered half disk and have integrable singularities within it. Pass to \(r\uparrow1\) by nonnegativity on the left.

Without lists, (PLG11) dominates \(c\mathcal G_a u^2\), proving (PLG9) by (PLG5). With lists it dominates \(c\mathcal G_a\min(u^2,h^2)\). Where \(h\ge1/2\), this minimum is at least \(u^2/4\). At each \(z\) with \(h(z)\le1/2\), under the uniform oscillation assumption,
\[
                \int_{D(z,1/2)}\min(u^2,h^2)\,dA_h\ge c'>0.
\]
Otherwise a subsequential centered limit would be nonconstant, have derivative modulus at most \(1/2\) at zero, and satisfy \(h\in\{0,1\}\) throughout the half disk, impossible. Integrate this inequality against \(\log(1/\rho(a,z))\) for \(\rho(a,z)\ge3/4\). The logarithm there is comparable with its values across \(D(z,1/2)\) by the distance triangle inequality. Interchanging the integrals gives a bound by \(C\mathcal G_a\min(u^2,h^2)\), since fixed-radius disks have bounded hyperbolic area. The excluded centered disk costs an absolute constant for \(u^2\). Thus (PLG5) again gives (PLG9).

## 5. Improving the upper bound for scalar graph division

Fix \(m\ge1,\ 0<\delta<1\), write \(A=A(\mathbb D^2)\), and let \(F\in A^{1\times m}\) satisfy \(\delta\le |F|\le1\) in Euclidean norm on the **closed bidisk**. Take \(B=B(x)\) as above and any disk algebra contraction \(t=t(y)\). For \(0<p\le1\) and \(f\in A\) with \(|f(x,y)|\le L(x)^p\) there exist \(G\in A^m,\ H\in A(\mathbb D^3)\), with \(H\) polynomial in the last variable, such that
\[
 \boxed{\begin{aligned}
        f&=FG+H(x,y,t(y))-H(x,y,B(x)),\\
        \|G\|_\infty+\|H\|_\infty&\le C_{m,\delta}/p.
 \end{aligned}}                                                   \tag{PLG12}
\]
Taking \(p=1/M_B\) and rescaling gives cost \(C_{m,\delta}M_B\) for **every** \(f\) in the closed unit ball of \(A\). By R385 (BMA12) this is at most \(C'_{m,\delta}(1+D_*)\). As in R391 §8 one can evaluate the identity in the scalar functional calculus on the finite-cover model to obtain commuting analytic matrix right inverses at the same cost. The angular decomposition there also applies with the same cost.

We give the changes to the proof of R391 and specify the inputs to its unchanged analytic steps. Put \(q=p/3\) and use
\[
            V=L^q,\quad U=(V,VW),\quad \mu=q^{-1}\Delta V.
\]
The Euclidean and Hilbert–Schmidt derivatives satisfy
\[
 \Delta V=qV\Delta\log L+|\nabla V|^2/V,\qquad
 |\nabla U|^2+|\Delta U|\le C\mu,\qquad
                  |\nabla\sqrt V|^2\le q\mu/4 .                  \tag{PLG13}
\]
Use (PLG10), \(V\le1\) and \(2|\nabla V||\nabla W|\le|\nabla V|^2/V+V|\nabla W|^2\) for the mixed term. Thus \((1-|x|)\mu(x)dA(x)\) is Carleson at cost \(C/q\) by the bounded subharmonic estimate of R381 §2. For Brownian motion started anywhere in the disk and stopped at circle exit the expected number of disjoint time intervals with increments of \(U\) of norm at least \(s\), \(0<s\le1\), is at most \(C/(q s^2)\). This includes intervals selected after seeing the path. Indeed the mean integral of \(\mu\) along the path is at most \(2/q\) by the generator \(\Delta/2\) and \(0\le V\le1\). At each successive first displacement \(s/3\) restart the count. The squared displacement before this stop has Laplacian at most \(C\mu\) by (PLG13). Sum the stopped mean identities, truncating the number of stops first, and use that every interval as stated contains a completed stop after its left endpoint and through its right endpoint. This is the proof of R391 (UGD4) with the new potential.

**Boxes and marks.** Use the boxes of R391 §3 in angular turns and depth \(v=1-|x|\), for dyadic bases of length \(l\le1/16\),
\[
 Q_I=I\times[l/2,l],\quad T_I=4I\times[l/8,2l],\quad
 T_I^+=6I\times[l/16,3l].
\]
Use closed boxes in suprema. Let \(x_I\) be the midpoint at depth \(3l/4\), \(R_I=\sup_{T_I} L\). Choose a small absolute \(e>0\) as in §6, then \(\kappa=e/100\). Say \(I\) is good if
\[
                  \inf_{T_I} V\ge0.9 R_I^q,\qquad
                  \operatorname{osc}_{T_I} W\le\kappa .
\]
For every bad interval
\[
                     \int_{T_I^+}\mu\,dA\ge c R_I^q.             \tag{PLG14}
\]

To check (PLG14), suppose the ratio on the left to \(R_I^q\) tends to zero on examples, allowing \(q\) to vary. Set \(v_0=V/R_I^q\). Rescale lengths by \(l\). All the rectangles have fixed comparable dimensions with uniform smooth polar coordinate changes, and the smaller rectangle has a fixed margin in the larger. By (PLG13) and scaled Poincaré, \(\sqrt{v_0}\) differs from its average over the larger rectangle by \(o(1)\) in scaled \(L^2\). The average is at most \(1+o(1)\) by comparison on \(T_I\), and at least \(1-o(1)\) by the submean inequality at a maximizer on \(T_I\) since \(\sqrt{v_0}\) is subharmonic. The same submean inequality gives \(\sup\sqrt{v_0}\le 1+o(1)\) on any intermediate rectangle still at a fixed margin from the outer boundary.

Also \(\int_{T_I^+}v_0\Delta\log L\,dA=o(1)\). Throughout \(T_I^+\), \(l^2\Delta\log L\) is comparable with \(u\) by (PLG1). Therefore \(u\) tends to zero in scaled \(L^1\), using \(v_0\to1\) in scaled \(L^1\). It tends to zero uniformly on an intermediate rectangle by the local comparisons of (PLG3), since every point there has a fixed-radius pseudodisk in the larger rectangle. This gives \(\operatorname{osc}_{T_I} W=o(1)\) by (PLG10). Finally \(l^2\Delta\log v_0=q l^2\Delta\log L=o(1)\) uniformly on the intermediate rectangle. Apply Harnack with a vanishing error to the nonnegative function \(\sup_{\rm intermediate}\log v_0-\log v_0\), whose value at the maximizer in \(T_I\) is \(o(1)\). Explicitly, on a disk of radius \(c l\) in the intermediate region its harmonic extension from the boundary differs by \(o(1)\) by comparison with a constant times the quadratic disk potential. The positive harmonic Harnack estimate on half disks thus propagates the small value across \(T_I\) by a uniformly bounded chain. Hence \(\inf_{T_I}v_0\to1\), contradicting badness.

Mark all starting intervals of length \(1/16\). With \(P\) the last marked proper ancestor of \(I\), mark \(I\) if \(P\) or \(I\) is bad, or if
\[
              |W(x_I)-W(x_P)|>e\quad\text{or}\quad
                               R_I^q>2 R_P^q .
\]
Assign \(Q_I\) to its latest mark, including itself. We claim
\[
               \sum_{\substack{I\subseteq J\\ I\ {\rm marked}}}
                       |I|R_I^p\le C |J|/q                       \tag{PLG15}
\]
for all dyadic \(J\). First marks inside \(J\) are disjoint. Bad marks obey this estimate by (PLG14), bounded overlap of \(T_I^+\), \(R_I^p\le R_I^q\) and the Carleson estimate in an enlarged tent. For good children \(I\) of a bad mark \(P\), \(0.9 R_I^q\le V(x_I)\le R_P^q\) since \(x_I\in T_P\), so their combined cost is bounded by \(C |P|R_P^p\).

For two remaining consecutive marks \(P,I\) inside \(J\), both good, and any \(a\in Q_P,\ b\in Q_I\),
\[
                       |U(a)-U(b)|\ge c e R_I^q .
\]
The test on sizes gives this in the first entry when \(R_I^q>2 R_P^q\). Otherwise the two projections differ by at least \(e-2\kappa\), so use
\(V(b)|W(b)-W(a)|\le |V(b)W(b)-V(a)W(a)|+|V(b)-V(a)|\).
For \(|J|\le1/16\) start Brownian motion at \(x_J\) and take first hits of circles at the center depths for \(P\) and \(I\). The event of hits above their respective middle halves and exit above \(I\) has probability at least \(c|I|/|J|\), by the same Poisson estimate as R391 §3. From a hit over the ancestor of length \(s\) to a descendant circle of length at most \(s/2\), the radial gap is at least \(3s/8\) and all distances to the descendant subarc are \(O(s)\), giving density at least \(c/s\). The exit step costs a fixed factor. Use the strong Markov property, omitting the first transition when \(P=J\). Successful events correspond to nested \(I\)'s by their exit condition, with disjoint time-segment interiors because each pair is consecutive in the marking order. For \(2^{-k-1}<R_I^q\le2^{-k}\) the expected count is thus at most \(C2^{2k}/q\) by (PLG13) and the displacement estimate. Multiply by \(2^{-3k}\ge R_I^p\) and sum the geometric series. Larger testing intervals follow by summing the starting tents. This proves (PLG15).

## 6. Injective charts and completion of (PLG12)

Use the smoothing of R391 §4 with a fixed sufficiently small constant in the smoothing radius \(c v\). In addition to membership in \(T_I\), each point in the smoothed support from \(Q_I\) has its closed pseudodisk of some fixed absolute radius \(r>0\) contained in \(T_I\). This follows from the angular and radial margins in the box definitions, since the depth is comparable with \(l\) and the radii are bounded below away from zero. Fix this radius before choosing \(e\) in §5.

Here are the inputs and bounds for that smoothing. The cells before smoothing are the tent of a mark minus the disjoint tents of its next marks. Smoothing by a common nonnegative compactly supported normalized mollifier in angular turns and depth gives bounded overlap and derivative sum \(O(1/v)\). For each individual label its derivative is admissible at absolute cost by the edge estimate of R391 §4. The neighborhoods of the sides and tops have widths \(O(v)\). Inside a testing tent of length \(s\), bases of length at most \(2s\) each cost at most a constant times their length, and the relevant disjoint bases lie in a fixed enlargement of the testing arc. Longer bases contribute only sides with boundedly many distinct endpoints in that enlargement by the dyadic grid. The parent tent contributes by the same bounds.

Use the two cutoffs of R391 §4, removing depths at least \(1/32\) and at most \(\tau_0\), with transitions respectively in \([1/64,1/32]\) and \([\tau_0,2\tau_0]\) for \(0<\tau_0<1/512\). Only finitely many labels remain. For a good label \(P\) and every contributing \(I\) we have
\[
  \sup_{T_I}|W-W(x_P)|\le e+\kappa,\qquad
  \sup_{T_I}L^p\le 8R_P^p .
\]
For a bad label only its own box contributes and \(L^p\le R_P^p\). The weighted gradient sum is admissible at cost \(C/q\) by (PLG15). Indeed in a testing tent of length \(s\), labels of length at most \(8s\) cost in total at most \(C\sum_P |P|R_P^p\) on a fixed enlargement of the arc, by the individual estimate. Cover the enlargement by boundedly many comparable dyadic arcs, using the full circle if necessary. Only boundedly many longer labels occur there. All contributing boxes have length at most \(3s\). Group them by their common-length ancestors of length in \([3s,6s]\), or at starting length if smaller. Only boundedly many groups occur. Within each, any label strictly above that ancestor must be the ancestor's latest mark. The two radial cutoff gradients have absolute admissible cost after summation by the original partition identity.

Refine bad labels by smooth local grids of mesh \(c_{m,\delta}|P|\), and supply the central and outer missing radial weights by grids of fixed sufficiently small mesh and mesh \(c\tau_0\) respectively, exactly as in R391 §4. Each refined support has a bounded holomorphic inverse of \(F\) on a neighborhood times the full other disk by freezing an \(x\)-value, taking a disk inverse in \(y\) and dividing by its pairing. Choose \(\tau_0\) small enough by uniform continuity of this particular \(F\) and of \(W\) up to the circle. All grid supports can have oscillation of \(W\) below \(1/10\), by (PLG10) on the first two types and by this last choice on the outer strip. The extra gradient cost on bad labels is at most \(C_{m,\delta}|P|R_P^p\) per label, and these supports meet the testing tent only at lengths \(O(s)\). The outer strip derivative sum \(O(1/\tau_0)\) is admissible at absolute cost. Hence the resulting smooth partition \((\theta_i)\) has overlap at most \(N=N(m,\delta)\), and
\[
             L^p\sum_i|\nabla\theta_i|
                        \text{ is admissible at cost }C_{m,\delta}/q.
                                                                    \tag{PLG16}
\]
Each good label retains its individual absolute derivative estimate and compact support. Put \(b=1/(8N)\) and use \(\omega_i=\psi(\theta_i)/\sum_j\psi(\theta_j)\) for a smooth cutoff in \([0,1]\) zero through \(2b\) and one from \(4b\) onward. The denominator is at least one, (PLG16) persists and \(\operatorname{supp}\omega_i\subset\{\theta_i>b\}\).

**Charts.** For a good label \(P\), \(a=x_P\), take
\[
  \mathcal U=\{x:\ \sup_{z\in\overline{D(x,r)}}
                                   |W(z)-W(a)|<4e\}.
\]
This open set contains the compact support of its \(\theta_i\) by the margin above. Normalize the row \(E\) in coordinates with first direction \(E(a)/\sqrt{L(a)}\), dividing by the first entry to write \((1,g)\). This entry is nonzero throughout the open disk by (PLG1). Then
\[
             |W(z)-W(a)|^2=\frac{2|g(z)|^2}{1+|g(z)|^2}.
\]
For \(x\in\mathcal U\) this gives \(|g|\le C e\) throughout \(D(x,r)\). Cauchy's estimate after centering at \(x\) gives \((1-|x|^2)|g'(x)|\le C e/r\), so \(u(x)\le C(e/r)^2\) by (PLG1) and \(\Delta\log(1+|g|^2)\le4|g'|^2\). Choose \(e>0\) sufficiently small in terms of the fixed \(r\) to force \(h>2/3\) there, and \(1-(8e)^2/2>0.95\).

Each component of \(\mathcal U\) is simply connected. For any Jordan curve inside it the projective bound holds strictly and uniformly on the closed \(r\)-disks centered along the curve. On the interior of the curve it holds by the maximum principle on \(g\). For an interior point \(x\) and a point \(z\) of \(\overline{D(x,r)}\) outside the Jordan region, a hyperbolic geodesic from \(x\) to \(z\) meets the curve at a point \(x'\) with \(\rho(x',z)\le r\). Thus the same strict uniform bound holds on the whole closed disk, and the Jordan interior lies in the component.

For any two chart points, even in different components,
\[
 \frac{1-\rho(x,x')^2}{1-\rho(B(x),B(x'))^2}
    =1-|W(x)-W(x')|^2/2>0.95 .
\]
If the images agree for distinct points, this forces \(\rho(x,x')\le\sqrt{0.05}\), whereas removing the two zeros of \(\phi_{B(x)}\circ B\) gives \(h(x)\le\rho(x,x')\), impossible. Hence \(B\) is injective and unbranched throughout the chart. This verifies R391 (UGD9). The conditions of its (UGD10) are now satisfied. On \(V_1=B(\mathcal U)\) with inverse \(\lambda\), the cutoff \(\Theta=\theta_i\circ\lambda\) extended by zero has compact support and uniformly admissible gradient. Indeed the derivative transforms by \(1/h\) in the hyperbolic metric, and the Poisson test of the gradient at each \(B(x_0)\) is bounded by the original test at \(x_0\) by changing variables and using the last ratio. Tests centered on \(V_1\) suffice by using the maximal dyadic subintervals in the testing arc whose upper Whitney boxes meet \(V_1\), as in (UGD10). The components of \(V_1\) and \(t^{-1}(V_1)\) are simply connected, the latter by the argument principle on Jordan interiors. This step is used for the disk corona theorem and is why the radius condition was included in \(\mathcal U\).

**Analytic steps.** Apply R391 §6 (UGD11)–(UGD14) on each good label with this \(V_1,\lambda,\Theta,b\). It uses the disk inverse of \(F(\lambda(t(y)),y)\) on \(t^{-1}(V_1)\), Borel tube extensions (UGD2) and the two cutoffs of \(\Theta\) with separated transitions. Their costs are uniform by the individual gradient bound just proved. This gives uniformly bounded holomorphic \(G_i(x,y),D_i(x,y,v)\) on \(\theta_i(x)>b\) times the other disks, satisfying
\[
             FG_i=1+D_i(x,y,B(x)),\qquad D_i(x,y,t(y))=0.
\]
The last-variable continuation through the circle there holds for each label since the transported cutoffs have compact support. This includes the separate construction there for constant unimodular \(t\). On each frozen label use the inverse with \(D_i=0\).

Multiply each pair by \(f\omega_i\) and sum, denoting the resulting functions by \(G_0,D_0\). Their \(\bar\partial_x\) derivatives \(u_0,d_0\) are dominated by \(C_{m,\delta} L^p\sum|\nabla\omega_i|\) by the hypothesis on \(f\). At each integration point \(a\) choose a Borel disk inverse \(V_a(y)\) of \(F(a,y)\) with the uniform bound of R391 §2. The data for the common Jones correction in \(x\), suppressing \(y\), are
\[
 \begin{split}
 \widetilde u(a,x)&=V_a d_0(a,B(x))+
             (F(x)V_a)u_0(a)-V_a(F(x)u_0(a)),\\
 \widetilde d(a,x,v)&=(F(x)V_a)d_0(a,v).
 \end{split}
\]
They match the derivatives at \(x=a\), since \(F(a)u_0(a)=d_0(a,B(a))\), and satisfy \(F(x)\widetilde u(a,x)=\widetilde d(a,x,B(x))\) and \(\widetilde d(a,x,t)=0\). Subtraction of their kernel integrals as in R391 (UGD15) gives the identity of (PLG12) by the holomorphic parameter rule there. The bound is \(C_{m,\delta}/q\) by (PLG16), the only varying cost. The continuation in the last variable remains bounded for each instance by finiteness of the labels, using the same kernel independent of that variable and a possibly instance-dependent multiple of the same density.

Finally use the dilation and polynomial approximation of R391 §7. Comparing \(r t(y)\) with \(t(ry)\) and \(r B(x)\) with \(B(rx)\) as \(r\uparrow1\) costs an error tending uniformly to zero by the instance-dependent last-variable derivative bound. Approximate the dilated last-variable function by a polynomial with algebra coefficients, and absorb the remaining error into \(G\) at cost at most one using an individual algebra inverse of \(F\). The latter exists by the closed gap and the maximal ideal space of the bidisk algebra. This order of choices proves (PLG12), with no uniform degree or dilation requirement.

Taking \(p=1/M_B\) also gives a partition in (PLG9) of cost at most \(C M_B\) using only type 1 with \(\lambda=1/2\). Indeed \(L^p\ge e^{-1}\) and each good or refined support lies in the indicated directional chart. To see that this upper constant can be absolute fix \(m=1,\delta=1/2,F=1\) just for the partition construction. Together with (PLG9) this gives matching orders for the minimum gradient cost with only these evaluation charts, for every \(B\).

## 7. Matching analytic weights for the projective test

The loss in (PLG4)–(PLG5) for lower bounds throughout the disk is sharp in the following sense. There are finitely many scalar analytic weights \(a_i\), \(|a_i|\le1\), and fixed unit columns \(v_i\in\mathbb C^d\), such that
\[
 \boxed{\quad
       \sup_z\sum_i |a_i(z)|^2\le C M_B,\qquad
       \inf_z\max_i |a_i(z)|^2\,\|W(z)v_i\|^2\ge c>0.
 \quad}                                                          \tag{PLG17}
\]
Take \(A_i=a_i v_i\) to compare with (PLG4). These columns even have a single large summand at each point. We prove the assertion without an interpolation theorem.

Use the dyadic marks of §5 at \(p=1/M_B\), so the unweighted packing
\[
                \sum_{P\subseteq J,\ P\ {\rm marked}}|P|
                       \le K_0 |J|,\qquad K_0=C M_B\ge1
\]
holds by (PLG15). Keep the original boxes without smoothing, all the way to the boundary. To use a finite family, at a sufficiently small common terminal size \(s_0\) put a mark on **every** interval of that size, increasing the packing constant by at most one, and give that mark all descendants. Choose \(s_0\) so the oscillation of \(W\) on each terminal tent is below \(1/10\). Use this finite system henceforth and enlarge \(K_0\) accordingly. For each mark \(P\) take \(v_P\) spanning \(W(x_P)\). Every box \(Q_I\) of its label satisfies \(\|W(z)v_P\|\ge c\) there. For a good nonterminal label this follows from the oscillation tests, and for a terminal label from the choice of size. In a bad nonterminal box use (PLG1) and \(\sup_{z\in Q_P}\rho(z,x_P)\le r_*<1\), by the comparable depths and angular diameters.

For \(\xi\in\mathbb T\) put, with distance in turns,
\[
   b_I(\xi)=\left(1+\frac{\operatorname{dist}(\xi,I)}{|I|}\right)^{-2},
   \qquad T_s(\xi)=\sum_{P\ {\rm marked},\,|P|\le s} b_P(\xi),
\]
and choose the positive boundary weight
\[
   \psi_P(\xi)=\sup_{\text{boxes }I\text{ with label }P}
                            b_I(\xi)\exp(-T_{|I|}(\xi)/K_0).
\]
In this supremum omit all boxes smaller than \(s_0\), so a terminal label has just its own term. We use the whole terminal tent for the lower bound below.

For every \(\xi\),
\[
                          \sum_P\psi_P(\xi)\le C K_0.             \tag{PLG18}
\]
Choose a maximizing box \(I_P\) of each label. Group them by \(j K_0\le T_{|I_P|}<(j+1)K_0\), \(j\ge0\). In a nonempty group let \(s\) be the largest chosen length. The terms with \(|P|\le s\) have total \(b_{I_P}\) at most \(T_s<(j+1)K_0\) by nesting. For the other terms take the ancestors \(J\) of \(I_P\) of length \(s\). They are distinct for distinct such \(P\), because a label coming strictly from above \(J\) must be the last mark at \(J\). Thus their total \(b_{I_P}\) is at most \(\sum_{|J|=s} b_J\le C\), by summing inverse squares along the grid. Multiply by \(e^{-j}\) and sum. This proves (PLG18).

For \(z\in Q_I\),
\[
      \int P_z\log b_I\,dm\ge-C,\qquad
      \int P_z T_{|I|}\,dm\le C K_0.                              \tag{PLG19}
\]
The first follows by integrating the logarithm against the Poisson bound of scale \(|I|\). For the second, \(b_P\le C |P|P_{x_P}\). Convolution with \(P_z\), for \(|P|\le|I|\), bounds the contribution by
\[
        C\,\frac{|P|}{|I|}\left(1+
               \frac{\operatorname{dist}(\arg z,\operatorname{mid} P)}
                    {|I|}\right)^{-2}
\]
using angular turns for both arguments. This follows also by the Poisson convolution identity, whose resulting radial parameter is \(|z|\,|x_P|\). Sum on doubled arcs about the direction of \(z\), starting at \(|I|\), by the mark packing. It gives total lengths at most \(C K_0\,2^k|I|\) on arcs of length \(2^k|I|\), since contributing bases have length at most \(|I|\) and can be covered with their arcs by a bounded number of comparable dyadic intervals. For an entire terminal tent the first bound in (PLG19) still holds by Poisson decay off the base arc, and the second even holds pointwise on the boundary since \(T_{s_0}\) is just a single grid sum.

Take the outer functions \(a_P\) with \(|a_P|^2=\psi_P\) on the circle, equivalently \(\log|a_P(z)|^2=\int P_z\log\psi_P\,dm\). The boundary weights are positive continuous for this finite construction. Jensen and (PLG18) give the upper bound, and (PLG19) gives \(|a_P|\ge c'>0\) on every box of label \(P\), including the whole terminal tent. Add one constant weight with \(v\) spanning \(W(0)\) for the central region \(|z|\le1-1/16\), using (PLG1) again. This proves (PLG17). If desired one can take disk algebra weights by uniform approximation of each log modulus on the circle by real trigonometric polynomials and exponentiating their analytic completions, rescaling down by a common absolute constant.

## 8. Size of the estimates on (VPR22)

Write \(B(z)=z\prod_{i=1}^j\phi_{\beta_i}(z^{n_i})\) with \(\beta_i=1-1/n_i\). For all positive integer choices,
\[
 \inf L_B\ge c(1+j)^{-2},\qquad
 L_B(0)\le(1+j/2)^{-1},\qquad
                    M_B\asymp\log(2+j).                          \tag{PLG20}
\]
The second assertion follows as in R406 §8 from \(|B'|\ge1+j/2\) on the circle and the zero at zero. For the first it is useful to remove the common input derivative **before** estimating tails. At \(a\in\mathbb D\), since the zero-free factor \(O_B\) has boundary modulus \(|B'|\), one has
\[
 \log(1/L_B(a))=
 \int_{\mathbb T}\log\left[
 \frac{1-|a|^2}{1-|B(a)|^2}
 \left(1+\sum_{i=1}^j
       \frac{n_i(1-\beta_i^2)}{|1-\beta_i\zeta^{n_i}|^2}\right)\right]
                                                   P_a(\zeta)\,dm(\zeta).
\]
The prefactor is at most one. With \(n=n_i,\ \beta=\beta_i\), each summand including the prefactor is bounded by
\[
                      C\,\frac{|1-\beta a^n|^2}{|1-\beta\zeta^n|^2}.
\]
For \(|a|^n\le1/4\) use \(n(1-\beta^2)\le2\). Otherwise factor out the displayed ratio and observe that the remaining coefficient is
\[
          \frac{n(1-|a|^2)}{1-|a|^{2n}}\,
          \frac{1-|\phi_\beta(a^n)|^2}{1-|B(a)|^2}\le16
\]
by the geometric sum and the product structure. Under \(P_a\,dm\) the variable \(\zeta^n\) has Poisson law at \(v=a^n\), by its moments. Write it as \((v+\xi)/(1+\bar v\xi)\) with \(\xi\) Haar. The unsquared ratio is then
\[
         \frac{|1+\bar v\xi|}{|1-\overline{\phi_v(\beta)}\xi|}.
\]
Thus each weighted summand \(Y_i\) has tail at most \(C t^{-1/2}\) for \(t\ge1\), by the angular length of \(\{|1-\bar b\xi|<r\}\), which is \(O(r)\) uniformly for \(|b|\le1\). This also holds for the initial summand from the factor \(z\). No independence is needed. Integrating the individual tails up to \(t\) gives
\[
      \mathbb P\left(\sum_{i=0}^jY_i>t\right)
       \le\sum_{i=0}^j\mathbb E\min(1,Y_i/t)\le C(1+j)t^{-1/2}.
\]
Integrating the minimum of one and this bound against \(dt/t\) on \([1,\infty)\) bounds the mean positive logarithm by \(2\log(1+j)+C'\). This proves (PLG20).

In fact if \(n_{i+1}\ge2 n_i\), which can be imposed during the choices in R406 §8, then \(L_B(0)\asymp (1+j)^{-2}\). For large \(j\) take the last \(\lfloor j/2\rfloor\) indices. There \(n_i\ge j\), so for \(1\le t\le j\) each event
\[
             A_i=\{\xi=e^{2\pi i s}:\ \|n_i s\|_{\mathbb R/\mathbb Z}
                                                  \le 1/(4t)\}
\]
implies \(|B'(\xi)|\ge c t^2\) by the angular derivative formula. The events have common probability \(p_0=1/(2t)\) under Haar measure. For \(i<l\) the intersection has probability at most \(p_0^2+C p_0 n_i/n_l\). On each of the \(n_i\) arcs of \(A_i\), complete periods of \(A_l\) contribute their exact proportion, while either partial period contributes at most \(p_0/n_l\). Thus the count has variance at most \(C j p_0\) by the geometric ratios. Its mean is at least \(c j p_0\), so \(\mathbb P(|B'|<c t^2)\le C t/j\). Integrating the negative part of \(\log(|B'|/(c j^2))\) with \(t=j e^{-s/2}\), using \(|B'|\ge1\) once \(t<1\) and \(c\le1\), gives \(\int\log|B'|\ge2\log j-C\). This is the claimed refinement by \(B(0)=0\).

For the choices in R406 satisfying (VPR23), every point has the fixed oscillation bound. Therefore \(D_*\asymp\log(2+j)\) for large \(j\) by (PLG8). In particular (PLG7) and (PLG17) give matching logarithmic orders for the least **squared column budget** for projective coverage even if coverage is requested only at the critical points. The same lower order holds if mixed with the replacement and window tests of §2. By (PLG9),(PLG16) the least admissible gradient cost of the specified partitions allowing evaluation charts with \(\lambda=1/2\) is also comparable with \(\log(2+j)\). In contrast, (PLG12) is only an **upper** bound of this order for graph division, for every \(t\), in particular \(t=B\).

## 9. Removing a power of the defect for analytic columns

There is a distinction between the positive kernel estimate and the analytic test. In fact
\[
 \boxed{\quad
 \mathcal G_a\left(u\|(W\otimes I)A\|^2\right)
    \le C\int_{\mathbb T}\|A(\xi)\|^2 P_a(\xi)\,dm(\xi)
 \quad}                                                          \tag{PLG21}
\]
with the hypotheses of (PLG4). All the tensor consequences hold by the same positive order. Yet replacing \(u^2\) by \(u\) in (PLG2) is false. The extra argument for (PLG21) uses analyticity before passing to boundary weights.

**Proof of (PLG21).** Center at \(a=0\), pulling back the row, projections and column by the input automorphism. As in §1 only (PLG1) and local holomorphic frames for the row are required, and the centered column has squared Hardy norm equal to the integral on the right. Suppress the auxiliary identity on the projections. For each angle \(\xi\), along \(z=r\xi\), the distance comparison on a single geodesic yields
\[
   \|W(r\xi)W(s\xi)\|\le
    2\exp\left(-\tfrac12\int_r^s u(t\xi)\frac{dt}{1-t^2}\right)
                                                  \quad(0<r<s<1).
\]
Thus on this ray
\[
                  \int_0^1 u(r\xi)W(r\xi)\frac{dr}{1-r^2}\le C I_d
                                                                    \tag{PLG22}
\]
by the same symmetric Gram bound as §1, now integrating an exponential against its cumulative measure. This bound applies directly to the boundary vector \(A_*(\xi)\) at that angle. We need to control the interior values \(A_r(\xi)=A(r\xi)\).

It suffices to prove the estimate for analytic polynomials after centering, by Hardy approximation and Fatou. For each such column put \(X=u W A\) and
\[
         E_0=\int_{\mathbb T}\int_{1/2}^1
             u(r\xi)\|W(r\xi) A_r(\xi)\|^2\frac{dr}{1-r}\,dm(\xi).
\]
This is finite for each instance by smoothness up to the circle and \(u=0\) there. We claim
\[
 \int_{1/2}^1\left(\|X_r\|_2^2+(1-r)^2\|\partial_\theta X_r\|_2^2\right)
                         \frac{dr}{1-r}
                  \le C(E_0+\|A\|_{H^2}^2),\qquad \xi=e^{i\theta}.
                                                                    \tag{PLG23}
\]
For the derivative estimate fix a center \(z\). On \(D(z,1/4)\) write \(W=e^*e/|e|^2\) with \(e\) the original analytic row divided by its scalar component in the unit direction at \(z\). Then \(1\le |e|\le C\) by (PLG1), and \(e A\) is analytic there with norm comparable with \(\|W A\|\). Moreover \(|\nabla_h u|\le4u\). Indeed in the expansion used in (PLG5) the gradient norm at the center equals \(4|\alpha\beta|\le4(1-|\alpha|^2)\). The derivative of \(e^*/|e|^2\) at the center is bounded in the hyperbolic metric by the Cauchy estimate on \(e\). Using \(X=u(e^*/|e|^2)(eA)\), and the local square mean estimate on both value and derivative of the analytic \(e A\), gives
\[
        |\nabla_h X(z)|^2\le C u(z)^2
                     \int_{D(z,1/4)}\|W A\|^2\,dA_h .
\]
This argument uses only dimension-free Hilbert space Cauchy estimates. Integrate over \(r\ge1/2\) against \(dr\,dm/(1-r)\), comparable there to \((1-|z|)dA_h(z)\). The depth and \(u\) are comparable within these disks by (PLG3), so Fubini bounds the result by \(C E_0\) plus the contribution of a compact interior annulus, at most \(C\|A\|_{H^2}^2\). This proves (PLG23) since \(|X|\le\sqrt u\|W A\|\).

By the definition of \(X\), \(E_0\) is the integral of \(\langle X_r,A_r\rangle\) with this same radial and angular measure. Replacing \(A_r\) by \(A_*\) makes the integral at most \(C\sqrt{E_0}\|A\|_{H^2}\) in absolute value by Cauchy–Schwarz and (PLG22). For the difference, if \(A=\sum_n A_n z^n\), Parseval and Cauchy–Schwarz bound the absolute value by
\[
  C(E_0+\|A\|_{H^2}^2)^{1/2}
  \left(\sum_{n\ge1}\|A_n\|^2
      \int_{1/2}^1\frac{(1-r^n)^2}{1+n^2(1-r)^2}\frac{dr}{1-r}\right)^{1/2}.
\]
Here the first factor uses (PLG23) for the Fourier coefficients of \(X_r\) with weights \(1+n^2(1-r)^2\). Each last integral is bounded by
\(\int_0^\infty \min(1,s)^2/(1+s^2)\,ds/s\)
using \(s=n(1-r)\). This proves \(E_0\le C\|A\|_{H^2}^2\). The centered Green measure on \(r\ge1/2\) is comparable to the radial measure used for \(E_0\), and the center costs at most a constant times the Hardy norm squared by the integrable logarithm and bounded point evaluations. This proves (PLG21).

**Counterexample to the positive kernel endpoint.** Work at \(a=0,\ \xi=1\) in \(Z=i(1+z)/(1-z)\). First take the half-plane self-map \(Z\mapsto Z^p\) with \(p=1-\epsilon,\ 0<\epsilon<1/100\), taking arguments in \((0,\pi)\), and express it as a disk map \(b\) by the same Cayley coordinates. For
\[
   Z=R e^{i(\pi-\theta)},\qquad
     4\le R\le e^{1/\epsilon},\quad \epsilon\le\theta\le1/4 ,
\]
we have
\[
  h_b=\frac{p\sin\theta}{\sin(\theta+\epsilon(\pi-\theta))},\quad
  1-h_b^2\ge c\,\epsilon/\theta,\quad
  \frac{1-\rho(0,z)^2}{1-\rho(b(0),b(z))^2}
              \ge c R^{-\epsilon}
                   \frac{\sin\theta}{\sin(\theta+\epsilon(\pi-\theta))}
              \ge c'>0 .
\]
The first bound uses the half-plane metric and a lower bound on the derivative of sine in this range. The distance ratio follows from \(1-\rho(U,V)^2=4\Im U\Im V/|U-\bar V|^2\) in the half plane and \(b(0)\) corresponding to \(i^p\). By (PLG1) this ratio for any finite Blaschke map is exactly the scalar tested by a unit spanning vector of \(W(0)\) against \(W(z)\). The measure \(\log(1/|z|)P_z(1)dA_h\) dominates \(c\,dA(Z)/|Z+i|^2\). On the displayed region, integrating the product of the last two lower bounds against it gives at least
\[
             c\int_4^{e^{1/\epsilon}}\frac{dR}{R}
                      \int_{\epsilon}^{1/4}\frac{\epsilon}{\theta}
                                                     \,d\theta
                   \ \ge\ c'\log(1/\epsilon)
\]
for sufficiently small \(\epsilon\).

For each fixed \(\epsilon\) the region is compactly contained in the half plane. Approximate \(b\) locally uniformly with all first derivatives there by nonconstant finite Blaschke products. For completeness, recursively set \(b_0=b,\ a_k=b_k(0),\ b_{k+1}=\phi_{a_k}(b_k)/z\) while \(|a_k|<1\). These are Schur functions by Schwarz's lemma. If a unimodular constant occurs, reconstruction already gives a finite Blaschke product. Otherwise at step \(N\) substitute a unimodular constant and invert recursively by \(b_k=\phi_{a_k}^{-1}(z b_{k+1})\). This gives finite Blaschke products with their first \(N\) Taylor coefficients matching \(b\), hence local uniform convergence by boundedness, and derivative convergence by Cauchy's formula. All integrands on the compact region converge uniformly, including the distance ratio, since the limiting map has image inside the disk. Thus finite Blaschke examples themselves force unbounded positive kernel constants with the single power \(u\).

**Sharp positive-kernel rate.** In fact for \(0<\tau\le1\),
\[
  \sup_{B,a,\xi}\left\|\mathcal G_a\left(
       u^{1+\tau}\frac{P_z(\xi)}{P_a(\xi)} W(z)\right)\right\|
                         \asymp \frac1\tau                        \tag{PLG24}
\]
over the same finite Blaschke maps. In the preceding example replace the angular integrand by \((\epsilon/\theta)^{1+\tau}\). Its integral is \(\epsilon[1-(4\epsilon)^\tau]/\tau\). Take \(\epsilon\) small enough at each \(\tau\) that \((4\epsilon)^\tau\le1/2\), then make the finite approximation, giving the lower bound.

For the upper bound in (PLG3) use exponent \(\alpha=1+\tau\) on \(u\). The unstopped dyadic costs are now \(\nu(I)^\alpha |I|^{2-2\alpha}\). The sum of the two untruncated child costs is at least \(2^{\alpha-1}\) times the parent cost by convexity. The first stopped children still have untruncated costs at most four times their masses, and the truncated descendant estimate is unchanged. Thus summing costs gives \(C\|\nu\|/(1-2^{-\tau})\). For the ancestor sum use
\[
        (\sum_{k\ge0} b_k)^\alpha
               \le C\sum_{k\ge0}(3/2)^k b_k^\alpha
\]
by Jensen with probability weights proportional to \((2/3)^k\), using \(\alpha-1\le1\). The geometric sum over descendant lengths is unchanged. This proves the centered area bound \(C u(0)/\tau\). The shell argument of §1 now uses masses at most \(C e_k/\tau\) with the same exponential correlation bound, proving (PLG24).

**Scope and next test.** An operator-valued analytic matrix with only a spectral norm bound need not have a uniformly bounded sum of squared column norms. The analytic obstruction here uses the latter budget or an equivalent contraction into a Hilbert direct sum. We have no implication from a graph identity to the pointwise positive coverage in (PLG7). The logarithmic estimate leaves open whether cancellations in the actual graph correction give a uniform bound. A next test on the diagonal pairs is whether a holomorphic matrix with only operator-norm control can transport one disk inverse through all branch collisions while its scalar compression remains bounded on the entire bidisk. No such construction or implication for strictness at \(S_z=1\) is proved here.
