# R403. Growing direction bounds and a finite kernel minimization

27 December 2026. Endpoint. Working proof conditional on failure alone. The direction in the perturbation may concentrate. For a direction of bounded second norm the relevant small parameter here is its **squared global bound times the descent parameter**. We keep an explicit error through a finite choice of the testing kernel. This also gives an independent variational proof of the type of bound in [R402 (KTR1)](2026-12-27-r402-representing-a-first-projection-by-an-analytic-kernel-matrix.md), a small improvement of the constant, and an enlargement of the space in (KTR3).

## 1. Estimates

Use the selected parents of [R199 (SAP1)–(SAP2)](2026-12-26-stability-under-analytic-row-perturbations.md) and the exact laws of [R398 §1](2026-12-27-r398-two-perturbations-and-the-first-projection.md). Thus \(F\) is an algebra row on the closed bidisk of fixed length \(m\ge2\), with \(\delta-o(1)\le |F|\le1\). Its reciprocal inverse cost \(\lambda\) tends to zero. Write
\[
 l=1+\log(1/\lambda),\quad b=\lambda l(1+\log l)^2,\quad k=m-2 .
\]
For any of the original exact probabilities \(\nu\), take \(X=\overline{A(\mathbb D^2)}^{L^2(\nu)}\), \(J f=P_X\bar f\), and the normalized minimum \(g\) with
\[
     M_F^*1=\lambda g,\qquad Fg=\lambda,\qquad |g|=1\quad\nu\text{-a.e.}
\]
A global bound \(M\) means membership in the second norm closure of the algebra functions bounded by \(M\) on the closed bidisk. Use the operator norm there, and Hilbert–Schmidt norms for integrated matrix squares. All unmarked norms are second norms. We use \((x,y)=\Re\langle x,y\rangle\) with first-argument linear complex inner products. Integrals are in \(\nu\).

Let \(h\) be any scalar of global bound \(M\ge1\) with \(\|h\|\le1\), and put
\[
                     L=\log(1/(bM^2)).
\]
All estimates below are uniform for sufficiently large \(L\). Constants may depend on the original class. In particular \(M\) can be any moving \(o(b^{-1/2})\). Then
\[
 \begin{split}
 \|J(hg)\|^2&\le k/2+O(L^{-1/4}),\\
 \|J(hg)\|^2&\le
      \frac{43 k}{86+\sqrt{6667}+43 k}
       +O\big(L^{-1/4}+\|\Im h\|\big)\qquad(\|h\|=1).
 \end{split}                                                    \tag{FKM1}
\]
A constant phase of \(h\) can always be chosen before using the second inequality. For \(h=1\) the denominator on the odds scale is \((86+\sqrt{6667})/43>343/88\). This gives a positive bound for \(m>2\). No claim of vanishing is made there.

Here is the simultaneous bilinear form. Fix \(0<T<\infty\). For \(0\le s\le1\) let
\[
 \begin{split}
 W_s(h)&=\frac{\|\Re h\|^2}{1+s}+\frac{\|\Im h\|^2}{1-s} \quad(s<1),
                  \qquad W_1(h)=\|\Re h\|^2/2,\\
 \alpha&=70s/43,\qquad c_s=\max\left\{
 \frac12+\frac{(s-\alpha/2)^2}{4(1-\alpha^2/8)},
               \frac{2}{2+\sqrt{4-(\alpha-s)^2}}\right\}.
 \end{split}
\]
For all \(u\in X^m\), \(r_0\in X\) of norms at most one and \(0\le t\le T\),
\[
 \boxed{\begin{split}
  2t\left|\int h\,u^t g\right|
   &\le k W_s(h)+c_s t^2\|\bar u-g r_0\|^2\\
   &\quad+C_T\left(L^{-1/4}+\operatorname{dist}(r_0,\bar X)
                        +{\bf1}_{s=1}\|\Im h\|\right).
 \end{split}}                                                    \tag{FKM2}
\]
The superscript \(t\) means ordinary transpose. The cost of the discarded skew part at \(s=1\) is included separately. Neither \(u\) nor \(r_0\) needs a global bound.

## 2. Linearizing at large global bound

We refine [R398 (TEP3)–(TEP9)](2026-12-27-r398-two-perturbations-and-the-first-projection.md). Take an analytic matrix \(H\) of global bound \(D\ge1\), \(\|H\|\le C_1\). Let \(0<a<1/16\) satisfy \(bD^2\le a\). There exists a matrix \(Z\) of global bound \(C_m D/a\) such that, writing \(B_Z=Z^*g\),
\[
 \begin{split}
   &FZ=0,\qquad B_Z\perp X^m,\qquad \|Z\|\le C,\\
   &\|Z\|^2+\|B_Z\|^2\le -2\Re\int\operatorname{tr}(H Z)
                                    +C/\sqrt{\log(1/a)},\\
   &\|P_{\bar X}(B_Z+Hg)\|\le C/\sqrt{\log(1/a)} .
 \end{split}                                                     \tag{FKM3}
\]
Here the constants can depend on \(C_1\). We only need sufficiently small \(a\).

