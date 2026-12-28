# R268. Coupled energy for commuting scalar data

27 December 2026, endpoint. Working proof of a limitation on the use of
[P01 (20)](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex)
in [R002 (P15)](2026-12-26-physical-projections.md). The missing hypothesis
in this example is the vanishing error for the **whole row** in P01 (19).
Uniform division and strictness remain open.

## 1. Statement and conventions

Use normalized Haar measures, \(dA_0=dx\,dy/\pi\),
\(\ell(b)=\log(1/|b|^2)\) and Euclidean norms. On the analytic closure
\(H=\overline{A(\mathbb D^2)}^{\,L^2(\mu)}\) use the Wold model of
\(M_z\), with wandering space \(W\), \(1\leftrightarrow X\) and
\(M_g\leftrightarrow A_g\). Let \(\mathbb E_b\) denote Poisson averaging
in the first coordinate and \(d\mu_b=P_b(z)d\mu\). For a finite algebra
row \(g\) put
\[
 D_g(b)^*=A_g(b)^*X(b)-\mathbb E_b[A_g^* X],\qquad
 I(g)=\int_{\mathbb D}\ell\,\|A_g'(b)D_g(b)^*\|^2dA_0(b).
\]

There are scalar bidisk polynomials \(f\), rows
\(F=(\delta,\sqrt{1-\delta^2}\, f)\) with \(\delta=1/2\) and
\(\delta\le |F|\le1\) on the **closed** bidisk, and probabilities
\(\mu\) with strictly positive trigonometric polynomial densities and
Haar first marginal, varying along a sequence, with the following properties.

* All of P01 (20) holds for the first coordinate, with \(x_0=\|X(0)\|^2=o(1)\)
  and \(\sup_{b,\|g\|_\infty\le1}\|D_g(b)\|=o(1)\), allowing arbitrary
  finite row length. The columns \(H_b\) with \(Q_b=F H_b\) are uniformly
  bounded, \(Q_b(b,w)=1\), and \(\operatorname{dist}(Q_b,[0,1])=o(1)\)
  uniformly on the closed bidisk.
* The coupled energy satisfies
  \[
          I(f)\to 1/6,\qquad
          I(F)\to (1-\delta^2)^2/6=3/32 .                    \tag{CE1}
  \]
  In particular this exceeds \(c_\delta^4/4\) for the gap constant
  in R002, where \(c_\delta\le\delta\) by testing the constant row
  \((\delta,0)\). The exact pointwise gap of \(A_F(b)^*\) has infimum
  \(\delta\) since \(A_f(0)=0\).
* For each fixed integer \(r\ge1\), \(f^r\) satisfies the dual annihilation
  and small conditional error in P01 (19), without a gap. For \(F\) the
  infimum of that conditional error tends to \(\delta\).
  In particular \(\|M_F^*1\|\to\delta\), so R002 (P1) fails. The row
  has the constant inverse \((1/\delta,0)^t\).

The example tests the use of the projection conclusions in isolation.
The matrix example in R002 Section 5 and
[R198](2026-12-26-a-noncommuting-kernel-complex.md) exhibit different
obstructions with noncommuting blocks. [R163](2026-12-26-slow-vector-on-commuting-symbols.md)
has commuting symbols and a scalar generator with zeros. The construction
below uses ordinary scalar algebra multipliers throughout. It requires
neither an endpoint assumption nor the existence of a failure sequence.

## 2. An atomic computation

