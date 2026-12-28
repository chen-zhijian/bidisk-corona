# R280. Gluing over products of disk functions

27 December 2026, endpoint. Working proof. The division criterion of [006 §§8, 51](../../output/pdf/bidisk-corona-2026-12-24/notes/006-bidisk-theorem-D.tex) extends to products of two arbitrary disk Schur functions. The level extension used there fails in this generality. The gluing step supplies bounded holomorphic data on a **neighborhood** of each level, which permits a different extension proof. No endpoint hypothesis is used.

## 1. Division statement

Use Euclidean norms. Let \(R=[g,J]\) be a finite holomorphic row on \(\mathbb D^2\) with \(\delta\le |R|\le1\), \(0<\delta<1\). Here \(g\) is one arbitrary scalar entry. Identify \(J\) with its transpose for vector approximation. Suppose that for some \(0\le\epsilon<\delta/2\), \(J\) is uniformly approximated to within \(\epsilon\) by at most \(d\) terms of the form
\[
       L\,T_s(p_s)\cdots T_1(p_1)v,\qquad
       p_i(z,w)=\alpha_i(z)\beta_i(w),\qquad s\le d .             \tag{TGE1}
\]
The functions \(\alpha_i,\beta_i\) are scalar disk Schur functions, including unimodular constants, chosen separately at each occurrence. Each nonconstant parameter maps into the open disk. Constant parameters are absorbed into the operators whenever the indicated values are defined. The \(T_i\) are contraction-valued maps between Hilbert spaces, holomorphic on application to each fixed vector, \(\|v\|\le1\), and \(L\) is linear of norm at most \(M\) into the common output space. Empty products are permitted. Fixed bounds other than one can be absorbed into \(M\) by rescaling.

Then
\[
      RG=1,\qquad \|G\|_\infty\le C(\delta,\epsilon,d,M)          \tag{TGE2}
\]
for a bounded holomorphic column. There is no dependence on the dimensions or on the degrees or critical values of the disk maps. For the scalar expression per entry of [006 (120)](../../output/pdf/bidisk-corona-2026-12-24/notes/006-bidisk-theorem-D.tex), use the coordinate inclusions in the output and count all terms. For bidisk algebra data with the same bounds on the closed bidisk one obtains an algebra solution with at most twice this cost. Indeed dilate \(G\) by a radius sufficiently close to one for the individual row and divide by its scalar pairing with \(R\), within \(1/2\) of one by uniform continuity of \(R\). No uniform dilation radius is required.

This allows arbitrary one-variable inner functions, including products of independent Blaschke products of unbounded degrees. The criterion requires uniform control of the count and operator bounds in (TGE1). The unrestricted inverse problem is open.

## 2. A failed extension and the extra hypothesis

Fix \(0<\eta<c<1\) and let
\[
  \psi(u)=(c+u)/(1+cu),\qquad p(z,w)=z\psi(w^2),\qquad
  t=\psi(r^2),\qquad 0<r<1/2.
\]
On \(V_t=\{p=t\}\) we have \(|\psi(w^2)|>t\), so \(|w|>r\) by \(\max_{|u|\le r^2}|\psi(u)|=\psi(r^2)\). Thus \(h=r/w\) is holomorphic of norm at most one there. At \((t/\psi(4r^2),\pm 2r)\) it takes values \(\pm1/2\). An extension to the bidisk of norm \(B\) must satisfy \(B\ge1/(4r)\), by taking the odd part in \(w\) at this first coordinate and applying Schwarz's lemma. These are regular levels bounded away from zero. The same two points form the joint level with the first coordinate fixed, also excluding a uniform analogue of [006 (23)](../../output/pdf/bidisk-corona-2026-12-24/notes/006-bidisk-theorem-D.tex) for arbitrary data on joint levels.