Indeed let \(h_i\) be a row of \(H\). At each dyadic \(a\le r\le\sqrt a\) use the four columns of (TEP3) with row \(h_i/D\), and the Fourier coefficients \(G_j\) there. In the notation of (TEP4) multiply \(W_r,V_r,Z_r\) by \(D\) and denote the results by \(W,V,Z^{(i)}\) for this scale. Thus
\[
 W=D G_1/r,\quad V=D G_{-1}/r,\quad Z^{(i)}=V-g h_i G_{-2}.
\]
The scaled second moment \(E=D^2 E_r\) satisfies
\[
 E\le C bD^2/r-2\Re\int h_i V,\quad \|W\|^2+\|V\|^2\le E,\quad
     \|G_0-g\|+\|G_{-2}\|\le 2r\sqrt E/D .
\]
Consequently \(E\le C\) by \(\|h_i\|\le C_1\). Replacing \(V\) by \(Z^{(i)}\) costs \(O(r)\) in second norm. Also \(P_X(W^*g)=J(h_i G_0)\) by (TEP5), with error \(O(r)\) upon replacing \(G_0\) by \(g\).

The important scaling occurs in (TEP7). Write
\[
 \mathcal L_r=(2D/r)\mathbb E_\theta
               \bar\theta[1-\Re(g^*G(\theta))]=-(g^*W+V^*g).
\]
The brackets are nonnegative. Their mean integral equals
\[
      C_0 b r-(r^2/D^2)\Re\int h_i V=O(r^2/D^2).
\]
Hence \(\|\mathcal L_r\|_1\le C r/D\) and
\(\|\mathcal L_r\|_\infty\le4D/r\). Their cross-scale inner products are bounded by \(C\min(r/r',r'/r)\), with **no** \(D\) loss. Averaging over the dyadics therefore gives second norm \(O(1/\sqrt{\log(1/a)})\). After the preceding replacement and averaging, the corresponding column \(W_i\) and kernel column \(Z_i\) satisfy \(g^* W_i+Z_i^*g=O(1/\sqrt{\log(1/a)})\) in second norm. The mean of \(C bD^2/r\) is \(O(1/\log(1/a))\), since \(\sum_r r^{-1}\le 2/a\). Convexity in the averaged moment inequality, followed by \(\|W_i\|\ge\|g^*W_i\|\), proves the quadratic bound in (FKM3). Conjugating the projection formula gives the last bound. The kernel condition is exact at each scale, and \(Z_i^*g\perp X\) by testing \(M_F^*1=\lambda g\) on \(Z_i\) times analytic inputs. This also follows directly from (TEP5). Products of the global limits preserve their stated global bounds by joint approximation and the uniform pointwise bounds at the individual parent.

## 3. A direction chosen by finite minimization

Multiply \(u\) by a constant phase and \(r_0\) by its conjugate so that \(\int h\,u^t g=p_0\ge0\). Put
\[
     v=\bar u-g r_0,\qquad \eta=\operatorname{dist}(r_0,\bar X).
\]
For any globally bounded analytic matrix \(Y\) with \(FY=0\), use \(B_Y=Y^*g\) and the real-linear isometric involution \(S Y=Y^*\) on the ambient second norm space. Consider
\[
 \begin{split}
 f(Y)&=-\|Y\|^2-\|B_Y\|^2-2\Re\int h\,\operatorname{tr}Y
                                      -2t(B_Y,v),\\
 \mathcal E(Y)&=-f(Y)+(s/2)(Y,SY).
 \end{split}
\]
For each bound \(D\), minimize \(\mathcal E\) over the closed convex set of kernel matrices of global bound \(D\). This minimum exists and is unique. The quadratic part is at least \(\|Y\|^2/2\), the linear part costs at most \(C_T\|Y\|\), and zero belongs to the set. For example a minimizing sequence is Cauchy by the midpoint inequality. All minimizers have norm at most \(C_T\), and all minima belong to \([-C_T,0]\).

