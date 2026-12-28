# R390. One critical factor at the monomial exponent

27 December 2026, endpoint. Working proof. The exponent \(M\) on each critical factor in [R386 (SDT1)](2026-12-27-r386-sharp-transfers-with-powers-of-the-inner-derivative.md) can be taken equal to **one**, including at \(s>1\), with the same logarithmic power and the same last-coefficient bounds. The proof uses two vector approximations. Their exceptional radial levels are disjoint on each axis. We correct their product exactly, while using only the first approximation for the main term of the last coefficient.

## 1. Statement and inputs

Take \(A=A(\mathbb D^2)\), \(m\ge1\), \(0<\delta<1\), and all \(F\in A^{1\times m}\) with \(\delta\le |F|\le1\) on the closed bidisk. Use Euclidean norms and uniform function norms. Write \(s=S_z=S_w\ge1\), and use \(p=1\) or \(2\) distinct coordinate axes \(x\). Put
\[
 \gamma_0=1-\frac2\pi\arcsin(1/s),\qquad
 B_1^*=s,\qquad B_2^*=
 \begin{cases}
       1,&s=1,\\
       s^2/\sqrt{1+t_0^2},&s>1,
 \end{cases}
\]
with \(t_0\) from [R366 (DAG2)](2026-12-27-r366-analytic-weights-for-arbitrary-blaschke-delays.md). Fix \(\epsilon>0,\ \gamma>\gamma_0\). For any \(L\ge1\), on each axis let \(B_x\) be any nonconstant finite Blaschke product, \(C_x\) the inner factor of \(B_x'\) and \(k_x,D_x\) integers with
\[
         k_x\ge0,\qquad 1\le D_x\le L(1+k_x),\qquad
                 q_x=B_x^{D_x},\qquad Q=\prod_x q_x .
\]
Then there are algebra coefficients satisfying
\[
 \boxed{\begin{split}
            \prod_x C_x B_x^{k_x}&= F G+Q H,\\
        \|G\|&\le C_{m,\delta,\epsilon,\gamma}[1+\log L]^\gamma,
                  \qquad \|H\|\le B_p^*+\epsilon .
 \end{split}}                                                      \tag{SCF1}
\]
All degrees, locations, multiplicities and preceding powers are free. For \(s<1\) a uniform inverse gives \(H=0\). The single factor \(C_x\) is on the target. There is no assumption of a corresponding factor in the final coefficient.

The proof uses the angular Fejér calculation of R386 §3, the one- and two-axis monomial estimates in R366 §2, the correction in R366 §4, and [R381 (NED1)–(NED4)](2026-12-27-r381-degree-free-division-for-the-inner-derivative.md). The two model columns below were used in [R384 §2](2026-12-27-r384-additive-scalar-division-on-finite-blaschke-covers.md) and [R387 (OCF9)](2026-12-27-r387-one-critical-factor-and-simultaneous-shifts.md). We do not require a normality hypothesis for the singular actions.

## 2. Finite positive matrices for localized evaluations

In this section suppress the axis label. Write \(B'=C O\) as in R381, and
\[
  \ell(x)=\frac{1-|B(x)|^2}{(1-|x|^2)|O(x)|},\quad
    E=\frac{(e_i)}{\sqrt O},\qquad \widetilde E=\frac{(\tilde e_i)}{\sqrt O},
    \qquad \tilde e_i=B\bar x\,\bar e_i\quad\text{on the circle}.
\]
Here the basis of \(H^2\ominus BH^2\) and its conjugate are written as columns. By (OCF9),
\[
       |E|^2=|\widetilde E|^2=\ell\le1,\qquad
                          \widetilde E^{\mathsf T} E=C .            \tag{SCF2}
\]
Use either column \(e\), and for open disk points let \(v_x=e(x)/\sqrt{\ell(x)}\). With \(\phi_a(x)=(x-a)/(1-\bar a x)\) and \(\rho(x,a)=|\phi_a(x)|\), the reproducing kernel formula gives
\[
     |\langle v_x,v_y\rangle|^2
         =\frac{1-\rho(x,y)^2}{1-\rho(B(x),B(y))^2}.                \tag{SCF3}
\]

Fix \(0<\eta,\tau<1/8\) and an even integer \(M_0\ge4\). We construct integers \(R,T,J\) with
\[
 T=M_0 R,\qquad R\le c_{M_0}(1+\log(1/(\eta\tau))),\qquad
             \log J\le c_{M_0}(1+\log(1/(\eta\tau))).              \tag{SCF4}
\]
For each interior \(\lambda\) let \(\mathcal D_\lambda=\{x:\rho(B(x),\lambda)\le1-\tau\}\), compact in the open disk. Give \(x\) depth index \(n=n(x)\ge0\) when \(2^{-n-1}<1-|x|\le2^{-n}\). For \(r\in\{0,\ldots,T-1\}\), call \(n\) good for \(r\) when
\[
                         (n-r)\bmod T\ \ge R                       \tag{SCF5}
\]
using remainders in \([0,T-1]\). For each \(r,\lambda,e\) there is a finite family of systems indexed by offsets \(o\), given equal weights. Each system has points \(\alpha_i\in\mathbb D\) and constant positive semidefinite matrices \(W_i\) of size \(\deg B\), summing to \(I\). The indices and matrices may depend on the offset. We claim
\[
 \mathbb E_o
   \left(\sum_i|\phi_{\alpha_i}(x)|^{2J}\langle v_x,W_i v_x\rangle
   \right)^{1/2}
     \le c\eta\qquad(x\in\mathcal D_\lambda,\ n(x)\text{ good for }r).
                                                                    \tag{SCF6}
\]
At every interior point the left side is at most one. For any \(n\) the exceptional fraction of shifts \(r\) is \(1/M_0\). Also \(n\) is good for at least one of \(r,\ r+T/2\bmod T\), for each \(r\). We use the same shift on both axes and both statements, with \(M_0\) fixed independently of \(\eta,\tau,L\).

**Net and blocks.** In each depth index \(l\) meeting \(\mathcal D_\lambda\) take an \(\eta\)-net in that layer of the set, in pseudohyperbolic distance, from a maximal separated subset. There are at most
\[
                      c\eta^{-2}(1+2^l |I|)
\]
chosen points with directions in any arc \(I\) of normalized length \(|I|\). Indeed their Euclidean separations are at least \(c\eta 2^{-l}\), so disjoint disks of radius \(c'\eta 2^{-l}\) fit in the corresponding enlarged annular region. Assign any direction at zero. The net is finite. Empty collections can be handled by the identity matrix at center zero.

Group the depth indices by intervals \([b,b+T)\), \(b=r+jT,\ j\in\mathbb Z\), keeping only nonnegative indices. For a group with \(b>0\) divide directions into half-open arcs of normalized width \(2^{-b}\) using a common offset \(o\) in units of the width. Take the equally spaced offsets \(j/N_o\), \(0\le j<N_o=\lceil 4/\eta\rceil\). For \(b\le0\) take the whole circle. Each group and arc defines a cell, ordered first by increasing \(b\), then in any fixed order within the group. Omit empty cells. Its center \(\alpha_i\) lies at depth \(2^{-b}\) in the middle direction when \(b>0\) and is zero otherwise. For any \(x\) in this cell,
\[
                       1-\rho(x,\alpha_i)^2\ge c 2^{-T} .
\]
This follows from \(|1-\bar\alpha_i x|\le C 2^{-b}\) when \(b>0\), and directly at the zero center when \(b\le0\). Choose \(J=\lceil C 2^T\log(1/\eta)\rceil\) so that \(|\phi_{\alpha_i}(x)|^J\le\eta\).

**Matrices.** At the cell \(i\) use the net points \(y\) it contains and define
\[
 S_i=\eta^{-2}\sum_y v_y v_y^*,\qquad
 D_i=I-(I+S_i)^{-1},\qquad T_i=(I-D_i)^{1/2}.
\]
Thus \(0\le D_i\le I\) and \(D_i\le S_i\). Starting with \(V_1=I\), set \(V_{i+1}=T_i V_i\), \(W_i=V_i^* D_i V_i\). Append the remaining \(V_{\rm end}^*V_{\rm end}\) with arbitrary center zero. The sum is \(I\) by telescoping. For a unit vector \(v\) and a specified cell \(i\) let
\[
     d=1-\|V_i v\|^2,\qquad a_0=\sum_{j<i}\langle v,D_j v\rangle.
\]
Then
\[
              d\le4a_0,\qquad \|v-V_i v\|^2\le a_0 .              \tag{SCF7}
\]
In fact expand the squared difference as
\(-d+2\Re\sum_{j<i}\langle v,(I-T_j)V_jv\rangle\).
Use \(0\le I-T_j\le D_j\), Cauchy–Schwarz and \(\sum_{j<i}\langle V_jv,D_j V_jv\rangle=d\). The result is at most \(-d+2\sqrt{a_0d}\), proving both bounds even for arbitrarily many earlier cells.

**Localization.** Fix \(x\in\mathcal D_\lambda\), \(n=n(x)\) good, and let \(b\) be its group start. Then \(n-b\ge R\). When \(b>0\) exclude offsets for which its direction is within \(2\eta\,2^{-b}\) of a cell endpoint. Their fraction is at most \(4\eta+2/N_o\). There is no exclusion for \(b\le0\). Choose \(R\) large enough that a net point \(y\) with \(\rho(x,y)\le\eta\) in layer \(n\) is in the same cell \(i\). Indeed for \(b>0\) such a point has angular distance at most \(C\eta\,2^{-n}\). The cell is thus present, and by (SCF3) the component of \(v_x\) orthogonal to \(v_y\) has norm at most \(\eta\). Since \(S_i\ge\eta^{-2}v_yv_y^*\), inverse order gives \(\|T_i v_x\|^2\le2\eta^2\).

For \(x,y\in\mathcal D_\lambda\), the denominator of (SCF3) is at least \(c\tau^2\) by moving \(\lambda\) to zero. Write \(\theta\) for angular distance in turns and \(d_j=2^{-j}\). Thus for \(y\) in layer \(l\)
\[
        |\langle v_x,v_y\rangle|^2
        \le C\tau^{-2}\frac{d_n d_l}{(d_n+d_l+\theta)^2}.
\]
The denominator comparison follows from the disk distance formula and also holds with adjusted constant for points of modulus at most \(1/2\). For \(l<b\) summing over the net on dyadic angular intervals starting at width \(d_l\) costs at most \(C\tau^{-2}\eta^{-2} d_n/d_l\). In the same group but other cells, possible only for \(b>0\), put \(h=\eta\,2^{-b}\). Directions there have distance at least \(h\). Starting the angular sum at \(\max(h,d_l)\) instead, including smaller distances when \(h<d_l\), costs at most \(C\tau^{-2}\eta^{-2} d_n/\max(h,d_l)\) per layer. These sums follow by multiplying the net count at each doubled width by the kernel bound, giving a geometric series. Consequently with \(v=v_x\)
\[
                 a_0\le C\tau^{-2}\eta^{-5}(1+T)2^{-R}.
\]
Here the additional \(\eta^{-2}\) comes from \(D_j\le S_j\). Choose \(R\) so this is at most \(\eta^2\), for example the ceiling of a sufficiently large absolute multiple of \(1+\log_2(M_0/(\tau\eta))\). Equations (SCF7) give total earlier weight at most \(4\eta^2\), and the total after cell \(i\) is
\(\|T_i V_i v_x\|^2\le(\sqrt 2+1)^2\eta^2\). The selected cell has its power at most \(\eta\). For the excluded offsets bound the square root in (SCF6) by one. This proves (SCF4)–(SCF6).

## 3. Two vector approximations

For each axis split \(k=b+b'\) with \(b=\lceil k/2\rceil,\ b'=\lfloor k/2\rfloor\). Use tensor columns
\[
       f=\bigotimes_x B_x^{b_x}E_x,\qquad
       g=\bigotimes_x B_x^{b'_x}\widetilde E_x .
\]
They are contractions and \(g^{\mathsf T} f=\prod_x C_x B_x^{k_x}\). We work with either tensor using a generic exponent \(u=b\) or \(b'\) on each axis. Put \(m_0=\lfloor u/2\rfloor+1,\ N=4m_0,\ d(u)=u-m_0+1=\lceil u/2\rceil\). For the \(N\)-th roots of unity \(\zeta_j\), use R386 §3 with
\[
 A_j(v)=N^{-1}v^u\sum_{|l|<m_0}(1-|l|/m_0)(\bar\zeta_j v)^l,
                 \qquad \lambda_j=(1-1/m_0)\zeta_j .
\]
The powers give polynomials, and that calculation gives
\[
 \sum_j A_j(v)=v^u,\qquad \sum_j |A_j(v)|\le|v|^{d(u)},\qquad
 \sum_{|v-\zeta_j|>A/m_0}|A_j(v)|\le\eta                        \tag{SCF8}
\]
for \(A=C/\eta\) large enough. Indeed after removing the common power the absolute sum bound follows on the circle by Fejér positivity, then in the disk by the maximum principle. Sum \(4/(N m_0|v-\zeta_j|^2)\) on doubled distance intervals to get the tail. For \(|v|^D\le1/2\) we have \(1-|v|\ge1/(2D)\ge c/(L m_0)\), including for \(u=b'\). Hence every nontail center satisfies
\[
         1-\rho(v,\lambda_j)\ge c/[L(1+A)^2]=:\tau ,
\]
using \(|1-\bar\lambda_j v|\le(1+A)/m_0\). Take the same small \(\tau\) for all axes and both tensors. This includes \(u=0\), with \(m_0=1,\lambda_j=0\).

Choose \(0<\eta<1/8\) and even \(M_0\ge4\), with their order specified in §6. Use §2 with these parameters. For each shift \(r\) there are algebra arrays satisfying
\[
 \begin{array}{ll}
       f=X_r F^{\mathsf T}+ Z_r,&
       g=X'_r F^{\mathsf T}+ Z'_r,\\
       \|X_r\|_{\rm HS},\|X'_r\|_{\rm HS}
               \le C_{\epsilon,\gamma}(1+\log J)^\gamma,&
       \|Z_r\|,\|Z'_r\|\le A_1:=B_p^*+\epsilon/3 .
 \end{array}                                                        \tag{SCF9}
\]
More precisely, at each bidisk point we have
\[
   |Z_r|\le A_1\prod_x\sqrt{\ell_x(x)}\, w_{r,b_x}(x),
       \qquad
   |Z'_r|\le A_1\prod_x\sqrt{\ell_x(x)}\, w_{r,b'_x}(x),             \tag{SCF10}
\]
where
\[
  w_{r,u}(x)=
    \begin{cases}
      \min(|B_x(x)|^{d(u)},c_0\eta),
          & |q_x(x)|\le1/2,\ n(x)\ \text{good for }r,\\
      |B_x(x)|^{d(u)},&\text{otherwise}.
    \end{cases}
\]
Only interior points can be on the sublevel. The constants in (SCF10) are absolute.

To construct the first identity, fix an image index \(j_x\) on each axis and take the systems in §2 for those \(\lambda_{j_x}\), the corresponding columns, and independent offsets. For a tuple of matrix indices use
\[
  W_{\mathbf i}=\bigotimes_x W_{x i_x},\quad
  e=\bigotimes_x E_x,\qquad
  Q_{\mathbf i}=\prod_x \phi_{\alpha_{x i_x}}(x)^J .
\]
Use R366 §2 at preceding exponents zero and the indicated automorphisms, giving
\[
      1=F U_{\mathbf i}+Q_{\mathbf i} V_{\mathbf i},
    \qquad \|U_{\mathbf i}\|\le C_{\epsilon,\gamma}(1+\log J)^\gamma,
                    \qquad \|V_{\mathbf i}\|\le A_1 .
\]
Multiply by the column \(W_{\mathbf i}e\) and sum, then average over offsets, multiply by \(\prod_x A_{j_x}(B_x)\) and sum over image indices. This gives the identity in (SCF9) since each matrix system sums to \(I\). The needed norm inequality for any Hilbert vectors \(h_{\mathbf i}\) is
\[
    \left\|\sum_{\mathbf i}(W_{\mathbf i}e)\otimes h_{\mathbf i}\right\|^2
                 \le\sum_{\mathbf i}\langle e,W_{\mathbf i}e\rangle
                                             \|h_{\mathbf i}\|^2 .
\]
Indeed the block row with entries \(W_{\mathbf i}^{1/2}\otimes I\) has norm one, and the inputs can be taken to be \(W_{\mathbf i}^{1/2}e\otimes h_{\mathbf i}\). The bound with \(h_{\mathbf i}=U_{\mathbf i}\) is in Hilbert–Schmidt norm for the array. With \(h_{\mathbf i}=Q_{\mathbf i}V_{\mathbf i}\), pull out \(A_1\) and the remaining squared sum factors across the axes. Average the resulting norm bound, using independence, and sum absolute values of the angular coefficients. Each axis gives the factor \(\sqrt{\ell_x}|B_x|^{d(u)}\) by (SCF8), and on its good sublevel it also gives \(c_0\eta\sqrt{\ell_x}\) by (SCF6) on nontail indices and (SCF8) on the tail. This proves (SCF10). Repeat for the other tensor. No sum of norms over the dimension of the model space appears.

## 4. A small column for the product of errors

Let \(r^+=(r+T/2)\bmod T\). With \(\mathbb E_r\) denoting the uniform average over the \(T\) shifts put
\[
                  P_0=\mathbb E_r (Z'_{r^+})^{\mathsf T} Z_r .
\]
At any point on \(|q_x|\le1/2\), at least one of the two shifts is good for \(n(x)\), so the product of the two \(w\)'s from this axis is bounded by
\[
        \min\big(|B_x|^{d(b_x)+d(b'_x)}, c_0\eta\big)
            \le \sqrt{c_0\eta}\,|B_x|^{\lfloor k_x/4\rfloor}.
\]
Here \(d(b_x)+d(b'_x)\ge k_x/2\). Thus for \(c_0\eta\le1\),
\[
      |P_0|\le A_1^2\prod_x m_x(x),\qquad
  m_x(x)=\begin{cases}
       \sqrt{c_0\eta}\,\ell_x(x)|B_x(x)|^{\lfloor k_x/4\rfloor},
                                     & |q_x(x)|\le1/2,\\
       1,                            &\text{otherwise}.
          \end{cases}                                                \tag{SCF11}
\]
In particular the smallness factors multiply on the intersection. The two shifted constructions are used to obtain the factor \(\sqrt\eta\) uniformly even at the exceptional levels of either individual approximation.

We claim that if \(\sqrt\eta(1+\log L)\le1\) then
\[
       P_0=F X_0+Q W_0,\qquad
       \|X_0\|\le C_{m,\delta} A_1^2\sqrt\eta(1+\log L).           \tag{SCF12}
\]
For clarity, use the following form of [R233 (ECI1)–(ECI3)](2026-12-26-exact-division-from-a-carleson-integral.md). If \(|P(x,y)|\le m_x(x) h(y)\) for any bounded nonnegative \(h\), then
\[
 P=F V+q_x W,\quad
 \sup_x |V(x,y)|\le C_{m,\delta}\sqrt\eta(1+\log L) h(y),\quad
 \sup_x |W(x,y)|\le(1+C_{m,\delta}\sqrt\eta(1+\log L))h(y).
                                                                 \tag{SCF13}
\]
Indeed in that proof the approximate column is \(P(\chi V_{\rm loc},(1-\chi)/q_x)^{\mathsf T}\), where \(F V_{\rm loc}=1\) smoothly in the open \(x\)-disk, analytically in \(y\), and \(\chi\) is supported in \(|q_x|<1/2\). Its first \(m\) entries vanish at the \(x\)-circle. The skew forcing at this \(y\) is dominated in norm by
\[
 C_{m,\delta}\sqrt\eta\, h(y)\,\mathbf1_{\{|q_x|<1/2\}}
             \frac{\ell_x |B_x|^{\lfloor k_x/4\rfloor}}{1-|x|}.
\]
Use (ECI3) with the measure given by the density after \(\sqrt\eta\,h(y)\), independent of \(y\). Its Carleson bound is \(C_{m,\delta}(1+\log L)\) by (NED3) with \(n=1+\lfloor k_x/4\rfloor\) and \(D_x/n\le4L\). Integration of the norm gives the first estimate of (SCF13) on the \(x\)-circle, then throughout by maximum. Since \(|q_x|=1\) on that circle the equation gives the second estimate there and hence throughout. All corrections are algebra functions by the compact supports and kernel proof in R233. The function \(h\) was used only as a bound.

For one axis use (SCF13) directly. For two axes first take \(h=A_1^2 m_y\). Then \(W\) is bounded by \(C_{m,\delta}A_1^2 m_y\). Apply (SCF13) in the other orientation to \(W\) and insert its identity multiplied by \(q_x\). This proves (SCF12). Its last coefficient can have size \(O(A_1^2)\), so the identity alone does not give the desired sharp bound.

## 5. Last coefficient by a separate small correction

On the union of the sublevels \(|q_x|\le1/2\), choose any one indicated axis and average (SCF10) in \(r\). The result is
\[
             \mathbb E_r |Z_r|\le A_1(c_0\eta+1/M_0) .
\]
By [R366 (DAG6)–(DAG7)](2026-12-27-r366-analytic-weights-for-arbitrary-blaschke-delays.md) in the norm \(|(v_r)|=\mathbb E_r |v_r|\) on the finite arrays of Hilbert vectors, write
\[
       Z_r=U_r+Q V_r,\qquad
       \sup \mathbb E_r |U_r|\le c_1 A_1(\eta+1/M_0)=:\sigma,
              \qquad \sup\mathbb E_r |V_r|\le A_1+\sigma .       \tag{SCF14}
\]
For the norm extension take the scalar cutoff of R366 §4 for the entire array, supported on the sublevel and equal to one near the zeros. Its gradient has bounded Carleson integral by [A020 (10)](../../output/pdf/bidisk-corona-2026-12-24/notes/020-local-corona-solutions.tex) at fixed oscillation. The equation for the cutoff correction has a common scalar kernel, e.g. (ECI3) at this gradient majorant. Integrate the array norm for the boundary bound. This gives (DAG6) with an absolute constant since the inverse of the inner function on the transition has bounded modulus. For two axes the intermediate quotient is bounded on the other sublevel by the same maximum principle as in (DAG7), now for the array norm. The final estimate on \(V_r\) follows by \(|Q|=1\) on the torus. There is no individual bound needed on the sizes of the corrections indexed by \(r\).

Use the first identity of (SCF9), pair with \(g\) and average. In the remainder \(\mathbb E_r g^{\mathsf T} Z_r\) substitute (SCF14). In the part involving \(U_r\) alone use \(g=X'_{r^+}F^{\mathsf T}+ Z'_{r^+}\). The remaining scalar satisfies
\[
 \begin{split}
       \mathbb E_r (Z'_{r^+})^{\mathsf T} U_r
        &=P_0-Q \mathbb E_r (Z'_{r^+})^{\mathsf T}V_r\\
        &=F X_0+Q W,\qquad
          W=W_0-\mathbb E_r (Z'_{r^+})^{\mathsf T} V_r.
 \end{split}
\]
On the torus the left side has modulus at most \(A_1\sigma\). Therefore \(\|W\|\le A_1\sigma+\|X_0\|\). This uses the small **column** in (SCF12), without using a small bound for \(W_0\). The final coefficients are
\[
      G=X_0+\mathbb E_r\left(X_r^{\mathsf T}g+
                   (X'_{r^+})^{\mathsf T} U_r\right),\qquad
                         H=W+\mathbb E_r g^{\mathsf T}V_r.
\]
Thus
\[
 \begin{split}
       \|H\|&\le A_1+(1+A_1)\sigma+\|X_0\|,\\
       \|G\|&\le C_{\epsilon,\gamma}(1+\log J)^\gamma(1+\sigma)
                                  +\|X_0\| .
 \end{split}                                                       \tag{SCF15}
\]

## 6. Uniformity and checks

First take the even \(M_0\) large in terms of \(m,\delta,\epsilon\) so that \((1+A_1)c_1 A_1/M_0\le\epsilon/6\). Then choose \(\eta=c_\epsilon (1+L)^{-2}\) with \(c_\epsilon\) small enough for the previous restrictions, \((1+A_1)c_1 A_1\eta\le\epsilon/6\) and (SCF12) bounded by \(\epsilon/3\). This is possible since \((1+\log L)/(1+L)\) is bounded. Now \(\tau^{-1}\le C_\epsilon(1+L)^5\), and (SCF4) gives \(1+\log J\le C_\epsilon(1+\log L)\). All these parameters precede the degrees, \(k_x,D_x\), products and parent. In (SCF15) the exponent remains exactly the chosen \(\gamma\). This proves (SCF1).

Some independent checks on the argument and on R386 follow.

* At \(k=0\) both angular exponents are zero. All image centers can then be taken at zero, with a fixed finite average over the identical systems. There is no negative power in the algebra calculations. A single exceptional radial fraction \(1/M_0\) would suffice for (SCF14) but would cost \(O((1+\log L)/M_0)\) in a direct correction by (NED4). The opposite shift in (SCF11) avoids that loss even when the two sublevels overlap.
* In (SDT2) the normalized model Gram agrees up to phases with the Hardy kernel Gram because all selected roots have the same image. The interpolation estimate used in R386 gives a synthesis norm at most \(1+O(\sqrt\omega)\) by independent signs. With \(\kappa=c_2\omega\tau^2\), Schwarz–Pick after both recenterings bounds \(|1-g|\) by \(4\kappa/\tau\) on radius \(1-\tau/2\). This is strictly less than the Rouché margin \(\tau/2\) for the stated small constants. The transfer to \(E(x)e_i\) then costs \(16\kappa/\tau^2\) as stated there. The absolute tails in (SDT3) and the correction of the reserved product in R386 §4 have the asserted order, including at \(b=0\). The new argument uses neither the near-unit derivative selection nor the interpolation estimate.
* For \(B=x^d\) the left factor \(C B^k=x^{d(k+1)-1}\) up to phase is consistent with the monomial exponent. For \(B=\phi_c(x^d)\) the critical factor remains \(x^{d-1}\), and the proof has not canceled it. At \(s=1\) the one-axis estimate improves the dependence on \(L\) of (OCF3) for the pure power terminal multiplier but does not treat the full class (OCF2) at this rate.
* Substituting (SCF1) for (SDT1) in [R389 §2](2026-12-27-r389-growing-unions-of-graphs-on-finite-covers.md) permits \(A_0=C\) in (GBC3). Its separate polynomial recursion still spends further critical powers. Removing those, or dropping \(C\) in (SCF1), would require additional work. In particular \(k=0,\ D=1,\ B=x^d\) without \(C\) would imply uniform inversion by a compact-limit argument. Strictness and unrestricted approximation remain open.
