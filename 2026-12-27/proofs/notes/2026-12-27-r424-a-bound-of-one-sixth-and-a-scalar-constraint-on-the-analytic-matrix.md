# R424. A bound of one sixth and a scalar constraint on the analytic matrix

27 December 2026. Endpoint. Conditional on failure in row length three. For the selected rows and the **original exact laws** of [R422](2026-12-27-r422-a-second-moment-excludes-the-three-entry-extremum.md), the estimate improves to
\[
                    \boxed{\displaystyle
          \limsup \|Jg\|_2^2\le \frac16 .}                        \tag{OSM1}
\]
The proof keeps three positive semidefinite quadratic forms. In the equality case there is a scalar \(u\) of constant real part \(1/6\) in the limiting analytic space, with a prescribed imaginary variance and a matrix identity in §4. Section 5 gives a quantitative obstruction to approximating this scalar with real parts bounded below. The argument does not imply the projection vanishes or exclude equality.

## 1. The limiting spaces and the analytic representative

Take the parents of [R199](2026-12-26-stability-under-analytic-row-perturbations.md) at fixed \(m=3\), with a fixed starting gap \(\delta>0\), \(\delta-o(1)\le |F|\le1\) throughout the closed bidisk, and normalized inverse pairing \(\lambda\to0\). Set
\[
 b=\lambda(1+\log(1/\lambda))(1+\log(1+\log(1/\lambda)))^2\to0 .
\]
Use any exact probabilities from [R398 §1](2026-12-27-r398-two-perturbations-and-the-first-projection.md) with \(X=\overline{A(\mathbb D^2)}^{L^2(\nu)}\), \(Jv=P_X\bar v\), \(M_F^*1=\lambda g,\ Fg=\lambda,\ |g|=1\) almost everywhere. All inner products are linear in the first argument. Take the Hilbert ultraproduct along any subsequence realizing the limsup. Use the spaces \(\mathcal X,\mathcal H,\mathcal L_b\) and conventions of R422 §1. Thus \(\mathcal X\) is the ultraproduct of the \(X\)'s, \(\mathcal H\) is the closed span of global analytic limits with **common** uniform bounds along the sequence, and \(\mathcal L_b\) is the closed span of sequences with common essential bounds, without analyticity. In particular \(\mathcal H\subset\mathcal L_b\). The integral denotes the ultralimit of integrals, including bilinear pairings. All real and imaginary parts below are operations on the ambient second norm space, via coordinatewise conjugation. Norms are second norms, using Hilbert–Schmidt norms on matrices.

Write
\[
 U=Jg,\quad p=\|U\|^2,\quad D=\bar U,\quad x=JU=P_{\mathcal X}D,
 \qquad P=gg^*,\quad Q=\frac{(F^*-\lambda g)(F^*-\lambda g)^*}
                                      {|F|^2-\lambda^2},
       \quad \Pi=I-P-Q .
\]
Here \(Q\) is defined before taking limits on a sufficiently late tail. Then \(\int g^t U=p\), and \(P,Q,\Pi\) are mutually orthogonal rank-one projections. By [R402 (KTR3)](2026-12-27-r402-representing-a-first-projection-by-an-analytic-kernel-matrix.md), [R408 (EDP5)–(EDP7)](2026-12-27-r408-exterior-defect-and-the-three-entry-first-projection.md) and R422 §2 there is a matrix \(T\in\mathcal H^{3\times3}\) such that
\[
 \begin{split}
 QT&=0,\quad A=T^*g\perp\mathcal X^3,\quad
 e=g\operatorname{tr}T-Tg\in\mathcal H^3,\quad Je=0,\\
 \int\operatorname{tr}(H T)&=\int U^t H g
                         \qquad(H\in\mathcal H^{3\times3}),\\
 \mathcal E&=\|e\|^2+2\|A\|^2-2\Re\langle D,A\rangle
                          \le-\|\Pi T Q\|^2\le0 .
 \end{split}                                                       \tag{OSM2}
\]
The last inequality uses \(\|\Pi T\|^2=\|e\|^2+\|\Pi TQ\|^2\) and the second inequality of (KTR3).

