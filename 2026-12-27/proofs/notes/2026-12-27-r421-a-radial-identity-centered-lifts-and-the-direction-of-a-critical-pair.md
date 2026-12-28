# R421. A radial identity, centered lifts and the direction of a critical pair

27 December 2026. Endpoint. Working proof conditional on pair failure and on a trace hypothesis. We obtain three refinements of [R416](2026-12-27-r416-centered-shift-families-and-the-critical-trace-radius.md). For a lift which stays bounded on a fixed larger parameter polydisk the relative slope at scale \(1/q\) exceeds three by at least \(c/(1+\log q)^2\) given the quantitative hypotheses in §3. At scales \(o(q^{-2})\) of a single lift bounded up to \(c/q\), the coefficient becomes \(2+\sqrt5\) even in a prescribed frame. Finally, saturation of the tensor estimate of [R410](2026-12-27-r410-tensor-costs-and-the-range-of-the-pair-trace.md) forces conditional moments of the projective direction of the pair, strengthening the slope bounds in **every** frame. At orders tending to infinity even a bounded normalized tensor cost implies a bound on the relative entropy of the product of Haar and uniform projective measures against the joint law reweighted to Haar.

## 1. Setup

Throughout use the selected rows \(F\) of [R199](2026-12-26-stability-under-analytic-row-perturbations.md) with a fixed gap \(0<\delta\le r=|F|\le1\) on the closed bidisk, the inverse cost \(M\to\infty,\ \lambda=M^{-1}\), and \(q=(1+\log M)(1+\log(1+\log M))^2,\ \Lambda=C_\delta q\). Use either of the two norming laws of R416 §1 with exactly the notation there. In particular \(H\) is the closure of the algebra in second norm on the law \(\mu\), \(\mathcal B=H\cap L^\infty(\mu)\), and \(\ell\) is integration. The row and derivative matrix \(U,N_*\) are those in [A045 (7)–(8)](../../output/pdf/bidisk-corona-2026-12-24/notes/045-trace-powers-and-corona-measures.tex), where \(N_*\) denotes the matrix called \(N\) there. Thus
\[
 F\wedge U=\lambda,\quad U=F\operatorname{adj}N_*,\quad
 T_*=\tfrac12\operatorname{tr}N_*,\quad T=(T_*-a)/D,\quad
 h=(UF^*/r^2-a)/D,\quad J=\begin{pmatrix}0&1\\-1&0\end{pmatrix}.
\]
The weight \(b\) is \(Dr\) for [R229](2026-12-26-the-phase-in-operator-norm.md), and one for the ordinary [R099](2026-12-26-exact-norming-law-and-defects.md) inverse law. For both versions \(D,D^{-1},h,h^{-1},b,b^{-1}\) are bounded, \(|h|Dr=b(1+O_\delta(\lambda^2))\), and (CSF1), (CSF9) give
\[
 \begin{split}
 |\ell(y/h)|&\le C_\delta\lambda^2\|y\|_2,\qquad
 |\ell(FX)|\le C_\delta\lambda\|X\|_2,\\
 |\ell(h^j y)-(j+1)\ell(T^j y)|
      &\le \lambda\Lambda^{j+4}\|y\|_2,\qquad j\ge0.
 \end{split}                                                       \tag{RDL1}
\]
Here \(y\in H,X\in H^2\) (two entries). The exponential choice of constants in the last bound follows directly by dividing A045 (11) at \(j+1\) by \(h\) and using the first bound, as in R416 §3. Both the error and the norm of the analytic multiplier there cost at most a fixed base to the power \(j+2\) times \(q^{j+2}\). We increase \(C_\delta\) once.

Assume (CSF2), namely
\[
 Tg=d+F Y',\quad g\in\mathcal B,\quad |hg|\le1,\quad
 \|Y'\|_2\le M^\beta,\quad Y'\in H^2,\quad
 0\le\beta<1,\qquad d\to x=\sqrt2-1,\quad d\ \text{real}.
\]
Write \(z=hg,\ w=(z-x)/(1-xz)\). The limiting law of \(w\) is \(f\,dm,\ f(w)=1+\Re w\), on the unit circle by (CSF8), with normalized Haar measure \(m\). When convenient we instead use \(w_d=(z-d)/(1-dz)\), with \(\|w_d-w\|_\infty=o(1)\). Set \(t_d=d/(1-d^2)\).