For \(t\in\mathbb D\) put \(\phi_t(v)=(v-t)/(1-\bar t v)\) and \(\rho(v,t)=|\phi_t(v)|\). The extension we prove assumes that \(h\) is bounded and holomorphic on a tube \(\{|\phi_t(p)|<a\}\) of **fixed** radius \(a>0\), possibly subject to additional restrictions with room to shrink them. The preceding example has no uniform bound of this type. For fixed \(a\), as \(r\to0\) the slice at \(z=t/\psi(4r^2)\) of that tube contains a disk about zero of radius bounded below independently of \(r\). A bounded holomorphic function there cannot have the displayed two values with uniformly bounded norm.

## 3. Disk inputs and a product integral

Use the two disk tools proved in [006 §9 (19)–(22)](../../output/pdf/bidisk-corona-2026-12-24/notes/006-bidisk-theorem-D.tex). Area \(dA\) in the kernels is ordinary area. A nonnegative density \(\sigma\) on the disk is admissible with constant \(K\ge1\) if
\[
 (1-|t|)\sigma(t)\le K,\qquad
 \int_{\{r\zeta:\zeta\in I,\ 1-r\le |I|\}}\sigma\,dA\le K|I|
\]
for each arc \(I\) of normalized length \(|I|\), including the whole circle.