Let \(M=n\to\infty,\ K=nM,\ N_j=(4M)^j,\ P_j=MN_j\)
for \(1\le j\le n\). The integer \(P_j\) here is an exponent.
Index \(i=(j,k)\) with \(0\le k<M\), and take
\(\omega_k=\exp(2\pi i k/M)\). Assign the \(K\)-th roots of unity \(u_i\)
bijectively to the indices. Put
\[
 x_i(z)=\frac1{M\sqrt n}\sum_{a=0}^{M-1}\bar\omega_k^a z^{aN_j},
\qquad
 p_i(w)=\left(\frac1K\sum_{l=0}^{K-1}(\bar u_i w)^l\right)^2,
\qquad
 f(z,w)=\sum_{i=(j,k)} p_i(w)z^{P_j}.
                                                               \tag{CE2}
\]
Orthogonality gives \(\sum_k|x_{j,k}|^2=1/n\) and
\(\sum_i|p_i|=1\) on their respective circles, while
\(p_i(u_l)=\mathbf1_{i=l}\). Thus \(\|f\|_\infty\le1\) by the maximum
principle and the row has the required gap.

First use \(\mu_0=\sum_i |x_i(z)|^2 dm(z)\delta_{u_i}(dw)\).
The map \(h\mapsto (x_i h(z,u_i))_i\) realizes the analytic closure as
the whole direct sum of \(K\) scalar Hardy spaces. Indeed each \(x_i\)
has all zeros on the circle and is outer. Equivalently, multiplication
by a factor \(1-\bar v z\), \(|v|=1\), has dense range, since a vector
orthogonal to that range would have Taylor coefficients of constant
modulus. Products retain density. The \(p_i\) separate the summands.
This is a Wold model with \(X=(x_i)_i\) and diagonal \(A_f\) having
entries \(z^{P_j}\). Every frequency in \(x_i\) is less than \(P_j\).
Consequently \(M_{f^r}^*1=0\) for \(r\ge1\).