For clarity about the space in this use of the representation, take the closed linear span of kernel matrices admitting algebra kernel approximants at common bounds. For fixed auxiliary \(\rho\) in R402 §2 and common bound \(B\) of the input, one may first approximate the input rows by algebra rows at that same bound with vanishing second norm error along the sequence. For each of the finitely many perturbation scales the solving columns may be chosen in the algebra by the strict slack of (TEP3). Only the kernel correction in \(Z_r\) of R398 §2 then needs approximation. Replace \(g\) there by normalized algebra inverses of bound two with exact pairing \(\lambda\) converging to \(g\) in second norm at that parent. This preserves the kernel equation, as in R408 §2. The resulting global bounds \(O(B\rho^{-1/2})\) can depend on \(\rho\). The weak limit as \(\rho\downarrow0\) in (KTR4), followed by the linear choice and its adjoint, stays in the indicated closed subspace. On each generator, [R400 (ECD2)](2026-12-27-r400-uniform-division-of-exterior-products-of-near-inverses.md) gives the estimate (EDP4) for the minors in \(e\) with cost \(O(b)\) times the fixed bound. This passes by second norm closure. In particular both \(A\) and \(e\) belong to \(\mathcal L_b^3\). No identification of \(\mathcal H\) with \(\mathcal X\cap\mathcal L_b\) is used.

## 2. A second moment after orthogonal splitting

Let \(U_b=P_{\mathcal L_b}U,\ U_s=U-U_b,\ S=\|U_s\|^2\). Both \(\mathcal L_b\) and its orthogonal complement are preserved by uniformly bounded multipliers, since the conjugate multipliers are uniformly bounded too. Both spaces are also invariant under conjugation. We claim
\[
       \left|\int (g^t U_b)^2\right|\le\sqrt3\, S .               \tag{OSM3}
\]
This estimates the part in \(\mathcal L_b\) separately. Neither of the two inputs after splitting is assumed to belong to \(\mathcal X\).

In fact take the coefficients \(B_{ij}\) of R422 §1 at any fixed \(r>0\), keeping the dependence of the solutions on \(i,j\) explicit. There are uniformly bounded columns \(G_0^{ij},V^{ij}\) with \(|G_0^{ij}|\le1,\ |V^{ij}|\le1/r\) and
\[
 B_{ij}=g_i g_j-g_i(G_0^{ij})_j+g^*V^{ij},
 \qquad
       \int g_i g_j U_i U_j=\int B_{ij}U_i U_j,
 \qquad \|B_{ij}\|_2\to0
\]
where the last norm refers to the individual laws. Indeed at displacement \(\lambda r\) the descent comparison in R199 §1 costs \(O(br)\) in relative loss for each fixed \(r\), and (SAP2) controls the term retaining a \(g_i\) factor, as in R422. The pairing holds for the two second norm analytic inputs by approximating both before the ultralimit, since the coefficients are bounded and the products converge in first norm. Each \(B_{ij}\) acts as zero on \(\mathcal L_b\) by the common essential bound and the vanishing second norms.

Sum the pairings. On the right only \(U_s\) contributes. On the left the mixed terms vanish by the reducing spaces above. Cancel \(\int(g^t U_s)^2\) from both sides. The remaining terms have total modulus at most
\[
 \int \left(\sum_i |g_i||U_{s,i}|\right)
                     \left(\sum_j |U_{s,j}|\right)
      +\frac1r\int\left(\sum_j |U_{s,j}|\right)^2
          \le(\sqrt3+3/r)S .
\]
Pointwise inequalities here and below are applied to representatives before taking limits. Let \(r\to\infty\) **after** taking the sequence limit to obtain (OSM3).

Set \(D_b=\bar U_b\), and introduce centered scalars and perpendicular vectors by
\[
 \begin{aligned}
 d&=g^t U_b-p,\qquad w=\operatorname{tr}T-p,\qquad V=g^*A,\\
 D_b&=g(p+\bar d)+B,\qquad
 A=gV+C,\qquad e=g(p+w-\bar V)+L .
 \end{aligned}                                                    \tag{OSM4}
\]
Here \(B,C,L\) have zero \(P\)-component. For the last decomposition use \(g^*e=\operatorname{tr}T-A^*g\). The means vanish for \(d,w,V\), by the reducing spaces, the trace test with \(H=I\) and \(A\perp\mathcal X^3\). Moreover
\[
 \begin{split}
  \langle d,V\rangle&=\langle w,V\rangle=0,\qquad
                   \int dw=\int w^2,\\
   I_b&=p^2+\int d^2,\qquad |I_b|\le\sqrt3 S,\qquad
      p-p^2=S+\|d\|^2+\|B\|^2 .
 \end{split}                                                       \tag{OSM5}
\]
For the first two pairings, \(V\perp\mathcal X\) since \(gt\in\mathcal X^3\) for \(t\in\mathcal X\). The full scalar \(g^tU-p\) is analytic and the omitted part is orthogonal to \(V\in\mathcal L_b\). Similarly the trace test with \(H=wI\) gives the bilinear identity, because \(w\in\mathcal H\subset\mathcal L_b\). The last line uses (OSM3) and orthogonal splitting. These steps do not test (OSM2) by \(dI\).