Set
\[
 n=\lfloor\sqrt L\rfloor,\qquad D_j=M\exp(j\sqrt L/8)
                      \quad(0\le j\le n),\qquad a=\exp(-\sqrt L/16).
\]
Among the \(n\) successive pairs of sets some pair has minimum drop at most \(C_T/n\). Write \(K,\widehat K\) for the minimizers at the smaller and larger bounds \(D_j,D_{j+1}\) in that pair. Strong convexity at the larger minimizer gives \(\|K-\widehat K\|\le C_T n^{-1/2}\).

Take the **analytic direction**
\[
                              H=h I+(s/2)K .
\]
It has bounded second norm and global bound at most \(2D_j\). Since \(b(2D_j)^2\le4e^{-3L/4}\le a\) for large \(L\), (FKM3) supplies a \(Z\) of bounded second norm and global bound at most \(D_{j+1}\). For the latter use \(C_m(2D_j)/a\le D_{j+1}\) for large \(L\). Thus this output is admissible at the larger minimization. All errors in (FKM3) are \(O_T(L^{-1/4})\).

By \(B_Z\perp X^m\) we have \((B_Z,\bar u)=(B_Z,v)\). Also
\[
 |(K g,g r_0)|\le C_T\eta .
\]
Indeed \(d_K=g^*K g\perp\bar X\) by testing \(B_K\) against analytic multiples of \(g\), and \(\|d_K\|\le\|K\|\). The last line of (FKM3) now gives
\[
       2t p_0=-2t(B_Z,v)-st(Kg,v)+O_T(L^{-1/4}+\eta).
\]
The quadratic inequality in (FKM3) therefore implies
\[
 2t p_0\le f(Z)-s(K,SZ)-st(Kg,v)+O_T(L^{-1/4}+\eta).              \tag{FKM4}
\]
This is where the factor \(s/2\) in the direction is used.

We may replace \(K\) on the right by \(\widehat K\) at additional cost \(O_T(L^{-1/4})\). By the first-order variational inequality for \(\mathcal E\) at \(\widehat K\), and concavity of \(f\),
\[
 f(Z)-s(\widehat K,SZ)\le f(\widehat K)-s(\widehat K,S\widehat K).
\]
Indeed the derivative of \(Y\mapsto (s/2)(Y,SY)\) there in the direction \(Z-\widehat K\) is \(s(\widehat K,S(Z-\widehat K))\). Thus (FKM4) gives a **single** bounded-second-norm kernel \(Y=\widehat K\) with
\[
        2t p_0\le f(Y)-s(Y,SY)-st(Yg,v)+O_T(L^{-1/4}+\eta).
                                                                    \tag{FKM5}
\]
The kernel used in the direction need not equal the output. This argument never takes the pointwise adjoint of a measured matrix as an analytic direction.

## 4. The self-pairing

Use \(P=gg^*\), \(Q=d_F d_F^*\), \(\Pi=I-P-Q\), where
\[
 d_F=(F^*-\lambda g)/\sqrt{|F|^2-\lambda^2}.
\]
The positive gap ensures \(\|QY\|\le C_\delta\lambda\|Y\|\). Write
\[
 B=Y^*g,\quad C=\Pi Yg,\quad \Theta=\Pi Y\Pi,\quad
       x=g^* B,\quad d=g^*Yg=\bar x,\quad \ell=g^* v.
\]
Here \(B\perp X^m\), \(d\perp\bar X\), and \(\operatorname{dist}(\ell,\bar X)\le\eta\) since \(g^*\bar u\in\bar X\). Consequently
\[
 \begin{split}
  \Re\int h\,\operatorname{tr}Y&=\Re\int h\,\operatorname{tr}\Theta+O_T(\lambda),\\
  (Yg,v)&=(C,v)+O_T(\lambda+\eta),\\
  (C,B)&=-\Re\int d^2+O_T(\lambda).
 \end{split}
\]
The first identity uses \(\int h d=0\). The second and third follow by \(Yg=C+gd+QYg\), \(Yg\in X^m\) and \((gd,B)=\Re\int d^2\). In particular
\[
 \begin{split}
 (Y,SY)&=\Re\int\operatorname{tr}\Theta^2+(C,B)+O_T(\lambda),\\
 \|Y\|^2&\ge\|B\|^2+\|C\|^2+\|\Theta\|^2 .
 \end{split}                                                       \tag{FKM6}
\]
For the trace square discard blocks meeting \(QY\) by Cauchy–Schwarz. The remaining terms besides \(\Theta^2\) contribute \(\Re\int d^2+2(C,B)\), proving the sign in (FKM6).

