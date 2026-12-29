# Chapter 8. Delayed division and powers

[The bidisk corona problem](../README.md) · Volume II. Singular generators, ideals and delayed equations

[Online chapter](https://chen-zhijian.github.io/bidisk-corona/volumes/singular-generators.html#chapter-delayed-division-and-powers) · [PDF](../books/singular-generators.pdf#page=142) · [LaTeX](../books/singular-generators.tex) · [Bibliography](../references.md)

A delayed equation has a right side divisible by a prescribed inner factor. An estimate for such an equation can be useful even when division by that factor loses control of the solution. We start with exact limits for one row, turn to estimates uniform over a class of rows and end with the loss incurred when delays in two coordinates are combined.

- [§8.1 Shifted division and local costs](#section-shifted-division-and-local-costs)
- [§8.2 Analytic slices with prescribed values](#section-analytic-slices-with-prescribed-values)
- [§8.3 Congruences for inverse columns](#section-congruences-for-inverse-columns)
- [§8.4 Slower growth for fractional tests](#section-slower-growth-for-fractional-tests)
- [§8.5 Improvement of the logarithmic exponent](#section-improvement-of-the-logarithmic-exponent)
- [§8.6 Root agreement and high powers](#section-root-agreement-and-high-powers)
- [§8.7 Product delays and sharp residuals in one coordinate](#section-product-delays-and-sharp-residuals-in-one-coordinate)
- [§8.8 Crossing the two coordinates](#section-crossing-the-two-coordinates)

<a id="section-shifted-division-and-local-costs"></a>

## 8.1. Shifted division and local costs

For a fixed bounded holomorphic row the limiting cost of $z^n w^\ell$, with both exponents tending to infinity, is the maximum of local inverse costs at the distinguished boundary. The quantitative statement relates the sizes of the local caps to the two exponents.

Let $F$ be a finite holomorphic row with $0<\delta\le |F|\le 1$ on ${\mathbb D^2}$, in Euclidean norm. On an open set $U\subset{\mathbb D^2}$ write $\mathfrak c_U(h)$ for the infimum of the uniform norms of holomorphic columns satisfying $FG=h$ on $U$, with value $+\infty$ allowed. Omit the subscript for the entire bidisk. Write $M_{n,l}={\mathfrak c}(z^n w^l)$ and

$$
\mathcal C_\xi(d)=\{z\in{\mathbb D}:|z-\xi|<d\},\qquad
   U_x(d,e)=\mathcal C_\xi(d)\times\mathcal C_\eta(e)
                     \quad(x=(\xi,\eta)\in\mathbb T^2).
$$

<a id="theorem-shifted-division-and-local-costs"></a>

#### Theorem 8.1.1.

 For each such row,

<a id="equation-shifted-division-and-local-costs"></a>

$$
\boxed{\quad
     \lim_{\min(n,l)\to\infty} M_{n,l}
       =\max_{x\in\mathbb T^2}\ \inf_{d,e>0}\mathfrak c_{U_x(d,e)}(1).
      \quad}
\tag{8.1.1}
$$

 If either side is finite, $F$ has a bounded inverse column. There is a version with only one coordinate localized.

**A quantitative bound.** For $0<d,e\le1$ and $R=\min(nd,le)\ge C_\delta$,

<a id="equation-shifted-division-and-local-costs-2"></a>

$$
M_{n,l}\le (1+C_\delta\exp(-cR))
                  \sup_{x\in\mathbb T^2}\mathfrak c_{U_x(d,e)}(1).
\tag{8.1.2}
$$

 Here $c>0$ is absolute and the constants are independent of the length of the row. The proof of [(8.1.2)](#equation-shifted-division-and-local-costs-2) starts with rows continuous on the closed bidisk and removes that restriction.

For the special rows obtained by rescaling in [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices), the corner $(1,1)$ can retain the entire cost of the original problem, including an infinite cost. Thus [(8.1.1)](#equation-shifted-division-and-local-costs) leaves a genuine local question. [§8.1(i)](#subsection-shifted-division-and-local-costs-two-right-sides-differing-by-an-inner-factor)–[§8.1(iii)](#subsection-shifted-division-and-local-costs-a-subspace-near-the-bottom-of-the-spectrum) give a spectral identity for costs that stay nearly equal. The local version for norming measures appears in [§8.1(vii)](#subsection-shifted-division-and-local-costs-the-localized-costs-must-carry-the-global-cost).

<a id="subsection-shifted-division-and-local-costs-two-right-sides-differing-by-an-inner-factor"></a>

### (i) Two right sides differing by an inner factor

In [§8.1(i)](#subsection-shifted-division-and-local-costs-two-right-sides-differing-by-an-inner-factor)–[§8.1(ix)](#subsection-shifted-division-and-local-costs-removing-half-the-powers) take $F$ in the bidisk algebra $A=A({\mathbb D^2})$. Characters of this algebra are point evaluations on ${\overline{\mathbb D}^{\,2}}$ by polynomial density. Thus a solution for $1$ in $A^m$ exists by the maximal ideal theorem. For $h\in A$ the cost is unchanged by requiring $G\in A^m$. Dilate a bounded solution and correct the uniformly small residual with the fixed solution for 1.

Take $r,s\in A$ with $|s|=1$ on $\mathbb T^2$ and $r\ne0$. Use the notation

$$
p=rs,\qquad M={\mathfrak c}(p),\qquad L={\mathfrak c}(r),
                         \qquad 0<M\le L .
$$

 Choose a functional of norm one on $A^m$ annihilating $\ker F$ and taking the value $M$ at each solution for $p$. Use Hahn–Banach on the quotient and extend it to continuous columns on $\mathbb T^2$. Its polar decomposition gives a probability $\mu$ there and a column $g$ such that

$$
|g|=1\quad\mu\text{-a.e.},\qquad
                        \Lambda(U)=\int g^*U\,d\mu .
$$

 The choice depends on $p$ and can be kept for all factorizations.

Let $H=\overline A^{L^2(\mu)}$, $T:H^m\to H$ be multiplication by $F$, and $K=\ker T$. The fixed inverse gives surjectivity of $T$. Its kernel is the closure of the algebra kernel. Indeed apply $I-G_0F$ to approximations by algebra columns, where $FG_0=1$. If $FG_j=p$ and ${\left\|G_j\right\|_{\infty}}\to M$, then $G_j/M\to g$ in $L^2(\mu)^m$, by expanding the squared difference. It follows that

<a id="equation-shifted-division-and-local-costs-two-right-sides-differing-by-an"></a>

$$
g\in H^m\ominus K,\qquad Tg=p/M .
\tag{8.1.3}
$$

Take $FU_j=r$ with ${\left\|U_j\right\|_{\infty}}\to L$. Pass to a weak-star limit $\gamma$ of $s g^*U_j$ in $L^\infty(\mu)$. Then

<a id="equation-shifted-division-and-local-costs-two-right-sides-differing-by-an-2"></a>

$$
|\gamma|\le L,\qquad \int\gamma\,d\mu=M .
\tag{8.1.4}
$$

<a id="subsection-shifted-division-and-local-costs-an-exact-sum-of-two-nonnegative-terms"></a>

### (ii) An exact sum of two nonnegative terms

<a id="theorem-an-exact-sum-of-two-nonnegative-terms"></a>

#### Theorem 8.1.2.

 Define the least norm right inverse $T^\dagger=T^*(TT^*)^{-1}$, and let $R$ denote multiplication by $r$ on $H$. Put

$$
V=L^{-1}T^\dagger R,\qquad
 \mathcal D_s=\{t\in H:s\bar t\in H\},\qquad
                    Qt=\bar s g t\quad(t\in H).
$$

 The map $Q$ is an isometry into $L^2(\mu)^m$. Multiplication by $U_j$ followed by projection off $K$ is $T^\dagger R$, so $V$ is a contraction. For $t\in\mathcal D_s$ one has

<a id="equation-shifted-division-and-local-costs-an-exact-sum-of-two-nonnegative"></a>

$$
\boxed{\quad
    \left\|(I-V^*V)^{1/2}t\right\|^2+\left\|Vt-Qt\right\|_2^2
       =2\int |t|^2(1-{\operatorname{Re}}\gamma/L)\,d\mu .
     \quad}
\tag{8.1.5}
$$

 In particular, for any finite family $t_j\in\mathcal D_s$ with $\sum|t_j|^2\le1$, the sum of both terms over the whole family is at most $2(1-M/L)$.

**Proof.** The vector $Qt$ is orthogonal to $K$. For $k\in A^m$ with $Fk=0$, the product $k s\bar t$ belongs to $K$, so this follows from [(8.1.3)](#equation-shifted-division-and-local-costs-two-right-sides-differing-by-an) and then density. Using inner products linear in the first variable, for $u\in H$ we now have

$$
{\left\langle Vu,Qt\right\rangle}=L^{-1}{\left\langle U_j u,Qt\right\rangle}
               =L^{-1}\int u\bar t\,s g^* U_j\,d\mu
               =L^{-1}\int u\bar t\,\gamma\,d\mu .
$$

 The last equality uses the limit and $u\bar t\in L^1(\mu)$. Expand the left side of [(8.1.5)](#equation-shifted-division-and-local-costs-an-exact-sum-of-two-nonnegative) and use $u=t$. The assertion for a family follows from positivity and [(8.1.4)](#equation-shifted-division-and-local-costs-two-right-sides-differing-by-an-2). $\square$

If $s=z^n w^l$, all polynomials supported on $[0,n]\times[0,l]$ are in $\mathcal D_s$. The identity also holds for nonpolynomial test vectors satisfying the indicated membership, without boundedness assumptions.

<a id="subsection-shifted-division-and-local-costs-a-subspace-near-the-bottom-of-the-spectrum"></a>

### (iii) A subspace near the bottom of the spectrum

Suppose $r$ too is unimodular on $\mathbb T^2$. Define

$$
A_r=\big(R^*(TT^*)^{-1}R\big)^{-1}.
$$

 This is well defined. As $TT^*\le I$ and $R$ is isometric, the operator in parentheses is at least $I$. It is bounded above by $L^2 I$ since it is $L^2 V^*V$. In particular

$$
L^{-2}I\le A_r\le I,\qquad
                        V^*V=L^{-2}A_r^{-1}.
$$

 For $\tau>1$, let $E_\tau$ be the spectral projection of $A_r$ on $[\tau^2/L^2,\infty)$. For the family in [Theorem 8.1.2](#theorem-an-exact-sum-of-two-nonnegative-terms),

<a id="equation-shifted-division-and-local-costs-a-subspace-near-the-bottom-of"></a>

$$
\sum_j\left\|E_\tau t_j\right\|^2
                \le\frac{2(1-M/L)}{1-\tau^{-2}} .
\tag{8.1.6}
$$

 Indeed $I-L^{-2}A_r^{-1}\ge(1-\tau^{-2})E_\tau$. If $M=L$, then $A_r t=L^{-2}t$ and $Vt=Qt$ for every $t\in\mathcal D_s$ by [(8.1.4)](#equation-shifted-division-and-local-costs-two-right-sides-differing-by-an-2)–[(8.1.5)](#equation-shifted-division-and-local-costs-an-exact-sum-of-two-nonnegative).

For $r=1$ one has $A_1=TT^*$. In the equality case the two identities become

<a id="equation-shifted-division-and-local-costs-a-subspace-near-the-bottom-of-2"></a>

$$
TT^* t=L^{-2} t,\qquad
                        T^*t=L^{-1}\bar s g t .
\tag{8.1.7}
$$

 In particular $\bar s g t$ is then in $H^m$.

**A scalar version.** For nonzero $t\in\mathcal D_s$, let $\mu_t=|t|^2\mu/\left\|t\right\|^2$. For any algebra column $U$ with $FU=r$,

$$
\int |t|^2\gamma\,d\mu=\int |t|^2 s g^*U\,d\mu .
$$

 This follows from the same orthogonality proof with $u=t$. Thus the infimum of $\left\|U\right\|_{L^2(\mu_t)}$ over such columns is at least ${\operatorname{Re}}\int\gamma\,d\mu_t$. The integral need not equal $L$ if the two costs differ.

<a id="subsection-shifted-division-and-local-costs-a-positive-partition-using-the-spare-powers"></a>

### (iv) A positive partition using the spare powers

Fix an integer $k>0$, $0<d\le1$, and $kd\ge100$. Use

$$
b=\lceil16/d\rceil,\qquad h=\lfloor k/(b-1)\rfloor,
       \qquad D(t)=b^{-1}\sum_{j=0}^{b-1}t^j .
$$

 Then $h\ge kd/32$ and $h\ge2$. Let $\xi$ run over the $N=k+1$ roots of unity of order dividing $N$. On the circle define

$$
W_\xi(z)=\frac{|D(\bar\xi z)|^{2h}}{N I_h},\qquad
       I_h=\int_{\mathbb T} |D|^{2h}\,dm,\qquad
       V_\xi(z)=\frac{b}{N}|D(\bar\xi z)|^2
$$

 with $m$ here normalized arc length. Each family sums to one, by the degree bound $h(b-1)\le k$ and Fourier orthogonality. One has $I_h\ge c/(bh)$. Indeed on the arc $|\arg t|\le 1/(2bh)$ we have $|D(t)-1|\le 1/(2h)$.

The function $\sigma_\xi=z^k W_\xi$ extends to an analytic polynomial $P_\xi Q_\xi$, where

<a id="equation-shifted-division-and-local-costs-a-positive-partition-using-the-spare"></a>

$$
\begin{aligned}
  P_\xi&=(b/N)D(\bar\xi z)^2,\\
  Q_\xi&=(bI_h)^{-1}\xi^{h(b-1)}z^{k-h(b-1)}
                                      D(\bar\xi z)^{2h-2}.
 \end{aligned}
\tag{8.1.8}
$$

 This uses $\overline{D(t)}=t^{1-b}D(t)$ on the circle. We have $|P_\xi|=V_\xi$ there, and on the closed disk

<a id="equation-shifted-division-and-local-costs-a-positive-partition-using-the-spare-2"></a>

$$
|Q_\xi(z)|\le C\exp(-c k d)
                         \quad\text{if }|z-\xi|\ge d/2 .
\tag{8.1.9}
$$

 Indeed $|D(\bar\xi z)|\le 2/(b|z-\xi|)\le1/4$ there. The prefactor is at most $C h$, which can be absorbed by decreasing the absolute $c>0$. Keeping $P_\xi$ separate avoids any factor counting the centers.

<a id="subsection-shifted-division-and-local-costs-extending-an-analytic-relation-from-one-cap"></a>

### (v) Extending an analytic relation from one cap

Let $\Omega$ be ${\mathbb D}$ or another cap in the other coordinate. Suppose $D_0$ is a column continuous on the closure of $\mathcal C_\xi(d)\times\Omega$, holomorphic inside, and $F D_0=0$. Write $b_0(w)=\sup_{z\in\mathcal C_\xi(d)}|D_0(z,w)|$. Choose a smooth cutoff $0\le\chi_\xi\le1$ equal to 1 on $|z-\xi|\le d/2$, zero on $|z-\xi|\ge 3d/4$, with gradient bounded by $C/d$.

There is a column $E_\xi D_0$ in the kernel of $F$, holomorphic on ${\mathbb D}\times\Omega$, continuous on the closure, with

<a id="equation-shifted-division-and-local-costs-extending-an-analytic-relation-from-one"></a>

$$
|E_\xi D_0-\sigma_\xi\chi_\xi D_0|
        \le C_\delta \exp(-c k d)\,|P_\xi(z)|\,b_0(w).
\tag{8.1.10}
$$

 Products with the cutoff are extended by zero.

**Slice inverses.** For each $\zeta\in{\overline{\mathbb D}}$, take a disk algebra column $Y_\zeta(w)$ solving $F(\zeta,w)Y_\zeta(w)=1$, of norm at most $C_\delta$ independent of length. One may use Treil–Wick, Theorem 0.1 [[46]](../references.md#ref-treil-wick) for the scalar target on the disk, followed by dilation and division by the pairing with $F(\zeta,\cdot)$. To make the choices continuous in $\zeta$, use a column at one point in a neighborhood, divide by its new pairing and use a continuous partition of unity on ${\overline{\mathbb D}}$. There is no requirement of holomorphy in this parameter.

Use contraction $D_F=\iota_F$ on bivectors, $D_F(a\wedge b)=(Fa)b-(Fb)a$, of norm at most $|F|$. The Cauchy transform

$$
A(z,w)=\int_{\mathcal C_\xi(d)}
 \frac{Q_\xi(\zeta)\,\partial_{\bar\zeta}\chi_\xi(\zeta)}
      {z-\zeta}\ (Y_\zeta(w)\wedge D_0(\zeta,w))\,dA(\zeta)
$$

 uses area divided by $\pi$.

<a id="subsection-shifted-division-and-local-costs-why-the-cost-is-linear-in-the-local-bound"></a>

### (vi) Why the cost is linear in the local bound

By [(8.1.9)](#equation-shifted-division-and-local-costs-a-positive-partition-using-the-spare-2), the bound for the gradient, and $\int_{|\zeta-\xi|\le d}|z-\zeta|^{-1}dA(\zeta)\le C d$,

$$
|A(z,w)|\le C_\delta e^{-c k d} b_0(w).
$$

 The transform is continuous through the boundary, by integrability of the kernel uniformly on small disks, and holomorphic in $w$. Set

$$
E_\xi D_0=P_\xi\big(Q_\xi\chi_\xi D_0-D_F A\big).
$$

 It is a relation since $FD_F=0$. In distributions, ${\partial_{\bar z}} A=Q_\xi({\partial_{\bar z}}\chi_\xi)Y_z\wedge D_0$. The identity $D_F(Y_z\wedge D_0)=D_0$ cancels the barred derivative of the first term. Thus $E_\xi D_0$ is holomorphic in both variables, and the last bound proves [(8.1.10)](#equation-shifted-division-and-local-costs-extending-an-analytic-relation-from-one). No derivative of a slice inverse has been used. $\square$

**Two caps.** Use $s=z^k w^j$ and $R_0=\min(kd,je)\ge100$. Use the preceding construction with $j,e$ in the other coordinate, indexing its weights by $\eta$. For $x=(\xi,\eta)$ set

$$
W_x=W_\xi W_\eta,\quad
      Z_x=(W_\xi+V_\xi)(W_\eta+V_\eta),\quad
      \sigma_x=\sigma_\xi\sigma_\eta,\quad
      \chi_x=\chi_\xi\chi_\eta .
$$

 Then $\sum W_x=1,\ \sum Z_x=4$ on $\mathbb T^2$. Given a relation $D_0$ on $U_x(d,e)$, extend first in $z$ by [(8.1.10)](#equation-shifted-division-and-local-costs-extending-an-analytic-relation-from-one), keeping the cap in $w$, then in $w$. The resulting relation $E_xD_0$ on the full bidisk satisfies on the torus

<a id="equation-shifted-division-and-local-costs-why-the-cost-is-linear-in"></a>

$$
|E_xD_0-\sigma_x\chi_x D_0|
        \le C_\delta e^{-cR_0} Z_x {\left\|D_0\right\|_{\infty}}.
\tag{8.1.11}
$$

 For fixed $z\in{\mathbb T}$ the first extension has the uniform bound

$$
(W_\xi+C_\delta e^{-c k d}V_\xi){\left\|D_0\right\|_{\infty}}
$$

 in the other cap. Use this as the slice bound in the second application and multiply the first error by at most $W_\eta$.

<a id="subsection-shifted-division-and-local-costs-the-localized-costs-must-carry-the-global-cost"></a>

### (vii) The localized costs must carry the global cost

<a id="theorem-the-localized-costs-must-carry-the-global-cost"></a>

#### Theorem 8.1.3.

 Keep $p=rs,\ M={\mathfrak c}(p),\ L={\mathfrak c}(r)$, with $s=z^k w^j$ as in [§8.1(vi)](#subsection-shifted-division-and-local-costs-why-the-cost-is-linear-in-the-local-bound). Define

$$
B_x=\mathfrak c_{U_x(d,e)}(r),\quad
           \alpha_x=\int W_x\,d\mu,\quad \beta_x=\int Z_x\,d\mu .
$$

 In particular $B_x\le L$, and the $\alpha_x$ are probabilities. With $\gamma$ as in [(8.1.4)](#equation-shifted-division-and-local-costs-two-right-sides-differing-by-an-2) one has

<a id="equation-shifted-division-and-local-costs-the-localized-costs-must-carry-the"></a>

$$
0\le\alpha_x(L-B_x)
    \le \int W_x(L-{\operatorname{Re}}\gamma)\,d\mu+
                             C_\delta L e^{-cR_0}\beta_x .
\tag{8.1.12}
$$

 In particular

<a id="equation-shifted-division-and-local-costs-the-localized-costs-must-carry-the-2"></a>

$$
\boxed{\quad M\le\sum_x\alpha_x B_x+C_\delta L e^{-c R_0}.\quad}
\tag{8.1.13}
$$

 If just the first coordinate is localized, the same statements hold with $s=z^k,\ R_0=kd$, $U_\xi=\mathcal C_\xi(d)\times{\mathbb D}$, and $Z_\xi=W_\xi+V_\xi$. The reversed version holds as well.

**Proof.** Take $H\in A^m$ solving $FH=r$ of norm $\le L+\varepsilon$, and a local solution $G_x$ of the same equation with norm at most $B_x+\varepsilon$ and continuous up to the boundary of the patch. For this last choice start with a near minimizer. Contract both convex domains about interior points, so the contracted closures are compactly contained in the original domains. The residual tends uniformly to zero by uniform continuity of $r,F$ and boundedness of the chosen column. Repair it by a fixed algebra solution for 1. This proves the assertion for arbitrarily small $\varepsilon>0$.

The difference $G_x-H$ is a relation on the patch. Hence

$$
Y_x=\sigma_x H+E_x(G_x-H)
$$

 is an algebra column solving $F Y_x=r\sigma_x$. The estimate for its pairing with the norming functional is given in [§8.1(viii)](#subsection-shifted-division-and-local-costs-comparing-the-analytic-column-with-the-cutoff).

<a id="subsection-shifted-division-and-local-costs-comparing-the-analytic-column-with-the-cutoff"></a>

### (viii) Comparing the analytic column with the cutoff

On the torus, [(8.1.11)](#equation-shifted-division-and-local-costs-why-the-cost-is-linear-in) gives

$$
\left|Y_x-\sigma_x\big((1-\chi_x)H+\chi_x G_x\big)\right|
         \le C_\delta (L+\varepsilon)e^{-cR_0} Z_x .
$$

 On the set where $1-\chi_x\ne0$, at least one coordinate satisfies the hypothesis of [(8.1.9)](#equation-shifted-division-and-local-costs-a-positive-partition-using-the-spare-2). Thus $W_x\le C e^{-cR_0} Z_x$ there. We obtain

<a id="equation-shifted-division-and-local-costs-comparing-the-analytic-column-with-the"></a>

$$
|Y_x|\le W_x(B_x+\varepsilon)
                         +C_\delta (L+\varepsilon)e^{-cR_0}Z_x .
\tag{8.1.14}
$$

 By construction $\Lambda(Y_x)=\Lambda(\sigma_x H)$. The latter is independent of the solution chosen for $r$, since $\sigma_x$ is analytic. Using $U_j$ from [(8.1.4)](#equation-shifted-division-and-local-costs-two-right-sides-differing-by-an-2) instead of $H$, and $\sigma_x=s W_x$ on the torus, gives

$$
\Lambda(Y_x)=\int W_x\gamma\,d\mu .
$$

 Take real parts, integrate [(8.1.14)](#equation-shifted-division-and-local-costs-comparing-the-analytic-column-with-the) against $\mu$, and let $\varepsilon$ decrease to zero. This gives [(8.1.12)](#equation-shifted-division-and-local-costs-the-localized-costs-must-carry-the). Sum, using [(8.1.4)](#equation-shifted-division-and-local-costs-two-right-sides-differing-by-an-2) and $\sum\beta_x=4$, to get [(8.1.13)](#equation-shifted-division-and-local-costs-the-localized-costs-must-carry-the-2). In one coordinate use [(8.1.10)](#equation-shifted-division-and-local-costs-extending-an-analytic-relation-from-one) in place of [(8.1.11)](#equation-shifted-division-and-local-costs-why-the-cost-is-linear-in). $\square$

**Consequences for a probability.** With law $\alpha$ on the centers, for $0<t<1$,

<a id="equation-shifted-division-and-local-costs-comparing-the-analytic-column-with-the-2"></a>

$$
\Pr\{B_x\le(1-t)L\}
            \le \frac{1-M/L+C_\delta e^{-cR_0}}{t}.
\tag{8.1.15}
$$

 This follows by averaging $1-B_x/L$. Taking the local cost for 1 in place of $B_x$ only makes this event smaller when ${\left\|r\right\|_{\infty}}\le1$.

The first error in [(8.1.12)](#equation-shifted-division-and-local-costs-the-localized-costs-must-carry-the) is nonnegative. Its sum over any subfamily is at most $L-M$, even if the subfamily was chosen by inspecting all the costs. The two errors have different sources. Changing the right side accounts for $L-M$, while the exponential term is the error in extending a relation from a cap.

<a id="subsection-shifted-division-and-local-costs-removing-half-the-powers"></a>

### (ix) Removing half the powers

For any $a=\lfloor n/2\rfloor$ we have

<a id="equation-shifted-division-and-local-costs-removing-half-the-powers"></a>

$$
M_{a,l}\le C_\delta M_{n,l}.
\tag{8.1.16}
$$

 The same estimate holds for the second exponent. Here is a direct proof using the slice correction again.

Suppose $n\ge1$ and choose $FG=z^n w^l$ with ${\left\|G\right\|_{\infty}}\le 2M_{n,l}$. Let $\chi(z)$ be a smooth radial cutoff equal to one for $1-|z|\ge 1/(2n)$, zero for $1-|z|\le1/(4n)$, with gradient at most $C n$. On a neighborhood of its support in ${\mathbb D}$ take a column $Y(z,w)$ such that

$$
FY=1,\quad |Y|\le C_\delta,\quad |{\partial_{\bar z}} Y|\le C_\delta n ,
$$

 smooth in $z$ and holomorphic in $w$.

To obtain $Y$, take a net of separation $c_\delta/n$ on $1-|z|\ge 1/(4n)$, maximal for inclusion. At each center take a disk inverse in $w$. The row derivative in $z$ is $O(n)$ on $1-|z|\ge1/(8n)$, by Cauchy's estimate. Thus on disks of twice the net radius the original slice column has pairing within $1/2$ of 1 for small enough $c_\delta$. Divide by the new pairing and join by a smooth partition. One may normalize scaled smooth bumps equal to one on the net disks and zero outside the doubled disks. Bounded overlap gives the required derivative bound.

Define

$$
B=\chi z^a w^l Y+(1-\chi)z^{a-n}G .
$$

 The second term is set to zero near zero. It is bounded by $C M_{n,l}$, since $|z|^{-n}\le(1-1/(2n))^{-n}\le2$ where it occurs. Thus $FB=z^a w^l$, and

<a id="equation-shifted-division-and-local-costs-removing-half-the-powers-2"></a>

$$
|B|\le C_\delta M_{n,l},\qquad
       |{\partial_{\bar z}} B|\le C_\delta M_{n,l}\,n e^{-n(1-|z|)/3}.
\tag{8.1.17}
$$

 Use $M_{n,l}\ge1$, and $a\ge n/3$ for $n\ge2$. The case $n=1$ costs only a constant.

<a id="subsection-shifted-division-and-local-costs-the-boundary-layer-has-bounded-cost"></a>

### (x) The boundary layer has bounded cost

With $Y_\zeta$ a slice inverse as in [§8.1(v)](#subsection-shifted-division-and-local-costs-extending-an-analytic-relation-from-one-cap), put

$$
A_0(z,w)=\int_{\mathbb D}
     \frac{1-|\zeta|^2}{(z-\zeta)(1-\bar\zeta z)}
       \big(Y_\zeta(w)\wedge\partial_{\bar\zeta}B(\zeta,w)\big)
                                                       \,dA(\zeta).
$$

 The multiplier of $1/(z-\zeta)$ is analytic in $z$ and equals 1 at $\zeta$. Since $F{\partial_{\bar z}} B=0$, the same calculation as in [(8.1.10)](#equation-shifted-division-and-local-costs-extending-an-analytic-relation-from-one) gives a holomorphic solution $B-D_F A_0$ for $z^a w^l$.

**The estimate.** The absolute kernel integrated against $n e^{-n(1-|\zeta|)/3}\,dA(\zeta)$ is uniformly bounded. Indeed write $u=|\zeta|,\ v=|z|$. For $u\le3/4$ the density is bounded and the kernel is at most $2/|z-\zeta|$. For $u>3/4,\ v<1/2$ the kernel is bounded and the density has bounded integral.

For $u,v\ge1/2$, put $a_0=|u-v|$, $d_0=1-u$. The two denominator factors are bounded below by absolute multiples of $a_0+|\theta|$ and $d_0+|\theta|$, respectively, where $\theta\in[-\pi,\pi]$ is the angle difference. The angular integral for $a_0>0$ is bounded by

$$
C\int_0^\pi\frac{d_0\,dy}{(a_0+y)(d_0+y)}
                \le C\big(1+\log(1+d_0/a_0)\big)
$$

 by splitting at $d_0$. Set $t=n(1-u)$ and $x=n(1-v)$. It remains to bound

$$
C\int_0^\infty e^{-t/3}
                       \big(1+\log(1+t/|t-x|)\big)\,dt .
$$

 Use the upper bound $\log(1+t)+\max(0,-\log|t-x|)$ for the logarithm. The positive part of the negative logarithm has integral at most two. This proves the estimate and [(8.1.16)](#equation-shifted-division-and-local-costs-removing-half-the-powers) by [(8.1.17)](#equation-shifted-division-and-local-costs-removing-half-the-powers-2). $\square$

<a id="subsection-shifted-division-and-local-costs-a-coefficient-tending-to-one"></a>

### (xi) A coefficient tending to one

Let $a=\lfloor n/2\rfloor$, $b=\lfloor l/2\rfloor$. In [(8.1.13)](#equation-shifted-division-and-local-costs-the-localized-costs-must-carry-the-2) use $r=z^a w^b,\ k=n-a,\ j=l-b$. Then $R_0\ge R/2$, and [(8.1.16)](#equation-shifted-division-and-local-costs-removing-half-the-powers) gives $L=M_{a,b}\le C_\delta M_{n,l}$. As $B_x\le\mathfrak c_{U_x(d,e)}(1)$, we have

<a id="equation-shifted-division-and-local-costs-a-coefficient-tending-to-one"></a>

$$
(1-C_\delta e^{-c R})M_{n,l}
                    \le\sum_x\alpha_x\mathfrak c_{U_x(d,e)}(1).
\tag{8.1.18}
$$

 Adjust the absolute exponent and the constants as necessary. For large enough $R$ this proves [(8.1.2)](#equation-shifted-division-and-local-costs-2) for rows in $A$. The same argument works with $l=0$ if only $z$ is localized, using $R=nd$ and the corresponding one-coordinate patches.

**Bounded holomorphic data.** For $0<\rho<1$ use $F_\rho=F(\rho z,\rho w)$ and radii $d/2,e/2$. If $1-\rho<\min(d,e)/2$, every such patch dilates into the original patch of the same center and radii $d,e$. A bounded local solution for 1 therefore gives one for $F_\rho$ with no increase of norm. Use [(8.1.2)](#equation-shifted-division-and-local-costs-2) for $F_\rho$ and a normal limit as $\rho\uparrow1$ to get [(8.1.2)](#equation-shifted-division-and-local-costs-2) for $F$, changing $c$ and $C_\delta$. When the supremum is infinite the inequality is automatic. The one-coordinate proof has the same form.

This argument requires no preexisting global solution for the original row. The reference column in the proof of [(8.1.14)](#equation-shifted-division-and-local-costs-comparing-the-analytic-column-with-the) is used for the dilated data only. The absorption in [(8.1.18)](#equation-shifted-division-and-local-costs-a-coefficient-tending-to-one) precedes the normal limit.

**An implication in the reverse direction.** For $0<d,e<1$, division by $z^nw^l$ inside a patch gives

<a id="equation-shifted-division-and-local-costs-a-coefficient-tending-to-one-2"></a>

$$
\sup_x\mathfrak c_{U_x(d,e)}(1)
                 \le(1-d)^{-n}(1-e)^{-l}M_{n,l}.
\tag{8.1.19}
$$

 In particular even a single finite shifted cost gives a finite uniform local bound on every fixed family with these radii.

<a id="subsection-shifted-division-and-local-costs-an-exact-limit-including-the-infinite-case"></a>

### (xii) An exact limit, including the infinite case

Write $b(x)=\inf_{d,e>0}\mathfrak c_{U_x(d,e)}(1)$. For any real $D>b(x)$, a patch at $x$ has cost below $D$. Patches of half its radii at nearby centers are contained in it. Hence $b$ is upper semicontinuous and attains its maximum on the torus, allowing $+\infty$.

By [(8.1.19)](#equation-shifted-division-and-local-costs-a-coefficient-tending-to-one-2), $\max b\le M_{n,l}$ for each $n,l$, letting both radii decrease to zero for these fixed exponents. If $\max b$ is finite and $D>\max b$, compactness and the half-radius observation give fixed positive radii $d,e\le1$ such that every patch has cost at most $D$. Use [(8.1.2)](#equation-shifted-division-and-local-costs-2) and take $\min(n,l)\to\infty$, then let $D\downarrow\max b$. This proves [(8.1.1)](#equation-shifted-division-and-local-costs). The infinite case follows from the lower bound alone. The one-coordinate version is

<a id="equation-shifted-division-and-local-costs-an-exact-limit-including-the-infinite"></a>

$$
\lim_{n\to\infty}M_{n,0}=
          \max_{\xi\in{\mathbb T}}\inf_{d>0}
                     \mathfrak c_{\mathcal C_\xi(d)\times{\mathbb D}}(1).
\tag{8.1.20}
$$

**Removing a fixed finite shift.** Suppose $FG=z^n w^l$ has a bounded solution. If $n>0$, take a disk inverse $Y(w)$ of $F(0,w)$ and write $1-FY=z a$ with $a$ bounded holomorphic, by Schwarz's lemma in the first coordinate. Then

$$
F\left(w^l Y\sum_{i=0}^{n-1}(z a)^i+a^n G\right)=w^l .
$$

 Do the same in $w$ when $l>0$. This proves finiteness of the cost for 1. It does not give a uniform bound as the exponents vary. This finishes [Theorem 8.1.1](#theorem-shifted-division-and-local-costs). $\square$

**Boundary continuity as a check.** If $F\in A^m$, then $b(x)=1/|F(x)|$. At $x$ use the constant column $F(x)^*/|F(x)|^2$ divided by its varying pairing with $F$, and take small patches. Pointwise Cauchy–Schwarz gives the opposite bound.

<a id="subsection-shifted-division-and-local-costs-one-corner-retains-every-shifted-cost"></a>

### (xiii) One corner retains every shifted cost

Here write $\mathfrak c^F$ when several rows are involved. Set

$$
S(z,w)=\exp\left(-\frac{1+zw}{1-zw}\right).
$$

 We use the rescaling from [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices) for this fixed generator. There is a holomorphic self-map $P$ of the disk such that, for every row $F$ as in [§8.1](#section-shifted-division-and-local-costs), the row

$$
\widetilde F=(S,F(P(z),P(w)))
$$

 satisfies, for every $d,e>0$ and all $n,l\ge0$,

<a id="equation-shifted-division-and-local-costs-one-corner-retains-every-shifted-cost"></a>

$$
\boxed{\quad
  \mathfrak c^{\widetilde F}_{U_{(1,1)}(d,e)}(z^n w^l)
     =\mathfrak c^{\widetilde F}(z^n w^l)=\mathfrak c^F(1) .
       \quad}
\tag{8.1.21}
$$

 The equalities also hold when the monomial is replaced by any $a\in A$ with ${\left\|a\right\|_{\infty}}=|a(1,1)|=1$. The upper bound on the norm of $\widetilde F$ is $\sqrt2$ in this formula. One can divide the row by $\sqrt2$ to apply the normalized results, multiplying its costs by $\sqrt2$.

**Construction.** Take $r_i=2^{-2^i},\ b_i=(1-r_i)/(1+r_i)$, $d_0=1,\ d_i=\sqrt{r_i r_{i+1}}$, for $i\ge1$. Put $\phi_i(u)=(b_i+u)/(1+b_i u)$. With $v=(1-z)/(1+z)$ define

$$
X_i(z)=\frac{v}{v+d_i}-\frac{v}{v+d_{i-1}},\qquad
                 P(z)=\sum_{i\ge1} X_i(z)^2\phi_i^{-1}(z).
$$

 For $a=d_i<b=d_{i-1}$, the reciprocal of $X_i$ is $(v+a+b+ab/v)/(b-a)$, whose real part is at least one. Hence $|X_i|^2\le{\operatorname{Re}} X_i$. Telescoping gives $\sum |X_i|^2\le1$, with the tails tending to zero locally uniformly. This proves holomorphy and $|P(z)|<1$, since each term uses a point of the open disk.

<a id="subsection-shifted-division-and-local-costs-taking-the-limit-inside-an-arbitrary-patch"></a>

### (xiv) Taking the limit inside an arbitrary patch

At $b_i$ we have $v=r_i$, and $d_i/r_i\to0,\ r_i/d_{i-1}\to0$. Thus $X_i(b_i)\to1$. The maximum principle and normal families give $X_i\circ\phi_i\to1$ locally uniformly. The bound on the sum of squares gives

$$
P\circ\phi_i\longrightarrow{\mathrm{id}}
                       \quad\text{locally uniformly}.
$$

 The positive harmonic function ${\operatorname{Re}}((1+\phi_i(u)\phi_i(v))/(1-\phi_i(u)\phi_i(v)))$ in each variable tends to infinity at the origin, since $(1+b_i^2)/(1-b_i^2)\to\infty$. Apply Harnack's inequality successively in the two disks. Consequently $S(\phi_i(u),\phi_i(v))\to0$ locally uniformly.

A bounded column for $F$ and 1 gives a column for $\widetilde F$ and $a$ by composition, multiplication by $a$, and inserting zero in the first position. Conversely let a bounded column solve the latter equation on the stated patch. Pull back by $(\phi_i,\phi_i)$. The domains eventually contain each compact subbidisk, as $\phi_i\to1$ locally uniformly. Take a normal limit on an exhaustion. The first term vanishes, and the other terms give a solution for $F$ with right side $a(1,1)$. Division by that constant preserves the norm. This proves [(8.1.21)](#equation-shifted-division-and-local-costs-one-corner-retains-every-shifted-cost), also when no bounded solution exists. $\square$

<a id="open-problem-local-division-on-products-of-caps"></a>

#### Open problem 8.1.4. Local division on products of caps

 The full qualitative bidisk theorem would follow if, for every such $\widetilde F$, a bounded solution for 1 existed on *some* product of caps at $(1,1)$. This statement does not prescribe either cap radius or a solution bound. Even solvability for just one of the monomials on one such product suffices, by [(8.1.21)](#equation-shifted-division-and-local-costs-one-corner-retains-every-shifted-cost). The upper estimate [(8.1.2)](#equation-shifted-division-and-local-costs-2) converts local solutions into a global shifted solution with small relative loss. It supplies no local solution at this corner when $\mathfrak c^F(1)$ is unknown.

<a id="section-analytic-slices-with-prescribed-values"></a>

## 8.2. Analytic slices with prescribed values

The affine line of inverses of a pair suggests continuing a disk solution in the transverse variable. Prescribing that solution can obstruct continuation with the desired bounds. The local criterion specifies admissible domains in the inverse lines and tests analytic disks by first derivatives.

Suppose $F=(f_1,f_2)$ is holomorphic on $\mathbb D^2$ with $0<\delta\le |F|\le1$. Can we find a bounded holomorphic column $G$ with $FG=1$? One approach chooses an inverse on the first disk and then continues it through the second variable. How freely can the initial inverse be chosen?

**An explicit obstruction.** Even for $F=(1,w+t)$, using the usual balls centered at the shortest inverse, an admissible bounded analytic column at $t=0$ need not continue for any positive radius in $t$. On $|t|<r$ the extra room needed in the radius can be of order at least $r$. This row has a constant inverse.

<a id="criterion-a-local-criterion-for-pairs"></a>

#### Criterion 8.2.1. A local criterion for pairs

 We allow the admissible set in each affine line of inverses to be a smoothly varying closed Jordan domain. We obtain a necessary and sufficient condition for a bounded inverse on a simply connected base. The condition only asks for first derivatives on a particular class of analytic disks. The proof turns the derivatives into commuting holomorphic vector fields.

**No rule based only on the row value.** No such family depending only on $a=F(x)$ can pass the local tests for all rows in a shell of $\mathbb C^2$. Even one polynomial row with a polynomial inverse can force this obstruction. [§8.2(xii)](#subsection-analytic-slices-with-prescribed-values-keeping-the-obstruction-near-one-corner) puts the same example inside every small level of the fixed singular function from [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices).

These results concern a proposed lifting method. The general existence of a bounded inverse remains unsettled here.

<a id="subsection-analytic-slices-with-prescribed-values-a-solution-that-cannot-be-continued"></a>

### (i) A solution that cannot be continued

For a nonzero row $a\in\mathbb C^2$ write $p_a=a^*/|a|^2$. Consider the balls used in [§18.1](selection-composition-and-retractions.md#section-holomorphic-selection),

<a id="equation-analytic-slices-with-prescribed-values-a-solution-that-cannot-be-continued"></a>

$$
ag=1,\qquad |g-p_a|\le M |a|\sqrt{1+|a|^2},\qquad M\ge1.
\tag{8.2.1}
$$

 Here $|\cdot|$ is the Euclidean norm. For one disk, one can prescribe a single allowed value at one point when $M$ is sufficiently large in terms of the row bounds. We test prescription on a whole disk.

Take $F=(1,x)$, $x=w+t$, $|w|<1,\ |t|<1/4$. These data have $1\le |F|\le2$ and may be scaled by a constant with the corresponding scaling of the sets. Write

$$
G=(1-xh,h)^{\mathsf T},\quad s=1+|x|^2,\quad
  u=h-\bar x/s,\qquad R(s)=M\sqrt{1+s}.
$$

 The constraint is $|u|\le R(s)$. Let

<a id="equation-analytic-slices-with-prescribed-values-a-solution-that-cannot-be-continued-2"></a>

$$
L=M\sqrt3,\quad b=1/(2L),\quad
 B(w)=\frac{w^{24}-b}{1-bw^{24}},\quad
 h_0(w)=L\,\frac{B(w)+b}{w}
       =L\frac{(1-b^2)w^{23}}{1-bw^{24}}.
\tag{8.2.2}
$$

 Use $h_0$ at $t=0$. On ${\mathbb T}$ we have $u_0=LB(w)/w$ and $|u_0|=L$.

<a id="theorem-a-solution-that-cannot-be-continued"></a>

#### Theorem 8.2.2.

 This initial column satisfies [(8.2.1)](#equation-analytic-slices-with-prescribed-values-a-solution-that-cannot-be-continued) throughout the disk. If $0<r\le1/4$ and a holomorphic $h(t,w)$ with $h(0,w)=h_0(w)$ satisfies

$$
|u|\le R(s)+e\qquad (|t|<r,\ |w|<1)
$$

 with $e\ge0$, then $e\ge c\min(r,1/M)$ for an absolute constant $c>0$. In particular $e=0$ is impossible.

<a id="subsection-analytic-slices-with-prescribed-values-one-negative-fourier-coefficient"></a>

### (ii) One negative Fourier coefficient

For $v=|w|\le0.9$ we have

$$
|u_0|\le L\,0.9^{23}/(1-b)+1/2<M\sqrt2.
$$

 For $0.9\le v<1$,

$$
w u_0=LB(w)+\frac{1-v^2}{2(1+v^2)},\qquad
  1-|B(w)|\ge\frac{1-b}{1+b}(1-v^{24})\ge 3(1-v).
$$

 For the last bound use the first ten terms of the geometric sum and $b<0.29$. The mean value theorem gives $L-vR(1+v^2)\le(4L/3)(1-v)$. Since $3L>4L/3+1$, these estimates prove [(8.2.1)](#equation-analytic-slices-with-prescribed-values-a-solution-that-cannot-be-continued) inside.

If there were an exact continuation, differentiating the contact condition $|u|^2=R(s)^2$ in $t$ at zero on $|w|=1$ would give

<a id="equation-analytic-slices-with-prescribed-values-one-negative-fourier-coefficient"></a>

$$
\partial_t h(0,w)
       =-\bar w^2/4+u_0^2/(4L^2)+\bar w u_0/3=:D(w).
\tag{8.2.3}
$$

 Indeed the two sides of the constraint touch at a maximum of their difference. At zero, $u_t=h_t+\bar w^2/4,\ (\bar u)_t=-1/4$ and $\partial_t R^2=M^2\bar w$. Since $u_0=h_0-\bar w/2$ on the circle, the coefficient at $-2$ of $D$ is

<a id="equation-analytic-slices-with-prescribed-values-one-negative-fourier-coefficient-2"></a>

$$
-1/4+1/(16L^2)-1/6<-1/3.
\tag{8.2.4}
$$

 The derivative of a bounded holomorphic family must have zero coefficient there.

**Boundary justification.** The constraint bounds $h$ on the whole product. Expand in $t$, take radial limits in $w$ of the countably many coefficients and use the Cauchy bounds on each smaller $t$-disk. For almost every $w\in{\mathbb T}$, this gives a holomorphic boundary family for all $|t|<r$ satisfying the constraint. This also justifies [(8.2.3)](#equation-analytic-slices-with-prescribed-values-one-negative-fourier-coefficient) for $e=0$.

<a id="subsection-analytic-slices-with-prescribed-values-a-lower-bound-linear-in-the-radius"></a>

### (iii) A lower bound linear in the radius

For the relaxed inequality use the supporting functional at $u_0$. At almost every $w\in{\mathbb T}$, put $p=\bar u_0/L$. Then $|p|=1$ and

$$
{\operatorname{Re}}\big(p(h(t,w)-h_0(w))\big)
     \le e+R(1+|w+t|^2)-L
             +{\operatorname{Re}}\left(p\left(\frac{\bar w+\bar t}{1+|w+t|^2}
                                      -\frac{\bar w}{2}\right)\right).
$$

 The right side, except for $e$, is a smooth real function vanishing at zero. Its linear part is ${\operatorname{Re}}(pD(w)t)$, as is also seen by differentiating the supporting line. Its second derivatives are bounded by $C M$ on $|t|\le1/4$. Thus for every $0<r'<r$,

$$
{\operatorname{Re}}\big(p(h(t,w)-h_0(w)-D(w)t)\big)
                                   \le e+C M(r')^2,\quad |t|=r'.
$$

 Subtract the left side from this constant to get a nonnegative function of mean $e+C M(r')^2$. Bound its first Fourier coefficient by the mean to obtain

<a id="equation-analytic-slices-with-prescribed-values-a-lower-bound-linear-in-the"></a>

$$
|h_t(0,w)-D(w)|\le 2e/r'+2CMr'.
\tag{8.2.5}
$$

 Taking the coefficient at $-2$ and using [(8.2.4)](#equation-analytic-slices-with-prescribed-values-one-negative-fourier-coefficient-2), choose $r'=\min(r/2,1/(24(C+1)M))$. This gives the claimed lower bound. $\square$

**Why this matters.** Successively exposing two groups of circle variables permits one to solve a single disk problem through any given point in a ball such as [(8.2.1)](#equation-analytic-slices-with-prescribed-values-a-solution-that-cannot-be-continued). After one group has been exposed, the prescribed object can be an entire analytic function. The example shows that a proof must use more information about the allowed functions if it is to keep exactly the same constraint. Enlarging the bound at each of an arbitrary number of small steps can accumulate a loss.

<a id="subsection-analytic-slices-with-prescribed-values-a-test-on-small-affine-disks"></a>

### (iv) A test on small affine disks

Let $\Omega\subset\mathbb C^d$ be a domain and $F$ a nowhere zero holomorphic row of length two. Put

$$
\mathcal L_x=\{g\in\mathbb C^2:F(x)g=1\}.
$$

 Locally choose a holomorphic affine coordinate $h$ on each line, for instance $h=g_2$ if $f_1\ne0$. On overlaps the coordinates change by holomorphic affine maps with nonzero linear part.

Let $K_x\subset\mathcal L_x$ be closed bounded Jordan domains with nonempty interiors and smooth boundaries. We assume a smooth family. In local coordinates near each base point the boundaries admit jointly $C^\infty$ regular parametrizations by the circle, and near them we write $K_x=\{\rho(x,h)\le0\}$ with real smooth $\rho$ and $\rho_h\ne0$ on the boundary. Closures over compact subsets of a coordinate neighborhood are compact. Round disks and smoothly varying strictly convex bodies with regular boundaries are examples.

For an affine disk $x(w)=x_0+w b$ in a small chart consider holomorphic functions smooth $h(w)$ up to the circle with

<a id="equation-analytic-slices-with-prescribed-values-a-test-on-small-affine-disks"></a>

$$
h(w)\in K_{x(w)}\quad (w\in{\overline{\mathbb D}}),\qquad
  h(w)\in\partial K_{x(w)}\quad (w\in{\mathbb T}).
\tag{8.2.6}
$$

 In [(8.2.6)](#equation-analytic-slices-with-prescribed-values-a-test-on-small-affine-disks), smoothness up to the boundary will mean $C^2$. Allow $b=0$.

**Differential test.** For each coordinate $j$ require that

<a id="equation-analytic-slices-with-prescribed-values-a-test-on-small-affine-disks-2"></a>

$$
A_j(x(w),h(w)),\qquad A_j=-\rho_{x_j}/\rho_h,
\tag{8.2.7}
$$

 have zero strictly negative Fourier coefficients on ${\mathbb T}$. Require this locally for all sufficiently small $b$ and all disks [(8.2.6)](#equation-analytic-slices-with-prescribed-values-a-test-on-small-affine-disks). Here derivatives of $\rho$ are Wirtinger derivatives. Multiplying $\rho$ by a smooth positive factor does not affect the quotient on the boundary.

<a id="subsection-analytic-slices-with-prescribed-values-from-infinitesimal-data-to-sections"></a>

### (v) From infinitesimal data to sections

The test is necessary if one can continue each disk [(8.2.6)](#equation-analytic-slices-with-prescribed-values-a-test-on-small-affine-disks) to a holomorphic family $H(t,w)$ with

$$
H(0,w)=h(w),\qquad H(t,w)\in K_{x(w)+t e_j}
                   \quad (|w|<1,\ |t|<r)
$$

 for some $r>0$ allowed to depend on the disk and $j$. Indeed local boundedness gives the same boundary argument as in [§8.2(ii)](#subsection-analytic-slices-with-prescribed-values-one-negative-fourier-coefficient). At contact, $\rho_{x_j}+\rho_h H_t=0$, so [(8.2.7)](#equation-analytic-slices-with-prescribed-values-a-test-on-small-affine-disks-2) gives the trace of the bounded analytic function $H_t(0,\cdot)$. The transformation rule under $k=\psi(x,h)$ is

<a id="equation-analytic-slices-with-prescribed-values-from-infinitesimal-data-to-sections"></a>

$$
A_j^{\,k}=\psi_{x_j}+\psi_h A_j^{\,h},
\tag{8.2.8}
$$

 by the chain rule. Thus the test is independent of coordinates.

<a id="theorem-from-infinitesimal-data-to-sections"></a>

#### Theorem 8.2.3.

 Suppose the family passes the differential test. Locally its interiors can be identified holomorphically with a product of the base and a single plane domain, taking the boundaries smoothly to one another. If $\Omega$ is simply connected, an interior point of any one fiber extends to a holomorphic section taking values in the interiors throughout $\Omega$.

In particular, on a simply connected domain with $F$ bounded, a bounded holomorphic solution of $FG=1$ exists if and only if there exists a family passing [(8.2.7)](#equation-analytic-slices-with-prescribed-values-a-test-on-small-affine-disks-2) with $\sup_{x,\,g\in K_x}|g|<\infty$.

**The easy implication.** Given a bounded solution $Y$, use

$$
K_x=\{Y(x)+(-f_2(x),f_1(x))^{\mathsf T}u:|u|\le1\}.
$$

 The column multiplying $u$ never vanishes. In this coordinate every fiber is the closed unit disk and [(8.2.7)](#equation-analytic-slices-with-prescribed-values-a-test-on-small-affine-disks-2) is zero. The converse follows from the section assertion, which we now prove. The hard part of using this criterion for corona data is to obtain the family without knowing $Y$.

<a id="subsection-analytic-slices-with-prescribed-values-moving-the-boundary-of-a-disk"></a>

### (vi) Moving the boundary of a disk

Fix a chart, $x_0$ and an arbitrary interior point $h_*\in K_{x_0}^\circ$. Choose a conformal map $\phi:{\mathbb D}\to K_{x_0}^\circ$ with $\phi(0)=h_*$. By the Kellogg–Warschawski boundary regularity theorem it is smooth up to the circle and has nonzero derivative there. See C. Pommerenke, Boundary Behaviour of Conformal Maps [[38]](../references.md#ref-pommerenke), Chapter 3.

For small $p,b\in\mathbb C^d$ seek disks for $x(w)=x_0+p+w b$ in the form

<a id="equation-analytic-slices-with-prescribed-values-moving-the-boundary-of-a-disk"></a>

$$
h_{p,b}(w)=\phi(w)+w\phi'(w)k(w),\qquad {\operatorname{Im}} k(0)=0,
\tag{8.2.9}
$$

 where ${\operatorname{Im}}$ denotes imaginary part. On the circle impose $\rho(x_0+p+w b,h_{p,b}(w))=0$. The real derivative in $k$ at zero is

$$
k\longmapsto c(w){\operatorname{Re}} k(w),\qquad
     c(w)=2\rho_h(x_0,\phi(w))w\phi'(w)>0 .
$$

 The imaginary direction gives zero by differentiation along the circle. The radial derivative is positive by conformality and the defining function convention.

Use traces in the real Sobolev space $W^{l,2}({\mathbb T})$ for the equation and analytic traces in its complexification with the normalization in [(8.2.9)](#equation-analytic-slices-with-prescribed-values-moving-the-boundary-of-a-disk) for the input. Take integer $l\ge5$. The derivative is an isomorphism. Divide by $c$ and retain the mean and twice the positive frequencies. This inverse is bounded by the Fourier norm. The boundary equation is smooth on these spaces by the product rule, Taylor expansion and $W^{l,2}\subset C^{l-1}$ in one real dimension.

The implicit function theorem therefore gives [(8.2.9)](#equation-analytic-slices-with-prescribed-values-moving-the-boundary-of-a-disk), with smooth dependence on the real parameters. The disk is inside the fibers near the circle by persistence of the strict radial derivative. On the remaining compact subdisk use continuity. In particular [(8.2.6)](#equation-analytic-slices-with-prescribed-values-a-test-on-small-affine-disks) holds.

<a id="subsection-analytic-slices-with-prescribed-values-why-the-derivatives-are-holomorphic"></a>

### (vii) Why the derivatives are holomorphic

First apply [(8.2.7)](#equation-analytic-slices-with-prescribed-values-a-test-on-small-affine-disks-2) to disks with constant base. Each $A_j$ extends holomorphically to the fiber interior, by pulling its boundary values back by the conformal map and using the nonnegative Fourier series. Denote the extension by $A_j$ as well. These functions are smooth in the real variables up to the moving boundaries.

Indeed take $b=0$ in [(8.2.9)](#equation-analytic-slices-with-prescribed-values-moving-the-boundary-of-a-disk). The nearby maps $h_{p,0}$ are conformal maps onto the corresponding fibers. Their boundary curves are close in $C^1$ to the original parametrization, so they go once around the boundary. The argument principle gives bijectivity in the interior. Nonvanishing of the derivative persists on the closure. In these coordinates extend the smooth boundary functions by their nonnegative series. This gives the asserted regularity by the Sobolev estimates and inversion of the coordinate maps. One may use any larger $l$ in [(8.2.9)](#equation-analytic-slices-with-prescribed-values-moving-the-boundary-of-a-disk), with local uniqueness identifying the resulting maps on overlaps. Only finitely many derivatives are needed in what follows.

Now take $p=0,\ b=\lambda e_k$ in [(8.2.9)](#equation-analytic-slices-with-prescribed-values-moving-the-boundary-of-a-disk). Differentiate [(8.2.7)](#equation-analytic-slices-with-prescribed-values-a-test-on-small-affine-disks-2) in $\bar\lambda$ at zero. Since $A_j$ is holomorphic in the interior fiber variable, its derivative in $\bar h$ is zero also at the boundary by continuity. Thus

<a id="equation-analytic-slices-with-prescribed-values-why-the-derivatives-are-holomorphic"></a>

$$
\bar w\,(\partial_{\bar x_k}A_j)(x_0,\phi(w))
  +(\partial_h A_j)(x_0,\phi(w))
       \left.\partial_{\bar\lambda}h_{0,\lambda e_k}(w)
                                                \right|_{\lambda=0}
\tag{8.2.10}
$$

 has zero negative coefficients. Derivatives in this formula are limits from the interior, or one can first make a smooth local extension across the boundary.

The second term is analytic in $w$. The factor multiplying $\bar w$ is analytic in $w$ as well, by differentiation inside the fiber. The coefficient at $-1$ in [(8.2.10)](#equation-analytic-slices-with-prescribed-values-why-the-derivatives-are-holomorphic) is exactly

$$
(\partial_{\bar x_k}A_j)(x_0,h_*)=0 .
$$

 Since $x_0,h_*$ were arbitrary, all $A_j$ are jointly holomorphic in the interiors.

<a id="subsection-analytic-slices-with-prescribed-values-commutation-and-global-continuation"></a>

### (viii) Commutation and global continuation

Put

$$
X_j=\partial_{x_j}+A_j(x,h)\partial_h .
$$

 These vector fields are intrinsically defined by [(8.2.8)](#equation-analytic-slices-with-prescribed-values-from-infinitesimal-data-to-sections), which extends from the boundaries by uniqueness in each fiber. On the boundary, $X_j\rho=0$. Hence their brackets are also tangent. In coordinates

<a id="equation-analytic-slices-with-prescribed-values-commutation-and-global-continuation"></a>

$$
[X_j,X_k]=
  \left(\partial_{x_j}A_k-\partial_{x_k}A_j
        + A_j\partial_h A_k-A_k\partial_h A_j\right)\partial_h.
\tag{8.2.11}
$$

 The coefficient has to vanish at the boundary since $\rho_h\ne0$. It vanishes throughout each fiber by the maximum principle. This uses the fact that the fibers have complex dimension one.

For clarity, lift a short base path $x(s)$ by the equation

<a id="equation-analytic-slices-with-prescribed-values-commutation-and-global-continuation-2"></a>

$$
h'(s)=\sum_j A_j(x(s),h(s))x'_j(s).
\tag{8.2.12}
$$

 The real path equation preserves the boundary by tangency. Local existence and uniqueness in both directions keep interior points in the interior. Existence holds uniformly for short segments starting on the whole closed fiber by compactness and smoothness. Continuation along a piecewise smooth path follows by subdivision, using compactness over its image. Reversing a path gives the inverse map.

In a sufficiently small base box use successive coordinate segments. In the interior their flows are holomorphic in the initial value and the complex times. They commute by [(8.2.11)](#equation-analytic-slices-with-prescribed-values-commutation-and-global-continuation), so differentiation in any base coordinate gives the corresponding field. These maps give the asserted product coordinates. Uniqueness in [(8.2.12)](#equation-analytic-slices-with-prescribed-values-commutation-and-global-continuation-2) gives independence of paths within that box. The flows also extend smoothly to the closed fibers by the real equation.

Subdivide a path homotopy into such boxes to obtain independence under homotopy with fixed endpoints. On a simply connected base one thus gets a single section through the prescribed point, holomorphic by the local product description. $\square$

<a id="subsection-analytic-slices-with-prescribed-values-using-the-space-of-row-values"></a>

### (ix) Using the space of row values

Apply [Theorem 8.2.3](#theorem-from-infinitesimal-data-to-sections) to the tautological row $F(a)=a$ on

$$
\Omega=\{a\in\mathbb C^2:r_0<|a|<r_1\},\qquad 0<r_0<r_1 .
$$

<a id="theorem-using-the-space-of-row-values"></a>

#### Theorem 8.2.4.

 There is no smoothly varying family of closed Jordan domains in the affine lines $ag=1$ over this shell passing the differential test [(8.2.7)](#equation-analytic-slices-with-prescribed-values-a-test-on-small-affine-disks-2). This already holds without any common bound as $a$ approaches the edge of the shell.

**Proof.** The shell retracts onto a three-sphere and is simply connected. The section in [Theorem 8.2.3](#theorem-from-infinitesimal-data-to-sections) would give holomorphic functions $G_1,G_2$ on the shell with $a_1 G_1+a_2G_2=1$. Hartogs extension across the inner ball would give the same identity throughout the ball of radius $r_1$. Evaluation at zero is a contradiction. $\square$

**Which row tests are needed?** In particular no smooth choice of these sets depending only on the row value permits extension of *every* initial slice through small changes of the form

<a id="equation-analytic-slices-with-prescribed-values-using-the-space-of-row-values"></a>

$$
a(w,t)=a_0+w b+t e_j .
\tag{8.2.13}
$$

 Both $b$ and the parameter disk can be arbitrarily small. Each individual row in a sufficiently small chart has a simple bounded inverse, obtained by inverting one coordinate.

A choice of sets is allowed to depend on the point of the original domain in [Theorem 8.2.3](#theorem-from-infinitesimal-data-to-sections). The obstruction here concerns a prescription factoring through the row value. It explains why enlarging or reshaping the balls in [(8.2.1)](#equation-analytic-slices-with-prescribed-values-a-solution-that-cannot-be-continued) by a smooth pointwise rule cannot fix the problem exhibited by [(8.2.2)](#equation-analytic-slices-with-prescribed-values-a-solution-that-cannot-be-continued-2). Other possible methods include selecting only a subset of the initial analytic columns or imposing conditions involving several values on the disk.

<a id="subsection-analytic-slices-with-prescribed-values-covering-a-shell-by-inverse-charts"></a>

### (x) Covering a shell by inverse charts

We next realize all the local tests using a single row. For a holomorphic row $F$ on the bidisk we test changes of variables by holomorphic maps $(w,t)\mapsto Z(w,t)$ defined near ${\overline{\mathbb D}}\times\{0\}$ with values in the bidisk. We ask for the slice continuation on the rows $F\circ Z$ when they are of form [(8.2.13)](#equation-analytic-slices-with-prescribed-values-using-the-space-of-row-values).

<a id="theorem-covering-a-shell-by-inverse-charts"></a>

#### Theorem 8.2.5.

 There exists a polynomial pair $F$ with a polynomial inverse column and $0<\delta\le |F|\le1$ on the closed bidisk, such that this slice continuation is impossible for every smooth rule $a\mapsto K_a$ as in [§8.2(iv)](#subsection-analytic-slices-with-prescribed-values-a-test-on-small-affine-disks) defined on a neighborhood of its range.

**Construction.** For $1\le|a|\le2$ set

$$
A_a=\begin{pmatrix}
 a_1&a_2\\ -\bar a_2/|a|^2&\bar a_1/|a|^2
 \end{pmatrix},\quad
 U(s)=\begin{pmatrix}1&s\\0&1\end{pmatrix},\quad
 V(s)=\begin{pmatrix}1&0\\s&1\end{pmatrix}.
$$

 The first row of

$$
U(1)V(v)U(y-1) A_a
$$

 is $(1+v,\,y+v(y-1))A_a$. It equals $a$ at zero, and is biholomorphic on $|v|,|y|<1/2$ onto its image. Indeed recover $v$ from the first coordinate after undoing $A_a$, then use $y=(b_2+v)/(1+v)$ for the second entry $b_2$ after the same operation.

Use compactness to select finitely many $a_j$ so that the images for $|v|,|y|<1/4$ cover $1\le|a|\le2$. Choose disjoint closed disks $|z-z_j|\le d_j$ inside ${\mathbb D}$. On disk $j$ use $v=(z-z_j)/d_j$ and the constant matrix $A_{a_j}$. We will approximate this collection by one polynomial matrix of determinant one.

<a id="subsection-analytic-slices-with-prescribed-values-keeping-the-determinant-equal-to-one"></a>

### (xi) Keeping the determinant equal to one

Each $A_{a_j}$ is a product $V(-c)U(s)V(b)U(t)$ with scalar coefficients. Choose $c$ so that the lower left entry $b$ of $V(c)A_{a_j}$ is nonzero. For that matrix with diagonal entries $d,e$, take $s=(d-1)/b,\ t=(e-1)/b$. The last entry is forced by the determinant.

By Runge approximation on the finite union of disjoint closed disks, approximate each of $v,c,s,b,t$ by one polynomial in $z$, denoted by a tilde. Form

$$
P(z,y)=U(1)V(\tilde v)U(y-1)
                         V(-\tilde c)U(\tilde s)V(\tilde b)U(\tilde t).
$$

 This matrix has determinant one identically. Its first row $F_0$ has the first column of $P^{-1}$ as a polynomial inverse. The approximation is uniform for $|y|\le1/2$, and includes the first derivatives on smaller disks by Cauchy's estimates.

**Preserving the covering.** On chart $j$, use the inverse of the original row to express the approximating row as $x\mapsto x+E_j(x)$ on $|v|,|y|\le 3/8$ in the two original local variables. More explicitly this is the original inverse applied to $F_0(z_j+d_j v,y)$. It is defined there for close enough approximation. Make $|E_j|_\infty<1/16$ in maximum norm and $\|DE_j\|<1/2$. For any target in the closed $1/4$ box, subtraction of $E_j$ from that target gives a contraction of the closed $3/8$ box into itself. Its fixed point is regular. Hence every point of the compact shell is covered by a local holomorphic right inverse of $F_0$.

Divide $F_0$ by a constant $C>{\left\|F_0\right\|_{\infty}}+2$ and scale the inverse correspondingly. Compactness gives the lower bound. The open shell $1/C<|a|<2/C$ is still covered by local right inverses of $F$. Composing [(8.2.13)](#equation-analytic-slices-with-prescribed-values-using-the-space-of-row-values) with them would give [(8.2.7)](#equation-analytic-slices-with-prescribed-values-a-test-on-small-affine-disks-2) throughout that shell, contradicting [Theorem 8.2.4](#theorem-using-the-space-of-row-values). $\square$

<a id="subsection-analytic-slices-with-prescribed-values-keeping-the-obstruction-near-one-corner"></a>

### (xii) Keeping the obstruction near one corner

Use the fixed singular function

$$
S(z,w)=\exp\left(-\frac{1+zw}{1-zw}\right).
$$

 Take $P_*$ and $\phi_j$ from the rescaling in [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices), as proved also in [§8.1(xiii)](#subsection-shifted-division-and-local-costs-one-corner-retains-every-shifted-cost). They are disk self-maps with $\phi_j$ automorphisms such that locally uniformly

$$
\phi_j\to1,\qquad P_*\circ\phi_j\to{\mathrm{id}},\qquad
             S(\phi_j(z),\phi_j(w))\to0.
$$

 Let $F$ be the polynomial pair of [Theorem 8.2.5](#theorem-covering-a-shell-by-inverse-charts) and set $B(z,w)=F(P_*(z),P_*(w))$. The pair $B$ has a bounded inverse by composition.

For any $\epsilon>0$ and any product neighborhood $U$ of $(1,1)$, the image under $B$ of

$$
\{(z,w)\in U\cap\mathbb D^2: |S(z,w)|<\epsilon\}
$$

 contains the same open shell, with local holomorphic right inverses taking values in this set. Indeed, for a given point of the shell take a regular preimage under $F$ and a small inverse chart. The pair $B(\phi_j(z),\phi_j(w))$ tends to $F(z,w)$ there with first derivatives. The contraction argument in [§8.2(xi)](#subsection-analytic-slices-with-prescribed-values-keeping-the-determinant-equal-to-one) gives a regular preimage in that chart for large $j$. Its image under the pair of automorphisms is in the prescribed open set.

Thus even there no smooth rule depending only on the two entries of $B$ has the slice continuation property of [Theorem 8.2.5](#theorem-covering-a-shell-by-inverse-charts). A rule for the three-entry row $(S,B)$ could also use the value of $S$ and a larger affine fiber. The obstruction proved here does not address those extra possibilities.

<a id="open-problem-analytic-continuation-with-constraints-on-entire-slices"></a>

#### Open problem 8.2.6. Analytic continuation with constraints on entire slices

 Can one construct admissible sets on *functions* of one variable, using their joint behavior at several points, that allow the needed continuation with a uniform bound? The examples rule out imposing only the pointwise sets of [Theorem 8.2.4](#theorem-using-the-space-of-row-values) and allowing every analytic slice in them.

<a id="section-congruences-for-inverse-columns"></a>

## 8.3. Congruences for inverse columns

There is a simultaneous Hardy-space choice of solutions that respects congruences along an entire divisibility chain. This is a selection rule with a quadratic norm estimate. The uniform norm problem imposes stronger requirements on such a selection.

Write $H=H^2({\mathbb D^2})$ for the Hardy space with normalized Haar measure on ${\mathbb T^2}$. Use Euclidean norms. Fix a finite row length $m$ and $0<\delta\le1$. Consider all bounded holomorphic rows $F$ of length $m$ with $\delta\le |F|\le1$ on ${\mathbb D^2}$. Put

$$
{\mathfrak M}(F)=\inf\{{\left\|G\right\|_{\infty}}:FG=1,\ G\text{ holomorphic}\}
$$

 with the empty infimum equal to infinity.

<a id="theorem-congruences-for-inverse-columns"></a>

#### Theorem 8.3.1.

 Fix *any* chain of inner functions ordered by divisibility. There is one rule $S$ on all pairs $(F,u)$ as above with $u\in H$ such that

$$
F S(F,u)=u,\qquad \left\|S(F,u)\right\|_2\le C_\delta\left\|u\right\|_2 .
$$

 For each $b$ in the chain we have, simultaneously,

<a id="equation-congruences-for-inverse-columns"></a>

$$
\boxed{\quad
   F{\mathrel{\equiv}} F',\quad u{\mathrel{\equiv}} u'\pmod{bH}
       \ \Longrightarrow\
         S(F,u){\mathrel{\equiv}} S(F',u')\pmod{bH}.
        \quad}
\tag{8.3.1}
$$

 Congruences are componentwise. No regularity of the rule in the input pair is asserted.

For $b=z^n$, the first $n$ output coefficients in $z$ can therefore depend only on the first $n$ coefficients of both inputs. We can instead take all divisibility levels of the singular inner function from [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices).

**[Theorem 8.3.2](#theorem-a-binary-family-of-scalar-units).** For a fixed row we use scalar analytic units $u$ and study the solutions $G_u=S(F,u)/u$. Agreement of the units modulo $z^n$ gives agreement of the solutions modulo $z^n$. Requiring agreement through any unbounded number of additional coefficients, even on the sparse tests below, recovers exactly ${\mathfrak M}(F)$ as the optimal bound.

<a id="subsection-congruences-for-inverse-columns-a-binary-family-of-scalar-units"></a>

### (i) A binary family of scalar units

Let $d:\mathbb N\to{\mathbb N_0}$ be arbitrary. Choose a sequence $0<\rho_J<1$ with $J\rho_J^2\to\infty$. We allow $\rho_J\to0$ and arbitrarily slow divergence of $J\rho_J^2$. Take an analytic polynomial $p$ on the bidisk, ${\left\|p\right\|_{\infty}}\le\rho_J$, and integers $0<n_1<\cdots<n_J$. Use independent signs $\sigma_1,\ldots,\sigma_J$ with probabilities $1/2$. Define

<a id="equation-congruences-for-inverse-columns-a-binary-family-of-scalar-units"></a>

$$
a_\sigma=\prod_{j=1}^J(1+\sigma_j z^{n_j}p),\qquad
       W={\mathbb E}|a_\sigma|^2=(1+|p|^2)^J.
\tag{8.3.2}
$$

 All the $a_\sigma$ and their reciprocals are bounded analytic. For this test consider columns $G_\sigma\in H^m$ satisfying

<a id="equation-congruences-for-inverse-columns-a-binary-family-of-scalar-units-2"></a>

$$
\begin{aligned}
       FG_\sigma&=1,\\
  G_\sigma-G_{\sigma'}&\in z^{n_j+d(n_j)}H^m\quad
     \text{if the signs before \(j\) agree}.
 \end{aligned}
\tag{8.3.3}
$$

 Minimize

<a id="equation-congruences-for-inverse-columns-a-binary-family-of-scalar-units-3"></a>

$$
\left(\frac{{\mathbb E}\left\|a_\sigma G_\sigma\right\|_2^2}
                   {{\mathbb E}\left\|a_\sigma\right\|_2^2}\right)^{1/2},
\tag{8.3.4}
$$

 and write $\mathcal C_d(F)$ for the supremum of these infima over the tests.

<a id="theorem-a-binary-family-of-scalar-units"></a>

#### Theorem 8.3.2.

 There are $C_\delta<\infty$ and $0<\alpha_\delta<1$ with

<a id="equation-congruences-for-inverse-columns-a-binary-family-of-scalar-units-4"></a>

$$
\boxed{\begin{aligned}
 \mathcal C_d(F)&\le C_\delta(1+\log(1+D))^{\alpha_\delta}
                                      &&\text{if }d\le D,\\
 \mathcal C_d(F)&={\mathfrak M}(F)                    &&\text{if }\sup d=\infty .
\end{aligned}}
\tag{8.3.5}
$$

 Both assertions still hold if [(8.3.4)](#equation-congruences-for-inverse-columns-a-binary-family-of-scalar-units-3) is replaced by the maximum of $\left\|a_\sigma G_\sigma\right\|_2/\left\|a_\sigma\right\|_2$ over the leaves. One can prescribe any finite lower bound on $n_j$ in terms of $J,p,j$ and the preceding integers.

<a id="subsection-congruences-for-inverse-columns-two-consecutive-exterior-degrees"></a>

### (ii) Two consecutive exterior degrees

Write $D_F=\iota_F$ for contraction by $F$ on exterior powers of $\mathbb C^m$, with the standard orthonormal exterior bases. It satisfies $D_F^2=0$ and has norm at most one. We use the following estimate in degrees $k=0,1$. For any $u\in H\otimes\bigwedge^k\mathbb C^m$ with $D_F u=0$ there is $v\in H\otimes\bigwedge^{k+1}\mathbb C^m$ with

<a id="equation-congruences-for-inverse-columns-two-consecutive-exterior-degrees"></a>

$$
D_F v=u,\qquad \left\|v\right\|_2\le K_\delta\left\|u\right\|_2.
\tag{8.3.6}
$$

 In degree zero the kernel condition is automatic. For ordinary Hardy division see also Trent [[47]](../references.md#ref-trent-hardy). We record why the two degrees follow from the same input.

Use [Lemma 22.1.3](fourier-projections-and-rectangles.md#lemma-two-one-variable-inverses). It gives bounded boundary columns $H_z,H_w$ and a bivector $B$ with bounds depending only on $\delta$,

$$
FH_z=FH_w=1,\qquad H_w-H_z=D_F B,\qquad
                 {\widehat{B}}(a,b)=0\quad(a,b<0).
$$

 The first column is analytic in $z$, the second in $w$. Split $B\wedge u=L+R$ by taking in $L$ precisely the negative $z$ frequencies. Then $L$ is analytic in $w$ and $R$ in $z$. The product has no term with both indices negative, by approximation of $u$ by polynomials. Now

$$
v=H_w\wedge u-D_F L=H_z\wedge u+D_F R .
$$

 The equality follows from the exterior product rule and $D_Fu=0$. Thus $v$ is analytic in both variables, $D_Fv=u$, and projection in $L^2$ gives [(8.3.6)](#equation-congruences-for-inverse-columns-two-consecutive-exterior-degrees). The norm of wedging by $B$ on vectors is at most $|B|$, as seen by taking the vector along the first axis. $\square$

**Convention.** Constants may be increased to be at least one. Only [(8.3.6)](#equation-congruences-for-inverse-columns-two-consecutive-exterior-degrees) and the indicated boundary lemma are used in [§8.3(iii)](#subsection-congruences-for-inverse-columns-passing-a-kernel-through-a-quotient)–[§8.3(viii)](#subsection-congruences-for-inverse-columns-what-the-first-theorem-permits).

<a id="subsection-congruences-for-inverse-columns-passing-a-kernel-through-a-quotient"></a>

### (iii) Passing a kernel through a quotient

A closed submodule $I\subset H$ is a closed subspace invariant under bounded holomorphic multipliers. Write $K_I(F)$ for the least constant in

$$
u\in I\ \Longrightarrow\ FY=u\text{ for some }
                       Y\in I^m,\quad \left\|Y\right\|_2\le K_I(F)\left\|u\right\|_2 .
$$

 Use zero for $I=0$. A finite optimal constant is attained by orthogonal projection to the complement of the kernel. If $I=bH$ with $b$ inner then $K_I(F)=K_H(F)\le K_\delta$ by isometry.

Identify the quotient $H/I$ with $I^\perp$ by orthogonal projection. Contraction by the row induces a differential $D_{F,I}$ on this quotient, using the same quotient in each exterior coordinate. We need exactness at vectors.

<a id="lemma-passing-a-kernel-through-a-quotient"></a>

#### Lemma 8.3.3.

 If $K_I(F)\le L$ and $x\in(I^\perp)^m$ satisfies $D_{F,I}x=0$, then

<a id="equation-congruences-for-inverse-columns-passing-a-kernel-through-a-quotient"></a>

$$
D_{F,I}y=x,\qquad
               \left\|y\right\|_2\le K_\delta(1+L)\left\|x\right\|_2
\tag{8.3.7}
$$

 for a quotient bivector $y$.

Indeed $Fx\in I$, with norm at most $\left\|x\right\|_2$. Choose $v\in I^m$ with $Fv=Fx$ and $\left\|v\right\|_2\le L\left\|x\right\|_2$. Apply [(8.3.6)](#equation-congruences-for-inverse-columns-two-consecutive-exterior-degrees) in degree one to $x-v$, then project the resulting bivector onto the quotient. The omitted part stays in $I$ after contraction, which proves [(8.3.7)](#equation-congruences-for-inverse-columns-passing-a-kernel-through-a-quotient). $\square$

**Tensor factors.** For an auxiliary finite-dimensional Hilbert space $E$ we may tensor this quotient complex with $E$. Apply the argument in an orthonormal basis of $E$ and sum the squared norms. The same constant works. In particular it is independent of the number of children at a node of the tree below.

<a id="subsection-congruences-for-inverse-columns-orthogonality-of-the-differences"></a>

### (iv) Orthogonality of the differences

Take a finite rooted tree with leaf set $\Omega$. Identify a node with its set of descendant leaves. Choose a probability $\mu$ positive on every leaf. Give each internal node $P$ a closed submodule $I_P$ such that $I_Q\subset I_P$ for all internal descendants $Q\subset P$. There is no ordering hypothesis between disjoint nodes.

Call a family $x_\omega\in H$ compatible if

<a id="equation-congruences-for-inverse-columns-orthogonality-of-the-differences"></a>

$$
x_\omega-x_{\omega'}\in I_P
                         \qquad(\omega,\omega'\in P).
\tag{8.3.8}
$$

 Use this word also for rows and columns, componentwise. Let ${\mathcal M}$ be the compatible subspace of ${\mathcal H}=H\otimes L^2(\Omega,\mu)$. For each internal $P$, let $E_P$ consist of scalar functions on the leaves supported in $P$, constant on each child and of integral zero on $P$. Along with the constants these spaces decompose $L^2(\Omega,\mu)$ orthogonally. In fact, subtracting the mean on a parent from the means on its children telescopes along each path.

The same expansion with values in $H$ gives

<a id="equation-congruences-for-inverse-columns-orthogonality-of-the-differences-2"></a>

$$
\begin{aligned}
   {\mathcal M} &= (H\otimes{\mathbb C}\mathbf1_\Omega)
             \oplus\bigoplus_P I_P\otimes E_P ,\\
   {\mathcal N}:={\mathcal H}\ominus{\mathcal M}&=\bigoplus_P I_P^\perp\otimes E_P .
 \end{aligned}
\tag{8.3.9}
$$

 Indeed, in a compatible family all child averages on $P$ agree modulo $I_P$. Conversely, when two leaves belong to $P$, the terms from strict ancestors are identical on them. The terms from $P$ and its descendants take values in $I_P$, and disjoint terms vanish. This gives [(8.3.8)](#equation-congruences-for-inverse-columns-orthogonality-of-the-differences).

The same orthogonal decomposition applies to exterior powers. Its independence of the depth of the tree is important for the uniform rule.

<a id="subsection-congruences-for-inverse-columns-one-representative-at-each-node"></a>

### (v) One representative at each node

Give each leaf a row $F_\omega$ with the specified bounds, and suppose the family of rows is compatible. Use $D$ for leafwise contraction. It preserves ${\mathcal M}$ in all degrees. To see this, consider a product difference

$$
F_\omega x_\omega-F_{\omega'}x_{\omega'}
   =F_\omega(x_\omega-x_{\omega'})
                     +(F_\omega-F_{\omega'})x_{\omega'} .
$$

 For the last term, the difference is bounded analytic with entries in $I_P$. Multiplication of such an entry by any element of $H$ stays in $I_P$, by approximating that element by polynomials. The first term uses invariance directly.

For each $P$ choose one descendant leaf and denote its row by $f_P$. The induced differential on the quotient identified with ${\mathcal N}$ in [(8.3.9)](#equation-congruences-for-inverse-columns-orthogonality-of-the-differences-2) is exactly

<a id="equation-congruences-for-inverse-columns-one-representative-at-each-node"></a>

$$
D_{{\mathcal N}}=\bigoplus_P D_{f_P,I_P}\otimes 1_{E_P}.
\tag{8.3.10}
$$

 To check the formula take $x\in I_P^\perp$ and $e\in E_P$. For an individual row entry, the error on replacing that entry by the entry at the chosen leaf is a family

$$
r_\omega=e(\omega)(F_{\omega,i}-f_{P,i})x .
$$

 It vanishes off $P$ and takes values in $I_P$, so all congruences on $P$ and its ancestors hold. Within a strict descendant $Q$, the scalar $e$ is constant. The required differences then use precisely the compatibility of $F$ on $Q$. Thus $r\in{\mathcal M}$.

Multiplication by the fixed entry of $f_P$ leaves the factor $e$ untouched. Projection to ${\mathcal N}$ on this summand is just projection in $H$ to $I_P^\perp$. This proves [(8.3.10)](#equation-congruences-for-inverse-columns-one-representative-at-each-node) by linearity. Replacing a row by a representative in the ambient space would in general have a nonzero error.

<a id="subsection-congruences-for-inverse-columns-one-norm-bound-at-every-leaf"></a>

### (vi) One norm bound at every leaf

Suppose $K_{I_P}(f_P)\le L$ at all nodes. For compatible targets $u$, solve $D v=u$ separately at each leaf by [(8.3.6)](#equation-congruences-for-inverse-columns-two-consecutive-exterior-degrees), so that $\left\|v\right\|_{{\mathcal H}}\le K_\delta\left\|u\right\|_{{\mathcal H}}$. The quotient image $x=P_{{\mathcal N}}v$ is in the kernel of $D_{{\mathcal N}}$, since $u\in{\mathcal M}$. Equations [(8.3.7)](#equation-congruences-for-inverse-columns-passing-a-kernel-through-a-quotient), [(8.3.9)](#equation-congruences-for-inverse-columns-orthogonality-of-the-differences-2) and [(8.3.10)](#equation-congruences-for-inverse-columns-one-representative-at-each-node) give a bivector $y$ in ${\mathcal N}$ with

$$
D_{{\mathcal N}}y=x,\qquad
               \left\|y\right\|_{{\mathcal H}}\le K_\delta(1+L)\left\|v\right\|_{{\mathcal H}}.
$$

 It follows that $g=v-Dy$ is compatible, $Dg=u$, and

<a id="equation-congruences-for-inverse-columns-one-norm-bound-at-every-leaf"></a>

$$
\left\|g\right\|_{{\mathcal H}}\le C\left\|u\right\|_{{\mathcal H}},\qquad
                 C=K_\delta(1+K_\delta(1+L)).
\tag{8.3.11}
$$

 No iteration of the constant along a branch occurs.

**Individual bounds.** One compatible solution satisfies simultaneously

<a id="equation-congruences-for-inverse-columns-one-norm-bound-at-every-leaf-2"></a>

$$
\left\|g_\omega\right\|_2\le C\left\|u_\omega\right\|_2
                                  \qquad(\omega\in\Omega).
\tag{8.3.12}
$$

 Indeed the upward closure of the vectors $(\left\|g_\omega\right\|_2^2)_\omega$ over all compatible solutions is convex. It is closed since bounded coordinate norms permit a weakly convergent subsequence and the solution constraints are weakly closed. If it omitted the vector $(C^2\left\|u_\omega\right\|_2^2)_\omega$, a strictly separating functional would have nonnegative coefficients by upward closure. Normalize their sum to one.

For strictly positive coefficients this contradicts [(8.3.11)](#equation-congruences-for-inverse-columns-one-norm-bound-at-every-leaf). If some coefficients vanish, apply [(8.3.11)](#equation-congruences-for-inverse-columns-one-norm-bound-at-every-leaf) with probabilities converging to these coefficients and bounded below coordinatewise by $1-o(1)$ times the respective limiting coefficients. This also contradicts the strict separation. The reasoning includes zero targets, which force zero output at those leaves. $\square$

<a id="subsection-congruences-for-inverse-columns-imposing-all-congruences-together"></a>

### (vii) Imposing all congruences together

We give the more general criterion. Fix a chain ${\mathcal I}$ of closed submodules ordered by inclusion and a class of rows as in [§8.3](#section-congruences-for-inverse-columns). A uniformly bounded division rule on all these rows and all $u\in H$ respecting congruences modulo every $I\in{\mathcal I}$ exists precisely when

<a id="equation-congruences-for-inverse-columns-imposing-all-congruences-together"></a>

$$
\sup_F\sup_{I\in{\mathcal I}}
                                K_I(F)<\infty ,
\tag{8.3.13}
$$

 Here $F$ runs over the specified row class. Necessity follows on comparing $(F,u)$ with $(F,0)$ when $u\in I$.

For sufficiency use the product, over all $(F,u)$, of the weakly compact balls in $H^m$ of radius $C\left\|u\right\|_2$ from [(8.3.11)](#equation-congruences-for-inverse-columns-one-norm-bound-at-every-leaf), taking $L$ to bound [(8.3.13)](#equation-congruences-for-inverse-columns-imposing-all-congruences-together) and $K_\delta$. Every equation and every required congruence is closed in the product topology. Take any finite set of constraints and keep the finitely many pairs and submodules involved.

List the submodules in decreasing order, adjoining $H$ at the start. For each successive submodule partition the pairs according to equality modulo that submodule of both entries. These partitions refine one another. The cells give the nodes, with singletons adjoined at the end if needed. Label each nonsingleton by the submodule at which the cell occurs, retaining repeated cells on successive levels if necessary. [§8.3(iii)](#subsection-congruences-for-inverse-columns-passing-a-kernel-through-a-quotient)–[§8.3(iv)](#subsection-congruences-for-inverse-columns-orthogonality-of-the-differences) apply to this tree, and [(8.3.12)](#equation-congruences-for-inverse-columns-one-norm-bound-at-every-leaf-2) fulfills every finite constraint. Compactness now supplies the rule.

For $I=bH$ we have [(8.3.13)](#equation-congruences-for-inverse-columns-imposing-all-congruences-together) by the inner isometry, so this proves [Theorem 8.3.1](#theorem-congruences-for-inverse-columns). $\square$

<a id="example-simultaneous-use-of-a-singular-inner-semigroup"></a>

#### Example 8.3.4. Simultaneous use of a singular inner semigroup

 All $b_s=\exp(-s(1+zw)/(1-zw))$ for $s>0$ can be used together. They are inner by their boundary moduli, and $b_{s+t}=b_s b_t$. [Theorem 8.3.1](#theorem-congruences-for-inverse-columns) does not require the family to be countable.

<a id="subsection-congruences-for-inverse-columns-what-the-first-theorem-permits"></a>

### (viii) Compatible scalar units and weights

Suppose a family of scalar analytic units $a_\omega$ is compatible on a tree as in [§8.3(iv)](#subsection-congruences-for-inverse-columns-orthogonality-of-the-differences) with inner submodules, and so are the rows and targets. Apply [(8.3.12)](#equation-congruences-for-inverse-columns-one-norm-bound-at-every-leaf-2) to $a_\omega u_\omega$, then divide each output by $a_\omega$. The reciprocal family is compatible since

$$
a_\omega^{-1}-a_{\omega'}^{-1}
               =\frac{a_{\omega'}-a_\omega}{a_\omega a_{\omega'}}.
$$

 The resulting compatible $G_\omega$ solve $F_\omega G_\omega=u_\omega$ and satisfy

<a id="equation-congruences-for-inverse-columns-what-the-first-theorem-permits"></a>

$$
\int |G_\omega|^2 |a_\omega|^2
                       \le C_\delta^2\int |u_\omega|^2 |a_\omega|^2.
\tag{8.3.14}
$$

 There is no dependence on the norms of the units or their reciprocals. The weights at different leaves can also be multiplied by arbitrary positive constants. A single common unit is allowed without any constraint on its dependence on the two variables.

**One variable.** Everything through [(8.3.14)](#equation-congruences-for-inverse-columns-what-the-first-theorem-permits) also holds on the disk. In [(8.3.6)](#equation-congruences-for-inverse-columns-two-consecutive-exterior-degrees) wedge with a bounded analytic column solving the disk equation by the corona theorem [[11]](../references.md#ref-carleson-corona). For finite row length the constants may then be taken to depend on $m,\delta$.

Here a weight formulation of [(8.3.14)](#equation-congruences-for-inverse-columns-what-the-first-theorem-permits) is particularly direct. Take positive weights $W_\omega$ bounded above and away from zero. For a split labelled $t^n H^2({\mathbb D})$ require the positive Fourier coefficients of $\log W_\omega$ at indices $1,\ldots,n-1$ to agree on that node. Then [(8.3.14)](#equation-congruences-for-inverse-columns-what-the-first-theorem-permits) holds with weights $W_\omega$. Indeed exponentiate the analytic series formed by the strictly positive Fourier coefficients of $\log W_\omega$. Its real part before exponentiation is half the Poisson extension of the centered logarithm. This gives a unit, the required congruence of the units, and the desired squared boundary modulus up to a scalar constant.

<a id="subsection-congruences-for-inverse-columns-a-linear-operator-for-an-entire-chain"></a>

### (ix) A linear operator for an entire chain

Fix a single bounded analytic row $F$. For a chain of closed submodules ${\mathcal I}$ containing $H$, one has

<a id="equation-congruences-for-inverse-columns-a-linear-operator-for-an-entire"></a>

$$
\inf\{{\left\|T\right\|}: M_F T=1_H,\ T I\subset I^m\ (I\in{\mathcal I})\}
                        =\sup_{I\in{\mathcal I}}K_I(F),
\tag{8.3.15}
$$

 where $T:H\to H^m$ is bounded and linear. Necessity is immediate. We prove sufficiency for a finite right side $L$, starting with a finite subchain.

Suppose the operator is already defined on $J$, takes it into $J^m$, and has norm at most $L$. Start with the zero space. For the next larger space $I$ put $A=M_F|_{I^m}$, taking values in $I$. Let $B:I\to I^m$ be the minimum norm right inverse with range orthogonal to $\ker A$. It exists by the hypothesis and ${\left\|B\right\|}\le L$. Write $D=(L^2 1_I-B^*B)^{1/2}$. On $J$, $T-B$ maps into $\ker A$ and

$$
\left\|(T-B)x\right\|^2=\left\|Tx\right\|^2-\left\|Bx\right\|^2\le\left\|Dx\right\|^2 .
$$

 Thus $Dx\mapsto(T-B)x$ extends to a contraction $V:I\to\ker A$, by continuity on $\overline{DJ}$ and zero on its orthogonal complement. The extension $B+VD$ agrees with the old operator and its norm is at most $L$ by orthogonality. This proves the claim by induction.

Apply weak operator compactness of the closed operator ball of radius $L$ and closedness of all the conditions to pass to an arbitrary chain. $\square$

**Difference from [Theorem 8.3.1](#theorem-congruences-for-inverse-columns).** This gives linearity in the target for a fixed row with the optimal norm. The construction makes no choices synchronized across different rows.

<a id="subsection-congruences-for-inverse-columns-a-single-basis-for-lower-triangular-division"></a>

### (x) A single basis for lower triangular division

In [§28.5](finite-tests-and-polynomial-relations.md#section-a-single-sequence-of-moments) one fixed formal power series

$$
\gamma(x)=\sum_{r\ge1}\left(\sum_{k\ge1}b_k k^{r-1}\right)x^r
$$

 with all $b_k>0$ and all moments finite gives the following identity for every bounded analytic $F$. Set

$$
\begin{aligned}
 L_n&=\{u\in H:u(x,\gamma(x))=0\bmod x^n\},\qquad L_0=H,\\
       A&=(b_1^{\rm sing},F\circ\Phi),\qquad
       b_1^{\rm sing}=\exp(-(1+zw)/(1-zw)),
 \end{aligned}
$$

 where $\Phi$ is the fixed self-map constructed there. Then $\limsup_n K_{L_n}(A)={\mathfrak M}(F)$. Each individual cost is at most ${\mathfrak M}(F)$ by multiplying by a pulled back solution with first entry zero. Thus [(8.3.15)](#equation-congruences-for-inverse-columns-a-linear-operator-for-an-entire) gives the exact identity

<a id="equation-congruences-for-inverse-columns-a-single-basis-for-lower-triangular"></a>

$$
\boxed{\quad {\mathfrak M}(F)=\inf\{{\left\|T\right\|}:M_A T=1_H,\
                   T L_n\subset L_n^{m+1}\ (n\ge0)\} .\quad}
\tag{8.3.16}
$$

Each $L_n\ominus L_{n+1}$ is one dimensional by testing monomials. Also $\bigcap_n L_n=0$. Indeed if a nonzero analytic germ vanished formally on the graph, take its successive $w$ derivatives to find a germ $q$ vanishing there with $q_w(x,\gamma(x))$ of finite order $l$. Such a derivative exists by the invertible formal substitution $w\mapsto\gamma(x)+w$.

Truncate $\gamma$ to $p$ before degree $N>l$. Then $q(x,p+x^N y)/x^{N+l}$ is holomorphic and at $x=0$ is affine in $y$ with nonzero slope, by Taylor expansion at $p$ and formal vanishing. The implicit function theorem would force convergence of $\gamma$, impossible since the positive masses have unbounded support. Unit vectors in the differences therefore form a basis. In it the entries of $T$ in [(8.3.16)](#equation-congruences-for-inverse-columns-a-single-basis-for-lower-triangular) must be lower triangular.

<a id="subsection-congruences-for-inverse-columns-an-operator-commuting-with-one-shift"></a>

### (xi) An operator commuting with one shift

We prove the first line of [(8.3.5)](#equation-congruences-for-inverse-columns-a-binary-family-of-scalar-units-4). By [(8.3.15)](#equation-congruences-for-inverse-columns-a-linear-operator-for-an-entire) for the chain $z^k H$, choose a right inverse $T$ with ${\left\|T\right\|}\le K_\delta$ preserving all these subspaces. We can arrange that it intertwines multiplication by $z$. Indeed let $U$ denote this shift, on the scalar and column spaces as appropriate, and put

$$
T_k=U^{*k} T U^k,\qquad k\ge0.
$$

 By the support condition $U^k T_k=T U^k$, so $M_F T_k=1_H$ after cancelling $U^k$. Each $T_k$ preserves all the same subspaces. Moreover $T_k U=U T_{k+1}$. A weak operator cluster point of the averages from $k=0$ to $N-1$ gives a right inverse $R$ with

<a id="equation-congruences-for-inverse-columns-an-operator-commuting-with-one-shift"></a>

$$
R U= U R,\qquad {\left\|R\right\|}\le K_\delta .
\tag{8.3.17}
$$

 The two end terms in the commutator average have sum of norms at most $2K_\delta/N$.

For an integer $D\ge1$, choose a bounded holomorphic column $V$ with

<a id="equation-congruences-for-inverse-columns-an-operator-commuting-with-one-shift-2"></a>

$$
1-FV=z^D q,\qquad
        {\left\|V\right\|_{\infty}}\le C_\delta(1+\log(1+D))^{\alpha_\delta}.
\tag{8.3.18}
$$

 This is [Theorem 30.2.1](cyclic-and-branched-covers.md#theorem-sublogarithmic-division-on-cyclic-covers), with the cover function zero, the shift zero and the variables interchanged. It uses a Hardy matrix inverse and a Hilbert space separation estimate on consecutive scales. Here $q$ is bounded with ${\left\|q\right\|_{\infty}}\le1+{\left\|V\right\|_{\infty}}$ by inner division. For $D=0$ use $V=0,\ q=1$.

Only the size of the bound in [(8.3.5)](#equation-congruences-for-inverse-columns-a-binary-family-of-scalar-units-4) depends on the refined estimate in [(8.3.18)](#equation-congruences-for-inverse-columns-an-operator-commuting-with-one-shift-2). [§8.3(xii)](#subsection-congruences-for-inverse-columns-a-correction-preserving-extra-coefficients) gives an elementary substitute when $D$ is fixed.

<a id="subsection-congruences-for-inverse-columns-a-correction-preserving-extra-coefficients"></a>

### (xii) A correction preserving extra coefficients

Define a linear operator on $H$ by

$$
T_D u=Vu+z^D R(q u).
$$

 By [(8.3.17)](#equation-congruences-for-inverse-columns-an-operator-commuting-with-one-shift), [(8.3.18)](#equation-congruences-for-inverse-columns-an-operator-commuting-with-one-shift-2) it commutes with the $z$ shift and

<a id="equation-congruences-for-inverse-columns-a-correction-preserving-extra-coefficients"></a>

$$
F T_D u=u,\qquad
         {\left\|T_D\right\|}\le {\left\|V\right\|_{\infty}}+K_\delta(1+{\left\|V\right\|_{\infty}}).
\tag{8.3.19}
$$

 For any scalar analytic unit $a$ put $G_a=T_D a/a$. This solves $F G_a=1$ and has the required weighted norm bound since $aG_a=T_D a$.

If $a-a'\in z^n H$, then $q(a-a')\in z^n H$. Also $1/a-1/a'\in z^n H^\infty$ by inner division. Consequently

$$
\begin{aligned}
 G_a-G_{a'}=z^D\Big\{
     a^{-1}R(q(a-a'))+
         (a^{-1}-(a')^{-1})R(qa')\Big\}\in z^{n+D}H^m .
 \end{aligned}
$$

 This works for every pair of units, without any upper bound on either unit or its reciprocal. In [(8.3.2)](#equation-congruences-for-inverse-columns-a-binary-family-of-scalar-units) units sharing their first $j-1$ signs agree modulo $z^{n_j}$, so this gives [(8.3.3)](#equation-congruences-for-inverse-columns-a-binary-family-of-scalar-units-2) for every $d\le D$. Equations [(8.3.18)](#equation-congruences-for-inverse-columns-an-operator-commuting-with-one-shift-2), [(8.3.19)](#equation-congruences-for-inverse-columns-a-correction-preserving-extra-coefficients) prove the first line of [(8.3.5)](#equation-congruences-for-inverse-columns-a-binary-family-of-scalar-units-4) for both norms. $\square$

**An elementary replacement for [(8.3.18)](#equation-congruences-for-inverse-columns-an-operator-commuting-with-one-shift-2).** For $D\ge1$ solve $F(0,w)v(w)=1$ on the disk. The error $e=1-Fv$ is divisible by $z$. Taking $V=v(1+e+\cdots+e^{D-1})$ gives $1-FV=e^D$ and a bound depending only on $m,\delta,D$. This proves the fixed-$D$ assertion independently of the sublogarithmic estimate.

<a id="subsection-congruences-for-inverse-columns-a-small-change-repeated-many-times"></a>

### (xiii) A small change repeated many times

Write $m_2$ for normalized Haar measure on ${\mathbb T^2}$. For a strictly positive continuous weight $W$ put

$$
C(F,W)=\inf_{FG=1,\ G\in H^m}
       \left(\frac{\int W |G|^2{\,d} m_2}{\int W{\,d} m_2}\right)^{1/2}.
$$

 Then

<a id="equation-congruences-for-inverse-columns-a-small-change-repeated-many-times"></a>

$$
{\mathfrak M}(F)=\sup_W C(F,W).
\tag{8.3.20}
$$

 For the nontrivial inequality suppose the right side is less than a finite number $L$. Normalize the weights to have integral one. For any finite list of weights, one solution satisfies all the squared norm bounds with constant $L^2$. Otherwise separate the convex upward set of attainable squared norm vectors from the open box with all coordinates less than $L^2$. A separating vector has nonnegative coefficients. Normalizing their sum produces a convex combination of the weights contradicting the strict upper bound.

Include the constant weight one in each list. The resulting constraints are weakly closed in the weakly compact Hardy ball of radius $L$. By the finite intersection property there is one solution for all the weights. Thus $|G|\le L$ almost everywhere and on the bidisk by Poisson extension. This proves [(8.3.20)](#equation-congruences-for-inverse-columns-a-small-change-repeated-many-times).

**Enough weights.** The weights in [(8.3.2)](#equation-congruences-for-inverse-columns-a-binary-family-of-scalar-units) suffice in [(8.3.20)](#equation-congruences-for-inverse-columns-a-small-change-repeated-many-times), with $J$ arbitrarily large. First rescale the desired weight so $W>1$. For large $J$,

$$
\left\|\sqrt{W^{1/J}-1}\right\|_\infty
             \le C_W/\sqrt J<\rho_J/2 .
$$

 Approximate this function by a trigonometric polynomial as closely as desired. Multiply by a monomial of modulus one to obtain an analytic polynomial $p$ with ${\left\|p\right\|_{\infty}}\le\rho_J$. For fixed $J$ the weight $(1+|p|^2)^J$ can thus be made arbitrarily close in uniform relative error to $W$, which suffices for the two integrals in [(8.3.20)](#equation-congruences-for-inverse-columns-a-small-change-repeated-many-times). $\square$

<a id="subsection-congruences-for-inverse-columns-keeping-the-low-frequencies-exactly"></a>

### (xiv) Keeping the low frequencies exactly

Fix $J,p$ as in [(8.3.2)](#equation-congruences-for-inverse-columns-a-binary-family-of-scalar-units). Write $B=\deg_z p$, using zero for the zero polynomial. Fix an integer $r>0$ and choose the increasing $n_j$ successively so that

<a id="equation-congruences-for-inverse-columns-keeping-the-low-frequencies-exactly"></a>

$$
d(n_j)\ge r+JB+\sum_{i<j}n_i .
\tag{8.3.21}
$$

 This is possible for every unbounded $d$, even with the additional lower bounds on the indices in [Theorem 8.3.2](#theorem-a-binary-family-of-scalar-units).

Suppose [(8.3.3)](#equation-congruences-for-inverse-columns-a-binary-family-of-scalar-units-2) holds. Write $G_0={\mathbb E} G_\sigma$, so $FG_0=1$. We claim that

<a id="equation-congruences-for-inverse-columns-keeping-the-low-frequencies-exactly-2"></a>

$$
{\mathbb E}(|a_\sigma|^2G_\sigma)-W G_0
                                      \in z^r L_z^2,
\tag{8.3.22}
$$

 where $L_z^2\subset L^2({\mathbb T^2})^m$ means nonnegative $z$ frequencies, with no restriction on $w$.

In [(8.3.2)](#equation-congruences-for-inverse-columns-a-binary-family-of-scalar-units) write the $i$-th squared factor as

$$
A+\sigma_i B_i,\qquad A=1+|p|^2,\qquad
               B_i=z^{n_i}p+z^{-n_i}\bar p .
$$

 In the expansion of the product, the constant term in the signs contributes $W G_0$. For each nonempty set $S\subset\{1,\ldots,J\}$, let $j=\max S$. Its contribution to the left side of [(8.3.22)](#equation-congruences-for-inverse-columns-keeping-the-low-frequencies-exactly-2) is

$$
A^{J-|S|}\prod_{i\in S}B_i\,
                {\mathbb E}\left(G_\sigma\prod_{i\in S}\sigma_i\right).
$$

 The expectation is divisible by $z^{n_j+d(n_j)}$, by averaging first in sign $j$ and using [(8.3.3)](#equation-congruences-for-inverse-columns-a-binary-family-of-scalar-units-2). The other factors have no $z$ powers below $-JB-\sum_{i\in S}n_i$. Equation [(8.3.21)](#equation-congruences-for-inverse-columns-keeping-the-low-frequencies-exactly) therefore puts the entire contribution at powers at least $r$. Summing gives [(8.3.22)](#equation-congruences-for-inverse-columns-keeping-the-low-frequencies-exactly-2). $\square$

This calculation uses a separate agreement for the last sign in each product. It requires no estimates for mixed differences of the columns.

<a id="subsection-congruences-for-inverse-columns-taking-a-limit-with-the-weight-fixed"></a>

### (xv) Taking a limit with the weight fixed

Let $\mathcal C_d(F)<L<\infty$. For each $r$, choose a test as in [(8.3.21)](#equation-congruences-for-inverse-columns-keeping-the-low-frequencies-exactly) and columns with [(8.3.4)](#equation-congruences-for-inverse-columns-a-binary-family-of-scalar-units-3) bounded by $L$. The constants below may depend on $J,p$, now fixed. We have

$$
|a_\sigma|\ge (1-\rho_J)^J,\qquad
    {\mathbb E}\left\|a_\sigma G_\sigma\right\|_2^2\le L^2\int W{\,d} m_2 .
$$

 In particular $G_0$ is bounded in $H^m$ independently of $r$. Pass to a weak limit $G$ along a subsequence as $r\to\infty$. Then $FG=1$.

Consider

$$
Z_r=\frac{{\mathbb E}(|a_\sigma|^2G_\sigma)}{\sqrt W}.
$$

 By Cauchy–Schwarz in the signs,

$$
\left\|Z_r\right\|_2^2\le L^2\int W{\,d} m_2 .
$$

 The left side of [(8.3.22)](#equation-congruences-for-inverse-columns-keeping-the-low-frequencies-exactly-2) is bounded in $L^2$, independently of $r$, and converges weakly to zero since every trigonometric polynomial eventually pairs to zero. Division by the fixed $\sqrt W$ is bounded. Thus $Z_r$ converges weakly along the chosen subsequence to $\sqrt W G$. Lower semicontinuity gives

$$
C(F,W)\le L .
$$

 This holds for every weight in [(8.3.2)](#equation-congruences-for-inverse-columns-a-binary-family-of-scalar-units). [§8.3(xiii)](#subsection-congruences-for-inverse-columns-a-small-change-repeated-many-times) proves ${\mathfrak M}(F)\le L$. For the opposite inequality use a single bounded solution at all leaves, which also proves the upper bound for the maximum of the leaf ratios. The mean ratio is no larger than the maximum. These arguments include infinite costs and finish [(8.3.5)](#equation-congruences-for-inverse-columns-a-binary-family-of-scalar-units-4). $\square$

**Quantifiers.** The number of signs and the polynomial are fixed before the weak limit. No uniform lower bound for $(1-\rho_J)^J$ as $J\to\infty$ has been assumed.

<a id="subsection-congruences-for-inverse-columns-where-the-estimate-is-still-missing"></a>

### (xvi) Where the estimate is still missing

Let $h(z,w)=\exp(-(1+zw)/(1-zw))$ and $A=(h,F\circ\Phi)$ as in [§8.3(ix)](#subsection-congruences-for-inverse-columns-a-linear-operator-for-an-entire-chain). The rescaling used in [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices) gives ${\mathfrak M}(A)={\mathfrak M}(F)$. Indeed a solution for $F$ pulls back with initial coefficient zero. Conversely the self-map has a sequence of automorphisms $U_k$ with $\Phi\circ U_k\to{\mathrm{id}}$ and $h\circ U_k\to0$ locally uniformly. Pull back a bounded solution for $A$ and take a normal limit of the remaining entries.

For example choose

$$
d(n)=\lfloor\log\log(n+3)\rfloor,\qquad
       \rho_J=\min\{1/2,\sqrt{\log\log(J+3)/J}\}.
$$

 All rows $F$ with a positive lower bound satisfy the exact identity

<a id="equation-congruences-for-inverse-columns-where-the-estimate-is-still-missing"></a>

$$
\boxed{\qquad {\mathfrak M}(F)=\mathcal C_d(A) .\qquad}
\tag{8.3.23}
$$

 One may impose $n_{j+1}>\exp(n_j)$, or any faster prescribed lower bound of the form in [Theorem 8.3.2](#theorem-a-binary-family-of-scalar-units). A common estimate in [(8.3.4)](#equation-congruences-for-inverse-columns-a-binary-family-of-scalar-units-3) along this family for each fixed $A$ would solve the full bidisk corona problem.

**The gap.** For delay zero, the congruence rule in [Theorem 8.3.1](#theorem-congruences-for-inverse-columns) is available even when the rows change between leaves. For bounded extra delay, [(8.3.19)](#equation-congruences-for-inverse-columns-a-correction-preserving-extra-coefficients) gives the required uniformity in the number of signs for fixed rows. In the other direction, fixing the number of signs permits arbitrary delays by taking a common Hardy solution and using $W\le(1+\rho_J^2)^J$ in [(8.3.4)](#equation-congruences-for-inverse-columns-a-binary-family-of-scalar-units-3). The constants in these arguments grow with one of the two parameters. The simultaneous bound for unbounded delays and arbitrarily many signs has not been established.

The linear condition [(8.3.16)](#equation-congruences-for-inverse-columns-a-single-basis-for-lower-triangular) and the family [(8.3.23)](#equation-congruences-for-inverse-columns-where-the-estimate-is-still-missing) describe different forms of the same remaining problem.

<a id="section-slower-growth-for-fractional-tests"></a>

## 8.4. Slower growth for fractional tests

Product-radial growth of a single inverse can be bounded using many scales of finite contraction tests. The estimates also apply to weighted division. The improvement of the growth function in [§7.6](right-sides-and-the-small-exponent-limit.md#section-resolvent-averages-and-power-estimates) applies under the same gap condition.

Let $F$ be a holomorphic row of any finite length on the bidisk with $\delta\le |F|\le1$, $0<\delta<1$. Use Euclidean norms. Throughout, for some $0<\gamma<1$ depending only on $\delta$, put

$$
\Phi(x)=[x(1+\log x)]^\gamma\qquad(x\ge1).
$$

<a id="theorem-an-exact-inverse-with-product-radial-growth"></a>

#### Theorem 8.4.1. An exact inverse with product-radial growth

 There is a single holomorphic column $G$ with

<a id="equation-slower-growth-for-fractional-tests"></a>

$$
\boxed{\quad FG=1,\qquad
     |G(z,w)|\le C_\delta
       \Phi\left(1+\log\frac1{1-|zw|}\right).\quad}
\tag{8.4.1}
$$

 In particular the growth is little-oh of $\log(1/(1-|zw|))$ as $|zw|\to1$, uniformly for the given gap. [§8.4(iv)](#subsection-slower-growth-for-fractional-tests-the-singular-coefficient-stays-bounded) treats the fixed singular function of [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices) and keeps its own coefficient bounded.

<a id="proposition-weighted-bounds-on-finite-contraction-tests"></a>

#### Proposition 8.4.2. Weighted bounds on finite contraction tests

 For $0<\alpha\le1$, every finite commuting strict contraction test satisfies a lower bound with inverse cost at most $C_\delta\Phi(1/\alpha)$ in an explicit weighted norm. This norm decreases to the original Hilbert norm at $\alpha=0$. The estimate holds in either coordinate or their product. [§8.4(viii)](#subsection-slower-growth-for-fractional-tests-changing-the-metric-on-the-test-space)–[§8.4(xi)](#subsection-slower-growth-for-fractional-tests-approaching-the-hardy-norm-from-the-disk) give positive matrix, kernel and weighted Bergman formulations.

**Scope.** Both conclusions use the shifted division estimates of [§7.2](right-sides-and-the-small-exponent-limit.md#section-right-sides-for-a-fixed-generator). Neither supplies a uniform inverse bound at the endpoint. The full bidisk corona problem remains unresolved in these arguments.

<a id="subsection-slower-growth-for-fractional-tests-moving-a-power-into-the-row"></a>

### (i) Moving a power into the row

Write $p=z,\ w$ or $zw$. We use the following two estimates from [§7.2](right-sides-and-the-small-exponent-limit.md#section-right-sides-for-a-fixed-generator).

**Finite powers.** For integers $D\ge1,\ n\ge0$, equation [(7.2.25)](right-sides-and-the-small-exponent-limit.md#equation-right-sides-for-a-fixed-generator-the-logarithmic-right-side-and-powers) gives bounded holomorphic solutions

<a id="equation-slower-growth-for-fractional-tests-moving-a-power-into-the-row"></a>

$$
\begin{aligned}
   F X+p^D Y&=p^n,\\
   {\left\|X\right\|_{\infty}}&\le C_\delta
           \Phi\left(1+\log\left(1+\frac{D}{n+1}\right)\right),
       \qquad {\left\|Y\right\|_{\infty}}\le C_\delta .
 \end{aligned}
\tag{8.4.2}
$$

 It suffices here even to have the pointwise lower bound $|F|^2+|p|^{2D}\ge\delta^2$. We generally assume the stronger $|F|\ge\delta$ since $D$ varies. Exchanging variables covers $p=w$.

**Fractional powers of the singular function.** Put $s=(1+p)/(1-p)$ and $h=\exp(-s)$. If $|F|\le1,\ |F|^2+|h|^2\ge\delta^2$, the same argument's [Theorem 7.2.1](right-sides-and-the-small-exponent-limit.md#theorem-right-sides-for-a-fixed-generator) gives, for $0<a\le1$,

<a id="equation-slower-growth-for-fractional-tests-moving-a-power-into-the-row-2"></a>

$$
F X_a+hY_a=h^a,\qquad
       {\left\|X_a\right\|_{\infty}}\le C_\delta\Phi(1+\log(1/a)),\qquad
       {\left\|Y_a\right\|_{\infty}}\le C_\delta ,
\tag{8.4.3}
$$

 where $h^a=\exp(-as)$. No uniform bound for $X_a$ as $a\to0$ was obtained there.

These inputs use one-variable multiplication operators on an exact complex, followed by finite interpolation. In the notation of that argument one can use $\gamma=2\arccos(\kappa)/\pi$ for a common complex gap $0<\kappa<1$ supplied by disk division and extension from one fiber. The constants in [(8.4.2)](#equation-slower-growth-for-fractional-tests-moving-a-power-into-the-row)–[(8.4.3)](#equation-slower-growth-for-fractional-tests-moving-a-power-into-the-row-2) are independent of the length of the row. This section proves consequences of those estimates and does not reprove the inputs.

<a id="subsection-slower-growth-for-fractional-tests-connecting-two-widely-separated-scales"></a>

### (ii) Connecting two widely separated scales

Use [(8.4.2)](#equation-slower-growth-for-fractional-tests-moving-a-power-into-the-row) with $n=N,\ D=2N$, $N\ge1$. Write

<a id="equation-slower-growth-for-fractional-tests-connecting-two-widely-separated-scales"></a>

$$
F V_N=p^N E_N,\qquad E_N=1-p^N U_N,\qquad
          {\left\|U_N\right\|_{\infty}}+{\left\|V_N\right\|_{\infty}}+{\left\|E_N\right\|_{\infty}}\le C_\delta .
\tag{8.4.4}
$$

 For even $N\ge2,\ M>N$, we will lift $E_M-E_N$ through $F$ with a column that vanishes to high order as a multiple of $p$. The identity to use is

$$
E_M-E_N=p^N U_N E_M-p^M U_M E_N .
$$

 Take $X,Y$ from [(8.4.2)](#equation-slower-growth-for-fractional-tests-moving-a-power-into-the-row) with $n=N/2,\ D=M$. Then

$$
p^N E_M=F\, p^{N/2}(X E_M+Y V_M),\qquad
       p^M E_N=F\,p^{M-N} V_N .
$$

 Consequently take the column

$$
D_{N,M}=p^{N/2} U_N(X E_M+Y V_M)
                            -p^{M-N} U_M V_N .
$$

 For $M\ge 2N$ it satisfies

<a id="equation-slower-growth-for-fractional-tests-connecting-two-widely-separated-scales-2"></a>

$$
\begin{aligned}
     F D_{N,M}&=E_M-E_N,\\
     |D_{N,M}|&\le C_\delta |p|^{N/2}\Phi(1+\log(M/N)).
 \end{aligned}
\tag{8.4.5}
$$

 Here and below multiplying the argument of $\Phi$ by a fixed factor at least one costs a fixed constant.

The construction is a variant of the telescoping argument of [§10.1(vi)](cofactors-and-the-analytic-correction.md#subsection-contour-formulas-and-determinant-splitting-an-exact-solution-with-one-logarithm). Formula [(8.4.2)](#equation-slower-growth-for-fractional-tests-moving-a-power-into-the-row) lets one cross a long interval in one step. The errors $U_N,U_M$ come from their own equations [(8.4.4)](#equation-slower-growth-for-fractional-tests-connecting-two-widely-separated-scales). In particular they have a common bound regardless of the number of previous steps.

<a id="subsection-slower-growth-for-fractional-tests-a-single-column-with-little-oh-growth"></a>

### (iii) A single column with little-oh growth

Take $N_j=2^{2^j}$, $j\ge0$. For $E_2$ choose $F X+p^2Y=1$ by [(8.4.2)](#equation-slower-growth-for-fractional-tests-moving-a-power-into-the-row) and put $G_0=X E_2+Y V_2$, so $F G_0=E_2$ and ${\left\|G_0\right\|_{\infty}}\le C_\delta$. Define

$$
G=G_0+\sum_{j\ge0}D_{N_j,N_{j+1}} .
$$

 This converges locally uniformly by [(8.4.5)](#equation-slower-growth-for-fractional-tests-connecting-two-widely-separated-scales-2). Its pairing with $F$ is one, since $E_{N_j}\to1$ locally uniformly.

Set $d=1-|p|$ and $L=1+\log(1/d)$. Each term is bounded by

$$
C_\delta \exp(-dN_j/2)\Phi(1+2^j).
$$

 Let $m$ be the first index with $N_m\ge1/d$. Then $1+2^m\le C L$, also when $m=0$. The sum through index $m$ is bounded by $C_\delta\Phi(1+2^m)$, since $\gamma>0$ and the powers $2^{j\gamma}$ form a geometric sequence. For $l\ge1$, $dN_{m+l}\ge 2^{2^l-1}$, and

$$
\Phi(1+2^{m+l})\le
          C2^{l\gamma}(1+l)^\gamma\Phi(1+2^m).
$$

 The remaining series has the same bound. This proves [(8.4.1)](#equation-slower-growth-for-fractional-tests) on taking $p=zw$. $\square$

**Why the product matters.** The estimate holds up to either open face of the bidisk, uniformly when the other variable stays in a compact subdisk. Indeed $1-|zw|\ge\max(1-|z|,1-|w|)$. The right side can still tend to infinity at the distinguished boundary. The column is not required to be a normal limit of uniformly bounded columns.

<a id="subsection-slower-growth-for-fractional-tests-the-singular-coefficient-stays-bounded"></a>

### (iv) The singular coefficient stays bounded

Assume only the hypotheses of [(8.4.3)](#equation-slower-growth-for-fractional-tests-moving-a-power-into-the-row-2). There are holomorphic $G,H$ with

<a id="equation-slower-growth-for-fractional-tests-the-singular-coefficient-stays-bounded"></a>

$$
\boxed{\begin{gathered}
      FG+hH=1,\qquad {\left\|H\right\|_{\infty}}\le C_\delta,\\
      |G|\le C_\delta\Phi(1+\log(1+|s|)).
 \end{gathered}}
\tag{8.4.6}
$$

 The term $|s|$ here includes tangential approaches to $p=1$.

**A partition by analytic functions.** Use $a_j=\exp(-2^j),\ j\ge0$, and put

$$
\begin{aligned}
     W_0(s)&=(1+a_0s)^{-1},\\
     W_j(s)&=(1+a_js)^{-1}
                -\exp(-(a_{j-1}-a_j)s)(1+a_{j-1}s)^{-1}
                                  &&(j\ge1).
 \end{aligned}
$$

 Then $\sum h^{a_j} W_j=1$ by telescoping to $\lim_j h^{a_j}/(1+a_j s)$. For ${\operatorname{Re}} s>0$ we have

$$
|W_j|\le C\min\{a_{j-1}|s|,\ 1,\ 1/(a_j|s|)\}\qquad (j\ge1).
$$

 For the first estimate subtract one from each term and use $|1-\mathrm{e}^{-\lambda s}|\le\lambda|s|$ for real $\lambda\ge0$. The others use $|1+\lambda s|\ge\max(1,\lambda|s|)$.

The reciprocal factor in $W_j$ is useful. Using only a difference of two exponentials can give many terms of appreciable size when $|{\operatorname{Im}} s|$ is large and ${\operatorname{Re}} s$ is small. The displayed bound gives a uniformly absolutely summable family on the entire half-plane, as verified next.

<a id="subsection-slower-growth-for-fractional-tests-uniformity-in-tangential-regions"></a>

### (v) Uniformity in tangential regions

Take the first $m\ge0$ for which $a_m |s|\le1$. Before that index use the reciprocal estimate, also valid for $W_0$. This gives

$$
\sum_{j<m}|W_j|\le
       \sum_{j<m}\frac1{a_j |s|}\le C
$$

 since successive ratios $a_{j+1}/a_j\le1/{\mathrm{e}}$. The term at $m$ is bounded absolutely. After it $|W_{m+l}|\le C\exp(-(2^{l-1}-1)2^m)$ for $l\ge1$. Hence

$$
\sum_{j\ge0}|W_j|\le C,\qquad
 \sum_{j\ge0}|W_j|\Phi(1+2^j)
      \le C_\delta\Phi(1+2^m)
      \le C'_\delta\Phi(1+\log(1+|s|)).
$$

 Use the same comparison of $\Phi$ as in [§8.4(iii)](#subsection-slower-growth-for-fractional-tests-a-single-column-with-little-oh-growth). Multiply $(X_{a_j},Y_{a_j})$ in [(8.4.3)](#equation-slower-growth-for-fractional-tests-moving-a-power-into-the-row-2) by $W_j$ and sum. The convergence is locally uniform, and the two bounds give [(8.4.6)](#equation-slower-growth-for-fractional-tests-the-singular-coefficient-stays-bounded). $\square$

**Why this does not give the endpoint.** In [(8.4.6)](#equation-slower-growth-for-fractional-tests-the-singular-coefficient-stays-bounded) replacing $|s|$ by ${\operatorname{Re}} s$ throughout would give a bounded $G$. Indeed, for $\varepsilon>0$ consider $G_\varepsilon=G((1-p)/2)^\varepsilon$ using the power equal to a positive number at $p=0$. It tends uniformly to zero near $p=1$ for fixed $\varepsilon$ by the growth bound. On the distinguished torus of $r{\mathbb D^2}$, where $|1-p|$ is bounded below, ${\operatorname{Re}} s\to0$ uniformly as $r\uparrow1$. Thus the maximum principle would give ${\left\|G_\varepsilon\right\|_{\infty}}\le C_\delta$ independently of $\varepsilon$. Let $\varepsilon\downarrow0$.

With $p=zw,\ F=R\circ\Psi$ as in [§7.2(xxiii)](right-sides-and-the-small-exponent-limit.md#subsection-right-sides-for-a-fixed-generator-what-a-uniform-bound-would-prove), the rescaling in [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices) then gives a bounded inverse for every normalized $R$. The estimate actually obtained allows growth along the omitted tangential approaches.

<a id="subsection-slower-growth-for-fractional-tests-giving-a-small-weight-to-long-orbits"></a>

### (vi) Giving a small weight to long orbits

Let $S,T$ be commuting strict contractions on a finite dimensional Hilbert space $\mathcal H$. Write $A=F(S,T)$ for the corresponding operator row, $P=p(S,T)$, and $P_\oplus$ for its direct sum on the input space of $A$. Evaluation uses the Taylor series, absolutely convergent here. We use the complete two-variable von Neumann inequality. For example it follows from the one-disk model in [§33.8(xi)](size-and-rank-in-finite-tests.md#subsection-the-logarithmic-exponent-in-finite-tests-a-disk-multiplier-for-the-second-operator), by approximating dilates by polynomials and using the matrix disk inequality.

For $0<\alpha\le1$, take the coefficients of $(1-t)^{-\alpha}$,

$$
c_0=1,\quad c_n=\frac{\alpha(\alpha+1)\cdots(\alpha+n-1)}{n!},
  \qquad
  \left\|x\right\|_{P,\alpha}^2=\sum_{n\ge0}c_n\,\left\|P^{*n}x\right\|^2 .
$$

 At zero use $c_n=0$ for $n>0$, giving the original norm. The weights increase with $\alpha$. Their sums converge in the displayed norm by strictness.

<a id="theorem-fractional-test-theorem"></a>

#### Theorem 8.4.3. Fractional test theorem

 For $p=z,w,zw$ and each $0<\alpha\le1$,

<a id="equation-slower-growth-for-fractional-tests-giving-a-small-weight-to-long"></a>

$$
\boxed{\quad
     \left\|x\right\|_{P,\alpha}\le
     C_\delta\Phi(1/\alpha)\,\left\|A^*x\right\|_{P_\oplus,\alpha}.
       \quad}
\tag{8.4.7}
$$

 The same conclusion applies after independent disk automorphisms in the two coordinates. Use [(8.4.2)](#equation-slower-growth-for-fractional-tests-moving-a-power-into-the-row) on the row composed with the inverses of these automorphisms, then return to the original bidisk before evaluation.

A bound independent of $\alpha$ for even one of the three choices of $p$ would imply $AA^*\ge c_\delta I$ by taking $\alpha\downarrow0$. Finite interpolation then gives the uniform bidisk corona bound. [§8.4(ix)](#subsection-slower-growth-for-fractional-tests-fractional-powers-in-one-of-the-weights)–[§8.4(x)](#subsection-slower-growth-for-fractional-tests-multiplying-a-kernel-by-one-disk-factor) give two other ways to express the test.

<a id="subsection-slower-growth-for-fractional-tests-absorbing-the-last-shift"></a>

### (vii) Absorbing the last shift

Let $u_n={\left\|P^{*n}x\right\|}$, $v_n={\left\|P_\oplus^{*n}A^*x\right\|}$, two nonincreasing sequences. Fix an integer $L\ge2$. For $n\ge0$ set $k=\lfloor n/2\rfloor$ and $b=L(n+1)$. Apply [(8.4.2)](#equation-slower-growth-for-fractional-tests-moving-a-power-into-the-row) with right side $p^{n-k}$ and $D=b-k$, multiply by $p^k$, evaluate and take adjoints. Commutation and the two-variable inequality give

<a id="equation-slower-growth-for-fractional-tests-absorbing-the-last-shift"></a>

$$
u_n\le C_\delta\Phi(1+\log(1+2L))\,v_k
                                +C_\delta u_b .
\tag{8.4.8}
$$

 Indeed $(b-k)/(n-k+1)\le2L$. In the first term the factor $P^{*k}$ acts before $A^*$ or, equivalently, $P_\oplus^{*k}$ acts after it.

Since $c_n$ decrease, $\sum c_n v_{\lfloor n/2\rfloor}^2 \le2\sum c_n v_n^2$. For the last term we claim

<a id="equation-slower-growth-for-fractional-tests-absorbing-the-last-shift-2"></a>

$$
\sum_{n\ge0}c_n u_{L(n+1)}^2
                    \le C L^{-\alpha}\sum_{n\ge0}c_n u_n^2 .
\tag{8.4.9}
$$

 It suffices to check $u_n^2=\mathbf{1}_{\{n<N\}}$ by positive superposition. Use the cumulative weights

$$
B_N=\sum_{0\le n<N}c_n=\prod_{j=1}^{N-1}(1+\alpha/j),
                \qquad B_N\asymp N^\alpha\quad(N\ge1).
$$

 The identity follows by induction. For the comparison use $0\le x-\log(1+x)\le x^2/2$ and sum over $j$. There are at most $N/L$ contributing terms on the left. This proves [(8.4.9)](#equation-slower-growth-for-fractional-tests-absorbing-the-last-shift-2) with an absolute constant.

Take the weighted square norm in [(8.4.8)](#equation-slower-growth-for-fractional-tests-absorbing-the-last-shift) and use [(8.4.9)](#equation-slower-growth-for-fractional-tests-absorbing-the-last-shift-2). For $L=\lceil\exp(C'_\delta/\alpha)\rceil$ with $C'_\delta$ large the coefficient of the last norm is at most $1/2$. Absorption proves [(8.4.7)](#equation-slower-growth-for-fractional-tests-giving-a-small-weight-to-long). $\square$

<a id="subsection-slower-growth-for-fractional-tests-changing-the-metric-on-the-test-space"></a>

### (viii) Changing the metric on the test space

Write $\operatorname{Ad}_P(Q)=P Q P^*$ and

$$
W_\alpha=(I-\operatorname{Ad}_P)^{-\alpha}(I)
                   =\sum_{n\ge0} c_n P^n P^{*n}.
$$

 The notation for the inverse power refers to the convergent binomial series of the linear map. We have $I\le W_\alpha\le(1-\left\|P\right\|^2)^{-\alpha}I$. In particular [(8.4.7)](#equation-slower-growth-for-fractional-tests-giving-a-small-weight-to-long) is exactly

<a id="equation-slower-growth-for-fractional-tests-changing-the-metric-on-the-test"></a>

$$
W_\alpha\le C_\delta^2\Phi(1/\alpha)^2
                       \sum_i A_i W_\alpha A_i^*.
\tag{8.4.10}
$$

 Use commutation to move $P^n$ across every $A_i$. The pair in the new metric,

$$
W_\alpha^{-1/2}S W_\alpha^{1/2},\qquad
     W_\alpha^{-1/2}T W_\alpha^{1/2},
$$

 is contractive since $S W_\alpha S^*\le\left\|S\right\|^2 W_\alpha$ and similarly for $T$. The usual output lower bound therefore holds for the row at this new pair, with inverse cost $C_\delta\Phi(1/\alpha)$.

**A relative version.** For $Q\ge0$ with $SQS^*\le Q,\ TQT^*\le Q$, [(8.4.10)](#equation-slower-growth-for-fractional-tests-changing-the-metric-on-the-test) holds with $W_\alpha$ replaced by

$$
(I-\operatorname{Ad}_P)^{-\alpha}(Q).
$$

 For $Q>0$ and strict inequalities, use [(8.4.10)](#equation-slower-growth-for-fractional-tests-changing-the-metric-on-the-test) on the pair conjugated by $Q^{-1/2}$ and undo the similarity. For any other $Q$ use $Q+\varepsilon I$ and let $\varepsilon\downarrow0$, using the original strict contractivity. No commutation of $Q$ with the pair is required.

When $\alpha=1$ the power is the ordinary geometric sum. At $\alpha=0$ the new metric is the old one for $Q=I$. Quantitative control on the path between them is the issue.

<a id="subsection-slower-growth-for-fractional-tests-fractional-powers-in-one-of-the-weights"></a>

### (ix) Fractional powers in one of the weights

For positive semidefinite matrices $Q,R$ suppose

$$
S^* Q S\le Q,\quad T^* Q T\le Q,\qquad
     B=(I-\operatorname{Ad}_P)^{-\alpha}(R).
$$

 Here $R$ need not satisfy an inequality with either coordinate. Then

<a id="equation-slower-growth-for-fractional-tests-fractional-powers-in-one-of-the"></a>

$$
{\operatorname{Tr}}(QB)\le C_\delta^2\Phi(1/\alpha)^2
                     {\operatorname{Tr}}\left(Q\sum_i A_i B A_i^*\right).
\tag{8.4.11}
$$

 For $p=z,w,zw$, apply the relative version of [(8.4.10)](#equation-slower-growth-for-fractional-tests-changing-the-metric-on-the-test) to $S^*,T^*$ and the row with conjugated Taylor coefficients. Its values at the adjoint pair are the $A_i^*$. Multiply by $R$ and take the trace. Cyclic permutation under the trace and commutation with $P$ give [(8.4.11)](#equation-slower-growth-for-fractional-tests-fractional-powers-in-one-of-the). Equivalently the condition on $B$ is $(I-\operatorname{Ad}_P)^\alpha(B)\ge0$.

**The inverse matrix as a weight.** Write $H=\sum A_i A_i^*$ and $m$ for the row length. Matrix $H$ is invertible by [(8.4.10)](#equation-slower-growth-for-fractional-tests-changing-the-metric-on-the-test), since $W_\alpha$ is positive definite. We have $S H S^*\le H$ by commutation, and the same for $T$. Thus $Q=H^{-1}$ is allowed in [(8.4.11)](#equation-slower-growth-for-fractional-tests-fractional-powers-in-one-of-the), by the contraction inequality for $H^{-1/2} S H^{1/2}$ and its adjoint. Since $A^* Q A$ is an orthogonal projection, each $A_i^* Q A_i\le I$. Hence

<a id="equation-slower-growth-for-fractional-tests-fractional-powers-in-one-of-the-2"></a>

$$
{\operatorname{Tr}}(QB)\le m C_\delta^2
                                 \Phi(1/\alpha)^2{\operatorname{Tr}} B .
\tag{8.4.12}
$$

 This extends the orbit bound in [§33.3(vii)](size-and-rank-in-finite-tests.md#subsection-trace-bounds-a-necessary-condition-on-a-costly-direction), to fractional weights. The factor $m$ occurs in this consequence only. At $\alpha=1$, [§33.3](size-and-rank-in-finite-tests.md#section-trace-bounds) also allows a weaker assumption on $Q$ for coordinate powers.

<a id="subsection-slower-growth-for-fractional-tests-multiplying-a-kernel-by-one-disk-factor"></a>

### (x) Multiplying a kernel by one disk factor

Take points $\lambda_i=(z_i,w_i)\in{\mathbb D^2}$ and a positive semidefinite matrix $K=(K_{ij})$ such that

$$
[(1-z_i\bar z_j)K_{ij}]\ge0,\qquad
               [(1-w_i\bar w_j)K_{ij}]\ge0.
$$

 These are the admissible kernel matrices. Write $p_i=p(\lambda_i)$. Then

<a id="equation-slower-growth-for-fractional-tests-multiplying-a-kernel-by-one-disk"></a>

$$
\boxed{\quad
    \left[
      (F(\lambda_i)F(\lambda_j)^*-\varepsilon_\alpha^2)
             \frac{K_{ij}}{(1-p_i\bar p_j)^\alpha}
    \right]\ge0,\qquad
           \varepsilon_\alpha=\frac{1}{C_\delta\Phi(1/\alpha)} .
            \quad}
\tag{8.4.13}
$$

 Apply the relative version of [(8.4.10)](#equation-slower-growth-for-fractional-tests-changing-the-metric-on-the-test) to the diagonal matrices with entries $z_i,w_i$, using $Q=K$. Entrywise summation gives [(8.4.13)](#equation-slower-growth-for-fractional-tests-multiplying-a-kernel-by-one-disk) with the binomial branch. The new kernel is still admissible by the Schur product theorem.

**Why the limit matters.** At $\alpha=0$ a fixed positive lower bound in [(8.4.13)](#equation-slower-growth-for-fractional-tests-multiplying-a-kernel-by-one-disk) for all finite sets and admissible $K$ is equivalent to bounded analytic division. This is the finite interpolation test in [§33.8(xviii)](size-and-rank-in-finite-tests.md#subsection-the-logarithmic-exponent-in-finite-tests-the-finite-interpolation-step-in), using separation of the two positive cones and a contractive realization followed by a normal limit. Necessity also follows by applying the two-variable inequality to the column solution.

For each finite set with fixed $K$ the new kernel tends to $K$ as $\alpha\downarrow0$. The lower bound $\varepsilon_\alpha$ obtained above tends to zero. Thus passage to the limit only gives the automatic positive matrix with the term $-\varepsilon_\alpha^2$ removed. Keeping this term at a fixed size is precisely the required improvement.

<a id="subsection-slower-growth-for-fractional-tests-approaching-the-hardy-norm-from-the-disk"></a>

### (xi) Approaching the Hardy norm from the disk

Let $E=\bigoplus_{j=0}^l E_j$ be a finite graded Hilbert space. Suppose $a(z)$ is an analytic matrix on the disk lowering degree by one, with

$$
a^2=0,\qquad \kappa^2 I\le aa^*+a^*a\le I
                              \quad (0<\kappa<1).
$$

 Use $A=a|_{E_1}:E_1\to E_0$ in this section, and put $\gamma=2\arccos(\kappa)/\pi$ in $\Phi$.

Let $0<\alpha\le1$. Give analytic vectors the norm

$$
\left\|f\right\|_{\alpha}^2=
          \alpha\int_{\mathbb D} \left\|f(t)\right\|^2(1-|t|^2)^{\alpha-1}
                                      \frac{{\,d} A_0(t)}\pi
        =\sum_{j\ge0}\frac{\left\|f_j\right\|^2}{B_{j+1}},
$$

 where $dA_0$ is ordinary area and $f_j$ is the Taylor coefficient of degree $j$. Use orthogonality and integrate the radial monomials by parts to obtain the product from [§8.4(vii)](#subsection-slower-growth-for-fractional-tests-absorbing-the-last-shift). The reproducing kernel is $(1-t\bar u)^{-1-\alpha}$.

<a id="theorem-weighted-division-theorem"></a>

#### Theorem 8.4.4. Weighted division theorem

 For every analytic $f$ with finite norm as above and values in $E_0$, there is an analytic vector $g$ in $E_1$ with

<a id="equation-slower-growth-for-fractional-tests-approaching-the-hardy-norm-from-the"></a>

$$
A g=f,\qquad
       \left\|g\right\|_\alpha\le C_\kappa\Phi(1/\alpha)\left\|f\right\|_\alpha .
\tag{8.4.14}
$$

 The estimate is independent of the dimensions. The subscript $\alpha$ denotes a weighted Bergman norm in this section. [§8.4(vi)](#subsection-slower-growth-for-fractional-tests-giving-a-small-weight-to-long-orbits) uses two subscripts for the orbit norm.

This theorem holds at the level of the general complex. A scalar bidisk row gives such complexes as in [§33.8(xi)](size-and-rank-in-finite-tests.md#subsection-the-logarithmic-exponent-in-finite-tests-a-disk-multiplier-for-the-second-operator)–[§33.8(xii)](size-and-rank-in-finite-tests.md#subsection-the-logarithmic-exponent-in-finite-tests-a-scalar-slice-controls-every-degree). A general complex need not have that particular form.

<a id="subsection-slower-growth-for-fractional-tests-a-second-use-of-the-same-sequence-estimate"></a>

### (xii) A second use of the same sequence estimate

Write $L=M_t^*$ for the backward shift on disk Hardy space, using it at any required multiplicity. For an $E_0$-valued analytic polynomial $x$ put $y=M_A^* x$, where the adjoint uses the Hardy norm. It is an $E_1$-valued polynomial. The disk inequality [(7.2.6)](right-sides-and-the-small-exponent-limit.md#equation-right-sides-for-a-fixed-generator-a-lower-bound-needed-only-on-2), with $b=t^D,\ Q=t^n I$, gives

<a id="equation-slower-growth-for-fractional-tests-a-second-use-of-the-same"></a>

$$
\left\|L^n x\right\|_{H^2}\le C_\kappa\left[
    \Phi\left(1+\log\left(1+\frac{D}{n+1}\right)\right)
        \left\|y\right\|_{H^2}+\left\|L^D x\right\|_{H^2}\right].
\tag{8.4.15}
$$

 Indeed the complex gap holds on the entire disk. For the two embedding norms in that inequality take threshold $1/2$ and radial majorant $|t|^n$. The transition integral is bounded by $2\int_0^1 D r^D\,dr$. The other radial integral is bounded by $\int_0^{2^{-2/D}} v^{n/2}(1-v)^{-1}\,dv$, up to the additive one. Splitting at $1-1/(n+1)$ gives the displayed logarithm as in [§7.2(xxii)](right-sides-and-the-small-exponent-limit.md#subsection-right-sides-for-a-fixed-generator-the-logarithmic-right-side-and-powers).

Use [(8.4.15)](#equation-slower-growth-for-fractional-tests-a-second-use-of-the-same) on $L^k x$, since $M_A^* L^k=L^k M_A^*$. With $u_j=\left\|L^j x\right\|_{H^2}$, $v_j=\left\|L^j y\right\|_{H^2}$ this gives [(8.4.8)](#equation-slower-growth-for-fractional-tests-absorbing-the-last-shift) for the same choices of integers. [§8.4(vii)](#subsection-slower-growth-for-fractional-tests-absorbing-the-last-shift) therefore gives

$$
\sum_{j\ge0} B_{j+1}\left\|x_j\right\|^2
     \le C_\kappa^2\Phi(1/\alpha)^2
                    \sum_{j\ge0} B_{j+1}\left\|y_j\right\|^2
$$

 by summing the coefficient tails.

The two sides use the dual norms under the Hardy coefficient pairing. Thus the functional $M_A^*x\mapsto\langle f,x\rangle$, using this pairing, has norm at most $C_\kappa\Phi(1/\alpha)\left\|f\right\|_\alpha$ on these test polynomials in the dual norm. Extend by Hahn–Banach and represent by $g$ in the original weighted space. Testing each coefficient gives $Ag=f$, proving [(8.4.14)](#equation-slower-growth-for-fractional-tests-approaching-the-hardy-norm-from-the). $\square$

<a id="subsection-slower-growth-for-fractional-tests-a-limitation-at-the-level-of-complexes"></a>

### (xiii) A limitation at the level of complexes

For fixed $0<\kappa<1$, no fixed exponent smaller than $\gamma=2\arccos(\kappa)/\pi$ works as a power of $1/\alpha$ in [(8.4.14)](#equation-slower-growth-for-fractional-tests-approaching-the-hardy-norm-from-the) for all complexes of [§8.4(xi)](#subsection-slower-growth-for-fractional-tests-approaching-the-hardy-norm-from-the-disk).

Here we use the examples of [§34.3(vii)](operator-ideals-and-matrix-errors.md#subsection-the-critical-schatten-exponent-returning-to-the-actual-powers)–[§34.3(ix)](operator-ideals-and-matrix-errors.md#subsection-the-critical-schatten-exponent-splittings-finite-sections-and-commuting-rows). For clarity, the facts needed for this deduction are as follows. Choose $d$ with $\kappa<d<1$ and set $\gamma_d=2\arccos(d)/\pi$. There are polynomial exact complexes with gap at least $\kappa$ and right sides $f$ of Hardy norm one for which any solution of the equation modulo $t^N$ requires the first $N$ output coefficients to have Euclidean sum-of-squares norm at least

$$
c_d n^{\gamma_d},\qquad
                   \log N\le C_{d,\kappa} n .
$$

 The construction uses the right side $D v$ from [§34.3(ix)](operator-ideals-and-matrix-errors.md#subsection-the-critical-schatten-exponent-splittings-finite-sections-and-commuting-rows) and geometric spacing of the degrees. A fixed spacing suffices since a smaller gap $\kappa<d$ is used. The coefficient identity reads only indices below $N$.

Take $\alpha=1/n$. The input has weighted norm at most one, while $B_N\le C N^\alpha\le C'_{d,\kappa}$. Any solution in [(8.4.14)](#equation-slower-growth-for-fractional-tests-approaching-the-hardy-norm-from-the) must have weighted norm at least $c_{d,\kappa} n^{\gamma_d}$, by looking at the first $N$ coefficients. Given any proposed power below $\gamma$, choose $d$ close enough to $\kappa$ so that $\gamma_d$ exceeds that power. Let $n\to\infty$.

This does not determine whether the secondary logarithm in [(8.4.14)](#equation-slower-growth-for-fractional-tests-approaching-the-hardy-norm-from-the) is necessary. It also gives no lower bound for the scalar bidisk inverse cost. The complexes in this argument have not been realized as scalar functions of the two coordinate contractions required for that purpose.

<a id="subsection-slower-growth-for-fractional-tests-how-long-a-difficult-orbit-must-be"></a>

### (xiv) How long a difficult orbit must be

Use the notation of [§8.4(vi)](#subsection-slower-growth-for-fractional-tests-giving-a-small-weight-to-long-orbits)–[§8.4(ix)](#subsection-slower-growth-for-fractional-tests-fractional-powers-in-one-of-the-weights) and let $\eta$ be the smallest singular value of the output row, so $H=\sum A_i A_i^*\ge\eta^2 I$ with equality on a unit eigenvector $x$. From [(8.4.12)](#equation-slower-growth-for-fractional-tests-fractional-powers-in-one-of-the-2) with $R=xx^*$,

<a id="equation-slower-growth-for-fractional-tests-how-long-a-difficult-orbit-must"></a>

$$
\sum_{n\ge0}c_n\left\|P^n x\right\|^2
             \ge\frac{1}{m C_\delta^2\eta^2\Phi(1/\alpha)^2}
                    \qquad(0<\alpha\le1).
\tag{8.4.16}
$$

 Indeed the $n=0$ term on the left of [(8.4.12)](#equation-slower-growth-for-fractional-tests-fractional-powers-in-one-of-the-2) contributes $\eta^{-2}$. This is simultaneous in the exponent and the two coordinate choices, their product, and the automorphic variants of [§8.4(vi)](#subsection-slower-growth-for-fractional-tests-giving-a-small-weight-to-long-orbits).

There is also a bound that has no row length factor. By [(8.4.7)](#equation-slower-growth-for-fractional-tests-giving-a-small-weight-to-long),

$$
1\le C_\delta^2\Phi(1/\alpha)^2
                      \sum_{n\ge0} c_n\left\|P_\oplus^{*n}A^*x\right\|^2 .
$$

 If $P^N=0$, the sum is at most $B_N\eta^2$. Choosing $\alpha=1/(1+\log N)$ gives

$$
\eta^{-1}\le C_\delta\Phi(1+\log N).
$$

 For ${\left\|P\right\|}<1$ use the estimate for $W_\alpha$ in [§8.4(viii)](#subsection-slower-growth-for-fractional-tests-changing-the-metric-on-the-test-space) to obtain the same bound with $N$ replaced by $1/(1-\left\|P\right\|^2)$.

**What remains.** A sequence of small singular values would require long orbits even with very small fractional powers in [(8.4.16)](#equation-slower-growth-for-fractional-tests-how-long-a-difficult-orbit-must). Neither the length nor the size of the finite space is bounded in the interpolation test. The scalar question is whether the loss in [(8.4.7)](#equation-slower-growth-for-fractional-tests-giving-a-small-weight-to-long) can be removed for that specific family, or equivalently whether [(8.4.13)](#equation-slower-growth-for-fractional-tests-multiplying-a-kernel-by-one-disk) holds with a common positive lower bound. [§8.4(xiii)](#subsection-slower-growth-for-fractional-tests-a-limitation-at-the-level-of-complexes) explains why treating an arbitrary analytic complex leaves room for growth. [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices) supplies an additional scalar structure in [(8.4.6)](#equation-slower-growth-for-fractional-tests-the-singular-coefficient-stays-bounded), whose tangential growth is still uncontrolled by a constant.

<a id="section-improvement-of-the-logarithmic-exponent"></a>

## 8.5. Improvement of the logarithmic exponent

When two ranges of scales are combined, a bound on their joint contribution can be smaller than the sum of the separate estimates. Iterating the improvement gives a power strictly below one on the logarithm. The dependence of that power on the row hypotheses remains important.

<a id="subsection-improvement-of-the-logarithmic-exponent-separating-the-two-halves-of-a-sum"></a>

### (i) Separating the two halves of a sum

The cost per scale in [§6.4(ix)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-passing-to-the-fractional-powers) and [§10.1(vi)](cofactors-and-the-analytic-correction.md#subsection-contour-formulas-and-determinant-splitting-an-exact-solution-with-one-logarithm) need not be added in full. For some $0<\alpha=\alpha(m,\delta)<1$, one can replace

<a id="equation-improvement-of-the-logarithmic-exponent-separating-the-two-halves-of-a"></a>

$$
1+\log R\quad\text{by}\quad (1+\log R)^\alpha
\tag{8.5.1}
$$

 in the following bounds, with new constants:

- [(6.4.3)](structured-data-and-the-singular-reduction.md#equation-a-singular-inner-function-and-a-complementary-3) for $S_t E$, with $R=1/t$;

- the bound for $F G_N=E_N$ in [§10.1(vi)](cofactors-and-the-analytic-correction.md#subsection-contour-formulas-and-determinant-splitting-an-exact-solution-with-one-logarithm), with $R=N$;

- [(28.9.14)](finite-tests-and-polynomial-relations.md#equation-finite-disk-tests-and-prescribed-taylor-zeros-a-logarithmic-bound-for-all-finite) and [(28.9.16)](finite-tests-and-polynomial-relations.md#equation-finite-disk-tests-and-prescribed-taylor-zeros-an-estimate-for-shifted-right-sides) for the disk algebra with missing coefficients, taking $R=N$ and $R=\max(1,N/q)$, respectively;

- [(34.5.4)](operator-ideals-and-matrix-errors.md#equation-derivative-and-distance-tests-on-matrices-different-directions-for-different-generators-2) for rows with one free entry, with $R=1+L$.

The exponent is uniform in the same parameters as the bounds. The proof works for all finite row lengths. It uses the contour calculation twice, first for consecutive differences and then to separate *arbitrary* earlier and later sums.

<a id="lemma-a-lemma-on-bounded-multipliers"></a>

#### Lemma 8.5.1. A lemma on bounded multipliers

 Let $\mathcal A$ be either $A$ or $A_N$ of [(28.9.1)](finite-tests-and-polynomial-relations.md#equation-finite-disk-tests-and-prescribed-taylor-zeros-two-families-of-averages-suffice). Let $F\in\mathcal A^m$. Write $d\preceq b$ if $d=F V$ with $V\in\mathcal A^m$ satisfying $|V(x)|\le b\sigma(x)$ in Euclidean norm. Here $0<\sigma\le 1$ is any fixed continuous function on the open domain. Suppose $a_0,\ldots,a_l\in\mathcal A$ satisfy, for $K\ge1$,

<a id="equation-improvement-of-the-logarithmic-exponent-separating-the-two-halves-of-a-2"></a>

$$
\begin{aligned}
   {\left\|a_j\right\|_{\infty}}&\le K,\qquad a_{j+1}-a_j\preceq K,\\
   a_i(1-a_j)&\preceq K\qquad (0\le i\le j\le l).
 \end{aligned}
\tag{8.5.2}
$$

 Then for every $0\le r<s\le l$,

<a id="equation-improvement-of-the-logarithmic-exponent-separating-the-two-halves-of-a-3"></a>

$$
a_s-a_r\preceq C_K (s-r)^\alpha,\qquad
        \alpha=\log_2\sqrt{4-1/(4K^2)}<1 .
\tag{8.5.3}
$$

 The product condition includes $i=j$. Reversing the order of the sequence allows the analogous decreasing version of the lemma.

<a id="subsection-improvement-of-the-logarithmic-exponent-how-much-can-the-two-sums-reinforce-each-other"></a>

### (ii) How much can the two sums reinforce each other?

Let $\mu$ be any probability measure of compact support inside the domain. Let ${\cal H}_0,{\cal H}_1$ denote the closures of $\mathcal A$ in $L^2(\mu)$ and $L^2(\sigma^{-2}\mu)$ respectively. They agree as sets. Write $T:{\cal H}_1^m\to{\cal H}_1$ for multiplication by $F$ and $M_d:{\cal H}_0\to{\cal H}_1$ for multiplication by $d$. Fix $h\in{\cal H}_1$ and put $\eta={\left\|T^*h\right\|}$. Then

$$
d\preceq b\quad\Longrightarrow\quad
                          {\left\|M_d^*h\right\|}\le b\eta .
$$

 Indeed $M_d=T M_V$ with ${\left\|M_V:{\cal H}_0\to{\cal H}_1^m\right\|}\le b$. The case $\eta=0$ in [(8.5.5)](#equation-improvement-of-the-logarithmic-exponent-how-much-can-the-two-sums-2) follows by telescoping.

Split an interval at any intermediate $j$, and put

$$
x=M_{a_j-a_r}^*h,\qquad y=M_{a_s-a_j}^*h\qquad\text{in }{\cal H}_0 .
$$

 Let $P$ be the adjoint of multiplication by $a_j$ on ${\cal H}_0$. By the last condition of [(8.5.2)](#equation-improvement-of-the-logarithmic-exponent-separating-the-two-halves-of-a-2),

$$
{\left\|(I-P)x\right\|}\le2K\eta,\qquad {\left\|P y\right\|}\le2K\eta .
$$

 For the second bound use $a_j(a_s-a_j)=a_j(1-a_j)-a_j(1-a_s)$. Consequently

<a id="equation-improvement-of-the-logarithmic-exponent-how-much-can-the-two-sums"></a>

$$
{\left\|x\right\|}\le K{\left\|x-y\right\|}+4K\eta .
\tag{8.5.4}
$$

 Suppose both norms are at most $B\ge16K\eta$. If ${\left\|x\right\|}\le3B/4$ then ${\left\|x+y\right\|}\le7B/4$. Otherwise [(8.5.4)](#equation-improvement-of-the-logarithmic-exponent-how-much-can-the-two-sums) gives ${\left\|x-y\right\|}\ge B/(2K)$. In the latter case the parallelogram law gives

$$
\left\|x+y\right\|^2\le4B^2-\left\|x-y\right\|^2\le(4-1/(4K^2)) B^2 .
$$

 Thus both cases give ${\left\|x+y\right\|}\le2^\alpha B$.

Bisect intervals of length at most $2^p$ into intervals of length at most $2^{p-1}$ whenever their length exceeds one. Induction starting with $16K\eta$ at length one proves

<a id="equation-improvement-of-the-logarithmic-exponent-how-much-can-the-two-sums-2"></a>

$$
{\left\|M_{a_s-a_r}^*h\right\|}\le 32K(s-r)^\alpha{\left\|T^*h\right\|}.
\tag{8.5.5}
$$

 Only the two halves at one split were compared at a time. No orthogonality between nonadjacent terms was assumed.

<a id="subsection-improvement-of-the-logarithmic-exponent-from-all-weights-to-a-bounded-column"></a>

### (iii) From all weights to a bounded column

Suppose $d\in\mathcal A$ and ${\left\|M_d^*h\right\|}\le C{\left\|T^*h\right\|}$ for all the measures and vectors above. Since $\left\|1\right\|_{{\cal H}_0}=1$, the functional on $T^*h$ obtained by pairing $M_d^*h$ with 1 has norm at most $C$. By Hilbert space duality there is a $Y\in{\cal H}_1^m$ with

$$
T Y=d,\qquad \int |Y|^2\sigma^{-2}\,d\mu\le C^2.
$$

 This equation holds in ${\cal H}_1$. It need only hold almost everywhere for $\mu$.

**Recovering analyticity.** Fix any compact set $D$ in the domain and any $R>0$. For columns $Z\in\mathcal A^m$ consider

$$
\Phi_Z= |Z|^2\sigma^{-2}+R|F Z-d|^2
                       \qquad\text{on }D.
$$

 For every probability measure on $D$, approximation of its $Y$ in ${\cal H}_1^m$ by such columns gives $\inf_Z\int\Phi_Z\,d\mu\le C^2$. The set of real continuous majorants of the $\Phi_Z$ is convex by convexity of the squared norm. If it misses the open set of functions strictly below $(C+\epsilon)^2$, separation gives a nonzero positive functional by upward closure. Its normalization is a probability measure contradicting the infimum just proved. Thus a single $Z$ satisfies

$$
|Z|\le(C+\epsilon)\sigma,\qquad
                  |F Z-d|\le(C+\epsilon)/\sqrt R\quad\text{on }D.
$$

 Take an exhaustion by compact sets, $R\uparrow\infty$ and $\epsilon\downarrow0$. Normal families give a solution with $|Z|\le C\sigma$ everywhere. All prescribed Taylor zeros are preserved. This proves $d\preceq C$ and hence [(8.5.3)](#equation-improvement-of-the-logarithmic-exponent-separating-the-two-halves-of-a-3). $\square$

The restriction $\sigma\le 1$ can be replaced by any finite upper bound, since that still gives a bounded final column. No invertibility of $F$ in $\mathcal A$ was used. In particular the argument applies to $F$ in [(6.4.1)](structured-data-and-the-singular-reduction.md#equation-a-singular-inner-function-and-a-complementary) without including $S$ among its entries.

<a id="subsection-improvement-of-the-logarithmic-exponent-retaining-the-decay-inside-the-bidisk"></a>

### (iv) Retaining the decay inside the bidisk

Use the decreasing sequence $e_i$ from [(6.4.15)](structured-data-and-the-singular-reduction.md#equation-a-singular-inner-function-and-a-complementary-passing-to-the-fractional-powers). If $i\le j$ then

$$
e_j(1-e_i)=F\big(e_j y_i+S_{2^{-i}-2^{-j-1}} u_i v_j\big).
$$

 The displayed column is bounded by $C\min(1,2^j/X)$, where $X={\operatorname{Re}} Q$. On any interval $[r,s]$ we can therefore use [(8.5.2)](#equation-improvement-of-the-logarithmic-exponent-separating-the-two-halves-of-a-2) in reverse order with $\sigma=\min(1,2^s/X)$, using $L_i$ from [§6.4(ix)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-passing-to-the-fractional-powers) for the consecutive differences. This proves

<a id="equation-improvement-of-the-logarithmic-exponent-retaining-the-decay-inside-the-bidisk"></a>

$$
F B_{r,s}=e_r-e_s,\qquad
       |B_{r,s}|\le C(s-r)^\alpha\min(1,2^s/X).
\tag{8.5.6}
$$

 All intervals use the same $K$ and hence the same $\alpha<1$.

Choose $N$ as in [(6.4.16)](structured-data-and-the-singular-reduction.md#equation-a-singular-inner-function-and-a-complementary-passing-to-the-fractional-powers-2), the first nonnegative integer with $2^{-N-1}\le t$. Partition $[0,N]$ with endpoints $N,N-1,N-2, N-4,N-8,\ldots$, stopping at zero and shortening the last interval when needed. In [(6.4.16)](structured-data-and-the-singular-reduction.md#equation-a-singular-inner-function-and-a-complementary-passing-to-the-fractional-powers-2) replace the sum of $L_i$ by the sum of $B_{r,s}$ over the resulting intervals. The equation is unchanged. The new column satisfies

<a id="equation-improvement-of-the-logarithmic-exponent-retaining-the-decay-inside-the-bidisk-2"></a>

$$
F G_t=S_t E,\qquad
 |G_t(x)|\le C\left(1+{\log^{+}}
              \frac{1}{t\max(1,X(x))}\right)^\alpha .
\tag{8.5.7}
$$

 Indeed the last term in [(6.4.16)](structured-data-and-the-singular-reduction.md#equation-a-singular-inner-function-and-a-complementary-passing-to-the-fractional-powers-2) and the interval with $s=N$ are bounded. For the others, put $h=N-s$, running over positive powers of two. The length is at most $h$. With $D=\max(0,N-\log_2\max(1,X))$, the remaining sum is bounded by

$$
C\sum_h h^\alpha\min(1,2^{D-h}).
$$

 For $h\le2(D+1)$ sum the geometric progression, and for larger $h$ use $2^{-h/2}$. The result is $O((1+D)^\alpha)$, giving [(8.5.7)](#equation-improvement-of-the-logarithmic-exponent-retaining-the-decay-inside-the-bidisk-2), including when $N=0$. $\square$

<a id="subsection-improvement-of-the-logarithmic-exponent-a-holomorphic-choice-of-scale"></a>

### (v) A holomorphic choice of scale

One can also improve the power of the logarithm in [(10.3.1)](cofactors-and-the-analytic-correction.md#equation-approach-regions-and-boundary-correction-a-bound-that-depends-on-the). For ${\operatorname{Re}} c\le0$ put $q=Q-c,\ t_n=2^{-n}$, and set

$$
p_n(q)=\frac{\exp(-t_n q)}{1+t_n q},\qquad
     p_{-1}=0,\quad \psi_n=p_n-p_{n-1}.
$$

 The sum of the $\psi_n$ for $n\ge0$ equals 1. Define

$$
{\cal G}(x,c)=
            \sum_{n\ge0}\psi_n(q)\exp(t_n Q)\,G_{t_n}(x),
$$

 with the columns of [(8.5.7)](#equation-improvement-of-the-logarithmic-exponent-retaining-the-decay-inside-the-bidisk-2). Write $a=1+|q|$, so that $a\ge1+X$. We have

$$
|\psi_n(q)\exp(t_n Q)|
               \le C\min(t_n a,(t_n a)^{-1}).
$$

 For $t_n a\ge1$ this follows from ${\operatorname{Re}} q\ge X$ and the denominators, for $t_n a<1$ from the difference and a derivative bound near zero. Thus the series converges locally uniformly and $F{\cal G}=E$.

By [(8.5.7)](#equation-improvement-of-the-logarithmic-exponent-retaining-the-decay-inside-the-bidisk-2), the $n$-th column $G_{t_n}$ has size at most

$$
C\left(1+\log\frac{a}{1+X}+|n-\log_2 a|\right)^\alpha .
$$

 The prefactors decrease geometrically in $|n-\log_2 a|$, giving

<a id="equation-improvement-of-the-logarithmic-exponent-a-holomorphic-choice-of-scale"></a>

$$
|{\cal G}(x,c)|\le C\left(1+{\log^{+}}
                  \frac{|Q(x)-c|}{1+X(x)}\right)^\alpha .
\tag{8.5.8}
$$

 Here $a/(1+X)\le1+|q|/(1+X)$. This version is holomorphic for ${\operatorname{Re}} c<0$, continuous up to ${\operatorname{Re}} c=0$ locally in $x,c$. No entire dependence on $c$ is asserted for this formula.

In particular $E/(1+\log(1+Q))^\alpha\in{\mathcal I}$, using the branch of the power on the right half-plane. This right side still vanishes in the rescaling limit of [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices).

<a id="subsection-improvement-of-the-logarithmic-exponent-keeping-a-power-of-the-coordinate"></a>

### (vi) Keeping a power of the coordinate

For $p$ as in [§10.3(iii)](cofactors-and-the-analytic-correction.md#subsection-approach-regions-and-boundary-correction-uniform-control-in-one-approach-region), write $E_l=1-p^{8l} U_l$ and $F V_l=p^{2l} E_l$. On $r\le i\le j\le s$, put $l=2^i$, $k=2^j$. Then

$$
E_l(1-E_k)=F(p^{8k-2l}U_k V_l).
$$

 In view of [(10.1.10)](cofactors-and-the-analytic-correction.md#equation-contour-formulas-and-determinant-splitting-an-exact-solution-with-one-logarithm), the hypotheses of [(8.5.2)](#equation-improvement-of-the-logarithmic-exponent-separating-the-two-halves-of-a-2) hold for the increasing sequence $a_i=E_{2^i}$ with $\sigma=\max(\epsilon,|p|^{4\cdot2^r})$, $0<\epsilon<1$. Apply [(8.5.3)](#equation-improvement-of-the-logarithmic-exponent-separating-the-two-halves-of-a-3) and take a normal limit as $\epsilon\downarrow0$. This gives

<a id="equation-improvement-of-the-logarithmic-exponent-keeping-a-power-of-the-coordinate"></a>

$$
F D_{r,s}=E_{2^s}-E_{2^r},\qquad
             |D_{r,s}|\le C(s-r)^\alpha |p|^{4\cdot2^r}.
\tag{8.5.9}
$$

 Adding the first-scale column gives [(8.5.1)](#equation-improvement-of-the-logarithmic-exponent-separating-the-two-halves-of-a) for $E_{2^s}$. Exactly this bound for $p=z,w$ suffices in [§34.5(iv)](operator-ideals-and-matrix-errors.md#subsection-derivative-and-distance-tests-on-matrices-different-directions-for-different-generators). The construction of [(34.5.5)](operator-ideals-and-matrix-errors.md#equation-derivative-and-distance-tests-on-matrices-a-local-condition-on-the-distinguished) uses a fixed error and an independently bounded column, so [(34.5.4)](operator-ideals-and-matrix-errors.md#equation-derivative-and-distance-tests-on-matrices-different-directions-for-different-generators-2) improves as asserted.

In $A_N$ use [(28.9.15)](finite-tests-and-polynomial-relations.md#equation-finite-disk-tests-and-prescribed-taylor-zeros-a-logarithmic-bound-for-all-finite-2) and the same reasoning for $p=Z$ or $W$. In [§28.9(xii)](finite-tests-and-polynomial-relations.md#subsection-finite-disk-tests-and-prescribed-taylor-a-logarithmic-bound-for-all-finite-rows) replace the whole sum from the first to the last dyadic index by one application of [(8.5.9)](#equation-improvement-of-the-logarithmic-exponent-keeping-a-power-of-the-coordinate), with $\sigma=1$ sufficient here. For [(28.9.16)](finite-tests-and-polynomial-relations.md#equation-finite-disk-tests-and-prescribed-taylor-zeros-an-estimate-for-shifted-right-sides) just multiply that column by $Z^q$ or $W^q$. The number of steps is at most $C(1+{\log^{+}}(N/q))$ there. The first and last terms have fixed bounds. This proves the remaining claims of [(8.5.1)](#equation-improvement-of-the-logarithmic-exponent-separating-the-two-halves-of-a). $\square$

**An unrestricted right side.** For any $r\ge0$ there is a holomorphic column $Y_r$ with

<a id="equation-improvement-of-the-logarithmic-exponent-keeping-a-power-of-the-coordinate-2"></a>

$$
F Y_r=1-E_{2^r},\qquad
    |Y_r|\le C\left(1+{\log^{+}}\frac{1}{2^r(1-|p|)}\right)^\alpha .
\tag{8.5.10}
$$

 Sum [(8.5.9)](#equation-improvement-of-the-logarithmic-exponent-keeping-a-power-of-the-coordinate) over consecutive intervals starting at $r$ of lengths $1,2,4,8,\ldots$. For length $h$ the bound is $C h^\alpha\exp(-4\cdot 2^{r+h-1}(1-|p|))$. This is locally summable. Up to $h=2+\log_2^+(1/(2^r(1-|p|)))$ sum the geometric progression, and beyond that point use the exponential decay. This proves [(8.5.10)](#equation-improvement-of-the-logarithmic-exponent-keeping-a-power-of-the-coordinate-2).

<a id="subsection-improvement-of-the-logarithmic-exponent-improving-the-estimate-in-an-approach-region"></a>

### (vii) Improving the estimate in an approach region

For $v=1-bp,\ |b|\le1$, put $a=|v|,\ d=1-|p|$. In particular $0<d\le a\le2$. We will obtain a column with

<a id="equation-improvement-of-the-logarithmic-exponent-improving-the-estimate-in-an-approach"></a>

$$
FG=1,\qquad
                  |G(x,b)|\le C(1+\log(a/d))^\alpha .
\tag{8.5.11}
$$

 Begin at an arbitrary index $r\ge0$, with $l=2^r$. By [(10.3.7)](cofactors-and-the-analytic-correction.md#equation-approach-regions-and-boundary-correction-a-zero-at-the-chosen-angle), summing the modified differences from the first scale up to $l$, including the first-scale column in [§10.3(iii)](cofactors-and-the-analytic-correction.md#subsection-approach-regions-and-boundary-correction-uniform-control-in-one-approach-region), gives a lift of $(1-(bp)^{8l})E_l$ of size at most

$$
C+C\sum_{j=0}^{r-1}\min(1,2^j a)
                       \le C'(1+{\log^{+}}(l a)).
$$

 Add $b^{8l}p^{6l}V_l$ to obtain a lift of $E_l$. Adding $Y_r$ from [(8.5.10)](#equation-improvement-of-the-logarithmic-exponent-keeping-a-power-of-the-coordinate-2) gives a solution $Z_r$ for 1 with

$$
|Z_r|\le C\left[1+{\log^{+}}(l a)+
                              (1+{\log^{+}}(1/(l d)))^\alpha\right].
$$

To combine these solutions let $q_r=(1+2^r v)^{-1}$ for $r\ge0$ and $q_{-1}=1$. The weights $q_{r-1}-q_r$ sum to one and have moduli at most $C\min(2^r a,1/(2^r a))$, since ${\operatorname{Re}} v>0$ and $a\le2$. In

$$
G=\sum_{r\ge0}(q_{r-1}-q_r) Z_r
$$

 the weights therefore decay geometrically in $|r+\log_2 a|$. Also ${\log^{+}}(1/(l d))\le\log(a/d)+|\log(l a)|$. These bounds give [(8.5.11)](#equation-improvement-of-the-logarithmic-exponent-improving-the-estimate-in-an-approach) by summation. Local uniform convergence preserves the dependence on $b$ stated in [§10.3(iii)](cofactors-and-the-analytic-correction.md#subsection-approach-regions-and-boundary-correction-uniform-control-in-one-approach-region). $\square$

Thus [(10.1.11)](cofactors-and-the-analytic-correction.md#equation-contour-formulas-and-determinant-splitting-an-exact-solution-with-one-logarithm-2) also holds with the power $\alpha$ by taking $b=0$. A positive power of an unbounded logarithm still leaves room for unbounded solutions. The argument in [§8.5(i)](#subsection-improvement-of-the-logarithmic-exponent-separating-the-two-halves-of-a-sum) improves the sum by a fixed factor at each bisection. It supplies no bound independent of the length of the interval.

<a id="section-root-agreement-and-high-powers"></a>

## 8.6. Root agreement and high powers

Agreement of large powers permits several different choices of roots. The estimates below measure how that ambiguity affects inversion. The partial row estimates distinguish a lower bound for the full row from a lower bound for the entries left after the delayed one is removed.

<a id="proposition-a-uniform-obstruction-when-two-large-powers-almost-agree"></a>

### Proposition 8.6.1. A uniform obstruction when two large powers almost agree

A test for positive laws relevant to [Proposition 5.1.2](dual-tests-and-two-coordinate-trace-costs.md#proposition-the-last-gap-analytic-moments-and-the-full-corona-estimate). The estimate uses only scalar Hardy space on a circle, the one-variable Riesz projection in $L^2,L^4$, and elementary martingale estimates. The laws need not be Jensen.

<a id="part-a-uniform-obstruction-when-two-large-statement"></a>

#### (i) Statement

Consider finite analytic processes of points $(Z_j,W_j)$ starting at $(0,0)$ as in [§20.4(xii)](stochastic-tests-and-representing-laws.md#subsection-analytic-moments-along-successive-transitions-an-endpoint-division-estimate). At each step the maps on a parameter bidisk are bidisk algebra maps to the closed bidisk, taking the previous value at the center, and the sampling density $\rho$ represents zero and satisfies $0<c\le\rho\le C$ relative to product Haar. Use fixed $c,C$, arbitrary maps, dependences on the past, and arbitrary finite length $J$. For integers $n\ge4,\ m\ge1$, put

$$
D_j=Z_j^n-W_j^m,\qquad
 \eta=(E|D_J|^2)^{1/2},\qquad
             p=\lfloor(n-1)/3\rfloor,\quad \gamma=p/n .
$$

 Then

<a id="equation-a-uniform-obstruction-when-two-large-powers-statement"></a>

$$
\boxed{\quad |E\,Z_J^{n-1}\overline{W_J}|
                      \le C_{c,C}\left(\eta^{1/12}+m^{-1/2}\right).\quad}
\tag{8.6.1}
$$

 In particular the bound tends to zero for nearly equal powers and growing $m$, uniformly in $n$ and in the length. It persists on positive mixtures and weak limits, by concavity in $\eta^2$ and continuity of the boundary tests. The constants are independent of how the frequencies depend on the process.

For $(n,m)=(N+1,N)$ the last-gap laws [(5.1.10)](dual-tests-and-two-coordinate-trace-costs.md#equation-the-last-gap-analytic-moments-and-the-a-criterion-for-all-row-lengths) satisfy $D_J=0$ on their support but have $E z^{n-1}\bar w=a$. The same holds for the line version with $(n,m)=(N,N)$ for $N>2$. Consequently these positive laws with fixed nonzero $a$ cannot be obtained from the above processes with fixed bounds, even by approximating just the two quantities in [(8.6.1)](#equation-a-uniform-obstruction-when-two-large-powers-statement). This also precludes mixtures and arbitrarily many transitions with those bounds. It is a different obstruction from the simultaneous signed separation in [(4.3.27)](extremal-probabilities.md#equation-one-exceptional-set-for-every-fixed-bound-simultaneous-separation).

<a id="part-a-uniform-obstruction-when-two-large-elementary-energy-bounds"></a>

#### (ii) Elementary energy bounds

In each step suppress the time and label preceding values with a subscript 0. Use $\Delta A=A-A_0$. Write $\sum E$ for sum over steps with expectation over the past and the actual next law, and $\sum E_0\int$ for sum over steps with expectation over the past and parameter Haar at this step. Every analytic polynomial of the point is a martingale. In particular

<a id="equation-a-uniform-obstruction-when-two-large-powers-elementary-energy-bounds"></a>

$$
\sum E|\Delta A|^2\le E|A_J|^2,\qquad
 \sum E|D_0|^2|\Delta A|^2\le4\eta^2 \quad (|A|\le1).
\tag{8.6.2}
$$

 For the second use $D_0\Delta A=\Delta(DA)-A\Delta D$ and the first for $DA,D$. Both sums with Haar instead of the new law are bounded by $1/c$ times their bounds.

For a circle in one parameter at fixed other coordinate write $d\omega=(2/\pi)\log(1/|u|)\,dA_{\rm Euclidean}(u)$. Write $\mathfrak I$ for summation over the steps, the past, integration over the other coordinate with circle Haar, and integration with $d\omega$ on these disks. The choice of first or second parameter will be made separately, with identical bounds. A prime denotes the derivative on this disk. Green's formula for squared moduli gives

<a id="equation-a-uniform-obstruction-when-two-large-powers-elementary-energy-bounds-2"></a>

$$
\mathfrak I |A'|^2\le c^{-1} E|A_J|^2
\tag{8.6.3}
$$

 for point polynomials $A$. Indeed the slice variance is no greater after integration than the mean square about the preceding value, which is the value at the full center. Hence

<a id="equation-a-uniform-obstruction-when-two-large-powers-elementary-energy-bounds-3"></a>

$$
\mathfrak I |D|^2 |W'|^2\le4c^{-1}\eta^2,\qquad
      \mathfrak I |W|^{2k}|W'|^2\le c^{-1}(k+1)^{-2}
\tag{8.6.4}
$$

 for integers $k\ge0$, using $DW,D,W^{k+1}$. These extend to the analytic disk restrictions of algebra functions by Hardy limits.

One further bound holds at the preceding points:

<a id="equation-a-uniform-obstruction-when-two-large-powers-elementary-energy-bounds-4"></a>

$$
\sum E |W_0|^{2s}|\Delta W|^2\le (1+s)^{-1}
                                           \qquad (s>0).
\tag{8.6.5}
$$

 For $0<t<1$, the sum with $\mathbf1_{|W_0|\ge t}$ in place of $|W_0|^{2s}$ is at most $1-t^2$, by stopping the bounded martingale at its first visit to $\{|W|\ge t\}$, and bounding all subsequent squared changes in expectation by the remaining variance. Integrate against $2s t^{2s-1}dt$.

<a id="part-a-uniform-obstruction-when-two-large-two-one-variable-projections"></a>

#### (iii) Two one-variable projections

Set $q=n-1-p$, so $q-p\ge p$, $1/6\le\gamma\le1/3$, and $q/p\le4$. These follow by checking $n=3p+1,3p+2,3p+3$, $p\ge1$. Form on each parameter torus

$$
B=\rho\,\Delta(Z^p)=H_1+H_2,
                  \qquad H_1=P_{>0}^{(1)}B .
$$

 Since $B$ has no nonpositive-nonpositive coefficients by representation, $H_2$ has strictly positive second indices. Each $H$ in its own variable has zero constant and is a Hardy function. By the circle Riesz projection bounds applied in the first coordinate,

<a id="equation-a-uniform-obstruction-when-two-large-powers-two-one-variable-projections"></a>

$$
\sum E_0\int |H|^2\le C_{c,C},\qquad
        \sum E_0\int |H|^4\le C_{c,C}.
\tag{8.6.6}
$$

 Here and below the unmarked integral with $E_0$ is product Haar. Use $|\Delta Z^p|\le2$ and [(8.6.2)](#equation-a-uniform-obstruction-when-two-large-powers-elementary-energy-bounds). Also, for $0\le\eta\le1$,

<a id="equation-a-uniform-obstruction-when-two-large-powers-two-one-variable-projections-2"></a>

$$
\sum E_0\int |DH|^2\le C_{c,C}\eta .
\tag{8.6.7}
$$

 For the part with $D_0$, use the conditional second-norm estimate for $H$ and [(8.6.2)](#equation-a-uniform-obstruction-when-two-large-powers-elementary-energy-bounds), costing $C_{c,C}\eta^2$. The part with $\Delta D$ costs at most a constant times $\eta$ by [(8.6.6)](#equation-a-uniform-obstruction-when-two-large-powers-two-one-variable-projections) and Cauchy–Schwarz on the entire sum, since $\sum E_0\int|\Delta D|^4\le16 c^{-1}\eta^2$. This avoids a smallness requirement uniform in the past or a loss in the number of steps.

For each disk function $h\in H^2$ and scalar analytic contraction $L$, one has

$$
\int |h|^2|L'|^2d\omega\le4\|h\|_2^2
$$

 by applying Green separately to $hL$ and $h$. Apply this to $H$ and $DH$ on the slices, with $L=W$ or $W^{k+1}$. Equations [(8.6.6)](#equation-a-uniform-obstruction-when-two-large-powers-two-one-variable-projections)–[(8.6.7)](#equation-a-uniform-obstruction-when-two-large-powers-two-one-variable-projections-2) give

<a id="equation-a-uniform-obstruction-when-two-large-powers-two-one-variable-projections-3"></a>

$$
\mathfrak I |H|^2|D|^2 |W'|^2\le C_{c,C}\eta,\qquad
 \mathfrak I |H|^2 |W|^{2k}|W'|^2\le C_{c,C}(k+1)^{-2}.
\tag{8.6.8}
$$

 The choice of $\mathfrak I$ matches the variable of analyticity of $H$.

Using $|Z|^{2p}\le |D|^{2\gamma}+|W|^{2m\gamma}$, Hölder with [(8.6.4)](#equation-a-uniform-obstruction-when-two-large-powers-elementary-energy-bounds-3), [(8.6.8)](#equation-a-uniform-obstruction-when-two-large-powers-two-one-variable-projections-3) and $k=\lfloor m\gamma\rfloor$ yields

<a id="equation-a-uniform-obstruction-when-two-large-powers-two-one-variable-projections-4"></a>

$$
\begin{aligned}
 \mathfrak I |Z|^{2p}|W'|^2
                      &\le C_{c,C}(\eta^{2\gamma}+m^{-2}),\\
 \mathfrak I |H|^2 |Z|^{2p}|W'|^2
                      &\le C_{c,C}(\eta^\gamma+m^{-2}).
 \end{aligned}
\tag{8.6.9}
$$

 The same argument with [(8.6.2)](#equation-a-uniform-obstruction-when-two-large-powers-elementary-energy-bounds),[(8.6.5)](#equation-a-uniform-obstruction-when-two-large-powers-elementary-energy-bounds-4) gives

<a id="equation-a-uniform-obstruction-when-two-large-powers-two-one-variable-projections-5"></a>

$$
\sum E |Z_0|^{2p}|\Delta W|^2
                     \le C(\eta^{2\gamma}+m^{-1}).
\tag{8.6.10}
$$

 The restriction $\eta\le1$ causes no loss for [(8.6.1)](#equation-a-uniform-obstruction-when-two-large-powers-statement).

<a id="part-a-uniform-obstruction-when-two-large-the-covariance-sum"></a>

#### (iv) The covariance sum

By martingale orthogonality the left pairing of [(8.6.1)](#equation-a-uniform-obstruction-when-two-large-powers-statement) is

$$
\sum E\big[\big((\Delta Z^p) Z^q+
                       Z_0^p\Delta Z^q\big)\overline{\Delta W}\big] .
$$

 The second term costs $C(\eta^\gamma+m^{-1/2})$ by [(8.6.2)](#equation-a-uniform-obstruction-when-two-large-powers-elementary-energy-bounds),[(8.6.10)](#equation-a-uniform-obstruction-when-two-large-powers-two-one-variable-projections-5). In the first term use $B$ above and replace $\overline{\Delta W}$ by $\bar W$, since the other term vanishes by representation. For either $H$ the contribution is

$$
\sum E_0\int H Z^q \bar W
                     =\mathfrak I\big[(H Z^q)'\overline{W'}\big].
$$

 This is Green polarization on the slices, with zero central value for $H$; it applies to these $H^2$ products by their coefficient identity or radial limits. The term with $H'$ costs at most

$$
(\mathfrak I |H'|^2)^{1/2}
                    (\mathfrak I |Z|^{2p}|W'|^2)^{1/2}
                            \le C_{c,C}(\eta^\gamma+m^{-1}).
$$

 In the other term use $(Z^q)'=(q/p)Z^{q-p}(Z^p)'$. It costs at most

$$
4(\mathfrak I |(Z^p)'|^2)^{1/2}
          (\mathfrak I |H|^2|Z|^{2p}|W'|^2)^{1/2}
                           \le C_{c,C}(\eta^{\gamma/2}+m^{-1}).
$$

 With $\gamma\ge1/6$, this proves [(8.6.1)](#equation-a-uniform-obstruction-when-two-large-powers-statement).

The argument also works if the sampling densities are bounded above and have no common positive lower bound, **provided** one has common control of the Haar sums in [(8.6.2)](#equation-a-uniform-obstruction-when-two-large-powers-elementary-energy-bounds)–[(8.6.3)](#equation-a-uniform-obstruction-when-two-large-powers-elementary-energy-bounds-2) by the indicated terminal second moments for the polynomials used. No such control is assumed for an arbitrary representing law. In particular the last-gap laws demonstrate that the conclusion cannot hold for all origin measures. This obstruction does not address signed tests with arbitrary variation, and does not imply a counterexample to corona.

<a id="proposition-two-nearby-sets-of-roots-and-inverse-agreement"></a>

### Proposition 8.6.2. Two nearby sets of roots and inverse agreement

Notation as in [Proposition 5.1.2](dual-tests-and-two-coordinate-trace-costs.md#proposition-the-last-gap-analytic-moments-and-the-full-corona-estimate). Fix $a=1/4,\ 0<\theta\le\pi/3,\ r=\cos\theta$. Write $s=z^N,t=w^N$, $N\ge3$. For $\zeta=e^{i\theta},e^{-i\theta}$ take $\lambda_{\zeta,N}$ to have Haar $z$ and uniform roots $w$ subject to $s=\zeta t$. Let $E$ denote the average over the signs. The probability

<a id="equation-two-nearby-sets-of-roots-and-inverse"></a>

$$
\nu_N=p E\lambda_{\zeta,N},\qquad
            p=1+a zw\bar s+a\bar z\bar w s
\tag{8.6.11}
$$

 represents the origin. Indeed $\widehat\lambda(kN,-kN)=\bar\zeta^k$ for $k\in\mathbb Z$ and the other coefficients vanish. Translation by either of the two nonconstant frequencies of $p$ still has strictly mixed signs. Each $p\lambda_{\zeta,N}$ converges weakly to product Haar $\omega$.

Let $M_N$ denote the infimum of the $L^\infty(\nu_N)$ norms of measurable columns $Z$ satisfying $FZ=1$ and $\int hZ\,d\nu_N=0$ for $h\in\mathcal A,\ h(0)=0$. In the following infimum the norms are in $L^\infty(\omega)$, and analyticity in a variable means having no negative frequencies in it. Define

<a id="equation-two-nearby-sets-of-roots-and-inverse-2"></a>

$$
L_\theta(F)=\inf\max\{\|U\|,\|V\|,\theta^{-1}\|U-V\|\},
 \quad FU=FV=1,\quad U\ \text{analytic in } w,\quad
 V\ \text{analytic in } z .
\tag{8.6.12}
$$

 Then for each **fixed** row $F$ and angle,

<a id="equation-two-nearby-sets-of-roots-and-inverse-3"></a>

$$
c L_\theta(F)\le\liminf_N M_N\le\limsup_N M_N
                            \le C L_\theta(F),
\tag{8.6.13}
$$

 with constants depending only on $m,\delta$. No uniform rate in $N$ is asserted. Here a fixed algebra inverse exists by the maximal ideal space description of the bidisk algebra, with no control needed on its norm.

<a id="part-two-nearby-sets-of-roots-and-proof"></a>

#### (i) Proof

Take columns on a sequence realizing the lower limit $M$. Extract both weak limits

$$
aU\omega=\lim s\bar z\bar w Z\nu_N,\qquad
   arV\omega=\lim t\bar z\bar w Z\nu_N .
$$

 Their densities have norm at most $M$. Multiplication by $F$ gives $FU=FV=1$, using the weak limit $s\bar z\bar w p\lambda_{\zeta,N}\to a\omega$ and $t/s=\bar\zeta$ on each component. The first column has no negative $w$-frequencies, since for $j<0$ and fixed $i$ the monomial $z^{N-1-i}w^{-1-j}$ is analytic with zero constant for large $N$. Exchange variables for the second column. On both components $|1-\bar\zeta/r|=\tan\theta$, hence $a\|U-V\|\le M\tan\theta$. This proves the lower bound.

Conversely choose admissible $U,V$. We may assume that both are continuous with all frequencies in each variable bounded below by $-D$, for some $D$ depending on the row, angle and accuracy. In fact apply product Fejér convolution to each column $S$, getting $S_d$ with $\|1-F S_d\|_\infty\to0$ by uniform continuity of $F$ and $FS=1$. Add $G(1-FS_d)$ with a fixed algebra inverse $G$. This maintains the lower frequency bounds, the designated analyticity and exactly restores division. It increases each norm and the norm of the difference over the initial bounds by arbitrarily little. This argument uses the same convolution for both columns and does not require uniform approximation of the original measurable functions.

Choose an algebra inverse $A(z)$ of $F(z,0)$ with norm at most $C_{m,\delta}$ by the one-disk theorem, dilation and scalar correction. Put

<a id="equation-two-nearby-sets-of-roots-and-inverse-proof"></a>

$$
H=U+(I-UF)A .
\tag{8.6.14}
$$

 Then $FH=1,\ H(z,0)=A(z)$ and $H$ is analytic in $w$. In particular $H$ has the required product Haar moments, the same lower frequency bound, and norm at most $C'_{m,\delta}\|U\|$ since $\|U\|\ge1$.

Set $c(e^{\pm i\theta})=\pm i\cot\theta$, $X_\zeta=U+c(\zeta)(V-U)$. Then $Ec=0,\ E\bar\zeta c=r$. On the two disjoint components use

<a id="equation-two-nearby-sets-of-roots-and-inverse-proof-2"></a>

$$
Z=\frac{H(1+a\bar z\bar w s)+a zw\bar s X_\zeta}{p}.
\tag{8.6.15}
$$

 This has $FZ=1$, with the required bound since $p\ge1/2$ and $\theta|\cot\theta|\le1$. To check the moments, let $-D$ be a common lower bound for both coordinates of the spectra of $U,V,H$. For $N>D+2$, every nonzero shift $(kN,-kN)$ of $H$ has a strictly positive coordinate. Its zero shift has the product Haar moments by [(8.6.14)](#equation-two-nearby-sets-of-roots-and-inverse-proof). Every shift of $\bar z\bar w s H$ has a strictly positive coordinate. For $zw\bar s X_\zeta$ the only shifts to examine are $k=0,1$. After averaging these are $zw\bar s U$ and $r zw\bar t V$, respectively, and each has a strictly positive coordinate. The Fourier computations hold by polynomial approximation of the columns with the indicated supports (or by Fejér means). Thus the construction works for every sufficiently large $N$. Take the infimum and let the accuracy tend to zero.

<a id="part-two-nearby-sets-of-roots-and-quantifiers"></a>

#### (ii) Quantifiers

For fixed $m,\delta$, the cost $\sup_F L_\theta(F)$ is at most $C_{m,\delta}/\theta$ by the separate disk theorems. It is bounded as $\theta\downarrow0$ exactly when there is a uniform bidisk inverse bound. Indeed take weak-star cluster points at each fixed row, then use dilation and correction. It is $o(1/\theta)$ precisely if

<a id="equation-two-nearby-sets-of-roots-and-inverse-quantifiers"></a>

$$
\lim_{K\to\infty}\sup_F\
          \inf_{\substack{FU=FV=1,\ U\ {\rm analytic\ in}\ w,\
                                    V\ {\rm analytic\ in}\ z\\
                            \|U\|,\|V\|\le K}}\|U-V\|=0 .
\tag{8.6.16}
$$

 For the reverse implication first fix an error and budget, then take $\theta$ small. This intermediate condition itself remains to be investigated. It does not follow from [(8.6.13)](#equation-two-nearby-sets-of-roots-and-inverse-3) that there is one threshold $N$ independent of the data or an estimate for all smaller $N$.

<a id="proposition-positive-index-tests-for-nearly-agreeing-inverses"></a>

### Proposition 8.6.3. Positive index tests for nearly agreeing inverses

Use [Proposition 8.6.2](#proposition-two-nearby-sets-of-roots-and-inverse-agreement). This argument treats pairs $F=(f,g)$ with the fixed full bidisk gap $\delta\le|F|\le1$ on the closed bidisk. Use bilinear duality (no conjugation) against product Haar $\omega$, suppressed in the integrals. Write $Z,W$ for the $L^\infty$ spaces analytic in $z,w$, respectively. Write $Z_1^+,W_1^+$ for the $L^1$ spaces with **strictly** positive indices in the named variable and unrestricted indices in the other. They are the preannihilators of $Z,W$.

<a id="part-positive-index-tests-for-nearly-agreeing-a-scalar-distance-and-its-dual"></a>

#### (i) A scalar distance and its dual

Fix one pair of bounded columns $V\in Z^2,U\in W^2$, $FV=FU=1$, of norms at most a disk constant $C_\delta$, and write

<a id="equation-positive-index-tests-for-nearly-agreeing-inverses-a-scalar-distance-and-its-dual"></a>

$$
J=(-g,f)^{\mathsf T},\qquad
         V-U=J B,\qquad B=\det(U,V).
\tag{8.6.17}
$$

 Thus $\|B\|_\infty\le C_\delta^2$. The field $B$ has no negative-negative coefficients. Indeed any individual algebra inverse $G$ gives $B=\det(G,V)-\det(G,U)$. This is the pair formula in [§38.6(i)](power-tests-and-norming-laws.md#subsection-a-cauchy-integral-criterion-what-the-scalar-symbol-remembers)–[§38.6(ii)](power-tests-and-norming-laws.md#subsection-a-cauchy-integral-criterion-which-part-of-the-symbol-must-be-split). Changing either one-sided inverse within a fixed budget changes $B$ by a bounded sum in $Z+W$, since the change is $J$ times its determinant against the old column.

Define a number $d$ by

<a id="equation-positive-index-tests-for-nearly-agreeing-inverses-a-scalar-distance-and-its-dual-2"></a>

$$
d=\lim_{K\to\infty}\sup_F
       \inf_{\|b\|_\infty,\|c\|_\infty\le K,\ b\in Z,\ c\in W}
                              \|B-b-c\|_\infty .
\tag{8.6.18}
$$

 The choice of the bounded one-sided inverses makes no difference. The equality $d=0$ is equivalent to [(8.6.16)](#equation-two-nearby-sets-of-roots-and-inverse-quantifiers) for pairs, since replacing $V,U$ by $V-J b,U+J c$ gives the difference $J(B-b-c)$. Conversely every changed pair of inverses arises this way with coefficient bounds controlled by the old and new budgets. Use $|J|\in[\delta,1]$.

For every fixed $K,F$ the inner infimum equals

<a id="equation-positive-index-tests-for-nearly-agreeing-inverses-a-scalar-distance-and-its-dual-3"></a>

$$
\sup_{\|\xi\|_1\le1}\left\{\left|\int B\xi\right|
         -K\,{\rm dist}_1(\xi,Z_1^+)-K\,{\rm dist}_1(\xi,W_1^+)\right\}.
\tag{8.6.19}
$$

 The balls of one-sided functions are weak-star compact. Separate their sum plus a ball of radius strictly below the distance from $B$, using an $L^1$ functional. The support function of either ball is the indicated quotient norm times $K$. This proves [(8.6.19)](#equation-positive-index-tests-for-nearly-agreeing-inverses-a-scalar-distance-and-its-dual-3), with the opposite inequality by direct pairing.

Consequently $d$ is the limit as $\epsilon\downarrow0$ of the supremum of $|\int B\sigma|$ over all rows and

<a id="equation-positive-index-tests-for-nearly-agreeing-inverses-a-scalar-distance-and-its-dual-4"></a>

$$
\sigma\in Z_1^+,\quad \|\sigma\|_1=1,\quad
 \widetilde\sigma\in W_1^+,\quad \|\sigma-\widetilde\sigma\|_1\le\epsilon.
\tag{8.6.20}
$$

 For the upper bound use [(8.6.19)](#equation-positive-index-tests-for-nearly-agreeing-inverses-a-scalar-distance-and-its-dual-3) at any fixed $K$ and then let $K\to\infty$. For the lower bound when $d>0$, choose nearly norming $\xi$ of norm one at increasing budgets. The distances are $O_\delta(1/K)$ by the fixed bound on $B$. Choose near minimizers in both spaces, divide by the norm of the first, and use the bound on $B$ once more. This also shows for arbitrary sequences with bounded first norm and distances to both spaces tending to zero that

<a id="equation-positive-index-tests-for-nearly-agreeing-inverses-a-scalar-distance-and-its-dual-5"></a>

$$
\left|\int B\tau\right|\le d\|\tau\|_1+o(1).
\tag{8.6.21}
$$

 The error in [(8.6.21)](#equation-positive-index-tests-for-nearly-agreeing-inverses-a-scalar-distance-and-its-dual-5) is uniform for any fixed common bound and upper bound on those distances tending to zero. It can equivalently be proved directly by [(8.6.18)](#equation-positive-index-tests-for-nearly-agreeing-inverses-a-scalar-distance-and-its-dual-2).

<a id="part-positive-index-tests-for-nearly-agreeing-saturation-and-the-original-gap"></a>

#### (ii) Saturation and the original gap

Suppose $d>0$ and take any sequence as in [(8.6.20)](#equation-positive-index-tests-for-nearly-agreeing-inverses-a-scalar-distance-and-its-dual-4) with $\epsilon\to0$ and $\int B\sigma\to d$, choosing phases. By [(8.6.18)](#equation-positive-index-tests-for-nearly-agreeing-inverses-a-scalar-distance-and-its-dual-2), subtract from $B$ a sum of one-sided terms of sufficiently slowly increasing norms to leave $B'$ with $\|B'\|_\infty\le d+o(1)$ and $\int B'\sigma\to d$. For instance choose budgets tending to infinity with $K\epsilon\to0$. Then

<a id="equation-positive-index-tests-for-nearly-agreeing-inverses-saturation-and-the-original-gap"></a>

$$
\|B'\sigma-d|\sigma|\|_1\to0 .
\tag{8.6.22}
$$

 Indeed integrate the squared deviation of $B'\sigma/|\sigma|$ from $d$ against $|\sigma|$. In particular

<a id="equation-positive-index-tests-for-nearly-agreeing-inverses-saturation-and-the-original-gap-2"></a>

$$
\sup_{\|G\|_\infty\le1,\ G\in\mathcal A^2}
               \left|\int (FG)|\sigma|\right|\longrightarrow0.
\tag{8.6.23}
$$

 To see this use that $B' F_i$ is a sum of a $Z$ and a $W$ function of norms $O(C_\delta+K)$, by [(8.6.17)](#equation-positive-index-tests-for-nearly-agreeing-inverses-a-scalar-distance-and-its-dual), and pair with $G_i\sigma$. This conclusion concerns analytic columns in the supremum ball. It does **not** assert that $\|M_F^*1\|$ tends to zero in the Hardy space of the weight $|\sigma|$.

We will also use a high-index version with the original bounded $B$. If $\tau\in z^k Z_1^+$ has distance at most $b$ from $W_1^+$, then

<a id="equation-positive-index-tests-for-nearly-agreeing-inverses-saturation-and-the-original-gap-3"></a>

$$
\left|\int B(1-h)\tau\right|\le C_\delta b\,\|G\|_\infty,\qquad
        1-h=z^{-k}F G,\quad G\in\mathcal A^2.
\tag{8.6.24}
$$

 Indeed $z^{-k}\tau$ still belongs to $Z_1^+$ and has the same distance from $W_1^+$. Apply [(8.6.17)](#equation-positive-index-tests-for-nearly-agreeing-inverses-a-scalar-distance-and-its-dual) as above. A similar bound holds with variables reversed.

<a id="part-positive-index-tests-for-nearly-agreeing-generic-fourier-support-is-insufficient"></a>

#### (iii) Generic Fourier support is insufficient

For $L\ge2$, put $x=z\bar w$ and

$$
D_L=\sum_{k=1}^L \frac{x^{-k}-x^k}{k}.
$$

 These polynomials are uniformly bounded by the elementary sine sum estimate and have no negative-negative terms. Write $K_L(x)=\sum_{|k|\le L}(1-|k|/(L+1))x^k$ for the Fejér kernel. Put

$$
u=\sum_{k=1}^L(1-k/(L+1))x^k,\qquad
       v=-\bar u.
$$

 Then $u\in Z_1^+,\ v\in W_1^+,\ \|u-v\|_1=\|K_L-1\|_1\le2$. Also $\|u\|_1\le C\log(1+L)$ by writing it as a mean of geometric sums. The integral $\int D_L u=\sum_{k=1}^L(1-k/(L+1))/k$ grows like $\log L$, hence the norm of $u$ has the same lower order. Normalizing by $\|u\|_1$ gives a positive obstruction [(8.6.20)](#equation-positive-index-tests-for-nearly-agreeing-inverses-a-scalar-distance-and-its-dual-4) for this generic family. These are **not** determinants claimed to arise from a gapped row. In fact the corresponding negative part is ruled out for such pairs by [(22.1.22)](fourier-projections-and-rectangles.md#equation-fourier-subspaces-and-finite-sections-what-the-corona-row-prevents).

The distinction from the full splitting problem persists at every fixed row. For a fixed $F$, its $B$ itself splits with some finite budget. The obstruction in [(8.6.18)](#equation-positive-index-tests-for-nearly-agreeing-inverses-a-scalar-distance-and-its-dual-2) takes the supremum over parent rows before passing to the limit.

<a id="proposition-two-squares-and-delayed-inner-rows"></a>

### Proposition 8.6.4. Two squares and delayed inner rows

All assertions in this argument are unconditional. Degrees may increase. The estimate below gives a polynomial upper bound when the ratio of the minimum to the maximum is bounded below. We do not claim an optimal degree. For context, see Dritschel [[17]](../references.md#ref-dritschel) on nonnegative two-variable polynomials with degree restrictions. The argument below is independent.

<a id="part-two-squares-and-delayed-inner-rows-an-elementary-completion-lemma"></a>

#### (i) An elementary completion lemma

Let $f$ be a real trigonometric polynomial on the two-torus with $0<\tau\le f\le1$, supported in $[-d,d]^2$, $d\ge1$. Fix $0<a<\sqrt{\tau}$. There are **two scalar analytic polynomials** $H_1,H_2$ with

<a id="equation-two-squares-and-delayed-inner-rows-an-elementary-completion-lemma"></a>

$$
f=|H_1|^2+|H_2|^2\qquad\text{on }\mathbb T^2 .
\tag{8.6.25}
$$

 One can require $H_2$ to differ from $a$ times a monomial by at most $\eta$ in the sum of absolute coefficients, $0<\eta<1$, and take both degrees in each coordinate at most

<a id="equation-two-squares-and-delayed-inner-rows-an-elementary-completion-lemma-2"></a>

$$
C_{\tau,a}\big[d\log((d+2)/\eta)\big]^4 .
\tag{8.6.26}
$$

 Each polynomial can subsequently be multiplied by any analytic monomial if one drops the degree bound. Strict positivity is used.

**Coordinate choice.** Use normalized Haar measure throughout. Write $\mu=\tau-a^2$ and let

$$
r=-\sum_{j=1}^L (1-f+a^2)^j/j,\qquad D=Ld .
$$

 Then $\|r-\log(f-a^2)\|_\infty\le\mu^{-1}e^{-\mu L}$ and $\|r\|_\infty\le|\log\mu|$. The exponent map

$$
(i,j)\longmapsto ((D+2)i+j,(D+1)i+j)
$$

 is unimodular. It sends every nonzero exponent in $[-D,D]^2$ with $i>0$, or $i=0,j>0$, into the strictly positive quadrant. Denote the transported polynomial by a prime. This circle-group automorphism preserves integrals, sup norms and the sums of absolute coefficients. Write $r'=h+\bar h$, where $h$ is analytic, takes half the real constant and has degrees at most $4D^2$. By Parseval and Cauchy–Schwarz, $\|h\|_\infty\le (2D+1)|\log\mu|$, using the number of coefficients **before** transport.

Let $q=\sum_{j=0}^{K} h^j/j!$ with $K=\lceil C_\mu D\rceil$ large enough that $\|q-e^h\|_\infty\le e^{-D}$, by the factorial tail, increasing the constant as needed. For example take $K\ge 2e\|h\|_\infty+4D$. On the distinguished boundary $|e^h|^2=e^{r'}\in[\mu,1]$. The same two-sided modulus estimates hold throughout the closed bidisk for $e^h$, by applying the maximum principle also to its reciprocal. For $L$ sufficiently large this makes $q$ invertible in the bidisk algebra, with $q(0,0)>0$ and

<a id="equation-two-squares-and-delayed-inner-rows-an-elementary-completion-lemma-3"></a>

$$
\sqrt\mu/2\le|q|\le 2,\qquad
 N:=4D^2 K\le C_\mu' D^3,\qquad
 \|f'-a^2-|q|^2\|_\infty\le C_\mu' e^{-\mu L}.
\tag{8.6.27}
$$

 The supports of $q$ and $f'$ fit the respective analytic and full boxes of width parameter $N$.

**Real linearization.** Let $V_N$ be the analytic box of exponents $[0,N]^2$ with the constant coefficient restricted to be real. Let $P$ retain $[0,N]^2\cup[-N,0]^2$ in the real trigonometric box. The real-linear map

$$
u\longmapsto P(2\Re(\bar q u)),\qquad u\in V_N,
$$

 is onto the range of $P$, with inverse norm bounded only in terms of $\mu$ in $L^2$. To see this, put $v=u/q$ and $t=v+\bar v$. The reciprocal is analytic and $v(0,0)$ real. Thus $\|t\|_2^2\ge2\|v\|_2^2$. All frequencies of $t$ are in the union of the two infinite closed quadrants. The product $|q|^2t=2\Re(\bar q u)$ lies in the **finite** full box. Hence

$$
(\mu/4)\|t\|_2^2\le
 \int |q|^2t^2=\int P(2\Re(\bar q u))\,t
 \le\|P(2\Re(\bar q u))\|_2\|t\|_2 .
$$

 This controls $\|u\|_2$, and both real dimensions equal $2(N+1)^2-1$. No finite truncation of $v$ is used.

Solve first for $u$ using $P$. Any remaining real target supported in the two open mixed quadrants is $2a\Re(\bar z^N v_2)$ for an analytic $v_2$ in the box, by retaining the negative-first, positive-second frequencies and shifting them by $N$ in the first coordinate, then dividing by $a$. This gives a real-linear right inverse $R$ to

$$
(u,v_2)\longmapsto 2\Re(\bar q u+a\bar z^N v_2)
$$

 of norm $C=C_{\tau,a}$ from the full real box to the pair of analytic boxes, in $L^2$. Here one uses $\|q\|_\infty\le2$ to bound the mixed part left after the first step.

**Exact correction.** With $e=f'-a^2-|q|^2$, solve

$$
U=R(e-|U|^2),\qquad U=(u,v_2).
$$

 For two pairs $U,V$ in the box,

$$
\||U|^2-|V|^2\|_2
 \le (N+1)(\|U\|_2+\|V\|_2)\|U-V\|_2
$$

 by Cauchy–Schwarz on coefficients. Take $L=\lceil C_{\tau,a}^*\log((d+2)/\eta)\rceil$ with sufficiently large constant. By [(8.6.27)](#equation-two-squares-and-delayed-inner-rows-an-elementary-completion-lemma-3) we can ensure $4C^2(N+1)\|e\|_2<1/2$ and $2C(N+1)\|e\|_2<\eta$. The right side is a contraction on the ball of radius $2C\|e\|_2$ and maps it into itself. The resulting factors $q+u,a z^N+v_2$ give exactly $f'$. The coefficient sum of $v_2$ is at most $(N+1)\|U\|_2<\eta$. Undo the exponent map and translate each finite support into the nonnegative quadrant. The inverse matrix has entries of size $\le D+2$, so the resulting widths are at most $2(D+2)N$. This proves [(8.6.25)](#equation-two-squares-and-delayed-inner-rows-an-elementary-completion-lemma)–[(8.6.26)](#equation-two-squares-and-delayed-inner-rows-an-elementary-completion-lemma-2).

<a id="part-two-squares-and-delayed-inner-rows-a-reduction-at-a-fixed-budget"></a>

#### (ii) A reduction at a fixed budget

Let $F$ be an analytic polynomial row of length $m$ with $\delta\le |F|\le 1-\lambda$ on the closed bidisk, $\lambda>0$. Apply [(8.6.25)](#equation-two-squares-and-delayed-inner-rows-an-elementary-completion-lemma) to $1-|F|^2$ on the torus, and write

$$
J_L=(F,z^Lw^LH_1,z^Lw^LH_2).
$$

 This is a polynomial row of length $m+2$, with norm exactly one on the torus, and $\delta\le |J_L|\le1$ on the whole bidisk. The lower bound is on the original parent. The upper bound follows by the maximum principle on scalar pairings.

Write $b_K(F,\nu)$ for the best $L^2(\nu)$ error of $1-FG$ over algebra columns with $L^2(\nu)$ norm at most $K$. For every probability $\nu$ annihilating $z\mathcal A$,

<a id="equation-two-squares-and-delayed-inner-rows-a-reduction-at-a-fixed-budget"></a>

$$
\lim_{L\to\infty} b_K(J_L,\nu)=b_K(F,\nu).
\tag{8.6.28}
$$

 Indeed the closure $\mathcal H_\nu$ of the algebra in $L^2(\nu)$ gives the same infimum, by rescaling approximants. The descending subspaces $(zw)^L\mathcal H_\nu$ have intersection zero. For any Laurent monomial $z^i w^j$ and all sufficiently large $L$, the subspace is orthogonal to that monomial, since $L-i\ge1,L-j\ge0$. Use density of the Laurent polynomials in physical $L^2$. Thus bounded added contributions converge weakly to zero. Take weak limits of near minimizing first columns and use lower semicontinuity. The reverse inequality holds with the added entries of the column zero. This also proves [(8.6.28)](#equation-two-squares-and-delayed-inner-rows-a-reduction-at-a-fixed-budget) for every regular law with density bounded above and below, by equivalence with the ordinary Hardy topology.

On a fixed semigroup curve with an arbitrary bounded density on the parameter circle bounded below by a positive constant, the same argument uses the delay $t^{(2N+1)L}$ on ordinary Hardy space. In particular it applies to each test in [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies). There is no requirement of uniform weak convergence as the law, row or budget varies. A uniform estimate for all delayed rows at **one** budget passes through [(8.6.28)](#equation-two-squares-and-delayed-inner-rows-a-reduction-at-a-fixed-budget) with that same budget.

<a id="part-two-squares-and-delayed-inner-rows-supremum-norms-the-slice-condition-and-the-quantifiers"></a>

#### (iii) Supremum norms, the slice condition and the quantifiers

If there are columns $C_L$ with $\|C_L\|_\infty\le K$, $\|1-J_L C_L\|_\infty\le R$ and $1-J_L C_L\in z\mathcal A$, let $L\to\infty$ along a subsequence. Compact convergence of the first $m$ entries gives an $H^\infty$ column $C$ for $F$ with the same bounds and $FC=1$ on $z=0$. The delayed contributions tend to zero locally. For the algebra conclusion, take a common radial dilation $C_r$ and add

$$
Y(0,w)\,[1-F(0,w)C_r(0,w)]
$$

 where $Y(0,w)$ is an algebra inverse for $F(0,w)$. The correction tends uniformly to zero by uniform continuity of $F$, using the identity at $(0,rw)$. The residual bound on the full bidisk is $R+o(1)$ by the same continuity. The corrected residual lies in $z\mathcal A$. This costs arbitrarily small slack in both bounds. The reverse construction simply appends zeros to the column. For a full inverse one can instead pass directly to the bounded analytic limit when $R=0$, and, if desired, correct a small algebra residual by geometric inversion.

For arbitrary algebra data of gap $\delta>0$, first shrink slightly and approximate uniformly by polynomials of gap $\delta'<\delta$ and strict upper slack, then let the errors tend to zero. At fixed quadratic budget $K$ the change in error is at most $K\|F-\widetilde F\|_\infty$. For slice tests use the same correction at zero as above. For bounded analytic data on the open bidisk first take radial dilations, finally passing to a normal limit.

Thus the unrestricted assertions, quantified over all positive gaps and fixed lengths, can each be tested on polynomial rows of boundary norm one. More precisely, a uniform upper bound at gap $\delta'$ for those rows of length $m+2$ implies the corresponding bound for length $m$ and gap $\delta>\delta'$, with the indicated arbitrarily small slack for algebra sup costs. The implication applies separately to [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies), $S_z\le1$, $S_z<1$, and full uniform inversion. It does not close any of those estimates. Even if the delayed parts satisfy a reflected identity $J_L\widetilde J_L=z^A w^B$ for sufficiently large common degrees, division by the monomial is an additional problem. An estimate deduced for these test rows must be uniform in the delay as well as in the original data.

<a id="proposition-the-agler-defect-at-two-moving-scales"></a>

### Proposition 8.6.5. The Agler defect at two moving scales

The algebra row $F$ has fixed length $m$, with $\delta\le |F|\le1$ on the closed bidisk. Write $U_z,U_w$ for the commuting isometries of multiplication on $\mathcal H_\sigma=\overline{\mathcal A}^{L^2(\sigma)}$, $T_p=U_p^*$, $D_p=I-U_pT_p$, $p=z,w$. Operator projections used below need not commute on the full spaces.

<a id="part-the-agler-defect-at-two-moving-an-unconditional-isometric-identity"></a>

#### (i) An unconditional isometric identity

Use an Agler decomposition with analytic Hilbert rows $A,B$,

<a id="equation-the-agler-defect-at-two-moving-scales-an-unconditional-isometric-identity"></a>

$$
1-F(z,w)F(a,b)^*=(1-z\bar a) A(z,w)A(a,b)^*
                     +(1-w\bar b)B(z,w)B(a,b)^*.
\tag{8.6.29}
$$

 For clarity this follows from the two-contraction von Neumann inequality of Andô. On finitely many distinct points the cone of right sides with positive semidefinite Gram matrices is closed by the bounds on the diagonals, and contains positive matrices by the scalar Szegő kernel. A separating real functional would give a positive semidefinite Gram form on coefficient vectors in which the two conjugate coordinate diagonals are contractions. After quotient by the null space these commute. The direct sum of the actions of $\overline{F_i}$ on the all-ones vector would have squared norm larger than that of the vector, contradicting simultaneous unitary dilation and the scalar row bound. More explicitly, take the Gram entries so that the functional on $cc^*$ is $\|\bar c\|^2$ in this form. Use uniform polynomial approximation on the bidisk. On a countable dense set take a diagonal subsequence, then realize the limiting Gram kernels by row vectors. To check analyticity use the isometry from the span of columns $(1,\bar z A^*,\bar w B^*)^{\mathsf T}$ to the corresponding $(F^*,A^*,B^*)^{\mathsf T}$ given by [(8.6.29)](#equation-the-agler-defect-at-two-moving-scales-an-unconditional-isometric-identity), extended by zero on its orthogonal complement. The last two blocks can be solved by a geometric series on compact subbidisks. This supplies the desired analytic rows on the whole bidisk by conjugating back.

For $F$ polynomial of coordinate degrees $d,e$ with boundary norm one, both rows can be taken finite and polynomial. Indeed let $a_{ij},b_{ij},c_{ij}$ be the squared coefficient norms of $A,B,F$. Comparing diagonal coefficients in [(8.6.29)](#equation-the-agler-defect-at-two-moving-scales-an-unconditional-isometric-identity), summing over $0\le i\le n,0\le j\le k$ gives

$$
1-\sum_{i\le n,j\le k}c_{ij}=\sum_{j\le k} a_{nj}
                                      +\sum_{i\le n} b_{ik}.
$$

 For $n\ge d,k\ge e$ both sums vanish. Hence $A$ has no term with $i\ge d$, $B$ none with $j\ge e$. Above $j=e$ the coefficient identity now reads $a_{ij}-a_{i-1,j}=0$, and similarly beyond $i=d$ for $b$. Thus the degree bounds are $(d-1,e)$ and $(d,e-1)$, interpreting a negative degree as the zero row. Take the spans of the remaining coefficients.

Write $g_{r,s}(z,w)=g(rz,sw)$ and define

$$
\begin{aligned}
 Y_{r,s}&=(F_{r,s},\sqrt{1-r^2}\,A_{r,s},
                          \sqrt{1-s^2}\,B_{r,s}),\\
 Z_{r,s}x&=(r D_z M_{A_{r,s}}^*x,sD_w M_{B_{r,s}}^*x).
 \end{aligned}
$$

 Use diagonal projections on the output components. For $0\le r,s<1$ we have $\delta\le|Y_{r,s}|\le1$ throughout, with equality to one on the torus, and

<a id="equation-the-agler-defect-at-two-moving-scales-an-unconditional-isometric-identity-2"></a>

$$
\|x\|^2=\|M_{Y_{r,s}}^*x\|^2+\|Z_{r,s}x\|^2.
\tag{8.6.30}
$$

 This follows by comparing the coefficients of [(8.6.29)](#equation-the-agler-defect-at-two-moving-scales-an-unconditional-isometric-identity) at the dilated points and placing the analytic powers of the shifts to the left of their adjoints. All series after dilation converge absolutely in operator norm. In particular $I-r^2 U_zT_z=(1-r^2)I+r^2D_z$ accounts for the two $A$ terms. For polynomial inner rows [(8.6.30)](#equation-the-agler-defect-at-two-moving-scales-an-unconditional-isometric-identity-2) holds up to $r=s=1$. The same norm identity holds for complex dilations with absolute values in the two square roots.

For each fixed $F,\sigma$ with $\sigma$ regular (positive density bounded above and below), bounded analytic columns in the weighted Hilbert ball remain bounded in ordinary $H^2$. The two scaled extra rows vanish in Hilbert-row norm locally as $r,s\to1$ by the diagonal of [(8.6.29)](#equation-the-agler-defect-at-two-moving-scales-an-unconditional-isometric-identity), and remain bounded by one. Their products with varying bounded columns therefore tend weakly to zero, by evaluations and equivalence of Hilbert norms. As in [(8.6.28)](#equation-two-squares-and-delayed-inner-rows-a-reduction-at-a-fixed-budget), $b_K(Y_{r,s},\sigma)\to b_K(F,\sigma)$ at each fixed $K$. Here an infinite row uses the Hilbert closure, or finite truncations with arbitrary accuracy for each fixed pair $r,s<1$.

<a id="part-the-agler-defect-at-two-moving-a-uniform-estimate-on-singular-sequences"></a>

#### (ii) A uniform estimate on singular sequences

**Conditional consequence.** Assume from now on $S_z\le1$ for $m,\delta$, and consider any sequence [(36.1.1)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests). Thus $x$ is bounded by one in its regular test space, with $\|M_F^*x\|\to0$; all data may vary. Choose $r,s<1$ arbitrarily, $N=\lceil(1-r)^{-1}\rceil$, $M=\lceil(1-s)^{-1}\rceil$. Take high projections $E=U_z^N T_z^N$, $G=U_w^M T_w^M$. Let $x_{HH}=EGx,\ x_{HL}=E(I-G)x,\ x_{LH}=(I-E)Gx,$ $x_{LL}=(I-E)(I-G)x$. By [(36.1.11)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-the-projections-in-physical-space)–[(36.1.14)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-movement-in-a-tail-3) they are asymptotically orthogonal singular vectors, and reversing the order costs $o(1)$. We have

<a id="equation-the-agler-defect-at-two-moving-scales-a-uniform-estimate-on-singular-sequences"></a>

$$
\boxed{\quad
 \|x_{LL}\|^2-o(1)\le\|Z_{r,s}x\|^2
 \le\|x_{LL}\|^2+(1-\delta^2)
             (\|x_{HL}\|^2+\|x_{LH}\|^2)+o(1).\quad}
\tag{8.6.31}
$$

 All errors are uniform over the moving scales and the decomposition. The mixed terms have the more precise formula in [Proposition 8.6.5(iii)](#part-the-agler-defect-at-two-moving-exact-mixed-contribution-in-a-two-step-limit).

For the upper bound apply [(36.1.23)](normal-actions-at-the-slice-threshold.md#equation-scalar-localization-on-the-limiting-null-space-radial-dilations-of-the-original-row) and its two-variable version in [Proposition 36.1.2](normal-actions-at-the-slice-threshold.md#proposition-scalar-localization-on-the-limiting-null-space) to $F_{r,s}$ on each mixed piece. For the high-high piece the adjoint of the **whole** $Y_{r,s}$ agrees up to $o(1)$ with physical multiplication by $Y_{r,s}^*$. Indeed its coordinate angular derivatives in row norm are $O(N),O(M)$, by the Cauchy bound for $F$ and $\|A(z,w)\|\le (1-|z|^2)^{-1/2}$, $\|B(z,w)\|\le (1-|w|^2)^{-1/2}$ on slightly larger subbidisks. Convolve with squares of Fejér kernels as in [(36.1.23)](normal-actions-at-the-slice-threshold.md#equation-scalar-localization-on-the-limiting-null-space-radial-dilations-of-the-original-row) to approximate in sup norm to fixed accuracy by polynomials of degrees $C N,C M$. The high-high vector is in the range of $U_z^{\lceil CN\rceil} U_w^{\lceil CM\rceil}$ up to $o(1)$ for every such fixed $C$. Indeed the tails are unchanged by fixed integer multiples by [(36.1.3)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests-3), and $T_z^{\lceil CN\rceil}$ preserves the high $w$ piece by [(36.1.14)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-movement-in-a-tail-3). Apply the two shifts back. On this range the adjoint of the polynomial agrees with physical multiplication by its conjugate transpose. Now decrease the accuracy to zero. Since $Y_{r,s}$ has boundary norm one this gives $\|M_{Y_{r,s}}^*x_{HH}\|^2=\|x_{HH}\|^2+o(1)$.

The original block $F_{r,s}$ kills the low-low piece by [(36.1.23)](normal-actions-at-the-slice-threshold.md#equation-scalar-localization-on-the-limiting-null-space-radial-dilations-of-the-original-row). For $\sqrt{1-r^2}A_{r,s}$ the low $z$ piece alone suffices. If $N$ stays bounded that piece vanishes. Otherwise, for fixed $0<c<1/4$, it lies in degrees $<L=\lfloor cN\rfloor$ up to $o(1)$. Retain frequencies through $L$ with a smooth cutoff supported through $2L$, of bounded convolution norm. The removed part is divisible by $z^L$. For the retained part first take the $z$ radius $t=e^{-1/L}$, where its scaled norm is $O(\sqrt{L/N})$ by [(8.6.29)](#equation-the-agler-defect-at-two-moving-scales-an-unconditional-isometric-identity). Passing to radius $r$ costs at most $\max(1,(r/t)^{2L})\le e^2$ by the exterior polynomial maximum principle, applied on scalar pairings. Let $c\downarrow0$. The $w$ argument is identical. Finally, [(36.1.14)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-movement-in-a-tail-3) keeps the four output components asymptotically orthogonal for $M_{Y_{r,s}}^*$. All statements for varying Hilbert rows follow by taking finite coordinate projections approximating the compact row image for each test, since the estimates are independent of length. This proves [(8.6.31)](#equation-the-agler-defect-at-two-moving-scales-a-uniform-estimate-on-singular-sequences) by [(8.6.30)](#equation-the-agler-defect-at-two-moving-scales-an-unconditional-isometric-identity-2).

<a id="part-the-agler-defect-at-two-moving-exact-mixed-contribution-in-a-two-step-limit"></a>

#### (iii) Exact mixed contribution in a two-step limit

Fix an integer $k\ge1$ and take $L=kN$ and all $L$-th roots of unity $\omega_j$. Put

$$
b_j(z)=L^{-1}\sum_{d=0}^{L-1}(\bar\omega_j z)^d,\qquad
   y_j=M_{b_j}^*x_{HL}.
$$

 Use $Y_j(t)$ for the $w$-Wold functions of $y_j$, and put $\ell(t)=\log(1/|t|^2)$, $dA=dx\,dy/\pi$. Then

<a id="equation-the-agler-defect-at-two-moving-scales-exact-mixed-contribution-in-a-two"></a>

$$
\begin{aligned}
 \|Z_{r,s}x_{HL}\|^2={}&
 \sum_j\int_{\mathbb D} s^2(1-|t|^2)\|B(r\omega_j,st)\|^2
                   \ell(t)\|Y_j'(t)\|^2dA(t)\\
 &\qquad+O(k^{-1/2})+o_k(1).
 \end{aligned}
\tag{8.6.32}
$$

 First take the sequence limit with $k$ fixed, then let $k$ increase. The same formula for $LH$ exchanges $z,w$, $r,s$, $A,B$. Equations [(8.6.30)](#equation-the-agler-defect-at-two-moving-scales-an-unconditional-isometric-identity-2)–[(8.6.31)](#equation-the-agler-defect-at-two-moving-scales-a-uniform-estimate-on-singular-sequences) show that the squared norms for the four pieces add up to the squared norm on $x$, up to $o(1)$.

In detail, the map $\mathcal B x=(M_{b_j}^*x)_j$ is contractive by $\sum|b_j|^2=1$ on the circle. On high $z$ it is isometric up to $o_k(1)$ by [(36.1.3)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests-3). The same applies to its diagonal copies on $M_{Y_{r,s}}^*x_{HL}$ by [(36.1.14)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-movement-in-a-tail-3) at $L$. The difference between the latter list after $\mathcal B$ and $(M_{Y_{r,s}(\omega_j,\cdot)}^* y_j)_j$ has squared norm at most

$$
\sup_{\mathbb T^2}\sum_j |b_j(z)|^2
       |Y_{r,s}(z,w)-Y_{r,s}(\omega_j,w)|^2\le C/k .
$$

 Use the angular derivative bound, $|b_j|\le\min(1,C/(L d_j))$ where $d_j$ is angular distance, and sum in intervals of width $1/L$, breaking at $1/N$. This is the row-valued argument of [(36.1.22)](normal-actions-at-the-slice-threshold.md#equation-scalar-localization-on-the-limiting-null-space-a-one-coordinate-degree-bound-on-2).

Apply [(36.1.10)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all-4) to each disk row $Y_{r,s}(\omega_j,\cdot)$ on $y_j$. The errors sum to $o_k(1)$ because the total squared adjoint error for the list is $o(1)$, by commutation and contractivity of $\mathcal B$. For fixed error threshold the total squared norms of components exceeding it after normalization tend to zero; on the others use uniformity on unit inputs, then decrease the threshold. The sum of the derivative energies without the disk weights is $\|x_{HL}\|^2+o_k(1)$, by the same argument with [(36.1.3)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests-3) and Green. Now [(8.6.29)](#equation-the-agler-defect-at-two-moving-scales-an-unconditional-isometric-identity) gives

$$
1-|Y_{r,s}(\omega_j,t)|^2
               =s^2(1-|t|^2)\|B(r\omega_j,st)\|^2.
$$

 Subtract in [(8.6.30)](#equation-the-agler-defect-at-two-moving-scales-an-unconditional-isometric-identity-2) to get [(8.6.32)](#equation-the-agler-defect-at-two-moving-scales-exact-mixed-contribution-in-a-two). These are moving-cut estimates. They do not sum the errors over an increasing number of scales. In particular [(8.6.31)](#equation-the-agler-defect-at-two-moving-scales-a-uniform-estimate-on-singular-sequences) does not exclude failure at $S_z=1$.

<a id="lemma-repairing-partial-rows-by-a-single-delayed-entry"></a>

### Lemma 8.6.6. Repairing partial rows by a single delayed entry

Strengthens [(22.7.27)](fourier-projections-and-rectangles.md#equation-averaging-frequency-boundaries-in-corona-division-a-sufficient-condition-with-no-large)–[(22.7.38)](fourier-projections-and-rectangles.md#equation-averaging-frequency-boundaries-in-corona-division-counting-boundaries-4). The argument uses the parent bidisk gap and requires no gap on its truncations. Probabilities can be singular.

<a id="part-repairing-partial-rows-by-a-single-statement"></a>

#### (i) Statement

Keep [(22.7.28)](fourier-projections-and-rectangles.md#equation-averaging-frequency-boundaries-in-corona-division-a-sufficient-condition-with-no-large-2), [(22.7.29)](fourier-projections-and-rectangles.md#equation-averaging-frequency-boundaries-in-corona-division-a-sufficient-condition-with-no-large-3) and the notation $M_t=z^{U_t}w^{V_t}$. Replace [(22.7.27)](fourier-projections-and-rectangles.md#equation-averaging-frequency-boundaries-in-corona-division-a-sufficient-condition-with-no-large) by

<a id="equation-repairing-partial-rows-by-a-single-delayed-statement"></a>

$$
F_t=F_0+\sum_{i=1}^t D_i,\quad F_0\text{ constant},\quad
  \|F_t\|_\infty\le b,\qquad
                  |F|=|F_n|\ge\delta
                         \text{ on the closed bidisk}.
\tag{8.6.33}
$$

 Then the conclusions under [(22.7.29)](fourier-projections-and-rectangles.md#equation-averaging-frequency-boundaries-in-corona-division-a-sufficient-condition-with-no-large-3) still hold, with bounds depending only on the same parameters. In particular uniform control for all tests gives a uniform algebra inverse.

We shall append one scalar polynomial $A_t$ to $F_t$, with $A_0=A_n=0$. For these enlarged rows both [(22.7.27)](fourier-projections-and-rectangles.md#equation-averaging-frequency-boundaries-in-corona-division-a-sufficient-condition-with-no-large) and [(22.7.29)](fourier-projections-and-rectangles.md#equation-averaging-frequency-boundaries-in-corona-division-a-sufficient-condition-with-no-large-3) will hold. This proof uses the square estimate with projections. No version using just [(22.7.30)](fourier-projections-and-rectangles.md#equation-averaging-frequency-boundaries-in-corona-division-a-sufficient-condition-with-no-large-4) in place of [(22.7.29)](fourier-projections-and-rectangles.md#equation-averaging-frequency-boundaries-in-corona-division-a-sufficient-condition-with-no-large-3) is assumed.

<a id="part-repairing-partial-rows-by-a-single-two-elementary-consequences-of-the-square-estimate"></a>

#### (ii) Two elementary consequences of the square estimate

Write $E=H$ or $H'$ as in [(22.7.29)](fourier-projections-and-rectangles.md#equation-averaging-frequency-boundaries-in-corona-division-a-sufficient-condition-with-no-large-3) and $P_t=P_E(M_t)$. For every integer $B\ge1$ and integer $l$,

<a id="equation-repairing-partial-rows-by-a-single-delayed-two-elementary-consequences-of-the-square"></a>

$$
\sum_{\substack{1\le t\le n\\1\le t+l\le n}}
  \|D_{t+l}P_E(M_t^B)x\|_2^2
       \le C_B (1+L+|l|)\|x\|_2^2,\qquad x\in E .
\tag{8.6.34}
$$

 Compare the projections to $P_{t+l}$ as in [(22.7.37)](fourier-projections-and-rectangles.md#equation-averaging-frequency-boundaries-in-corona-division-counting-boundaries-3). Both are above $P_{\min(t,t+l)}$ and below $P_{\max(t,t+l)+C_B'}$, with the identity used beyond $n$. The intervening orthogonal differences have multiplicity at most $|l|+C_B'+1$.

Let $g:\mathbb C^m\to\mathbb C^a$ be smooth on a neighborhood of the closed ball of radius $b$, with real derivatives, and fix $a$. There are trigonometric polynomials $R_t^g$ with frequencies in $[-3U_t,3U_t]\times[-3V_t,3V_t]$, uniformly bounded on the torus, such that pointwise there

<a id="equation-repairing-partial-rows-by-a-single-delayed-two-elementary-consequences-of-the-square-2"></a>

$$
|g(F_t)-R_t^g|
    \le C_g\sum_{i=1}^t \lambda^{-(t-i)} |D_i| .
\tag{8.6.35}
$$

 Indeed write the difference of $g$ at $F_i,F_{i-1}$ as a sum of entries of $D_i,\bar D_i$ times coefficients obtained by integrating the real derivative on the segment. These coefficients have bounded norm and first angular derivatives bounded by $C_g U_i,C_g V_i$ by the polynomial derivative estimate. Approximate each coefficient, before multiplying by the increment, by convolution with a product of normalized squared Fejér kernels of orders $U_t,V_t$. Such a kernel of order $M$ has degree $<2M$ and first absolute angular moment $O(1/M)$, by the upper bound $C M(1+M|\theta|)^{-4}$. This bound follows from the usual sine formula and integration on $|\theta|\le1/M$ for normalization. The error in each coefficient is at most $C_g(U_i/U_t+V_i/V_t)$. Telescope from the constant $g(F_0)$. This gives the frequency bound and [(8.6.35)](#equation-repairing-partial-rows-by-a-single-delayed-two-elementary-consequences-of-the-square-2). Uniform boundedness follows from [(8.6.35)](#equation-repairing-partial-rows-by-a-single-delayed-two-elementary-consequences-of-the-square-2) and the geometric sum, even if the original increments have unbounded total variation.

It follows by Minkowski in the square sum and [(8.6.34)](#equation-repairing-partial-rows-by-a-single-delayed-two-elementary-consequences-of-the-square) that for each fixed $B\ge1$

<a id="equation-repairing-partial-rows-by-a-single-delayed-two-elementary-consequences-of-the-square-3"></a>

$$
\sum_t\|(g(F_t)-R_t^g)P_E(M_t^B)x\|_2^2
                          \le C_{g,B}(1+L)\|x\|_2^2.
\tag{8.6.36}
$$

 The factor $1+|l|$ in [(8.6.34)](#equation-repairing-partial-rows-by-a-single-delayed-two-elementary-consequences-of-the-square) is harmless. A constant error per scale in [(8.6.35)](#equation-repairing-partial-rows-by-a-single-delayed-two-elementary-consequences-of-the-square-2) would not suffice.

<a id="part-repairing-partial-rows-by-a-single-uniform-lower-bound-on-the-low-projected-range"></a>

#### (iii) Uniform lower bound on the low projected range

By [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) in each variable, for every $t$ one has

<a id="equation-repairing-partial-rows-by-a-single-delayed-uniform-lower-bound-on-the-low"></a>

$$
F G_t+M_t^8 B_t=M_t,\qquad
          \|G_t\|_\infty+\|B_t\|_\infty\le C_0 .
\tag{8.6.37}
$$

 Indeed use the two equations for $z^{U_t}$ modulo $z^{8U_t}$, and $w^{V_t}$ modulo $w^{8V_t}$, multiplying their right sides and absorbing all terms containing $F$ in $FG_t$. The power ratios are fixed and the constant depends only on $m,\delta,b$. The equations concern the final row. Thus

<a id="equation-repairing-partial-rows-by-a-single-delayed-uniform-lower-bound-on-the-low-2"></a>

$$
\|h\|_2\le C_0\|P_E(M_t^8)(Fh)\|_2,\qquad
                              h\in E\ominus M_t^7 E.
\tag{8.6.38}
$$

 In fact $M_t h$ is orthogonal to $M_t^8 E$. When projecting $G_t^{\mathsf T}(Fh)^{\mathsf T}$ onto that complement, first project $Fh$ componentwise since the discarded part stays in $M_t^8 E$. This proves the estimate.

Choose a smooth scalar cutoff $\theta$ on row space equal to one near zero, supported where $|f|\le\epsilon$, with $0\le\theta\le1$. Fix $\epsilon<\min(\delta/2,1/(2C_0))$. The following is the required estimate for the small partial rows:

<a id="equation-repairing-partial-rows-by-a-single-delayed-uniform-lower-bound-on-the-low-3"></a>

$$
\sum_t\|\theta(F_t)P_t x\|_2^2\le C(1+L)\|x\|_2^2 .
\tag{8.6.39}
$$

 To prove it take $x_t=P_t x$ and $h=M_t^3 R_t^\theta x_t$ in [(8.6.38)](#equation-repairing-partial-rows-by-a-single-delayed-uniform-lower-bound-on-the-low-2). Indeed $M_t^3R_t^\theta$ is analytic of degrees at most $6U_t,6V_t$, so multiplication takes $P_t E$ into $E\ominus M_t^7 E$ by testing against $M_t^7 E$. There is a fixed $a_0$ such that $D_j$ is divisible by $M_t^8$ for all $j>t+a_0$, by [(22.7.28)](fourier-projections-and-rectangles.md#equation-averaging-frequency-boundaries-in-corona-division-a-sufficient-condition-with-no-large-2). Those terms of $Fh$ vanish under the projection. On the other terms use

$$
\begin{aligned}
 \|F_t h\|_2
      &\le \epsilon\|\theta(F_t)x_t\|_2
          +b\|(R_t^\theta-\theta(F_t))x_t\|_2,\\
 \|D_j h\|_2&\le C_\theta\|D_j x_t\|_2\qquad(t< j\le t+a_0),\\
 \|h\|_2&\ge\|\theta(F_t)x_t\|_2-
                 \|(R_t^\theta-\theta(F_t))x_t\|_2 .
 \end{aligned}
$$

 Absorb $C_0\epsilon$ in [(8.6.38)](#equation-repairing-partial-rows-by-a-single-delayed-uniform-lower-bound-on-the-low-2), and sum squares using [(8.6.36)](#equation-repairing-partial-rows-by-a-single-delayed-two-elementary-consequences-of-the-square-3) and [(8.6.34)](#equation-repairing-partial-rows-by-a-single-delayed-two-elementary-consequences-of-the-square). This proves [(8.6.39)](#equation-repairing-partial-rows-by-a-single-delayed-uniform-lower-bound-on-the-low-3). Replacing $P_t$ in [(8.6.39)](#equation-repairing-partial-rows-by-a-single-delayed-uniform-lower-bound-on-the-low-3) by $P_E(M_t^B)$ for any fixed integer $B$ costs just a new constant, by the same finite overlap of projection differences.

<a id="part-repairing-partial-rows-by-a-single-the-correction-and-the-enlarged-row"></a>

#### (iv) The correction and the enlarged row

Let $g(f)=(1-\theta(f))f^*/|f|^2$, with zero value at zero. For $1\le t<n$ put

<a id="equation-repairing-partial-rows-by-a-single-delayed-the-correction-and-the-enlarged-row"></a>

$$
A_t=M_t^4(1-F_t R_t^g),\qquad A_0=A_n=0 .
\tag{8.6.40}
$$

 These are analytic polynomials supported in $[U_t,8U_t]\times[V_t,8V_t]$. They are uniformly bounded, and on the torus

$$
|A_t|\le|\theta(F_t)|+ b|g(F_t)-R_t^g|.
$$

 Consequently $\sum_t\|A_t P_E(M_t^B)x\|_2^2\le C_B(1+L)\|x\|_2^2$ for any fixed $B$. The same conclusion with $A_{t-1}$ in place of $A_t$ follows by comparing the projections for $t-1,t$ using orthogonal increments as above. Thus the new chain $[F_t,A_t]$ satisfies [(22.7.28)](fourier-projections-and-rectangles.md#equation-averaging-frequency-boundaries-in-corona-division-a-sufficient-condition-with-no-large-2)–[(22.7.29)](fourier-projections-and-rectangles.md#equation-averaging-frequency-boundaries-in-corona-division-a-sufficient-condition-with-no-large-3) with upper sizes $8U_t,8V_t$, lower coefficient $c/8$, and new uniform constants.

For the gap, on the closed bidisk $F-F_t$ is divisible by $z^{\lceil c U_t\rceil}w^{\lceil c V_t\rceil}$ and has norm at most $2b$. Hence when $|F_t|<\delta/2$, one has $|M_t|\ge(\delta/(4b))^{1/c}=\alpha>0$. The polynomial $M_t^4 R_t^g$ has supremum norm bounded by a fixed $B_0$. Therefore at all such points

<a id="equation-repairing-partial-rows-by-a-single-delayed-the-correction-and-the-enlarged-row-2"></a>

$$
|A_t|\ge \alpha^4-B_0|F_t| .
\tag{8.6.41}
$$

 This gives a uniform positive lower bound for $[F_t,A_t]$ on the whole bidisk. The endpoints already have the gap, since $F_0=F(0,0)$. Apply [(22.7.27)](fourier-projections-and-rectangles.md#equation-averaging-frequency-boundaries-in-corona-division-a-sufficient-condition-with-no-large)–[(22.7.38)](fourier-projections-and-rectangles.md#equation-averaging-frequency-boundaries-in-corona-division-counting-boundaries-4) with the extra entry, which is zero at the end. This proves the assertion of [Lemma 8.6.6(i)](#part-repairing-partial-rows-by-a-single-statement). There is no lower bound required for any original partial row except at the two endpoints.

<a id="proposition-small-relative-gaps-and-the-cost-of-the-partial-rows"></a>

### Proposition 8.6.7. Small relative gaps and the cost of the partial rows

Consequences of [(22.7.27)](fourier-projections-and-rectangles.md#equation-averaging-frequency-boundaries-in-corona-division-a-sufficient-condition-with-no-large)–[(22.7.38)](fourier-projections-and-rectangles.md#equation-averaging-frequency-boundaries-in-corona-division-counting-boundaries-4) and [(8.6.33)](#equation-repairing-partial-rows-by-a-single-delayed-statement)–[(8.6.41)](#equation-repairing-partial-rows-by-a-single-delayed-the-correction-and-the-enlarged-row-2). All gaps for rows below are on the whole closed bidisk.

<a id="part-small-relative-gaps-and-the-cost-an-unconditional-class"></a>

#### (i) An unconditional class

Fix $0<\delta\le1,\ m\ge1,\ \eta>0,\ C\ge2$. Suppose $F=F_0+\sum_{t=1}^n D_t$ is a polynomial row of length $m$ with $\delta\le |F|\le1$ and $F_0$ constant. Assume

<a id="equation-small-relative-gaps-and-the-cost-of-an-unconditional-class"></a>

$$
\begin{gathered}
  {\rm supp}\,\widehat D_t\subset [p_t,U_t]\times[q_t,V_t],
       \qquad p_t,q_t\ge1 ,\\
   p_{t+1}\ge (1+\eta)U_t,\quad q_{t+1}\ge (1+\eta)V_t ,
\end{gathered}
\tag{8.6.42}
$$

<a id="equation-small-relative-gaps-and-the-cost-of-an-unconditional-class-2"></a>

$$
\begin{gathered}
    \min(U_t/U_s,V_t/V_s)\le C^{1+t-s}
                           \qquad(0\le s<t\le n).
 \end{gathered}
\tag{8.6.43}
$$

 Take $U_0=p_1,\ V_0=q_1$. A nonnegative lower row degree of zero at the initial step is understood, irrespective of this convention. The upper and lower rectangle data are positive integers. Then

<a id="equation-small-relative-gaps-and-the-cost-of-an-unconditional-class-3"></a>

$$
FG=1,\qquad G\in A^m,\qquad
          \|G\|_\infty\le K(\delta,m,\eta,C).
\tag{8.6.44}
$$

 No lower bound on the partial rows is assumed. The separation factor in each coordinate can be arbitrarily close to one, fixed in advance. The condition [(8.6.43)](#equation-small-relative-gaps-and-the-cost-of-an-unconditional-class-2) holds, for example, for uniformly bounded successive upper ratios in a single coordinate and arbitrary growth in the other, including the first step under the convention above.

First $\|F_t\|_\infty\le b(\eta)$ for $F_t=F_0+\sum_{i\le t}D_i$. Apply a fixed smooth compact cutoff in the first variable equal to one on $[0,U_t]$ and zero from $(1+\eta)U_t$ onwards, obtained by rescaling a single cutoff. Its Fourier multiplier has bounded norm on continuous functions by the uniform first norm of the kernel (two finite differences suffice). The support hypotheses [(22.7.28)](fourier-projections-and-rectangles.md#equation-averaging-frequency-boundaries-in-corona-division-a-sufficient-condition-with-no-large-2) hold with $c=1$, lowering the growth constant or enlarging the multiplicative slack at the first step.

Here is the square estimate for any probability $\sigma$ and either space $E$ of [(22.7.29)](fourier-projections-and-rectangles.md#equation-averaging-frequency-boundaries-in-corona-division-a-sufficient-condition-with-no-large-3). Put

$$
L_t=z^{p_{t+1}}w^{q_{t+1}}\quad(0\le t<n),\qquad
   B_t=P_E(L_t),\qquad B_n=I_E,\qquad
   Z_t=B_t-B_{t-1}\quad(1\le t\le n).
$$

 For a sufficiently large fixed integer $a=a(\eta)$, define $R_t=B_{t-a}$ when $t\ge a$, and $R_t=0$ otherwise. Then

<a id="equation-small-relative-gaps-and-the-cost-of-an-unconditional-class-4"></a>

$$
D_t R_t x=Z_t(F R_t x) .
\tag{8.6.45}
$$

 Indeed the exponents of $L_{t-a}$ are at most $\eta U_{t-1},\eta V_{t-1}$ and no more than $\eta U_t,\eta V_t$, respectively. This follows from $p_{t-a+1}\le U_{t-a+1}$, the other parallel bound and [(8.6.42)](#equation-small-relative-gaps-and-the-cost-of-an-unconditional-class), taking $a\ge2$ with $(1+\eta)^{-(a-2)}\le\eta$. Thus multiplication by $F_{t-1}$ takes the range of $R_t$ into that of $B_{t-1}$ by polynomial reflection. Multiplication by $D_t$ takes it into $B_t E$, and its range is orthogonal to $B_{t-1}E$ by divisibility. Later blocks are killed by $B_t$. These last statements include $t=n$ with no later blocks.

Since $Z_t F(I_E-B_t)=0$, [(8.6.45)](#equation-small-relative-gaps-and-the-cost-of-an-unconditional-class-4) gives

$$
\sum_t\|D_t R_t x\|_2^2
   \le 2\sum_t\|Z_t F x\|_2^2
        +2\sum_t\|(B_t-R_t)x\|_2^2
   \le (2+2a)\|x\|_2^2 .
$$

 Here the initial $B_0$ and the final difference using $I_E$ are included in the orthogonal count. As $R_t\le P_E(z^{U_t}w^{V_t})\le B_t$, the desired [(22.7.29)](fourier-projections-and-rectangles.md#equation-averaging-frequency-boundaries-in-corona-division-a-sufficient-condition-with-no-large-3) follows by another application of the same counting bound with $\|D_t\|_\infty\le2b$. Now [(8.6.33)](#equation-repairing-partial-rows-by-a-single-delayed-statement)–[(8.6.41)](#equation-repairing-partial-rows-by-a-single-delayed-the-correction-and-the-enlarged-row-2) apply for all tests, giving [(8.6.44)](#equation-small-relative-gaps-and-the-cost-of-an-unconditional-class-3).

<a id="part-small-relative-gaps-and-the-cost-arbitrarily-large-common-jumps-inside-a-fixed-cone"></a>

#### (ii) Arbitrarily large common jumps inside a fixed cone

Under [(8.6.42)](#equation-small-relative-gaps-and-the-cost-of-an-unconditional-class) it suffices, in place of [(8.6.43)](#equation-small-relative-gaps-and-the-cost-of-an-unconditional-class-2), to have

<a id="equation-small-relative-gaps-and-the-cost-of-arbitrarily-large-common-jumps-inside-a"></a>

$$
U_t\le A p_t,\quad V_t\le A q_t,\qquad
       A^{-1}\le U_t/V_t\le A\quad(1\le t\le n) .
\tag{8.6.46}
$$

 The same assertion holds if the last two-sided bound on the ratio is multiplied by a common positive factor for all steps. In particular, there is no upper bound on successive ratios between the blocks. One can insert empty rectangles, as follows.

After an upper corner $(U_t,V_t)$ and before the next lower corner $(p_{t+1},q_{t+1})$, insert the successive doubles $(2^j U_t,2^j V_t)$, $j\ge1$, up to the last for which both doubled coordinates are at most half the corresponding next lower bound. Each inserted rectangle consists of that single point with zero coefficient. The new separation is at least $1+\min(1,\eta)$. From the last upper corner (original if none inserted) to the next lower corner, one of the ratios is less than four. The other is bounded by a constant depending only on $A$ by [(8.6.46)](#equation-small-relative-gaps-and-the-cost-of-arbitrarily-large-common-jumps-inside-a), since every intervening double preserves the ratio of the preceding corner. This proves [(8.6.43)](#equation-small-relative-gaps-and-the-cost-of-an-unconditional-class-2) for the expanded arrangement, with a new constant. The number of empty rectangles does not enter the bound.

<a id="part-small-relative-gaps-and-the-cost-a-pointwise-square-consequence-without-spectral-gaps"></a>

#### (iii) A pointwise square consequence without spectral gaps

Suppose all nonconstant exponents $(u,v)$ have $A^{-1}u\le v\le A u$. With the smooth cutoff $\chi$ of [(24.1.9)](ordered-paths-and-singular-tests.md#equation-a-corona-bound-from-the-pointwise-variation-keeping-the-gap-at-every-intermediate) in the first variable, let $F_i=\chi(2^{-i}u)F$ in multiplier notation, $i\ge0$. If

<a id="equation-small-relative-gaps-and-the-cost-of-a-pointwise-square-consequence-without-spectral"></a>

$$
\sup_{\mathbb T^2}\sum_{i\ge1}|F_i-F_{i-1}|^2\le L ,
\tag{8.6.47}
$$

 there is a uniform algebra inverse in terms of the displayed parameters and $A,L$. Indeed start with the constant term, then use $F_0,F_1,\ldots$ through the first cutoff equal to $F$. The initial extra difference is bounded. Both lower and upper growth conditions [(22.7.28)](fourier-projections-and-rectangles.md#equation-averaging-frequency-boundaries-in-corona-division-a-sufficient-condition-with-no-large-2) hold by using sizes comparable to $2^i$ in both coordinates, with constants chosen for the support of $\chi$ and for $A$. All cutoffs have the gap by [(24.1.9)](ordered-paths-and-singular-tests.md#equation-a-corona-bound-from-the-pointwise-variation-keeping-the-gap-at-every-intermediate), so apply [(22.7.30)](fourier-projections-and-rectangles.md#equation-averaging-frequency-boundaries-in-corona-division-a-sufficient-condition-with-no-large-4). For an algebra row use the uniform convergence in [(24.1.9)](ordered-paths-and-singular-tests.md#equation-a-corona-bound-from-the-pointwise-variation-keeping-the-gap-at-every-intermediate), apply the finite-chain theorem and divide by the pairing with $F$ once it is uniformly near one.

The unrestricted square condition [(8.6.47)](#equation-small-relative-gaps-and-the-cost-of-a-pointwise-square-consequence-without-spectral) does not follow from boundedness. The rotating powers in [Proposition 24.1.2(iv)](ordered-paths-and-singular-tests.md#part-a-corona-bound-from-the-pointwise-a-limitation), used in the variable $zw$, give persistent oscillations. The two-graph construction in [Proposition 22.7.5](fourier-projections-and-rectangles.md#proposition-failure-of-uniform-square-estimates-for-smooth-fourier-cuts) also warns against asserting the projected condition for arbitrary fixed directional cuts. Neither [(8.6.42)](#equation-small-relative-gaps-and-the-cost-of-an-unconditional-class)–[(8.6.43)](#equation-small-relative-gaps-and-the-cost-of-an-unconditional-class-2) nor [(8.6.47)](#equation-small-relative-gaps-and-the-cost-of-a-pointwise-square-consequence-without-spectral) treats all rows in the cone.

<a id="proposition-changing-a-disk-map-at-the-scale-of-a-delayed"></a>

### Proposition 8.6.8. Changing a disk map at the scale of a delayed solution

Put $A=A(\mathbb D^2)$, let $F$ be a row of length $m$ with $\delta\le |F|\le1$ on the closed bidisk, and write $c_F(u)=\inf\{\|Y\|_\infty:FY=u,\ Y\in A^m\}$. For matrix targets use a column for each entry. The norm of a product can be estimated by solving for either factor. We use the power bound [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible). The following statement does not assume $S_z\le1$.

Suppose $N\ge1,\ c_F(w^N)\le B$. For $h\in A,\ \|h\|_\infty\le1$ put $u=\|h-w\|_\infty$. There is an analytic matrix $V$ in the algebra with

<a id="equation-changing-a-disk-map-at-the-scale"></a>

$$
F(z,h(z,w))=F(z,w)V(z,w),\qquad
       \|V-I\|_\infty\le C_B (1+\log(1+Nu))^\gamma .
\tag{8.6.48}
$$

 Here $0<\gamma<1$ is as in [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible). If $\|\partial_w F\|_\infty \le A_0 N$, the right side may be multiplied by $C_{A_0}\min(1,Nu)$. Constants can depend on $m,\delta$. At the non-strict endpoint one may use any fixed exponent $\gamma>0$, with constants depending on it.

In particular [(8.6.48)](#equation-changing-a-disk-map-at-the-scale) applies with uniform $B$ whenever $F$ is a polynomial in $w$ of degree at most $N$, independently of the first degree, by the delayed estimate [(23.7.12)](trees-cuts-and-variation.md#equation-oscillation-rational-ratios-and-chord-estimates-a-power-with-a-small-exponent) used in [§22.3(ii)](fourier-projections-and-rectangles.md#subsection-successive-frequency-blocks-a-small-number-of-negative-powers). To go from a bounded analytic lift to an algebra lift of this one power, dilate in both coordinates and correct the arbitrarily small uniform error by an individual algebra inverse of $F$; that inverse exists by the character space of $A$. This operation has arbitrarily small extra cost at each row.

<a id="part-changing-a-disk-map-at-the-proof"></a>

#### (i) Proof

First [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) with $D=N,n=k<N$, followed by the delayed solution, gives

<a id="equation-changing-a-disk-map-at-the-scale-proof"></a>

$$
c_F(w^k)\le C_B W(k),\qquad
 W(k)=(1+\log(1+N/(k+1)))^\gamma .
\tag{8.6.49}
$$

 For $k\ge N$ multiply the given lift. In particular [(8.6.48)](#equation-changing-a-disk-map-at-the-scale) when $u\ge1/8$ follows by multiplication using $k=0$. For smaller $u$, every $a_t=(1-t)w+t h,\ 0\le t\le1$, satisfies the equally uniform bound

<a id="equation-changing-a-disk-map-at-the-scale-proof-2"></a>

$$
c_F(a_t^k)\le C_B W(k).
\tag{8.6.50}
$$

 Indeed on $|w|\le1/2$ one has $|a_t|\le5/8$. The terms of $a_t^k$ of $w$-degree below $j=\lfloor k/2\rfloor$ have summed norms at most $2^j(5/8)^k$ by Cauchy. Use [(8.6.49)](#equation-changing-a-disk-map-at-the-scale-proof) at zero on these terms and at $j$ on the remaining multiple of $w^j$. Here $W(j)\le C W(k)$ and $W(0)\le C(1+\log(1+k))^\gamma W(k)$.

For a scalar polynomial $P(z,w)$ in $w$ of degree at most $4k$ and vanishing through degree $k-1$, $k\ge1$, Bernstein and monomial division give

<a id="equation-changing-a-disk-map-at-the-scale-proof-3"></a>

$$
c_F(P(z,h)-P(z,w))
        \le C_B u k\, W(k)\,\|P\|_\infty .
\tag{8.6.51}
$$

 Integrate $(h-w)P_w(z,a_t)$ and use [(8.6.50)](#equation-changing-a-disk-map-at-the-scale-proof-2) at $k-1$. This is an inequality for the norm $c_F$, which for each individual $F$ is equivalent to the uniform norm by the individual inverse. Riemann integration in this norm is legitimate without a uniform bound on that equivalence. A cutoff up to degree two with no vanishing condition has the same estimate at $k=1$.

Choose a dyadic $K$ with $K\le\min(N,1/u)<2K$, omitting $u=0$ which is immediate. Split a component of $F$ by smooth de la Vallée Poussin cutoffs $T_k$ retaining degrees through $k$, supported through $2k$, of uniformly bounded norm. Start with $T_1$, take $T_{2k}-T_k$ for dyadic $1\le k<K$, then the remainder divisible by $w^K$. The cost of the differences of the two substitutions on the low pieces is

$$
C_B u\sum_{k\le K,\ {\rm dyadic}} k W(k)\le C_B' u K W(K)
$$

 by summing $2^{-j}(1+j)^\gamma$. On the high remainder use [(8.6.49)](#equation-changing-a-disk-map-at-the-scale-proof)–[(8.6.50)](#equation-changing-a-disk-map-at-the-scale-proof-2) at $K$ on the two substitutions separately. This proves [(8.6.48)](#equation-changing-a-disk-map-at-the-scale) because $W(K)\le C(1+\log(1+Nu))^\gamma$. In the derivative version when $Nu<1$, the remainder has derivative norm $O((1+A_0)N)$ by Bernstein on the cutoff, and the derivative vanishes through degree $K-2$. As in [(8.6.51)](#equation-changing-a-disk-map-at-the-scale-proof-3) its difference therefore costs $O_B((1+A_0)Nu)$. For derivatives merely bounded in the open disk the argument uses first radially dilated rows as the functions being split, with the same $c_F$, and then continuity at each fixed $F$. Choose lifts with slack, assemble the matrix and add $I$.

<a id="part-changing-a-disk-map-at-the-a-consequence-at-the-original-gap"></a>

#### (ii) A consequence at the original gap

Assume $S_z(m,\delta)\le1$ and use [(38.8.12)](power-tests-and-norming-laws.md#equation-fractional-estimates-for-the-projection-errors-the-projections) for this row. For every $b$ in the first disk, $r=e^{-1/N}$, replace $Q_b(z,w)$ by $Q_b(z,rw)$. The values remain within $\eta$ of $[0,1]$, the function is still identically one at $z=b$, and [(8.6.48)](#equation-changing-a-disk-map-at-the-scale) gives the required lift of norm $C_B K_\eta$ by multiplying the substituted column by $V$. Moreover

<a id="equation-changing-a-disk-map-at-the-scale-a-consequence-at-the-original-gap"></a>

$$
\|\partial_w Q_b(z,rw)\|\le C\eta N
\tag{8.6.52}
$$

 where the derivative is of the composition. Indeed the imaginary part is bounded by $\eta$ on the disk and its harmonic gradient at radius $\le r$ is at most $C\eta/(1-r)$. This keeps the original hypothesis at $\delta$, regardless of the growth of $K_\eta$. In particular, [(38.8.19)](power-tests-and-norming-laws.md#equation-nonconcentration-at-all-projection-levels-result-3) holds for $N$ equal cells under the stated delayed bound: all the good points on an entire cell have the same selector in that proof once $C\eta<1/(4\pi)$, decreasing $\eta$ slowly with the adjoint error. The smaller gap used there can be omitted. The same change applies in [(39.1.12)](localization-and-domination.md#equation-localized-tests-on-the-high-projections-converting-the-test-and-measuring-conditional-4).

<a id="section-product-delays-and-sharp-residuals-in-one-coordinate"></a>

## 8.7. Product delays and sharp residuals in one coordinate

For a moving finite Blaschke product, the norm of the solving column and the size of the last coefficient have different dependences on the degree. Analytic weights in [Theorem 8.7.2](#theorem-analytic-weights-for-arbitrary-blaschke-delays) permit zeros at unrelated depths. The examples in [Lemma 8.7.3](#lemma-exact-delays-for-blaschke-products-of-moving-powers) indicate the extra requirement imposed by exact doubling.

<a id="proposition-sharp-residuals-for-moving-blaschke-products"></a>

### Proposition 8.7.1. Sharp residuals for moving Blaschke products

Use $A=A(\mathbb D^2)$, Euclidean norms, normalized Haar measures and area $dA_0=dx\,dy/\pi$. The row $F\in A^{1\times m}$ satisfies $\delta\le |F|\le1$ on the **closed bidisk**. Put $s=S_z(m,\delta)=S_w(m,\delta)$. Solution columns are in the algebra. Write $L_n=\log(e+n)$.

<a id="part-sharp-residuals-for-moving-blaschke-products-statements"></a>

#### (i) Statements

For every $\epsilon>0$ there is a constant $C_\epsilon$, uniform in $F$ and in every finite Blaschke product $I(z)$ of degree $n\ge1$, such that

<a id="equation-sharp-residuals-for-moving-blaschke-products-statements"></a>

$$
1=FG+I H,\qquad
         \|G\|_\infty\le C_\epsilon L_n^\gamma,\qquad
         \|H\|_\infty\le s+\epsilon.
\tag{8.7.1}
$$

 Unconditionally one can use some $0<\gamma<1$ depending only on $m,\delta$. If $s\le1$, **every** $\gamma>0$ works, with the constant also depending on $\gamma$. There is no condition on the locations, separations or multiplicities of the zeros. The same holds in $w$.

For two such products $p(z),q(w)$ of total degree $n$, the corresponding estimate is

<a id="equation-sharp-residuals-for-moving-blaschke-products-statements-2"></a>

$$
1=FG+pqH,\qquad
        \|G\|_\infty\le C_\epsilon L_n^\gamma,\qquad
        \|H\|_\infty\le R_*+\epsilon,\qquad
 R_*=\begin{cases}
      s^2/\sqrt{1+t_0^2},& s>1,\\
      1,&s=1,\\
      0,&s<1 .
     \end{cases}
\tag{8.7.2}
$$

 Here $t_0>0$ is the number of [(8.8.31)](#equation-a-degree-independent-gap-after-the-budget-rank-one-at-the-last-step-2). We use the same exponent choices as in [(8.7.1)](#equation-sharp-residuals-for-moving-blaschke-products-statements). For $s=1$ multiply the two identities, combining columns by $G_1+(1-FG_1)G_2$ with sufficiently small slack. For $s<1$ a uniform inverse follows by dividing a slice column by its pairing, so $s=0$. A constant factor can be dropped. In the case $s>1$ one has $R_*\ge s$ by [(8.8.21)](#equation-a-degree-independent-gap-after-the-budget), so [(8.7.1)](#equation-sharp-residuals-for-moving-blaschke-products-statements) suffices if exactly one factor is nonconstant.

[(24.5.41)](ordered-paths-and-singular-tests.md#equation-the-negative-powers-after-conditional-averaging-keeping-the-residual-bounded-in-the) gives a degree-independent unspecified residual bound at some exponent below one. The one-axis improvement here uses nearly positive complex measures on thin variable layers. The unrestricted exponent at $s\le1$ needs the construction on every layer. A partition of the regions joining the cutoffs is essential in both cases. [Proposition 8.7.1(vii)](#part-sharp-residuals-for-moving-blaschke-products-a-polynomial-degree-bound-for-the-rational-packets)–[Proposition 8.7.1(viii)](#part-sharp-residuals-for-moving-blaschke-products-strict-gain-at-a-moving-degree-under) adapt the crossing argument of [Proposition 8.8.1](#proposition-a-strict-loss-bound-for-crossing-a-graph), [Proposition 8.8.2](#proposition-strict-loss-for-crossing-several-moving-graphs), [Proposition 8.8.3](#proposition-a-degree-independent-gap-after-the-budget-limit) and [Proposition 8.8.6](#proposition-strict-gain-for-two-moving-delays) using rational functions of polynomially bounded degree. This puts a degree rate on the strict estimate of [Proposition 8.8.3](#proposition-a-degree-independent-gap-after-the-budget-limit), where previously each degree bound preceded the budget limit.

For arbitrary positive initial powers $I^k$, [Proposition 8.7.1(x)](#part-sharp-residuals-for-moving-blaschke-products-positive-initial-powers-with-arbitrary-multiplicity)–[Proposition 8.7.1(xi)](#part-sharp-residuals-for-moving-blaschke-products-near-unit-coefficients-for-arbitrary-positive-powers-at-the-non) give additional bounds in [(8.7.17)](#equation-sharp-residuals-for-moving-blaschke-products-positive-initial-powers-with-arbitrary-multiplicity)–[(8.7.18)](#equation-sharp-residuals-for-moving-blaschke-products-near-unit-coefficients-for-arbitrary-positive). When $s\le1$ the coefficient of $I^{k+D}$ is at most $1+\epsilon$ at cost controlled by any positive power of $1+\log(1+nD/(k+1))$. For each fixed $a_0>0$ even bounded cost suffices when $k\ge D n^{a_0}$.

<a id="part-sharp-residuals-for-moving-blaschke-products-geometric-layers"></a>

#### (ii) Geometric layers

We first treat a group of $1\le n\le N$ zeros $a_i$ in a coordinate with

<a id="equation-sharp-residuals-for-moving-blaschke-products-geometric-layers"></a>

$$
s_i=1-|a_i|,\qquad \min_i s_i\ge \exp(-B N^7)
\tag{8.7.3}
$$

 for a given $B\ge1$. For this part use $L_N$ in the column bound. Constants can also depend on $B$, which will be fixed in [Proposition 8.7.1(vi)](#part-sharp-residuals-for-moving-blaschke-products-removing-the-depth-restriction) before this construction. Write $z=(1-d)e^{i\theta}$, put $\omega_i=a_i/|a_i|$ with any choice on the circle for $a_i=0$, and take

$$
\tau_i(\theta)=\sqrt{s_i^2+|e^{i\theta}-\omega_i|^2},\qquad
 H_0(x,\theta)=\sum_i h(x/\tau_i(\theta)),\quad x>0.
$$

 Here $h$ is smooth nondecreasing on the positive half-line, $\sqrt{x}$ for $x\le1/4$, one for $x\ge1$, with $0\le x h'(x)\le C h(x)$. In particular $h(x)\asymp\min(\sqrt{x},1)$. Since $|\tau_i'|\le1$ and the derivative of each summand vanishes for $x\ge\tau_i$,

<a id="equation-sharp-residuals-for-moving-blaschke-products-geometric-layers-2"></a>

$$
|\partial_\theta H_0|\le\partial_x H_0,\qquad
      0\le x\partial_x H_0\le C H_0 .
\tag{8.7.4}
$$

 For $0<d\le1$, $H_0(d,\theta)$ is comparable to the potential $\sum_i ((1-|z|^2)/|1-\bar a_i z|)^{1/2}$ of [(33.1.4)](size-and-rank-in-finite-tests.md#equation-the-dimension-of-nearly-singular-tests-counting-by-a-smooth-function-of)–[(33.1.6)](size-and-rank-in-finite-tests.md#equation-the-dimension-of-nearly-singular-tests-one-common-bound-at-every-level), since $|1-\bar a_i z|\asymp d+\tau_i$. Thus $1-|I|^2\le C H_0(d,\theta)$.

We use a packing consequence. For a fixed $u>0$, select all dyadic arcs $K$ of normalized length $l$ for which the rectangle $\theta\in K,\ l/2\le x\le l$ meets $u\le H_0(x,\theta)\le4u$. Then

<a id="equation-sharp-residuals-for-moving-blaschke-products-geometric-layers-3"></a>

$$
\sum_{K\subset J}|K|\le C|J|
\tag{8.7.5}
$$

 for all arcs $J$, with the sum over the selected arcs. Indeed on the rectangle $H_0\asymp u$ throughout by denominator comparison. At a maximal selected subarc $K_0\subset J$ the central value at depth $|K_0|$ is $O(u)$. The integral of $H_0(d,\theta)/d$ over the whole box below it is $O(u|K_0|)$ by [(33.1.5)](size-and-rank-in-finite-tests.md#equation-the-dimension-of-nearly-singular-tests-counting-by-a-smooth-function-of-2). To see this term by term, compare angular denominators if the central denominator exceeds $20|K_0|$, otherwise integrate the inverse square root of angular distance over the arc. Integrate $d^{-1/2}$ in depth. Each selected rectangle costs at least $c u |K|$ in this integral, including the top rectangle of the disk by using its outer half. Their interiors are disjoint. Sum over the maximal arcs. The same estimate holds for fixed constant enlargements of the range in $H_0$. For each individual product the selection is finite since $H_0\to0$ uniformly at the circle.

Call a nonnegative density $\sigma(z)$ admissible with constant $K_0$ if $d\sigma\le K_0$ and its integral over every Carleson box based on $J$ of depth $|J|$ is at most $K_0 |J|$, including the whole disk. We use the bounded solution operator of [§33.1(ii)](size-and-rank-in-finite-tests.md#subsection-the-dimension-of-nearly-singular-tests-the-bounded-correction-used-on-each-layer), applied to compactly supported smooth data with values in the $w$-disk algebra dominated by such a density. It gives a continuous solution to $\bar\partial_z v=f$ of norm $O(K_0)$, holomorphic in $w$, smooth in the open $z$-disk. For clarity, its exponential kernel estimate splits at $|z-b|=d/2$, using the pointwise bound near $z$ and integrating the exponential of the radial tail elsewhere. For individual compactly supported bounded densities continuity up to the boundary follows by local integrability of the Cauchy singularity and continuity away from it. Smoothness follows locally by subtracting a smooth Cauchy solution. We also use the smooth inverse $a$ of **$F$** alone from [Proposition 36.2.5(i)](normal-actions-at-the-slice-threshold.md#part-exact-division-from-a-carleson-integral-a-sufficient-condition-for-an-exact-identity), holomorphic and continuous in the other variable, with $|a|+d|\bar\partial_z a|\le C$. It is obtained by patching normalized disk inverses on disks of radius comparable to $d$.

Fix a small auxiliary $\alpha>0$, to be chosen in terms of the final slack and exponent. Let $\eta=c_{\alpha,B}(1+N)^{-10}<1/100$, decreasing the positive coefficient as needed. Write $u_j=2^{j-1}u_*$, where $u_*$ is an absolute small constant. Stop at $j=l-1$ with $n/4\le u_{l-1}<n/2$. For a smooth nonincreasing $\psi$ equal to one on $[0,1]$ and zero on $[2,\infty)$, put

<a id="equation-sharp-residuals-for-moving-blaschke-products-geometric-layers-4"></a>

$$
\chi_j=\psi(H_0(d/\eta,\theta)/u_j),\qquad
   \chi_l=1,\qquad \chi^0=\psi(H_0(d,\theta)/u_*).
\tag{8.7.6}
$$

 The nonfinal shifted cutoffs vanish for $d\ge3\eta$, since $\tau_i\le3$. Choose $u_*$ so small that $\chi^0=0$ for $d\ge1/4$ and on a neighborhood of $|I|\le3/4$. All cutoffs are smooth inside the disk, including at the center, and one near the boundary. In polar coordinates $(r,\theta)$ each shifted cutoff satisfies

$$
\partial_r\chi_j\ge0,\qquad |\partial_\theta\chi_j|
             \le\eta\,\partial_r\chi_j,\qquad
    d|\nabla\chi_j|\le C .
$$

 Consequently its gradient is admissible with a uniform constant by integrating radially. The analogous statement holds for $\chi^0$ with $\eta$ replaced by one. In particular the bound on a gradient is stronger than simply counting the region where the level lies in a given range.

<a id="part-sharp-residuals-for-moving-blaschke-products-local-analytic-inverses-on-strips"></a>

#### (iii) Local analytic inverses on strips

For each of the scalar cutoffs

<a id="equation-sharp-residuals-for-moving-blaschke-products-local-analytic-inverses-on-strips"></a>

$$
g=\chi_{j+1}-\chi_j,\qquad
      g=\chi_j(1-\chi_j),\qquad
      g=\chi_1-\chi^0
\tag{8.7.7}
$$

 there is a smooth compactly supported column $A_g$ in $z$, with $w$-disk algebra values, such that $F A_g=1$ on the support of $g$, and

<a id="equation-sharp-residuals-for-moving-blaschke-products-local-analytic-inverses-on-strips-2"></a>

$$
\|A_g\|_\infty\le C L_N^\kappa,\qquad
 |\bar\partial_z A_g|\ \text{admissible with constant } C L_N^\kappa .
\tag{8.7.8}
$$

 Use $\kappa\in(0,1)$ from [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) unconditionally, or any $\kappa>0$ by [Proposition 11.1.6](semigroup-curves-and-concentrated-measures.md#proposition-every-positive-logarithmic-exponent) if $s\le1$. Constants may depend on $\alpha,B,\kappa,m,\delta$.

**Cover.** For a consecutive difference other than the last, and for a nonzero self-product, use [(8.7.5)](#equation-sharp-residuals-for-moving-blaschke-products-geometric-layers-3) with $u=u_j$. At a point of the support, $u\le H_0(d/\eta,\theta)\le4u$. For the last difference only the lower bound is needed since $4u_{l-1}\ge n$. For $\chi_1-\chi^0$ we have $H_0(d,\theta)\le 2u_*$ and $H_0(d/\eta,\theta)\ge u_*$, so there exists $x\in[d,d/\eta]$ with $u_*\le H_0(x,\theta)\le 2u_*$. In all cases take $x=d/\eta$ when no intermediate choice is needed. For $x\le1$ these points are covered by strips

$$
\theta\in K,\qquad \eta |K|/2\le d\le |K|
$$

 over the selected intervals of [(8.7.5)](#equation-sharp-residuals-for-moving-blaschke-products-geometric-layers-3). Add the whole circle to cover $x\ge1$, since then $d\ge\eta$. This preserves [(8.7.5)](#equation-sharp-residuals-for-moving-blaschke-products-geometric-layers-3).

**Analytic pieces.** For each interval of length $l'$ in this cover take a smooth bump $0\le p_K\le1$ equal to one on its strip, with support in its doubled angular interval and $\eta l'/4\le d\le 2l'$. Use a product of an angular cutoff $\lambda_K$ and two radial cutoffs. The outer radial cutoff is nondecreasing in $d$, going from zero to one within $[\eta l'/4,\eta l'/2]$. The inner one is nonincreasing, dropping from one to zero within $[l',3l'/2]$. Omit the inner cutoff for the full circle. Use derivatives bounded by a constant divided by the transition length, $O(1/l')$ for the angular cutoff, and use $\lambda_K=1$ on the full circle when $l'=1$. These choices keep angular derivatives away from the center.

Let $c_K$ be the central point at depth $l'$ and $\phi_K$ the automorphism carrying it to zero. On the enlarged strip $1-|\phi_K|^2\ge c d/l'\ge c'\eta$ by the automorphism formula. With $D=\lceil C_0/\eta\rceil$ large enough, [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) or [Proposition 11.1.6](semigroup-curves-and-concentrated-measures.md#proposition-every-positive-logarithmic-exponent) at initial power zero after this coordinate change gives

$$
1=F X_K+\phi_K^D Y_K,\qquad
       \|Y_K\|_\infty\le s+1,\qquad
       \|X_K\|_\infty\le C(1+\log(1+D))^\kappa\le C' L_N^\kappa .
$$

 Here $s<\infty$ by the one-slice disk inverse. Thus on a neighborhood of the support, $|F X_K|\ge1/2$ and $a_K=X_K/(F X_K)$ is an analytic inverse bounded by $C L_N^\kappa$.

**Partition and its derivative.** Order the intervals by *increasing* length, breaking ties arbitrarily, and use weights

$$
w_K=p_K\prod_{H<K}(1-p_H),\qquad A_g=\sum_K w_K a_K .
$$

 Extend each term by zero away from its support. The sum of the weights is at most one, and equals one on the covered set. Differentiating shows

$$
\sum_K |\nabla w_K|
      \le 2\sum_K |\nabla p_K|\prod_{H<K}(1-p_H).
$$

 Indeed the terms where a given earlier factor is differentiated sum with the subsequent telescoping weights. The right side times $d$ is bounded since at each length only boundedly many enlarged arcs meet a given angle, the angular and inner derivatives give a geometric sum of $d/l'$ over $l'\gtrsim d$, and outer derivatives occur only at $l'\asymp d/\eta$.

On a test box of width and depth $b$, the intervals of length $\le b$ meeting the box cost $O(b)$ by [(8.7.5)](#equation-sharp-residuals-for-moving-blaschke-products-geometric-layers-3) on a fixed enlargement of its base, since each entire bump has gradient integral $O(l')$. For $l'>b$ angular derivatives cost $O(b)$ by the same geometric sum and inner derivatives vanish. Outer derivatives without the product could cost $O(b\log(1/\eta))$. At a fixed angle, during an outer transition of length $l'>b$ inside the box, every strictly smaller length $l''>b$ has completed its outer transition and has not begun its inner transition. Its bump therefore equals $\lambda_H$ there. The radial integral of the current outer derivative is at most $\lambda_K$. Thus the sum of the radial integrals with preceding factors is bounded by

$$
\sum_{l'>b}\left(\sum_{|K|=l'}\lambda_K\right)
                       \prod_{b<|H|<l'}(1-\lambda_H)\le C .
$$

 At each length the sum is at most a fixed multiple of $1-\prod_{|K|=l'}(1-\lambda_K)$ by bounded overlap, giving the last inequality by telescoping. Integrating in angle proves admissibility. Since the $a_K$ are analytic on the supports, this proves [(8.7.8)](#equation-sharp-residuals-for-moving-blaschke-products-local-analytic-inverses-on-strips-2). The priority in this partition avoids paying separately for all the outer endpoints in one box.

<a id="part-sharp-residuals-for-moving-blaschke-products-a-complex-measure-and-the-analytic-cutoffs"></a>

#### (iv) A complex measure and the analytic cutoffs

Use the definition of $s$ and automorphisms to choose columns $H_b$ for each interior point $b$ with

$$
Q_b=F H_b,\quad Q_b(b,w)=1,\quad
       \|1-Q_b\|_\infty\le s+\alpha,\quad \|H_b\|_\infty\le C_\alpha .
$$

 For each individual compact subset needed below choose them smoothly in $b$ with a little prior slack. A fixed nearby column works after division by its pairing on the new slice, which stays uniformly close to one in the $w$-disk algebra. Use a smooth partition of unity on a finite cover. We never charge derivatives in $b$ of these columns.

For $\chi=\chi_j,\ j<l$, set

$$
d\beta(b)=\frac{\bar\partial_b\chi(b)}{b}\,dA_0(b),\qquad
 P_b(z)=\frac{(1-|b|^2)z}{(z-b)(1-\bar b z)}
       =\frac{b}{z-b}+\frac{1}{1-\bar b z}.
$$

 The measure is supported away from zero and the unit circle. Its real part is positive with angular marginal Haar, since in $b=r e^{i\theta}$ the density against $dr\,dm(\theta)$ is $\partial_r\chi+i r^{-1}\partial_\theta\chi$. Further, $|\Im\beta|\le 2\eta\Re\beta$. Cauchy–Pompeiu for $\chi-1$ yields

$$
\int\frac{\bar\partial_b\chi(b)}{z-b}\,dA_0(b)=\chi(z)-1,
   \qquad \int b^k\,d\beta(b)=\mathbf1_{k=0}\quad(k\ge0).
$$

 For the constant use $z=0$ in the first formula, and for positive powers expand outside the disk. Hence

<a id="equation-sharp-residuals-for-moving-blaschke-products-a-complex-measure-and-the-analytic"></a>

$$
\int P_b(z)d\beta(b)=\chi(z)+E(z),\qquad
        E(z)=\int\frac{2i\,d\Im\beta(b)}{1-\bar b z}.
\tag{8.7.9}
$$

 Indeed the moments of the conjugate measure give $\int(1-\bar b z)^{-1}d\bar\beta=1$.

On the support $1-|b|\ge c\eta\min s_i/N^2$, since $H_0((1-|b|)/\eta,\arg b)\ge u_*$. The angular integral of the reciprocal denominator, using this lower bound, is $O(1+\log(N^2/(\eta\min s_i)))$, by comparison with the reciprocal of the lower bound plus angular distance. Thus

$$
\|E\|_\infty\le C\eta(1+\log(N^2/\eta)+BN^7)\le\alpha
$$

 after choosing $c_{\alpha,B}$ small. On the circle $P_b$ is the positive Poisson kernel, so [(8.7.9)](#equation-sharp-residuals-for-moving-blaschke-products-a-complex-measure-and-the-analytic) and the sector bound give $\int P_b(z)d|\beta|(b)\le (1+2\eta)(1+\alpha)$.

Now define

<a id="equation-sharp-residuals-for-moving-blaschke-products-a-complex-measure-and-the-analytic-2"></a>

$$
v_j(z,w)=\int P_b(z) H_b(z,w)d\beta(b),\qquad
    b_j=\chi_j-Fv_j
       =\int P_b(z)(1-Q_b(z,w))\,d\beta(b)-E(z).
\tag{8.7.10}
$$

 Use $v_l=0,\ b_l=1$. The poles cancel in the formula for $b_j$, so $b_j\in A$. The integral for $v_j$ is continuous, by integrability of the Cauchy singularity for the individual bounded compactly supported density. In distributions $\bar\partial_z v_j=H_z(z,w)\bar\partial_z\chi_j$, where $H_z$ denotes the member indexed by $b=z$. This also gives interior smoothness. The boundary bound on $v_j$ is $C_\alpha$. Subtract a bounded solution of this last equation from [Proposition 8.7.1(ii)](#part-sharp-residuals-for-moving-blaschke-products-geometric-layers) and apply the maximum principle to the difference. Thus

<a id="equation-sharp-residuals-for-moving-blaschke-products-a-complex-measure-and-the-analytic-3"></a>

$$
\|v_j\|_\infty\le C_\alpha,\qquad
     \|b_j\|_\infty\le s+C\alpha\quad(j<l) .
\tag{8.7.11}
$$

 In the second estimate use [(8.7.10)](#equation-sharp-residuals-for-moving-blaschke-products-a-complex-measure-and-the-analytic-2) on the circle, with $\eta\le\alpha<1$.

We also need $b_1$ small where $H_0(d,\theta)\ge u_*$. For such a point $z$, and $b$ in the support of $\beta$ for $j=1$, let $\Delta$ be angular distance between their directions. Then

$$
1-|b|\le C\eta(d+\Delta).
$$

 In fact $\tau_i(\arg b)\le\tau_i(\theta)+\Delta$, so $(d+\Delta)/\tau_i(\arg b)\ge\min(1,d/\tau_i(\theta))$. For a sufficiently large absolute $C$, $h(C\min(1,x))\ge\min(1/2,4h(x))$ by the square root formula near zero. Summing would give $H_0((1-|b|)/\eta,\arg b)>2u_*$ if the bound failed. We may take any angle at the origin. By Schwarz's lemma applied after an automorphism, $|1-Q_b(z,w)|\le (s+\alpha)|(z-b)/(1-\bar b z)|$. It follows that

$$
|P_b(z)(1-Q_b(z,w))|\le C\frac{1-|b|}{|1-\bar b z|^2}
                              \le C\eta/(d+\Delta).
$$

 Here $d\ge c\min s_i/N^2$. The same angular integral and [(8.7.9)](#equation-sharp-residuals-for-moving-blaschke-products-a-complex-measure-and-the-analytic) show $|b_1|\le C\alpha$ throughout this set.

Consequently there exists $U\in A$ with $\|U\|_\infty\le C\alpha$ and $b_1-U\in IA$. Indeed solve $\bar\partial_z y=b_1\bar\partial_z\chi^0/I$ at cost $C\alpha$ by [Proposition 8.7.1(ii)](#part-sharp-residuals-for-moving-blaschke-products-geometric-layers). Division is harmless on this support since $|I|>3/4$. Take $U=(1-\chi^0)b_1+Iy$. This is analytic by the equation, and the quotient $\chi^0 b_1/I-y$ is analytic by the same equation and the vanishing of $\chi^0$ near the zeros. This step preserves all multiplicities.

<a id="part-sharp-residuals-for-moving-blaschke-products-lifting-the-chain"></a>

#### (v) Lifting the chain

Say that a scalar has cost $M$ if it has an analytic lift through $F$ of supremum norm at most $M$. Write $D_F=\iota_F$ for contraction on exterior powers. For each consecutive difference take the smooth lift

$$
W=(\chi_{j+1}-\chi_j)A_g-v_{j+1}+v_j .
$$

 For $i\le j$ a lift of $b_i(1-b_j)$ is given by

$$
W=\chi_i(1-\chi_j)A_g-(1-\chi_j)v_i
                         +\chi_i v_j-(Fv_i)v_j .
$$

 The first term in this second formula is omitted if $i<j$, since then $\chi_i(1-\chi_j)=0$. Otherwise use [(8.7.7)](#equation-sharp-residuals-for-moving-blaschke-products-local-analytic-inverses-on-strips) for the indicated coefficient. The pairings follow by expansion. By [(8.7.8)](#equation-sharp-residuals-for-moving-blaschke-products-local-analytic-inverses-on-strips-2), [(8.7.11)](#equation-sharp-residuals-for-moving-blaschke-products-a-complex-measure-and-the-analytic-3) and the gradient bounds of [Proposition 8.7.1(ii)](#part-sharp-residuals-for-moving-blaschke-products-geometric-layers) each $W$ has norm at most $C L_N^\kappa$ and $|\bar\partial_z W|$ has an admissible majorant of the same order. Indeed differentiation of the $v_i$'s introduces only the corresponding cutoff derivatives times bounded slice columns. No holomorphic derivative of those columns is charged. Since $F\bar\partial_z W=0$, solve $\bar\partial_z V=a\wedge\bar\partial_z W$ by [Proposition 8.7.1(ii)](#part-sharp-residuals-for-moving-blaschke-products-geometric-layers). Then $W-D_F V\in A^m$ is a lift at cost $C L_N^\kappa$. The data needing correction have compact support in $z$ for each individual product.

If $s\le1$, fix $0<\kappa<\gamma$ and $\nu>0$ with $\log_2(1+\nu)<\gamma-\kappa$. Choose $\alpha$ small enough to apply [(11.1.16)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-every-positive-logarithmic-exponent) on the disk of radius $1+C\alpha$ with tolerance $\nu$. Thus a fixed polynomial $h_1$ has $h_1(0)=0,\ h_1(1)=1$ and $|h_1|+|1-h_1|\le1+\nu$ on that disk. This follows by polynomial approximation to $1-(1-t)^\theta$ for small positive $\theta$ on the unit disk, correcting the endpoint values and then enlarging the disk by continuity. Blend lifts of $b_j-b_i,b_k-b_j$ for $i<j<k$ by coefficients $h_1(b_j),1-h_1(b_j)$ respectively. The difference still to lift is

$$
(1-h_1(b_j))(b_j-b_i)+h_1(b_j)(b_k-b_j).
$$

 Factor the polynomials $1-h_1(t)$ by $1-t$ and $h_1(t)$ by $t$. The remaining products are differences of ordered products already lifted. Hence the cost is at most $1+\nu$ times the maximum input cost plus $C L_N^\kappa$. Balancing by number of intervals gives a lift of $1-b_1$ at cost $C L_N^\kappa l^{\log_2(1+\nu)}\le C' L_N^\gamma$, since the depth is at most $\lceil\log_2 l\rceil$.

For the unconditional exponent it is enough to use **only the first** shifted layer. Write $b^0=\chi^0-Fv^0$ with $\bar\partial_z v^0=a\bar\partial_z\chi^0$ and $\|v^0\|_\infty\le C$. The same argument with $g=\chi_1-\chi^0$ gives cost $C L_N^\kappa$ for $b_1-b^0$. On the unshifted chain from $b^0$ to one use the proof of [Proposition 24.5.5(iii)](ordered-paths-and-singular-tests.md#part-the-negative-powers-after-conditional-averaging-keeping-the-residual-bounded-in-the-layer-argument). For precision take $\psi(H_0(d,\theta)/u_j)$ on its layers with thresholds $2u_j$ sufficiently small that the cutoffs vanish for $d\ge1/4$. One can run them up to $u_j\le c n$ for a fixed small $c>0$, since $H_0(d,\theta)\ge c' n$ for $d\ge1/4$. Choose $u_*\le c$, take the last such $u_j> cn/2$, then use one as the final cutoff. Use $\bar\partial_z v=a\bar\partial_z\chi$ on these ordinary layers, with zero $v$ for the final constant. Consecutive differences and self-products are supported in $u_j\le H_0(d,\theta)\le C u_j$ also for the last jump, since $H_0\le n$. On these sets $d^{-1}$ is admissible with constant $O(1)$ by comparability to [(33.1.6)](size-and-rank-in-finite-tests.md#equation-the-dimension-of-nearly-singular-tests-one-common-bound-at-every-level), or [(8.7.5)](#equation-sharp-residuals-for-moving-blaschke-products-geometric-layers-3) and bounded overlap at each length. Use $a$ directly in the first term of $W$ wherever needed. Thus all elementary lifts on this ordinary chain cost $O(1)$. The analytic cutoffs $b$ are bounded by a fixed $C_0$. Blend at a middle cutoff $b$ by the coefficients

$$
\frac{1+\lambda(2b-1)}{1+\lambda},\qquad
     \frac{1-\lambda(2b-1)}{1+\lambda}.
$$

 The correction after multiplication by $1+\lambda$ is $2\lambda[(1-b)(b-b_i)+b(b_k-b)]$, with bounded lift. For a sufficiently small fixed $\lambda>0$ the absolute sum of the coefficients is at most $q=2\sqrt{1+\lambda^2(2C_0+1)^2}/(1+\lambda)\in(1,2)$. The balanced recursion costs $C L_N^{\log_2 q}$. Adding the single shifted correction therefore gives a lift of $1-b_1$ with exponent $\gamma=\max(\kappa,\log_2 q)<1$. Using the more expensive strips at every level with this crude blend would instead add the two exponents.

In either case, if $F G_0=1-b_1$, take $G=G_0/(1-U)$. Its residual $(b_1-U)/(1-U)$ belongs to $IA$ and has norm at most $s+C'\alpha$ for sufficiently small $\alpha$. Division by $I$ preserves this norm by the boundary modulus. This proves [(8.7.1)](#equation-sharp-residuals-for-moving-blaschke-products-statements) under [(8.7.3)](#equation-sharp-residuals-for-moving-blaschke-products-geometric-layers) with $L_N$, at any prescribed positive slack.

<a id="part-sharp-residuals-for-moving-blaschke-products-removing-the-depth-restriction"></a>

#### (vi) Removing the depth restriction

Take the total degree to be $N\ge1$. Fix $0<\sigma<1/10$, eventually small in terms of $\epsilon,s$. Use the hyperbolic distance $D(a,b)=\log((1+\rho(a,b))/(1-\rho(a,b)))$ with $\rho$ pseudohyperbolic distance. Connect zeros with $D\le B N^6$, using connected components as groups. The constant $B$ will be chosen sufficiently large in terms of $\sigma,s$. Each group after sending one member to zero has $D(0,a)\le B N^7$, hence [(8.7.3)](#equation-sharp-residuals-for-moving-blaschke-products-geometric-layers). Apply [Proposition 8.7.1(ii)](#part-sharp-residuals-for-moving-blaschke-products-geometric-layers)–[Proposition 8.7.1(v)](#part-sharp-residuals-for-moving-blaschke-products-lifting-the-chain) to each group and undo the coordinate change, preserving all algebra norms and the original gap. Denote the products, columns and residuals by $I_g,G_g,T_g=1-FG_g$, with $T_g\in I_g A$, $\|T_g\|_\infty\le s+\sigma$. A single group needs nothing more.

To glue the groups while retaining the coefficient, for every ordered pair $i,j$ from distinct groups use an automorphism $\phi$ taking $a_j$ to zero and $a_i$ to the positive real axis. Put

$$
Z=\log((1+\phi)/(1-\phi))-D(a_i,a_j)/2,\quad
  h_{ij}=\frac{1}{1+\exp(-\lambda Z)},\qquad
  \lambda=c_0\sigma N^{-3}
$$

 with small absolute $c_0>0$. The branch of the logarithm has imaginary part of absolute value below $\pi/2$. The functions extend continuously at the two boundary singularities by the limiting values zero and one. Each $h_{ij}$ is within $C\lambda$ of the real number $1/(1+\exp(-\lambda\Re Z))$ in $[0,1]$, by varying the argument of the exponential. On $\rho(z,a_i)\le1/4$ the difference from one is at most

$$
e_0=C\exp(-\lambda B N^6/2)
$$

 and on $\rho(z,a_j)\le1/4$ the modulus is at most $e_0$. Indeed $\Re Z$ changes by at most the hyperbolic distance, as follows from the logarithmic derivative in the right half-plane.

Define

$$
D_i=\prod_{j\notin g(i)}h_{ij},\qquad
 P_g=1-\prod_{i\in g}(1-D_i),\qquad
 w_g=P_g\prod_{h<g}(1-P_h),\qquad w_0=\prod_h(1-P_h).
$$

 Here the groups have any fixed ordering. These functions are analytic and $w_0+\sum w_g=1$. Replacing each input by its real comparison gives nonnegative weights summing to one. More explicitly the errors in $D_i$ are at most $C N\lambda$ by telescoping, since $(1+C\lambda)^N$ is bounded. The errors in $P_g$ are at most $C |g|N\lambda$ and their sum at most $C N^2\lambda$, using $(1+C N\lambda)^N=O(1)$. Each weight error is at most $C N^2\lambda$. Thus the sum of all absolute weights is at most $1+C N^3\lambda\le1+\sigma$. On the disk $\rho(z,a_i)\le1/4$ of group $g$, $|1-D_i|\le C N e_0$, and each $D_j$ from any other group has modulus at most $C e_0$. Hence $|1-P_g|+\sum_{h\ne g}|P_h|\le C N e_0$, and

$$
|1-w_g|+|w_0|+\sum_{h\ne g}|w_h|\le C N^2 e_0.
$$

 For $G_0=\sum w_gG_g$, $T=1-FG_0=w_0+\sum w_g T_g$, the column bound follows and the residual is at most $(1+\sigma)(s+\sigma)$ when $s\ge1$. Also $|T-T_g|\le C_s N^2 e_0$ on every indicated disk of group $g$. We already handled $s<1$.

To recover the exact ideal, choose smooth cutoffs $\theta_i$ equal to one for $\rho(z,a_i)\le1/8$, supported in $\rho(z,a_i)<1/4$, between zero and one. Their gradients are admissible with uniform constant. Indeed on this disk $d\asymp1-|a_i|$, the diameter is $O(1-|a_i|)$, and a fixed smooth radial cutoff in the automorphism has derivative $O(1/(1-|a_i|))$. Put $\theta_g=1-\prod_{i\in g}(1-\theta_i)$. Different groups have disjoint supports for large $B$. The function $R=\sum\theta_g(T-T_g)$ has norm at most $C_s N^2 e_0$, and $\bar\partial_z R$ is supported where every $\rho(z,a_i)\ge1/8$. There $|I|\ge8^{-N}$. Solve

$$
\bar\partial_z y=(\bar\partial_z R)/I,\qquad
        \|y\|_\infty\le C_s N^3 8^N e_0
$$

 by [Proposition 8.7.1(ii)](#part-sharp-residuals-for-moving-blaschke-products-geometric-layers). Thus $U=R-Iy\in A$ satisfies $\|U\|_\infty\le\sigma$ by choosing $B$ sufficiently large once and for all, as $e_0\le C\exp(-c\sigma B N^3)$. Near the zeros of each group, $T-U=T_g+Iy$, giving $T-U\in IA$ with full multiplicities. Divide $G_0$ by $1-U$ as before. Choosing $\sigma$ first small enough for the final slack, then $B$, then the constants of the single-group argument, proves [(8.7.1)](#equation-sharp-residuals-for-moving-blaschke-products-statements) without [(8.7.3)](#equation-sharp-residuals-for-moving-blaschke-products-geometric-layers).

<a id="part-sharp-residuals-for-moving-blaschke-products-a-polynomial-degree-bound-for-the-rational-packets"></a>

#### (vii) A polynomial degree bound for the rational packets

We give the details needed to pass from [(8.7.1)](#equation-sharp-residuals-for-moving-blaschke-products-statements) to [(8.7.2)](#equation-sharp-residuals-for-moving-blaschke-products-statements-2) when $s>1$. In $\mathcal H=\overline A^{L^2(\sigma)}$ for an arbitrary torus probability $\sigma$, write $M_f$ for multiplication by $f$. For a finite Blaschke product $p(z)$ of degree $n\ge1$ use $Q_p=1-M_p M_p^*$. Use the pure $z$-shift model $H^2(W)$, $W=\ker M_z^*$. The unitary part contributes nothing to $Q_p$, and its range in the pure part is $K_p\otimes W$, with $K_p=H^2\ominus pH^2$. All norms in [Proposition 8.7.1(vii)](#part-sharp-residuals-for-moving-blaschke-products-a-polynomial-degree-bound-for-the-rational-packets)–[Proposition 8.7.1(viii)](#part-sharp-residuals-for-moving-blaschke-products-strict-gain-at-a-moving-degree-under) are Hilbert norms unless marked otherwise. Write

$$
\phi_i(z)=\frac{z-a_i}{1-\bar a_i z},\quad
      k_i(z)=\frac{\sqrt{1-|a_i|^2}}{1-\bar a_i z},\quad
      h_j=k_j\prod_{i<j}\phi_i .
$$

 The $h_j$'s are the orthonormal basis used in [Proposition 24.5.5(ii)](ordered-paths-and-singular-tests.md#part-the-negative-powers-after-conditional-averaging-a-direct-interpolation-consequence) by the one-zero kernel and the orthogonal splitting for a product. Let $a$ now denote the rational outer factor with $|a|^2=\sum_i |k_i|^2$, and put $c_i=k_i/a$. Indeed after clearing the squared denominator $|\prod_i(1-\bar a_i z)|^2$ the remaining positive trigonometric polynomial of degree at most $n-1$ factors as $|B|^2$ with $B$ a polynomial of degree at most $n-1$ zero-free on the closed disk, by pairing reflected roots. Then $a=B/\prod_i(1-\bar a_i z)$, and $c_i=C_i/B$ with $\deg C_i\le n-1$. These analytic weights satisfy $\sum|c_i|^2=1$ on the circle.

For $e=\sum_j h_j E_j\in Q_p\mathcal H$, express $c_i e$ in the recentered pure shift model as

$$
c_i e=k_i(z)E^{(i)}(\phi_i(z)),\quad
   E^{(i)}(t)=\sum_j g_{ij}(t)E_j,\quad
   g_{ij}=(c_i h_j/k_i)\circ\phi_i^{-1}.
$$

 The symbol on the left denotes its Wold function. The transformation $E\mapsto k_i E\circ\phi_i$ is unitary by Poisson change of variables and the inverse transformation. In particular multiplication by $\phi_i$ acts as the ordinary shift in this model. Every $g_{ij}$ is a rational Schur function of degree $O(n)$ since $|c_i h_j/k_i|=|k_j|/|a|\le1$ on the circle. For any such rational map $g$ the normalized integral of $|g'|^2$ is at most its degree, by change of variables with multiplicity into the disk, and it equals $\sum_{\ell\ge1}\ell |\widehat g(\ell)|^2$. Thus Cauchy–Schwarz gives

<a id="equation-sharp-residuals-for-moving-blaschke-products-a-polynomial-degree-bound-for-the"></a>

$$
\sum_i\sum_{\ell\ge1}\ell\|\widehat E^{(i)}(\ell)\|^2
                                    \le C n^3\|e\|^2.
\tag{8.7.12}
$$

 This estimate uses no lower bound on the mutual distances or on the distances to the boundary.

For $(i,\xi)\in\{1,\ldots,n\}\times\mathbb T$ with counting measure times normalized Haar use the continuous packets

$$
\chi_{i,\xi}=c_i D_{\xi,L}(\phi_i),\qquad
  D_{\xi,L}(t)=L^{-1/2}\sum_{\ell=0}^{L-1}(\bar\xi t)^\ell .
$$

 Their squared moduli sum and integrate to one identically on the circle. A common inner factor $p'$ making $p'\overline{\chi_{i,\xi}}$ analytic is

$$
p'=(B^\#/B)p^{L-1},\qquad
             B^\#(z)=z^{n-1}\overline{B(1/\bar z)} .
$$

 This follows by reflecting the polynomials $C_i$ at the same degree. In particular $\deg p'\le nL$. The prime denotes another product. In array norms, summing and integrating squares, put $f_{i,\xi}=k_i D_{\xi,L}(\phi_i)E^{(i)}(\xi)$ in the shift model. Each belongs to $H^2$ with at most one coefficient direction in $W$. By the Fejér identity,

<a id="equation-sharp-residuals-for-moving-blaschke-products-a-polynomial-degree-bound-for-the-2"></a>

$$
\|(\chi_{i,\xi} e-f_{i,\xi})_{i,\xi}\|_{\rm arr}^2
     = 2\sum_{i,\ell}\min(1,\ell/L)\|\widehat E^{(i)}(\ell)\|^2
                         \le C n^3 L^{-1}\|e\|^2 .
\tag{8.7.13}
$$

 Indeed integrate $|D_{\xi,L}(t)|^2\|E^{(i)}(t)-E^{(i)}(\xi)\|^2$ over both circles. This is the rational version of [(8.8.50)](#equation-strict-gain-for-two-moving-delays-continuous-disk-packets-with-proportional-degrees-2).

There is also a version of [(8.8.49)](#equation-strict-gain-for-two-moving-delays-continuous-disk-packets-with-proportional-degrees) for $q(w)$ of degree $b\ge1$. Use the corresponding weights $c_i(w)$, automorphisms $\phi_i(w)$, packets $\psi_{i,\eta}=c_i D_{\eta,M}(\phi_i)$ and completing factor $q'$ of degree $\le bM$. For $u,v\in Q_q\mathcal H$ and a Schur $A_1\in A$, set $b_{i,\eta}(z)=A_1(z,\phi_i^{-1}(\eta))$. For $1\le R\le M$,

<a id="equation-sharp-residuals-for-moving-blaschke-products-a-polynomial-degree-bound-for-the-3"></a>

$$
\left|\langle A_1 u,v\rangle
      -\sum_i\int\langle b_{i,\eta}\psi_{i,\eta}u,
                            \psi_{i,\eta}v\rangle\,dm(\eta)\right|
        \le \left(R/M+C\sqrt{b^3/R}\right)\|u\|\|v\| .
\tag{8.7.14}
$$

 To prove this write $u_i=c_i u,v_i=c_i v$ and truncate $v_i$ to degrees below $R$ in the recentered shift, calling the result $v_{i,R}$. By [(8.7.12)](#equation-sharp-residuals-for-moving-blaschke-products-a-polynomial-degree-bound-for-the) the array error is at most $C\sqrt{b^3/R}\|v\|$. The scalar function

$$
t\longmapsto
    \langle A_1(z,\phi_i^{-1}(t\phi_i(w)))u_i,v_{i,R}\rangle
$$

 is a polynomial of degree below $R$, with norm at most $\|u_i\|\|v_{i,R}\|$. Indeed each coefficient of order at least $R$ carries a factor $\phi_i(w)^R$, and $v_{i,R}\perp\phi_i(w)^R\mathcal H$. One may first approximate the symbol $A_1(z,\phi_i^{-1}(t))$ uniformly by polynomials. At one the error from its Fejér mean of length $M$ is the derivative there divided by $M$, bounded by Bernstein's inequality. Before truncation the sum of these Fejér means is exactly the integral in [(8.7.14)](#equation-sharp-residuals-for-moving-blaschke-products-a-polynomial-degree-bound-for-the-3) by changing $\eta=t\phi_i(w)$ pointwise in the physical integral. The truncation errors in both expressions are bounded by Cauchy–Schwarz on the arrays since all the physical multipliers and their positive averages are contractions. This proves [(8.7.14)](#equation-sharp-residuals-for-moving-blaschke-products-a-polynomial-degree-bound-for-the-3), without assuming that a multiplier in $z$ acts as a constant in the $w$-shift model.

For any fixed tolerance $\tau>0$ we can therefore achieve squared error factor $\tau$ in [(8.7.13)](#equation-sharp-residuals-for-moving-blaschke-products-a-polynomial-degree-bound-for-the-2) and error factor $\tau$ in [(8.7.14)](#equation-sharp-residuals-for-moving-blaschke-products-a-polynomial-degree-bound-for-the-3) with completing degrees at most $C_\tau n^4,C_\tau b^4$, by choosing $L$ of order $n^3/\tau$, $R$ of order $b^3/\tau^2$, and $M$ of order $R/\tau$ for $0<\tau<1$. The packets of [(8.7.13)](#equation-sharp-residuals-for-moving-blaschke-products-a-polynomial-degree-bound-for-the-2) do not depend on the vector approximated.

<a id="part-sharp-residuals-for-moving-blaschke-products-strict-gain-at-a-moving-degree-under"></a>

#### (viii) Strict gain at a moving degree under $s>1$

Here are the limit and separation details to specify the growth rate in [(8.7.2)](#equation-sharp-residuals-for-moving-blaschke-products-statements-2). With $p,q$ of positive degrees and $N=\deg p+\deg q$, consider arbitrary sequences of parents, products, probabilities and unit vectors $x\in\mathcal H$ with

$$
L_N^\gamma\|M_F^*x\|\longrightarrow0 .
$$

 Use $\gamma<1$ from unconditional [(8.7.1)](#equation-sharp-residuals-for-moving-blaschke-products-statements). For every sequence of products $P$ in a **single** variable of degree at most $C_\tau (1+N)^4$, [(8.7.1)](#equation-sharp-residuals-for-moving-blaschke-products-statements) supplies Schur multipliers $H\in P A$ satisfying

<a id="equation-sharp-residuals-for-moving-blaschke-products-strict-gain-at-a-moving-degree"></a>

$$
M_H^*x=r x+o(1),\qquad r=1/s.
\tag{8.7.15}
$$

 Indeed divide the residual in [(8.7.1)](#equation-sharp-residuals-for-moving-blaschke-products-statements) by $s+\epsilon$, first with fixed $\epsilon$, then decrease it sufficiently slowly. The logarithm of the enlarged degree is $O_\tau(L_N)$. Adjoint translates of $x$ by any contraction multiplier have the same comparison with the same error by commutation. This use of a fixed $\tau$ before the sequence limit is important.

We repeat the array argument from [Proposition 8.8.3(ii)](#part-a-degree-independent-gap-after-the-summing-the-errors-without-a-degree-factor)–[Proposition 8.8.3(iii)](#part-a-degree-independent-gap-after-the-rank-one-at-the-last-step) to make explicit why no packet count is charged. Let $T=M_p^*, S=M_q^*$. Pass to limits $\|Tx\|\to a_0,\ \|Sx\|\to b_0,\ \|TSx\|\to c_0$. By [(8.7.15)](#equation-sharp-residuals-for-moving-blaschke-products-strict-gain-at-a-moving-degree), $a_0,b_0\ge r$ and $c_0\ge r\max(a_0,b_0)$, applying the estimate also to the opposing adjoint translate. Write

$$
t=(c_0^2/r^4-1)^{1/2},\qquad d_0=\sqrt{1-r^2},\qquad
  \Delta=r^2 t^2+2d_0t .
$$

 Choose $H=p A_1,\ K=q B_1$ by [(8.7.15)](#equation-sharp-residuals-for-moving-blaschke-products-strict-gain-at-a-moving-degree), with $A_1,B_1$ Schur. Put $e=Q_p x,\ u=Q_q x,\ v=Q_q A_1x=Q_q A_1u$. Taking the limsup of each left side gives

$$
\|A_1x-Tx/r\|\le t,\quad
  \|e-(1-rH)x\|,\ \|u-(1-rK)x\|\le rt,\quad
  \|u\|^2-\|v\|^2\le\Delta .
$$

 The first squared bound is $a_0^2/r^2-1$ by expanding using [(8.7.15)](#equation-sharp-residuals-for-moving-blaschke-products-strict-gain-at-a-moving-degree). Multiplication by $p$ gives the next estimate, and similarly for $q$. For the last one use $\limsup\|u\|\le d_0$ and $\liminf\|v\|\ge (\sqrt{(d_0^2-r^2t^2)_+}-t)_+$ by comparison to $Q_q Tx/r$.

Use [(8.7.14)](#equation-sharp-residuals-for-moving-blaschke-products-a-polynomial-degree-bound-for-the-3) with error factor $\tau$, abbreviating its packet index to $j$, and that of [(8.7.13)](#equation-sharp-residuals-for-moving-blaschke-products-a-polynomial-degree-bound-for-the-2) to $i$. Since $\langle A_1 u,v\rangle=\|v\|^2$, expanding the squared norms gives

$$
\limsup\|(\psi_j(b_j u-v))_j\|_{\rm arr}^2\le\Delta+2\tau,
              \qquad \limsup\|A_1u-v\|^2\le\Delta .
$$

 Use the squared partition, replace $u$ by $(1-rK)x$, and use $|1-rK|\ge1-r$ to get

$$
\limsup\|(\psi_j(A_1-b_j)x)_j\|_{\rm arr}
            \le(\sqrt{\Delta+2\tau}+\sqrt\Delta+2rt)/(1-r).
$$

For the common completing factors $p',q'$, apply [(8.7.15)](#equation-sharp-residuals-for-moving-blaschke-products-strict-gain-at-a-moving-degree) to $qq'$, obtaining $K'\in qq'A$. Take $y=M_{K'/q'}^*x/r$. Then $M_{q'}^*y=x+o(1)$, $\|y\|\le\|Sx\|/r$ and $\|Ty\|\le\|TSx\|/r$. Expanding gives $\limsup\|y-q'x\|\le t,\ \limsup\|Ty-q'Tx\|\le rt$. The adjoints of $q'\bar\psi_j$ are a contraction into the array by physical multiplication followed by orthogonal projection, and commute with $T$. They send $q'x$ to $(\psi_j x)_j$, and likewise for $Tx$. Thus

$$
\limsup\|(Q_p\psi_j x-\psi_j e)_j\|_{\rm arr}\le(1+r)t.
$$

 Next multiply two choices of [(8.7.15)](#equation-sharp-residuals-for-moving-blaschke-products-strict-gain-at-a-moving-degree) for $pp'$ and $qq'$. The resulting Schur $C\in pp'qq'A$ satisfies $M_C^*x=r^2x+o(1)$. Put $y'=M_{C/(p'q')}^*x/r^2$. Then $M_{p'q'}^*y'=x+o(1)$, $\|M_F^*y'\|=o(1)$, and $\limsup\|y'-p'q'x\|\le t$ from $\|y'\|\le\|TSx\|/r^2$. Use the contraction of adjoints of $p'q'\overline{\chi_i\psi_j}$, commuting through $M_F^*$ componentwise. This proves

<a id="equation-sharp-residuals-for-moving-blaschke-products-strict-gain-at-a-moving-degree-2"></a>

$$
\limsup\|(M_F^*(\chi_i\psi_j x))_{i,j}\|_{\rm arr}
                               \le t .
\tag{8.7.16}
$$

Set $e_j=Q_p\psi_j x,\ a_j=(1-rp b_j)^{-1}$. Multiplying the difference by $1-rp b_j$ and applying the preceding estimates yields

$$
\begin{aligned}
 \limsup\|(\psi_j x-a_j e_j)_j\|_{\rm arr}
 &\le E_\tau(t),\\
 E_\tau(t)&=\frac{(1+2r)t}{1-r}
        +\frac{r(\sqrt{\Delta+2\tau}+\sqrt\Delta+2rt)}{(1-r)^2}.
 \end{aligned}
$$

 Apply [(8.7.13)](#equation-sharp-residuals-for-moving-blaschke-products-a-polynomial-degree-bound-for-the-2) to each $e_j$ with the same family $\chi_i$. Since $\|(e_j)_j\|_{\rm arr}\le1$, this gives an array of one-direction profiles $a_j f_{ij}$ at distance at most $E_\tau(t)+\sqrt\tau/(1-r)$ in limsup from $(\chi_i\psi_j x)_{i,j}$. All maps on each finite union of parameter circles are continuous for each test. The scalar $a_j(z)$ preserves each one-direction shift space. Apply [(8.8.2)](#equation-a-strict-loss-bound-for-crossing-a-a-finite-dimensional-estimate-in-a) with output dimension one to each profile. This is the disk corona estimate on the projection of the pure shift symbol onto a single coefficient direction, whose pointwise lower bound follows from the disk inverse for $F(z,\cdot)$. With constant $C_1=C(1,m,\delta)$ from that estimate and [(8.7.16)](#equation-sharp-residuals-for-moving-blaschke-products-strict-gain-at-a-moving-degree-2) we obtain

$$
1\le(1+C_1)(E_\tau(t)+\sqrt\tau/(1-r))+C_1 t .
$$

 Let $\tau\downarrow0$ after the limits. The right side at $\tau=0$ increases strictly from zero to infinity, so $t\ge t_0$ for exactly the number of [(8.8.31)](#equation-a-degree-independent-gap-after-the-budget-rank-one-at-the-last-step-2). Thus $\liminf\|M_{pq}^*x\|\ge1/R_*$.

Finally, for every $a>R_*$ there is a finite constant $K_a$ independent of degree with

$$
1_{\mathcal H}\le K_a^2 L_N^{2\gamma} M_F M_F^*
                                      +a^2 M_{pq} M_{pq}^* .
$$

 Otherwise take $K_a\to\infty$ and violating unit vectors, contradicting the liminf just proved. For each probability, the adjoint of the scaled row operator times the inverse of its product with that adjoint, applied to $1$, gives an integrated solution of cost $\int(|G|^2/(K_a L_N^\gamma)^2+|H|^2/a^2)\le1$. Approximate by algebra columns and correct the equation using a fixed individual algebra inverse of $F$, available by the maximal ideal theorem. Thus for each probability the infimum of this integral over exact algebra solutions is at most one. For fixed data the continuous real majorants of these costs form a convex upward closed set. Separation from the open set strictly below $1+\xi$ would produce a probability contradicting the infimum. This is the separation in [(9.6.14)](curves-graphs-and-singular-inner-functions.md#equation-a-graph-residual-in-terms-of-the-any-family-of-ideals-including-the) with the scale $L_N^\gamma$ included. Take $a$ and then $\xi>0$ with $a\sqrt{1+\xi}\le R_*+\epsilon$. This proves [(8.7.2)](#equation-sharp-residuals-for-moving-blaschke-products-statements-2).

<a id="part-sharp-residuals-for-moving-blaschke-products-consequences-for-the-distance-test"></a>

#### (ix) Consequences for the distance test

- Under $s\le1$, the factor-one conclusion of [(24.5.42)](ordered-paths-and-singular-tests.md#equation-the-negative-powers-after-conditional-averaging-a-distance-estimate-for-averaged-columns)–[(24.5.45)](ordered-paths-and-singular-tests.md#equation-the-negative-powers-after-conditional-averaging-the-star-and-the-pole-at-3) now holds for **arbitrary moving** finite Blaschke denominators of total degree $n$ satisfying $L_n\le \rho^{-A_0}$ for any fixed $A_0>0$, where $\rho$ is the error in the regular tests there. Indeed use $\gamma<1/A_0$ at fixed slack in [(8.7.2)](#equation-sharp-residuals-for-moving-blaschke-products-statements-2), then decrease the slack after the sequence limit. This removes the restriction to coordinate powers in the last bullet of [Proposition 24.5.5(iv)](ordered-paths-and-singular-tests.md#part-the-negative-powers-after-conditional-averaging-a-distance-estimate-for-averaged-columns). The distance estimate is against the entire shifted analytic space, with no bound on the coefficients of its elements.

- Multiplication of [(8.7.1)](#equation-sharp-residuals-for-moving-blaschke-products-statements) by $I^k$, applied with product $I^D$, yields $I^k=FG+I^{k+D}H$ with the same residual coefficient and column cost $C_\epsilon L_{D\deg I}^\gamma$, uniformly in $k\ge0$. Likewise arbitrary preceding inner factors in the algebra can be multiplied into [(8.7.2)](#equation-sharp-residuals-for-moving-blaschke-products-statements-2). It is **the total added degree** that is charged here. The relative bound of [(36.2.27)](normal-actions-at-the-slice-threshold.md#equation-exact-division-from-a-carleson-integral-power-transfer) for geometrically restricted products, or the ratio dependence of [Proposition 8.8.6](#proposition-strict-gain-for-two-moving-delays) for monomials, can be substantially better.

- With zero initial power no bounded budget independent of the added degree has been proved. Under failure one cannot have uniformly bounded $G,H$ for arbitrary finite Blaschke products in $1=FG+IH$, since the subfamily $I=z^D,\ D\to\infty$ gives a bounded inverse by normal limits for each parent. For the delayed test $I=FG+I^2H$, [(36.2.20)](normal-actions-at-the-slice-threshold.md#equation-recursive-inner-tests-and-an-exactness-obstruction-a-quantitative-separation-of-the-two)–[(36.2.21)](normal-actions-at-the-slice-threshold.md#equation-recursive-inner-tests-and-an-exactness-obstruction-a-quantitative-separation-of-the-two-2) gives the corresponding obstruction under failure via $I=\beta_c(z^N)$ tending locally to a small nonzero constant in modulus at fixed $c$. The estimates below address positive initial powers.

<a id="part-sharp-residuals-for-moving-blaschke-products-positive-initial-powers-with-arbitrary-multiplicity"></a>

#### (x) Positive initial powers with arbitrary multiplicity

Here is a complementary estimate. For $I$ of degree $n\ge1$, $k,D\ge1$, and $J=1+\log(1+D/k)$, one has

<a id="equation-sharp-residuals-for-moving-blaschke-products-positive-initial-powers-with-arbitrary-multiplicity"></a>

$$
I^k=FG+I^{k+D}H,\qquad
      \|G\|_\infty\le C(L_n+J)^\kappa,\qquad
      \|H\|_\infty\le C.
\tag{8.7.17}
$$

 Use some $\kappa<1$ unconditionally and any $\kappa>0$ at $s\le1$. The coefficient here is unspecified. [Proposition 8.7.1(xi)](#part-sharp-residuals-for-moving-blaschke-products-near-unit-coefficients-for-arbitrary-positive-powers-at-the-non) improves it to $1+\epsilon$ at $s\le1$ with every positive exponent. In addition, for **each** $a_0>0$ both costs in [(8.7.17)](#equation-sharp-residuals-for-moving-blaschke-products-positive-initial-powers-with-arbitrary-multiplicity) are bounded by $C_{a_0}$ in the range $k\ge D n^{a_0}$, independently of degree. The near-unit bound will also hold at bounded cost in this range under $s\le1$.

Use the smooth positive density function

$$
W(z)=\sum_i(1-|\phi_i(z)|^2)
        \asymp\sum_i\frac{d s_i}{(d+\tau_i(\theta))^2}.
$$

 Here $d=1-|z|$, as in [Proposition 8.7.1(ii)](#part-sharp-residuals-for-moving-blaschke-products-geometric-layers). We have $d|\nabla W|\le C W,\ |I|^2\le e^{-W},\ 1-|I|^2\le W$. No restriction [(8.7.3)](#equation-sharp-residuals-for-moving-blaschke-products-geometric-layers) is made. Two observations replace the monotone layers.

1. For $0<u\le v$, the density $d^{-1}\mathbf1_{\{u\le W\le v\}}$ is admissible with constant $C(L_n+\log(v/u))$. In a box of length $b$, at a fixed angle set $h=\min_i\tau_i(\theta)$. Below depth $h$, $W$ is comparable to $d\sum_i s_i/\tau_i^2$, so the integral in logarithmic depth there is $O(1+\log(v/u))$. The remaining integral is at most $\log_+(b/h)$. The angular length in the base where $h<b e^{-t}$ is at most $C b\min(1,n e^{-t})$, proving the estimate by integration. In particular on $W\ge v$ with $k v\ge1$, the density $d^{-1}|I|^k$ restricted there is admissible with constant at most $C L_n e^{-kv/2}$ by dyadic summation in $W$.

2. The set $u\le W\le v$ has a cover by strips of [Proposition 8.7.1(iii)](#part-sharp-residuals-for-moving-blaschke-products-local-analytic-inverses-on-strips) with uniform packing [(8.7.5)](#equation-sharp-residuals-for-moving-blaschke-products-geometric-layers-3) and parameter $\eta=c u/((1+n)v)$. To prove it, flag dyadic arcs $K$ of length $l$ whose rectangle at depths $[l/2,l]$ meets the set. Select in order of decreasing length, skipping a flag if it lies in an already selected interval $H$ and $l\ge\eta |H|$. Its rectangle is then already covered by the strip of $H$. The flags are finite for each individual instance. Call a flag far if every direction $\omega_i$ has angular distance at least $5l$ from $K$ in normalized circle length. On the whole box below a far flag $W$ is comparable to $d$ times a fixed positive number by the denominator formula. Thus a selected far flag has no selected descendants, since at depths below $\eta l$ the value is at most $C\eta v<u$ for small fixed $c$. Far selections are disjoint. At each length there are at most $C n$ other flags by counting root directions. Below any maximal selected interval of length $l$ in a test arc, those non-far strict descendants have total length at most $C n\eta l$ by summing all scales below $\eta l$. This proves [(8.7.5)](#equation-sharp-residuals-for-moving-blaschke-products-geometric-layers-3). The argument of [Proposition 8.7.1(iii)](#part-sharp-residuals-for-moving-blaschke-products-local-analytic-inverses-on-strips) therefore supplies a column $A_0$ with $F A_0=1$ on this set, with norm and derivative admissibility constant $C(L_n+\log(v/u))^\kappa$. Moreover the sum $P$ of its partition weights lies in $[0,1]$, has uniformly admissible gradient and satisfies $F A_0=P$ everywhere.

To apply these observations take $b_0>0$ fixed and

$$
U=1/(8D),\qquad u=U(e+n)^{-b_0},\qquad
       v=\max(u,4 L_n/k).
$$

 Choose a smooth cutoff $\theta$ equal to zero for $W\le u$, one for $W\ge U$, with gradient at most $C/(b_0 L_n d)$ in between, by rescaling $\log W$. Its gradient is uniformly admissible by observation 1, allowing constants depending on $b_0$. Use observation 2 on $[u,v]$, and take $A_*=A_0+(1-P)a$ with $a$ the smooth inverse of [Proposition 8.7.1(ii)](#part-sharp-residuals-for-moving-blaschke-products-geometric-layers). Then $FA_*=1$. Its norm is at most $C_{b_0}(L_n+J)^\kappa$, since $\log(v/u)\le C_{b_0}(L_n+J)$. On $W\ge u$ the density $|I|^k|\bar\partial_z A_*|$ has the same admissibility bound. Indeed the only uncontrolled derivative, $(1-P)\bar\partial_z a$, vanishes on $[u,v]$, and above $v$ use observation 1 and $kv\ge4L_n$.

For the augmented row $D_0=(F,I^{k+D})$ take

$$
Y=(\theta I^k A_*,(1-\theta)I^{-D})^{\mathsf T},\qquad
        V=(a,0)^{\mathsf T}.
$$

 The last entry is extended by zero near the zeros. We have $D_0Y=I^k,\ D_0V=1$. On $W\le U$, $|I|^{-D}\le (1-1/(8D))^{-D/2}\le C$. Thus the first block of $Y$ and its derivative cost $C_{b_0}(L_n+J)^\kappa$ in supremum and admissibility respectively, while its last component and derivative cost $C_{b_0}$ alone. Solve

$$
\bar\partial_z Z=V\wedge\bar\partial_z Y
$$

 entrywise by [Proposition 8.7.1(ii)](#part-sharp-residuals-for-moving-blaschke-products-geometric-layers). Since $V$ has zero last entry, every component involving the last index costs only $C_{b_0}$. Now $Y-\iota_{D_0}Z$ is an analytic lift with precisely the bounds [(8.7.17)](#equation-sharp-residuals-for-moving-blaschke-products-positive-initial-powers-with-arbitrary-multiplicity). All correction data are compactly supported in the open disk for each choice. The last entry near the boundary is already analytic there.

For $k\ge D n^{a_0}$ choose $b_0=a_0/2$. Then $ku\ge c_{a_0} n^{a_0/2}$ and one can use $A_*=a$ directly. The weighted derivative on $W\ge u$ is uniformly admissible by observation 1, since $L_n e^{-k u/2}$ is bounded. If $ku<1$ add the range $[u,1/k]$, where both $L_n$ and $\log(1/(ku))$ are bounded in terms of $a_0$. This proves the asserted degree-independent costs.

<a id="part-sharp-residuals-for-moving-blaschke-products-near-unit-coefficients-for-arbitrary-positive-powers-at-the-non"></a>

#### (xi) Near-unit coefficients for arbitrary positive powers at the non-strict endpoint

Assume $s\le1$. For every $\gamma,\epsilon>0$, every finite Blaschke product $I(z)$ of degree $n\ge1$, and all $k,D\ge1$, there are solutions

<a id="equation-sharp-residuals-for-moving-blaschke-products-near-unit-coefficients-for-arbitrary-positive"></a>

$$
\boxed{\quad I^k=FG+I^{k+D}H,\qquad
    \|G\|_\infty\le C_{\gamma,\epsilon}
         [L_n+1+\log(1+D/k)]^\gamma,\qquad
    \|H\|_\infty\le1+\epsilon .\quad}
\tag{8.7.18}
$$

 For each fixed $a_0>0$, $k\ge D n^{a_0}$ also permits $\|G\|_\infty\le C_{a_0,\epsilon}$. These assertions extend to either coordinate and to fixed products by multiplying identities, reducing slacks first. This extends the positive-power estimate for angularly restricted products in [Proposition 36.2.5](normal-actions-at-the-slice-threshold.md#proposition-exact-division-from-a-carleson-integral) in the direction of a degree-dependent rate. The dependence in [Proposition 36.2.5](normal-actions-at-the-slice-threshold.md#proposition-exact-division-from-a-carleson-integral) is better on its geometric class.

**Excluding intermediate moduli with a logarithmic budget.** Fix $\beta>0$. For $p=I^k$ and $\lambda$ in a fixed closed annulus $0<c\le|\lambda|\le C<1$ we first claim

<a id="equation-sharp-residuals-for-moving-blaschke-products-near-unit-coefficients-for-arbitrary-positive-2"></a>

$$
1=F G_\lambda+(p-\lambda)Y_\lambda,\qquad
  \|G_\lambda\|_\infty\le C' L_n^\beta,\qquad
                      \|Y_\lambda\|_\infty\le C'.
\tag{8.7.19}
$$

 Use [(9.5.4)](curves-graphs-and-singular-inner-functions.md#equation-uniform-division-on-moving-levels-the-interpolation-lemma) with different bounds on its two blocks. For each root $b^k=\lambda$ apply [(8.7.1)](#equation-sharp-residuals-for-moving-blaschke-products-statements) to the degree $n$ product $\beta_b(I)=(I-b)/(1-\bar b I)$, with fixed slack, obtaining $1-FG_b=\beta_b(I)Y_b$, $\|G_b\|_\infty\le C_\beta L_n^\beta,\ \|Y_b\|_\infty\le2$. Take

$$
l_b(t)=\left(\frac{t^k-\lambda}{k b^{k-1}(t-b)}\right)^2.
$$

 These interpolate the individual labels, and $\sum_b |l_b(t)|\le c^{-2}$ for $|t|\le1$ by expanding the quotient before squaring as $k^{-1}\sum_{j<k}(t/b)^j$ and using discrete Fourier orthogonality. Thus $G_\lambda=\sum_b l_b(I)G_b$ has the asserted norm, and

$$
1-FG_\lambda=(1-\sum_b l_b)(I)+\sum_b l_b(I)\beta_b(I)Y_b .
$$

 Every scalar coefficient vanishes at every root, hence divides by $t^k-\lambda$ in the disk algebra before substitution. On the circle the sum of the moduli of the quotients is bounded by $(1+2c^{-2})/(1-C)$. This proves [(8.7.19)](#equation-sharp-residuals-for-moving-blaschke-products-near-unit-coefficients-for-arbitrary-positive-2).

Use regular torus probabilities with densities bounded above and below by positive constants for each test, with no uniformity required. Work along any sequence of unit vectors $x\in\mathcal H$ satisfying $L_n^\beta\|M_F^* x\|\to0$, with the powers and degree free to vary. Denote the Wold function of a vector $v$ for the first shift by $X_v$, and put

$$
Jv=X_v',\qquad d\omega=\log(1/|z|^2)dA_0(z).
$$

 We use [(36.1.9)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all-3)–[(36.1.10)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all-4) in the following precise form. For bounded $v$ with $\|M_F^* v\|\to0$, and any uniformly bounded moving disk multiplier $h(z)$,

<a id="equation-sharp-residuals-for-moving-blaschke-products-near-unit-coefficients-for-arbitrary-positive-3"></a>

$$
\|Jv\|_{L^2(\omega)}^2=\|v\|^2+o(1),\qquad
   J M_h^*v=\bar h\,Jv+o_{L^2(\omega)}(1).
\tag{8.7.20}
$$

 The derivative map is contractive for every vector by Green. The first formula follows from the vanishing first coefficient in [(36.1.3)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-wider-class-of-tests-3), the second from [(36.1.9)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all-3) by scaling. In that proof [(36.1.7)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all) bounds the maximal Poisson discrepancy independently of the disk multiplier, [(36.1.8)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all-2) uses the uniform Carleson bound of $\log(1/|z|^2)|h'|^2dA_0$, and Green's formula on increasing radii gives [(36.1.9)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all-3). The regularity assumption here ensures purity. This step only uses first-coordinate symbols $h$, not a representation of arbitrary bidisk actions as normal.

For each fixed $\lambda$ in the annulus, $v_\lambda=M_{Y_\lambda}^* x$ is uniformly bounded and singular by adjoint commutation. Applying [(8.7.19)](#equation-sharp-residuals-for-moving-blaschke-products-near-unit-coefficients-for-arbitrary-positive-2) to $x$ by adjoints, then [(8.7.20)](#equation-sharp-residuals-for-moving-blaschke-products-near-unit-coefficients-for-arbitrary-positive-3), gives

$$
Jx=\overline{(p-\lambda)}Jv_\lambda+o_{L^2(\omega)}(1).
$$

 In particular for each fixed $h_0>0$,

<a id="equation-sharp-residuals-for-moving-blaschke-products-near-unit-coefficients-for-arbitrary-positive-4"></a>

$$
\limsup \int\frac{\|Jx(z)\|^2}{|p(z)-\lambda|^2+h_0^2}
                     \,d\omega(z)\le (C')^2 .
\tag{8.7.21}
$$

 No measurable selection of $v_\lambda$ is needed. The left integrals before the limsup are continuous in $\lambda$ and bounded by $h_0^{-2}$. Integrate in $\lambda$ over the annulus and use reverse Fatou at this fixed $h_0$. If $|p|$ lies in a compact subannulus of its interior, the inner area integral of the kernel is at least $c'\log(1/h_0)$ for small $h_0$, by integration on a disk centered at $p$ of fixed positive radius. Thus the limsup of the $\|Jx\|^2 d\omega$ mass on that subannulus is zero by taking $h_0\downarrow0$ last. Exhausting the open punctured disk by such annuli and using [(8.7.20)](#equation-sharp-residuals-for-moving-blaschke-products-near-unit-coefficients-for-arbitrary-positive-3) for $p,p^2$ proves

<a id="equation-sharp-residuals-for-moving-blaschke-products-near-unit-coefficients-for-arbitrary-positive-5"></a>

$$
\|M_p^*x\|^2-\|M_{p^2}^*x\|^2=o(1).
\tag{8.7.22}
$$

 Indeed the scalar integrand $|p|^2(1-|p|^2)$ is uniformly small off a sufficiently large compact annulus. The logarithmic budget controls the error in [(8.7.19)](#equation-sharp-residuals-for-moving-blaschke-products-near-unit-coefficients-for-arbitrary-positive-2), while the uniform bound on its second block is needed in [(8.7.21)](#equation-sharp-residuals-for-moving-blaschke-products-near-unit-coefficients-for-arbitrary-positive-4).

**From [(8.7.22)](#equation-sharp-residuals-for-moving-blaschke-products-near-unit-coefficients-for-arbitrary-positive-5) to exact division.** For each $\zeta>0$ there is $K_\zeta$ such that, on all regular laws,

$$
M_p M_p^*\le (K_\zeta L_n^\beta)^2 M_F M_F^*
                       + M_{p^2}M_{p^2}^*+\zeta^2 1_{\mathcal H}.
$$

 Otherwise violating unit vectors with $K_\zeta\to\infty$ contradict [(8.7.22)](#equation-sharp-residuals-for-moving-blaschke-products-near-unit-coefficients-for-arbitrary-positive-5). It follows as in [(36.2.15)](normal-actions-at-the-slice-threshold.md#equation-moving-monomial-actions-and-delayed-slices-a-delayed-coefficient-3) that

<a id="equation-sharp-residuals-for-moving-blaschke-products-near-unit-coefficients-for-arbitrary-positive-6"></a>

$$
p=F G+p^2 H+E,\qquad
        \|G\|_\infty\le C_\zeta L_n^\beta,\quad
        \|H\|_\infty\le1+\zeta,\quad \|E\|_\infty\le2\zeta .
\tag{8.7.23}
$$

 To detail the regularity passage, factor the right side as $D_1D_1^*$ with the three scaled blocks. Then $D_1^*(D_1D_1^*)^{-1}M_p1$ has norm at most one. Approximate in the analytic closure by algebra functions and put any equation error back in $E$, giving infimum of integrated squared scaled cost at most one. For an arbitrary probability convolve with a bounded approximate identity in a small neighborhood of the identity and mix in an arbitrarily small Haar part. A rotation in that neighborhood achieves cost at most $1+o(1)$ for the approximating algebra solution against the original law by averaging. Rotating the equation and returning the original data changes $E$ by $o(1)$ in that law's second norm by uniform continuity of $p,p^2,F$ and the integrated budgets. The data and all scale constants are fixed in this step. Hence the same infimum bound holds for every probability. Separation as in [Proposition 8.7.1(viii)](#part-sharp-residuals-for-moving-blaschke-products-strict-gain-at-a-moving-degree-under) gives [(8.7.23)](#equation-sharp-residuals-for-moving-blaschke-products-near-unit-coefficients-for-arbitrary-positive-6) by choosing small slack. This argument applies unchanged with $p^2$ replaced by any other specified inner product in the same inequality.

Use [(8.7.17)](#equation-sharp-residuals-for-moving-blaschke-products-positive-initial-powers-with-arbitrary-multiplicity) with added power $k$, exponent $\kappa=\beta$, to get $p=FY+p^2 L$, where $\|Y\|_\infty\le C L_n^\beta,\ \|L\|_\infty\le C$. The identity

$$
p(1-pH)=F Y(1-pH)+p L(FG+E)
$$

 allows moving $pLE$ to the left and dividing by $1-LE$. This gives the exact doubled-power identity with cost $C_{\beta,\epsilon} L_n^\beta$ and coefficient at most $1+\epsilon$, by choosing $\zeta$ small enough. No estimate on the growth of $K_\zeta$ is used.

For all positive indices $a$ use these doubled identities to form $P_a=I^a H_a$ with $I^a(1-P_a)=F G_a$. For $a\le b$, $P_b(1-P_a)$ lifts via $I^{b-a}H_b G_a$. For $a\le b\le2a$, $P_a(1-P_b)$ lifts via $H_a(G_a(1-P_b)+I^{2a-b}H_aG_b)$. All such costs are $O(L_n^\beta)$ at fixed slack. Subtraction gives the neighboring differences. Use the balanced polynomial blend of [(11.1.16)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-every-positive-logarithmic-exponent)–[(11.1.18)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-combining-the-lifts-2) on $k,2k,4k,\ldots,k+D$ with the last endpoint truncated exactly. For a middle cutoff $P_b$ the coefficients on the left and right differences are $1-h_1(P_b),h_1(P_b)$, since the order here is reversed from [Proposition 8.7.1(v)](#part-sharp-residuals-for-moving-blaschke-products-lifting-the-chain). Corrections use the ordered products just checked, so for any $\nu>0$ the final lift of $P_k-P_{k+D}$ costs $C_{\beta,\nu} L_n^\beta J^{\log_2(1+\nu)}$. Take the initial slack small enough for the polynomial and the desired last bound. Multiply this lift by $I^k$ and add $G_k$, leaving last coefficient $I^k H_{k+D}$. Choose $\beta+\log_2(1+\nu)<\gamma$. This proves [(8.7.18)](#equation-sharp-residuals-for-moving-blaschke-products-near-unit-coefficients-for-arbitrary-positive).

**A uniform range with many more preceding than added powers.** Suppose $k\ge D n^{a_0}$. Fix $\zeta>0$ small. For sufficiently large $n$ put $b=\lceil D n^{a_0/2}\rceil$. For these degrees there is a uniform budget giving

$$
I^b=F G+I^{b+D}H+E,\qquad
        \|H\|_\infty\le1+\zeta,\quad\|E\|_\infty\le2\zeta .
$$

 Indeed along every regular singular sequence with $n\to\infty$, [(8.7.20)](#equation-sharp-residuals-for-moving-blaschke-products-near-unit-coefficients-for-arbitrary-positive-3) alone shows $\|M_{I^b}^*x\|^2-\|M_{I^{b+D}}^*x\|^2=o(1)$, since

$$
\sup_{0\le t\le1} t^{2b}(1-t^{2D})\le D/(b+D)
$$

 by maximization. Failure of an operator inequality with fixed $\zeta$ for all sufficiently large degrees at some finite common budget would give violating unit vectors with degrees and budgets both tending to infinity. Repeat the proof of [(8.7.23)](#equation-sharp-residuals-for-moving-blaschke-products-near-unit-coefficients-for-arbitrary-positive-6), this time with no logarithmic factor.

For large $n$ one has $k\ge b n^{a_0/3}$, so the uniform range of [(8.7.17)](#equation-sharp-residuals-for-moving-blaschke-products-positive-initial-powers-with-arbitrary-multiplicity) gives $I^k=FY+I^{k+b}L$ at bounded cost independently of $\zeta$. Use

$$
I^k(1-I^D H)=F Y(1-I^D H)+I^k L(FG+E).
$$

 Choose $\zeta$ first small enough for absorption using this uniform bound, then the lower degree threshold. Move $I^kLE$ to the left and divide by $1-LE$. This gives the claimed uniform budget with coefficient $1+\epsilon$ above the threshold. Below it [(8.7.18)](#equation-sharp-residuals-for-moving-blaschke-products-near-unit-coefficients-for-arbitrary-positive) already gives a uniform bound since $D/k\le1$.

**Scope.** At $s\le1$, [(8.7.18)](#equation-sharp-residuals-for-moving-blaschke-products-near-unit-coefficients-for-arbitrary-positive) and its uniform range imply the bound with $1+\log(1+nD/(k+1))$ in place of $L_n+1+\log(1+D/k)$, up to the constant. Use $a_0=1/2$ for $k\ge D\sqrt n$. Otherwise $nD/(k+1)\ge\sqrt n/2$, and this logarithm controls both terms. The same comparison holds for [(8.7.17)](#equation-sharp-residuals-for-moving-blaschke-products-positive-initial-powers-with-arbitrary-multiplicity) with the unspecified coefficient. Thus the degree and power ratio need not be paid separately when a positive initial power is present. The unresolved range for a single bounded cost includes $k=D=1$ with unbounded degree, exactly where the conditional obstruction of [Proposition 36.2.4](normal-actions-at-the-slice-threshold.md#proposition-recursive-inner-tests-and-an-exactness-obstruction) applies. One can ask whether the uniform sufficient condition $k/D\ge n^{a_0}$ can be reduced to a prescribed slower divergent function, for instance $\log(e+n)$. The gradient estimate of [Proposition 8.7.1(x)](#part-sharp-residuals-for-moving-blaschke-products-positive-initial-powers-with-arbitrary-multiplicity) would then pay a factor of order $\log n/\log\log n$. The unrestricted quadratic approximation, strictness and full theorem remain open.

<a id="theorem-analytic-weights-for-arbitrary-blaschke-delays"></a>

### Theorem 8.7.2. Analytic weights for arbitrary Blaschke delays

The exponent in [(26.1.21)](ordered-weights-and-exponents.md#equation-exponential-weights-at-many-ordered-cuts-results) passes to [(8.7.1)](#equation-sharp-residuals-for-moving-blaschke-products-statements)–[(8.7.2)](#equation-sharp-residuals-for-moving-blaschke-products-statements-2). More generally we allow different preceding and added multiplicities at every point. We use a weighted average of **analytic fractional powers of derivatives of disk automorphisms**. This permits a single use of the monomial exponent even when the zeros have arbitrarily different depths.

<a id="part-analytic-weights-for-arbitrary-blaschke-delays-statements"></a>

#### (i) Statements

Use the bidisk algebra $A$, Euclidean norms and fixed $m,\delta$, with $\delta\le |F|\le1$ on the closed bidisk. Write $s=S_z(m,\delta)=S_w(m,\delta)$. For $s<1$ a uniform inverse follows by dividing a column by its pairing, so all the lifts below hold with last coefficient zero and uniform budget. Assume $s\ge1$. Set

$$
\gamma_0=1-\frac2\pi\arcsin(1/s),\qquad B_1=s,\qquad
 B_2=\begin{cases}
       1,&s=1,\\
       s^2/\sqrt{1+t_0^2},&s>1 ,
     \end{cases}
$$

 where $t_0>0$ is from [(8.8.31)](#equation-a-degree-independent-gap-after-the-budget-rank-one-at-the-last-step-2), the same constant as in [(8.8.45)](#equation-strict-gain-for-two-moving-delays). Thus $B_2<s^2$ if $s>1$.

Take $p=1$ or $2$ distinct coordinate axes $x_h$, $1\le h\le p$, and finite nonconstant Blaschke products $Q_h(x_h)$. Write $Q=\prod_h Q_h(x_h)$. Given $\epsilon>0,\ \gamma>\gamma_0$, choose $0<\alpha<1/2$ sufficiently small in terms of $s,\epsilon$. For each axis write

$$
\phi_b(x)=\frac{x-b}{1-\bar b x},\qquad
  Q_h=c_h\prod_i\phi_{b_{hi}}^{D_{hi}},\quad
        |c_h|=1,\quad D_{hi}\ge1 .
$$

 The points $b_{hi}$ are interior. Let $k_{hi}\ge0$ be arbitrary integers. Let $P\in A$ be a contraction divisible in $A$ by the product of the $\phi_{b_{hi}}^{k_{hi}}$ over both indices. Then

<a id="equation-analytic-weights-for-arbitrary-blaschke-delays-statements"></a>

$$
\begin{aligned}
  P &= FG+P Q H,\qquad \|H\|_\infty\le B_p+\epsilon ,\\
  \|G\|_\infty&\le C_{\epsilon,\gamma}
   \big[1+\log(1+T)\big]^\gamma,\qquad
  T=\max_h\left(\sum_i
       \left(\frac{D_{hi}}{k_{hi}+1}\right)^\alpha\right)^{1/\alpha}.
\end{aligned}
\tag{8.7.24}
$$

 All functions are in the algebra. Constants can depend on $m,\delta$, and on the fixed choice of $\alpha$. The estimates precede the choices of all rows, products, degrees, points and multiplicities. In [Theorem 8.7.2(v)](#part-analytic-weights-for-arbitrary-blaschke-delays-the-geometric-bound-and-exact-gluing) we give a geometric version in which the auxiliary points need not coincide with any zero of $Q_h$.

For $P=1$ and total degree $n$ use all $k_{hi}=0$, so $T\le n^{1/\alpha}$. This proves [(8.7.1)](#equation-sharp-residuals-for-moving-blaschke-products-statements) and [(8.7.2)](#equation-sharp-residuals-for-moving-blaschke-products-statements-2) with **every** $\gamma>\gamma_0$ and the original residual bounds. For repeated products it matters that one can group all copies of a zero before computing $T$. No optimality of $\gamma_0$ is asserted.

<a id="part-analytic-weights-for-arbitrary-blaschke-delays-the-monomial-input-on-two-axes"></a>

#### (ii) The monomial input on two axes

Here and below all adjoints act on the analytic closure in the second norm for arbitrary torus probabilities, as in [Proposition 8.8.6](#proposition-strict-gain-for-two-moving-delays). We first extend [(8.8.45)](#equation-strict-gain-for-two-moving-delays) from bounded ratios to any $u,v\ge0,\ D,E\ge1$, all integers. With

$$
a=z^u w^v,\quad b=z^D,\quad c=w^E,\quad
    \Lambda=\left[1+\log\left(1+
       \max\left\{\frac{D}{u+1},\frac{E}{v+1}\right\}\right)\right]^\gamma
$$

 one has for every $\sigma>0$

<a id="equation-analytic-weights-for-arbitrary-blaschke-delays-the-monomial-input-on-two-axes"></a>

$$
a=F X+a b c Y,\qquad
      \|X\|_\infty\le C_{\sigma,\gamma}\Lambda,\qquad
      \|Y\|_\infty\le B_2+\sigma .
\tag{8.7.25}
$$

 The corresponding one-axis assertion with $B_1$ is [(26.1.21)](ordered-weights-and-exponents.md#equation-exponential-weights-at-many-ordered-cuts-results) with terminal degree $u+D$, using $1+(u+D)/(u+1)\le 2+D/(u+1)$. At $s=1$ multiply the two one-axis identities at smaller slack. If their columns are $G_1,G_2$ and last coefficients $H_1,H_2$, the combined column is $w^v G_1+z^{u+D}H_1 G_2$.

For $s>1$ take arbitrary sequences of data and unit vectors $y$ with $\Lambda\|M_F^*y\|\to0$. We show

<a id="equation-analytic-weights-for-arbitrary-blaschke-delays-the-monomial-input-on-two-axes-2"></a>

$$
\|M_a^*y\|^2\le B_2^2\|M_{abc}^*y\|^2+o(1).
\tag{8.7.26}
$$

 Pass to limits of the two norms. Only a positive limit of $\|M_a^*y\|$ needs proof. Set $x=M_a^*y/\|M_a^*y\|$, $r=1/s$. For any fixed $C_0\ge1$ and any prescribed integers $1\le L\le C_0 D$, there is a Schur $J\in z^L A$ with $M_J^*x=rx+o(1)$. Indeed use

$$
z^u=FG+z^{u+L}H,\quad
    \|G\|_\infty\le C_{\eta,\gamma,C_0}\Lambda,\quad
    \|H\|_\infty\le s+\eta
$$

 from [(26.1.21)](ordered-weights-and-exponents.md#equation-exponential-weights-at-many-ordered-cuts-results). Multiply by $w^v$, take adjoints on $y$, divide by $\|M_a^*y\|$, and take $J=z^L H/(s+\eta)$ with $\eta\downarrow0$ sufficiently slowly. This also works on all adjoint translates of $x$ by contraction multipliers, with the same error, by commutation. The corresponding statement in $w$ holds up to $C_0 E$.

For precision about this use of [Proposition 8.8.6](#proposition-strict-gain-for-two-moving-delays), these are all the comparisons [(8.8.47)](#equation-strict-gain-for-two-moving-delays-singular-sequences-with-a-preceding-power-2) needed in [Theorem 8.7.2(i)](#part-analytic-weights-for-arbitrary-blaschke-delays-statements)–[Theorem 8.7.2(iii)](#part-analytic-weights-for-arbitrary-blaschke-delays-partition-by-fractional-powers) there. With packet tolerance $0<\tau<1$, the only additional completing powers for [(8.8.51)](#equation-strict-gain-for-two-moving-delays-the-error-in-the-array) are $z^{L'-1},w^{M'-1}$, $L'=\lceil2D/\tau\rceil,\ M'=\lceil E/\tau\rceil$. Thus the comparisons for $b,c,z^{D+L'-1},w^{E+M'-1}$ hold with fixed $C_0=2+2/\tau$ before the sequence limit. The vector $x$ is singular by commutation. The packet errors in [(8.8.49)](#equation-strict-gain-for-two-moving-delays-continuous-disk-packets-with-proportional-degrees)–[(8.8.50)](#equation-strict-gain-for-two-moving-delays-continuous-disk-packets-with-proportional-degrees-2) are at most $(E-1)/M'$ in the pairing and $2D/L'$ in the squared profile approximation, respectively. Neither depends on the preceding powers. The array argument [(8.8.48)](#equation-strict-gain-for-two-moving-delays-singular-sequences-with-a-preceding-power-3)–[(8.8.51)](#equation-strict-gain-for-two-moving-delays-the-error-in-the-array) now gives exactly [(8.8.31)](#equation-a-degree-independent-gap-after-the-budget-rank-one-at-the-last-step-2) after sending $\tau$ to zero, with $t^2=\lim\|M_{bc}^*x\|^2/r^4-1$ along a convergent subsequence. In particular $t\ge t_0$. This proves [(8.7.26)](#equation-analytic-weights-for-arbitrary-blaschke-delays-the-monomial-input-on-two-axes-2). Only this application of [Proposition 8.8.6](#proposition-strict-gain-for-two-moving-delays) uses the strict gain.

To spell out the budget passage, for each $\rho>0$ we get

$$
M_a M_a^*\le (K_\rho\Lambda)^2 M_F M_F^*
             +B_2^2 M_{abc} M_{abc}^*+\rho^2 1
$$

 uniformly. Otherwise take violating unit vectors with $K_\rho\to\infty$ and apply [(8.7.26)](#equation-analytic-weights-for-arbitrary-blaschke-delays-the-monomial-input-on-two-axes-2). Factor the right side as $D_0D_0^*$ with the three scaled blocks. The vector $D_0^*(D_0D_0^*)^{-1}M_a1$ has norm at most one. Approximate its first two blocks by algebra functions and return the equation error to the last block. Thus for every probability the infimum of the integral of

$$
|X_0|^2/(K_\rho\Lambda)^2+|Y_0|^2/B_2^2+|E_0|^2/\rho^2
$$

 over $a=FX_0+abcY_0+E_0$ is at most one. For fixed data the continuous majorants of these costs on the torus form a convex upward closed set. Separation from the open set strictly below $1+\rho$ would give a positive probability contradicting this bound. So there is one such algebra identity with cost at most $1+\rho$ pointwise.

By [(26.1.21)](ordered-weights-and-exponents.md#equation-exponential-weights-at-many-ordered-cuts-results) at doubled powers in the two variables there is $a=FZ+a^2 L_0$ with $\|Z\|_\infty+\|L_0\|_\infty\le C$ independent of $\rho$, using the trivial identity for a zero exponent. Put $V=bcY_0$. Then

$$
a(1-V)=F Z(1-V)+a L_0(FX_0+E_0).
$$

 Move $aL_0 E_0$ to the left and divide by $1-L_0 E_0$. The last coefficient is $Y_0/(1-L_0 E_0)$, within the bound in [(8.7.25)](#equation-analytic-weights-for-arbitrary-blaschke-delays-the-monomial-input-on-two-axes) by taking $\rho$ sufficiently small first. This proves [(8.7.25)](#equation-analytic-weights-for-arbitrary-blaschke-delays-the-monomial-input-on-two-axes). Independent disk automorphisms on the two axes preserve the closed-bidisk gap, algebra and all supremum norms, so the same estimate holds with $z,w$ replaced by any such automorphisms.

<a id="part-analytic-weights-for-arbitrary-blaschke-delays-partition-by-fractional-powers"></a>

#### (iii) Partition by fractional powers

Work first on one disk with any finite list of interior points $b_i$, integers $k_i\ge0$ and weights $\lambda_i>0$ summing to one. Write $\phi_i=\phi_{b_i}$ and

$$
\tau_i(x)=(k_i+1)(1-|\phi_i(x)|^2),\qquad
 d_i(x)=\frac{\lambda_i((k_i+1)\phi_i'(x))^\alpha}
             {\sum_j\lambda_j((k_j+1)\phi_j'(x))^\alpha}.
$$

 Take the branch determined by $\phi_i'(x)=(1-|b_i|^2)/(1-\bar b_i x)^2$, with the logarithm of the denominator factor $1-\bar b_i x$ real at $x=0$. Each summand of the denominator has argument of modulus $<\pi\alpha$ throughout the closed disk. Consequently $d_i$ belong to the disk algebra, sum to one and satisfy, with $A_\alpha=\sec(\pi\alpha)$,

<a id="equation-analytic-weights-for-arbitrary-blaschke-delays-partition-by-fractional-powers"></a>

$$
\sum_i|d_i|\le A_\alpha,\qquad
 |d_i(x)|\le A_\alpha
       \frac{\lambda_i\tau_i(x)^\alpha}{\sum_j\lambda_j\tau_j(x)^\alpha}
                       \quad (|x|<1).
\tag{8.7.27}
$$

 The second bound uses $(1-|x|^2)|\phi_i'|=1-|\phi_i|^2$. This common cancellation is the reason for using fractional powers of derivatives.

For a finite nonconstant Blaschke product $Q_0$, set

$$
R=\left(\inf_{|Q_0(x)|\le1/2}
                  \sum_i\lambda_i\tau_i(x)^\alpha\right)^{-1/\alpha}.
$$

 The set is compact in the disk, so $0<R<\infty$. For $M\ge1$ put $L_i=\lceil M(k_i+1)\rceil$. On that set

<a id="equation-analytic-weights-for-arbitrary-blaschke-delays-partition-by-fractional-powers-2"></a>

$$
\sum_i |d_i(x)\phi_i(x)^{L_i}|
  \le A_\alpha\,(2\alpha/e)^\alpha (R/M)^\alpha.
\tag{8.7.28}
$$

 Indeed $|\phi_i|^{L_i}\le \exp(-M\tau_i/2)$ and $t^\alpha\exp(-Mt/2)\le(2\alpha/(eM))^\alpha$. The numerator after summation uses $\sum\lambda_i=1$. The list length is absent from both [(8.7.27)](#equation-analytic-weights-for-arbitrary-blaschke-delays-partition-by-fractional-powers) and [(8.7.28)](#equation-analytic-weights-for-arbitrary-blaschke-delays-partition-by-fractional-powers-2).

<a id="part-analytic-weights-for-arbitrary-blaschke-delays-a-small-correction-modulo-an-inner-factor"></a>

#### (iv) A small correction modulo an inner factor

We use the following consequence of [§18.5(ix)](selection-composition-and-retractions.md#subsection-changing-local-solutions-the-pointwise-bound-stays-fixed), [(18.5.9)](selection-composition-and-retractions.md#equation-changing-local-solutions-the-pointwise-bound-stays-fixed)–[(18.5.13)](selection-composition-and-retractions.md#equation-changing-local-solutions-stopping-intervals-and-exceptional-boxes-2) and [§33.1(ii)](size-and-rank-in-finite-tests.md#subsection-the-dimension-of-nearly-singular-tests-the-bounded-correction-used-on-each-layer), [(18.5.2)](selection-composition-and-retractions.md#equation-changing-local-solutions-the-bounded-correction-used-on-each). For $T_0\in A$ assume $|T_0|\le e_0$ wherever $|Q_0(z)|\le1/2$, uniformly in the second variable. Then for an absolute constant $C_1$ there are $U,T_1\in A$ with

<a id="equation-analytic-weights-for-arbitrary-blaschke-delays-a-small-correction-modulo-an-inner"></a>

$$
T_0=U+Q_0 T_1,\qquad \|U\|_\infty\le C_1 e_0.
\tag{8.7.29}
$$

 No bound on the degree appears.

In [(18.5.9)](selection-composition-and-retractions.md#equation-changing-local-solutions-the-pointwise-bound-stays-fixed) use the same scalar $Q_0$ as both maps, with Hilbert norm bound one. The partition in [(18.5.10)](selection-composition-and-retractions.md#equation-changing-local-solutions-the-pointwise-bound-stays-fixed-2) at oscillation $1/8$ consists of smooth nonnegative functions summing to one. Sum the functions whose supports meet $\{|Q_0|\le1/4\}$, calling the sum $\theta$. Then $0\le\theta\le1$, $\theta=1$ on $|Q_0|\le1/4$ and $\theta=0$ on $|Q_0|>3/8$. The sum is finite by local finiteness and compactness. The gradient is bounded by a density $\omega$ with $(1-|z|)\omega\le C$ and integral at most $C|I|$ on each Carleson box of normalized base length and depth $|I|$. The constants are absolute, since in the stopping and exceptional box estimates of [§18.5](selection-composition-and-retractions.md#section-changing-local-solutions) the map has norm bound one and the tolerance is fixed.

Solve

$$
\bar\partial_z y=T_0\,\bar\partial_z\theta / Q_0
$$

 at cost $C e_0$ by [(18.5.2)](selection-composition-and-retractions.md#equation-changing-local-solutions-the-bounded-correction-used-on-each), using the zero extension near the zeros. The data are supported in $1/4\le |Q_0|\le3/8$ and bounded there by $4e_0\omega$. For $e_0>0$ one can first divide the data by $e_0$. When $e_0=0$ use $y=0$. The solution is continuous on the closed bidisk and holomorphic in the second variable. For continuity, the kernel in [§33.1](size-and-rank-in-finite-tests.md#section-the-dimension-of-nearly-singular-tests) can use a bounded majorant supported on this compact transition region for each individual product, by restricting the gradient density there. The exponential factor is bounded and continuous in $z$ for each integration point, the Cauchy singularity has uniformly small integrals over sufficiently small neighborhoods for each fixed bounded density, and the $w$ parameter enters only via the continuous data. Put

$$
U=\theta T_0-Q_0y,\qquad T_1=(1-\theta)T_0/Q_0+y.
$$

 Both are analytic by the equation, including at all zeros with their full multiplicities. This proves [(8.7.29)](#equation-analytic-weights-for-arbitrary-blaschke-delays-a-small-correction-modulo-an-inner).

For two axes suppose $|T_0|\le e_0$ on the union of $|Q_h|\le1/2$ over the axes. First apply [(8.7.29)](#equation-analytic-weights-for-arbitrary-blaschke-delays-a-small-correction-modulo-an-inner) in $z$. On the second sublevel the quotient $T_1$ is bounded by $(1+C_1)e_0$, by the modulus of $Q_1$ on the $z$-circle and the maximum principle. Apply [(8.7.29)](#equation-analytic-weights-for-arbitrary-blaschke-delays-a-small-correction-modulo-an-inner) in $w$ to $T_1$ there. Adding the first correction to $Q_1$ times the second gives

<a id="equation-analytic-weights-for-arbitrary-blaschke-delays-a-small-correction-modulo-an-inner-2"></a>

$$
T_0=U+Q T_2,\qquad \|U\|_\infty\le C_2 e_0,\qquad
              C_2=C_1+C_1(1+C_1).
\tag{8.7.30}
$$

 This step works for the union of the sublevels, which is why [(8.7.28)](#equation-analytic-weights-for-arbitrary-blaschke-delays-partition-by-fractional-powers-2) on only one axis at a time suffices.

<a id="part-analytic-weights-for-arbitrary-blaschke-delays-the-geometric-bound-and-exact-gluing"></a>

#### (v) The geometric bound and exact gluing

For each $h$, choose **any** data $b_{hi},k_{hi},\lambda_{hi}$ as in [Theorem 8.7.2(iii)](#part-analytic-weights-for-arbitrary-blaschke-delays-partition-by-fractional-powers) for $Q_0=Q_h$, and compute $R_h$ there. Assume that for every tuple $\mathbf i=(i_h)_h$, $P$ is divisible by

$$
a_{\mathbf i}=\prod_h\phi_{b_{h i_h}}(x_h)^{k_{h i_h}} .
$$

 Only these individual divisibilities are needed. The quotients $P/a_{\mathbf i}$ have norm at most one by the torus modulus. We prove [(8.7.24)](#equation-analytic-weights-for-arbitrary-blaschke-delays-statements) with $T$ replaced by $\max_h R_h$. The choice of data precedes all lifts and is independent of their values.

Choose $0<\sigma<1/2$ and then $0<\alpha<1/2$ so small that for $p=1,2$

$$
\frac{A_\alpha^p(B_p+\sigma)+\sigma}{1-\sigma}
                         \le B_p+\epsilon .
$$

 For each axis take $M_h=\max(1,C_* R_h)$ and the associated $L_{hi}$ of [Theorem 8.7.2(iii)](#part-analytic-weights-for-arbitrary-blaschke-delays-partition-by-fractional-powers). The finite constant $C_*\ge1$ is chosen large below, depending only on $s,\sigma,\alpha$. Use [(8.7.25)](#equation-analytic-weights-for-arbitrary-blaschke-delays-the-monomial-input-on-two-axes) or its one-axis version to obtain

$$
a_{\mathbf i}=F X_{\mathbf i}
                 +a_{\mathbf i} q_{\mathbf i}Y_{\mathbf i},\qquad
  q_{\mathbf i}=\prod_h\phi_{b_{h i_h}}(x_h)^{L_{h i_h}} .
$$

 The last coefficient has norm at most $B_p+\sigma$, and the column cost is at most $C_{\sigma,\gamma,C_*}[1+\log(1+\max_h R_h)]^\gamma$, since $L_{hi}/(k_{hi}+1)\le M_h+1$.

Set $d_{\mathbf i}=\prod_h d_{h i_h}(x_h)$ using [(8.7.27)](#equation-analytic-weights-for-arbitrary-blaschke-delays-partition-by-fractional-powers), and sum the identities after multiplying by $d_{\mathbf i} P/a_{\mathbf i}$. This yields

$$
P=F G_0+P T_0,\qquad
    G_0=\sum_{\mathbf i} d_{\mathbf i}(P/a_{\mathbf i})X_{\mathbf i},
    \qquad T_0=\sum_{\mathbf i}d_{\mathbf i}q_{\mathbf i}Y_{\mathbf i}.
$$

 The column bound is enlarged by at most $A_\alpha^p$ and $\|T_0\|_\infty\le A_\alpha^p(B_p+\sigma)$. On $|Q_h|\le1/2$ use [(8.7.28)](#equation-analytic-weights-for-arbitrary-blaschke-delays-partition-by-fractional-powers-2) in that one factor and [(8.7.27)](#equation-analytic-weights-for-arbitrary-blaschke-delays-partition-by-fractional-powers) in the others. Hence on the union

$$
|T_0|\le A_\alpha^p(B_p+\sigma)
                           (2\alpha/e)^\alpha C_*^{-\alpha}.
$$

 Choose $C_*$ so large that the right side is at most $\sigma/\max(C_1,C_2)$. Equations [(8.7.29)](#equation-analytic-weights-for-arbitrary-blaschke-delays-a-small-correction-modulo-an-inner)–[(8.7.30)](#equation-analytic-weights-for-arbitrary-blaschke-delays-a-small-correction-modulo-an-inner-2) give $T_0=U+Q H_0$ with $\|U\|_\infty\le\sigma$. As $\|H_0\|_\infty=\|T_0-U\|_\infty$, division by $1-U$ yields [(8.7.24)](#equation-analytic-weights-for-arbitrary-blaschke-delays-statements) in the geometric form, taking $G=G_0/(1-U)$, $H=H_0/(1-U)$. The correction acted on a coefficient of $P$. No cancellation across a zero of the target was used.

<a id="part-analytic-weights-for-arbitrary-blaschke-delays-recovering-grouped-denominators-and-limitations"></a>

#### (vi) Recovering [(8.7.24)](#equation-analytic-weights-for-arbitrary-blaschke-delays-statements), grouped denominators and limitations

For each axis suppress $h$ and take the points of [Theorem 8.7.2(i)](#part-analytic-weights-for-arbitrary-blaschke-delays-statements). Put $t_i=D_i/(k_i+1)$, $\lambda_i=t_i^\alpha/\sum_j t_j^\alpha$. On $|Q_0|\le1/2$,

$$
\sum_i t_i\tau_i=\sum_iD_i(1-|\phi_i|^2)
           \ge 1-|Q_0|^2\ge3/4
$$

 by the product inequality. Therefore

$$
\sum_i\lambda_i\tau_i^\alpha
      \ge \frac{(3/4)^\alpha}{\sum_i t_i^\alpha},\qquad
    R\le\frac43\left(\sum_i t_i^\alpha\right)^{1/\alpha}.
$$

 This proves [(8.7.24)](#equation-analytic-weights-for-arbitrary-blaschke-delays-statements).

More generally, group the zeros $a_j$ of $Q_0$, with multiplicities $D_j$, into nonempty groups $J_i$. Take any points $b_i$ with available preceding powers $k_i$ as in [Theorem 8.7.2(v)](#part-analytic-weights-for-arbitrary-blaschke-delays-the-geometric-bound-and-exact-gluing). In [(8.7.24)](#equation-analytic-weights-for-arbitrary-blaschke-delays-statements) we may use on this axis

<a id="equation-analytic-weights-for-arbitrary-blaschke-delays-recovering-grouped-denominators-and-limitations"></a>

$$
\left(\sum_i t_i^\alpha\right)^{1/\alpha},
     \qquad t_i=\frac{1}{k_i+1}
       \sum_{j\in J_i}D_j
          \frac{1+|\phi_{b_i}(a_j)|}{1-|\phi_{b_i}(a_j)|}.
\tag{8.7.31}
$$

 Indeed $1-|\phi_{a_j}(x)|^2$ is at most $1-|\phi_{b_i}(x)|^2$ times the displayed distance factor. Apply the automorphism taking $b_i$ to zero and use the lower bound $1-|\phi_{b_i}(a_j)|$ on the modulus of the new denominator. This proves the same sublevel inequality. The formula also works with fractional assignments of each multiplicity to several groups, by linearity in that inequality. No fractional powers of Blaschke products are taken.

Some consequences and checks follow.

- For $P=I^k,\ Q=I^D$, one axis with $\deg I=n$, the budget is at most

  $$
  C_{\epsilon,\gamma}
         [1+\log(1+n^{1/\alpha}D/(k+1))]^\gamma ,
            \qquad \|H\|_\infty\le s+\epsilon .
  $$

   This follows by listing the $n$ zeros with repetitions and using the same $k,D$ at each. The bound is $O_{\epsilon,\gamma}([\,\log(e+n)+1+\log(1+D/(k+1))\,]^\gamma)$. For a single zero of multiplicity $n$, grouping first instead gives the ratio $nD/(nk+1)$, as required by the monomial test. Two independent such delays on opposite axes use the maximum of the two parameters and retain $B_2+\epsilon$.

- A sequence of products obtained by increasing the multiplicities of arbitrary factors can have uniform budgets independent of the number of factors and steps. For example, order the added roots in each step so that $k_i+1\ge 2^i D_i$ on each axis. The sum of the $\alpha$-powers of the ratios is uniformly bounded. At each step the preceding product is the target and the enlarged product is the final multiplier. These are separate lifts at a common budget. Summing the lifts over arbitrarily many steps would require a further bound.

- For a denominator of degree $n$ with all its zeros in $|\phi_b|\le r_0<1$, a target divisible by $\phi_b^k$ permits the single parameter $C_{r_0}n/(k+1)$ by [(8.7.31)](#equation-analytic-weights-for-arbitrary-blaschke-delays-recovering-grouped-denominators-and-limitations), even without any common zero of the two products. Thus $k+1\ge c n$ suffices for a bounded cost. More generally [(8.7.31)](#equation-analytic-weights-for-arbitrary-blaschke-delays-recovering-grouped-denominators-and-limitations) lets the locations of the available preceding powers be selected separately from the zeros to be added.

- The small correction in [Theorem 8.7.2(iv)](#part-analytic-weights-for-arbitrary-blaschke-delays-a-small-correction-modulo-an-inner-factor) alone gives no quantitative inverse if the input is small only at the zeros. Its hypothesis concerns an entire fixed sublevel. Likewise the proof of [(8.7.24)](#equation-analytic-weights-for-arbitrary-blaschke-delays-statements) requires the preceding powers on the target $P$, since $P/a_{\mathbf i}$ occurs before summing. One cannot remove a common nonconstant inner factor by cancelling it from the final identity without knowing the corresponding divisibility of the column.

<a id="part-analytic-weights-for-arbitrary-blaschke-delays-using-a-matrix-of-pairwise-distances-instead-of-the-number"></a>

#### (vii) Using a matrix of pairwise distances instead of the number of roots

There is a refinement of the geometric parameter which pays no count at all on some infinite families. Fix $0<\xi<\alpha$, put $\beta=\alpha-\xi$, and replace $R$ from [Theorem 8.7.2(iii)](#part-analytic-weights-for-arbitrary-blaschke-delays-partition-by-fractional-powers) by

<a id="equation-analytic-weights-for-arbitrary-blaschke-delays-using-a-matrix-of-pairwise-distances"></a>

$$
R'=\left(\sup_{|Q_0|\le1/2}
      \frac{\sum_i\lambda_i\tau_i^\xi}
           {\sum_i\lambda_i\tau_i^\alpha}\right)^{1/\beta}.
\tag{8.7.32}
$$

 In [(8.7.28)](#equation-analytic-weights-for-arbitrary-blaschke-delays-partition-by-fractional-powers-2) replace $(2\alpha/e)^\alpha(R/M)^\alpha$ by $(2\beta/e)^\beta(R'/M)^\beta$, since $t^\alpha e^{-Mt/2}\le (2\beta/(eM))^\beta t^\xi$. This proves [Theorem 8.7.2(v)](#part-analytic-weights-for-arbitrary-blaschke-delays-the-geometric-bound-and-exact-gluing) with $R'$, allowing dependence on $\xi$. The original version corresponds to $\xi=0$.

In the notation of [Theorem 8.7.2(i)](#part-analytic-weights-for-arbitrary-blaschke-delays-statements) for one axis consider the real symmetric matrix with zero diagonal and off-diagonal entries

$$
\mathcal M_{ij}=
       \left[D_iD_j(1-|\phi_{b_i}(b_j)|^2)\right]^\xi,\qquad
       C=\|\mathcal M\|_{\ell^2\to\ell^2}.
$$

 Then for suitable probability weights one has

<a id="equation-analytic-weights-for-arbitrary-blaschke-delays-using-a-matrix-of-pairwise-distances-2"></a>

$$
R'\le C_{\alpha,\xi}\,
     \max_i\frac{D_i}{k_i+1}\,
           (1+C)^{(1+\beta)/(\beta(1-2\xi))}.
\tag{8.7.33}
$$

 This can be used independently on either axis and one may take the better bound there. In particular if the matrix norms are bounded for fixed $\xi$, only the maximum of the individual ratios needs to be charged. The matrix norm may depend on the multiplicities, so this assertion does not follow just from separation.

To prove it put $v_i=D_i(1-|\phi_{b_i}(x)|^2)$ at any point of the sublevel, $m_0=\max_i v_i$. Moving $x$ to zero gives $v_i v_j\le 4 D_iD_j(1-|\phi_{b_i}(b_j)|^2)$, since the new denominator has modulus at most two. Test $\mathcal M$ on the vector $(v_i^\xi)_i$. Its quadratic form is at least

$$
4^{-\xi}\left[
       \left(\sum_i v_i^{2\xi}\right)^2-\sum_i v_i^{4\xi}\right].
$$

 Since $\sum_i v_i^{4\xi}\le m_0^{2\xi}\sum_i v_i^{2\xi}$,

$$
\sum_i v_i^{2\xi}\le m_0^{2\xi}+4^\xi C,\qquad
    3/4\le\sum_i v_i\le m_0+4^\xi C m_0^{1-2\xi}.
$$

 It follows that $m_0\ge c_\xi(1+C)^{-1/(1-2\xi)}$.

Choose $l=(1-\mathcal M/(1+C))^{-1}\mathbf1$, positive by the Neumann series, so $\mathcal M l\le(1+C)l$ entrywise. Use probabilities proportional to $l_i t_i^\alpha$, $t_i=D_i/(k_i+1)$. The ratio in [(8.7.32)](#equation-analytic-weights-for-arbitrary-blaschke-delays-using-a-matrix-of-pairwise-distances) is at most

$$
(\max_i t_i)^\beta\,
             \frac{\sum_j l_j v_j^\xi}{\sum_j l_j v_j^\alpha}.
$$

 For $i$ attaining $m_0$, the numerator in the fraction is at most $l_i[m_0^\xi+4^\xi(1+C)m_0^{-\xi}]$ by the pairwise bound, and the denominator is at least $l_i m_0^\alpha$. Thus the fraction is at most $m_0^{-\beta}+4^\xi(1+C)m_0^{-(2\xi+\beta)}$. Insert the lower bound on $m_0$ and take the $1/\beta$ power to prove [(8.7.33)](#equation-analytic-weights-for-arbitrary-blaschke-delays-using-a-matrix-of-pairwise-distances-2).

For example take $D_i=1$ and the first $n$ points $b_i=\tanh(i d/2)$, $d>0$ fixed. Then $1-|\phi_{b_i}(b_j)|^2=\operatorname{sech}^2((i-j)d/2)$, so the row sums and hence the matrix norms are bounded for every fixed $\xi>0$, uniformly in $n$. Even $P=1$ gives a uniform budget with coefficient $s+\epsilon$. The older parameter $R$ necessarily grows in this example with $P=1$, even allowing arbitrary auxiliary points. Indeed all $k_i$ must be zero. For any $b\in\mathbb D$, $1-|\phi_b(b_j)|^2$ is at most $1-|\phi_{|b|}(b_j)|^2$, by comparing the denominators. Write $|b|=\tanh(t/2)$, $t\ge0$. The sum of $\operatorname{sech}^{2\alpha}((t-jd)/2)$ over $j$ is bounded by a geometric series uniformly in $t,n$. Average over the $n$ zeros and then over any auxiliary probability weights to get $R\ge c_{\alpha,d} n^{1/\alpha}$. This tests the loss in [(8.7.28)](#equation-analytic-weights-for-arbitrary-blaschke-delays-partition-by-fractional-powers-2) separately from the validity of [(8.7.24)](#equation-analytic-weights-for-arbitrary-blaschke-delays-statements).

<a id="part-analytic-weights-for-arbitrary-blaschke-delays-remaining-question"></a>

#### (viii) Remaining question

For $s=1$ the homogeneous estimate of [(8.7.18)](#equation-sharp-residuals-for-moving-blaschke-products-near-unit-coefficients-for-arbitrary-positive) and its final comparison have better worst-case dependence on the degree when the initial power is large. For $s>1$ [(8.7.17)](#equation-sharp-residuals-for-moving-blaschke-products-positive-initial-powers-with-arbitrary-multiplicity) has an unspecified residual bound at uniform cost whenever $k\ge D n^{a_0}$ for any fixed $a_0>0$. The present general bound with coefficient $s+\epsilon$ only gives that uniformity directly for $a_0\ge1/\alpha$. A further test is to retain the coefficient for smaller $a_0$ by improving the averaging on the sublevel where many terms in [(8.7.27)](#equation-analytic-weights-for-arbitrary-blaschke-delays-partition-by-fractional-powers) are small, beyond the cases controlled by [(8.7.33)](#equation-analytic-weights-for-arbitrary-blaschke-delays-using-a-matrix-of-pairwise-distances-2). For $P=1,\ Q=z^n$ the budget still grows with $n$. This leaves both unrestricted quadratic approximation and the strict endpoint open.

<a id="lemma-exact-delays-for-blaschke-products-of-moving-powers"></a>

### Lemma 8.7.3. Exact delays for Blaschke products of moving powers (conditional)

The shifted powers in [Proposition 36.2.4(iii)](normal-actions-at-the-slice-threshold.md#part-recursive-inner-tests-and-an-exactness-a-quantitative-separation-of-the-two-conclusions) already show that uniform exact doubling for **all** finite Blaschke products implies the full theorem. We classify a family with two independent unbounded degrees, quantify the obstruction for small nonzero shifts and show what happens if one supplies a preceding power. At the non-strict endpoint we obtain a sharp last-coefficient formula. The input on constant limits for undelayed division is in [§2.7](duality-and-the-slice-norm.md#section-constant-disk-limits) and [(36.1.10)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all-4). Here an actual lift with a nonconstant target is needed even at the zero branch.

<a id="part-exact-delays-for-blaschke-products-of-a-class-and-a-criterion"></a>

#### (i) A class and a criterion

Use $A=A(\mathbb D^2)$, fixed $m,\delta$, Euclidean norms, all $F\in A^{1\times m}$ with $\delta\le |F|\le1$ on the closed bidisk, and $s=S_z$. Suppose $s\ge1$, since otherwise all the lifts hold by uniform inversion with last coefficient zero. For $a\in\mathbb D$ write $\beta_a(u)=(u-a)/(1-\bar a u)$.

Let $\mathscr B$ be a nonempty family of nonconstant finite Blaschke products. Denote by $\mathcal C$ the set of constants that are locally uniform limits on the open disk of $B_j\circ\alpha_j$, $B_j\in\mathscr B$, with $\alpha_j$ arbitrary disk automorphisms. The set is compact by a diagonal argument and contains a unimodular value by using one fixed product and automorphisms tending to a boundary point. Assume

<a id="equation-exact-delays-for-blaschke-products-of-moving-a-class-and-a-criterion"></a>

$$
d=\min_{c\in\mathcal C}|c|>0.
\tag{8.7.34}
$$

 There is no condition on limits of arbitrary powers of these products. In particular the condition holds for all products of bounded degree by passage to limits of individual automorphisms. The interpolation argument below works for unbounded degrees.

Take $M\ge2$ fixed and $L=M-1$. Use

$$
p=\omega\,\phi(z)^n\psi(w)^l,\quad n,l\ge0,\quad n+l>0,\quad
 |\omega|=1,\qquad I=p^k B(p),\quad k\ge0,\quad B\in\mathscr B ,
$$

 with arbitrary disk automorphisms $\phi,\psi$. Define

$$
A_0(B,k)=
       \begin{cases}
          |B(0)|^{-L},& k=0,\ B(0)\ne0,\\
          1,&\text{otherwise}.
       \end{cases}
$$

 Then

<a id="equation-exact-delays-for-blaschke-products-of-moving-a-class-and-a-criterion-2"></a>

$$
\boxed{\quad I=F G+I^M H,\qquad
            \|G\|_\infty+\|H\|_\infty\le C A_0(B,k).\quad}
\tag{8.7.35}
$$

 Both coefficients are in $A$. The constant depends only on $m,\delta,M,\mathscr B$, with no dependence on the exponents, including $k$, or on the choice of product in the family. If $s=1$, for every $\epsilon>0$ the bounds can be taken to be

<a id="equation-exact-delays-for-blaschke-products-of-moving-a-class-and-a-criterion-3"></a>

$$
\|G\|\le C_\epsilon A_0(B,k),\qquad
      \|H\|\le(1+\epsilon)\max\{d^{-L},A_0(B,k)\}.
\tag{8.7.36}
$$

 Unspecified norms are uniform norms.

Consequently the subfamily $k\ge1$ always has a common finite budget. For $k=0$, under hypothetical failure of uniform inversion, the necessary and sufficient condition for a common budget is

<a id="equation-exact-delays-for-blaschke-products-of-moving-a-class-and-a-criterion-4"></a>

$$
a=\inf\big(\{1\}\cup
                      \{|B(0)|:B\in\mathscr B,\ B(0)\ne0\}\big)>0 .
\tag{8.7.37}
$$

 Here one must allow all independent $p=z^n$ for each $B$. Under failure and $s=1$, for $k=0$ the sharp value of

$$
\lim_{K\to\infty}\sup_{F,p,B}
       \inf\{\|H\|:\ I=FG+I^M H,\ \|G\|\le K\}
$$

 is $\max(d^{-L},a^{-L})$, including infinity. With the supremum instead over **all** $k\ge1$ as well as $F,p,B$, the sharp value is $d^{-L}$. Both assertions already hold on the single axis $p=z^n$. The costs of the two blocks should be distinguished since [(8.7.36)](#equation-exact-delays-for-blaschke-products-of-moving-a-class-and-a-criterion-3) allows a growing budget in the first block when $a=0$.

<a id="part-exact-delays-for-blaschke-products-of-exact-division-with-still-present"></a>

#### (ii) Exact division with $p$ still present

Uniformly for all $b\in\mathbb D$ one has

<a id="equation-exact-delays-for-blaschke-products-of-moving-exact-division-with-still-present"></a>

$$
p=F X_b+p\,\beta_b(p)Y_b,\qquad
                       \|X_b\|+\|Y_b\|\le C .
\tag{8.7.38}
$$

 Indeed $p=F X+p^2 Y$ at uniform cost follows by multiplying the two coordinate doubled-power identities of [(26.1.21)](ordered-weights-and-exponents.md#equation-exponential-weights-at-many-ordered-cuts-results), omitting absent powers. Automorphisms are absorbed by change of variables in the parent and a phase is harmless. For $|b|$ small, move $p(p-\beta_b(p))Y$ to the left and divide by $1-(p-\beta_b(p))Y$, using $\sup_{|u|\le1}|u-\beta_b(u)|\le2|b|/(1-|b|)$. For levels bounded away from zero use [(9.5.1)](curves-graphs-and-singular-inner-functions.md#equation-uniform-division-on-moving-levels)–[(9.5.3)](curves-graphs-and-singular-inner-functions.md#equation-uniform-division-on-moving-levels-a-character-test-including-arbitrary-powers-2), [Proposition 9.5.1(iii)](curves-graphs-and-singular-inner-functions.md#part-uniform-division-on-moving-levels-closure-and-examples) for the product of two moving powers of automorphisms and multiply the identity by $p$. At $s=1$ we shall also use [(36.2.18)](normal-actions-at-the-slice-threshold.md#equation-moving-monomial-actions-and-delayed-slices-application-at-unchanged-gap-2), which gives [(8.7.38)](#equation-exact-delays-for-blaschke-products-of-moving-exact-division-with-still-present) with $\|Y_b\|\le1+\xi$ at a common budget for every fixed $\xi>0$.

For every fixed complex $\lambda$ of modulus less than $d$ we have

<a id="equation-exact-delays-for-blaschke-products-of-moving-exact-division-with-still-present-2"></a>

$$
p=F V+p\,(B(p)-\lambda) W,\qquad
                   \|V\|+\|W\|\le C_\lambda .
\tag{8.7.39}
$$

 In fact $\beta_\lambda\circ B$ has no locally uniform zero limit after recentering. As in [Proposition 9.5.1(iii)](curves-graphs-and-singular-inner-functions.md#part-uniform-division-on-moving-levels-closure-and-examples), there exist $r<1,\eta>0$ such that each pseudohyperbolic disk of radius $r$ contains a point $y$ with $|\beta_\lambda(B(y))|\ge\eta$. Otherwise move the centers to zero with radii tending to one and thresholds to zero. For a disk centered at $x$ this gives, summing the zeros $b_i$ with multiplicity,

$$
\sum_i(1-|\beta_{b_i}(x)|^2)
         \le \frac{1+r}{1-r}\sum_i(1-|\beta_{b_i}(y)|^2)
         \le 2\frac{1+r}{1-r}\log(1/\eta).
$$

 Color the zeros by finitely many colors so that two of one color have pseudohyperbolic distance at least $1/2$. The bound controls the number of neighbors including repeated zeros, so the number of colors is uniform. In each group the separation products are bounded below since $-\log t\le C(1-t^2)$ for $t\ge1/2$.

For such a group let $U=\prod_i\beta_{b_i}$. Use the disk algebra interpolation functions $l_i$ of [Proposition 9.5.1(ii)](curves-graphs-and-singular-inner-functions.md#part-uniform-division-on-moving-levels-the-interpolation-lemma) with $\sum_i|l_i|\le C$, $l_i(b_j)=\delta_{ij}$. The construction there first uses bounded disk interpolation for signs, then dilation and finite correction, averaging against signs and squaring. For this group [(8.7.38)](#equation-exact-delays-for-blaschke-products-of-moving-exact-division-with-still-present) yields

$$
p-F\sum_i l_i(p)X_{b_i}
  =p\,U(p)\left[
    \left(\frac{1-\sum_i l_i}{U}\right)(p)
       +\sum_i \left(\frac{l_i}{\prod_{j\ne i}\beta_{b_j}}\right)(p)
                            Y_{b_i}\right].
$$

 The quotients are analytic in the disk algebra by the node equalities, and the bound on the absolute sum follows on the circle and hence throughout. If $p=FV+pU_1 W,\ p=FV'+pU_2 W'$, substitute the second into the last term of the first, giving the column $V+U_1 W V'$ and coefficient $W W'$ for $pU_1 U_2$. Thus all colors cost a common constant. Absorb the phase of the product and divide the coefficient by $1-\bar\lambda B(p)$ to obtain [(8.7.39)](#equation-exact-delays-for-blaschke-products-of-moving-exact-division-with-still-present-2).

Taking $\lambda=0$ and iterating $L$ times gives

<a id="equation-exact-delays-for-blaschke-products-of-moving-exact-division-with-still-present-3"></a>

$$
p=F V_++p B(p)^L H_+,\qquad
                  \|V_+\|+\|H_+\|\le C .
\tag{8.7.40}
$$

 We will improve $\|H_+\|$ in [Lemma 8.7.3(iv)](#part-exact-delays-for-blaschke-products-of-sharp-coefficient-on-the-range-of-the-moving-power). Nothing in this argument cancels $p$.

<a id="part-exact-delays-for-blaschke-products-of-the-exact-zeroth-branch"></a>

#### (iii) The exact zeroth branch

For $k\ge1$, use $p^k=F X+p^{Mk}Y$ at uniform cost by the coordinate transfers of [(26.1.21)](ordered-weights-and-exponents.md#equation-exponential-weights-at-many-ordered-cuts-results) with fixed ratio $M$. At $s=1$ take $\|Y\|\le1+\xi$ by using sufficiently small slack on each axis. Multiplying by $B(p)$, then using [(8.7.40)](#equation-exact-delays-for-blaschke-products-of-moving-exact-division-with-still-present-3), gives the explicit solution

$$
G=B(p)X+p^{Mk-1} B(p)Y V_+,\qquad
                     H=Y H_+ .
$$

 Here and below adjust the two slacks downwards when needed for [(8.7.36)](#equation-exact-delays-for-blaschke-products-of-moving-a-class-and-a-criterion-3).

Let $k=0,\ I=B(p)$. Write

$$
p(1-q)=F X_0,\qquad q=p Y_0
$$

 using [(8.7.38)](#equation-exact-delays-for-blaschke-products-of-moving-exact-division-with-still-present) at zero. Define $a_0=B(0)^{-L}$ if $B(0)\ne0$, and $a_0=0$ if $B(0)=0$. The disk algebra function

$$
J(u)=\frac{B(u)-a_0 B(u)^M}{u}
$$

 has a removable singularity and norm at most $1+|a_0|$. Let $g_0,g_1$ be analytic on a disk of radius greater than the bound for $\|q\|$, with $g_0+g_1=1,\ g_1(0)=0,\ g_0(1)=0$. Write $g_0(v)=(1-v)L_0(v),\ g_1(v)=v L_1(v)$. Then take

<a id="equation-exact-delays-for-blaschke-products-of-moving-the-exact-zeroth-branch"></a>

$$
\begin{aligned}
 H&=a_0 g_0(q)+g_1(q)H_+,\\
 G&=L_0(q)J(p)X_0+L_1(q)Y_0 B(p)V_+ .
 \end{aligned}
\tag{8.7.41}
$$

 Indeed the first term of $I-I^M H$ after splitting by the weights is $g_0(q)pJ(p)$. The second is $L_1(q)Y_0 B(p)p(1-B(p)^L H_+)$. This proves the identity. Taking $g_1(v)=v$ proves [(8.7.35)](#equation-exact-delays-for-blaschke-products-of-moving-a-class-and-a-criterion-2). A refinement for one-axis powers at $s>1$ uses any $S>s$, with $\|Y_0\|<S$ by [(26.1.21)](ordered-weights-and-exponents.md#equation-exponential-weights-at-many-ordered-cuts-results). Set $g_0(v)=(1-v)/(1-v/S^2)$, of norm at most $S$ on $|v|\le S$ by the disk automorphism formula. Thus for $k=0$

$$
\|H\|\le S |a_0|+C_S,\qquad
                       \|G\|\le C_S A_0(B,0).
$$

For $s=1$, given any $\tau>0$ one can choose $\xi>0$ so that $\|q\|\le1+\xi$ and

$$
\sup_{|v|\le1+\xi}(|g_0(v)|+|g_1(v)|)\le1+\tau .
$$

 For example take

$$
g_1(v)=\frac{(1-r v)^{-a}-1}{(1-r)^{-a}-1}
$$

 with $0<a<1$ small, $0<r<1$ close to one, in that order. On $|v|\le1$ the ratio $(1-r)^a(1-rv)^{-a}$ has modulus at most one and argument of magnitude at most $a\pi/2$. It lies uniformly close to the segment $[0,1]$, and the additional affine adjustment in $g_1$ costs $o(1)$ as $r\uparrow1$ for fixed $a$. Use strict slack, then continuity to choose $\xi$, also requiring $r(1+\xi)<1$. The divided factors $L_i$ have fixed finite norms on this larger disk. With $\|H_+\|\le d^{-L}+\tau$ from the next section, [(8.7.41)](#equation-exact-delays-for-blaschke-products-of-moving-the-exact-zeroth-branch) now proves [(8.7.36)](#equation-exact-delays-for-blaschke-products-of-moving-a-class-and-a-criterion-3) for sufficiently small $\tau$. The bound on the first block may depend on the fixed family and tolerance.

<a id="part-exact-delays-for-blaschke-products-of-sharp-coefficient-on-the-range-of-the-moving-power"></a>

#### (iv) Sharp coefficient on the range of the moving power

Assume $s=1$. We establish [(8.7.40)](#equation-exact-delays-for-blaschke-products-of-moving-exact-division-with-still-present-3) with $\|H_+\|\le d^{-L}+\tau$ for arbitrary $\tau>0$. In the analytic closures of the bidisk algebra for regular torus probabilities, use singular sequences of bounded vectors with $\|M_F^*x\|\to0$. Regular means the densities are bounded above and below by positive constants for each individual test. Then

<a id="equation-exact-delays-for-blaschke-products-of-moving-sharp-coefficient-on-the-range-of"></a>

$$
\|M_p^* x\|^2\le d^{-2L}
                      \|M_{p B(p)^L}^* x\|^2+o(1).
\tag{8.7.42}
$$

 Indeed take a free Hilbert space ultraproduct along any putative violation and restrict to the common singular space $\mathcal K=\ker(M_F^*)_{\mathcal U}$. Adjoints of uniformly bounded analytic multipliers preserve it by commutation. Denote their conjugate-linear representation by $\pi$. By [Proposition 36.2.3(ii)](normal-actions-at-the-slice-threshold.md#part-moving-monomial-actions-and-delayed-slices-normality-of-all-disk-functions-of-the-moving-inner-function)–[Proposition 36.2.3(iii)](normal-actions-at-the-slice-threshold.md#part-moving-monomial-actions-and-delayed-slices-application-at-unchanged-gap), [(36.2.12)](normal-actions-at-the-slice-threshold.md#equation-moving-monomial-actions-and-delayed-slices) for these monomials implies that $T=\pi(p)$ is zero on one summand and unitary on the other, $\mathcal E$. That summand is reducing for the adjoint actions. The actions of all moving disk algebra contractions of $p$, in particular $R=\pi(B(p))$, are normal there. These applications are on the original parent singular spaces. Regularity provides the pure shift model as in [Proposition 36.2.3](normal-actions-at-the-slice-threshold.md#proposition-moving-monomial-actions-and-delayed-slices).

For each **fixed** $|\lambda|<d$, applying [(8.7.39)](#equation-exact-delays-for-blaschke-products-of-moving-exact-division-with-still-present-2) to adjoints on $\mathcal K$ gives $T=T(R-\bar\lambda)\pi(W)$, since $V$ is uniformly bounded. On $\mathcal E$ this makes $R-\bar\lambda$ invertible by commutation. Thus $\sigma(R|_{\mathcal E})\subset\{|v|\ge d\}$. No simultaneous bound as $|\lambda|\uparrow d$ is required. By normality $\|R^L T x\|\ge d^L\|T x\|$, proving [(8.7.42)](#equation-exact-delays-for-blaschke-products-of-moving-sharp-coefficient-on-the-range-of).

For clarity the passage from [(8.7.42)](#equation-exact-delays-for-blaschke-products-of-moving-sharp-coefficient-on-the-range-of) to an exact algebra lift has two steps. For each $e>0$, there is $K_e<\infty$ so that, writing $D=p B(p)^L$, one has

$$
M_pM_p^*\le K_e^2 M_FM_F^*
                     +d^{-2L}M_D M_D^*+e^2\,1
$$

 uniformly over regular laws. Otherwise use violating unit vectors with budgets tending to infinity and contradict [(8.7.42)](#equation-exact-delays-for-blaschke-products-of-moving-sharp-coefficient-on-the-range-of). Write the right side as $C C^*$ using the three scaled blocks. The vector $C^*(C C^*)^{-1}M_p1$ has norm at most one by the inequality. Approximating in the analytic closure by algebra functions, with all approximation error returned to the last block, gives infimum at most one for the integral of

$$
|V|^2/K_e^2+d^{2L}|Y|^2+|E|^2/e^2,\qquad p=FV+D Y+E .
$$

 For arbitrary laws use [Proposition 36.2.3(i)](normal-actions-at-the-slice-threshold.md#part-moving-monomial-actions-and-delayed-slices-a-delayed-coefficient) and [Proposition 36.2.4(i)](normal-actions-at-the-slice-threshold.md#part-recursive-inner-tests-and-an-exactness-an-equivalence-for-a-whole-family). With the data fixed, convolve by a probability density supported in a shrinking neighborhood of the identity, adding a vanishing positive Haar part. Some rotation in that neighborhood attains integrated cost at most $1+o(1)$ against the original law by averaging. Rotating back the data changes the equation by $o(1)$ in the second norm by uniform continuity and the integrated budgets. Return that difference to $E$, proving the same infimum for every law. The convex set of continuous majorants of these costs is upward closed. Separation from the open set strictly below $1+e$ would give a positive probability contradicting those infima. Consequently one algebra identity has pointwise cost at most $1+e$.

Finally use $p=F X_0+p^2 Y_0$ with fixed uniform bounds. Put $Z=B(p)^L Y$. Then

$$
p(1-Z)=F X_0(1-Z)+pY_0(FV+E).
$$

 Move $pY_0 E$ to the left and divide by $1-Y_0 E$. Since $\|E\|\le e\sqrt{1+e}$ and the bound for $Y_0$ precedes $e$, the new last coefficient is $Y/(1-Y_0E)$ with norm at most $d^{-L}+\tau$ for $e$ sufficiently small. This completes [(8.7.40)](#equation-exact-delays-for-blaschke-products-of-moving-exact-division-with-still-present-3) at the sharp upper bound. Simply discarding the additive error in [(8.7.42)](#equation-exact-delays-for-blaschke-products-of-moving-sharp-coefficient-on-the-range-of) would be invalid.

<a id="part-exact-delays-for-blaschke-products-of-necessity-and-checks"></a>

#### (v) Necessity and checks

Assume failure of the uniform inverse bound. For any subfamily permitting a nonzero constant $c$ as a locally uniform limit of $I_j\circ\alpha_j$ on one axis, the limiting last-coefficient bound is at least $|c|^{-L}$. In fact a smaller common bound with finite common column budget would give after composition and Montel limits for every fixed parent

$$
c=F G+c^M H.
$$

 Use the parent precomposed by the inverse automorphism in the varying equations. Now $\|c^L H\|<1$ with uniform slack, so $G/[c(1-c^L H)]$ is a common bounded holomorphic inverse. Dilation and correction uses uniform continuity of each individual parent, increasing the bound by at most a factor two, a contradiction. The same argument gives a lower bound $|c|^{-L}-1$ for any common column budget alone, since $\|H\|\le1+\|G\|$ by the torus modulus of $I$.

For $k=0$ every nonzero $B(0)$ occurs by fixing $B$ and taking $p=z^n,\ n\to\infty$. Every $c\in\mathcal C$ occurs by taking $p=z$. For $k\ge1$ one can use just $k=1,\ p=z$ to obtain a constant of modulus $|c|$ for each $c\in\mathcal C$. Indeed, given $B_j\circ\alpha_j\to c$, first compose also on the right by a fixed automorphism $\gamma_i$ tending to a boundary point as $i\to\infty$. If $\alpha_j$ itself has a boundary constant limit on a subsequence, the additional composition is unnecessary. Otherwise pass to a subsequence converging to a disk automorphism $\alpha$, using compactness of its parameter and phase. Choose $j(i)$ sufficiently large for $B_{j(i)}\circ\alpha_{j(i)}\circ\gamma_i$ to approximate $c$ and $\alpha_{j(i)}\circ\gamma_i$ to approximate $\alpha\circ\gamma_i$ to $1/i$ on the disk of radius $1-1/i$. The latter maps converge to a unimodular constant. This gives the desired modulus for the normalized limits of $z B_j(z)$. These lower bounds and [(8.7.36)](#equation-exact-delays-for-blaschke-products-of-moving-a-class-and-a-criterion-3) prove the formulas of [Lemma 8.7.3(i)](#part-exact-delays-for-blaschke-products-of-a-class-and-a-criterion).

Two examples specify the scope.

- With all $B=\beta_b$ one has $d=1$. For $I=\beta_b(z^n)$, $b\ne0$, the upper column cost is $C|b|^{1-M}$ without assuming $s=1$. Under failure the lower bound for any common column budget over $n$ is $|b|^{1-M}-1$. At $s=1$ the last coefficient can simultaneously have norm at most $(1+\epsilon)|b|^{1-M}$ at that order of column cost with a constant depending on $\epsilon$. At $b=0$ both costs are bounded. Inserting even one preceding factor $z^n$ gives bounded costs for all shifts together. This distinction is consistent with [(36.2.21)](normal-actions-at-the-slice-threshold.md#equation-recursive-inner-tests-and-an-exactness-obstruction-a-quantitative-separation-of-the-two-2).

- For $B_j(u)=\beta_{1/2}(u^j)$ one has $d=1/2$. Indeed the only possible constant limits of powers of automorphisms have modulus zero or one. At the origin their hyperbolically normalized derivative is

  $$
  \frac{j r^{j-1}(1-r^2)}{1-r^{2j}}\ge r^j,\qquad
                         r=|\alpha(0)| ,
  $$

   so convergence to an interior constant forces the value to tend to zero. The value zero is obtained using the identity and $j\to\infty$. Thus $I=z^{kn}\beta_{1/2}(z^{nj})$ admits an exact degree-independent lift uniformly in $j,n,k$. Even in the subfamily $k\ge1$ the sharp last bound at $s=1$ under failure is $2^{M-1}$. In particular preceding powers do not always yield a near-unit last coefficient.

The same diagonal composition gives an independent test of [(8.7.40)](#equation-exact-delays-for-blaschke-products-of-moving-exact-division-with-still-present-3). Under failure, [(8.7.34)](#equation-exact-delays-for-blaschke-products-of-moving-a-class-and-a-criterion) is **necessary and sufficient** for uniform finite costs in [(8.7.40)](#equation-exact-delays-for-blaschke-products-of-moving-exact-division-with-still-present-3) as $B,p$ vary independently. Sufficiency is [Lemma 8.7.3(ii)](#part-exact-delays-for-blaschke-products-of-exact-division-with-still-present). For necessity take $p=z$, and make its limit a unimodular constant $\zeta$ while $B_j\circ\alpha_j\to c$ as above, allowing $c=0$. One gets $\zeta=F V+\zeta c^L H_+$ in the limit. At $c=0$ this implies uniform division. Otherwise the lower bound for the last coefficient is $|c|^{-L}$. This also verifies sharpness of [Lemma 8.7.3(iv)](#part-exact-delays-for-blaschke-products-of-sharp-coefficient-on-the-range-of-the-moving-power). This necessity concerns the lift of $p$, and cannot be imposed merely because the target $I$ has a factor $p$.

<a id="part-exact-delays-for-blaschke-products-of-a-test-for-sharpening-a-given-exact-lift"></a>

#### (vi) A test for sharpening a given exact lift

Here is a separate consequence for an arbitrary nonempty family $\mathscr I$ of one-axis nonconstant finite Blaschke products, with $s=1$ under failure. Assume **some** uniform finite costs in $I=F X+I^2 Y$, with the same class of parents as above. Put

$$
D_*=\inf\{|c|: c\ne0,\ I_j\circ\alpha_j\longrightarrow c
       \text{ locally uniformly},\
       I_j\in\mathscr I,\ \alpha_j\in{\rm Aut}(\mathbb D)\}.
$$

 Then $D_*>0$ and for each fixed $M\ge2$

<a id="equation-exact-delays-for-blaschke-products-of-moving-a-test-for-sharpening-a-given"></a>

$$
\lim_{K\to\infty}\sup_{F,I\in\mathscr I}
      \inf_{\substack{I=FG+I^M H\\ \|G\|\le K}}\|H\|
                       =D_*^{1-M}.
\tag{8.7.43}
$$

 Here $F$ ranges over parents independently of $I$. The lower bound and positivity follow from [Lemma 8.7.3(v)](#part-exact-delays-for-blaschke-products-of-necessity-and-checks), first using $M=2$ for positivity. For the upper bound apply [(36.1.10)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all-4) and the packing argument immediately following it to the disk substitutions $I,I^M$ in the coordinate shift. For every sequence of regular unit singular tests the two squared adjoint norms are the integrals of $|I|^2,|I|^{2M}$, up to $o(1)$, against the same derivative energy of total mass at most one. The mass outside the preimage by $I$ of any fixed neighborhood of the compact set of constant limits tends to zero. Indeed recentering outside that neighborhood gives a fixed positive lower bound on the integral of $|I'|^2$ on a disk of fixed pseudohyperbolic radius by normal families. Choosing one point per bad Whitney box then gives a packed set by the Carleson bound on $(1-|z|^2)|I'|^2dA$, as in [Proposition 36.1.1](normal-actions-at-the-slice-threshold.md#proposition-frequency-projections-on-approximate-null-vectors) after [(36.1.10)](normal-actions-at-the-slice-threshold.md#equation-frequency-projections-on-approximate-null-vectors-a-maximal-estimate-and-an-all-4). On the constant limits, including zero,

$$
|c|^2-D_*^{2-2M}|c|^{2M}\le0 .
$$

 Shrink the fixed neighborhoods after the sequence limit. This proves [(8.7.42)](#equation-exact-delays-for-blaschke-products-of-moving-sharp-coefficient-on-the-range-of) with $I,I^M,D_*$ in place of $p,p B(p)^L,d$. Apply the two steps after [(8.7.42)](#equation-exact-delays-for-blaschke-products-of-moving-sharp-coefficient-on-the-range-of), using the assumed lift of $I$ at doubled powers for exact correction. This proves [(8.7.43)](#equation-exact-delays-for-blaschke-products-of-moving-a-test-for-sharpening-a-given).

The exact lift hypothesis is essential to this method. The sequence $I_j=\beta_{1/j}(z^{N_j})$ from [(36.2.21)](normal-actions-at-the-slice-threshold.md#equation-recursive-inner-tests-and-an-exactness-obstruction-a-quantitative-separation-of-the-two-2) under failure has $D_*=1$, yet no common doubling budget. Indeed a constant limit along $j\to\infty$ is a limit of powers of automorphisms since the shift tends uniformly to the identity, and for bounded $j$ use bounded degree. Thus no interior nonzero constant occurs. The criterion in [(8.7.37)](#equation-exact-delays-for-blaschke-products-of-moving-a-class-and-a-criterion-4) detects the nonzero values at zero even when those values themselves tend to zero. The unrestricted theorem remains open.

<a id="section-crossing-the-two-coordinates"></a>

## 8.8. Crossing the two coordinates

Simply multiplying two residuals gives a bound in terms of the square of the slice coefficient $s$. For $s>1$, joint saturation is excluded in the settings below. A degree-independent gain **after** taking the budget limit is distinguished from a uniform estimate with two growing delays **before** that limit. In the latter estimate the target also contains preceding powers.

<a id="proposition-a-strict-loss-bound-for-crossing-a-graph"></a>

### Proposition 8.8.1. A strict loss bound for crossing a graph (conditional)

This excludes the hypothesis [(2.9.16)](duality-and-the-slice-norm.md#equation-simultaneous-extremality-for-the-two-coordinates). It does not exclude $S_z>1$. We work at the original gap and length, with no enlargement of the parent.

Let $A=A(\mathbb D^2)$, $F\in A^{1\times m}$, $\delta\le |F|\le1$ throughout the closed bidisk. Use the residual and quadratic coefficients from [(9.6.14)](curves-graphs-and-singular-inner-functions.md#equation-a-graph-residual-in-terms-of-the-any-family-of-ideals-including-the). Let $D$ be fixed, $p=p(z)$ any finite Blaschke product of degree between one and $D$, and $a$ any disk algebra contraction. Set

$$
I=p A,\qquad J=\overline{(w-a(z))A},\qquad L=pJ .
$$

 These are closed ideals, since $p$ is inner. Use the entire family of $L$ above as the constraint on the residual. If $s=S_z>1$, write $r=1/s,\ d=\sqrt{1-r^2}$. There exists $t_0=t_0(m,\delta,D,r)>0$ such that

<a id="equation-a-strict-loss-bound-for-crossing-a"></a>

$$
\boxed{\quad s\le S_{\{L\}}\le
       \frac{s^2}{\sqrt{1+t_0^2}}<s^2,\qquad
 B_{\{L\}}^2\le1-r^4(1+t_0^2)<1-r^4 .\quad}
\tag{8.8.1}
$$

 In particular this holds for $zw A$ alone with $D=1$. The limiting coefficient for the product cannot equal the product of the two individual limiting coefficients when $s>1$. In contrast, when $s=1$ the product coefficient is one by multiplication and the inclusion of ideals.

<a id="part-a-strict-loss-bound-for-crossing-a-finite-dimensional-estimate-in-a-disk-shift"></a>

#### (i) A finite-dimensional estimate in a disk shift

For any probability $\sigma$ on the torus, write $\mathcal H=\overline A^{L^2(\sigma)}$, $Z=M_z$ and $W=\ker Z^*$. In the pure part $H^2(W)$ of $Z$, let $E\subset W$ have dimension at most $D$. For $y$ in $H^2(E)$ one has

<a id="equation-a-strict-loss-bound-for-crossing-a-a-finite-dimensional-estimate-in-a"></a>

$$
\|M_F^* y\|\ge C_D^{-1}\|y\|,\qquad
                            C_D=C(D,m,\delta)<\infty .
\tag{8.8.2}
$$

 Indeed compress multipliers to the pure part, a contractive homomorphism since the unitary part is invariant under all multipliers. Denote the operator-valued analytic symbols in the shift model by $A_g(t)$. For each $t\in\mathbb D$ a disk algebra inverse of $F(t,w)$ with norm at most $C_{m,\delta}$ exists by disk corona and dilation with correction. Its product with $F$ differs from one by a multiple of $z-t$, by division in the algebra at this fixed $t$. Evaluation gives $A_F(t)A_G(t)=1$ for that inverse. Thus $P_E A_F(t)$ has adjoint bounded below uniformly on $E$, at every $t$.

The disk matrix corona estimate of Treil and Wick, Theorem 0.1, pp. 4–5 [[46]](../references.md#ref-treil-wick) at exponent two supplies a solution of $P_E A_F f=y$ with $\|f\|\le C_D\|y\|$. Its input space may be infinite dimensional. Decrease the pointwise lower bound if necessary for the theorem's normalization. Pair with $y$ to get [(8.8.2)](#equation-a-strict-loss-bound-for-crossing-a-a-finite-dimensional-estimate-in-a). Hence any unit singular sequence $x$, meaning $\|M_F^*x\|\to0$, has

<a id="equation-a-strict-loss-bound-for-crossing-a-a-finite-dimensional-estimate-in-a-2"></a>

$$
\liminf\operatorname{dist}(x,H^2(E))
                    \ \ge c_D=(1+C_D^2)^{-1/2}.
\tag{8.8.3}
$$

 Use the orthogonal projection of $x$ and contractivity. The subspaces and probabilities can move with the sequence.

In particular [(8.8.3)](#equation-a-strict-loss-bound-for-crossing-a-a-finite-dimensional-estimate-in-a-2) applies to all disk profiles $f(z)e$ with $e\in\ker M_p^*$ for the same $p$ as in the theorem. The unitary part of $Z$ gives no contribution to this kernel, since multiplication by a finite Blaschke product there is unitary. On the pure part the kernel is $(H^2\ominus p H^2)\otimes W$, and the scalar model space has dimension $\deg p$. The latter follows successively from a single Blaschke factor and the orthogonal decomposition for a product of inner functions. Expanding $e$ in that finite basis gives at most $D$ coefficient vectors in $W$. Take their span for $E$. No dimension bound on $W$ is used.

<a id="part-a-strict-loss-bound-for-crossing-projections-from-the-three-constraints"></a>

#### (ii) Projections from the three constraints

Use $P_I,P_J,P_L$ for projection onto the respective $L^2(\sigma)$ closures of the ideals, and $Q_I=1-P_I$, $Q_J=1-P_J$. With $U=M_p,\ T=U^*$,

<a id="equation-a-strict-loss-bound-for-crossing-a-projections-from-the-three-constraints"></a>

$$
P_I=UT,\qquad P_L=U P_J T.
\tag{8.8.4}
$$

 Consider an arbitrary unit singular sequence, passing to a subsequence with limits

$$
\alpha=\lim\|Tx\|,\qquad \beta=\lim\|P_Jx\|,
                \qquad \gamma=\lim\|P_L x\|.
$$

 The single-ideal costs are at most $s$ by [(9.6.35)](curves-graphs-and-singular-inner-functions.md#equation-sharp-residual-and-weighted-coefficients-on-finite), using constant graphs for $I$ with the variables exchanged. Indeed the Blaschke denominators are units for the individual ideals, regardless of their separate norms. Choose Schur functions

<a id="equation-a-strict-loss-bound-for-crossing-a-projections-from-the-three-constraints-2"></a>

$$
H=r_j(1-FG_1)\in I,\qquad K=r_j(1-FG_2)\in J,
                    \qquad r_j\to r,
\tag{8.8.5}
$$

 with column budgets increasing sufficiently slowly that their products with the singular errors tend to zero. Thus $M_H^*$ and $M_K^*$ act as $r$ up to $o(1)$ on both $x$ and $Tx$, using commutation. The letters $H,K$ here denote scalar functions, not Hilbert spaces.

We have

<a id="equation-a-strict-loss-bound-for-crossing-a-projections-from-the-three-constraints-3"></a>

$$
\alpha,\beta\ge r,\qquad
                 \gamma\ge r\max\{\alpha,\beta\}.
\tag{8.8.6}
$$

 The first bounds follow from the individual projections. For the second, $M_H$ maps the closure of $J$ into that of $L$, with norm at most one. Thus $\|P_J M_H^*x\|\le\|P_L x\|$. Exchange $H,J$ with $K,I$ for the other bound. This avoids any commutation assumption on the two projections.

Put $t=(\gamma^2/r^4-1)^{1/2}$ and $y=(H/p)x$. The quotient is in the Schur ball since $p$ is inner. All estimates in the next display are limsup bounds:

<a id="equation-a-strict-loss-bound-for-crossing-a-projections-from-the-three-constraints-4"></a>

$$
\begin{aligned}
 \|y-Tx/r\| &\le t,\\
 \|Q_I x-(1-rH)x\|,\quad\|Q_J x-(1-rK)x\|&\le r t,\\
 \|Q_J (Tx/r)-(1-rK)Tx/r\|&\le r t .
 \end{aligned}
\tag{8.8.7}
$$

 For the first, $\langle y,Tx\rangle=\langle Hx,x\rangle \to r$ and $\|y\|\le1$, so the upper bound squared is $\alpha^2/r^2-1\le t^2$. For the second line expand $\|P_I x-rHx\|^2$ and its $J$ version. The upper bounds are $\alpha^2-r^2$ and $\beta^2-r^2$. For the last one, use $K Tx$ in the closure of $J$ and $\langle K Tx,Tx\rangle=r\|Tx\|^2+o(1)$. The squared upper bound is $\gamma^2/r^2-\alpha^2\le r^2 t^2$.

<a id="part-a-strict-loss-bound-for-crossing-freezing-just-one-factor-on-the-graph"></a>

#### (iii) Freezing just one factor on the graph

Let $b(z)=(H/p)(z,a(z))$, a disk algebra contraction. The difference $H/p-b$ belongs to $J$, by polynomial approximation and subtraction of each polynomial trace. Write $u=Q_J x$. Then, exactly,

$$
Q_J y=Q_J b u .
$$

 By [(8.8.7)](#equation-a-strict-loss-bound-for-crossing-a-projections-from-the-three-constraints-4) and $\|u\|\le d+o(1)$,

<a id="equation-a-strict-loss-bound-for-crossing-a-freezing-just-one-factor-on-the"></a>

$$
\begin{aligned}
 \limsup\|b u-Q_J y\|^2
 &\le\limsup(\|u\|^2-\|Q_J y\|^2)
                \le r^2t^2+2dt .
 \end{aligned}
\tag{8.8.8}
$$

 Indeed $\|Q_J y\|\ge\|Q_J Tx/r\|-\|y-Tx/r\|$, with the first norm tending to $\sqrt{(\alpha^2-\gamma^2)/r^2}\ge\sqrt{(d^2-r^2 t^2)_+}$. Squaring the positive part gives [(8.8.8)](#equation-a-strict-loss-bound-for-crossing-a-freezing-just-one-factor-on-the).

The operator $Q_J-(1-rK)=r M_K-P_J$ has norm at most $1+r$, so [(8.8.7)](#equation-a-strict-loss-bound-for-crossing-a-projections-from-the-three-constraints-4) gives $\limsup\|Q_J y-(1-rK)y\|\le(1+2r)t$. Use [(8.8.8)](#equation-a-strict-loss-bound-for-crossing-a-freezing-just-one-factor-on-the) and $u=(1-rK)x$ up to error $rt$ in limsup. Since $|1-rK|\ge1-r$,

<a id="equation-a-strict-loss-bound-for-crossing-a-freezing-just-one-factor-on-the-2"></a>

$$
(1-r)\limsup\|y-bx\|
                    \le (1+3r)t+\sqrt{r^2t^2+2dt}.
\tag{8.8.9}
$$

 Thus $x$ approximates the disk profile $(1-r p b)^{-1}Q_I x$. More precisely, [(8.8.7)](#equation-a-strict-loss-bound-for-crossing-a-projections-from-the-three-constraints-4),[(8.8.9)](#equation-a-strict-loss-bound-for-crossing-a-freezing-just-one-factor-on-the-2) and [(8.8.3)](#equation-a-strict-loss-bound-for-crossing-a-a-finite-dimensional-estimate-in-a-2) give

<a id="equation-a-strict-loss-bound-for-crossing-a-freezing-just-one-factor-on-the-3"></a>

$$
c_D(1-r)^2/r
                  \le (2+2r)t+\sqrt{r^2t^2+2dt}
                  \le (2+3r)t+\sqrt{2dt}.
\tag{8.8.10}
$$

 To see the first inequality, multiply the profile error by $1-rpb$, and bound its norm by the sum of the second-line $I$ error of [(8.8.7)](#equation-a-strict-loss-bound-for-crossing-a-projections-from-the-three-constraints-4) and $r\|y-bx\|$. The profile lies in the subspace for [(8.8.3)](#equation-a-strict-loss-bound-for-crossing-a-a-finite-dimensional-estimate-in-a-2) since $Q_I x\in\ker T$. In particular the zero-loss comparison $t=0$ is impossible.

Take $t_0$ to be the positive root of $(2+3r)t_0+\sqrt{2dt_0}=c_D(1-r)^2/r$. All singular sequences obey $\liminf\|P_L x\|\ge r^2\sqrt{1+t_0^2}$, by taking a subsequence realizing the lower limit first. Apply [(9.6.14)](curves-graphs-and-singular-inner-functions.md#equation-a-graph-residual-in-terms-of-the-any-family-of-ideals-including-the) to conclude [(8.8.1)](#equation-a-strict-loss-bound-for-crossing-a), with the lower bound $s$ also following from the inclusion of the instance $zw A\subset z A$.

The argument gives a strict gap in the product estimate at the **same** length and lower bound. As $r\uparrow1$ the displayed gain tends to zero. It cannot by itself rule out $s=1$ under failure, or give $B_z=0$.

<a id="proposition-strict-loss-for-crossing-several-moving-graphs"></a>

### Proposition 8.8.2. Strict loss for crossing several moving graphs (conditional)

We strengthen [Proposition 8.8.1](#proposition-a-strict-loss-bound-for-crossing-a-graph). Fix $D,b\ge1$, row length $m$, and bidisk gap $\delta\le|F|\le1$. Let $p(z)$ be any finite Blaschke product of positive degree at most $D$, and take arbitrary disk algebra contractions $a_i(z)$. Use

$$
I=p A,\qquad
       J=\overline{\big(\prod_{i=1}^b(w-a_i(z))\big)A},
       \qquad L=pJ,\qquad A=A(\mathbb D^2).
$$

 The graphs may repeat, approach the boundary, or approach one another without any rate restriction. With $s=S_z>1$, the family of all these ideals satisfies

<a id="equation-strict-loss-for-crossing-several-moving-graphs"></a>

$$
\boxed{\,S_{\{L\}}<s^2\,}.
\tag{8.8.11}
$$

 In particular this holds uniformly for any product of two one-variable Blaschke products of bounded degrees. The proof here gives no numerical improvement uniform in the two degrees. Use [(9.6.14)](curves-graphs-and-singular-inner-functions.md#equation-a-graph-residual-in-terms-of-the-any-family-of-ideals-including-the) to get $B_{\{L\}}^2<1-s^{-4}$ as well.

<a id="part-strict-loss-for-crossing-several-moving-consequences-of-hypothetical-saturation"></a>

#### (i) Consequences of hypothetical saturation

Product residuals give the upper bound $s^2$ by [(9.6.35)](curves-graphs-and-singular-inner-functions.md#equation-sharp-residual-and-weighted-coefficients-on-finite). Suppose equality. Write $r=1/s,\ d=\sqrt{1-r^2}$. By [(9.6.14)](curves-graphs-and-singular-inner-functions.md#equation-a-graph-residual-in-terms-of-the-any-family-of-ideals-including-the) take a sequence of probabilities $\sigma$ and unit singular vectors $x$ in the analytic closure with $\|P_L x\|\to r^2$, where $P_L$ projects onto the Hilbert closure of $L$. The infimum over sequences can be realized by diagonal selection since each norm and the adjoint error are ordinary real numbers.

An identically unimodular graph $a_i=\xi$ can be dropped here. The indicator of $w=\xi$ acts as a reducing projection for multiplication on the analytic closure, by the strong limit of $((1+\bar\xi w)/2)^n$. Its mass under $|x|^2\sigma$ is $o(1)$, even for moving $\xi$. Indeed use the bounded disk inverse of $F(z,\xi)$ times this indicator applied to $x$, and pair the product by $F$ with $x$. The closure of $(w-\xi)J_0$ for a remaining ideal $J_0$ is its Hilbert closure off that atom. For the reverse inclusion multiply by $(w-\xi)/(t w-\xi)$ as $t\uparrow1$, using bounded convergence. Apply also to $p J_0$. Thus deletion does not affect the limiting projection norm. If no graphs remain, $\|P_Ix\|\ge r-o(1)>r^2+o(1)$. Pass to a subsequence with fixed positive numbers of remaining graphs and roots, using $b$ for this graph count.

Use the notation $U=M_p,\ T=U^*,\ Q=1-P$ with subscripts for ideals. Equations [(8.8.4)](#equation-a-strict-loss-bound-for-crossing-a-projections-from-the-three-constraints)–[(8.8.7)](#equation-a-strict-loss-bound-for-crossing-a-projections-from-the-three-constraints-4) apply without change, since the costs of $I,J$ are at most $s$. In particular

$$
\|Tx\|\to r,\quad\|P_Jx\|\to r,\quad\|P_JTx\|\to r^2.
$$

 Use Schur functions $H\in I,\ K\in J$ as in [(8.8.5)](#equation-a-strict-loss-bound-for-crossing-a-projections-from-the-three-constraints-2). Put $A_1=H/p,\ e=Q_I x,\ u=Q_J x,\ v=Q_J(A_1x)$. Then

<a id="equation-strict-loss-for-crossing-several-moving-graphs-consequences-of-hypothetical-saturation"></a>

$$
\begin{gathered}
      e=(1-rH)x+o(1),\qquad u=(1-rK)x+o(1),\\
      A_1x=Tx/r+o(1),\qquad
      v=Q_J A_1 u=A_1 u+o(1),\qquad
      \|e\|,\|u\|,\|v\|\longrightarrow d.
 \end{gathered}
\tag{8.8.12}
$$

 Indeed the last equality of vectors follows from [(8.8.7)](#equation-a-strict-loss-bound-for-crossing-a-projections-from-the-three-constraints-4) applied to $Tx/r$, or by compression of the contraction $A_1$ with no limiting loss. All vector errors are in the actual Hilbert norms. Thus $e,u,x$ have mutually comparable squared densities up to errors tending to zero in total variation. The density of $v$ is dominated in the same sense. Also $|u|^2\sigma$ annihilates $J$, since $u\perp\overline J$ and $J u\subset\overline J$ in the Hilbert space.

<a id="part-strict-loss-for-crossing-several-moving-choice-of-the-second-coordinate"></a>

#### (ii) Choice of the second coordinate

Let $\lambda_k$, $1\le k\le d_0\le D$, be the zeros of $p$, counted with multiplicity. For every $f\in Q_I\mathcal H$ the first marginal of $|f|^2\sigma$ obeys

<a id="equation-strict-loss-for-crossing-several-moving-graphs-choice-of-the-second-coordinate"></a>

$$
(|f|^2\sigma)_z\le
           \|f\|^2 R(z)\,dm(z),\qquad R=\sum_k P_{\lambda_k}.
\tag{8.8.13}
$$

 In the $z$-Wold model the scalar basis for $H^2\ominus pH^2$ consists of the normalized reproducing kernels of the zeros multiplied by the preceding Blaschke factors. This follows by the successive product decomposition in [(8.8.3)](#equation-a-strict-loss-bound-for-crossing-a-a-finite-dimensional-estimate-in-a-2). Their squared boundary moduli are the Poisson kernels. Apply Cauchy–Schwarz to the vector coefficients. The boundary norm density in this model gives the actual first marginal by comparison against all powers of $z$ and their conjugates. In particular [(8.8.12)](#equation-strict-loss-for-crossing-several-moving-graphs-consequences-of-hypothetical-saturation) implies $(|u|^2\sigma)_z\le C R\,dm+o_{\rm TV}(1)$ in the sense of upper bounds on integrals of nonnegative contractions.

Use the list of centers $c_{ik}=a_i(\lambda_k)\in\mathbb D$ with repetitions, enumerated as $c_l,\ 1\le l\le M=b d_0$. For $\phi_l(w)=(w-c_l)/(1-\bar c_l w)$ pass to a subsequence with every $\phi_l(c_j)$ convergent in the closed disk. Let $E_l$ be the finite set of its boundary limits over $j$, and $\psi_l(t)=\prod_{\xi\in E_l}\big((1-\bar\xi t)/2\big)$, where the factor $1/2$ is used once per factor, and the empty product is one. On some subsequence for one $l$,

<a id="equation-strict-loss-for-crossing-several-moving-graphs-choice-of-the-second-coordinate-2"></a>

$$
\liminf\|\psi_l(\phi_l(w))x\|>0 .
\tag{8.8.14}
$$

Here is the argument if every such norm tends to zero. All $E_l$ must be nonempty. For fixed $0<\eta<1$ set

$$
h_l(w)=\frac1{|E_l|}\sum_{\xi\in E_l}
              \frac{\eta}{1+\eta-\bar\xi\phi_l(w)},\qquad
     g(w)=\prod_{l=1}^M h_l(w)^{1/(2bM)} .
$$

 The $h_l$ are contractions with strictly positive real part. Use the principal powers, so $|\arg g^b|\le\pi/4$. Since $h_l(c_l)=\eta/(1+\eta)$, subharmonicity with the disk bound $|h_l|^2\le\Re h_l$ gives

$$
\int |g|^2 P_{c_l}\,dm
          \le \left(\int |h_l|^2 P_{c_l}\,dm\right)^{1/(2bM)}
          \le \eta^{1/(2bM)} .
$$

 By [(8.8.13)](#equation-strict-loss-for-crossing-several-moving-graphs-choice-of-the-second-coordinate), [(8.8.12)](#equation-strict-loss-for-crossing-several-moving-graphs-consequences-of-hypothetical-saturation) and composition of the harmonic majorant of $|g|^2$ with $a_i$, $\int|g(a_i(z))|^2|u|^2d\sigma\le C D\eta^{1/(2bM)}+o(1)$. On the other hand, the laws $|u|^2\sigma$ put all but vanishing mass where **each** $\phi_l(w)$ is within $\eta/2$ of its set $E_l$, by the supposed failure of [(8.8.14)](#equation-strict-loss-for-crossing-several-moving-graphs-choice-of-the-second-coordinate-2) and [(8.8.12)](#equation-strict-loss-for-crossing-several-moving-graphs-consequences-of-hypothetical-saturation). On this event each $|h_l|\ge c/M$ by its real part, so $\Re g^b$ is bounded below by a strictly positive constant independent of $\eta$. This contradicts

$$
\int\prod_i (g(w)-g(a_i(z)))\,|u|^2d\sigma=0
$$

 after expansion, by first taking the sequence limit and then decreasing $\eta$. The integrand belongs to $J$ by polynomial approximation of $g$. This proves [(8.8.14)](#equation-strict-loss-for-crossing-several-moving-graphs-choice-of-the-second-coordinate-2).

Change the second coordinate by this moving automorphism, transporting the law and precomposing the data by the inverse. Each graph factor changes by an algebra unit and a scalar, by the difference formula for disk automorphisms. No uniform norm bound on these units is needed. Thus [(8.8.12)](#equation-strict-loss-for-crossing-several-moving-graphs-consequences-of-hypothetical-saturation)–[(8.8.13)](#equation-strict-loss-for-crossing-several-moving-graphs-choice-of-the-second-coordinate) continue to hold. In the new notation every $a_i(\lambda_k)$ has a limit, and there is a fixed contractive polynomial $\psi(w)$ vanishing on all the boundary limits, with $\liminf\|\psi(w)x\|>0$.

<a id="part-strict-loss-for-crossing-several-moving-low-angular-moments-and-separation-from-the-graphs"></a>

#### (iii) Low angular moments and separation from the graphs

For every fixed integer $l\ge0$,

<a id="equation-strict-loss-for-crossing-several-moving-graphs-low-angular-moments-and-separation-from"></a>

$$
M_w^l x\text{ is singular},\qquad
       Q_I M_w^l x=M_w^l e+o(1).
\tag{8.8.15}
$$

 Indeed [(9.6.35)](curves-graphs-and-singular-inner-functions.md#equation-sharp-residual-and-weighted-coefficients-on-finite) for $w^l J$ gives a Schur function $w^l B$ with $B\in J,\ \|B\|_\infty\le1$, whose adjoint acts as $r$ up to vanishing error on both $x$ and $Tx$, by a slow budget choice. For $x'=x,Tx$,

$$
M_w^{*l} M_B^*x'/r=x'+o(1),\qquad
     \|M_B^*x'/r\|\le\|P_J x'\|/r=\|x'\|+o(1).
$$

 Hence $M_B^*x'/r=M_w^l x'+o(1)$ by expanding the squared norm. This proves singularity by commutation, and also $T M_w^l x=M_w^l Tx+o(1)$. Use $P_I=UT$. This argument is separate for each fixed $l$.

Put $d\mu=|e|^2d\sigma,\ \kappa=\mu_w$. For every bounded nonnegative test $f(z,w)$ of bounded, fixed trigonometric degree in $w$ with arbitrary measurable coefficients in $z$,

<a id="equation-strict-loss-for-crossing-several-moving-graphs-low-angular-moments-and-separation-from-2"></a>

$$
\int f\,d\mu\ \le\ \int f R\,dm(z)d\kappa(w)+o(1).
\tag{8.8.16}
$$

 Indeed convolve in the second coordinate by a Fejér kernel of fixed order $N$. At each $\zeta\in\mathbb T$ the smoothed measure in $z$ is the first marginal of the squared vector $N^{-1/2}\sum_{0\le l<N}(\bar\zeta w)^l e$. This vector is within $o(1)$ of $Q_I\mathcal H$ uniformly in $\zeta$ by [(8.8.15)](#equation-strict-loss-for-crossing-several-moving-graphs-low-angular-moments-and-separation-from). Apply [(8.8.13)](#equation-strict-loss-for-crossing-several-moving-graphs-choice-of-the-second-coordinate) and integrate. The right side also has the convolved second marginal. Both errors in testing $f$ from the smoothing itself tend uniformly to zero as $N\to\infty$ after the sequence limit, by the finite degree and bounded coefficients.

For $n\ge1$ write

$$
B_n(t)=\frac1n\sum_{l=1}^n t^l,\qquad
       \Theta_n=\prod_{i=1}^b(1-B_n(a_i(z)/w)).
$$

 Thus $w^{bn}\Theta_n\in J$ and $\|\Theta_n\|_\infty\le2^b$ on the torus. We claim

<a id="equation-strict-loss-for-crossing-several-moving-graphs-low-angular-moments-and-separation-from-3"></a>

$$
\lim_{n\to\infty}\limsup
                 \|(1-\Theta_n)\psi v\|=0 .
\tag{8.8.17}
$$

 The squared integrand factor is bounded by $C_b|\psi(w)|^2\sum_i |B_n(a_i(z)/w)|^2$. Use [(8.8.12)](#equation-strict-loss-for-crossing-several-moving-graphs-consequences-of-hypothetical-saturation) to dominate the law by $C\mu$ up to a vanishing error and then [(8.8.16)](#equation-strict-loss-for-crossing-several-moving-graphs-low-angular-moments-and-separation-from-2) for fixed $n$. For each root the Poisson integral in $z$ of the summand is bounded by

$$
|\psi(w)|^2\int |B_n(t/w)|^2 P_{a_i(\lambda_k)}(t)\,dm(t)
$$

 by the harmonic majorant. If the center tends to an interior point the display is $O(1/n)$ by the squared norm of $B_n$. If the center tends to $\xi$ on the boundary, first fix $n$. The integral tends to $|B_n(\xi/w)|^2$ uniformly in $w$ by the finite Fourier expansion. Its product with $|\psi(w)|^2$ is $O(1/n^2)$, by the geometric sum and $\psi(\xi)=0$. This proves [(8.8.17)](#equation-strict-loss-for-crossing-several-moving-graphs-low-angular-moments-and-separation-from-3).

<a id="part-strict-loss-for-crossing-several-moving-from-a-high-power-to-a-scalar-profile"></a>

#### (iv) From a high power to a scalar profile

Let $V=M_w$. The vector $v$ is perpendicular to the closure of $J$, but its product by $\psi$ need not be. If $h=\deg\psi$, on the torus $w^h\bar\psi$ is an analytic polynomial. Consequently for every unit $f$ in the analytic closure,

$$
\langle w^{bn+h}\Theta_n f,\psi v\rangle=0.
$$

 Subtract and apply [(8.8.17)](#equation-strict-loss-for-crossing-several-moving-graphs-low-angular-moments-and-separation-from-3), also valid with the conjugate of $1-\Theta_n$ in the norm. It follows that

<a id="equation-strict-loss-for-crossing-several-moving-graphs-from-a-high-power-to-a"></a>

$$
\lim_{L\to\infty}\limsup\|V^{*L}\psi v\|=0 .
\tag{8.8.18}
$$

 Here the integer $L$ denotes a cutoff only. By [(8.8.12)](#equation-strict-loss-for-crossing-several-moving-graphs-consequences-of-hypothetical-saturation) this holds for $A_1\psi u$ as well.

Let $A_N(z,w)$ be the Fejér mean in $w$ through degree $N$ of $A_1(z,w)$. Its norm is at most one. For fixed $L$, the projection $1-V^L V^{*L}$ applied to $(A_N-A_1)\psi u$ has norm $O(L^2/(N+1))$ for $N\ge L$, by the first $L$ Taylor coefficients. The remaining tail of the multiplier belongs to $w^L A$. Moreover $\|A_1\psi u\|^2=\|\psi u\|^2+o(1)$, since $\|A_1 u\|\to d$ and $|A_1|\le1$. Combining with [(8.8.18)](#equation-strict-loss-for-crossing-several-moving-graphs-from-a-high-power-to-a) gives

<a id="equation-strict-loss-for-crossing-several-moving-graphs-from-a-high-power-to-a-2"></a>

$$
\lim_{N\to\infty}\limsup
                  \|(A_N-A_1)\psi x\|=0 .
\tag{8.8.19}
$$

 Indeed for $u$ instead of $x$ the low projections of the two outputs agree to the stated accuracy. The high projection of the first output can have squared norm at most the squared high norm of the second plus the errors in low squared norms and the vanishing loss. First choose $L$ large and then $N$ large compared with $L$. Finally use $u=(1-rK)x+o(1)$, $|1-rK|\ge1-r$.

For fixed $N$ and $M'\ge1$ put

$$
b_\xi(z)=A_N(z,\xi),\qquad
     x_\xi=\psi(w)\frac1{\sqrt{M'}}\sum_{l=0}^{M'-1}
                                   (\bar\xi w)^l x .
$$

 Then $\int\|x_\xi\|^2dm(\xi)=\|\psi x\|^2$. By [(8.8.15)](#equation-strict-loss-for-crossing-several-moving-graphs-low-angular-moments-and-separation-from) these vectors are singular with $Q_I x_\xi$ equal up to $o(1)$ to the same packet on $e$, uniformly for fixed $M'$. Use [(8.8.12)](#equation-strict-loss-for-crossing-several-moving-graphs-consequences-of-hypothetical-saturation) to obtain

<a id="equation-strict-loss-for-crossing-several-moving-graphs-from-a-high-power-to-a-3"></a>

$$
\left\|x_\xi-\frac{Q_I x_\xi}{1-r p b_\xi}\right\|
             \le \frac{r}{1-r}\|(A_1-b_\xi)x_\xi\|+o(1).
\tag{8.8.20}
$$

 The squared right sides have arbitrarily small integrated upper limit. First choose $N$ for [(8.8.19)](#equation-strict-loss-for-crossing-several-moving-graphs-from-a-high-power-to-a-2), using the exact square integral of the packets. For that fixed $N$ increase $M'$ to compare $A_N(z,w)$ with $A_N(z,\xi)$ by Fejér approximation and the uniform angular derivative bound at degree $N$. All these choices precede the final sequence limit.

On the other hand, each profile in [(8.8.20)](#equation-strict-loss-for-crossing-several-moving-graphs-from-a-high-power-to-a-3) is in the subspace of [(8.8.2)](#equation-a-strict-loss-bound-for-crossing-a-a-finite-dimensional-estimate-in-a) generated by at most $D$ coefficient vectors of $Q_I x_\xi$. For any such profile $f_\xi$,

$$
\|x_\xi\|\le(1+C_D)\|x_\xi-f_\xi\|
                              + C_D\|M_F^*x_\xi\|.
$$

 Use the square integral in $\xi$, with the last term vanishing for the fixed packet length. This contradicts [(8.8.14)](#equation-strict-loss-for-crossing-several-moving-graphs-choice-of-the-second-coordinate-2). It finishes [(8.8.11)](#equation-strict-loss-for-crossing-several-moving-graphs).

The unbounded graph degrees and arbitrary graph separations are covered at each fixed $D,b$. No assertion has been made for growing numbers of graphs or for two arbitrary crossing families of nonconstant graphs. The strict improvement over $s^2$ leaves the single-coordinate endpoint unsettled.

<a id="proposition-a-degree-independent-gap-after-the-budget-limit"></a>

### Proposition 8.8.3. A degree-independent gap after the budget limit (conditional)

This sharpens [(8.8.11)](#equation-strict-loss-for-crossing-several-moving-graphs) for products of two one-variable Blaschke products. It uses the projection identities and the finite-output disk bound of [Proposition 8.8.1](#proposition-a-strict-loss-bound-for-crossing-a-graph). All estimates refer to the original row length and bidisk gap.

Let $F\in A^{1\times m},\ A=A(\mathbb D^2)$, with $\delta\le |F|\le1$ on the closed bidisk. For $D,B\ge1$ let $S_{D,B}$ be the limiting uniform residual coefficient for the ideals $p(z)q(w)A$ over all finite Blaschke products with $1\le\deg p\le D,\ 1\le\deg q\le B$. The products may depend on the row and the budget. Define $B_{D,B}$ for the corresponding weighted quadratic tests as in [(9.6.14)](curves-graphs-and-singular-inner-functions.md#equation-a-graph-residual-in-terms-of-the-any-family-of-ideals-including-the). Suppose $s=S_z>1$, write $r=1/s,\ d=\sqrt{1-r^2}$. Then there is a number $t_0=t_0(m,\delta,r)>0$ such that

<a id="equation-a-degree-independent-gap-after-the-budget"></a>

$$
\boxed{\quad s\le\sup_{D,B}S_{D,B}
       \le\frac{s^2}{\sqrt{1+t_0^2}}<s^2,\qquad
    \sup_{D,B}B_{D,B}^2\le1-r^4(1+t_0^2) .\quad}
\tag{8.8.21}
$$

 The supremum here is **outside** the budget limit. The proof allows a budget depending on both degrees at every tolerance. It works for arbitrary moving and coalescing zeros.

<a id="part-a-degree-independent-gap-after-the-two-elementary-localization-statements"></a>

#### (i) Two elementary localization statements

Use $\mathcal H=\overline A^{L^2(\sigma)}$ with arbitrary torus probabilities $\sigma$. Write $Z=M_z$ and $W=\ker Z^*$, and use the $z$-shift model $H^2(W)$ on the pure part. The following arguments are along sequences, with all functions, spaces and laws allowed to vary. We use $p=p(z)$ of bounded degree. After passing to a subsequence, for any fixed $\epsilon>0$ we will use a fixed finite number of scalar rational analytic disk functions $\chi_i(z)$ satisfying

<a id="equation-a-degree-independent-gap-after-the-budget-two-elementary-localization-statements"></a>

$$
\sum_i|\chi_i|^2=1\quad\text{on }\mathbb T,\qquad
       p'\bar\chi_i\ \text{analytic on the closed disk}
                         \quad\text{for every }i,
\tag{8.8.22}
$$

 where $p'$ is a common finite Blaschke product of bounded degree. Here $p'$ is a name for another product, not a derivative. All degree and count bounds in this section can depend on the subsequence, $\epsilon$ and the bound on $\deg p$.

- For bounded $e\in\ker M_p^*$ one can choose [(8.8.22)](#equation-a-degree-independent-gap-after-the-budget-two-elementary-localization-statements) and $f_i\in H^2(E_i)$ where $E_i\subset W$ have dimension at most **one**, so that

  <a id="equation-a-degree-independent-gap-after-the-budget-two-elementary-localization-statements-2"></a>

  $$
  \limsup\sum_i\|\chi_i e-f_i\|^2\le\epsilon .
  \tag{8.8.23}
  $$

- Use the same statement of [(8.8.22)](#equation-a-degree-independent-gap-after-the-budget-two-elementary-localization-statements) in $w$, with letters $q,q',\psi_j$. Given $u,v\in\ker M_q^*$ of bounded norm and any Schur $A_1(z,w)\in A$, there are such functions and disk algebra contractions $b_j(z)$ with

  <a id="equation-a-degree-independent-gap-after-the-budget-two-elementary-localization-statements-3"></a>

  $$
  \limsup\left|\langle A_1 u,v\rangle-
                  \sum_j\langle b_j\psi_j u,\psi_j v\rangle\right|
                           \le\epsilon .
  \tag{8.8.24}
  $$

   Inner products are linear in the first entry. There is no continuity bound on the rows or on $A_1$ as they vary.

Here are details of both statements. Fix the number of zeros on a subsequence. Group the zeros according to whether their pseudohyperbolic distances stay bounded away from one. This is an equivalence relation after making every pair distance converge, by the triangle inequality for the hyperbolic distance. Choose a representative $c_k$ in each group, let $\phi_k(z)=(z-c_k)/(1-\bar c_k z)$, and let $p_k$ be the subproduct for the group. Write

$$
k_c(z)=\sqrt{1-|c|^2}/(1-\bar c z),\qquad P_c=|k_c|^2.
$$

 The pure shift model for $\ker M_{p_k}^*$ gives vectors

<a id="equation-a-degree-independent-gap-after-the-budget-two-elementary-localization-statements-4"></a>

$$
k_{c_k}(z)\,E(\phi_k(z)),
\tag{8.8.25}
$$

 where $E$ belongs to the vector model space for the transformed zeros. This follows by the unitary map $E\mapsto k_c E\circ\phi_c$ on the vector Hardy space, using Poisson change of variables and the inverse map. The unitary part of $Z$ has no kernel for this adjoint. For bounded norm [(8.8.25)](#equation-a-degree-independent-gap-after-the-budget-two-elementary-localization-statements-4), $E$ and its first boundary derivative are bounded uniformly on the subsequence. Indeed the transformed zeros lie in a common compact subdisk. Use the finite orthonormal basis of normalized kernels times preceding Blaschke factors, as in [(8.8.13)](#equation-strict-loss-for-crossing-several-moving-graphs-choice-of-the-second-coordinate), with vector coefficients of bounded total square norm. The physical first marginal for the squared vector in [(8.8.25)](#equation-a-degree-independent-gap-after-the-budget-two-elementary-localization-statements-4) is $|k_{c_k}|^2\|E\circ\phi_k\|^2 dm$. Equality follows by all scalar moments, since powers of $Z$ have the shift model.

Different groups are asymptotically disjoint in this estimate. In fact $\int\sqrt{P_{c_k}P_{c_l}}\,dm\to0$ for $k\ne l$. Change coordinate by $\phi_k$: the two laws become Haar and Poisson at $\phi_k(c_l)$ approaching the circle. Pass to limits of these finitely many centers and use Cauchy–Schwarz inside and outside arbitrarily short arcs at the limits. Thus pairings between distinct groups, even with an intervening physical multiplier of norm one, tend to zero uniformly on bounded vectors, by disintegration and Cauchy–Schwarz. Every vector of $\ker M_p^*$ is a sum of vectors from the individual groups, with bounded total squared norm for bounded vectors. Indeed their sum on the scalar shift is direct and spans by the dimension count and the preceding small cross terms, for all sufficiently late indices. Tensor with $W$, or use the same lower estimate on sums for vector coefficients.

We give an explicit family for [(8.8.22)](#equation-a-degree-independent-gap-after-the-budget-two-elementary-localization-statements). Form the tuple $(\phi_k(z))_k$ on the circle. For each coordinate use the functions

$$
D_\xi(t)=L^{-1}\sum_{l=0}^{L-1}(\bar\xi t)^l,
                                  \qquad \xi^L=1 .
$$

 Take all products of one per coordinate, with the corresponding $\phi_k$ substituted. The sum of squares is one by the finite Fourier identity, and $p'=\prod_k\phi_k^{L-1}$ works. The squared weights of grid points whose distance from the tuple in any one coordinate exceeds $a>0$ sum to at most $4\,(\#\text{groups})/(La^2)$, by the geometric sum.

Under $P_{c_k}dm$ coordinate $k$ is Haar, and each coordinate $l\ne k$ converges in probability to a fixed circle point $\xi_{lk}$, by the Poisson change of variables. One can assign each grid point a group so that the total squared weight assigned incorrectly, integrated against each $P_{c_k}dm$, has arbitrarily small upper limit. For clarity, use the compact subsets of tuple space with coordinates $l\ne k$ fixed at $\xi_{lk}$, and coordinate $k$ excluding small open neighborhoods of every $\xi_{kh},h\ne k$. These sets are pairwise disjoint, and arbitrarily little Haar mass is removed. Use disjoint small neighborhoods of the sets, assigning remaining points arbitrarily. The preceding concentration and then a sufficiently large **fixed** $L$ give the assertion. In addition the coordinate of the assigned group can be sampled to arbitrarily small mean squared angular error. The order of choices allows all these errors to be as small as needed at the given finite group count.

For [(8.8.23)](#equation-a-degree-independent-gap-after-the-budget-two-elementary-localization-statements-2), decompose $e$ into [(8.8.25)](#equation-a-degree-independent-gap-after-the-budget-two-elementary-localization-statements-4). On each packet assigned to $k$, use

$$
f_i=\chi_i k_{c_k} E_k(\xi_{i,k}),
$$

 where $\xi_{i,k}$ is its grid coordinate in that group. Off-group contributions have arbitrarily small summed norm squared by the assignment property and the marginal bound. For the remaining terms use the uniform derivative estimate in [(8.8.25)](#equation-a-degree-independent-gap-after-the-budget-two-elementary-localization-statements-4) and the grid error bound. This gives [(8.8.23)](#equation-a-degree-independent-gap-after-the-budget-two-elementary-localization-statements-2).

For [(8.8.24)](#equation-a-degree-independent-gap-after-the-budget-two-elementary-localization-statements-3) repeat the construction in $w$, decomposing $u,v$ into $u_k,v_k$. In group $k$ take the Fejér mean through degree $N$ of

$$
A_1(z,\phi_k^{-1}(t))
$$

 in $t$, calling it $A_{k,N}(z,t)$. It is Schur. We have

$$
\lim_{N\to\infty}\limsup
   |\langle(A_1-A_{k,N}(z,\phi_k(w)))u_k,v_k\rangle|=0 .
$$

 In the $\phi_k(w)$ shift model $v_k$ has arbitrarily small high tail after a fixed cutoff $R$, uniformly by [(8.8.25)](#equation-a-degree-independent-gap-after-the-budget-two-elementary-localization-statements-4) in the transformed variable. Indeed under the unitary change that shift is just multiplication by $t$. Below $R$ the multiplier difference contributes at most $O(R^2/(N+1))\|u_k\|$ after projection, since all remaining terms contain $\phi_k(w)^R$, and each coefficient in $z$ has norm at most one before the Fejér factors. Choose $R$ first and then $N$. Set $b_j(z)=A_{k,N}(z,\xi_{j,k})$ on a packet assigned to $k$. At fixed $N$ the derivative bound is uniform, so the assignment and grid estimates compare these pairings to the Fejér ones. All cross-group terms tend to zero also in the recombined expression, since $|\sum_j|\psi_j|^2 b_j|\le1$. This proves [(8.8.24)](#equation-a-degree-independent-gap-after-the-budget-two-elementary-localization-statements-3).

The argument uses only each individual bounded-degree sequence. The constants in the next steps will be independent of every count and degree here.

<a id="part-a-degree-independent-gap-after-the-summing-the-errors-without-a-degree-factor"></a>

#### (ii) Summing the errors without a degree factor

Take any singular unit sequence $x\in\mathcal H$, $\|M_F^*x\|\to0$, with the two degree bounds fixed. Write $T=M_p^*,\ S=M_q^*$ and pass to limits

$$
\|Tx\|\to\alpha,\qquad\|Sx\|\to\beta,\qquad
    \|TSx\|\to\gamma,\qquad t=(\gamma^2/r^4-1)^{1/2}.
$$

 Then $\alpha,\beta\ge r,\ \gamma\ge r\max(\alpha,\beta)$ by [(8.8.6)](#equation-a-strict-loss-bound-for-crossing-a-projections-from-the-three-constraints-3), applied to $I=pA,\ J=qA$. In particular $t$ is real. Use $Q_p=1-M_pT,\ Q_q=1-M_qS$. Take the Schur multipliers $H=p A_1,\ K=q B_1$ of [(8.8.5)](#equation-a-strict-loss-bound-for-crossing-a-projections-from-the-three-constraints-2), with budgets so slow their adjoints act as $rI+o(1)$ on $x$ and its adjoint translates by contractions. Write

$$
e=Q_p x,\quad u=Q_q x,\quad v=Q_q A_1x=Q_q A_1u,\quad
                      \Delta=r^2t^2+2dt.
$$

 We record limsup bounds from [(8.8.7)](#equation-a-strict-loss-bound-for-crossing-a-projections-from-the-three-constraints-4)–[(8.8.8)](#equation-a-strict-loss-bound-for-crossing-a-freezing-just-one-factor-on-the):

<a id="equation-a-degree-independent-gap-after-the-budget-summing-the-errors-without-a-degree"></a>

$$
\begin{gathered}
    \|A_1x-Tx/r\|\le t,\qquad
    \|e-(1-rH)x\|,\ \|u-(1-rK)x\|\le rt,\\
                   \|u\|^2-\|v\|^2\le\Delta .
 \end{gathered}
\tag{8.8.26}
$$

 For the last estimate use $\limsup\|u\|\le d$ and $\liminf\|v\|\ge(\sqrt{(d^2-r^2t^2)_+}-t)_+$, by comparison with $Q_q Tx/r$. This step needs no single-graph trace assumption.

Apply [(8.8.24)](#equation-a-degree-independent-gap-after-the-budget-two-elementary-localization-statements-3). Expanding squares using $\langle A_1u,v\rangle =\|v\|^2$ yields

$$
\limsup\sum_j\|\psi_j(b_j u-v)\|^2\le\Delta+2\epsilon,\qquad
                    \limsup\|A_1 u-v\|^2\le\Delta.
$$

 By [(8.8.26)](#equation-a-degree-independent-gap-after-the-budget-summing-the-errors-without-a-degree) and $|1-rK|\ge1-r$,

<a id="equation-a-degree-independent-gap-after-the-budget-summing-the-errors-without-a-degree-2"></a>

$$
\limsup\left(\sum_j\|\psi_j(A_1-b_j)x\|^2\right)^{1/2}
        \le\frac{\sqrt{\Delta+2\epsilon}+\sqrt\Delta+2rt}{1-r}.
\tag{8.8.27}
$$

 Only the squared partition in [(8.8.22)](#equation-a-degree-independent-gap-after-the-budget-two-elementary-localization-statements) was used to transfer the error from $u$ to $x$.

There are two additional estimates for these and subsequent packets. First,

<a id="equation-a-degree-independent-gap-after-the-budget-summing-the-errors-without-a-degree-3"></a>

$$
\limsup\left(\sum_j\|Q_p\psi_j x-\psi_j e\|^2\right)^{1/2}
                          \le(1+r)t.
\tag{8.8.28}
$$

 Use the common $q'$ in [(8.8.22)](#equation-a-degree-independent-gap-after-the-budget-two-elementary-localization-statements). By [(9.6.35)](curves-graphs-and-singular-inner-functions.md#equation-sharp-residual-and-weighted-coefficients-on-finite) there is another Schur residual $K'\in qq'A$ satisfying $M_{K'}^*x=rx+o(1)$, by a slow choice for its fixed degree bound. Put $y=M_{K'/q'}^*x/r$. Then

$$
M_{q'}^*y=x+o(1),\quad
  \|y\|\le\|Sx\|/r,\quad \|Ty\|\le\|TSx\|/r.
$$

 Expanding squared distances, $\limsup\|y-q'x\|\le t$ and $\limsup\|Ty-q'Tx\|\le rt$. Apply the adjoints of $q'\bar\psi_j$, which commute with $T$. Their column is a contraction, by the physical squared partition and orthogonal projection onto the analytic closure. Applied to $q'x$ and $q'Tx$ they give $\psi_j x$ and $\psi_j Tx$ exactly. Taking the difference gives the estimate for $T\psi_j x-\psi_j Tx$, hence [(8.8.28)](#equation-a-degree-independent-gap-after-the-budget-summing-the-errors-without-a-degree-3).

Second, for any finite family $\pi_l(z,w)$ with $\sum_l|\pi_l|^2=1$ and $p'q'\bar\pi_l\in A$ for finite Blaschke products of bounded degrees as in [(8.8.22)](#equation-a-degree-independent-gap-after-the-budget-two-elementary-localization-statements),

<a id="equation-a-degree-independent-gap-after-the-budget-summing-the-errors-without-a-degree-4"></a>

$$
\limsup\left(\sum_l\|M_F^*(\pi_l x)\|^2\right)^{1/2}
                             \le t .
\tag{8.8.29}
$$

 Multiply two Schur residuals from [(9.6.35)](curves-graphs-and-singular-inner-functions.md#equation-sharp-residual-and-weighted-coefficients-on-finite) for $pp'A,qq'A$, obtaining $C\in pp'qq'A,\ M_C^*x=r^2x+o(1)$. Set $y=M_{C/(p'q')}^*x/r^2$. Then $M_{p'q'}^*y=x+o(1)$, $\|y\|\le\|TSx\|/r^2,\ \|M_F^*y\|=o(1)$. Consequently $\limsup\|y-p'q'x\|\le t$. Apply the adjoints of $p'q'\bar\pi_l$ in a column as above and commute through $M_F^*$ componentwise to prove [(8.8.29)](#equation-a-degree-independent-gap-after-the-budget-summing-the-errors-without-a-degree-4). The new residuals used here can be chosen after the packet functions, since they serve only as bounds on the same singular sequence.

<a id="part-a-degree-independent-gap-after-the-rank-one-at-the-last-step"></a>

#### (iii) Rank one at the last step

Set $e_j=Q_p\psi_j x$ and $a_j(z)=(1-rp b_j)^{-1}$. By [(8.8.26)](#equation-a-degree-independent-gap-after-the-budget-summing-the-errors-without-a-degree)–[(8.8.28)](#equation-a-degree-independent-gap-after-the-budget-summing-the-errors-without-a-degree-3) and the triangle inequality,

<a id="equation-a-degree-independent-gap-after-the-budget-rank-one-at-the-last-step"></a>

$$
\begin{aligned}
  \limsup\left(\sum_j\|\psi_j x-a_j e_j\|^2\right)^{1/2}
     &\le E_\epsilon(t),\\
  E_\epsilon(t)&=\frac{(1+2r)t}{1-r}
        +\frac{r(\sqrt{\Delta+2\epsilon}+\sqrt\Delta+2rt)}
                    {(1-r)^2}.
 \end{aligned}
\tag{8.8.30}
$$

 Indeed multiply the error by $1-rp b_j$ and use the packet versions of $e-(1-rH)x$ and $r p(A_1-b_j)x$.

Apply [(8.8.23)](#equation-a-degree-independent-gap-after-the-budget-two-elementary-localization-statements-2) to each $e_j$, with the total squared error at most $\epsilon$ in limsup. This uses only finitely many $j$; refine the subsequence if necessary. Let the resulting families be $\chi_{ij}$ and the approximants $f_{ij}$. The products $\pi_{ij}=\chi_{ij}\psi_j$ satisfy [(8.8.29)](#equation-a-degree-independent-gap-after-the-budget-summing-the-errors-without-a-degree-4), using as $p'$ the product of the finitely many completing Blaschke products if needed. The profiles $a_j f_{ij}$ remain in their respective one-dimensional-coefficient shift spaces. With the square-sum norm on arrays, [(8.8.30)](#equation-a-degree-independent-gap-after-the-budget-rank-one-at-the-last-step) gives

$$
\limsup\|(\pi_{ij} x-a_j f_{ij})_{ij}\|
                         \le E_\epsilon(t)+\sqrt\epsilon/(1-r).
$$

 Use [(8.8.2)](#equation-a-strict-loss-bound-for-crossing-a-a-finite-dimensional-estimate-in-a) with output dimension **one** on each profile, with $C_1=C(1,m,\delta)$. Contractivity of the row and [(8.8.29)](#equation-a-degree-independent-gap-after-the-budget-summing-the-errors-without-a-degree-4) now give

$$
1\le (1+C_1)(E_\epsilon(t)+\sqrt\epsilon/(1-r))+C_1 t .
$$

 The left side is the norm of the packet array of $x$, exactly. All subsequences used for any fixed $\epsilon$ preserve $t$. Let $\epsilon\downarrow0$ to conclude

<a id="equation-a-degree-independent-gap-after-the-budget-rank-one-at-the-last-step-2"></a>

$$
1\le (1+C_1)E_0(t)+C_1t.
\tag{8.8.31}
$$

 The right side is strictly increasing and continuous from zero to infinity. Its level one defines $t_0>0$, with no degree dependence. Apply the argument to subsequences realizing the lower limit of $\|TSx\|$. Since this norm is $\|P_{pq A}x\|$, [(9.6.14)](curves-graphs-and-singular-inner-functions.md#equation-a-graph-residual-in-terms-of-the-any-family-of-ideals-including-the) gives [(8.8.21)](#equation-a-degree-independent-gap-after-the-budget).

When $s=1$ both limiting costs $S_{D,B}$ are one by multiplication and inclusion. With uniform division all the costs vanish. The strict improvement for $s>1$ still allows a product cost greater than $s$. In particular [(8.8.31)](#equation-a-degree-independent-gap-after-the-budget-rank-one-at-the-last-step-2) does not establish $B_z=0$ and cannot distinguish failure at $s=1$ from the strict endpoint.

<a id="proposition-a-common-product-for-moving-graph-values"></a>

### Proposition 8.8.4. A common product for moving graph values (conditional)

This gives a degree-independent gain in [(8.8.11)](#equation-strict-loss-for-crossing-several-moving-graphs). We use [(8.8.21)](#equation-a-degree-independent-gap-after-the-budget) and the array argument in [(8.8.28)](#equation-a-degree-independent-gap-after-the-budget-summing-the-errors-without-a-degree-3). The first variable factor is still a one-variable Blaschke product.

Take $A=A(\mathbb D^2)$, $\delta\le|F|\le1$ on the closed bidisk, row length $m$. For $D,b\ge1$ use

$$
I=p(z)A,\qquad
       J=\overline{\prod_{i=1}^b(w-a_i(z))\,A},\qquad L=pJ
$$

 with $1\le\deg p\le D$ and arbitrary disk algebra contractions $a_i$. Write $S_{D;b}^{\rm gr}, B_{D;b}^{\rm gr}$ for the uniform residual and quadratic coefficients of this class as in [Proposition 9.6.3](curves-graphs-and-singular-inner-functions.md#proposition-a-graph-residual-in-terms-of-the-slice-coefficient). Suppose $s=S_z>1,\ r=1/s$. Define $t_0>0$ by [(8.8.31)](#equation-a-degree-independent-gap-after-the-budget-rank-one-at-the-last-step-2) at level one, and set

$$
C=\frac{2(1+2r)}{1-r},\quad A_0=r(1+r)(C+2),\qquad
  t_*=\frac{t_0}{\sqrt{1+(A_0^2+2rA_0)/r^4}} .
$$

 Then

<a id="equation-a-common-product-for-moving-graph-values"></a>

$$
\boxed{\quad s\le\sup_{D,b}S_{D;b}^{\rm gr}
       \le s^2/\sqrt{1+t_*^2}<s^2,\qquad
       \sup_{D,b}(B_{D;b}^{\rm gr})^2\le1-r^4(1+t_*^2).\quad}
\tag{8.8.32}
$$

 Both suprema are taken **after** the individual budget limits. In particular, this permits arbitrary changes in the graph maps at each budget, with the count fixed. The bound stays at the original gap and row length.

<a id="part-a-common-product-for-moving-graph-a-common-change-in-the-second-coordinate"></a>

#### (i) A common change in the second coordinate

Use arbitrary singular unit sequences $x$ in the analytic closures $\mathcal H=\overline A^{L^2(\sigma)}$ of torus probabilities, so $\|M_F^*x\|\to0$. All projections onto ideals below refer to their Hilbert closures. Put $Q=1-P$ with subscripts, $T=M_p^*,\ e=Q_I x,\ y=Tx$. Pass to limits

$$
\|y\|\to\alpha,\quad \|P_J x\|\to\beta,\quad
   \|P_L x\|=\|P_J y\|\to\gamma,\quad
                  t=\sqrt{\gamma^2/r^4-1}.
$$

 As in [(8.8.6)](#equation-a-strict-loss-bound-for-crossing-a-projections-from-the-three-constraints-3), $\alpha,\beta\ge r,\ \max(\alpha,\beta)\le\gamma/r$. The cost input is [(9.6.35)](curves-graphs-and-singular-inner-functions.md#equation-sharp-residual-and-weighted-coefficients-on-finite). Identically unimodular graphs can be deleted as in [Proposition 8.8.2(i)](#part-strict-loss-for-crossing-several-moving-consequences-of-hypothetical-saturation), since their atoms have vanishing singular mass and are reducing. If all are deleted then $\gamma\ge r$, which suffices by $t_*\le t_0\le\sqrt{r^{-2}-1}$ from [(8.8.21)](#equation-a-degree-independent-gap-after-the-budget). Pass to a subsequence with fixed positive remaining count, again called $b$.

For any finite family of rational disk packets $\psi_j(w)$ with $\sum|\psi_j|^2=1$ on the circle and a common bounded-degree Blaschke completion $q'\bar\psi_j\in A(\mathbb D)$,

<a id="equation-a-common-product-for-moving-graph-values-a-common-change-in-the-second"></a>

$$
\limsup\left(\sum_j\|\psi_j e-Q_I\psi_j x\|^2\right)^{1/2}
                                                 \le (1+r)t .
\tag{8.8.33}
$$

 To check the use of [(8.8.28)](#equation-a-degree-independent-gap-after-the-budget-summing-the-errors-without-a-degree-3) for this $J$, choose $K'=q' B\in q' J$ Schur with $M_{K'}^* x=rx+o(1)$, using [(9.6.35)](curves-graphs-and-singular-inner-functions.md#equation-sharp-residual-and-weighted-coefficients-on-finite) with the extra constant graphs of $q'$ and a sufficiently slowly increasing budget. Multiplication by $q'$ is isometric in the algebra, hence $B\in J$ is Schur. For $f=M_B^* x/r$ we have $M_{q'}^* f=x+o(1)$, $\|f\|\le\|P_Jx\|/r,\ \|Tf\|\le\|P_Jy\|/r$. Consequently $\limsup\|f-q'x\|\le t,\ \limsup\|Tf-q'y\|\le rt$. Apply the column of adjoints of $q'\bar\psi_j$, contractive by the squared partition. Their action on $q'x,q'y$ gives exactly $\psi_j x,\psi_j y$. Commutation with $T$ gives [(8.8.33)](#equation-a-common-product-for-moving-graph-values-a-common-change-in-the-second) since $Q_I=1-M_pT$.

Write $\lambda_k$ for the zeros of $p$, with multiplicity. Form the single finite Blaschke product

$$
q(w)=\prod_{i,k}
  \frac{w-a_i(\lambda_k)}{1-\overline{a_i(\lambda_k)}w},
         \qquad c_i(z)=q(a_i(z)).
$$

 All the centers are interior by the deletion above. Then

<a id="equation-a-common-product-for-moving-graph-values-a-common-change-in-the-second-2"></a>

$$
c_i\in p A(\mathbb D)
                           \quad(1\le i\le b).
\tag{8.8.34}
$$

 Indeed every zero of $p$ appears to at least its multiplicity after composition, also when some centers coincide. There is no separation hypothesis. Identically zero compositions qualify as well.

<a id="part-a-common-product-for-moving-graph-a-contraction-with-small-error-on-the-first-defect"></a>

#### (ii) A contraction with small error on the first defect

For every $\varepsilon>0$ choose a Schur polynomial $R$ of degree $n\ge1$ with $R(1)=0,\ R(0)>0$ and $2(1-R(0)^b)\le\varepsilon^2$. One choice is

$$
R(t)=\frac{1+\rho}{2(1+\rho^n)}(1-t)
                          \sum_{l=0}^{n-1}(\rho t)^l .
$$

 Use $\|(1-t)/(1-\rho t)\|_\infty=2/(1+\rho)$, choose $0<\rho<1$ close to one and then $n$ large. On $\mathbb T^2$ set

$$
\Theta_\xi(z)=\prod_{i=1}^b R(c_i(z)/\xi),\quad |\xi|=1,
  \qquad \Theta(z,w)=\Theta_{q(w)}(z),\quad h=1-\Theta,\quad N=bn .
$$

 Thus $\|h\|_\infty\le2,\ q^N\Theta\in J$ with norm at most one. Indeed each factor after clearing its denominator is divisible by $q(w)-q(a_i(z))$, itself a multiple of $w-a_i(z)$ by rational division. Only the cleared product has to be analytic in both variables.

For every $g\in Q_I\mathcal H$ and every $\xi\in\mathbb T$ we have the exact identity and estimate

<a id="equation-a-common-product-for-moving-graph-values-a-contraction-with-small-error-on"></a>

$$
\langle \Theta_\xi g,g\rangle=R(0)^b\|g\|^2,\qquad
               \|(1-\Theta_\xi)g\|\le\varepsilon\|g\| .
\tag{8.8.35}
$$

 This follows because $\Theta_\xi-R(0)^b\in I$ by [(8.8.34)](#equation-a-common-product-for-moving-graph-values-a-common-change-in-the-second-2) and the multiplier is a contraction.

Use the finite packets $\psi_\xi(w)=M^{-1}\sum_{j=0}^{M-1}(\bar\xi q(w))^j$, $\xi^M=1$. They satisfy [(8.8.33)](#equation-a-common-product-for-moving-graph-values-a-common-change-in-the-second) with $q'=q^{M-1}$. For our fixed polynomial and count choose $M$ so large that

$$
\sup_{z,w}\sum_{\xi^M=1}|\psi_\xi(w)|^2
                 |\Theta(z,w)-\Theta_\xi(z)|^2\le\varepsilon^2
$$

 on the torus. This follows from the uniform derivative in the circle variable for fixed $R,b$ and the geometric sum, independently of the varying $q,c_i$. The array norm of $(h\psi_\xi e)_\xi$ is $\|h e\|$. Replace the multiplier by $1-\Theta_\xi$ at cost at most $\varepsilon$, then replace $\psi_\xi e$ by $Q_I\psi_\xi x$ at limiting cost at most $2(1+r)t$. By [(8.8.35)](#equation-a-common-product-for-moving-graph-values-a-contraction-with-small-error-on) the result has norm at most $\varepsilon$. Thus

<a id="equation-a-common-product-for-moving-graph-values-a-contraction-with-small-error-on-2"></a>

$$
\limsup\|h e\|\le 2(1+r)t+2\varepsilon .
\tag{8.8.36}
$$

<a id="part-a-common-product-for-moving-graph-comparison-with-the-product-of-two-disk-factors"></a>

#### (iii) Comparison with the product of two disk factors

Use the Schur function $H=p A_1$ of [(8.8.5)](#equation-a-strict-loss-bound-for-crossing-a-projections-from-the-three-constraints-2). By [(8.8.7)](#equation-a-strict-loss-bound-for-crossing-a-projections-from-the-three-constraints-4), $\limsup\|e-(1-rH)x\|\le rt,\ \limsup\|y-rA_1x\|\le rt$. Since $|1-rH|\ge1-r$, [(8.8.36)](#equation-a-common-product-for-moving-graph-values-a-contraction-with-small-error-on-2) gives

<a id="equation-a-common-product-for-moving-graph-values-comparison-with-the-product-of-two"></a>

$$
\limsup\|h x\|\le Ct+2\varepsilon/(1-r),\qquad
  \limsup\|h y\|\le r(C+2)t+2r\varepsilon/(1-r).
\tag{8.8.37}
$$

 Let $P'$ project onto $q^N\mathcal H$. For every $v\in\mathcal H$,

$$
\|P'v\|\le\|P_J v\|+\|h v\| .
$$

 Indeed pair with $q^N f$ for unit $f$ and split it as $q^N\Theta f+q^N h f$. The first summand lies in the Hilbert closure of $J$ and has norm at most one. Move the physical multiplier $h$ to the other side in the second.

Choose another Schur residual $K''\in q^N J$ by [(9.6.35)](curves-graphs-and-singular-inner-functions.md#equation-sharp-residual-and-weighted-coefficients-on-finite) with $M_{K''}^*y=ry+o(1)$ by commutation. Set $g=rK''y$. This vector is in **both** projection ranges and

$$
\limsup\|P_J y-g\|^2\le\gamma^2-r^2\alpha^2\le r^2t^2.
$$

 Use the preceding comparison on $v=y-g$, with $\|h v\|\le(1+r)\|h y\|$. The common vector cancels in the difference of the two squared norms. Thus with $D_\varepsilon=A_0 t+2r(1+r)\varepsilon/(1-r)$,

<a id="equation-a-common-product-for-moving-graph-values-comparison-with-the-product-of-two-2"></a>

$$
\begin{aligned}
  \limsup\|P'y\|^2-\gamma^2
   &=\limsup\big(\|P'(y-g)\|^2-\|P_J(y-g)\|^2\big)\\
   &\le 2rtD_\varepsilon+D_\varepsilon^2 .
 \end{aligned}
\tag{8.8.38}
$$

 Now $\|P'y\|=\|P_{pq^N A}x\|$, so its lower limit squared is at least $r^4(1+t_0^2)$ by [(8.8.21)](#equation-a-degree-independent-gap-after-the-budget). For fixed $D,b,\varepsilon$ all degrees used here are bounded before taking any budget limits. We may therefore decrease $\varepsilon$ to zero in this **numerical** inequality, using the same $t_0$ for each exponent. This proves $r^4 t_0^2\le(r^4+2r A_0+A_0^2)t^2$, hence $t\ge t_*$. Apply [(9.6.14)](curves-graphs-and-singular-inner-functions.md#equation-a-graph-residual-in-terms-of-the-any-family-of-ideals-including-the) and use the instance $zw A\subset z A$ for the lower bound in [(8.8.32)](#equation-a-common-product-for-moving-graph-values).

For $s=1$, inclusion and multiplication of residuals give one for the limiting supremum. Under uniform inversion all these limiting coefficients vanish. This argument still gives no strictness at the endpoint and no uniform budget over all graph counts or degrees.

<a id="proposition-moving-graphs-reduced-to-disk-products"></a>

### Proposition 8.8.5. Moving graphs reduced to disk products (conditional)

There is an exact comparison behind [Proposition 8.8.4](#proposition-a-common-product-for-moving-graph-values). This proof gives the **same** improvement as [(8.8.21)](#equation-a-degree-independent-gap-after-the-budget), without the additional loss of [(8.8.32)](#equation-a-common-product-for-moving-graph-values). It also compares the coefficients whether or not $s>1$.

Keep the closed bidisk gap $\delta\le|F|\le1$, length $m$, $A=A(\mathbb D^2)$. Let $S_{D,B}$ refer to products $p(z)q(w)A$ of finite Blaschke products of degrees at most $D,B$, both positive. Let $S_{D;b}^{\rm gr}$ refer to

$$
p(z)J,\quad J=\overline{\prod_{i=1}^b(w-a_i(z))A},
          \qquad 1\le\deg p\le D,\quad \|a_i\|_\infty\le1
$$

 with disk algebra $a_i$. These are limiting uniform residual coefficients. Use the corresponding $B$ notation for the quadratic coefficients in [(9.6.14)](curves-graphs-and-singular-inner-functions.md#equation-a-graph-residual-in-terms-of-the-any-family-of-ideals-including-the). Then for **each** $D\ge1$,

<a id="equation-moving-graphs-reduced-to-disk-products"></a>

$$
\boxed{\quad
   \sup_{b\ge1}S_{D;b}^{\rm gr}=\sup_{B\ge1}S_{D,B},\qquad
   \sup_{b\ge1}B_{D;b}^{\rm gr}=\sup_{B\ge1}B_{D,B}.\quad}
\tag{8.8.39}
$$

 The suprema follow the budget limits, as in [(8.8.21)](#equation-a-degree-independent-gap-after-the-budget). The proof uses only one auxiliary product in the second variable, without conditioning or projection for the main construction.

<a id="part-moving-graphs-reduced-to-disk-products-a-polynomial-close-to-a-real-partition"></a>

#### (i) A polynomial close to a real partition

For every fixed $b$ and $\eta>0$ there is a polynomial $R$ of some degree $n=n(b,\eta)$ with

<a id="equation-moving-graphs-reduced-to-disk-products-a-polynomial-close-to-a-real"></a>

$$
R(0)=1,\qquad R(1)=0,\qquad
 \left|\prod_{i=1}^b R(v_i)\right|+
 \left|1-\prod_{i=1}^b R(v_i)\right|\le1+\eta
                      \qquad (|v_i|\le1).
\tag{8.8.40}
$$

 First use $R(v)=(1-v)^\tau$ for $0<\tau<1$, with the principal power and zero at one. Its product has modulus bounded by $2^{b\tau}$ and argument of absolute value at most $b\tau\pi/2$ when nonzero. Its distance to $[0,1]$ tends uniformly to zero as $\tau\downarrow0$. The sum of the two moduli is bounded by one plus twice that distance. Choose $\tau$ with slack and approximate this disk algebra function uniformly by polynomials, correcting the two values by linear interpolation. The product perturbation is uniformly small for the fixed count, giving [(8.8.40)](#equation-moving-graphs-reduced-to-disk-products-a-polynomial-close-to-a-real).

<a id="part-moving-graphs-reduced-to-disk-products-gluing-with-a-common-denominator"></a>

#### (ii) Gluing with a common denominator

Put $M_D=\sup_B S_{D,B}$, so $s\le M_D\le s^2$ under failure by individual costs and multiplication. First suppose there are no identically unimodular $a_i$. Use [(8.8.34)](#equation-a-common-product-for-moving-graph-values-a-common-change-in-the-second-2), namely take the finite Blaschke product $q(w)$ through all the values $a_i(\lambda_k)$ with $\lambda_k$ the list of zeros of $p$, repeated with multiplicity. Thus $\deg q\le bD$ and $c_i(z)=q(a_i(z))\in p A(\mathbb D)$. For $N=bn$ set

$$
Q=q(w)^N,\qquad
     T=Q\prod_{i=1}^b R(c_i(z)/q(w)).
$$

 Clearing the powers gives an algebra polynomial in $q,c_i$. Then

<a id="equation-moving-graphs-reduced-to-disk-products-gluing-with-a-common-denominator"></a>

$$
T\in J,\qquad Q-T\in p A,\qquad
    \|\,|T|+|Q-T|\,\|_{C(\mathbb T^2)}\le1+\eta.
\tag{8.8.41}
$$

 For the first property, each cleared factor contains $q(w)-q(a_i(z))$, a multiple of $w-a_i(z)$ in the algebra by rational division. For the second property all nonconstant terms in the product contain some $c_i$, and the constant term is exactly one. For the last property use $|Q|=1$ on the torus and [(8.8.40)](#equation-moving-graphs-reduced-to-disk-products-a-polynomial-close-to-a-real).

For a slack $\xi>0$ choose

<a id="equation-moving-graphs-reduced-to-disk-products-gluing-with-a-common-denominator-2"></a>

$$
U=1-FG\in p Q A,\quad \|U\|_\infty\le M_D+\xi,\qquad
  V=1-FB\in Q J,\quad \|V\|_\infty\le s+\xi,
                      \qquad \|G\|_\infty,\|B\|_\infty\le K .
\tag{8.8.42}
$$

 The first bound uses $S_{D,bDN}$. The second uses [(9.6.35)](curves-graphs-and-singular-inner-functions.md#equation-sharp-residual-and-weighted-coefficients-on-finite) with at most $bDN+b$ factors, since Blaschke denominators are algebra units. Thus $K$ is uniform for fixed $D,b,\eta,\xi$. Take $U=Q U_1,\ V=Q V_1$. We have $U_1\in p A,\ V_1\in J$ and the norms are unchanged, since $Q$ is inner. Define

$$
H=T U_1+(Q-T)V_1 .
$$

 Then $H\in p J$ by [(8.8.41)](#equation-moving-graphs-reduced-to-disk-products-gluing-with-a-common-denominator) and

<a id="equation-moving-graphs-reduced-to-disk-products-gluing-with-a-common-denominator-3"></a>

$$
\|H\|_\infty\le(1+\eta)(M_D+\xi).
\tag{8.8.43}
$$

 We verify that it is a residual at a single uniform budget. Write $D_1=U_1-V_1$, so $Q D_1=F(B-G)$. A direct identity gives

<a id="equation-moving-graphs-reduced-to-disk-products-gluing-with-a-common-denominator-4"></a>

$$
1=Q U_1+FG,\qquad
       D_1=F\big(U_1 B-V_1 G\big),\qquad
       1-H=F\big(B-T(U_1 B-V_1 G)\big).
\tag{8.8.44}
$$

 Indeed $H=V+T D_1$. Consequently the column on the right has norm at most

$$
K\big(1+2(1+\eta)(M_D+\xi)\big).
$$

 No division by a small value of $Q$ is used in this norm. Equivalently, before taking any budget limit, whenever [(8.8.42)](#equation-moving-graphs-reduced-to-disk-products-gluing-with-a-common-denominator-2) holds with two norm bounds at most $M$, the conclusion holds with residual bound $(1+\eta)M$ and budget $K(1+2(1+\eta)M)$.

<a id="part-moving-graphs-reduced-to-disk-products-boundary-graphs-and-limits"></a>

#### (iii) Boundary graphs and limits

For completeness include constant graphs $a_i=\xi_i\in\mathbb T$. In a singular unit sequence for [(9.6.14)](curves-graphs-and-singular-inner-functions.md#equation-a-graph-residual-in-terms-of-the-any-family-of-ideals-including-the) the corresponding indicators of $w=\xi_i$ are reducing projections on the analytic closure: take the strong limit of $((1+\bar\xi_i w)/2)^n$ separately for each law. On each such subspace the row has the disk inverse of $F(z,\xi_i)$ of uniformly bounded norm. Thus the norm of the projection of $x$ is at most this bound times $\|M_F^*x\|$. Deleting the factor changes the projection norm by $o(1)$, since in the remaining ideal closure the closure of the range of multiplication by that factor means precisely the vectors vanishing on the atom. To see the latter, multiply by $(w-\xi_i)/(t w-\xi_i)$ and let $t\uparrow1$ by dominated convergence. The norm bound of these multipliers on the torus stays bounded. Repeat at most $b$ times and pass to a subsequence with fixed remaining count. If the count is zero the single $p$ constraint has cost at most $s$. This gives the upper bound $M_D$ for the full family under failure, by [(9.6.14)](curves-graphs-and-singular-inner-functions.md#equation-a-graph-residual-in-terms-of-the-any-family-of-ideals-including-the), [(8.8.43)](#equation-moving-graphs-reduced-to-disk-products-gluing-with-a-common-denominator-3) and arbitrary positive slacks. The boundary argument need not preserve the specific finite budget of [(8.8.44)](#equation-moving-graphs-reduced-to-disk-products-gluing-with-a-common-denominator-4).

The reverse supremum inequality follows by constant interior graphs, with repetitions to reach the degree bound if needed since imposing a smaller ideal can only increase the cost. The quadratic comparison follows by [(9.6.14)](curves-graphs-and-singular-inner-functions.md#equation-a-graph-residual-in-terms-of-the-any-family-of-ideals-including-the) and monotonicity. Uniform division makes all coefficients zero. This proves [(8.8.39)](#equation-moving-graphs-reduced-to-disk-products). As a consequence of [(8.8.21)](#equation-a-degree-independent-gap-after-the-budget), when $s>1$ we have $\sup_{D,b} S_{D;b}^{\rm gr}\le s^2/\sqrt{1+t_0^2}$ with the original $t_0$ from [(8.8.31)](#equation-a-degree-independent-gap-after-the-budget-rank-one-at-the-last-step-2). The proof gives no equality between that supremum and $s$.

<a id="proposition-strict-gain-for-two-moving-delays"></a>

### Proposition 8.8.6. Strict gain for two moving delays (conditional)

A version of [(8.8.21)](#equation-a-degree-independent-gap-after-the-budget) in which both added powers can be **unbounded before** the budget limit. The target now includes corresponding initial powers.

Let $A=A(\mathbb D^2)$. Use the entire family of $m$-entry rows with $\delta\le|F|\le1$ on the closed bidisk and $s=S_z$. Under failure, put

$$
R_*=\begin{cases}
          s^2/\sqrt{1+t_0^2},&s>1,\quad t_0\text{ from (8.8.31)},\\
          1,&s=1.
          \end{cases}
$$

 For any fixed $C\ge1$ and $\varepsilon>0$ there is one finite $K=K(m,\delta,C,\varepsilon)$ so that for arbitrary integers

$$
n,k\ge0,\qquad 1\le D\le C(n+1),\qquad 1\le B\le C(k+1)
$$

 there are algebra solutions

<a id="equation-strict-gain-for-two-moving-delays"></a>

$$
\boxed{\qquad z^n w^k=F G+z^{n+D}w^{k+B} H,\qquad
     \|G\|_\infty\le K,\quad \|H\|_\infty\le R_*+\varepsilon .
       \qquad}
\tag{8.8.45}
$$

 The case $s=1$ follows by multiplying the two identities of [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible), or using the argument below up to the non-strict bound. Under uniform division take $H=0$. The new case is $s>1$. There is no asserted uniformity as $C\to\infty$.

<a id="part-strict-gain-for-two-moving-delays-singular-sequences-with-a-preceding-power"></a>

#### (i) Singular sequences with a preceding power

Write $a=z^n w^k,\ p=z^D,\ q=w^B$. Work in the analytic closure of any torus probability. For all varying data and unit vectors $y$ with $\|M_F^*y\|\to0$, we claim

<a id="equation-strict-gain-for-two-moving-delays-singular-sequences-with-a-preceding-power"></a>

$$
\|M_a^*y\|^2\le R_*^2\|M_{apq}^*y\|^2+o(1).
\tag{8.8.46}
$$

 Pass to a subsequence where $\|M_a^*y\|$ has a limit. The zero limit is immediate. Otherwise take the singular unit sequence $x=M_a^*y/\|M_a^*y\|$.

For **any** prescribed sequence of integers $1\le L\le C'(n+1)$ with fixed $C'<\infty$, there is a Schur multiplier $h\in z^L A$ with

<a id="equation-strict-gain-for-two-moving-delays-singular-sequences-with-a-preceding-power-2"></a>

$$
M_h^* x= r x+o(1),\qquad r=1/s.
\tag{8.8.47}
$$

 Indeed take $z^n=FG+z^{n+L}H$ by [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) and set $h=z^L H/(s+\eta)$ for slack $\eta\downarrow0$ sufficiently slowly. Multiply the identity by $w^k$ before applying adjoints to $y$. The column error divided by $\|M_a^*y\|$ tends to zero by the uniform budget for each fixed slack and the positive limit. The statement in $w$ holds for $L\le C'(k+1)$ by the same argument. The identities persist on all adjoint translates of $x$ by contractions by commutation, with the same errors.

Take $T=M_p^*, S=M_q^*$ and limits $\alpha,\beta,\gamma$ of $\|Tx\|,\|Sx\|,\|TSx\|$. With $Q_p=1-M_p T$, $Q_q=1-M_q S$, choose $H=p A_1,\ K=q A_2$ as in [(8.8.47)](#equation-strict-gain-for-two-moving-delays-singular-sequences-with-a-preceding-power-2). We have $\alpha,\beta\ge r,\ \gamma\ge r\max(\alpha,\beta)$. For

$$
t=(\gamma^2/r^4-1)^{1/2},\quad d=(1-r^2)^{1/2},\quad
   e=Q_p x,\quad u=Q_q x,\quad v=Q_q A_1 x=Q_q A_1 u
$$

 the bounds of [(8.8.26)](#equation-a-degree-independent-gap-after-the-budget-summing-the-errors-without-a-degree) hold, since the projections there only use [(8.8.47)](#equation-strict-gain-for-two-moving-delays-singular-sequences-with-a-preceding-power-2). In limsup notation,

<a id="equation-strict-gain-for-two-moving-delays-singular-sequences-with-a-preceding-power-3"></a>

$$
\|A_1x-Tx/r\|\le t,\quad
  \|e-(1-rH)x\|,\ \|u-(1-rK)x\|\le rt,\quad
        \|u\|^2-\|v\|^2\le\Delta=r^2t^2+2dt.
\tag{8.8.48}
$$

 See also [(8.8.6)](#equation-a-strict-loss-bound-for-crossing-a-projections-from-the-three-constraints-3)–[(8.8.8)](#equation-a-strict-loss-bound-for-crossing-a-freezing-just-one-factor-on-the), using $I=p A,\ J=q A$. No degree bound enters these steps.

<a id="part-strict-gain-for-two-moving-delays-continuous-disk-packets-with-proportional-degrees"></a>

#### (ii) Continuous disk packets with proportional degrees

For $M\ge B,\ L\ge D$ use the analytic polynomials

$$
\psi_\eta(w)=M^{-1/2}\sum_{j=0}^{M-1}(\bar\eta w)^j,\qquad
  \chi_\xi(z)=L^{-1/2}\sum_{j=0}^{L-1}(\bar\xi z)^j
$$

 with normalized Haar parameters $\eta,\xi$. Each integral of the squared modulus is identically one on the torus. Write $\|\cdot\|_{\rm arr}$ for the Hilbert norm integrated in squares over the displayed parameters. We need two packet estimates with $M/B,\ L/D$ bounded for each fixed accuracy.

First let $b_\eta(z)=A_1(z,\eta)$, a disk contraction. Then

<a id="equation-strict-gain-for-two-moving-delays-continuous-disk-packets-with-proportional-degrees"></a>

$$
\left|\langle A_1u,v\rangle-
    \int\langle b_\eta\psi_\eta u,\psi_\eta v\rangle\,dm(\eta)\right|
                        \le \frac{B-1}{M}\|u\|\|v\| .
\tag{8.8.49}
$$

 Indeed $P(t)=\langle A_1(z,t w)u,v\rangle$ is a scalar polynomial of degree at most $B-1$, since $v\perp w^B\mathcal H$. This can be seen by uniform polynomial approximation and closedness of the finite-degree space. Its circle norm is at most $\|u\|\|v\|$. The integral is its Fejér mean at one, hence the difference is $P'(1)/M$. Bernstein's polynomial inequality gives [(8.8.49)](#equation-strict-gain-for-two-moving-delays-continuous-disk-packets-with-proportional-degrees). This rotates the **physical** second argument and does not require $M_z$ to be constant in the $w$-shift model.

Second, for any $g\in Q_p\mathcal H$ represent $g$ by $E(z)=\sum_{j<D}e_j z^j$ in the $z$-shift model. There is no unitary component. Define $f_\xi$ by its Wold function $\chi_\xi(z)E(\xi)$. Then

<a id="equation-strict-gain-for-two-moving-delays-continuous-disk-packets-with-proportional-degrees-2"></a>

$$
\|(\chi_\xi g-f_\xi)_\xi\|_{\rm arr}^2
          =\frac2L\sum_{j<D}j\|e_j\|^2\le(2D/L)\|g\|^2 .
\tag{8.8.50}
$$

 Indeed integrate $|\chi_\xi(z)|^2\|E(z)-E(\xi)\|^2$ over two circles. The two diagonal terms give $2\|g\|^2$ and the Fejér multiplier on the cross term is $1-j/L$. Each profile uses at most one coefficient direction, regardless of the variable degree.

<a id="part-strict-gain-for-two-moving-delays-the-error-in-the-array"></a>

#### (iii) The error in the array

Fix $\epsilon>0$ small. Take $M=\lceil B/\epsilon\rceil$, $L=\lceil 2D/\epsilon\rceil$. Thus the two completing inner functions $q'=w^{M-1},p'=z^{L-1}$ have degrees bounded by a fixed multiple of $k+1,n+1$ respectively. The bounds [(8.8.28)](#equation-a-degree-independent-gap-after-the-budget-summing-the-errors-without-a-degree-3) and [(8.8.29)](#equation-a-degree-independent-gap-after-the-budget-summing-the-errors-without-a-degree-4) become

<a id="equation-strict-gain-for-two-moving-delays-the-error-in-the-array"></a>

$$
\limsup\|(Q_p\psi_\eta x-\psi_\eta e)_\eta\|_{\rm arr}
                         \le(1+r)t,\qquad
 \limsup\|(M_F^*(\chi_\xi\psi_\eta x))_{\xi,\eta}\|_{\rm arr}
                         \le t.
\tag{8.8.51}
$$

 For the first choose $K'\in qq'A$ by [(8.8.47)](#equation-strict-gain-for-two-moving-delays-singular-sequences-with-a-preceding-power-2). The vector $g=M_{K'/q'}^*x/r$ satisfies $M_{q'}^*g=x+o(1)$, $\limsup\|g-q'x\|\le t,\ \limsup\|Tg-q'Tx\|\le rt$, by squaring and using $\beta,\gamma,\alpha$. The adjoints of $q'\bar\psi_\eta$ form a contraction into the integrated array, since they are analytic compressions and the squared partition is exact. They take $q'x,q'Tx$ to the arrays $\psi_\eta x,\psi_\eta Tx$. Commutation with $T$ gives the first estimate. For the second, multiply two choices of [(8.8.47)](#equation-strict-gain-for-two-moving-delays-singular-sequences-with-a-preceding-power-2) for $pp',qq'$ to obtain a Schur $C_1\in pp'qq'A$ with $M_{C_1}^* x=r^2 x+o(1)$. The vector $h=M_{C_1/(p'q')}^*x/r^2$ has $M_{p'q'}^*h=x+o(1)$, $\|M_F^*h\|=o(1)$ and $\limsup\|h-p'q'x\|\le t$. Apply the contraction of adjoints of $p'q'\overline{\chi_\xi\psi_\eta}$ and commute through the row. All arrays at an individual index are continuous in their circle parameters. These estimates use the integrated errors, with no factor for the number of Fourier terms.

For clarity, [(8.8.49)](#equation-strict-gain-for-two-moving-delays-continuous-disk-packets-with-proportional-degrees) and $\langle A_1u,v\rangle=\|v\|^2$ give

$$
\limsup\|(\psi_\eta(b_\eta u-v))_\eta\|_{\rm arr}^2
                       \le\Delta+2\epsilon,\qquad
   \limsup\|A_1u-v\|^2\le\Delta .
$$

 Use [(8.8.48)](#equation-strict-gain-for-two-moving-delays-singular-sequences-with-a-preceding-power-3) to replace $u$ by $(1-rK)x$, then $|1-rK|\ge1-r$. The array of $\psi_\eta(A_1-b_\eta)x$ has limsup norm at most $(\sqrt{\Delta+2\epsilon}+\sqrt\Delta+2rt)/(1-r)$. Set $g_\eta=Q_p\psi_\eta x,\ a_\eta=(1-rp b_\eta)^{-1}$. Subtracting the approximations for $e$ and using [(8.8.51)](#equation-strict-gain-for-two-moving-delays-the-error-in-the-array),

$$
\limsup\|(\psi_\eta x-a_\eta g_\eta)_\eta\|_{\rm arr}
       \le E_\epsilon(t)=\frac{(1+2r)t}{1-r}
           +\frac{r(\sqrt{\Delta+2\epsilon}+\sqrt\Delta+2rt)}
                      {(1-r)^2}.
$$

 Apply [(8.8.50)](#equation-strict-gain-for-two-moving-delays-continuous-disk-packets-with-proportional-degrees-2) to each $g_\eta$, with integrated squared norm at most one before approximation. This gives rank-one profiles $a_\eta f_{\xi,\eta}$ in the $z$-shift model with array distance to $(\chi_\xi\psi_\eta x)_{\xi,\eta}$ at most $E_\epsilon(t)+\sqrt\epsilon/(1-r)$ in limsup. Apply [(8.8.2)](#equation-a-strict-loss-bound-for-crossing-a-a-finite-dimensional-estimate-in-a) with one-dimensional output separately to every profile. With its constant $C_{\rm disk}$, [(8.8.51)](#equation-strict-gain-for-two-moving-delays-the-error-in-the-array) implies

$$
1\le(1+C_{\rm disk})(E_\epsilon(t)+\sqrt\epsilon/(1-r))
                       +C_{\rm disk} t .
$$

 Decrease $\epsilon$ **after** the sequence limits. The result is exactly [(8.8.31)](#equation-a-degree-independent-gap-after-the-budget-rank-one-at-the-last-step-2), so $t\ge t_0$. Thus $\gamma\ge1/R_*$, proving [(8.8.46)](#equation-strict-gain-for-two-moving-delays-singular-sequences-with-a-preceding-power) by subsequences.

<a id="part-strict-gain-for-two-moving-delays-exact-algebra-identities"></a>

#### (iv) Exact algebra identities

Here are details to remove the possible small absolute error in [(8.8.46)](#equation-strict-gain-for-two-moving-delays-singular-sequences-with-a-preceding-power). As in [(36.2.15)](normal-actions-at-the-slice-threshold.md#equation-moving-monomial-actions-and-delayed-slices-a-delayed-coefficient-3), for every fixed $\rho>0$ there is a uniform $K_\rho$ with

<a id="equation-strict-gain-for-two-moving-delays-exact-algebra-identities"></a>

$$
M_a M_a^*\le K_\rho^2 M_F M_F^*
       + R_*^2 M_{apq} M_{apq}^*+\rho^2 I
\tag{8.8.52}
$$

 for all the laws. Otherwise violating unit vectors along $K_\rho\to\infty$ would contradict [(8.8.46)](#equation-strict-gain-for-two-moving-delays-singular-sequences-with-a-preceding-power). Factor the right side as $D_0D_0^*$ with the three scaled blocks. The vector $D_0^*(D_0D_0^*)^{-1} M_a 1$ has norm at most one by [(8.8.52)](#equation-strict-gain-for-two-moving-delays-exact-algebra-identities). Therefore for every probability the integrated cost $|G|^2/K_\rho^2+|H|^2/R_*^2+|E|^2/\rho^2$ in $a=FG+apqH+E$ has infimum at most one. Approximate the first two Hilbert blocks by algebra entries, returning the error to the third. Separation of the convex set of continuous majorants of these costs from the open set of functions strictly below $1+\rho$ gives a single algebra identity of pointwise cost at most $1+\rho$, as otherwise a separating positive probability contradicts the integrated bound.

By [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) in the two variables there is already an identity $a=F Y+a^2 L_0$ with $\|Y\|_\infty+\|L_0\|_\infty$ uniformly bounded, using the trivial identity with multiplier one for an initial exponent zero. Multiply the two one-variable identities and collect terms. Write $Z=pqH$. Then

$$
a(1-Z)=F Y(1-Z)+a L_0(FG+E).
$$

 Move $aL_0 E$ to the left and divide by $1-L_0 E$. The new coefficient of $apq$ is $H/(1-L_0 E)$. For sufficiently small fixed $\rho$ this gives the claimed norm $R_*+\varepsilon$ and one finite budget. This proves [(8.8.45)](#equation-strict-gain-for-two-moving-delays), with no rate in the tolerance asserted.

<a id="proposition-graph-products-in-both-orientations"></a>

### Proposition 8.8.7. Graph products in both orientations (conditional)

Apply [Proposition 8.8.6](#proposition-strict-gain-for-two-moving-delays) inside two independent angular decompositions of [Proposition 9.6.7](curves-graphs-and-singular-inner-functions.md#proposition-sharp-residual-and-weighted-coefficients-on-finite-unions-of-graphs). All rows have the original length $m$ and the full gap $\delta\le|F|\le1$ on the closed bidisk. Write $A=A(\mathbb D^2)$.

For fixed positive integers $d,b$, allow all closed ideals

<a id="equation-graph-products-in-both-orientations"></a>

$$
I=\overline{\prod_{i=1}^d(z-f_i(w))
                       \prod_{j=1}^b(w-g_j(z)) A},
\tag{8.8.53}
$$

 with arbitrary disk algebra contractions $f_i,g_j$. There is no transversality or separation hypothesis, including for repeated factors, overlaps, and constant boundary maps. Denote their uniform residual and quadratic coefficients by $S^{\pm}_{d,b},B^{\pm}_{d,b}$, with the definitions of [Proposition 9.6.3](curves-graphs-and-singular-inner-functions.md#proposition-a-graph-residual-in-terms-of-the-slice-coefficient). Under failure of uniform division, with $s=S_z$ and $R_*$ of [(8.8.45)](#equation-strict-gain-for-two-moving-delays), we have

<a id="equation-graph-products-in-both-orientations-2"></a>

$$
s\le S^{\pm}_{d,b}\le R_*,
          \qquad B_z^2\le (B^{\pm}_{d,b})^2\le 1-R_*^{-2}.
\tag{8.8.54}
$$

 Thus at $s>1$,

$$
\sup_{d,b} S^{\pm}_{d,b}
           \le\frac{s^2}{\sqrt{1+t_0^2}}<s^2 .
$$

 Here the degree-free constant $t_0$ is defined in [(8.8.31)](#equation-a-degree-independent-gap-after-the-budget-rank-one-at-the-last-step-2). The budget for each tolerance can still depend on $d,b$. At $s=1$ the limiting coefficients are one and zero, respectively. Uniform inversion gives zero for both.

<a id="part-graph-products-in-both-orientations-a-mixed-product-in-the-sequence-algebra"></a>

#### (i) A mixed product in the sequence algebra

Work first along an arbitrary sequence, with $\mathcal R=\ell^\infty(A)/\overline{F\ell^\infty(A^m)}$. Allow general contractions $f_i,g_j\in\ell^\infty(A)$ depending on both variables. Write $e^z_f,e^w_g$ for the idempotents of [(9.6.37)](curves-graphs-and-singular-inner-functions.md#equation-sharp-residual-and-weighted-coefficients-on-finite-a-uniform-algebraic-assertion-for-arbitrary), for substitutions of $z$ by $f$ and $w$ by $g$ in an extra variable. We prove

<a id="equation-graph-products-in-both-orientations-a-mixed-product-in-the-sequence"></a>

$$
\left\|\prod_{i=1}^d e^z_{f_i}
                    \prod_{j=1}^b e^w_{g_j}\right\|_{\mathcal R}
                          \le R_* .
\tag{8.8.55}
$$

 No uniform algebra estimate on the division cost at unbounded ratios of the two delays is needed.

Let all scale indices be dyadic, starting at one, and put $r_1=0,\ r_n=n$ for $n\ge2$. On the torus use

$$
u_i=f_i/z,\qquad v_j=g_j/w,\qquad
    h(x)=\min(x,x^{-1})\ (x>0),\quad h(0)=0,\qquad
    a=\min_i|1-u_i|,\quad c=\min_j|1-v_j|.
$$

 Use [(9.6.36)](curves-graphs-and-singular-inner-functions.md#equation-sharp-residual-and-weighted-coefficients-on-finite-masks-whose-absolute-sum-is-as) with averaging parameter $J$, taking its polynomials $\Theta_n(u)$ in the first tuple and $\Lambda_k(v)$ in the second. Their total degrees are bounded by $M n,M k$ with $M=2^{J-1}\max(d,b)$. Each first polynomial is divisible by all the factors $1-u_i$ taken as a product, with the corresponding property for the second tuple. We use

<a id="equation-graph-products-in-both-orientations-a-mixed-product-in-the-sequence-2"></a>

$$
\begin{aligned}
     &\sum_n\Theta_n=\mathbf 1_{a>0},\quad
       \sum_n|\Theta_n|\le1+C_d/J,\quad
                        |\Theta_n|\le C_{J,d}h(na),\\
     &\sum_k\Lambda_k=\mathbf 1_{c>0},\quad
       \sum_k|\Lambda_k|\le1+C_b/J,\quad
                        |\Lambda_k|\le C_{J,b}h(kc).
 \end{aligned}
\tag{8.8.56}
$$

 For a fixed integer $L>M+1$ and slack $\xi>0$, choose by [(8.8.45)](#equation-strict-gain-for-two-moving-delays)

<a id="equation-graph-products-in-both-orientations-a-mixed-product-in-the-sequence-3"></a>

$$
\begin{aligned}
 q_{n,k}&\in z^{Ln}w^{Lk} A,\qquad
               \|q_{n,k}\|_\infty\le R_*+\xi,\\
 z^{r_n}w^{r_k}(1-q_{n,k})&=F G_{n,k},\qquad
               \sup_{n,k}\|G_{n,k}\|_\infty\le C_{L,\xi}.
 \end{aligned}
\tag{8.8.57}
$$

 This includes indices one. Take $q_{n,k}=0$ if **either** index is large enough at the individual parent. Indeed each sufficiently high single-coordinate power has an exact lift with a fixed cost, by [Proposition 24.1.1(i)](ordered-paths-and-singular-tests.md#part-uniform-division-along-chains-of-powers-a-finite-chain-for-one-row), and the remaining monomial has norm one. This only changes the common cost by a fixed bound. Define

$$
Q=\sum_{n,k}\Theta_n\Lambda_k q_{n,k}.
$$

 It is a finite sum at each parent. The denominators are cleared by the delays. Its algebra norm is at most $(1+C_d/J)(1+C_b/J)(R_*+\xi)$. Its class is in each substitution ideal of [(9.6.37)](curves-graphs-and-singular-inner-functions.md#equation-sharp-residual-and-weighted-coefficients-on-finite-a-uniform-algebraic-assertion-for-arbitrary). Indeed replace the indicated $f_i$ or $g_j$ by a free third argument in the sum. The cancellation and uniform bound hold on the tridisk, and the result is zero on substituting the original coordinate. On substituting the designated map it gives $Q$, so using the negative of the sum gives precisely the required difference.

<a id="part-graph-products-in-both-orientations-identity-on-the-product-ideal"></a>

#### (ii) Identity on the product ideal

Let $D$ be the product of any one substitution difference for each of the given maps, with bounded analytic inputs in three variables. By [(9.6.38)](curves-graphs-and-singular-inner-functions.md#equation-sharp-residual-and-weighted-coefficients-on-finite-a-uniform-algebraic-assertion-for-arbitrary-2) in the two orientations, to arbitrary uniform precision approximate $D$ by

<a id="equation-graph-products-in-both-orientations-identity-on-the-product-ideal"></a>

$$
\sum_{n,k} D_n E_k,\qquad
       D_n\in z^{r_n} A,\quad E_k\in w^{r_k} A,\qquad
       |D_n|\le C h(na),\quad |E_k|\le C h(kc).
\tag{8.8.58}
$$

 The sums are finite at each parent. This applies the two separate approximations to the two products and multiplies them, using the bounded absolute sums. The constants may depend on the input bounds and the fixed counts.

Choose a large fixed dyadic $B$. Use a second array $p_{n,k}$ from [(8.8.57)](#equation-graph-products-in-both-orientations-a-mixed-product-in-the-sequence-3) with $L'>(M+1)B$, slack one. In [(8.8.58)](#equation-graph-products-in-both-orientations-identity-on-the-product-ideal) insert $p_{n,k}$ into each term. This changes the sum by $F$ times a bounded sequence of columns, by factoring out $z^{r_n}w^{r_k}$ and using the absolute sum bound on the torus. Now there is the boundary identity

<a id="equation-graph-products-in-both-orientations-identity-on-the-product-ideal-2"></a>

$$
\begin{aligned}
  (1-Q)\sum_{n,k}D_n E_k p_{n,k}
    =\sum_{n,k,l,j}D_n E_k p_{n,k}
                  \Theta_l\Lambda_j(1-q_{l,j}).
 \end{aligned}
\tag{8.8.59}
$$

 When either distance is zero the products $D_n E_k$ vanish. Else use [(8.8.56)](#equation-graph-products-in-both-orientations-a-mixed-product-in-the-sequence-2). The right side converges absolutely at every torus point.

For $l\le B n,\ j\le B k$, the corresponding term is $F$ times the column

$$
D_n E_k\,\frac{p_{n,k}}{z^{r_l}w^{r_j}}
                                  \Theta_l\Lambda_j G_{l,j}.
$$

 Indeed $L'n\ge r_l+Ml,\ L'k\ge r_j+Mj$, so this column is analytic. The sum over this region is finite at each parent and uniformly bounded by [(8.8.56)](#equation-graph-products-in-both-orientations-a-mixed-product-in-the-sequence-2)–[(8.8.58)](#equation-graph-products-in-both-orientations-identity-on-the-product-ideal) on the torus. The complement has uniform norm tending to zero as $B\to\infty$ for fixed masks and approximations. For $l>B n$ sum all $k,j$ by their separate absolute bounds. For each ratio $A'=l/n>B$, the elementary bound

$$
\sum_n h(na)h(A'na)
                         \le C(1+\log A')/A'
$$

 follows by splitting at $na=1/A',1$. The dyadic tail is summable. For $j>B k$ exchange the two orientations. The constants here need only the norm bound $R_*+1$ of the second array, independent of its extra delay. The whole complement is a difference of analytic functions, so the torus bound suffices even when its individual terms are not analytic.

Take the complement error to zero for each approximation and then decrease its original error. The resulting assertion in the quotient is $[(1-Q)D]=0$. Take the individual differences representing the idempotents in [(9.6.37)](curves-graphs-and-singular-inner-functions.md#equation-sharp-residual-and-weighted-coefficients-on-finite-a-uniform-algebraic-assertion-for-arbitrary). The product acts as identity on $[Q]$, since $[Q]$ is in each substitution ideal, and $[Q]$ acts as identity on the product by [(8.8.59)](#equation-graph-products-in-both-orientations-identity-on-the-product-ideal-2). Hence the two are equal. Let $J\to\infty,\ \xi\downarrow0$ in the norm estimate to obtain [(8.8.55)](#equation-graph-products-in-both-orientations-a-mixed-product-in-the-sequence).

<a id="part-graph-products-in-both-orientations-graph-residuals"></a>

#### (iii) Graph residuals

In [(8.8.53)](#equation-graph-products-in-both-orientations), every substitution idempotent is one by [(9.6.37)](curves-graphs-and-singular-inner-functions.md#equation-sharp-residual-and-weighted-coefficients-on-finite-a-uniform-algebraic-assertion-for-arbitrary) and the disk inverse on the corresponding graph. Explicitly, for a graph $z=f_i(w)$ choose a bounded inverse $U_i(w)$ of the trace $F(f_i(w),w)$. Then $1-FU_i$ is one of the differences for this substitution and represents one. Use the same procedure for $w=g_j(z)$. Take their product $D=1-FU$ by telescoping. We have $D\in I$ by uniform polynomial approximation with subtraction of the graph trace for each factor, and $U,D$ have bounds depending on the fixed counts and disk constant. Meanwhile $[Q]=1$, and the actual $Q$ belongs to $I$ by the two polynomial products in [(8.8.56)](#equation-graph-products-in-both-orientations-a-mixed-product-in-the-sequence-2) with denominators cleared. Taking a bounded sequence of columns $V$ with $E=1-Q-FV$ of arbitrarily small norm now gives

$$
1-F(V+E U)=Q+E D\in I .
$$

 For every positive slack this produces a bounded sequence of columns with the required residual norm. If a uniform budget at that slack failed, a sequence failing at budgets tending to infinity would contradict this construction with a smaller slack. This proves the upper estimate in [(8.8.54)](#equation-graph-products-in-both-orientations-2). The instance $f_i=g_j=0$ gives the lower bound by inclusion. Apply [(9.6.14)](curves-graphs-and-singular-inner-functions.md#equation-a-graph-residual-in-terms-of-the-any-family-of-ideals-including-the) for the quadratic assertions.

The method uses the same norm $R_*$ for all counts, but neither the averaging parameter nor the column budgets are uniform in those counts. In particular it does not settle the unrestricted weighted approximation or exclude equality under failure.

---

[Previous · Right sides and the small-exponent limit](right-sides-and-the-small-exponent-limit.md) | [Next · Curves, graphs and singular inner functions](curves-graphs-and-singular-inner-functions.md)