## 3. Three positive forms

For a scalar \(t\) put \(t_R=\Re t,\ t_I=\Im t\). Define three real quantities
\[
 \begin{aligned}
 Q_0&=3\|B-2C+4L/3\|^2+\tfrac23\|L\|^2,\\
 Q_R&=\|2d_R+w_R-5V_R\|^2+9\|w_R-V_R\|^2,\\
 Q_I&=2\|d_I-w_I+V_I\|^2 .
 \end{aligned}
\]
Then the following exact identity holds in the limiting spaces:
\[
 \boxed{\qquad
    Q_0+Q_R+Q_I
      =3(p-6p^2)+6\mathcal E+\Re I_b-3S .
       \qquad}                                                    \tag{OSM6}
\]

For verification, \(\langle D_b,e\rangle=0\) since \(Je=0\) and \(e\in\mathcal L_b^3\). Also \(\langle A,e\rangle=0\). By (OSM4)–(OSM5) the resulting real equations and the energy read
\[
 \begin{aligned}
 0&=p^2+\Re\int w^2+\Re\langle B,L\rangle,\\
 0&=-\Re\int V^2+\Re\langle C,L\rangle,\\
 \mathcal E
  &=p^2+\|w\|^2+3\|V\|^2-2\Re\int(w+d)V
                    +\|L\|^2+2\|C\|^2-2\Re\langle B,C\rangle .
 \end{aligned}                                                    \tag{OSM7}
\]
The energy may use \(D_b\) in place of \(D\), as \(A\in\mathcal L_b^3\). Expanding the three squares in \(Q_R+Q_I\) gives
\[
 \begin{split}
 Q_R+Q_I={}&3\|d\|^2+6\|w\|^2+18\|V\|^2
          -12\Re\int(w+d)V\\
       &+\Re\int d^2+8\Re\int w^2+16\Re\int V^2 .
 \end{split}
\]
Here \(4\Re\int dw\) was included in the \(w^2\) term and the other cross terms \(-8\Re\langle d,V\rangle-16\Re\langle w,V\rangle\) vanished. Adding \(Q_0\) gives \(8\Re\langle B,L\rangle-16\Re\langle C,L\rangle\) among its terms. Substitution from (OSM7) and then (OSM5) proves (OSM6). Equivalently the three matrices in variable orders \((B,C,L),(d_R,w_R,V_R),(d_I,w_I,V_I)\) are
\[
 \begin{pmatrix}3&-6&4\\-6&12&-8\\4&-8&6\end{pmatrix},\qquad
 \begin{pmatrix}4&2&-10\\2&10&-14\\-10&-14&34\end{pmatrix},\qquad
 \begin{pmatrix}2&-2&2\\-2&2&-2\\2&-2&2\end{pmatrix}.
\]
Their positivity follows from the displayed squares without numerical estimates.

Consequently
\[
       Q_0+Q_R+Q_I+6\|\Pi TQ\|^2+(3-\sqrt3)S
                          \le3p(1-6p).
                                                                    \tag{OSM8}
\]
This proves (OSM1), including the case \(p=0\).

## 4. Necessary conditions at equality

