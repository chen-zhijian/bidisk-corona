# R411. Transport of kernels and the cost of holomorphic shifts

27 December 2026. Endpoint. Working proof. We give a criterion for a holomorphic algebra inverse under independent coordinate shifts. For length at least three, even lifting a single fixed coordinate on the moving kernels forces a full inverse. At a single parameter, simultaneous linear lifts force a quadratic bound by a trace identity. For a different class of shifts defined by exterior cycles we obtain holomorphic selection through any prescribed central inverse, with no power loss in the inverse cost when the exterior data are bounded.

Use \(A=A(\mathbb D^2)\subset C=C(\overline{\mathbb D}^2)\) with uniform norms, Euclidean vector and exterior norms, and pointwise matrix operator norms. Assume \(m\ge2\) and \(\delta\le |F|\le1\) on the **closed** bidisk for the algebra row \(F\) of length \(m\). Contraction and transposition have no conjugation. The only nonanalytic coefficients used below are explicitly continuous in the bidisk variable. All holomorphic parameter maps with values in \(A\) or \(C\) use the Banach norms. Write \(K_R=\{U\in A^m:R U=0\}\). All individual rows for which we take kernels below have algebra right inverses. In the bidisk algebra this follows from the gap by the character description, or one can use the given inverses. No bound for such an inverse is implicit.

## 1. A single direction over the coordinate polydisk

First let \(R=R(t)=F-t^t\), \(t\in\mathbb C^m\), \(|t|_\infty\le r\le\delta/(4m)\). Consider an algebra row \(h\), \(\|h\|_\infty\le1\), independent of \(t\). Suppose at each \(t\) there is an \(A\)-linear map
\[
          V_t:K_R\longrightarrow A^m,\quad
          R V_t U=hU,\quad \|V_t\|\le B .
\]
The only parameter regularity needed is that the tensors
\[
          E_t(v,w)=V_t\big((Rv)w-(Rw)v\big)                         \tag{KTR1}
\]
on pairs of basis vectors be holomorphic for \(|t|_\infty<r\). For \(m\ge3\), there is a holomorphic \(A^{m\times m}\)-valued function \(D\) on this open polydisk with
\[
  \boxed{\quad R D=h,\qquad
       \sup_{|t|_\infty\le r/2}\|D(t)\|_\infty
               \le C_{m,\delta}(1+B)/r .\quad}                    \tag{KTR2}
\]
In particular \(h=e_j^t\) for **one** \(j\) gives an inverse in column \(j\). Conversely \(R D=h\) gives the lifts by restriction of \(D\). Equivalently one can seek just an alternating algebra tensor \(E_t\) with holomorphic coefficients satisfying
\[
       R E_t(v,w)=(Rv)hw-(Rw)hv,\qquad E_t(K_R,K_R)=0 .
\]
In fact \(V_t U=E_t(p_t,U)\) on the kernel, with \(p_t\) as below. To see this, first use any algebra inverse in place of \(p_t\). The vanishing on kernel pairs shows independence of the inverse and gives (KTR1) by decomposing both inputs along that inverse. Pointwise, the algebra kernel spans the whole numerical kernel by applying the projection along this same inverse to basis vectors. Thus replacing the inverse by \(p_t\) preserves the value pointwise. This bounds \(B\) by \(C_{m,\delta}\) times a bound for the finitely many entries of \(E_t\).

Here are the trace calculations. Suppress \(t\) and form the algebra row
\[
                G(v)=\sum_k (E(v,e_k))_k .
\]
For \(U\in K_R\) one has \(G(U)=-R V_t U=-hU\). Hence \(G+h=bR\) for a scalar \(b\in A\), by applying this identity on the kernel after subtracting a right inverse times \(Rv\). This scalar is holomorphic in \(t\), with norm at most \(C_{m,\delta}(1+B)\). Indeed one can compute it as \((G+h)p_t\), with \(p=F^*/|F|^2,\ p_t=p/(R(t)p)\) a \(C^m\)-valued holomorphic map of norm at most \(2/\delta\). The algebra-valued conclusion holds for each parameter separately, hence holomorphy holds in the closed subspace.