For a positive integer \(r\), the \(i\)-th coordinate of \(D_{f^r}(b)^*\) is
\[
 \frac1{M\sqrt n}\sum_{a<M}\bar\omega_k^a
       \bar b^{\,rP_j-aN_j}(|b|^{2aN_j}-1).
\]
Indeed the harmonic extension in its definition has only strictly
negative boundary frequencies. Write \(T_r=A_{f^r}'D_{f^r}^*\).
For positive integers \(r,s\), orthogonality in \(k\) and
\(\int_{\mathbb D}\ell |b|^{2l-2}dA_0=l^{-2}\) for \(l>0\) give
\[
\begin{split}
 \int_{\mathbb D}\ell\, T_s^*T_r\,dA_0
   &=\frac{rs}{M}\sum_{a=0}^{M-1}
     \left[\frac1{(r+s-a/M)^2}-\frac2{(r+s)^2}
                     +\frac1{(r+s+a/M)^2}\right]\\
   &\longrightarrow
      U_{rs}:=\frac{2rs}{(r+s)^2((r+s)^2-1)}.                 \tag{CE3}
\end{split}
\]
In the product with the same index \(a\), the two angular frequencies
are both \(aN_j-1\). Apart from the common factor \(1/(nM^2)\),
the radial factor before expanding the square is
\(rsP_j^2 |b|^{2((r+s)P_j-aN_j)-2}(1-|b|^{2aN_j})^2\).
The last line follows by integrating the bracket from 0 to 1 in
the variable \(a/M\). In particular \(U_{rr}=1/(2(4r^2-1))\).
The constant block in \(F\) contributes zero and
\(A_F'D_F^*=(1-\delta^2)T_1\).

The scalar mixed term in the Green calculation of R002 Section 5
also has an explicit value. For the same frequency \(a\) the factor
from differentiating \(x_i\) is \(aN_j\), and the radial power before
multiplying by \(|b|^{2aN_j}-1\) is \(|b|^{2rP_j-2}\). Thus
\[
 \int_{\mathbb D}\ell\,(X')^*T_r\,dA_0
 =\frac1M\sum_{a=0}^{M-1}\frac{ra}{M}
    \left[\frac1{(r+a/M)^2}-\frac1{r^2}\right].
\]
At \(r=1\) its limit is \(\int_0^1 x((1+x)^{-2}-1)dx=\log 2-1\).
For the whole row \(F\) the limit is \((1-\delta^2)(\log 2-1)\).

For the row \(F^{\otimes q}\) of all ordered products of \(q\) entries,
the vector in the integral is
\(\sum_{r=1}^q b_{q,r}T_r\), where
\(b_{q,r}=\binom qr\delta^{2(q-r)}(1-\delta^2)^r\).
For each fixed \(q\) the limiting energy in this atomic model is
\(\sum_{r,s=1}^q b_{q,r}b_{q,s}U_{rs}>0\).
The adjoint norm on 1 is \(\delta^q\), and the gap also drops to
\(\delta^q\). Increasing the power does not keep the prescribed gap.

## 3. Slice filters at every center

For \(b\in\mathbb D\) call a group \(j\) unresolved if
\(N_j(1-|b|)\ge1\). Let \(U\) denote those groups and
\(a_b=\#U^c/n\). Uniformly in \(b\),
\[
 d_b:=\sum_i|x_i(b)|^2
 =\frac1{nM}\sum_j\sum_{a=0}^{M-1}|b|^{2aN_j}
 =a_b+O(1/M+1/n).                                             \tag{CE4}
\]
For \(j\in U\) the sum over \(a\) is bounded by \(1/(1-e^{-2})\).
Among the other groups at most one has \(MN_j(1-|b|)>1\).
The normalized deficit for each remaining group is bounded by
\(2MN_j(1-|b|)\), with bounded geometric sum.

Take \(\alpha=(\log M)^{-1/2}\), \(\beta=K^{-3}\) and, for large \(M\),
\[
 \begin{split}
 q_i(w)&=1-(1-\bar u_i w)^\beta,\\
 B_{i,b}(z)&=\frac{(1-\bar\omega_k z^{N_j})^\alpha}
                    {(1-\bar\omega_k b^{N_j})^\alpha}
                                            \quad(j\in U),\\
 Q_b(z,w)&=1-\sum_{i=(j,k),\, j\in U}q_i(w)(1-B_{i,b}(z)),
 \qquad H_b=(Q_b/\delta,0)^t .                                \tag{CE5}
 \end{split}
\]
Use the principal powers continuous at zero. The denominator before
taking its power has modulus at least \(1-e^{-1}\).
Thus \(B_{i,b}\) is within \(C\alpha\) of \([0,1]\), by the bounds
on modulus and argument of these powers. Also \(q_i\) is within
\(C\beta\) of that interval. At any \(w\) in the closed disk, all
except a closest \(u_i\) have distance at least \(c/K\) from \(w\),
and their \(|q_l(w)|\) sum to at most \(C K\beta\log K\), by the
logarithm formula. Therefore \(Q_b\) has distance
\(O(\alpha+K\beta\log K)\) from \([0,1]\) uniformly, and
\(Q_b(b,w)=1\).

At \(w=u_i\) the value of \(Q_b\) differs by \(O(K\beta\log K)\)
from 1 if \(j\notin U\) and from \(B_{i,b}\) otherwise. On the
unresolved groups the pushforward of \(P_b\,dm\) by \(z^{N_j}\)
is the Poisson law at \(b^{N_j}\), with bounded density. For
\(K_M(v)=M^{-1}|\sum_{a<M}v^a|^2\),
\[
       \int K_M(v)|1-v|^{2\alpha}dm(v)\le C M^{-2\alpha}=o(1).
\]
Indeed use \(K_M(e^{it})\le C\min(M,1/(Mt^2))\) on
\([-\pi,\pi]\), splitting at \(1/M\) and taking \(2\alpha\le1/2\).
Since \(|x_i|^2=K_M(\bar\omega_k z^{N_j})/(nM)\), summation shows
that \(Q_b\) differs from the resolved-group indicator in
\(L^2(P_b\mu_0)\) by \(o(1)\), uniformly in \(b\).

## 4. Regularization and the full projection conclusion

For each fixed \(n=M\) replace \(\mu_0\) by
\[
  \mu=\tau m_2+(1-\tau)\sum_i |x_i(z)|^2dm(z)\nu_i(dw),
  \qquad d\nu_i=K_L(\bar u_i w)dm(w),\quad 0<\tau<1,           \tag{CE6}
\]
where \(L\) will be large and \(\tau\) small. This gives the stated
regularity and first marginal. For any fixed \(n\), differences
\(Q_b(z,w)-Q_b(z,u_i)\) tend to zero in \(L^2(\nu_i)\) as \(L\to\infty\),
uniformly in \(b,z,i\), by continuity of the finitely many \(q_l\)
and boundedness of the coefficients \(1-B_{l,b}\). Thus we can make
this extra error at most \(1/n\). The Haar term contributes \(O(\tau)\)
to bounded means. In particular, uniformly in \(b\),
\[
 \int Q_b\,d\mu_b=a_b+o(1),\qquad
 J_b:=\int |Q_b|^2d\mu_b=a_b+o(1),\qquad
 \int\operatorname{dist}(Q_b,\{0,1\})^2d\mu_b=o(1).
                                                               \tag{CE7}
\]

To identify the Wold profile for the new law, embed \(H\) isometrically
in a vector Hardy space by
\[
 Jh=\left(\sqrt\tau\,h,\ (\sqrt{1-\tau}\,x_i h)_i\right)
 \ \in H_z^2\left(L^2(dm_w)\oplus\bigoplus_i L^2(\nu_i)\right).
\]
The formula holds first for polynomials and extends by density. The
embedding intertwines the shifts, so in Wold coordinates it is
multiplication by an analytic contraction \(\Theta\), isometric a.e.
on the boundary. Indeed the images of constant wandering vectors
determine \(\Theta\) by shift commutation, and their boundary pairings
are constant by orthogonality of shifts, using separability. The
contractive bound follows by Poisson averaging. Thus
\[
   \tau+(1-\tau)d_b=\|\Theta(b)X(b)\|^2
          \le \|X(b)\|^2 \le J_b .
\]
The upper estimate uses \(A_{Q_b}(b)=I\), since \(1-Q_b\) is divisible
by \(z-b\) in the algebra, and the Poisson formula for \(A_{Q_b}X\).
Indeed boundary fiber pairings of analytic vectors in the Wold model
are the physical pairings integrated in the second coordinate. This
follows on testing their Fourier coefficients with shifts, using
Haar first marginal. In particular \(\|X\|=1\) a.e. on the circle.
By (CE4), (CE7) and the exact variance identity,
\[
 x_b=\|X(b)\|^2=a_b+o(1),\qquad
 \mathbb E_b\|A_{Q_b}X-X(b)\|^2=J_b-x_b=o(1).                  \tag{CE8}
\]
This proves the first two lines of P01 (20), including \(x_0=o(1)\).
For each fixed regular test radial Hardy convergence gives
\(x_{r\zeta}\to1\) a.e. as \(r\uparrow1\).

For the last line, let \(v\) be a constant unit vector of \(W^d\)
and \(g\) any contractive algebra row of length \(d\). The scalar
bound \(|1-Q_b|^2\le\Re(1-Q_b)+o(1)\) gives
\[
   \mathbb E_b\|(I-A_{Q_b}^{\oplus d})v\|^2=o(1)
\]
by the fiber pairing and \(A_{Q_b}(b)=I\), with no factor \(d\).
Insert \(A_{Q_b}\) in \(\mathbb E_b X^* A_g v\) at cost \(o(1)\)
by commuting through \(A_g\) and using Cauchy–Schwarz.
Replacing \(X^* A_{Q_b} A_g v\) in that pairing by
\((A_{Q_b}X)^* A_g v\) costs at most \(2\|\Im Q_b\|_\infty=o(1)\)
by the same physical fiber pairing. Finally (CE8) and the Poisson
formula give
\[
             \mathbb E_b X^* A_g v=X(b)^* A_g(b)v+o(1).
\]
The errors are uniform over \(b,g,v,d\). Thus the small discrepancy
input of [R039 (DE2)](2026-12-26-directional-energy.md) holds,
and \(X\to0\) uniformly on compact subdisks by (CE4), (CE8).
In particular the directional argument there and the normalization
argument in [R040 Section 1](2026-12-26-normalized-energy.md)
apply to this \(X\). This does not assert small discrepancy for all
vectors in these spaces.

## 5. Retaining the energy and checking the dual error

Fix \(n\) first. Write \(e_i\) for the unit constant in component
\(L^2(\nu_i)\) of the target of \(J\). As \(L\to\infty,\ \tau\to0\),
\(\operatorname{dist}(e_i,JH)\to0\) in Hardy norm. To see this,
choose a polynomial \(h_i(z)\) with \(x_i h_i\) near 1 in scalar
Hardy norm, then use \(h_i p_i\) as input to \(J\). Each of the
finitely many other components tends to zero and the Haar term
has norm \(O_{h_i}(\sqrt\tau)\). The projection of \(e_i\) onto
\(JH\) is \(\Theta v_i\) for \(v_i=\Theta(0)^* e_i\), by the
constant Fourier coefficient. Hence
\[
   \|\Theta v_i-e_i\|_2=o(1),\quad
   v_l^*v_i=\mathbf1_{i=l}+o(1),\qquad
   X=\sum_i x_i v_i+o_{H^2}(1).
\]
Here and through the compact-radius argument the errors tend to
zero at fixed \(n\). The last estimate follows by applying \(\Theta\)
and using the formula for \(J1\).

For each fixed \(r\ge1\), multiplication by \(f^r\) after embedding
agrees with \(A_{f^r}\) before embedding. On \(e_i\) that physical
multiplier tends in second norm to \(z^{rP_j} e_i\), by continuity
and concentration. Thus
\[
 A_{f^r}v_i=z^{rP_j}v_i+o_{H^2}(1),\qquad
 A_{f^r}^*v_i=\bar z^{\,rP_j}v_i+o_{L^2}(1)
\]
on the circle. The second assertion follows by expanding its
squared error, using contractivity and the first assertion in the
cross term. By Poisson extension and Cauchy estimates, on each
compact subdisk \(A_{f^r}'(b)v_i\) has the indicated diagonal
derivative up to \(o(1)\). Also \(D_{f^r}(b)^*\) agrees there
up to \(o(1)\) with the sum of the atomic coordinates from Section 2
times \(v_i\). Indeed the adjoint products on the boundary follow
from the last display and the bounded scalar \(x_i\), and interior
products use each factor separately. The operator derivative has
bounded norm on that compact disk by Cauchy, independently of
regularization. These facts and the asymptotic orthonormality give
convergence of all the indicated squared integrals on that disk
since \(\ell\) is integrable there.

For **fixed** \(n\) there is also uniform control of the outer annulus
as \(L,\tau\) vary. Indeed \(1\perp z^{d+1}H\) for
\(d=(M-1)N_n\), since the first-coordinate frequencies of the density
in (CE6) lie in \([-d,d]\). The same orthogonality holds for the atomic
law. Hence \(X\) is a Wold polynomial of degree \(\le d\), and
\(\|X'\|_\infty\le C_n\) by the coefficient bound from \(\|X\|_2=1\).
For any contractive row \(g\), Poisson extension and Cauchy–Schwarz give
\[
 \|D_g(b)^*\|
  =\left\|\mathbb E_b[A_g(\zeta)^*(X(b)-X(\zeta))]\right\|
  \le C_n\big(\mathbb E_b|\zeta-b|^2\big)^{1/2}
  =C_n(1-|b|^2)^{1/2}.
\]
Since \(\|A_g'(b)\|\le C/(1-|b|)\), the integrand of \(I(g)\)
including \(\ell\) is bounded by a constant depending only on \(n\)
on \(1/2\le|b|<1\). The mixed integrands with \(X'\) or another
\(T_s\) have the same property. On compact subdisks the approximation
for \(X\) above also passes to its derivative by Cauchy's formula.
This proves convergence to the atomic integrals on the whole disk
at each fixed \(n\).

For each \(n\) now choose \(L,\tau\) for (CE7), with \(\tau\le1/n\),
and for agreement to within \(1/n\) of the atomic integrals for
\(f^r,F^{\otimes q}\), the mixed products in (CE3) and the scalar
mixed terms for \(1\le r,s,q\le n\). Only then let \(n\to\infty\).
This proves (CE1), the limits (CE3) and the stated scalar mixed
and tensor energy limits for the regular examples. No uniform
outer-annulus estimate in \(n\) is used.

One may additionally require \(\|X-\sum_i x_i v_i\|_2\le1/n\)
and the Gram matrix of the \(v_i\) within \(1/n\) of the identity in
operator norm. Then the coefficient dispersion in R002 (P3)
holds as well. The positive frequencies of one group lie between
\(N_j\) and \((M-1)N_j\), so any positive octave meets at most one
group. Its total squared norm in the atomic model is at most \(1/n\).
The Gram estimate and the second-norm approximation transfer this
bound up to \(o(1)\).

Finally view (CE6) as a law with a mixture label. On label \(i\)
replace \(f^r\) by \(z^{rP_j}\), and on the Haar part keep \(f^r\).
The resulting scalar annihilates algebra tests in the integral,
by the maximum frequency of \(|x_i|^2\) in the first variable and
the positive \(z\)-powers of \(f\). Condition this replacement on
\((z,w)\) and subtract it from \(f^r\) to obtain an error \(E_r\).
By conditional Jensen,
\[
 \operatorname*{ess\,sup}_{z}
       \int |E_r|^2d\mu_z
 \le \max_i\sup_{|z|=1}
       \int |f(z,w)^r-z^{rP_j}|^2d\nu_i(w)\longrightarrow0
\]
at fixed \(n,r\), by uniform continuity. Impose this bound
\(\le1/n\) for \(r\le n\) when choosing \(L\). This verifies the
small error assertion for each fixed power and yields
\(\|M_{f^r}^*1\|\to0\). For \(F\) the error
\((\delta,\sqrt{1-\delta^2}E_1)\) works, and the first constant
test forces every admissible error to have first component of
mean \(\delta\). Its conditional bound is therefore at least
\(\delta\). The norm of \(M_F^*1\) follows by taking the two
components in the Hilbert sum. In particular no choice with the error
\(\rho\) of (19) can give \(\rho\sup_b\|H_b\|_\infty=o(1)\), since
every slice lift with \(Q_b(b,w)=1\) has norm at least 1.

## 6. Numerical check and scope

As a separate check of the normalization in (CE3), substitute
\(x=P_j\log(1/|b|^2)\) and sum the squared moduli over \(k\) before
using Fourier orthogonality. The radial integrand after combining the
groups, at any fixed angle \(t\) of \(b^{N_j}\), is
\[
 \frac{rs\,x e^{-(r+s)x}}{M^2}
 \sum_{k=0}^{M-1}\left|
 \sum_{a=0}^{M-1}e^{ia(t-2\pi k/M)}
         (-2\sinh(xa/(2M)))\right|^2 .
\]
With \(t=0.371\), composite Simpson quadrature on \([0,48]\) with
8192 equal subintervals, \(M=4,8,16,32\) and
\((r,s)=(1,1),(1,2),(2,2),(2,3)\), the largest absolute difference
from the finite sum in (CE3) was below \(7.5\cdot10^{-11}\).
This checks the finite computation only. The limiting assertions use
the proof above.

The open issue is an estimate using the small adjoint error
and the gap for the **same full row**. A next test is whether
the mixed terms \(\int\ell\,\langle X',A_F'D_F^*\rangle dA_0\)
admit a cancellation using that \(P_+(A_F^*X)\) is small in
every component. The all-center bounds alone permit (CE1).