For any constant unitary \(Q\), possibly changing with the row, let \(Y(t)\) be a joint algebra column solving
\[
 (F-t^t Q^*)Y(t)=\lambda,\qquad
 C(s)=\sup_{u\in\mathbb T^2,\ |t|_\infty\le s}|Y(t)(u)|/b(u).
\]
The parameter here has radius \(s\). Use \(v=|FQ|_\infty\). We call \(Y\) centered at scale \(\rho\) if \(C(0)\le1+o(\rho)\).

## 2. An identity along a radial segment

Let \(0<\rho<R<1/2,\ C(R)=O(1)\). Substitute \(t^t=\tau FQ,\ |\tau|\le\rho\), pointwise in the base variables, and write
\[
 U_\tau=Y(t)^tJ,\qquad H_\tau=U_\tau F^*/(D r^2 h),\qquad
 Z_*=1-T/h .
\]
Then
\[
 \boxed{\quad
 H_\tau=(1-\tau)H_0+
  \big[(1-\tau)^{-1}-(1-\tau)\big]Z_*+F L_\tau/h,\quad
 \|L_\tau\|_\infty\le C|\tau|(\Lambda+(R-\rho)^{-1}) .
 \quad}                                                         \tag{RDL2}
\]
Here \(L_\tau\) is an algebra column, holomorphic in \(\tau\). Constants in the estimates about \(Y\) may depend on its stated larger-radius bound.

Indeed \(F\wedge U_\tau=\lambda/(1-\tau)\), so \(U_\tau=U/(1-\tau)-a_\tau F\) for a uniformly bounded algebra scalar, by local division and the gap. Use shift coordinates \(u^t=t^tQ^*\), and at \(u^t=\tau F\) let \(N_\tau\) have rows \(-\partial_{u_i}(Y(t)^tJ)\). Cauchy gives \(\|N_\tau\|_\infty=O((R-\rho)^{-1})\), with an absolute factor for changing coordinates. Differentiating the wedge equation and using the two-by-two adjugate gives
\[
 (1-\tau)F\operatorname{adj}N_\tau=U_\tau,\quad
 U_\tau'=-F N_\tau,\qquad
 a_\tau'=a_\tau/(1-\tau)+\operatorname{tr}N_\tau .
\]
For the last identity use \(N_\tau+\operatorname{adj}N_\tau=(\operatorname{tr}N_\tau)I\). The columns of
\[
 \operatorname{adj}N_\tau-
       \operatorname{adj}N_* /(1-\tau)^2+a_\tau I/(1-\tau)
\]
are in the kernel of \(F\), hence algebra multiples of \((FJ)^t\) bounded by \(C(\Lambda+(R-\rho)^{-1})\). These divisions are holomorphic in \(\tau\) by the same local formulas. Taking traces gives
\[
 a_\tau'=2T_* /(1-\tau)^2-a_\tau/(1-\tau)+F B_\tau
\]
with the same bound on \(B_\tau\). Integration gives
\[
 a_\tau=(1-\tau)a_0+
  \big[(1-\tau)^{-1}-(1-\tau)\big]T_*+
        (1-\tau)F\int_0^\tau B_s/(1-s)\,ds .
\]
Substitution proves (RDL2). In particular the last term is divided by \(h\) only on the law. The formula makes no assertion that \(1/h\) belongs to the algebra.