For a fixed basis vector \(u\) form the matrix
\[
        Z_u(v)=E(v,u)+u(hv)-(hu)v .
\]
Its columns are in \(K_R\), directly by (KTR1). Antisymmetry gives
\[
       \operatorname{tr}Z_u=-G(u)+(1-m)hu=(2-m)hu-bRu .
\]
Differentiation of \(R Z_u=0\) gives \(R\partial_{t_k} Z_u=e_k^t Z_u\), so
\[
    (2-m)hu
         =R\left(bu+\sum_k(\partial_{t_k} Z_u)e_k\right).
\]
The Cauchy estimate on the half polydisk proves (KTR2). In length two the coefficient is zero. This is consistent with the two-entry construction in §4.

For example, suppose \(A(t,z)\) is a \(C^{m\times m}\)-valued holomorphic function on the product of two open coordinate polydisks of radius \(r\), with norm at most \(B_0\), such that
\[
          A(t,t)=I,\qquad A(t,z)K_{R(t)}\subset K_{R(z)} .          \tag{KTR3}
\]
Here and below this inclusion requires **algebra-valued** outputs on the kernel. The symbol \(A(t,z)\) denotes a matrix and \(A\) without arguments denotes the algebra. Differentiate in \(z_j\) at \(z=t\). The resulting matrix on \(K_{R(t)}\) gives \(V_t\) for \(h=e_j^t\) with norm at most \(2B_0/r\) on \(|t|_\infty\le r/2\). The algebra and holomorphy conditions follow by differentiation and (KTR1). Consequently
\[
 \boxed{\quad
       M(F)\le K(r/4)\le C_{m,\delta} B_0/r^2\quad(m\ge3).
       \quad}                                                     \tag{KTR4}
\]
Here \(M(F)\) is the infimum algebra inverse norm and \(K(a)\) the inverse cost for \(F-a t^t\) in the joint polydisk algebra, as in [R413 §1](2026-12-27-r413-two-exponents-and-a-fixed-tensor-replacement.md). The family on the smaller closed polydisk is in that algebra after rescaling by Taylor approximation. Conversely a joint inverse \(Y(z)\) on the radius \(r\) polydisk gives
\(A(t,z)=I+Y(z)(R(t)-R(z))\) at cost at most \(1+2\sqrt m\,r\sup\|Y\|_\infty\).
Thus the logarithm of the infimum transport cost on radius \(r\) is at least \(\log K(r/4)-O_{m,\delta}(1+\log(1/r))\) and at most \(\log K(r)+O_m(1)\). No comparability of \(K(r)\) with \(K(r/4)\) is assumed.

## 2. All directions at one point

There is a separate obstruction without derivatives in \(t\). Suppose \(m\ge3\), \(B,L\ge1\). Require just **one** \(A\)-linear map \(V:K_F\to A^m\) of norm at most \(B\) with \(F V U=U_j\), for a fixed index \(j\). For each \(U\in K_F\) and each \(k\) suppose \(U_k=F D_k\) at cost \(\|D_k\|_\infty\le L\|U\|_\infty\), with no linearity for these latter choices. Then
\[
                   \boxed{M(F)\le C_{m,\delta} B L .}             \tag{KTR5}
\]
In particular if there are such linear lifts of norm at most \(B\) for all \(j\), then \(M(F)\le C_{m,\delta}B^2\) in every length at least three. This applies at the center to the derivatives in \(z\) of a transport just from \(K_F\) to the moving kernels, with no other starting point given.

Use the trace calculation of §1 at a single point, with \(h=e_j^t,\ u=e_j\). It gives a scalar \(b\) and a kernel matrix \(Z_u\) of norms at most \(C_{m,\delta}B\) with
\[
                     (2-m)=b F_j+\operatorname{tr}Z_u .
\]
The diagonal entry \((Z_u e_k)_k\) equals \(F D_k\) at cost at most \(C_{m,\delta}BL\) by the second hypothesis applied separately to each column. Summing and dividing proves (KTR5).