Writing \(\Theta=\Theta_1+i\Theta_2\) with Hermitian \(\Theta_j\) supported on \(\Pi\), the contribution of this block in (FKM5) is bounded above by
\[
 \begin{split}
 &-(1+s)\|\Theta_1\|^2-(1-s)\|\Theta_2\|^2
      -2\Re\int h\,\operatorname{tr}\Theta\\
 &\qquad\le kW_s(h)+C_T{\bf1}_{s=1}\|\Im h\|.
 \end{split}
\]
Use \(\|\Pi\|^2=k\) and complete the two squares, or bound the second linear term by \(\sqrt k\|\Im h\|\|\Theta_2\|\) times two when \(s=1\). All terms \(O_T(\lambda)\) are absorbed in \(O_T(L^{-1/4})\).

It remains to bound
\[
 -2\|B\|^2-2t(B,v)-\|C\|^2-s(C,B)-st(C,v).                        \tag{FKM7}
\]
Let \(E=B+t v/2\). Replace \(-s(C,B)\) by
\(-\alpha(C,B)-(\alpha-s)\Re\int d^2\), up to \(O_T(\lambda)\). Then (FKM7) is bounded by \(t^2\|v\|^2/2\) plus two expressions and \(O_T(\lambda)\). The part perpendicular to \(g\) is at most
\[
 \begin{split}
 &-2\|(I-P)E\|^2-\|C\|^2-\alpha(C,E)
                                      -t(s-\alpha/2)(C,v)\\
 &\qquad\le \frac{(s-\alpha/2)^2}{4(1-\alpha^2/8)}
                                             t^2\|(I-P)v\|^2 .
 \end{split}
\]
Complete the square in \((I-P)E\) and then in \(C\).

For the part along \(g\), set \(\ell_0=P_{\bar X}\ell\), \(x_0=P_{\bar X}x\), \(x_1=x-x_0\). Changing \(\ell\) to \(\ell_0\) costs \(O_T(\eta)\). Since \(d=\bar x\perp\bar X\),
\[
   \left|\int d^2\right|=|\langle d,x_1\rangle|\le\|x\|\|x_1\|.
\]
Put \(\beta=\alpha-s\ge0\) and \(\theta=1-\sqrt{1-\beta^2/4}\). Then
\(\beta\|x\|\|x_1\|\le\theta\|x\|^2+(2-\theta)\|x_1\|^2\) by \(\theta(2-\theta)=\beta^2/4\), also valid for \(\beta=0\). We obtain
\[
 \begin{split}
  -2\|x+t\ell_0/2\|^2-\beta\Re\int d^2
   &\le -2\|x_0+t\ell_0/2\|^2+\theta\|x_0\|^2\\
   &\le \left(\frac{2}{2+\sqrt{4-\beta^2}}-\frac12\right)
                                              t^2\|\ell_0\|^2 .
 \end{split}
\]
This bounds (FKM7) by \(c_s t^2\|v\|^2+O_T(\lambda+\eta)\) and proves (FKM2).

## 5. Consequences and checks on the constants

Put \(u=J(hg)\), \(p=\|u\|^2\), so that \(\int h u^t g=p\). For \(s=0\), \(t=2\), \(r_0=0\) we have \(c_s=1/2\), giving the first inequality of (FKM1). A stronger version at \(\|h\|=1\) uses \(r_0=p h\), for which
\[
          \|\bar u-g r_0\|^2=p(1-p),\qquad
          \operatorname{dist}(r_0,\bar X)=p\,\operatorname{dist}(h,\bar X).
\]
Thus even for complex directions the leading bound for \(p\) is \(k/(2+k)\) if \(\operatorname{dist}(h,\bar X)\to0\). At \(s=1\) we have
\[
 c_1=\max\left\{\frac12+\frac{32}{2473},\frac{86}{86+\sqrt{6667}}\right\}
                         =\frac{86}{86+\sqrt{6667}}<\frac{176}{343}.
\]
Both comparisons follow by squaring the positive sides after isolating the radical. Use \(W_1(h)\le1/2\) and \(\operatorname{dist}(h,\bar X)\le2\|\Im h\|\). In either case (FKM2) takes the form
\[
      2t p\le a_0+c_s t^2 p(1-p)+\mathrm{error}
\]
with \(a_0=k\) at \(s=0\) and \(a_0=k/2\) at \(s=1\). Take \(t=c_s^{-1}+a_0\), a fixed class constant. The left side minus the leading right side vanishes at \(p_*=a_0c_s/(1+a_0c_s)\) and increases with derivative at least \(c_s t^2\) for \(p\ge p_*\). This proves the claimed error estimates without division by \(1-p\).