For later use, the following consequences of (RDL1) hold for all \(j\ge0\), increasing \(\Lambda\) if necessary:
\[
 \begin{aligned}
 \ell(z^j)&=(j+1)d^j+O\big(\lambda M^\beta\Lambda^{2j+8}\big),\\
 \ell(Z_* z^j)&=d^j+O\big(\lambda M^\beta\Lambda^{2j+8}\big),\\
 |\ell((F L/h) z^j)|&\le\lambda\Lambda^{2j+8}\|L\|_2
                                \qquad(L\in H^2).
 \end{aligned}                                                   \tag{RDL3}
\]
For \(j\ge1\) compare with the powers of \(Tg\) by (RDL1) at \(j,j-1\), and telescope \((Tg)^j-d^j\) using the row estimate and the single controlled difference \(F Y'\). In the last line use (RDL1) at \(j-1\) with \(y=FLg^j\), then use its row estimate on \(T^{j-1}FLg^j\). At \(j=0\) use the first bound of (RDL1). All growing powers are absorbed by a fixed increase of the exponential base.

## 3. Gain at the selection radius

Put \(B=1+\log q\). Fix constants \(c_1,c_2,c_3>0\) and consider
\[
 c_1/q\le\rho\le c_2/q,\quad R=(1+c_3)\rho,\quad C(R)=O(1),
 \quad C(0)\le1+O(\rho^2),\qquad |d-x|\le B^{-10}.
\]
Then for some \(c>0\) and all sufficiently late rows,
\[
               \frac{C(\rho)-1}{\rho}\ge3+c B^{-2}.              \tag{RDL4}
\]
The constant can depend on the fixed data, including the upper bounds in the hypotheses. No special choice of frame is required.

Set \(C'=C(\rho)(1+C_\delta\lambda^2)\) large enough to bound \(|H_\tau|\) for \(|\tau|\le\rho\), and \(\alpha=(C'-1)/\rho\). It suffices to work on indices with \(\alpha\le4\), and we may take \(\alpha\ge2\) eventually by (CSF5). From (CSF7) and the sharper center bound we get
\[
 \|1-\Re H_0\|_1=O(\rho^2),\qquad \|H_0-1\|_2=O(\rho).
\]
The first follows by separating positive and negative parts, the second by expanding the square. Define
\[
 B_0=(C'-\Re H_0)/\rho,\qquad
 A=B_0-(H_{-\rho}-H_0)/\rho.
\]
Then \(\Re A\ge0,\ B_0\ge0,\ \|B_0-\alpha\|_1=O(\rho)\). Crucially,
\[
 |A|\le K+E,\qquad K=C_1 B,\quad E\ge0,\qquad \ell(E)=O(B\rho).
                                                                    \tag{RDL5}
\]
Indeed each nonconstant coefficient of \(H_{\rho\zeta}\) in \(\zeta\) has modulus at most \(2\rho B_0\), by a Fourier coefficient of \(C'-\Re H_{\rho\zeta}\). Beyond \(C_2 B\) coefficients use the larger-radius Cauchy bound \(O((1+c_3)^{-k})\). Choose \(C_2\) so the sum of that tail is at most \(\rho\). This proves (RDL5) with \(K\ge B\), using \(E=(1+2\lceil C_2 B\rceil)|B_0-\alpha|\).

By (RDL2),
\[
  A=B_0-H_0+\frac{2+\rho}{1+\rho} Z_*-
                F L_{-\rho}/(\rho h),\qquad
             \|L_{-\rho}/\rho\|_\infty=O(q).
\]
Consequently for integers \(0\le j\le B^{12}\) one has
\[
 \begin{aligned}
 \ell(w_d^j)
   &=\mathbf1_{j=0}+t_d\mathbf1_{j=1}+o(B^{-50}),\\
 \ell(A w_d^j)
   &=(\alpha+1)\mathbf1_{j=0}
                    +(\alpha-1)t_d\mathbf1_{j=1}+o(B^{-50}).
 \end{aligned}                                                   \tag{RDL6}
\]
Here and below the error at these degrees is uniform. To verify this directly, \(B_0-H_0\) differs from \(\alpha-1\) in first norm by \(O(\rho)\). In the other terms and the first line expand \(w_d(z)^j\) through degree \(\lceil B^{14}\rceil\). Every Taylor coefficient has modulus at most one on using the unit disk. The tail in uniform norm, and at \(d\) with its first derivative, is \(O(\exp(-c' B^{14}))\) by Cauchy at radius \(1.1\), where the modulus is at most \(C^{B^{12}}\). Even a factor \(O(q)\) is harmless here. The truncated errors in (RDL3) tend to zero faster than any fixed power of \(1/B\), since \(B^{14}\log\Lambda=o(\log M)\) and \(\beta<1\) is fixed. The ideal functionals are \(p(d)+d p'(d)\) and \(p(d)\) respectively for \(1,Z_*\). This gives (RDL6).

On an auxiliary probability space let \(u\) be a circle point with conditional Poisson law at \(w_d\), taking a point mass at a boundary value. We keep \(A,E\) from the base. Thus (RDL6) holds with \(u\) in place of \(w_d\). Put \(\tau=B^{-8}\), \(s=1-\tau\) and
\[
       p_s(u)=-\frac{(1-u)^2}{(1+s u)^2},\qquad
       a_s(u)=\frac{|1-u|^2}{|1+s u|^2}.
\]
From (RDL6) we obtain
\[
 \Re\mathbb E[A p_s(u)]
  =-(\alpha+1)+2(1+s)(\alpha-1)t_d+o(B^{-3})
  =\alpha-3+o(B^{-2}).                                         \tag{RDL7}
\]
Also
\[
  \mathbb E |1+s u|^{-2}=O(1),\qquad
  \mathbb E |1+s u|^{-4}=O(\tau^{-1}).
\]
Indeed each of these tests and \(p_s\) may be integrated with the first two Fourier modes prescribed in (RDL6), up to \(o(B^{-3})\). For the real tests use conjugation as well. Their full sums of absolute coefficients are \(O(\tau^{-4})\) by the geometric expansions, and the tails beyond \(B^{12}\) cost \(O(\tau^{-4}e^{-c' B^4})\), by taking \(s\) to \(\sqrt s\) in the absolute sums. This also absorbs the bound on \(\mathbb E|A|\). For the real tests the resulting integrals have density \(1+2t_d\Re u\), bounded in absolute value by \(C(|1+u|^2+B^{-10})\). Now \(|1+s u|^2=\tau^2+s|1+u|^2\). Integration in angular distance \(y\) from \(-1\) gives the two bounds by comparison with \((y^2+B^{-10})/(\tau^2+y^2)^j,\ j=1,2\).

On the circle one has \(|p_s-a_s|\le 8\tau |1+s u|^{-3}\) by subtracting their numerators over the common denominator. Cauchy–Schwarz and (RDL5) therefore give
\[
 |\mathbb E[A(p_s-a_s)]|
       \le C K\sqrt\tau+O(\tau^{-2}B\rho)=o(B^{-2}).
\]
Finally \(\mathbb E\Re A=\alpha+1+o(1)\), and at most one unit of this mass is in \(|1-u|\le c_0/K\), for sufficiently small fixed \(c_0>0\). Indeed if \(b'=c_0/K\), the Poisson kernel at \(1-b'\) is at least \(1/(4b')\) there, and its mean is at most three on a tail by (RDL6) and its geometric expansion. Use (RDL5) and \(12 c_0<1/2\). On the complement \(a_s\ge c_0^2/(4K^2)\). Positivity of \(\Re A\) now gives \(\Re\mathbb E[Aa_s]\ge c'/K^2\). Combine with (RDL7) and \((C'-C(\rho))/\rho=o(B^{-2})\) to prove (RDL4).

## 4. A slope bound for the same family at small radii

Assume \(M\rho/\Lambda^p\to\infty\) for each fixed \(p>0\), \(C(0)\le1+o(\rho)\), \(C(R)=O(1)\) and \(\rho=o(R^2)\), with \(R<1/2\). This includes \(R=c/q,\ \rho=o(q^{-2})\) subject to the indicated lower size requirement on \(\rho\). No rate in \(d\to x\) is needed. Put
\[
 \alpha_*=2+\sqrt5,\qquad a_*=1/\alpha_*,\qquad
 W(w)=\frac{|1-a_* w|^2}{1+a_*^2}.
\]
Along a subsequence with \((C(\rho)-1)/\rho\to\alpha<\infty\), take a joint limiting law of \(F,w,v\). Then
\[
 \boxed{\qquad
       \alpha\int W(w)\,\mathbb E[v\mid w]\,dm(w)
                    \ge \alpha_* .
       \qquad}                                                    \tag{RDL8}
\]
The integral uses Haar measure, equivalent to \(f\,dm\). In particular the slope is at least \(\alpha_*\) and equality requires \(v=1\) almost surely in every such limit.

To prove this, at each base point put
\[
  \mathcal H(t)=Y(t)^t J F^*/(D r^2 h),\qquad l=H'_0
\]
where the derivative in \(l\) is with respect to \(\tau\) in §2. For any parameter direction \(e\) with \(|e|_\infty\le1\), Cauchy gives
\[
 \mathcal H(\rho e)=H_0+\rho\,\mathcal H'(0)e+O(\rho^2/R^2).
\]
Take real parts and maximize over all complex phases and directions. Since \(l\) corresponds to direction \((FQ)^t\), we have \(|l|\le \alpha v+E\) with \(E\ge0,\ \ell(E)\to0\). Indeed the upper bound before multiplication by \(v\) is \((C'-\Re H_0)/\rho+O(\rho/R^2)\), with \(C'\) as in §3 and \(\|1-\Re H_0\|_1=o(\rho)\) by (CSF7). Also \(\|H_0-1\|_2=o(1)\). Differentiating (RDL2) gives
\[
        l=-H_0+2Z_*+F L'_0/h,\qquad
         \|L'_0\|_\infty\le C(\Lambda+R^{-1}).
\]
Thus by (RDL3), \(\ell(l z^j)=(1-j)d^j+o(1)\) for each fixed \(j\ge0\). The errors tend to zero by the lower size hypothesis. Since \(\ell(|l|)\) is bounded we may pass to polynomial tests of \(w\) by uniform analytic polynomial approximation in \(z\). Equivalently the functional on \(z\) is \(p(x)-x p'(x)\). Hence
\[
           \ell(l p(w))\longrightarrow p(0)-p'(0)/2.
\]
For the limit one may clip \(l\) to \(|l|\le\alpha v\) with \(o(1)\) first norm error and take a further joint weak limit. Let \(L(w)\) be its conditional mean. It satisfies \(|L|\le\alpha\mathbb E[v\mid w]\). The preceding moment identity implies \(L\) has no negative Fourier modes and
\[
                     L(0)=-1,\qquad L'(0)=4.
\]
Indeed \((1+w)^2 L=2w f L\) has no negative modes and has constant and linear coefficients \(-1,2\). Divide by \((1+t w)^2\) and let \(t\uparrow1\) by dominated convergence as in R416 §4. Here values and derivatives at zero refer to the analytic extension. With \(\phi(w)=(w-a_*)/(1-a_* w)\), one has
\[
 \int \bar\phi L\,W\,dm
  =\frac{1}{1+a_*^2}\int(\bar w-2a_*+a_*^2 w)L\,dm
  =\frac{4+2a_*}{1+a_*^2}=\alpha_*.
\]
Taking absolute values proves (RDL8). If \(\alpha=\alpha_*\), equality forces \(L=\alpha_*\phi\) and the clipped \(l\) itself has this value almost surely, by equality in the disk bound on its conditional mean.

There is a further tradeoff with the symmetric tensor from **this** derivative. In the coordinates \(u^t=t^t Q^*\), write \(Y=Y(0)+V u+\cdots\). Then \(F V=Y(0)^t\) and \(E_2=(V+V^t)/2\) satisfies \(F^{\otimes2}E_2=\lambda\), identifying the matrix with the tensor. Put
\[
               Z_2=F E_2 J F^*/(D r^2 h)
                       =(l+H_0)/2 .                              \tag{RDL9}
\]
In the phase version define \(K_2'=\|E_2\|_\infty/(\sqrt2 D)\) using the Hilbert–Schmidt norm. Since \(|Z_2|\le K_2'\) by R410 (TCR6), \(\alpha=\alpha_*\) forces
\[
        \liminf K_2'\ge \left\|\frac{1+\alpha_*\phi}{2}\right\|_\infty
                  =\frac{2}{1-a_*}.
\]
For the converse, if \(K_2'\to2\), §5 shows \(Z_2\to2w\) in second norm. Then \(L=4w-1\) forces \(\alpha\ge5\), by the essential supremum on the circle. This concerns the tensor furnished by the lift. The optimal tensor cost alone need not control the size of \(E_2\).

## 5. Projective moments forced by the tensor bound

Here use the **phase version**. Suppose there are orders \(n\ge2\), allowed to vary, and symmetric algebra tensors \(E_n\) satisfying
\[
       F^{\otimes n}E_n=\lambda,\qquad
       K=\frac{\|E_n\|_\infty}{\sqrt n D}\longrightarrow2 .
\]
This includes saturation of R410 (TCR2) at the critical radius by taking near-minimizers. Take any joint limit of \(F,w\). Write \(\widehat F=F/r\) and let \(u\) range over constant unit columns of length two. For every fixed \(p\ge1\) with \(n\ge p+1\) eventually we have
\[
 \boxed{\qquad
      \mathbb E\big[|\widehat F u|^{2p}\mid w\big]=\frac1{p+1}.
       \qquad}                                                   \tag{RDL10}
\]
If \(n\to\infty\), the projective direction has the law induced by uniform probability on the complex unit sphere, independently of \(w\). This asserts nothing about the common scalar phase of \(F\).

**Proof.** Write \(E_j\) for the contraction with \(n-j\) copies of \(F\), \(1\le j\le n\), and set \(Z=E_1^t J F^*/(D r^2 h)\), agreeing with (RDL9) at order two. By R410 §§2–3, \(|Z|\le K r^{n-2}\) and \(\ell(Zp_0(w))\to p_0(0)\) for every analytic polynomial \(p_0\). For the latter use (TCR8) at fixed powers of \(z\) and uniform approximation. If \(Z_\circ\) is a limiting conditional mean given \(w\), the same division by \((1+t w)^2\) as in §4 shows \(Z_\circ\) is analytic with \(Z_\circ(0)=0,\ Z_\circ'(0)=2\). Its bound two forces \(Z_\circ=2w\) by the Schwarz lemma. The modulus saturates the disk bound, so the limiting variable equals its conditional mean. Taking all subsequences proves
\[
                     \|Z-2w\|_2\longrightarrow0 .                 \tag{RDL11}
\]
In particular \(r\to1\) in probability if \(n\ge3\) eventually.

We use one entry of each contracted tensor. With \(k'=(-f_2,f_1)^t\), for fixed \(j\le n\) the entries of \(-E_j/D\) differ in second norm by \(o(1)\) from
\[
        h Z\sum_{a=1}^j k'_{i_a}
                       \prod_{l\ne a}\frac{\bar f_{i_l}}{r^2}.    \tag{RDL12}
\]
Indeed the component of \(E_1\) perpendicular to \(F^*\) is \(-DhZ k'\), and the formula gives the components with one perpendicular slot by symmetry and contraction. The all-parallel component of \(E_j\) has norm \(\lambda r^{-j}=o(1)\). For the rest use the coefficient formula in R410 (TCR5). The norm of the one-perpendicular component of \(E_n\) is \(\sqrt n D\,r^{2-n}|Z|\), so its squared norm divided by \(nD^2\) tends to four in first norm by (RDL11) and the pointwise upper bound \(K^2\). All other components together have squared norm \(o(nD^2)\) after integration. On contraction to \(j\), squared coefficients in the components with at least two perpendicular slots decrease by a factor at most \(j/n\). This proves (RDL12), including for bounded orders. Also \(\|E_j\|_\infty=O_{j,\delta}(1)\) by (TCR5).

First let \(s_1=|f_1|^2/r^2\), and set \(P_p(s)=s^p-p s^{p-1}(1-s)\). Taking the entry with \(p\) indices one and one index two in (RDL12) and multiplying by \(f_1^{p-1}\) gives an analytic approximant \(y_p\) satisfying
\[
      \|y_p-h Z P_p(s_1)\|_2\to0,\qquad
              y_p=F X_p,\qquad \|X_p\|_\infty=O_{p,\delta}(\Lambda^2).
                                                                    \tag{RDL13}
\]
For \(p\ge2\) the factor \(f_1^{p-1}\) alone gives the last assertion. For \(p=1\), every entry of \(E_2\) is a row multiple of this cost. In fact \(U-E_1^tJ=a_nF\) and the matrix \(\operatorname{adj}N_*-E_2J-a_nI\) has kernel columns of cost \(O_\delta(\Lambda)\), as in R410 (TCR7). Its trace gives \(2(T_*-a_n)\) as a row multiple of that cost. The entries of \(T_* I-N_*\) are row multiples of cost \(O_\delta(\Lambda^2)\) by A045 (7)–(8). Since \(\operatorname{adj}N_*=2T_*I-N_*\), the assertion follows.

By the last line of (RDL3), \(\ell(y_p p_0(w)/h)\to0\) for every analytic polynomial \(p_0\). For the passage from powers of \(z\) to \(p_0(w)\) use the bounded norm of \(y_p\). From (RDL11)–(RDL13) it follows that the **real** function \(D_p(w)=\mathbb E[P_p(s_1)\mid w]\) satisfies
\[
               \int w f(w) D_p(w) p_0(w)\,dm(w)=0 .
\]
Thus \((1+w)^2D_p\) has no nonpositive Fourier modes. Dividing as in §4 shows \(D_p\) has no nonpositive modes either. Reality forces \(D_p=0\). This gives \((p+1)\mathbb E[s_1^p\mid w]=p\,\mathbb E[s_1^{p-1}\mid w]\), proving the stated moments for the first coordinate.

Any \(u\) is the first column of a determinant-one unitary \(Q_0\). In (RDL12) apply \(Q_0^*\) in each free slot. This replaces \(F\) by \(FQ_0\) since \(Q_0^* k'(F)=k'(FQ_0)\), and preserves the controlled row representations in (RDL13). The argument therefore applies to \(s_1=|\widehat F u|^2\) without any change of law or trace. Intersecting the full-measure sets for a countable dense family and using continuity gives the identities for all \(u\) together. For all orders these identities determine the law of \(\widehat F^*\widehat F\): compare coefficients as polynomials in \(u,\bar u\) after homogeneous extension, then use polynomial density on the compact matrix range. Uniform sphere probability has these moments since the squared modulus of one coordinate is uniform on \([0,1]\), by normalizing two independent complex Gaussians. This proves (RDL10) and its independence assertion.

## 6. A domination estimate without saturation

Still use the phase version. Suppose now \(n\to\infty\) but only \(K\to K_0<\infty\), with no requirement that \(K_0=2\). Put \(P=\widehat F^*\widehat F\) and let \(\sigma\) be its law for uniform sphere probability. Take a joint limit of \(F,w,Z\). For every continuous function \(a_1\) on the compact space of rank-one orthogonal projections in dimension two, the boundary function
\[
    D_{a_1}(w)=\frac{\mathbb E[Z a_1(P)\mid w]}{2w}
\]
has no negative Fourier modes and satisfies
\[
       D_{a_1}(0)=\int a_1\,d\sigma,\qquad
       |D_{a_1}(w)|\le \tfrac12 K_0\,\mathbb E[|a_1(P)|\mid w] .
                                                                    \tag{RDL14}
\]
In particular, even when the conditional mean of \(Z\) has modulus strictly less than \(K_0\), every analytic polynomial \(p_0\) gives the positive measure inequality
\[
  \int |p_0(w)|^2\,\operatorname{Law}(P\mid w)\,dm(w)
       \ \ge\ \frac{2|p_0(0)|^2}{K_0}\,\sigma .                 \tag{RDL15}
\]
Notice the change to Haar from the actual marginal \(f\,dm\).

Indeed (RDL12) still holds for each fixed \(j\). In (TCR5) the squared contraction factor for at least two perpendicular slots is at most \(j(j-1)/(n(n-1))\), enough to absorb the \(O(n D^2)\) squared bound without using (RDL11). Equations (RDL13) and the rotation argument still hold, with \(Z\) left in place. Thus for \(S=|\widehat F u|^2\) and fixed \(p\ge1\) we obtain
\[
      \int f(w)\mathbb E[Z P_p(S)\mid w] p_0(w)\,dm(w)=0 .
\]
Writing \(B_p=\mathbb E[Z P_p(S)\mid w]\), we find \((1+w)^2 B_p=2w f B_p\) has zero modes at every frequency below two. By the division argument of §4, \(B_p\) does too. Hence \(D_{P_p(S)}\) is analytic with constant term zero. For \(a_1=1\), the comparison with \(p_0(0)\) in §5 still applies, so \(D_1\) is analytic with constant term one. The same recurrence and polarization as in §5 yield (RDL14) for polynomial tests on \(P\). The pointwise bound comes directly from \(|Z|\le K_0\), and uniform approximation extends the claim to continuous tests. Integrating \(p_0(w)^2D_{a_1}(w)\) for \(a_1\ge0\) and taking absolute values proves (RDL15). There is no assertion of pointwise domination by \(\sigma\) at almost every \(w\).

In fact, put \(\nu=dm(w)\operatorname{Law}(P\mid w)\) and \(\pi=dm\otimes\sigma\). Then
\[
       \pi\ll\nu,\qquad
          \int \log\frac{d\pi}{d\nu}\,d\pi
                               \le\log(K_0/2).                  \tag{RDL16}
\]
In particular \(\sigma\ll\operatorname{Law}(P\mid w)\) for almost every \(w\), a statement about null sets with no uniform bound on the density. The order of the two measures in (RDL16) matters.

To see this, for a positive continuous function \(b_1\) on the circle one can replace \(|p_0|^2\) in (RDL15) by \(b_1\) and \(|p_0(0)|^2\) by \(\exp\int\log b_1\,dm\). Approximate \(\log b_1\) uniformly by real trigonometric polynomials \(2\Re L_0\) with \(L_0\) analytic polynomial, then approximate \(\exp L_0\) uniformly on the closed disk by polynomials. Apply this inequality on the cells of a finite Borel partition of projection space with functions \(b_1\) chosen independently on each cell. Sum and use convexity of the exponential with weights the \(\sigma\)-masses. Taking the functions to be the values of \(e^{G(w,P)}\) at a selected projection in each cell and letting the mesh tend to zero gives
\[
                \int e^G\,d\nu\ge (2/K_0)\exp\int G\,d\pi
\]
for all real continuous \(G\) on the product. It extends to bounded Borel \(G\) by approximation in first norm for \(\nu+\pi\) with the same uniform bound, using regularity of the two measures. A growing positive multiple of the indicator of a \(\nu\)-null set proves absolute continuity. For \(D_0=d\pi/d\nu\), take \(G\) to be \(\log D_0\) clipped to \([-j,j]\), with value \(-j\) at zero. Then \(\int e^G\,d\nu\le1+e^{-j}\). The negative part of \(\log D_0\) is \(\pi\)-integrable by \(t\log(1/t)\le1/e\) on \([0,1]\), so passage to the limit proves (RDL16). The conditional assertion follows by integrating \(D_0(w,P)\) against the conditional law on a countable determining family of projection tests and using the common first marginal.

## 7. Consequences and limits

Under the saturation hypothesis of §5, already at \(n\ge3\) on a tail, (RDL10) yields for any limiting frame
\[
 \mathbb E[v\mid w]\le v_2=
       \sqrt{\frac{1+1/\sqrt3}{2}}<1.
\]
Indeed take \(S=|\widehat F Q e_1|^2\), so \(\mathbb E[(2S-1)^2\mid w]=1/3\) and \(v\le\sqrt{(1+|2S-1|)/2}\). Use conditional Cauchy–Schwarz and concavity. Varying frames pass to subsequences by compactness. If \(n\to\infty\), one can instead use
\[
              v_\infty=4\int_{1/\sqrt2}^1 u^2\,du
\]
by the full conditional law. With \(v_0=v_2\) or \(v_\infty\) respectively, the lower bound in (RDL8) therefore improves to \(\alpha_*/v_0\) for the slope. Even for an arbitrary centered lift under just the scale hypotheses of R416, (CSF5) and convexity of \((1-v)/(1+v)\) give the lower bound \(3(1+v_0)/(2v_0)>3\). Here we used \(\int(1-\Re w)\,dm(w)=1\). In particular the axis concentration necessary for equality in (CSF5) is incompatible with this tensor saturation.

For \(n\to\infty\) and merely \(K\to K_0<\infty\), put
\[
      \kappa_\infty=4\int_{1/\sqrt2}^1
                          \frac{1-u}{1+u}\,u\,du>0 .
\]
Then (RDL15) gives the strict bounds, in every frame,
\[
 \alpha\ge
 \begin{cases}
  \displaystyle \frac{3}{1-\kappa_\infty/K_0}
            &\text{under the hypotheses of R416},\\[5pt]
  \displaystyle \frac{\alpha_*}
       {1-2(1-v_\infty)/(K_0(1+a_*^2))}
            &\text{under the hypotheses of §4}.
 \end{cases}                                                     \tag{RDL17}
\]
Indeed \(\widehat v=|\widehat F Q|_\infty\) is a continuous function of \(P\) for fixed limiting \(Q\), and \(v\le\widehat v\). Take \(p_0=(1-w)/\sqrt2\) and \(a_1=\kappa(\widehat v)\), where \(\kappa(v)=(1-v)/(1+v)\), in (RDL15) and use (CSF5). For the second bound take \(p_0=(1-a_*w)/\sqrt{1+a_*^2}\) and \(a_1=1-\widehat v\), then use (RDL8). The constants \(v_\infty,\kappa_\infty\) are the respective sphere means by the uniform squared-coordinate law. These inequalities only use a bounded sequence of normalized tensor costs at orders going to infinity.

The larger-radius hypothesis in §§3–4 is attainable with a prescribed near-minimal center, without any bound on the slope. For the selected pairs the shift stability of R199 and [R409 (HST1)](2026-12-27-r409-holomorphic-shift-families-and-inverse-costs-of-every-tensor-power.md) give a joint column normalized by \(\lambda\), bounded on a polydisk of radius \(c_\delta/q\) in any chosen frame. At zero its difference from a prescribed bounded normalized column is \((FJ)^t\) times a bounded algebra scalar by the gap. Add or subtract the same scalar times \(((F-t^t Q^*)J)^t\) throughout the family to prescribe the center. In the ordinary version take a near-minimal inverse normalized by \(\lambda\), and in the phase version use the approximants in R416 §2 with weighted cost \(1+O_\delta(\lambda^2)\). Taking the near-minimization slack small enough gives the center hypotheses used here. Cauchy still allows slopes of order \(q\). No upper bound of the required size, near saturation of the tensor cost, or critical trace witness has been deduced from failure. A next test is to seek bounds on the projective law from (RDL13) when the controlled orders stay bounded and the normalized costs exceed two. For a growing order the available upper bound in R409 still permits the normalized cost to diverge, so (RDL17) leaves that regime open.
