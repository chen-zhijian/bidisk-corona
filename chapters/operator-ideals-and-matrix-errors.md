# Chapter 34. Operator ideals and matrix errors

[The bidisk corona problem](../README.md) · Volume VII. Spectral estimates and analytic operator calculus

[Online chapter](https://chen-zhijian.github.io/bidisk-corona/volumes/spectral-estimates.html#chapter-operator-ideals-and-matrix-errors) · [PDF](../books/spectral-estimates.pdf#page=69) · [LaTeX](../books/spectral-estimates.tex) · [Bibliography](../references.md)

General analytic complexes on the disk give a useful comparison class. A gap for the differential yields a holomorphic homotopy with bounds in normalized Schatten norms. The critical exponent can be located exactly in this class. The examples at criticality do not settle the more structured case of a bidisk row.

- [§34.1 Normalized Schatten bounds](#section-normalized-schatten-bounds)
- [§34.2 Subgaussian errors and a bidisk distance](#section-subgaussian-errors-and-a-bidisk-distance)
- [§34.3 The critical Schatten exponent](#section-the-critical-schatten-exponent)
- [§34.4 A weak Schatten endpoint](#section-a-weak-schatten-endpoint)
- [§34.5 Derivative and distance tests on matrices](#section-derivative-and-distance-tests-on-matrices)
- [§34.6 Trace class slices and scalar tests](#section-trace-class-slices-and-scalar-tests)

<a id="section-normalized-schatten-bounds"></a>

## 34.1. Normalized Schatten bounds

For a differential $a$ with the stated two-sided bound on its Laplacian, seek $X$ of degree one with $aX+Xa=I$. In the subcritical range the normalized Schatten norm has a dimension-independent estimate. The endpoint requires a weaker norm.

Let $E=\bigoplus_{j=0}^m E_j$ be a graded Hilbert space of finite total dimension $N>0$. Let $a(z)$ be a holomorphic matrix in ${\mathbb D}$ lowering degree by one. Suppose for $0<d<1$ that

<a id="equation-normalized-schatten-bounds"></a>

$$
a^2=0,\qquad d^2 I\le aa^*+a^*a\le I.
\tag{34.1.1}
$$

 Write ${\tau_N}=N^{-1}{\operatorname{Tr}}$ and $\left\|X\right\|_{{S_{p,N}}}=({\tau_N}|X|^p)^{1/p}$. Use the same normalized trace for blocks by extending by zero.

<a id="theorem-normalized-schatten-bounds"></a>

#### Theorem 34.1.1.

 For every

$$
1<p<{p_{\!*}}(d):=\frac{1}{1-(2/\pi)\arcsin d}
                        =\frac{\pi}{2\arccos d}
$$

 there is a holomorphic $X$ raising degree by one with

<a id="equation-normalized-schatten-bounds-2"></a>

$$
\boxed{\qquad aX+Xa=I,\qquad
     \sup_{z\in{\mathbb D}}\left\|X(z)\right\|_{{S_{p,N}}}\le C(d,p).\qquad}
\tag{34.1.2}
$$

 The constant is independent of the grading and all dimensions. In particular one gets an operator norm estimate $C(d,p)N^{1/p}$. When $d>1/\sqrt2$ one can take $p=2$.

**Application.** For all finite linear pencils in the bidisk test, this gives analytic right inverses with a uniform normalized Schatten bound for some $p>1$ depending only on the scalar data bounds and row length. An operator norm estimate independent of the pencil size would settle the bidisk problem. The conversion above still loses a power of that size.

<a id="subsection-normalized-schatten-bounds-a-moment-estimate-for-an-inverse"></a>

### (i) A moment estimate for an inverse

Use normalized measures ${\,d} m$ on ${\mathbb T}$ and ${{\,d} A}$ on ${\mathbb D}$. Write $\partial=\partial_z$, ${\bar\partial}=\partial_{\bar z}$. Let $K$ be a self-adjoint harmonic $N$-square matrix smooth on the closed disk, satisfying

$$
\operatorname{spec} K(z)\subset
           \Sigma_d=[-1,-d]\cup[d,1].
$$

 Put $Q=K^{-1}$ and $V={\bar\partial} K=(\partial K)^*$. For a random matrix $U$, use $\left\|U\right\|_{L_p}=({\mathbb E}{\tau_N}|U|^p)^{1/p}$.

<a id="theorem-a-moment-estimate-for-an-inverse"></a>

#### Theorem 34.1.2.

 For $1<p<{p_{\!*}}(d)$ there is an $N$-square function $Y$ on ${\mathbb T}$ with $\left\|Y\right\|_{L^\infty({S_{p,N}})}\le C(d,p)$ and

<a id="equation-normalized-schatten-bounds-a-moment-estimate-for-an-inverse"></a>

$$
\int_{\mathbb T} \zeta\,Y(\zeta)\,h(\zeta){\,d} m(\zeta)
          =\int_{\mathbb D} Q^2 V Q\,h{\,d} A
\tag{34.1.3}
$$

 for every scalar analytic polynomial $h$. Smoothness makes all unweighted integrals meaningful. No derivative bound enters the constant.

**Outline.** We realize the right side by a Brownian integral with two resolvent parameters. Off the spectrum one has a normalized trace norm estimate. On the real axis outside $[-1,1]$ the resolvent has one sign. A positive Laplacian identity then gives moments of every finite order. Interpolation at the gap gives the exponent in [(34.1.2)](#equation-normalized-schatten-bounds-2).

An important last step uses every starting point of the Brownian motion. This turns a bound in mean over paths into an essential supremum on the circle, while retaining the normalized trace inside the matrix norm.

<a id="subsection-normalized-schatten-bounds-representing-the-moments-on-paths"></a>

### (ii) Representing the moments on paths

Start planar Brownian motion $W$ at $x\in{\mathbb D}$ and stop at the first exit time $\sigma$ from ${\mathbb D}$. Normalize ${{\,d} W}{\,d}{\overline W}={\,d} t$, so the generator is $\partial{\bar\partial}$. Write $\mathbb E_x$ for expectation. For a smooth matrix function $\Phi$ define

<a id="equation-normalized-schatten-bounds-representing-the-moments-on-paths"></a>

$$
\mathcal G_x(\Phi)=
 \int_0^\sigma W_t\Phi(W_t){\,d}\overline W_t
  +\int_0^\sigma(\Phi+z\partial\Phi)(W_t){\,d} t.
\tag{34.1.4}
$$

 The integrals are additive on successive path segments. All moments of $\sigma$ are uniformly bounded in $x$. Indeed $\mathbb E_x\sigma=1-|x|^2$ by Itô's formula. At successive times $2k$, the Markov property and Markov's inequality give a geometric tail.

**Identity.** For a scalar analytic polynomial $h$,

<a id="equation-normalized-schatten-bounds-representing-the-moments-on-paths-2"></a>

$$
\mathbb E_0[\mathcal G_0(\Phi)h(W_\sigma)]=\int_{\mathbb D}\Phi h{\,d} A.
\tag{34.1.5}
$$

 The martingale $h(W_{t\wedge\sigma})$ has differential $h'(W_t){\,d} W_t$ before exit. Thus the first integral in [(34.1.4)](#equation-normalized-schatten-bounds-representing-the-moments-on-paths) contributes $\mathbb E_0\int_0^\sigma W_t\Phi h'{\,d} t$, with functions evaluated along the path. For the second integral one conditions at time $t$. Their sum is

$$
\mathbb E_0\int_0^\sigma\partial(z\Phi h)(W_t){\,d} t
    =\int_{\mathbb D}\log(1/|z|^2)\,\partial(z\Phi h){\,d} A .
$$

 Here we used the disk Green formula with normalized area. Integration by parts gives [(34.1.5)](#equation-normalized-schatten-bounds-representing-the-moments-on-paths-2) since $\partial\log(1/|z|^2)=-1/z$ and the small inner circle contributes $O(r^2|\log r|)$. The identity extends by linearity to matrix polynomials multiplying on the right.

<a id="subsection-normalized-schatten-bounds-conditional-second-moments"></a>

### (iii) Conditional second moments

For a continuous square integrable matrix martingale $M_t=\mathbb E_t M_\sigma$, constant after exit, suppose $M_0=0$ and for every stopping time $s\le\sigma$,

<a id="equation-normalized-schatten-bounds-conditional-second-moments"></a>

$$
\mathbb E_s[(M_\sigma-M_s)^*(M_\sigma-M_s)]\le L^2 I,\qquad
 \mathbb E_s[(M_\sigma-M_s)(M_\sigma-M_s)^*]\le L^2 I .
\tag{34.1.6}
$$

 Then

<a id="equation-normalized-schatten-bounds-conditional-second-moments-2"></a>

$$
\left\|M_\sigma\right\|_{L_q}\le C_q L
                     \qquad(1\le q<\infty).
\tag{34.1.7}
$$

We spell out the use of Junge and Musat, Theorem 1.1 [[24]](../references.md#ref-junge-musat). For discrete martingales in the finite algebra of bounded random matrices, with normalized trace ${\mathbb E}{\tau_N}$, the theorem controls both higher BMO norms by the maximum of the column and row BMO norms. Taking the identity as right multiplier at the initial step gives the $L_q$ bound for a martingale starting at zero, $q>2$. Smaller $q$ follow by monotonicity.

For $L>0$ sample successively at the first time the operator norm of the increment reaches $L$, or at exit if earlier. Repeat the exit value thereafter. Truncate at the $k$-th sample. On conditioning at sample $j\le k$, the expected column square of the difference from sample $j-1$ to sample $k$ is at most $2L^2 I$. Indeed the last observed increment is bounded by $L$, the remaining conditional square is bounded by [(34.1.6)](#equation-normalized-schatten-bounds-conditional-second-moments) and the cross terms vanish. The row argument is identical. One may prepend a zero step. This verifies the discrete hypotheses.

Each truncated martingale is bounded. Continuity on the compact stopped path ensures finitely many full increments almost surely. Fatou gives [(34.1.7)](#equation-normalized-schatten-bounds-conditional-second-moments-2). The case $L=0$ is immediate.

<a id="subsection-normalized-schatten-bounds-an-estimate-in-trace-norm"></a>

### (iv) An estimate in trace norm

For $\lambda,\mu$ off $\Sigma_d$ put

$$
R_\lambda=(K-\lambda I)^{-1},\quad U=\partial K,\quad
 \Phi_{\lambda,\mu}=R_\lambda V R_\mu,\quad
 T_x(\lambda,\mu)=\mathcal G_x(\Phi_{\lambda,\mu}).
$$

 If both parameters have distance at least $b>0$ from $\Sigma_d$, then

<a id="equation-normalized-schatten-bounds-an-estimate-in-trace-norm"></a>

$$
\left\|T_x(\lambda,\mu)\right\|_{L_1}\le C_b .
\tag{34.1.8}
$$

 The constants below are uniform in $x,N,K$. Indeed $\left\|R_\lambda\right\|_{{\mathrm{op}}},\left\|R_\mu\right\|_{{\mathrm{op}}}\le 1/b$ and

<a id="equation-normalized-schatten-bounds-an-estimate-in-trace-norm-2"></a>

$$
\partial\Phi_{\lambda,\mu}=
   -R_\lambda U R_\lambda V R_\mu
   -R_\lambda V R_\mu U R_\mu .
\tag{34.1.9}
$$

 Use $\partial V=0$ and $\partial{\bar\partial}(K^2)=UV+VU$. Itô's formula gives

<a id="equation-normalized-schatten-bounds-an-estimate-in-trace-norm-3"></a>

$$
\mathbb E_x\int_0^\sigma{\tau_N}(UV+VU){\,d} t\le1 .
\tag{34.1.10}
$$

 In [(34.1.4)](#equation-normalized-schatten-bounds-representing-the-moments-on-paths) the stochastic integral is bounded in $L_2$ by the isometry and [(34.1.10)](#equation-normalized-schatten-bounds-an-estimate-in-trace-norm-3). The term with just $\Phi$ is bounded in $L_1$ by Cauchy–Schwarz and $\mathbb E_x\sigma\le1$. For [(34.1.9)](#equation-normalized-schatten-bounds-an-estimate-in-trace-norm-2) apply the Schatten inequality $\left\|AB\right\|_{S_{1,N}}\le\left\|A\right\|_{S_{2,N}}\left\|B\right\|_{S_{2,N}}$ and [(34.1.10)](#equation-normalized-schatten-bounds-an-estimate-in-trace-norm-3).

For fixed smooth data the map $T_x$ is holomorphic in both parameters with values in $L_1$. This follows from convergent local resolvent series, [(34.1.9)](#equation-normalized-schatten-bounds-an-estimate-in-trace-norm-2) and the isometry. On sets as in [(34.1.8)](#equation-normalized-schatten-bounds-an-estimate-in-trace-norm), all fixed-order derivatives obey corresponding bounds, by Cauchy estimates with smaller separation.

<a id="subsection-normalized-schatten-bounds-positive-resolvents"></a>

### (v) Positive resolvents

Write $\mathcal R=\pm R_\lambda>0$ for real $|\lambda|\ge 1+b$, with the sign chosen accordingly. Let

<a id="equation-normalized-schatten-bounds-positive-resolvents"></a>

$$
D_\lambda=\partial{\bar\partial}\mathcal R
       =\mathcal R U\mathcal R V\mathcal R
           +\mathcal R V\mathcal R U\mathcal R\ge0 .
\tag{34.1.11}
$$

 In the next three estimates one can restrict both real parameters to $|\lambda|,|\mu|\le B$, for any fixed $B$. Take $B>1+b$. We have

<a id="equation-normalized-schatten-bounds-positive-resolvents-2"></a>

$$
(1+B)^{-1}I\le \mathcal R\le b^{-1}I,\qquad
    R_\lambda(UV+VU)R_\lambda\le(1+B)D_\lambda .
\tag{34.1.12}
$$

 Let $M$ be the martingale part of $\mathcal R(W)$. Its differential before exit is, up to one common sign,

$$
\mathcal R U\mathcal R{{\,d} W}
                +\mathcal R V\mathcal R{\,d}{\overline W} .
$$

 The matrix quadratic variation density is at most $b^{-1}D_\lambda$ because $\mathcal R^2\le b^{-1}\mathcal R$. For every stopping time $s\le\sigma$,

<a id="equation-normalized-schatten-bounds-positive-resolvents-3"></a>

$$
\mathbb E_s\int_s^\sigma D_\lambda{\,d} t
          =\mathbb E_s[\mathcal R(W_\sigma)]-\mathcal R(W_s)
          \le b^{-1}I .
\tag{34.1.13}
$$

 Consequently [(34.1.6)](#equation-normalized-schatten-bounds-conditional-second-moments) holds for the self-adjoint $M$. Apply [(34.1.7)](#equation-normalized-schatten-bounds-conditional-second-moments-2) and use $\int_0^\sigma D_\lambda{\,d} t  =\mathcal R(W_\sigma)-\mathcal R(x)-M_\sigma$. By [(34.1.12)](#equation-normalized-schatten-bounds-positive-resolvents-2) and monotonicity of eigenvalues in positive order,

<a id="equation-normalized-schatten-bounds-positive-resolvents-4"></a>

$$
\left\|\int_0^\sigma R_\lambda(UV+VU)R_\lambda{\,d} t\right\|_{L_q}
                      \le C_{b,B,q}\qquad(1\le q<\infty).
\tag{34.1.14}
$$

<a id="subsection-normalized-schatten-bounds-two-different-real-parameters"></a>

### (vi) Two different real parameters

Suppose $1+b\le|\lambda|,|\mu|\le B$ with both parameters real. Then

<a id="equation-normalized-schatten-bounds-two-different-real-parameters"></a>

$$
\left\|T_x(\lambda,\mu)\right\|_{L_q}
                    \le C_{b,B,q}\qquad(1\le q<\infty).
\tag{34.1.15}
$$

 In the martingale of [(34.1.4)](#equation-normalized-schatten-bounds-representing-the-moments-on-paths), both conditional squares satisfy [(34.1.6)](#equation-normalized-schatten-bounds-conditional-second-moments) by [(34.1.12)](#equation-normalized-schatten-bounds-positive-resolvents-2)–[(34.1.13)](#equation-normalized-schatten-bounds-positive-resolvents-3). For example $\Phi^*\Phi\le b^{-2}R_\mu UV R_\mu$ and $\Phi\Phi^*\le b^{-2}R_\lambda VU R_\lambda$. This proves the desired estimate for that part by [(34.1.7)](#equation-normalized-schatten-bounds-conditional-second-moments-2).

For the drift terms use the pathwise inequality

<a id="equation-normalized-schatten-bounds-two-different-real-parameters-2"></a>

$$
\left\|\int_0^\sigma A_t^* L_t B_t{\,d} t\right\|_{S_{q,N}}
 \le \sup_t\left\|L_t\right\|_{{\mathrm{op}}}
    \left\|\int_0^\sigma A_t^* A_t{\,d} t\right\|_{S_{q,N}}^{1/2}
    \left\|\int_0^\sigma B_t^* B_t{\,d} t\right\|_{S_{q,N}}^{1/2}.
\tag{34.1.16}
$$

 Indeed the two column operators into $L^2([0,\sigma],E)$ have squared moduli given by the integrals on the right. Apply Schatten Hölder to their composition with multiplication by $L_t$, using the same normalization on the three norms. Take the ordinary $L^q$ norm in probability and apply Cauchy–Schwarz.

For the first product in [(34.1.9)](#equation-normalized-schatten-bounds-an-estimate-in-trace-norm-2) take $A_t=V R_\lambda$, $B_t=V R_\mu$ and $L_t=-W_t R_\lambda$. For the second take $A_t=U R_\lambda$, $B_t=U R_\mu$ and $L_t=-W_t R_\mu$. Now [(34.1.14)](#equation-normalized-schatten-bounds-positive-resolvents-4) applies. For the remaining drift term use $A_t=I,\ L_t=R_\lambda,\ B_t=V R_\mu$ and the exit time moments. This proves [(34.1.15)](#equation-normalized-schatten-bounds-two-different-real-parameters).

<a id="subsection-normalized-schatten-bounds-recovering-the-derivative"></a>

### (vii) Recovering the derivative

Define the holomorphic $L_1$-valued map

<a id="equation-normalized-schatten-bounds-recovering-the-derivative"></a>

$$
Z_x(\lambda)=
       \left.\partial_\alpha T_x(\alpha,\mu)
                   \right|_{\alpha=\mu=\lambda}
             =\mathcal G_x(R_\lambda^2 V R_\lambda).
\tag{34.1.17}
$$

 The derivative is in the first slot alone. This distinction will give the needed matrix order. We claim

<a id="equation-normalized-schatten-bounds-recovering-the-derivative-2"></a>

$$
\begin{aligned}
   \left\|Z_x(\lambda)\right\|_{L_1}&\le C_b
                &&({\operatorname{dist}}(\lambda,\Sigma_d)\ge b),\\
   \left\|Z_x(\lambda)\right\|_{L_q}&\le C_{b,B,q}
                &&(\lambda\in\mathbb R,\ 1+b\le|\lambda|\le B)
 \end{aligned}
\tag{34.1.18}
$$

 for each finite $q>1$. The first estimate follows from [(34.1.8)](#equation-normalized-schatten-bounds-an-estimate-in-trace-norm).

**The second estimate.** Fix $r>q$ and $0<\theta<1$ with $1/q=\theta+(1-\theta)/r$. Choose an integer $k$ with $k\theta>1-\theta$. For small positive $t$ let

$$
D_t=t^{-1}\sum_{j=0}^k c_j T_x(\lambda+jt,\lambda),
$$

 where $\sum c_j P(j)=P'(0)$ for polynomials of degree at most $k$, by Lagrange interpolation. Take $t\le t_0=\min(1,b)/(2k)$. Taylor expansion in $L_1$ and [(34.1.15)](#equation-normalized-schatten-bounds-two-different-real-parameters) on the slightly enlarged real set give

$$
\left\|D_t-Z_x(\lambda)\right\|_{L_1}\le C_k t^k,\qquad
    \left\|D_t\right\|_{L_r}\le C_{k,r}/t .
$$

 Constants may depend also on $b,B$. Hölder now yields $\left\|D_t-D_{t/2}\right\|_{L_q}\le C t^{k\theta-(1-\theta)}$. Sum over dyadic $t$ starting at $t_0$. The limit agrees in $L_1$ with [(34.1.17)](#equation-normalized-schatten-bounds-recovering-the-derivative), proving [(34.1.18)](#equation-normalized-schatten-bounds-recovering-the-derivative-2).

<a id="subsection-normalized-schatten-bounds-how-much-of-the-circle-is-available"></a>

### (viii) How much of the circle is available

Fix $1<p<{p_{\!*}}(d)$, so

$$
1-1/p < \frac{2}{\pi}\arcsin d .
$$

 We construct a holomorphic $\lambda(v)$ on ${\mathbb D}$, continuous up to ${\mathbb T}$, taking the closed disk into ${\mathbb C}\setminus\Sigma_d$, with $\lambda(0)=0$. On a finite union of arcs $G\subset{\mathbb T}$ of measure $g>1-1/p$, its boundary values are real and have absolute value strictly greater than one.

Indeed set $f(v)=2dv/(1+v^2)$. Its values in the open disk avoid the real rays $|s|\ge d$. This follows by solving the quadratic in $v$ for such $s$, whose two roots have modulus one. On the circle $f(e^{it})=d/\cos t$, away from the two poles. The set $0<|\cos t|<d$ has measure $(2/\pi)\arcsin d$. Choose $G$ a finite union of closed subarcs of that set with the required measure.

Let $u\ge0$ be smooth on the circle with zero set exactly $G$. Let $H$ be analytic with real part the Poisson extension of $u$ and $H(0)$ real. It is smooth up to the boundary by Fourier expansion. For a sufficiently small $\varepsilon>0$ use

$$
\lambda(v)=f\big(v\exp(-\varepsilon H(v))\big).
$$

 On $G$ the argument of $f$ stays on the circle and moves uniformly little, so the image remains real of absolute value greater than one, away from the poles. Every other point is mapped into the open disk before applying $f$. Compactness supplies uniform constants $b,B$ in [(34.1.18)](#equation-normalized-schatten-bounds-recovering-the-derivative-2) depending only on the choices for $d,p$.

<a id="subsection-normalized-schatten-bounds-the-estimate-at-the-gap"></a>

### (ix) The estimate at the gap

Choose $q>1$ finite with $1/p=1-g+g/q$. Then

<a id="equation-normalized-schatten-bounds-the-estimate-at-the-gap"></a>

$$
\left\|Z_x(0)\right\|_{L_p}\le C(d,p).
\tag{34.1.19}
$$

 Here is the duality argument. Write $p',q'$ for conjugate indices, so $1/p'=g/q'$. Set $Z(v)=Z_x(\lambda(v))$, a continuous $L_1$-valued function on the closed disk, analytic inside. Let $A$ be a simple random matrix with $\left\|A\right\|_{L_{p'}}=1$. Write $A=L|A|$ in polar form.

Take an analytic $\eta$ with real part the Poisson extension of $(p'/q')\mathbf1_G$, with $\eta(0)=1$. Consider the scalar analytic function

$$
v\longmapsto\mathbb E_x{\tau_N}\big[Z(v)L|A|^{\eta(v)}\big].
$$

 Zero eigenvalues give zero throughout. The function is bounded for fixed simple $A$, since the real part of the exponent is bounded and nonnegative. The boundary values exist almost everywhere by the explicit Poisson integral for arcs and continuity of $Z$ in $L_1$.

On ${\mathbb T}\setminus G$ the test matrix has operator norm at most one. On $G$ its $L_{q'}$ norm is one. By [(34.1.18)](#equation-normalized-schatten-bounds-recovering-the-derivative-2) and Hölder, the boundary modulus in both cases is at most $C(d,p)$. The mean value formula at zero yields

$$
|\mathbb E_x{\tau_N}[Z_x(0)A]|\le C(d,p).
$$

 Duality proves [(34.1.19)](#equation-normalized-schatten-bounds-the-estimate-at-the-gap). Thus for the specific function $\Phi=Q^2 V Q$, the path integral [(34.1.4)](#equation-normalized-schatten-bounds-representing-the-moments-on-paths) has a uniform $L_p$ bound from *every* start, irrespective of the matrix dimension.

<a id="subsection-normalized-schatten-bounds-an-estimate-against-analytic-tests"></a>

### (x) An estimate against analytic tests

Use $\Phi=Q^2 V Q$, set $Z=\mathcal G_0(\Phi)$, and denote by $Z_s$ the part accumulated by a stopping time $s\le\sigma$. For the natural filtration $\mathcal F_s$, additivity and [(34.1.19)](#equation-normalized-schatten-bounds-the-estimate-at-the-gap) give

<a id="equation-normalized-schatten-bounds-an-estimate-against-analytic-tests"></a>

$$
\mathbb E_0[\left\|Z-Z_s\right\|_{{S_{p,N}}}\mid\mathcal F_s]\le C(d,p) .
\tag{34.1.20}
$$

 Indeed the remaining path starts at $W_s$ by the strong Markov property. At exit the difference is zero.

Let $h$ be an analytic matrix polynomial and $h_t=h(W_{t\wedge\sigma})$. Write $h^*_{\rm max}=\sup_t\left\|h_t\right\|_{{S_{p',N}}}$. Stop at $s_j$ the first time this norm reaches or exceeds $2^j$, or at exit, for each integer $j$. Then $D_j=h_{s_{j+1}}-h_{s_j}$ has conditional mean zero at $s_j$, and norm at most $3\cdot2^j$ by continuity (if the initial value exceeds both thresholds it vanishes). It is zero when $s_j=\sigma$. Thus

<a id="equation-normalized-schatten-bounds-an-estimate-against-analytic-tests-2"></a>

$$
\begin{aligned}
 |\mathbb E_0{\tau_N}[Z D_j]|
   &=|\mathbb E_0{\tau_N}[(Z-Z_{s_j})D_j]|\\
   &\le 3C(d,p)2^j\,\mathbb P_0\{h^*_{\rm max}\ge2^j\}.
 \end{aligned}
\tag{34.1.21}
$$

 Summing the telescoping differences, and bounding the initial value term by [(34.1.19)](#equation-normalized-schatten-bounds-the-estimate-at-the-gap), gives

<a id="equation-normalized-schatten-bounds-an-estimate-against-analytic-tests-3"></a>

$$
|\mathbb E_0{\tau_N}[Z h(W_\sigma)]|
                    \le C'(d,p)\,\mathbb E_0 h^*_{\rm max}.
\tag{34.1.22}
$$

 For the lower end of the sum $h_{s_j}\to h(0)$ uniformly as $j\to-\infty$, also when $h(0)=0$. The upper end is eventually the terminal value.

<a id="subsection-normalized-schatten-bounds-a-bound-in-the-supremum-norm"></a>

### (xi) A bound in the supremum norm

The scalar process $\left\|h_t\right\|_{{S_{p',N}}}^{1/2}$ is submartingale. Indeed at an interior point one can norm $h$ there by a linear functional of norm one and apply subharmonicity to the square root of the modulus of that scalar analytic function. Doob's $L^2$ inequality gives

$$
\mathbb E_0 h^*_{\rm max}\le4\mathbb E_0\left\|h(W_\sigma)\right\|_{{S_{p',N}}}
                      =4\int_{\mathbb T}\left\|h\right\|_{{S_{p',N}}}{\,d} m .
$$

 The exit distribution from zero is normalized arc measure. By [(34.1.5)](#equation-normalized-schatten-bounds-representing-the-moments-on-paths-2) and [(34.1.22)](#equation-normalized-schatten-bounds-an-estimate-against-analytic-tests-3),

<a id="equation-normalized-schatten-bounds-a-bound-in-the-supremum-norm"></a>

$$
{\left|\int_{\mathbb D}{\tau_N}(\Phi h){\,d} A\right|}
                   \le C(d,p)\int_{\mathbb T}\left\|h\right\|_{{S_{p',N}}}{\,d} m .
\tag{34.1.23}
$$

 Use the functional on functions $\zeta h(\zeta)$ given by the integral on the left before taking absolute values. Hahn–Banach and the finite-dimensional trace pairing on $L^1({\mathbb T},{S_{p',N}})$ give a matrix $Y$ satisfying

$$
\left\|Y\right\|_{L^\infty({S_{p,N}})}\le C(d,p),\qquad
  \int_{\mathbb T}\zeta\,{\tau_N}(Yh){\,d} m=\int_{\mathbb D}{\tau_N}(\Phi h){\,d} A .
$$

 Testing scalar polynomials times each matrix unit gives [(34.1.3)](#equation-normalized-schatten-bounds-a-moment-estimate-for-an-inverse). This proves [Theorem 34.1.2](#theorem-a-moment-estimate-for-an-inverse). $\square$

**Reason for stopping.** Taking just the conditional expectation of [(34.1.4)](#equation-normalized-schatten-bounds-representing-the-moments-on-paths) given $W_\sigma$ would give an $L_p$ estimate on the circle. The stopping argument uses the freedom to change that function by terms invisible to the analytic moments. This is what gives a single essentially bounded matrix in the normalized Schatten norm.

<a id="subsection-normalized-schatten-bounds-why-the-order-of-the-factors-matters"></a>

### (xii) Why the order of the factors matters

Return to [(34.1.1)](#equation-normalized-schatten-bounds), initially with $a$ holomorphic past the closed disk. Take

$$
K=a+a^*,\quad Q=K^{-1},\quad V=(a')^* .
$$

 The matrix $K$ is harmonic and self-adjoint, and $K^2=aa^*+a^*a$, so [Theorem 34.1.2](#theorem-a-moment-estimate-for-an-inverse) applies. The matrix $Q^2$ preserves degree and commutes with $a,a^*$. For any matrix $M$, denote its degree-$j$ part by $[M]_j$. This projection is contractive in ${S_{p,N}}$, being a Fourier coefficient of conjugation by the unitaries acting by $e^{ikt}$ on $E_k$. Set

$$
H=[Q]_1=a^*Q^2,\qquad
         Q=H+H^*,\quad H^2=0,\quad aH+Ha=I .
$$

 Differentiate $a^2=0$ and take adjoints to obtain $a^*V+Va^*=0$. Therefore $HVH=Q^2a^*Va^*Q^2=0$. As ${\bar\partial} Q=-QVQ$,

<a id="equation-normalized-schatten-bounds-why-the-order-of-the-factors"></a>

$$
\begin{aligned}
     {\bar\partial} H&=-HVH^*-H^*VH,\\
     \Xi:=H{\bar\partial} H&=-HH^*VH=-Q^2 VH=-[Q^2VQ]_2 .
 \end{aligned}
\tag{34.1.24}
$$

 In the middle equality we used $Q^2=HH^*+H^*H$ and $HVH=0$. Since $a{\bar\partial} H+({\bar\partial} H)a=0$, we get the identity

<a id="equation-normalized-schatten-bounds-why-the-order-of-the-factors-2"></a>

$$
a\Xi-\Xi a={\bar\partial} H .
\tag{34.1.25}
$$

 This is the only correction needed, even when the complex has many degrees. It uses that the parameter is one complex variable.

<a id="subsection-normalized-schatten-bounds-removing-the-negative-coefficients"></a>

### (xiii) Removing the negative coefficients

Use [Theorem 34.1.2](#theorem-a-moment-estimate-for-an-inverse) and [(34.1.24)](#equation-normalized-schatten-bounds-why-the-order-of-the-factors). With $D=-[Y]_2$ we have $\left\|D\right\|_{L^\infty({S_{p,N}})}\le C(d,p)$ and $\int_{\mathbb T}\zeta D h{\,d} m=\int_{\mathbb D}\Xi h{\,d} A$ for scalar polynomials. This applies entrywise with polynomial matrix factors on either side. It also applies with $a$ as a factor by uniform approximation. By [(34.1.25)](#equation-normalized-schatten-bounds-why-the-order-of-the-factors-2) and Cauchy–Green,

$$
\int_{\mathbb T}\zeta(aD-Da)h{\,d} m
        =\int_{\mathbb D} ({\bar\partial} H)h{\,d} A
        =\int_{\mathbb T}\zeta Hh{\,d} m .
$$

 Consequently the bounded boundary matrix

<a id="equation-normalized-schatten-bounds-removing-the-negative-coefficients"></a>

$$
X=H-aD+Da
\tag{34.1.26}
$$

 has no strictly negative Fourier coefficients. Its Poisson extension is analytic and

$$
\sup_{\mathbb D}\left\|X\right\|_{{S_{p,N}}}\le d^{-1}+2C(d,p).
$$

 Here $\left\|a\right\|_{{\mathrm{op}}}\le1$ by [(34.1.1)](#equation-normalized-schatten-bounds), and $\left\|H\right\|_{{\mathrm{op}}}\le\left\|Q\right\|_{{\mathrm{op}}}\le d^{-1}$. It has degree one in the grading. On the boundary $aX+Xa=I$ by $a^2=0$ and $aH+Ha=I$. The same identity holds throughout the disk by bounded analyticity.

For general $a$ use the preceding proof for $a(rz)$, $0<r<1$. At fixed finite $N$, the uniform Schatten bound gives normal families entrywise. Taking a locally uniform subsequential limit as $r\uparrow1$ yields [(34.1.2)](#equation-normalized-schatten-bounds-2) and completes the proof. $\square$

**Interpretation.** For $E_2\xrightarrow{J}E_1\xrightarrow{B}E_0$ with $\ker B={\operatorname{ran}} J$, one may take the two blocks of $a$ to be $J,B$. Bounds $d^2I\le J^*J,BB^*\le I$ give [(34.1.1)](#equation-normalized-schatten-bounds) by orthogonal decomposition of $E_1$. In particular $X|_{E_0}$ is an analytic right inverse of $B$.

<a id="subsection-normalized-schatten-bounds-pointwise-commuting-coefficients"></a>

### (xiv) Pointwise commuting coefficients

Let $B_1,\ldots,B_m$ be holomorphic $n$-square matrix contractions in ${\mathbb D}$, commuting at each point. Assume that at each point there are matrices $D_j$ of norm at most $L\ge1$ commuting with all $B_i$ such that $\sum B_jD_j=I$. The $D_j$ need no regularity.

<a id="corollary-pointwise-commuting-coefficients"></a>

#### Corollary 34.1.3.

 For $d=1/(2m^2 L)$ and $1<p<{p_{\!*}}(d)$ there are holomorphic matrix coefficients $G_j$ such that

<a id="equation-normalized-schatten-bounds-pointwise-commuting-coefficients"></a>

$$
\sum B_jG_j=I,\qquad
        \sup_{\mathbb D}\left(n^{-1}{\operatorname{Tr}}\left(\sum G_j^*G_j\right)^{p/2}
                \right)^{1/p}\le C(m,L,p).
\tag{34.1.27}
$$

**Proof.** Use the exterior algebra on $\mathbb C^m$, tensored with $\mathbb C^n$. Let $e_j$ denote exterior multiplication by the $j$-th basis vector, $i_j=e_j^*$. Put

$$
a=m^{-1}\sum i_j\otimes B_j,\qquad
       b=m\sum e_j\otimes D_j .
$$

 The relations $i_je_k+e_ki_j=\delta_{jk}I$ give $ab+ba=I$. Also $a^2=0$ by commutation of the $B_j$, ${\left\|a\right\|}\le1$ and ${\left\|b\right\|}\le m^2L$. The positive terms in $aa^*+a^*a$ have orthogonal ranges. For any unit vector $u$, taking the inner product of $(ab+ba)u$ with $u$ gives $1\le m^2L({\left\|a^*u\right\|}+{\left\|au\right\|})$. This proves [(34.1.1)](#equation-normalized-schatten-bounds). Apply [Theorem 34.1.1](#theorem-normalized-schatten-bounds) with $N=2^m n$. The degree-zero input block of $X/m$ gives the column in [(34.1.27)](#equation-normalized-schatten-bounds-pointwise-commuting-coefficients), changing the normalization by $2^{m/p}$. $\square$

<a id="subsection-normalized-schatten-bounds-what-the-estimate-gives-on-linear-pencils"></a>

### (xv) What the estimate gives on linear pencils

Take a polynomial row $F=(f_1,\ldots,f_m)$ with $0<\delta\le |F|\le1$ on $\mathbb D^2$. For a unitary $U_0$ and an orthogonal projection $P$ on $\mathbb C^n$, put

$$
S(t)=U_0(I-P+tP),\quad T(t)=(P+t(I-P))U_0^*,
       \qquad B_j(t)=f_j(S(t),T(t)).
$$

 Then $ST=TS=tI$. On the circle the two pencils are commuting unitaries, so polynomial evaluation is contractive by simultaneous diagonalization and the maximum principle.

At fixed $t$, the coefficients $D_j$ in [§34.1(xiv)](#subsection-normalized-schatten-bounds-pointwise-commuting-coefficients) exist with $L=L(m,\delta)$ by the fiber estimate in [§6.4(iv)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-uniformly-extending-the-coefficients) and [§29.10(xii)](commuting-matrices.md#subsection-operator-products-and-pencils-one-disk-parameter-and-two-linear-pencils). To recall the substitution, for $0<r<1$ take bounded analytic coefficients solving the equation on $zw=r^2t$ and extending to the bidisk with norm at most $L$. The error is holomorphically divisible by $zw-r^2t$, also at $t=0$ by restriction to both axes. Evaluating at $rS,rT$ therefore gives commuting coefficients for the dilated data. Pass to a subsequential limit at this point as $r\uparrow1$.

Thus [(34.1.27)](#equation-normalized-schatten-bounds-pointwise-commuting-coefficients) holds with a fixed $p>1$ independent of $n$ and of the polynomial degrees. In particular, at each $t$ the fraction of singular values of the solution column exceeding $R>0$ is at most $C^p/R^p$. The same column works at all $t$. No commutation of the resulting analytic coefficients with $S,T$ is asserted.

<a id="subsection-normalized-schatten-bounds-the-remaining-operator-norm-question"></a>

### (xvi) The remaining operator norm question

The uniform bidisk conclusion would follow if at every size one could solve

<a id="equation-normalized-schatten-bounds-the-remaining-operator-norm-question"></a>

$$
\sum_j B_j u_j=h,\qquad
         \left\|u\right\|_{H^2}\le C(m,\delta)\left\|h\right\|_{H^2}
\tag{34.1.28}
$$

 for every analytic vector $h$ on the disk with finite Hardy norm. This is the equivalence in [§29.10(xii)](commuting-matrices.md#subsection-operator-products-and-pencils-one-disk-parameter-and-two-linear-pencils). A uniform bound on the largest singular value of the column in [(34.1.27)](#equation-normalized-schatten-bounds-pointwise-commuting-coefficients) would give [(34.1.28)](#equation-normalized-schatten-bounds-the-remaining-operator-norm-question) by multiplication.

The direct bound obtained here is $C(m,\delta,p)n^{1/p}$. For instance the diagonal matrix with just one nonzero entry $n^{1/p}$ has normalized Schatten $p$ norm one. Thus a size-free conclusion for [(34.1.28)](#equation-normalized-schatten-bounds-the-remaining-operator-norm-question) needs more information about these matrices or a different choice of solution. In particular this leaves the full problem in [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices) open in this argument.

**Two comparisons.** For general rectangular matrices a lower bound on one side can coexist with exponential growth of the inverse cost. See Treil's matrix corona lower bounds [[44]](../references.md#ref-treil-matrix). Here [(34.1.1)](#equation-normalized-schatten-bounds) includes the neighboring maps and a lower estimate on their ranges. This explains why an estimate for a single rectangular matrix does not directly apply to this theorem.

Even the local commuting coefficient hypothesis of [§34.1(xiv)](#subsection-normalized-schatten-bounds-pointwise-commuting-coefficients) allows failure of a uniform operator estimate. The examples in [§29.4](commuting-matrices.md#section-inner-matrices-with-polynomial-inverse-coefficients) have two entries, satisfy that hypothesis and force arbitrarily large cost for a constant vector in [(34.1.28)](#equation-normalized-schatten-bounds-the-remaining-operator-norm-question). Those examples do not give the prescribed scalar functional calculus of [§34.1(xv)](#subsection-normalized-schatten-bounds-what-the-estimate-gives-on-linear-pencils). The normalized trace theorem is consistent with that obstruction.

<a id="section-subgaussian-errors-and-a-bidisk-distance"></a>

## 34.2. Subgaussian errors and a bidisk distance

A mixed polynomial can be evaluated on boundary values of two inner matrices with product equal to a scalar inner function times the identity, written $XY=bI$. Estimating the distribution of the resulting singular values is different from estimating uniform distance from analytic functions on the bidisk.

For $n\ge2$, $1\le r,i\le n$, define

$$
p_{ri}=16^{(r-1)n+i},\quad q_{ri}=16^{rn+1-i},\qquad
      V_n(z,w)=\frac1n\sum_{r,i}\bar z^{p_{ri}}w^{q_{ri}} .
$$

 Write $Q(V)$ for uniform distance on the distinguished boundary from the bidisk algebra. The scalar distance satisfies

<a id="equation-subgaussian-errors-and-a-bidisk-distance"></a>

$$
c\sqrt n\le Q(V_n)\le 2\sqrt n .
\tag{34.2.1}
$$

 These are the symbols from [§17.6](analytic-disks-and-extensions.md#section-disk-tests-with-bounded-levi-control). We recall the scalar proof and refine the estimates for matrix tests.

<a id="theorem-subgaussian-errors-and-a-bidisk-distance"></a>

#### Theorem 34.2.1.

 Let $X,Y$ be analytic $N\times N$ contractions on the disk with unitary boundary values almost everywhere and $XY=YX=b I$ for a scalar inner function $b$. Define $V_n(X,Y)$ on the circle by using $X^*$ for $\bar z$ and $Y$ for $w$. There is a bounded analytic matrix $G$ for which the same boundary error $E=V_n(X,Y)-G$ satisfies

<a id="equation-subgaussian-errors-and-a-bidisk-distance-2"></a>

$$
\boxed{\quad
       \left\|E\right\|_{{\mathrm{op}}}\le C\sqrt n,\qquad
       N^{-1}{\operatorname{Tr}}\exp(c|E|^2)\le2\quad\text{a.e.}
        \quad}
\tag{34.2.2}
$$

 All constants are absolute. In particular the fraction of singular values exceeding $u>0$ is at most $2e^{-cu^2}$, uniformly almost everywhere on the circle.

The operator estimate is sharp in order, even with $b(t)=t$. The simultaneous exponential bound places a restriction on which directions can witness it.

<a id="subsection-subgaussian-errors-and-a-bidisk-distance-what-normalized-matrix-tests-miss"></a>

### (i) What normalized matrix tests miss

Use ${\tau_N}=N^{-1}{\operatorname{Tr}}$ and write $\mathfrak q_\nu(V;X,Y)$ for the distance of $V(X,Y)$ from bounded analytic matrices in $L^\infty(\nu)$ on the circle. For a finite, convex, increasing Young function $\Phi$, with $\Phi(0)=0$, $\Phi(t)\to\infty$, set

$$
\nu_{\Phi,N}(A)
         =\inf\{\lambda>0:{\tau_N}\Phi(|A|/\lambda)\le1\}.
$$

 These are unitarily invariant norms, by the symmetric Luxemburg gauge on the singular values. One can verify the triangle inequality by the partial-sum inequalities for the singular values and convexity.

<a id="corollary-a-loss-for-normalized-matrix-tests"></a>

#### Corollary 34.2.2. A loss for normalized matrix tests

 Taking the supremum over all the matrix pairs in [§34.2](#section-subgaussian-errors-and-a-bidisk-distance) and all sizes, we have

<a id="equation-subgaussian-errors-and-a-bidisk-distance-what-normalized-matrix-tests-miss"></a>

$$
\sup_{N,X,Y}\mathfrak q_{\nu_{\Phi,N}}(V_n;X,Y)
                             =o_\Phi(\sqrt n)
\tag{34.2.3}
$$

 for every such fixed $\Phi$, however fast it grows. For $\Phi(x)=\exp(x^2)-1$ the supremum is even bounded. For the normalized Schatten $p$ norm it is at most $C\sqrt p$, simultaneously for all $1\le p<\infty$.

<a id="theorem-recovery-of-distance-in-the-operator-norm"></a>

#### Theorem 34.2.3. Recovery of distance in the operator norm

 In contrast,

<a id="equation-subgaussian-errors-and-a-bidisk-distance-what-normalized-matrix-tests-miss-2"></a>

$$
\sup_{N,X,Y}\mathfrak q_{{\mathrm{op}}}(V_n;X,Y)=Q(V_n),
\tag{34.2.4}
$$

 even when we use only

$$
X=U(I-P+tP),\qquad Y=(P+t(I-P))U^*
$$

 with $U$ unitary and $P$ an orthogonal projection. To achieve distance at least $c_0\sqrt n$ one needs $N\ge\tfrac12\exp(c\,c_0^2 n)$. For some absolute $c_0>0$, sizes at most $\exp(C n^2)$ suffice.

<a id="subsection-subgaussian-errors-and-a-bidisk-distance-a-probability-detecting-many-groups"></a>

### (ii) A probability detecting many groups

Write $X_{ri}=\bar z^{p_{ri}}w^{q_{ri}}$, $B_r=\sum_i X_{ri}$. For $a=\sqrt{1-1/n}$, $d=1/\sqrt n$, let $G_r$ be the upper right entry of the unitary product

$$
\prod_{i=1}^n
          \begin{pmatrix}a&dX_{ri}\\-d\overline{X_{ri}}&a\end{pmatrix}
$$

 in increasing order. Its terms have odd length with signs alternating, starting and ending with $X$. Hence every term has strictly negative first frequency and strictly positive second frequency. Indeed the last chosen power dominates the first coordinate and the first chosen power dominates the second.

With $m_2$ product Haar probability, set

$$
{\,d}\mu=\prod_{r=1}^n(1+{\operatorname{Re}} G_r){\,d} m_2 .
$$

 This is nonnegative. Every nonconstant term has opposite strict signs since the last nonconstant group dominates in both coordinates. Consequently $\mu$ represents evaluation at the origin on the bidisk algebra.

To integrate $X_{ri}$, the only contributing product term is the singleton $\overline{X_{ri}}$ with coefficient $d a^{n-1}/2$. In the first coordinate alone there is no vanishing combination of distinct powers of 16 with nonzero integer coefficients of absolute value at most two. This proves the assertion after collecting equal powers. Therefore

$$
\int V_n{\,d}\mu
                    =\frac{\sqrt n}2(1-1/n)^{(n-1)/2}
                    \ge\frac{\sqrt n}{2\sqrt{\mathrm e}} .
$$

 The last inequality follows from $(1+1/(n-1))^{n-1}\le\mathrm e$. The difference $\mu-m_2$ has total variation at most two and annihilates the algebra. This gives the lower bound in [(34.2.1)](#equation-subgaussian-errors-and-a-bidisk-distance).

<a id="subsection-subgaussian-errors-and-a-bidisk-distance-an-orthogonality-estimate-in-one-group"></a>

### (iii) An orthogonality estimate in one group

In this section suppress $r$ and write $X_i=\bar z^{p_i} w^{q_i}$. Take any measure $\sigma$ of variation one annihilating the bidisk algebra. Use ${\mathcal H}$ for the closure of that algebra in $L^2(|\sigma|)$, and $g=\overline{{\,d}\sigma/{\,d}|\sigma|}\perp{\mathcal H}$. Set $p_0=0$, and let $P_i$ project onto $z^{-p_i}{\mathcal H}$. These spaces increase, with $P_0 g=0$. With inner products linear in the first variable,

$$
\int X_i{\,d}\sigma
        =\langle X_i,(P_i-P_{i-1})g\rangle+
                            \langle 1,\bar X_i P_{i-1}g\rangle .
$$

 The first terms have square sum at most one. So do the second terms. In fact for $i<j$,

$$
X_i\bar X_j P_{j-1}g
          \in z^{p_j-p_i-p_{j-1}} w^{q_i-q_j}{\mathcal H}
            \subset{\mathcal H}
$$

 because $p_j\ge 2p_{j-1}$ and the $q$'s decrease. As $P_{i-1}g\perp{\mathcal H}$, the vectors $\bar X_i P_{i-1}g$ are mutually orthogonal with norms at most one. Apply Bessel's inequality.

Cauchy–Schwarz gives $|\int B_r{\,d}\sigma|\le2\sqrt n$. Sum over the groups, divide by $n$ and use duality to finish [(34.2.1)](#equation-subgaussian-errors-and-a-bidisk-distance).

**One consequence for matrices.** Every bidisk algebra function gives a bounded analytic matrix by substitution, with at most the same norm by simultaneous diagonalization on the circle and polynomial approximation. Thus there is an analytic approximant to $V_n(X,Y)$ with operator error at most $3\sqrt n$. We still need the exponential estimate on the same error.

<a id="subsection-subgaussian-errors-and-a-bidisk-distance-keeping-the-dependence-on-the-group-size"></a>

### (iv) Keeping the dependence on the group size

Let $V$ be any partial sum of $V_n$, retaining the denominator $n$, and $u={\operatorname{Re}}(\omega V)$, $|\omega|=1$. For a real smooth function $h$ use $\mathcal L_h(v)$ for its Levi form on the tangent vector $v=(v_1,v_2)$. We construct bounded plurisubharmonic $U,P$ satisfying

<a id="equation-subgaussian-errors-and-a-bidisk-distance-keeping-the-dependence-on-the-group"></a>

$$
\begin{aligned}
    0\le U&\le2n^2,& 0\le P&\le n,\\
    |\partial U(v)|^2&\le C\mathcal L_U(v),&
    |\partial P(v)|^2&\le C\mathcal L_P(v),\\
    |\partial u(v)|^2&\le C n^{-2}\mathcal L_U(v),&
           |\mathcal L_u(v)|&\le C n^{-1}\mathcal L_P(v).
 \end{aligned}
\tag{34.2.5}
$$

 They are smooth inside and continuous on the closed bidisk. In particular the gradient bounds on the potentials themselves are independent of the number of groups.

For the first potential take

$$
U=\sum_{r,i}\big(|z|^{2p_{ri}}+|w|^{2q_{ri}}\big) .
$$

 For a finite list of distinct positive powers $p$ of 16,

$$
\left(\sum_p p t^{p-1}\right)^2
                  \le C\sum_p p^2 t^{2p-2},\qquad 0\le t\le1 .
$$

 Indeed for $0<t<1$ cancel a common $t^{-1}$ and put $s=-\log t$. For $sp\le1$ use geometric growth of the $p$'s and $e^{-sp}\ge e^{-1}$. For $sp>1$ the $p e^{-sp}$ decrease geometrically, with ratio at most $16e^{-15}$. Take limits at the endpoints. Applying this twice gives both gradient estimates involving $U$ in [(34.2.5)](#equation-subgaussian-errors-and-a-bidisk-distance-keeping-the-dependence-on-the-group), using that the remaining powers have modulus at most one.

<a id="subsection-subgaussian-errors-and-a-bidisk-distance-one-potential-per-hyperbola"></a>

### (v) One potential per hyperbola

Set $x=1-|z|^2,\ y=1-|w|^2,\ \gamma=1/4$, and

$$
N_r=16^{(2r-1)n+1},\quad s_r=(N_r x y)^\gamma,
                        \qquad P=\sum_r P_r,\quad P_r=e^{-s_r}.
$$

 Here $p_{ri}q_{ri}=N_r$. In a tangent direction put $A=\bar z v_1/x,\ B=\bar w v_2/y$. For $s=s_r$ we have $\partial s(v)=-\gamma s(A+B)$ and

$$
-\mathcal L_s(v)=s\left[\gamma
           \left(\frac{|v_1|^2}x+\frac{|v_2|^2}y+|A|^2+|B|^2\right)
                                  -\gamma^2|A+B|^2\right].
$$

 Thus

<a id="equation-subgaussian-errors-and-a-bidisk-distance-one-potential-per-hyperbola"></a>

$$
\mathcal L_{P_r}(v)
       \ge c s e^{-s} (|A|^2+|B|^2)
       \ge c' s e^{-s} |zw|\,|v_1v_2|/(xy) .
\tag{34.2.6}
$$

 As $s_{r+1}/s_r=16^{n/2}$, the sum of $s_r e^{-s_r}$ is bounded by an absolute constant. Below one sum the geometric sequence, and above one use geometric decay. Therefore

$$
|\partial P(v)|^2=
            \gamma^2\Big(\sum_r s_r e^{-s_r}\Big)^2|A+B|^2
                                 \le C\mathcal L_P(v).
$$

The remaining estimate on $\mathcal L_u$ follows by applying [(34.2.6)](#equation-subgaussian-errors-and-a-bidisk-distance-one-potential-per-hyperbola) to each group before summing. For a single monomial with exponents $p,q$, the absolute Levi form before division by $n$ is bounded by

$$
p q |z|^{p-1}|w|^{q-1}|v_1 v_2|
        \le N_r |zw|\, |v_1 v_2|\,e^{-(p x+q y)/4}.
$$

 We finish the numerical comparison in [§34.2(vi)](#subsection-subgaussian-errors-and-a-bidisk-distance-an-estimate-uniform-in-the-partial-sum).

<a id="subsection-subgaussian-errors-and-a-bidisk-distance-an-estimate-uniform-in-the-partial-sum"></a>

### (vi) An estimate uniform in the partial sum

For $T=N_r xy$, the numbers $a_i=p_{ri}x$ increase geometrically by factors of 16, with $q_{ri}y=T/a_i$. We claim that

$$
T\sum_i e^{-(a_i+T/a_i)/4}
                             \le C T^{1/4}e^{-T^{1/4}} .
$$

 For $T\le1$ at most $1+\log(1/T)/\log16$ terms have $T\le a_i\le1$. Both outer tails have bounded sums. Use boundedness of $T^{3/4}(1+\log(1/T))$. For $T>1$, sum separately above and below $\sqrt T$, using $a_i$ on the upper side and $T/a_i$ on the lower. The sum before multiplication by $T$ is $O(\exp(-\sqrt T/4))$. This proves the claim and completes [(34.2.5)](#equation-subgaussian-errors-and-a-bidisk-distance-keeping-the-dependence-on-the-group) by [(34.2.6)](#equation-subgaussian-errors-and-a-bidisk-distance-one-potential-per-hyperbola).

Take a sufficiently large absolute $A_0$, then a sufficiently small $c_1>0$. For $0\le\lambda\le c_1 n$ put

$$
\Psi_\lambda=A_0\left(\lambda^2 U/n^2+\lambda P/n\right),
                \qquad H_\lambda=\exp(\lambda u-\Psi_\lambda).
$$

 By [(34.2.5)](#equation-subgaussian-errors-and-a-bidisk-distance-keeping-the-dependence-on-the-group), choosing the constants in this order, we have

$$
\lambda|\mathcal L_u|\le\mathcal L_{\Psi_\lambda}/4,\quad
 \lambda^2|\partial u|^2\le\mathcal L_{\Psi_\lambda}/8,\quad
              |\partial\Psi_\lambda|^2\le\mathcal L_{\Psi_\lambda}/8 .
$$

 In the last inequality use $C A_0\max(\lambda^2/n^2,\lambda/n)\le1/8$. The chain rule gives

<a id="equation-subgaussian-errors-and-a-bidisk-distance-an-estimate-uniform-in-the-partial"></a>

$$
\mathcal L_{H_\lambda}/H_\lambda
       =\lambda\mathcal L_u-\mathcal L_{\Psi_\lambda}
                  +|\lambda\partial u-\partial\Psi_\lambda|^2\le0.
\tag{34.2.7}
$$

 Moreover $0\le\Psi_\lambda\le C(\lambda^2+\lambda)$. All inequalities for forms hold on each tangent vector.

<a id="subsection-subgaussian-errors-and-a-bidisk-distance-the-trace-of-a-superharmonic-test"></a>

### (vii) The trace of a superharmonic test

For a disk point $t$ let $\mu_t$ be the uniform measure on the joint eigenvalue pairs of $X(t),Y(t)$, counted with multiplicities. This means the diagonal entries in a simultaneous triangular form. On the boundary use simultaneous unitary diagonalization almost everywhere. For any continuous $H$ on the closed bidisk with $-H$ plurisubharmonic in the interior, one has

<a id="equation-subgaussian-errors-and-a-bidisk-distance-the-trace-of-a-superharmonic-test"></a>

$$
\int_{\mathbb T}\int H{\,d}\mu_\zeta{\,d} m_a(\zeta)
                         \le \int H{\,d}\mu_a,\qquad a\in{\mathbb D} .
\tag{34.2.8}
$$

Here are details to justify possible branching. The multiset varies continuously with commuting matrices. Indeed along any convergent sequence choose simultaneous unitary triangularizations and pass to a convergent subsequence of the unitary matrices. The joint multiset of the limit is determined by its polynomial moments, which equal normalized traces of polynomial evaluations. On a finite set polynomial interpolation separates the points, proving uniqueness.

Away from the isolated zeros of $b$, the pairs are $(x,b(t)/x)$, with $x$ an eigenvalue of $X(t)$. The distinct eigenvalues can locally be chosen holomorphically outside a discrete set. To verify this, let $k$ be the maximum number of distinct eigenvalues. The determinant of $({\operatorname{Tr}} X^{i+j})_{0\le i,j<k}$ is nonzero exactly at points with $k$ distinct values, by the Vandermonde formula with positive integer multiplicities. There the roots are locally separated, and the sum in each cluster is holomorphic by the argument principle. Divide by the constant multiplicity.

Consequently $\int H{\,d}\mu_t$ is superharmonic there, using $H(rz,rw)$ first and letting $r\uparrow1$. Continuity removes the discrete exceptions. The harmonic comparison on circles tending to the boundary and dominated convergence give [(34.2.8)](#equation-subgaussian-errors-and-a-bidisk-distance-the-trace-of-a-superharmonic-test).

<a id="subsection-subgaussian-errors-and-a-bidisk-distance-the-high-terms-have-small-exponential-moments"></a>

### (viii) The high terms have small exponential moments

Fix $a\in{\mathbb D}$ and put $d=1-|b(a)|$. If $d=0$, then $b$ is a unimodular constant and both contractions are unitary throughout. They are constant by the maximum principle applied to their columns. [Theorem 34.2.1](#theorem-subgaussian-errors-and-a-bidisk-distance) is immediate. Assume $d>0$.

Split $V_n$ into low terms with $p_{ri}\le1/d$ and high terms with $p_{ri}>1/d$. Denote the high sum by $V$. At any point $(z,w)$ with $zw=b(a)$ in the closed bidisk,

<a id="equation-subgaussian-errors-and-a-bidisk-distance-the-high-terms-have-small-exponential"></a>

$$
|V(z,w)|\le C.
\tag{34.2.9}
$$

 Indeed at least one modulus is at most $1-d/2$. If it is $|z|$, sum $e^{-p_{ri}d/2}$ over the high terms. If it is $|w|$, there is at most one group with some $p_{ri}>1/d$ and some $q_{ri}\le1/d$. The lists in each group use the same interval of powers. That entire group costs at most one after division by $n$. All others are handled by summing $e^{-q_{ri}d/2}$ where $q_{ri}>1/d$.

Write $\nu_a=\int_{\mathbb T}\mu_\zeta{\,d} m_a(\zeta)$. Apply [(34.2.8)](#equation-subgaussian-errors-and-a-bidisk-distance-the-trace-of-a-superharmonic-test) to [(34.2.7)](#equation-subgaussian-errors-and-a-bidisk-distance-an-estimate-uniform-in-the-partial) and use [(34.2.9)](#equation-subgaussian-errors-and-a-bidisk-distance-the-high-terms-have-small-exponential) and the bound on $\Psi_\lambda$. For each $|\omega|=1$,

$$
\int e^{\lambda{\operatorname{Re}}(\omega V)}{\,d}\nu_a
                       \le e^{C(\lambda+\lambda^2)}
                              \qquad(0\le\lambda\le c_1 n).
$$

 It follows that $\nu_a(|V|>u)\le C_2 e^{-c_2 u^2}$. For $u\le n$ use the four real and imaginary signed parts, taking $\lambda=c_3 u$ with $c_3$ small. Absorb bounded $u$ in $C_2$. For $u>n$ the set is empty.

<a id="subsection-subgaussian-errors-and-a-bidisk-distance-an-analytic-term-for-the-lower-frequencies"></a>

### (ix) An analytic term for the lower frequencies

Let $\mathfrak e_N=\nu_{\Phi,N}$ for $\Phi(t)=e^{t^2}-1$. Integrating the tail bound and using joint diagonalization on the boundary gives

$$
\int_{\mathbb T}{\tau_N}\exp(c_4 |V(X,Y)|^2){\,d} m_a\le2
$$

 for an absolute $c_4>0$. Consequently

<a id="equation-subgaussian-errors-and-a-bidisk-distance-an-analytic-term-for-the-lower"></a>

$$
\int_{\mathbb T}\mathfrak e_N(V(X,Y)){\,d} m_a\le C .
\tag{34.2.10}
$$

 Indeed for a matrix $A$ with ${\tau_N}\Phi(|A|)=h$ we have $\mathfrak e_N(A)\le\max(1,h)$ by convexity. Use this for $\sqrt{c_4}\,V(X,Y)$.

For the low terms, on the circle $X^*=\bar b Y$. Define a bounded analytic matrix depending on $a$ by

$$
L_a(t)=\frac1n\sum_{p_{ri}\le1/d}
                        \overline{b(a)}^{p_{ri}}Y(t)^{p_{ri}+q_{ri}}.
$$

 The norm $\mathfrak e_N$ of a unitary is a fixed constant. Since $|b|=1$ almost everywhere,

$$
\int |b^p-b(a)^p|^2{\,d} m_a=1-|b(a)|^{2p}\le 2p d .
$$

 By the triangle inequality, the integral of the low error in $\mathfrak e_N$ is at most

$$
\frac Cn\sum_{p_{ri}\le1/d}\sqrt{p_{ri}d}
                          \le C/n .
$$

 Adding [(34.2.10)](#equation-subgaussian-errors-and-a-bidisk-distance-an-analytic-term-for-the-lower) proves $\int\mathfrak e_N(V_n(X,Y)-L_a){\,d} m_a\le C$ for every $a$. Use this and the operator estimate from [§34.2(ii)](#subsection-subgaussian-errors-and-a-bidisk-distance-a-probability-detecting-many-groups) in [Theorem 29.6.2](commuting-matrices.md#theorem-a-local-hypothesis-in-one-of-the-norms). Its single analytic approximant satisfies both bounds [(34.2.2)](#equation-subgaussian-errors-and-a-bidisk-distance-2). This proves [Theorem 34.2.1](#theorem-subgaussian-errors-and-a-bidisk-distance). $\square$

<a id="subsection-subgaussian-errors-and-a-bidisk-distance-any-fixed-finite-young-function"></a>

### (x) Any fixed finite Young function

Work at a boundary point where [(34.2.2)](#equation-subgaussian-errors-and-a-bidisk-distance-2) holds. For the normalized Schatten norms, apply

$$
x^p\le\left(\frac{p}{2c\,\mathrm e}\right)^{p/2}
                                 e^{c x^2}\qquad(x\ge0)
$$

 to the singular values of the error. This gives the $C\sqrt p$ estimate for the same approximant. For any fixed $\varepsilon>0$, split the singular values at $\eta\sqrt n$, with $\eta>0$. The two bounds in [(34.2.2)](#equation-subgaussian-errors-and-a-bidisk-distance-2) give

$$
{\tau_N}\Phi\left(\frac{|E|}{\varepsilon\sqrt n}\right)
      \le\Phi(\eta/\varepsilon)
                      +2 e^{-c\eta^2 n}\Phi(C/\varepsilon).
$$

 Choose $\eta$ to make the first term less than $1/2$, then take $n$ large enough that the second is less than $1/2$. Finiteness of $\Phi$ at every positive argument is used here. All choices are independent of the matrix size, the pair and the boundary point. This proves [(34.2.3)](#equation-subgaussian-errors-and-a-bidisk-distance-what-normalized-matrix-tests-miss). $\square$

**A more general formulation.** Suppose $\nu_N$ is any sequence of unitarily invariant norms on $N\times N$ matrices, normalized by $\nu_N(I)=1$, with

$$
\lim_{s\downarrow0}\ \sup_{N,\ k\le sN}\nu_N(P_k)=0 ,
$$

 where $P_k$ is an orthogonal projection of rank $k$. Then [(34.2.3)](#equation-subgaussian-errors-and-a-bidisk-distance-what-normalized-matrix-tests-miss) also holds with $\nu_N$. In fact $E/\sqrt n$ is a sum of a matrix of operator norm at most $\eta$ and one of norm at most $C$ of relative rank at most $2 e^{-c\eta^2 n}$. The triangle inequality gives the conclusion directly.

<a id="subsection-subgaussian-errors-and-a-bidisk-distance-testing-with-an-annihilating-measure"></a>

### (xi) Testing with an annihilating measure

Consider any trigonometric polynomial $B$ on the torus. Choose an integer $d>0$ so $P_B=(zw)^d B$ is an analytic polynomial. Let $\sigma$ have total variation one and annihilate the bidisk algebra. In $L^2(|\sigma|)$ let ${\mathcal H}$ be the closure of that algebra, and $g=\overline{{\,d}\sigma/{\,d}|\sigma|}\perp{\mathcal H}$. Write $S,T$ for the commuting isometries on ${\mathcal H}$ given by multiplication by $z,w$, and $J=ST$. Then

<a id="equation-subgaussian-errors-and-a-bidisk-distance-testing-with-an-annihilating-measure"></a>

$$
\begin{aligned}
     {\left|\int B{\,d}\sigma\right|}
      &=\left|\langle P_B(S,T)1,(zw)^d g\rangle\right|\\
      &\le{\left\|\operatorname{Proj}_{{\mathcal H}\ominus J^d{\mathcal H}}
                           P_B(S,T)1\right\|}.
 \end{aligned}
\tag{34.2.11}
$$

 Indeed $(zw)^dg$ is orthogonal to $J^d{\mathcal H}$.

The intersection $\bigcap_{k\ge0}J^k{\mathcal H}$ is invariant under $S,T$. Their product is unitary on it, hence each is onto there. It follows that this intersection reduces both, and its contribution in [(34.2.11)](#equation-subgaussian-errors-and-a-bidisk-distance-testing-with-an-annihilating-measure) is zero. The complement is the orthogonal sum of $J^k E_0$, $k\ge0$, where $E_0={\mathcal H}\ominus J{\mathcal H}$, by the telescoping decomposition of the nested ranges. Identify it with $H^2({\mathbb D};E_0)$, with $J$ multiplication by $t$.

In this representation $S,T$ act by analytic matrices, possibly with infinite coefficient space. Only the output degrees below $d$ enter [(34.2.11)](#equation-subgaussian-errors-and-a-bidisk-distance-testing-with-an-annihilating-measure), so the input can also be truncated to those degrees, with norm at most one. We give the finite reduction in [§34.2(xii)](#subsection-subgaussian-errors-and-a-bidisk-distance-retaining-exactly-the-needed-coefficients) and [§34.2(xiii)](#subsection-subgaussian-errors-and-a-bidisk-distance-how-many-dimensions-a-witness-requires).

<a id="subsection-subgaussian-errors-and-a-bidisk-distance-retaining-exactly-the-needed-coefficients"></a>

### (xii) Retaining exactly the needed coefficients

On the shift part, commutation with multiplication by $t$ determines $S,T$ by their values on constant vectors, with lower triangular Toeplitz matrices on the coefficients. The identities $T=S^*J,\ S=T^*J$ imply that only the first two diagonals are present. In fact $J$ is the forward shift, and multiplying the upper triangular adjoint by $J$ leaves at most one subdiagonal. Thus for operators $A,C$ on $E_0$,

$$
S(t)=A+tC,\qquad T(t)=C^*+tA^* .
$$

 Isometry of each gives

$$
A^*A+C^*C=AA^*+CC^*=I,\qquad A^*C=CA^*=0 .
$$

 Consequently $U=A+C$ is unitary, $P=U^*C=C^*C$ is an orthogonal projection since $P(I-P)=C^*CA^*A=0$, and

$$
S(t)=U(I-P+tP),\quad T(t)=(P+t(I-P))U^* .
$$

For each monomial of $P_B$, multiply the truncated input successively by these pencils, discarding coefficients of degree at least $d$ after every step. This does not change the final low coefficients. Record the finitely many vectors in $E_0$ used or produced, including those just before and after every application of $P,U,U^*$. Take their span and include its image under $P$, giving a finite-dimensional reducing subspace for $P$.

On this space retain the action of $U$ on the span of the required inputs, including the outputs of the required $U^*$-steps. Its image is still in the finite space. Extend the isometry on that span to a unitary of the finite space by matching orthogonal complements. All low coefficients and the norm in [(34.2.11)](#equation-subgaussian-errors-and-a-bidisk-distance-testing-with-an-annihilating-measure) are preserved. If the shift part contributes zero, [(34.2.11)](#equation-subgaussian-errors-and-a-bidisk-distance-testing-with-an-annihilating-measure) needs no finite test for that measure.

<a id="subsection-subgaussian-errors-and-a-bidisk-distance-how-many-dimensions-a-witness-requires"></a>

### (xiii) How many dimensions a witness requires

Write $X,Y$ for the resulting finite pencils and $h$ for the truncated input. For every bounded analytic matrix $G$ on the disk the quantity from [(34.2.11)](#equation-subgaussian-errors-and-a-bidisk-distance-testing-with-an-annihilating-measure) is

$$
\begin{aligned}
    \left\|\operatorname{Proj}_{<d} P_B(X,Y)h\right\|_{H^2}
      &=\left\|\operatorname{Proj}_{<d} t^d(B(X,Y)-G)h\right\|_{L^2}\\
      &\le\left\|B(X,Y)-G\right\|_{L^\infty({\mathrm{op}})} .
 \end{aligned}
$$

 Here the projection is onto degrees $0,\ldots,d-1$. On the boundary $P_B(X,Y)=t^d B(X,Y)$, and $t^dG h$ has no terms in those degrees. Infimize over $G$, then take the supremum over annihilating measures. The reverse inequality follows from substitution of scalar analytic approximants as in [§34.2(ii)](#subsection-subgaussian-errors-and-a-bidisk-distance-a-probability-detecting-many-groups). This proves [(34.2.4)](#equation-subgaussian-errors-and-a-bidisk-distance-what-normalized-matrix-tests-miss-2), and in fact the identity for every trigonometric polynomial $B$.

For $V_n$ take $d=16^{n^2}$. There are $n^2$ monomials, each requiring at most $3d$ pencil multiplications. At most $C d$ vectors are recorded for each multiplication, since we retain $d$ coefficients. Including the images under $P$ gives total dimension at most $C n^2 d^2$. Use $\sigma=(\mu-m_2)/{\left\|\mu-m_2\right\|}$ from [§34.2(ii)](#subsection-subgaussian-errors-and-a-bidisk-distance-a-probability-detecting-many-groups). This gives the claimed upper size bound for an absolute positive $c_0$.

Conversely, [(34.2.2)](#equation-subgaussian-errors-and-a-bidisk-distance-2) forces $\left\|E\right\|_{{\mathrm{op}}}^2\le c^{-1}\log(2N)$ almost everywhere. If the distance is at least $c_0\sqrt n$, then $\log(2N)\ge c c_0^2 n$. This completes [Theorem 34.2.3](#theorem-recovery-of-distance-in-the-operator-norm). $\square$

The lower and upper size estimates have different orders in the exponent. No assertion of sharpness for the dimension as a function of $n$ is intended.

<a id="subsection-subgaussian-errors-and-a-bidisk-distance-the-extra-multiplication-constraint"></a>

### (xiv) The extra multiplication constraint

For two analytic generators $F=(f,g)$ one approach uses mixed polynomials $B$ and asks whether

<a id="equation-subgaussian-errors-and-a-bidisk-distance-the-extra-multiplication-constraint"></a>

$$
Q(B)\le C_\delta Q(F^{\mathsf T} B)
\tag{34.2.12}
$$

 whenever $F$ is in the bidisk algebra and $0<\delta\le |F|\le1$. Use the uniform Euclidean column norm for the vector distance. [§18.2(i)](selection-composition-and-retractions.md#subsection-powers-of-a-coordinate-and-analytic-removing-a-power-of-the-first-coordinate)–[§18.2(ii)](selection-composition-and-retractions.md#subsection-powers-of-a-coordinate-and-analytic-an-exact-comparison-of-the-two-division-problems) give the equivalence with the pair theorem for the class $B=\bar z^d H$, $H$ in the bidisk algebra. Our symbols have this form.

[Theorem 34.2.1](#theorem-subgaussian-errors-and-a-bidisk-distance) and [Theorem 34.2.3](#theorem-recovery-of-distance-in-the-operator-norm) show that estimates in all fixed normalized Schatten norms, even simultaneously with the rate $C\sqrt p$, do not control $Q(B)$ by an absolute constant. The example nevertheless respects [(34.2.12)](#equation-subgaussian-errors-and-a-bidisk-distance-the-extra-multiplication-constraint) for large $n$. To verify this, under the probability $\mu$ in [§34.2(ii)](#subsection-subgaussian-errors-and-a-bidisk-distance-a-probability-detecting-many-groups),

$$
\int |V_n-\lambda_n|^2{\,d}\mu\le1,\qquad
                             \lambda_n=\int V_n{\,d}\mu .
$$

 Indeed no nonempty combination with multiplicities at most three can cancel a sum of distinct powers of 16, so the second moments factor across different groups in the product. Within a group $\int |B_r|^2{\,d}\mu=n$, since the off-diagonal terms are nonconstant analytic monomials or their conjugates. Under $m_2$, $\int|V_n|^2{\,d} m_2=1$. Pairing $F^{\mathsf T} V_n$ with $\mu-m_2$ therefore gives

$$
2 Q(F^{\mathsf T} V_n)\ge |F(0)|\lambda_n-2.
$$

 For fixed $\delta$ the right side grows like $\sqrt n$. Thus the example separates matrix estimates from the scalar distance while leaving the full question in [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices) open.

<a id="section-the-critical-schatten-exponent"></a>

## 34.3. The critical Schatten exponent

The polynomial complexes here are exact throughout the closed disk. A lower bound on every analytic right inverse shows how the normalized Schatten cost grows at and above the critical exponent. The dimension grows with the example.

Fix $0<d<1$, and write

$$
\theta=\arccos d,\qquad \beta=\theta/\pi,\qquad
     \gamma=2\beta,\qquad p_*=\frac{1}{\gamma}.
$$

 Use the normalized norm $\left\|X\right\|_{p,n}=({\operatorname{Tr}} |X|^p/n)^{1/p}$ on a matrix with $n$ input columns. Write ${\left\|X\right\|}$ for operator norm.

<a id="theorem-the-critical-schatten-exponent"></a>

#### Theorem 34.3.1.

 For each $n\ge2$ there are polynomial matrices forming an exact complex at every point of the closed disk,

$$
0\longrightarrow\mathbb C^n\xrightarrow{\ A\ }\mathbb C^{2n}
          \xrightarrow{\ B\ }\mathbb C^n\longrightarrow 0 .
$$

 They satisfy $d^2 I\le A^*A,BB^*\le I$, with equality at the upper bound on the circle. Every bounded holomorphic right inverse $Z$ of $B$ satisfies, for $1\le p<\infty$,

<a id="equation-the-critical-schatten-exponent"></a>

$$
\boxed{\quad
   \sup_{t\in{\mathbb D}}\left\|Z(t)\right\|_{p,n}
    \ \ge\ c_d\left(\frac1n\sum_{j=1}^n
                            (n/j)^{\gamma p}\right)^{1/p}.\quad}
\tag{34.3.1}
$$

 There is a polynomial right inverse with supremum operator norm at most $C_d n^\gamma$. This order is necessary.

In particular the lower bound is $c_d(\log n)^{1/p_*}$ at $p_*$. Combined with the upper estimate for $1<p<p_*$ in [§34.1](#section-normalized-schatten-bounds), this identifies the critical exponent and rules out a uniform strong estimate at the endpoint.

[§34.3(ix)](#subsection-the-critical-schatten-exponent-splittings-finite-sections-and-commuting-rows)–[§34.3(xiii)](#subsection-the-critical-schatten-exponent-testing-one-vertex-with-a-constant-vector) give an application to two commuting matrices of size $O(n\log^2 n)$. [§34.3(xiv)](#subsection-the-critical-schatten-exponent-two-restrictions-on-the-construction) explains two restrictions on using these examples for [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices) on the bidisk.

<a id="subsection-the-critical-schatten-exponent-an-estimate-at-every-initial-segment"></a>

### (i) An estimate at every initial segment

Index the coordinates from $0$ to $n-1$. For the lower shift $J e_i=e_{i+1}$ with $J e_{n-1}=0$, put

$$
b(z)=(1-z)^{-\beta}=\sum_{k\ge0} b_k z^k,\quad
       L=b(J),\qquad M=\varepsilon L L^* .
$$

 Here the power uses the branch equal to one at zero. The number $\varepsilon>0$ will be fixed depending only on $d$. The recurrence $b_{k+1}/b_k=(k+\beta)/(k+1)$ gives $b_k\asymp_\beta (k+1)^{\beta-1}$, by summing logarithms and using the summable quadratic errors. Hence $b\in H^2$ and

$$
{\left\|L\right\|}\le\sum_{k<n} b_k\le C_d n^\beta.
$$

 The following estimate is the source of the precise gap. Let $P_k$ project onto indices $0,\ldots,k-1$. For $x=P_k x,\ k<n$, we have

<a id="equation-the-critical-schatten-exponent-an-estimate-at-every-initial-segment"></a>

$$
\left\|(I-P_k)Mx\right\|^2+\kappa |(Mx)_k|^2
              \le s^2\left\|Mx\right\|^2,\qquad s=\sin\theta ,
\tag{34.3.2}
$$

 where $\kappa>0$ depends only on $d$.

Indeed $g=\varepsilon L^*x$, identified with a polynomial, has degree $<k$. The coordinates of $Mx$ are the first $n$ coefficients of $h=bg$. On the circle write $h=\phi \bar b g$, with

$$
\phi(e^{it})=e^{i\beta(\pi-t)}\quad(0<t<2\pi),\qquad
             {\widehat{\phi}}(l)=\frac{s}{\pi(l+\beta)} .
$$

 The Fourier support of $\bar b g$ is below $k$, and its norm equals $\left\|h\right\|_2$. We estimate the coefficients of $h$ starting at $k$.

<a id="subsection-the-critical-schatten-exponent-a-strict-gain-in-the-first-row"></a>

### (ii) A strict gain in the first row

In reverse order below $k$, put $a_j=(\bar b g)^{\wedge}(k-1-j)$ for $j\ge0$. Then

$$
{\widehat{h}}(k+i)=\frac{s}{\pi}\sum_{j\ge0} H_{ij}a_j,\qquad
         H_{ij}=\frac1{i+j+1+\beta},\quad i\ge0 .
$$

 This follows by Fourier pairing in $L^2$. For $w_j=4^{-j}\binom{2j}{j}$ one has

$$
\sum_{j\ge0}\frac{w_j}{i+j+1/2}
       =\int_0^1 t^{i-1/2}(1-t)^{-1/2}\,dt=\pi w_i.
$$

 The integral follows from the generating function and integration by parts starting at $i=0$. Thus $h_i'=\sum_j H_{ij}w_j<\pi w_i$. For $\kappa=\pi w_0/h_0'-1>0$, Cauchy–Schwarz gives

$$
\begin{aligned}
 \sum_i(1+\kappa\mathbf1_{i=0})|(Ha)_i|^2
    &\le \pi\sum_i w_i\sum_j H_{ij}|a_j|^2/w_j\\
    &\le \pi^2\sum_j|a_j|^2 .
 \end{aligned}
$$

 One can first truncate $a$ and pass to the limit. Multiplication by $s^2/\pi^2$ gives [(34.3.2)](#equation-the-critical-schatten-exponent-an-estimate-at-every-initial-segment) for the infinite sequence $h$ in place of $Mx$. Deleting indices from $n$ onwards subtracts their squared norm on the left and only $s^2$ times that norm on the right. This proves [(34.3.2)](#equation-the-critical-schatten-exponent-an-estimate-at-every-initial-segment). $\square$

The positive term at the first omitted coefficient will absorb the interaction when exactly one power of $t$ has intermediate modulus. The other constants do not depend on that power.

<a id="subsection-the-critical-schatten-exponent-small-changes-along-the-diagonal"></a>

### (iii) Small changes along the diagonal

Take the real Cholesky factor $R$, upper triangular with positive diagonal, and set

$$
R^*R=I+M^2,\qquad C=R^{-1},\quad Z_0=M C .
$$

 We use the subscript to distinguish $Z_0$ from the inverse in [(34.3.1)](#equation-the-critical-schatten-exponent). Then

<a id="equation-the-critical-schatten-exponent-small-changes-along-the-diagonal"></a>

$$
C^* C+Z_0^*Z_0=I,\qquad
                 {\left\|R\right\|}\le C_d(1+\varepsilon n^\gamma).
\tag{34.3.3}
$$

 For any $\rho>0$ we can choose $\varepsilon>0$ independently of $n$ so that

<a id="equation-the-critical-schatten-exponent-small-changes-along-the-diagonal-2"></a>

$$
C_{ii}^2\ge1-\rho^2.
\tag{34.3.4}
$$

 In fact $R_{ii}^2$ is the minimum of $\left\|x\right\|^2+\left\|Mx\right\|^2$ over $x$ supported through $i$ with $x_i=1$. Use $\left\|Rx\right\|^2$ and cancel all entries before $i$ by triangularity.

Put $a=1/b\in H^\infty$, and take a fixed Taylor polynomial $q$ of $b$, of degree $l$, sufficiently long that $p=a q$ satisfies $\left\|p\right\|_2^2<1+\eta$. This is possible by $H^2$ convergence and $ab=1$. Use $x_{i-j}={\widehat{p}}(j)$ for $0\le j\le i$. Then $x_i=1$, and $(L^*x)_{i-j}={\widehat{q}}(j)$ by $bp=q$. Each column of $L$ has norm at most $\left\|b\right\|_2$. Consequently

$$
R_{ii}^2\le 1+\eta+
                 \varepsilon^2\left\|b\right\|_2^2
                              \left(\sum_{j=0}^l b_j\right)^2 .
$$

 Choose $\eta$ first, then decrease $\varepsilon$. Since $C_{ii}=1/R_{ii}$, this proves [(34.3.4)](#equation-the-critical-schatten-exponent-small-changes-along-the-diagonal-2). In particular the whole $i$-th column of $Z_0$ and the off-diagonal part of the $i$-th column of $C$ have combined norm at most $\rho$.

<a id="subsection-the-critical-schatten-exponent-putting-powers-into-the-matrices"></a>

### (iv) Putting powers into the matrices

Let $b_{\rm gap}\ge2$ be an integer specified later. The notation $b_{\rm gap}$ refers only to frequency spacing. Use $m_i=b_{\rm gap}^i$ and define

<a id="equation-the-critical-schatten-exponent-putting-powers-into-the-matrices"></a>

$$
\begin{gathered}
   D(t)={\operatorname{diag}}(t^{m_i}),\quad G=D M D,\quad
   W=D^{-1} R D,\qquad V=W^{{\mathsf T}}=D R^* D^{-1},\\
   A=\binom{I}{G}W^{-1}=\binom{D^{-1}C D}{D Z_0 D},
   \qquad B=V^{-1}(-G,\ I).
 \end{gathered}
\tag{34.3.5}
$$

 Superscript ${\mathsf T}$ is transpose. All expressions in [(34.3.5)](#equation-the-critical-schatten-exponent-putting-powers-into-the-matrices) extend as polynomials through zero by triangularity. The maps have the indicated ranks everywhere, $BA=0$, and $\binom0V$ is a polynomial right inverse of $B$. Since $M$ is symmetric, $B$ consists of the transposes of the two blocks of $A$, in reverse order with one sign change. Its output singular values coincide with the singular values of $A$.

On ${\mathbb T}$ we have $W^*W=I+G^*G$. Thus $A^*A=BB^*=I$ there. The norm upper estimates follow by the maximum principle. It remains to prove $A^*A\ge d^2 I$. For $t\ne0$ unitary diagonal factors on the left and right of $A$ remove the phases of $t$, by [(34.3.5)](#equation-the-critical-schatten-exponent-putting-powers-into-the-matrices). It suffices to consider $0\le t\le1$.

We first give a lower bound on an idealized matrix where one index is allowed to vary continuously. The approximation by actual powers will then use the strict margin in that bound.

<a id="subsection-the-critical-schatten-exponent-measuring-the-remaining-margin"></a>

### (v) Measuring the remaining margin

Fix $0\le k<n$ and decompose the indices into those before $k$, index $k$, and those after it. Write

$$
C=\begin{pmatrix}
   C_0 & c & *\\ 0&a&*\\0&0&*
 \end{pmatrix},\qquad
 Z_0=\begin{pmatrix}
   Z_1 & z & *\\ w^* & b' & *\\ * & * & *
 \end{pmatrix}.
$$

 The symbol $b'$ here denotes an entry. For $0\le r\le1$ consider the two output blocks on the first $k+1$ inputs,

$$
\binom{\begin{pmatrix} C_0&r c\\0&a\end{pmatrix}}
             {\begin{pmatrix} Z_1&r z\\r w^*&r^2 b'\end{pmatrix}} .
$$

 Let $q_r(u,v)$ be the squared norm of this array applied to $(u,v)\in\mathbb C^k\oplus{\mathbb C}$. Put $g_r(u,v)=q_r(u,v)-d^2(\left\|u\right\|^2+|v|^2)$.

For any initial segment $P=P_j$ and $y=Py$ we have $x=Cy=Px$. By [(34.3.2)](#equation-the-critical-schatten-exponent-an-estimate-at-every-initial-segment), [(34.3.3)](#equation-the-critical-schatten-exponent-small-changes-along-the-diagonal),

<a id="equation-the-critical-schatten-exponent-measuring-the-remaining-margin"></a>

$$
\begin{aligned}
 \left\|Cy\right\|^2+\left\|PZ_0 y\right\|^2-d^2\left\|y\right\|^2
       &=s^2\left\|y\right\|^2-\left\|(I-P)Mx\right\|^2\\
       &\ge s^2\left\|Cy\right\|^2+\kappa |(Z_0 y)_j|^2 .
 \end{aligned}
\tag{34.3.6}
$$

 Omit the last term if $j=n$. In particular

<a id="equation-the-critical-schatten-exponent-measuring-the-remaining-margin-2"></a>

$$
\begin{aligned}
 g_0(u,0)&\ge s^2\left\|C_0u\right\|^2+\kappa |w^*u|^2,\\
 g_1(u,v)&\ge s^2\left\|C_0u+cv\right\|^2+s^2 a^2|v|^2.
 \end{aligned}
\tag{34.3.7}
$$

 The second inequality follows by using $P_{k+1}$. It includes the contribution from the diagonal of $C$.

<a id="subsection-the-critical-schatten-exponent-interpolating-the-two-quadratic-forms"></a>

### (vi) Interpolating the two quadratic forms

For $0<r\le1$ direct expansion gives

<a id="equation-the-critical-schatten-exponent-interpolating-the-two-quadratic-forms"></a>

$$
\begin{aligned}
 g_r(u,v)={}&(1-r^2)g_0(u,0)+r^2g_1(u,v/r)\\
 &-(1-r^2)(\left\|c\right\|^2+\left\|z\right\|^2)|v|^2-(1-r^4)|b'|^2 |v|^2\\
 &-2r(1-r^2){\operatorname{Re}}\big(\overline{w^*u}\, b'v\big).
\end{aligned}
\tag{34.3.8}
$$

 The cross terms from $C_0u,Z_1u$ agree exactly. The remaining cross term comes from the bottom right entry $r^2 b'$.

In [(34.3.7)](#equation-the-critical-schatten-exponent-measuring-the-remaining-margin-2) use $\left\|r C_0u+cv\right\|^2\ge r^2\left\|C_0u\right\|^2/2-\left\|c\right\|^2 |v|^2$. The last line of [(34.3.8)](#equation-the-critical-schatten-exponent-interpolating-the-two-quadratic-forms) costs at most

$$
(1-r^2)\kappa |w^*u|^2+
                            \kappa^{-1}|b'|^2 |v|^2 .
$$

 By [(34.3.4)](#equation-the-critical-schatten-exponent-small-changes-along-the-diagonal-2) we have $a^2\ge1-\rho^2$ and $\left\|c\right\|^2+\left\|z\right\|^2+|b'|^2\le\rho^2$. It follows that

$$
g_r(u,v)\ge
 \tfrac12 s^2\left\|C_0u\right\|^2+
       \big(s^2-(2s^2+1+\kappa^{-1})\rho^2\big)|v|^2 .
$$

 Choose $\rho>0$ depending only on $d$ to make the parenthesis at least $s^2/2$ and $\rho^2\le s^2/2$. Fix $\varepsilon$ as in [§34.3(iii)](#subsection-the-critical-schatten-exponent-small-changes-along-the-diagonal). The estimate extends to $r=0$ by continuity.

On later input indices put only the diagonal $C_{ii}$ in the top block, with all other entries involving those indices zero. Call this whole matrix $A_{k,r}$. Since ${\left\|C_0^{-1}\right\|}\le{\left\|R\right\|}$ when $k>0$, [(34.3.3)](#equation-the-critical-schatten-exponent-small-changes-along-the-diagonal) gives

<a id="equation-the-critical-schatten-exponent-interpolating-the-two-quadratic-forms-2"></a>

$$
A_{k,r}^* A_{k,r}\ge
                         (d^2+c_d n^{-2\gamma})I.
\tag{34.3.9}
$$

 This covers the two extreme cuts as well.

<a id="subsection-the-critical-schatten-exponent-returning-to-the-actual-powers"></a>

### (vii) Returning to the actual powers

Write $b_g=b_{\rm gap}$, $0<t<1$, and $h=-\log t$. Take $0<\eta<1/2$. If $h m_i<\eta$ for every $i$, compare with $A(1)$. The two blocks change by at most $C\eta$ in operator norm by [(34.3.3)](#equation-the-critical-schatten-exponent-small-changes-along-the-diagonal) and the diagonal factors in [(34.3.5)](#equation-the-critical-schatten-exponent-putting-powers-into-the-matrices). Otherwise let $k$ be the first index with $h m_k\ge\eta$, and set $r=t^{m_k}$. We claim that for $\eta b_g\ge2$

<a id="equation-the-critical-schatten-exponent-returning-to-the-actual-powers"></a>

$$
{\left\|A(t)-A_{k,r}\right\|}
                         \le C(\eta+e^{-\eta b_g/2}).
\tag{34.3.10}
$$

 Indeed on earlier indices $D$ differs from $I$ by at most $\eta$ and $D^{-1}$ by at most $2\eta$. On the first $k+1$ indices this gives the claim using [(34.3.5)](#equation-the-critical-schatten-exponent-putting-powers-into-the-matrices), leaving the diagonal entry $C_{kk}$ unchanged. In the lower block each part using an index after $k$ costs at most $e^{-\eta b_g}$ by the two factors of $D$. In the top block the diagonal is exact and the off-diagonal part in column $k+l,\ l\ge1$, has norm at most

$$
\exp(-h m_{k+l}/2)\le e^{-\eta b_g^l/2}.
$$

 Sum these bounds to obtain [(34.3.10)](#equation-the-critical-schatten-exponent-returning-to-the-actual-powers).

Choose $\eta=c'_d n^{-2\gamma}$ with $c'_d$ sufficiently small. Then an integer $b_g\le C_d n^4$ can make the exponential in [(34.3.10)](#equation-the-critical-schatten-exponent-returning-to-the-actual-powers) at most $\eta$. Equations [(34.3.9)](#equation-the-critical-schatten-exponent-interpolating-the-two-quadratic-forms-2)–[(34.3.10)](#equation-the-critical-schatten-exponent-returning-to-the-actual-powers) imply $A(t)^* A(t)\ge d^2 I$, using ${\left\|A(t)\right\|}\le1$ and the small norm difference to compare the two Gram matrices. The all-early case uses $A(1)^*A(1)=I$. Continuity includes the endpoints.

For any fixed smaller gap $d'<d$, a constant spacing $b_g=b_g(d,d')$ works by the same proof with constant $\eta$. This distinction will be useful for finite tests.

<a id="subsection-the-critical-schatten-exponent-the-critical-sum"></a>

### (viii) The critical sum

If $B\binom XY=I$, then $Y-GX=V$. Multiplying on the circle by $D^*$ on the left, $D$ on the right and averaging gives

<a id="equation-the-critical-schatten-exponent-the-critical-sum"></a>

$$
\int_{\mathbb T} D^*Y D\,dm=R^*
\tag{34.3.11}
$$

 because $M D X D$ has zero mean. Here $dm$ is normalized arc measure. Thus the norm in [(34.3.1)](#equation-the-critical-schatten-exponent) dominates $\left\|R\right\|_{p,n}$, by convexity and the boundary values of bounded holomorphic functions. This quantity dominates $\left\|M\right\|_{p,n}$ by [(34.3.3)](#equation-the-critical-schatten-exponent-small-changes-along-the-diagonal).

Use the orthonormal Fourier vectors $v_j=n^{-1/2}(e^{2\pi i j l/n})_{0\le l<n}$. For $j_0(d)\le j\le n/2$ one has

$$
\langle M v_j,v_j\rangle
                     =\varepsilon\left\|L^* v_j\right\|^2
                     \ge c_d(n/j)^{2\beta}.
$$

 Indeed in the first half of the coordinates, after the constant phases and normalization, the sums are initial segments of $b(e^{2\pi i j/n})$ of length at least $n/2$. The full sum has modulus at least $(n/(2\pi j))^\beta$. The omitted tail is bounded by $C_d n^\beta/j$ by summation by parts using decreasing $b_l$ and the finite geometric series. The convergent series equals its radial limit. Choose $j_0$ to make the error at most half.

The constant vector $v_0$ gives $\langle Mv_0,v_0\rangle\ge c_d n^\gamma$ by summing $b_l$. Also $M\ge c_d I$ since $L^{-1}$ is a compression of multiplication by $1/b$. Using the $v_0$ bound for the finitely many missing small indices, convexity gives ${\operatorname{Tr}} M^p\ge\sum_{j=0}^{n-1}\langle Mv_j,v_j\rangle^p$ and [(34.3.1)](#equation-the-critical-schatten-exponent), adjusting $c_d$. The polynomial inverse in [(34.3.5)](#equation-the-critical-schatten-exponent-putting-powers-into-the-matrices) has norm at most ${\left\|R\right\|}$ by the maximum principle. $\square$

<a id="subsection-the-critical-schatten-exponent-splittings-finite-sections-and-commuting-rows"></a>

### (ix) Splittings, finite sections and commuting rows

**Graded complexes.** Use $A,B$ in consecutive degrees of a differential $a$ on $\mathbb C^n\oplus\mathbb C^{2n}\oplus\mathbb C^n$. Then $a^2=0$ and $d^2 I\le aa^*+a^*a\le I$. In the middle degree use ${\operatorname{ran}} A=\ker B$ and its orthogonal complement. The bottom input block of any analytic splitting $aX+Xa=I$ is a right inverse of $B$ after projection to the middle degree. Normalization by $4n$ changes the bound only by $4^{-1/p}$.

**Finite sections.** Choose a unit vector $v$ maximizing $|R^*v|={\left\|R\right\|}$. Every vector solution of $B(x,y)=D v$ satisfies $\int D^* y\,dm=R^*v$. This gives a lower bound $c_d n^\gamma$ for the solution norm in $H^2$. The same calculation works modulo $t^N,\ N=1+\max_i m_i$. Indeed the polynomial $V$ preserves the congruence and all the coefficients read from $y$ have index below $N$. Thus $B(J_N)$ for the $N$-dimensional lower shift has smallest output singular value at most $C_d n^{-\gamma}$. At fixed smaller gap, $\log(nN)=O_d(n)$ with the constant also depending on the smaller gap. No power below $\gamma$ of $1+\log(nN)$ can bound the inverse for these sections.

<a id="theorem-splittings-finite-sections-and-commuting-rows"></a>

#### Theorem 34.3.2.

 For each $0<\gamma<1$ there are pairs of commuting holomorphic matrix contractions $S,T$ of size $N'=O_\gamma(n\log^2 n)$ with uniformly bounded local holomorphic commuting Bézout coefficients on disks of fixed pseudohyperbolic radius. For a constant unit vector $h_*$ the equation $Sx+Ty=h_*$ requires $\left\|(x,y)\right\|_{H^2}\ge c_\gamma n^\gamma$. The matrices are rational and regular on the closed disk.

<a id="subsection-the-critical-schatten-exponent-boundary-weights-in-place-of-high-order-zeros"></a>

### (x) Boundary weights in place of high order zeros

Take $d=\cos(\pi\gamma/2)$ and the matrices of [Theorem 34.3.1](#theorem-the-critical-schatten-exponent). On $\mathbb C^{3n}$ put

$$
{\mathbb B}(x,y,\sigma)=(B(x,y)-D\sigma,\sigma).
$$

 It has bounded pointwise right inverses and kernel $\{(A u,0):u\in\mathbb C^n\}$, with ${\left\|u\right\|}\le d^{-1}{\left\|Au\right\|}$. On $K=\mathbb C^{2n}\oplus\mathbb C^{3n}$, with $e=(p,q)$, use

$$
C_1 e=p,\qquad C_2 e=(p-{\mathbb B} q)/4 .
$$

 Both are polynomial contractions. Take $l=\lceil\log_2(4n)\rceil$, with $0\le i,j\le l$. Use a polynomial matrix $H_{ij}$ invertible on the closed disk with

<a id="equation-the-critical-schatten-exponent-boundary-weights-in-place-of-high"></a>

$$
|H_{ij} e|^2=
     |e|^2+(4^i-1)|C_1e|^2+(4^j-1)|C_2e|^2
                                         \quad\text{on }{\mathbb T}.
\tag{34.3.12}
$$

 Take $H_{00}=I$.

To see existence, use the right side as boundary norm on $H^2(K)$. This is equivalent to the ordinary Hardy norm for fixed $n,i,j$. The shift remains an isometry. An orthonormal basis for the orthogonal complement of $tH^2(K)$ gives $\dim K$ columns of a matrix $Z$. All their shifts form a basis by telescoping, as the intersection of the shifted spaces is zero. Thus multiplication by $Z$ is a bounded isomorphism from ordinary Hardy space onto the weighted space. Its inverse commutes with the shift, so it is multiplication by an analytic matrix $H$. Indeed apply the map to constants and then to polynomials. Both multipliers are bounded in the ordinary norm, hence bounded pointwise by testing the adjoints on Hardy kernels.

<a id="subsection-the-critical-schatten-exponent-extending-a-vector-at-a-single-point"></a>

### (xi) Extending a vector at a single point

Write $W_b$ for the matrix of the form in [(34.3.12)](#equation-the-critical-schatten-exponent-boundary-weights-in-place-of-high). Taking all Fourier coefficients using the shifted basis gives $Z^*W_b Z=I$ almost everywhere. Thus $H^* H=W_b$ and $H=Z^* W_b$ there. The latter has finite upper Fourier support since $W_b$ is a trigonometric polynomial. Therefore $H$ is polynomial and [(34.3.12)](#equation-the-critical-schatten-exponent-boundary-weights-in-place-of-high) holds everywhere on the circle. The pointwise inverse $Z$ is bounded in the disk. This proves the assertion on the closed disk.

Uniformly at each $t$ we have

<a id="equation-the-critical-schatten-exponent-extending-a-vector-at-a-single"></a>

$$
|H_{ij}(t)e|\asymp_d |e|_{ij,t}
                :=|e|+2^i|C_1e|+2^j|C_2(t)e| .
\tag{34.3.13}
$$

 The lower bound follows by applying the maximum principle to $H_{ij}^{-1}$ and $2^i C_1H_{ij}^{-1},2^j C_2 H_{ij}^{-1}$ using [(34.3.12)](#equation-the-critical-schatten-exponent-boundary-weights-in-place-of-high). For the upper bound choose a right inverse $L_0$ of ${\mathbb B}(t)$ with ${\left\|L_0\right\|}\le C_d$. Write $p=C_1e,\ v=4 C_2(t)e$. Then

$$
e=(p,L_0p)+(0,-L_0 v)+(0,(A(t)u,0))
$$

 for some $|u|\le C_d|e|$, by [§34.3(x)](#subsection-the-critical-schatten-exponent-boundary-weights-in-place-of-high-order-zeros). Define the polynomial vector in a variable $\xi$ by

$$
E(\xi)=({\mathbb B}(\xi)L_0p,L_0p)+(0,-L_0v)
                                      +(0,(A(\xi)u,0)).
$$

 It equals $e$ at $t$. The first term has zero $C_2(\xi)$-image, the second has zero $C_1$-image, and the last has both images zero. Hence [(34.3.12)](#equation-the-critical-schatten-exponent-boundary-weights-in-place-of-high) gives $|H_{ij}(\xi)E(\xi)|\le C_d |e|_{ij,t}$ on the circle. Apply the maximum principle at $t$. This proves [(34.3.13)](#equation-the-critical-schatten-exponent-extending-a-vector-at-a-single). We have used only a constant matrix $L_0$ in this extension.

<a id="subsection-the-critical-schatten-exponent-two-cyclic-shifts-and-their-local-inverses"></a>

### (xii) Two cyclic shifts and their local inverses

Use the orthogonal sum of copies of $K$ at $(i,j)$ with cyclic indexing modulo $l+1$. At the vertex $(i,j)$ write the original input as $H_{ij} e$. In the $e$ coordinates take the two forward shifts with weights $c_i,c_j$, respectively, where $c_i=1/2$ for $i<l$ and $c_l=1$. For example the original first block on an ordinary step is $\tfrac12 H_{i+1,j} H_{ij}^{-1}$. These rational shifts commute, and

$$
S^{l+1}=T^{l+1}=2^{-l} I .
$$

 Both are contractions. On the circle compare the two forms [(34.3.12)](#equation-the-critical-schatten-exponent-boundary-weights-in-place-of-high) across an edge using ${\left\|C_i\right\|}\le1$ for $i=1,2$. On a return edge the corresponding weight in the form drops to zero. Apply the maximum principle inside.

Around each point one can take $L_0(t)$ analytic and bounded by $C_d$ on a disk of pseudohyperbolic radius depending only on $d$. Multiply the center right inverse on the right by $({\mathbb B}(t)L_0)^{-1}$, using the power series estimate for ${\mathbb B}$ after a disk automorphism. Use the same two projections at all vertices in the $e$ coordinates,

$$
Q(p,q)=(p,L_0(t)p),\qquad P=I-Q .
$$

 They commute with both shifts. The pair $S^{-1}P,T^{-1}Q$ solves the identity and commutes throughout. To check the bound use [(34.3.13)](#equation-the-critical-schatten-exponent-extending-a-vector-at-a-single). For $S^{-1}P$, $C_1P=0,\ C_2P=C_2$, so the changed first weight in [(34.3.13)](#equation-the-critical-schatten-exponent-extending-a-vector-at-a-single) has no effect. The reverse shift costs at most two in scalar weight. For $T^{-1}Q$ use $C_2Q=0,\ C_1Q=C_1$. Taking the orthogonal sum gives the claimed uniform bounds in the original coordinates.

<a id="subsection-the-critical-schatten-exponent-testing-one-vertex-with-a-constant-vector"></a>

### (xiii) Testing one vertex with a constant vector

Take $v$ from [§34.3(ix)](#subsection-the-critical-schatten-exponent-splittings-finite-sections-and-commuting-rows) and put $h_*=((0,v),0)$ at $(0,0)$, zero elsewhere. Write $L_*$ for the $H^2$ norm of a solution. At $(0,0)$ the equation reads

$$
e_1+e_2=((0,v),0),\qquad
      e_1=H_{l0}^{-1}x_{l0},\quad e_2=H_{0l}^{-1}y_{0l}.
$$

 In $e_2=(p,q)$ we have

$$
{\mathbb B} q=(0,v)+e',\qquad e'=-C_1 e_1-4 C_2 e_2,\qquad
                 \left\|e'\right\|_2\le C 2^{-l} L_* ,
$$

 by [(34.3.12)](#equation-the-critical-schatten-exponent-boundary-weights-in-place-of-high), and $\left\|q\right\|_2\le L_*$. Write $q=(x',y',\sigma)$. Then $B(x',y')=D v+e''$ with $\left\|e''\right\|_2\le 2\left\|e'\right\|_2$. By [§34.3(viii)](#subsection-the-critical-schatten-exponent-the-critical-sum),

$$
{\left\|R\right\|}=|R^*v|\le \left\|y'\right\|_2+{\left\|V\right\|_{\infty}}\left\|e''\right\|_2
                   \le (1+C_d n^\gamma 2^{-l}) L_* .
$$

 This proves [Theorem 34.3.2](#theorem-splittings-finite-sections-and-commuting-rows) since the dimension is $5n(l+1)^2$. In particular for each $p>1$, taking $\gamma>1/p$ precludes a size-independent normalized Schatten $p$ bound for these commuting rows, with the local bound allowed to depend on $p$. Indeed a solution column for the identity must cost at least $c_\gamma n^\gamma/(5n(l+1)^2)^{1/p}$ in that norm.

**An upper bound for this vector.** In fact the order $n^\gamma$ suffices for $h_*$. Put $q=(0,V D v,v)$, so ${\mathbb B} q=(0,v)$. Take $e_2=((0,v),q)$ and $e_1=(0,-q)$. Use the original inputs $x_{l0}=H_{l0}e_1$, $y_{0l}=H_{0l}e_2$, and zero elsewhere. Since $C_1e_1=C_2e_2=0$, [(34.3.12)](#equation-the-critical-schatten-exponent-boundary-weights-in-place-of-high) gives the required bound with no factor depending on the length of the cycles.

<a id="subsection-the-critical-schatten-exponent-two-restrictions-on-the-construction"></a>

### (xiv) Two restrictions on the construction

**At one point.** At fixed $t$, if both inverse coefficients are polynomials in $S,T$, at least one has norm $\ge c 2^l$. Indeed the algebra is spanned by $S^iT^j$, $0\le i,j\le l$, with distinct shift patterns. Keeping a single pattern is contractive by taking the maximum of the retained block norms. Comparing diagonal blocks forces the two reverse patterns to be $\lambda S^{-1},(1-\lambda)T^{-1}$. Both inverses have norm at least $c 2^l$, by [(34.3.13)](#equation-the-critical-schatten-exponent-extending-a-vector-at-a-single) at $(0,0)$ on a vector $(p,0)$. This explains the use of a larger commutant in [§34.3(xii)](#subsection-the-critical-schatten-exponent-two-cyclic-shifts-and-their-local-inverses).

**Linear pencils.** One may replace $t$ by $t^2$ in the entire example. All bounds persist, since the coefficient extraction now uses $2m_i$. Denote the resulting even matrices again by $S,T$. They cannot both belong pointwise to the algebra generated by two commuting affine pencils on the same space. Indeed each pencil would commute with both matrices. Evaluating at $t,-t$ shows both pencil coefficients commute with every value of $S,T$. Thus $S(a)$ commutes with $T(b)$ for all $a,b$.

Choose $H_{i0}={\operatorname{diag}}(2^i I,I)$, which satisfies [(34.3.12)](#equation-the-critical-schatten-exponent-boundary-weights-in-place-of-high). On the vertices with $j=0$, the action of $S$ is constant. Applying successive powers of the invertible $T(b)$ would force $S$ to be constant everywhere. The return block $H_{01}H_{l1}^{-1}$ would then be constant. By subtracting the two forms [(34.3.12)](#equation-the-critical-schatten-exponent-boundary-weights-in-place-of-high) after conjugation by $H_{01}^{-1}$, this implies $J=C_1H_{01}^{-1}$ has constant $J^*J$ on the circle.

<a id="subsection-the-critical-schatten-exponent-a-varying-gram-matrix"></a>

### (xv) A varying Gram matrix

The kernel of $J$ on the circle would be constant. Its restriction to the orthogonal complement of that kernel is square with constant positive definite Gram matrix there. The kernel persists throughout the disk by analyticity, and $J$ has full row rank everywhere because $H_{01}$ is invertible. After a constant normalization on the right, this square restriction is therefore unitary on the circle and invertible throughout the closed disk. Applying the maximum principle to it and its inverse shows it is unitary everywhere, hence constant by the squared column norms. Thus $JJ^*$ would also be constant.

But on the circle [(34.3.12)](#equation-the-critical-schatten-exponent-boundary-weights-in-place-of-high) and the formula for the inverse of $I+L^*L$ give

$$
\begin{aligned}
 JJ^*&=I-\lambda\big(I+\lambda(I+{\mathbb B}\mathbb B^*)\big)^{-1},
                              \qquad \lambda=3/16,\\
 {\mathbb B}\mathbb B^*&=\begin{pmatrix}2I&-D\\-D^*&I\end{pmatrix}.
 \end{aligned}
$$

 Here $D$ also uses the substitution $t^2$. This is nonconstant, a contradiction. $\square$

**Scope.** A scalar bidisk test can use one pair of commuting linear pencils $U(I-P+tP),(P+t(I-P))U^*$, with $U$ unitary and $P$ an orthogonal projection. For bidisk algebra data, its outputs lie pointwise in that generated algebra by polynomial approximation in finite dimension. The calculation above excludes this particular realization of the even example. It places no restriction on all possible dilations to larger spaces.

The matrix counterexamples therefore do not resolve the scalar problem. In particular they provide no counterexample with the fixed generator $\exp(-(1+zw)/(1-zw))$ in [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices).

<a id="section-a-weak-schatten-endpoint"></a>

## 34.4. A weak Schatten endpoint

With singular values now in decreasing order, [Theorem 34.4.1](#theorem-a-weak-schatten-estimate-for-a-graded-complex) gives $s_j(X)\le C_\kappa(N/j)^\gamma$. Summing at $p_*=1/\gamma$ gives a logarithmic factor to the power $1/p_*$, sharp for general complexes by [§34.3](#section-the-critical-schatten-exponent).

Fix $0<\kappa<1$, and put

$$
\gamma=\frac{2}{\pi}\arccos\kappa,\qquad
              p_*=\frac{1}{\gamma}.
$$

 Write $s_j$ for singular values in *decreasing* order. All spaces are finite dimensional. The constants in the following bounds depend only on $\kappa$.

<a id="theorem-a-weak-schatten-estimate-for-a-graded-complex"></a>

#### Theorem 34.4.1. A weak Schatten estimate for a graded complex

 Suppose a holomorphic differential $a$ of degree $-1$ on a graded Hilbert space of dimension $N$ satisfies

$$
a^2=0,\qquad \kappa^2 I\le aa^*+a^*a\le I
                                      \qquad\text{on }{\mathbb D}.
$$

 There is one holomorphic matrix $X$ of degree $+1$ with

<a id="equation-a-weak-schatten-endpoint"></a>

$$
\boxed{\quad aX+Xa=I,\qquad
       s_j(X(z))\le C_\kappa(N/j)^\gamma
                 \quad(1\le j\le N,\ z\in{\mathbb D}).\quad}
\tag{34.4.1}
$$

 In particular the normalized Schatten $p_*$ norm is at most $C_\kappa(1+\log N)^{1/p_*}$. The order of this last bound is sharp for general complexes by [§34.3](#section-the-critical-schatten-exponent).

<a id="theorem-a-surjective-row-with-a-controlled-kernel-map"></a>

#### Theorem 34.4.2. A surjective row with a controlled kernel map

 For a surjective row $A$ with $n$ outputs and a contractive analytic next map covering its kernel, both with nonzero singular values at least $\kappa$, assume also ${\left\|A\right\|}\le1$. A single analytic right inverse satisfies

<a id="equation-a-weak-schatten-endpoint-2"></a>

$$
s_j(G(z))\le C_\kappa(n/j)^\gamma
                \qquad (1\le j\le n,\ z\in{\mathbb D}).
\tag{34.4.2}
$$

 Here $A$ is analytic on the disk. The number of input columns is unrestricted. [§34.4(xviii)](#subsection-a-weak-schatten-endpoint-a-bound-in-terms-of-the-original-row) gives a refinement using a determinant. The bidisk application still leaves an operator norm bound open.

<a id="subsection-a-weak-schatten-endpoint-measuring-the-derivative"></a>

### (i) Measuring the derivative

Use normalized circle measure $dm$ and area $dA$. Put $G_b(z)=\log|(1-\bar b z)/(z-b)|^2$, $\ell=G_0$, and write $dm_b$ for harmonic probability at $b\in{\mathbb D}$. In these conventions

$$
\int_{\mathbb D} G_b\,\partial{\bar\partial} f{{\,d} A}=\int_{\mathbb T} f{\,d} m_b-f(b).
$$

 Let $K=K^*$ be harmonic on the disk with $\kappa^2I\le K^2\le I$. Set

$$
Q=K^{-1},\qquad U=\partial K,\qquad V={\bar\partial} K=U^*.
$$

 Here $\partial=\partial_z,\ {\bar\partial}=\partial_{\bar z}$. For $1\le k\le N$ introduce

<a id="equation-a-weak-schatten-endpoint-measuring-the-derivative"></a>

$$
{\mathcal E_k}=\sup_{b\in{\mathbb D}}\int_{\mathbb D} G_b(z)
                   \sum_{i=1}^k s_i(U(z))^2{{\,d} A}(z),\qquad
              \omega_k=(1+{\mathcal E_k}/k)^\gamma .
\tag{34.4.3}
$$

 Both ${\mathcal E_k}$ and $k\omega_k$ increase weakly in $k$, and $\omega_k$ decreases weakly. We have

$$
\mathcal E_N\le N/2,\qquad
       \sum_{i\le k}\omega_i\le C_\kappa k\omega_k .
$$

 Indeed $\partial{\bar\partial}{\operatorname{Tr}} K^2=2\left\|U\right\|_{\mathrm{HS}}^2$, with ${\mathrm{HS}}$ denoting the unnormalized Hilbert–Schmidt norm. Also $\omega_i/\omega_k\le(k/i)^\gamma$ for $i\le k$. For nonsmooth boundary data one first applies Green's formula on smaller disks. Their Green functions increase to $G_b$ by the maximum principle and the explicit formula.

<a id="proposition-a-refinement-of-the-harmonic-bound"></a>

#### Proposition 34.4.3. A refinement of the harmonic bound

 For $K=a+a^*$ in [Theorem 34.4.1](#theorem-a-weak-schatten-estimate-for-a-graded-complex) we can replace $(N/j)^\gamma$ in [(34.4.1)](#equation-a-weak-schatten-endpoint) by $\omega_j$. A second refinement in [§34.4(xix)](#subsection-a-weak-schatten-endpoint-only-some-directions-are-tested) retains the spectral directions of $K$.

<a id="subsection-a-weak-schatten-endpoint-a-real-resolvent-and-a-bounded-error"></a>

### (ii) A real resolvent and a bounded error

Initially let $K$ be smooth on the closed disk. If $F$ is a bounded analytic or anti-analytic matrix with $N$ rows, and $R_t=(K-tI)^{-1}$ for real $|t|>1$, we have

<a id="equation-a-weak-schatten-endpoint-a-real-resolvent-and-a-bounded"></a>

$$
\int_{\mathbb D}\ell\big(\left\|U R_t F\right\|_{\mathrm{HS}}^2+\left\|V R_t F\right\|_{\mathrm{HS}}^2\big){{\,d} A}
        \le C b_t^C\int_{\mathbb T}\left\|F\right\|_{\mathrm{HS}}^2{{\,d} m},\qquad
        b_t=1+|t|+(|t|-1)^{-1}.
\tag{34.4.4}
$$

 Indeed take $P=\pm R_t>0,\ L=P^{-1}$. Both have norm at most $b_t$. Since $L$ is harmonic, for each analytic column $f$ differentiation gives

$$
\partial{\bar\partial}(f^*P f)=
     \left\|P^{1/2}(f'-(\partial L)P f)\right\|^2+
                       \left\|P^{1/2}({\bar\partial} L)P f\right\|^2 .
$$

 Use Green's formula on both $f^*Pf$ and $f^*f$, and $P\ge b_t^{-1}I$. Sum over columns. Interchanging the two derivatives treats anti-analytic inputs.

For any measurable contraction $B(z)$, put $w_k(z)=\sum_{i\le k}s_i(U(z))^2$. Pointwise,

<a id="equation-a-weak-schatten-endpoint-a-real-resolvent-and-a-bounded-2"></a>

$$
\left\|U B F\right\|_{\mathrm{HS}}^2,\ \left\|V B F\right\|_{\mathrm{HS}}^2
        \ \le\ w_k\,\max\{\left\|F\right\|_{\mathrm{op}}^2,\left\|F\right\|_{\mathrm{HS}}^2/k\}.
\tag{34.4.5}
$$

 To see this, test $BFF^*B^*$ on an orthonormal basis of right singular vectors of $U$ or $V$. The diagonal entries are at most $\left\|F\right\|_{\mathrm{op}}^2$, with sum at most $\left\|F\right\|_{\mathrm{HS}}^2$. After division by the maximum in [(34.4.5)](#equation-a-weak-schatten-endpoint-a-real-resolvent-and-a-bounded-2) they are in $[0,1]$ with sum at most $k$. The decreasing list of squared singular values gives [(34.4.5)](#equation-a-weak-schatten-endpoint-a-real-resolvent-and-a-bounded-2). The zero case is immediate.

<a id="subsection-a-weak-schatten-endpoint-integrating-the-error"></a>

### (iii) Integrating the error

For a bounded analytic or anti-analytic function $F$ with values in a finite-dimensional normed space, one has

<a id="equation-a-weak-schatten-endpoint-integrating-the-error"></a>

$$
\int_{\mathbb D}\ell\, w_k\,\left\|F\right\|^2{{\,d} A}
             \le {\mathrm{e}}\,{\mathcal E_k}\int_{\mathbb T}\left\|F\right\|^2{{\,d} m}.
\tag{34.4.6}
$$

 For clarity take ${\mathcal E_k}>0$ and let $\phi(b)=-\int_{\mathbb D} G_b w_k{{\,d} A}/{\mathcal E_k}$, so that $-1\le\phi\le0,\ \partial{\bar\partial}\phi=w_k/{\mathcal E_k}$. The continuous weight may first be approximated uniformly by nonnegative smooth weights. The potentials converge uniformly since $\int G_b{{\,d} A}=1-|b|^2$, and the same holds for the constants in [(34.4.3)](#equation-a-weak-schatten-endpoint-measuring-the-derivative).

For a scalar analytic $f$, Green's formula and

$$
\partial{\bar\partial}(\mathrm{e}^\phi |f|^2)
       =\mathrm{e}^\phi\big(|f'+(\partial\phi)f|^2+
                                     (\partial{\bar\partial}\phi)|f|^2\big)
$$

 prove the claim. One may first take dilations of $f$ and then use Fatou. For analytic $F$, the scalar function

$$
f(z)=\exp\!\int_{\mathbb T}\frac{\zeta+z}{\zeta-z}
                         \log({\left\|F(\zeta)\right\|}+\varepsilon){{\,d} m}(\zeta)
$$

 is bounded with bounded inverse for fixed $\varepsilon>0$. The boundary modulus is ${\left\|F\right\|}+\varepsilon$. Applying linear functionals of norm one to $F/f$ gives ${\left\|F\right\|}\le|f|$ on the disk. Let $\varepsilon\downarrow0$. Conjugation gives the same conclusion for anti-analytic $F$. If ${\mathcal E_k}=0$, the left side vanishes.

Consequently when

<a id="equation-a-weak-schatten-endpoint-integrating-the-error-2"></a>

$$
\int_{\mathbb T}\left\|F\right\|_{\mathrm{HS}}^2{{\,d} m}\le k,\qquad
           \int_{\mathbb T}\left\|F\right\|_{\mathrm{op}}^2{{\,d} m}\le1,
\tag{34.4.7}
$$

 the integrals of both quantities on the left of [(34.4.5)](#equation-a-weak-schatten-endpoint-a-real-resolvent-and-a-bounded-2) against $\ell\,dA$ are at most $2{\mathrm{e}}\,{\mathcal E_k}$.

<a id="subsection-a-weak-schatten-endpoint-a-weighted-bound-for-the-two-inverse-powers"></a>

### (iv) A weighted bound for the two inverse powers

Use the resolvent lemma of [§7.6(i)](right-sides-and-the-small-exponent-limit.md#subsection-resolvent-averages-and-power-estimates-approximating-two-functions-of-the-spectrum)–[§7.6(v)](right-sides-and-the-small-exponent-limit.md#subsection-resolvent-averages-and-power-estimates-two-taylor-coefficients), with a positive constant $q\le1$. For $j=1,2$ it gives

$$
x^{-j}=\int_{|t|>1}\frac{d\mu_j(t)}{x-t}+e_j(x),
               \qquad \kappa\le |x|\le1,\quad x\in\mathbb R ,
$$

 where for any fixed $m$ we may arrange

$$
\int b_t^m\,d|\mu_j|(t)\le C_{\kappa,m}q^{-\gamma},
     \qquad \sup|e_j|\le C_{\kappa,m}q^{1-\gamma}.
$$

 Only real $t$ occur. Choose $m$ larger than the exponent in [(34.4.4)](#equation-a-weak-schatten-endpoint-a-real-resolvent-and-a-bounded). Under [(34.4.7)](#equation-a-weak-schatten-endpoint-integrating-the-error-2), for $L=U$ or $V$, Minkowski's inequality and [(34.4.4)](#equation-a-weak-schatten-endpoint-a-real-resolvent-and-a-bounded)–[(34.4.6)](#equation-a-weak-schatten-endpoint-integrating-the-error) give

$$
\left(\int_{\mathbb D}\ell\,\left\|L Q^j F\right\|_{\mathrm{HS}}^2{{\,d} A}\right)^{1/2}
   \le C_\kappa\left(\sqrt{k}\,q^{-\gamma}
                 +\sqrt{{\mathcal E_k}}\,q^{1-\gamma}\right).
$$

 Indeed the spectral theorem bounds $e_j(K)$ in operator norm by the scalar supremum. With $q=(1+{\mathcal E_k}/k)^{-1/2}$ we obtain

<a id="equation-a-weak-schatten-endpoint-a-weighted-bound-for-the-two"></a>

$$
\boxed{\quad
          \int_{\mathbb D}\ell\,\left\|L Q^j F\right\|_{\mathrm{HS}}^2{{\,d} A}
                               \le C_\kappa k\omega_k .\quad}
\tag{34.4.8}
$$

**Order of operations.** The approximation here is applied to a matrix next to one first derivative, after the product rule in the area integral below. In particular [(34.4.8)](#equation-a-weak-schatten-endpoint-a-weighted-bound-for-the-two) uses just a supremum bound for the error on the spectrum. Differentiating an approximation of the original integrand would also require an estimate for the derivative of this error.

<a id="subsection-a-weak-schatten-endpoint-a-matrix-with-prescribed-boundary-norm"></a>

### (v) A matrix with prescribed boundary norm

We record a factorization on one circle or on a countable ordered list of independent Haar circle variables. A function on the list is called analytic if every nonzero Fourier index in its support has positive last nonzero entry. Indices have finite support. Equivalently, at each step its conditional expectation through that step is analytic in the newest variable. For bounded analytic functions multiplication preserves analyticity and means multiply. The same statements hold for conditional means onto any initial segment. One proves them first for trigonometric polynomials, then by bounded $L^2$ approximation using conditional means and Fejér sums.

**Factorization.** For a matrix weight $I\le W\le cI$ there is an analytic matrix $B$ with bounded analytic inverse and

<a id="equation-a-weak-schatten-endpoint-a-matrix-with-prescribed-boundary-norm"></a>

$$
B^*B=W,\qquad A=B^{-1},\quad {\mathbb E} A>0,\qquad
       {\mathbb E}\left\|I-A\right\|_{\mathrm{HS}}^2\le{\mathbb E}{\operatorname{Tr}}\log W .
\tag{34.4.9}
$$

 For a general uniformly positive bounded weight the first assertion follows by scaling.

Minimize ${\mathbb E} u^*Wu$ among analytic $L^2$ columns of prescribed mean, using the equivalent weighted Hilbert norm. Put the minimizers for the standard basis into $J$. Then ${\mathbb E} J=I$ and $WJ$ has no positive frequencies by the variational equations. Thus $J^*WJ$ is coanalytic by $L^2$ approximation, and self-adjoint, so is a constant $C$. We have $I\le C\le{\mathbb E} W$ by comparison with constant columns and the mean constraint. Now $A=J C^{-1/2}$ is contractive, $A^*WA=I$, and $B=A^*W$ is analytic, bounded and inverse to $A$.

<a id="subsection-a-weak-schatten-endpoint-two-applications"></a>

### (vi) Two applications

Since $A,B$ are analytic inverses, their conditional expectations at any finite step are inverse with the same respective norm bounds. For the newest disk variable they remain inverse throughout the disk by the analytic boundary identity. Thus $\log|\det A|$, applied to these successive conditional expectations, has constant mean by the harmonic mean value identity. The conditional expectations converge almost surely with common bounds on their inverses. Hence

$$
-2\log\det({\mathbb E} A)=-2{\mathbb E}\log|\det A|={\mathbb E}{\operatorname{Tr}}\log W .
$$

 By contractivity and positivity of the mean,

$$
{\mathbb E}\left\|I-A\right\|_{\mathrm{HS}}^2\le 2{\operatorname{Tr}}(I-{\mathbb E} A)
                             \le -2\log\det({\mathbb E} A).
$$

 This completes [(34.4.9)](#equation-a-weak-schatten-endpoint-a-matrix-with-prescribed-boundary-norm).

**Balanced factors.** For a bounded analytic $N$-square matrix $h$ on the disk write $\left\|h\right\|_1={\operatorname{Tr}}|h|$ for the trace norm at a point. Suppose

<a id="equation-a-weak-schatten-endpoint-two-applications"></a>

$$
\int_{\mathbb T}\left\|h\right\|_1{{\,d} m}\le k,\qquad
        \int_{\mathbb T}{\left\|h\right\|_{\mathrm{op}}}{{\,d} m}\le1 .
\tag{34.4.10}
$$

 Factor $W=|h|+\varepsilon I=B^*B$ on the circle and set $F=hB^{-1}$, $J=B^*$, the latter interpreted inside as the adjoint of the analytic factor. Then $h=FJ^*$, with $F$ analytic and $J$ anti-analytic. The squared singular values of $J$ on the boundary are $s_i(h)+\varepsilon$, and those of $F$ are $s_i(h)^2/(s_i(h)+\varepsilon)$ by polar decomposition of $B$. Thus both satisfy [(34.4.7)](#equation-a-weak-schatten-endpoint-integrating-the-error-2) with the right sides increased by $N\varepsilon$ and $\varepsilon$, respectively. We can take $0<\varepsilon\le1/N$ and use [(34.4.8)](#equation-a-weak-schatten-endpoint-a-weighted-bound-for-the-two) with twice its constant.

<a id="subsection-a-weak-schatten-endpoint-testing-the-derivative-of-the-inverse"></a>

### (vii) Testing the derivative of the inverse

Set

$$
\Phi=Q^2 V Q,\qquad
       \Lambda(h)=\int_{\mathbb D}{\operatorname{Tr}}(\Phi h){{\,d} A} .
$$

 For every analytic $H^1$ matrix satisfying [(34.4.10)](#equation-a-weak-schatten-endpoint-two-applications),

<a id="equation-a-weak-schatten-endpoint-testing-the-derivative-of-the-inverse"></a>

$$
|\Lambda(h)|\le C_\kappa k\omega_k .
\tag{34.4.11}
$$

 First take $h$ bounded and use the factors in [§34.4(vi)](#subsection-a-weak-schatten-endpoint-two-applications). With $f={\operatorname{Tr}}(J^* Q^2 V Q F)$, write

$$
\int_{\mathbb D} f{{\,d} A}=\int_{\mathbb D}\ell\,\partial(zf){{\,d} A}
$$

 by integration by parts. The outer boundary term vanishes by boundedness and the inner term is $O(r^2|\log r|)$. We have $\partial V=0,\ \partial Q=-Q U Q$. When a factor $Q$ is differentiated the three products, up to signs, are

$$
Q U Q^2 V Q,\qquad Q^2 U Q V Q,\qquad Q^2 V Q U Q .
$$

 For the first, for instance, the absolute trace with the test factors is bounded by

$$
\kappa^{-2}{\left\|V Q J\right\|_{\mathrm{HS}}}\,{\left\|V Q F\right\|_{\mathrm{HS}}}.
$$

 For the second use $VQ^2J,VQF$, and for the third use $UQ^2J,UQF$. Cauchy–Schwarz and [(34.4.8)](#equation-a-weak-schatten-endpoint-a-weighted-bound-for-the-two) apply to both ends.

For $(zF)'$ put $U Q^2 J$ at the other end, and for ${\bar\partial} J$ use $V Q F$. Green's formula bounds the squared derivative integrals with weight $\ell$ by $2k$ each. This also justifies absolute convergence after integration by parts. Finally pass to Hardy $H^1$ inputs by Fejér approximation. For the fixed smooth $K$, $\Phi$ is bounded and the area integral is continuous in the boundary $L^1$ norm. $\square$

<a id="subsection-a-weak-schatten-endpoint-splitting-a-test-without-losing-analyticity"></a>

### (viii) Splitting a test without losing analyticity

For a matrix $Z$ put ${\left\|Z\right\|_{(k)}}=\sum_{i\le k}s_i(Z)$. Let $h$ be analytic in $H^1$. For every $k$ there is an analytic decomposition $h=\alpha+\beta$ with

<a id="equation-a-weak-schatten-endpoint-splitting-a-test-without-losing-analyticity"></a>

$$
\int_{\mathbb T}\left\|\alpha\right\|_1{{\,d} m}+k\int_{\mathbb T}{\left\|\beta\right\|_{\mathrm{op}}}{{\,d} m}
        \le C B_k,\qquad B_k=\int_{\mathbb T}{\left\|h\right\|_{(k)}}{{\,d} m} .
\tag{34.4.12}
$$

 We give the argument, using the approximation method of [§29.6](commuting-matrices.md#section-simultaneous-analytic-matrix-solutions). Analyticity is the issue in [(34.4.12)](#equation-a-weak-schatten-endpoint-splitting-a-test-without-losing-analyticity). With arbitrary measurable pieces one can truncate the singular values pointwise.

Multiply $h$ by $\zeta$, so all spaces of analytic tests now have zero constant term. The infimum of the left side over analytic mean-zero decompositions of this new test is a norm. It is equivalent in finite dimensions to the ordinary $L^1$ norm on this Hardy space. A functional bounded by one in this norm is bounded by each of its two separate norms. Hahn–Banach in the two boundary spaces gives representatives $P_0,P_1$ with

<a id="equation-a-weak-schatten-endpoint-splitting-a-test-without-losing-analyticity-2"></a>

$$
{\left\|P_0\right\|_{\mathrm{op}}}\le1,\qquad \left\|P_1\right\|_1\le k,\qquad
                   P_0-P_1\text{ bounded analytic}.
\tag{34.4.13}
$$

 We use the bilinear trace pairing. The last assertion follows by testing the difference against positive frequencies times matrix units.

It suffices to show that for any analytic polynomial matrix $D$ of mean zero,

<a id="equation-a-weak-schatten-endpoint-splitting-a-test-without-losing-analyticity-3"></a>

$$
\left|\int_{\mathbb T}{\operatorname{Tr}}(DP_0){{\,d} m}\right|
                           \le C\int_{\mathbb T}{\left\|D\right\|_{(k)}}{{\,d} m}.
\tag{34.4.14}
$$

 Density, duality and division by $\zeta$ give [(34.4.12)](#equation-a-weak-schatten-endpoint-splitting-a-test-without-losing-analyticity), increasing the constant by a factor of two to take a near minimizer. For zero data use zero pieces.

<a id="subsection-a-weak-schatten-endpoint-an-estimate-for-one-increment"></a>

### (ix) An estimate for one increment

On an ordered list of independent circles, suppose $D$ is analytic of mean zero and ${\left\|D\right\|_{(k)}}\le1$ pointwise. Assume [(34.4.13)](#equation-a-weak-schatten-endpoint-splitting-a-test-without-losing-analyticity-2) on the list, with the last condition understood in the sense of [§34.4(v)](#subsection-a-weak-schatten-endpoint-a-matrix-with-prescribed-boundary-norm). Then

<a id="equation-a-weak-schatten-endpoint-an-estimate-for-one-increment"></a>

$$
|{\mathbb E}{\operatorname{Tr}}(DP_0)|\le9.
\tag{34.4.15}
$$

 Indeed put $W=\max(I,k^2|D|^2)$ in spectral coordinates. At most $k$ singular values can exceed $1/k$, with sum at most one. Therefore ${\operatorname{Tr}}\log W\le2k$. Use $A$ from [(34.4.9)](#equation-a-weak-schatten-endpoint-a-matrix-with-prescribed-boundary-norm) to make two analytic mean-zero parts,

$$
D_0=D(I-A)^2,\qquad D_1=D A(2I-A).
$$

 Their sum is $D$. Since $AA^*=W^{-1}$, the singular values of $DA$ are $\min(s_i(D),1/k)$, so ${\left\|D_1\right\|_{\mathrm{op}}}\le3/k$. For $D_0$ split $D$ pointwise in its singular directions above and below the threshold. The high directions give at most four in trace norm by contractivity of $A$. For the others use

$$
\frac1k{\mathbb E}\left\|(I-A)^2\right\|_1
          \le\frac1k{\mathbb E}\left\|I-A\right\|_{\mathrm{HS}}^2\le2 .
$$

 Thus ${\mathbb E}\left\|D_0\right\|_1\le6$. The mean of the product $D_1(P_0-P_1)$ vanishes. Pair $D_0$ with $P_0$ and $D_1$ with $P_1$ to get [(34.4.15)](#equation-a-weak-schatten-endpoint-an-estimate-for-one-increment).

This proof applies on the remaining list after any fixed finite history. We will only need the resulting bound on a conditional integral. No joint measurable choice of matrix factors across histories is involved.

<a id="subsection-a-weak-schatten-endpoint-from-increments-to-a-boundary-estimate"></a>

### (x) From increments to a boundary estimate

For $D$ in [(34.4.14)](#equation-a-weak-schatten-endpoint-splitting-a-test-without-losing-analyticity-3) and a negative integer $L$, choose $\rho>0$ so its oscillation in ${\left\|\cdot\right\|_{(k)}}$ is at most $2^L$ at distances at most $\rho$ on ${\overline{\mathbb D}}$. Use independent Haar variables $\xi_j$ and the walk

$$
Z_0=0,\quad Z_{l+1}=Z_l+
                  \min(\rho,(1-|Z_l|)/2)\xi_{l+1}.
$$

 It is a bounded martingale. Its limit lies on ${\mathbb T}$ since the step size must go to zero. Given a finite history ending at $a$, the limit has law $m_a$, by applying the analytic mean identity to powers and conjugating. Consequently any bounded analytic boundary function at $Z_\infty$ is analytic on the list, also conditionally, with conditional mean its disk value at the current point.

For $j\ge L$ stop at the first $s_j$ with ${\left\|D(Z_{s_j})\right\|_{(k)}}\ge2^j$, using infinity if there is no such finite step. Its norm is at most $2^j+2^L$. Given a finite stop, the increment $D(Z_{s_{j+1}})-D(Z_{s_j})$ has conditional mean zero, is analytic on the remaining list and has norm at most $5\cdot2^j$. Indeed at each step the decision to keep the martingale running is known before the new variable is drawn. The increment vanishes for an infinite first stop.

Use [(34.4.15)](#equation-a-weak-schatten-endpoint-an-estimate-for-one-increment) with $P_i(Z_\infty)$ on each increment and sum. The sum is at most $90\,{\mathbb E}\sup_l{\left\|D(Z_l)\right\|_{(k)}}$. The square root of this norm process is submartingale by a norming functional and scalar subharmonicity. Doob's $L^2$ bound therefore gives $4\int_{\mathbb T}{\left\|D\right\|_{(k)}}{{\,d} m}$ for the expected supremum. The initial stopped term costs at most $2^{L+1}N$. Let $L\to-\infty$ to prove [(34.4.14)](#equation-a-weak-schatten-endpoint-splitting-a-test-without-losing-analyticity-3). $\square$

<a id="subsection-a-weak-schatten-endpoint-selecting-the-ranks"></a>

### (xi) Selecting the ranks

We claim, for analytic polynomials $h$,

<a id="equation-a-weak-schatten-endpoint-selecting-the-ranks"></a>

$$
|\Lambda(h)|\le
               C_\kappa\int_{\mathbb T}\sum_{i=1}^N\omega_i s_i(h){{\,d} m} .
\tag{34.4.16}
$$

 Ignore zero data. Start at $k_0=1$. Take $k_{j+1}$ to be the first index with $B_{k_{j+1}}\ge2B_{k_j}$ if there is one, and stop at $k_l$ otherwise. Adjacent $B_k$'s increase by a factor at most two. Consequently $B_{k_{j+1}}\le4B_{k_j}$ and $B_N<2B_{k_l}$.

Apply [(34.4.12)](#equation-a-weak-schatten-endpoint-splitting-a-test-without-losing-analyticity) at the selected indices, writing $h=\alpha_j+\beta_j$. Use the telescoping sum

$$
h=\alpha_0+\sum_{j<l}(\alpha_{j+1}-\alpha_j)+\beta_l .
$$

 For the $j$-th difference, its mean trace norm is at most $C B_{k_j}$. Writing it as $\beta_j-\beta_{j+1}$ bounds its mean operator norm by $C B_{k_j}/k_j$. For $\alpha_0$ the two bounds follow from trace norm, and for $\beta_l$ use $\int\left\|\beta_l\right\|_1{{\,d} m}\le B_N+\int\left\|\alpha_l\right\|_1{{\,d} m}$. Thus, after scaling [(34.4.11)](#equation-a-weak-schatten-endpoint-testing-the-derivative-of-the-inverse),

$$
|\Lambda(h)|\le C_\kappa\sum_{j=0}^l\omega_{k_j}B_{k_j}.
$$

 Put $B_{k_{-1}}=0,\ k_{-1}=0$. Each $B_{k_j}$ is at most twice its increment from the preceding term. Since $\omega_i\ge\omega_{k_j}$ on that increment, this proves [(34.4.16)](#equation-a-weak-schatten-endpoint-selecting-the-ranks). In particular the proof incurs no factor for the number of ranks selected.

<a id="subsection-a-weak-schatten-endpoint-one-representative-for-all-singular-values"></a>

### (xii) One representative for all singular values

The right side of [(34.4.16)](#equation-a-weak-schatten-endpoint-selecting-the-ranks) uses an integrated matrix norm. Indeed $\sum_i\omega_i s_i$ is a positive combination of the Ky Fan norms ${\left\|\cdot\right\|_{(i)}}$, by summation by parts. Define a functional on $\zeta h(\zeta)$ by $\Lambda(h)$. Hahn–Banach and finite-dimensional $L^1$ duality give a bounded matrix $Y$ on ${\mathbb T}$ with

<a id="equation-a-weak-schatten-endpoint-one-representative-for-all-singular-values"></a>

$$
\int_{\mathbb T}\zeta\,Y(\zeta) f(\zeta){{\,d} m}
             =\int_{\mathbb D} Q^2 V Q\, f{{\,d} A},\qquad
 {\left\|Y\right\|_{(k)}}\le C_\kappa\sum_{i\le k}\omega_i
                 \le C_\kappa' k\omega_k\quad\text{a.e.}
\tag{34.4.17}
$$

 Here $f$ is any scalar analytic polynomial. For the identity take $h$ a matrix unit times $f$. For the inequality apply the pointwise dual bound to rank $k$ partial isometries chosen in the polar singular directions. A single null set suffices by finite dimensionality and continuity.

The moment identity remains valid with factors analytic past the circle on either side by uniform approximation. It is important that all the bounds in [(34.4.17)](#equation-a-weak-schatten-endpoint-one-representative-for-all-singular-values) concern the same $Y$. A separate selection at each $k$ would give no reason that one analytic inverse obeys the whole list.

**Conventions.** Here and below, a Ky Fan norm of a rectangular matrix can be computed after padding with zeros. It is contractive under left or right multiplication by an operator of norm at most one. These facts follow from the usual singular value variational principle. Averaging unitary conjugations with scalar factors of modulus one is also contractive by the triangle inequality.

<a id="subsection-a-weak-schatten-endpoint-the-degree-two-correction"></a>

### (xiii) The degree-two correction

Assume first that $a$ extends analytically past the circle, and take $K=a+a^*$. Since $a^2=0$, $K^2$ preserves degree and commutes with $a,a^*$. Let brackets with subscript $j$ denote the component raising degree by $j$. These projections are contractive in every Ky Fan norm by Fourier averaging over the unitaries acting by $\mathrm{e}^{ilt}$ on degree $l$. Put

$$
H=[Q]_1=a^* Q^2,\quad Q=H+H^*,\quad H^2=0,\quad
                          aH+Ha=I .
$$

 We have $a^*V+Va^*=0$ by differentiation, and thus $HVH=0$. As ${\bar\partial} Q=-Q V Q$, this gives

$$
\begin{aligned}
  {\bar\partial} H&=-H V H^*-H^* V H,\\
  \Xi=H{\bar\partial} H&=-HH^* V H=-Q^2 V H=-[Q^2 V Q]_2 .
 \end{aligned}
$$

 In the last line use $Q^2=HH^*+H^*H$ and $HVH=0$. The derivative of $aH+Ha=I$ with respect to $\bar z$ gives $a{\bar\partial} H+({\bar\partial} H)a=0$. Hence

$$
a\Xi-\Xi a={\bar\partial} H .
$$

 Now take $D=-[Y]_2$ on the boundary, using [(34.4.17)](#equation-a-weak-schatten-endpoint-one-representative-for-all-singular-values). Cauchy–Green and the moment identity give, for every analytic polynomial $f$,

$$
\int_{\mathbb T}\zeta(aD-Da) f{{\,d} m}
          =\int_{\mathbb D}({\bar\partial} H)f{{\,d} A}=\int_{\mathbb T}\zeta H f{{\,d} m} .
$$

 Thus $X=H-aD+Da$ has no strictly negative Fourier coefficients. Its bounded analytic extension is the desired correction.

<a id="subsection-a-weak-schatten-endpoint-passing-to-the-disk"></a>

### (xiv) Passing to the disk

On the boundary $aX+Xa=I$ by $a^2=0$, and the identity persists inside by analyticity. We also have

$$
{\left\|X\right\|_{(k)}}\le k/\kappa+2{\left\|Y\right\|_{(k)}}
                    \le C_\kappa k\omega_k
$$

 almost everywhere, since ${\left\|H\right\|}\le1/\kappa$ and ${\left\|a\right\|}\le1$ in operator norm. The same bound holds on the disk by the Poisson formula. It implies $s_k(X(z))\le C_\kappa\omega_k$.

For general data apply the preceding argument to $a_r(z)=a(rz)$. In [(34.4.3)](#equation-a-weak-schatten-endpoint-measuring-the-derivative) make the change $w=rz$. The derivative contributes $r^2$, canceling the area factor. The resulting Green function is that of $r{\mathbb D}$ with pole $rb$, bounded by $G_{rb}$ on $r{\mathbb D}$. Thus none of the ${\mathcal E_k}$ increase under dilation. A locally uniform subsequential limit at fixed dimension preserves all the inequalities and the identity. This proves the refined form of [Theorem 34.4.1](#theorem-a-weak-schatten-estimate-for-a-graded-complex), and [(34.4.1)](#equation-a-weak-schatten-endpoint) follows from ${\mathcal E_k}\le N/2$. $\square$

**The critical moment.** For every $1\le p<\infty$, the same $X$ satisfies

$$
\sup_{z\in{\mathbb D}}\left(N^{-1}{\operatorname{Tr}} |X(z)|^p\right)^{1/p}
        \le C_\kappa\left(N^{-1}\sum_{i=1}^N
                                     (N/i)^{p\gamma}\right)^{1/p}.
$$

 This gives the dimension-free moments of [§34.1](#section-normalized-schatten-bounds) for $p<p_*$, a factor $(1+\log N)^\gamma$ at $p_*$ and growth of order at most $N^{\gamma-1/p}$ for $p>p_*$, with constants allowed to depend on $p$. At $p=\infty$ the bound is $C_\kappa N^\gamma$.

<a id="subsection-a-weak-schatten-endpoint-reducing-the-size-of-the-next-map"></a>

### (xv) Reducing the size of the next map

Let $A:\mathbb C^r\to\mathbb C^n$ be analytic with $\kappa^2 I\le A A^*\le I$. Suppose there is an analytic contraction $D$ with

$$
{\operatorname{ran}} D(z)=\ker A(z),\qquad D(z)D(z)^*\ge
                      \kappa^2 P_{\ker A(z)}\quad(z\in{\mathbb D}).
$$

 The projection here is orthogonal. We construct $\Theta:\mathbb C^{r-n}\to\mathbb C^r$, analytic, with

<a id="equation-a-weak-schatten-endpoint-reducing-the-size-of-the-next"></a>

$$
{\operatorname{ran}}\Theta=\ker A,\quad \Theta^*\Theta\ge\kappa^2 I,
      \qquad \Theta^*\Theta=I\ \text{a.e. on }{\mathbb T}.
\tag{34.4.18}
$$

 For $r=n$ use the empty matrix.

Indeed $\mathcal M=\{f\in H^2(\mathbb C^r):Af=0\}$ is a closed shift-invariant subspace. Take an orthonormal basis for $\mathcal M\ominus z\mathcal M$. Its nonnegative shifts are orthonormal and span $\mathcal M$ by iteration since $\bigcap_j z^j H^2=0$. The boundary inner products of the basis vectors are constant almost everywhere by taking all Fourier coefficients. Thus there are at most $r$ vectors. Put them into the columns of $\Theta$. Its boundary is isometric and $\mathcal M=\Theta H^2$.

The columns of $D$ give $D=\Theta L$ with analytic $H^2$ coefficients. Since $\Theta$ is boundary isometric, $L$ is contractive on the circle and hence on the disk. The range identity for $D$ forces at least $r-n$ columns in $\Theta$, and boundary full rank of $A$ forces at most that many. Finally $\Theta\Theta^*\ge DD^*$, proving [(34.4.18)](#equation-a-weak-schatten-endpoint-reducing-the-size-of-the-next).

<a id="subsection-a-weak-schatten-endpoint-normalizing-the-row-on-the-boundary"></a>

### (xvi) Normalizing the row on the boundary

Apply [§34.4(v)](#subsection-a-weak-schatten-endpoint-a-matrix-with-prescribed-boundary-norm) to the transpose of the boundary weight $A A^*$ and transpose the factor to obtain

$$
O O^*=A A^*\quad\text{a.e. on }{\mathbb T},\qquad
       O,O^{-1}\ \text{bounded analytic},\quad
       {\left\|O\right\|}\le1,\quad {\left\|O^{-1}\right\|}\le1/\kappa .
$$

 Here $O$ is $n$-square. Set $B=O^{-1}A$. We have

$$
BB^*=I\quad\text{a.e. on }{\mathbb T},\qquad
       \kappa^2 I\le BB^*\le I\quad\text{on }{\mathbb D} .
$$

 The lower bound uses $A A^*\ge\kappa^2 I$ and contractivity of $O$, and the upper one follows by the maximum principle. We may now use the short complex

$$
0\longrightarrow\mathbb C^{r-n}\xrightarrow{\ \Theta\ }\mathbb C^r
                   \xrightarrow{\ B\ }\mathbb C^n\longrightarrow0 .
$$

 The associated $a$ satisfies the hypotheses of [Theorem 34.4.1](#theorem-a-weak-schatten-estimate-for-a-graded-complex). In degree one use the orthogonal decomposition into $\ker B$ and its complement.

**Counting the directions.** The total dimension here is $2r$. Applying just [(34.4.1)](#equation-a-weak-schatten-endpoint) could lose a large factor when $r\gg n$. Instead we will use [(34.4.3)](#equation-a-weak-schatten-endpoint-measuring-the-derivative) and the fact that the maps are isometric or coisometric on the boundary. For this complex

<a id="equation-a-weak-schatten-endpoint-normalizing-the-row-on-the-boundary"></a>

$$
\begin{aligned}
  \int_{\mathbb D} G_b\,\left\|U\right\|_{\mathrm{HS}}^2{{\,d} A}
     & =\int_{\mathbb D} G_b\big(\left\|B'\right\|_{\mathrm{HS}}^2+\left\|\Theta'\right\|_{\mathrm{HS}}^2\big){{\,d} A}\\
     & ={\operatorname{Tr}}(I-B(b)B(b)^*)+
                     {\operatorname{Tr}}(I-\Theta(b)^*\Theta(b)).
 \end{aligned}
\tag{34.4.19}
$$

 This is Green's formula for squared column norms. Use smaller disks and monotone convergence on the left and bounded radial limits on the right.

<a id="subsection-a-weak-schatten-endpoint-the-two-defects-agree-in-determinant"></a>

### (xvii) The two defects agree in determinant

Pointwise we claim

<a id="equation-a-weak-schatten-endpoint-the-two-defects-agree-in-determinant"></a>

$$
\det(\Theta^*\Theta)=\det(BB^*).
\tag{34.4.20}
$$

 Locally choose an analytic right inverse $L$ of $B$ by an invertible minor. The determinant

$$
d=\det[\,\Theta\ \ L\,]
$$

 is independent of that choice, since a difference of right inverses has range in ${\operatorname{ran}}\Theta$ at every point. Thus $d$ is globally holomorphic and nowhere zero. For the pointwise computation choose $L=B^*(BB^*)^{-1}$ without imposing analyticity on that particular choice. Its range is perpendicular to ${\operatorname{ran}}\Theta$, so

$$
|d|^2=
                  \frac{\det(\Theta^*\Theta)}{\det(BB^*)}.
$$

 With an empty first block use numerator one. The lower singular value bounds on both maps imply that $\log|d|$ is bounded for the fixed dimensions. It is harmonic and has boundary values zero almost everywhere. The Poisson formula proves [(34.4.20)](#equation-a-weak-schatten-endpoint-the-two-defects-agree-in-determinant).

For $0<t\le1$, $1-t\le-\log t$. Applying this to both terms of [(34.4.19)](#equation-a-weak-schatten-endpoint-normalizing-the-row-on-the-boundary) gives

<a id="equation-a-weak-schatten-endpoint-the-two-defects-agree-in-determinant-2"></a>

$$
\int_{\mathbb D} G_b\,\left\|U\right\|_{\mathrm{HS}}^2{{\,d} A}
              \le -2\log\det(B(b)B(b)^*)\le 4n\log(1/\kappa).
\tag{34.4.21}
$$

 This estimate uses the lower bound on the kernel frame to rule out a singular factor in the determinant. There is no bound in [(34.4.21)](#equation-a-weak-schatten-endpoint-the-two-defects-agree-in-determinant-2) proportional to the number of columns that were added to the row.

**A special case.** If $r=n$, [(34.4.20)](#equation-a-weak-schatten-endpoint-the-two-defects-agree-in-determinant) makes $B$ unitary throughout the disk. Formula [(34.4.19)](#equation-a-weak-schatten-endpoint-normalizing-the-row-on-the-boundary) gives $B'=0$, as is also clear from the harmonicity of its squared column norms.

<a id="subsection-a-weak-schatten-endpoint-a-bound-in-terms-of-the-original-row"></a>

### (xviii) A bound in terms of the original row

Define

$$
\Gamma(A)=\sup_{b\in{\mathbb D}}
       \left[\int_{\mathbb T}\log\det(AA^*){\,d} m_b
                        -\log\det(A(b)A(b)^*)\right].
$$

 Since $\log|\det O|$ is bounded harmonic, the expression in brackets is precisely $-\log\det(B(b)B(b)^*)$. In particular

$$
0\le\Gamma(A)\le2n\log(1/\kappa),\qquad
                       \mathcal E_{2r}\le2\Gamma(A).
$$

 By [Theorem 34.4.1](#theorem-a-weak-schatten-estimate-for-a-graded-complex) with [(34.4.3)](#equation-a-weak-schatten-endpoint-measuring-the-derivative), the degree-zero input block $Z$ of its splitting satisfies

$$
BZ=I,\qquad
        s_j(Z(z))\le C_\kappa(1+\Gamma(A)/j)^\gamma
                                         \quad (1\le j\le n).
$$

 Return to the original row by $G=Z O^{-1}$. Then

<a id="equation-a-weak-schatten-endpoint-a-bound-in-terms-of-the"></a>

$$
\boxed{\quad AG=I,\qquad
       s_j(G(z))\le C_\kappa(1+\Gamma(A)/j)^\gamma .\quad}
\tag{34.4.22}
$$

 This proves [(34.4.2)](#equation-a-weak-schatten-endpoint-2), including when $n=1$ and $r$ is arbitrarily large. $\square$

**Comparison.** The examples in [Theorem 34.3.1](#theorem-the-critical-schatten-exponent), have $r=2n$ with both maps satisfying the hypotheses here. They give for any right inverse a lower bound of

$$
c_\kappa\left(n^{-1}\sum_{j=1}^n(n/j)^{p\gamma}
                                                    \right)^{1/p}
$$

 in the supremum of the normalized Schatten $p$ norm. In particular the critical moment and the largest singular value have the orders given by [(34.4.2)](#equation-a-weak-schatten-endpoint-2). That example does not require a scalar functional calculus on the bidisk.

<a id="subsection-a-weak-schatten-endpoint-only-some-directions-are-tested"></a>

### (xix) Only some directions are tested

For $0<r<1$ use $K_r(z)=K(rz)$ and $L_r=\partial K_r$ or ${\bar\partial} K_r$. Define

$$
\mathcal S_k=\sup\int_{\mathbb D}\ell\,
              \left\|L_r\,B(z)\,F(z)\right\|_{\mathrm{HS}}^2{{\,d} A} .
$$

 The supremum is over $r$, the two derivatives, bounded analytic or anti-analytic $F$ satisfying [(34.4.7)](#equation-a-weak-schatten-endpoint-integrating-the-error-2), and measurable contractions $B(z)$ that are scalar functions of the self-adjoint matrix $K_r(z)$ at each point. Thus $B$ acts by a scalar on each eigenspace. The scalars may vary measurably. By [(34.4.5)](#equation-a-weak-schatten-endpoint-a-real-resolvent-and-a-bounded-2)–[(34.4.7)](#equation-a-weak-schatten-endpoint-integrating-the-error-2) and dilation,

$$
\mathcal S_k\le 2{\mathrm{e}}\,{\mathcal E_k} .
$$

 The proof of [Theorem 34.4.1](#theorem-a-weak-schatten-estimate-for-a-graded-complex) gives

<a id="equation-a-weak-schatten-endpoint-only-some-directions-are-tested"></a>

$$
s_k(X(z))\le C_\kappa(1+\mathcal S_k/k)^\gamma .
\tag{34.4.23}
$$

 In fact the only error in [§34.4(iv)](#subsection-a-weak-schatten-endpoint-a-weighted-bound-for-the-two-inverse-powers) is a scalar function of $K_r$. Use the definition of $\mathcal S_k$ there and take $q=(1+\mathcal S_k/k)^{-1/2}$. The monotonicities used in [§34.4(i)](#subsection-a-weak-schatten-endpoint-measuring-the-derivative) and [§34.4(xi)](#subsection-a-weak-schatten-endpoint-selecting-the-ranks) hold since $\mathcal S_k$ increases and $\mathcal S_k/k$ decreases by scaling $F$ in [(34.4.7)](#equation-a-weak-schatten-endpoint-integrating-the-error-2). Use the common bounds for all $r$ before passing to the limit.

For example, if $K$ has a fixed orthogonal decomposition into blocks of size at most $d$, then $\mathcal S_k\le Cdk$. Indeed $B$ respects the same blocks. On each block use [(34.4.5)](#equation-a-weak-schatten-endpoint-a-real-resolvent-and-a-bounded-2)–[(34.4.6)](#equation-a-weak-schatten-endpoint-integrating-the-error) at rank one for each column projected onto that block. Its derivative energy is at most $d/2$ by [§34.4(i)](#subsection-a-weak-schatten-endpoint-measuring-the-derivative). The boundary squared norms sum to at most $k$. The estimate also holds for repeated eigenvalues across blocks. Thus [(34.4.23)](#equation-a-weak-schatten-endpoint-only-some-directions-are-tested) can discard large multiplicities.

<a id="subsection-a-weak-schatten-endpoint-a-row-in-two-commuting-pencils"></a>

### (xx) A row in two commuting pencils

Let $f=(f_1,\ldots,f_m)$ be polynomial on the bidisk with $0<\delta\le|f|\le1$. For an $n$-square unitary $W$ and orthogonal projection $P$ set

$$
S(t)=W(I-P+tP),\qquad T(t)=(P+t(I-P))W^* .
$$

 They are commuting contractions with $ST=tI$. Put $A_i=f_i(S,T)$, $A=(A_1,\ldots,A_m)$. For some $\kappa=\kappa(\delta)>0$ independent of $n,m$ there is a single analytic $G$ on ${\mathbb D}$ with

<a id="equation-a-weak-schatten-endpoint-a-row-in-two-commuting-pencils"></a>

$$
A G=I,\qquad s_j(G(t))\le C_\delta(n/j)^\gamma
                         \quad (1\le j\le n,\ t\in{\mathbb D}).
\tag{34.4.24}
$$

 The refinement [(34.4.22)](#equation-a-weak-schatten-endpoint-a-bound-in-terms-of-the) is available as well.

Here are the details of applying the preceding results. Take the exterior algebra on $\mathbb C^m$ tensored with $\mathbb C^n$, let $\iota_i$ denote contraction by coordinate $i$, and put $a=\sum\iota_i\otimes A_i$. We have $a^2=0$ by commutation. The pencils are commuting unitaries on the circle, so diagonalization and the maximum principle give ${\left\|a\right\|}\le1$.

At each fixed $t$ there are matrices $C_i$ commuting with the $A_j$ such that

$$
\sum A_i C_i=I,\qquad
                  \left\|\sum\iota_i^*\otimes C_i\right\|
                           \le 1/\kappa.
$$

 This is the product fiber estimate of [§7.2(xv)](right-sides-and-the-small-exponent-limit.md#subsection-right-sides-for-a-fixed-generator-extending-an-annulus-with-an-absolute-bound)–[§7.2(xvii)](right-sides-and-the-small-exponent-limit.md#subsection-right-sides-for-a-fixed-generator-passing-the-gap-to-all-degrees) and [§7.2(xxv)](right-sides-and-the-small-exponent-limit.md#subsection-right-sides-for-a-fixed-generator-a-disk-estimate-independent-of-the-row-length). We recall the ingredients in [§34.4(xxi)](#subsection-a-weak-schatten-endpoint-the-norm-still-required).

<a id="subsection-a-weak-schatten-endpoint-the-norm-still-required"></a>

### (xxi) The norm still required

On $zw=\rho^2t$, $0<\rho<1$, solve the scalar row on the annulus by lifting to a strip, using disk corona division and averaging deck translates. At zero solve on both axes and match the value at the crossing. Extend the resulting column with a common bidisk bound by the two-trace annulus extension of [§7.2](right-sides-and-the-small-exponent-limit.md#section-right-sides-for-a-fixed-generator) or [§10.6](cofactors-and-the-analytic-correction.md#section-holomorphic-localization-and-gluing-on-annuli). The constants for these steps are independent of $m$. Substitution of $\rho S,\rho T$ gives the desired commuting coefficients for the dilated data since the error vanishes on the fiber and is divisible there by $zw-\rho^2t$. The exterior multiplication bound follows from the same boundary diagonalization. Take a cluster point for each fixed $t$ as $\rho\uparrow1$.

Writing $c=\sum\iota_i^*\otimes C_i$ we get $ac+ca=I$. Thus $\ker a={\operatorname{ran}} a$ and $a$ has a right inverse of norm at most $1/\kappa$ on its range. Its bottom two maps meet the hypotheses of [Theorem 34.4.2](#theorem-a-surjective-row-with-a-controlled-kernel-map). This proves [(34.4.24)](#equation-a-weak-schatten-endpoint-a-row-in-two-commuting-pencils). $\square$

<a id="open-problem-uniform-inversion-for-the-analytic-pencils"></a>

#### Open problem 34.4.4. Uniform inversion for the analytic pencils

 A uniform bound on $s_1(G)$ for all these pencils would give the bidisk corona theorem by the dilation and finite interpolation of [§7.2(xiii)](right-sides-and-the-small-exponent-limit.md#subsection-right-sides-for-a-fixed-generator-two-pencils-with-product-equal-to-the-variable) and [§7.2(xix)](right-sides-and-the-small-exponent-limit.md#subsection-right-sides-for-a-fixed-generator-separate-suprema-for-the-coefficients). The quantity $\Gamma(A)$ in [(34.4.22)](#equation-a-weak-schatten-endpoint-a-bound-in-terms-of-the) can grow linearly in $n$ by repeating the nonconstant normalized row $2^{-1/2}(1,t)$. [§34.4(xxii)](#subsection-a-weak-schatten-endpoint-why-the-spectral-energy-is-too-strong) checks the stronger spectral test against a different example.

The examples in [§34.3](#section-the-critical-schatten-exponent) settle sharpness for the larger class of complexes. They do not decide the operator norm question for the scalar rows above. In particular the limit of the estimates for the fixed singular generator in [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices) remains unresolved.

<a id="subsection-a-weak-schatten-endpoint-why-the-spectral-energy-is-too-strong"></a>

### (xxii) Why the spectral energy is too strong

In fact the quantity $\mathcal S_1$ in [(34.4.23)](#equation-a-weak-schatten-endpoint-only-some-directions-are-tested) need not be uniformly bounded even for scalar bidisk data with a constant inverse. To see the implication, for a row $A$ as in [§34.4(xx)](#subsection-a-weak-schatten-endpoint-a-row-in-two-commuting-pencils) let

$$
p=A^*(A A^*)^{-1}.
$$

 This is the restriction of $Q$ to degree zero. For an analytic polynomial vector $u$ there of boundary norm one in $L^2$, use $B=\kappa Q_r$ in [§34.4(xix)](#subsection-a-weak-schatten-endpoint-only-some-directions-are-tested), where $Q_r(z)=Q(rz)$, and take $F=u$ as a one-column test. Since ${\bar\partial} Q=-Q V Q$, letting $r\uparrow1$ gives

$$
\int_{\mathbb D} (1-|z|^2)\left\|({\bar\partial} p)u\right\|^2{{\,d} A}
              \le \kappa^{-4}\mathcal S_1 .
$$

 Here $1-|z|^2\le\ell$, and the passage to the limit uses Fatou's lemma. The chosen contraction is already a smooth scalar function of $K_r$ on its spectrum.

[§29.8(i)](commuting-matrices.md#subsection-the-obstruction-to-a-pointwise-matrix-last-rows-of-leading-sections)–[§29.8(v)](commuting-matrices.md#subsection-the-obstruction-to-a-pointwise-matrix-embedding-the-calculation), constructs precisely the pencils of [§34.4(xx)](#subsection-a-weak-schatten-endpoint-a-row-in-two-commuting-pencils) and unit polynomial tests for which the left side grows without bound, with

$$
f(z,w)=2^{-1/2}(1,z^M)
$$

 and $M$ varying. Its row has inverse $(\sqrt{2},0)^{\mathsf T}$. Thus one may take $\kappa=1/\sqrt{2}$ in the associated two-entry complex by the constant exterior homotopy. This proves the stated failure of a uniform spectral energy bound.

The example distinguishes an absolute square integral from the signed moment in [§34.4(vii)](#subsection-a-weak-schatten-endpoint-testing-the-derivative-of-the-inverse). The latter still allows cancellation. The gap in turning [(34.4.24)](#equation-a-weak-schatten-endpoint-a-row-in-two-commuting-pencils) into a dimension-independent bound for the largest singular value cannot be filled by bounding $\mathcal S_1$ alone.

<a id="section-derivative-and-distance-tests-on-matrices"></a>

## 34.5. Derivative and distance tests on matrices

Row and column estimates can each remain small on a triangular matrix of large operator norm. The derivative and distance tests study which such losses can occur for analytic matrices and how much additional control is provided by a prescribed product.

<a id="subsection-derivative-and-distance-tests-on-matrices-two-lower-bounds-can-still-lose-a-logarithm"></a>

### (i) Two lower bounds can still lose a logarithm

In the general operator corona problem the pointwise condition alone is insufficient. See S. Treil on lower bounds [[44]](../references.md#ref-treil-matrix) for background. Here is a direct example testing both bounds in [(29.10.11)](commuting-matrices.md#equation-operator-products-and-pencils-right-inverses-that-commute-with-the-2) and exactness at once.

For every $n\ge2$ there are polynomial matrices

$$
\mathbb C^n \ \xrightarrow{\ {\cal A}(t)\ }\ \mathbb C^{2n}\
                    \xrightarrow{\ {\cal B}(t)\ }\ \mathbb C^n
$$

 of norm at most one on ${\mathbb D}$, with $\operatorname{ran}{\cal A}(t)=\ker{\cal B}(t)$, satisfying [(29.10.11)](commuting-matrices.md#equation-operator-products-and-pencils-right-inverses-that-commute-with-the-2) with one absolute positive constant for all $n,t$. On ${\mathbb T}$ the first matrix is isometric and the second coisometric. Nevertheless [(29.10.8)](commuting-matrices.md#equation-operator-products-and-pencils-one-disk-parameter-and-two-linear-2) for the row ${\cal B}$ requires $C\ge c\log n$.

<a id="example-a-triangular-matrix-with-lacunary-diagonal-conjugation"></a>

#### Example 34.5.1. A triangular matrix with lacunary diagonal conjugation

 For $1\le i,j\le n$ take

$$
M_{ij}=\begin{cases} (j-i)^{-1}&i<j,\\0&i\ge j,\end{cases}
 \qquad D(t)=\operatorname{diag}(t^{2^j})_{j=1}^n,
                 \qquad H(t)=D(t) M D(t).
$$

 Each row and column of $M$ has bounded Euclidean norm, but ${\left\|M\right\|}\ge c\log n$ by testing on the normalized constant vector and using the first half of the rows.

Use triangular factorizations $I+M^*M=R^*R,\ I+MM^*=LL^*$ with $R$ upper and $L$ lower triangular, both invertible. Set

$$
W=D^{-1} R D,\qquad V=D L D^{-1}.
$$

 Both are polynomials with polynomial inverses, including at zero, by the increasing exponents. On the circle

$$
W^*W=I+H^*H,\qquad VV^*=I+HH^* .
$$

 Define

<a id="equation-derivative-and-distance-tests-on-matrices-two-lower-bounds-can-still-lose"></a>

$$
{\cal A}=\binom{I}{H} W^{-1},\qquad
            {\cal B}=V^{-1}\begin{pmatrix}-H&I\end{pmatrix}.
\tag{34.5.1}
$$

 Their ranges and kernels give exactness directly. The two circle identities and the maximum principle give the upper bounds.

<a id="subsection-derivative-and-distance-tests-on-matrices-controlling-the-oscillation-on-a-fixed-vector"></a>

### (ii) Controlling the oscillation on a fixed vector

With $d\omega_t$ harmonic measure at $t$, we claim

<a id="equation-derivative-and-distance-tests-on-matrices-controlling-the-oscillation-on-a-fixed"></a>

$$
\int_{\mathbb T} |(H(\xi)-H(t))x|^2\,d\omega_t(\xi)\le C |x|^2,
\tag{34.5.2}
$$

 including for $H^{\mathsf T}$ in place of $H$. Here $C$ is absolute.

Set $r=|t|$ and split the indices at $k$, the last index with $2^k(1-r)\le1$, taking $k=0$ if none. Call the two blocks low and high. The off-diagonal blocks of $M$ have bounded operator norm. Indeed the nonzero one has entries $1/(a+b+1)$ after writing $i=k-a,\ j=k+1+b$, and the Schur estimate of [§29.10(iii)](commuting-matrices.md#subsection-operator-products-and-pencils-absolutely-summable-coefficients-in-each-slice) applies. Their contributions to [(34.5.2)](#equation-derivative-and-distance-tests-on-matrices-controlling-the-oscillation-on-a-fixed) are bounded since all diagonal factors are contractions.

For the low-low block, replace the two diagonal factors one at a time. The squared Hilbert–Schmidt norm of each difference is at most an absolute constant times $\sum_{j\le k}|\xi^{2^j}-t^{2^j}|^2$, by the row and column bounds of $M$. The integral of this sum is

$$
\sum_{j\le k}(1-r^{2^{j+1}})
                    \le 2(1-r)\sum_{j\le k} 2^j \le 4 .
$$

 For the high-high block the variance is at most the second moment. The first $D(\xi)$ drops out of the norm. If $M_1$ denotes that block, all entries of $M_1^*M_1$ are bounded in modulus. Averaging $D(\xi)^*M_1^*M_1D(\xi)$ on those indices gives entries bounded by

$$
C r^{|2^i-2^j|}.
$$

 This matrix of bounds has bounded row and column sums. For $i>j>k$ use $2^i-2^j\ge2^{i-1}$ and $r^{2^{i-1}}\le\exp(-2^{i-k-2})$; use symmetry for the other half. This proves [(34.5.2)](#equation-derivative-and-distance-tests-on-matrices-controlling-the-oscillation-on-a-fixed) by the Schur test. The argument also applies after transposition. $\square$

<a id="subsection-derivative-and-distance-tests-on-matrices-a-single-polynomial-right-side-detects-the-loss"></a>

### (iii) A single polynomial right side detects the loss

Use harmonic majorization and the circle identities to get

$$
|W(t)x|^2\le \int_{\mathbb T} |W(\xi)x|^2\,d\omega_t
        \le (1+C)|x|^2+|H(t)x|^2 .
$$

 The final inequality follows by expanding the variance in [(34.5.2)](#equation-derivative-and-distance-tests-on-matrices-controlling-the-oscillation-on-a-fixed). The transpose version, or conjugation of the vectors, gives

$$
|V(t)^*x|^2\le(1+C)|x|^2+|H(t)^*x|^2 .
$$

 These are exactly the two lower bounds in [(29.10.11)](commuting-matrices.md#equation-operator-products-and-pencils-right-inverses-that-commute-with-the-2) for [(34.5.1)](#equation-derivative-and-distance-tests-on-matrices-two-lower-bounds-can-still-lose), with constant $1/(1+C)$.

**The lower bound on the solution norm.** Choose a unit vector $v$ with $|Lv|={\left\|L\right\|}$ and use the polynomial $h(t)=D(t)v$ of unit $H^2$ norm. Any solution of ${\cal B}(t)(x(t),y(t))^{\mathsf T}=h(t)$, with analytic $H^2$ columns $x,y$, satisfies

$$
y(t)-H(t)x(t)=D(t)Lv .
$$

 On the circle multiply by $D^*$ and average. The middle term becomes $M D x$, whose mean is zero since every exponent of $D$ is positive. Therefore

$$
\left\|y\right\|_{H^2}\ \ge\
           \left|\int_{{\mathbb T}} D^*y\,dm\right|=|Lv|
            =\sqrt{1+\left\|M\right\|^2}\ge c\log n .
$$

 This proves the assertion. $\square$

**Scope.** These matrices lack an essential property of [(29.10.7)](commuting-matrices.md#equation-operator-products-and-pencils-one-disk-parameter-and-two-linear). For instance the second block of ${\cal B}$ at 1 is $L^{-1}$. For $n\ge3$ it is triangular and nondiagonal since $MM^*$ has a nonzero off-diagonal entry. It is therefore not normal, whereas every ${\cal F}_j$ in [(29.10.7)](commuting-matrices.md#equation-operator-products-and-pencils-one-disk-parameter-and-two-linear) is normal on the circle. The construction gives no counterexample for the bidisk. It shows why replacing the commuting scalar functional calculus by exactness and two well-conditioned pointwise inverses does not prove [(29.10.8)](commuting-matrices.md#equation-operator-products-and-pencils-one-disk-parameter-and-two-linear-2).

<a id="subsection-derivative-and-distance-tests-on-matrices-different-directions-for-different-generators"></a>

### (iv) Different directions for different generators

For a normalized row $F$, with $\max_j|f_j|\ge\delta$ throughout the bidisk, leave one generator arbitrary. For every other generator $b$ assume that at least one of the following holds for some real $\theta\ge0$:

<a id="equation-derivative-and-distance-tests-on-matrices-different-directions-for-different-generators"></a>

$$
\begin{aligned}
     {\left\|z b_z-\theta w b_w\right\|_{\infty}}&\le L,\\
     {\left\|w b_w-\theta z b_z\right\|_{\infty}}&\le L .
 \end{aligned}
\tag{34.5.3}
$$

 Subscripts are holomorphic derivatives. The choice of line and the number $\theta$ are independent for each entry. Then

<a id="equation-derivative-and-distance-tests-on-matrices-different-directions-for-different-generators-2"></a>

$$
FG=1,\qquad {\left\|G\right\|_{\infty}}\le
                    C(m,\delta)(1+\log(1+L)).
\tag{34.5.4}
$$

 The same conclusion holds if a fixed number of extra generators are of the form in [§29.10(i)](commuting-matrices.md#subsection-operator-products-and-pencils-successive-operator-factors), including $S$ of [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices). In that case the constant can depend on the parameters in that section.

**Examples.** If every restricted entry is polynomial of degree at most $n$ in either of its coordinates, independently chosen, take $L=n$ by the circle Bernstein inequality. No smoothness is needed in the other coordinate.

More generally the same choice $L=n$ works for a Taylor support in

$$
|i-\theta j|\le n
$$

 or in the analogous strip after exchanging $i,j$. Indeed for rational $\theta=p/q$ with integers $p\ge0,q>0$, apply the trigonometric Bernstein inequality to $b(\mathrm e^{iqs}z,\mathrm e^{-ips}w)$, which has frequencies of modulus at most $qn$, and divide the derivative by $q$. For real slopes first take finite Taylor polynomials of a radial dilate, then approximate the slope by rational numbers, allowing an arbitrarily small increase in $n$ for the finite support. Pass to the limits using local convergence of derivatives and uniform convergence of Taylor series for each dilate.

Unlike [(29.10.5)](commuting-matrices.md#equation-operator-products-and-pencils-strips-of-taylor-coefficients), these strips need no lower cutoff away from their central line. They can contain infinitely many monomials.

<a id="subsection-derivative-and-distance-tests-on-matrices-a-local-condition-on-the-distinguished-boundary"></a>

### (v) A local condition on the distinguished boundary

By first using radial dilates one may assume the row extends across the closed bidisk. Dilation preserves [(34.5.3)](#equation-derivative-and-distance-tests-on-matrices-different-directions-for-different-generators). One may then use rational $\theta$'s with upper bound $L+1$, by continuity in $\theta$ on the closed bidisk. Subsequent constants will not depend on denominators.

Write $C_0\ge1$ for a uniform bound in

$$
E_n=1-z^{8n}U_n,\qquad H_n=1-w^{8n}V_n,\qquad
                   {\left\|U_n\right\|_{\infty}},{\left\|V_n\right\|_{\infty}}\le C_0
$$

 from [(10.1.2)](cofactors-and-the-analytic-correction.md#equation-contour-formulas-and-determinant-splitting-a-second-use-of-the-contour-2). For dyadic $n$, [§10.1(vi)](cofactors-and-the-analytic-correction.md#subsection-contour-formulas-and-determinant-splitting-an-exact-solution-with-one-logarithm) gives lifts of $E_n,H_n$ through $F$ of norm at most $C(1+\log n)$. Hence the same holds for $1-(zw)^{8n}U_n V_n=E_n+H_n-E_n H_n$. It suffices to find a bounded column $T$ with

<a id="equation-derivative-and-distance-tests-on-matrices-a-local-condition-on-the-distinguished"></a>

$$
{\left\|FT-(zw)^{8n}\right\|_{\infty}}\le\beta,\qquad
                       \beta=1/(4 C_0^2).
\tag{34.5.5}
$$

 Indeed add $T U_n V_n$ to the preceding lift and divide the column by its pairing with $F$, within $1/4$ of one.

**Passing to a cover.** Choose positive integers $A,B$ such that $A\theta$ is integral for every first-line choice in [(34.5.3)](#equation-derivative-and-distance-tests-on-matrices-different-directions-for-different-generators) and $B\theta$ is integral for every second-line choice. Set $z=u^A,\ w=v^B$, and write $\widetilde F=F(u^A,v^B)$. On this cover the target in [(34.5.5)](#equation-derivative-and-distance-tests-on-matrices-a-local-condition-on-the-distinguished) is $u^{8nA}v^{8nB}$. After obtaining [(34.5.5)](#equation-derivative-and-distance-tests-on-matrices-a-local-condition-on-the-distinguished) there, average over the two finite groups of roots of unity and descend. Only the powers of $u^A,v^B$ survive.

For each pair of centers $\xi,\eta\in{\mathbb T}$, we will construct a uniformly bounded analytic column on the cover with error at most $\beta/2$ for the target 1 where

<a id="equation-derivative-and-distance-tests-on-matrices-a-local-condition-on-the-distinguished-2"></a>

$$
|u-\xi|\le \frac{c}{A(1+L)},\qquad
       |v-\eta|\le \frac{c}{B(1+L)} .
\tag{34.5.6}
$$

 Here $c>0$ will depend only on the fixed parameters.

<a id="subsection-derivative-and-distance-tests-on-matrices-freezing-without-losing-the-other-variable"></a>

### (vi) Freezing without losing the other variable

For a generator with the first choice in [(34.5.3)](#equation-derivative-and-distance-tests-on-matrices-different-directions-for-different-generators), replace $b(u^A,v^B)$ by

$$
b\big(\xi^A,\xi^{-A\theta}u^{A\theta}v^B\big).
$$

 This is a disk Schur function of a monomial. To compare, keep $y=u^{A\theta}v^B$ fixed and move $s$ from $u$ to $\xi$, first on the radius and then along the shorter circular arc. Along this path the two arguments of $b(s^A,s^{-A\theta}y)$ have modulus at most one. Its derivative is $(A/s)(z b_z-\theta w b_w)$ at those arguments. For $|u-\xi|\le1/4$ the path has length at most $C|u-\xi|$ and $|s|\ge3/4$. The replacement error is at most $C A(1+L)|u-\xi|$. The other choice uses $\eta$ in the same way.

Leave the arbitrary generator and any extra entries of [§29.10(i)](commuting-matrices.md#subsection-operator-products-and-pencils-successive-operator-factors) unchanged. Denote the resulting row by $Q$. For

$$
|u-\xi|<d_u=\frac{a}{A(1+L)},\qquad
           |v-\eta|<d_v=\frac{a}{B(1+L)}
$$

 with $a>0$ sufficiently small in terms of $\delta$, the row $Q$ has lower bound $\delta/2$. On the full bidisk augment it by the two Schur entries

$$
\frac{1-\bar\xi u}{1-\bar\xi u+d_u},
                 \qquad
          \frac{1-\bar\eta v}{1-\bar\eta v+d_v}.
$$

 Off the indicated set one of these has modulus at least $1/2$. Apply [§29.10(i)](commuting-matrices.md#subsection-operator-products-and-pencils-successive-operator-factors) to this row. All constants are independent of $d_u,d_v,A,B,\theta$ and the centers. Remove the two new components of the resulting column to obtain $T_{\xi,\eta}$.

On [(34.5.6)](#equation-derivative-and-distance-tests-on-matrices-a-local-condition-on-the-distinguished-2) each removed entry of the row has modulus at most $c/a$ and the errors in the replacements are at most $C c$. Thus for $0<c<a$ sufficiently small we have

$$
\big|\widetilde F T_{\xi,\eta}-1\big|\le\beta/2
             \quad\text{on (34.5.6)},\qquad
             {\left\|T_{\xi,\eta}\right\|_{\infty}}\le C_1 .
$$

<a id="subsection-derivative-and-distance-tests-on-matrices-the-cost-of-the-cover-cancels"></a>

### (vii) The cost of the cover cancels

Here is an elementary way to combine the columns without choosing them measurably. For a positive integer $J$ take all the $2J$-th roots $\xi$ of unity and write

$$
K_J(s)=\frac1J|1+s+\cdots+s^{J-1}|^2,\quad |s|=1,
       \qquad \lambda_\xi(u)=K_J(u/\xi)/(2J),\quad |u|=1 .
$$

 These weights sum to one by the Fourier support of $K_J$. Moreover

$$
\sum_{|u-\xi|>d}\lambda_\xi(u)\le C/(Jd)\qquad(0<d<1).
$$

 For $Jd\ge1$ sum $C/(J^2|u-\xi|^2)$ over the equally spaced nodes, and otherwise use the sum of all weights. The functions $u^J\lambda_\xi(u)$ extend as analytic polynomials.

Use $J=8nA$ and weights $\lambda_\xi$ in the first coordinate, and $J'=8nB$ and corresponding weights $\lambda'_\eta$ in the second. On the torus set

$$
\widetilde T(u,v)=u^J v^{J'}
       \sum_{\xi,\eta}\lambda_\xi(u)\lambda'_\eta(v)T_{\xi,\eta}(u,v).
$$

 It extends as a bounded analytic column of norm at most $C_1$, by the polynomial observation and the boundary inequality. On the torus the total weight outside [(34.5.6)](#equation-derivative-and-distance-tests-on-matrices-a-local-condition-on-the-distinguished-2) is at most $C(1+L)/(nc)$. The global error for each local column is at most $1+mC_1$, with $m$ here counting all entries. Radial limits give the local bound almost everywhere in the open arcs of [(34.5.6)](#equation-derivative-and-distance-tests-on-matrices-a-local-condition-on-the-distinguished-2). Consequently

$$
{\left\|\widetilde F\widetilde T-u^Jv^{J'}\right\|_{\infty}}
          \le\beta/2+C(1+m C_1)(1+L)/(nc).
$$

 Take the first dyadic $n$ above a sufficiently large constant times $1+L$. Descent gives [(34.5.5)](#equation-derivative-and-distance-tests-on-matrices-a-local-condition-on-the-distinguished) and proves [(34.5.4)](#equation-derivative-and-distance-tests-on-matrices-different-directions-for-different-generators-2). Normal limits remove the initial dilation. $\square$

The powers in [(34.5.5)](#equation-derivative-and-distance-tests-on-matrices-a-local-condition-on-the-distinguished) are measured in the original coordinates. The number of centers may depend on the common denominators. Neither the norm of their weighted sum nor the number of dyadic steps does.

<a id="subsection-derivative-and-distance-tests-on-matrices-how-close-can-both-products-be-to-the-algebra"></a>

### (viii) How close can both products be to the algebra?

Return to $\Lambda_N,A_N$ and $d=N^2-N-1$ in [§28.9(i)](finite-tests-and-polynomial-relations.md#subsection-finite-disk-tests-and-prescribed-taylor-two-families-of-averages-suffice)–[§28.9(xii)](finite-tests-and-polynomial-relations.md#subsection-finite-disk-tests-and-prescribed-taylor-a-logarithmic-bound-for-all-finite-rows). Write

$$
\Delta(h)=\operatorname{dist}_{H^\infty({\mathbb D})}(h,A_N),
       \qquad \alpha_F(h)=\max_i\Delta(f_i h).
$$

 Here $F$ is a normalized row in $A_N$ satisfying [(28.9.3)](finite-tests-and-polynomial-relations.md#equation-finite-disk-tests-and-prescribed-taylor-zeros-two-families-of-averages-suffice-3). Consider finite Blaschke products $B$ of degree at most $d$ for which there is a polynomial $q$ with

<a id="equation-derivative-and-distance-tests-on-matrices-how-close-can-both-products-be"></a>

$$
\deg q\le d,\quad \left\|q\right\|_2=1,\qquad
        a(t)=t^d\overline{B(t)}|q(t)|^2\in H^1_{\Lambda_N}
                              \quad (t\in{\mathbb T}).
\tag{34.5.7}
$$

 These conditions imply $\Delta(B)=1$ by [(28.9.9)](finite-tests-and-polynomial-relations.md#equation-finite-disk-tests-and-prescribed-taylor-zeros-one-finite-functional-for-two-entries-2), since $\widehat{aB}(d)=1$ and $\left\|a\right\|_1=1$.

**Test for two entries.** Uniform bounded solvability for the two-entry rows of [§28.9(i)](finite-tests-and-polynomial-relations.md#subsection-finite-disk-tests-and-prescribed-taylor-two-families-of-averages-suffice) is equivalent to

<a id="equation-derivative-and-distance-tests-on-matrices-how-close-can-both-products-be-2"></a>

$$
\alpha_F(B)\ge c(\delta)>0
                \quad\text{for every \(B\) in (34.5.7)}.
\tag{34.5.8}
$$

 Only the two-entry version is asserted here. For an arbitrary number of entries [(34.5.8)](#equation-derivative-and-distance-tests-on-matrices-how-close-can-both-products-be-2) is necessary, with a constant also depending on their number. Indeed $FG=1$ in $A_N$ implies $\Delta(h)\le m{\left\|G\right\|_{\infty}}\,\alpha_F(h)$ by multiplication.

**What can be proved about [(34.5.8)](#equation-derivative-and-distance-tests-on-matrices-how-close-can-both-products-be-2).** [§34.5(xi)](#subsection-derivative-and-distance-tests-on-matrices-only-a-narrow-set-of-residues-remains) gives the lower bound

<a id="equation-derivative-and-distance-tests-on-matrices-how-close-can-both-products-be-3"></a>

$$
\alpha_F(B)\ge
        \frac{c(m,\delta)}{1+\log(1+\deg B)} .
\tag{34.5.9}
$$

 The logarithm can still diverge. The proof also localizes a possible obstruction in a small number of residue classes relative to $N$. [§34.5(ix)](#subsection-derivative-and-distance-tests-on-matrices-attaining-the-distance) explains why the test has an exact finite Blaschke product, even if the original disk solution is arbitrary.

<a id="subsection-derivative-and-distance-tests-on-matrices-attaining-the-distance"></a>

### (ix) Attaining the distance

Suppose $u\in{H^\infty}({\mathbb D})$ has $D=\Delta(u)>0$. Choose the element $B$ of least norm among $(u+A_N)/D$, of norm 1. Existence follows by normal families and the finite Taylor constraints. By [(28.9.9)](finite-tests-and-polynomial-relations.md#equation-finite-disk-tests-and-prescribed-taylor-zeros-one-finite-functional-for-two-entries-2) there is an $a\in H^1_{\Lambda_N}$ of norm one with $\widehat{aB}(d)=1$. Indeed take a maximizing sequence with phases adjusted. On compact sets the functions are locally bounded by their $H^1$ bound. A locally uniform limit still has $H^1$ norm at most one by testing each radius. The coefficient functional passes to this limit and forces the norm to be one.

Equality in the boundary integral implies

$$
t^{-d}aB=|a|\quad\text{almost everywhere},\qquad
                                |B|=1\quad\text{almost everywhere}.
$$

 Use the boundary uniqueness theorem for the nonzero $H^1$ function $a$. Since $aB$ is analytic, the real function $|a|$ has no indices below $-d$, hence none above $d$. The Fejér–Riesz factorization gives $|a|=|q|^2$ with $q$ outer polynomial of degree at most $d$. Write $a=I q^2$ with $I$ inner by inner–outer factorization. The boundary equality gives

<a id="equation-derivative-and-distance-tests-on-matrices-attaining-the-distance"></a>

$$
I B q=q^\sharp,\qquad
      q^\sharp(t)=t^d\overline{q(1/\bar t)}.
\tag{34.5.10}
$$

 The quotient $q^\sharp/q$ is a finite Blaschke product of degree at most $d$, after cancellations on the circle. Thus both $I,B$ are finite Blaschke products. This proves [(34.5.7)](#equation-derivative-and-distance-tests-on-matrices-how-close-can-both-products-be), and also shows that $a$ is a polynomial because the denominator factors of $I$ divide $q$.

For two entries take $u$ from [(28.9.10)](finite-tests-and-polynomial-relations.md#equation-finite-disk-tests-and-prescribed-taylor-zeros-one-finite-functional-for-two-entries-3). Its products with the two generators have distance at most the disk corona constant from $A_N$, by that identity. If $D>0$, then $\alpha_F(B)\le C(\delta)/D$. Thus [(34.5.8)](#equation-derivative-and-distance-tests-on-matrices-how-close-can-both-products-be-2) bounds $D$, while $D=0$ already causes no loss. Substituting a best approximant in [(28.9.10)](finite-tests-and-polynomial-relations.md#equation-finite-disk-tests-and-prescribed-taylor-zeros-one-finite-functional-for-two-entries-3) gives the desired column by [§28.9(viii)](finite-tests-and-polynomial-relations.md#subsection-finite-disk-tests-and-prescribed-taylor-one-finite-functional-for-two-entries). This proves the test. $\square$

<a id="subsection-derivative-and-distance-tests-on-matrices-a-square-in-the-smaller-disk"></a>

### (x) A square in the smaller disk

The polynomial $a$ in [(34.5.7)](#equation-derivative-and-distance-tests-on-matrices-how-close-can-both-products-be) faces another restriction if the two distances in [(34.5.8)](#equation-derivative-and-distance-tests-on-matrices-how-close-can-both-products-be-2) are small. It holds for any number of entries. Suppose $0<r\le1$ and

$$
a(rt)=b(t)^2,\qquad b\in H^2_{\Lambda_N}.
$$

 Then

<a id="equation-derivative-and-distance-tests-on-matrices-a-square-in-the-smaller-disk"></a>

$$
r^d\le C(m,\delta)\alpha_F(B).
\tag{34.5.11}
$$

 Indeed $\left\|b\right\|_2^2=\left\|a(r\,\cdot)\right\|_1\le1$. The row $F(r\,\cdot)$ preserves [(28.9.3)](finite-tests-and-polynomial-relations.md#equation-finite-disk-tests-and-prescribed-taylor-zeros-two-families-of-averages-suffice-3) because dilation commutes with the averages. Use [(24.6.1)](ordered-paths-and-singular-tests.md#equation-band-localization-and-directional-sums-a-small-set-of-right-sides) at $p=2$ to solve

$$
F(r\,\cdot)y=b,\quad
      y\in(H^2_{\Lambda_N})^m,\qquad \left\|y\right\|_2\le C(m,\delta).
$$

 For arbitrary $v_i\in A_N$, the product $b y_i v_i(r\,\cdot)$ has zero coefficient at $d$, by addition of exponents in $\Lambda_N$. Hence

$$
r^d=\widehat{a(r\,\cdot)B(r\,\cdot)}(d)
      =\sum_i \left[b y_i\big((f_iB-v_i)(r\,\cdot)\big)\right]^\wedge(d).
$$

 Estimate by Cauchy–Schwarz and take the infima. This proves [(34.5.11)](#equation-derivative-and-distance-tests-on-matrices-a-square-in-the-smaller-disk). $\square$

**Consequences.** If $a(0)\ne0$ and all zeros in $|t|<r$ have even multiplicity, the square root exists and its Taylor series lies in $\Lambda_N$. This follows from the power series for the square root about the nonzero constant term. The radial means give the $H^2$ bound even when $r=1$. In particular [(34.5.8)](#equation-derivative-and-distance-tests-on-matrices-how-close-can-both-products-be-2) holds for tests with $a(0)\ne0$ and no odd-multiplicity zero in $|t|<\exp(-1/d)$.

More generally one can replace $a$ by $a-\lambda$ in the argument. If that function has a square root as above after dilation,

$$
r^d\le C(m,\delta)(1+|\lambda|)\alpha_F(B).
$$

 Indeed the new square has $H^1$ norm at most $1+|\lambda|$, and the term from $\lambda$ is bounded by [(24.6.1)](ordered-paths-and-singular-tests.md#equation-band-localization-and-directional-sums-a-small-set-of-right-sides) applied to 1 in the same coefficient calculation. Thus when $\alpha_F(B)$ tends to zero the polynomial $a$ must take every value in any fixed bounded disk on $|t|<\exp(-1/d)$, eventually. For $\lambda\ne a(0)$ it must even take the value with odd multiplicity somewhere there.

<a id="subsection-derivative-and-distance-tests-on-matrices-only-a-narrow-set-of-residues-remains"></a>

### (xi) Only a narrow set of residues remains

For a disk function $h(t)=\sum_{k\ge0}h_k t^k$, define

$$
R(h)=\sum_{K=1,2,4,\ldots} K \max_{K\le k<2K}|h_k|.
$$

 We prove, for any bounded analytic $h$ and $1/N\le\eta\le\epsilon_0$ with $\epsilon_0>0$ a sufficiently small absolute constant,

<a id="equation-derivative-and-distance-tests-on-matrices-only-a-narrow-set-of-residues"></a>

$$
\begin{aligned}
   \Delta(h)\le {}& C(m,\delta)(1+\log(1/\eta))\alpha_F(h)\\
      &+ C\sum_{\substack{N/2\le k\le d\\
                \operatorname{dist}(k,N\mathbb Z)\le 2\eta N\\
                \operatorname{dist}(k,(N+1)\mathbb Z)\le 2\eta N}}
                      |h_k| .
 \end{aligned}
\tag{34.5.12}
$$

 The sum on the second line is at most $C'\eta R(h)$. Indeed for each dyadic interval meeting $k\ge N/2$ we have $K\ge N/4$; even the first residue condition by itself allows at most $C\eta K$ integers there.

**Using [§24.6(i)](ordered-paths-and-singular-tests.md#subsection-band-localization-and-directional-sums-a-small-set-of-right-sides-carries-the-difficulty) with a variable cutoff.** Write $C_\eta$ for [(24.6.5)](ordered-paths-and-singular-tests.md#equation-band-localization-and-directional-sums-isolating-the-translated-square) with $\epsilon=\eta$. These multipliers have bounds *uniform* in $\eta$. For the periodic factors, the two-derivative estimate on their scalar Fourier coefficients is

$$
|\widehat \phi(j)|\le C\eta(1+\eta|j|)^{-2}
$$

 by integration and two integrations by parts. The absolute sum is uniform, including for the period $N+1$, where the width relative to the period is comparable to $\eta$. The last factor in [(24.6.5)](ordered-paths-and-singular-tests.md#equation-band-localization-and-directional-sums-isolating-the-translated-square) is unchanged.

Fix $a\in H^1_{\Lambda_N}$ of norm at most one. By [(24.6.2)](ordered-paths-and-singular-tests.md#equation-band-localization-and-directional-sums-a-small-set-of-right-sides-2) with the fixed cutoff $\epsilon_0$, $a-C_{\epsilon_0}a$ has a lift through $F$ in $H^1_{\Lambda_N}$ of bounded norm. Each halving of the width costs only a further fixed constant, as we now check.

<a id="subsection-derivative-and-distance-tests-on-matrices-a-bounded-cost-for-each-halving"></a>

### (xii) A bounded cost for each halving

If $\lambda/2\le\lambda'\le\lambda\le\epsilon_0$, the difference $(C_\lambda-C_{\lambda'})a$ has the form $t^d{\cal R}_N x$ by [(24.6.3)](ordered-paths-and-singular-tests.md#equation-band-localization-and-directional-sums-a-translated-square-of-frequencies)–[(24.6.5)](ordered-paths-and-singular-tests.md#equation-band-localization-and-directional-sums-isolating-the-translated-square), with $\left\|x\right\|_1\le C$. Its square of frequencies $|i|,|j|\le2\lambda N$ excludes the smaller open square $\max(|i|,|j|)<\lambda' N$. Also $i>0$ or $j>0$.

On this annular region split $x$ into pieces supported in $i>0$ and $j>0$, still with bounded $L^1$ norms. To see this explicitly, use a smooth partition according to $i>\lambda N/4$, $i<-\lambda N/4$, $j>\lambda N/4$ or $j<-\lambda N/4$. Use a fixed partition in the scaled variables $(i,j)/(\lambda N)$ on the compact region $1/2\le\max(|s|,|t|)\le2$. Its multipliers have uniformly bounded convolution norms by the difference estimate of [§10.3(xii)](cofactors-and-the-analytic-correction.md#subsection-approach-regions-and-boundary-correction-using-the-analyticity-of-the-target) in each variable, or by periodizing the rescaled inverse Fourier transform of a smooth compactly supported function. A negative first index forces a positive second and conversely.

By [(24.6.4)](ordered-paths-and-singular-tests.md#equation-band-localization-and-directional-sums-a-translated-square-of-frequencies-2) each of the resulting $t^d{\cal R}_N$ terms is divisible in $H^1_{\Lambda_N}$ by $Z^{\lfloor N/2\rfloor}$ or $W^{\lfloor N/2\rfloor}$, with $Z=t^N,\ W=t^{N+1}$. Use [(28.9.16)](finite-tests-and-polynomial-relations.md#equation-finite-disk-tests-and-prescribed-taylor-zeros-an-estimate-for-shifted-right-sides) on each such power. This proves the claimed cost. After at most $C(1+\log(1/\eta))$ steps,

$$
a-C_\eta a=F b,\qquad \left\|b\right\|_1\le C(m,\delta)(1+\log(1/\eta)).
$$

 All components of $b$ lie in $H^1_{\Lambda_N}$. Subtract approximants to $h f_i$ in $A_N$ when computing $\widehat{h F b}(d)$. This bounds its modulus by the first term of [(34.5.12)](#equation-derivative-and-distance-tests-on-matrices-only-a-narrow-set-of-residues).

**The low indices of $h$.** Choose $i$ with $|f_i(0)|\ge\delta$. For $J=\lfloor N/3\rfloor$, the cutoff $V_J$ from [§29.10(ix)](commuting-matrices.md#subsection-operator-products-and-pencils-strips-of-taylor-coefficients) satisfies $V_J(f_i h)=f_i(0)V_J h$, since $N$ is the first positive nongap. It takes $A_N$ to constants. Thus $V_J h$ differs from a constant by at most $3\alpha_F(h)/\delta$ in norm.

<a id="subsection-derivative-and-distance-tests-on-matrices-a-trace-estimate-for-the-remaining-coefficients"></a>

### (xiii) A trace estimate for the remaining coefficients

The constant makes no contribution against $C_\eta a$ at $d$. In the remaining product $(h-V_J h)C_\eta a$ at $d$ the contributing indices $k$ of $h$ have $k>J$ and satisfy both residue conditions of [(34.5.12)](#equation-derivative-and-distance-tests-on-matrices-only-a-narrow-set-of-residues) by [(24.6.5)](ordered-paths-and-singular-tests.md#equation-band-localization-and-directional-sums-isolating-the-translated-square). This forces $k\ge N/2$ for small $\epsilon_0$. Every coefficient of $C_\eta a$ is bounded by a constant. This proves [(34.5.12)](#equation-derivative-and-distance-tests-on-matrices-only-a-narrow-set-of-residues) after taking the supremum in [(28.9.9)](finite-tests-and-polynomial-relations.md#equation-finite-disk-tests-and-prescribed-taylor-zeros-one-finite-functional-for-two-entries-2). $\square$

**A dyadic maximum.** For any rational disk Schur function $h$ of degree at most $D$,

<a id="equation-derivative-and-distance-tests-on-matrices-a-trace-estimate-for-the-remaining"></a>

$$
R(h)\le C D .
\tag{34.5.13}
$$

 Use again the Hankel matrix $H_{ij}=h_{i+j+1}$ of trace norm at most $D$, as proved in [§29.10(iii)](commuting-matrices.md#subsection-operator-products-and-pencils-absolutely-summable-coefficients-in-each-slice). For each dyadic $K$ choose $k$ attaining the maximum in its band. For $K\ge16$ take the partial antidiagonal $i+j+1=k$ with $k/3\le i\le k/2$. There are at least $c K$ entries, with row and column indices in $[K/4,2K]$. The matrix supported there with constant value $\operatorname{sgn}(h_k)$ is a contraction, since each row and column has at most one entry.

Group the bands by the exponent of 2 modulo four. Within one group the intervals of indices are disjoint. Thus every finite sum of the selected matrices in that group is a contraction. Pair with $H$ by the trace as in [§29.10(iii)](commuting-matrices.md#subsection-operator-products-and-pencils-absolutely-summable-coefficients-in-each-slice) to bound the sum of the corresponding $K|h_k|$ by $C D$. Add the four estimates and the finitely many smaller bands, using $|h_k|\le1$ when $D\ge1$. A constant gives zero. This proves [(34.5.13)](#equation-derivative-and-distance-tests-on-matrices-a-trace-estimate-for-the-remaining). $\square$

**Conclusion.** Apply [(34.5.12)](#equation-derivative-and-distance-tests-on-matrices-only-a-narrow-set-of-residues) to [(34.5.7)](#equation-derivative-and-distance-tests-on-matrices-how-close-can-both-products-be) with $\eta=c/(1+\deg B)$, for a sufficiently small absolute $c$. By [(34.5.13)](#equation-derivative-and-distance-tests-on-matrices-a-trace-estimate-for-the-remaining) the second term is at most $1/2$, while $\Delta(B)=1$. This proves [(34.5.9)](#equation-derivative-and-distance-tests-on-matrices-how-close-can-both-products-be-3) if $\eta\ge1/N$. Otherwise apply [(28.9.14)](finite-tests-and-polynomial-relations.md#equation-finite-disk-tests-and-prescribed-taylor-zeros-a-logarithmic-bound-for-all-finite) and necessity in [§34.5(viii)](#subsection-derivative-and-distance-tests-on-matrices-how-close-can-both-products-be-to-the-algebra), since in that case $N<(1+\deg B)/c$. $\square$

<a id="section-trace-class-slices-and-scalar-tests"></a>

## 34.6. Trace class slices and scalar tests

Trace class information on slices leads to scalar sufficient tests. The matrix mean inequality has a restriction illustrated by [Example 18.6.5](selection-composition-and-retractions.md#example-a-critical-example-for-determinant-means). For a pair the symbol formulation also records what must be retained from the common analytic row.

<a id="proposition-a-mean-inequality-for-analytic-matrices-of-unrestricted-size"></a>

### Proposition 34.6.1. A mean inequality for analytic matrices of unrestricted size

This extends the argument in [Proposition 11.6.4](semigroup-curves-and-concentrated-measures.md#proposition-approximation-when-the-row-has-few-conditional-values) in a different direction. The determinant estimates below allow the matrix sizes to grow without bound. They still require control of the large minors on the boundary.

<a id="part-a-mean-inequality-for-analytic-matrices-analytic-data"></a>

#### (i) Analytic data

Consider a sequence with vector $v$ and square matrix $H$ of bounded analytic functions in the disk. The size $n$ can vary. Assume $v(0)=0,\ H(0)=0$, and a fixed bound $M\ge1$ for **each entry**. Write $D_k(t)$ for the largest absolute $k$-minor of $H(t)$, with $D_0=1,\ D_k=0$ beyond the size. Use the same definitions on boundary values.

Suppose there are nonnegative boundary functions $e\le M$, $\int e\,dm=o(1)$, and scalar functions $g$ on the disk and on its circle bounded by $M$. No regularity of the interior assignment $g$ is required. Use $E=P[e]$ in the disk and set $E=e$ on the circle. For every fixed $k\ge0$ and all index sets $I,J$ of size $k$, assume throughout the disk and almost everywhere on the circle

<a id="equation-a-mean-inequality-for-analytic-matrices-of-analytic-data"></a>

$$
\left|\det\begin{pmatrix} H_{I,J}&v_I\\ v_J^{\mathsf T}&g\end{pmatrix}\right|
                           \le D_{k+1}+C_k E.
\tag{34.6.1}
$$

 The constants $C_k$ may depend on $k$, independently of the test. In particular [(34.6.1)](#equation-a-mean-inequality-for-analytic-matrices-of-analytic-data) holds if the last row and column are simultaneously within $O(E)$ entrywise of some row and column of $H$, including the corner. A repeated row or column makes that determinant zero. Symmetry is not required.

For each boundary point suppose

<a id="equation-a-mean-inequality-for-analytic-matrices-of-analytic-data-2"></a>

$$
D_k\le B_k + C'_k e,\qquad 0\le B_k\le M_k
\tag{34.6.2}
$$

 with measurable majorants, $B_0=1$, and fixed finite constants at each $k$. Assume the following two bounds:

- For every sufficiently small $a>0$ there is $N=N(a)\ge1$ with $B_N\le a^N$ everywhere up to null sets, uniformly along the sequence.

- With this choice,

  <a id="equation-a-mean-inequality-for-analytic-matrices-of-analytic-data-3"></a>

  $$
  \liminf_{a\downarrow0} a \limsup_{\text{tests}}
          \int \log\max_{0\le k<N} (B_k/a^k)\,dm=0 .
  \tag{34.6.3}
  $$

Then

<a id="equation-a-mean-inequality-for-analytic-matrices-of-analytic-data-4"></a>

$$
\boxed{\ \int g\,dm=o(1).\ }
\tag{34.6.4}
$$

 One may use a subsequence of $a\downarrow0$ in both assumptions. Only boundary $g$ occurs in the conclusion.

<a id="part-a-mean-inequality-for-analytic-matrices-proof"></a>

#### (ii) Proof

Take $0<a<1$ and fix $N$ first. At interior and boundary points put $L=\max_{k<N} D_k/a^k$. It is at least 1 and at most a fixed finite number for this $N,a$. By Poisson majorization of individual minors we have $D_N\le a^N+C'_N E$ throughout. For a nonzero minor $\Delta=\det H_{I,J}$ of order $0\le k<N$, put

$$
R_\Delta=v_J^{\mathsf T}H_{I,J}^{-1}v_I,\qquad
      l_\Delta=|\Delta|/a^k ,
$$

 with $R_\varnothing=0,\ \Delta_\varnothing=1$. By [(34.6.1)](#equation-a-mean-inequality-for-analytic-matrices-of-analytic-data) and the bordered determinant identity,

<a id="equation-a-mean-inequality-for-analytic-matrices-of-proof"></a>

$$
|g-R_\Delta|\le 2a+C(a,N)E
                           \quad\text{if }l_\Delta\ge L/2.
\tag{34.6.5}
$$

 Use $D_{k+1}\le a^{k+1}L$ except for the last order, where the extra term is covered by $C(a,N)E$. This estimate is independent of the number of active minors.

Choose $s>0$ so that $C(a,N)s<a$, and a complex $\lambda$ of modulus one. On the open set $E<s$ in the disk put

$$
U=\max_{l_\Delta>L/2}
         \big\{\Re(\lambda R_\Delta)+12a\log l_\Delta\big\}.
$$

 It is continuous and subharmonic. Indeed each eligible term is harmonic where defined. At a switch $l_\Delta=L/2$, it is strictly dominated by a term attaining $L$, since $12\log2>6$ and [(34.6.5)](#equation-a-mean-inequality-for-analytic-matrices-of-proof) holds for both. The comparison persists on a neighborhood. Thus locally only a fixed finite maximum is needed. In particular

<a id="equation-a-mean-inequality-for-analytic-matrices-of-proof-2"></a>

$$
|U-\Re(\lambda g)-12a\log L|\le 3a\qquad(E<s).
\tag{34.6.6}
$$

 At zero, when $E(0)<s$, only the empty minor is active and $U(0)=0$.

Take $A_0>M+1$ sufficiently large that $|U|\le A_0$ where defined, uniformly for these fixed $a,N$. Use $\max(U,-2A_0+4A_0 E/s)$ on $E<s$, and just the second term elsewhere. This is bounded and subharmonic by the same collar argument as for [(11.6.21)](semigroup-curves-and-concentrated-measures.md#equation-approximation-when-the-row-has-few-conditional-result). At almost every boundary point with $e<s$ the radial upper limit of the first term is bounded by $\Re(\lambda g)+3a+12a\log L$ using **boundary** $g$. In fact the finite collection of minors has radial limits and each term that can remain active has boundary $l_\Delta\ge L/2$, so apply boundary [(34.6.5)](#equation-a-mean-inequality-for-analytic-matrices-of-proof). This argument does not take limits of the interior $g$. When $e=s$ the second term already dominates all first terms in the limit. The radial upper limit of the glued function is therefore at most

$$
\Re(\lambda g)+3a+12a\log L+4A_0 e/s .
$$

 Apply the sub-mean inequality and bounded reverse Fatou. By [(34.6.2)](#equation-a-mean-inequality-for-analytic-matrices-of-analytic-data-2), $\log L\le\log\max_{k<N}(B_k/a^k)+C'(a,N)e$ at the boundary. Thus for each sign of either real coordinate the limiting absolute mean is bounded by $3a+12a\limsup\int\log\max(B_k/a^k)$. Use [(34.6.3)](#equation-a-mean-inequality-for-analytic-matrices-of-analytic-data-3) after the limit along the tests. This proves [(34.6.4)](#equation-a-mean-inequality-for-analytic-matrices-of-analytic-data-4).

<a id="part-a-mean-inequality-for-analytic-matrices-a-sufficient-condition-allowing-unbounded-rank"></a>

#### (iii) A sufficient condition allowing unbounded rank

For summable nonnegative weights $r=(r_i)$ write $e_k(r)$ for their elementary symmetric sum of order $k$. A sufficient condition for the two majorant hypotheses, including [(34.6.3)](#equation-a-mean-inequality-for-analytic-matrices-of-analytic-data-3), is

<a id="equation-a-mean-inequality-for-analytic-matrices-of-a-sufficient-condition-allowing-unbounded-rank"></a>

$$
B_k=k^k e_k(r),\qquad
                   \sum_i\sqrt{r_i}\le L_0<\infty
\tag{34.6.7}
$$

 for $k\ge1$, with weights allowed to depend measurably on the test and boundary point. Fixed exponential factors in $k$ can be absorbed into $r$.

Here are details at the endpoint exponent $1/2$. Rearrange $r_i$ in decreasing order. They lie in the compact set

$$
{\cal R}=\{r_1\ge r_2\ge\cdots\ge0:\ \sum_i\sqrt{r_i}\le L_0\}
                  \subset\ell^1 .
$$

 Indeed $r_i\le L_0^2/i^2$; use coordinate compactness and uniform summability. For positive $t$ and $k\ge1$,

$$
t^k e_k(r)\le \prod_i(1+t r_i)
                  \le \exp\left(C\sqrt t\sum_i\sqrt{r_i}\right).
$$

 Taking $t=k^2$ yields $B_k\le(A/k)^k$ for some fixed $A$. For **each fixed** $r$, dominated convergence also gives $\sum_i\log(1+t r_i)=o(\sqrt t)$ as $t\to\infty$. Taking $t=L k^2$ for arbitrarily large fixed $L$ now gives $k B_k^{1/k}\to0$.

Choose $N>A/a$. The function

$$
P_a(r)=a\log\sup_{k\ge0} B_k/a^k
$$

 is continuous on ${\cal R}$, since the supremum is a maximum over $k<N$ and the symmetric sums are continuous in $\ell^1$. It is bounded uniformly by $\sup_{x>0} x\log(A/x)$ or zero, using $x=ak$. For each fixed $r$ it tends to zero, by the stronger root estimate, splitting at a fixed large $k$. For a sequence of tests take **any** subsequence on which a real coordinate of the mean of $g$ converges, and pass further so the distributions of $r$ on the circle converge weakly on ${\cal R}$. The same subsequence works for every fixed $a$. Bounded convergence against the limit distribution gives [(34.6.3)](#equation-a-mean-inequality-for-analytic-matrices-of-analytic-data-3) on that subsequence. This proves [(34.6.4)](#equation-a-mean-inequality-for-analytic-matrices-of-analytic-data-4) on the original sequence by contradiction. This subsequence step matters: the pointwise limit of $P_a$ has not been asserted to be uniform on ${\cal R}$.

<a id="proposition-trace-class-slices-and-uniform-bidisk-division"></a>

### Proposition 34.6.2. Trace class slices and uniform bidisk division

The output dimension of a row is any finite integer. Use Euclidean norms. We first supply examples for [(9.5.52)](curves-graphs-and-singular-inner-functions.md#equation-an-auxiliary-row-on-large-product-disks-form-of-approximation)–[(9.5.55)](curves-graphs-and-singular-inner-functions.md#equation-an-auxiliary-row-on-large-product-disks-form-of-approximation-4). Then we allow one arbitrary scalar entry in a row to be inverted, obtaining a full bound in this subclass without an endpoint hypothesis. For **fixed** row length this rational slice consequence already follows from [§29.10(i)](commuting-matrices.md#subsection-operator-products-and-pencils-successive-operator-factors)–[§29.10(iii)](commuting-matrices.md#subsection-operator-products-and-pencils-absolutely-summable-coefficients-in-each-slice). The argument here keeps constants independent of length and also treats the sharp auxiliary coefficient.

<a id="part-trace-class-slices-and-uniform-bidisk-a-hilbert-space-factorization-in-three-steps"></a>

#### (i) A Hilbert space factorization in three steps

For a bidisk algebra row of norm at most one write

$$
J(z,w)^t=\sum_{n\ge0} f_n(z)w^n,\qquad f_n(z)\in\mathbb C^h.
$$

 Suppose, uniformly over the family, that for every $z\in\mathbb D$ and $N\ge1$ the block matrix

<a id="equation-trace-class-slices-and-uniform-bidisk-division-a-hilbert-space-factorization-in-three"></a>

$$
H_N(z)=\big(f_{i+j+1}(z)\big)_{0\le i,j<N}:
      \mathbb C^N\longrightarrow\mathbb C^h\otimes\mathbb C^N,
      \qquad \|H_N(z)\|_{S_1}\le L
\tag{34.6.8}
$$

 has bounded trace norm (the sum of singular values). The same bounds on the circle are equivalent, by continuity and the maximum principle applied to finite matrices. Then [(9.5.52)](curves-graphs-and-singular-inner-functions.md#equation-an-auxiliary-row-on-large-product-disks-form-of-approximation) holds with **two** terms, at most three factors $z,w,z$ per term, and bounds depending only on $L$, even as the requested accuracy tends to zero.

Indeed use the product Fejér means of $J$. They tend uniformly to $J$ for each individual row. They preserve [(34.6.8)](#equation-trace-class-slices-and-uniform-bidisk-division-a-hilbert-space-factorization-in-three) by convexity, since rotating $w$ multiplies $H_N$ by scalar and diagonal unitaries and rotating $z$ reparametrizes the slice. For a polynomial mean of $w$-degree at most $N$ the entries outside $H_N$ are zero. We use $J,f_n$ for this polynomial and its coefficients in the following computation, with $N\ge1$.

Set $H=H_N$. One has a disk algebra factorization $H=XY$ with $Y$ square of size $N$, and

<a id="equation-trace-class-slices-and-uniform-bidisk-division-a-hilbert-space-factorization-in-three-2"></a>

$$
\|X\|_{\rm HS}^2\le L,\qquad
                 \|Y\|_{\rm HS}^2\le L+1
\tag{34.6.9}
$$

 uniformly on the closed disk. On the circle approximate $|H|+I/(2N)$, with $|H|=(H^*H)^{1/2}$, by a Hermitian trigonometric polynomial $G$ in operator norm to within $1/(4N)$. Factor $G=Y^*Y$ with $Y,Y^{-1}$ rational and analytic on the closed disk. To see this directly, triangular elimination uses the positive scalar rational pivot as $|s|^2$. Its zeros and poles occur in reflected pairs with multiplicity, including the pair $0,\infty$, because the pivot equals its reflected conjugate as a rational function. Take one side of each pair and fix the positive factor on the circle. Divide the off-diagonal part of the first row by $\bar s$ there and continue with the positive rational Schur complement. The resulting rational factor has no circle poles or determinant zeros. Multiply by scalar Blaschke factors on the left to remove all interior poles. At an interior determinant zero use a constant left unitary to make the first row vanish at that point, and divide this row by the corresponding simple Blaschke factor. This preserves the boundary Gram matrix, keeps analyticity, and lowers the interior zero count by one. This proves the factorization. For $X=HY^{-1}$,

$$
{\rm tr}(X^*X)={\rm tr}(|H|^2G^{-1})\le {\rm tr}(|H|),
                \qquad {\rm tr}(Y^*Y)\le L+1 .
$$

 Here $G\ge |H|+I/(4N)$ and inversion reverses the positive order. The maximum principle for the Hilbert-Schmidt norm gives [(34.6.9)](#equation-trace-class-slices-and-uniform-bidisk-division-a-hilbert-space-factorization-in-three-2) inside.

Next take the matrix $T(w)_{ij}=w^{i+j+1}/(i+j+1)$ for $0\le i,j<N$. Its operator norm is at most $4$ on the closed disk. For the Schur test with weights $(j+1)^{-1/2}$, sum over $j\le i$ and $j>i$ separately. Each part of the weighted row sum is at most $2(i+1)^{-1/2}$, and symmetry gives the column bound. Now

<a id="equation-trace-class-slices-and-uniform-bidisk-division-a-hilbert-space-factorization-in-three-3"></a>

$$
(J^t-f_0)_\alpha
       =\sum_{i,j,k} X_{(\alpha,i),k}(z)\,T(w)_{ij}\,Y_{k,j}(z).
\tag{34.6.10}
$$

 For each $1\le n\le N$ there are $n$ pairs with $i+j+1=n$. This accounts for the denominator. Flatten $Y$ to a column with indices $k,j$, act by $T$ separately for each $k$, then by the reshaping of $X$ with column index $k,i$. The operator norm of this last matrix is at most its Hilbert-Schmidt norm. The other term $f_0$ is a disk column of norm at most one. This proves the assertion about [(9.5.52)](curves-graphs-and-singular-inner-functions.md#equation-an-auxiliary-row-on-large-product-disks-form-of-approximation), with no claim of a uniform degree for the Fejér approximation.

<a id="part-trace-class-slices-and-uniform-bidisk-rational-slices-and-torus-norm"></a>

#### (ii) Rational slices and torus norm

In particular it is enough that for each fixed $z\in\mathbb D$ the slice $J(z,\cdot)$ have a common scalar denominator $q$ and vector numerator $p$ of degrees at most $d$, with $q(0)\ne0$. There is **no** restriction on dependence in $z$ beyond that of the given bidisk algebra row. In each slice, multiplying by $q$ expresses each column of the infinite Hankel matrix with index $j\ge d$ as a linear combination of the preceding $d$ columns, since then $i+j+1>d$. The operator norm of every section is at most one by compressing multiplication by $J^t$ from the modes $w^{-1-j}$ to the modes $w^i$. Thus

<a id="equation-trace-class-slices-and-uniform-bidisk-division-rational-slices-and-torus-norm"></a>

$$
L=d\quad\text{suffices}.
\tag{34.6.11}
$$

 No continuity of a choice of $p,q$, uniform pole separation, or bound on $h$ is required.

In [(9.5.53)](curves-graphs-and-singular-inner-functions.md#equation-an-auxiliary-row-on-large-product-disks-form-of-approximation-2) the value $r=1$ holds for the family of rational algebra rows $J=P/Q$ with common scalar denominator and all bidegrees at most $(d_1,d_2)$ fixed, where $Q$ is zero-free on the open bidisk and $|J|=1$ on the distinguished boundary. Indeed independent disk automorphisms in $z,w$ preserve these conditions after clearing denominators to the given bidegrees. Normalize the scalar denominator polynomial to have coefficient norm one. On the torus $|P|=|Q|$, so Parseval gives total squared coefficient norm one for $P$. By a constant unitary and padding or discarding zero entries we can use at most $(d_1+1)(d_2+1)$ output dimensions, the number of vector coefficients. Take a convergent coefficient subsequence of any recentered sequence. The limiting $Q$ is nonzero as a polynomial and zero-free in the open bidisk by Hurwitz along lines. The limiting quotient is contractive there and has supremum one by radial approach to any point of the torus where $Q\ne0$. This rules out a fixed deficit on centered product disks with radii tending to one. Hence by [(9.5.55)](curves-graphs-and-singular-inner-functions.md#equation-an-auxiliary-row-on-large-product-disks-form-of-approximation-4) these rows give a uniformly finite auxiliary cost, sharp at one under failure and $S_z\le1$. This includes stable scalar reflections and their postautomorphisms. A fixed degree in **one** variable alone cannot give $r=1$, as the family $z^n$ shows.

<a id="part-trace-class-slices-and-uniform-bidisk-one-unrestricted-generator"></a>

#### (iii) One unrestricted generator

Let $R=[g,J]$ have norm at most one and lower bound $\delta>0$ on the closed bidisk. Here $g$ is any single algebra function. Suppose $J$ has [(9.5.52)](curves-graphs-and-singular-inner-functions.md#equation-an-auxiliary-row-on-large-product-disks-form-of-approximation) even just at one fixed accuracy $\epsilon<\delta/2$. Then

<a id="equation-trace-class-slices-and-uniform-bidisk-division-one-unrestricted-generator"></a>

$$
RG=1,\qquad \|G\|_\infty\le C
\tag{34.6.12}
$$

 in the algebra, with $C$ depending only on the approximation bounds, $\epsilon$ and $\delta$. In particular under [(34.6.8)](#equation-trace-class-slices-and-uniform-bidisk-division-a-hilbert-space-factorization-in-three) one may use $C=C(\delta,L)$. This is independent of the row length and does not use an endpoint hypothesis.

To prove it use [(9.5.56)](curves-graphs-and-singular-inner-functions.md#equation-an-auxiliary-row-on-large-product-disks-freezing-finitely-many-disk-observations) with any frozen labels. Fix $a>0$ so small that $b=\epsilon+\sqrt2\,a C_\epsilon<\delta/2$. On the product $\{|B|<a\}\times\{|C|<a\}$ one has $|J-J^0|\le b$. If $|J^0|\ge\delta/2$, invert $J$ by the constant direction $(J^0)^*/|J^0|$, with reciprocal cost at most $1/(\delta/2-b)$. Otherwise $|g|^2\ge\delta^2-(\delta/2+b)^2>0$ and use $1/g$. Applying [(19.1.2)](adaptive-disk-observations.md#equation-an-auxiliary-disk-and-finite-lists-of-the-local-form-and-a-disk) in each variable gives a uniform inverse for $[R,B,C]$. Undo each observation in reverse order by [(19.1.1)](adaptive-disk-observations.md#equation-an-auxiliary-disk-and-finite-lists-of-adding-an-analytic-disk-row), using the uniform bound for every label at that step. Finally dilate and divide by the resulting scalar pairing to obtain algebra coefficients with, for example, twice the preceding bound.

For the weighted semigroup test this supplies a zero residual with a single budget for all the weights and all $N$ whenever the **parent** obeys [(34.6.12)](#equation-trace-class-slices-and-uniform-bidisk-division-one-unrestricted-generator)'s hypotheses. Restrict that parent inverse by $t\mapsto(t^N,t^{N+1})$. The range is in the uniform closure of the semigroup polynomials and the bound survives every probability weight. There is no implication from bounded degree of a tested density to [(34.6.8)](#equation-trace-class-slices-and-uniform-bidisk-division-a-hilbert-space-factorization-in-three) for the parent. The unrestricted problem remains.

<a id="proposition-a-pair-symbol-for-general-rows-of-length-two-and"></a>

### Proposition 34.6.3. A pair symbol for general rows of length two and a test on its spectral tails

All identities refer to one algebra pair $F=(f_1,f_2)$ with $\delta\le |F|\le1$ on the closed bidisk, and hold with arbitrary torus probabilities $\sigma$. Write $A=A(\mathbb D^2),\ H=\overline A^{L^2(\sigma)}$, $J_F=(-f_2,f_1)^t,\ s=|F|^2,\ p=F^*/s$. Here $s$ is a function, unrelated to the number $S_z$. This refines the use of a scalar symbol in [§22.3(x)](fourier-projections-and-rectangles.md#subsection-successive-frequency-blocks-a-matrix-of-determinant-one), [§22.1(xiv)](fourier-projections-and-rectangles.md#subsection-fourier-subspaces-and-finite-sections-a-second-vector-on-the-reverse-side) and [§20.3(xi)](stochastic-tests-and-representing-laws.md#subsection-transport-through-representing-measures-an-implication-for-the-two-entry-problem) and [Proposition 24.4.2](ordered-paths-and-singular-tests.md#proposition-a-lacunary-obstruction-to-recovering-the-two-exterior-sectors). In particular the input can change when approximating 1 at finite budget.

<a id="part-a-pair-symbol-for-general-rows-a-sum-of-determinants-without-the-nonlinear-recurrence"></a>

#### (i) A sum of determinants without the nonlinear recurrence

Take any algebra inverse $G$ of $F$, available for this individual row, and put

$$
b=\det(p,G),\qquad G=p+J_F b .
$$

 The class of $b$ modulo $A$ is independent of $G$. In fact for a second column $G'$ take the determinant of $G'-G$ against $G$ to obtain the coefficient in the kernel. In particular

<a id="equation-a-pair-symbol-for-general-rows-of-a-sum-of-determinants-without-the"></a>

$$
\delta\,{\rm dist}_\infty(b,A)\le K(F)
       \le\sqrt{\delta^{-2}+{\rm dist}_\infty(b,A)^2}.
\tag{34.6.13}
$$

 Here $K(F)$ is the infimum of the uniform algebra inverse norms. Use $|p+J_F h|^2=s^{-1}+s |h|^2$ and the maximum principle.

For a polynomial pair there is a construction of this symbol up to a bounded summand, using **only** one-variable inverses and scale-matched powers. Use the successive cutoffs [(24.1.9)](ordered-paths-and-singular-tests.md#equation-a-corona-bound-from-the-pointwise-variation-keeping-the-gap-at-every-intermediate) in the $z$-variable. Renumber them $F_i$ with $F_0=F(0,w)$ and $F_N=F$. Let $n_i\ge1$ be nondecreasing integers with

$$
F_i-F_{i-1}\in z^{n_i}A^2,\qquad
          \|\partial_z F_i\|_\infty\le C_\delta n_i
                    \qquad (1\le i\le N).
$$

 This follows from the fixed plateau and support by Bernstein's inequality. Choose a bounded algebra inverse $q_0$ of $F_0$. For each $i\ge1$ choose any uniformly bounded boundary inverses $q_i$ of $F_i$ such that $z^{\lfloor n_i/3\rfloor}q_i\in A^2$. Such choices exist by [(24.1.6)](ordered-paths-and-singular-tests.md#equation-a-corona-bound-from-the-pointwise-variation-a-single-power-with-the-scale), using its proof also when the derivative is bounded by a fixed multiple of the power. For $n_i<3$ solve for $z$ and combine this with the disk inverse at zero, by writing $1-F_i q_0=z a$ with uniformly bounded $a$. Then

<a id="equation-a-pair-symbol-for-general-rows-of-a-sum-of-determinants-without-the-2"></a>

$$
B=\sum_{i=1}^N\det(q_i,q_{i-1}),\qquad
                 q_N+J_F B\in A^2,\qquad
             b=B+\det(p,q_N)\pmod A .
\tag{34.6.14}
$$

 Indeed with $D_i=F_i-F_{i-1}$ one has

$$
q_i-q_{i-1}+J_{F_i}\det(q_i,q_{i-1})=-(D_i q_{i-1})q_i .
$$

 The last term is analytic since the two poles cost at most $2n_i/3$. For the same reason one can replace $F_i$ by $F$ in the left side, since $F-F_i$ is divisible by $z^{n_i}$. Sum, and use the inverse $q_N+J_F B$ to compute $b$. Thus **with endpoints fixed** all intermediate choices give the same class. No two-sided frequency restriction, or simultaneous bounds on the two degrees of $F$, are needed here. For the chains of [Proposition 22.7.8](fourier-projections-and-rectangles.md#proposition-correcting-the-exterior-recurrence-in-the-kernel-of-the-final) with the chosen $q_i$ the same calculation works, using the two-coordinate bounds there. In that case $B=W_N-N_*\pmod A$ directly by [(22.7.50)](fourier-projections-and-rectangles.md#equation-correcting-the-exterior-recurrence-in-the-kernel-a-bounded-recurrence-before-making-it-2) and the pole bounds in [Proposition 22.7.8(iv)](fourier-projections-and-rectangles.md#part-correcting-the-exterior-recurrence-in-the-moving-the-nonanalytic-term-into-the-final-kernel). The signed sum matters. A bound for the sum of the absolute values of the summands in [(34.6.14)](#equation-a-pair-symbol-for-general-rows-of-a-sum-of-determinants-without-the-2) is not necessary.

<a id="part-a-pair-symbol-for-general-rows-exact-identity-in-a-weighted-space"></a>

#### (ii) Exact identity in a weighted space

Let $H_s=\overline A^{L^2(s\sigma)}$ with projection $\Pi_s$; as sets of functions $H_s=H$, with equivalent norms. Define

$$
L:H\to H_s^\perp\subset L^2(s\sigma),\qquad
                     Lx=(I-\Pi_s)(b x).
$$

 Changing the chosen algebra inverse does not change $L$. For $x\in H$ the exact minimum is

<a id="equation-a-pair-symbol-for-general-rows-of-exact-identity-in-a-weighted-space"></a>

$$
\begin{aligned}
    \inf_{u\in H^2_{\rm col},\,Fu=x}\|u\|_{L^2(\sigma)}^2
       &=\int |x|^2 s^{-1}\,d\sigma+\|Lx\|_{L^2(s\sigma)}^2,\\
       (M_FM_F^*)^{-1}&=T_{1/s}+L^*L,\qquad
                      I\le T_{1/s}\le\delta^{-2}I .
 \end{aligned}
\tag{34.6.15}
$$

 Here $H^2_{\rm col}=H\oplus H$, and $T_{1/s}$ compresses multiplication by $1/s$ to $H$. Indeed all solutions are $Gx-J_F h$ with $h\in H$, by the determinant with $G$. Minimize using the pointwise orthogonality in [(34.6.13)](#equation-a-pair-symbol-for-general-rows-of-a-sum-of-determinants-without-the). The operator identity follows by polarization since $M_F$ is onto with bounded right inverse $M_G$. The minimizing column is $p x+J_F Lx$. This expression lies in $H\oplus H$ because it also equals $Gx-J_F\Pi_s(bx)$. For any bounded boundary inverse $q$ with $G=q+J_F B$, one may use $(I-\Pi_s)M_B$ in place of $L$ with a change of operator norm at most $\|q\|_\infty$, by $s^{1/2}|\det(p,q)|\le |q|$.

<a id="part-a-pair-symbol-for-general-rows-which-singular-values-matter-for-the-approximation-question"></a>

#### (iii) Which singular values matter for the approximation question

Consider any family of these tests with the same $\delta$. For each test use $D=L$, or an operator on the same source whose output norms satisfy

<a id="equation-a-pair-symbol-for-general-rows-of-which-singular-values-matter-for-the"></a>

$$
\left|\|D x\|-\|Lx\|\right|\le C\|x\|
                            \qquad(x\in H) .
\tag{34.6.16}
$$

 The constant must be uniform. Let $\mathbf1_{>R}(|D|)$ denote the spectral projection of $(D^*D)^{1/2}$. Then

<a id="equation-a-pair-symbol-for-general-rows-of-which-singular-values-matter-for-the-2"></a>

$$
\boxed{\quad
    \lim_{K\to\infty}\sup b_K(F,\sigma)=
          \lim_{R\to\infty}\sup
                   \|\mathbf1_{>R}(|D|)\,1\|_H .\quad}
\tag{34.6.17}
$$

 For fixed budgets one can minimize over $H$ instead of the algebra by slack and density. For the upper bound divide the low spectral projection of 1 by [(34.6.15)](#equation-a-pair-symbol-for-general-rows-of-exact-identity-in-a-weighted-space) with budget $R+C+\delta^{-1}$. For the other direction use $x=Fu,\ \|u\|\le K$ and $\|1-x\|\le1+o(1)$, so $\|x\|\le2+o(1)$. Then

$$
\|\mathbf1_{>R}(|D|)\,1\|
      \le\|1-x\|+(K+(2+o(1))C)/R .
$$

 Take the infimum, the supremum and the limit in $R$ for each fixed $K$ before letting $K$ tend to infinity. This proves [(34.6.17)](#equation-a-pair-symbol-for-general-rows-of-which-singular-values-matter-for-the-2) without any exchange of the row and budget limits. For arbitrary algebra pairs use $L$ itself. For polynomial pairs the sum [(34.6.14)](#equation-a-pair-symbol-for-general-rows-of-a-sum-of-determinants-without-the-2) gives another $D$.

For the family in [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies), the left side is $B_z$ at row length two. Vanishing of the right side tests the non-strict endpoint. A uniform bound for the *whole* operator $L$ over arbitrary laws would give the full estimate by minimax. Control of the tails at vector 1 alone in [(34.6.17)](#equation-a-pair-symbol-for-general-rows-of-which-singular-values-matter-for-the-2) provides no such bound in this argument.

---

[Previous · Size and rank in finite tests](size-and-rank-in-finite-tests.md) | [Next · Singular counts and inverse moments](singular-counts-and-inverse-moments.md)
