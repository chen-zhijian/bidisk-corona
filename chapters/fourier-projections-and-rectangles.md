# Chapter 22. Fourier projections and rectangles

[The bidisk corona problem](../README.md) · Volume V. Frequency geometry and ordered tests

[Online chapter](https://chen-zhijian.github.io/bidisk-corona/volumes/fourier-geometry.html#chapter-fourier-projections-and-rectangles) · [PDF](../books/fourier-geometry.pdf#page=4) · [LaTeX](../books/fourier-geometry.tex) · [Bibliography](../references.md)

In a Fourier subspace the coefficient at each index is constrained to lie in a designated space. An increasing family of such spaces gives exact inverse tests. For the constructive results the order of the frequency rectangles matters. Two increasing coordinates allow successive approximation, whereas a decreasing second coordinate calls for splitting into tails.

- [§22.1 Fourier subspaces and finite sections](#section-fourier-subspaces-and-finite-sections)
- [§22.2 Frequency windows](#section-frequency-windows)
- [§22.3 Successive frequency blocks](#section-successive-frequency-blocks)
- [§22.4 Oppositely ordered blocks](#section-oppositely-ordered-blocks)
- [§22.5 Analytic disks on separated groups](#section-analytic-disks-on-separated-groups)
- [§22.6 Hankel forms and analytic disks](#section-hankel-forms-and-analytic-disks)
- [§22.7 Changing frequency boundaries](#section-changing-frequency-boundaries)

<a id="section-fourier-subspaces-and-finite-sections"></a>

## 22.1. Fourier subspaces and finite sections

Use coefficient subspaces increasing in both indices and constant beyond a finite cutoff in each coordinate. For polynomial rows the supremum of the division costs on these subspaces is the full inverse norm. The finite estimates quantify some of the remaining dependence on the grid.

Let $F=(f_1,\ldots,f_m)$ be a holomorphic row with $0<\delta\le |F|\le 1$ on ${\mathbb D^2}$, in Euclidean norm. Write ${\mathfrak M}(F)$ for the infimum of ${\left\|G\right\|_{\infty}}$ over holomorphic columns with $FG=1$. Use $+\infty$ if there is no bounded solution.

Let $E$ be a finite dimensional Hilbert space. At each $(a,b)\in\mathbb N_0^2$ choose a subspace $E_{ab}\subset E$, increasing by inclusion in both indices. Suppose that outside a finite square each index may be capped at the side length without changing the subspace. Set

$$
{\mathcal H}=\{h\in H^2({\mathbb D^2};E):{\widehat{h}}(a,b)\in E_{ab}\},\qquad
 \mathfrak c_{{\mathcal H}}(F)=\sup_{\substack{h\in{\mathcal H}\\\left\|h\right\|_2\le1}}
            \ \inf_{\substack{g\in\mathcal H^m\\ Fg=h}}\left\|g\right\|_2 .
$$

 Projections onto incomparable subspaces need not commute. Let $k$ be the smaller of the numbers of distinct nonzero rows and columns of the array, counting a row as an entire list.

<a id="theorem-exact-division-cost-on-finite-arrays-of-fourier-subspaces"></a>

#### Theorem 22.1.1. Exact division cost on finite arrays of Fourier subspaces

 For every polynomial row as above,

<a id="equation-fourier-subspaces-and-finite-sections"></a>

$$
\boxed{\quad{\mathfrak M}(F)=\sup_{{\mathcal H}}\mathfrak c_{{\mathcal H}}(F).\quad}
\tag{22.1.1}
$$

<a id="theorem-logarithmic-dependence-on-the-number-of-distinct-rows-or-columns"></a>

#### Theorem 22.1.2. Logarithmic dependence on the number of distinct rows or columns

 For every bounded holomorphic row as above and every such space,

<a id="equation-fourier-subspaces-and-finite-sections-2"></a>

$$
\boxed{\quad\mathfrak c_{{\mathcal H}}(F)\le C_\delta(1+\log(1+k)).\quad}
\tag{22.1.2}
$$

 The constant is independent of the dimensions and of all gaps between indices. For a scalar array the parameter is the number of minimal monomials. A proof of the full corona theorem would follow from removing the dependence on $k$ in [(22.1.2)](#equation-fourier-subspaces-and-finite-sections-2).

[§22.1(xii)](#subsection-fourier-subspaces-and-finite-sections-one-scalar-pairing-for-each-test-vector) identifies the particular triangular part that must be estimated. A general bounded function with the same Fourier support can have logarithmic growth. Whether the additional corona identities prevent this growth remains open here.

<a id="subsection-fourier-subspaces-and-finite-sections-from-finite-arrays-to-boundary-measures"></a>

### (i) From finite arrays to boundary measures

Let $A=A({\mathbb D^2})$ be the bidisk algebra. For polynomial $F$ we can use columns in $A^m$ in defining ${\mathfrak M}(F)$. Indeed dilate a bounded solution and divide by its new pairing with $F$, which tends uniformly to one. Some solution $G^0$ in $A^m$ exists by the maximal ideal theorem, since every character of $A$ is evaluation on ${\overline{\mathbb D}^{\,2}}$ by polynomial density.

Every admissible ${\mathcal H}$ is invariant under analytic polynomials and hence under $A$. Thus $G h$ shows that the right side of [(22.1.1)](#equation-fourier-subspaces-and-finite-sections) is at most the left. For the converse call the right side $C$, and fix a probability $\mu$ on $\mathbb T^2$. Write $H=\overline A^{L^2(\mu)}$, with coordinates $\zeta,\eta$. For $x\in H$, $N\ge1$, take

$$
E_{ab}={\operatorname{span}}\{\bar\zeta^i\bar\eta^j x:
           0\le i\le\min(a,N-1),\ 0\le j\le\min(b,N-1)\},
 \qquad E=E_{N-1,N-1}.
$$

 These are subspaces of $L^2(\mu)$. In the new Fourier variables $z,w$ put

$$
h_N=\sum_{0\le a,b<N} z^a w^b \bar\zeta^a\bar\eta^b x
          \in{\mathcal H},\qquad \left\|h_N\right\|_2=N\left\|x\right\|_2 .
$$

 Write $M_F$ for multiplication by the row on either space. The definition of $C$, by pairing against a solution, implies ${\left\|h_N\right\|}\le C{\left\|M_F^*h_N\right\|}$.

If $F$ has degree at most $d$ in each variable and $a,b<N-d$, the coefficient of $M_{f_j}^*h_N$ at $(a,b)$ is precisely the projection of $\bar\zeta^a\bar\eta^b\overline{f_j(\zeta,\eta)}\,x$ onto $E_{ab}$. Since $E_{ab}\subset\bar\zeta^a\bar\eta^b H$, the sum of the squares of these coefficient norms over $j$ is at most $\left\|M_F^*x\right\|_{H^m}^2$.

Outside the square of side $N$ the adjoint gives zero. On the remaining at most $2dN$ indices use the sum of the norms of the coefficients of $F$ times $\left\|x\right\|_2$. Divide the squared inequality by $N^2$ and let $N\to\infty$. This gives

<a id="equation-fourier-subspaces-and-finite-sections-from-finite-arrays-to-boundary-measures"></a>

$$
\left\|x\right\|_H\le C\left\|M_F^* x\right\|_{H^m}.
\tag{22.1.3}
$$

<a id="subsection-fourier-subspaces-and-finite-sections-a-single-column-for-all-measures"></a>

### (ii) A single column for all measures

By [(22.1.3)](#equation-fourier-subspaces-and-finite-sections-from-finite-arrays-to-boundary-measures), the functional on the range of $M_F^*$ given by pairing $x$ with 1 has norm at most $C$. Hilbert space duality gives $g\in H^m$ with $Fg=1$, $\left\|g\right\|_{H^m}\le C$. Approximate $g$ in this space by $u\in A^m$. Then $u+G^0(1-Fu)$ is an exact solution in $A^m$ converging to $g$ in that norm. In particular

$$
\inf_{G\in A^m,\ FG=1}\int |G|^2{\,d}\mu\le C^2 .
$$

 In $C(\mathbb T^2,\mathbb R)$ the set of functions majorizing some $|G|^2$ for these solutions is convex. It intersects the open set of functions strictly less than $(C+\varepsilon)^2$. Otherwise separation gives a nonzero positive functional, positive by upward closure of the first set. Normalize it to a probability to contradict the displayed inequality. Apply the maximum principle and let $\varepsilon\downarrow0$. $\square$

**Reduction for the full problem.** It suffices to prove a uniform estimate for the polynomial rows in [(22.1.1)](#equation-fourier-subspaces-and-finite-sections) at each fixed $m,\delta$. Indeed approximate $F(rz,rw)$ uniformly by polynomials and rescale to the unit ball of the supremum norm, keeping a lower bound $\delta/2$ as $r\uparrow1$. A normal limit of uniformly bounded solutions solves the original problem.

**How this tests [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices).** Put $S(z)=\exp(-(1+z)/(1-z))$. Choose a holomorphic self-map $P$ of ${\mathbb D}$ and automorphisms $\phi_j$ with $P\circ\phi_j\to{\mathrm{id}}$ and $S\circ\phi_j\to0$ locally uniformly. The construction is given in [§22.1(iii)](#subsection-fourier-subspaces-and-finite-sections-a-fixed-singular-entry-and-a-single-sequence). It is enough to obtain a uniform bound on the finite arrays for polynomial approximations to dilates of the augmented row

<a id="equation-fourier-subspaces-and-finite-sections-a-single-column-for-all-measures"></a>

$$
(S(z),F(P(z),w)).
\tag{22.1.4}
$$

 Here the bound may depend on the original row but must be common to the arrays and the approximations along the sequence. Equation [(22.1.1)](#equation-fourier-subspaces-and-finite-sections) and a normal limit give a bounded solution for [(22.1.4)](#equation-fourier-subspaces-and-finite-sections-a-single-column-for-all-measures). Substituting $z=\phi_j(u)$ and taking another normal limit gives $F(u,w)G(u,w)=1$. The extra entry has disappeared. A fixed normalization factor in [(22.1.4)](#equation-fourier-subspaces-and-finite-sections-a-single-column-for-all-measures) has no effect on this argument.

<a id="subsection-fourier-subspaces-and-finite-sections-a-fixed-singular-entry-and-a-single-sequence"></a>

### (iii) A fixed singular entry and a single sequence

For completeness take

$$
r_j=2^{-2^j},\qquad b_j=(1-r_j)/(1+r_j),\qquad
  \phi_j(u)=\frac{b_j+u}{1+b_j u},\qquad v(z)=\frac{1-z}{1+z}.
$$

 Then $v(\phi_j(u))=r_j v(u)$, so $S(\phi_j(u))\to0$ uniformly on compact sets by positivity of ${\operatorname{Re}}(1/v(u))$.

Use $d_0=1$, $d_j=\sqrt{r_j r_{j+1}}$ for $j\ge1$ and set

$$
L_j(z)=\frac{v(z)}{v(z)+d_j}-\frac{v(z)}{v(z)+d_{j-1}} .
$$

 For $a=d_j$, $b=d_{j-1}$, the identity $1/L_j=(v+a+b+ab/v)/(b-a)$ gives ${\operatorname{Re}}(1/L_j)\ge1$. Hence $|L_j|^2\le{\operatorname{Re}} L_j$ and telescoping yields

$$
\sum_{j\ge1}|L_j(z)|^2\le1,\qquad
         \sum_{j>n}|L_j(z)|^2\le {\operatorname{Re}}\frac{d_n}{v(z)+d_n}.
$$

 Define

$$
P(z)=\sum_{j\ge1}L_j(z)^2\phi_j^{-1}(z).
$$

 The series converges locally uniformly, and its value is in the open disk since each nonzero term uses a point inside it. Because $d_j/r_j$ and $r_j/d_{j-1}$ tend to zero, $L_j(\phi_j(u))\to1$ locally uniformly. The other summands at $\phi_j(u)$ have total modulus at most $1-|L_j(\phi_j(u))|^2$. It follows that $P\circ\phi_j\to{\mathrm{id}}$. This is the coordinate version of the rescaling in [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices). $\square$

**Quantifiers.** For a given $F$, choose $r\uparrow1$ and polynomial rows converging uniformly to the corresponding dilates of [(22.1.4)](#equation-fourier-subspaces-and-finite-sections-a-single-column-for-all-measures), with errors tending to zero. The bound on those rows in [§22.1(ii)](#subsection-fourier-subspaces-and-finite-sections-a-single-column-for-all-measures) is also necessary if $FG=1$ has a bounded solution. In fact $(0,G(P(z),w))$ solves [(22.1.4)](#equation-fourier-subspaces-and-finite-sections-a-single-column-for-all-measures). Dilate this column with the row and divide by its pairing with the approximation, whose distance from 1 tends uniformly to zero.

<a id="subsection-fourier-subspaces-and-finite-sections-two-one-variable-inverses"></a>

### (iv) Two one-variable inverses

Use normalized Haar measure on each circle and $dA=dx\,dy/\pi$ on the disk. Let ${\mathcal Z},{\mathcal W}\subset L^\infty(\mathbb T^2)$ be the functions with nonnegative Fourier indices in $z,w$, respectively. Write $D=\iota_F$ for contraction by the row on exterior powers of $\mathbb C^m$. In particular $Dv=Fv$ on vectors, $D(v\wedge u)=(Fv)u-v\wedge Du$, and $D^2=0$. Use the Hilbert norms in the standard exterior bases. Then ${\left\|D\right\|}\le1$ and wedging with a vector costs at most its norm.

<a id="lemma-two-one-variable-inverses"></a>

#### Lemma 22.1.3.

 There exist $H_z\in\mathcal Z^m,\ H_w\in\mathcal W^m$ and a bounded bivector field $B$ on the torus such that

<a id="equation-fourier-subspaces-and-finite-sections-two-one-variable-inverses"></a>

$$
\begin{gathered}
       FH_z=FH_w=1,\qquad H_w-H_z=DB,\\
       {\widehat{B}}(a,b)=0\quad(a<0,\ b<0),\\
       {\left\|H_z\right\|_{\infty}}+{\left\|H_w\right\|_{\infty}}+{\left\|B\right\|_{\infty}}\le C_\delta .
 \end{gathered}
\tag{22.1.5}
$$

 The proof below tracks the independence of $m$ in the moment argument of [§10.3(vi)](cofactors-and-the-analytic-correction.md#subsection-approach-regions-and-boundary-correction-two-slice-solutions-with-a-common-correction)–[§10.3(xi)](cofactors-and-the-analytic-correction.md#subsection-approach-regions-and-boundary-correction-proof-of-the-moment-bounds).

**First suppose $F$ extends past the closed bidisk.** Set $p=F^*/|F|^2$ and put

$$
U_z=p\wedge{\partial_{\bar z}} p,\qquad U_w=p\wedge{\partial_{\bar w}} p,\qquad
                    V=2p\wedge{\partial_{\bar w}} p\wedge{\partial_{\bar z}} p .
$$

 The identity $Fp=1$ gives $DU_z={\partial_{\bar z}} p,\ DU_w={\partial_{\bar w}} p$ and ${\partial_{\bar w}} U_z-{\partial_{\bar z}} U_w=DV$. We shall prove the estimates

<a id="equation-fourier-subspaces-and-finite-sections-two-one-variable-inverses-2"></a>

$$
\left|\int_{{\mathbb D}}\langle U_z,h\rangle_{\rm bil}\,dA\right|
       \le C_\delta\left\|h\right\|_{L^1({\mathbb T})},\qquad
   \left|\int_{{\mathbb D^2}}\langle V,h\rangle_{\rm bil}\,dA\,dA\right|
       \le C_\delta\left\|h\right\|_{L^1(\mathbb T^2)}
\tag{22.1.6}
$$

 for analytic polynomial tests in the dual exterior spaces. The first estimate is uniform in the other coordinate on the circle. The pairing is complex bilinear. The same estimate holds for $U_w$.

<a id="subsection-fourier-subspaces-and-finite-sections-prescribing-just-the-required-moments"></a>

### (v) Prescribing just the required moments

By [(22.1.6)](#equation-fourier-subspaces-and-finite-sections-two-one-variable-inverses-2), integration in the other variable, Hahn–Banach and $L^1$ duality, choose bounded fields $B_z,B_w,C$ of the same degrees as $U_z,U_w,V$, with norms at most $C_\delta$, such that

$$
\begin{aligned}
      \int_{\mathbb T^2} zh B_z&=\int_{{\mathbb D}\times{\mathbb T}}h U_z,\\
      \int_{\mathbb T^2} wh B_w&=\int_{{\mathbb T}\times{\mathbb D}}h U_w,\\
      \int_{\mathbb T^2} zw h C&=\int_{{\mathbb D^2}}h V.
 \end{aligned}
$$

 Here we display the identities against scalar tests. In the first use polynomials analytic in $z$ and trigonometric in $w$, in the second use the opposite convention, and in the third use analytic polynomials. The identities extend by uniform approximation to these tests multiplied by entries of $F$. The factors $z,w,zw$ preserve the input norms on the torus.

Use the normalized Stokes identity $\int_{\mathbb T} z u\,dm=\int_{\mathbb D}{\partial_{\bar z}} u\,dA$. Then

$$
H_z=p-DB_z,\qquad H_w=p-DB_w
$$

 have the claimed one-variable supports. For each analytic polynomial $h$, applying Stokes in the other variable gives

$$
\int_{\mathbb T^2} zw h (B_z-B_w)
          =\int_{{\mathbb D^2}}h({\partial_{\bar w}} U_z-{\partial_{\bar z}} U_w)
          =\int_{\mathbb T^2}zw h DC.
$$

 Thus $B=B_z-B_w-DC$ has the required Fourier zeros, and $D^2=0$ gives the identities in [(22.1.5)](#equation-fourier-subspaces-and-finite-sections-two-one-variable-inverses).

**Passage to general rows.** Apply the construction to $F(rz,rw)$ and take weak-star limits along $r\uparrow1$. The rows converge in $L^2(\mathbb T^2)$ by their Taylor expansions. Their uniform bounds imply convergence against any fixed $L^1$ weight in absolute mean by truncation. This passes all products in [(22.1.5)](#equation-fourier-subspaces-and-finite-sections-two-one-variable-inverses) to the limit. Fourier zeros persist. It remains to verify [(22.1.6)](#equation-fourier-subspaces-and-finite-sections-two-one-variable-inverses-2).

<a id="subsection-fourier-subspaces-and-finite-sections-pairing-over-tents"></a>

### (vi) Pairing over tents

For $z\in{\mathbb D}$ put $\rho_z=1-|z|$ and let $I_z$ be the arc of normalized length $\rho_z$ centered at its direction. Use the whole circle at zero. Put $R_x=I_z$ or $I_z\times I_w$ for $x=z$ or $(z,w)$, $\tau_x=|R_x|$ and let $dV_0$ be the corresponding area or product area. For functions with values in a Hilbert space set

$$
{\mathcal A} u(\xi)^2=\int_{x:\xi\in R_x}|u(x)|^2\,dV_0(x),\qquad
               T(E)=\{x:|R_x\setminus E|=0\}.
$$

 We use the implication

<a id="equation-fourier-subspaces-and-finite-sections-pairing-over-tents"></a>

$$
\int_{T(E)} |v|^2\tau\,dV_0\le L^2 |E|\quad\text{for all }E
   \quad\Longrightarrow\quad
  \int |u|\,|v|\tau\,dV_0\le C L\left\|{\mathcal A} u\right\|_1 .
\tag{22.1.7}
$$

**Proof.** Assume ${\mathcal A} u$ integrable. Let $O_j=\{{\mathcal A} u>2^j\}$, $j\in\mathbb Z$. Place $x$ in $D_j$ for the largest $j$ with $|O_j\cap R_x|>|R_x|/2$. These sets cover almost every $x$ with $u(x)\ne0$, by Fubini applied to the zero set of ${\mathcal A} u$. Write $O_j^*=\{M\mathbf1_{O_j}>1/2\}$, where $M$ is the uncentered interval or rectangle maximal operator. Its $L^2$ bound follows by iterating the one-variable bound. Hence $|O_j^*|\le C|O_j|$.

For $x\in D_j$, $R_x\subset O_j^*$ up to null sets and at least half of $R_x$ is outside $O_{j+1}$. Consequently

$$
\int_{D_j}|u|^2\tau\,dV_0
          \le2\int_{O_j^*\setminus O_{j+1}}({\mathcal A} u)^2\,dm
          \le C 2^{2j}|O_j| .
$$

 Apply Cauchy–Schwarz on $D_j$ and the hypothesis for $O_j^*$. The sum is bounded by $C L\sum_j2^j|O_j|\le 2C L\left\|{\mathcal A} u\right\|_1$. $\square$

<a id="subsection-fourier-subspaces-and-finite-sections-hilbert-space-derivatives-on-arbitrary-tents"></a>

### (vii) Hilbert space derivatives on arbitrary tents

For an analytic function $b$ of supremum norm at most one with Hilbert space values, $b'$ in one variable and $b_{zw}$ in two satisfy the hypothesis of [(22.1.7)](#equation-fourier-subspaces-and-finite-sections-pairing-over-tents) with absolute $L$.

**A localized kernel.** Up to a scalar factor of modulus one, $\rho_z b'(z)$ is convolution at $\arg z$ with $K_r=(1-r)\partial_\theta P_r/r$, $r=|z|>0$, where $P_r$ is the Poisson kernel. Split $K_r$ by even smooth cutoffs into odd pieces $K_{r,s}$ at distances $s(1-r)$ for $s=1,2,4,\ldots$. Use the central interval at $s=1$ and differences of successive cutoffs, ending when the circle is covered. With $\rho=1-r$,

$$
\left\|K_{r,s}\right\|_1\le C s^{-2},\qquad
    \left\|\partial_\theta K_{r,s}\right\|_1\le C s^{-2}/(s\rho),\qquad
    {\operatorname{supp}} K_{r,s}\subset\{|\theta|\le C s\rho\}.
$$

 Indeed the kernel and its derivative for $r\ge1/2$ have pointwise bounds $C\rho^2/(\rho+|\theta|)^{3+j}$, $j=0,1$. For $r<1/2$ both are bounded. By cancellation and integration by parts the Fourier coefficients at $n\ne0$ are bounded by $C s^{-2}\min(|n|s\rho,(|n|s\rho)^{-1})$. Their squared integral against $r\,dr/\rho$ is at most $C s^{-4}$.

**The product.** At $x\in T(E)$, the piece for $s,t$ of $\tau b_{zw}$ uses only boundary values in $\{M\mathbf1_E>c/(st)\}$ by enlargement of $R_x$. This set has measure at most $C(st)^2|E|$. Truncate the boundary function to that set. Hilbert space Parseval in both variables and the integrated bounds above give an $L^2(dV_0/\tau)$ norm at most $C(st)^{-1}|E|^{1/2}$ on the tent. Sum over $s,t$. The disk proof omits $t$.

**The product of derivatives.** Apply this to $F$ and $F\otimes F$. Subtract the two terms involving $F_{zw}$ from $(F\otimes F)_{zw}$ and use $\left\|a\otimes b+b\otimes a\right\|^2\ge2|a|^2|b|^2$. Thus $v=|F_z|\,|F_w|$ satisfies the hypothesis of [(22.1.7)](#equation-fourier-subspaces-and-finite-sections-pairing-over-tents) with an absolute constant as well. $\square$

<a id="subsection-fourier-subspaces-and-finite-sections-factoring-in-one-disk-at-a-time"></a>

### (viii) Factoring in one disk at a time

For a Hilbert space valued analytic function $h$ on one disk with smooth boundary values, let $T h$ be $h,h'$, or $b'\otimes h$, with $b$ analytic of norm at most one. We also allow $h$ to take values in a space $L^2(d\lambda;E)$ and use $b_\lambda'\otimes h_\lambda$ pointwise in $\lambda$ with a common bound on $b_\lambda$. We have

<a id="equation-fourier-subspaces-and-finite-sections-factoring-in-one-disk-at-a"></a>

$$
\left\|{\mathcal A}(T h)\right\|_1\le C\left\|h\right\|_1 .
\tag{22.1.8}
$$

 The $L^2$ version follows from the power series calculation $\int_{\mathbb D}|h'|^2\rho_z\,dA\le C\left\|h\right\|_2^2$, and for multiplication from $b'\otimes h=(b\otimes h)'-b\otimes h'$ and integration in the parameter. For $L^1$, write $h=d e$ with $d$ scalar outer, $|d|^2=|h|+\varepsilon$ on the circle. Then $\left\|d\right\|_2\left\|e\right\|_2\le\left\|h\right\|_1+\varepsilon$. Bound the area function of $d T e$ by the nontangential maximal function of $d$ times the area function of $T e$. For $d'e$ interchange roles. The maximal functions have $L^2$ bounds by Poisson domination and the interval maximal theorem. Use Cauchy–Schwarz and let $\varepsilon\downarrow0$.

In two variables write $T_z$ for the identity, differentiation in $z$, or tensor multiplication by $F_z$, and define $T_w$ likewise. First apply [(22.1.8)](#equation-fourier-subspaces-and-finite-sections-factoring-in-one-disk-at-a) in $w$ to $w\mapsto T_z h(\cdot,w)$ with Hilbert norm given by integration over $\{z:\xi\in I_z\}$ in area, for fixed $\xi\in{\mathbb T}$. Next integrate over $\xi$ and apply [(22.1.8)](#equation-fourier-subspaces-and-finite-sections-factoring-in-one-disk-at-a) in $z$ for every boundary $w$. Thus

<a id="equation-fourier-subspaces-and-finite-sections-factoring-in-one-disk-at-a-2"></a>

$$
\left\|{\mathcal A}(T_w T_z h)\right\|_1\le C\left\|h\right\|_{L^1(\mathbb T^2)}.
\tag{22.1.9}
$$

 Either order is allowed. The same estimate holds for $F_{zw}\otimes h=\partial_w(F_z\otimes h)-F_z\otimes h_w$. There is no factor depending on the dimension of the exterior space or on the length of $F$.

<a id="subsection-fourier-subspaces-and-finite-sections-the-mixed-derivative"></a>

### (ix) The mixed derivative

For a smooth function $u$ on the closed disk, integration of $\partial_z((1-|z|^2)zu)$ gives the identity

$$
\int_{\mathbb D} u\,dA=\int_{\mathbb D}(1-|z|^2)(2u+z\partial_z u)\,dA .
$$

 Treat conjugate rows as columns. Terms from differentiating the denominator of $p$ vanish in the exterior products, since they repeat the first vector. Hence

$$
U_z=\frac{{\overline F}\wedge\overline{F_z}}{|F|^4},\qquad
   V=\frac{2{\overline F}\wedge\overline{F_w}\wedge\overline{F_z}}{|F|^6}.
$$

 Unbarred derivatives hit only the denominator and the test. In one variable the first integral in [(22.1.6)](#equation-fourier-subspaces-and-finite-sections-two-one-variable-inverses-2) is bounded by

$$
C_\delta\int_{\mathbb D} |F_z|
                  \big(|h|+|h_z|+|F_z||h|\big)\rho_z\,dA .
$$

 Use [(22.1.7)](#equation-fourier-subspaces-and-finite-sections-pairing-over-tents), the derivative estimate, and [(22.1.8)](#equation-fourier-subspaces-and-finite-sections-factoring-in-one-disk-at-a).

In two variables apply the identity once in each variable. The second integral in [(22.1.6)](#equation-fourier-subspaces-and-finite-sections-two-one-variable-inverses-2) is bounded in modulus by

$$
\begin{aligned}
 C_\delta\int_{{\mathbb D^2}} \tau |F_z|\,|F_w| \big[&
      |h_{zw}|+ |h_z|(1+|F_w|) + |h_w|(1+|F_z|)\\
      &+|h|\big((1+|F_z|)(1+|F_w|)+|F_{zw}|\big)\big]\,dV_0 .
 \end{aligned}
$$

 Indeed the first derivatives of the reciprocal power are bounded by $C_\delta|F_z|$ or $C_\delta|F_w|$ and the mixed derivative by $C_\delta(|F_z||F_w|+|F_{zw}|)$. Use [(22.1.7)](#equation-fourier-subspaces-and-finite-sections-pairing-over-tents) with $v=|F_z|\,|F_w|$. Every term in the square brackets is a Hilbert norm of one of the functions controlled by [(22.1.9)](#equation-fourier-subspaces-and-finite-sections-factoring-in-one-disk-at-a-2) or the identity following it. This proves [(22.1.6)](#equation-fourier-subspaces-and-finite-sections-two-one-variable-inverses-2) and completes [Lemma 22.1.3](#lemma-two-one-variable-inverses). $\square$

**A simpler case.** For $m=2$, $V$ vanishes. One may also obtain [(22.1.5)](#equation-fourier-subspaces-and-finite-sections-two-one-variable-inverses) directly from disk solutions on fibers. In fact $H_z\wedge H_w$ has the required contraction, and its negative-negative coefficients vanish if one uses the disk moment choices above for $H_z,H_w$, by injectivity of $D$ on bivectors.

<a id="subsection-fourier-subspaces-and-finite-sections-a-formula-using-two-nested-families"></a>

### (x) A formula using two nested families

Let ${\mathcal L}=L^2(\mathbb T^2;E)$, and let $X_1\supset\cdots\supset X_k$ and $Y_1\subset\cdots\subset Y_k$ be closed subspaces. Assume $X_i$ is invariant under ${\mathcal Z}$, $Y_i$ under ${\mathcal W}$, and all their orthogonal projections commute. Denote by $P_i$ the projection onto $X_i\ominus X_{i+1}$, with $X_{k+1}=0$, and set $P_0=I-\operatorname{Proj}_{X_1}$. Put

<a id="equation-fourier-subspaces-and-finite-sections-a-formula-using-two-nested-families"></a>

$$
{\mathcal H}=\sum_{i=1}^k X_i\cap Y_i
          =\bigoplus_{i=1}^k \big({\operatorname{ran}} P_i\cap Y_i\big) .
\tag{22.1.10}
$$

 Indeed the components of a vector in $X_i\cap Y_i$ have indices $j\ge i$, and belong to $Y_i\subset Y_j$. The reverse inclusion is immediate. This space is closed and invariant under analytic multipliers. All operators on the underlying space are also used componentwise on exterior powers.

For $h\in{\mathcal H}$ set $h_i=P_i h$. From [(22.1.5)](#equation-fourier-subspaces-and-finite-sections-two-one-variable-inverses),

$$
B h_i\in X_i+Y_i .
$$

 Here a space on the right is understood with bivector values. To see this, approximate $B$ by its rectangular Fejér means. Each monomial has a nonnegative index in at least one variable. The products converge in $L^2$ by the uniform bounds and approximation of $h_i$ by bounded functions. The sum of the two subspaces is closed because their projections commute.

Define a triangular part of multiplication by $B$ by

$$
\mathcal T_B h=\sum_i V_i,\qquad V_i=\sum_{0\le r<i}P_r(B h_i).
$$

 Then $V_i\in Y_i$ and $B h_i-V_i\in X_i$. The two formulas

$$
g_i=H_w h_i-D V_i=H_z h_i+D(B h_i-V_i)
$$

 place $g_i$ in $Y_i^m$ and $X_i^m$, respectively. Since $D^2=0$, $Fg_i=h_i$. We obtain

<a id="equation-fourier-subspaces-and-finite-sections-a-formula-using-two-nested-families-2"></a>

$$
g=H_w h-D\mathcal T_B h\in\mathcal H^m,\qquad Fg=h .
\tag{22.1.11}
$$

<a id="subsection-fourier-subspaces-and-finite-sections-counting-changes-of-the-subspace"></a>

### (xi) Counting changes of the subspace

Partition the index list $0,\ldots,k$ by repeated bisection into left and right children of sizes differing by at most one. The strict triangle $r<i$ is the disjoint union of the rectangles $L\times R$ for siblings $L,R$. With $P_J=\sum_{j\in J}P_j$, the term for such a rectangle is

$$
P_L B P_R h .
$$

 At one depth the $L$'s are disjoint, as are the $R$'s. The sum at that depth has norm at most ${\left\|B\right\|_{\infty}}\left\|h\right\|_2$. There are at most $\lceil\log_2(k+1)\rceil$ depths. Thus [(22.1.11)](#equation-fourier-subspaces-and-finite-sections-a-formula-using-two-nested-families-2) proves [(22.1.2)](#equation-fourier-subspaces-and-finite-sections-2) for [(22.1.10)](#equation-fourier-subspaces-and-finite-sections-a-formula-using-two-nested-families) with parameter $k$.

**The finite arrays.** Take the rows to be the lists $(E_{ab})_{b\ge0}$ for fixed $a$. Let $p_1<\cdots<p_k$ be the indices of first occurrence of each distinct nonzero list. Set

$$
\begin{aligned}
 X_i &=\{h:{\widehat{h}}(a,b)=0\ \text{if }a<p_i\},\\
 Y_i &=\{h:{\widehat{h}}(a,b)\in E_{p_i,b}\ \text{for every }a,b\},
 \end{aligned}
$$

 where $a,b$ now range over $\mathbb Z$ and $E_{p_i,b}=0$ for $b<0$. All the hypotheses hold. In particular the $Y_i$ are nested. There is no need to commute projections onto $E_{ab}$ and $E_{a'b'}$ at different Fourier coefficients. Equation [(22.1.10)](#equation-fourier-subspaces-and-finite-sections-a-formula-using-two-nested-families) gives precisely the space in [§22.1](#section-fourier-subspaces-and-finite-sections). Interchange coordinates to take the smaller count. For the zero space the assertion is immediate. $\square$

**Examples.** If $p_1<\cdots<p_k$ and $q_1>\cdots>q_k$ are nonnegative integers, we get [(22.1.2)](#equation-fourier-subspaces-and-finite-sections-2) on $\sum_i z^{p_i} w^{q_i} H^2({\mathbb D^2})$. The same proof works on $\sum_i \theta_i(z)\psi_i(w) H^2({\mathbb D^2})$ for one-variable inner functions with $\theta_i\mid\theta_{i+1}$ and $\psi_{i+1}\mid\psi_i$. Take the corresponding inner multiples of the two one-variable Hardy spaces with the other coordinate unrestricted. The projections commute by the tensor product description.

<a id="subsection-fourier-subspaces-and-finite-sections-one-scalar-pairing-for-each-test-vector"></a>

### (xii) One scalar pairing for each test vector

Fix fields in [(22.1.5)](#equation-fourier-subspaces-and-finite-sections-two-one-variable-inverses) and an array as in [§22.1](#section-fourier-subspaces-and-finite-sections). Let $M_F:\mathcal H^m\to{\mathcal H}$ be the row operator. For each unit vector $h\in{\mathcal H}$ put

$$
t={\left\|M_F^* h\right\|},\qquad y=M_F^*h/t,\qquad
     v=D^*y={\overline F}\wedge y.
$$

 Here $t>0$ by [(22.1.2)](#equation-fourier-subspaces-and-finite-sections-2), and $D^*$ is the pointwise adjoint from vectors to bivectors on the full torus. We have

<a id="equation-fourier-subspaces-and-finite-sections-one-scalar-pairing-for-each-test"></a>

$$
\left\|v\right\|_2\le1,\qquad v\perp{\mathcal H}\otimes\Lambda^2\mathbb C^m,\qquad
                     {\overline F}\wedge v=0.
\tag{22.1.12}
$$

 Indeed $Du\in\mathcal H^m$ for each bivector $u$ over ${\mathcal H}$ and $\langle Du,M_F^*h\rangle=\langle D^2u,h\rangle=0$. Use inner products linear in the first entry.

Pair [(22.1.11)](#equation-fourier-subspaces-and-finite-sections-a-formula-using-two-nested-families-2) with $M_F^* h$ and divide by $t$. This gives

<a id="equation-fourier-subspaces-and-finite-sections-one-scalar-pairing-for-each-test-2"></a>

$$
\boxed{\quad
       \frac1t=\langle H_w h,y\rangle-
             \sum_{0\le r<i\le k}\langle B P_i h,P_r v\rangle .
          \quad}
\tag{22.1.13}
$$

 In particular the sum is determined up to an additive $C_\delta$, irrespective of the choices in [(22.1.5)](#equation-fourier-subspaces-and-finite-sections-two-one-variable-inverses). The supremum of $1/t$ over unit vectors is exactly $\mathfrak c_{{\mathcal H}}(F)$, by the same duality as for [(22.1.3)](#equation-fourier-subspaces-and-finite-sections-from-finite-arrays-to-boundary-measures). Consequently a uniform bound on these particular sums for polynomial rows implies the full theorem by [(22.1.1)](#equation-fourier-subspaces-and-finite-sections), and follows from a uniform bound for the full theorem.

**Additional identities.** For any subset $J\subset\{1,\ldots,k\}$ use $P_J h$ in [(22.1.11)](#equation-fourier-subspaces-and-finite-sections-a-formula-using-two-nested-families-2) and keep the same $y,v$ in the pairing. This gives

<a id="equation-fourier-subspaces-and-finite-sections-one-scalar-pairing-for-each-test-3"></a>

$$
\left|\,\sum_{i\in J}\sum_{r<i}
            \langle B P_i h,P_r v\rangle+\frac{\left\|P_J h\right\|^2}{t}\right|
          \le C_\delta{\left\|P_J h\right\|}.
\tag{22.1.14}
$$

 Thus a large value of $1/t$ prescribes coherent contributions from every group carrying substantial input mass.

<a id="subsection-fourier-subspaces-and-finite-sections-how-many-corners-must-a-witness-use"></a>

### (xiii) How many corners must a witness use?

For $J\subset\{1,\ldots,k\}$, put $\mathcal H_J=\sum_{j\in J}(X_j\cap Y_j)$. For the unit vector $h$ in [(22.1.13)](#equation-fourier-subspaces-and-finite-sections-one-scalar-pairing-for-each-test-2), we have

<a id="equation-fourier-subspaces-and-finite-sections-how-many-corners-must-a-witness"></a>

$$
{\left\|\operatorname{Proj}_{\mathcal H_J} h\right\|}\le
                         C_\delta t(1+\log(1+|J|)).
\tag{22.1.15}
$$

 Indeed [(22.1.11)](#equation-fourier-subspaces-and-finite-sections-a-formula-using-two-nested-families-2) applied to the sublist gives a solution in $\mathcal H_J^m$ for the projection of $h$. Pair it with $M_F^*h$, using $\mathcal H_J\subset{\mathcal H}$, and cancel one norm factor. Thus a capture of even half the squared norm forces $1+|J|\ge \exp(c_\delta/t-1)$. This uses all the parts of these corners, including their overlaps.

**A distance from the edge.** Set $Y_0=0$, $Y_{k+1}={\mathcal L}$, and let $Q_j$ be the projection onto $Y_j\ominus Y_{j-1}$ for $1\le j\le k+1$. The $P_iQ_j$ form an orthogonal resolution of the identity. A component in ${\mathcal H}$ has $j\le i$. It belongs to exactly the corners with labels in $[j,i]$. For $1\le d\le k$ take $J=\{d,2d,\ldots,\lfloor k/d\rfloor d\}$. Every interval of at least $d$ consecutive indices meets this list. By [(22.1.15)](#equation-fourier-subspaces-and-finite-sections-how-many-corners-must-a-witness),

<a id="equation-fourier-subspaces-and-finite-sections-how-many-corners-must-a-witness-2"></a>

$$
\left(\sum_{i-j+1\ge d}\left\|P_iQ_j h\right\|^2\right)^{1/2}
            \le C_\delta t(1+\log(1+k/d)).
\tag{22.1.16}
$$

 For example, if $k$ grows and $t\to0$, at any fixed positive fraction of the total width the mass in [(22.1.16)](#equation-fourier-subspaces-and-finite-sections-how-many-corners-must-a-witness-2) tends to zero.

**Simultaneous choice of the cuts.** All estimates above hold for an arbitrary sublist. Thus for any family of intervals on which one wants to bound the mass of $h$, it suffices to find a short list of labels meeting all the intervals. The intervals need not have equal length. This observation also applies to a different ordering obtained by interchanging $z,w$.

<a id="subsection-fourier-subspaces-and-finite-sections-a-second-vector-on-the-reverse-side"></a>

### (xiv) A second vector on the reverse side

Now take $m=2$ and $F$ polynomial. Identify a bivector with its scalar coefficient, and set $N=(-f_2,f_1)^t$, so $D u=N u$ on bivectors. Let

$$
{\mathcal K}=\mathcal H^\perp\subset{\mathcal L},\qquad
              L=\operatorname{Proj}_{{\mathcal K}}\mathcal T_B|_{{\mathcal H}}.
$$

 For the spaces [(22.1.10)](#equation-fourier-subspaces-and-finite-sections-a-formula-using-two-nested-families),

<a id="equation-fourier-subspaces-and-finite-sections-a-second-vector-on-the-reverse"></a>

$$
\mathfrak c_{{\mathcal H}}(F)\le C_\delta+{\left\|L\right\|},\qquad
           \delta{\left\|L\right\|}\le C_\delta+\mathfrak c_{{\mathcal H}}(F).
\tag{22.1.17}
$$

 In [(22.1.11)](#equation-fourier-subspaces-and-finite-sections-a-formula-using-two-nested-families-2) one can replace $\mathcal T_B h$ by $Lh$, since the discarded term multiplied by $N$ is in $\mathcal H^2$. If $g\in\mathcal H^2$ is any other solution, its difference from $H_w h-N Lh$ belongs to $N{\mathcal H}$. Indeed the difference is a pointwise multiple of $N$, and taking its determinant with $G^0$ shows the multiple lies in ${\mathcal H}$, since $\det(G^0,N)=1$. Use $|N|\ge\delta$ and $Lh\perp{\mathcal H}$ to get [(22.1.17)](#equation-fourier-subspaces-and-finite-sections-a-second-vector-on-the-reverse).

**The reverse estimate.** Use $y,v$ from [(22.1.12)](#equation-fourier-subspaces-and-finite-sections-one-scalar-pairing-for-each-test) and write $s={\left\|Fy\right\|}$. Set $u=\operatorname{Proj}_{{\mathcal K}}(|F|^{-2}v)$. Then

<a id="equation-fourier-subspaces-and-finite-sections-a-second-vector-on-the-reverse-2"></a>

$$
{\left\|u\right\|}\ge1-\delta^{-2}s^2,\qquad
       {\left\|\operatorname{Proj}_{\mathcal K^2} N u\right\|}\le\delta^{-1}s .
\tag{22.1.18}
$$

 In fact $v=N^*y\in{\mathcal K}$ and $NN^*=|F|^2I-F^*F$. Thus $\langle u,v\rangle=1-\int|Fy|^2/|F|^2$, while $N |F|^{-2}v=y-p Fy$. Projection kills $y$ and the contribution from the discarded part of $|F|^{-2}v$. This proves [(22.1.18)](#equation-fourier-subspaces-and-finite-sections-a-second-vector-on-the-reverse-2). The Hilbert space norms here are ordinary, unweighted boundary norms.

The quantity $s$ can be taken as close to $t$ as desired for vectors approaching the smallest singular value, as shown in [§22.1(xv)](#subsection-fourier-subspaces-and-finite-sections-a-restriction-on-both-sides-of-the-edge).

<a id="subsection-fourier-subspaces-and-finite-sections-a-restriction-on-both-sides-of-the-edge"></a>

### (xv) A restriction on both sides of the edge

Let $\lambda=\inf_{{\left\|h\right\|}=1}\left\|M_F^*h\right\|^2>0$ on the given nonzero space and $A=M_F M_F^*$. For unit vectors with $t^2\to\lambda$ we have $\left\|(A-\lambda I)h\right\|^2\le{\left\|A-\lambda I\right\|}(t^2-\lambda)$. It follows that $s={\left\|Ah\right\|}/t\to\sqrt\lambda$. This argument does not require an eigenvector.

The complement has the form

$$
{\mathcal K}=\bigoplus_{i<j}{\operatorname{ran}}(P_iQ_j)
               =\sum_{\ell=1}^{k+1} (X_\ell^\perp\cap Y_{\ell-1}^\perp).
$$

 A component at $(i,j)$ with $i<j$ is in the reverse corners with labels $i<\ell\le j$. Conjugating the functions and the coefficient Hilbert space changes invariance under $\overline{{\mathcal Z}},\overline{{\mathcal W}}$ into invariance under ${\mathcal Z},{\mathcal W}$. Read the list in reverse order to recover [(22.1.10)](#equation-fourier-subspaces-and-finite-sections-a-formula-using-two-nested-families).

For $J\subset\{1,\ldots,k+1\}$ let $\mathcal K_J$ be the sum of the indicated reverse corners. Apply [(22.1.2)](#equation-fourier-subspaces-and-finite-sections-2) in its form [(22.1.10)](#equation-fourier-subspaces-and-finite-sections-a-formula-using-two-nested-families) to the row $(-f_2,f_1)$ on the conjugate of $\mathcal K_J$. Equivalently on $\mathcal K_J$ the row is $(-\bar f_2,\bar f_1)$. The adjoint of this row on $\mathcal K_J$ is compressed multiplication by $N$. In testing the projection of $u$, one must use the larger space for the adjoint. More explicitly solve $N^*a=\operatorname{Proj}_{\mathcal K_J}u$ with $a\in\mathcal K_J^2$ and pair with $u$. By [(22.1.18)](#equation-fourier-subspaces-and-finite-sections-a-second-vector-on-the-reverse-2) we obtain

$$
{\left\|\operatorname{Proj}_{\mathcal K_J}u\right\|}
                   \le C_\delta s(1+\log(1+|J|)).
$$

 Taking multiples of $d$ gives

<a id="equation-fourier-subspaces-and-finite-sections-a-restriction-on-both-sides-of"></a>

$$
\left(\sum_{j-i\ge d}\left\|P_iQ_j u\right\|^2\right)^{1/2}
           \le C_\delta s(1+\log(1+(k+1)/d)).
\tag{22.1.19}
$$

 Thus if the cost becomes large for a pair, we can choose $t,s\to0$ with $s/t\to1$ and obtain two vectors of norm bounded below. Equations [(22.1.16)](#equation-fourier-subspaces-and-finite-sections-how-many-corners-must-a-witness-2) and [(22.1.19)](#equation-fourier-subspaces-and-finite-sections-a-restriction-on-both-sides-of) force each to be concentrated near the edge, on opposite sides.

<a id="subsection-fourier-subspaces-and-finite-sections-a-logarithm-with-scalar-coefficients"></a>

### (xvi) A logarithm with scalar coefficients

For a scalar $B$ with no negative-negative coefficients put $R=\operatorname{Proj}_{\{a<0\}}B$ using the first index. On the graded spaces of [§22.1](#section-fourier-subspaces-and-finite-sections) we have, for polynomial inputs,

<a id="equation-fourier-subspaces-and-finite-sections-a-logarithm-with-scalar-coefficients"></a>

$$
\operatorname{Proj}_{{\mathcal K}}\mathcal T_B h=\operatorname{Proj}_{{\mathcal K}}(R h).
\tag{22.1.20}
$$

 Use the ordering by the first coordinate in [§22.1(xi)](#subsection-fourier-subspaces-and-finite-sections-counting-changes-of-the-subspace). Each $(B-R) h_i$ belongs to $X_i$ and each $R h_i$ belongs to $Y_i$, by the supports and finite Fourier sums of the inputs. Thus $V_i=\operatorname{Proj}_{X_i^\perp}(R h_i)$, and what is discarded from $R h_i$ belongs to $X_i\cap Y_i$. This proves [(22.1.20)](#equation-fourier-subspaces-and-finite-sections-a-logarithm-with-scalar-coefficients), even when $R$ itself is only in $L^2$.

For $n\ge2$ take

$$
B_n=\sum_{j=1}^{2n}\frac{(w/z)^j-(z/w)^j}{j},\qquad
       \mathcal H_n=\sum_{\ell=1}^n z^{2\ell}w^{2n-2\ell} H^2 .
$$

 The $B_n$ have uniformly bounded supremum norm. For $w/z=\exp(i\theta)$, $|\theta|\le\pi$, bound the sine sum up to $1/|\theta|$ by $|\sin(j\theta)|\le j|\theta|$. On the tail use partial summation and the geometric sum bound $C/|\theta|$. At zero the sum vanishes.

On the line of total degree $2n$, take as $h$ the normalized sum of the $n$ generating monomials. Take as $v$ the normalized sum with odd first exponents $1,3,\ldots,2n-1$. Then $v\perp\mathcal H_n$, and the negative first frequencies alone give

<a id="equation-fourier-subspaces-and-finite-sections-a-logarithm-with-scalar-coefficients-2"></a>

$$
\langle\mathcal T_{B_n}h,v\rangle
          =\frac1n\sum_{1\le j\le\ell\le n}\frac1{2(\ell-j)+1}
          \ge c\log(1+n).
\tag{22.1.21}
$$

 Indeed keep the terms with $0\le\ell-j\le n/2$. The Fourier restriction and the norm bound in [(22.1.5)](#equation-fourier-subspaces-and-finite-sections-two-one-variable-inverses) alone can therefore give no better order for this projection. We next check a consequence of the other identities in [(22.1.5)](#equation-fourier-subspaces-and-finite-sections-two-one-variable-inverses).

<a id="subsection-fourier-subspaces-and-finite-sections-what-the-corona-row-prevents"></a>

### (xvii) What the corona row prevents

Suppose $m=2$ and [(22.1.5)](#equation-fourier-subspaces-and-finite-sections-two-one-variable-inverses) holds with common bound $K$. Write $R$ as in [(22.1.20)](#equation-fourier-subspaces-and-finite-sections-a-logarithm-with-scalar-coefficients), and set $G=H_w-NR$. Since $G=H_z+N(B-R)$, it belongs to $H^2({\mathbb D^2})^2$ and $\left\|G\right\|_2\le 2K$.

Let $\alpha,\beta$ be finite Blaschke products with $\alpha(0)=\beta(0)=0$. Then

<a id="equation-fourier-subspaces-and-finite-sections-what-the-corona-row-prevents"></a>

$$
\mathop{\rm ess\,sup}_{s,t\in{\mathbb T}}
      \left|\int_{\mathbb T} R(s\alpha(\xi),t\beta(\xi))\,dm(\xi)\right|
                      \le 3K C_1(\delta),
\tag{22.1.22}
$$

 where $C_1(\delta)$ is a disk corona bound in Euclidean norm. In particular, with $\alpha(\xi)=\xi^p,\ \beta(\xi)=\xi^q$, the sum of the Fourier terms on $p a+q b=0$ is bounded in $L^\infty$, uniformly over $p,q\ge1$.

**Proof.** Pull back $G,H_w,N,R$ by $\gamma(\xi)=(s\alpha(\xi),t\beta(\xi))$. By Fubini in $s,t,\xi$, for almost every $s,t$ the boundary identity holds, $R\circ\gamma\in L^2$ and $\left\|H_w\circ\gamma\right\|_\infty\le K$. Moreover $G\circ\gamma$ is the trace of a disk $H^2$ column with constant term $G(0,0)$. To see this approximate by analytic polynomials in $L^2(\mathbb T^2)$. The pullbacks converge in $L^2(\mathbb T^3)$, hence along a subsequence in the circle norm for almost all $s,t$. The same reasoning identifies the trace of $N\circ\gamma$ with the analytic composition, since convergence on compact subsets holds as well.

On each such disk choose an analytic row $A$ with $A(N\circ\gamma)=1$ and ${\left\|A\right\|_{\infty}}\le C_1(\delta)$ by the disk corona theorem. Then the integral on the left of [(22.1.22)](#equation-fourier-subspaces-and-finite-sections-what-the-corona-row-prevents) is

$$
\int_{\mathbb T} A(H_w\circ\gamma)\,dm - A(0)G(0,0),
$$

 proving the assertion. For $B_n$ in [(22.1.21)](#equation-fourier-subspaces-and-finite-sections-a-logarithm-with-scalar-coefficients-2) the diagonal mean of $R_n$ is $\sum_{j=1}^{2n}(t/s)^j/j$, of supremum $\sum_{j=1}^{2n}1/j$. So these $B_n$ cannot satisfy [(22.1.5)](#equation-fourier-subspaces-and-finite-sections-two-one-variable-inverses) for pairs at fixed $K,\delta$. $\square$

<a id="subsection-fourier-subspaces-and-finite-sections-two-projections-that-fail-to-commute"></a>

### (xviii) Two projections that fail to commute

The estimate on ordinary $H^2({\mathbb D^2})$ used for cyclic covers follows from [(22.1.11)](#equation-fourier-subspaces-and-finite-sections-a-formula-using-two-nested-families-2) with $k=1$, with a constant independent of the row length. It can thus be justified without the following projection assertion.

In Treil and Wick, arXiv:math/0409494, Lemma 6.6 [[46]](../references.md#ref-treil-wick), let $Q_z,Q_w$ be the subspaces of the pointwise kernel in $L^2$ analytic in the specified variable. The assertion that their orthogonal projections have product equal to projection onto the intersection fails for the row

$$
F=\tfrac16(1,z+w).
$$

 It satisfies $1/6\le|F|\le\sqrt5/6$. Its kernel consists of $N a$ with $N=(-(z+w),1)^t$, $a\in L^2(\mathbb T^2)$. The two analytic conditions on $Na$ are precisely those on $a$, by the second component. Under this identification the scalar norm has weight

$$
|N|^2=3+s+\bar s,\qquad s=z/w .
$$

 Now $N\bar s\in Q_w$. Its projection onto $Q_z$, in scalar coordinates, is invariant under simultaneous rotation of $z,w$, since the weight, input and subspace are invariant. If the projection belonged to the intersection it would be a constant $c$ in scalar coordinates, by nonnegativity of both Fourier indices. Weighted orthogonality of $\bar s-c$ to $1$ and $s$ would then imply $1=3c$ and $0=c$, a contradiction.

In general orthogonality to $U\cap L$ and $V\cap L$ does not imply orthogonality to $(U+V)\cap L$. The proof here only commutes the ambient projections in [(22.1.10)](#equation-fourier-subspaces-and-finite-sections-a-formula-using-two-nested-families).

For the independent scalar Hardy space result see also T. T. Trent, Linear Algebra Appl. 379 (2004), 213–227 [[47]](../references.md#ref-trent-hardy). The counterexample concerns the projection lemma alone. The remaining bidisk problem in this section is the uniform bound in [(22.1.13)](#equation-fourier-subspaces-and-finite-sections-one-scalar-pairing-for-each-test-2) for the data in [(22.1.5)](#equation-fourier-subspaces-and-finite-sections-two-one-variable-inverses), [(22.1.12)](#equation-fourier-subspaces-and-finite-sections-one-scalar-pairing-for-each-test), including the approximation sequence for [(22.1.4)](#equation-fourier-subspaces-and-finite-sections-a-single-column-for-all-measures).

<a id="section-frequency-windows"></a>

## 22.2. Frequency windows

Summability of the relative gaps is one way to separate the costs of many windows. The proof uses the estimate on oppositely ordered blocks in [§22.4](#section-oppositely-ordered-blocks). For the single hyperbolic strip the smallness condition in the window argument is unnecessary by [Theorem 17.3.1](analytic-disks-and-extensions.md#theorem-uniform-inversion-on-a-hyperbolic-strip).

Write $A=H^\infty(\mathbb D^2)$ and use Euclidean vector norms. Let $F\in A^m$ satisfy $0<\delta\le|F|\le1$ everywhere on the bidisk. We seek a bounded analytic column $G$ with $FG=1$. This section strengthens the estimates of [§22.4](#section-oppositely-ordered-blocks) in two ways.

<a id="theorem-division-with-rectangular-frequency-windows"></a>

#### Theorem 22.2.1. Division with rectangular frequency windows

 Suppose the nonconstant Taylor terms of $F$ lie in a finite list of rectangles with positive integer endpoints

$$
[p_i,P_i]\times[q_i,Q_i],\qquad 1\le i\le n .
$$

 Assume

$$
p_{i+1}\ge 2P_i,\qquad q_i\ge2 Q_{i+1},\qquad
                    \min(P_i/p_i,Q_i/q_i)\le H .
$$

 It suffices that for *some* fixed $b>0$,

<a id="equation-frequency-windows"></a>

$$
\sum_{i<n}\left[(P_i/p_{i+1})^b+(Q_{i+1}/q_i)^b\right]\le K .
\tag{22.2.1}
$$

 Then

$$
\boxed{{\left\|G\right\|_{\infty}}\le C(m,\delta,H,b,K).}
$$

 In particular, gaps of factors $2(i+1)^\alpha$ in both directions suffice for any $\alpha>0$, by taking $b>1/\alpha$. The other ratio inside each rectangle can be arbitrarily large.

<a id="theorem-a-hyperbolic-strip-with-small-consecutive-sums"></a>

#### Theorem 22.2.2. A hyperbolic strip with small consecutive sums

 A second estimate, made precise in [§22.2(i)](#subsection-frequency-windows-no-missing-bands-required), allows all frequencies in $R\le k l\le A_0 R$, with no imposed gaps. It requires a uniform smallness condition on sums of neighboring bands. The estimate is independent of $R$. An example in [§22.2(xii)](#subsection-frequency-windows-many-adjacent-bands-with-a-common-lower-bound) explains the distinction.

In both results the bound depends on $\delta$. The unrestricted assertion equivalent to [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices) remains unresolved here.

<a id="subsection-frequency-windows-no-missing-bands-required"></a>

### (i) No missing bands required

Fix a real even smooth cutoff $\phi$, one on $[-1/2,1/2]$ and zero outside $(-1,1)$. For $t\ge1$ let $\mathsf V_t^z$ be the multiplier $\phi(k/t)$ in the first coordinate, and similarly in the second coordinate. These operators have norm at most an absolute constant $C_\phi\ge1$ on $L^\infty(\mathbb T^2)$ by periodizing a scaled Schwartz kernel.

Take $R\ge1,\ A_0\ge1$ and let

$$
F=F(0,0)+h,\qquad
    {\operatorname{supp}}\widehat h\ \subset\ \{(k,l)\in\mathbb N^2:
                                      R\le k l\le A_0 R\}.
$$

 Here $\mathbb N$ starts at one. Write

$$
T= \lceil\log_2(4 A_0 R)\rceil,\qquad
    s=\lceil 3\log_2(T+1)\rceil,\qquad
    d_j=(\mathsf V_{2^{j+1}}^z-\mathsf V_{2^j}^z)h\quad(0\le j<T).
$$

 In particular $h=\sum_{0\le j<T} d_j$. One sufficient condition for [Theorem 22.2.2](#theorem-a-hyperbolic-strip-with-small-consecutive-sums) is

<a id="equation-frequency-windows-no-missing-bands-required"></a>

$$
\boxed{\quad
     \left\|\sum_{j\in J}d_j\right\|_\infty
           \le\delta/4\quad
  \text{for every interval \(J\) of at most \(s\) indices.}\quad}
\tag{22.2.2}
$$

 Under this condition $FG=1$ has a solution with ${\left\|G\right\|_{\infty}}\le C(m,\delta,A_0)$.

The condition can be weakened. In [(22.2.2)](#equation-frequency-windows-no-missing-bands-required) it is enough to test the disjoint intervals of length $s$ starting at $0,s,2s,\ldots$, including a possible shorter last interval. We will prove this version. The numerical multiplier three in $s$ may be replaced by any fixed positive constant, at the cost of changing the bound.

The hypotheses for the two theorems are different. In [Theorem 22.2.1](#theorem-division-with-rectangular-frequency-windows) a single block can be large. In [Theorem 22.2.2](#theorem-a-hyperbolic-strip-with-small-consecutive-sums) there may be a large number of adjacent nonzero $d_j$'s. [Theorem 22.2.1](#theorem-division-with-rectangular-frequency-windows) and [Theorem 22.2.2](#theorem-a-hyperbolic-strip-with-small-consecutive-sums) are consequences of one decomposition on moving intervals of indices. The interval used to estimate a piece may be much wider than the piece itself.

<a id="subsection-frequency-windows-cuts-in-one-variable"></a>

### (ii) Cuts in one variable

Take an analytic polynomial row $h$ of length $m$, ${\left\|h\right\|_{\infty}}\le1$. Use integers

$$
p_{i+1}\ge2p_i\ge2\quad(1\le i\le n),\qquad
     q_i\ge2q_{i+1}\quad(1\le i<n),\qquad q_n\ge1.
$$

 Assume $\mathsf V_{p_1}^z h=0$ and $\mathsf V_{p_{n+1}}^z h=h$. Set

$$
S_i=\mathsf V^z_{p_{i+1}}h,\quad D_i=S_i-S_{i-1}\quad (1\le i\le n),
     \qquad S_0=0 .
$$

 Require $w^{q_i}$ to divide $D_i$. Take $P_i\ge\max(p_i,\deg_z S_i)$, $Q_i\ge\max(q_i,\deg_w D_i)$. These are upper bounds, with no ratio hypothesis within a single block. Extend $P_i,Q_i$ by zero outside the list. For an integer $L\ge2$ assume

<a id="equation-frequency-windows-cuts-in-one-variable"></a>

$$
\sum_{i=1}^n\left(\frac{P_{i-L}}{p_i}
                          +\frac{Q_{i+L}}{q_i}\right)\le K .
\tag{22.2.3}
$$

<a id="theorem-cuts-in-one-variable"></a>

#### Theorem 22.2.3.

 There exist rows $g_i$ in the bidisk algebra with

<a id="equation-frequency-windows-cuts-in-one-variable-2"></a>

$$
h=\sum_i z^{\lceil p_i/4\rceil}w^{\lceil q_i/2\rceil}g_i,\qquad
  \boxed{\quad\sup_{\mathbb D^2}\sum_i |g_i|\le C(m,L,K).\quad}
\tag{22.2.4}
$$

 For rows of arbitrary norm multiply the bound by ${\left\|h\right\|_{\infty}}$.

The proof uses one input from [§22.4](#section-oppositely-ordered-blocks), the gap estimate [(22.4.13)](#equation-oppositely-ordered-blocks-analytic-factors-with-a-prescribed-initial) with a parameter as in [(22.4.19)](#equation-oppositely-ordered-blocks-preserving-a-degree-bound-in-the), proved in [§22.4(vii)](#subsection-oppositely-ordered-blocks-analytic-factors-with-a-prescribed-initial-gap)–[§22.4(x)](#subsection-oppositely-ordered-blocks-preserving-a-degree-bound-in-the-other-variable) there. We recall its precise form in [§22.2(vi)](#subsection-frequency-windows-leaving-enough-room-for-a-gap). The numerical separation two in this theorem is used in the support check, summation of geometric series and the identity in [§22.2(iv)](#subsection-frequency-windows-separating-the-two-changes). The constant for each $D_i$ is automatically bounded since every consecutive sum has norm at most $2C_\phi$.

**The change from the previous proof.** We compare two real functions $W_b,W_a$ with $a=i-L,\ b=i+L-1$, truncating at the ends. This moves all losses to distances $L$ from $i$. The estimate for $D_i$ follows from a rectangular difference of the entire sum $D_{a+1}+\cdots+D_b$.

<a id="subsection-frequency-windows-a-penalty-that-pays-for-the-change"></a>

### (iii) A penalty that pays for the change

Work on the torus, writing $x,y$ for the angles and $d$ for angular distance. Let $\ell$ run over the $4m$ real functionals given by the real and imaginary parts of individual entries, with both signs. Set $N_j=2C_\phi\sum_{t>j} Q_t$ for $0\le j\le n$, and put

<a id="equation-frequency-windows-a-penalty-that-pays-for-the"></a>

$$
U_j^\ell(x,y)=\max_v\{\ell(S_j(x,v))-N_j d(v,y)\},
                  \qquad W_j=\sum_\ell U_j^\ell .
\tag{22.2.5}
$$

 All are bounded by $C=C(m)$ in absolute value, allowing dependence on the fixed cutoff throughout. Their Lipschitz constants are at most $C P_j$ in $x$ by Bernstein's inequality and $C N_j$ in $y$.

The difference $N_{j-1}-N_j$ covers the full Lipschitz constant in $y$ of $D_j$. Using a maximizing $v$ for the previous step in [(22.2.5)](#equation-frequency-windows-a-penalty-that-pays-for-the) gives

$$
U_j^\ell(x,y)-U_{j-1}^\ell(x,y)
                                     \ge\ell(D_j(x,y)).
$$

 In fact the new term at $v$ differs from its value at $y$ by at most $2C_\phi Q_j d(v,y)$. The saved penalty pays for this entire difference. In particular

<a id="equation-frequency-windows-a-penalty-that-pays-for-the-2"></a>

$$
0=W_0\le W_1\le\cdots\le W_n\le C .
\tag{22.2.6}
$$

 There is no additive error in [(22.2.6)](#equation-frequency-windows-a-penalty-that-pays-for-the-2).

For fixed $i$ put

$$
a=\max(0,i-L),\qquad b=\min(n,i+L-1),\qquad B=S_b-S_a .
$$

 Sum the preceding inequalities and then change only the slow arguments of the two functions. For all $x,u,y,v$ we get

<a id="equation-frequency-windows-a-penalty-that-pays-for-the-3"></a>

$$
\begin{aligned}
 U_b^\ell(u,y)-U_a^\ell(x,v)&\ge\ell(B(u,v))-C E,\\
 E&=P_a d(x,u)+N_b d(y,v).
 \end{aligned}
\tag{22.2.7}
$$

 This step uses the estimate on each $D_j$ only at its own index in [(22.2.5)](#equation-frequency-windows-a-penalty-that-pays-for-the). The comparison [(22.2.7)](#equation-frequency-windows-a-penalty-that-pays-for-the-3) uses just the two endpoints.

<a id="subsection-frequency-windows-separating-the-two-changes"></a>

### (iv) Separating the two changes

With a fixed sufficiently large $C_0$, let

<a id="equation-frequency-windows-separating-the-two-changes"></a>

$$
\begin{aligned}
  L_i&=W_b-W_a,\\
  X_i(x,y)&=W_b(x,y)-\min_u\{W_b(u,y)+C_0P_a d(x,u)\},\\
  Y_i(x,y)&=\max_v\{W_a(x,v)-C_0N_b d(y,v)\}-W_a(x,y).
 \end{aligned}
\tag{22.2.8}
$$

 Summing [(22.2.7)](#equation-frequency-windows-a-penalty-that-pays-for-the-3) over $\ell$ and using the minimizing and maximizing arguments gives

$$
0\le X_i+Y_i\le L_i,\qquad
                          \sum_i L_i\le C(2L-1).
$$

 Both changes are nonnegative individually. The sum bound uses [(22.2.6)](#equation-frequency-windows-a-penalty-that-pays-for-the-2), as each increment of $W$ occurs at most $2L-1$ times. The Lipschitz bounds of $X_i$ in $y$ and $Y_i$ in $x$ are $C N_b,C P_a$, respectively.

Add the lower bounds [(22.2.7)](#equation-frequency-windows-a-penalty-that-pays-for-the-3) for all but one functional to obtain an upper bound for its error. Use

$$
W_b(u,y)-W_a(x,v)\le L_i(x,y)+X_i(u,y)+Y_i(x,v)+C_0 E .
$$

 Thus the absolute error in [(22.2.7)](#equation-frequency-windows-a-penalty-that-pays-for-the-3) is bounded by a constant times this last right side. At the four corners the differences of the two $U$'s cancel. For

$$
B^\Delta(u,v)=B(x,y)-B(u,y)-B(x,v)+B(u,v)
$$

 we have

<a id="equation-frequency-windows-separating-the-two-changes-2"></a>

$$
|B^\Delta(u,v)|\le
 C\big(L_i(x,y)+X_i(u,y)+Y_i(x,v)+E\big).
\tag{22.2.9}
$$

**Which coefficient to take.** Apply the multiplier

$$
(\mathsf V^u_{p_{i+1}}-\mathsf V^u_{p_i})\mathsf V^v_{q_i}
$$

 to $B^\Delta$, evaluating at $(x,y)$ in these two arguments. The result is exactly $-D_i(x,y)$. Indeed the first difference kills constants in $u$ and takes $B$ to $D_i$. On the support of this multiplier in $u$ the upper cutoff defining $S_b$ equals one, or $b=n$. The lower one defining $S_a$ vanishes there, or $a=0$. This uses $L\ge2$ and the factor two between the $p$'s. Finally $\mathsf V^v_{q_i}D_i(u,v)=0$ by divisibility in $w$.

<a id="subsection-frequency-windows-a-local-bound-for-the-smooth-cutoff"></a>

### (v) A local bound for the smooth cutoff

Let $\mathsf P_p$ denote Poisson averaging at radius $r=\exp(-1/p)$. For an analytic polynomial $g$ on one circle,

<a id="equation-frequency-windows-a-local-bound-for-the-smooth"></a>

$$
|\mathsf V_p g(x)|^{1/2}\le C\,\mathsf P_p(|g|^{1/2})(x).
\tag{22.2.10}
$$

 Indeed write $\mathsf V_p g$ as the multiplier with symbol $\phi(k/p)\exp(k/p)$ applied to $g(r\,\cdot)$. Its kernel is bounded by $C p(1+p d(x,u))^{-6}$ by the same periodization as in [§22.2(i)](#subsection-frequency-windows-no-missing-bands-required). By subharmonicity and comparison of Poisson kernels,

$$
|g(r\mathrm e^{iu})|^{1/2}\le\mathsf P_p(|g|^{1/2})(u)
        \le C(1+p d(x,u))^2 \mathsf P_p(|g|^{1/2})(x).
$$

 Square this bound and integrate against the absolute kernel. The product is integrable with a common bound since $6-4>1$. This gives [(22.2.10)](#equation-frequency-windows-a-local-bound-for-the-smooth) for scalars and vectors.

Use [(22.2.10)](#equation-frequency-windows-a-local-bound-for-the-smooth) twice on the polynomial in [(22.2.9)](#equation-frequency-windows-separating-the-two-changes-2), analytic in $u,v$ in the circle sense. For the first variable use the triangle inequality for the two cutoffs in [§22.2(iv)](#subsection-frequency-windows-separating-the-two-changes). The Poisson kernel bound gives $\mathsf P_p(d(x,\cdot)^{1/2})(x)\le C p^{-1/2}$. Taking square roots on the right in [(22.2.9)](#equation-frequency-windows-separating-the-two-changes-2), averaging, and squaring gives

<a id="equation-frequency-windows-a-local-bound-for-the-smooth-2"></a>

$$
\begin{aligned}
  |D_i|&\le C\big(L_i+M_i^x+M_i^y+e_i\big),\\
  M_i^x&=(\mathsf P_{p_i}^x\sqrt{X_i})^2+
                        (\mathsf P_{p_{i+1}}^x\sqrt{X_i})^2,\\
  M_i^y&=(\mathsf P_{q_i}^y\sqrt{Y_i})^2,\qquad
                  e_i=P_a/p_i+N_b/q_i .
 \end{aligned}
\tag{22.2.11}
$$

 In particular no ratio between $p_{i+1}$ and $p_i$ enters the constant in this estimate.

The errors satisfy $\sum_i e_i\le C K$. For the second part, change the order of summation to get

$$
\sum_i N_b/q_i=2C_\phi\sum_{j>L} Q_j\sum_{i\le j-L} 1/q_i
                    \le4C_\phi\sum_{j>L} Q_j/q_{j-L}.
$$

 This is precisely where the displacement by $L$ in [(22.2.3)](#equation-frequency-windows-cuts-in-one-variable) is used.

<a id="subsection-frequency-windows-leaving-enough-room-for-a-gap"></a>

### (vi) Leaving enough room for a gap

We use [(22.4.19)](#equation-oppositely-ordered-blocks-preserving-a-degree-bound-in-the) in [§22.4(x)](#subsection-oppositely-ordered-blocks-preserving-a-degree-bound-in-the-other-variable). For a nonnegative continuous $X(x,y)\le C(m)$, Lipschitz in $y$ with constant $J$, and integers $1\le M\le p,\ q\ge0$, there is a factor $U$ analytic up to continuous boundary values in $x$ and a Laurent polynomial of degree at most $q$ in $y$. Its difference from one has $x$ frequencies at least $M$. For any $\epsilon>0$ the factor can be chosen with

<a id="equation-frequency-windows-leaving-enough-room-for-a-gap"></a>

$$
|U|+c|1-U|+c(\mathsf P_p^x\sqrt X)^2
             \le 1+C\left(X+M/p+J/(q+1)\right)+\epsilon .
\tag{22.2.12}
$$

 The constants depend on the bound for $X$. For $q=0$ average a continuous choice in the parameter over the circle, exactly as in the proof of [(22.4.19)](#equation-oppositely-ordered-blocks-preserving-a-degree-bound-in-the) with the constant kernel. For positive $q$ the change in the denominator costs at most a factor of two.

Apply [(22.2.12)](#equation-frequency-windows-leaving-enough-room-for-a-gap) to $X_i$ for $i>L$, using

$$
M=p_{i-L},\qquad p=p_i\text{ or }p_{i+1},\qquad
                       q=\lfloor q_i/32\rfloor.
$$

 Take $U_i$ to be the average of the two factors. Both have the same prescribed gap and the same allowed negative degrees. Apply the reversed version to $Y_i$ for $i+L\le n$, using

$$
M=q_{i+L},\qquad p=q_i,\qquad q=\lfloor p_i/32\rfloor.
$$

 Call this factor $V_i$. Put the unused factors equal to one. Take $\epsilon=1/n$. From [(22.2.8)](#equation-frequency-windows-separating-the-two-changes), [(22.2.11)](#equation-frequency-windows-a-local-bound-for-the-smooth-2) and [(22.2.12)](#equation-frequency-windows-leaving-enough-room-for-a-gap),

<a id="equation-frequency-windows-leaving-enough-room-for-a-gap-2"></a>

$$
\begin{aligned}
 |U_i|+c|1-U_i|+c M_i^x&\le1+B_i \qquad(i>L),\\
 |V_i|+c|1-V_i|+c M_i^y&\le1+B_i \qquad(i+L\le n),\\
 B_i&=C(L_i+e_i)+1/n,\qquad
                   \sum_i B_i\le C(1+L+K).
 \end{aligned}
\tag{22.2.13}
$$

 Here $p_{i-L}\le P_a,\ q_{i+L}\le C N_b$ where used, and the Lipschitz errors are bounded by $C e_i$. The averaging for $U_i$ uses convexity and a smaller $c$.

<a id="subsection-frequency-windows-the-price-of-keeping-a-longer-interval"></a>

### (vii) The price of keeping a longer interval

Put

$$
\begin{array}{ll}
   A_i=\prod_{j>i} U_j,& C_i=(1-U_i) A_i,\\[2pt]
   T_i=\prod_{j<i} V_j,& E_i=(1-V_i) T_i.
 \end{array}
$$

 Every product has norm at most $\exp(C(1+L+K))$. Use $C'$ for constants depending on $m,L,K$. Multiply the first inequality of [(22.2.13)](#equation-frequency-windows-leaving-enough-room-for-a-gap-2) by $|A_i|$ and sum over $i>L$, telescoping $|A_i|-|U_i A_i|$. Use the second one with $|T_i|$ in the opposite order. The omitted indices for each of $M_i^x,M_i^y$ number at most $L$. We obtain

$$
\sum_i (|C_i|+|E_i|+M_i^x|A_i|+M_i^y|T_i|)\le C'.
$$

 In particular [(22.2.11)](#equation-frequency-windows-a-local-bound-for-the-smooth-2) gives $\sum_i |D_i A_i T_i|\le C'$. As in [(22.4.22)](#equation-oppositely-ordered-blocks-the-sum-and-its-supports), expanding $1-A_i=\sum_{k>i} C_k$, $1-T_i=\sum_{l<i} E_l$ gives

<a id="equation-frequency-windows-the-price-of-keeping-a-longer"></a>

$$
\begin{aligned}
 h={}&\sum_i D_i A_i T_i
       +\sum_k C_k\sum_{i<k}D_i
       +\sum_l E_l\sum_{i>l}D_i\\
     &\hspace{12mm} -\sum_{l+1<k} C_k E_l\sum_{l<i<k}D_i .
 \end{aligned}
\tag{22.2.14}
$$

 The sum of the absolute values of the terms of all four outer sums is bounded by $C'$. In the last three we may split each inner sum into up to $L+1$ consecutive pieces and retain such a bound, since every consecutive piece of the $D_i$'s has norm at most $2C_\phi$.

**Checking the first sum.** The negative degrees of $A_i$ occur only in $w$ and cost at most $\sum_{j>i}q_j/32\le q_i/32$. The negative degrees of $T_i$ occur only in $z$ and cost at most $p_i/32$. Since $D_i$ starts strictly above $p_i/2$ in $z$ and at least at $q_i$ in $w$, this term contains the monomial in [(22.2.4)](#equation-frequency-windows-cuts-in-one-variable-2) at $i$. All checks concern Fourier supports on the torus and can first be made on Fejér approximants preserving the gaps.

<a id="subsection-frequency-windows-assigning-the-remaining-terms"></a>

### (viii) Assigning the remaining terms

The bounds for the starting frequencies of the other factors are as follows, whenever the factors are nonzero.

$$
\begin{array}{c|cc}
               &z&w\\ \hline
 C_k\ (k>L)    &p_{k-L}&-q_k/16\\
 E_l\ (l+L\le n)&-p_l/16&q_{l+L}
 \end{array}
$$

 These bounds follow from the gaps in [(22.2.12)](#equation-frequency-windows-leaving-enough-room-for-a-gap) and geometric summation of the degrees in the other coordinate.

**The second sum.** Keep the prefix $i\le k-L$ as one piece. It starts at least at $q_{k-L}$ in $w$, so its product with $C_k$ contains the monomial in [(22.2.4)](#equation-frequency-windows-cuts-in-one-variable-2) at $k-L$. Keep each of the at most $L-1$ remaining $D_i$'s separately. Each product contains its own monomial since $q_k\le q_i$ and $C_k$ uses only nonnegative $z$ powers.

**The third sum.** Keep the suffix $i\ge l+L$ as one piece. It starts strictly above $p_{l+L}/2$ in $z$. Its product with $E_l$ contains the monomial at $l+L$. Each of the remaining terms has its own monomial since $p_l\le p_i$.

**The fourth sum.** Keep $l<i\le k-L$ as one piece if it is nonempty. Then $p_l\le p_{k-L}$, and $C_k E_l$ has $z$ powers at least $(15/16)p_{k-L}$. The piece supplies $w$ powers at least $q_{k-L}$, so the product contains the monomial at $k-L$. Again there are at most $L-1$ remaining $D_i$'s. For each one the two possible losses are bounded by $p_i/16,q_i/16$, and its own monomial suffices.

Group by the assigned index and divide by its monomial. All quotients are in the bidisk algebra, with the sum of their norms bounded pointwise on the torus by $C'$. Apply the maximum principle to the resulting vector with the sum norm. This proves [(22.2.4)](#equation-frequency-windows-cuts-in-one-variable-2). $\square$

In particular, the large distance between the endpoints in [(22.2.7)](#equation-frequency-windows-a-penalty-that-pays-for-the-3) is compatible with the exact supports in [(22.2.4)](#equation-frequency-windows-cuts-in-one-variable-2). It costs a fixed number of extra pieces in [(22.2.14)](#equation-frequency-windows-the-price-of-keeping-a-longer).

<a id="subsection-frequency-windows-a-local-error-in-the-splitting"></a>

### (ix) A local error in the splitting

Here is the version of [Theorem 22.4.3](#theorem-a-relaxed-frequency-condition-on-the-summands) we will use. Suppose $0<\delta\le |F|\le1$ and

$$
F=\sum_{j=1}^d u_j(z)v_j(w)+\sum_{t=1}^d h_t ,
$$

 where $u_j,v_j$ are bounded analytic scalar and row functions, respectively. Suppose the $h_t$ have representations [(22.2.4)](#equation-frequency-windows-cuts-in-one-variable-2). Use a common bound $B$ for the factors, the $h_t$'s and the absolute sums in [(22.2.4)](#equation-frequency-windows-cuts-in-one-variable-2). At *every* index $i$ for $h_t$ assume a splitting

<a id="equation-frequency-windows-a-local-error-in-the-splitting"></a>

$$
\begin{aligned}
 h_t&=a_i+b_i+c_i,\qquad
           \deg_z a_i\le H p_i,\qquad \deg_w b_i\le H q_i ,\\
       {\left\|a_i\right\|_{\infty}}+{\left\|b_i\right\|_{\infty}}&\le B,\qquad
                       {\left\|c_i\right\|_{\infty}}\le\delta/(4d).
 \end{aligned}
\tag{22.2.15}
$$

 All terms belong to $A^m$. The indices and thresholds may be different for each $h_t$. Then there is a solution of norm at most $C(m,\delta,d,B,H)$.

**Reason for the error allowance.** Repeat [§22.4(ii)](#subsection-oppositely-ordered-blocks-the-character-argument-for-a-finite-family) and [§17.3(xxviii)](analytic-disks-and-extensions.md#subsection-a-hyperbolic-strip-when-can-an-index-be-selected)–[§17.3(xxxi)](analytic-disks-and-extensions.md#subsection-a-hyperbolic-strip-choosing-the-two-radii-independently) on a sequence with unbounded costs. The existence of a character $\chi$ killing $F$, the dichotomy for coordinate powers, and the vanishing of the unavailable lists in the character use no splitting. Select the available lists successively. For selected lists the bounds in [(22.2.15)](#equation-frequency-windows-a-local-error-in-the-splitting) relative to the exponents in [(22.2.4)](#equation-frequency-windows-cuts-in-one-variable-2) are at most $4H$. Freeze $a_i,b_i$ in their low degree variables by the same phase constraints. Include their frozen values among the one-variable tests for choosing ordinary points. Unavailable lists are small there as in [§17.3(xxxi)](analytic-disks-and-extensions.md#subsection-a-hyperbolic-strip-choosing-the-two-radii-independently). At a selected index the extra term $c_i$ costs at most $\delta/(4d)$ both in the character and at the ordinary point. Thus, with arbitrarily small remaining error,

$$
|F(z,w)|\le|\chi(F)|+\delta/2+o(1),
$$

 which is impossible. This proves the assertion. $\square$

In particular we may apply either result to each of finitely many bounded lists with a background of separated products, using $\delta/(4d)$ for the block bound in [Theorem 22.2.2](#theorem-a-hyperbolic-strip-with-small-consecutive-sums).

<a id="subsection-frequency-windows-proof-of"></a>

### (x) Proof of [Theorem 22.2.1](#theorem-division-with-rectangular-frequency-windows)

Take $h=F-F(0,0)$, so ${\left\|h\right\|_{\infty}}\le2$. Use the $p_i,q_i,P_i,Q_i$ of [Theorem 22.2.1](#theorem-division-with-rectangular-frequency-windows) in [Theorem 22.2.3](#theorem-cuts-in-one-variable), adding $p_{n+1}=2P_n$. Then the $D_i$ are exactly the original blocks. Indeed at $p_{i+1}$ the smooth cutoff keeps every exponent through $P_i$, and it kills the entire next block and every later one. Thus all the hypotheses on supports hold.

Take $L=\max(2,\lceil b\rceil)$. Write the two adjacent ratios as $\alpha_j=P_j/p_{j+1}$, $\beta_j=Q_{j+1}/q_j$. For $i>L$,

$$
\frac{P_{i-L}}{p_i}\le\prod_{j=i-L}^{i-1}\alpha_j
              \le\frac1L\sum_{j=i-L}^{i-1}\alpha_j^L
              \le\frac1L\sum_{j=i-L}^{i-1}\alpha_j^b .
$$

 The first inequality uses $p_j\le P_j$, and the last uses $\alpha_j\le1$. Similarly for $i+L\le n$,

$$
\frac{Q_{i+L}}{q_i}\le\prod_{j=i}^{i+L-1}\beta_j
                        \le\frac1L\sum_{j=i}^{i+L-1}\beta_j^b .
$$

 Summing gives [(22.2.3)](#equation-frequency-windows-cuts-in-one-variable) with the very same $K$ as in [(22.2.1)](#equation-frequency-windows). [Theorem 22.2.3](#theorem-cuts-in-one-variable) therefore gives [(22.2.4)](#equation-frequency-windows-cuts-in-one-variable-2) with the required uniformity.

For [(22.2.15)](#equation-frequency-windows-a-local-error-in-the-splitting), if $P_i\le H p_i$, use the prefix through $i$ and the remaining suffix. The suffix has $w$ degree at most $q_i$. Otherwise use the prefix through $i-1$ and the suffix starting at $i$. This prefix has $z$ degree at most $p_i$ and the suffix has $w$ degree at most $H q_i$. The norm bounds follow from the smooth cutoffs, and the error is zero in both choices. Empty sums are allowed. Apply [§22.2(ix)](#subsection-frequency-windows-a-local-error-in-the-splitting) with the single list and the constant row as background. $\square$

**A variant.** For example, [(22.2.3)](#equation-frequency-windows-cuts-in-one-variable) can also hold if only every third gap grows. If in each three consecutive gaps one has $\alpha_j\le C/(j+1)^2$, and the analogous condition holds independently for $\beta$, use the products above with $L=3$. This need not give [(22.2.1)](#equation-frequency-windows) for any $b$. The same conclusion follows directly from [(22.2.3)](#equation-frequency-windows-cuts-in-one-variable) and [(22.2.15)](#equation-frequency-windows-a-local-error-in-the-splitting).

<a id="subsection-frequency-windows-proof-of-2"></a>

### (xi) Proof of [Theorem 22.2.2](#theorem-a-hyperbolic-strip-with-small-consecutive-sums)

Take integers $0=b_0<b_1<\cdots<b_n=T$ with increments $s$ except possibly the last, which is at most $s$. Replace $w$ by $w^c$ in $F,h$ where $c=\lceil 8A_0\rceil$. The upper and lower bounds on the full row persist. Use

$$
p_i=2^{b_{i-1}},\qquad q_i=2^{T-b_i}
                         \quad(1\le i\le n),\qquad p_{n+1}=2^T .
$$

 For the new $h$, each $D_i$ is precisely $\sum_{b_{i-1}\le j<b_i} d_j(z,w^c)$. Thus ${\left\|D_i\right\|_{\infty}}\le\delta/4$. On this support the original exponents satisfy $p_i/2<k<p_{i+1}$, so

$$
q_i\le cR/p_{i+1}\le c l
                       \le 2c A_0 R/p_i\le c\,2^T/p_i .
$$

 Here $4 A_0 R\le2^T<8 A_0 R$. Take $P_i=p_{i+1},\ Q_i=c\,2^T/p_i$ in [Theorem 22.2.3](#theorem-cuts-in-one-variable). The endpoint conditions there hold since $k\ge1$ and $k\le A_0 R$.

Take $L=2$ in [(22.2.3)](#equation-frequency-windows-cuts-in-one-variable). Each nonzero ratio $P_{i-2}/p_i$ equals $2^{-s}$. Likewise $Q_{i+2}/q_i=c\,2^{-s}$. Neither comparison uses the possibly shorter last increment. Since $n\le T$, the sum in [(22.2.3)](#equation-frequency-windows-cuts-in-one-variable) is at most $1+c$. If $s=\lceil \alpha\log_2(T+1)\rceil$ with $\alpha>0$, take $L\ge2$ with $(L-1)\alpha\ge1$. The same calculation gives the factor $2^{-(L-1)s}$ in each comparison. Thus [(22.2.4)](#equation-frequency-windows-cuts-in-one-variable-2) holds with common bounds.

In [(22.2.15)](#equation-frequency-windows-a-local-error-in-the-splitting) put $c_i=D_i$ for the single list. The prefix ending before $i$ has $z$ degree at most $p_i$. The suffix starting after $i$ has $w$ degree at most $c\,2^T/p_{i+1}=c q_i$. This proves the required splitting and yields the solution for $F(z,w^c)$. Average that solution over the rotations $w\mapsto\zeta w,\ \zeta^c=1$. The averaged column is a function of $z,w^c$ with the same bound. It therefore gives a solution for the original row. $\square$

<a id="subsection-frequency-windows-many-adjacent-bands-with-a-common-lower-bound"></a>

### (xii) Many adjacent bands with a common lower bound

Let $r\ge1$ be an integer, $R=2^r$, and put

$$
e_j(z)=\frac1{2^j}\sum_{k=2^j}^{2^{j+1}-1} z^k,\qquad
   u(z,w)=\frac1{r+1}\sum_{j=0}^r e_j(z)e_{r-j}(w).
$$

 Let $\omega=\exp(2\pi i/3)$, $v(z,w)=u(\omega z,w)$ and use the row

$$
F=\tfrac13(1-u,\ 1-v).
$$

 Both entries have a zero on the torus, at $(1,1)$ and $(\bar\omega,1)$, respectively. The nonconstant support lies in $R\le k l\le 4R$. It includes every pair in each of $r+1$ abutting dyadic rectangles.

Clearly $|F|\le2\sqrt2/3$. For each $j$, at most half the integers in $[2^j,2^{j+1})$ are divisible by three. For $j=0$ this is immediate. For $j\ge1$, split into pairs of consecutive integers. Since $|1+\omega^k|=1$ off the multiples of three, it follows that

$$
|u+v|\le 3/2,\qquad
              |F|\ge |2-u-v|/(3\sqrt2)\ge1/(6\sqrt2).
$$

 For an interval of at most $s$ consecutive smooth bands in [(22.2.2)](#equation-frequency-windows-no-missing-bands-required), the difference of the two endpoint cutoffs sees at most $s+2$ of the summands in $u,v$. Each summand before division by $r+1$ has norm at most one. The norm in [(22.2.2)](#equation-frequency-windows-no-missing-bands-required) is consequently at most $C(s+2)/(r+1)$, tending to zero with $r$. The hypotheses of [Theorem 22.2.2](#theorem-a-hyperbolic-strip-with-small-consecutive-sums) hold for large $r$.

In this example there is also a short direct solution using the sum of the entries. The example illustrates only the support and size hypotheses. The proof of [Theorem 22.2.2](#theorem-a-hyperbolic-strip-with-small-consecutive-sums) requires no lower bound for any fixed linear combination.

**What the proof leaves open.** For the full hyperbolic region, one does not have [(22.2.2)](#equation-frequency-windows-no-missing-bands-required) from the corona lower bound. Even a single monomial with a large coefficient can violate [(22.2.2)](#equation-frequency-windows-no-missing-bands-required). The difficulty is to handle arbitrarily long lists of windows of substantial norm. The estimates give no bound in this situation.

<a id="section-successive-frequency-blocks"></a>

## 22.3. Successive frequency blocks

For blocks increasing in both directions the proof constructs columns on the successive prefixes. The separation and relative width conditions bound the influence of recent changes. A common prefix bound then passes to a locally uniform limit.

A row $F$ of $m$ holomorphic functions on $\mathbb D^2$ is normalized here if $0<\delta\le |F|\le1$, with the Euclidean norm. The full problem asks for a column $G$ satisfying

$$
FG=1,\qquad {\left\|G\right\|_{\infty}}\le C(m,\delta).
$$

 This section gives an estimate for rows built out of arbitrarily many blocks. It uses the power estimates developed for [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices).

<a id="theorem-successive-frequency-blocks"></a>

#### Theorem 22.3.1.

 Let $H\ge1$. There is $L=L(m,\delta)>1$ with the following property. Suppose the nonconstant Taylor terms of a normalized row are supported in the union of rectangles

$$
[a_j,A_j]\times[b_j,B_j],\qquad j=1,2,\ldots,
$$

 with positive integer endpoints, finitely or countably many. Suppose

<a id="equation-successive-frequency-blocks"></a>

$$
\begin{aligned}
       &a_{j+1}\ge L A_j,\qquad b_{j+1}\ge L B_j,\\
       &\min(A_j/a_j,B_j/b_j)\le H .
 \end{aligned}
\tag{22.3.1}
$$

 Then $FG=1$ has a solution with

$$
\boxed{{\left\|G\right\|_{\infty}}\le C(m,\delta,H).}
$$

 The number of blocks, their positions and the larger of the two ratios in each block are unrestricted. The coordinate with the smaller ratio can change from block to block.

There is no assumption on the sum of the sizes of the blocks or their variation on the torus. The proof uses an estimate on the second exterior power to carry a solution forward while keeping its norm bounded. The two frequency gaps in [(22.3.1)](#equation-successive-frequency-blocks) are substantial restrictions. No claim for overlapping blocks in general is made here.

<a id="subsection-successive-frequency-blocks-smaller-gaps-and-a-precise-hypothesis"></a>

### (i) Smaller gaps and a precise hypothesis

Let $F_0$ be a constant row, $F_j=F_{j-1}+\Delta_j$, with the Taylor support of $\Delta_j$ in the $j$-th rectangle. For the next statement replace the first line of [(22.3.1)](#equation-successive-frequency-blocks) by

<a id="equation-successive-frequency-blocks-smaller-gaps-and-a-precise-hypothesis"></a>

$$
a_{j+1}\ge (1+\eta)A_j,\qquad
       b_{j+1}\ge (1+\eta)B_j, \qquad \eta>0.
\tag{22.3.2}
$$

 Assume, for fixed $d,D$, that

<a id="equation-successive-frequency-blocks-smaller-gaps-and-a-precise-hypothesis-2"></a>

$$
0<d\le |F_j|\le D\quad\text{on }\overline{\mathbb D}^2,\qquad j\ge0.
\tag{22.3.3}
$$

 We may assume $D\ge1$.

<a id="theorem-smaller-gaps-and-a-precise-hypothesis"></a>

#### Theorem 22.3.2.

 Under [(22.3.2)](#equation-successive-frequency-blocks-smaller-gaps-and-a-precise-hypothesis), [(22.3.3)](#equation-successive-frequency-blocks-smaller-gaps-and-a-precise-hypothesis-2) and the ratio condition in [(22.3.1)](#equation-successive-frequency-blocks), all prefixes admit solutions $F_jY_j=1$ of norm at most $C(m,d,D,\eta,H)$. The same bound holds for a locally uniform limit.

**Why this gives [Theorem 22.3.1](#theorem-successive-frequency-blocks).** For $L\ge 2$ a de la Vallée Poussin multiplier in the first coordinate, equal to one through degree $A_j$ and zero from degree $2A_j$, extracts $F_j$ from $F$. Its norm is at most 3 by writing it as a difference of two multiples of Fejér means. Thus ${\left\|F_j\right\|_{\infty}}\le3$. Set $r=\exp(-c/A_j)$ for $c>0$. By Bernstein's inequality and the zero of order $a_{j+1}$ in the tail,

$$
|F_j(z,w)-F(rz,w)|\le 3c+4\exp(-cL)\quad ((z,w)\in\mathbb D^2).
$$

 For the last prefix the tail is zero. Bernstein for vectors follows by using scalar linear functionals. First take $c$ small and then $L$ large to make the bound at most $\delta/2$. Also $|F_0|=|F(0,0)|\ge\delta$. This proves [(22.3.3)](#equation-successive-frequency-blocks-smaller-gaps-and-a-precise-hypothesis-2) by continuity of the polynomials. With $\eta=1$, [Theorem 22.3.2](#theorem-smaller-gaps-and-a-precise-hypothesis) applies and the conclusion follows by normal families since the Taylor prefixes converge on compact sets. $\square$

<a id="subsection-successive-frequency-blocks-a-small-number-of-negative-powers"></a>

### (ii) A small number of negative powers

On $\mathbb T^2$, use the boundary values of $A={H^\infty}(\mathbb D^2)$. For a scalar, vector or tensor $u$ write

$$
{\operatorname{pole}}(u)\le (k,l) \quad\text{if}\quad z^k w^l u\in A .
$$

 In this notation fractions in upper bounds on $k,l$ are rounded down. The pole bounds add under products and take their coordinatewise maximum under sums. A bounded expression with no negative powers belongs to $A$. These assertions follow directly by shifting the Fourier indices, or by Poisson extension.

**A shifted inverse.** For any fixed $0<\tau<1$, for each $j\ge1$ there is a column $u_j$ on the torus satisfying

<a id="equation-successive-frequency-blocks-a-small-number-of-negative-powers"></a>

$$
F_j u_j=1,\qquad {\left\|u_j\right\|_{\infty}}\le C_\tau,\qquad
                    {\operatorname{pole}}(u_j)\le \tau(a_j,b_j).
\tag{22.3.4}
$$

 Here and until the end of [Theorem 22.3.2](#theorem-smaller-gaps-and-a-precise-hypothesis), constants may depend on $m,d,D,\eta,H$. Suppose $A_j\le H a_j$. For $k=\lfloor\tau a_j\rfloor\ge1$, the derivative $\partial_z F_j$ is bounded by $D H a_j\le 2 D H k/\tau$. Equation [(23.7.12)](trees-cuts-and-variation.md#equation-oscillation-rational-ratios-and-chord-estimates-a-power-with-a-small-exponent) in [§23.7(x)](trees-cuts-and-variation.md#subsection-oscillation-rational-ratios-and-chord-estimates-an-estimate-by-variation-on-chords) gives $F_j U=z^k$ with a bounded analytic column of uniform norm. Use $u_j=z^{-k}U$. If $k=0$, the degree in $z$ is bounded by $H/\tau$. Apply [(23.7.12)](trees-cuts-and-variation.md#equation-oscillation-rational-ratios-and-chord-estimates-a-power-with-a-small-exponent) with exponent one. To remove that exponent, solve $F_j(0,w)y(w)=1$ by the disk corona theorem [[11]](../references.md#ref-carleson-corona) and use $y+U(1-F_j y)/z$. The boundedness follows by monomial division. The other ratio in [(22.3.1)](#equation-successive-frequency-blocks) uses $w$ instead.

In [(23.7.12)](trees-cuts-and-variation.md#equation-oscillation-rational-ratios-and-chord-estimates-a-power-with-a-small-exponent) the first step solves for a high power by using disk solutions on caps of width comparable to the reciprocal derivative bound. The delayed equations [(10.1.2)](cofactors-and-the-analytic-correction.md#equation-contour-formulas-and-determinant-splitting-a-second-use-of-the-contour-2) and [(10.1.10)](cofactors-and-the-analytic-correction.md#equation-contour-formulas-and-determinant-splitting-an-exact-solution-with-one-logarithm) reduce the power to the chosen fraction. The proof below needs [(22.3.4)](#equation-successive-frequency-blocks-a-small-number-of-negative-powers) for only one sufficiently small fixed $\tau$. One may substitute [(22.3.4)](#equation-successive-frequency-blocks-a-small-number-of-negative-powers) as a hypothesis in place of the ratio bound.

<a id="subsection-successive-frequency-blocks-an-error-controlled-by-recent-changes"></a>

### (iii) An error controlled by recent changes

Throughout the proof take

$$
0<\tau<\min(1/100,\eta/(100(1+\eta))),\qquad
                0<c<1/(2D^2).
$$

 For a row $f$ in the range $d\le |f|\le D$ define

$$
s_f=|f|^2,\qquad p_f=f^*/s_f,\qquad
       \gamma_f=\exp(-c s_f)/s_f^2 .
$$

 For brevity use $s_j,p_j,\gamma_j$ for these functions of $F_j$ on $\mathbb T^2$, and put

<a id="equation-successive-frequency-blocks-an-error-controlled-by-recent-changes"></a>

$$
d_j=|\Delta_j|,\qquad
       P_j=\sum_{i=1}^j r^{j-i}d_i^2,\qquad P_0=0
\tag{22.3.5}
$$

 with $0<r<1$ to be fixed. Thus $P_j\le4D^2/(1-r)$.

<a id="lemma-approximation-lemma"></a>

#### Lemma 22.3.3. Approximation lemma

 For some fixed $r<1$ there are Laurent polynomials $\widetilde p_j,\widetilde\gamma_j$, with pole bounds $\tau(a_j,b_j)$ for $j\ge1$, such that pointwise

<a id="equation-successive-frequency-blocks-an-error-controlled-by-recent-changes-2"></a>

$$
|\widetilde p_j-p_j|+|\widetilde\gamma_j-\gamma_j|
                                   \le C\sqrt{P_j}.
\tag{22.3.6}
$$

 At $j=0$ take the exact constants. In particular all approximants are uniformly bounded.

**Polynomials in the values of the row.** For $T(f)=p_f$ or $T(f)=\gamma_f$ there are polynomials $T_k(f,\bar f)$ of degree at most $C_0(k+1)$ in the conjugates such that, for $d\le |f|,|g|\le D$,

<a id="equation-successive-frequency-blocks-an-error-controlled-by-recent-changes-3"></a>

$$
|(T-T_k)(f)-(T-T_k)(g)|\le C \theta^k |f-g|
\tag{22.3.7}
$$

 for fixed $\theta<1$. Taylor expansion of the scalar functions of $s_f$ at $D^2$ gives geometric convergence with their first derivatives on $[d^2,D^2]$, since the interval lies inside the disk of convergence. Use $|s_f-s_g|\le 2D|f-g|$ and multiply by $f^*$ for $p_f$.

<a id="subsection-successive-frequency-blocks-how-to-keep-the-pole-bounds-small"></a>

### (iv) How to keep the pole bounds small

Choose $k_0\ge1$ so large that

$$
C_0(k+1)(1+\eta)^{-k}\le\tau
                                  \qquad(k\ge k_0).
$$

 For $T$ in [§22.3(iii)](#subsection-successive-frequency-blocks-an-error-controlled-by-recent-changes) put

$$
\widetilde T_j=T(F_0)+
       \sum_{i=1}^{j-k_0}
         \big(T_{j-i}(F_i,\overline{F_i})
                -T_{j-i}(F_{i-1},\overline{F_{i-1}})\big).
$$

 An empty sum is zero. Each summand has pole bounds $C_0(j-i+1)(A_i,B_i)$. By [(22.3.2)](#equation-successive-frequency-blocks-smaller-gaps-and-a-precise-hypothesis) these are at most $\tau(a_j,b_j)$. This choice uses a more accurate polynomial for changes further in the past.

For $k<k_0$ the omitted differences are bounded by $C\theta^k d_i$ on enlarging the constant, by the Lipschitz bounds on $T$. Telescoping and [(22.3.7)](#equation-successive-frequency-blocks-an-error-controlled-by-recent-changes-3) give

$$
|\widetilde T_j-T(F_j)|\le C\sum_{i=1}^j\theta^{j-i} d_i
                                 \le C'\sqrt{P_j},
$$

 where $\theta^2<r<1$. The last step uses Cauchy–Schwarz and a geometric series. This proves [(22.3.6)](#equation-successive-frequency-blocks-an-error-controlled-by-recent-changes-2). $\square$

**Restoring the equation exactly.** Define

$$
q_j=\widetilde p_j+(1-F_j\widetilde p_j)u_j,\qquad
                           q_0=p_0 .
$$

 Then

<a id="equation-successive-frequency-blocks-how-to-keep-the-pole-bounds"></a>

$$
F_jq_j=1,\qquad {\operatorname{pole}}(q_j)\le2\tau(a_j,b_j)\quad(j\ge1),
      \qquad |q_j-p_j|\le C\sqrt{P_j}.
\tag{22.3.8}
$$

 In particular $|q_j|\le C$. These columns may have negative powers. The next construction uses them only in combinations for which the negative powers cancel.

<a id="subsection-successive-frequency-blocks-an-update-on-the-exterior-square"></a>

### (v) An update on the exterior square

Use column bivectors with Euclidean norm in the basis $e_i\wedge e_j$, $i<j$. For a row $f$, contraction means

$$
\iota_f(u\wedge v)=(fu)v-(fv)u .
$$

 A row bivector acts on a column bivector by the bilinear coordinate pairing. The operator norm of $\iota_f$ is at most $|f|$.

Keep a column bivector $W_j$ on the torus, starting with $W_0=0$. The proposed analytic solution is

<a id="equation-successive-frequency-blocks-an-update-on-the-exterior-square"></a>

$$
Y_j=q_j+\iota_{F_j} W_j .
\tag{22.3.9}
$$

 It satisfies $F_jY_j=1$ since a second contraction by the same row gives zero. At a step $j\to j+1$ write $f=F_j$, $g=F_{j+1}$, $\Delta=g-f$ and use a prime for the new values of indexed quantities. Put $W=W_j,\ q=q_j,\ p=p_j,\ s=s_j$. For a large fixed $M\ge1$ set

<a id="equation-successive-frequency-blocks-an-update-on-the-exterior-square-2"></a>

$$
\begin{aligned}
         \ell&=1+c\Delta f^*,\\
         k&=-M^{-2}\widetilde\gamma_j\,(\Delta\wedge f) W,\\
         W'&=(\ell+k) W+q'\wedge q .
 \end{aligned}
\tag{22.3.10}
$$

 There are no conjugates of $W$ in the formulas. The factor $\ell$ will provide a decrease proportional to $|\Delta|^2$ after a change of scale. The much smaller $k$ cancels a term of first order in $\Delta$.

**The cancellation of negative powers.** Contracting the last line of [(22.3.10)](#equation-successive-frequency-blocks-an-update-on-the-exterior-square-2) by $g$ gives the exact identity

<a id="equation-successive-frequency-blocks-an-update-on-the-exterior-square-3"></a>

$$
Y'=Y-(\Delta q)q'+\iota_\Delta W
                         +(\ell-1+k)\iota_g W .
\tag{22.3.11}
$$

 In particular the term $q'$ alone has disappeared. Only terms with a factor of $\Delta$ have to be checked.

<a id="subsection-successive-frequency-blocks-every-solution-column-is-analytic"></a>

### (vi) Every solution column is analytic

We prove by induction that

<a id="equation-successive-frequency-blocks-every-solution-column-is-analytic"></a>

$$
{\operatorname{pole}}(W_j)\le 4\tau(a_j,b_j)\quad (j\ge1),
                       \qquad Y_j\in A^m.
\tag{22.3.12}
$$

 For the first step take the bounds on all previous degrees and poles to be zero. In general write $n=(a_{j+1},b_{j+1})$. Before the step the bounds for $q,W,\widetilde\gamma_j$ are at most $2\tau n,4\tau n,\tau n$, respectively. The new $q'$ has bound at most $2\tau n$ by [(22.3.8)](#equation-successive-frequency-blocks-how-to-keep-the-pole-bounds). In both coordinates the starting powers of $\Delta$ are at least the corresponding components of $n$.

For $\ell-1$ we lose at most the degrees $(A_j,B_j)$ from the conjugated row. Thus its two initial powers are at least

$$
\frac{\eta}{1+\eta} n \ \ge\  100\tau n .
$$

 For $k$ the total pole cost against $\Delta$ is at most $5\tau n$. Consequently $\ell,k\in A$, and [(22.3.10)](#equation-successive-frequency-blocks-an-update-on-the-exterior-square-2) gives the claimed bound on $W'$ since $q'\wedge q$ costs at most $4\tau n$. All the terms added to $Y$ in [(22.3.11)](#equation-successive-frequency-blocks-an-update-on-the-exterior-square-3) are in $A^m$ by the same inequalities. The starting column $p_0$ is constant. This proves [(22.3.12)](#equation-successive-frequency-blocks-every-solution-column-is-analytic). $\square$

<a id="claim-the-inductive-reserve-for-the-bivector"></a>

#### Claim 22.3.4. The inductive reserve for the bivector

 Set

<a id="equation-successive-frequency-blocks-every-solution-column-is-analytic-2"></a>

$$
R_j=W_j+p_j\wedge q_j,\quad
    m_j=M\exp(c s_j/2),\quad X_j=R_j/m_j .
\tag{22.3.13}
$$

 The bivector $R_j$ is only used for estimates. Formula [(22.3.9)](#equation-successive-frequency-blocks-an-update-on-the-exterior-square) gives

$$
Y_j=p_j+\iota_{F_j}R_j.
$$

 Thus $|X_j|\le1$ at every step will suffice. Starting with $R_0=0$, we will in fact maintain a small reserve depending on $P_j$.

<a id="subsection-successive-frequency-blocks-the-errors-from-the-two-inverses"></a>

### (vii) The errors from the two inverses

Continue to use the notation of a single step, with $a=q-p,\ a'=q'-p'$, $D_1=|\Delta|$ and $P=P_j$. All the following estimates are pointwise on the torus. Assume $|X_j|\le1$, so that $|W|\le C M$ and $|k|\le C D_1/M$. The constants will be independent of $M$.

Expanding [(22.3.10)](#equation-successive-frequency-blocks-an-update-on-the-exterior-square-2), [(22.3.13)](#equation-successive-frequency-blocks-every-solution-column-is-analytic-2) yields

<a id="equation-successive-frequency-blocks-the-errors-from-the-two-inverses"></a>

$$
\begin{aligned}
 R'={}&(\ell+k)R+p'\wedge p
               +(p'-(\ell+k)p)\wedge a\\
       &\hspace{28mm} + a'\wedge(p-p')+a'\wedge a .
 \end{aligned}
\tag{22.3.14}
$$

 Indeed the change of center subtracts $(\ell+k)p\wedge q$ and adds $p'\wedge q'$ to the recursion for $W$. By [(22.3.8)](#equation-successive-frequency-blocks-how-to-keep-the-pole-bounds) and [(22.3.5)](#equation-successive-frequency-blocks-an-error-controlled-by-recent-changes),

$$
|a|\le C\sqrt P,\qquad |a'|\le C(\sqrt P+D_1),\qquad
                         |p'-p|\le C D_1 .
$$

 Consequently the last three terms in [(22.3.14)](#equation-successive-frequency-blocks-the-errors-from-the-two-inverses) together have size at most $C(D_1^2+P)$. The absence of an error of order $\sqrt P$ alone is essential here.

Use the Euclidean inner product linear in the first argument on bivectors. Let $X=X_j$, and put

$$
A_1=\frac{\overline{\Delta\wedge f}}{s^2 m_j},\qquad
           \beta=\ell\exp(c(s-s')/2).
$$

 In particular $|A_1|\le C D_1/M$. Since $p'\wedge p=\overline{\Delta\wedge f}/(s's)$ and $|s'-s|\le C D_1$, we have

$$
(p'\wedge p)/m_{j+1}
                       =A_1+O(D_1^2/M).
$$

<a id="subsection-successive-frequency-blocks-cancellation-of-the-first-order-term"></a>

### (viii) Cancellation of the first order term

The scalar $k$ in [(22.3.10)](#equation-successive-frequency-blocks-an-update-on-the-exterior-square-2) satisfies

$$
k=-\langle X,A_1\rangle + O\big((D_1^2+P)/M\big).
$$

 In fact replacing $W$ by $R$ costs at most $C D_1\sqrt P/M^2$, since $p\wedge q=p\wedge a$. Replacing $\widetilde\gamma_j$ by $\gamma_j$ costs at most $C D_1\sqrt P/M$, by [(22.3.6)](#equation-successive-frequency-blocks-an-error-controlled-by-recent-changes-2). Finally $\gamma_j/M^2=1/(s^2 m_j^2)$. Dividing [(22.3.14)](#equation-successive-frequency-blocks-the-errors-from-the-two-inverses) by $m_{j+1}$ gives

<a id="equation-successive-frequency-blocks-cancellation-of-the-first-order-term"></a>

$$
X'=\beta X + A_1-\langle X,A_1\rangle X+E,\qquad
                 |E|\le C(D_1^2+P)/M ,
\tag{22.3.15}
$$

 where the ratio $m_j/m_{j+1}=1+O(D_1)$ has been absorbed in the estimate on the small term involving $k$.

**The main decrease.** Since $s'-s=2{\operatorname{Re}}(\Delta f^*)+D_1^2$, we obtain

<a id="equation-successive-frequency-blocks-cancellation-of-the-first-order-term-2"></a>

$$
\begin{aligned}
 |\beta|^2
  &\le\exp(2c{\operatorname{Re}}(\Delta f^*)+c^2D^2 D_1^2+c(s-s'))\\
  &\le\exp(-c D_1^2/2)\le 1-c_1 D_1^2
 \end{aligned}
\tag{22.3.16}
$$

 for a fixed $c_1>0$. Also $|\beta-1|\le C D_1$. There is an exact real inner product identity

$$
{\operatorname{Re}}\langle A_1-\langle X,A_1\rangle X,X\rangle
                     =(1-|X|^2){\operatorname{Re}}\langle A_1,X\rangle .
$$

 Writing $U=1-|X|^2\ge0$, squaring [(22.3.15)](#equation-successive-frequency-blocks-cancellation-of-the-first-order-term) now gives

<a id="equation-successive-frequency-blocks-cancellation-of-the-first-order-term-3"></a>

$$
U'\ge U+c_1 D_1^2(1-U)
                 -\frac C M (D_1 U+D_1^2+P).
\tag{22.3.17}
$$

 The change of $\beta$ from 1 in the cross term costs at most $C D_1^2/M$. The square of the error is also covered by [(22.3.17)](#equation-successive-frequency-blocks-cancellation-of-the-first-order-term-3), since $P,D_1$ are bounded by fixed constants.

<a id="subsection-successive-frequency-blocks-keeping-a-reserve-for-the-next-step"></a>

### (ix) Keeping a reserve for the next step

Decrease $c_1$ in [(22.3.17)](#equation-successive-frequency-blocks-cancellation-of-the-first-order-term-3) so that $4D^2 c_1\le(1-r)/4$, and increase $M$ to arrange

$$
2D C/M\le (1-r)/4,\qquad C/M\le c_1/2 .
$$

 Then

$$
U'\ge \frac{1+r}{2}U + (c_1/2)D_1^2-(C/M)P .
$$

 Take $\kappa>0$ at most $c_1/2$, small enough that $\kappa P_j\le 1/2$ for every $j$. Finally take $M$ large enough that $C/M\le (1-r)\kappa/2$. If $U\ge\kappa P$, then

$$
U'\ge\kappa(rP+D_1^2)=\kappa P'.
$$

 Since $U_0=1$, $P_0=0$, induction proves $1-|X_j|^2\ge\kappa P_j$ for every $j$. By [(22.3.12)](#equation-successive-frequency-blocks-every-solution-column-is-analytic), [(22.3.13)](#equation-successive-frequency-blocks-every-solution-column-is-analytic-2) and the norm of the contraction,

$$
{\left\|Y_j\right\|_{\infty}}\le d^{-1}+D M \exp(cD^2/2).
$$

 This proves [Theorem 22.3.2](#theorem-smaller-gaps-and-a-precise-hypothesis). $\square$

**What the two gaps did.** The frequency hypotheses allowed the unbounded number of steps to be treated simultaneously. Each solution may use all positive frequencies. Only the poles of the auxiliary bivectors in [(22.3.10)](#equation-successive-frequency-blocks-an-update-on-the-exterior-square-2) had to be counted. The main multiplier $1+c\Delta f^*$ was analytic because every new frequency dominated every previous one in both coordinates. The correction to it used conjugates of older functions and a memory of their variation. These were needed only to bounded accuracy as in [(22.3.6)](#equation-successive-frequency-blocks-an-error-controlled-by-recent-changes-2).

The inclusion of both gaps causes difficulty in trying to apply this construction to an arbitrary row, even after dilation. For example a term of high degree in $z$ can have degree zero in $w$. Multiplication by a previously conjugated row may then introduce negative powers of $w$. The next result needs only one coordinate for a weaker bound when $m=2$.

<a id="subsection-successive-frequency-blocks-a-matrix-of-determinant-one"></a>

### (x) A matrix of determinant one

For the rest of this section use $A=A(\mathbb D^2)$, the bidisk algebra continuous on the closed bidisk. Suppose rows $f,g\in A^2$ have lengths in $[d,D]$. Use $p_f=f^*/|f|^2$ as before, and $J_f=(-f_2,f_1)^{\mathsf T}$. For a column $u$ let $L_u=(-u_2,u_1)$, so $L_u y=\det(u,y)$. Suppose for an integer $n\ge1$ that

<a id="equation-successive-frequency-blocks-a-matrix-of-determinant-one"></a>

$$
f-g\in z^{2n}A^2,\qquad
          f u=g v=1,\qquad z^n u,z^n v\in A^2 ,
          \qquad |u|\le K,\quad |v|\le K'
\tag{22.3.18}
$$

 on the torus. Take $K,K'\ge1$. The following matrix lies in $A^{2\times2}$, with $D_0=f-g$:

<a id="equation-successive-frequency-blocks-a-matrix-of-determinant-one-2"></a>

$$
T=I+v D_0-J_g(D_0 v)L_u .
\tag{22.3.19}
$$

 Indeed the two negative powers together cost at most $2n$.

Directly $gT=f$. Also $L_u J_f=1$, and $v D_0 J_f-J_g(D_0v)=J_g-J_f$. For the latter identity use $D_0J_f=-gJ_f$, or expand the two components using $gv=1$. Thus $T J_f=J_g$. Since $\det(y,J_f)=fy$ for every column $y$, it follows that $\det T=1$.

For a solution $fY=1$ put $b_f=\det(p_f,Y)$. On the torus $Y=p_f+J_f b_f$. Using $TY$ for the new solution gives exactly

<a id="equation-successive-frequency-blocks-a-matrix-of-determinant-one-3"></a>

$$
b_g=b_f+\det(p_g,Tp_f),\qquad
      |\det(p_g,Tp_f)|\le C(d,D)KK' |g-f| .
\tag{22.3.20}
$$

 Indeed use [(22.3.19)](#equation-successive-frequency-blocks-a-matrix-of-determinant-one-2) and $|p_g-p_f|\le C|g-f|$. A change to any other solution in $A^2$ only adds an element of $A$ to $b_g$, by taking the determinant of the two solutions.

<a id="subsection-successive-frequency-blocks-two-estimates-with-a-choice-of-intervals"></a>

### (xi) Two estimates with a choice of intervals

Let $f_0,\ldots,f_N\in A^2$ have lengths in $[d,D]$ on the closed bidisk. Suppose $f_0$ has a solution of norm at most $B$. Let $1\le n_0\le\ldots\le n_N$ be integers, and suppose

<a id="equation-successive-frequency-blocks-two-estimates-with-a-choice-of"></a>

$$
f_{i+1}-f_i\in z^{2n_i} A^2,\qquad
                      {\left\|\partial_z f_i\right\|_{\infty}}\le H n_i .
\tag{22.3.21}
$$

 The derivative condition includes $i=N$. Write $M(f)$ for the minimum cost in the sense of an infimum over bounded holomorphic solutions.

<a id="theorem-two-estimates-with-a-choice-of-intervals"></a>

#### Theorem 22.3.5.

 For some $\alpha,\sigma\in(0,1)$ set

$$
L_{ij}=(1+\log(n_j/n_i))^\sigma\quad(i<j).
$$

 For $p=1,2$ define

<a id="equation-successive-frequency-blocks-two-estimates-with-a-choice-of-2"></a>

$$
u_{ij,p}=L_{ij}\left\|f_j-f_i\right\|_{L^p(\mu)},\qquad
 V_p=\sup_\mu\ \min_{\mathcal P}
          \sum_{[i,j]\in\mathcal P}\phi_p(u_{ij,p}),
\tag{22.3.22}
$$

 where $\phi_1(t)=t$ and $\phi_2(t)=t+t^2$. Here $\mu$ ranges over probabilities on $\mathbb T^2$ and $\mathcal P$ over partitions of the integer interval $[0,N]$ with integer endpoints. The intervals in the sum are between consecutive partition points. Then

<a id="equation-successive-frequency-blocks-two-estimates-with-a-choice-of-3"></a>

$$
M(f_N)\le C\left(1+B+
                  \min\{ V_1,(1+V_2)^\alpha\}\right).
\tag{22.3.23}
$$

 The constants and exponents depend only on $d,D,H$.

The choice of partition may depend on the measure. The direct choice of all the consecutive intervals, for $n_i=2^i$, gives in particular

$$
M(f_N)\le C\left(1+B+
             \max_{\mathbb T^2}\sum_{i<N}|f_{i+1}-f_i|\right).
$$

 Here the variation is that of the rows themselves. The exponential estimate in [§23.7(x)](trees-cuts-and-variation.md#subsection-oscillation-rational-ratios-and-chord-estimates-an-estimate-by-variation-on-chords) uses the variation of their directions, which can be much smaller.

<a id="subsection-successive-frequency-blocks-cost-of-one-interval"></a>

### (xii) Cost of one interval

For every $i\le j$ there is $v_{ij}$ with

<a id="equation-successive-frequency-blocks-cost-of-one-interval"></a>

$$
f_j v_{ij}=1,\qquad z^{n_i}v_{ij}\in A^2,\qquad
                      |v_{ij}|\le C L_{ij}
\tag{22.3.24}
$$

 on the torus, taking $L_{ii}=1$. Indeed use [(23.7.12)](trees-cuts-and-variation.md#equation-oscillation-rational-ratios-and-chord-estimates-a-power-with-a-small-exponent) for $z^{n_j}$. For $n_i\ge2$, take $k=\lfloor n_i/2\rfloor$ and use [(10.1.2)](cofactors-and-the-analytic-correction.md#equation-contour-formulas-and-determinant-splitting-a-second-use-of-the-contour-2) there:

$$
E_k=1-z^{8k}U_k,\qquad f_j V_k=z^{2k} E_k
$$

 with bounded columns and scalars. Lift $z^{n_i}E_k$ using $V_k$. Double $k$ until $8k\ge n_j$. The difference of the first and last $E$'s has a lift with norm at most $C$ times one plus the number of steps to the power $\sigma<1$, by [(8.5.9)](delayed-division-and-powers.md#equation-improvement-of-the-logarithmic-exponent-keeping-a-power-of-the-coordinate). Use the solution for $z^{n_j}$ to lift $1-E$ at the last step. When $n_i=1$, start at $k=1$ with the bounded lift of $E_1$ in [§10.1(vi)](cofactors-and-the-analytic-correction.md#subsection-contour-formulas-and-determinant-splitting-an-exact-solution-with-one-logarithm) there.

The bounded analytic lifts of $z^{n_i}$ can be taken in the bidisk algebra at a factor of two in the bound. Indeed each $f_j$ has a solution $Y^0\in A^2$ for 1 by the maximal ideal theorem, since the characters are evaluations by polynomial density. Dilate the bounded lift to radius $r<1$ and add $Y^0$ times the discrepancy, which tends uniformly to zero as $r\uparrow1$.

For every $j$ choose a solution in $A^2$, and let $b_j$ be the scalar on $\mathbb T^2$ from [(22.3.20)](#equation-successive-frequency-blocks-a-matrix-of-determinant-one-3). Its class modulo $A$ is intrinsic. Use $u=v_{ii},\ v=v_{ij}$ in [(22.3.20)](#equation-successive-frequency-blocks-a-matrix-of-determinant-one-3). Thus $b_j-b_i$, modulo $A$, has a representative bounded pointwise by $C L_{ij}|f_j-f_i|$.

<a id="subsection-successive-frequency-blocks-a-multiplier-at-a-cut"></a>

### (xiii) A multiplier at a cut

For a norm-one complex measure $\nu$ annihilating $A$, take $\mu=|\nu|$. Summing the last estimate on a partition minimizing [(22.3.22)](#equation-successive-frequency-blocks-two-estimates-with-a-choice-of-2) for $p=1$ bounds ${\left|\int b_N\,d\nu\right|}$ by $C(B+V_1)$. By Hahn–Banach this bounds the distance to $A$. Subtract an analytic column $J_{f_N}a$ from the final solution so that the scalar becomes $b_N-a$. Its norm bound on the torus gives the first estimate of [(22.3.23)](#equation-successive-frequency-blocks-two-estimates-with-a-choice-of-3).

For $p=2$, fix any probability $\mu$ on the torus, put $\mathcal H=\overline A^{L^2(\mu)}$, and work on $\mathcal X=L^2(\mu)/\mathcal H$. This is a Hilbert space and multiplication by any $h\in A$ acts with norm at most ${\left\|h\right\|_{\infty}}$. Write $x_i=[b_i]$. For $i<j$, let $u=v_{ii}$ and set

$$
h=f_j u=1+(f_j-f_i)u\in A .
$$

 The norm of $h$ is uniformly bounded. We claim

<a id="equation-successive-frequency-blocks-a-multiplier-at-a-cut"></a>

$$
{\left\|h x_j-x_i\right\|}\le C,\qquad
                      {\left\|(1-h)x_l\right\|}\le C\quad(l\le i).
\tag{22.3.25}
$$

 For the first assertion choose a solution $Y_i$ for $f_i$ and take $Y_j=Y_i+Y_j^0(1-f_jY_i)$ where $f_jY_j^0=1$. Then $\det(u,Y_j-Y_i)\in A$ by [(22.3.21)](#equation-successive-frequency-blocks-two-estimates-with-a-choice-of). Expanding the two determinants shows that $h b_j-b_i$ is congruent to $\det(u,p_i-p_j)$ modulo $A$, where $p_i=p_{f_i}$. This proves the bound. For the second use $1-h\in z^{n_i} A$ and

$$
z^{n_l} b_l\equiv -z^{n_l}\det(v_{ll},p_l)
                                             \pmod A ,
$$

 obtained from $\det(z^{n_l}v_{ll},Y_l)\in A$. All the bounds in [(22.3.25)](#equation-successive-frequency-blocks-a-multiplier-at-a-cut) are independent of the interval length.

<a id="subsection-successive-frequency-blocks-grouping-the-intervals"></a>

### (xiv) Grouping the intervals

For three partition points $r<i<j$ put

$$
x=x_i-x_r,\qquad y=x_j-x_i .
$$

 With the multiplier $h=f_j v_{ii}$, [(22.3.25)](#equation-successive-frequency-blocks-a-multiplier-at-a-cut) gives ${\left\|(1-h)x\right\|}+{\left\|h y\right\|}\le C$. In particular for a fixed $K\ge1$

<a id="equation-successive-frequency-blocks-grouping-the-intervals"></a>

$$
{\left\|x\right\|}\le K{\left\|x-y\right\|}+K .
\tag{22.3.26}
$$

 Suppose ${\left\|x\right\|},{\left\|y\right\|}\le R$ with $R\ge 8K$. If ${\left\|x\right\|}\le3R/4$, then ${\left\|x+y\right\|}\le7R/4$. Otherwise ${\left\|x-y\right\|}\ge R/(2K)$ by [(22.3.26)](#equation-successive-frequency-blocks-grouping-the-intervals), giving

$$
{\left\|x+y\right\|}\le\sqrt{4-1/(4K^2)}\,R=2^\alpha R
$$

 by the parallelogram law. This bound also covers the first case.

**A possibly large step.** Take a minimizing partition for $p=2$ in [(22.3.22)](#equation-successive-frequency-blocks-two-estimates-with-a-choice-of-2). For each step of this partition write $u=u_{ij,2}$, so that the change has norm at most $C u$ by [(22.3.20)](#equation-successive-frequency-blocks-a-matrix-of-determinant-one-3), [(22.3.24)](#equation-successive-frequency-blocks-cost-of-one-interval). Assign the step the cost $u+u^2$. Consider any string of steps with total cost at most $2^k$. For $k=0$ its total change is bounded by an absolute multiple of the constant in the step estimate.

For $k\ge1$ split at the first step reaching at least half the total cost, assigning this step to the left. A string of zero cost has zero change. Apart from the selected step the two sides have cost at most $2^{k-1}$, and the selected step has change at most $C2^{k/2}$. Thus if $R_k$ bounds the change at cost up to $2^k$, one can take $R_0\ge8K$ and

$$
R_k=2^\alpha\big(R_{k-1}+C2^{k/2}\big)
$$

 by the two-part estimate. An empty side causes no problem. Since $\alpha>1/2$, the geometric sum gives $R_k\le C'2^{k\alpha}$.

<a id="subsection-successive-frequency-blocks-returning-to-general-rows"></a>

### (xv) Returning to general rows

Consequently ${\left\|x_N-x_0\right\|}\le C(1+V_2)^\alpha$. Apply this to $\mu=|\nu|$ for each norm-one measure annihilating $A$ as in [§22.3(xiii)](#subsection-successive-frequency-blocks-a-multiplier-at-a-cut). Integration against $\nu$ has norm at most one on $\mathcal X$ by Cauchy–Schwarz. The identical distance argument proves the second half of [(22.3.23)](#equation-successive-frequency-blocks-two-estimates-with-a-choice-of-3). $\square$

**A path available for arbitrary data.** One may apply [Theorem 22.3.5](#theorem-two-estimates-with-a-choice-of-intervals) to any normalized two-entry row $F$ in the bidisk algebra. Use the rows [(23.7.17)](trees-cuts-and-variation.md#equation-oscillation-rational-ratios-and-chord-estimates-a-dilation-that-preserves-a-taylor-2) from [§23.7(x)](trees-cuts-and-variation.md#subsection-oscillation-rational-ratios-and-chord-estimates-an-estimate-by-variation-on-chords) with $n_j=2^j$. In more detail, for a smooth cutoff $\chi$ equal to one on $[-2,2]$ and zero off $[-4,4]$, let

$$
\widehat{f_j}(k,w)=
    \big[\exp(-a k/n_j)+\chi(k/n_j)(1-\exp(-a k/n_j))\big]
                                      \widehat F(k,w)
$$

 in the $z$ variable, with $a>0$ small depending only on $\delta$. The second term changes the dilate by $O(a)$ in norm by the smooth kernel estimate [(23.7.16)](trees-cuts-and-variation.md#equation-oscillation-rational-ratios-and-chord-estimates-a-dilation-that-preserves-a-taylor) there. Thus all rows have common upper and lower bounds. The first term has derivative $O(n_j/a)$ in $z$, and the second has derivative $O(a n_j)$ by Bernstein. The formula preserves the coefficients through index $2n_j$ and gives [(22.3.21)](#equation-successive-frequency-blocks-two-estimates-with-a-choice-of). The starting row has a bounded solution by [(23.7.12)](trees-cuts-and-variation.md#equation-oscillation-rational-ratios-and-chord-estimates-a-power-with-a-small-exponent) and the disk argument in [§22.3(ii)](#subsection-successive-frequency-blocks-a-small-number-of-negative-powers). The rows converge to $F$ locally uniformly, so a bound for [(22.3.23)](#equation-successive-frequency-blocks-two-estimates-with-a-choice-of-3) along a subsequence passes to the limit.

For arbitrary data the partition into individual steps gives $V_2\le C N$, consistent with the earlier power of a logarithm. The estimate allows steps to be skipped when far apart rows are close in the given measure. We have no bound independent of $N$ in general. For rows with two separated coordinate ranges, [Theorem 22.3.1](#theorem-successive-frequency-blocks) and [Theorem 22.3.2](#theorem-smaller-gaps-and-a-precise-hypothesis) used a different argument that removed the dependence on the number of steps.

<a id="section-oppositely-ordered-blocks"></a>

## 22.4. Oppositely ordered blocks

Here the second coordinate decreases as the first increases. The proof separates a decomposition estimate from a character argument. The latter is given in [§17.3](analytic-disks-and-extensions.md#section-a-hyperbolic-strip) for the more general input of a list with the specified norm bounds. The discrete version uses the stopping argument of [§23.5](trees-cuts-and-variation.md#section-stopping-rectangles).

Use $A=H^\infty(\mathbb D^2)$ and Euclidean norms. For $F\in A^m$ with $0<\delta\le |F|\le1$, we want a bounded holomorphic column $G$ satisfying $FG=1$. The desired bound is uniform in the row. We prove this for the following class.

<a id="theorem-oppositely-ordered-blocks"></a>

#### Theorem 22.4.1.

 Suppose the nonconstant terms of the Taylor series of $F$ have their exponent pairs in the rectangles

$$
[p_i,P_i]\times[q_i,Q_i],\qquad 1\le i\le n
$$

 with positive integer endpoints. Assume

<a id="equation-oppositely-ordered-blocks"></a>

$$
\begin{aligned}
   p_{i+1}&\ge32P_i,\qquad q_i\ge32Q_{i+1},\\
   \min(P_i/p_i,Q_i/q_i)&\le H,\qquad
   \sum_{i<n}\left(\frac{P_i}{p_{i+1}}+
                    \sqrt{\frac{Q_{i+1}}{q_i}}\right)\le K .
 \end{aligned}
\tag{22.4.1}
$$

 Then there is a solution with

$$
\boxed{{\left\|G\right\|_{\infty}}\le C(m,\delta,H,K).}
$$

 There is no further dependence on the number of rectangles or the larger of the two ratios within a rectangle. One may reverse the roles of the coordinates in all the conditions.

For instance, gaps of factors $32(i+1)^2$ in the increasing coordinate and $32(i+1)^3$ in the decreasing coordinate suffice with a common $K$. Either coordinate can supply the smaller ratio inside a given block. The result complements the estimate for blocks increasing in both coordinates in [§22.3](#section-successive-frequency-blocks).

**Two ingredients.** First, a bounded sum of blocks as above can be rearranged into a bounded sum of *absolute values* at the cost of changing the individual supports. Second, multiplication by high powers of the coordinates lets us use those new supports. This second argument also works with several different lists of rectangles and a background row of separated products.

<a id="subsection-oppositely-ordered-blocks-several-lists-and-separated-products"></a>

### (i) Several lists and separated products

<a id="theorem-several-lists-of-rectangles-and-separated-products"></a>

#### Theorem 22.4.2. Several lists of rectangles and separated products

 The conclusion of [Theorem 22.4.1](#theorem-oppositely-ordered-blocks) still holds, with the constant also depending on $d,B$, if

<a id="equation-oppositely-ordered-blocks-several-lists-and-separated-products"></a>

$$
F=\sum_{s=1}^d u_s(z)v_s(w)+\sum_{s=1}^d h_s(z,w),
\tag{22.4.2}
$$

 where the $u_s,v_s$ are bounded analytic, scalar and row respectively, with norms at most $B$, and each $h_s$ is a row of norm at most $B$ supported in its own rectangles as in [(22.4.1)](#equation-oppositely-ordered-blocks). Zero terms are allowed. There is no lower bound assumption on any partial sum. The bound $\delta\le |F|\le1$ is on the entire row. [Theorem 22.4.1](#theorem-oppositely-ordered-blocks) follows with $d=1,\ B=2$.

Here is the more general sufficient condition used in the proof. A row $h$ of norm at most $B$ has a representation

<a id="equation-oppositely-ordered-blocks-several-lists-and-separated-products-2"></a>

$$
h=\sum_{\nu\in J} z^{a_\nu}w^{b_\nu}g_\nu,\qquad
          \sup_{\mathbb D^2}\sum_{\nu\in J}|g_\nu|\le B' ,
\tag{22.4.3}
$$

 where $J$ is finite, $g_\nu\in A^m$, and $a_\nu,b_\nu$ are positive integers. For every $\nu$ require a splitting of the *entire* row

<a id="equation-oppositely-ordered-blocks-several-lists-and-separated-products-3"></a>

$$
h=u_\nu+v_\nu,\quad
   \deg_z u_\nu\le H'a_\nu,\quad
   \deg_w v_\nu\le H'b_\nu,\quad
             {\left\|u_\nu\right\|_{\infty}}+{\left\|v_\nu\right\|_{\infty}}\le B'.
\tag{22.4.4}
$$

 Here a degree bound in one variable allows arbitrary bounded holomorphic coefficients in the other.

<a id="theorem-a-relaxed-frequency-condition-on-the-summands"></a>

#### Theorem 22.4.3. A relaxed frequency condition on the summands

 In [(22.4.2)](#equation-oppositely-ordered-blocks-several-lists-and-separated-products) one may replace the rectangle hypotheses by [(22.4.3)](#equation-oppositely-ordered-blocks-several-lists-and-separated-products-2)–[(22.4.4)](#equation-oppositely-ordered-blocks-several-lists-and-separated-products-3) for each $h_s$, with a bound depending only on $m,\delta,d,B,B',H'$.

**Proof order.** [§22.4(ii)](#subsection-oppositely-ordered-blocks-the-character-argument-for-a-finite-family) and [§17.3(xxviii)](analytic-disks-and-extensions.md#subsection-a-hyperbolic-strip-when-can-an-index-be-selected)–[§17.3(xxxi)](analytic-disks-and-extensions.md#subsection-a-hyperbolic-strip-choosing-the-two-radii-independently) prove [Theorem 22.4.3](#theorem-a-relaxed-frequency-condition-on-the-summands). [§22.4(iii)](#subsection-oppositely-ordered-blocks-where-the-absolute-sum-is-needed)–[§22.4(xii)](#subsection-oppositely-ordered-blocks-the-sum-and-its-supports) establish [(22.4.3)](#equation-oppositely-ordered-blocks-several-lists-and-separated-products-2)–[(22.4.4)](#equation-oppositely-ordered-blocks-several-lists-and-separated-products-3) under [(22.4.1)](#equation-oppositely-ordered-blocks). [§22.4(xiii)](#subsection-oppositely-ordered-blocks-two-lists-read-in-opposite-orders)–[§22.4(xvi)](#subsection-oppositely-ordered-blocks-several-groupings-on-the-same-two-lists) give a discrete version of the decomposition that needs no gaps. The continuous proof allows large errors only when their total cost can be bounded. The full bidisk corona problem, equivalently the unrestricted test using the singular generator of [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices), remains unresolved here.

<a id="subsection-oppositely-ordered-blocks-the-character-argument-for-a-finite-family"></a>

### (ii) The character argument for a finite family

Apply the character dichotomy and freezing argument of [§17.3(xxvii)](analytic-disks-and-extensions.md#subsection-a-hyperbolic-strip-a-character-on-a-sequence-of-bidisks) through [§17.3(xxxi)](analytic-disks-and-extensions.md#subsection-a-hyperbolic-strip-choosing-the-two-radii-independently) to each of the finitely many lists. Condition [(22.4.3)](#equation-oppositely-ordered-blocks-several-lists-and-separated-products-2) is [(17.3.37)](analytic-disks-and-extensions.md#equation-a-hyperbolic-strip-several-functions-and-a-common-lower-2) and [(22.4.4)](#equation-oppositely-ordered-blocks-several-lists-and-separated-products-3) gives both norm bounds in [(17.3.38)](analytic-disks-and-extensions.md#equation-a-hyperbolic-strip-several-functions-and-a-common-lower-3). The argument there uses the lists and these splittings of the entire row. It needs no strip hypothesis once they are given. Thus the two radii can be chosen independently, proving [Theorem 22.4.3](#theorem-a-relaxed-frequency-condition-on-the-summands).

<a id="subsection-oppositely-ordered-blocks-where-the-absolute-sum-is-needed"></a>

### (iii) Where the absolute sum is needed

Normalize a single list $h=\sum_{i=1}^n D_i$ to have norm at most one, with block $D_i$ supported in rectangle $i$. Every consecutive subsum has norm at most 6. Indeed the prefix $S_i=\sum_{j\le i}D_j$ is obtained by the de la Vallée Poussin cutoff in $z$, one through $P_i$ and zero from $2P_i$ on, of norm at most three as a difference of Fejér means with coefficients $2,-1$.

The original absolute sum can be large. For example set $e_j(z)=z^j(1+z+\cdots+z^{j-1})/j$. The blocks $(-1)^i e_{p_i}(z)e_{q_i}(w)$ have an absolute sum of $n$ at $(1,1)$. Yet

$$
|e_j(z)|\le \min(1,2/(j|1-z|)),\qquad
                    |1-e_j(z)|\le2j|1-z|.
$$

 Replacing $e_j$ by $\mathbf1_{\{j|1-z|\le1\}}$ costs a bounded absolute sum over geometrically spaced $j$'s. The common active indices form one interval, so the signed sum is uniformly bounded. Take $P_i=2p_i,\ Q_i=2q_i$ and gaps as in [§22.4](#section-oppositely-ordered-blocks).

**Our construction.** We will rewrite $h$ as a sum of analytic terms with absolute sum bounded by $C(m,K)$. Each term is divisible by one of the monomials

<a id="equation-oppositely-ordered-blocks-where-the-absolute-sum-is-needed"></a>

$$
\begin{array}{ll}
 z^{\lceil p_i/2\rceil}w^{\lceil q_i/2\rceil}
                                      &(1\le i\le n),\\[2pt]
 z^{P_{i-1}} w^{Q_i}                   &(2\le i\le n).
 \end{array}
\tag{22.4.5}
$$

 This implies [(22.4.3)](#equation-oppositely-ordered-blocks-several-lists-and-separated-products-2) by division on the torus and the maximum principle. For the second monomial [(22.4.4)](#equation-oppositely-ordered-blocks-several-lists-and-separated-products-3) follows by splitting just before $i$. For the first, put block $i$ into the prefix if $P_i\le Hp_i$ and into the suffix otherwise. Thus $H'=2H$ works. The restriction on the smaller ratio in [(22.4.1)](#equation-oppositely-ordered-blocks) is used only here.

Three steps give [(22.4.5)](#equation-oppositely-ordered-blocks-where-the-absolute-sum-is-needed). We bound each block by variations of certain real functions, construct analytic factors from those variations, then expand a finite telescoping identity.

<a id="subsection-oppositely-ordered-blocks-widths-of-sets-of-possible-values"></a>

### (iv) Widths of sets of possible values

Write $x,y$ for the angles of $z,w$ on the torus, and $d$ for angular distance. Use the $4m$ real functionals $\ell=\pm{\operatorname{Re}} e_j^*,\pm{\operatorname{Im}} e_j^*$ on the rows, meaning the signed real and imaginary parts of their entries. Put $P_0=Q_{n+1}=0,\ S_0=0$, and set

$$
N_i=\sqrt{q_i Q_{i+1}}\quad (i\ge1),\qquad
   \gamma_1=0,\qquad \gamma_i=Q_i/N_{i-1}\quad (i\ge2).
$$

 In particular $N_n=0$. Define

<a id="equation-oppositely-ordered-blocks-widths-of-sets-of-possible-values"></a>

$$
\begin{aligned}
 U_i^\ell(x,y)&=\max_t \big(\ell(S_i(x,t))-N_i d(t,y)\big),\\
 W_i(x,y)&=\sum_\ell U_i^\ell(x,y),\qquad U_0^\ell=W_0=0 .
 \end{aligned}
\tag{22.4.6}
$$

 All these functions are uniformly bounded. The Lipschitz constants of $W_i$ are $C P_i$ in $x$ and $C N_i$ in $y$, using Bernstein's inequality in $x$. Constants $C$ may depend on $m$.

**One step.** For any $x,u,y,v$ we have

<a id="equation-oppositely-ordered-blocks-widths-of-sets-of-possible-values-2"></a>

$$
\begin{aligned}
  U_i^\ell(u,y)-U_{i-1}^\ell(x,v)
       &\ge\ell(D_i(u,v))-E,\\
  E&=C(P_{i-1}d(x,u)+N_i d(y,v)+\gamma_i).
 \end{aligned}
\tag{22.4.7}
$$

 For $i>1$ choose a maximizer $t$ at the preceding step for $(x,v)$. Since ${\left\|S_{i-1}\right\|_{\infty}}\le3$, $d(t,v)\le 6/N_{i-1}$. Use the same $t$ in the new maximum. The changes in $S_{i-1}$ in the first angle and $D_i$ in the second cost at most $C P_{i-1}d(x,u)$ and $C Q_i d(t,v)$, respectively. The old penalty covers $N_i d(t,v)$ since $N_{i-1}\ge N_i$. For $i=1$ use $t=v$ directly.

The sum of all $\ell$'s is zero. Adding [(22.4.7)](#equation-oppositely-ordered-blocks-widths-of-sets-of-possible-values-2) therefore bounds the possible decrease of $W_i$ by $4mE$.

<a id="subsection-oppositely-ordered-blocks-two-nonnegative-changes-at-a-step"></a>

### (v) Two nonnegative changes at a step

With a fixed large constant $C_0\ge4mC$ from [(22.4.7)](#equation-oppositely-ordered-blocks-widths-of-sets-of-possible-values-2), put

<a id="equation-oppositely-ordered-blocks-two-nonnegative-changes-at-a-step"></a>

$$
\begin{aligned}
 L_i(x,y)&=W_i(x,y)-W_{i-1}(x,y)+C_0\gamma_i ,\\
 X_i(x,y)&=W_i(x,y)
          -\min_u \{ W_i(u,y)+ C_0 P_{i-1}d(x,u)\},\\
 Y_i(x,y)&=\max_v \{ W_{i-1}(x,v)- C_0 N_i d(y,v)\}
                                    -W_{i-1}(x,y).
 \end{aligned}
\tag{22.4.8}
$$

 Both $X_i,Y_i$ are nonnegative. The summed inequality [(22.4.7)](#equation-oppositely-ordered-blocks-widths-of-sets-of-possible-values-2), for the minimizing and maximizing arguments, gives

<a id="equation-oppositely-ordered-blocks-two-nonnegative-changes-at-a-step-2"></a>

$$
X_i+Y_i\le L_i,\qquad \sum_i L_i\le C(1+K).
\tag{22.4.9}
$$

 Indeed $\sum\gamma_i\le K$ by [(22.4.1)](#equation-oppositely-ordered-blocks) and the $W_i$ telescope. Also $X_i$ has Lipschitz constant $C N_i$ in $y$, and $Y_i$ has Lipschitz constant $C P_{i-1}$ in $x$.

**Four differences.** The error in [(22.4.7)](#equation-oppositely-ordered-blocks-widths-of-sets-of-possible-values-2) in either direction, in absolute value, is at most

$$
C\left(L_i(x,y)+X_i(u,y)+Y_i(x,v)+
           P_{i-1}d(x,u)+N_i d(y,v)+\gamma_i\right).
$$

 For the other direction, add the lower bounds for all the remaining functionals and subtract from the full sum. Use

$$
W_i(u,y)-W_{i-1}(x,v)
 \le W_i(x,y)-W_{i-1}(x,y)+X_i(u,y)+Y_i(x,v)
        +C_0(P_{i-1}d(x,u)+N_i d(y,v)).
$$

 Apply this estimate at $(u,v),(x,v),(u,y),(x,y)$ for the arguments of $D_i$, keeping $x,y$ as the base. The two $U$'s cancel in the rectangular difference. Thus for

$$
D_i^\Delta=D_i(x,y)-D_i(u,y)-D_i(x,v)+D_i(u,v)
$$

 we have

<a id="equation-oppositely-ordered-blocks-two-nonnegative-changes-at-a-step-3"></a>

$$
|D_i^\Delta|\le C\left(L_i+X_i(u,y)+Y_i(x,v)+
             P_{i-1}d(x,u)+N_i d(y,v)+\gamma_i\right).
\tag{22.4.10}
$$

<a id="subsection-oppositely-ordered-blocks-recovering-a-block-from-its-differences"></a>

### (vi) Recovering a block from its differences

Write $\mathsf P_p$ for convolution on a circle with the Poisson kernel of radius $r=\exp(-1/p)$, using normalized measure. For an analytic polynomial $b$ divisible by $z^p$ we have

<a id="equation-oppositely-ordered-blocks-recovering-a-block-from-its-differences"></a>

$$
|b(x)|^{1/2}\le C\int |b(x)-b(u)|^{1/2}{\,d}\omega_{r\mathrm e^{ix}}(u),
\tag{22.4.11}
$$

 where $\omega$ is harmonic measure and $b(x)$ denotes a circle value. Rotate to $x=0$ and let

$$
g(z)=(b(1)-b(z))\frac{(1-r^2)^2}{(1-rz)^4}.
$$

 The modulus of its coefficient of degree $p-1$ is $\binom{p+2}{3}r^{p-1}(1-r^2)^2 |b(1)|\ge c p |b(1)|$. Put $J=\int_{\mathbb T} |g|^{1/2}$. On radius $r$, $|g|^{1/2}\le C p J$ by subharmonicity. Thus the integral of $|g|$ there is at most $C p J^2$. Cauchy's inequality for the coefficient proves [(22.4.11)](#equation-oppositely-ordered-blocks-recovering-a-block-from-its-differences), since $J$ is the integral on its right. The estimate holds for vectors by taking a norming linear functional.

Apply [(22.4.11)](#equation-oppositely-ordered-blocks-recovering-a-block-from-its-differences) in each variable in turn, then [(22.4.10)](#equation-oppositely-ordered-blocks-two-nonnegative-changes-at-a-step-3). Using $\int d(0,u)^{1/2}{\,d}\omega_r(u)\le C p^{-1/2}$ by the Poisson formula, we obtain

<a id="equation-oppositely-ordered-blocks-recovering-a-block-from-its-differences-2"></a>

$$
\begin{aligned}
    |D_i|&\le C\left(L_i+M_i^x+M_i^y+e_i\right),\\
    M_i^x&=(\mathsf P_{p_i}^x\sqrt{X_i})^2,\qquad
    M_i^y=(\mathsf P_{q_i}^y\sqrt{Y_i})^2,\\
    e_i&=\gamma_i+P_{i-1}/p_i+N_i/q_i,\qquad
                         \sum_i e_i\le3K .
 \end{aligned}
\tag{22.4.12}
$$

 The superscripts identify the averaging coordinate. The square root in [(22.4.11)](#equation-oppositely-ordered-blocks-recovering-a-block-from-its-differences) gives a finite scale estimate without a logarithmic factor.

The $L_i,e_i$ already have bounded sum. To handle the other two terms we construct factors of mean one whose moduli decrease where these terms are large. A bound on their changes from one is needed at the same time.

<a id="subsection-oppositely-ordered-blocks-analytic-factors-with-a-prescribed-initial-gap"></a>

### (vii) Analytic factors with a prescribed initial gap

Let $0\le X\le B_0$ be continuous on the circle, $1\le M\le p$ integers, and $D=(\mathsf P_p\sqrt X)^2$. For every $\epsilon>0$ there is a disk algebra function $U$, $U-1$ divisible by $z^M$, such that on the circle

<a id="equation-oppositely-ordered-blocks-analytic-factors-with-a-prescribed-initial"></a>

$$
\boxed{|U|+c|1-U|+cD\le
                  1+C(X+M/p)+\epsilon .}
\tag{22.4.13}
$$

 The constants $c>0,C<\infty$ depend only on $B_0$. The gap $M$ is allowed to grow independently of any continuity modulus of $X$.

<a id="claim-an-analytic-polynomial-with-a-prescribed-initial-gap"></a>

#### Claim 22.4.4. An analytic polynomial with a prescribed initial gap

 For an absolute $0<\kappa<1/10$ there is an analytic polynomial $V$ divisible by $z^M$ such that

<a id="equation-oppositely-ordered-blocks-analytic-factors-with-a-prescribed-initial-2"></a>

$$
{\operatorname{Re}} V+\kappa|V|< C(X+B_0 M/p)-D+\epsilon .
\tag{22.4.14}
$$

 Consider the convex cone in real continuous functions consisting of the strict majorants of the left side for such $V$. It is open, contains all strictly positive functions, and is closed under addition. If the right side does not belong to it, separation supplies a probability $\mu$ with nonpositive integral of the right side and

$$
\left|\int V{\,d}\mu\right|\le\kappa\int |V|{\,d}\mu
$$

 for all such polynomials, by rotating the phase and taking a limit of strict majorants. By complex Hahn–Banach in $L^1(\mu)$ there is a function $b$ of modulus at most $\kappa$ with

<a id="equation-oppositely-ordered-blocks-analytic-factors-with-a-prescribed-initial-3"></a>

$$
\int V(1+b){\,d}\mu=0 .
\tag{22.4.15}
$$

 The claim will follow from the estimate

<a id="equation-oppositely-ordered-blocks-analytic-factors-with-a-prescribed-initial-4"></a>

$$
\int D{\,d}\mu\le C\int X{\,d}\mu+C B_0 M/p
\tag{22.4.16}
$$

 for all these measures. We give the proof to specify the uniformity in $M,p$.

<a id="subsection-oppositely-ordered-blocks-a-polynomial-times-a-weight"></a>

### (viii) A polynomial times a weight

Smooth both measures $\mu,(1+b)\mu$ by the same Poisson kernel, with radius tending to one. The first density $u$ is strictly positive. The second density $v$ satisfies $|v-u|\le\kappa u$ and still has all Fourier coefficients of index at most $-M$ equal to zero. By continuity of $D,X$ it suffices to prove [(22.4.16)](#equation-oppositely-ordered-blocks-analytic-factors-with-a-prescribed-initial-4) for the smoothed densities, with common constants.

Take $\theta=\arg v$, a smooth real function of norm at most $1/4$. Let $A_0$ be the exponential of the analytic function of imaginary part $\theta$ on the circle, with real part of mean zero. It and its inverse are smooth up to the circle and have arguments of absolute value at most $1/4$ throughout. On the circle $v/A_0$ is real and positive, and still has no Fourier coefficients at or below $-M$. By reality and Fejér–Riesz, $v/A_0=|Q|^2$ for an analytic polynomial $Q$ of degree $<M$. Thus, with $w_0=|A_0|$,

<a id="equation-oppositely-ordered-blocks-a-polynomial-times-a-weight"></a>

$$
u\asymp w_0 |Q|^2.
\tag{22.4.17}
$$

**Weighted averages.** On each arc $J$, the product of the averages of $w_0$ and $1/w_0$ is at most an absolute constant. Indeed take the point on the central radius of boundary distance the normalized length of $J$. Its Poisson kernel is bounded below by $c/|J|$ on $J$. The two Poisson integrals are at most $C$ times the real parts of $A_0,1/A_0$ at that point, whose product is at most one.

Consequently the centered average $A_s|a|$ on arcs of radius $s$ has $L^2(w_0)$ norm at most $C\left\|a\right\|_{L^2(w_0)}$. Partition the circle into intervals of length comparable with $s$, enlarging each by a fixed factor to contain all the arcs centered there. On the enlargement $J$, Cauchy–Schwarz gives

$$
\left(\frac1{|J|}\int_J |a|\right)^2\int_J w_0
                                      \le C\int_J |a|^2w_0 .
$$

 Sum using bounded overlap. For radii comparable with the circle use the full circle. This proves the assertion uniformly in $s$.

<a id="subsection-oppositely-ordered-blocks-moving-the-polynomial-through-the-average"></a>

### (ix) Moving the polynomial through the average

Write $\left\|\cdot\right\|_w=\left\|\cdot\right\|_{L^2(w_0)}$. The Poisson operator $\mathsf P_p$ is bounded on this space, by domination by $C\sum_{j\ge0}2^{-j} A_{2^j/p}$ on nonnegative inputs. Also

<a id="equation-oppositely-ordered-blocks-moving-the-polynomial-through-the-average"></a>

$$
\left\|Q'\right\|_w\le C M \left\|Q\right\|_w,
\tag{22.4.18}
$$

 where the prime denotes angular differentiation. Indeed take a smooth Fourier cutoff equal to one through degree $M$, vanishing beyond $2M$. Its differentiated kernel is bounded by $C M^2(1+M d_{\mathbb T}(t,0))^{-3}$, by periodizing the scaled inverse Fourier transform of a fixed smooth compactly supported function. Apply the same average estimate to its absolute value.

For $g=\sqrt X$, take the difference

$$
Q\mathsf P_p g-\mathsf P_p(Qg).
$$

 Use the same Poisson domination, now averaging $|Q(x)-Q(u)|\sqrt{B_0}$ at each $x$. At radius $s$, the average of the difference without $\sqrt{B_0}$ is at most $C s A_s|Q'|$ by integration on the arc, and also at most $|Q|+A_s|Q|$. By [(22.4.18)](#equation-oppositely-ordered-blocks-moving-the-polynomial-through-the-average) its norm is bounded by $C\min(1,sM)\left\|Q\right\|_w$. Hence

$$
\begin{aligned}
  \left\|Q\mathsf P_p g-\mathsf P_p(Qg)\right\|_w
     &\le C\sqrt{B_0}\left\|Q\right\|_w
            \sum_{j\ge0} 2^{-j}\min(1,2^j M/p)\\
     &\le C\sqrt{B_0 M/p}\left\|Q\right\|_w .
 \end{aligned}
$$

 Square, use the weighted bound on $\mathsf P_p(Qg)$, and use [(22.4.17)](#equation-oppositely-ordered-blocks-a-polynomial-times-a-weight). Since $\int u=1$, this gives [(22.4.16)](#equation-oppositely-ordered-blocks-analytic-factors-with-a-prescribed-initial-4). This proves [(22.4.14)](#equation-oppositely-ordered-blocks-analytic-factors-with-a-prescribed-initial-2).

**From [(22.4.14)](#equation-oppositely-ordered-blocks-analytic-factors-with-a-prescribed-initial-2) to [(22.4.13)](#equation-oppositely-ordered-blocks-analytic-factors-with-a-prescribed-initial).** We can assume $\epsilon\le1$. Put $U=(1-\alpha V)^{-1}$ with fixed $\alpha>0$ so small that ${\operatorname{Re}}(\alpha V)\le1/2$ by [(22.4.14)](#equation-oppositely-ordered-blocks-analytic-factors-with-a-prescribed-initial-2). We have

$$
|1-\alpha V|\ge 1-\alpha{\operatorname{Re}} V
         \ge 1+\alpha\kappa |V|+\alpha D-E,\quad
              E=\alpha(C(X+B_0M/p)+\epsilon).
$$

<a id="subsection-oppositely-ordered-blocks-preserving-a-degree-bound-in-the-other-variable"></a>

### (x) Preserving a degree bound in the other variable

Multiply by $|U|\le2$. Then

$$
|U|+\kappa|1-U|+\alpha D |U|\le 1+2E .
$$

 For $|U|\ge1/2$ this implies the desired bound. For $|U|<1/2$ retain half the term $\kappa|1-U|$ to cover $cD$ using $D\le B_0$. Take $\alpha\le1/2$, and decrease $c$ as needed. The denominator is zero-free on the closed disk, and the first $M-1$ nonconstant Taylor coefficients vanish. This proves [(22.4.13)](#equation-oppositely-ordered-blocks-analytic-factors-with-a-prescribed-initial). $\square$

Suppose $X$ depends continuously on an additional angle $y$ and has Lipschitz constant $L$ in that angle. We may require that $U$ be a Laurent polynomial of degree at most $q\ge1$ in that angle, with [(22.4.13)](#equation-oppositely-ordered-blocks-analytic-factors-with-a-prescribed-initial) replaced by

<a id="equation-oppositely-ordered-blocks-preserving-a-degree-bound-in-the"></a>

$$
|U|+c|1-U|+cD\le
                 1+C(X+M/p+L/q)+\epsilon .
\tag{22.4.19}
$$

 Indeed first use [(22.4.13)](#equation-oppositely-ordered-blocks-analytic-factors-with-a-prescribed-initial) with smaller tolerance at a single parameter. The inequality with a slightly larger tolerance holds in a neighborhood, by uniform continuity. Take a finite cover and a continuous partition of unity in $y$. Convexity gives a continuous family, still with the same initial gap. Convolve in $y$ with the positive kernel in [(17.3.42)](analytic-disks-and-extensions.md#equation-a-hyperbolic-strip-freezing-the-slow-coordinate-3) with index $\lfloor q/2\rfloor+1$, of degree at most $q$. By [(17.3.42)](analytic-disks-and-extensions.md#equation-a-hyperbolic-strip-freezing-the-slow-coordinate-3) the average of the angular distance is $O(1/q)$. Also

$$
D(x,y)\le 2D(x,v)+2L d_{\mathbb T}(y,v),
$$

 by the square root inequality and positivity of the Poisson kernel. This proves [(22.4.19)](#equation-oppositely-ordered-blocks-preserving-a-degree-bound-in-the) with a possibly smaller $c$. $\square$

**Why the two terms are needed.** The term $cD$ in [(22.4.19)](#equation-oppositely-ordered-blocks-preserving-a-degree-bound-in-the) will pay for the absolute size of individual blocks. The term $c|1-U|$ controls all the additional terms introduced when the factors are inserted. The gap permits multiplication by factors that may have negative frequencies in the other variable.

<a id="subsection-oppositely-ordered-blocks-two-products-in-opposite-orders"></a>

### (xi) Two products in opposite orders

Use [(22.4.19)](#equation-oppositely-ordered-blocks-preserving-a-degree-bound-in-the) on $X_i$ in $x$, with $M=8P_{i-1},\ p=p_i,\ q=q_i$ for $i\ge2$. Denote the resulting factor by $U_i$. Use it on $Y_i$ in $y$, with $M=8Q_{i+1},\ p=q_i,\ q=p_i$ for $i<n$, obtaining $V_i$. Take tolerance $1/n$ in each case. By [(22.4.8)](#equation-oppositely-ordered-blocks-two-nonnegative-changes-at-a-step)–[(22.4.9)](#equation-oppositely-ordered-blocks-two-nonnegative-changes-at-a-step-2) and [(22.4.12)](#equation-oppositely-ordered-blocks-recovering-a-block-from-its-differences-2) this gives

<a id="equation-oppositely-ordered-blocks-two-products-in-opposite-orders"></a>

$$
\begin{aligned}
   |U_i|+c|1-U_i|+cM_i^x&\le1+B_i\qquad(i\ge2),\\
   |V_i|+c|1-V_i|+cM_i^y&\le1+B_i\qquad(i<n),\\
   B_i&=C(L_i+e_i+Q_{i+1}/q_i)+1/n,\\
                         \sum_i B_i&\le C(1+K).
 \end{aligned}
\tag{22.4.20}
$$

 Indeed $8P_{i-1}\le p_i,\ 8Q_{i+1}\le q_i$, and the two extra Lipschitz costs are $C N_i/q_i$ and $C P_{i-1}/p_i$. For the unused endpoints put $U_1=V_n=1$.

Define

$$
\begin{array}{ll}
       A_i=\prod_{j>i}U_j,& C_i=(1-U_i)A_i,\\[2pt]
       T_i=\prod_{j<i}V_j,& E_i=(1-V_i)T_i .
 \end{array}
$$

 Every product is bounded by $\exp(C(1+K))$ on the torus. Multiplying the first estimate of [(22.4.20)](#equation-oppositely-ordered-blocks-two-products-in-opposite-orders) by $|A_i|$ and summing uses $|U_i A_i|=|A_{i-1}|$. The terms with $B_i$ have bounded sum. The other direction gives the same result, so

<a id="equation-oppositely-ordered-blocks-two-products-in-opposite-orders-2"></a>

$$
\sum_i\big(|C_i|+|E_i|+M_i^x |A_i|+M_i^y |T_i|\big)\le C_K.
\tag{22.4.21}
$$

 The two untested endpoint terms are bounded individually. Here $C_K$ can depend also on $m$. By [(22.4.12)](#equation-oppositely-ordered-blocks-recovering-a-block-from-its-differences-2), $\sum_i |D_i A_i T_i|\le C_K$.

<a id="subsection-oppositely-ordered-blocks-the-sum-and-its-supports"></a>

### (xii) The sum and its supports

Since $1-A_i=\sum_{k>i}C_k$ and $1-T_i=\sum_{l<i}E_l$, expansion gives

<a id="equation-oppositely-ordered-blocks-the-sum-and-its-supports"></a>

$$
\begin{aligned}
 h={}&\sum_i D_i A_i T_i
       +\sum_{k\ge2} C_k\sum_{i<k}D_i
       +\sum_{l<n} E_l\sum_{i>l}D_i\\
     &\qquad-\sum_{l+1<k} C_k E_l\sum_{l<i<k}D_i .
\end{aligned}
\tag{22.4.22}
$$

 For each displayed outer sum the sum of the norms of its terms is bounded pointwise by $C_K$, using [(22.4.21)](#equation-oppositely-ordered-blocks-two-products-in-opposite-orders-2) and the uniform bound on consecutive subsums.

**First sum.** The $z$ powers of $A_i$ are nonnegative and its $w$ powers are at least $-\sum_{j>i}q_j\ge-q_i/31$. The $w$ powers of $T_i$ are nonnegative and its $z$ powers at least $-p_i/31$. Thus $D_i A_i T_i$ is divisible by the first monomial of [(22.4.5)](#equation-oppositely-ordered-blocks-where-the-absolute-sum-is-needed).

**Next two sums.** The $z$ powers of $C_k$ start at $8P_{k-1}$, and its $w$ powers are at least $-2q_k$. The prefix has $w$ powers at least $q_{k-1}\ge32Q_k$. The product is divisible by $z^{P_{k-1}}w^{Q_k}$. Likewise $E_l$ starts at $8Q_{l+1}$ in $w$ and at least $-2p_l$ in $z$, so its suffix term is divisible by $z^{P_l}w^{Q_{l+1}}$.

**Last sum.** For $l+1<k$ the initial powers of $C_k E_l$ are at least $8P_{k-1}-2p_l$ and $8Q_{l+1}-2q_k$. These dominate $P_{k-1},Q_k$, respectively. All support checks can first be made on polynomial approximants of the factors preserving the gaps, by Fejér averaging, then passed to the uniform limit.

This gives [(22.4.5)](#equation-oppositely-ordered-blocks-where-the-absolute-sum-is-needed), proving [(22.4.3)](#equation-oppositely-ordered-blocks-several-lists-and-separated-products-2)–[(22.4.4)](#equation-oppositely-ordered-blocks-several-lists-and-separated-products-3) as in [§22.4(iii)](#subsection-oppositely-ordered-blocks-where-the-absolute-sum-is-needed). Rescaling a bounded list multiplies the bounds on its representation by its norm. [Theorem 22.4.1](#theorem-oppositely-ordered-blocks) and [Theorem 22.4.2](#theorem-several-lists-of-rectangles-and-separated-products) follow. $\square$

<a id="subsection-oppositely-ordered-blocks-two-lists-read-in-opposite-orders"></a>

### (xiii) Two lists read in opposite orders

Here is the same construction in the model used in [§23.1](trees-cuts-and-variation.md#section-two-tree-tests). Take two finite lists of independent Haar circles, divided into nonempty consecutive blocks. Their reading orders are

$$
X_1,\ldots,X_n,\qquad Y_n,\ldots,Y_1.
$$

 A bounded function is analytic if, separately in each list, each frequency is zero or has positive last nonzero entry in reading order. Equivalently, the successive conditional means are analytic in each newest variable with the other list fully exposed. In particular the mean over unread variables in either list is multiplicative. One may have extra measurable parameters throughout.

Suppose

<a id="equation-oppositely-ordered-blocks-two-lists-read-in-opposite-orders"></a>

$$
h=\sum_{i=1}^n D_i(X_{\le i},Y_{\ge i}),\qquad
                           {\left\|h\right\|_{\infty}}\le1,
\tag{22.4.23}
$$

 where $D_i$ is analytic in each of the two newest blocks $X_i,Y_i$, with mean zero in each with the other fixed. The dependence on $X_{<i},Y_{>i}$ is arbitrary measurable. We call [(22.4.23)](#equation-oppositely-ordered-blocks-two-lists-read-in-opposite-orders) an antichain. It is analytic in the two lists.

<a id="theorem-two-lists-read-in-opposite-orders"></a>

#### Theorem 22.4.5.

 One can write $h=\sum_i H_i$ with $\sum_i |H_i|\le C(m)$ almost everywhere, where each $H_i$ is a tail in both lists after the history $(X_{<i},Y_{>i})$. That is, with those histories fixed, it is analytic in each remaining list, with mean zero in each separately. In particular multiplication by any bounded measurable function of those histories preserves analyticity.

**Proof.** The prefix $S_i$ is the conditional mean given the $X$'s through block $i$ and all $Y$'s, hence has norm at most one. Using the functionals of [(22.4.6)](#equation-oppositely-ordered-blocks-widths-of-sets-of-possible-values), put

$$
U_i^\ell(X_{\le i},Y_{>i})
          =\mathop{\rm ess\,sup}_{Y_{\le i}}\ell(S_i),
 \qquad W_i=\sum_\ell U_i^\ell,\qquad U_0^\ell=W_0=0 .
$$

 At fixed histories $X_{<i},Y_{>i}$ write $\xi=X_i,\eta=Y_i$. The identity $S_i=S_{i-1}+D_i$ gives

<a id="equation-oppositely-ordered-blocks-two-lists-read-in-opposite-orders-2"></a>

$$
U_i^\ell(\xi)-U_{i-1}^\ell(\eta)
                                     \ge\ell(D_i(\xi,\eta)).
\tag{22.4.24}
$$

<a id="subsection-oppositely-ordered-blocks-the-two-analytic-factors"></a>

### (xiv) The two analytic factors

Summing [(22.4.24)](#equation-oppositely-ordered-blocks-two-lists-read-in-opposite-orders-2) shows $\mathop{\rm ess\,inf} W_i\ge \mathop{\rm ess\,sup}W_{i-1}$, taking extrema over the newest block in each case. Therefore

$$
\begin{aligned}
  L_i&=W_i-W_{i-1}\ge x_i+y_i,\qquad \sum_i L_i\le4m,\\
  x_i&=W_i-\mathop{\rm ess\,inf} W_i,\qquad
  y_i=\mathop{\rm ess\,sup} W_{i-1}-W_{i-1}.
 \end{aligned}
$$

 The error in [(22.4.24)](#equation-oppositely-ordered-blocks-two-lists-read-in-opposite-orders-2) is between zero and $L_i$. Taking rectangular differences in $\xi,\eta$ as for [(22.4.10)](#equation-oppositely-ordered-blocks-two-nonnegative-changes-at-a-step-3), we obtain

$$
|D_i^\Delta|\le C\left(L_i(\xi,\eta)+x_i(\xi')+y_i(\eta')\right).
$$

 The mean over $\xi',\eta'$ of the difference is $D_i(\xi,\eta)$. Use the submean inequality for the square root of its norm. This holds in a block by averaging one newest variable at a time. As in [(22.4.12)](#equation-oppositely-ordered-blocks-recovering-a-block-from-its-differences-2) we get

$$
|D_i|\le C(L_i+M_i^x+M_i^y),\qquad
 M_i^x=(\mathbb E_\xi\sqrt{x_i})^2,\quad M_i^y=(\mathbb E_\eta\sqrt{y_i})^2.
$$

For the first factor let $H=\sqrt{x_i}+it$ be analytic in the block $X_i$, with $t$ real of mean zero there. Use the Fourier conjugation operator, with multiplier $-i$ on strictly positive, $i$ on strictly negative and zero on the zero frequency of the ordered block. It is bounded on $L^2$, so this gives a jointly measurable choice. Put $U_i=\exp(H^2-M_i^x)$. It is analytic in the block with mean one. Indeed Fejér approximation of $H$ in the block preserves its mean and $0\le{\operatorname{Re}} H\le C(m)$. Exponentiation as above is bounded on this strip, so convergence in measure gives the conclusion.

Write $M=M_i^x$. Then $|U_i|=\exp(x_i-t^2-M)$, and

$$
|1-U_i|\le C\big(x_i+\min(1,t^2)+M\big).
$$

 Use the boundedness for $|t|\ge1$ and the exponential difference bound otherwise. Since $x_i,M$ are bounded, we get

$$
|U_i|+c|1-U_i|+cM_i^x\le 1+C x_i .
$$

 Indeed $1-\exp(-t^2-M)\ge c'(\min(1,t^2)+M)$. Construct $V_i$ from $y_i$ in block $Y_i$ in the same way.

<a id="subsection-oppositely-ordered-blocks-assigning-a-history-to-each-term"></a>

### (xv) Assigning a history to each term

Use the products of [§22.4(xi)](#subsection-oppositely-ordered-blocks-two-products-in-opposite-orders). Equations [(22.4.21)](#equation-oppositely-ordered-blocks-two-products-in-opposite-orders-2) and [(22.4.22)](#equation-oppositely-ordered-blocks-the-sum-and-its-supports) hold with constants depending only on $m$, by the same telescoping and the bound of two on consecutive subsums.

In the first sum the term at $i$ is a tail in both lists after $(X_{<i},Y_{>i})$. Indeed $A_i$ introduces only later $X$ blocks with positive last frequency or zero, and uses only $Y_{>i}$. The roles are reversed for $T_i$. In the second sum $C_k$ has strictly positive last frequency at or after $X_k$, and uses only $Y_{>k}$. The prefix uses only $X_{<k}$ and has positive last frequency strictly later than $Y_k$ in reading order. Assign this term to $k$. Assign the third sum in the same fashion to $l$. In the last sum $C_k$ supplies the $X$ tail at or after $X_k$, while $E_l$ supplies the $Y$ tail at or after $Y_l$. The middle subsum uses only $X_{<k},Y_{>l}$. Assign to $k$. Adding terms with the same assignment proves [Theorem 22.4.5](#theorem-two-lists-read-in-opposite-orders). $\square$

<a id="subsection-oppositely-ordered-blocks-several-groupings-on-the-same-two-lists"></a>

### (xvi) Several groupings on the same two lists

Write $f_{rs}$ for the conditional mean given the first $r,s$ individual circles in reading order. Write $P f=f_{r_*0}+f_{0s_*}-f_{00}$, where $r_*,s_*$ are the full lengths. Thus $P$ keeps the terms depending on at most one list, with ${\left\|P\right\|}\le3$.

<a id="theorem-several-groupings-on-the-same-two-lists"></a>

#### Theorem 22.4.6.

 Fix $m,d,B,\delta>0$, with $m,d$ integers. There are constants $\tau>0,C<\infty$ with this property. Suppose $f$ is an analytic row of length $m$, $\delta\le |f_{rs}|\le1$ at every pair of depths, and each change of a single depth by one changes the mean by at most $\tau$ in essential norm. Assume

<a id="equation-oppositely-ordered-blocks-several-groupings-on-the-same-two"></a>

$$
f= P f+\sum_{a=1}^d h_a,\quad
      {\left\|h_a\right\|_{\infty}}\le B,\quad
      {\left\|D_i^{(a)}\right\|_{\infty}}\le\tau .
\tag{22.4.25}
$$

 Each $h_a$ is an antichain as in [(22.4.23)](#equation-oppositely-ordered-blocks-two-lists-read-in-opposite-orders), with its own grouping of the same lists. Then $fg=1$ has an analytic solution with ${\left\|g\right\|_{\infty}}\le C$, independently of the lengths and groupings.

<a id="subsection-oppositely-ordered-blocks-discarding-one-antichain"></a>

### (xvii) Discarding one antichain

If this fails, take a sequence as in [(22.4.25)](#equation-oppositely-ordered-blocks-several-groupings-on-the-same-two) with changes and individual blocks tending uniformly to zero, and solution costs tending to infinity. In the algebra of uniformly bounded analytic sequences there is a character $\chi$ killing $f$. It kills sequences supported on any finite set of components, by the finite extension argument in [§23.5(x)](trees-cuts-and-variation.md#subsection-stopping-rectangles-a-simultaneous-hitting-rule) after discarding finitely many initial components.

We show this is impossible by induction on the number of antichains. Allow arbitrary uniformly bounded $h_a$, an error tending to zero in [(22.4.25)](#equation-oppositely-ordered-blocks-several-groupings-on-the-same-two), and auxiliary probability parameters already known before either list starts. Lengths and groupings can depend on the parameters, with finitely many possibilities at each sequence index. All bounds and character properties above persist under the following operations.

**Restricting the histories.** Suppose a pair of initial segments is fixed and its history made an auxiliary parameter. This may be a stopping rectangle, whose event at each pair of depths uses only those histories. With the histories given, the remaining variables are independent Haar circles. The lower bound and small changes for all subsequent means hold. In each antichain, terms with an entire newest block already read in either list now depend on at most one remaining list. At most two other terms have a partially read newest block. They can go into the error. The remaining terms form a consecutive subsum, of norm at most $2{\left\|h_a\right\|_{\infty}}$, on the two shorter lists. Unused variables can be added to the first or last block in each list, preserving zero means and analyticity. An empty subsum is allowed. Applying $I-P$ on the remaining lists removes terms depending on only one list and increases the error by at most a factor of four.

In particular, if the history contains $X_{<i},Y_{>i}$ for one of the antichains, that antichain disappears entirely up to error. Terms before $i$ use only the remaining $Y$'s, terms after $i$ only the remaining $X$'s, and term $i$ has norm tending to zero. Thus any extension of the character to the algebra with these histories given contradicts the induction hypothesis with one fewer antichain. The same applies to a finite disjoint union of such restrictions at each index, with the choice known as an auxiliary parameter.

<a id="subsection-oppositely-ordered-blocks-finding-a-history-that-removes-a-list"></a>

### (xviii) Finding a history that removes a list

**Case one.** If $\chi(h_a)\ne0$, use [Theorem 22.4.5](#theorem-two-lists-read-in-opposite-orders) on that antichain. Take the larger algebra of bounded sequences of tuples $(b_i)_i$, where entry $i$ is analytic in the remaining lists after $X_{<i},Y_{>i}$, with arbitrary dependence on those histories. Embed the original algebra diagonally. The bounded map

$$
(b_i)_i\longmapsto \sum_i H_i b_i
$$

 takes values in the original row space by the tail property. It commutes with multiplication by original functions. Apply $\chi$ to a coordinate nonzero on $h_a$. The resulting functional is nonzero at the unit and kills the ideal generated by $\ker\chi$. A character killing that ideal extends $\chi$, which is impossible by [§22.4(xvii)](#subsection-oppositely-ordered-blocks-discarding-one-antichain).

**Case two, including the base case.** If all $\chi(h_a)=0$, then $\chi(Pf)=0$. Use the hitting lemma in [§23.5(x)](trees-cuts-and-variation.md#subsection-stopping-rectangles-a-simultaneous-hitting-rule) for $f_{r_*0}$ and $f_{0s_*}$ separately, starting at zero with tolerance $\delta/8$. The coordinatewise maximum $R=(r,s)$ of the two resulting passed stops is passed. Hence $\chi$ extends to the algebra of functions analytic after those histories, with character $\chi_R$ satisfying

$$
|\chi_R(f_{r0}+f_{0s}-f_{00})|\le\delta/4 .
$$

 These lemmas use only the lower bound and small steps, including for nonaffine steps by the proof in [§23.5(ii)](trees-cuts-and-variation.md#subsection-stopping-rectangles-uniform-inverses-with-measurable-parameters). With extra parameters one conditions on those parameters in the same formulas. They are known at every stop.

On the history algebra, a character selects one part of each finite measurable partition and preserves the lower bound $|\chi_R(f_{rs})|\ge\delta$ by complex conjugation there. Thus for some antichain a block has begun in both lists on a set of histories selected by the character. Otherwise all antichains have zero conditional mean there, by their separate zero means, and the vanishing error gives a contradiction. This already finishes the base case. In the other cases choose the first such block in the selected antichain measurably. Restrict to the selected event using its indicator. These histories include $X_{<i},Y_{>i}$ for the chosen block, contradicting [§22.4(xvii)](#subsection-oppositely-ordered-blocks-discarding-one-antichain). This completes the induction. $\square$

<a id="section-analytic-disks-on-separated-groups"></a>

## 22.5. Analytic disks on separated groups

For a symbol on separated groups the distance measured by disks controls a quotient norm when a linear combination of the two indices stays in one relative band. The signs of the band and the case of the zero line are treated separately.

For $B\in C({\mathbb T^2})$ use the uniform distances

$$
{\mathcal Q}(B)={\operatorname{dist}}(B,A({\mathbb D^2})),\qquad
     {\mathcal D}(B)=\sup_{Z,W}{\operatorname{dist}}(B(Z,W),A({\mathbb D})).
$$

 Both algebras are regarded as boundary functions. The supremum uses all finite Blaschke products in both positions, allowing unimodular constants. Always ${\mathcal D}(B)\le{\mathcal Q}(B)$. We study the reverse estimate on

<a id="equation-analytic-disks-on-separated-groups"></a>

$$
B(z,w)=\sum_{p\ge1,\ q\ge0}
                                   c_{pq}\bar z^p w^q,
\tag{22.5.1}
$$

 a finite sum. An absolute bound ${\mathcal Q}\le C{\mathcal D}$ throughout [(22.5.1)](#equation-analytic-disks-on-separated-groups) would imply the two-generator bidisk corona theorem.

**Results.** We obtain the reverse estimate with an absolute constant under each of the following conditions.

- The degrees $\beta q-\alpha p$, with arbitrary positive integers $\alpha,\beta$, lie between $H$ and $2H$, or between $-2H$ and $-H$, for some $H>0$. One may also take the line of degree zero.

- The exponents $p$ at least double at each step, and the $q$'s decrease weakly.

- The terms form consecutive groups in order of increasing $p$. Within groups the $q$'s increase, and each group lies above the next one in the $q$ coordinate. Both coordinates have fixed large gaps as specified in [§22.5(ii)](#subsection-analytic-disks-on-separated-groups-three-estimates-for-mixed-powers).

These assertions include all single lines of nonpositive slope in the signed exponents $(-p,q)$ with both direction components nonzero. The general comparison remains open here.

<a id="subsection-analytic-disks-on-separated-groups-why-this-comparison-would-suffice"></a>

### (i) Why this comparison would suffice

For $U$ in the bidisk algebra and $n\ge1$ write $Q_n(U)=\inf_V{\left\|U+z^n V\right\|_{\infty}}$, where $V$ ranges over that algebra. Then $Q_n(U)={\mathcal Q}(\bar z^n U)$. The terms of $U$ of $z$-degree at least $n$ may be discarded. By uniform approximation with polynomials it suffices to test our comparison on [(22.5.1)](#equation-analytic-disks-on-separated-groups).

For $F=(f,g)$ in the bidisk algebra with $\delta\le |F|\le1$, apply the disk corona theorem on each disk in the definition of ${\mathcal D}$. It gives ${\mathcal D}(B)\le C_\delta{\mathcal D}(F^{\mathsf T} B)$, using Euclidean column norms. Indeed a disk inverse applied to a representative modulo the disk algebra is a representative for $B$. For disk algebra data, bounded analytic inverses may first be dilated and divided by the new pairing, uniformly close to 1. Thus the proposed comparison would imply

<a id="equation-analytic-disks-on-separated-groups-why-this-comparison-would-suffice"></a>

$$
Q_n(U)\le C_\delta' Q_n(F^{\mathsf T}U)
                     \quad\text{uniformly in }n,F,U.
\tag{22.5.2}
$$

 This is the estimate of [Theorem 18.2.1](selection-composition-and-retractions.md#theorem-powers-of-a-coordinate-and-analytic-disks), where its equivalence to the full two-entry assertion is proved.

For one direction, given $FG=z^n a$, write $G=(-g,f)^{\mathsf T}U+z^n aY^0$ with $FY^0=1$. By [(22.5.2)](#equation-analytic-disks-on-separated-groups-why-this-comparison-would-suffice), $U$ can be replaced modulo $z^n$ by a function of norm at most $(C_\delta'+1){\left\|G\right\|_{\infty}}$. Subtract the corresponding kernel column from $G$ and divide by $z^n$. This solves for $a$ with controlled cost. The converse division estimate and the passage from shifted to unshifted costs are in [§18.2](selection-composition-and-retractions.md#section-powers-of-a-coordinate-and-analytic-disks).

The comparison considered here makes no use of $F$ and could be stronger than [(22.5.2)](#equation-analytic-disks-on-separated-groups-why-this-comparison-would-suffice). Longer rows also require the other exterior equations in [§18.2](selection-composition-and-retractions.md#section-powers-of-a-coordinate-and-analytic-disks).

<a id="subsection-analytic-disks-on-separated-groups-three-estimates-for-mixed-powers"></a>

### (ii) Three estimates for mixed powers

<a id="theorem-mixed-powers-in-one-strip-or-on-the-zero-line"></a>

#### Theorem 22.5.1. Mixed powers in one strip or on the zero line

 If the support in [(22.5.1)](#equation-analytic-disks-on-separated-groups) has

$$
\beta q-\alpha p\in[H,2H],\quad
    \text{or}\quad \beta q-\alpha p\in[-2H,-H],
$$

 for one of the two intervals, or lies on the zero line, then ${\mathcal Q}(B)\le C{\mathcal D}(B)$ with an absolute constant. Here $H>0$, and $\alpha,\beta$ are positive integers. The same conclusion holds for any fixed single weighted degree.

For the next statements write $B=\sum_{i=1}^n c_i x_i$ with $x_i=\bar z^{p_i} w^{q_i}$, $1\le p_1<\cdots<p_n$.

<a id="theorem-square-sums-for-oppositely-ordered-powers"></a>

#### Theorem 22.5.2. Square sums for oppositely ordered powers

 For $p_{i+1}\ge2p_i,\ q_{i+1}\le q_i$, one has

<a id="equation-analytic-disks-on-separated-groups-three-estimates-for-mixed-powers"></a>

$$
\left(\sum_i|c_i|^2\right)^{1/2}
                  \le{\mathcal D}(B)\le{\mathcal Q}(B)
                  \le2\left(\sum_i|c_i|^2\right)^{1/2}.
\tag{22.5.3}
$$

 If $p_{i+1}\ge100p_i,\ q_{i+1}\ge100q_i,\ q_1\ge1$, then ${\mathcal D}(B)\ge c\sum_i|c_i|$.

<a id="theorem-partition-into-groups-of-increasing-powers"></a>

#### Theorem 22.5.3. Partition into groups of increasing powers

 Assume $p_{i+1}\ge100p_i$ throughout. Partition the list into successive nonempty groups $I_1,\ldots,I_d$. Inside each group $q$ increases by a factor at least 100 at each step, starting at a positive integer. Require $\min_{i\in I_r}q_i\ge3\max_{i\in I_{r+1}}q_i$ for $r<d$. Then

<a id="equation-analytic-disks-on-separated-groups-three-estimates-for-mixed-powers-2"></a>

$$
\boxed{\quad {\mathcal D}(B)\asymp{\mathcal Q}(B)\asymp
           \left(\sum_i |c_i|^2\right)^{1/2}
                         +\max_r\sum_{i\in I_r}|c_i| .\quad}
\tag{22.5.4}
$$

 All comparison constants are absolute. In particular there is no cost for the number or lengths of the groups beyond the two displayed quantities.

<a id="subsection-analytic-disks-on-separated-groups-changing-the-disks-at-a-common-center"></a>

### (iii) Changing the disks at a common center

A list of $d$ circles $\xi_1,\ldots,\xi_d$ carries product Haar probability. Say a bounded function is analytic in the list if each conditional mean through step $j$ has no negative powers in $\xi_j$ with earlier variables fixed, a.e. Equivalently each nonconstant Fourier frequency has its last nonzero entry positive, as is seen by taking the Fourier coefficients of the means.

<a id="lemma-switching-lemma"></a>

#### Lemma 22.5.4. Switching lemma

 Let $U^+,U^-$ take values in ${\mathbb T^2}$, with each coordinate analytic in a finite list. Suppose they have the same coordinate means. Then for $B\in C({\mathbb T^2})$

<a id="equation-analytic-disks-on-separated-groups-changing-the-disks-at-a-common"></a>

$$
|{\mathbb E} B(U^+)-{\mathbb E} B(U^-)|\le\pi{\mathcal D}(B).
\tag{22.5.5}
$$

 The lists need not have the same length. Unused variables can be added.

**Proof.** Prepend one more circle $t$. On its right semicircle choose $U^+$, and on the other half choose $U^-$, calling the result $U$. It is analytic in the longer list because its mean in all variables after $t$ is constant. Moreover

$$
\int t B(U){\,d} m
                       =({\mathbb E} B(U^+)-{\mathbb E} B(U^-))/\pi ,
$$

 using product probability for the integral.

Take product Fejér means of both coordinates of $U$. The resulting polynomials $P$ have coordinate norms at most one, still obey the frequency rule, and tend to $U$ in $L^2$. Use the substitution

$$
(t,\xi_1,\ldots,\xi_d)
                  =(\zeta,\zeta^{M},\ldots,\zeta^{M^d}).
$$

 For each fixed polynomial and large $M$, both coordinates become analytic disk polynomials $P_M$ of norm at most one.

<a id="subsection-analytic-disks-on-separated-groups-keeping-the-boundary-values-unimodular"></a>

### (iv) Keeping the boundary values unimodular

For any fixed continuous integrand in the list variables, the substitution integrals converge to the product integral. For a monomial this holds because a nonzero polynomial in $M$ has only finitely many roots. Use uniform density for continuous functions.

Extend $B$ continuously to the closed bidisk by the separate Poisson extension. This is continuous by uniform approximation on ${\mathbb T^2}$ with trigonometric polynomials. Choose $M\to\infty$ sufficiently fast along the Fejér approximations. It follows that

$$
\int_{\mathbb T}\zeta B(P_M(\zeta)){{\,d} m_{{\mathbb T}}}(\zeta)\longrightarrow
          \int t B(U){\,d} m,\qquad \left\|(P_M)_i\right\|_2\longrightarrow1
                               \quad (i=1,2).
$$

A scalar disk polynomial $P_0$ of norm at most one can be matched through its degree by a finite Blaschke product $J$. Indeed set $a=P_0(0)$ and iterate the Schur step $P\mapsto(P-a)/(z(1-\bar a P))$, using the new constant each time. A unimodular value terminates the process. Otherwise after more steps than the degree, put in a unimodular constant and reverse the steps by disk automorphisms and multiplication by $z$. Each reverse step increases the order of agreement by one. This proves the claim, and

$$
\left\|J-P_0\right\|_2^2=1-\left\|P_0\right\|_2^2
$$

 by orthogonality. Apply this to each coordinate of $P_M$. The change of the integrals tends to zero by uniform continuity. For the resulting products $Z,W$, testing against $\zeta$ bounds the absolute integral by ${\mathcal D}(B)$. This proves [(22.5.5)](#equation-analytic-disks-on-separated-groups-changing-the-disks-at-a-common). $\square$

The common center in [(22.5.5)](#equation-analytic-disks-on-separated-groups-changing-the-disks-at-a-common) is crucial. It makes the choice in the new first variable invisible in the coordinate means.

<a id="subsection-analytic-disks-on-separated-groups-dependent-and-independent-rotations"></a>

### (v) Dependent and independent rotations

Let $d=\beta q-\alpha p$ on the term $x=\bar z^p w^q$ of [(22.5.1)](#equation-analytic-disks-on-separated-groups). For $0<r<1$, put

$$
T_r B=\sum c_{pq} r^{|d|}\bar z^p w^q,\qquad
 E_r B=\sum c_{pq} r^{\alpha p+\beta q}\bar z^p w^q .
$$

 We claim that

<a id="equation-analytic-disks-on-separated-groups-dependent-and-independent-rotations"></a>

$$
\left\|T_r B-E_r B\right\|_\infty\le\pi{\mathcal D}(B).
\tag{22.5.6}
$$

 In [(22.5.5)](#equation-analytic-disks-on-separated-groups-changing-the-disks-at-a-common) at fixed $z,w\in{\mathbb T}$ choose, with $L_a(t)=(a+t)/(1+at)$ for $0<a<1$,

$$
U^+=(z L_r(t)^\alpha,w L_r(t)^\beta),\qquad
       U^-=(z L_r(t)^\alpha,w L_r(s)^\beta)
$$

 for independent $s,t$. These have equal coordinate means. On the first pair the factor attached to the term is $L_r(t)^d$, of mean $r^{|d|}$ also for negative $d$. The other pair has product means. This proves [(22.5.6)](#equation-analytic-disks-on-separated-groups-dependent-and-independent-rotations).

**Two easier cases of [Theorem 22.5.1](#theorem-mixed-powers-in-one-strip-or-on-the-zero-line).** If $d=0$ throughout, the two means in [(22.5.6)](#equation-analytic-disks-on-separated-groups-dependent-and-independent-rotations) tend to $B$ and 0 as $r\downarrow0$. If $-2H\le d\le-H$, restrict $B$ to $(z t^\alpha,w t^\beta)$. The resulting function of $t$ has norm distance at most ${\mathcal D}(B)$ to the disk algebra and only frequencies in this negative band. Apply a smooth filter equal to 1 on the band and zero outside $[-3H,-H/2]$. Its uniform norm as an operator is bounded absolutely, and it kills the disk algebra. Evaluating at $t=1$ proves ${\left\|B\right\|_{\infty}}\le C{\mathcal D}(B)$.

For the positive band some large terms may themselves be well approximated by analytic functions. We next separate out those terms.

<a id="subsection-analytic-disks-on-separated-groups-the-part-with-large-first-exponent"></a>

### (vi) The part with large first exponent

For a smooth compactly supported function $\psi$ on the line the circle multiplier $\psi(j/L)$ has uniformly bounded convolution norm for all $L>0$. For $L<1$ count the terms. For $L\ge1$ the kernel is bounded by $C_\psi L$, and by $C_\psi/(L|1-t|^2)$ after two differences. Integration proves the bound. The same estimate holds for multipliers on weighted degrees $d$, by applying circle convolution along $(z t^\alpha,w t^\beta)$.

Suppose now $H\le d\le2H$. Set $r=e^{-1/H}$, and let $P$ multiply $\bar z^p$ by $\exp(-2\alpha p/H)$. On our support,

$$
T_r B-E_r B=T_r(I-P)B .
$$

 A smooth compactly supported filter equal to $e^x$ on $1\le x\le2$, applied at $d/H$, inverts $T_r$ there. Thus $\left\|(I-P)B\right\|_\infty\le C{\mathcal D}(B)$ by [(22.5.6)](#equation-analytic-disks-on-separated-groups-dependent-and-independent-rotations).

Let $K$ be a smooth even multiplier in the first variable with symbol $\kappa(\alpha j/H)$ equal to 1 on $[-1/4,1/4]$ in its scaled argument and zero outside $[-1/2,1/2]$. Put $B_1=(I-K)B$. It uses only powers $\bar z^p$ with $p>H/(4\alpha)$. Dilation of this polynomial in $\bar z$ by $\exp(-2\alpha/H)$ therefore gives $\left\|PB_1\right\|_\infty\le e^{-1/2}\left\|B_1\right\|_\infty$ by the maximum principle after factoring off the initial power. Consequently

<a id="equation-analytic-disks-on-separated-groups-the-part-with-large-first-exponent"></a>

$$
(1-e^{-1/2})\left\|B_1\right\|_\infty
                      \le \left\|(I-K)(I-P)B\right\|_\infty\le C{\mathcal D}(B).
\tag{22.5.7}
$$

<a id="subsection-analytic-disks-on-separated-groups-recovering-the-analytic-correction"></a>

### (vii) Recovering the analytic correction

For each fixed $w$ take a disk algebra correction in the first variable, using the disk $(t,w)$ in ${\mathcal D}$. For any $\epsilon>0$ we can thus find a continuous $A(z,w)$ on ${\mathbb T^2}$, analytic in $z$, with

$$
\left\|B+A\right\|_\infty\le{\mathcal D}(B)+\epsilon.
$$

 Indeed choose corrections with error margin $\epsilon/2$ at individual $w$'s, keep them on small open arcs by continuity, and use a finite partition of unity in $w$.

Take a smooth weighted degree filter $J$ equal to 1 for $d/H\in[1,2]$ and supported in $(1/2,3)$. The function $KJA$ is a bidisk algebra polynomial. In fact, on a frequency $z^j w^k$ of this function we have

$$
0\le\alpha j\le H/2,\qquad
                       \alpha j+\beta k>H/2 .
$$

 Thus $k>0$. Both degrees are bounded by the filters. Since $JB=B$, applying the two filters to $B+A$ gives

$$
\left\|KB+KJA\right\|_\infty
                                   \le C({\mathcal D}(B)+\epsilon).
$$

 Combining this with [(22.5.7)](#equation-analytic-disks-on-separated-groups-the-part-with-large-first-exponent) and letting $\epsilon\to0$ proves [Theorem 22.5.1](#theorem-mixed-powers-in-one-strip-or-on-the-zero-line). $\square$

**What this recovers.** For $B=w^q L(w/z)$ with $q\ge0$ and $L$ an analytic polynomial vanishing at zero, the signed degree is $q$ for $\alpha=\beta=1$. The comparison is therefore uniform in $q$, in the number of terms of $L$ and in its coefficients. In particular shifting a logarithmic example by any positive power of $w$ still gives a comparison by the full family of disks. The proof did not bound the degrees of the two Blaschke products.

<a id="subsection-analytic-disks-on-separated-groups-two-nested-families-of-projections"></a>

### (viii) Two nested families of projections

To prove [(22.5.3)](#equation-analytic-disks-on-separated-groups-three-estimates-for-mixed-powers), take a complex Borel measure $d\nu$ of variation 1 annihilating the bidisk algebra. In $L^2(|\nu|)$ write $h=1,\ g=\overline{d\nu/d|\nu|}$. Both have norm one, and $g\perp{\mathcal H}$, the closure of the bidisk algebra in this space. We use the inner product linear in the first variable. With $p_0=0$, let

$$
M_i=z^{-p_i}{\mathcal H},\qquad P_i=\operatorname{Proj}_{M_i},\qquad
               u_i=\bar x_i P_{i-1}g .
$$

 The spaces $M_i$ increase, and $x_i h\in M_i$. Hence

$$
\langle x_i h,g\rangle=
    \langle x_i h,(P_i-P_{i-1})g\rangle + \langle h,u_i\rangle.
$$

 The first list of scalar terms has square sum at most 1 by the orthogonality of the projection differences. For the second list, $u_i$ belongs to

$$
N_i=z^{p_i-p_{i-1}}w^{-q_i}{\mathcal H} .
$$

 When $j>i$ and $q_j\le q_i$, one has $x_i N_j\subset{\mathcal H}$, since $p_j-p_{j-1}\ge p_i$. As $P_{i-1}g\perp{\mathcal H}$, it follows that $\langle u_j,u_i\rangle=0$. Thus these vectors are pairwise orthogonal in the decreasing case and each has norm at most one. Bessel's inequality bounds the second list in $\ell^2$ by 1 as well.

Cauchy–Schwarz and duality now give the upper bound in [(22.5.3)](#equation-analytic-disks-on-separated-groups-three-estimates-for-mixed-powers). The disk $(t,1)$ sees distinct negative powers, so its distance in $L^2$ already gives the lower bound. $\square$

For any ordering of the $q_i$'s the same calculation bounds the second list in $\ell^2$ by 1 on every weakly decreasing subsequence.

<a id="subsection-analytic-disks-on-separated-groups-choosing-the-correlation-at-each-step"></a>

### (ix) Choosing the correlation at each step

Assume now the increasing case of [Theorem 22.5.2](#theorem-square-sums-for-oppositely-ordered-powers), with ratios at least 100. Terms of zero coefficient can be omitted. We build two finite lists as in [(22.5.5)](#equation-analytic-disks-on-separated-groups-changing-the-disks-at-a-common). Start each process at $(r_1,s_1)$, where

$$
r_i=e^{-1/p_i},\quad s_i=e^{-1/q_i},\qquad
                         r_{n+1}=s_{n+1}=1.
$$

 At step $i$, condition on all previous variables. The current point is $(r_i a,s_i b)$, with $a,b\in{\mathbb T}$. Replace it by

<a id="equation-analytic-disks-on-separated-groups-choosing-the-correlation-at-each-step"></a>

$$
Z_i=r_{i+1}a L_\rho(t),\qquad
       W_i=s_{i+1}b L_\sigma(\eta t),\qquad
       \rho=r_i/r_{i+1},\quad\sigma=s_i/s_{i+1} ,
\tag{22.5.8}
$$

 where $t$ is a new Haar circle and $\eta\in{\mathbb T}$ can depend on the preceding variables. The coordinate means are unchanged, as are the means of their analytic powers. The terminal point is in ${\mathbb T^2}$ and is analytic in the list, since the conditional means are precisely these successive points.

For the conditional expectation of $c_i\overline{Z_i}^{\,p_i} W_i^{q_i}$, viewed as a function of $\eta$, the constant term has modulus $e^{-2}|c_i|$. The other terms use only positive powers. Put $u=-p_i\log\rho,\ v=-q_i\log\sigma$, both in $[0.99,1]$. The coefficient of degree one in $L_\rho^{p_i}$ is

$$
p_i(1-\rho^2)\rho^{p_i-1}
                  =2p_i\sinh(u/p_i)e^{-u}\ge 2u e^{-u}.
$$

 The other coordinate has the same estimate with $v$. Thus the first coefficient of the conditional expectation has modulus at least $4uv e^{-2}|c_i|$, after including $r_{i+1}^{p_i}s_{i+1}^{q_i}$.

<a id="subsection-analytic-disks-on-separated-groups-preserving-earlier-correlations"></a>

### (x) Preserving earlier correlations

Averaging the conditional expectation in $\eta$ with density $1+{\operatorname{Re}}(\bar\lambda\eta)$, $|\lambda|\le1$, gives the entire disk about its constant term of radius half the modulus of its first coefficient. In particular the real part achieves both a value above $0.12|c_i|$ and one below $-0.12|c_i|$, since

$$
(2(0.99)^2-1)e^{-2}>0.12 .
$$

 Select a phase producing the positive inequality in one process and the negative inequality in the other. These choices can be made measurably by taking the first phase in a countable dense list that works, using continuity of the conditional expectation in $\eta$.

Let $(Z_n,W_n)$ be the terminal point in either process, and write $\mathbb E_i$ for expectation given the first $i$ circles. The change in the mixed moment is a covariance, because $\mathbb E_i Z_n^{p_i}=Z_i^{p_i}$ and likewise for $W$. By conditional Cauchy–Schwarz,

$$
\begin{aligned}
   \left|\mathbb E_i(\overline{Z_n}^{\,p_i}W_n^{q_i})
                         -\overline{Z_i}^{\,p_i}W_i^{q_i}\right|
       &\le\sqrt{(1-r_{i+1}^{2p_i})(1-s_{i+1}^{2q_i})}\\
       &\le 2/100 .
 \end{aligned}
$$

 For the final step the change is zero. Summing the real parts and comparing the two processes gives a difference of expectations of at least $0.20\sum_i|c_i|$. Their coordinate means agree. By [(22.5.5)](#equation-analytic-disks-on-separated-groups-changing-the-disks-at-a-common),

<a id="equation-analytic-disks-on-separated-groups-preserving-earlier-correlations"></a>

$$
{\mathcal D}(B)\ge (0.20/\pi)\sum_i|c_i|.
\tag{22.5.9}
$$

 This finishes the increasing case of [Theorem 22.5.2](#theorem-square-sums-for-oppositely-ordered-powers). $\square$

The phases were selected using the previous variables. Using just one fixed rotation at each step would not in general give the required sign after the preceding steps.

<a id="subsection-analytic-disks-on-separated-groups-the-lower-bound-for-reversed-groups"></a>

### (xi) The lower bound for reversed groups

Suppose $p_{i+1}\ge 100p_i$. For any subset $I$ one has

<a id="equation-analytic-disks-on-separated-groups-the-lower-bound-for-reversed-groups"></a>

$$
{\mathcal D}\left(\sum_{i\in I} c_i x_i\right)
                                              \le2{\mathcal D}(B).
\tag{22.5.10}
$$

 Indeed rotate the first coordinate and integrate against the nonnegative trigonometric polynomial

$$
\prod_{i\in I}(1+{\operatorname{Re}} t^{p_i}) .
$$

 Its mean is 1 and its coefficients at $\pm p_i$ are $1/2$ for $i\in I$, zero for $i\notin I$. For a nonempty signed sum of distinct powers the largest one is greater than 99 times the sum of all smaller ones. Thus the largest index must match the desired index, and no nonempty remainder can sum to zero. This also gives the mean. Rotations preserve ${\mathcal D}$, so convexity proves [(22.5.10)](#equation-analytic-disks-on-separated-groups-the-lower-bound-for-reversed-groups), by integration or finite sums.

Apply [(22.5.9)](#equation-analytic-disks-on-separated-groups-preserving-earlier-correlations) and [(22.5.10)](#equation-analytic-disks-on-separated-groups-the-lower-bound-for-reversed-groups) to the groups in [Theorem 22.5.3](#theorem-partition-into-groups-of-increasing-powers) and use the disk $(t,1)$ for the square-sum bound. This proves the lower estimate in [(22.5.4)](#equation-analytic-disks-on-separated-groups-three-estimates-for-mixed-powers-2). More generally any increasing subsequence with the required gaps in $q$ contributes its absolute sum to the lower bound, up to an absolute factor.

**Smaller ratios.** For the increasing case alone, if the two sequences grow by factors at least $a>1$, the same absolute-sum conclusion holds with a constant depending on $a$. Split the indices into residue classes modulo a fixed $k$ with $a^k\ge100$ and $1/(a^k-1)<1-1/a$. In each class the smaller powers in a signed sum total at most $1/(a^k-1)$ times the largest, which still excludes every other original power. Apply [(22.5.10)](#equation-analytic-disks-on-separated-groups-the-lower-bound-for-reversed-groups) for these classes and sum [(22.5.9)](#equation-analytic-disks-on-separated-groups-preserving-earlier-correlations). For the decreasing case, splitting into classes with first-coordinate ratios at least two suffices by [(22.5.3)](#equation-analytic-disks-on-separated-groups-three-estimates-for-mixed-powers) and the triangle inequality for ${\mathcal Q}$.

<a id="subsection-analytic-disks-on-separated-groups-a-more-general-estimate-for-reversed-groups"></a>

### (xii) A more general estimate for reversed groups

Suppose $B=\sum_{r=1}^d B_r$ with each $B_r$ supported on $\bar z^p w^q$ in a rectangle

$$
a_r\le p\le b_r,\qquad h_r\le q\le k_r ,
$$

 with positive integer endpoints. Put $b_0=0$ and require

$$
a_r\ge2b_{r-1},\qquad h_{r-1}\ge3k_r
                                             \quad(r\ge2).
$$

 There is no order assumption inside a rectangle.

For each $r$ choose a continuous real function $V_r$ on ${\mathbb T^2}$, polynomial in $z,\bar z$, with

<a id="equation-analytic-disks-on-separated-groups-a-more-general-estimate-for-reversed"></a>

$$
\begin{gathered}
      V_r\ge |B_r|^2,\qquad
      \int_{\mathbb T} V_r(z,w){{\,d} m_{{\mathbb T}}}(z)=E_r \quad\text{independent of }w,\\
    \text{no first-coordinate frequencies }j
                         \text{ with }0<|j|<b_{r-1}.
 \end{gathered}
\tag{22.5.11}
$$

 The constant $\left\|B_r\right\|_{\infty}^2$ is always possible. We claim that

<a id="equation-analytic-disks-on-separated-groups-a-more-general-estimate-for-reversed-2"></a>

$$
\boxed{\quad
        {\mathcal Q}(B)\le C\left(\max_r{\left\|B_r\right\|_{\infty}}+
                                 \Big(\sum_r E_r\Big)^{1/2}\right).
       \quad}
\tag{22.5.12}
$$

 If distinct $p$'s in the group have gaps at least $b_{r-1}$, write $B_r=\sum_p\bar z^p B_{rp}(w)$ and use

$$
E_r=\sup_w\sum_p |B_{rp}(w)|^2,\qquad
   V_r=|B_r|^2+E_r-\sum_p |B_{rp}(w)|^2 .
$$

 In particular for [Theorem 22.5.3](#theorem-partition-into-groups-of-increasing-powers) one has $E_r=\sum_{i\in I_r}|c_i|^2$. Thus [(22.5.12)](#equation-analytic-disks-on-separated-groups-a-more-general-estimate-for-reversed-2) gives the required upper estimate in [(22.5.4)](#equation-analytic-disks-on-separated-groups-three-estimates-for-mixed-powers-2). We prove [(22.5.12)](#equation-analytic-disks-on-separated-groups-a-more-general-estimate-for-reversed-2) in [§22.5(xiii)](#subsection-analytic-disks-on-separated-groups-a-factor-controlling-the-squared-size), [§22.5(xiv)](#subsection-analytic-disks-on-separated-groups-a-quadratic-update-preserves-the-disk) and [§22.5(xv)](#subsection-analytic-disks-on-separated-groups-accumulating-only-the-squared-costs).

<a id="subsection-analytic-disks-on-separated-groups-a-factor-controlling-the-squared-size"></a>

### (xiii) A factor controlling the squared size

At a single step write $D=B_r/R,\ V=V_r/R^2,\ e=E_r/R^2$ for a scale $R>0$ with ${\left\|D\right\|_{\infty}}\le1/100$. Let $H$ be analytic in $z$ with real part $100 V$ on ${\mathbb T^2}$, constant term $100e$ and no strictly positive $z$-frequencies below $b_{r-1}$. Take twice the positive frequencies of $100 V$, plus the constant. Set $A=1/(1+H)$. This is continuous, analytic in $z$ and has norm at most 1. It has the same gap in $z$, by subtracting its value at $z=0$, which is $a=(1+100e)^{-1}$.

We have

$$
1-|A|^2=|1-A|^2+2({\operatorname{Re}} H)|A|^2
                    \ge\tfrac12 |1-A|^2+50|D|^2 .
$$

 For $|A|\ge1/2$ use the last term of the identity. For $|A|<1/2$, half of $|1-A|^2$ is at least $1/8$, which suffices by the bound on $D$.

Convolve $A$ in $w$ with the Fejér kernel

$$
K_M(t)=\frac1{M+1}\left|\sum_{l=0}^M t^l\right|^2 ,
                       \qquad M=2k_r ,
$$

 and call the result $P$. It has the same mean $a$ in $z$ and the same gap, and has no $w$-frequencies outside $[-2k_r,2k_r]$. Moreover

<a id="equation-analytic-disks-on-separated-groups-a-factor-controlling-the-squared-size"></a>

$$
1-|P|^2\ge\tfrac12|1-P|^2+25|D|^2 .
\tag{22.5.13}
$$

 Indeed Jensen applies to the squared moduli, and the convolution of $|D|^2$ dominates $|D|^2/2$ pointwise. In the product $D(z,wt)\sum_{l=0}^M t^l$ every coefficient of $t^j$ for $k_r\le j\le M$ equals $D(z,w)$. Use Parseval and divide by $M+1$.

<a id="subsection-analytic-disks-on-separated-groups-a-quadratic-update-preserves-the-disk"></a>

### (xiv) A quadratic update preserves the disk

For any $|y|\le1$ and $|u|\le |D|$, [(22.5.13)](#equation-analytic-disks-on-separated-groups-a-factor-controlling-the-squared-size) gives

<a id="equation-analytic-disks-on-separated-groups-a-quadratic-update-preserves-the-disk"></a>

$$
|P y+u-\bar u y^2|\le1.
\tag{22.5.14}
$$

 Check $|y|=1$ by the maximum principle. Divide by $y$. The correction $u\bar y-\bar u y$ is purely imaginary, so the square on the left is bounded by

$$
|P|^2+4|1-P|\,|u|+4|u|^2
          \le |P|^2+\tfrac12|1-P|^2+12|u|^2\le1.
$$

Suppose the preceding groups have a representative $Y$ modulo the bidisk algebra satisfying ${\left\|Y\right\|_{\infty}}\le R$. Assume $Y$ has first frequencies at least $-b_{r-1}$ and second frequencies at least $h_{r-1}$. At the first step take $Y=0$, with no support issue. Use [(22.5.14)](#equation-analytic-disks-on-separated-groups-a-quadratic-update-preserves-the-disk) with $y=Y/R,\ u=aD$, and define

<a id="equation-analytic-disks-on-separated-groups-a-quadratic-update-preserves-the-disk-2"></a>

$$
\begin{aligned}
       \widetilde Y
          &=\frac R a\left(P y+aD-\overline{aD}y^2\right)\\
          &=Y+B_r+\frac{P-a}{a}Y
                           -\overline{B_r}\,Y^2/R^2 .
 \end{aligned}
\tag{22.5.15}
$$

 The new norm is at most $R/a=R+100 E_r/R$.

The last two terms in [(22.5.15)](#equation-analytic-disks-on-separated-groups-a-quadratic-update-preserves-the-disk-2) are analytic corrections. The first frequency in $(P-a)Y$ is nonnegative by the gap in $P$. Its second frequency is at least $h_{r-1}-2k_r\ge k_r$. In the last term the respective lower bounds are $a_r-2b_{r-1}\ge0$ and $2h_{r-1}-k_r\ge k_r$. The support statements for continuous functions follow also by taking product Fejér means before multiplication. Continuity and nonnegative support give membership in the bidisk algebra by the same means.

<a id="subsection-analytic-disks-on-separated-groups-accumulating-only-the-squared-costs"></a>

### (xv) Accumulating only the squared costs

Thus [(22.5.15)](#equation-analytic-disks-on-separated-groups-a-quadratic-update-preserves-the-disk-2) gives a representative for the groups through $r$, with first frequencies at least $-b_r$ and second frequencies at least $h_r$. The support conditions used inductively are preserved.

Replace any $V_r$ with $E_r>\left\|B_r\right\|_{\infty}^2$ by the constant $\left\|B_r\right\|_{\infty}^2$, lowering the right side of [(22.5.12)](#equation-analytic-disks-on-separated-groups-a-more-general-estimate-for-reversed-2). If all groups vanish there is nothing to prove. Otherwise start at $R_0=100\max_r{\left\|B_r\right\|_{\infty}}$. Inductively take

$$
R_r=R_{r-1}+100 E_r/R_{r-1}.
$$

 The scales increase weakly, so ${\left\|D\right\|_{\infty}}\le1/100$ is maintained, and

$$
R_r^2=R_{r-1}^2+200 E_r+10^4 E_r^2/R_{r-1}^2
                                   \le R_{r-1}^2+201 E_r .
$$

 This proves [(22.5.12)](#equation-analytic-disks-on-separated-groups-a-more-general-estimate-for-reversed-2), and completes the proof of [Theorem 22.5.3](#theorem-partition-into-groups-of-increasing-powers). $\square$

**Choosing $V_r$ for dense groups.** With $L=\max(1,b_{r-1})$, use in the first variable the filter $J=2K_{2L-1}-K_{L-1}$. Here kernels act by convolution. It is the identity at $|j|\le L$. Then $T=(I-J)|B_r|^2$ has the prescribed gap and zero mean. One can take

$$
V_r=T+E_r,\qquad
             E_r=2{\left\|K_{2L-1}*_{z}|B_r|^2\right\|_{\infty}}.
$$

 Indeed $J|B_r|^2\le E_r$ by positivity. This gives a version of [(22.5.12)](#equation-analytic-disks-on-separated-groups-a-more-general-estimate-for-reversed-2) using local averages at the scale of the preceding rectangle. One can always take the smaller of this choice and the constant bound, selecting one whole majorant at each step.

<a id="subsection-analytic-disks-on-separated-groups-an-estimate-using-increasing-subsequences"></a>

### (xvi) An estimate using increasing subsequences

When $p_{i+1}\ge2p_i$ and $q_i$ are arbitrary, let $\mathcal C$ denote the finite set of subsequences strictly increasing in $q$, including the empty subsequence. Write $\mu$ for a probability on $\mathcal C$ and $\mu_i$ for its probability of including $i$. Put

$$
S=\left(\sum_i|c_i|^2\right)^{1/2},\quad
      L=\max_{I\in\mathcal C}\sum_{i\in I}|c_i|,\qquad
      T=\max_\mu \sum_i |c_i|\sqrt{\mu_i}.
$$

 Then

<a id="equation-analytic-disks-on-separated-groups-an-estimate-using-increasing-subsequences"></a>

$$
{\mathcal Q}(B)\le S+T
                         \le S+\left(L\sum_i |c_i|\right)^{1/2}.
\tag{22.5.16}
$$

 For the first inequality return to [§22.5(viii)](#subsection-analytic-disks-on-separated-groups-two-nested-families-of-projections). The quantities $v_i=|\langle h,u_i\rangle|^2$ have sum at most 1 on every weakly decreasing subsequence in $q$. Let $f_i$ be the largest sum of the $v$'s on such a subsequence ending at $i$. Then

$$
J_i=(f_i-v_i,f_i]\subset[0,1],\qquad
            J_i\cap J_j=\varnothing\quad(i<j,\ q_i\ge q_j),
$$

 because $f_j\ge f_i+v_j$ in the latter case. For uniform $t$ in $[0,1]$ take the indices with $t\in J_i$. Their law is a probability on $\mathcal C$ with $\mu_i=v_i$. This gives the $T$ term in the dual pairing. The projection differences cost at most $S$, proving the first bound. The second is Cauchy–Schwarz with $\sum_i|c_i|\mu_i\le L$.

When both sets of exponents are positive and have ratios at least 100 in their respective sorted orders, [(22.5.9)](#equation-analytic-disks-on-separated-groups-preserving-earlier-correlations)–[(22.5.10)](#equation-analytic-disks-on-separated-groups-the-lower-bound-for-reversed-groups) give ${\mathcal D}(B)\ge c(S+L)$. The gap to [(22.5.16)](#equation-analytic-disks-on-separated-groups-an-estimate-using-increasing-subsequences) can be large.

<a id="subsection-analytic-disks-on-separated-groups-what-the-quadratic-correction-gains"></a>

### (xvii) What the quadratic correction gains

Take $d$ groups of length $d$, all coefficients equal to 1. For $1\le r,j\le d$ let

$$
i=(r-1)d+j,\qquad p_i=100^i,\qquad
                           q_i=100^{(d-r)d+j}.
$$

 Then $S=L=d$. Each increasing subsequence in $q$ lies in just one group, except for the empty subsequence. Choosing the uniform distribution on the $d$ complete groups gives $\mu_i=1/d$. Formula [(22.5.16)](#equation-analytic-disks-on-separated-groups-an-estimate-using-increasing-subsequences) gives $T=d^{3/2}$ exactly. But [Theorem 22.5.3](#theorem-partition-into-groups-of-increasing-powers) gives

$$
{\mathcal D}(B)\asymp{\mathcal Q}(B)\asymp d .
$$

 Thus even an optimal use of the decreasing subsequence square bounds alone can lose a factor of order $\sqrt d$. The estimate [(22.5.12)](#equation-analytic-disks-on-separated-groups-a-more-general-estimate-for-reversed-2) avoids this for separated groups.

**The remaining questions.** For arbitrary permutations of the second exponents with the two sorted sets having large gaps, it would suffice for the disk comparison to prove ${\mathcal Q}(B)\le C(S+L)$. The disjoint groups used in [§22.5(xii)](#subsection-analytic-disks-on-separated-groups-a-more-general-estimate-for-reversed-groups)–[§22.5(xv)](#subsection-analytic-disks-on-separated-groups-accumulating-only-the-squared-costs) do not give a decomposition with bounded cost for an arbitrary ordering by the argument here.

More generally [(22.5.1)](#equation-analytic-disks-on-separated-groups) allows repeated exponents and has no gap assumption. Even if the last permutation estimate were proved, one would still need to handle this larger class or use the particular products $F^{\mathsf T}U$ in [(22.5.2)](#equation-analytic-disks-on-separated-groups-why-this-comparison-would-suffice). The several-band question cannot be settled by merely summing [Theorem 22.5.1](#theorem-mixed-powers-in-one-strip-or-on-the-zero-line), since its constant is paid once for each band in that argument. These issues leave the full bidisk corona problem unresolved in this section.

<a id="section-hankel-forms-and-analytic-disks"></a>

## 22.6. Hankel forms and analytic disks

The Hankel norm of a sum of blocks is controlled by a square sum of quotient distances. This makes the number of blocks enter differently than it would in an estimate obtained by adding the separate norms.

Let ${\mathcal Q}(B)$ denote uniform distance on ${\mathbb T^2}$ from the bidisk algebra. Two families of functionals on this quotient come from analytic disks and from factorizations with a column of Hankel forms. Each gives an estimate for division by a corona row.

**Result.** Even their union misses an arbitrarily large factor. For the mixed polynomials $V_n$ in [§22.6(viii)](#subsection-hankel-forms-and-analytic-disks-many-blocks-with-bounded-square-sum) we have

<a id="equation-hankel-forms-and-analytic-disks"></a>

$$
\boxed{\qquad
  {\mathcal Q}(V_n)\asymp\sqrt n,\qquad
  {\mathcal D}(V_n)+{\mathfrak H}(V_n)\le C .
  \qquad}
\tag{22.6.1}
$$

 Here ${\mathcal D}$ is the disk test and ${\mathfrak H}$ is the supremum over the unit ball of the factorization cost $\Gamma$. Consequently there is no decomposition of all annihilating measures with a uniform bound by these two costs, even with weak-star limits allowed.

**The estimate behind the example.** On frequency rectangles separated in the same order in both absolute frequencies, the Hankel test satisfies

$$
{\mathfrak H}\left(\sum_j B_j\right)
                   \le C\left(\sum_j {\mathcal Q}(B_j)^2\right)^{1/2}.
$$

 The proof uses a Carleson estimate along a single nested sequence of partitions. The two side lengths at each level can be different.

**Scope.** The disk bound was proved in [§17.6](analytic-disks-and-extensions.md#section-disk-tests-with-bounded-levi-control). We prove the Hankel bound here. The polynomials satisfy a large lower bound after multiplication by any corona row. They leave the bidisk corona question open.

<a id="subsection-hankel-forms-and-analytic-disks-a-column-of-hankel-forms"></a>

### (i) A column of Hankel forms

Use normalized Haar measure $dm$ on ${\mathbb T^2}$ and write $H={H^2({\mathbb D^2})}$ for its analytic Hardy subspace. Denote the bidisk algebra by $A$, identified with its restriction to ${\mathbb T^2}$. For $B\in C({\mathbb T^2})$ put

$$
\begin{aligned}
     {\mathcal Q}(B)&=\operatorname{dist}_{C({\mathbb T^2})}(B,A),\\
     {\mathcal D}(B)&=\sup_{Z,W}
     \operatorname{dist}_{C({\mathbb T})}\big(B(Z,W),{A({\mathbb D})}\big).
 \end{aligned}
$$

 Use all pairs of finite Blaschke products, allowing unimodular constants. These maps have values in ${\mathbb T^2}$ on ${\mathbb T}$.

Take lists $U=(u_i)\in\ell^2(H)$, $V=(v_i)\in\ell^2(L^2(dm))$. On analytic polynomials form

$$
\mathcal H_V h=(P_{\bar H}(\bar v_i h))_i,\qquad
      G(V)=\left(\left\|V\right\|_2^2+\left\|\mathcal H_V:H\to\ell^2(\bar H)\right\|^2\right)^{1/2}.
$$

 Use infinite cost for an unbounded operator. Set

<a id="equation-hankel-forms-and-analytic-disks-a-column-of-hankel-forms"></a>

$$
\begin{aligned}
   \Gamma(R)&=\inf\{\left\|U\right\|_2 G(V): R=\textstyle\sum_i u_i\bar v_i\},\\
   {\mathfrak H}(B)&=\sup\left\{\left|\int BR{\,d} m\right|:
                    R\perp A,\ \Gamma(R)\le1\right\}.
 \end{aligned}
\tag{22.6.2}
$$

 Here $R\perp A$ means $\int a R{\,d} m=0$ for every $a\in A$. Countable lists are allowed, with convergence of the products in $L^1$. By Cauchy–Schwarz, $\left\|R\right\|_1\le\Gamma(R)$. Both tests are at most ${\mathcal Q}(B)$.

The quantity ${\left\|\mathcal H_V\right\|}$ sees only the analytic coefficients of the $v_i$. Its bilinear estimate on polynomials is

<a id="equation-hankel-forms-and-analytic-disks-a-column-of-hankel-forms-2"></a>

$$
\left|\sum_i\int \bar v_i h b_i{\,d} m\right|
                   \le{\left\|\mathcal H_V\right\|}\left\|h\right\|_2\left\|(b_i)\right\|_2 .
\tag{22.6.3}
$$

 One may test on finite lists of $b_i$'s and then use density.

<a id="subsection-hankel-forms-and-analytic-disks-a-square-sum-of-quotient-distances"></a>

### (ii) A square sum of quotient distances

For $1\le r\le N$ let $a_r,b_r$ be dyadic integers with

$$
64\le a_r\le b_r,\qquad
                         1024 b_r\le a_{r+1}\quad(r<N).
$$

 Choose $c_r,d_r$ satisfying the same conditions independently. Suppose the trigonometric polynomials $B_r$ are supported in frequency on

<a id="equation-hankel-forms-and-analytic-disks-a-square-sum-of-quotient-distances"></a>

$$
a_r\le |k|\le b_r,\qquad c_r\le |l|\le d_r.
\tag{22.6.4}
$$

 No restriction on signs is imposed.

<a id="theorem-a-square-sum-of-quotient-distances"></a>

#### Theorem 22.6.1.

 For these blocks,

<a id="equation-hankel-forms-and-analytic-disks-a-square-sum-of-quotient-distances-2"></a>

$$
\boxed{\quad
       {\mathfrak H}\left(\sum_{r=1}^N B_r\right)
                 \le C\left(\sum_{r=1}^N{\mathcal Q}(B_r)^2\right)^{1/2}.
      \quad}
\tag{22.6.5}
$$

 All constants are absolute. We give the proof in [§22.6(ii)](#subsection-hankel-forms-and-analytic-disks-a-square-sum-of-quotient-distances)–[§22.6(vii)](#subsection-hankel-forms-and-analytic-disks-a-maximal-function-for-the-earlier-sum).

**First reduction.** For a positive integer $h$ let $K_h$ be the convolution operator with multipliers $2(1-|k|/(2h))_+-(1-|k|/h)_+$. Its norm on $L^\infty$ is at most 3 by the Fejér kernels, and the multipliers lie in $[0,1]$. Take $A_r\in A$ with ${\left\|B_r-A_r\right\|_{\infty}}\le2{\mathcal Q}(B_r)$, using $B_r$ in case of equality to zero. Set

$$
L_r=(K_{b_r}-K_{a_r/2})^z
                  (K_{d_r}-K_{c_r/2})^w (B_r-A_r).
$$

 Then $L_r-B_r\in A$, since each multiplier preserves analytic frequencies and the combined multiplier is 1 on [(22.6.4)](#equation-hankel-forms-and-analytic-disks-a-square-sum-of-quotient-distances). Also ${\left\|L_r\right\|_{\infty}}\le72{\mathcal Q}(B_r)$, with support

<a id="equation-hankel-forms-and-analytic-disks-a-square-sum-of-quotient-distances-3"></a>

$$
a_r/2\le |k|\le 2b_r,\qquad c_r/2\le |l|\le2d_r .
\tag{22.6.6}
$$

 Write $E^2=\sum_r\left\|L_r\right\|_{\infty}^2$. We will prove the stronger bound $CE\left\|U\right\|_2G(V)$ for pairing $\sum_r L_r$ with the product in [(22.6.2)](#equation-hankel-forms-and-analytic-disks-a-column-of-hankel-forms), without the annihilation condition.

<a id="subsection-hankel-forms-and-analytic-disks-the-two-low-frequency-terms"></a>

### (iii) The two low-frequency terms

Use the frequency cutoffs and differences

$$
\begin{gathered}
  P_r=K_{a_r/16}^z,\qquad Q_r=K_{c_r/16}^w,\qquad
  T_r=(I-P_r)(I-Q_r),\\
        T_{N+1}=0,\qquad D_j=T_j-T_{j+1}\quad(1\le j\le N).
 \end{gathered}
$$

 These smooth operators act componentwise. At level $r$ split

<a id="equation-hankel-forms-and-analytic-disks-the-two-low-frequency-terms"></a>

$$
V=P_r V+(I-P_r)Q_r V+T_r V .
\tag{22.6.7}
$$

 The contribution of $P_r V$ to $\langle L_r U,V\rangle$ uses only coefficients of $U$ with first frequency in $[a_r/4,3b_r]$. Indeed [(22.6.6)](#equation-hankel-forms-and-analytic-disks-a-square-sum-of-quotient-distances-3) shifts the first frequency by an absolute value at least $a_r/2$ and at most $2b_r$. The first output frequency has modulus at most $a_r/8$ and $U$ is analytic. Denote this restriction of $U$ by $U_r^z$. Then

$$
\sum_r{\left|\langle L_r U,P_r V\rangle\right|}
   \le \sum_r{\left\|L_r\right\|_{\infty}}\left\|U_r^z\right\|_2\left\|V\right\|_2
   \le E\left\|U\right\|_2\left\|V\right\|_2,
$$

 since the frequency intervals are disjoint. For the second term use the disjoint intervals $[c_r/4,3d_r]$ in the second frequency. The same bound follows. Inner products are linear in the first variable.

**The diagonal.** The multipliers of $T_j$ decrease in $j$, so those of $D_j$ are nonnegative with sum at most one. Thus $\sum_j\left\|D_j V\right\|_2^2\le\left\|V\right\|_2^2$. Expand $T_r V=\sum_{j\ge r}D_j V$. The terms with $j=r$ satisfy

<a id="equation-hankel-forms-and-analytic-disks-the-two-low-frequency-terms-2"></a>

$$
\sum_r{\left|\langle L_r U,D_r V\rangle\right|}
             \le E\left\|U\right\|_2\left\|V\right\|_2 .
\tag{22.6.8}
$$

 The remaining part uses earlier $L_r$'s against later frequencies of $V$.

<a id="subsection-hankel-forms-and-analytic-disks-one-ordered-sequence-of-scales"></a>

### (iv) One ordered sequence of scales

Write $V_+$ for the coordinatewise orthogonal projection of $V$ onto $H$. Define

$$
S_j=\sum_{r<j} L_r,\qquad V_j=D_j V_+\quad(2\le j\le N).
$$

 Every frequency in $D_j V$ satisfies

<a id="equation-hankel-forms-and-analytic-disks-one-ordered-sequence-of-scales"></a>

$$
|k|\ge a_j/16,\quad |l|\ge c_j/16,\qquad
       |k|\le a_{j+1}/8\ \text{or}\ |l|\le c_{j+1}/8
                                 \quad\text{if } j<N,
\tag{22.6.9}
$$

 where the lower bounds apply also at $N$. This follows from the region on which $T_j$ vanishes and the region on which $T_{j+1}$ is one. In $S_j U$, the first frequency is at least $-2b_{j-1}$ and the second at least $-2d_{j-1}$. By the gaps neither can match a negative frequency allowed by [(22.6.9)](#equation-hankel-forms-and-analytic-disks-one-ordered-sequence-of-scales). Thus the remaining sum equals

<a id="equation-hankel-forms-and-analytic-disks-one-ordered-sequence-of-scales-2"></a>

$$
\sum_{j=2}^N\langle S_j U,V_j\rangle
             =\left\langle U,\sum_{j=2}^N\bar S_j V_j\right\rangle .
\tag{22.6.10}
$$

 The Fourier supports on the right have bounded overlap. In fact for each product the frequencies obey

$$
k\ge a_j/32,\quad l\ge c_j/32,\qquad
   k\le a_{j+1}/4\ \text{or}\ l\le c_{j+1}/4\quad(j<N).
$$

 These regions are disjoint for indices differing by two or more. By Parseval the squared norm of the sum in [(22.6.10)](#equation-hankel-forms-and-analytic-disks-one-ordered-sequence-of-scales-2) is at most

<a id="equation-hankel-forms-and-analytic-disks-one-ordered-sequence-of-scales-3"></a>

$$
2\sum_{j=2}^N \int |S_j|^2 |V_j|^2{\,d} m.
\tag{22.6.11}
$$

 The norm inside $|V_j|$ is the $\ell^2$ norm. It suffices to control [(22.6.11)](#equation-hankel-forms-and-analytic-disks-one-ordered-sequence-of-scales-3) by $C E^2 \left\|\mathcal H_V\right\|^2$.

<a id="subsection-hankel-forms-and-analytic-disks-testing-the-hankel-column-on-a-rectangle"></a>

### (v) Testing the Hankel column on a rectangle

For each $i\ge2$ let $\mathcal P_i$ be the partition into dyadic rectangles $R=I\times J$ of side lengths $1/b_{i-1},1/d_{i-1}$ in normalized angles. These are nested partitions. We claim

<a id="equation-hankel-forms-and-analytic-disks-testing-the-hankel-column-on-a"></a>

$$
\sum_{j\ge i}\int_R |V_j|^2{\,d} m
                  \le C\,m(R)\,\left\|\mathcal H_V\right\|^2
                                      \qquad (R\in\mathcal P_i).
\tag{22.6.12}
$$

First, for every $i$ we have

$$
{\left\|\mathcal H_{T_i V_+}\right\|}\le16{\left\|\mathcal H_V\right\|}.
$$

 Indeed rotating the arguments of all $v_s$ preserves the operator norm by [(22.6.3)](#equation-hankel-forms-and-analytic-disks-a-column-of-hankel-forms-2) and the isometries on both analytic inputs. Projection to the analytic part preserves the form on polynomials. The multiplier $T_i$ is convolution with a measure of variation at most $16$, which proves the claim.

For $R$ as above abbreviate $b=b_{i-1},d=d_{i-1}$, and let its center be $(z_0,w_0)$. Use

$$
g=\frac{2}{\sqrt{bd}}
            \sum_{k=0}^{b/2-1}(\bar z_0 z)^k
            \sum_{l=0}^{d/2-1}(\bar w_0 w)^l .
$$

 It has norm one in $H$ and $|g|^2\ge c/m(R)$ on $R$. Indeed the summands in each individual sum lie on an arc of angle at most $\pi/2$, so one can project them on its bisector. Every frequency of $T_i V_+$ has both indices large enough that $\bar g T_i V_+$ is analytic. Consequently

<a id="equation-hankel-forms-and-analytic-disks-testing-the-hankel-column-on-a-2"></a>

$$
\left\|\bar g T_i V_+\right\|_2
               =\left\|\mathcal H_{T_i V_+}g\right\|_2\le16{\left\|\mathcal H_V\right\|}.
\tag{22.6.13}
$$

 We next check the square sum over the individual bands. The estimate for their sum [(22.6.13)](#equation-hankel-forms-and-analytic-disks-testing-the-hankel-column-on-a-2) alone would allow cancellation.

<a id="subsection-hankel-forms-and-analytic-disks-an-estimate-for-commuting-with-the-test"></a>

### (vi) An estimate for commuting with the test

Put $B={\left\|\mathcal H_V\right\|}$ and $W=T_i V_+$. For $s\ge i+1,\ s\le N$, define

$$
E_s=(I-K_{a_s/64}^z)(I-K_{c_s/64}^w),\qquad
 C_s=\bar g T_s V_+-T_s(\bar g W).
$$

 The multipliers satisfy $T_s E_s=T_s$ and $E_s T_i=E_s$. In the second term of $C_s$ one can insert $E_s$ on $W$ as well. An index suppressed even partly by $E_s$ has first frequency below $a_s/32$ or second below $c_s/32$ in absolute value. Multiplication by $\bar g$ still leaves it below the corresponding threshold of $T_s$. Thus $C_s$ is the commutator on $E_s V_+$.

Write $T_s$ as an integral of rotations $\rho_\theta$ against the product measure $\lambda_s$ of the two one-variable convolution factors. As in [(22.6.13)](#equation-hankel-forms-and-analytic-disks-testing-the-hankel-column-on-a-2), the product $(\bar g-\rho_\theta\bar g)\rho_\theta(E_s V_+)$ is analytic and its norm is at most $16B\left\|g-\rho_\theta g\right\|_2$. Consequently, with angles in $[-1/2,1/2]$,

<a id="equation-hankel-forms-and-analytic-disks-an-estimate-for-commuting-with-the"></a>

$$
\begin{aligned}
   \left\|C_s\right\|_2
       &\le16B\int \left\|g-\rho_\theta g\right\|_2{\,d}|\lambda_s|(\theta)\\
       &\le C B\left(\sqrt{b/a_s}+\sqrt{d/c_s}\right).
 \end{aligned}
\tag{22.6.14}
$$

 Indeed the difference norm is bounded by $C(\sqrt{b|\theta_1|}+\sqrt{d|\theta_2|})$ by Parseval. A Fejér kernel of order $h$ is at most $C h/(1+h|\theta|)^2$, with half moment $O(h^{-1/2})$. The point masses at zero have zero half moment.

Set $C_i=C_{N+1}=0$ and use $I$ for $T_i$ on $\bar g W$. Subtraction now gives $\bar g V_j$ as the corresponding multiplier difference on $\bar g W$ plus $C_j-C_{j+1}$. These differences of multipliers have square sum at most one. By [(22.6.13)](#equation-hankel-forms-and-analytic-disks-testing-the-hankel-column-on-a-2)–[(22.6.14)](#equation-hankel-forms-and-analytic-disks-an-estimate-for-commuting-with-the), $\sum_{j\ge i}\left\|\bar g V_j\right\|_2^2\le C B^2$, proving [(22.6.12)](#equation-hankel-forms-and-analytic-disks-testing-the-hankel-column-on-a).

<a id="subsection-hankel-forms-and-analytic-disks-a-maximal-function-for-the-earlier-sum"></a>

### (vii) A maximal function for the earlier sum

Let $L=\sum_r L_r$, and let $\mathcal M_z,\mathcal M_w$ be the one-variable uncentered maximal operators on absolute values, averaging over arcs. For every $R\in\mathcal P_j$,

<a id="equation-hankel-forms-and-analytic-disks-a-maximal-function-for-the-earlier"></a>

$$
\sup_R|S_j|\le C\inf_R\mathcal M_z\mathcal M_w L.
\tag{22.6.15}
$$

 In fact $S_j=K_{2b_{j-1}}^z K_{2d_{j-1}}^w L$ by the gaps and [(22.6.6)](#equation-hankel-forms-and-analytic-disks-a-square-sum-of-quotient-distances-3). For either kernel of order $2h$ the absolute value at angle $\theta$ is at most $Ch/(1+h|\theta|)^2$, where $|\theta|$ measures distance to zero on the circle. A shift by at most $1/h$ changes this majorant by at most a constant factor. Splitting the integral at distances $2^l/h,\ l\ge0$, gives a summable multiple of the arc maximal function. Applying this in each variable proves [(22.6.15)](#equation-hankel-forms-and-analytic-disks-a-maximal-function-for-the-earlier).

For $t>0$ mark rectangles $R\in\mathcal P_j$ with $\sup_R |S_j|>t$. The maximal marked rectangles over all levels are pairwise disjoint up to boundaries. At each such rectangle use [(22.6.12)](#equation-hankel-forms-and-analytic-disks-testing-the-hankel-column-on-a) to sum all its descendants, including itself. By [(22.6.15)](#equation-hankel-forms-and-analytic-disks-a-maximal-function-for-the-earlier),

$$
\sum_{j=2}^N \int_{\{|S_j|>t\}} |V_j|^2{\,d} m
           \le C\left\|\mathcal H_V\right\|^2 m\{\mathcal M_z\mathcal M_w L>t/C\}.
$$

 Integrate against $2t{\,d} t$. The ordinary one-variable $L^2$ maximal inequality applied twice gives

$$
\sum_{j=2}^N\int |S_j|^2 |V_j|^2{\,d} m
     \le C\left\|\mathcal H_V\right\|^2\left\|L\right\|_2^2\le C\left\|\mathcal H_V\right\|^2 E^2 .
$$

 Here the last bound uses disjoint Fourier supports. This proves the required estimate in [(22.6.11)](#equation-hankel-forms-and-analytic-disks-one-ordered-sequence-of-scales-3). Together with [(22.6.7)](#equation-hankel-forms-and-analytic-disks-the-two-low-frequency-terms)–[(22.6.10)](#equation-hankel-forms-and-analytic-disks-one-ordered-sequence-of-scales-2) it bounds the pairing by $CE\left\|U\right\|_2G(V)$. Use the reduction in [§22.6(ii)](#subsection-hankel-forms-and-analytic-disks-a-square-sum-of-quotient-distances) and take the infimum in [(22.6.2)](#equation-hankel-forms-and-analytic-disks-a-column-of-hankel-forms) to prove [(22.6.5)](#equation-hankel-forms-and-analytic-disks-a-square-sum-of-quotient-distances-2). $\square$

<a id="subsection-hankel-forms-and-analytic-disks-many-blocks-with-bounded-square-sum"></a>

### (viii) Many blocks with bounded square sum

Use integers $n\ge2$, $1\le r,i\le n$ and put

$$
\begin{aligned}
  p_{ri}&=16^{1+(r-1)n+i},&
  q_{ri}&=16^{1+rn+1-i},\\
  X_{ri}&=\bar z^{p_{ri}}w^{q_{ri}},&
  B_r&=\frac1n\sum_{i=1}^n X_{ri},&
  V_n&=\sum_{r=1}^n B_r .
 \end{aligned}
$$

 These are the polynomials denoted by $V_{n,1}$ in [§17.6](analytic-disks-and-extensions.md#section-disk-tests-with-bounded-levi-control). Each group has $p$ increasing and $q$ decreasing.

**A single group.** For a complex measure $\nu\perp A$ of norm one, work in $L^2(|\nu|)$ and let $g=\overline{d\nu/d|\nu|}$. Write ${\mathcal H}$ for the closure of $A$ there, so $g\perp{\mathcal H}$. Suppress $r$, put $p_0=0$ and let $P_i$ project onto $z^{-p_i}{\mathcal H}$. Then

$$
\int X_i{\,d}\nu
          =\langle X_i,(P_i-P_{i-1})g\rangle
                   +\langle 1,\bar X_i P_{i-1}g\rangle .
$$

 The first list has square sum at most 1 by orthogonality. For $j>i$, $X_i\bar X_j P_{j-1}g\in{\mathcal H}$, by $p_j-p_i\ge p_{j-1}$ and $q_i\ge q_j$. Since $P_{i-1}g\perp{\mathcal H}$, the vectors in the second pairing are mutually orthogonal and each has norm at most 1. Bessel's inequality gives the same square sum bound. Thus ${\mathcal Q}(B_r)\le2/\sqrt n$ by duality.

Use the first and last powers in each group as endpoints in [(22.6.4)](#equation-hankel-forms-and-analytic-disks-a-square-sum-of-quotient-distances). Split into even and odd $r$, so the gap ratios are at least $16^{n+1}$. By [(22.6.5)](#equation-hankel-forms-and-analytic-disks-a-square-sum-of-quotient-distances-2), ${\mathfrak H}(V_n)\le C$. Also ${\mathcal Q}(V_n)\le2\sqrt n$.

<a id="subsection-hankel-forms-and-analytic-disks-a-probability-with-a-large-pairing"></a>

### (ix) A probability with a large pairing

We recall the lower bound and the exact input for the disk inequality from [§17.6](analytic-disks-and-extensions.md#section-disk-tests-with-bounded-levi-control). With $b=1/\sqrt n,\ a=\sqrt{1-b^2}$ put

$$
G_r=\left[\prod_{i=1}^n
            \begin{pmatrix}a&bX_{ri}\\-b\bar X_{ri}&a\end{pmatrix}
            \right]_{12},\qquad
       {\,d}\mu=\prod_{r=1}^n(1+{\operatorname{Re}} G_r){\,d} m .
$$

 The matrices are unitary, so the density is nonnegative. Every word in $G_r$ is an odd alternating product $X_{ri_1}\bar X_{ri_2}\cdots X_{ri_{2k+1}}$ of increasing indices. The last index determines the negative first frequency, the first determines the positive second one. Among groups the last active group determines both signs. Thus $\mu$ represents evaluation at the origin on $A$.

The coefficient of each single $X_{ri}$ in $G_r$ is $ba^{n-1}$. No sum of distinct powers of 16 with nonzero integer coefficients of absolute value at most 3 can vanish, by taking the largest power. Hence in products with up to two extra monomials $X_{ri}$ or their conjugates, the constant coefficient factors across groups. In one group, $X_{ri}\bar X_{rj}$ for $i\ne j$ is analytic or conjugate analytic with zero mean. We obtain

<a id="equation-hankel-forms-and-analytic-disks-a-probability-with-a-large-pairing"></a>

$$
\lambda_n=\int V_n{\,d}\mu
       =\frac{\sqrt n}{2}(1-1/n)^{(n-1)/2},\qquad
       \int|V_n-\lambda_n|^2{\,d}\mu\le1 .
\tag{22.6.16}
$$

 Indeed $\int |B_r|^2{\,d}\mu=1/n$ and the different groups have zero covariance. Testing with $\mu-m$ gives ${\mathcal Q}(V_n)\ge\lambda_n/2$.

The disk bound used in [(22.6.1)](#equation-hankel-forms-and-analytic-disks) is precisely [§17.6(vi)](analytic-disks-and-extensions.md#subsection-disk-tests-with-bounded-levi-control-controlling-the-antiholomorphic-derivative)–[§17.6(ix)](analytic-disks-and-extensions.md#subsection-disk-tests-with-bounded-levi-control-a-subharmonic-support-function), with offset $m=1$ in that argument. It applies to all finite Blaschke pairs, including constants, with the same bound for all $n$. This completes the proof of [(22.6.1)](#equation-hankel-forms-and-analytic-disks). $\square$

<a id="subsection-hankel-forms-and-analytic-disks-what-the-two-tests-cannot-generate"></a>

### (x) What the two tests cannot generate

Let $\mathcal E$ be the following set of measures on ${\mathbb T^2}$.

- Include the measures $R{\,d} m$ in [(22.6.2)](#equation-hankel-forms-and-analytic-disks-a-column-of-hankel-forms) with $R\perp A$ and $\Gamma(R)\le1$.

- Include the images under $(Z,W)$ as in [§22.6(i)](#subsection-hankel-forms-and-analytic-disks-a-column-of-hankel-forms) of all measures annihilating ${A({\mathbb D})}$ of variation at most one.

Both types annihilate $A$. Write $K$ for the weak-star closed absolutely convex hull of $\mathcal E$. By duality,

$$
\sup_{\nu\in K}\left|\int B{\,d}\nu\right|
                        =\max\{{\mathcal D}(B),{\mathfrak H}(B)\}.
$$

 The measure $(\mu-m)/2$ in [§22.6(ix)](#subsection-hankel-forms-and-analytic-disks-a-probability-with-a-large-pairing) has norm at most one. If it belongs to $sK$ for $s>0$, then [(22.6.1)](#equation-hankel-forms-and-analytic-disks) and [(22.6.16)](#equation-hankel-forms-and-analytic-disks-a-probability-with-a-large-pairing) give $s\ge c\sqrt n$. Its density is a trigonometric polynomial.

**Why the distinction matters.** For polynomial rows with $0<\delta\le |F|\le1$ on ${\overline{\mathbb D}^{\,2}}$, disk corona division gives ${\mathcal D}(B)\le C_\delta{\mathcal Q}(F^{\mathsf T} B)$ with column distance on the right. For the first family of measures, [Theorem 10.4.1](cofactors-and-the-analytic-correction.md#theorem-division-in-the-annihilator-with-a-first-norm-bound) gives $FY=R$, $Y\perp A$ componentwise and $\left\|Y\right\|_1\le C_\delta\Gamma(R)$. Testing $F^{\mathsf T}B$ against $Y$ gives the analogous bound for ${\mathfrak H}(B)$. For continuous symbols these two conclusions use only values on ${\mathbb T^2}$.

The missing estimate for the full quotient is nevertheless true on the displayed examples for large $n$. Indeed [(22.6.16)](#equation-hankel-forms-and-analytic-disks-a-probability-with-a-large-pairing) and the representing property imply

<a id="equation-hankel-forms-and-analytic-disks-what-the-two-tests-cannot-generate"></a>

$$
2{\mathcal Q}(F^{\mathsf T}V_n)
                        \ge |F(0,0)|\lambda_n-1 .
\tag{22.6.17}
$$

 Here $\int FV_n{\,d} m=0$ by the second frequencies. Thus these measures rule out an approach to the full assertion in [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices). The division problem for arbitrary annihilating measures remains unresolved.

<a id="section-changing-frequency-boundaries"></a>

## 22.7. Changing frequency boundaries

An array with few changes of boundary permits a staircase estimate. Arbitrarily large jumps between successive rectangles require a different correction. The square estimate example identifies a loss that cannot be avoided by using smooth projections alone.

<a id="proposition-a-uniform-bound-for-arrays-with-few-changes-in-each"></a>

### Proposition 22.7.1. A uniform bound for arrays with few changes in each dyadic interval

This refines the logarithmic bound of [Theorem 22.1.2](#theorem-logarithmic-dependence-on-the-number-of-distinct-rows-or-columns) for the Fourier arrays of that argument. The total number of changes in the array can be arbitrarily large. The proof uses [Lemma 22.1.3](#lemma-two-one-variable-inverses). There is no assumption on the slice endpoint.

<a id="part-a-uniform-bound-for-arrays-with-the-bound"></a>

#### (i) The bound

Let $E_{ab}$ be closed subspaces of a Hilbert space $E$, increasing in each of $a,b\in\mathbb Z$, and let $\mathcal H\subset L^2(\mathbb T^2;E)$ be the space with coefficient at $(a,b)$ in $E_{ab}$. A row is the **entire list** $R_a=(E_{ab})_{b\in\mathbb Z}$. Fix a cut $h\in\mathbb Z$ in the first coordinate. On each side use the dyadic intervals

$$
2^n\le a-h+1<2^{n+1}\quad (a\ge h),
 \qquad   2^n\le h-a<2^{n+1}\quad (a<h),\qquad n\ge0 .
$$

 Suppose each such interval has at most $M$ distinct rows, including zero rows. For every $F\in A(\mathbb D^2)^{1\times m}$ with $\delta\le |F|\le1$ on the closed bidisk and every $f\in\mathcal H$,

<a id="equation-a-uniform-bound-for-arrays-with-few-the-bound"></a>

$$
FG=f,\qquad G\in\mathcal H^m,\qquad
   \|G\|_2\le C_{m,\delta}(1+\log(1+M))\|f\|_2 .
\tag{22.7.1}
$$

 The same holds with the coordinates interchanged. One may choose the cut separately for each array. Incomparable coefficient subspaces need not have commuting projections. The bound also works at every exterior degree, with $F$ replaced by $D=\iota_F$ and $Df=0$.

<a id="part-a-uniform-bound-for-arrays-with-truncating-multiplication-by-a-bounded-function"></a>

#### (ii) Truncating multiplication by a bounded function

Split the dyadic intervals further into maximal consecutive groups of equal rows within each interval. By monotonicity there are at most $M$ groups in each. Denote by $P_I$ the first-coordinate Fourier projection onto the integer interval $I$, allowing all second indices. For any scalar $B\in L^\infty(\mathbb T^2)$, we claim

<a id="equation-a-uniform-bound-for-arrays-with-few-truncating-multiplication-by-a-bounded-function"></a>

$$
T_B=\sum_{I<J}P_I B P_J,\qquad
                \|T_B\|\le C(1+\log(1+M))\|B\|_\infty ,
\tag{22.7.2}
$$

 with $I,J$ groups and $I<J$ in the usual integer order. The matrix specifies an operator by testing finite Fourier sums. We can take $h=0$ by modulation, work in the first variable at fixed second variable and then integrate. The Hilbert coefficient extension follows by tensoring with the identity.

The block across the cut is an ordinary compression. On the negative half reflect $a\mapsto -a-1$ and take adjoints to reduce to the nonnegative half for a bounded reflected conjugate symbol. Within each dyadic interval use the binary splitting of [§22.1(x)](#subsection-fourier-subspaces-and-finite-sections-a-formula-using-two-nested-families). At each depth of a balanced binary tree sum the compressions $P_{\rm left}B P_{\rm right}$. Their input sets and output sets are separately disjoint, and there are at most $\lceil\log_2 M\rceil$ depths. Adjacent dyadic intervals similarly cost at most $\|B\|_\infty$ in total across all levels.

It remains to bound the part sending an input block $2^n=N\le k+1<2N$ to output $0\le j,\ j+1<N/2$. For $N\ge8$ replace this output projection by a smooth low cutoff $S_N$ in $j$, equal to one on $|j|\le N/2$ and zero on $|j|\ge3N/4$, followed by projection onto nonnegative frequencies. The difference is confined to $N/2-1\le j\le3N/4$, so these errors have bounded overlap on output and disjoint input blocks. The finitely many smaller blocks cost an absolute constant. Denote by $f_n$ the input pieces, and test against $v$ with nonnegative frequencies. Only frequencies $-2N\le j-k\le -N/8$ of $B$ can contribute. Let $B_n$ be a smooth cutoff retaining that band, supported in $[-3N,-N/16]$. The total pairing is bounded by

<a id="equation-a-uniform-bound-for-arrays-with-few-truncating-multiplication-by-a-bounded-function-2"></a>

$$
\left(\sum_n\|f_n\|_2^2\right)^{1/2}
      \left(\sum_n\int |B_n|^2 |S_N v|^2\,dm\right)^{1/2}.
\tag{22.7.3}
$$

For completeness, on any arc $I$,

$$
\sum_{N\ge 1/|I|}\int_I |B_n|^2dm\le C\|B\|_\infty^2 |I|.
$$

 Split $B$ on and off $3I$. On it use bounded overlap of annuli and Parseval. Off it use the smooth kernel bound $C N(1+N|t|)^{-3}$ and sum the squares geometrically. The same kernel estimate gives $|S_N v(e^{it})|\le C\inf_{|s-t|\le 1/N} M_{\rm HL}v(e^{is})$, by summing on concentric arcs, with $M_{\rm HL}$ the circle maximal operator. At each positive level the whole arc of radius $1/N$ about a counted point lies in one component of the corresponding maximal superlevel set. Apply the packing bound on those components and integrate the levels. The second factor of [(22.7.3)](#equation-a-uniform-bound-for-arrays-with-few-truncating-multiplication-by-a-bounded-function-2) is thus at most $C\|B\|_\infty\|v\|_2$. This proves [(22.7.2)](#equation-a-uniform-bound-for-arrays-with-few-truncating-multiplication-by-a-bounded-function). The same estimate for the exterior multiplications below follows by finite expansion in the $m$ components.

<a id="part-a-uniform-bound-for-arrays-with-exact-division"></a>

#### (iii) Exact division

Take $H_z,H_w,B$ of [Lemma 22.1.3](#lemma-two-one-variable-inverses). Thus $D H_z=D H_w=1$, $H_w-H_z=DB$, $H_z$ is analytic in $z$, $H_w$ in $w$, and $B$ has no Fourier coefficient with both indices negative. Write $f_J=P_J f$, $l=\min J$. The vector $f_J$ is supported in first indices $\ge l$ and its $b$-th second coefficient takes values in $E_{lb}$. Write

$$
V_J=P_{(-\infty,l)}(B\wedge f_J),\qquad
    G_J=H_w\wedge f_J-D V_J
          =H_z\wedge f_J+D(B\wedge f_J-V_J).
$$

 Every contributing coefficient of $B$ in $V_J$ has negative first index, hence nonnegative second index. Therefore the first expression for $G_J$ respects the whole row $R_l$ in the second variable. The other expression shows that $G_J$ is supported in first indices $\ge l$. Together these imply $G_J\in\mathcal H$ with the prescribed exterior coefficients. The Fourier support arguments follow first for finite sums and then by Fejér approximation of the bounded fields and $L^2$ convergence.

Sum the formulas. By [(22.7.2)](#equation-a-uniform-bound-for-arrays-with-few-truncating-multiplication-by-a-bounded-function) the column $G=H_w\wedge f-D T_B f$, with $T_B$ acting by exterior multiplication, belongs to the required space and has the bound [(22.7.1)](#equation-a-uniform-bound-for-arrays-with-few-the-bound). Now $DG=f-H_w\wedge Df=f$ on cycles. The individual $f_J$ need not be cycles. This argument uses the cycle identity only after summing.

<a id="part-a-uniform-bound-for-arrays-with-a-family-of-shifts-with-unrestricted-multiplicity"></a>

#### (iv) A family of shifts with unrestricted multiplicity

For a scalar nondecreasing sequence of nonnegative integers $D_j$, $j\ge0$, use the array supported on $b=j\ge0,\ a\ge-D_j$. If the distinct positive values of $D_j$ number at most $M$ in each $[2^n,2^{n+1})$, the row count with cut zero is at most $M+1$ on each interval. Under the unitary identification

$$
z^a w^j\ \longleftrightarrow\ z^{a+D_j} e_j
                    \quad\text{in }H^2_z(\ell^2),
$$

 multiplication by $w$ becomes $B(z)e_j=z^{D_{j+1}-D_j} e_{j+1}$. Thus [(22.7.1)](#equation-a-uniform-bound-for-arrays-with-few-the-bound) gives uniform Hardy division for $F(z,B(z))$ at bounded $M$, including $D_j=2^j-1$. Finite compressions to the first $d$ coordinates inherit the estimate by solving for a zero-extended target and projecting back, since the omitted tail is forward invariant.

This last example prevents a tempting proof by derivative averaging. For $B(z)e_j=z^{2^j}e_{j+1}$, $v=e_0$, one has for every $k\ge0$, with normalized disk area and $\ell=\log(1/|z|^2)$,

<a id="equation-a-uniform-bound-for-arrays-with-few-a-family-of-shifts-with-unrestricted"></a>

$$
\int_{\mathbb D}\ell\,\|B'(z)B(z)^k v\|^2dA
       =\frac{2^{2k}}{(2^{k+1}-1)^2}\ge1/4.
\tag{22.7.4}
$$

 Indeed $B^k v=z^{2^k-1}e_k$, and the Green norm of $z^{n-1}$ is $1/n$. Thus even Cesàro means of these derivative energies need not decay. The exact division result shows that this obstruction by itself does not create a failing scalar row.

The supremum in [Theorem 22.1.1](#theorem-exact-division-cost-on-finite-arrays-of-fourier-subspaces) still requires arbitrary row changes within a dyadic interval. The scalar truncation example in [§22.1(xvi)](#subsection-fourier-subspaces-and-finite-sections-a-logarithm-with-scalar-coefficients) already has this feature. [(22.7.1)](#equation-a-uniform-bound-for-arrays-with-few-the-bound) does not give a uniform bound on those general arrays.

<a id="proposition-clusters-and-a-limitation-of-the-staircase-estimate"></a>

### Proposition 22.7.2. Clusters and a limitation of the staircase estimate

The support estimate in [(22.7.2)](#equation-a-uniform-bound-for-arrays-with-few-truncating-multiplication-by-a-bounded-function) extends to fixed numbers of nested decompositions. Allowing even uniformly porous sets of jumps in both coordinates, without a bound on the nesting, gives a sharp logarithmic obstruction to the support estimate. It does not give an obstruction to division.

<a id="part-clusters-and-a-limitation-of-the-a-recursive-upper-bound"></a>

#### (i) A recursive upper bound

Use the array notation of [(22.7.1)](#equation-a-uniform-bound-for-arrays-with-few-the-bound). Start with an interval of integers, possibly the entire line. In the interval choose a cut and intersect with the dyadic intervals on either side from [(22.7.1)](#equation-a-uniform-bound-for-arrays-with-few-the-bound). Each nonempty intersection can itself be processed with a new cut. Suppose that after at most $d$ such operations on any branch every remaining interval has at most $M$ distinct rows. Then the bound for division in [(22.7.1)](#equation-a-uniform-bound-for-arrays-with-few-the-bound) is

<a id="equation-clusters-and-a-limitation-of-the-staircase-a-recursive-upper-bound"></a>

$$
C_{m,\delta}(1+d+\log(1+M)).
\tag{22.7.5}
$$

 For $d=0$ and an unbounded first row group one may first intersect the construction with a finite interval to estimate the matrix, or use the argument below with one additional cut to make the groups finite. Split each terminal interval into groups as in [(22.7.2)](#equation-a-uniform-bound-for-arrays-with-few-truncating-multiplication-by-a-bounded-function). For the operator $\sum_{I<J}P_I B P_J$ on these groups, separate each pair at the first branching where it splits. Within one parent the contribution is the compression to the parent of [(22.7.2)](#equation-a-uniform-bound-for-arrays-with-few-truncating-multiplication-by-a-bounded-function) for the dyadic intervals themselves, with $M=1$. At one depth this is a direct sum both on input and on output. The terminal binary splittings cost at most $\lceil\log_2 M\rceil\|B\|_\infty$ by the same direct sum argument. Infinite families are handled by testing finite Fourier sums. Now use [Proposition 22.7.1(iii)](#part-a-uniform-bound-for-arrays-with-exact-division) of the proof of [(22.7.1)](#equation-a-uniform-bound-for-arrays-with-few-the-bound).

<a id="part-clusters-and-a-limitation-of-the-a-lower-bound-for-support-alone"></a>

#### (ii) A lower bound for support alone

Fix an integer $L\ge4$, let $d\ge1$, $P=L^{d+1}$, and put

$$
\Lambda=\left\{\sum_{j=1}^d\epsilon_j L^j:
                   \epsilon_j\in\{0,1\}\right\},\quad
 \mathcal H=\sum_{a\in\Lambda} z^a w^{P-a} H^2(\mathbb D^2).
$$

 All first-coordinate changes are in $\Lambda$, all second-coordinate changes in $P-\Lambda$. After division by $P$ they are in the fixed base-$L$ Cantor set with digits 0 and 1 and its reflection. For example, in any interval of length $s\le1$ choose a full base-$L$ cell of length $h$ with $s/(2L)<h\le s/2$. Its last child, with endpoints removed, misses the set. Thus the porosity can be taken independent of $d$.

Let $P_{\mathcal K}$ be the projection onto the orthogonal complement in the two-sided Fourier space. For $T_B$ in [(22.7.2)](#equation-a-uniform-bound-for-arrays-with-few-truncating-multiplication-by-a-bounded-function) take consecutive groups of equal rows or any refinement of them. There are scalar trigonometric polynomials $B$ with no negative-negative terms and $\|B\|_\infty\le1$ for which

<a id="equation-clusters-and-a-limitation-of-the-staircase-a-lower-bound-for-support-alone"></a>

$$
\|P_{\mathcal K} T_B|_{\mathcal H}\|
                       \ \ge\ c\,d=c\log_2|\Lambda|.
\tag{22.7.6}
$$

 In fact put $t=w/z$ and take unit vectors

$$
h=2^{-d/2}\sum_{a\in\Lambda}z^a w^{P-a},\qquad v=t h.
$$

 The vector $v$ is in $\mathcal K$ since its first exponents are one below multiples of $L$ on the line of total degree $P$. For $B=f(t)$, each input index $a$ begins a new row. An output index $a'-1$ is in a strictly earlier group exactly when $a'\le a$. Consequently

$$
\langle T_B h,v\rangle
    =\int f(t)\bar t\,P_{\le0}W(t)\,dm(t),\qquad
       W(t)=|h|^2=\prod_{j=1}^d(1+\cos L^j\theta),\quad t=e^{i\theta}.
$$

 The supremum over the stated polynomials is $\|P_{\le0}W\|_1$ by Fejér means of the maximizing phase. The phase is continuous since $\Re P_{\le0}W=(1+W)/2$.

Here $\int W=1$, $\int W\cos L^j\theta=1/2$, by uniqueness of signed digits with entries in $\{-1,0,1\}$ for $L\ge4$. Also $V=\prod(1+\tfrac14\cos L^j\theta)$ has integral one. Jensen's inequality and $\log(1+s)\ge s-s^2$ for $|s|\le1/4$ give

$$
\int W\log W\ge\int W\log V\ge d/16.
$$

 Write $H=W+i\widetilde W$ for the analytic polynomial with $H(0)=1$. Apply the mean value property to $(H+\epsilon)\log(H+\epsilon)$, take real parts and pass to $\epsilon\downarrow0$ by continuity at zero. Since $|\arg(H+\epsilon)|\le\pi/2$, this gives

$$
\int W\log W\le\int W\log|H|
            \le(\pi/2)\|\widetilde W\|_1
            \le\pi\|P_{\le0}W\|_1 .
$$

 This proves [(22.7.6)](#equation-clusters-and-a-limitation-of-the-staircase-a-lower-bound-for-support-alone).

For the actual fields of a two-entry row, [(22.1.22)](#equation-fourier-subspaces-and-finite-sections-what-the-corona-row-prevents) prevents [(22.7.6)](#equation-clusters-and-a-limitation-of-the-staircase-a-lower-bound-for-support-alone) on this pair of test vectors. Indeed their total degrees agree, so only the diagonal mean of the negative-first part can contribute by [(22.1.20)](#equation-fourier-subspaces-and-finite-sections-a-logarithm-with-scalar-coefficients). The distinction between a bounded mixed Fourier symbol and one satisfying the equations of the corona row is essential.

<a id="proposition-an-extension-estimate-in-sloping-fourier-bands"></a>

### Proposition 22.7.3. An extension estimate in sloping Fourier bands

This strengthens the monomial case of [(22.1.22)](#equation-fourier-subspaces-and-finite-sections-what-the-corona-row-prevents) for the fields associated to a two-entry row. It allows frequencies a fixed fraction of the way into a half-plane and all the way to infinity in the opposite direction. The bound is independent of the slope and of the width. This is a necessary estimate for actual fields, in contrast with the support example in [(22.7.6)](#equation-clusters-and-a-limitation-of-the-staircase-a-lower-bound-for-support-alone).

<a id="part-an-extension-estimate-in-sloping-fourier-statement"></a>

#### (i) Statement

Use $F=(f_1,f_2)$ in the bidisk algebra with $\delta\le |F|\le1$, $N=(-f_2,f_1)^t$, and bounded $B,H_z,H_w$ from [(22.1.5)](#equation-fourier-subspaces-and-finite-sections-two-one-variable-inverses) with $H_w-H_z=NB$ and common bound $K$. Here $R=P_{a<0}B$, using Fourier indices $(a,b)$ in $(z,w)$. Then

$$
G=H_w-NR=H_z+N(B-R)\in H^2(\mathbb D^2)^2 .
$$

 Fix a real even smooth cutoff $\chi$ equal to 1 on $[-1,1]$ and supported in $[-2,2]$. Let $p,q,D,L$ be positive integers with $pL\ge8D$. There is $J\in L^\infty(\mathbb T^2)$, of norm at most $C_\delta K$, satisfying

<a id="equation-an-extension-estimate-in-sloping-fourier-bands-statement"></a>

$$
\widehat J(a,b)=(1-\chi(a/L))\widehat R(a,b)
                  \qquad(pa+qb\le D).
\tag{22.7.7}
$$

 The same holds for $D=0$. The bound may depend on the one fixed cutoff. In particular one can prescribe $R$ itself on $a\le-2L,\ pa+qb\le D$ with zero first-positive coefficients in that half-plane. At $p>8D$, choose $L=1$. The part with $a=-1$ can also be included by adding that single bounded angular coefficient of $B$. All these assertions concern extension. The original $R$ need not be known to be bounded.

<a id="part-an-extension-estimate-in-sloping-fourier-proof"></a>

#### (ii) Proof

Pull back to $(s,v,t)\in\mathbb T^3$ by $z=s t^p,\ w=v t^q$. Use the same letters for the pullbacks. An analytic bidisk function then has $t$-indices $n\ge0$ and $s$-indices $0\le a\le n/p$. On almost every slice with $s,v$ fixed, $G$ is in $H^2_t$, by Parseval or approximation with analytic polynomials. By the disk corona theorem choose a row $A$ bounded by $C_\delta$, analytic in $t$, with $AN=1$. One can do this measurably. For each $(s,v)$ there is a rational-coefficient polynomial row of norm bounded by twice a disk constant with residual smaller than $1/2$ in sup norm, by dilating a bounded inverse and using continuity of $N$. Take the first one in a fixed enumeration that works and divide it by its product with $N$.

Write

$$
R=U+V,\qquad U=AH_w,\quad V=-AG,\qquad
                   NV=C-G,\quad C=H_w-NU .
$$

 Thus $U,C$ are bounded by $C_\delta K$, and $V,C$ are analytic in $t$. No regularity of $A$ in $s,v$ is needed.

Use $S_L$ for the cutoff $\chi(a/L)$ in $s$ and $Q=I-S_L$. Write $T_D$ for the cutoff $\chi(n/D)$ in $t$. All the smooth cutoffs have uniformly bounded circle kernel norms by summation by parts. We first prove

<a id="equation-an-extension-estimate-in-sloping-fourier-bands-proof"></a>

$$
\|T_{2D} N QV\|_\infty\le C_\delta K
\tag{22.7.8}
$$

 for $D\ge1$. Indeed $T_{2D}QNV=T_{2D}QC$, since $G$ has $0\le a\le4D/p\le L/2$ on the retained $t$-frequencies. In $T_{2D}[N,Q]V$, analyticity in $t$ of both factors lets us use only the terms of $N$ with $n\le4D$, hence $0\le a\le L/2$. Consequently the commutator sees only $s$-indices $k$ of $V$ with $L/2\le|k|\le 5L/2$. Outside these limits the cutoff values on input and output agree. Insert on $V$ a smooth angular multiplier equal to 1 on that annulus, supported in $L/4\le|k|\le 3L$. This piece is bounded by $C_\delta K$. Indeed $V=R-U$, and the negative annulus of $R$ is just a smooth piece of $B$, while the positive annulus vanishes. After insertion, use the full $N$ in the norm estimate. This proves [(22.7.8)](#equation-an-extension-estimate-in-sloping-fourier-bands-proof). The frequency computations are valid in $L^2$ by truncating the analytic factors for the finitely many $t$ coefficients in question.

Since $N QV$ and $A$ are analytic in $t$,

$$
T_D QV=T_D(A\,T_{2D}(N QV)).
$$

 Hence $Q U+T_D QV$ is bounded by $C_\delta K$ and agrees with $QR$ through all $t$-indices $\le D$, including all negative ones. To descend to two variables average this bounded function at $(s,v,t)=(z t^{-p}, w t^{-q}, t)$ in $t$. This preserves the prescribed coefficients and proves [(22.7.7)](#equation-an-extension-estimate-in-sloping-fourier-bands-statement). For $D=0$ one can instead use $U$ plus the $t$-constant of $V=-AG$. That constant is bounded by $C_\delta|G(0,0)|\le 2C_\delta K$. Apply $Q$ and descend as before.

<a id="part-an-extension-estimate-in-sloping-fourier-a-local-row-count"></a>

#### (iii) A local row count

Consider any graded array as in [(22.7.1)](#equation-a-uniform-bound-for-arrays-with-few-the-bound). Write $\mathcal K=\mathcal H^\perp$. Suppose every first-index interval of $4L$ consecutive integers has at most $M$ distinct rows. For finite Fourier sums $h\in\mathcal H$, $v\in\mathcal K$ supported respectively in

$$
pa+qb\ge c,\qquad pa+qb\le c+D
$$

 we have

<a id="equation-an-extension-estimate-in-sloping-fourier-bands-a-local-row-count"></a>

$$
|\langle R h,v\rangle|
               \le C_\delta K(1+\log(1+M))\|h\|_2\|v\|_2 .
\tag{22.7.9}
$$

 In the pairing the high angular part is exactly accounted for by $J$ from [(22.7.7)](#equation-an-extension-estimate-in-sloping-fourier-bands-statement). The remaining symbol is the negative-first part of $S_L B$. Split the first coordinate into blocks of length $2L$. Only output in the same or the immediately preceding block is possible. The preceding block costs $C K$ by direct sums of compressions of $S_L B$. Within a block only strictly earlier groups of equal rows matter. In fact on one such group every contributing negative-first term has nonnegative second index, so preserves the row and pairs to zero with $v$. Use the binary splitting of [(22.7.2)](#equation-a-uniform-bound-for-arrays-with-few-truncating-multiplication-by-a-bounded-function) within each block. This proves [(22.7.9)](#equation-an-extension-estimate-in-sloping-fourier-bands-a-local-row-count) also for noncommuting projections at incomparable positions. Interchanging variables gives the corresponding estimate in the second direction by writing $R=B-P_{a\ge0}B$, or applying the construction to the reversed fields with the two coordinates interchanged and discarding analytic terms in the pairing.

In particular for a pair, the singular behavior of the projected symbol cannot occur inside any one band of width $D$ if the number of row changes at length $O(1+D/p)$ stays bounded. The estimate allows all negative weighted differences at once. The argument does not sum the positive differences over unrestricted scales. The use of $AN=1$ here is scalar on the exterior source and does not give the same proof for a general exterior contraction with kernel.

<a id="proposition-uniform-corona-division-for-separated-frequency-rectangles"></a>

### Proposition 22.7.4. Uniform corona division for separated frequency rectangles

The row need not have constant norm on the torus or an iterated rotation representation. We use the prescribed-value formula of [§18.1(i)](selection-composition-and-retractions.md#subsection-holomorphic-selection-a-formula-with-a-prescribed-value) with the interior modification of [§17.2(xix)](analytic-disks-and-extensions.md#subsection-an-analytic-staircase-identical-histories-in-the-second-list), and the scale-matched division [(24.1.6)](ordered-paths-and-singular-tests.md#equation-a-corona-bound-from-the-pointwise-variation-a-single-power-with-the-scale). The dual estimate uses two nested projection families as in [Proposition 27.1.3](mixed-splitting-and-changes-of-cone.md#proposition-tail-inverses-and-projection-energy-for-scalar-rotations). All statements are unconditional.

<a id="part-uniform-corona-division-for-separated-frequency-result"></a>

#### (i) Result

Fix $m,\ 0<\delta\le1,\ 1\le L<\infty$. There are constants $R=R(m,\delta,L)\ge 8$ and $K=K(m,\delta,L)$ with this property. Let

<a id="equation-uniform-corona-division-for-separated-frequency-rectangles-result"></a>

$$
F=F_0+\sum_{j=1}^N d_j,\qquad
      {\rm supp}\,\widehat d_j\subset [p_j,u_j]\times[q_j,v_j],
\tag{22.7.10}
$$

 where $F_0$ is a constant row and the bounds on frequencies are positive integers. Assume

<a id="equation-uniform-corona-division-for-separated-frequency-rectangles-result-2"></a>

$$
p_{j+1}\ge R u_j,\qquad q_{j+1}\ge R v_j,\qquad
              \min(u_j/p_j,v_j/q_j)\le L .
\tag{22.7.11}
$$

 The last condition is imposed on each rectangle, and the coordinate with bounded ratio may change. If the length-$m$ row satisfies $\delta\le |F|\le1$ throughout the closed bidisk, then it has a bidisk algebra inverse of norm at most $K$.

There is no bound on the number of blocks, no condition on their slopes, no control required on the ratio in the other coordinate, and no summability assumption on their amplitudes. The restricted parent inverse solves the semigroup tests with zero error at that same budget $K$, for every probability weight. The proof below gives the stronger variant where the last condition in [(22.7.11)](#equation-uniform-corona-division-for-separated-frequency-rectangles-result-2) is replaced by uniformly bounded columns solving a delayed equation [(22.7.13)](#equation-uniform-corona-division-for-separated-frequency-rectangles-partial-rows-and-delayed-equations-2) for the partial rows.

<a id="part-uniform-corona-division-for-separated-frequency-partial-rows-and-delayed-equations"></a>

#### (ii) Partial rows and delayed equations

Write $F_j=F_0+\sum_{k\le j}d_k$, $u_0=v_0=0$. With $R$ large enough in terms of $\delta$ we have

<a id="equation-uniform-corona-division-for-separated-frequency-rectangles-partial-rows-and-delayed-equations"></a>

$$
\delta/2\le |F_j|\le2 .
\tag{22.7.12}
$$

 Indeed for $j<N$ use $r=(\delta/100)^{1/p_{j+1}}$. The tail at $(rz,w)$ has norm at most $(\delta/100)(1+\|F_j\|_\infty)$ by divisibility by $z^{p_{j+1}}$. The polynomial derivative bound $\|\partial_z F_j\|_\infty\le e u_j\|F_j\|_\infty$ follows by scalar testing, reversal outside the disk and Cauchy at radius $1/u_j$, with zero for degree zero. Hence $\|F_j(z,w)-F_j(rz,w)\|_\infty\le  e R^{-1}\log(100/\delta)\|F_j\|_\infty$. Take this coefficient at most $\delta/100$. The upper bound follows by absorbing the terms involving $\|F_j\|_\infty$, and then the lower bound by comparison with $F(rz,w)$. This proves [(22.7.12)](#equation-uniform-corona-division-for-separated-frequency-rectangles-partial-rows-and-delayed-equations) and in particular $\|d_j\|_\infty\le4$.

Put $L_j=z^{p_j}w^{q_j}$. There are algebra columns $Y_j$ with

<a id="equation-uniform-corona-division-for-separated-frequency-rectangles-partial-rows-and-delayed-equations-2"></a>

$$
F_j Y_j=L_j,\qquad \|Y_j\|_\infty\le B .
\tag{22.7.13}
$$

 Here $B$ depends only on $m,\delta,L$. Indeed if $u_j\le Lp_j$, apply [(24.1.6)](ordered-paths-and-singular-tests.md#equation-a-corona-bound-from-the-pointwise-variation-a-single-power-with-the-scale) to the power $z^{p_j}$ using the derivative estimate above and then multiply by $w^{q_j}$. The other case is symmetric. In the variant with [(22.7.13)](#equation-uniform-corona-division-for-separated-frequency-rectangles-partial-rows-and-delayed-equations-2) supplied, all subsequent constants depend only on $m,\delta,B$. Use $Z_j=Y_j/L_j$ away from the coordinate axes. The columns $Z_j$ invert $F_j$ and are uniformly bounded on the torus. Most importantly, **each product $d_{j,l} Z_j$ is analytic and bounded by $4B$**, for every entry $l$.

<a id="part-uniform-corona-division-for-separated-frequency-a-bounded-boundary-solution"></a>

#### (iii) A bounded boundary solution

We recall the pointwise version of [(18.1.4)](selection-composition-and-retractions.md#equation-holomorphic-selection-a-formula-with-a-prescribed-value-2). For a row $f$, put $s=ff^*,\ p=f^*/s,\ r^2=M^2s(1+s)$. If $fc=1$ and $|c-p|\le r$, let $v=c-p$. For $f'=f+d$ and any column $Z$ with $f'Z=1$, set

<a id="equation-uniform-corona-division-for-separated-frequency-rectangles-a-bounded-boundary-solution"></a>

$$
\begin{aligned}
  u&=f'p,\qquad b=(1+f'f^*)/(1+s),\qquad
              k=d v/(s r^2),\\
  \mathcal U(f,c,d,Z)&=(2-u)p+(1-u)^2 Z
                    +(b+k)\big(u v-(f'v)p\big).
 \end{aligned}
\tag{22.7.14}
$$

 For both row norms in $[\delta/2,2]$ and $|Z|\le 2B$, take $M=C_\delta(1+2B)$ sufficiently large. Then the new column solves for $f'$ in the same ball rule, centered at $f'^*/|f'|^2$ with squared radius $M^2|f'|^2(1+|f'|^2)$. For clarity, on $|v|=r$ the term $b(u v-(f'v)p)$ has squared norm below this radius squared by at least $c_\delta M^2 |d|^2$, by the exterior product bound and

$$
(1+|f'|^2)(1+s)-|1+f'f^*|^2=|d|^2+|f'\wedge f|^2 .
$$

 After subtracting the new center the remaining terms equal $k v-(I-pf)d^*/s+O_\delta((1+B)|d|^2)$ by Taylor expansion (for $|d|\ge\delta/4$ use direct bounds). The linear part has real pairing zero with $v$, and the first term just estimated differs from $v$ by $O_\delta(M|d|)$. The quadratic margin therefore absorbs the cross terms and the remaining square for a sufficiently large $M$. The formula is holomorphic in $v$ with the fixed radius in $k$, so the same holds inside by the maximum principle on the kernel ball. The scalar case can simply be inverted directly.

Start with $c_0=F_0^*/|F_0|^2$ and apply [(22.7.14)](#equation-uniform-corona-division-for-separated-frequency-rectangles-a-bounded-boundary-solution) on the torus to $F_{j-1},c_{j-1},d_j,Z_j$, writing the result as $c_j$. Thus $F_j c_j=1$ and $|c_j|\le K_0$ uniformly. The $c_j$'s at this point are continuous boundary columns. It suffices to prove

<a id="equation-uniform-corona-division-for-separated-frequency-rectangles-a-bounded-boundary-solution-2"></a>

$$
{\rm dist}_\infty(c_N,A^m)=o_{R\to\infty}(1)
\tag{22.7.15}
$$

 uniformly in all the rows and all $N$, for fixed $m,\delta,B$. We use the freedom to increase $R$ before the data are given.

<a id="part-uniform-corona-division-for-separated-frequency-controlling-negative-frequencies-of-the-histories"></a>

#### (iv) Controlling negative frequencies of the histories

For a small fixed $\eta>0$, let

$$
\Omega_i=\{ e^{-\eta/u_i}\le|z|\le1,\quad
                       e^{-\eta/v_i}\le |w|\le1\},\qquad i\ge1 .
$$

 All constants below may depend on $m,\delta,B$. We claim that $c_i$ extends holomorphically to the interior of $\Omega_i$, continuously to its closure, with a common bound. Use [(22.7.14)](#equation-uniform-corona-division-for-separated-frequency-rectangles-a-bounded-boundary-solution) throughout the recursion through $i$, replacing each $f^*$ by $f^\sharp(z,w)=f(1/\bar z,1/\bar w)^*$, including in $s,p,r^2$. The algebraic identity for the inverse persists because $fp=1,\ fv=0$. No conjugates of $c$ occur. The denominators are powers of $s,1+s$ and fixed constants.

To justify the bounds at any fixed $(z,w)\in\Omega_i$, compare to the recursion evaluated at that point using the actual adjoints $F_k(z,w)^*$. For $k\le i$,

$$
|F_k^\sharp-F_k^*|\le
            C\eta(u_k/u_i+v_k/v_i)\le 2C\eta R^{k-i}.
$$

 For $k=0$ the difference is zero. This follows by the polynomial bounds of [Proposition 22.7.4(ii)](#part-uniform-corona-division-for-separated-frequency-partial-rows-and-delayed-equations) applied on the slightly enlarged disks, where the norm is at most $2e^{2\eta}$ by reversal. The $Z_k$'s at this point have norm at most $e^{2\eta}B\le2B$. Thus the comparison recursion is bounded by $K_0$ using [(22.7.12)](#equation-uniform-corona-division-for-separated-frequency-rectangles-partial-rows-and-delayed-equations) and [(22.7.14)](#equation-uniform-corona-division-for-separated-frequency-rectangles-a-bounded-boundary-solution), with complex values of the coordinates fixed. For $\eta$ small, $s,1+s$ in the modified recursion are uniformly away from zero. On a unit neighborhood of the bounded column range, [(22.7.14)](#equation-uniform-corona-division-for-separated-frequency-rectangles-a-bounded-boundary-solution) has a common Lipschitz bound $C_0$ in the column and the small perturbation of the adjoint. The error at step $k$ is bounded by $C_0$ times the preceding error plus $C_1\eta R^{k-1-i}$. With $R\ge2C_0$ this induction stays within the unit neighborhood through $i$, after decreasing $\eta$ once. This proves the claim without a degree or derivative bound for $Y_k$.

There is a particularly useful expansion of [(22.7.14)](#equation-uniform-corona-division-for-separated-frequency-rectangles-a-bounded-boundary-solution). With $u=1+dp,\ b=1+d f^*/(1+s),\ f'v=d v$, it gives

<a id="equation-uniform-corona-division-for-separated-frequency-rectangles-controlling-negative-frequencies-of-the-histories"></a>

$$
c_j-c_{j-1}=\sum_{\nu}
    d_{j,l(\nu)}\,V_{j,\nu}\,
            H_\nu(F_{j-1},F_{j-1}^\sharp,c_{j-1}).
\tag{22.7.16}
$$

 The number of terms is fixed. Each $V_{j,\nu}$ is one, an entry of $d_j$, or an entry of $d_{j,h}Z_j$. All are bounded analytic functions on the bidisk. The fixed rational functions $H_\nu(f,f^\sharp,c)$ have only the denominators just described. Indeed the increment is the sum of

$$
-(dp)p+(dp)^2 Z+(b+k-1)v
             +(b+k)\big((dp)v-(d v)p\big) .
$$

 Formula [(22.7.16)](#equation-uniform-corona-division-for-separated-frequency-rectangles-controlling-negative-frequencies-of-the-histories) holds on the torus and on the indicated inner neighborhoods using the modified recursion.

Telescope each $H_\nu$ over histories from $0$ to $j-1$. The initial term contributes only analytic functions. The difference at $i$, $1\le i<j$, is a sum of entries of $d_i,d_i^\sharp,c_i-c_{i-1}$, times bounded holomorphic functions on $\Omega_i$. This is the finite difference identity for rational functions, using the denominators at the two endpoints. It needs no segment of invertible intermediate rows. Apply [(22.7.16)](#equation-uniform-corona-division-for-separated-frequency-rectangles-controlling-negative-frequencies-of-the-histories) once more at $i$ to the last difference. Consequently modulo analytic columns each entry of $c_N$ is a sum, with bounded multiplicity per pair, of terms

<a id="equation-uniform-corona-division-for-separated-frequency-rectangles-controlling-negative-frequencies-of-the-histories-2"></a>

$$
d_{j,l}\,d_{i,h}^{\pm}\,V_{j,\nu}\,\Psi_{ij},
            \qquad 1\le i<j\le N,
\tag{22.7.17}
$$

 where $d_{i,h}^{\pm}$ is that entry or its conjugate on the torus, and $\Psi_{ij}$ is continuous and bounded by a common constant on $\Omega_i$, holomorphic inside. All analytic factors from step $i$ can be included in $\Psi_{ij}$. Having **two** increments in [(22.7.17)](#equation-uniform-corona-division-for-separated-frequency-rectangles-controlling-negative-frequencies-of-the-histories-2) will allow summation over the whole sequence.

<a id="part-uniform-corona-division-for-separated-frequency-a-one-sided-frequency-cut"></a>

#### (v) A one-sided frequency cut

For each $\Psi=\Psi_{ij}$ there is a uniformly convergent expansion $\sum_{a\ge0}\Psi_a$ on the torus such that

<a id="equation-uniform-corona-division-for-separated-frequency-rectangles-a-one-sided-frequency-cut"></a>

$$
\|\Psi_a\|_\infty\le C e^{-c2^a},\qquad
   z^{2^{a+1}u_i}w^{2^{a+1}v_i}\Psi_a\in A .
\tag{22.7.18}
$$

 Here $c>0$ may depend on $\eta$. Choose a smooth cutoff $\chi$ equal to one on $(-\infty,1]$, vanishing on $[2,\infty)$, and apply the multipliers $\chi(-n/(2^a u_i))$ and $\chi(-m/(2^a v_i))$ in the two frequencies. Use the first joint cutoff and the successive differences of joint cutoffs. We explain why these one-sided cuts are legitimate in this norm.

The difference of consecutive cuts in one coordinate has smooth symbol supported at negative frequencies of magnitude between $D$ and $4D$, where $D=2^a u_i$ in the first coordinate. Its convolution kernel has uniformly bounded first norm. Indeed the pointwise bound is $C D\min(1,(D|\theta|)^{-2})$ on $[-\pi,\pi]$, by two finite differences. Apply this band multiplier at the inner radius $e^{-\eta/u_i}$. On passing to radius one the norm falls by at least the factor $e^{-\eta D/u_i}$, by applying the maximum principle to a polynomial in the inverse variable with a zero of order at least $D$. This estimate is uniform in the entire second annulus. Thus the individual cutoff equals the identity minus the uniformly summable higher bands, with equality by Fourier coefficients. It is uniformly bounded from the full inner neighborhood to the circle in that variable times the remaining annulus. The same argument in the other variable, and a telescoping difference of the two factors, give [(22.7.18)](#equation-uniform-corona-division-for-separated-frequency-rectangles-a-one-sided-frequency-cut). A continuous function whose Fourier support is in the closed positive quadrant belongs to $A$ by product Fejér means.

Write

$$
Q_{i,a}=z^{4\cdot 2^a u_i}w^{4\cdot 2^a v_i}.
$$

 For the term in [(22.7.17)](#equation-uniform-corona-division-for-separated-frequency-rectangles-controlling-negative-frequencies-of-the-histories-2) with $\Psi_{ij}$ replaced by its $a$-th part, multiplication by $Q_{i,a}$ makes the term analytic. In fact the term is already analytic if $4\cdot2^a\le R^{j-i}$, since $d_{j,l}$ supplies enough powers in both variables by [(22.7.11)](#equation-uniform-corona-division-for-separated-frequency-rectangles-result-2). This is the only place where an individual negative tail is discarded.

<a id="part-uniform-corona-division-for-separated-frequency-two-orthogonal-square-estimates"></a>

#### (vi) Two orthogonal square estimates

Fix any probability $\sigma$ on the torus and any closed $A$-invariant $H\subset L^2(\sigma)$. For a monomial $M$ let $P(M)$ project onto $H\ominus MH$. Define

$$
P_i=P(z^{2u_i}w^{2v_i}),\quad P_0=P_{-1}=0,\quad
    E_i=P_i-P_{i-1}\ (i\ge1),\quad E_0=0 .
$$

 These differences are mutually orthogonal projections. For $x\in H$, with componentwise projections on rows, we have

<a id="equation-uniform-corona-division-for-separated-frequency-rectangles-two-orthogonal-square-estimates"></a>

$$
d_j P_{j-2}x= E_j(F P_{j-2}x),\qquad
             \sum_j \|d_j P_{j-2} x\|_2^2\le 6\|x\|_2^2 .
\tag{22.7.19}
$$

 For $j=1,2$ both sides of the first equality vanish. For the other indices multiplication by $F_{j-1}$ takes $P_{j-2}H$ into $P_{j-1}H$, since $z^{2u_{j-1}-2u_{j-2}}w^{2v_{j-1}-2v_{j-2}}\overline{F_{j-1}}$ is analytic componentwise. The same test puts $d_j P_{j-2}x$ in $P_j H$, and divisibility puts it orthogonal to $P_{j-1}H$. Later terms lie in $z^{2u_j}w^{2v_j}H$. This proves the equality. Also $E_j F(I-P_j)x=0$ by invariance, so subtract $E_j F(E_{j-1}+E_j)x$ from $E_j F x$. Orthogonality and $\|F\|_\infty\le1$ prove the bound.

For every offset $l\ge0$ we therefore have

<a id="equation-uniform-corona-division-for-separated-frequency-rectangles-two-orthogonal-square-estimates-2"></a>

$$
\sum_{i:\ i+l\le N}
        \|d_{i+l} P(Q_{i,a}) x\|_2^2\le C(1+a+l)\|x\|_2^2 .
\tag{22.7.20}
$$

 Indeed the two projections $P(Q_{i,a})$ and $P_{i+l-2}$ might not be comparable. Both lie between $P_{\max(0,i-2)}$ and $P_{\min(N,i+a+l+2)}$ when the upper index has not been truncated. If it was truncated, replace the upper projection by the identity on $H$. This follows separately in each coordinate by the growth in [(22.7.11)](#equation-uniform-corona-division-for-separated-frequency-rectangles-result-2). The difference is supported on the intervening orthogonal increments, including $I_H-P_N$ if necessary, with norm at most two. Each increment occurs at most $a+l+6$ times. Use $\|d_j\|_\infty\le4$ on this difference and [(22.7.19)](#equation-uniform-corona-division-for-separated-frequency-rectangles-two-orthogonal-square-estimates) on $P_{i+l-2}$. This proof does not assume commutation for monomials incomparable by divisibility.

Conjugate the argument for $H^\perp$, invariant under $\bar A$. Then [(22.7.20)](#equation-uniform-corona-division-for-separated-frequency-rectangles-two-orthogonal-square-estimates-2) holds for $y\in H^\perp$ with projection $P'(Q)=P_{\bar Q H\ominus H}$, because this is the projection onto $H^\perp\ominus\bar Q H^\perp$. Absolute values of the increments are unchanged.

<a id="part-uniform-corona-division-for-separated-frequency-the-uniform-sum"></a>

#### (vii) The uniform sum

Use $x\in H,\ y\in H^\perp$ of norm one. For any term $T$ from [(22.7.17)](#equation-uniform-corona-division-for-separated-frequency-rectangles-controlling-negative-frequencies-of-the-histories-2) at level $a$, write $Q=Q_{i,a}$. Since $QT\in A$, we have the exact identity

$$
\langle T x,y\rangle
                    =\langle T P(Q)x,P'(Q)y\rangle .
$$

 Indeed $TQH\subset H$ and $TH\subset \bar Q H$. This pairing is bounded in absolute value by

$$
C e^{-c2^a}
            \|d_j P(Q_{i,a})x\|_2\,
            \|d_i P'(Q_{i,a})y\|_2 .
$$

 Fix $l=j-i\ge1$ and $a$. Cauchy-Schwarz in $i$ and [(22.7.20)](#equation-uniform-corona-division-for-separated-frequency-rectangles-two-orthogonal-square-estimates-2) for the offsets $l,0$ bound the whole sum by $C(1+a+l)e^{-c2^a}$. By the analytic terms in [Proposition 22.7.4(v)](#part-uniform-corona-division-for-separated-frequency-a-one-sided-frequency-cut) it remains only to sum

<a id="equation-uniform-corona-division-for-separated-frequency-rectangles-the-uniform-sum"></a>

$$
C\sum_{\substack{a\ge0,\ l\ge1\\4\cdot2^a>R^l}}
                         (1+a+l)e^{-c2^a}.
\tag{22.7.21}
$$

 This tends to zero as $R\to\infty$. For $R\ge8$ the integer $l$ is at most $a+2$ in this sum, giving a summable majorant independent of both $R$ and $N$.

For any norm-one measure annihilating $A$, take its variation as $\sigma$, the analytic closure as $H$, $x=1$, and $y$ the conjugate polar density. This proves [(22.7.15)](#equation-uniform-corona-division-for-separated-frequency-rectangles-a-bounded-boundary-solution-2) entrywise by duality. The fixed number of entries costs at most a factor $\sqrt m$ in passing to Euclidean distance. Choose $R$ so that an analytic column $G_0$ differs from $c_N$ by less than $1/2$. Since $F c_N=1$ on the torus, $\|1-FG_0\|_\infty<1/2$ on the closed bidisk. Divide by $FG_0$ to get the promised inverse, of norm at most $2(K_0+1)$.

This proof does not treat arbitrary Fourier support. In particular the orthogonal extraction in [(22.7.19)](#equation-uniform-corona-division-for-separated-frequency-rectangles-two-orthogonal-square-estimates) and the automatic vanishing of the terms with $4\cdot 2^a\le R^{j-i}$ would both require new estimates if large gaps in the two coordinates were removed.

<a id="proposition-failure-of-uniform-square-estimates-for-smooth-fourier-cuts"></a>

### Proposition 22.7.5. Failure of uniform square estimates for smooth Fourier cuts

Explicit examples for the extension of [(22.7.19)](#equation-uniform-corona-division-for-separated-frequency-rectangles-two-orthogonal-square-estimates). The positive result in that argument takes whole rectangles. Here the square estimate can fail even for the same rows when the cut passes through a rectangle.

<a id="part-failure-of-uniform-square-estimates-for-two-simultaneous-tests-for-any-choice-of-directions"></a>

#### (i) Two simultaneous tests for any choice of directions

Fix an integer $C\ge16$. Take a smooth nonincreasing function $\chi$, equal to one up to $C-5$, zero from $C+3$ on, with constant slope $-\lambda<0$ on $[C-4,C+2]$. Such a function follows by integrating a smooth nonnegative density constant and positive on this interval. For $a,b\ge0,\ a+b=1$, let

<a id="equation-failure-of-uniform-square-estimates-for-smooth-two-simultaneous-tests-for-any-choice"></a>

$$
D^{a,b}_k:\quad (u,v)\longmapsto
    \chi((au+bv)/2^k)-\chi(2(au+bv)/2^k) .
\tag{22.7.22}
$$

 We use this notation for the Fourier multiplier with the displayed symbol in the analytic quadrant. For each $J\ge1$ let $n_j=16^j,\ 1\le j\le J$, and set

<a id="equation-failure-of-uniform-square-estimates-for-smooth-two-simultaneous-tests-for-any-choice-2"></a>

$$
h_n(\xi)= (1-\xi^n)\frac{1+\xi+\cdots+\xi^{n-1}}{n},
 \qquad
 D(z,w)=\sum_{c=1}^2 \sum_{j=1}^J
      (zw)^{C n_j} h_{n_j}(w/z^c) .
\tag{22.7.23}
$$

 The terms are polynomials with both exponents in $[(C-4)n_j,(C+2)n_j]$. We may make this cone about the diagonal arbitrarily narrow. There is an absolute $A$ such that $\|D\|_\infty\le A$ for every $C,J$. Indeed $|h_n(\xi)|\le \min(n|1-\xi|,4/(n|1-\xi|))$ on the unit circle, with zero at $1$. The sum is bounded by two geometric series. One may take $A=16$.

Let $\sigma_c$ be the law of $(t,t^c)$ for Haar $t$, and $\sigma=(\sigma_1+\sigma_2)/2$. These are origin representing probabilities. On $\sigma_c$, the $c$-summand of [(22.7.23)](#equation-failure-of-uniform-square-estimates-for-smooth-two-simultaneous-tests-for-any-choice-2) vanishes, yet after $D^{a,b}_{4j}$ it is exactly

<a id="equation-failure-of-uniform-square-estimates-for-smooth-two-simultaneous-tests-for-any-choice-3"></a>

$$
\lambda(b-ac)t^{(1+c) C n_j}.
\tag{22.7.24}
$$

 Indeed the multiplier sees just index $j$, with second cutoff zero and first cutoff linear at $C+(b-ac)r/n_j$, $0\le r<2n_j$. The coefficients of $h_n$ sum to zero and those coefficients times $r/n$ sum to $-1$. The other summand has squared norm at most $2/n_j$ on this graph, since its $2n_j$ exponents are distinct. Also $\max(|b-a|,|b-2a|)\ge1/5$, seen by minimizing the maximum of $|1-2a|,|1-3a|$ on $[0,1]$. Thus for every choice of the directions $(a_j,b_j)$, even with full knowledge of the law and row, we have

<a id="equation-failure-of-uniform-square-estimates-for-smooth-two-simultaneous-tests-for-any-choice-4"></a>

$$
\sum_{j=1}^J \|D^{a_j,b_j}_{4j} D\|_{L^2(\sigma)}^2
              \ge (\lambda^2/100)J-O(1).
\tag{22.7.25}
$$

 For instance $\|u+v\|^2\ge\|u\|^2/2-\|v\|^2$ suffices. The constant input $x=1$ is fixed by every projection onto $H\ominus (zw)^sH,\ s\ge1$, for $H$ the analytic closure, by the representing property.

<a id="part-failure-of-uniform-square-estimates-for-strictly-positive-densities-and-semigroup-transfer"></a>

#### (ii) Strictly positive densities and semigroup transfer

The same lower bound up to a fixed positive factor holds for strictly positive trigonometric polynomial densities. With $K_M$ the Fejér kernel of mass one and frequencies $|r|<M$, take

<a id="equation-failure-of-uniform-square-estimates-for-smooth-strictly-positive-densities-and-semigroup-transfer"></a>

$$
\rho_M=\tfrac12+\tfrac14 K_M(w\bar z)
                             +\tfrac14 K_M(w\bar z^2).
\tag{22.7.26}
$$

 Every such probability is origin representing by its Fourier support. As $M\to\infty$ these laws tend weakly to $\tfrac12 m^2+\tfrac12\sigma$ with $m^2$ product Haar. For fixed $J,C$ the approximation is uniform over directions, by finite Fourier support and bounded coefficients. Choose $M=M(J,C)$ so the total error in [(22.7.25)](#equation-failure-of-uniform-square-estimates-for-smooth-two-simultaneous-tests-for-any-choice-4) is less than one. After this choice take the semigroup order $N$ arbitrarily large, so the finitely many integrals of squared cuts against $\rho_M$ are unchanged under $(z,w)=(t^N,t^{N+1})$. Indeed every nonzero resonance has first exponent of magnitude at least $N+1$. This also accommodates any fixed divergent envelope on the degree and upper and reciprocal lower density bounds. For large enough $N$ the input $1$ is still orthogonal to all positive shifted analytic monomials on this law. To see this, for any fixed multiplier frequency of $\rho_M$ a resonant analytic monomial has total degree bounded in terms of $M$ by the equality of its nonnegative substituted exponent to the negative of that frequency's substituted exponent. This reduces the assertion once again to finitely many equalities.

The row $F=(1/2,D/(2A))$ always has gap $1/2$ on the closed bidisk and inverse $(2,0)^t$. This disproves a uniform smooth square estimate in place of [(22.7.19)](#equation-uniform-corona-division-for-separated-frequency-rectangles-two-orthogonal-square-estimates), including for the allowed polynomial and semigroup tests. It gives no counterexample to [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies) or to uniform corona division. For just one law $\sigma_c$, taking $b=ac$ groups all frequencies of the same restricted degree. Mixing the two laws is important for [(22.7.25)](#equation-failure-of-uniform-square-estimates-for-smooth-two-simultaneous-tests-for-any-choice-4) with arbitrary choices of direction.

<a id="proposition-averaging-frequency-boundaries-in-corona-division"></a>

### Proposition 22.7.6. Averaging frequency boundaries in corona division

A proof using [Proposition 22.7.4](#proposition-uniform-corona-division-for-separated-frequency-rectangles) and [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) as inputs. The exponent strictly below one in that unconditional estimate is enough. Neither endpoint hypothesis is imposed.

<a id="part-averaging-frequency-boundaries-in-corona-division-a-sufficient-condition-with-no-large-gap"></a>

#### (i) A sufficient condition with no large gap

Use $A=A(\mathbb D^2)$. Consider a length-$m$ chain of rows (here length refers to row size), with arbitrarily many steps

<a id="equation-averaging-frequency-boundaries-in-corona-division-a-sufficient-condition-with-no-large"></a>

$$
F_t=F_0+\sum_{s=1}^t D_s,\quad F_0\text{ constant},\quad
 F=F_n,\qquad \delta\le |F_t|\le b\quad(0\le t\le n)
\tag{22.7.27}
$$

 on the closed bidisk. Let $U_t,V_t\ge1$ be positive integers, nondecreasing including $t=0$. Suppose for fixed constants $0<c\le1,\ \lambda>1,\ C\ge1$ we have

<a id="equation-averaging-frequency-boundaries-in-corona-division-a-sufficient-condition-with-no-large-2"></a>

$$
\begin{gathered}
 {\rm supp}\,\widehat D_t\subset
   [c U_{t-1},U_t]\times[c V_{t-1},V_t],\\
     U_t/U_s,\ V_t/V_s\ \ge C^{-1}\lambda^{t-s},
     \qquad
     \min(U_t/U_s,V_t/V_s)\le C^{1+t-s}\quad(0\le s<t\le n).
 \end{gathered}
\tag{22.7.28}
$$

 The last condition controls the cost of crossing a group of steps. It does not demand an upper bound in each coordinate.

For a probability $\sigma$ on the torus and closed $A$-invariant $H\subset L^2(\sigma)$, write $P_H(M)$ for projection onto $H\ominus MH$ for a monomial $M$, and put $H'=\overline{H^\perp}$, where the bar denotes complex conjugation. Use $M_t=z^{U_t}w^{V_t}$. The square hypothesis for the test $(\sigma,H)$ is

<a id="equation-averaging-frequency-boundaries-in-corona-division-a-sufficient-condition-with-no-large-3"></a>

$$
\sum_{t=1}^n\big\| D_t P_E(M_t) x\big\|_{2}^2
            \le L\|x\|_2^2,\qquad x\in E,\quad E=H,H'.
\tag{22.7.29}
$$

 Norms on rows are Euclidean. Under [(22.7.27)](#equation-averaging-frequency-boundaries-in-corona-division-a-sufficient-condition-with-no-large)–[(22.7.29)](#equation-averaging-frequency-boundaries-in-corona-division-a-sufficient-condition-with-no-large-3) multiplication by $F$ maps $H^m$ onto $H$, with right inverse of norm bounded solely in terms of $m,\delta,b,c,C,\lambda,L$. The choice of chain can depend on the test. If the hypotheses hold with common constants for all $\sigma$ with $H$ the analytic closure, there is an **algebra inverse** with the same type of uniform bound. Also, [(22.7.29)](#equation-averaging-frequency-boundaries-in-corona-division-a-sufficient-condition-with-no-large-3) can be replaced for this last conclusion by the pointwise condition

<a id="equation-averaging-frequency-boundaries-in-corona-division-a-sufficient-condition-with-no-large-4"></a>

$$
\sup_{\mathbb T^2}\sum_{t=1}^n|D_t|^2\le L .
\tag{22.7.30}
$$

 We do not assume a bound for the pointwise sum of $|D_t|$.

<a id="part-averaging-frequency-boundaries-in-corona-division-cost-of-one-grouping-and-the-boundary-column"></a>

#### (ii) Cost of one grouping and the boundary column

Take a large integer $J$ and choose $h$ uniformly among $0,\ldots,J-1$. End groups at every $t$ with $0<t<n,\ t\equiv h\pmod J$, and also at $n$. Each group has at most $J$ steps. Denote a group by $(k,l]$ and put

$$
p_k=\lceil c U_k\rceil,\quad q_k=\lceil c V_k\rceil,\quad
                  L_k=z^{p_k}w^{q_k}.
$$

 Then for fixed $0<\gamma<1$ supplied by [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) at gap $\delta/b$, one can solve

<a id="equation-averaging-frequency-boundaries-in-corona-division-cost-of-one-grouping-and-the"></a>

$$
F_l Y_{kl}=L_k,\qquad
           \|Y_{kl}\|_\infty\le B_J=C_1(1+J)^\gamma.
\tag{22.7.31}
$$

 Indeed use the coordinate with ratio at most $C^{1+l-k}$, say $z$. Apply [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) to $F_l/b$ with lower power $p_k$ and upper power $d=2 U_l$. For fixed residual allowance this costs $O((1+J)^\gamma)$ by [(22.7.28)](#equation-averaging-frequency-boundaries-in-corona-division-a-sufficient-condition-with-no-large-2). The upper residual is $z^d$ times a bounded function. Solve for $z^d$ at bounded cost by [(24.1.6)](ordered-paths-and-singular-tests.md#equation-a-corona-bound-from-the-pointwise-variation-a-single-power-with-the-scale) and polynomial differentiation in $z$. Add the two columns with the required coefficient, restore $b$, and multiply by $w^{q_k}$. This uses the finite upper bound for the slice residual from the disk theorem. The $w$ case is symmetric. In fact one may replace the ratio upper bound by the supply of [(22.7.31)](#equation-averaging-frequency-boundaries-in-corona-division-cost-of-one-grouping-and-the) with any $B_J=o(J)$ independent of $h,n$ and the data.

Write $Z_{kl}=Y_{kl}/L_k$ near the torus. On the torus use the selection [(22.7.14)](#equation-uniform-corona-division-for-separated-frequency-rectangles-a-bounded-boundary-solution) at each group endpoint, starting at the minimal column $c_0$ for $F_0$:

$$
c_l=\mathcal U(F_k,c_k,F_l-F_k,Z_{kl}).
$$

 Use radius parameter $M=C_{\delta,b}(1+2B_J)$. The proof of [(22.7.14)](#equation-uniform-corona-division-for-separated-frequency-rectangles-a-bounded-boundary-solution) is unchanged on row norms in $[\delta,b]$ by changing the constants. The columns obey $F_l c_l=1$ and $|c_l|\le C_2 M$. We shall work with the normalized columns $a_t=c_t/M$. For $k<t<l$ define the intermediate values by the very same expression

<a id="equation-averaging-frequency-boundaries-in-corona-division-cost-of-one-grouping-and-the-2"></a>

$$
a_t=M^{-1}\mathcal U(F_k,M a_k,F_t-F_k,Z_{kl}).
\tag{22.7.32}
$$

 This agrees at both ends. No inverse identity for $F_t$ at the intermediate points is needed or asserted. In particular we do not divide by a pairing of $Z_{kl}$ with $F_t$.

Here are the uniformity details for this use of [(22.7.14)](#equation-uniform-corona-division-for-separated-frequency-rectangles-a-bounded-boundary-solution). With $f=F_k,\ p=f^*/s,\ s=ff^*,\ v_0=a_k-p/M,\ d=F_t-F_k$, the formula for the normalized increment is

<a id="equation-averaging-frequency-boundaries-in-corona-division-cost-of-one-grouping-and-the-3"></a>

$$
\begin{aligned}
 a_t-a_k={}&-(dp)p/M+(dp)^2 Z_{kl}/M+(b_0+k_0-1)v_0\\
      &+(b_0+k_0)\{(dp)v_0-(d v_0)p\},\\
 b_0={}&1+d f^*/(1+s),\qquad
 k_0=d v_0/(M s^2(1+s)).
 \end{aligned}
\tag{22.7.33}
$$

 This uses only $f a_k=1/M$. All rational coefficients are uniform on bounded sets separated from the two poles in $s$. In particular Lipschitz constants for bounded normalized inputs may be taken independent of $J$. The products of an entry of $d$ with $Z_{kl}/M$ are analytic and uniformly bounded, since $L_k$ divides $d$.

<a id="part-averaging-frequency-boundaries-in-corona-division-annuli-for-the-fine-steps"></a>

#### (iii) Annuli for the fine steps

For a sufficiently small fixed $\eta>0$, use $\Omega_t=\{e^{-\eta/U_t}\le |z|\le1,\ e^{-\eta/V_t}\le |w|\le1\}$. Continue the formulas using $F_s^\sharp(z,w)=F_s(1/\bar z,1/\bar w)^*$ instead of $F_s^*$, including for $s=t$ wherever needed. On $\Omega_t$ all the normalized histories through $t$ and the rational denominators inverted in them are bounded by a common constant independent of $J,n,h$ for $J$ large enough.

Indeed at any point of $\Omega_t$ and $s\le t$ the error in the adjoint is bounded by

$$
C_3 \eta\lambda^{s-t}
$$

 by reversal and polynomial derivative bounds as in [(22.7.12)](#equation-uniform-corona-division-for-separated-frequency-rectangles-partial-rows-and-delayed-equations). All denominators stay separated from zero by [(22.7.27)](#equation-averaging-frequency-boundaries-in-corona-division-a-sufficient-condition-with-no-large). Each $Z_{kl}$ used through $t$ has norm at most $e^{2\eta} B_J\le 2 B_J$ there, including the one used in the possibly unfinished group. The genuine-adjoint recurrence has bounded normalized values by the ball estimate at group ends and by [(22.7.33)](#equation-averaging-frequency-boundaries-in-corona-division-cost-of-one-grouping-and-the-3) at intermediate points. The holomorphic modification has the algebraic inverse identities at group ends. Through completed groups its error satisfies

$$
e_l\le A_0 e_k + A_0\eta\lambda^{k-t}
$$

 as long as the error is at most one, by [(22.7.33)](#equation-averaging-frequency-boundaries-in-corona-division-cost-of-one-grouping-and-the-3). The same holds at an intermediate point with index $l$ replaced by that point. The initial error is zero and the perturbation for starting index zero is zero. Successive positive starting indices are spaced by $J$. Thus by taking $\lambda^J>2A_0$ and then $\eta$ sufficiently small, geometric summation proves the bounds inductively even for a short first or final group. The intermediate values are never iterated within a group. This accounts for the spacing needed in the collar argument.

Write the group-end increment by [(22.7.33)](#equation-averaging-frequency-boundaries-in-corona-division-cost-of-one-grouping-and-the-3) as

<a id="equation-averaging-frequency-boundaries-in-corona-division-annuli-for-the-fine-steps"></a>

$$
a_l-a_k=\sum_\nu (F_l-F_k)_{j(\nu)}\,
               W_{kl,\nu}\, H_\nu(F_k,F_k^\sharp,a_k).
\tag{22.7.34}
$$

 The factors $W$ are uniformly bounded analytic products as in [(22.7.16)](#equation-uniform-corona-division-for-separated-frequency-rectangles-controlling-negative-frequencies-of-the-histories), now with $Z_{kl}/M$. The $H_\nu$ may include powers of $1/M$. Telescope each $H_\nu$ over **all** fine indices $t\le k$, using [(22.7.32)](#equation-averaging-frequency-boundaries-in-corona-division-cost-of-one-grouping-and-the-2) between group ends. Its difference at $t$ is a fixed sum of entries of $D_t$ or $D_t^\sharp$ times uniformly bounded holomorphic functions on the interior of $\Omega_t$, continuous to the boundary. For the only new point here, subtract [(22.7.33)](#equation-averaging-frequency-boundaries-in-corona-division-cost-of-one-grouping-and-the-3) at $t$ and $t-1$ within their common group, using the formula with $d=0$ if $t-1$ is its starting point. Even the difference of the two terms quadratic in $d$ and containing $Z/M$ has the factor $D_t$, with remaining factors bounded on $\Omega_t$. All rational differences use the denominators at the two endpoints. They are uniformly bounded for the reasons just given.

<a id="part-averaging-frequency-boundaries-in-corona-division-counting-boundaries"></a>

#### (iv) Counting boundaries

Split the explicit first increment in [(22.7.34)](#equation-averaging-frequency-boundaries-in-corona-division-annuli-for-the-fine-steps) into $D_r$ for $k<r\le l$. The constant-history terms are analytic. Modulo these terms $a_n$ is a sum of

<a id="equation-averaging-frequency-boundaries-in-corona-division-counting-boundaries"></a>

$$
D_{r,j}\,D_{t,i}^{\pm}\,W_{kl,\nu}\,\Psi ,
                    \qquad 1\le t<r\le n .
\tag{22.7.35}
$$

 Here $D_{t,i}^{\pm}$ denotes an entry or its conjugate, $\Psi$ is uniformly bounded on $\Omega_t$ with the holomorphy and continuity already stated, and the multiplicity per pair is uniformly bounded. Crucially, **$t$ and $r$ belong to distinct groups**. Denote the indicator of this event by $I_h(t,r)$. Its average over $h$ is at most $(r-t)/J$.

Apply the one-sided expansion [(22.7.18)](#equation-uniform-corona-division-for-separated-frequency-rectangles-a-one-sided-frequency-cut) to each $\Psi$, with $U_t,V_t$ and levels $a\ge0$, obtaining norm bounds $C_4 e^{-\kappa 2^a}$. Put $Q_{t,a}=M_t^{4\cdot 2^a}$. Then each term $T$ in [(22.7.35)](#equation-averaging-frequency-boundaries-in-corona-division-counting-boundaries) at level $a$ has $Q_{t,a}T$ analytic. Also $T$ is analytic whenever both lower exponents $c U_{r-1}, c V_{r-1}$ cover the negative frequencies of the other factors. Thus terms matter only when

<a id="equation-averaging-frequency-boundaries-in-corona-division-counting-boundaries-2"></a>

$$
1\le d=r-t\le C_5(1+a)
\tag{22.7.36}
$$

 by the lower growth in [(22.7.28)](#equation-averaging-frequency-boundaries-in-corona-division-a-sufficient-condition-with-no-large-2).

For $E=H,H'$ we have

<a id="equation-averaging-frequency-boundaries-in-corona-division-counting-boundaries-3"></a>

$$
\sum_{t:\ t+d\le n}\| D_{t+d}P_E(Q_{t,a})x\|^2
              \le C_6 (L+1+a+d)\|x\|^2,\quad d\ge0 .
\tag{22.7.37}
$$

 Indeed $P_E(M_{t+d})$ and $P_E(Q_{t,a})$ both lie between $P_E(M_t)$ and $P_E(M_{t+d+\lceil C_7(1+a)\rceil})$, the latter replaced by identity when the index is above $n$. Take $C_7$ sufficiently large by [(22.7.28)](#equation-averaging-frequency-boundaries-in-corona-division-a-sufficient-condition-with-no-large-2). Their difference is supported on the intervening orthogonal increments, which overlap at most $O(1+a+d)$ times. Use $\|D_s\|_\infty\le2b$ on this difference and [(22.7.29)](#equation-averaging-frequency-boundaries-in-corona-division-a-sufficient-condition-with-no-large-3) for $P_E(M_{t+d})$.

Let $x\in H,\ y\in H^\perp$ be unit vectors. As in [Proposition 22.7.4(vii)](#part-uniform-corona-division-for-separated-frequency-the-uniform-sum) of the rectangle proof,

$$
|\langle T x,y\rangle|\le C_8 e^{-\kappa2^a}
       \|D_r P_H(Q_{t,a})x\|_2\,
       \|D_t P_{H'}(Q_{t,a})\bar y\|_2 .
$$

 Although the terms change with the grouping, **the bound on the right does not**. Thus on averaging the normalized columns over $h$, the bound for the contribution of $(t,r)$ gains the factor $d/J$. Apply Cauchy-Schwarz in $t$ with [(22.7.37)](#equation-averaging-frequency-boundaries-in-corona-division-counting-boundaries-3) for $d$ and $0$. In each entry the whole bound is

<a id="equation-averaging-frequency-boundaries-in-corona-division-counting-boundaries-4"></a>

$$
\frac{C_9}{J}\sum_{a\ge0} e^{-\kappa2^a}
       \sum_{d=1}^{\lfloor C_5(1+a)\rfloor}
                     d(L+1+a+d)
                \le \frac{C_{10}(1+L)}{J}.
\tag{22.7.38}
$$

 Under [(22.7.30)](#equation-averaging-frequency-boundaries-in-corona-division-a-sufficient-condition-with-no-large-4) instead, test [(22.7.35)](#equation-averaging-frequency-boundaries-in-corona-division-counting-boundaries) pointwise, keeping the same terms in [(22.7.36)](#equation-averaging-frequency-boundaries-in-corona-division-counting-boundaries-2) and discarding all analytic parts before estimating. Use $\sum_t |D_{t+d}||D_t|\le L$ at each point. This gives [(22.7.38)](#equation-averaging-frequency-boundaries-in-corona-division-counting-boundaries-4) for the supremum norm modulo the algebra directly, without any projections.

<a id="part-averaging-frequency-boundaries-in-corona-division-conclusions-and-quantifiers"></a>

#### (v) Conclusions and quantifiers

Let $g$ be the average of the **unnormalized** final columns $c_n$. Then $Fg=1$ on the torus, and $\|g\|_\infty\le C M$. By [(22.7.38)](#equation-averaging-frequency-boundaries-in-corona-division-counting-boundaries-4) its multiplication from $H$ to $(H^\perp)^m$ after projection has norm at most $C_{11}M(1+L)/J$. This tends uniformly to zero by [(22.7.31)](#equation-averaging-frequency-boundaries-in-corona-division-cost-of-one-grouping-and-the). Choose a single $J$ making this less than $1/(2b)$. Project multiplication by $g$ into $H^m$. Its composition on the left with multiplication by $F$ is within $1/2$ of the identity on $H$. Neumann inversion gives the asserted bounded linear right inverse. This proves exact weighted division on that test.

If all probabilities with analytic closure are covered, the uniform bound on solving for the constant target implies an algebra bound. In fact, if $K\ge1$ is that uniform Hilbert bound, then for each probability one has

$$
\inf_{G\in A^m}\int \left(|1-FG|^2+(16 K^2)^{-1}|G|^2\right)
                    \,d\sigma\le 1/16 .
$$

 Use analytic approximants to the Hilbert solution. The weak-star compact convex probability set and the convex continuous objective in $G$ allow minimax, so one common column makes the integrand less than $1/4$ everywhere. Divide by $FG$ to obtain the uniform algebra inverse. Alternatively under [(22.7.30)](#equation-averaging-frequency-boundaries-in-corona-division-a-sufficient-condition-with-no-large-4), use the supremum norm version of [(22.7.38)](#equation-averaging-frequency-boundaries-in-corona-division-counting-boundaries-4) and division as in [(22.7.15)](#equation-uniform-corona-division-for-separated-frequency-rectangles-a-bounded-boundary-solution-2).

The integer $J$ depends on the displayed constants alone. For fixed $J$ all chains, all sizes of frequencies and all probabilities satisfying [(22.7.29)](#equation-averaging-frequency-boundaries-in-corona-division-a-sufficient-condition-with-no-large-3) use the same budget. No probability is averaged into another, and the gap assumption is an assumption on the full bidisk at the indicated steps. The failure of [(22.7.29)](#equation-averaging-frequency-boundaries-in-corona-division-a-sufficient-condition-with-no-large-3) for naive smooth cuts in general is illustrated by [Proposition 22.7.5](#proposition-failure-of-uniform-square-estimates-for-smooth-fourier-cuts).

<a id="lemma-successive-rectangles-with-arbitrary-jumps-between-them"></a>

### Lemma 22.7.7. Successive rectangles with arbitrary jumps between them

We combine [Proposition 8.6.7](delayed-division-and-powers.md#proposition-small-relative-gaps-and-the-cost-of-the-partial-rows), [Lemma 8.6.6](delayed-division-and-powers.md#lemma-repairing-partial-rows-by-a-single-delayed-entry) and the exterior-square induction of [Theorem 22.3.2](#theorem-smaller-gaps-and-a-precise-hypothesis). In particular [Theorem 22.3.1](#theorem-successive-frequency-blocks) already covers the large-gap conclusion of [Proposition 22.7.4](#proposition-uniform-corona-division-for-separated-frequency-rectangles). The new issue here is the absence of a gap on the intermediate rows when the frequency separation is small.

<a id="part-successive-rectangles-with-arbitrary-jumps-between-delayed-inversion-with-a-nonconstant-initial-row"></a>

#### (i) Delayed inversion with a nonconstant initial row

Suppose [(8.6.33)](delayed-division-and-powers.md#equation-repairing-partial-rows-by-a-single-delayed-statement), [(22.7.28)](#equation-averaging-frequency-boundaries-in-corona-division-a-sufficient-condition-with-no-large-2), [(22.7.29)](#equation-averaging-frequency-boundaries-in-corona-division-a-sufficient-condition-with-no-large-3) hold with common constants for all probabilities and analytic closures, except that $F_0$ can be a polynomial row of degrees at most $U_0,V_0$ and is required to have the gap $\delta$ on the closed bidisk as well as the final row $F_n$. Put $M_t=z^{U_t}w^{V_t}$. For every fixed $\tau>0$ we have a uniform algebra solution

<a id="equation-successive-rectangles-with-arbitrary-jumps-between-them-delayed-inversion-with-a-nonconstant-initial"></a>

$$
F_n Y=z^{\lfloor\tau U_0\rfloor}
                           w^{\lfloor\tau V_0\rfloor},
        \qquad \|Y\|_\infty\le C_\tau .
\tag{22.7.39}
$$

 Here we use a **single chain** for all the tests. Constants may depend on the common bounds in the hypotheses.

First use [(8.6.34)](delayed-division-and-powers.md#equation-repairing-partial-rows-by-a-single-delayed-two-elementary-consequences-of-the-square)–[(8.6.41)](delayed-division-and-powers.md#equation-repairing-partial-rows-by-a-single-delayed-the-correction-and-the-enlarged-row-2). For the nonconstant term $g(F_0)$ in [(8.6.35)](delayed-division-and-powers.md#equation-repairing-partial-rows-by-a-single-delayed-two-elementary-consequences-of-the-square-2) convolve it by the same product of normalized squared Fejér kernels. The additional error in [(8.6.35)](delayed-division-and-powers.md#equation-repairing-partial-rows-by-a-single-delayed-two-elementary-consequences-of-the-square-2) is $O_g(\lambda^{-t})$ by the degree bound on $F_0$, which has summable squares. This suffices for [(8.6.36)](delayed-division-and-powers.md#equation-repairing-partial-rows-by-a-single-delayed-two-elementary-consequences-of-the-square-3). The remaining proof of the correction is unchanged. In using the resulting gapped chain we absorb the fixed enlargement of degree bounds into the symbols $U_t,V_t$ and $M_t$ temporarily.

Now use [Proposition 22.7.6](#proposition-averaging-frequency-boundaries-in-corona-division). At the initial step, by [(24.1.6)](ordered-paths-and-singular-tests.md#equation-a-corona-bound-from-the-pointwise-variation-a-single-power-with-the-scale) solve $F_0 Q_0=M_0$ with a uniform bound, including a zero last entry if [(8.6.40)](delayed-division-and-powers.md#equation-repairing-partial-rows-by-a-single-delayed-the-correction-and-the-enlarged-row) was used. Start with $c_0=Q_0/M_0$, and enlarge the fixed factor in the definition of $M$ in [(22.7.32)](#equation-averaging-frequency-boundaries-in-corona-division-cost-of-one-grouping-and-the-2) so that this column lies in the prescribed ball throughout $\Omega_0$ for genuine adjoints. This is possible since $M_0$ has modulus at least $e^{-2\eta}$ there. The collar proof includes the perturbation for starting index zero, with size $C\eta\lambda^{-t}$. Besides this first term, the positive starting indices have spacing $J$. Even for the first short group the geometric sum has at most one extra contribution with factor $A_0$, so a fixed decrease of $\eta$ suffices. All the rational functions of the initial history are now bounded holomorphic on the interior of $\Omega_0$, continuous on its closure.

In [(22.7.34)](#equation-averaging-frequency-boundaries-in-corona-division-annuli-for-the-fine-steps)–[(22.7.38)](#equation-averaging-frequency-boundaries-in-corona-division-counting-boundaries-4) keep the initial-history terms apart. For the averaged unnormalized columns $g$, all the terms with two increments still have distance in the uniform norm from the algebra bounded by

<a id="equation-successive-rectangles-with-arbitrary-jumps-between-them-delayed-inversion-with-a-nonconstant-initial-2"></a>

$$
C M (1+L)/J.
\tag{22.7.40}
$$

 Indeed use [(22.7.38)](#equation-averaging-frequency-boundaries-in-corona-division-counting-boundaries-4) with the *same column for all tests* and duality as at the end of the rectangle proof. Multiplication by a monomial does not increase this distance. The initial $c_0$ becomes analytic after multiplication by $M_0$. The remaining initial terms have, in the normalized formula, the form

$$
D_{r,i} W_{kl,\nu} H_\nu(F_0,F_0^\sharp,a_0),
                \qquad k<r\le l .
$$

 Apply [(22.7.18)](#equation-uniform-corona-division-for-separated-frequency-rectangles-a-one-sided-frequency-cut) to the last factor on $\Omega_0$. At level $a$ the product is already analytic for $r>C'(1+a)$ by [(22.7.28)](#equation-averaging-frequency-boundaries-in-corona-division-a-sufficient-condition-with-no-large-2), and multiplication by $M_0^B$ makes it analytic for every $r$ if $2^{a+1}\le B$. For each grouping and fixed $r$ the multiplicity is bounded. Thus the additional distance for $M_0^B g$ is at most

<a id="equation-successive-rectangles-with-arbitrary-jumps-between-them-delayed-inversion-with-a-nonconstant-initial-3"></a>

$$
C M \sum_{2^{a+1}>B}(1+a)e^{-\kappa2^a}.
\tag{22.7.41}
$$

 Choose first $J$ and then $B$ large integers so both bounds are sufficiently small. Restoring the original $M_0$ means multiplying $B$ by the fixed enlargement factor from [(8.6.40)](delayed-division-and-powers.md#equation-repairing-partial-rows-by-a-single-delayed-the-correction-and-the-enlarged-row). We have obtained an algebra column $Y_1$ of bounded norm with $e=M_0^B-F_nY_1$ as small as desired in uniform norm.

To correct this error **without dividing by a possibly vanishing monomial**, use [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) in the two variables and multiplication as in [(8.6.37)](delayed-division-and-powers.md#equation-repairing-partial-rows-by-a-single-delayed-uniform-lower-bound-on-the-low) to write

$$
F_n V+M_0^{2B} H=M_0^B,\qquad
                        \|V\|+\|H\|\le C_2 ,
$$

 where $C_2$ is independent of $B,J$ by the fixed ratio. Then $F_n(M_0^B Y_1+e V)=M_0^{2B}(1-e H)$. Require $\|e\|_\infty<1/(2C_2)$ above and divide by $1-eH$. Finally [(11.1.11)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-where-loss-first-becomes-possible) again writes the monomial in [(22.7.39)](#equation-successive-rectangles-with-arbitrary-jumps-between-them-delayed-inversion-with-a-nonconstant-initial) modulo $M_0^{2B}$ as $F_n$ times a bounded column. The ratios $2B U_0/(\lfloor\tau U_0\rfloor+1)$ and its counterpart are at most $2B/\tau$. We may increase $B$ so that the upper powers strictly exceed the lower ones. This includes zero lower powers. Substitute the exact solution for $M_0^{2B}$ to get [(22.7.39)](#equation-successive-rectangles-with-arbitrary-jumps-between-them-delayed-inversion-with-a-nonconstant-initial).

<a id="part-successive-rectangles-with-arbitrary-jumps-between-combining-the-groups"></a>

#### (ii) Combining the groups

For a constant plus a finite sum of rectangles satisfying [(8.6.42)](delayed-division-and-powers.md#equation-small-relative-gaps-and-the-cost-of-an-unconditional-class) assume the parent bound $\delta\le|F|\le1$. Write $F_i$ for partial rows as before, so $\|F_i\|\le b(\eta)$. It suffices that the rectangles can be partitioned into consecutive nonempty groups with these two properties:

1. Each group ends at a partial row with a uniform positive gap $d$ on the closed bidisk, including the final row.

2. Within each group [(8.6.43)](delayed-division-and-powers.md#equation-small-relative-gaps-and-the-cost-of-an-unconditional-class-2) holds with a common $C$, starting from the lower corner of the first rectangle in that group.

Under these conditions $F$ has a uniform algebra inverse depending only on $m,\delta,\eta,d,C$. Indeed, for a group of indices $[i,j]$ start with the polynomial $F_{i-1}$ and the scales $p_i,q_i$. Its degree bounds fit. The orthogonal argument for [(8.6.45)](delayed-division-and-powers.md#equation-small-relative-gaps-and-the-cost-of-an-unconditional-class-4) still applies with a nonconstant initial row, since $R_t=0$ through the first step, and the preceding polynomial in [(8.6.45)](delayed-division-and-powers.md#equation-small-relative-gaps-and-the-cost-of-an-unconditional-class-4) has the same upper bounds whenever $R_t\ne0$. Hence [(22.7.39)](#equation-successive-rectangles-with-arbitrary-jumps-between-them-delayed-inversion-with-a-nonconstant-initial) for $F_j$ gives, for every fixed small $\tau>0$, a solution on the torus with poles bounded by $(\lfloor\tau p_i\rfloor,\lfloor\tau q_i\rfloor)$ and uniform norm.

Each group difference has spectrum in $[p_i,U_j]\times[q_i,V_j]$, and the groups retain [(8.6.42)](delayed-division-and-powers.md#equation-small-relative-gaps-and-the-cost-of-an-unconditional-class). Use [Theorem 22.3.2](#theorem-smaller-gaps-and-a-precise-hypothesis) for the list of groups. Its proof explicitly permits [(22.3.4)](#equation-successive-frequency-blocks-a-small-number-of-negative-powers) instead of the ratio bound. The previous paragraph gives exactly [(22.3.4)](#equation-successive-frequency-blocks-a-small-number-of-negative-powers), with any fixed $\tau<\min(1/100,\eta/(100(1+\eta)))$. The bounds on the group-end rows supply [(22.3.3)](#equation-successive-frequency-blocks-smaller-gaps-and-a-precise-hypothesis-2) there. Thus its exterior-square induction supplies the inverse. For polynomials the algebra version follows either directly from that induction or by radial dilation of a bounded holomorphic solution and division by the near-one pairing.

<a id="part-successive-rectangles-with-arbitrary-jumps-between-arbitrary-jumps-with-bounded-widths"></a>

#### (iii) Arbitrary jumps with bounded widths

In particular the uniform conclusion holds under [(8.6.42)](delayed-division-and-powers.md#equation-small-relative-gaps-and-the-cost-of-an-unconditional-class) and

<a id="equation-successive-rectangles-with-arbitrary-jumps-between-them-arbitrary-jumps-with-bounded-widths"></a>

$$
U_i/p_i\le A,\qquad V_i/q_i\le A
                                  \quad\text{for all }i,
\tag{22.7.42}
$$

 with **no restriction on slopes, successive upper ratios or the number of changes between smaller coordinates**. Choose $R$ large in terms of $b,\delta$. End a group after $t<n$ whenever

<a id="equation-successive-rectangles-with-arbitrary-jumps-between-them-arbitrary-jumps-with-bounded-widths-2"></a>

$$
p_{t+1}\ge R U_t\quad\text{or}\quad
               q_{t+1}\ge R V_t ,
\tag{22.7.43}
$$

 and also at the end. Each such partial row has gap at least $\delta/2$. For a cut in $z$, compare $F_t(z,w)$ with $F(rz,w)$ for $r=\exp(-s/U_t)$, first taking $s$ small enough that $e b s<\delta/4$ by polynomial differentiation. Then $(1+b)e^{-sR}<\delta/4$ makes the tail sufficiently small. The proof in $w$ is identical. Within each group the successive upper ratios are bounded by $RA$ in both coordinates, and the first ratio by $A$. This gives both properties of [Lemma 22.7.7(ii)](#part-successive-rectangles-with-arbitrary-jumps-between-combining-the-groups). More generally it suffices that [(8.6.43)](delayed-division-and-powers.md#equation-small-relative-gaps-and-the-cost-of-an-unconditional-class-2) hold within the groups, for example if in each such group one coordinate has bounded widths, with the coordinate allowed to vary from group to group.

For countably many rectangles and a bounded holomorphic parent with gap on the open bidisk, apply the polynomial result to finite partial sums of $F(rz,rw)$, $r<1$. For fixed $r$ the sums converge uniformly, so use gap $\delta/2$ and upper norm 2 for all sufficiently long sums. Pass to normal limits and then let $r\uparrow1$. The bound is unchanged up to the fixed relaxation of parameters.

The argument does not yet cover unrestricted alternating widths inside one group in [(22.7.43)](#equation-successive-rectangles-with-arbitrary-jumps-between-them-arbitrary-jumps-with-bounded-widths-2), even if each individual rectangle has one bounded width. The case of large frequency gaps on both axes with those widths is already in [§22.3](#section-successive-frequency-blocks).

<a id="proposition-correcting-the-exterior-recurrence-in-the-kernel-of-the-final"></a>

### Proposition 22.7.8. Correcting the exterior recurrence in the kernel of the final row

The selection and its pointwise norm control are those of [§22.3(iii)](#subsection-successive-frequency-blocks-an-error-controlled-by-recent-changes)–[§22.3(vii)](#subsection-successive-frequency-blocks-the-errors-from-the-two-inverses). Here we allow successive frequency rectangles to overlap in both coordinates and bound an accumulated term modulo the algebra. This step removes the upper growth requirement in [(22.7.28)](#equation-averaging-frequency-boundaries-in-corona-division-a-sufficient-condition-with-no-large-2) when individual steps have a bounded delayed inverse. In particular it applies to a correction of an ungapped chain whose original rectangles have arbitrarily small positive relative separation. The proof works also on one weighted space at a time.

<a id="part-correcting-the-exterior-recurrence-in-the-the-criterion"></a>

#### (i) The criterion

Use the chain $F=F_n,\ F_t=F_{t-1}+D_t$ in [(22.7.27)](#equation-averaging-frequency-boundaries-in-corona-division-a-sufficient-condition-with-no-large) with constant $F_0$, polynomial rows of length $m$ and $\delta\le |F_t|\le b$ on the closed bidisk. Use componentwise order and arithmetic on pairs of exponents, and write $Z^S=z^{S_1}w^{S_2}$. Assume

<a id="equation-correcting-the-exterior-recurrence-in-the-kernel-the-criterion"></a>

$$
\begin{gathered}
 S_t=(U_t,V_t)\text{ nondecreasing},\quad
 S_t\ge C^{-1}\lambda^{t-s}S_s\quad(0\le s<t\le n),\\
 {\rm supp}\,\widehat D_t\subset [P_t,S_t],\qquad
 c_0 S_{t-1}\le P_t\le S_t
   \quad(1\le t\le n),
 \end{gathered}
\tag{22.7.44}
$$

 where all pairs have positive integer coordinates, $\lambda>1$, $0<c_0\le1,\ C\ge1$. There is **no upper growth condition**. Suppose for every fixed $0<\tau<1$ we have algebra columns

<a id="equation-correcting-the-exterior-recurrence-in-the-kernel-the-criterion-2"></a>

$$
F_t Y_t= Z^{\lfloor\tau P_t\rfloor},\qquad
                       \|Y_t\|_\infty\le B_\tau.
\tag{22.7.45}
$$

 Only one fixed sufficiently small $\tau$ will be needed, independent of $n$. By [(24.1.6)](ordered-paths-and-singular-tests.md#equation-a-corona-bound-from-the-pointwise-variation-a-single-power-with-the-scale) this hypothesis holds in particular if one ratio of the coordinates of $S_t$ to those of $P_t$ is bounded, with the coordinate allowed to change. Indeed for $u=\lfloor\tau (P_t)_1\rfloor\ge1$ the degree in $z$ is at most a constant times $u$, and one multiplies the solution by the required power of $w$. When $u=0$, the degree is bounded. Solve for $z$ by [(24.1.6)](ordered-paths-and-singular-tests.md#equation-a-corona-bound-from-the-pointwise-variation-a-single-power-with-the-scale) and use an inverse of $F_t(0,w)$ in the disk algebra to reduce $z$ to one as in [§22.3(ii)](#subsection-successive-frequency-blocks-a-small-number-of-negative-powers).

Let $(\sigma,H)$ be a probability and a closed $A$-invariant subspace of $L^2(\sigma)$ as in [(22.7.29)](#equation-averaging-frequency-boundaries-in-corona-division-a-sufficient-condition-with-no-large-3). Assume the two estimates

<a id="equation-correcting-the-exterior-recurrence-in-the-kernel-the-criterion-3"></a>

$$
\sum_t\|D_t P_E(Z^{S_t})x\|_2^2\le L\|x\|_2^2,\qquad
          x\in E,\quad E=H,\overline{H^\perp}.
\tag{22.7.46}
$$

 Then multiplication by $F$ has a linear right inverse on $H$ of norm at most a constant depending only on the displayed fixed bounds. If all laws with analytic closures are so covered with uniform constants, there is a uniform algebra inverse. For a single chain the latter conclusion follows also with $\sup_{\mathbb T^2}\sum_t |D_t|^2\le L$ instead of [(22.7.46)](#equation-correcting-the-exterior-recurrence-in-the-kernel-the-criterion-3).

<a id="part-correcting-the-exterior-recurrence-in-the-grouping-a-fixed-number-of-steps"></a>

#### (ii) Grouping a fixed number of steps

Group consecutive steps in groups of $J$, with only the last possibly shorter. Number the groups by $i=1,\ldots,N$. Use $k_i=\min(iJ,n),\ k_0=0$, and

$$
f_i=F_{k_i},\quad \Delta_i=f_i-f_{i-1},\quad
       B_i=S_{k_i},\qquad
    A_i=\max(\mathbf1,\lfloor c_0 P_{k_{i-1}+1}\rfloor).
$$

 These $B_i$ are pairs of upper degrees, distinct from the scalar cost $B_\tau$ in [(22.7.45)](#equation-correcting-the-exterior-recurrence-in-the-kernel-the-criterion-2). Every monomial of $\Delta_i$ has exponents at least $A_i$, since all later lower pairs in the group are at least $c_0 S_{k_{i-1}+1}$. Write $B_0=S_0$, though $f_0$ is constant. We have

<a id="equation-correcting-the-exterior-recurrence-in-the-kernel-grouping-a-fixed-number-of-steps"></a>

$$
A_i\ge c_* B_{i-1},\quad A_i\le B_i,\qquad
             c_*=c_0^2/2 .
\tag{22.7.47}
$$

 Fix $0<\alpha<c_*/1000$. Taking $J$ sufficiently large in terms of [(22.7.44)](#equation-correcting-the-exterior-recurrence-in-the-kernel-the-criterion) and $\alpha$ ensures that

<a id="equation-correcting-the-exterior-recurrence-in-the-kernel-grouping-a-fixed-number-of-steps-2"></a>

$$
B_{i-2}\le\alpha A_i\quad(i\ge2),\qquad
      B_{i-1}\le\alpha A_{i+1}\quad(i<N),
\tag{22.7.48}
$$

 since the intervening group is full. Increase $J$ if needed so $B_i\ge4B_{i-1}$ for every nonfinal group.

There is a uniformly bounded torus column $u_i$ solving $f_i u_i=1$ with pole at most $\alpha A_i$. The pole convention is that multiplication by $Z^{\lfloor\alpha A_i\rfloor}$ gives an algebra column. To see this, take $\tau\le\alpha c_0/2$ in [(22.7.45)](#equation-correcting-the-exterior-recurrence-in-the-kernel-the-criterion-2) for the first step of the group, and divide the column by the monomial. At any later step $t$ in the same group transport the column by left multiplication by

$$
I_m-Y_t(D_t/Z^{\lfloor\tau P_t\rfloor}).
$$

 This is an algebra matrix of norm at most $1+2b B_\tau$, whose pairing on the left with $F_t$ equals $F_{t-1}$. The product uses fewer than $J$ factors. The cost can be exponential in this fixed $J$. It only enters the final constant.

<a id="part-correcting-the-exterior-recurrence-in-the-a-bounded-recurrence-before-making-it-analytic"></a>

#### (iii) A bounded recurrence before making it analytic

We give the details to distinguish the part of [§22.3](#section-successive-frequency-blocks) that needs the old separation from the part that holds unchanged. Write $s_i=|f_i|^2,\ p_i=f_i^*/s_i,\ \gamma_i=e^{-c s_i}/s_i^2$ on the torus with $0<c<1/(2b^2)$. For a fixed $0<r<1$ sufficiently near one set

$$
E_i=\sum_{a=1}^i r^{i-a}|\Delta_a|^2,
                    \qquad E_0=0 .
$$

 There are approximating trigonometric polynomials $\widetilde p_i$ and $\widetilde\gamma_i$, with poles at most $\alpha A_i$ for $i\ge1$ and exact initial constants, such that

<a id="equation-correcting-the-exterior-recurrence-in-the-kernel-a-bounded-recurrence-before-making-it"></a>

$$
|\widetilde p_i-p_i|+
               |\widetilde\gamma_i-\gamma_i|\le C\sqrt{E_i}.
\tag{22.7.49}
$$

 Indeed approximate each function of the row by polynomials in $f,\bar f$ of degree $O(l+1)$ in $\bar f$, with Lipschitz error $O(\theta^l)$, $0<\theta<1$, on the row range. This follows by Taylor expansion of the scalar functions of $s$ at $b^2$, on $[\delta^2,b^2]$, including one derivative. Telescope the changes at $a\le i$, using the polynomial with $l=i-a$ for $l$ large, and omitting the bounded number of recent changes. For $i-a=l\ge1$, $B_a\le 2^{-(l-1)} B_{i-1}$ because all groups through $i-1$ are full. Thus for large enough $l$ the pole $O(l+1)B_a$ fits $\alpha A_i$ by [(22.7.47)](#equation-correcting-the-exterior-recurrence-in-the-kernel-grouping-a-fixed-number-of-steps). Sum the errors by Cauchy-Schwarz with $r>\theta^2$, enlarging the constant for the omitted terms. Put

$$
q_i=\widetilde p_i+(1-f_i\widetilde p_i)u_i,\quad
                         q_0=p_0 .
$$

 Then $f_iq_i=1,\ |q_i-p_i|\le C\sqrt{E_i}$, and the poles of $q_i$ are at most $2\alpha A_i$.

Use column bivectors with $\iota_f(v\wedge w)=(fv)w-(fw)v$. Start $W_0=0$. For the step from $f=f_{i-1}$ to $g=f_i=f+\Delta$ use $q=q_{i-1},q'=q_i,W=W_{i-1}$, and set

<a id="equation-correcting-the-exterior-recurrence-in-the-kernel-a-bounded-recurrence-before-making-it-2"></a>

$$
\ell_i=1+c\Delta f^*,\qquad
 h_i=-M^{-2}\widetilde\gamma_{i-1}(\Delta\wedge f)W,\qquad
      W_i=(\ell_i+h_i)W+q'\wedge q,\qquad T_i=q_i+\iota_{f_i}W_i .
\tag{22.7.50}
$$

 Thus $f_i T_i=1$. These are continuous boundary fields. For sufficiently large fixed $M$,

<a id="equation-correcting-the-exterior-recurrence-in-the-kernel-a-bounded-recurrence-before-making-it-3"></a>

$$
\sup_i\big(\|W_i\|_\infty+
                              \|T_i\|_\infty\big)\le C .
\tag{22.7.51}
$$

 For precision, here is the pointwise verification. Put $R_i=W_i+p_i\wedge q_i,\ m_i=M e^{c s_i/2},\ X_i=R_i/m_i$. Use unprimed symbols at the old step and primes at the new, $d=|\Delta|,\ E=E_{i-1}$. Assume $|X|\le1$, so $|W|\le C M,\ |h_i|\le C d/M$. Expanding gives

$$
\begin{aligned}
 R'={}&(\ell_i+h_i)R+p'\wedge p
       +(p'-(\ell_i+h_i)p)\wedge(q-p)\\
     &+(q'-p')\wedge(p-p')+(q'-p')\wedge(q-p).
 \end{aligned}
$$

 The last three terms cost $O(d^2+E)$ by [(22.7.49)](#equation-correcting-the-exterior-recurrence-in-the-kernel-a-bounded-recurrence-before-making-it) and $E_i=rE+d^2$. With inner product linear in its first argument, put $A=\overline{\Delta\wedge f}/(s^2 m_{i-1})$ and $\beta=\ell_i e^{c(s-s')/2}$. Then

$$
\begin{gathered}
   (p'\wedge p)/m_i=A+O(d^2/M),\qquad
   h_i=-\langle X,A\rangle+O((d^2+E)/M),\\
   X_i=\beta X+A-\langle X,A\rangle X+O((d^2+E)/M),\qquad
         |\beta|^2\le e^{-c d^2/2}\le 1-c_1 d^2 .
 \end{gathered}
$$

 The first two estimates use $p'\wedge p=\overline{\Delta\wedge f}/(s's)$, $|s'-s|\le 2b d$, [(22.7.49)](#equation-correcting-the-exterior-recurrence-in-the-kernel-a-bounded-recurrence-before-making-it), and $\gamma_{i-1}/M^2=1/(s^2 m_{i-1}^2)$. The last one uses $s'-s=2\Re(\Delta f^*)+d^2$. Since $\beta-1=O(d)$, writing $U=1-|X|^2$ gives

$$
1-|X_i|^2\ \ge\
       U+c_1 d^2(1-U)-C(dU+d^2+E)/M .
$$

 Here the linear term in the real inner product of $A-\langle X,A\rangle X$ with $X$ equals $U\Re\langle A,X\rangle$. Decrease $c_1>0$ so $4b^2 c_1\le(1-r)/4$, then take $M$ large. The last lower bound is at least $(1+r)U/2+(c_1/2)d^2-C E/M$. For fixed sufficiently small $\kappa>0$ with $\kappa\le c_1/2,\ \kappa E_i\le1/2$ for all $i$, impose $C/M\le(1-r)\kappa/2$. The inequality $U\ge\kappa E$ then propagates, starting at $X_0=0$. This proves [(22.7.51)](#equation-correcting-the-exterior-recurrence-in-the-kernel-a-bounded-recurrence-before-making-it-3). No support assertion for $\ell_i$ has been used.

<a id="part-correcting-the-exterior-recurrence-in-the-moving-the-nonanalytic-term-into-the-final-kernel"></a>

#### (iv) Moving the nonanalytic term into the final kernel

The change from [§22.3](#section-successive-frequency-blocks) is here. Define for $i\ge2$

$$
N_i=c(\Delta_i\Delta_{i-1}^*)W_{i-1},\qquad N_1=0,
                      \qquad N_*=\sum_{i=1}^N N_i .
$$

 We claim the exact identity modulo the algebra

<a id="equation-correcting-the-exterior-recurrence-in-the-kernel-moving-the-nonanalytic-term-into-the"></a>

$$
T_N-\iota_F N_*\in A^m .
\tag{22.7.52}
$$

 We spell out the pole bounds. Inductively

$$
{\rm pole}(W_i)\le 2 B_{i-1}+4\alpha A_i .
$$

 Before step $i\ge2$ this gives, using [(22.7.47)](#equation-correcting-the-exterior-recurrence-in-the-kernel-grouping-a-fixed-number-of-steps)–[(22.7.48)](#equation-correcting-the-exterior-recurrence-in-the-kernel-grouping-a-fixed-number-of-steps-2),

$$
{\rm pole}(W_{i-1})
        \le 2 B_{i-2}+4\alpha A_{i-1}
        \le (2\alpha+4\alpha/c_*)A_i\le A_i/100 .
$$

 It also gives ${\rm pole}(W_{i-1})\le B_{i-1}$, since $B_{i-1}\ge4B_{i-2}$ and $A_{i-1}\le B_{i-1}$. The initial $W_0$ is zero. In $h_i$ the conjugate approximant costs at most $\alpha A_{i-1}\le\alpha A_i/c_*$ and the old $W$ costs at most $A_i/100$. The positive powers $A_i$ thus make both $h_i$ and $h_i W$ analytic. The pole of $\ell_i W$ is at most $2 B_{i-1}$, and the pole of $q'\wedge q$ is at most $2\alpha A_i+2\alpha B_{i-1}$. This proves the induction by [(22.7.50)](#equation-correcting-the-exterior-recurrence-in-the-kernel-a-bounded-recurrence-before-making-it-2). Such inequalities with real right sides mean the integer poles are bounded by their componentwise floors.

Contract [(22.7.50)](#equation-correcting-the-exterior-recurrence-in-the-kernel-a-bounded-recurrence-before-making-it-2) to get

<a id="equation-correcting-the-exterior-recurrence-in-the-kernel-moving-the-nonanalytic-term-into-the-2"></a>

$$
T_i-T_{i-1}=-(\Delta_i q)q'+\iota_{\Delta_i}W+
               h_i\iota_{f_i}W+(\ell_i-1)\iota_{f_i}W .
\tag{22.7.53}
$$

 Indeed $f_i q=1+\Delta_i q$ and $f_i q'=1$. The first three terms are analytic by the bounds just proved, including $2\alpha(A_i+B_{i-1})\le A_i$ for the first. For $i\ge2$ replace $f_{i-1}^*$ in $\ell_i-1$ by $\Delta_{i-1}^*$ modulo analytic terms in [(22.7.53)](#equation-correcting-the-exterior-recurrence-in-the-kernel-moving-the-nonanalytic-term-into-the-2). The discarded $f_{i-2}^*$ costs at most $B_{i-2}\le\alpha A_i$, within the powers of $\Delta_i$ after the pole of $W$. Thus the only remaining term is $\iota_{f_i}N_i$. Now

$$
{\rm pole}(N_i)\le 2 B_{i-1},\qquad
                            \iota_{F-f_i}N_i\in A^m .
$$

 For $i<N$ the tail has powers at least $A_{i+1}$ by [(22.7.44)](#equation-correcting-the-exterior-recurrence-in-the-kernel-the-criterion) and the definition in [Proposition 22.7.8(ii)](#part-correcting-the-exterior-recurrence-in-the-grouping-a-fixed-number-of-steps), so use [(22.7.48)](#equation-correcting-the-exterior-recurrence-in-the-kernel-grouping-a-fixed-number-of-steps-2). The final tail vanishes. Replace $f_i$ by $F$ in the remaining term and telescope [(22.7.53)](#equation-correcting-the-exterior-recurrence-in-the-kernel-moving-the-nonanalytic-term-into-the-2), proving [(22.7.52)](#equation-correcting-the-exterior-recurrence-in-the-kernel-moving-the-nonanalytic-term-into-the). No growth estimate for $\|N_*\|_\infty$ has been assumed.

<a id="part-correcting-the-exterior-recurrence-in-the-a-bound-for-the-kernel-correction"></a>

#### (v) A bound for the kernel correction

For $i\ge2$ set $Q_i=Z^{2B_{i-1}}$. In either space $E$ of [(22.7.46)](#equation-correcting-the-exterior-recurrence-in-the-kernel-the-criterion-3),

<a id="equation-correcting-the-exterior-recurrence-in-the-kernel-a-bound-for-the-kernel-correction"></a>

$$
\sum_{i\ge2} \left(
     \|\Delta_i P_E(Q_i)x\|_2^2+
     \|\Delta_{i-1} P_E(Q_i)x\|_2^2\right)
                           \le C(1+L)\|x\|_2^2.
\tag{22.7.54}
$$

 In fact every fine index in either group is within $J$ of $k_{i-1}$. Apply [(8.6.34)](delayed-division-and-powers.md#equation-repairing-partial-rows-by-a-single-delayed-two-elementary-consequences-of-the-square) with exponent two, summing the finitely many offsets and using Cauchy-Schwarz within a group. The proof of [(8.6.34)](delayed-division-and-powers.md#equation-repairing-partial-rows-by-a-single-delayed-two-elementary-consequences-of-the-square) uses only lower growth and [(22.7.46)](#equation-correcting-the-exterior-recurrence-in-the-kernel-the-criterion-3).

Let $x\in H,\ y\in H^\perp$ be unit vectors. For each scalar entry $n_i$ of $N_i$, the fact $Q_i n_i\in A$ gives

$$
|\langle n_i x,y\rangle|
 \le C\|\Delta_i P_H(Q_i)x\|_2
       \|\Delta_{i-1}P_{\overline{H^\perp}}(Q_i)\bar y\|_2 .
$$

 Indeed the input in $Q_i H$ is killed by the pairing, and $n_i H\subset\bar Q_i H$ eliminates the part of $y$ in $\bar Q_i H^\perp$. Use [(22.7.51)](#equation-correcting-the-exterior-recurrence-in-the-kernel-a-bounded-recurrence-before-making-it-3) for $W_{i-1}$. Sum and apply [(22.7.54)](#equation-correcting-the-exterior-recurrence-in-the-kernel-a-bound-for-the-kernel-correction). Denoting componentwise projection onto $H$ by $\Pi$, this gives

<a id="equation-correcting-the-exterior-recurrence-in-the-kernel-a-bound-for-the-kernel-correction-2"></a>

$$
\|(I-\Pi)(N_* x)\|_2\le C(1+L)\|x\|_2
                                 \qquad(x\in H).
\tag{22.7.55}
$$

 For $x\in H$, form the column

$$
\mathcal R x=(T_N-\iota_F N_*)x+
                           \iota_F\Pi(N_* x)
                   =T_N x-\iota_F(I-\Pi)(N_* x).
$$

 The first representation is in $H^m$ by [(22.7.52)](#equation-correcting-the-exterior-recurrence-in-the-kernel-moving-the-nonanalytic-term-into-the) and invariance. The second has bounded norm by [(22.7.51)](#equation-correcting-the-exterior-recurrence-in-the-kernel-a-bounded-recurrence-before-making-it-3), [(22.7.55)](#equation-correcting-the-exterior-recurrence-in-the-kernel-a-bound-for-the-kernel-correction-2). Since $F\iota_F=0$, $F\mathcal R x=x$ exactly. This proves the weighted assertion. If all probability tests are covered, the minimax argument at the end of [(22.7.38)](#equation-averaging-frequency-boundaries-in-corona-division-counting-boundaries-4) supplies an algebra inverse. For a fixed chain with a pointwise square bound, we can simply use $T_N-\iota_F N_*$ itself. In that case $\sum_i|\Delta_i|^2\le J L$ pointwise, so $\|N_*\|_\infty\le C J L$ by Cauchy-Schwarz and [(22.7.51)](#equation-correcting-the-exterior-recurrence-in-the-kernel-a-bounded-recurrence-before-making-it-3).

<a id="part-correcting-the-exterior-recurrence-in-the-consequence-for-rectangles-with-one-bounded-width-per-step"></a>

#### (vi) Consequence for rectangles with one bounded width per step

Suppose $F=F_0+\sum_t D_t$ with $F_0$ constant, parent gap $\delta\le |F|\le1$, and rectangles

<a id="equation-correcting-the-exterior-recurrence-in-the-kernel-consequence-for-rectangles-with-one-bounded"></a>

$$
\begin{gathered}
  {\rm supp}\,\widehat D_t\subset[p_t,U_t]\times[q_t,V_t],\\
  p_{t+1}\ge(1+\eta)U_t,\qquad q_{t+1}\ge(1+\eta)V_t,\qquad
             \min(U_t/p_t,V_t/q_t)\le A,
 \end{gathered}
\tag{22.7.56}
$$

 where $\eta>0$ is arbitrary and fixed. Then there is an algebra inverse with norm bounded only by $m,\delta,\eta,A$. In particular the smaller ratio may alternate without any bound on the other ratio. Neither the stronger ratio condition [(8.6.43)](delayed-division-and-powers.md#equation-small-relative-gaps-and-the-cost-of-an-unconditional-class-2) nor the gap on the intermediate rows in [Theorem 22.3.2](#theorem-smaller-gaps-and-a-precise-hypothesis) is required.

Here are the checks for applying the criterion. First use the smooth one-coordinate extraction and [(8.6.45)](delayed-division-and-powers.md#equation-small-relative-gaps-and-the-cost-of-an-unconditional-class-4). These give uniformly bounded partial rows and [(22.7.46)](#equation-correcting-the-exterior-recurrence-in-the-kernel-the-criterion-3) for all laws and both spaces, without [(8.6.43)](delayed-division-and-powers.md#equation-small-relative-gaps-and-the-cost-of-an-unconditional-class-2). The lower growth in [(22.7.44)](#equation-correcting-the-exterior-recurrence-in-the-kernel-the-criterion) holds using the initial pair $(p_1,q_1)$ and fixed multiplicative slack. Apply [(8.6.33)](delayed-division-and-powers.md#equation-repairing-partial-rows-by-a-single-delayed-statement)–[(8.6.41)](delayed-division-and-powers.md#equation-repairing-partial-rows-by-a-single-delayed-the-correction-and-the-enlarged-row-2) through the construction of the added polynomial entries. Only [(8.6.34)](delayed-division-and-powers.md#equation-repairing-partial-rows-by-a-single-delayed-two-elementary-consequences-of-the-square)–[(8.6.41)](delayed-division-and-powers.md#equation-repairing-partial-rows-by-a-single-delayed-the-correction-and-the-enlarged-row-2) are used, not the final invocation of the averaging theorem. None of these steps uses upper growth. Write $C_t$ for the added entry at $t$. At any index $t<n$ where

$$
p_{t+1}\ge R U_t\quad\text{or}\quad
          q_{t+1}\ge R V_t
$$

 set $C_t=0$ instead. For $R$ a large constant in terms of $\eta,\delta$ the old partial row already has gap $\delta/2$ there by the dilation argument in [(22.7.43)](#equation-successive-rectangles-with-arbitrary-jumps-between-them-arbitrary-jumps-with-bounded-widths-2). This omission preserves the individual square bounds for $C_t,C_{t-1}$. Both endpoints have zero added entry.

For the corrected row $[F_t,C_t]$ take upper pairs $S_t=8(U_t,V_t)$ and the initial upper pair $8(p_1,q_1)$. For steps with $C_{t-1}=0$ use lower pair $(p_t,q_t)$, since $C_t$ starts at $(U_t,V_t)$ whenever nonzero. Otherwise use $(U_{t-1},V_{t-1})$, by [(8.6.40)](delayed-division-and-powers.md#equation-repairing-partial-rows-by-a-single-delayed-the-correction-and-the-enlarged-row). These choices give [(22.7.44)](#equation-correcting-the-exterior-recurrence-in-the-kernel-the-criterion) with $c_0=1/8$. In the second case both $p_t/U_{t-1},q_t/V_{t-1}<R$. Thus in both cases at least one coordinate of $S_t$ is at most $8RA$ times the corresponding lower coordinate. This gives [(22.7.45)](#equation-correcting-the-exterior-recurrence-in-the-kernel-the-criterion-2), while [(8.6.39)](delayed-division-and-powers.md#equation-repairing-partial-rows-by-a-single-delayed-uniform-lower-bound-on-the-low-3) and [(8.6.40)](delayed-division-and-powers.md#equation-repairing-partial-rows-by-a-single-delayed-the-correction-and-the-enlarged-row) give [(22.7.46)](#equation-correcting-the-exterior-recurrence-in-the-kernel-the-criterion-3) with the enlarged upper pairs. Apply [Proposition 22.7.8(i)](#part-correcting-the-exterior-recurrence-in-the-the-criterion)–[Proposition 22.7.8(v)](#part-correcting-the-exterior-recurrence-in-the-a-bound-for-the-kernel-correction) and drop the last entry of the final solution.

The countable version for $H^\infty$ follows by radial dilation and normal families as in [(22.7.42)](#equation-successive-rectangles-with-arbitrary-jumps-between-them-arbitrary-jumps-with-bounded-widths). The uniform algebra inverses on finite polynomial parents solve every semigroup test exactly at the same budget by restriction. The result is still a restriction on the parent support. In particular the example [(22.7.25)](#equation-failure-of-uniform-square-estimates-for-smooth-two-simultaneous-tests-for-any-choice-4) shows a difficulty in asserting [(22.7.46)](#equation-correcting-the-exterior-recurrence-in-the-kernel-the-criterion-3) for smooth cuts of a general row.

---

[Previous · Local cells and extension metrics](local-cells-and-extension-metrics.md) | [Next · Trees, cuts and variation](trees-cuts-and-variation.md)