Suppose \(p=1/6\) in the ultraproduct. Then \(U=U_b\), \(\Pi TQ=0\) and all three forms vanish. In particular \(B=2C,\ L=0\), and
\[
      V_R=w_R,\qquad d_R=2w_R,\qquad d_I=w_I-V_I .
\]
Put \(u=p+w-\bar V=p+2w-d\). As \(S=0\), \(d\in\mathcal X\) here, and \(u\in\mathcal X\) with real part \(p\). Our conclusions include
\[
 \boxed{\begin{aligned}
   &u,\bar u\in\mathcal X\cap\mathcal L_b,\qquad
        \int u=p,\quad \|u-p\|^2=p^2,\\
   &e=gu,\quad x=g\bar u,\quad Jx=2p\,U,\quad J^2x=2p\,x,\\
   &2T-gU^t=u(2\Pi-P).
 \end{aligned}}                                                   \tag{OSM9}
\]
Indeed \(e=gu\) and \(D-2A=g(p+\bar d-2V)=g\bar u=2pg-e\) by the real equations. Since \(A\perp\mathcal X^3\), the last vector equals \(x\). Now \(Je=0\) gives both identities for \(J\) and \(\|x\|^2=\langle g,J^2x\rangle=2p^2\), proving the variance. Also \(\Pi Tg=0\) by \(e=gu\), so \(\Pi T=\Pi T\Pi=u\Pi\) by rank one and \(\operatorname{tr}(\Pi T)=u\). Combine \(T=gA^*+\Pi T\) and \(2A=D-g\bar u\) to obtain the matrix identity.

One can take the full matrix of bilinear second moments with analytic coefficients. Let \(R=2\Pi-P\), a bounded Hermitian matrix, and \(R_{ij}\) its entries. For every \(h\) in the generating family of \(\mathcal H\), of any common global bound, and for all indices,
\[
                 \int h\,u^2 R_{ij}R_{kl}=0 .                      \tag{OSM10}
\]
Indeed the coefficient argument of §2 gives \(\int h\,g_i g_k U_j U_l=0\) since \(U=U_b\), and multiplication by \(h\) preserves both \(\mathcal X\) and \(\mathcal L_b\). In the product of the two corresponding entries of \(2T-gU^t\), both mixed integrals with weight \(h\) equal \(\int h T_{ij}T_{kl}\) before their factors \(-2\), by (OSM2) with a single entry of \(hT\) in the test. Here \(hT\in\mathcal H^{3\times3}\) since products of global limits are global limits with product bound and the fixed multiplier is bounded. This cancels the term with coefficient four. The identity also holds with the second matrix entry conjugated by interchanging its indices. Only two second norm inputs occur.

## 5. An obstruction to one-sided approximation of the scalar

As \(\operatorname{tr}R=1\), (OSM10) implies \(\int h u^2=0\) for the same \(h\). In particular, although \(u\in\mathcal X\), **no sequence of these generators converges to \(u\) in second norm with real parts uniformly bounded below on the laws**. Their global bounds may grow arbitrarily from one generator to the next.

For a quantitative version take representatives \(u_n\) and set
\[
 \Omega(K)=\lim_{\mathcal U}\int_{\{|u_n|>K\}} |u_n|^2\,d\nu_n
\]
with the chosen ultrafilter \(\mathcal U\). Then \(\Omega(K)\to0\) since \(u\in\mathcal L_b\). Indeed for every uniformly bounded approximant \(v\), if \(K\) exceeds twice its bound the tail is at most \(4\|u-v\|^2\). With \(M\ge0\) and \(\Re h\ge-M\) almost everywhere at each index,
\[
       2p^3\le \sqrt2\,p(K+2p)\|u-h\|+(M+p)\Omega(K)
                         \qquad(K>0).                             \tag{OSM11}
\]
To see this, \(u^2=2pu-|u|^2\) in first norm by (OSM9), so \(\int h|u|^2=2p\int h u\). Also \(\int u^2=0\). It follows that
\[
     2p^3=\int |u|^2(p-\Re h)+2p\Re\int u(h-u).
\]
On \(|u_n|\le K\) bound the first integral by \(K\|u\|\,\|u-h\|\) in the limit, using \(\Re u=p\) in second norm. On the complement use the one-sided bound. Finally \(\|u\|=\sqrt2 p\). Choosing \(K\) large at fixed \(M\) proves the obstruction.

The constraints do not justify testing with \(uU\) as an analytic second norm input. Even \(u,U\in\mathcal L_b\) does not bound the second norm of their product. Nor is the one-sided approximation ruled out by (OSM11) known to follow from membership in \(\mathcal X\). A next test is to produce such approximants using the signs in the perturbation estimates of R398. The bound \(1/6\) still permits a positive first projection, and no full division theorem is claimed.