There is a version involving only a finite list of kernel columns, without any prior map \(V\). Suppose \(E(v,w)\) is a bounded alternating algebra tensor as in §1 with \(t=0,\ h=e_j^t\). Then
\[
   \boxed{\quad
      |2-m|\ M(F)
      \ \le\ C_{m,\delta}(1+\|E\|_\infty)
               + \sum_k \inf_{F D=(Z_{e_j}e_k)_k}\|D\|_\infty .
      \quad}                                                      \tag{KTR6}
\]
Here the tensor norm can be the largest entry norm and \(Z_{e_j}\) is formed from \(E\) by the displayed formula in §1. This follows from the same trace calculation with arbitrary slack. The term \(k=j\) vanishes because \(E(e_j,e_j)=0\). Thus for a tensor of size \(o(M(F))\) and \(M(F)\to\infty\), at least one of the other \(m-1\) entries costs \(\gtrsim_m M(F)\) to divide. Conversely a choice \(E(v,w)=Y((Fv)w_j-(Fw)v_j)\) with \(FY=1\) always exists, of size at most \(2\|Y\|_\infty\). For this choice \(Z_{e_j}(v)=Y((Fv)-F_jv_j)+e_jv_j-v\).

On the selected failing sequence of [R397 §3](2026-12-27-r397-bounded-kernel-columns-detecting-first-powers.md) there is a stronger obstruction if the first projection stays positive. Use an original exact norming law, \(\lambda=M(F)^{-1}\), \(g\) the normalized minimizing column, \(Jf=P_X\bar f\) on the analytic second norm closure \(X\), and \(b_*=\lambda l(1+\log l)^2\), \(l=1+\log(1/\lambda)\). Assume here that all the linear lifts \(V_j\) of norm at most \(B\) exist. Every \(U\in K_F\) of norm at most one satisfies
\[
            \left|\int U_j\,d\nu\right|
           =\left|\int F V_j U\,d\nu\right|\le\lambda B
\]
by \(M_F^*1=\lambda g\). Applying (BKT5) at \(x=1\) and \(h=e_j^t\), with the limiting convention of that section, gives
\[
                       \|Jg\|_2^2\le C_m'(\lambda B+b_*) .         \tag{KTR7}
\]
Here \(C_m'\) may depend on the original class. This implication is conditional and does not assume a positive lower bound on the first projection.

## 3. Selection by averaging a transport

Return to the general shifts of [R409 §1](2026-12-27-r409-holomorphic-shift-families-and-inverse-costs-of-every-tensor-power.md),
\[
       R(t)=F-\sum_{j=1}^d t_j H_j,\qquad
       \|H_j\|_\infty\le1,\qquad 0<r\le\delta/(4d).
\]
Assume every \(|t|_\infty\le2r\) has an algebra inverse \(Y_t\) of cost at most \(M\), with \(M\ge1\). Suppose a transport satisfying (KTR3) exists on a neighborhood of the product of the closed radius \(r\) polydisks with bound \(B_0\) on that product. Here both parameters have length \(d\). On the distinguished boundary at radius \(r\) choose piecewise continuous algebra inverses \(Y_t\) of norm at most \(2M\). This is possible by a finite cover by local holomorphic choices \(Y_u/(1+(R(t)-R(u))Y_u)\), using geometric series and a finite measurable subdivision subordinate to the cover. Define
\[
          \widehat Y(z)=\int_{|t_j|=r}
                   A(t,z)Y_t\prod_{j=1}^d\frac{dt_j}{2\pi i(t_j-z_j)} .
\]
This Bochner integral is \(C^m\)-valued and holomorphic in \(z\) on the open radius \(r\) polydisk. For fixed \(z\), both
\[
        [A(t,z)Y_t]_{C^m/A^m},\qquad R(z)A(t,z)Y_t
\]
are independent of the choice of inverse at \(t\) by (KTR3). Thus they extend holomorphically in \(t\) over the entire integration polydisk by taking the local choices. Cauchy's formula evaluates them at \(t=z\) as zero and one, respectively. Passing the quotient and the row through the integral proves
\[
          \widehat Y(z)\in A^m,\quad R(z)\widehat Y(z)=1,\qquad
          \sup_{|z|_\infty\le r/2}\|\widehat Y(z)\|_\infty
                        \le 2^{d+1} B_0 M .                       \tag{KTR8}
\]
No bounded linear section of the quotient was used.

If \(A(s,z)A(t,s)=A(t,z)\) on all \(C^m\), one may prescribe any algebra inverse \(Y_*\) at any one point \(z_*\) with \(|z_*|_\infty\le r/2\), \(\|Y_*\|_\infty\le M_*\). Add to \(\widehat Y(z)\) the kernel column \(A(z_*,z)(Y_*-\widehat Y(z_*))\). The result is holomorphic, interpolates \(Y_*\), and has bound
\[
                       B_0(2^{d+2}M+M_*)                          \tag{KTR9}
\]
on the half polydisk. Indeed the transported integral at \(z_*\) has integrand \(A(t,z)Y_t\) with the original Cauchy kernel at \(z_*\), saving a second factor \(B_0\). The full matrix composition law matters here, since \(Y_t\) is not in the kernel.

## 4. Common exterior cycles

For each \(\alpha\) in a fixed finite list let \(Z_\alpha\) be an algebra exterior vector of degree \(m-2\). Suppose
\[
 \iota_F Z_\alpha=\iota_{H_j}Z_\alpha=0\quad\text{for every }j,\alpha,
 \qquad
 H_j v=\sum_\alpha[Z_\alpha\wedge v_{j\alpha}\wedge v],\qquad
 S=\max_j\sum_\alpha\|Z_\alpha\|_\infty\|v_{j\alpha}\|_\infty        \tag{KTR10}
\]
with algebra columns \(v_{j\alpha}\), where brackets denote the standard top coefficient. Then (KTR8) and (KTR9) hold with
\[
                  B_0=2+4dr S/\delta .                           \tag{KTR11}
\]
In particular for uniformly bounded \(S\) there is no extra power of \(M\), and one can interpolate an arbitrarily near-minimal central inverse without controlling any differences between the given inverses. The norm on the whole parameter polydisk need not be near-minimal. For one cycle in \(\ker\iota_F\) the other contraction conditions in (KTR10) are automatic by simplicity, as in [R400 §2](2026-12-27-r400-uniform-division-of-exterior-products-of-near-inverses.md). For \(m=2\) take the scalar \(Z=1\) and use the alternating form to represent all rows, with \(S\le1\).

Write \(p,p_t\) as in §1 using the present \(R\), and
\[
 \begin{split}
    v_\alpha(t,z)&=\sum_j(z_j-t_j)v_{j\alpha},\quad
      \Omega=R(t)-R(z),\\
    d_{t,\alpha}(U)&=[Z_\alpha\wedge p_t\wedge U],\\
    A(t,z)U&= U+\sum_\alpha v_\alpha(t,z)d_{t,\alpha}(U).
 \end{split}
\]
The continuous matrix is holomorphic in both parameters on a neighborhood of the required closed product, equals the identity on the diagonal, and has norm at most \(1+4drS/\delta\) there on the closed product. For \(U\in K_{R(t)}\) each \(d_{t,\alpha}(U)\) belongs to \(A\). Indeed \(Z_\alpha\in\bigwedge^{m-2}\ker R(t)\) pointwise by splitting off a right inverse. Replace \(p_t\) in the determinant by any algebra inverse. The difference is a top wedge in an \((m-1)\)-dimensional kernel and vanishes. This is where the common cycles ensure the algebra condition.

First suppose some two-by-two minor of \(F,H_j\) for some \(j\) is not identically zero. Its nonzero points are dense in the closed bidisk, by holomorphicity in the interior and continuity. At any such point all \(Z_\alpha\) are proportional, since they lie in the top exterior power of the common kernel of these two independent rows. Write \(Z_\alpha=c_\alpha Z\) there with \(Z\) a generator of that line. If all \(Z_\alpha\) are zero then all \(H_j\) vanish there by (KTR10), a contradiction, so \(Z\) satisfies all the contraction conditions. Put \(v=\sum_\alpha c_\alpha v_\alpha(t,z)\) and \(d_t(U)=[Z\wedge p\wedge U]/(R(t)p)\). At this point
\[
     \Omega U=[Z\wedge v\wedge U],\qquad
     A(t,z)U=U+v d_t(U),\qquad \Omega v=0 .
\]
For \(R(t)U=0\), decomposing \(v\) along \(p_t\) and the kernel gives \(\Omega U=(R(t)v)d_t(U)\). Since \(R(z)v=R(t)v\), this proves \(R(z)A(t,z)U=0\). On **all** vectors \(U\) and for any intermediate \(s\), one has
\[
              d_s(A(t,s)U)=d_t(U).
\]
Indeed \([Z\wedge p\wedge v(t,s)]=-(R(t)-R(s))p\), where \(v(t,s)=\sum_\alpha c_\alpha v_\alpha(t,s)\). Substitution gives the identity and additivity of \(v(t,s)+v(s,z)=v(t,z)\) gives the full composition law. Everything required of the displayed matrix extends by continuity to all points. The pointwise generator and the \(c_\alpha\) were only used to check identities, with no analytic choice required.

If all such minors vanish identically, then \(H_j=a_j F\) with \(a_j=H_j p\) algebra-valued by replacement of \(p\) by an algebra inverse of \(F\), and \(\|a_j\|_\infty\le1/\delta\). All kernels agree, so the identity matrix suffices. This proves (KTR11).

## 5. A partial set of exterior directions

Let \(d=p_0+d_1\), \(p_0,d_1\ge1\). Split the parameters into the first \(p_0\) and the remaining \(d_1\) coordinates. Assume that for **each** frozen choice \(|s|_\infty\le2r\) of the remaining parameters, (KTR10) holds for the first \(p_0\) directions and base
\(F_s=F-\sum_{j>p_0}s_j H_j\), with the same bound \(S\). No continuity in \(s\) of these data is assumed. Then on the radius \(r/16\) polydisk in all parameters one obtains a holomorphic inverse of norm at most
\[
 \boxed{\qquad
 C_{m,d,\delta} M_1(1+r M_1)^{2\min(d_1,m-2)},\qquad
 M_1=2^{p_0+1}(2+8p_0rS/\delta)M .
 \qquad}                                                         \tag{KTR12}
\]
For bounded \(S\) the dependence on \(M\) improves on (HST1) whenever \(d_1<\min(d,m-2)\). This last assertion concerns the exponent for large \(rM\).

Indeed \(|F_s|\ge\delta/2\), and for first parameters of radius \(r\) the row displacement has norm at most \(\delta/4\). Thus the continuous inverses \(p_t\) from the proof of §4 are bounded by \(4/\delta\) on a closed product of the needed radii and holomorphic in the first parameters on a neighborhood. With the actual individual inverses supplied on the original full polydisk, (KTR8) gives a first-parameter holomorphic inverse of cost \(M_1\) on the half polydisk at each frozen \(s\). It belongs after rescaling to the joint algebra on the original bidisk and these first parameters by Taylor approximation.

Apply (HST1) of R409 to this joint algebra with base
\((F-\sum_{j\le p_0} t_j H_j)/2\), other directions \(H_j/2\), gap \(\delta/4\), and radius \(r/4\). The base upper bound is at most one and the gap is at least \((\delta-p_0 r/2)/2\). The radius condition \(r/4\le\delta/(16d_1)\) holds and individual inverses of cost \(2M_1\) are already available. Undoing the normalization gives (KTR12). This second stage does not assert interpolation.

For the full independent coordinate shifts in length \(m\ge3\), the common cycles in (KTR10) would have to be zero, by contraction with all the coordinate rows. More generally (KTR2) precludes uniformly bounded holomorphic lifts of even one fixed coordinate on the moving kernels of a selected failing sequence at inverse polylogarithmic radius. The first open estimate is a smaller **power** bound for those lifts, for instance \(B\le M(F)^{2m-3-\epsilon}\) with fixed \(\epsilon>0\) on that radius. By (KTR2) this would improve the prefactor of (HST2) up to polylogarithms, after taking a smaller parameter polydisk. A concrete test is whether one can choose the alternating tensor in (KTR1) holomorphically by correcting the constant lift \(v(hw)-w(hv)\) to vanish whenever both inputs are in the kernel. Its contraction with \(R\) already has the required value, but the vanishing does not follow in length at least three. Neither a general improvement for independent coordinates nor strictness is proved here.