* At any prescribed positive oscillation tolerance, a holomorphic Hilbert ball map on the disk admits a locally finite smooth nonnegative partition of unity \(\theta_\lambda\) with that oscillation bound on each support, bounded overlap of supports, and \(\sum_\lambda|\nabla\theta_\lambda|\le\sigma\) with \(\sigma\) admissible. All bounds depend only on the tolerance. A fixed finite list of such maps can use one partition by taking a rescaled direct sum.
* With \(K_\sigma(u,t)\) the kernel of (22), \(\partial_{\bar u}K_\sigma(u,t)=\delta_t\) and \(\sup_u\int |K_\sigma(u,t)|\sigma(t)\,dA(t)\le C K\). On compact \(u\)-sets the kernel is bounded in modulus by \(C_K' / |u-t|\), with a constant also depending on the compact set. This follows directly from (22), the bound on \(\Re P_t(t)\) there and positivity of the other real part. For each fixed \(t\) the kernel is holomorphic in \(u\ne t\).

We record two uses of these tools.

**Substitution in the bidisk.** Suppose \(p:\mathbb D^2\to\mathbb D\) is nonconstant holomorphic, \(Y\) open in the bidisk, and \(f(t,x)\) jointly Borel, holomorphic in \(x\in Y\) for fixed \(t\), bounded by \(C_0\sigma(t)\). Then
\[
 \mathcal J_p f(x)=\int_{\mathbb D}K_\sigma(p(x),t)f(t,x)\,dA(t)
 \quad\text{satisfies}\quad
 \bar\partial\mathcal J_p f=f(p(x),x)\,d\bar p                 \tag{TGE3}
\]
off the critical set of \(p\), distributionally. Its norm is at most \(C K C_0\). The function is continuous on \(Y\), by splitting off a small disk about \(p(x)\) and using the locally integrable singularity and local boundedness of \(\sigma\). Use \(p\) as a local coordinate at regular points and apply Fubini and the kernel identity with the remaining factor holomorphic in \(x\). In particular, if a continuous bounded combination is holomorphic off the critical set by this identity, it is holomorphic throughout by removability of analytic subsets. Indeed the critical set is contained in the zero set of one nonzero holomorphic partial derivative. The removable extension agrees everywhere by continuity. There is no use of fiberwise values of a merely almost everywhere defined function. If the integrand data vanish for \(t\) in an open set containing \(p(x)\) locally, the integral itself is holomorphic there. All these assertions work for finite-dimensional Hilbert targets with the same constants, by the norm bound on the integral and scalar testing.

**Product primitive.** On \(\mathbb D^D\) fix one admissible \(\sigma_j\) per variable, with bounds at most \(K\). Write \(\bar\partial_j=\partial/\partial\bar x_j\), \(\bar\partial_J=\prod_{j\in J}\bar\partial_j\) for mixed derivatives with each index used once, and \(\sigma_I=\prod_{j\in I}\sigma_j(x_j)\) with empty product one. Consider forms \(\omega=\sum_I f_I\,d\bar x_I\) with continuous coefficients such that for each \(J\) disjoint from \(I\) the indicated distributional derivative is continuous and
\[
               \|\bar\partial_J f_I\|\le C_1\sigma_{I\cup J}.     \tag{TGE4}
\]
The exterior differential \(\bar\partial\) preserves this class since its coefficient derivatives have disjoint indices. If \(\omega\) is closed of positive form degree, there is a primitive in the same class with constant \(C(D,K)C_1\).

To prove this, process coordinates \(j=1,\ldots,D\). At each step decompose the remaining closed form as \(d\bar x_j\wedge\omega_j+\omega_0\) with neither coefficient form involving \(d\bar x_j\). Integrate \(\omega_j\) in coordinate \(j\) against \(K_{\sigma_j}(x_j,t)\,dA(t)\), obtaining \(b\). This removes the weight \(\sigma_j\), so \(b\) satisfies (TGE4). For derivatives in the other variables pass the mixed derivatives inside by distributions and Fubini. Indeed the other weights are bounded on compact sets and the kernel integrated against \(\sigma_j\) is uniformly bounded. The same local splitting as for (TGE3) gives continuity of these integral representatives. For derivatives involving \(j\), use \(\bar\partial_j b=\omega_j\) by the kernel identity, also after the other derivatives. Subtract \(\bar\partial b\). The remaining form is closed and has no \(d\bar x_j\) terms. If a previous index \(i\) was absent, closedness before this step implies that every coefficient has \(\bar\partial_i\) equal to zero, so \(b\) introduces no \(d\bar x_i\) terms. The remainder after all variables is zero. Summing the primitives proves the assertion.

## 4. Extension on a product of independent disks

Here \(D,q\) are fixed finite positive integers. Let \(B=(B_1,\ldots,B_q)\) be a bounded holomorphic row on \(\mathbb D^D\). Assume that for the given \(a>0\) there are independent disk partitions as in §3 in the \(D\) variables, with common bounds \(K\), so that on the product of any of their supports,
\[
                           \operatorname{osc} B<a/32             \tag{TGE5}
\]
in Euclidean norm. If \(h\) is bounded holomorphic on \(\{|B|<a\}\), it admits a bounded holomorphic extension of its values on \(B=0\) to the full polydisk, of norm at most
\[
                         C(D,q,K,a,\|B\|_\infty)\|h\|_\infty.    \tag{TGE6}
\]
In this statement an extension must agree only at \(B=0\). The target of \(h\) can be any finite-dimensional Hilbert space, with dimension-independent constants.

Write \(\chi_\lambda\) for the product partition. For each nonempty product support fix a representative and put \(b_\lambda=B(x_\lambda)\) there. Let \(\chi\) be the sum of the \(\chi_\lambda\) for which \(|b_\lambda|<a/2\). Then \(\chi=1\) on \(|B|<a/4\) and vanishes on \(|B|>3a/4\). For cells with \(|b_\lambda|\ge a/8\) use the holomorphic column
\[
             v_\lambda=b_\lambda^*/(B b_\lambda^*)
\]
in a neighborhood of the support. On the support its norm is at most \(1/(a/8-a/32)\) by (TGE5). On other cells take \(v_\lambda=0\). Set \(v=\sum_\lambda\chi_\lambda v_\lambda\), using zero off the corresponding supports. Thus \(Bv=1\) wherever \(a/4\le |B|\le3a/4\), in particular on the support of \(\bar\partial\chi\). Both \(\chi,v\) satisfy (TGE4) in form degree zero. In fact only derivatives of the partition enter, and the sum of the absolute values of each mixed derivative of product partition functions is at most \(\sigma_J\). All neighborhoods and sums here are local, and no lower bound on the diameter of a cell is needed.

Use \(\iota_B\) for contraction by \(B\) on the exterior powers of \(\mathbb C^q\), acting only on the coefficient space and commuting with \(\bar\partial\). Put
\[
         a_0=\chi h,\qquad
         a_j=v\wedge\bar\partial a_{j-1}\quad(1\le j\le q).
\]
Use zero extension for \(a_0\) outside the tube. These are forms of degree \(j\) with coefficient exterior degree \(j\), tensored with the target of \(h\). All satisfy (TGE4) by the mixed product rule and holomorphy of \(h\). All positive degrees are supported on the support of \(\bar\partial\chi\). On this support \(\iota_B(v\wedge u)=u-v\wedge\iota_B u\), so inductively
\[
                    \iota_B a_j=\bar\partial a_{j-1}.
\]
Indeed for \(j\ge2\), the unwanted term contains \(\bar\partial^2 a_{j-2}\). Also \(\bar\partial a_q=0\) since \(\iota_B\bar\partial a_q=0\) and contraction is injective in top coefficient degree when \(B\ne0\).

Set \(b_{q+1}=0\). Descend from \(j=q\) to 1, solving
\[
              \bar\partial b_j=a_j-\iota_B b_{j+1}
\]
by the product primitive. Each right side is closed by the preceding identity and \(\iota_B^2=0\). A zero right side in a degree above \(D\) can use the zero primitive. The constants remain bounded in terms of the data in (TGE6) since multiplying by the holomorphic \(B\) costs at most its uniform bound in (TGE4), up to fixed form constants. Now \(H=a_0-\iota_B b_1\) is continuous and distributionally holomorphic, hence holomorphic, has the required bound, and equals \(h\) on \(B=0\). This proves (TGE6).

## 5. The partitions for products of disk functions

Write \(p=\alpha(z)\beta(w)\) as in (TGE1). For every \(t\in\mathbb D\),
\[
 \phi_t(p)=-t+\sum_{n\ge1} c_n(t)\alpha(z)^n\beta(w)^n,\qquad
 c_n(t)=(1-|t|^2)\bar t^{\,n-1},\qquad
              \sum_{n\ge1}|c_n(t)|=1+|t|\le2.                  \tag{TGE7}
\]
Factor the series as the bilinear pairing of the two \(\ell^2\) vectors with entries
\[
       |c_n|^{1/2}\alpha(z)^n,\qquad
       (c_n/|c_n|)|c_n|^{1/2}\beta(w)^n
\]
using zero at zero coefficients. These vector maps are holomorphic, with norms at most \(\sqrt2\), by the absolutely summable bound for each \(t\). Independent disk partitions for these vectors in \(z,w\) give any fixed positive accuracy in (TGE5), uniformly in \(t,\alpha,\beta\). For a fixed finite list use direct sums normalized by the common norm bound. Extra independent variables and affine terms in them with bounded coefficients are included using the identity map on each such disk. Thus (TGE6) applies to any fixed-length tuple of functions \(\phi_t(p)\) and differences \(\phi_s(q)-r\lambda\) with \(\lambda\) an extra independent variable and \(0<r\le1\). The parameter \(q\) in such a difference is another product as in (TGE1).

## 6. Extension with earlier restrictions

All \(p,p_i,q_j\) below are nonconstant products as in (TGE1). Parameters may repeat and there is no transversality hypothesis. Use domains \(Y\subset Y^+\) specified by \(k\) pairs of conditions
\[
   \theta_i(p_i(x))>c_i,\qquad \theta_i(p_i(x))>c_i^+,
          \qquad 0\le c_i^+<c_i<1,
\]
respectively, together with \(l\) pairs of disk conditions
\[
   |C_j(x)|<r_j,\qquad |C_j(x)|<r_j^+,\qquad
   C_j=\phi_{s_j}(q_j),\qquad 0<r_j<r_j^+\le1.
\]
Each \(\theta_i:\mathbb D\to[0,1]\) is smooth with gradient bounded by an admissible density of constant at most \(K\). Assume the threshold gaps \(c_i-c_i^+\) and \(r_j^+-r_j\) are at least \(\Delta>0\) whenever present. Intermediate domains can be inserted by subdividing the gaps. The empty list gives the whole bidisk.

**Extension assertion \(E(k)\).** For every finite \(l\), every \(B=\phi_s(q)\) of the same kind, and \(0<a<1\), a bounded holomorphic \(h\) on \(Y^+\cap\{|B|<a\}\) has a bounded holomorphic extension of its values on \(Y\cap\{B=0\}\) to \(Y\), satisfying
\[
       \|H\|_{\infty,Y}\le C(k,l,K,\Delta,a)\,
                            \|h\|_{\infty,Y^+\cap\{|B|<a\}}.    \tag{TGE8}
\]
Use zero on empty input domains if needed. The same statement holds for Borel families of levels and input functions in the sense of §7. Constants are independent of all levels \(s,s_j\), of the disk functions, and of the finite Hilbert dimension of the target. The disk conditions are needed even when \(l=0\) in the final application.

**Base \(E(0)\).** Introduce \(l\) extra independent disk variables \(\lambda_j\) and consider the row
\[
             (B,\ C_1-r_1\lambda_1,\ldots,C_l-r_l\lambda_l)
\]
on \(\mathbb D^{2+l}\). On its tube of radius \(\min(a,\Delta)/2\) the original \(h(x)\) is defined and holomorphic since \(|C_j(x)|<r_j+\Delta/2<r_j^+\). Apply (TGE6) and §5, then substitute \(\lambda_j=C_j(x)/r_j\) on \(Y\). This is holomorphic on \(Y\) and agrees with \(h\) where \(B=0\). No factor \(1/r_j\) enters the uniform norm.

**Induction step.** Assume \(E(k)\) for every finite number of disk conditions. Denote the old domains by \(Y\subset Y^+\) and the new pair of conditions by
\[
   \theta(p)>c,\qquad \theta(p)>c^+ .
\]
Write \(X\subset X^+\) for the corresponding intersections with \(Y,Y^+\). Let \(h\) be bounded holomorphic on \(X^+\cap\{|B|<a\}\). Introduce \(Y^0\) between \(Y\) and \(Y^+\) using the midpoint of every old gap. Choose a smooth scalar cutoff \(\chi(t)\) in \(\theta(t)\), zero up to \(c^++(c-c^+)/3\), one from \(c^++2(c-c^+)/3\) onward. Put \(d(t)=\partial_{\bar t}\chi(t)\). Its modulus is bounded by an admissible \(\sigma(t)\) with constant depending only on \(K,\Delta\).

There is \(0<\xi=\xi(K,\Delta)<1\) such that
\[
     d(t)\ne0,\quad \rho(u,t)<\xi\quad\Longrightarrow\quad
                             \theta(u)>c^+.                    \tag{TGE9}
\]
Indeed along a pseudohyperbolic geodesic the oscillation is at most \(2K\operatorname{arctanh}\rho(u,t)\) by integration of \(K/(1-|v|)\) with the invariant length element \(|dv|/(1-|v|^2)\). Choose \(\xi\) with this upper bound less than \(\Delta/3\).

For each \(t\) with \(d(t)\ne0\), apply \(E(k)\) to extend from \(p=t\) with tube \(|\phi_t(p)|<\xi\). Use the pair \(Y^0\subset Y^+\) and **one extra disk condition**, \(|B|<a/2\) inside and \(|B|<a\) outside. The input \(h\) is available on the full required tube by (TGE9). This gives \(h_t\) bounded holomorphic on \(Y^0\cap\{|B|<a/2\}\) matching \(h\) there at \(p=t\). Next use \(E(k)\) for \(Y\subset Y^0\) with target level \(B=0\) and tube \(|B|<a/2\). Obtain \(H_t\) bounded holomorphic on \(Y\) agreeing with \(h_t\) at \(B=0\). Both bounds are uniform in \(t\). Use zero functions when \(d(t)=0\).

On \(Y^0\cap\{|B|<a/2\}\) form
\[
 h^\natural(x)=\chi(p(x))h(x)-
     \int_{\mathbb D}K_\sigma(p(x),t)d(t)h_t(x)\,dA(t),          \tag{TGE10}
\]
extending the first term by zero where necessary. This is bounded and holomorphic. The two differentials off the critical set agree by (TGE3) and the matching at \(p=t\). Continuity and removability apply as in §3. Another use of \(E(k)\) on \(Y\subset Y^0\) gives \(H^\natural\) holomorphic on \(Y\) agreeing with \(h^\natural\) where \(B=0\), with the prescribed type of bound. Set
\[
       H(x)=H^\natural(x)+
         \int_{\mathbb D}K_\sigma(p(x),t)d(t)H_t(x)\,dA(t)
                   \qquad (x\in X).
\]
The added integral is holomorphic on \(X\) since \(d\) vanishes near every \(p(x)\) there. At \(B=0\) it cancels the negative integral in (TGE10), while \(\chi(p(x))=1\). This proves \(E(k+1)\). All losses depend on finitely many subdivisions, the fixed gaps and the tube radius. No bound for extension from bare levels has been used.

## 7. Measurability in the induction

Fix the product functions and the old \(\theta_i\). The levels \(s,s_j\) in §6 may vary through the disk, and all input functions used in the induction may depend on additional Borel parameters. We require joint Borel dependence on these parameters and the point of the open domain, using the zero convention outside. The radii and thresholds can be fixed throughout any given invocation. The constructions can meet the same Borel requirement for outputs.

For the base step the tuple in §6 varies norm continuously with the levels on the open parameter polydisk. Indeed \(s\mapsto\phi_s\) is continuous in the uniform norm on the unit disk at each interior \(s\), by its rational formula. Thus one can fix partitions on a countable Borel subdivision of the parameter space. Choose partitions at countably many dense centers at half the tolerance in (TGE5), then use the first center whose tuple differs by less than a quarter of that tolerance in uniform norm. All partitions so used have common bounds by §5. Each locally finite partition has countably many nonzero members, and product representatives can be fixed once per center. In (TGE6) the tests on \(b_\lambda\), local reciprocal formulas, and partition sums are then Borel. The initial mixed derivatives in (TGE4) use only derivatives of the fixed partitions and undifferentiated holomorphic inputs. Later coefficients and their indicated derivatives are finite algebraic operations and absolutely convergent kernel integrals of Borel functions, with the continuous representatives from §3. The substitution of graph variables is Borel as well.

In the induction all old \(\theta_i\) and cutoff functions are fixed during each integration. The new level \(t\) adds a disk parameter for the first recursive call. Each occurrence of \(K_\sigma\) can use the fixed admissible density of its partition or cutoff, setting the kernel to zero on the integration diagonal. The integrals give Borel functions by absolute integrability. This proves the measurability assertion simultaneously with (TGE8). No measurable choice of a new corona solution for every level is needed.

## 8. Gluing a partition

Let \(Y\subset Y^+\) be a pair as in §6. Take another product parameter \(p\) and a smooth disk partition \(\{\theta_\lambda\}\) as in §3, with at most \(B_0\ge1\) supports overlapping and derivative bound \(K\). Suppose for every label there is a holomorphic solution \(R G^\lambda=1\) of norm at most \(L_0\) on
\[
             Y^+\cap\{\theta_\lambda(p)>c\},
                    \qquad 0\le c\le1/(8B_0).                  \tag{TGE11}
\]
The row \(R\) need only be holomorphic and bounded by one on \(Y^+\). Empty sets are allowed. Then there is a holomorphic solution on \(Y\) bounded in terms of \(L_0,B_0,K\) and the old restriction bounds. This is the needed form of [006 §12](../../output/pdf/bidisk-corona-2026-12-24/notes/006-bidisk-theorem-D.tex).

Take a smooth nonnegative scalar function \(\zeta\) that is zero up to \(1/(4B_0)\), one from \(1/(2B_0)\) onward and bounded by one. Put
\[
         \omega_\lambda(t)=
           \frac{\zeta(\theta_\lambda(t))}
                {\sum_\mu \zeta(\theta_\mu(t))}.
\]
The denominator is at least one. The derivatives have summed modulus bounded by an admissible density \(\sigma\) with controlled constant, by differentiating the quotient. For \(t\) in the support of \(\omega_\lambda\), \(\theta_\lambda(t)\ge1/(4B_0)\). As in (TGE9), a common \(0<a<1\) depending only on \(B_0,K\) ensures that \(\rho(u,t)<a\) implies \(\theta_\lambda(u)>c\) for every such label.

For each \(t\) define on \(Y^+\cap\{|\phi_t(p)|<a\}\)
\[
 a_t(x)=\sum_\lambda \omega_\lambda(t) G^\lambda(x),\qquad
 b_t(x)=\sum_\lambda (\partial_{\bar t}\omega_\lambda)(t)G^\lambda(x).
\]
Use only terms supported at \(t\), all defined on this whole tube. These are Borel in \((t,x)\), holomorphic in \(x\), with \(R a_t=1,\ R b_t=0\) and \(\|a_t\|\le L_0,\ \|b_t\|\le L_0\sigma(t)\). By (TGE8) and §7, extend the values of \(a_t\wedge b_t\) at \(p=t\) to \(D_t\) holomorphic on \(Y\), jointly Borel and bounded by \(C L_0^2\sigma(t)\) in the Hilbert exterior norm. If \(\sigma(t)=0\) use zero. This is where the fixed tube around the level matters.

Set \(a(x)=a_{p(x)}(x)\) and
\[
 G(x)=a(x)-\iota_{R(x)}
        \int_{\mathbb D}K_\sigma(p(x),t)D_t(x)\,dA(t).
\]
Locally \(a\) is a smooth sum of the columns in (TGE11) multiplied by \(\omega_\lambda(p)\), so \(\bar\partial a=b_{p(x)}(x)\,d\bar p\). By (TGE3), off the critical set the differential of the subtracted term equals this, since
\(\iota_R(a_t\wedge b_t)=(R a_t)b_t-(R b_t)a_t=b_t\)
on the level. Thus \(G\) is holomorphic throughout \(Y\) by §3 and \(RG=1\) by \(\iota_R^2=0\). The norm is at most \(L_0+C' L_0^2\). Contraction by \(R\) costs at most \(|R|\), and the wedge of two vectors has norm at most the product of their norms. These bounds follow in an orthonormal basis with first vector in the direction of the relevant vector or representing functional. In particular the gluing introduces no dimension factor.

## 9. Proof of the division statement

Choose \(\eta>0\) so small that
\[
                   b=\epsilon+M d^2\eta<\delta/2.
\]
Carry out the successive choices of [006 §51](../../output/pdf/bidisk-corona-2026-12-24/notes/006-bidisk-theorem-D.tex). For a single term of (TGE1) start at \(v_0=v\). Given the labels already chosen, use §3 to partition the disk for the Hilbert ball map \(T_i(\cdot)v_{i-1}\) at oscillation \(\eta\). Choose \(v_i\) to be a value of that map on the chosen nonempty support. On the intersection of the first \(i\) supports pulled back by their respective parameters,
\[
       \|T_i(p_i)\cdots T_1(p_1)v-v_i\|\le i\eta .
\]
This follows by induction from contractivity. Concatenate the procedures for all terms, restarting from the given vector of each. Every complete choice gives a constant output \(J^0\), the sum of the final vectors after their linear maps. On the intersection, \(\|J-J^0\|\le b\). Each branch has the same number \(D\le d^2\) of choices because the terms are fixed. All partition bounds depend only on \(\eta\). Only countably many choices at each stage are needed. No family of operators has been partitioned in operator norm.

For the initial open cells impose the positive-label conditions \(\theta_\lambda(p)>0\) at every stage. On one such cell with \(|J^0|\ge\delta/2\), take the column using the \(J\) entries in the constant direction \((J^0)^*/|J^0|\), divided by the pairing with \(J\). Its norm is at most \((\delta/2-b)^{-1}\). If \(|J^0|<\delta/2\), then \(|J|\le\delta/2+b\), and use \(1/g\) of norm at most \((\delta^2-(\delta/2+b)^2)^{-1/2}\). These column choices are holomorphic on the whole cell and require no connectedness. They also prove the case \(D=0\).

For \(D\ge1\), let \(B_0\) be the common overlap bound and put \(c_j=j/(8B_0(D+1))\) for \(0\le j\le D\). After \(j\) removals, require bounded solutions on every prefix of length \(D-j\) with all thresholds \(c_j\). At each step fix a prefix of length \(D-j-1\). Its children come from a single partition chosen using only that prefix. Use §8 for this partition with \(c=c_j\) and old thresholds \(c_j\) outside, \(c_{j+1}\) inside. This gives the required bound for the shorter prefix. The constants are common across all prefixes by the fixed depth, gaps and partition bounds. The final domain is the whole bidisk. This proves (TGE2).

**Multilinear forms.** The same construction covers [006 (18)](../../output/pdf/bidisk-corona-2026-12-24/notes/006-bidisk-theorem-D.tex) with the new parameters. For a term \(L(U_1(p_1),\ldots,U_s(p_s))\) with disk Hilbert ball maps and a multilinear map of norm at most \(M\), partition for each of the \(U_i\) and choose one representative value per support. Replacing one argument at a time changes the output by at most \(M\eta\) per replacement, giving exactly the bound \(b\) above for a sum of at most \(d\) such terms of length at most \(d\). The rest of the proof uses only this bound and the fixed number of partitions. This argument avoids any assumption of a bounded linear functional on a Hilbert tensor product representing an arbitrary multilinear form.

## 10. Substitution into the trace class slice criterion

One consequence extends [R119 (TS1)–(TS5)](2026-12-26-trace-class-slices.md). Let \(J_0\) be a bidisk algebra row of norm at most one having the slice Hankel trace norm bound (TS1) with constant \(L_0\). For two possibly unrelated parameters \(p,q\) of (TGE1), take
\[
                 J(z,w)=J_0(p(z,w),q(z,w)).
\]
Whenever \([g,J]\) has the bounds of §1, it has a bounded inverse with cost depending only on \(\delta,L_0\). Indeed R119 factors a polynomial mean of \(J_0\) into at most two terms with coordinate factors of length at most three, of uniformly bounded norms in terms of \(L_0\). Choose the approximation accuracy \(\delta/4\) for the individual \(J_0\). Substitution preserves the error and gives (TGE1) after rescaling. This uses no trace norm bound for the composed slices. A uniform degree bound on rational slices of \(J_0\) in the sense of (TS4) suffices.

The proof of §9 uses the extra room between thresholds to obtain (TGE11) on full neighborhoods of the current level before application of the kernel. It supplies no interpolation bound for arbitrary data on the levels in §2. The proof also gives no uniform control as the number of factors or the approximation norms grow. One remaining test is to identify which further structured rows admit (TGE1) at one fixed accuracy below \(\delta/2\), with these bounds chosen before the parent. A failure of that approximation alone would not imply failure of division.
