# R453. A fixed rescaled pair with growing signed tests

28 December 2026, endpoint. Working proof. We transfer the signed obstruction in [R452](2026-12-28-r452-a-growing-signed-moment-on-exact-product-pencils.md) to the **specified** map of [R451](2026-12-28-r451-the-fixed-rescaling-and-radial-inverse-costs.md), for just one pair. The tests still use the adjoint vectors of (RC7). We allow the finite pencil dimension to grow. This is an obstruction to simplifying the integral, with no failure of corona division for the exhibited pair.

## 1. Test and claim

Write \(d(z)=(1-z)/(1+z)\), \(\chi(z)=\exp(-d(z))\), and take the single row
\[
       R_*(z,w)=(c+u\chi(z),\ \chi(w)(c-u\chi(z))),
       \qquad c=2/\sqrt{10},\quad u=1/\sqrt{10}.
\]
This bounded holomorphic pair has gap \(\delta=c-u>0\) throughout the open bidisk and norm at most one. Put \(F=R_*\circ\Psi\), with the exact map of A087 §23 as in R451. The first entry has an inverse of norm at most \(1/\delta\) also after composition.

On any finite-dimensional space take affine pencils
\[
    X(t)=W(I-P+tP),\qquad Y(t)=(P+t(I-P))W^*
\]
for a constant unitary \(W\) and orthogonal projection \(P\). Use the radial substitution of R451, writing \(\mathcal A=(f,b)=F(X,Y),\ D=(-b,f)^{\mathsf T}\) and \(L=b'f-f'b\). With \(\theta_a(t)=\exp(-a(1+t)/(1-t))\), take unit vectors \(x,g\) in vector Hardy space and put
\[
      y=M_{\mathcal A}^*x,\qquad v=D^*y,\qquad
      I_a=\int_{\mathbb D}(\theta_a g)^* L v^\#\,dA .
\]
Here \(v\) is strictly negative on the circle, \(v^\#(t)=\sum_{k\ge1}\widehat v(-k)\bar t^{k-1}\), and \(dA\) is normalized. This is the simplified signed term of (SM1) with the right side of Theorem D. Then
\[
 \boxed{\qquad
           \lim_{a\downarrow0}\ \sup_{X,Y,x,g}|I_a|=+\infty .
                \qquad}                                           \tag{ST1}
\]
One may restrict to polynomial tests by density. For the full term with \(L\) replaced by \((\mathcal A\mathcal A^*)^{-1} L (D^*D)^{-1}\) the supremum stays bounded by (RC7). Indeed \(\|f^{-1}\|\le1/\delta\) by the contraction calculus, so both interior inverses are uniformly bounded. The signed identity has boundary and left sides bounded independently of \(a\). We do not assert \(D^*D=\mathcal A\mathcal A^*=I\) at boundary values for this rescaled pair.

## 2. A primitive and a change of variable

For fixed \(a>0\) the derivative estimate (RC5) and the vertical-line proof following (RC7) with the weight \(\theta_a\) give absolute integrability and continuity of the bilinear test at fixed \(a\). In that proof the majorant \(C(1+|s|)^{-1}2^{C\sqrt{\log_2(1+|s|)}}\) has finite supremum, so integration of \(\exp(-a\Re s)\) suffices. The norm of \(v\) is at most \(\|x\|_2\). The exterior column and the row are contractions by interior approximation of the bidisk data. The same argument works for the full term.

Let \(\mathcal P\) be any analytic primitive of \(L\). In fixed dimension it lies in \(H^2\). Indeed
\(\int\log(1/|t|^2)\|\mathcal P'\|_{\rm HS}^2\,dA\)
is bounded by a constant times the corresponding integrals for \(b',f'\), hence by a multiple of the dimension by the Hardy coefficient formula. For bounded analytic \(g\),
\[
              I_a=\int_{\mathbb T}(\theta_a g)^*\mathcal P v\,dm .
                                                                    \tag{ST2}
\]
Use the \(\partial\) Stokes formula on concentric subdisks, since \(v^\#,\ (\theta_a g)^*\) are anti-analytic and \(v^\#=\zeta v\) on the boundary. The boundary limit follows by \(H^2\) convergence of \(\mathcal P,v^\#\), boundedness of \(\theta_a g\) and dominated convergence for the fixed boundary factors. Constants in \(\mathcal P\) disappear by the strictly negative support.

For the right half-plane use \(s\) with \(\Re s>0\), boundary measure \(dy/(2\pi)\) at \(s=iy\). Write
\[
                t=\omega_\lambda(s)=\frac{1-\lambda s}{1+\lambda s}
                     \quad(\lambda>0).
\]
The unitary change on boundary vectors is composition times \(\sqrt{2\lambda}/(1+\lambda s)\). It maps the Hardy subspace onto the half-plane Hardy subspace, and thus intertwines the positive projections. For instance the boundary norm identity follows by substitution, and the images of the disk kernels span the half-plane Hardy space by the reproducing formula. Consequently \(y\) and \(v\) transform by exactly the same unitary as \(x,g\), using the composed symbols. In (ST2) the primitive just composes. By the chain rule its derivative in \(s\) is \(b_s'f-f_s'b\) with the transformed symbols. The scalar weight becomes \(\exp(-a/(\lambda s))\).

For all half-plane test vectors below we may use finite sums of Laplace transforms of smooth functions of compact support in \((0,\infty)\), with vector coefficients. Their boundary values are rapidly decreasing and they and \(s\) times them are bounded on the closed half-plane, by integration by parts. In particular the corresponding disk \(g\) is bounded for every fixed \(\lambda\).

## 3. Passing to additive pencils with fixed dimension

Fix any finite-dimensional orthogonal projection \(P\), self-adjoint matrix \(Q\), and \(M\ge1\). Take \(\tau=t_j=2^{-j^2}\), \(\lambda=M\tau\) and use in §1
\[
                 W=\exp(-2 i M\tau Q).
\]
As \(j\to\infty\) the transformed matrix arguments satisfy, locally uniformly,
\[
 X(\omega_\lambda(s))=I-2\tau M(iQ+sP)+O(\tau^2),\qquad
 Y(\omega_\lambda(s))=I-2\tau M(-iQ+s(I-P))+O(\tau^2).
\]
It follows that the two entries of \(\Psi(X,Y)\) tend to
\[
  (I-C)(I+C)^{-1},\quad (I-E)(I+E)^{-1},\qquad
 C=M(iQ+sP),\quad E=M(-iQ+s(I-P)).
\]
In detail, the scalar \(d(XY)=\lambda s I\) gives \(u_j\to1\) in the rescaling formula, since \(c_j/\tau\to0,\ \tau/c_{j-1}\to0\). The other terms are bounded in summed norm by \(1-|u_j|^2\). For the distinguished term \(A_j^{-1}\) just divides the Cayley coordinate \(d\) by \(\tau\). Both \(C,E\) are accretive, so \(I+C,I+E\) are invertible and the limiting transformed coordinates avoid eigenvalue \(-1\). The exponential therefore has no singularity in this limit. We obtain the locally uniform limits
\[
   f=cI+u A,\quad b=c B-u e^{-Ms}I,\quad
            A=e^{-M(iQ+sP)},\qquad B=e^{-M(-iQ+s(I-P))}.        \tag{ST3}
\]
These letters now denote half-plane symbols. \(A B=B A=e^{-Ms}I\), and both are contractions in the half-plane and unitary on its boundary.

For all sufficiently small \(a\) use \(j=\lfloor\sqrt{\log_2(1/a)}\rfloor-2\). Thus \(j\to\infty\) and \(a/\lambda\to0\) at fixed \(M\). We claim that the transformed (ST2) tends to
\[
          \int_{\mathbb R} g(iy)^*\,\mathcal P(iy)\,v(iy)
                                               \frac{dy}{2\pi},    \tag{ST4}
\]
with (ST3), the same half-plane test vectors, \(v=D^*M_{\mathcal A}^*x\) computed in this model, and the primitive formed in \(s\). Here and below \(y\) in \(iy\) is just the real integration variable.

To verify convergence put everything on a single disk by \(\omega_1\), including the unitary weights on the vectors. The composed symbols converge locally uniformly, hence weak-star on the boundary by boundedness and Fourier testing. The stacked column of their two adjoints is contractive on the whole boundary \(L^2\), and its limit is isometric there since (ST3) has unitary commuting factors on the boundary. It follows by weak convergence and the norm bound that the columns converge strongly on each vector. Thus the Hardy projections defining \(y=M_{\mathcal A}^*x\) converge strongly, and so do the products \(D^* y\) by applying the same assertion to each component. The weight tends a.e. to one, bounded by one. Choosing the primitive to vanish at \(s=1\), we get locally uniform convergence and, in this fixed dimension, a uniform disk \(H^2\) bound by the derivative calculation in §2 applied to the new disk symbols. Weak \(H^2\) convergence of the primitives now suffices, since \(g\) on this fixed disk is bounded and the remaining factors converge strongly in \(L^2\). This proves (ST4), including the claimed choice of \(a\). No estimate uniform in the dimension was used in this passage.

## 4. Recovering a prescribed product pair

Take the particular product pencils \(X_0(t)=U(I-P_0+tP_0),\ Y_0(t)=(P_0+t(I-P_0))U^*\) from R452 on a finite space \(E_0\), and the integer \(M\) from that example. We realize their powers at \(t=e^{-s}\) in the limit of (ST3). We include the approximation details since a direct change of parameter acting on two independent coordinates need not preserve a scalar product.

On \(\mathcal E=L^2([0,1],E_0)\) extend vectors by \(v(\theta+1)=U^*v(\theta)\). Let \(e^{-irQ}v(\theta)=v(\theta-r)\) be the translation group. Explicitly in an eigenbasis of \(U^*\) with eigenvalues \(e^{i\alpha_l}\), the functions \(e^{i(2\pi k+\alpha_l)\theta}e_l\) diagonalize \(Q\) with real eigenvalues \(2\pi k+\alpha_l\). Take \(P\) to be multiplication by \(P_0\) on the unit interval, extended on translated intervals by conjugating with \(U^*\) at each step. The time-one evolution for \(-iQ-sP\) is multiplication, at \(0<\theta<1\), by
\[
                    J_\theta(s)=e^{-\theta s P_0}
                                      U e^{-(1-\theta)s P_0}.     \tag{ST5}
\]
Indeed along translation by one the signal spends \(1-\theta\) before the boundary jump \(U\), and \(\theta\) after it. Equivalently this follows by iterating the integral equation for translation with bounded potential \(-sP\), splitting the ordered integration times at the jump. The opposite time-one evolution for \(iQ-s(I-P)\) is \(e^{-s}J_\theta(s)^{-1}\), by reversing the translation and using the scalar factor. These matrices are contractions, unitary for purely imaginary \(s\). Thus (ST3) in this model uses the \(M\)-th powers of (ST5) and of its companion. At \(\theta\downarrow0\) they converge to \(X_0(e^{-s})^M,Y_0(e^{-s})^M\), respectively.

Here is a finite-dimensional approximation and a check on both integral limits. Let \(Q_K\) agree with \(Q\) on the listed Fourier modes \(|k|\le K\), zero elsewhere. Write \(E_K\) for their span plus its image under \(P\). This finite space reduces \(Q_K,P\), and its projections tend strongly to the identity. For fixed \(s\) the groups \(e^{\pm irQ_K}\) converge strongly to \(e^{\pm irQ}\), uniformly for \(r\) in compact intervals by truncation. Adding the bounded potentials in the two evolutions preserves this strong convergence, also for the adjoints on the boundary. Indeed in the iterated integral each product of finitely many strongly converging, uniformly bounded factors converges on every vector. The sum of the norm majorants is bounded by \(\exp(M|s|)\) through time \(M\), by the simplex volumes. The same proof applies to the adjoints and to the derivatives in \(s\) on compact sets by differentiating the convergent series. Restrict to \(E_K\) by projecting the test vectors there. This gives genuine finite systems of §3 without compressing \(P\) to a non-projection.

On \(\Re s\ge0\) the exponentials at positive times are contractions. Their first derivatives in \(s\) at time \(M\) have norm at most \(M\), by inserting the projection once between the two evolutions and integrating over the time interval. Thus the primitives in (ST4), zero at 1, are bounded on \(iy\) by \(C M(1+|y|)\), independently of \(K\). Their adjoints converge strongly there by integration of the differentiated symbols along the line segment. This bound multiplied by the rapidly decreasing \(g\) gives a common \(L^2\) majorant. The projected vectors may be normalized, since their norms converge. The other vector \(v\) converges strongly in boundary \(L^2\) by the multiplier convergence, dominated convergence on fixed vectors and the contractive Hardy projection. Hence (ST4) for the finite systems converges to its value for (ST5). This argument takes \(K\to\infty\) **after** the small-\(a\) limit at each fixed \(K\).

For the test vectors in this last model take an \(E_0\)-valued half-plane test in each slot times \(\eta^{-1/2}\mathbf1_{(0,\eta)}(\theta)\). The positive Hardy projection acts fiberwise in \(\theta\). Thus the integral averages the individual tests for \(0<\theta<\eta\). As \(\eta\downarrow0\) we recover the test with \(X_0(e^{-s})^M,Y_0(e^{-s})^M\), by dominated convergence using the same primitive bound or directly from (ST5). We have shown that the lower limit in (ST1) dominates the modulus of this last test, for every pair from R452 and every allowed half-plane test. Indeed it dominates every fixed finite test limit of §3. Taking the successive limits preserves that inequality.

## 5. Comparing the two Hardy projections

Pick \(\varphi(s)=\int_0^1 e^{-rs}\phi(r)\,dr\), with \(\phi\) smooth of compact support in \((0,1)\) and \(L^2\) norm one. For any disk boundary vector \(p\) the rule
\[
                    p(\zeta)\longmapsto \varphi(iy)\,p(e^{-iy})
\]
is an isometric embedding into the half-plane boundary space and intertwines the positive projections. In fact the monomials of integer index \(k\) have disjoint Fourier supports in the intervals \((k,k+1)\) in the convention \(e^{-iry}\), with norm one by Plancherel. The nonnegative intervals give precisely Hardy vectors in this image. The embedding intertwines multiplication by Laurent polynomials in \(e^{-iy}\) and thus the two adjoint operations needed for \(v\). Apply it to the polynomial \(x,g\) in (SM2). Their images are of the form allowed in §2.

If \(\mathcal P_0\) is the polynomial primitive of \(b'f-f'b\) from R452, the half-plane primitive is exactly \(\mathcal P_0(e^{-s})\) up to a constant, by the chain rule. The constant drops out of (ST4) by the positive and negative projections. The test is therefore equal to the boundary formula (ST2) for R452 with \(\theta=1\), hence to its growing area integral. This proves (ST1).

Two checks on the reduction are useful. First a scalar product \(XY=tI\) held at every finite stage on which the original rescaled row was evaluated. The two separate Cayley transforms in §3 were taken only in the limit. Second the chosen \(R_*\) is independent of \(n\), \(a\), and all the test dimensions. The power \(M\) was encoded in \(\lambda\) and \(W\), and the Pythagorean boundary normalization needed for strong convergence holds for the **limiting** symbols (ST3). If one needs algebra rows as the inputs to \(\Psi\), the same suprema over those inputs diverge by replacing \(R_*\) by \(R_*(r\cdot)\) and taking \(r\uparrow1\) for each fixed \(j\) before passing to §3, with the original gap and norm bound. At almost every circle point \(t\ne\pm1\) the two rescaled coordinates are strict contractions by the squared-weight estimate of (RC4), by continuity of the series there. The symbols and their adjoints therefore converge pointwise on this full-measure set. The same dominated and weak primitive convergence as in §3 gives (ST2) in that order. This latter argument suffices for the supremum assertion.

The result excludes one simplification even with the exponential weight. The actual factors in (RC7) cancel the growth for these data. The next issue is to understand that cancellation at vectors with small adjoint, where the example's elementary first-entry inverse is unavailable.