As a separate signed test, suppose a global scalar \(U\) has bound one and \(\|U-\mathbf1_E\|\le\xi\sqrt{\nu(E)}\) for some measurable set of positive mass, \(0\le\xi\le1/2\). If \(\nu(E)/b\to\infty\), use \(h=U/\|U\|\) in (FKM1), so \(M\le2/\sqrt{\nu(E)}\) and \(\|\Im h\|\le2\xi\). By contraction of the projection,
\[
   \frac{\|J(\mathbf1_E g)\|^2}{\nu(E)}
     \le \frac{43 k}{86+\sqrt{6667}+43 k}
             +O\left(\xi+(\log(\nu(E)/b))^{-1/4}\right).           \tag{FKM8}
\]
Indeed \(\|h-\mathbf1_E/\sqrt{\nu(E)}\|\le2\xi\) by the reverse triangle inequality. This is the projection **in the original law**, not a claim that the conditioned law is exact. There is no assumption that arbitrary sets admit these analytic approximations.

For a finite measurable partition \(\{E_j\}\) of arbitrary moving size, suppose \(U_j\) are analytic global limits and
\[
 \sum_j\|U_j-\mathbf1_{E_j}\|^2\le\xi^2,\qquad
 R^2=\mathbb E_\sigma D_\sigma^2,\qquad bR^2\to0 ,
\]
where the \(\sigma_j\) are independent uniform real signs and \(D_\sigma\ge1\) is a global bound for \(\sum_j\sigma_j U_j\). For example a common global column bound \(D\ge1\) on \(n\) entries permits \(R^2=nD^2\). Then
\[
 \sum_j\|J(\mathbf1_{E_j}g)\|^2
  \le \frac{43 k}{86+\sqrt{6667}+43 k}
            +O\left(\xi+(\log(1/(bR^2)))^{-1/4}\right).           \tag{FKM9}
\]
There is **no lower bound on individual masses** here. In fact the signed indicator sum has norm one, and the root mean square over signs of its second norm error from the signed analytic sum is at most \(\xi\). Discard signs where that error exceeds \(1/2\) or \(bD_\sigma^2>(bR^2)^{1/2}\), at probability cost at most \(4\xi^2+(bR^2)^{1/2}\). On the other signs normalize the analytic sum as in (FKM8), at global bound at most \(2D_\sigma\). Its imaginary part and the projection comparison each cost at most twice the error for that sign in second norm. Average and use contraction for discarded signs, and the sign isometry on the left. For \(\xi\ge1/2\) the asserted form follows directly by contraction.

## 6. Larger test space for the trace representation

In [R402 §§1–2](2026-12-27-r402-representing-a-first-projection-by-an-analytic-kernel-matrix.md) enlarge the generating families for \(\mathcal H,\mathcal S\) to sequences of bounded second norm with global bounds \(D\ge1\) allowed to vary subject to
\[
                                bD^2\longrightarrow0 .
\]
For \(\mathcal S\) retain the exact kernel condition. Take the same closed spans in the Hilbert ultraproduct. Then (KTR2)–(KTR4) continue to hold for those enlarged spaces, with a single linear choice in (KTR3). In fact for a generating direction \(H\), apply (FKM3) with \(a=(bD^2)^{1/8}\) on a tail. The output has squared global bound times \(b\) at most \(C_m(bD^2)^{3/4}\), so \(-Z\) defines an element of the enlarged kernel space. With \(L_0=H^*\), (FKM3) gives exactly (KTR4) for \(D_0=-Z\). The equations (KTR2) follow first on generators and then by continuity, just as at common global bound. The linear choice and adjoint construction of R402 §2 uses only closed Hilbert spaces, the projection equation and the quadratic bound just verified. Finite linear combinations stay in the generating families, and the construction extends by continuity as there. In particular (KTR3) can be tested against the representative itself. This enlargement permits concentration on shrinking sets with mass much larger than \(b\) when the corresponding functions have the global bounds. It provides no general closure under products of two unbounded sequences.

## 7. Scope and further test

The finite argument gives a rate on the original laws even for moving directions. Its only use of the row gap beyond the selected perturbations is the control of \(QY\). No assertion about norms of local multipliers in the global algebra has been used. At \(bD^2\) bounded away from zero the scaled second moment term \(C bD^2/r\) need not be bounded as \(r\downarrow0\). This is a limitation of the current estimate. Another limitation is the positive coefficient in (FKM1) when \(m>2\).

A next test is to use (FKM2) with \(r_0\) ranging over near-real analytic functions, to measure the part of \(g^*\bar u\) captured by them, simultaneously with matrix trace tests from the enlarged (KTR3). For growing test functions a necessary check before multiplying representatives is a bound on the second norm of the product. Neither that bound nor a contradiction at the first projection is established here.
