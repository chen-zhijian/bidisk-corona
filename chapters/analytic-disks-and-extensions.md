# Chapter 17. Analytic disks and extensions

[The bidisk corona problem](../README.md) · Volume IV. Analytic disks, interpolation and selection

[Online chapter](https://chen-zhijian.github.io/bidisk-corona/volumes/analytic-selection.html#chapter-analytic-disks-and-extensions) · [PDF](../books/analytic-selection.pdf#page=4) · [LaTeX](../books/analytic-selection.tex) · [Bibliography](../references.md)

We first separate disk estimates from bidisk estimates when the normalization of the row is relaxed. Positive results follow by imposing structure, for example a strip condition on the Taylor indices. Finally we compare tests that measure nonanalyticity on disks with tests that measure it on the entire domain.

- [§17.1 Disk tests and separation of costs](#section-disk-tests-and-separation-of-costs)
- [§17.2 An analytic staircase](#section-an-analytic-staircase)
- [§17.3 A hyperbolic strip](#section-a-hyperbolic-strip)
- [§17.4 Interpolation on a hyperbolic strip](#section-interpolation-on-a-hyperbolic-strip)
- [§17.5 A holomorphic gauge for boundary distance](#section-a-holomorphic-gauge-for-boundary-distance)
- [§17.6 Disk tests with bounded Levi control](#section-disk-tests-with-bounded-levi-control)
- [§17.7 Fractional kernels and disk images](#section-fractional-kernels-and-disk-images)

<a id="section-disk-tests-and-separation-of-costs"></a>

## 17.1. Disk tests and separation of costs

The example has three entries and tests every holomorphic disk, including constants. The lack of a common upper bound on the rows is crucial. Normalizing the rows by their supremum norms changes the gap, so the separation gives no counterexample with the prescribed normalization.

For a holomorphic row $F=(f_1,\ldots,f_m)$ on a domain $\Omega$ let $C_\Omega(F)$ be the infimum of $\max_j{\left\|g_j\right\|_{\infty}}$ over bounded holomorphic columns satisfying $\sum f_jg_j=1$. An empty infimum is $+\infty$. On $\mathbb D^2$ define

$$
{\mathcal D}(F)=\sup_{\varphi:{\mathbb D}\to\mathbb D^2} C_{\mathbb D}(F\circ\varphi),
$$

 using all holomorphic maps, including constant maps. Always ${\mathcal D}(F)\le C_{\mathbb D^2}(F)$. Do the disk norms control the bidisk norm?

<a id="theorem-separation-of-disk-and-bidisk-costs-without-uniform-upper-bounds"></a>

#### Theorem 17.1.1. Separation of disk and bidisk costs without uniform upper bounds

 There is an absolute $K<\infty$ such that for every $0<c\le 1/16$ there is a row $F_c=(z,w,U_c)$, holomorphic on a neighborhood of $\overline{\mathbb D}^2$ with $U_c$ zero-free there, for which

<a id="equation-disk-tests-and-separation-of-costs"></a>

$$
\boxed{\quad {\mathcal D}(F_c)\le K,\qquad
         \frac{1}{10c}\le C_{\mathbb D^2}(F_c)\le\frac1c .\quad}
\tag{17.1.1}
$$

 Thus even for three entries the ratio of the two costs is unbounded. The rows can also be taken polynomial, with relaxed absolute constants.

<a id="theorem-an-unbounded-entry-with-finite-disk-tests-and-infinite-bidisk"></a>

#### Theorem 17.1.2. An unbounded entry with finite disk tests and infinite bidisk cost

 There is a single row $(B(z),w,U(z,w))$ with ${\mathcal D}(F)<\infty$ and $C_{\mathbb D^2}(F)=\infty$. Here $B$ is a Blaschke product and $U$ is zero-free. Both $U$ and $1/U$ belong to every finite Hardy class on the bidisk. The third entry $U$ is unbounded.

**Scope.** [Theorem 17.1.1](#theorem-separation-of-disk-and-bidisk-costs-without-uniform-upper-bounds) gives a common pointwise lower bound, as constant maps show. Its upper bounds on the data tend to infinity. Scaling the rows to have norm one preserves the ratios but loses the common positive lower bound. [Theorem 17.1.2](#theorem-an-unbounded-entry-with-finite-disk-tests-and-infinite-bidisk) also relaxes boundedness of the data. The full $H^\infty$ corona problem on $\mathbb D^2$ remains open in this argument. [§17.1(v)](#subsection-disk-tests-and-separation-of-costs-why-bounded-multiples-lose-the-lower-bound) shows why bounded multiples of the third entry cannot fix this defect in these examples.

**Method.** The construction uses the singular exponential in [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices) and the two branch values of [§30.4(i)](cyclic-and-branched-covers.md#subsection-two-branch-values-and-smooth-curves-two-branch-values-and-arbitrarily-many-sheets). [§17.1(viii)](#subsection-disk-tests-and-separation-of-costs-preserving-all-analytic-moments)–[§17.1(xii)](#subsection-disk-tests-and-separation-of-costs-a-class-of-measures-satisfying-the-estimate) return to bounded data and prove a positive result for the associated measures.

<a id="subsection-disk-tests-and-separation-of-costs-a-uniform-inverse-on-every-disk"></a>

### (i) A uniform inverse on every disk

Fix $c$ as in [(17.1.1)](#equation-disk-tests-and-separation-of-costs). Choose integers $n,l\ge2$ with $2^{-n},2^{-l}\le c/4$. Put

$$
b_c(t)=\frac{t-c}{1-ct},\quad
 q=\frac{w^l-b_c(z^n)}2,\qquad a=\frac{w^l+b_c(z^n)}2 .
$$

 Then $|a|^2+|q|^2\le1$. For $|z|,|w|\le1/2$ one has

<a id="equation-disk-tests-and-separation-of-costs-a-uniform-inverse-on-every-disk"></a>

$$
|b_c(z^n)|\ge\frac{3c/4}{1+c^2/4},\qquad |q|\ge c/8 .
\tag{17.1.2}
$$

 Define $p=1/\log(8/c)$, $\lambda=4c^{-2/p}$ and for $0<s<1$ set

<a id="equation-disk-tests-and-separation-of-costs-a-uniform-inverse-on-every-disk-2"></a>

$$
H_c=\log c+\lambda\frac{1+s a}{1-s a},\qquad
 U_c=\exp H_c,\qquad R_s(t)=\exp\left(-\lambda\frac{1+s t}{1-s t}\right).
\tag{17.1.3}
$$

 So $U_c=c/R_s(a)$. These functions are holomorphic past the respective closed domains. The choice of $s$ in [§17.1(ii)](#subsection-disk-tests-and-separation-of-costs-an-average-over-two-sets-of-roots) affects only the lower bound on the bidisk cost.

Since ${\operatorname{Re}}((1+s a)/(1-s a))\ge(1-|a|^2)/4\ge |q|^2/4$,

<a id="equation-disk-tests-and-separation-of-costs-a-uniform-inverse-on-every-disk-3"></a>

$$
|U_c|\ge c,\qquad |U_c|\ge |q|^p .
\tag{17.1.4}
$$

 For the latter put $y=\sqrt{\lambda}|q|/2$ and use $y^p\exp(-y^2)\le1$, $0<p\le1$.

Take any analytic disk $\varphi=(Z,W)$. If $q\circ\varphi$ is nonzero as a function, let $O$ be its outer factor on ${\mathbb D}$. Use $P=O^p$ with a holomorphic logarithm. We have $|q\circ\varphi|^p\le |P|\le1$, with equality on the left in radial values almost everywhere. Hence $P/(U_c\circ\varphi)$ has norm at most one by [(17.1.4)](#equation-disk-tests-and-separation-of-costs-a-uniform-inverse-on-every-disk-3) and the boundary maximum principle. It is already bounded by $1/c$. If $q\circ\varphi\equiv0$, take $P=0$.

By [(17.1.2)](#equation-disk-tests-and-separation-of-costs-a-uniform-inverse-on-every-disk), $\max(|Z|,|W|,|P|)\ge\mathrm e^{-1}$. Apply Carleson's disk corona theorem [[11]](../references.md#ref-carleson-corona) to get a uniformly bounded solution for $(Z,W,P)$. Multiply the last coefficient by $P/(U_c\circ\varphi)$. This proves the first estimate in [(17.1.1)](#equation-disk-tests-and-separation-of-costs). The upper bound $1/c$ on the bidisk follows from [(17.1.4)](#equation-disk-tests-and-separation-of-costs-a-uniform-inverse-on-every-disk-3). $\square$

<a id="subsection-disk-tests-and-separation-of-costs-an-average-over-two-sets-of-roots"></a>

### (ii) An average over two sets of roots

Choose $s$ so close to one that, with $dm$ normalized arc length,

<a id="equation-disk-tests-and-separation-of-costs-an-average-over-two-sets-of"></a>

$$
\int_{\mathbb T} (1-|R_s(b_c(\zeta))|)\,dm(\zeta)\le c .
\tag{17.1.5}
$$

 This is possible by dominated convergence. At every boundary point except $b_c(\zeta)=1$ the modulus tends to one. The curve used below belongs to the class of branched covers that arise in constructions of large corona constants. See B.-G. Oh (2006) [[33]](../references.md#ref-oh) for background on the surface problem.

**A restriction on bounded multiples.** Let $h$ and $P=U_c h$ both be bounded and holomorphic on the bidisk. Then

<a id="equation-disk-tests-and-separation-of-costs-an-average-over-two-sets-of-2"></a>

$$
|P(0,0)|\le c{\left\|h\right\|_{\infty}}+3c{\left\|P\right\|_{\infty}} .
\tag{17.1.6}
$$

 For a bounded $P$, average on the curve $w^l=b_c(z^n)$ by

$$
A_P(t)=\frac1{nl}\sum_{z^n=t,\ w^l=b_c(t)}P(z,w).
$$

 This is single-valued and analytic away from $0,c$, with both singularities removable by boundedness. Alternatively the Taylor series gives $A_P(t)=\sum_{i,j\ge0}P_{ni,lj}t^i b_c(t)^j$. Consequently

$$
|P(0,0)-A_P(0)|\le\frac{c}{1-c}{\left\|P\right\|_{\infty}} .
$$

 On this curve $q=0$ and $a=b_c(t)$, so $R_s(b_c(t)) A_P(t)=c A_h(t)$. Average the inequality

$$
|A_P(t)|\le c{\left\|h\right\|_{\infty}}+(1-|R_s(b_c(t))|){\left\|P\right\|_{\infty}}
$$

 on circles tending to the boundary. The mean formula and [(17.1.5)](#equation-disk-tests-and-separation-of-costs-an-average-over-two-sets-of) give [(17.1.6)](#equation-disk-tests-and-separation-of-costs-an-average-over-two-sets-of-2).

Now let $zG_1+wG_2+U_c G_3=1$ with column norm $M$. Use [(17.1.6)](#equation-disk-tests-and-separation-of-costs-an-average-over-two-sets-of-2) for $P=1-zG_1-wG_2$, $h=G_3$. It gives $1\le3c+7cM$, hence $M\ge1/(10c)$. $\square$

**Polynomials.** Approximate $U_c$ uniformly to error $\eta<\min(c/2,1/(2K))$. A disk solution for the old row divided by its pairing with the new row has norm at most $2K$. A bidisk solution of norm $<1/(20c)$ for the new row would give one of norm $<1/(10c)$ for the old row by the reverse operation. The approximant has modulus at least $c/2$.

<a id="subsection-disk-tests-and-separation-of-costs-keeping-the-third-entry-holomorphic"></a>

### (iii) Keeping the third entry holomorphic

For [Theorem 17.1.2](#theorem-an-unbounded-entry-with-finite-disk-tests-and-infinite-bidisk) take a sequence $c_j$ cycling through $2^{-4},2^{-5},\ldots$, so every value occurs infinitely often. Use fixed choices in [(17.1.2)](#equation-disk-tests-and-separation-of-costs-a-uniform-inverse-on-every-disk)–[(17.1.5)](#equation-disk-tests-and-separation-of-costs-an-average-over-two-sets-of) for each distinct value. Write $M_j=10+{\left\|H_{c_j}\right\|_{\infty}}$ and $\gamma_j=(10j M_j)^{-1}$. Use the strip coordinate

$$
\ell(z)=\log\frac{1+z}{1-z},\qquad x(z)={\operatorname{Re}}\ell(z),
                       \qquad |{\operatorname{Im}}\ell|<\pi/2 .
$$

 Choose half-widths $d_j\ge10j+10\log(1/c_j)$ so large that $4M_j\mathrm e^{-\gamma_j d_j}\le 2^{-j}$. Choose increasing positive $L_j\ge 4d_j+10jM_j$ such that the intervals $[L_j-2d_j,L_j+2d_j]$ have gaps at least $30+j$ between consecutive indices $j,j+1$. Let $I_j=[L_j-d_j,L_j+d_j]$ and put

<a id="equation-disk-tests-and-separation-of-costs-keeping-the-third-entry-holomorphic"></a>

$$
\begin{aligned}
    \alpha_j&=\tanh(L_j/2),\qquad
    v_j(z)=\frac{z-\alpha_j}{1-\alpha_j z},\qquad A_j=v_j^{-1},\\
    P_j(z)&=\frac1{\cosh(\gamma_j(\ell(z)-L_j))},\\
    B(z)&=\prod_j(-v_j(z)),\qquad
    H(z,w)=\sum_j P_j(z)H_{c_j}(v_j(z),w),\qquad U=\mathrm e^H .
 \end{aligned}
\tag{17.1.7}
$$

 The product is Blaschke since $1-\alpha_j\le2\mathrm e^{-L_j}$.

For real $a,b$ with $|b|\le1/4$, $|\cosh(a+ib)|\ge\cosh(a)\cos b$. Its reciprocal has positive real part and argument of modulus at most $|b|$. Hence

$$
|P_j|\le\min(2,4\mathrm e^{-\gamma_j|x-L_j|}),\qquad
                 |{\operatorname{Im}} P_j|\le4\gamma_j .
$$

 Off $x\in I_j$ the $j$-th summand in [(17.1.7)](#equation-disk-tests-and-separation-of-costs-keeping-the-third-entry-holomorphic) has modulus at most $2^{-j}$, proving local uniform convergence. On $x\in I_j$ all the other summands together have modulus at most one.

With ${\log^-} r=\max(0,-\log r)$, write $q_j(z,w)$ for $q$ from [(17.1.2)](#equation-disk-tests-and-separation-of-costs-a-uniform-inverse-on-every-disk) at $(v_j(z),w)$ and $c=c_j$, and $p_j=1/\log(8/c_j)$. By [(17.1.4)](#equation-disk-tests-and-separation-of-costs-a-uniform-inverse-on-every-disk-3), positivity of ${\operatorname{Re}} P_j$ and the bound on ${\operatorname{Im}} P_j$,

<a id="equation-disk-tests-and-separation-of-costs-keeping-the-third-entry-holomorphic-2"></a>

$$
{\log^-} |U|\le 2+
      2\sum_j{\bf1}_{I_j}(x)\min\big(\log(1/c_j),p_j{\log^-} |q_j|\big).
\tag{17.1.8}
$$

<a id="subsection-disk-tests-and-separation-of-costs-bounding-a-logarithmic-mean"></a>

### (iv) Bounding a logarithmic mean

For any analytic disk $\varphi=(Z,W)$ and $0<r<1$, the mean formula for the real parts of $\exp(\pm(\ell\circ Z-x(Z(0)))/2)$ gives

<a id="equation-disk-tests-and-separation-of-costs-bounding-a-logarithmic-mean"></a>

$$
\int_{\mathbb T} \exp\big(|x(Z(r\zeta))-x(Z(0))|/2\big)\,dm(\zeta)
                       \le2\sqrt2 .
\tag{17.1.9}
$$

 Indeed the real part of each function at zero is at most one, and the cosine factor at every point is at least $1/\sqrt2$.

Suppose $|B(Z(0))|,|W(0)|<1/4$. Let $j$ be the index nearest to $x_0=x(Z(0))$ in the list of centers. The formula $v_k(z)=\tanh((\ell(z)-L_k)/2)$ gives

$$
1-|v_k(z)|\le2\mathrm e^{-|x(z)-L_k|}.
$$

 For $k\ne j$ the distances from $x_0$ are at least 15, with spacing at least 30 on either side. Thus the product of the other moduli exceeds $3/4$. It follows that $|v_j(Z(0))|<1/3$ and $|x_0-L_j|<1$.

By [(17.1.2)](#equation-disk-tests-and-separation-of-costs-a-uniform-inverse-on-every-disk), $|q_j(\varphi(0))|\ge c_j/8$. The mean of $p_j{\log^-}|q_j\circ\varphi|$ on any concentric circle is at most one by subharmonicity of the logarithm. For each $k\ne j$ the distance from $x_0$ to $I_k$ is at least $d_k$, so [(17.1.9)](#equation-disk-tests-and-separation-of-costs-bounding-a-logarithmic-mean) bounds its contribution in [(17.1.8)](#equation-disk-tests-and-separation-of-costs-keeping-the-third-entry-holomorphic-2) by $4\sqrt2 \log(1/c_k)\mathrm e^{-d_k/2}$. The series converges with an absolute bound by the choice of $d_k$. Thus for an absolute constant $C$ we have proved

<a id="equation-disk-tests-and-separation-of-costs-bounding-a-logarithmic-mean-2"></a>

$$
\int_{\mathbb T} {\log^-} |U(\varphi(r\zeta))|\,dm(\zeta)\le C
\tag{17.1.10}
$$

 whenever the first two entries are both small at the center.

**Hardy norms.** In [(17.1.9)](#equation-disk-tests-and-separation-of-costs-bounding-a-logarithmic-mean) use $Z(t)=t$. On $x\in I_j$, $|H|\le1+2M_j$, and this region occupies at most $2\sqrt2\exp(-(L_j-d_j)/2)$ of any circle. Thus $\exp(\pm H)$ have uniformly bounded radial $L^p$ means for each fixed $0<p<\infty$, since $L_j-d_j\ge10j M_j$. The estimates are uniform even in the other coordinate.

<a id="subsection-disk-tests-and-separation-of-costs-why-bounded-multiples-lose-the-lower-bound"></a>

### (v) Why bounded multiples lose the lower bound

For a disk $\varphi$ first restrict to $\varphi_r(t)=\varphi(rt)$, $r<1$. Let $O_r$ be outer with boundary modulus $\min(1,|U\circ\varphi_r|)$. Then ${\left\|O_r\right\|_{\infty}},{\left\|O_r/(U\circ\varphi_r)\right\|_{\infty}}\le1$ by the boundary maximum principle. The denominator is zero-free past the closed disk. At any point where the first two entries have modulus below $1/4$, [(17.1.10)](#equation-disk-tests-and-separation-of-costs-bounding-a-logarithmic-mean-2) applied after a disk automorphism taking zero to that point gives $|O_r|\ge\mathrm e^{-C}$, by the Poisson formula. Here one takes the radius in [(17.1.10)](#equation-disk-tests-and-separation-of-costs-bounding-a-logarithmic-mean-2) to one, which is justified by continuity.

Apply the disk corona theorem to $(B\circ Z_r,W_r,O_r)$, where $\varphi_r=(Z_r,W_r)$, and multiply the third coefficient by $O_r/(U\circ\varphi_r)$. A normal limit as $r\uparrow1$ gives the common bound on all disks.

**Returning to each row in [(17.1.1)](#equation-disk-tests-and-separation-of-costs).** Since $\ell(A_j(z))=L_j+\ell(z)$, on compact subsets $P_j(A_j(z))=1+O(\gamma_j^2)$. The corresponding error after multiplication by $H_{c_j}$ tends to zero. For large $j$ the other summands after composition are bounded by $2^{-k}$ at label $k\ne j$ and tend to zero for each fixed $k$. Thus on every subsequence with $c_j=c$ we have

$$
U(A_j(z),w)\longrightarrow U_c(z,w)
                           \quad\text{locally uniformly}.
$$

 Also $B(A_j(z))\to\omega z$ on a further subsequence for some $|\omega|=1$. Indeed the other Blaschke factors have product of moduli tending to one at zero by the increasing gaps. Use normal families and the maximum principle on their product.

A bounded global solution would therefore give solutions of common norm in [(17.1.1)](#equation-disk-tests-and-separation-of-costs) for every $c=2^{-k}$, by passing to normal limits and absorbing the phase. This is impossible. The function $U$ is unbounded since $U_c(0,0)\ge c\exp(\lambda)$ by [(17.1.3)](#equation-disk-tests-and-separation-of-costs-a-uniform-inverse-on-every-disk-2). This proves [Theorem 17.1.2](#theorem-an-unbounded-entry-with-finite-disk-tests-and-infinite-bidisk). $\square$

**A stronger obstruction.** If $P=Uh$ with both $P,h$ bounded, the same normal limit and [(17.1.6)](#equation-disk-tests-and-separation-of-costs-an-average-over-two-sets-of-2) give, for fixed $c$,

$$
\limsup_{j\to\infty,\ c_j=c}|P(\alpha_j,0)|
       \le c{\left\|h\right\|_{\infty}}+3c{\left\|P\right\|_{\infty}} .
$$

 Take a subsequence realizing the limsup before passing to the limit. Thus any finite family of such multiples together with $B,w$ has pointwise infimum zero in maximum norm, by letting $c\to0$. This rules out that way of turning the construction into bounded corona data.

<a id="subsection-disk-tests-and-separation-of-costs-what-the-average-detects-after-a-change-of-variables"></a>

### (vi) What the average detects after a change of variables

Let $V=\{w^l=b_c(z^n)\}$ inside the bidisk. On ${H^\infty}(V)$ set

$$
L(h)=A_h(0)=\frac1l\sum_{w^l=-c} h(0,w).
$$

 The next estimate concerns *any* holomorphic map $\varphi:V\to\mathbb D^2$. There exists a single $x\in\mathbb D^2$ such that

<a id="equation-disk-tests-and-separation-of-costs-what-the-average-detects-after-a"></a>

$$
\boxed{\quad |L(G\circ\varphi)-G(x)|
                       \le4c{\left\|G\right\|_{\infty}}
                         \qquad(G\in{H^\infty}(\mathbb D^2)).\quad}
\tag{17.1.11}
$$

 In particular if a bounded row with entry norms at most one has pointwise lower bound $\delta$ on the bidisk, some entry after pullback has average of modulus at least $\delta-4c$.

**Proof.** For $0\le i<n,\ 0\le j<l$ take the averages $h_{ij}(t)=A_{z^{-i}w^{-j}h}(t)$ away from $0,c$. Their growth at each puncture is of order strictly less than one, so they extend holomorphically. Discrete Parseval gives

$$
\sum_{i,j}|t|^{2i/n}|b_c(t)|^{2j/l}|h_{ij}(t)|^2\le\left\|h\right\|_{\infty}^2.
$$

 Averaging on circles tending to the boundary gives $\sum_{i,j}|h_{ij}(0)|^2\le\left\|h\right\|_{\infty}^2$. At $z=0,\ w^l=-c$ the expansion is $h(0,w)=\sum_{j<l}w^j h_{0j}(0)$, by Fourier inversion and continuity. Multiplying two such expansions gives

<a id="equation-disk-tests-and-separation-of-costs-what-the-average-detects-after-a-2"></a>

$$
L(uv)-L(u)L(v)=-c\sum_{j=1}^{l-1}u_{0j}(0)v_{0,l-j}(0),
  \quad |L(uv)-L(u)L(v)|\le c{\left\|u\right\|_{\infty}}{\left\|v\right\|_{\infty}} .
\tag{17.1.12}
$$

Center each coordinate separately. For $y=\varphi_k$ the continuous function of $\lambda\in\overline{\mathbb D}$ given by $L((y-\lambda)/(1-\bar\lambda y))$ equals $-\lambda$ on the circle. Continuity uses only the finite set defining $L$. By winding number there is a zero $x_k$ in the disk. Let $\psi$ be the coordinate automorphism so obtained, $x=(x_1,x_2)$ and $u_k=\psi_k(\varphi_k)$. Then $L(u_k)=0$.

Subtract first the value at $z=0$, then the value at $w=0$, to write $G\circ\psi^{-1}-G(x)=z H_1+w H_2$ with ${\left\|H_k\right\|_{\infty}}\le2{\left\|G\right\|_{\infty}}$ by Schwarz's lemma. Pull back by $\psi\circ\varphi$ and apply [(17.1.12)](#equation-disk-tests-and-separation-of-costs-what-the-average-detects-after-a-2) twice. $\square$

<a id="subsection-disk-tests-and-separation-of-costs-a-representing-measure-with-a-large-logarithmic-mean"></a>

### (vii) A representing measure with a large logarithmic mean

The average also exposes a distinction between representing measures and disks. There are probability measures $\mu_c$ on $\mathbb T^2$ representing the origin for the bidisk algebra such that

<a id="equation-disk-tests-and-separation-of-costs-a-representing-measure-with-a-large"></a>

$$
\int_{\mathbb T^2}{\log^-} |U_c|\,d\mu_c
          \ \ge\ \frac{1-c}{1+c}(1-2c)\log\frac1{2c}.
\tag{17.1.13}
$$

 In comparison, for every analytic disk $\varphi$ centered at the origin and every $0<r<1$,

<a id="equation-disk-tests-and-separation-of-costs-a-representing-measure-with-a-large-2"></a>

$$
\int_{\mathbb T} {\log^-} |U_c(\varphi(r\zeta))|\,dm(\zeta)
                    \le 1 .
\tag{17.1.14}
$$

 Indeed [(17.1.14)](#equation-disk-tests-and-separation-of-costs-a-representing-measure-with-a-large-2) follows from [(17.1.4)](#equation-disk-tests-and-separation-of-costs-a-uniform-inverse-on-every-disk-3) and the submean inequality for $\log |q\circ\varphi|$, since $q(0,0)=c/2$.

**An exact correction to the average.** With $\zeta$ uniformly distributed on ${\mathbb T}$, choose $z,w$ independently and uniformly among the respective roots $z^n=\zeta,\ w^l=b_c(\zeta)$ conditional on $\zeta$. Call this joint law $\nu$ and its $w$-marginal $\sigma$. For integers $i,j\ge0$, its moment of $z^i w^j$ is zero unless $i=0$ and $l\mid j$, in which case it is $(-c)^{j/l}$. This follows by averaging over the roots and then applying the mean formula in $\zeta$. In particular the density of $\sigma$ is the Poisson kernel

$$
\frac{d\sigma}{dm}(w)=\frac{1-c^2}{|w^l+c|^2}
                                      \le\frac{1+c}{1-c}.
$$

 For $\beta=(1-c)/(1+c)$ put

$$
\mu_c=\beta\nu+m\otimes(m-\beta\sigma).
$$

 This is positive with mass one. Its analytic moments of positive degree all vanish, proving the representing property by polynomial density. On the support of $\nu$, $U_c=c/R_s(b_c(\zeta))$. By [(17.1.5)](#equation-disk-tests-and-separation-of-costs-an-average-over-two-sets-of), $|R_s(b_c(\zeta))|\ge1/2$ except on a set of measure at most $2c$. This proves [(17.1.13)](#equation-disk-tests-and-separation-of-costs-a-representing-measure-with-a-large). $\square$

These representing measures fail the Jensen inequality for $\log |q|$, since $q$ vanishes on the support of $\nu$ and is nonzero at the origin. Equations [(17.1.13)](#equation-disk-tests-and-separation-of-costs-a-representing-measure-with-a-large)–[(17.1.14)](#equation-disk-tests-and-separation-of-costs-a-representing-measure-with-a-large-2) give a quantitative gap with a finite continuous integrand. The disk estimates alone therefore do not give the corresponding estimates over all representing measures.

<a id="subsection-disk-tests-and-separation-of-costs-preserving-all-analytic-moments"></a>

### (viii) Preserving all analytic moments

For the remainder of this section write $A$ for the bidisk algebra of continuous functions on $\overline{\mathbb D}^2$ holomorphic inside. Use Euclidean vector norms. Let $F\in A^m$ be a row with

$$
0<\delta\le |F|\le1\quad\text{on }\overline{\mathbb D}^2 .
$$

 Fix $x\in\overline{\mathbb D}^2$ and put $g_0=F(x)^*/|F(x)|^2$. A probability on the closed bidisk represents $x$ if its integral against every $a\in A$ equals $a(x)$.

<a id="theorem-preserving-all-analytic-moments"></a>

#### Theorem 17.1.3.

 Let $\rho$ be a mixture of probabilities $\psi_*\lambda$, where $\psi:\overline{\mathbb D}\to\overline{\mathbb D}^2$ is continuous and holomorphic inside, $\psi(0)=x$, and $\lambda$ is any probability on $\overline{\mathbb D}$ representing zero for the disk algebra. Weak limits of such mixtures are allowed. Suppose a probability $\mu$ on the closed bidisk satisfies

<a id="equation-disk-tests-and-separation-of-costs-preserving-all-analytic-moments"></a>

$$
\int P\,d\mu\ \ge\ \int P\,d\rho
       \quad\text{for all continuous real \(P\) plurisubharmonic
                         inside.}
\tag{17.1.15}
$$

 Then $\mu$ represents $x$. There exists a measurable column $G$ with

<a id="equation-disk-tests-and-separation-of-costs-preserving-all-analytic-moments-2"></a>

$$
\boxed{\quad FG=1\quad\mu\text{-a.e.},\qquad
     \left\|G\right\|_{L^\infty(\mu)}\le C(m,\delta),\qquad
     \int aG\,d\mu=a(x)g_0\quad(a\in A).\quad}
\tag{17.1.16}
$$

 The constant is independent of all the measures, disks and $x$.

In particular [(17.1.16)](#equation-disk-tests-and-separation-of-costs-preserving-all-analytic-moments-2) holds for the measures $\mu_c$ in [§17.1(vii)](#subsection-disk-tests-and-separation-of-costs-a-representing-measure-with-a-large-logarithmic-mean). Although those measures fail a logarithmic Jensen inequality, they still allow all the linear identities [(17.1.16)](#equation-disk-tests-and-separation-of-costs-preserving-all-analytic-moments-2) for bounded corona rows. The column in [(17.1.16)](#equation-disk-tests-and-separation-of-costs-preserving-all-analytic-moments-2) is only defined up to $\mu$-null sets. There is no assertion that it is the restriction of a holomorphic column.

**Plan of proof.** The representing property follows by testing [(17.1.15)](#equation-disk-tests-and-separation-of-costs-preserving-all-analytic-moments) with both signs of real and imaginary parts of $a$. We prove a curvature inequality for a family of balls in affine hyperplanes. This follows the method of Berndtsson and Ransford (1986), Section 2 [[2]](../references.md#ref-berndtsson-ransford). A supporting functional then reduces all the constraints in [(17.1.16)](#equation-disk-tests-and-separation-of-costs-preserving-all-analytic-moments-2) to one test in [(17.1.15)](#equation-disk-tests-and-separation-of-costs-preserving-all-analytic-moments).

<a id="subsection-disk-tests-and-separation-of-costs-a-plurisubharmonic-support-function"></a>

### (ix) A plurisubharmonic support function

Set $s=|F|^2$, $L=16/\delta^2$, $r=M\exp(Ls)$ with $M\ge L^2$. We can increase $M$ later. Define, for any row $a\in A^m$,

$$
K(y)=\{g:F(y)g=1,\ |g|^2\le r(y)\},\qquad
 P(y)=\max_{g\in K(y)}{\operatorname{Re}}(a(y)g).
$$

 The function $P$ is continuous. In fact, writing $p=F^*/s$, $Q=I-pF$, we have

<a id="equation-disk-tests-and-separation-of-costs-a-plurisubharmonic-support-function"></a>

$$
P={\operatorname{Re}}(ap)+\sqrt{r-1/s}\,|aQ|.
\tag{17.1.17}
$$

 The matrix $Q$ is the orthogonal projection onto $\ker F$.

<a id="claim-a-plurisubharmonic-support-function"></a>

#### Claim 17.1.4.

 $P$ is plurisubharmonic. Restrict to a complex line in the bidisk, with parameter $|t|<1$. First replace $r$ there by $r\exp(\epsilon |t|^2)$, $0<\epsilon<1$, still denoting the result by $r$. At any fixed center take $g\in K(t)$ with $|g|^2=r$ and set

$$
d=\frac{r_t}{r}g-
       \left(F'g+\frac{r_t}{r}\right)
          \frac{F^*-g/r}{s-1/r}.
$$

 Thus $Fd=-F'g$, $g^*d=r_t$. The two summands are orthogonal. Use $|r_t/r|\le L|F'|+\epsilon$, $\sqrt r\ge L$, $s-1/r\ge\delta^2/2$. Then

$$
\begin{aligned}
 |d|^2&\le \frac{|r_t|^2}r+\frac{2}{\delta^2}
                         \big(2\sqrt r\,|F'|+\epsilon\big)^2\\
      &\le \frac{|r_t|^2}r+\frac{12}{\delta^2}r|F'|^2+
                                        \frac{6}{\delta^2}\epsilon^2\\
      &< \frac{|r_t|^2}{r}+r(L|F'|^2+\epsilon)=r_{t\bar t}.
 \end{aligned}
$$

Translate the center to zero. Choose a holomorphic local section $g(t)$ with $Fg(t)=1$, $g(0)=g,\ g'(0)=d,\ g^*g''(0)=r_{tt}(0)$. Indeed the other second derivative equation is $F g''(0)=-F''g-2F'd$. The rows $F,g^*$ are independent since $rs>1$. Correct a quadratic with those jets by dividing it by its pairing with $F$, which equals $1+O(t^3)$. Now $r-|g(t)|^2$ has vanishing linear and pure quadratic terms and strictly positive mixed term, so the section stays in the balls. Interior points of a fiber require only continuity and a local section.

Use such a section at a maximizer in [(17.1.17)](#equation-disk-tests-and-separation-of-costs-a-plurisubharmonic-support-function). Its pairing with $a$ has harmonic real part, proving the local submean inequality for the perturbed maximum at every center. Let $\epsilon\downarrow0$ in [(17.1.17)](#equation-disk-tests-and-separation-of-costs-a-plurisubharmonic-support-function). This proves the claim. $\square$

<a id="subsection-disk-tests-and-separation-of-costs-the-common-choice-of-boundary-values"></a>

### (x) The common choice of boundary values

**A disk with prescribed central value.** On each disk $\psi$ from [Theorem 17.1.3](#theorem-preserving-all-analytic-moments), the disk corona theorem supplies a solution $Y$ of $BY=1$, $B=F\circ\psi$, with norm at most $C(m,\delta)$. It can be taken in the disk algebra with a factor of two in the bound. Dilate $Y$ slightly and divide by its pairing with $B$, using uniform continuity of $B$. The column

$$
D=g_0+Y(1-Bg_0)
$$

 has $BD=1$ and $D(0)=g_0$. Increase $M$ once in terms of $m,\delta$ so that $D(t)\in K(\psi(t))$ on every closed disk. Integrating ${\operatorname{Re}}((a\circ\psi)D)$ against $\lambda$, then taking mixtures and limits, gives

<a id="equation-disk-tests-and-separation-of-costs-the-common-choice-of-boundary-values"></a>

$$
\int P\,d\mu\ge\int P\,d\rho\ge{\operatorname{Re}}(a(x)g_0).
\tag{17.1.18}
$$

**Separation.** The measurable selections of $K$ form a convex weak-star compact subset of $L^\infty(\mu)^m$. Indeed the equation is weak-star closed, as is the bound after multiplication by $r^{-1/2}$. Their maximum for ${\operatorname{Re}}\int aG\,d\mu$ is $\int P\,d\mu$. A measurable maximizer is obtained by adding to $p$ the vector $\sqrt{r-1/s}\,Q a^*/|aQ|$, using zero for this term if $aQ=0$. By [(17.1.18)](#equation-disk-tests-and-separation-of-costs-the-common-choice-of-boundary-values), no finite collection of the moments in [(17.1.16)](#equation-disk-tests-and-separation-of-costs-preserving-all-analytic-moments-2) can separate the required vector of values from the compact convex set of attainable values. Every finite collection is therefore attainable. Compactness proves [(17.1.16)](#equation-disk-tests-and-separation-of-costs-preserving-all-analytic-moments-2) simultaneously. $\square$

**The measures in [§17.1(vii)](#subsection-disk-tests-and-separation-of-costs-a-representing-measure-with-a-large-logarithmic-mean).** Let $\tau$ be the uniform probability on the $l$-th roots of $-c$. The probability $\lambda=\beta\tau+m-\beta\sigma$ represents zero on the disk, by the moments of $\sigma$. Use $\psi(t)=(0,t)$. For any $P$ from [(17.1.15)](#equation-disk-tests-and-separation-of-costs-preserving-all-analytic-moments), the average $A_P(t)$ in [§17.1(ii)](#subsection-disk-tests-and-separation-of-costs-an-average-over-two-sets-of-roots) is subharmonic since away from $0,c$ it is an average of subharmonic functions. It is continuous at the branch values, so subharmonic there as well. Thus

$$
\int P\,d\nu\ge A_P(0)=\int P(0,w)\,d\tau(w).
$$

 For $m\otimes(m-\beta\sigma)$ take the submean inequality in $z$ at each $w$, using continuity from the interior. Adding the two estimates with their weights proves [(17.1.15)](#equation-disk-tests-and-separation-of-costs-preserving-all-analytic-moments) for $\mu_c,\rho=\psi_*\lambda$. The same proof works after a holomorphic change of variables continuous on the closed bidisk, by composing tests and using radial approximation at the boundary.

<a id="subsection-disk-tests-and-separation-of-costs-which-measures-would-suffice"></a>

### (xi) Which measures would suffice?

Let $X$ be the space of finite complex measures on $\mathbb T^2$ annihilating $A$. Identify rows with covectors. Use the exterior product $\wedge$ of covectors and write $\iota_g$ for inserting a column $g$ in the first slot. Thus

$$
\iota_g(F\wedge R)=(Fg)R-F\wedge\iota_g R .
$$

 Use Euclidean exterior norms and total variation of vector measures. For fixed $m\ge2$, the full bounded corona estimate for rows of length $m$ is equivalent to the following uniform assertion for all polynomial rows with $\delta\le |F|\le1$.

<a id="equation-disk-tests-and-separation-of-costs-which-measures-would-suffice"></a>

$$
\begin{gathered}
  R\text{ is a two-form with coefficients in }X,\qquad F\wedge R=0\\
  \Longrightarrow\quad
       R=F\wedge Y,\quad Y\in X^m,\quad
                 {\left\|Y\right\|}\le C(m,\delta){\left\|R\right\|} .
 \end{gathered}
\tag{17.1.19}
$$

 For $m=2$ this just asks for division of every scalar measure in $X$ by the row, with both coefficients in $X$.

**Proof.** A bounded solution for polynomial data gives a solution $G\in A^m$ at most twice as large by dilation and division by the new pairing. Take $Y=\iota_G R$. Its coefficients lie in $X$ because $X$ is closed under multiplication by $A$. The insertion identity proves [(17.1.19)](#equation-disk-tests-and-separation-of-costs-which-measures-would-suffice).

Conversely, choose some $G^0\in A^m$ with $FG^0=1$, without a norm bound. It exists by the maximal ideal theorem, since polynomial density makes every character of $A$ an evaluation on the closed bidisk. On the torus put $p=F^*/|F|^2$ and $V=p\wedge G^0$, a bivector of columns. Write $\iota_F$ for contraction of multivectors by $F$. Thus

$$
\iota_F V=G^0-p .
$$

 In the continuous bivectors on the torus take the distance of $V$ to the sum of the bivectors in $A$ and the continuous bivectors in $\ker\iota_F$. Its dual test measures $R$ have coefficients in $X$ and satisfy $F\wedge R=0$. Indeed the kernel consists exactly of contractions $\iota_F D$ of continuous trivectors, as $W=\iota_F(p\wedge W)$ on the kernel. Pairing against all $D$ proves the second condition.

<a id="subsection-disk-tests-and-separation-of-costs-a-class-of-measures-satisfying-the-estimate"></a>

### (xii) A class of measures satisfying the estimate

By [(17.1.19)](#equation-disk-tests-and-separation-of-costs-which-measures-would-suffice) and the duality of contraction and exterior multiplication, each test of norm at most one satisfies

$$
\left|\int \langle R,V\rangle\right|
  =\left|\int\langle Y,G^0-p\rangle\right|
  =\left|\int\langle Y,p\rangle\right|
  \le C(m,\delta)/\delta .
$$

 All pairings are bilinear. Hahn–Banach and representation of the dual by vector measures now give the same bound for the distance. Choose a bivector $U$ in $A$ and a continuous $W$ in the kernel within one of this bound, so that ${\left\|V-U-W\right\|_{\infty}}\le 1+C(m,\delta)/\delta$. Then

$$
G=G^0-\iota_F U=p+\iota_F(V-U-W)
$$

 is bounded on the torus in terms of $m,\delta$, belongs to $A^m$ and satisfies $FG=1$. The maximum principle gives the same bound inside. Uniform polynomial approximation of dilated rows, a slight relaxation of $\delta$ after scaling and a normal limit extend the estimate to arbitrary bounded holomorphic data. $\square$

**Consequence of [Theorem 17.1.3](#theorem-preserving-all-analytic-moments).** Suppose $\mu$ as in [Theorem 17.1.3](#theorem-preserving-all-analytic-moments) is supported on the torus and $R=a\mu$, where $a$ is a two-form with entries in $A$ and $a(x)=0$. If $F\wedge R=0$, then [(17.1.19)](#equation-disk-tests-and-separation-of-costs-which-measures-would-suffice) holds. Take $Y=\iota_G R$ using [(17.1.16)](#equation-disk-tests-and-separation-of-costs-preserving-all-analytic-moments-2). Indeed, for $b\in A$,

$$
\int b\,dY=\iota_{g_0}\big(b(x)a(x)\big)=0 .
$$

 The norm bound is immediate and the insertion identity gives $F\wedge Y=R$. The result also holds for weak-star limits of sums of such tests whenever the sums of their variations are at most $K{\left\|R\right\|}$, with the extra factor $K$ in [(17.1.19)](#equation-disk-tests-and-separation-of-costs-which-measures-would-suffice). Take weak-star limits of the corresponding uniformly bounded solutions.

**The gap.** For $m=2$ the hypothesis $F\wedge R=0$ is automatic. The remaining issue in this approach is a uniform bound for division of *arbitrary* measures annihilating $A$. For larger $m$ the exterior relation must also be kept. No decomposition of all such measures into the class just treated with uniformly controlled total variation has been established.

<a id="section-an-analytic-staircase"></a>

## 17.2. An analytic staircase

Two ordered lists of independent circle variables form a grid. An analytic array prescribed on a downward closed part of the grid can be extended if its variation on the new disks is controlled by one bounded analytic vector. The bound is independent of the number of corners.

The bidisk corona problem admits a formulation on two lists of independent circles. The data and the inverse are analytic in each list for the lexicographic order. We study what can be prescribed at a collection of pairs of depths closed under decreasing either depth. The collection can depend on the observations, subject to a rule in [§17.2(i)](#subsection-an-analytic-staircase-the-admissible-regions).

**An extension estimate.** Suppose an analytic array on this region is bounded by one. Require that its variation on each new disk in the first list be controlled by the variation of one globally bounded analytic vector $h$ there. Then the array extends to the whole grid with a constant independent of the lengths of the lists, the dimensions and the number of corners. [§17.2(i)](#subsection-an-analytic-staircase-the-admissible-regions) states the precise hypothesis. [§17.2(iii)](#subsection-an-analytic-staircase-a-convex-constraint-on-the-remaining-list)–[§17.2(viii)](#subsection-an-analytic-staircase-a-bound-that-survives-shortening-the-second-list) give the proof.

For example, if $\|h\|_\infty\le1$ and its partial means have modulus at most $b\le1$ on the region, the $p$-th power of those values extends with bound $C p b^{p-1}$. Truncating the double martingale expansion directly would introduce a factor depending on the number of corners.

**A consequence for the corona problem.** A character annihilating a corona row would have to make a consistent binary choice for *every* increasing region. It has a representing probability on partial histories realizing all the choices at once. The same histories suffice to approximate each scalar character value. The distinction between a scalar test and the required joint test is described in [§17.2(xvi)](#subsection-an-analytic-staircase-what-a-single-coordinate-can-detect). [§17.2(xvii)](#subsection-an-analytic-staircase-a-sum-of-exterior-products)–[§17.2(xix)](#subsection-an-analytic-staircase-identical-histories-in-the-second-list) give a local joint test in terms of changes of direction of one-list inverses.

The input connecting this with [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices) is the condition in [Definition 23.1.1](trees-cuts-and-variation.md#definition-the-affine-tree-test). The argument here gives a localization theorem. It leaves the full assertion unresolved.

<a id="subsection-an-analytic-staircase-the-admissible-regions"></a>

### (i) The admissible regions

Take independent Haar circles in two finite lists $X=(\xi_1,\dots,\xi_n)$, $Y=(\eta_1,\dots,\eta_l)$. Use probability measure throughout. Write $\mathcal F_{ij}$ for the information through $i,j$ in the two lists and $h_{ij}=P_{ij}h={\mathbb E}(h\mid\mathcal F_{ij})$. Use $P^X_i,P^Y_j$ for the projections that keep all of the other list. All assertions concerning measurable functions hold up to null sets.

Write ${\mathcal L}$ for the bounded functions whose Fourier indices in each list separately are zero or have positive last nonzero entry. Equivalently, at each step in either list the new mean, with the other list fully exposed, is analytic in the newest circle. The means $P_{ij}$ are multiplicative on ${\mathcal L}$. This follows by taking out the last variables successively by the disk mean formula. We use Euclidean norms and allow vectors in ${\mathcal L}$ componentwise.

A region $D$ specifies an event $D_{ij}$ at every pair of depths $0\le i\le n,\ 0\le j\le l$. Assume

<a id="equation-an-analytic-staircase-the-admissible-regions"></a>

$$
D_{ij}\in\mathcal F_{(i-1)_+,(j-1)_+},\qquad
 D_{ij}\subset D_{ab}\quad\text{if }a\le i,\ b\le j .
\tag{17.2.1}
$$

 Thus the decision to include a new step in either direction uses only the earlier variables. The empty region is allowed. We call such a region a *predictable down-set*. Its complement is a predictable up-set.

An *analytic array* $a$ on $D$ is a family of $\mathcal F_{ij}$-measurable values $a_{ij}$ on $D_{ij}$. At each included step the new value must be a bounded analytic function of the new circle, with the preceding value as mean. This applies separately in either direction whenever the step exists. Condition [(17.2.1)](#equation-an-analytic-staircase-the-admissible-regions) makes these whole-circle requirements. Restriction of $P_{ij}h$ for $h\in{\mathcal L}$ gives examples.

<a id="subsection-an-analytic-staircase-an-estimate-independent-of-the-staircase"></a>

### (ii) An estimate independent of the staircase

<a id="theorem-an-estimate-independent-of-the-staircase"></a>

#### Theorem 17.2.1.

 Let $h\in\mathcal L^d$, ${\left\|h\right\|_{\infty}}\le1$. Let $a$ be an analytic array of vectors on $D$ with $|a_{ij}|\le A$. At each included $X$-step use the analytic disk functions

$$
t\mapsto a(t),\quad t\mapsto h(t)
$$

 with boundary data $a_{ij}, h_{ij}$ in $\xi_i$, fixing the remaining history. Suppose

<a id="equation-an-analytic-staircase-an-estimate-independent-of-the-staircase"></a>

$$
|a(t)-a(s)|\le L |h(t)-h(s)|\qquad(s,t\in{\mathbb D}).
\tag{17.2.2}
$$

 There is a vector $u\in{\mathcal L}$ with

<a id="equation-an-analytic-staircase-an-estimate-independent-of-the-staircase-2"></a>

$$
P_{ij}u=a_{ij}\ \text{on }D_{ij},\qquad
                         {\left\|u\right\|_{\infty}}\le C(A+L).
\tag{17.2.3}
$$

 Here $C$ is absolute. The same conclusion holds if [(17.2.2)](#equation-an-analytic-staircase-an-estimate-independent-of-the-staircase) is imposed only in the $Y$-direction instead. The proof in fact needs [(17.2.2)](#equation-an-analytic-staircase-an-estimate-independent-of-the-staircase) only locally at each interior point.

**Powers.** Take scalar $h$ with $|h_{ij}|\le b\le1$ on $D$. The same bound holds on each included disk by the maximum principle. Use $a_{ij}=h_{ij}^p$, $p\ge1$ an integer. Then $A=b^p$ and $L=p b^{p-1}$, with $b^0=1$.

**Reciprocals.** If $|h|\ge d_0>0$ on all the included disks in both directions and at the initial point, then $1/h_{ij}$ extends from $D$ with bound $C(d_0^{-1}+d_0^{-2})$. Here the disk hypothesis ensures analyticity of the array. Merely knowing the lower bound on circle values need not suffice.

The estimates also apply to products of local holomorphic expressions on different pieces, provided their means agree at predecessors and [(17.2.2)](#equation-an-analytic-staircase-an-estimate-independent-of-the-staircase) holds on individual disks. No single formula on the entire image of $h$ is required.

<a id="subsection-an-analytic-staircase-a-convex-constraint-on-the-remaining-list"></a>

### (iii) A convex constraint on the remaining list

Let $Z$ be another finite list of independent Haar circles, possibly empty. Let ${\mathcal H}$ be the bounded analytic vectors in that list. Write

$$
{\mathcal E}(u)=\mathbb E_Z (1-|u|^2)^{-2},
$$

 with integrand $+\infty$ for $|u|\ge1$. This is a convex functional. On the unit ball of $L^\infty$ it is weak-star lower semicontinuous. Indeed its epigraph is convex and closed for strong $L^2$ convergence by Fatou, hence weakly closed there. Weak-star convergence on the ball implies weak $L^2$ convergence. The analytic subspace is weak-star closed by its Fourier conditions.

For $|q|\le1$ and $0\le r\le1$ define

<a id="equation-an-analytic-staircase-a-convex-constraint-on-the-remaining"></a>

$$
B(q,r)=2+\gamma\big(|q|^2-5r+\tfrac12 r^2\big),
\tag{17.2.4}
$$

 where $\gamma>0$ will be an absolute small constant. We can and do keep $1.8\le B\le 3$.

<a id="lemma-a-convex-constraint-on-the-remaining-list"></a>

#### Lemma 17.2.2.

 Suppose $q,a$ are bounded holomorphic vectors on the unit disk, $|q|\le1,\ |a|\le\gamma$, and

$$
|a(t)-a(s)|\le\gamma |q(t)-q(s)|
$$

 locally at every interior point. Let $r$ be harmonic with values in $[0,1]$. For interior or almost every boundary point $t$ put

<a id="equation-an-analytic-staircase-a-convex-constraint-on-the-remaining-2"></a>

$$
K(t)=\{u\in{\mathcal H}:\mathbb E_Z u=a(t),\quad {\mathcal E}(u)\le B(q(t),r(t))\}.
\tag{17.2.5}
$$

 For each $u_0\in K(0)$ there exist jointly measurable boundary values $U(\xi,Z)$ analytic in the disk variable and separately in the list, with

<a id="equation-an-analytic-staircase-a-convex-constraint-on-the-remaining-3"></a>

$$
U(\xi,\cdot)\in K(\xi)\ \text{a.e.},\qquad
                        \mathbb E_\xi U=u_0 .
\tag{17.2.6}
$$

 We use radial boundary values and take the disk to be ${\mathbb D}$.

<a id="subsection-an-analytic-staircase-two-directions-compatible-with-the-margin"></a>

### (iv) Two directions compatible with the margin

At an interior point $s$ take $u\in K(s)$ and put $a_0={\mathbb E} u,\ S=1-|u|^2$. Thus $S>0$ almost everywhere. For changes $v$ with $|v|\le bS$, $0\le b\le1/8$, Taylor's formula gives

<a id="equation-an-analytic-staircase-two-directions-compatible-with-the-margin"></a>

$$
\begin{aligned}
   {\mathcal E}(u+v)&\le {\mathcal E}(u)+2{\operatorname{Re}} L_u(v)+C_0 b^2,\\
   L_u(v)&=2{\mathbb E}\, S^{-3} u^*v,\qquad |L_u(v)|\le6b .
 \end{aligned}
\tag{17.2.7}
$$

 Indeed the change in $S$ is $-2{\operatorname{Re}}(u^*v)-|v|^2$, of modulus at most $3bS$. The integrated remainder is bounded by a constant times $b^2{\mathbb E} S^{-2}$. The linear bound holds for any finite $b$.

Use the analytic function $H$ in the list with real part $S^{-1}$, real mean and ${\mathbb E} |H|^2\le2{\mathcal E}(u)$. To construct it, retain the mean of $S^{-1}$ and double its strictly positive Fourier part in the list order. Then $\phi=1/H$ is bounded and analytic, with

<a id="equation-an-analytic-staircase-two-directions-compatible-with-the-margin-2"></a>

$$
|\phi|\le S,\qquad {\mathbb E}\phi=1/{\mathbb E} S^{-1}\ge1/\sqrt3 .
\tag{17.2.8}
$$

 For justification take positive Fejér means of $H$ in all variables. Their real parts are at least one, and the reciprocals of these polynomials are analytic in the list with the stated mean by successively removing the last circle. The reciprocals converge in $L^2$ since inversion is Lipschitz on that half-plane.

Thus $e(d)=\phi d/{\mathbb E}\phi$ changes the mean by $d$ at cost $|e(d)|\le\sqrt3 S|d|$. We also have a mean-zero direction

$$
v_*=(u-a_0)\phi,\qquad |v_*|\le 2S,
$$

 using multiplicativity of the mean.

<a id="subsection-an-analytic-staircase-a-local-holomorphic-choice-through-every-point"></a>

### (v) A local holomorphic choice through every point

If $c={\mathcal E}(u)\ge1.8$, then

<a id="equation-an-analytic-staircase-a-local-holomorphic-choice-through-every"></a>

$$
{\operatorname{Re}} L_u(v_*)\ge 1/100 .
\tag{17.2.9}
$$

 In fact on $\{|H|\le6/S\}$ we have ${\operatorname{Re}}\phi=S^{-1}/|H|^2\ge S/36$. The integral of $S^{-2}$ on its complement is at most $2c/36$. Consequently

$$
{\operatorname{Re}} L_u(v_*)\ge \tfrac{2}{36}(c-\sqrt c-2c/36)-2c\gamma
$$

 by ${\mathbb E} S^{-1}\le\sqrt c$. This implies [(17.2.9)](#equation-an-analytic-staircase-a-local-holomorphic-choice-through-every) for $1.8\le c\le3,\ \gamma\le10^{-4}$.

If ${\mathcal E}(u)< B(q(s),r(s))$, then $u+e(a(t)-a_0)$ is a local holomorphic section through $u$ by [(17.2.7)](#equation-an-analytic-staircase-two-directions-compatible-with-the-margin). At equality take a holomorphic function $R$ with $R(s)=0$ and ${\operatorname{Re}} R=r(t)-r(s)$. Put $q_0=q(s)$, $r_0=r(s)$, $\Delta q=q(t)-q_0$ and

$$
p(t)=\gamma\left(q_0^*\Delta q+
                  \tfrac{r_0-5}{2}R+\tfrac18 R^2\right).
$$

 The quadratic term gives the exact identity

<a id="equation-an-analytic-staircase-a-local-holomorphic-choice-through-every-2"></a>

$$
B(q(t),r(t))-B(q_0,r_0)
       =2{\operatorname{Re}} p(t)+\gamma\big(|\Delta q|^2+|R|^2/4\big).
\tag{17.2.10}
$$

 Set $e=e(a(t)-a_0)$ and

$$
v=e+v_*\frac{p(t)-L_u(e)}{L_u(v_*)} .
$$

 This is holomorphic in $t$, has the required change of mean and gives $L_u(v)=p(t)$. By [(17.2.7)](#equation-an-analytic-staircase-two-directions-compatible-with-the-margin)–[(17.2.9)](#equation-an-analytic-staircase-a-local-holomorphic-choice-through-every), near $s$ we have $|v|\le C_1\gamma (|\Delta q|+|R|)S$ for an absolute $C_1$. Take $\gamma$ small enough that $2C_0 C_1^2\gamma\le1/4$. Equations [(17.2.7)](#equation-an-analytic-staircase-two-directions-compatible-with-the-margin) and [(17.2.10)](#equation-an-analytic-staircase-a-local-holomorphic-choice-through-every-2) then give $u+v\in K(t)$ locally, as claimed.

<a id="subsection-an-analytic-staircase-from-local-sections-to-boundary-moments"></a>

### (vi) From local sections to boundary moments

The sets $K(t)$ are nonempty, convex and weak-star compact in the unit ball. The constant $a(t)$ belongs to them. For a holomorphic polynomial $p(t)$ with coefficients in $L^1(Z)$ of the appropriate row size, put

$$
g(t)=\max_{u\in K(t)}{\operatorname{Re}}\int_Z p(t)u .
$$

 This is upper semicontinuous in the interior by the closed graph property of [(17.2.5)](#equation-an-analytic-staircase-a-convex-constraint-on-the-remaining-2) and compactness. At every point it has a local harmonic minorant attaining equality, obtained by using the local section just constructed through a maximizer. Hence $g$ is subharmonic. All these statements use the ordinary real dual pairing of complex vector spaces.

At almost every boundary point the data $q,r,a$ have radial limits, so upper semicontinuity in the parameters gives $\limsup_{\rho\uparrow1}g(\rho\xi)\le g(\xi)$. The functions are uniformly bounded. Thus

<a id="equation-an-analytic-staircase-from-local-sections-to-boundary-moments"></a>

$$
{\operatorname{Re}}\int_Z p(0)u_0
                 \le g(0)\le \int_{\mathbb T} g(\xi){\,d}\xi .
\tag{17.2.11}
$$

 Here and below ${\,d}\xi$ denotes normalized Haar measure.

Let ${\mathcal B}$ be the convex set of bounded measurable vectors $V(\xi,Z)$ with $V(\xi,\cdot)\in K(\xi)$ almost everywhere. The right side of [(17.2.11)](#equation-an-analytic-staircase-from-local-sections-to-boundary-moments) is the maximum of ${\operatorname{Re}}\int_{{\mathbb T}\times Z}p(\xi)V$ over ${\mathcal B}$. The elementary selection details are in [§17.2(vii)](#subsection-an-analytic-staircase-separation-and-measurability). The set ${\mathcal B}$ is weak-star compact. Indeed its pointwise constraints are convex and closed under strong $L^2$ convergence by a subsequence and Fatou. The analytic conditions in $Z$ and the mean constraints are closed linear or affine conditions. As above, weak closedness in $L^2$ suffices.

<a id="subsection-an-analytic-staircase-separation-and-measurability"></a>

### (vii) Separation and measurability

Require the equations

<a id="equation-an-analytic-staircase-separation-and-measurability"></a>

$$
\int_{{\mathbb T}\times Z}p(\xi)U(\xi,Z)=\int_Z p(0)u_0
\tag{17.2.12}
$$

 for every such polynomial. A finite set of these requirements has a solution in ${\mathcal B}$. Otherwise separating its target from the compact convex set of attained moment vectors in finite dimensions would contradict [(17.2.11)](#equation-an-analytic-staircase-from-local-sections-to-boundary-moments) for a complex linear combination of the polynomials. Compactness gives one $U$ satisfying them all. The constant tests give the prescribed mean. The tests $\xi^k p_k,\ k>0$ give the vanishing negative frequencies in the disk variable. This is [(17.2.6)](#equation-an-analytic-staircase-a-convex-constraint-on-the-remaining-3).

**Measurable choices.** For clarity, the unit balls here have compact metrizable weak-star topology since their preduals are separable. The conditions defining the allowed sets can be written as countably many closed inequalities, each continuous in the unknown and measurable in the parameters. For the integral constraint use supporting affine minorants of $(1-|u|^2)^{-2}$ at a countable dense set of points inside the ball, including the origin. The supremum is the extended integrand. Integrate finite maxima by allowing a choice of the minorant on each piece of a measurable partition. Partitions from a countable generating algebra suffice by approximation in measure. For conditional inequalities also test the integrals on all sets in the generating algebra of the conditioning variables. Linear equations use a countable dense set of tests.

For a fixed compact subset, nonemptiness of its intersection with such a feasible set is measurable. Test each finite initial list by minimizing the maximum of the positive violations over that compact set, using a countable dense subset. Then use compactness. The same test gives measurability of a maximum of a continuous objective and allows its value to be imposed. Choose nested compact pieces by successive finite closed covers of diameter tending to zero, taking the first feasible piece each time. This gives a measurable selector.

<a id="subsection-an-analytic-staircase-a-bound-that-survives-shortening-the-second-list"></a>

### (viii) A bound that survives shortening the second list

A measurable choice of bounded functions in the weak-star ball has a jointly measurable representative. For instance use conditional means over increasing finite generating partitions in the function variables and their almost everywhere limit. This finishes [Lemma 17.2.2](#lemma-a-convex-constraint-on-the-remaining-list), including measurability in any earlier histories used as parameters. $\square$

Scale $a$ so $A+L\le\gamma$, treating zero data separately. For $0\le i\le n,\ 0\le j\le l$ define

$$
r_{ij}=P_i^X |h_{nj}|^2,\qquad B_{ij}=B(h_{ij},r_{ij}).
$$

 For fixed $j$, $r_{ij}$ is a martingale in $X$. For fixed $i$, $B_{ij}$ is a supermartingale in $Y$. To check the latter put $\Delta r=r_{ij}-r_{i,j-1}$ and $V=P_{i,j-1}|h_{nj}-h_{n,j-1}|^2$. Then

<a id="equation-an-analytic-staircase-a-bound-that-survives-shortening-the"></a>

$$
\begin{aligned}
      P_{i,j-1}\Delta r&=V,\\
      P_{i,j-1}|h_{ij}-h_{i,j-1}|^2&\le V,\\
      P_{i,j-1}|\Delta r|^2&\le 4V .
 \end{aligned}
\tag{17.2.13}
$$

 The first equality is the conditional square identity in $Y$, followed by averaging in $X$. The bounds use conditional Jensen and the Lipschitz bound two for the squared norm.

Indeed [(17.2.4)](#equation-an-analytic-staircase-a-convex-constraint-on-the-remaining) and [(17.2.13)](#equation-an-analytic-staircase-a-bound-that-survives-shortening-the) give

$$
P_{i,j-1}(B_{ij}-B_{i,j-1})
     \le\gamma\left(V+(r_{i,j-1}-5)V+2V\right)\le0 .
$$

 The strict convexity in both arguments of $B$ was used instead in [(17.2.10)](#equation-an-analytic-staircase-a-local-holomorphic-choice-through-every-2), for motion in $X$. The two roles of this function are the reason for using $r_{ij}$ in addition to $h_{ij}$.

<a id="subsection-an-analytic-staircase-advancing-one-step-in-the-first-list"></a>

### (ix) Advancing one step in the first list

If $D_{00}$ is empty use zero. Otherwise write $\tau_i=\max\{j:D_{ij}\text{ holds}\}$, with $-1$ for the empty set. The $\tau_i$ are nonincreasing. For $i\ge1$ the event that $\tau_i=-1$ depends only on $X$ through $i-1$. Otherwise $\tau_i$ is a stopping time in $Y$ given that same history in $X$. Indeed $\{\tau_i\ge j\}=D_{ij}$. Use no $X$ history for $i=0$.

We construct $u_i$, using $X$ through $i$ and all of $Y$, analytic in both lists, with ${\left\|u_i\right\|_{\infty}}\le1$. Require $P^X_{i-1}u_i=u_{i-1}$ for $i>0$. At every included pair in row $i$ require

<a id="equation-an-analytic-staircase-advancing-one-step-in-the-first"></a>

$$
P_j^Y u_i=a_{ij},\qquad
                  P_j^Y (1-|u_i|^2)^{-2}\le B_{ij}.
\tag{17.2.14}
$$

 It is enough to verify these at $\tau_i$ when it exists. Indeed averaging backwards in $Y$ uses the conditional means of the analytic array, the stopped supermartingale inequality for $B$, and the fact that the decision to take a step in $Y$ precedes that step. For the equality in [(17.2.14)](#equation-an-analytic-staircase-advancing-one-step-in-the-first) this is ordinary stopping of the prescribed martingale.

At $i=0$ use $u_0=a_{0,\tau_0}$. Stopping preserves analyticity in the list by the same predictability. Its size is at most $\gamma$, proving [(17.2.14)](#equation-an-analytic-staircase-advancing-one-step-in-the-first). At step $i>0$ keep $u_{i-1}$ unchanged on $\{\tau_i=-1\}$. Otherwise fix the earlier $X$ variables and the stopped $Y$ history through $j=\tau_i$. Apply [Lemma 17.2.2](#lemma-a-convex-constraint-on-the-remaining-list) with the remaining $Y$ list as $Z$, with center $u_{i-1}$, and with the following disk data in $\xi_i$:

$$
q=h_{ij},\qquad a=a_{ij},\qquad
            r=\text{the Poisson extension of } r_{ij}.
$$

<a id="subsection-an-analytic-staircase-why-the-two-analytic-conditions-hold"></a>

### (x) Why the two analytic conditions hold

The center values are $h_{i-1,j},a_{i-1,j},r_{i-1,j}$ respectively, using $D_{ij}\subset D_{i-1,j}$. Condition [(17.2.14)](#equation-an-analytic-staircase-advancing-one-step-in-the-first) at the preceding row gives exactly the center constraint in [(17.2.5)](#equation-an-analytic-staircase-a-convex-constraint-on-the-remaining-2). Condition [(17.2.2)](#equation-an-analytic-staircase-an-estimate-independent-of-the-staircase) after scaling supplies the hypothesis on the disk. The measurable choices in [Lemma 17.2.2](#lemma-a-convex-constraint-on-the-remaining-list) give $u_i$ with [(17.2.14)](#equation-an-analytic-staircase-advancing-one-step-in-the-first) at $j=\tau_i$ and with the required mean in $\xi_i$. This proves the induction estimates.

For analyticity in $X$, the new difference has zero mean and is analytic in $\xi_i$. The entire preceding history may occur in its coefficients. For analyticity in $Y$, write

$$
u_i=a_{i,\tau_i}+(u_i-a_{i,\tau_i})
                     \quad\text{when }\tau_i\ge0.
$$

 The first term is the stopped analytic array in $Y$. The second is analytic in the remaining $Y$'s with zero mean there. Each piece $\{\tau_i=j\}$ is known through $j$, so the arbitrary dependence on the first $j$ variables in the second term does not affect the positive last entry. The case $\tau_i=-1$ was unchanged and depends on no $Y$ variables in its decision.

Thus $u_n\in{\mathcal L}$, and $P_{ij}u_n=P_j^Y u_i=a_{ij}$ on $D_{ij}$. Undo the scaling to obtain [(17.2.3)](#equation-an-analytic-staircase-an-estimate-independent-of-the-staircase-2), with $C=1/\gamma$. $\square$

**Interpretation.** The bound on $h$ is required globally. The array $a$ may have different formulas at different locations, but [(17.2.2)](#equation-an-analytic-staircase-an-estimate-independent-of-the-staircase) requires one global analytic vector controlling all the relevant changes. A family of bounded values on an arbitrary staircase does not by itself give this estimate.

<a id="subsection-an-analytic-staircase-splitting-a-function-without-taking-a-power"></a>

### (xi) Splitting a function without taking a power

For a predictable up-set $U$ define

$$
\mathcal J_U=\{h\in{\mathcal L}:h_{ij}=0\ \text{off }U_{ij}
                         \text{ for every }i,j\}.
$$

 These are closed ideals by multiplicativity of partial means. The notation will also be used for bounded sequences of functions on such grids with varying finite lengths. All identities below hold with uniform constants on those sequences.

<a id="theorem-splitting-a-function-without-taking-a-power"></a>

#### Theorem 17.2.3.

 For any two predictable up-sets $U,V$,

<a id="equation-an-analytic-staircase-splitting-a-function-without-taking-a"></a>

$$
\mathcal J_{U\cap V}=\mathcal J_U\cap\mathcal J_V,\qquad
       \mathcal J_{U\cup V}=\mathcal J_U+\mathcal J_V.
\tag{17.2.15}
$$

 For the sum the two summands can be taken with norms bounded by an absolute constant times the norm of the given function.

Only the reverse inclusion for the sum needs proof. Let $h\in\mathcal J_{U\cup V}$ with ${\left\|h\right\|_{\infty}}\le1$. On $D=(U\cap V)^c$ set

$$
a_{ij}=\begin{cases}
                 h_{ij}&\text{on }U_{ij},\\
                 0&\text{elsewhere}.
                \end{cases}
$$

 On a step ending inside $U$ the previous position cannot have been in $V$. If it was outside $U$ as well, its $h$ value was zero. Thus the preceding value agrees with the center of the prescribed disk in every case. On a step ending outside $U$ the preceding value and the new value are both zero. The decision is known before the step. The array is analytic, and [(17.2.2)](#equation-an-analytic-staircase-an-estimate-independent-of-the-staircase) holds with $L=1$.

[Theorem 17.2.1](#theorem-an-estimate-independent-of-the-staircase) gives $u\in{\mathcal L}$ of bounded norm with these prescribed partial means. Every position outside $U$ is in $D$, so $u\in\mathcal J_U$. Likewise $h-u\in\mathcal J_V$. This proves [(17.2.15)](#equation-an-analytic-staircase-splitting-a-function-without-taking-a). $\square$

The regions may have arbitrarily many alternating minimal positions. The argument places no bound on their number.

<a id="subsection-an-analytic-staircase-moving-an-increasing-region-by-one-step"></a>

### (xii) Moving an increasing region by one step

Suppose $f\in\mathcal L^m$, $\delta\le |f_{ij}|\le1$, and suppose there are columns $b_i$ with

<a id="equation-an-analytic-staircase-moving-an-increasing-region-by-one"></a>

$$
f_{i l}b_i=1,\qquad {\left\|b_i\right\|_{\infty}}\le K,\qquad
     {\left\|f_{i l}-f_{i-1,l}\right\|_{\infty}}\le 1/(2K)\quad(i\ge1).
\tag{17.2.16}
$$

 Here $b_i$ uses $X$ only through $i$, with arbitrary dependence there, and is analytic in $Y$. Require the analogous hypotheses with the lists reversed. They hold for the small-step rows used below by the one-list inverse lemma in [§23.5(i)](trees-cuts-and-variation.md#subsection-stopping-rectangles-an-algebra-of-bounded-sequences).

Define $U^X_{ij}=U_{i-1,j}$ for $i>0$, empty for $i=0$. Define $U^Y$ analogously. These are predictable up-sets contained in $U$.

<a id="theorem-moving-an-increasing-region-by-one-step"></a>

#### Theorem 17.2.4.

 Under [(17.2.16)](#equation-an-analytic-staircase-moving-an-increasing-region-by-one),

<a id="equation-an-analytic-staircase-moving-an-increasing-region-by-one-2"></a>

$$
\mathcal J_U\subset f\mathcal L^m+\mathcal J_{U^X},\qquad
            \mathcal J_U\subset f\mathcal L^m+\mathcal J_{U^Y}.
\tag{17.2.17}
$$

 The decompositions have bounds depending only on $K$.

Given $g\in\mathcal J_U$, ${\left\|g\right\|_{\infty}}\le1$, use $D=(U^X)^c$. Write $b_{k,j}=P_j^Y b_k$. On $D$ prescribe

<a id="equation-an-analytic-staircase-moving-an-increasing-region-by-one-3"></a>

$$
a_{0j}=g_{0j}b_{0,j},\qquad
  a_{ij}=g_{ij}\frac{b_{i-1,j}}{f_{ij}b_{i-1,j}}\quad(i>0).
\tag{17.2.18}
$$

 The denominator is within $1/2$ of one by [(17.2.16)](#equation-an-analytic-staircase-moving-an-increasing-region-by-one), since $f_{i-1,j}b_{i-1,j}=1$. This holds on each relevant disk as well, by the maximum principle. The array is analytic in $Y$ by the formulas. At an included $X$-step $i>0$ we have $g_{i-1,j}=0$, so the new analytic disk in [(17.2.18)](#equation-an-analytic-staircase-moving-an-increasing-region-by-one-3) has center zero, as required.

<a id="subsection-an-analytic-staircase-the-choices-forced-by-a-character"></a>

### (xiii) The choices forced by a character

In each such $X$-disk the column $b_{i-1,j}$ is fixed. The difference of the values of [(17.2.18)](#equation-an-analytic-staircase-moving-an-increasing-region-by-one-3) at any two points is bounded by $2K|\Delta g|+4K^2|\Delta f|$. Apply [Theorem 17.2.1](#theorem-an-estimate-independent-of-the-staircase) with $h=(g,f)/\sqrt2$. Its extension $u$ satisfies $g-fu\in\mathcal J_{U^X}$ since $f_{ij}a_{ij}=g_{ij}$ on $D$. Interchanging the lists proves [(17.2.17)](#equation-an-analytic-staircase-moving-an-increasing-region-by-one-2). $\square$

Now take the unital Banach algebra ${\mathcal A}$ of all uniformly bounded sequences of elements of ${\mathcal L}$ on a sequence of grids. A region is a sequence of predictable regions, with no common complexity bound. Suppose $\chi$ is a character on ${\mathcal A}$. Say it *passes* $U$ if

$$
\chi(\mathcal J_U)\ne0 .
$$

 These choices form a prime filter. More explicitly,

- The whole grid is passed, the empty region is not, and enlarging a passed region preserves the property.

- $U\cap V$ is passed if and only if both are passed. For the nontrivial direction multiply witnesses in the two ideals.

- $U\cup V$ is passed if and only if at least one of $U,V$ is passed. This follows from the uniform sum in [(17.2.15)](#equation-an-analytic-staircase-splitting-a-function-without-taking-a).

If in addition $\chi(f)=0$ for a row satisfying [(17.2.16)](#equation-an-analytic-staircase-moving-an-increasing-region-by-one) uniformly in both directions, then [(17.2.17)](#equation-an-analytic-staircase-moving-an-increasing-region-by-one-2) gives

<a id="equation-an-analytic-staircase-the-choices-forced-by-a-character"></a>

$$
U\text{ passed}\ \Longleftrightarrow\
      U^X\text{ passed}\ \Longleftrightarrow\
      U^Y\text{ passed}.
\tag{17.2.19}
$$

 The equivalence can be iterated any fixed number of times.

A failure of the uniform bidisk corona assertion at length $m$ would give such an $f,\chi$ with the maximum size of each step of $f$ tending to zero along the sequence. For the reduction see the condition in [Definition 23.1.1](trees-cuts-and-variation.md#definition-the-affine-tree-test) and [§23.5(i)](trees-cuts-and-variation.md#subsection-stopping-rectangles-an-algebra-of-bounded-sequences) and [§23.5(ix)](trees-cuts-and-variation.md#subsection-stopping-rectangles-moving-in-one-list). One takes rows whose inverse costs tend to infinity and a character annihilating the resulting proper ideal.

<a id="subsection-an-analytic-staircase-all-increasing-regions-simultaneously"></a>

### (xiv) All increasing regions simultaneously

Consider the commutative $C^*$-algebra of all bounded arrays over the sequence of grids, with each entry measurable at its own pair of depths. Write its compact spectrum as $\Omega$. An array of events gives a clopen subset of $\Omega$ via its indicator. Use the same symbol for a region and its set. The map

$$
\Gamma:{\mathcal A}\longrightarrow C(\Omega),\qquad
                 \Gamma h=(h_{ij})_{ij}
$$

 is an isometric homomorphism. The spectrum accounts for limits over the sequence and for measurable functions modulo null sets.

For a character $\chi$ define

<a id="equation-an-analytic-staircase-all-increasing-regions-simultaneously"></a>

$$
\mathcal K_\chi=
      \bigcap_{U\ {\rm passed}} U
                \ \cap\!
      \bigcap_{V\ {\rm not\ passed}}(\Omega\setminus V).
\tag{17.2.20}
$$

 This compact set is nonempty. Each finite intersection has the form $U\setminus V$ with $U$ passed and $V$ not passed, by [§17.2(xiii)](#subsection-an-analytic-staircase-the-choices-forced-by-a-character). It is nonempty because $U\subset V$ would force $V$ to be passed.

<a id="theorem-all-increasing-regions-simultaneously"></a>

#### Theorem 17.2.5.

 For every character, whether or not it kills a corona row,

<a id="equation-an-analytic-staircase-all-increasing-regions-simultaneously-2"></a>

$$
|\chi(h)|\le \max_{\mathcal K_\chi}|\Gamma h|
                            \qquad(h\in{\mathcal A}).
\tag{17.2.21}
$$

 Consequently there is a Borel probability $\nu$ on $\mathcal K_\chi$ such that $\chi(h)=\int\Gamma h{\,d}\nu$ for all $h\in{\mathcal A}$.

**Proof.** Normalize ${\left\|h\right\|_{\infty}}\le1$. Fix $U,V$ as above and take $g\in\mathcal J_U$ with ${\left\|g\right\|_{\infty}}\le1,\ \chi(g)\ne0$. Suppose $0<b\le1$ bounds $|\Gamma h|$ on $U\setminus V$. On $D=V^c$ prescribe the analytic array

$$
a_{ij}=g_{ij}h_{ij}^p,\qquad p\ge1 .
$$

 Its modulus is bounded by $b^p$, since $g_{ij}$ vanishes off $U$.

<a id="subsection-an-analytic-staircase-a-bound-on-the-quotient-norm"></a>

### (xv) A bound on the quotient norm

On an included $X$-step outside $U$ the disk of $a$ vanishes identically. Inside $U$ the disk of $h$ has modulus bounded by $b$ throughout. This uses predictability of both $U$ and $V$ and the maximum principle. Between two points of that disk

$$
|\Delta a|\le b^p |\Delta g|
                                 +p b^{p-1}|\Delta h|.
$$

 Apply [Theorem 17.2.1](#theorem-an-estimate-independent-of-the-staircase) with controlling vector $(g,h)/\sqrt2$. It gives $u$ with

<a id="equation-an-analytic-staircase-a-bound-on-the-quotient-norm"></a>

$$
gh^p-u\in\mathcal J_V,\qquad {\left\|u\right\|_{\infty}}\le C' p b^{p-1}.
\tag{17.2.22}
$$

 In particular $|\chi(g)|\,|\chi(h)|^p\le C'p b^{p-1}$. Taking $p$-th roots and then the limit shows $|\chi(h)|\le b$. The same holds when the supremum is zero by decreasing $b$. Taking the infimum over the finite intersections proves [(17.2.21)](#equation-an-analytic-staircase-all-increasing-regions-simultaneously-2) by compactness.

Thus $\Gamma h|_{\mathcal K_\chi}\mapsto\chi(h)$ defines a unital contractive linear functional on this subalgebra. A norm-preserving extension to $C(\mathcal K_\chi)$ is positive, so the Riesz representation theorem gives $\nu$. $\square$

**An implication for histories.** For a stopping rectangle $R=(r,s)$ the region $U_R=\{i>r,\ j>s\}$ is a predictable up-set. On it consider any event $E$ known at that rectangle, meaning $E\cap\{R=(a,b)\}\in\mathcal F_{ab}$ for every $a,b$. The regions $U_R\cap E$ and $U_R\cap E^c$ are disjoint predictable up-sets with union $U_R$. If $U_R$ is passed then exactly one of these regions is passed. Therefore every point of $\mathcal K_\chi$ makes the same choice of $E$. This recovers the agreement on passed histories using [(17.2.15)](#equation-an-analytic-staircase-splitting-a-function-without-taking-a) alone.

<a id="subsection-an-analytic-staircase-what-a-single-coordinate-can-detect"></a>

### (xvi) What a single coordinate can detect

Suppose $\chi$ kills sequences supported at finitely many indices. This holds for the character obtained from the finite-cost rows in [§17.2(xiii)](#subsection-an-analytic-staircase-the-choices-forced-by-a-character). Say $h$ has vanishing steps if the largest essential norm of a successive change of its partial means in either direction tends to zero.

<a id="theorem-what-a-single-coordinate-can-detect"></a>

#### Theorem 17.2.6.

 For every scalar $h\in{\mathcal A}$ with vanishing steps,

<a id="equation-an-analytic-staircase-what-a-single-coordinate-can-detect"></a>

$$
\chi(h)\in\Gamma h(\mathcal K_\chi).
\tag{17.2.23}
$$

Subtract $\chi(h)$ and normalize ${\left\|h\right\|_{\infty}}\le1$. If [(17.2.23)](#equation-an-analytic-staircase-what-a-single-coordinate-can-detect) fails, compactness gives $U$ passed, $V$ not passed and $|h_{ij}|\ge\varepsilon>0$ on $U\setminus V$. We may discard finitely many components by adding them to $V$, keeping it unpassed. Thus the step sizes are at most $\varepsilon/4$. On each included disk of $D=V^c$ ending in $U$, the value of $h$ differs from its center by at most $\varepsilon/4$ by the maximum principle. Hence its modulus is at least $\varepsilon/2$ throughout.

Choose $g\in\mathcal J_U$ as in [§17.2(xiv)](#subsection-an-analytic-staircase-all-increasing-regions-simultaneously). Prescribe $a=g_{ij}/h_{ij}$ inside $U$ on $D$, and zero outside $U$ there. This is an analytic array. At an entry into $U$ the numerator has zero center and the denominator has nonzero center, so the means agree. Condition [(17.2.2)](#equation-an-analytic-staircase-an-estimate-independent-of-the-staircase) holds with $(g,h)/\sqrt2$ and a constant depending only on $\varepsilon$, by the difference formula for quotients. [Theorem 17.2.1](#theorem-an-estimate-independent-of-the-staircase) gives $u$ with $g-hu\in\mathcal J_V$. This contradicts $\chi(g)\ne0$ and $\chi(h)=0$. $\square$

For a hypothetical bad row $f$, each scalar linear combination of its entries thus vanishes somewhere on the same compact set $\mathcal K_\chi$, while the row has norm at least $\delta$ there. The point furnished by [(17.2.23)](#equation-an-analytic-staircase-what-a-single-coordinate-can-detect) may depend on the combination. Even the unit sphere in $\mathbb C^m$, $m\ge2$, meets every complex hyperplane through zero and supports a probability representing evaluation at zero on holomorphic polynomials. Excluding a joint obstruction for these particular histories would still be needed to settle the full problem.

<a id="subsection-an-analytic-staircase-a-sum-of-exterior-products"></a>

### (xvii) A sum of exterior products

There is a case where the common set in [(17.2.20)](#equation-an-analytic-staircase-all-increasing-regions-simultaneously) rules out a joint zero of the character. The following estimate also shows the type of variation that would be necessary in a counterexample. Return to a single finite grid and [(17.2.16)](#equation-an-analytic-staircase-moving-an-increasing-region-by-one), with $K\ge1$. Write $b_{ij}=P_j^Y b_i$ and define, for $i>0$,

$$
c_{ij}=\frac{b_{i-1,j}}{f_{ij}b_{i-1,j}},\qquad
   d_{ij}=b_{ij}\wedge c_{ij}.
$$

 The exterior square has its usual Hilbert norm. For a row $a$ write $\iota_a(v\wedge w)=(av)w-(aw)v$. This operator has norm at most $|a|$, as seen in unitary coordinates with $a=(|a|,0,\ldots,0)$. In particular $\iota_{f_{ij}}d_{ij}=c_{ij}-b_{ij}$.

Let $g\in{\mathcal L}$ be scalar with ${\left\|g\right\|_{\infty}}\le1$ and set

<a id="equation-an-analytic-staircase-a-sum-of-exterior-products"></a>

$$
T_{ij}=\sum_{k=1}^i g_{kj} d_{kj}.
\tag{17.2.24}
$$

 There is no analyticity assumption in $X$ on these sums. They are analytic martingales in $Y$, including the factors with denominators, by [(17.2.16)](#equation-an-analytic-staircase-moving-an-increasing-region-by-one).

<a id="theorem-a-sum-of-exterior-products"></a>

#### Theorem 17.2.7.

 On a predictable down-set $D$ suppose

$$
|T_{ij}|\le B_0 .
$$

 Then there is a column $u\in\mathcal L^m$ with

<a id="equation-an-analytic-staircase-a-sum-of-exterior-products-2"></a>

$$
g-fu\in\mathcal J_{D^c},\qquad
                   {\left\|u\right\|_{\infty}}\le C(K^2+B_0)
\tag{17.2.25}
$$

 for an absolute $C$. Neither the length of the sum nor the number of corners occurs in the bound. Cancellation in [(17.2.24)](#equation-an-analytic-staircase-a-sum-of-exterior-products) is permitted.

<a id="subsection-an-analytic-staircase-an-array-with-two-formulas"></a>

### (xviii) An array with two formulas

Define

<a id="equation-an-analytic-staircase-an-array-with-two-formulas"></a>

$$
a_{ij}=g_{ij} b_{ij}+\iota_{f_{ij}}T_{ij}.
\tag{17.2.26}
$$

 These values solve $f_{ij}a_{ij}=g_{ij}$, are bounded by $K+B_0$ on $D$ and form an analytic array in $Y$. For $i>0$ the same expression equals

<a id="equation-an-analytic-staircase-an-array-with-two-formulas-2"></a>

$$
a_{ij}=g_{ij} c_{ij}+\iota_{f_{ij}}T_{i-1,j}.
\tag{17.2.27}
$$

 Here $b_{i-1,j}$ and $T_{i-1,j}$ are known before the new $X$ step. Thus the right side of [(17.2.27)](#equation-an-analytic-staircase-an-array-with-two-formulas-2) is analytic in $\xi_i$ with mean [(17.2.26)](#equation-an-analytic-staircase-an-array-with-two-formulas) at the previous step. Between any two points in this disk,

$$
|\Delta a|\le 2K|\Delta g|+(4K^2+B_0)|\Delta f|
$$

 since the preceding position is in $D$. Use [Theorem 17.2.1](#theorem-an-estimate-independent-of-the-staircase) with controlling vector $(g,f)/\sqrt2$. This proves [(17.2.25)](#equation-an-analytic-staircase-a-sum-of-exterior-products-2). $\square$

**Where a counterexample must vary.** Take a sequence of such rows and a character as above. If $\chi(f)=0$, $U$ is passed and $V$ unpassed, then for *every* uniformly bounded family of choices [(17.2.16)](#equation-an-analytic-staircase-moving-an-increasing-region-by-one),

<a id="equation-an-analytic-staircase-an-array-with-two-formulas-3"></a>

$$
\sup_{(i,j)\notin V}\
        \sum_{\substack{1\le k\le i\\(k,j)\in U}}
                     |b_{kj}\wedge b_{k-1,j}|=+\infty .
\tag{17.2.28}
$$

 Here the supremum includes sequence indices and is essential over histories. Indeed take $g\in\mathcal J_U$ with $\chi(g)\ne0$, normalizing its norm to one. A finite bound in [(17.2.28)](#equation-an-analytic-staircase-an-array-with-two-formulas-3) gives twice that bound for [(17.2.24)](#equation-an-analytic-staircase-a-sum-of-exterior-products) on $D=V^c$, by [(17.2.16)](#equation-an-analytic-staircase-moving-an-increasing-region-by-one). Then [(17.2.25)](#equation-an-analytic-staircase-a-sum-of-exterior-products-2) gives $\chi(g)=0$, a contradiction. In fact [(17.2.24)](#equation-an-analytic-staircase-a-sum-of-exterior-products) itself must be unbounded for each such $g$. Both statements also hold with the lists reversed. Only the change of direction of $b$ enters [(17.2.28)](#equation-an-analytic-staircase-an-array-with-two-formulas-3).

<a id="subsection-an-analytic-staircase-identical-histories-in-the-second-list"></a>

### (xix) Identical histories in the second list

For rows with sufficiently small steps we can choose $b_{ij}$ by a single deterministic rule of the form

<a id="equation-an-analytic-staircase-identical-histories-in-the-second-list"></a>

$$
b_{ij}=\Phi_j(f_{i0},\ldots,f_{ij}).
\tag{17.2.29}
$$

 Use the one-list inverse method of [§23.5](trees-cuts-and-variation.md#section-stopping-rectangles), starting with $p_f=f^*/|f|^2$. At each new $Y$ step from $f$ to $F$ take $p_f/(F p_f)$ as preliminary inverse and apply formula [(18.1.4)](selection-composition-and-retractions.md#equation-holomorphic-selection-a-formula-with-a-prescribed-value-2). The formula depends only on the old row, the new row and the current column. The convex combination for an interior value can be chosen deterministically as well. For clarity a smooth choice and its stability are described in [§17.2(xx)](#subsection-an-analytic-staircase-a-smooth-rule-for-the-one-list-step). Use the same constants at every $X$ history.

A bounded analytic function of a list with zero terminal value on an event has zero earlier means on that event almost surely. In fact, given the preceding history, a nonzero bounded analytic function of the newest circle has boundary zero set of measure zero. Apply this fact successively, beginning at the terminal circle. Apply it componentwise to the difference of two rows in $Y$, with $X$ fixed. Consequently

<a id="equation-an-analytic-staircase-identical-histories-in-the-second-list-2"></a>

$$
f_{kj}=f_{k-1,j}\quad\Longrightarrow\quad
           b_{kj}=b_{k-1,j}\qquad\text{almost surely}.
\tag{17.2.30}
$$

 All the earlier inputs to [(17.2.29)](#equation-an-analytic-staircase-identical-histories-in-the-second-list) agree.

**A consequence.** For a bad character, every passed $U$ and unpassed $V$ must satisfy

<a id="equation-an-analytic-staircase-identical-histories-in-the-second-list-3"></a>

$$
\sup_{(i,j)\notin V}
  \#\{k:1\le k\le i,\ (k,j)\in U,\ f_{kj}\ne f_{k-1,j}\}
                    =+\infty .
\tag{17.2.31}
$$

 Indeed each nonzero summand in [(17.2.28)](#equation-an-analytic-staircase-an-array-with-two-formulas-3) costs at most $K^2$ and requires a change counted in [(17.2.31)](#equation-an-analytic-staircase-identical-histories-in-the-second-list-3). This excludes in particular a row constant along every included horizontal segment starting with the entrance step into $U$. The vertical assertion is identical.

<a id="subsection-an-analytic-staircase-a-smooth-rule-for-the-one-list-step"></a>

### (xx) A smooth rule for the one-list step

Use $s=|f|^2,\ p=f^*/s,\ R=M\sqrt{s(1+s)}$. Suppose the old column is $p+v$, with $fv=0,\ |v|\le R$. Take a new row $F=f+d,\ |d|\le\delta/4$ and put

<a id="equation-an-analytic-staircase-a-smooth-rule-for-the-one"></a>

$$
\begin{aligned}
   P&=p/(Fp),\qquad A=(Fp)v-(Fv)p,\\
   L(f,d,p+v)&=P+
             \left(\frac{1+F f^*}{1+s}+\frac{d v}{s R^2}\right)A .
 \end{aligned}
\tag{17.2.32}
$$

 On the boundary $|v|=R$ this is precisely that prescribed-value formula, because its first summand reduces to $P$ with this preliminary inverse. Take $M$ sufficiently large in terms of $\delta$ as in that result, using lower bound $\delta/2$ and preliminary inverse bound $2/\delta$. For interior $v$, [(17.2.32)](#equation-an-analytic-staircase-a-smooth-rule-for-the-one) is holomorphic in $v$ on each line in the kernel, so the same ball bound at $F$ holds by the maximum principle. For a single entry only $v=0$ occurs. Thus [(17.2.32)](#equation-an-analytic-staircase-a-smooth-rule-for-the-one) solves the new equation, has the old value when $d=0$ and gives a fixed bound $K=K(\delta)$ throughout the recursion. Require the step size also to be at most $1/(2K)$ as in [(17.2.16)](#equation-an-analytic-staircase-moving-an-increasing-region-by-one).

For $c=p+v$ consider $E(f,d,c)=L(f,d,c)-c$. The formula is smooth with bounded derivatives through order two on a neighborhood of the compact range under consideration, and $E(f,0,c)=0$, also without the equation $fc=1$. Thus for two triples with tildes distinguishing the second,

<a id="equation-an-analytic-staircase-a-smooth-rule-for-the-one-2"></a>

$$
\begin{aligned}
 |E(f,d,c)-E(\tilde f,\tilde d,\tilde c)|
  &\le C_\delta|d-\tilde d|\\
  &\quad+C_\delta(|d|+|\tilde d|)
              (|f-\tilde f|+|c-\tilde c|).
 \end{aligned}
\tag{17.2.33}
$$

 One can first vary $d$, then use the bounded derivatives of $E$ in $f,c$, of size $O_\delta(|d|)$. For separated $f,\tilde f$ use the size bound on $E$ itself.

<a id="subsection-an-analytic-staircase-a-bound-with-no-choice-of-inverses"></a>

### (xxi) A bound with no choice of inverses

Write $\Delta_X f_{kj}=f_{kj}-f_{k-1,j}$ and use $\Delta_Y$ analogously. At a pair $k>0,j\ge0$ put

<a id="equation-an-analytic-staircase-a-bound-with-no-choice-of"></a>

$$
\begin{aligned}
   l_{kj}&=\sum_{a=1}^j
         (|\Delta_Y f_{ka}|+|\Delta_Y f_{k-1,a}|),\\
   q_{kj}&=|\Delta_X f_{k0}|+
                      \sum_{a=1}^j|\Delta_X\Delta_Y f_{ka}| .
 \end{aligned}
\tag{17.2.34}
$$

 For the rule [(17.2.32)](#equation-an-analytic-staircase-a-smooth-rule-for-the-one),

<a id="equation-an-analytic-staircase-a-bound-with-no-choice-of-2"></a>

$$
|b_{kj}-b_{k-1,j}|
              \le C_\delta\exp(C_\delta l_{kj})\,q_{kj}.
\tag{17.2.35}
$$

 Indeed $|\Delta_X f_{ka}|\le q_{kj}$ for $0\le a\le j$ and the difference of the initial columns is bounded by $C_\delta q_{kj}$. At step $a$ use [(17.2.33)](#equation-an-analytic-staircase-a-smooth-rule-for-the-one-2). The previous difference is multiplied by at most $1+C_\delta\Delta_Y l_{ka}$. The added term is bounded by $C_\delta(|\Delta_X\Delta_Y f_{ka}|+q_{kj}\Delta_Y l_{ka})$. Iterating and absorbing $1+l_{kj}$ into the exponential proves [(17.2.35)](#equation-an-analytic-staircase-a-bound-with-no-choice-of-2).

By [(17.2.28)](#equation-an-analytic-staircase-an-array-with-two-formulas-3), [(17.2.30)](#equation-an-analytic-staircase-identical-histories-in-the-second-list-2) and [(17.2.35)](#equation-an-analytic-staircase-a-bound-with-no-choice-of-2), for each passed $U$ and unpassed $V$ the following supremum must be infinite with a fixed $C_\delta$ as in [(17.2.35)](#equation-an-analytic-staircase-a-bound-with-no-choice-of-2).

<a id="equation-an-analytic-staircase-a-bound-with-no-choice-of-3"></a>

$$
\sup_{(i,j)\notin V}
   \sum_{\substack{1\le k\le i\\(k,j)\in U}}
       \min\{1,\exp(C_\delta l_{kj})q_{kj}\}.
\tag{17.2.36}
$$

 One can also restrict the sum to $\Delta_X f_{kj}\ne0$. In interpreting [(17.2.36)](#equation-an-analytic-staircase-a-bound-with-no-choice-of-3) take the essential supremum, including all components, as in [(17.2.28)](#equation-an-analytic-staircase-an-array-with-two-formulas-3).

These restrictions permit arbitrarily many small changes when their combined effect is finite. The given bounds on the row do not supply a bound for [(17.2.36)](#equation-an-analytic-staircase-a-bound-with-no-choice-of-3) or for [(17.2.24)](#equation-an-analytic-staircase-a-sum-of-exterior-products) by this argument. A proof that rules out the simultaneous obstructions in both directions is still missing.

<a id="section-a-hyperbolic-strip"></a>

## 17.3. A hyperbolic strip

Constrain the product $k\ell$ of every nonconstant Taylor index to $[R,BR]$. In [Theorem 17.3.1](#theorem-uniform-inversion-on-a-hyperbolic-strip) the inverse bound depends on the relative width $B$ and the row parameters. The strip may cross arbitrarily many bands in either coordinate.

Put $A={H^\infty}(\mathbb D^2)$ and use Euclidean norms. The full problem asks for a bounded analytic column $G$ solving $FG=1$ for every finite row in $A$ with $\inf_{\mathbb D^2}|F|>0$. We give a proof for a restricted class.

<a id="theorem-uniform-inversion-on-a-hyperbolic-strip"></a>

#### Theorem 17.3.1. Uniform inversion on a hyperbolic strip

 Fix $m\ge1,\ \delta>0,\ B\ge1$. Suppose $F\in A^m,\ \delta\le |F|\le1$ and, for some $R\ge1$, all nonconstant Taylor indices $(k,l)$ satisfy

$$
R\le k l\le B R .
$$

 Then there is a solution satisfying

$$
\boxed{\quad{\left\|G\right\|_{\infty}}\le C(m,\delta,B).\quad}
$$

 There is no dependence on $R$ or on the number of bands of powers of $z$ that occur.

<a id="theorem-exact-decomposition-in-a-hyperbolic-strip"></a>

#### Theorem 17.3.2. Exact decomposition in a hyperbolic strip

 Put $n=\lceil\log_2(BR)\rceil$ and $p_i=2^i,\ q_i=2^{n-i}$ for $0\le i\le n$. If ${\left\|h\right\|_{\infty}}\le1$ and *all* Taylor indices of the scalar $h$ satisfy the strip condition above, there are analytic polynomials $g_i$ such that

<a id="equation-a-hyperbolic-strip"></a>

$$
\boxed{\quad h=\sum_{i=0}^n
          z^{\lceil c p_i\rceil}w^{\lceil c q_i\rceil}g_i,\qquad
                 \sup_{\mathbb D^2}\sum_i |g_i|\le C .\quad}
\tag{17.3.1}
$$

 Here $c>0,C<\infty$ depend only on $B$. In particular this gives equality in the interpolation problem in [§17.4](#section-interpolation-on-a-hyperbolic-strip).

[§17.3(xxvi)](#subsection-a-hyperbolic-strip-several-functions-and-a-common-lower-bound)–[§17.3(xxxi)](#subsection-a-hyperbolic-strip-choosing-the-two-radii-independently) give the deduction of [Theorem 17.3.1](#theorem-uniform-inversion-on-a-hyperbolic-strip), also allowing finitely many strips and separated products with individual norm bounds. The general problem remains open in this argument.

<a id="subsection-a-hyperbolic-strip-three-parts-of-the-proof"></a>

### (i) Three parts of the proof

The connection to [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices) is through the use of coordinate powers. Their nonzero levels allow uniform interpolation and application of the disk theorem. This gives a dichotomy for those powers at any character witnessing failure of the uniform bound. We recall that argument at the end to make the proof self-contained apart from standard results and the disk corona theorem.

**The decomposition.** Write $h=\sum D_i$ by smooth frequency cutoffs, so each $D_i$ has frequencies comparable to $(p_i,q_i)$. We insert two products of factors in each term, one using indices after $i$ and one using indices before $i$. The terms removed by this procedure can be grouped into consecutive sums of the original $D_i$'s. To bound them we need a bound for the total variation of each product.

**A test by measures.** Convex separation reduces the construction to an integral of $\sum_i |D_i|$ with different measures at the different indices. Each measure is dominated by two others. One family is increasing in $i$, the other decreasing. Each has a small complex correction satisfying a Fourier condition. A crucial choice is to impose only a lower bound on the second frequency of the first factors. This gives analytic functions in the second variable in the dual test.

**Changes of two coordinates.** One consequence of this analyticity is that on rectangles of the relevant sizes, the first measure has enough mass in short horizontal subintervals, apart from errors of bounded total mass. The second measure has the corresponding property for vertical subintervals. We prove this by comparing a concave functional at different resolutions.

We then couple the two measures locally. At well separated indices the couplings can be applied successively to one common measure. We test $h$ on the final first coordinate and the initial second coordinate. Changing the coupling at a single index detects a mixed difference of $h$. Prescribing several moments exactly controls the effects on distant bands.

<a id="subsection-a-hyperbolic-strip-the-fourier-conditions-on-the-measures"></a>

### (ii) The Fourier conditions on the measures

Use the torus of period one with normalized measure and characters $\mathrm e^{2\pi i(kx+ly)}=z^kw^l$. For a smooth real even $\chi$ equal to 1 through $1/2$ and zero from 1 onward on the positive axis, let

$$
\widehat{D}_i(k,l)=
      \left(\chi(k/(2p_i))-\chi(k/p_i)\right){\widehat{h}}(k,l).
$$

 The $D_i$'s sum to $h$. Each consecutive sum has norm bounded by $C$, by periodizing the Schwartz kernels of the two endpoint cutoffs. For some $0<a<1<b$ depending only on $B$, their supports satisfy

<a id="equation-a-hyperbolic-strip-the-fourier-conditions-on-the-measures"></a>

$$
a p_i\le k\le b p_i,\qquad a q_i\le l\le b q_i.
\tag{17.3.2}
$$

 Indeed $p_i/2<k<2p_i$ and $q_i/(4B)\le l\le 2 q_i$ on the support.

Fix $0<\sigma<a/100$. Write $\mathcal X_i$ for the space of trigonometric polynomials supported in

<a id="equation-a-hyperbolic-strip-the-fourier-conditions-on-the-measures-2"></a>

$$
k\ge\sigma p_i,\qquad l\ge-\sigma q_i.
\tag{17.3.3}
$$

 Use $\mathcal Y_i$ for the reversed condition $l\ge\sigma q_i,\ k\ge-\sigma p_i$. Use the bilinear pairing $\int V{\,d}\nu$ to define annihilation.

<a id="lemma-measure-lemma"></a>

#### Lemma 17.3.3. Measure lemma

 Suppose that the positive measures $X_i,Y_i$ on the torus have mass at most one, $X_i$ increasing and $Y_i$ decreasing. Suppose there are complex measures $N_i$ annihilating $\mathcal X_i$ and $N'_i$ annihilating $\mathcal Y_i$, with

<a id="equation-a-hyperbolic-strip-the-fourier-conditions-on-the-measures-3"></a>

$$
\begin{array}{ll}
 |N_i|\le 2X_i, & |N_i-X_i|\le \kappa_0 X_i+E_i,\\
 |N'_i|\le 2Y_i,& |N'_i-Y_i|\le \kappa_0 Y_i+E'_i
 \end{array}
\tag{17.3.4}
$$

 for positive measures $E_i,E'_i$. For sufficiently small fixed $\kappa_0>0$,

<a id="equation-a-hyperbolic-strip-the-fourier-conditions-on-the-measures-4"></a>

$$
\sum_i\int |D_i|{\,d}(X_i\wedge Y_i)
       \le C{\mathcal B},\qquad
       {\mathcal B}=1+\sum_i\left({\left\|E_i\right\|}+{\left\|E'_i\right\|}\right).
\tag{17.3.5}
$$

 Here $\wedge$ takes the lesser density against any common dominating measure. Constants may depend on $a,b,\sigma,\chi$.

<a id="subsection-a-hyperbolic-strip-bounds-on-all-suffixes-and-prefixes"></a>

### (iii) Bounds on all suffixes and prefixes

Assume [(17.3.5)](#equation-a-hyperbolic-strip-the-fourier-conditions-on-the-measures-4). For constants $0<c_0,c_1<1$ and $C_0<\infty$ we can find $U_i\in 1+\mathcal X_i,\ V_i\in 1+\mathcal Y_i$ and continuous functions $a_i,b_i\ge0,\ a_i+b_i=|D_i|$ with

<a id="equation-a-hyperbolic-strip-bounds-on-all-suffixes-and-prefixes"></a>

$$
\begin{aligned}
 \sum_{i\ge s}\left(|U_i|+c_0|U_i-1|-1+c_1 a_i\right)&<C_0,\\
 \sum_{i\le s}\left(|V_i|+c_0|V_i-1|-1+c_1 b_i\right)&<C_0
 \end{aligned}
\tag{17.3.6}
$$

 at every point for every $s$.

Otherwise separate the convex set of vectors of continuous majorants of the left sides from the open set with all entries strictly below $C_0$. The separating functional is positive by upward closure. It is given by positive measures $\mu_s,\nu_s$, of combined mass one, with paired value at least $C_0$ on every such vector. Put $X_i=\sum_{s\le i}\mu_s,\ Y_i=\sum_{s\ge i}\nu_s$. Taking the infimum over the splits gives exactly

$$
c_1\sum_i\int |D_i|{\,d}(X_i\wedge Y_i).
$$

 Indeed one can approximate the indicator of the preferred choice by continuous functions between zero and one in $L^1(X_i+Y_i)$.

For the infimum over $U_i$, apply Hahn–Banach to the distance from $(1,0)$ to the space of $(P,P)$, $P\in\mathcal X_i$, in the norm $\int(|u|+c_0|v|){\,d} X_i$. There are measurable $s_i,t_i$ of moduli at most $1,c_0$ respectively, with $(s_i+t_i)X_i$ annihilating $\mathcal X_i$. Including the subtracted 1, the infimum is

$$
-\Delta_i,\qquad \Delta_i=\int(1-{\operatorname{Re}} s_i){\,d} X_i\ge0 .
$$

 The statement includes distance zero by taking zero dual functions. The $V_i$ give corresponding numbers $\Delta'_i$.

<a id="subsection-a-hyperbolic-strip-why-one-endpoint-is-enough"></a>

### (iv) Why one endpoint is enough

Take $c_0=\kappa_0/2$ with $0<\kappa_0<1/2$. Since $|1-s_i|^2\le2(1-{\operatorname{Re}} s_i)$, [(17.3.4)](#equation-a-hyperbolic-strip-the-fourier-conditions-on-the-measures-3) holds with $N_i=(s_i+t_i)X_i$ and $E_i=(C/\kappa_0)(1-{\operatorname{Re}} s_i)X_i$, and likewise for the reversed list. Using [(17.3.5)](#equation-a-hyperbolic-strip-the-fourier-conditions-on-the-measures-4), the infimum of the whole pairing is at most

$$
c_1 C\left(1+(C'/\kappa_0)\sum(\Delta_i+\Delta'_i)\right)
                                             -\sum(\Delta_i+\Delta'_i).
$$

 Choose $c_1$ so small that the coefficient of the sum is negative and then choose $C_0$ larger than the constant term. This contradicts separation and proves [(17.3.6)](#equation-a-hyperbolic-strip-bounds-on-all-suffixes-and-prefixes).

Put

$$
A_i=\prod_{k>i}U_k,\quad T_i=\prod_{l<i}V_l,\qquad
 C_i=(1-U_i)A_i,\quad L_i=(1-V_i)T_i .
$$

 We claim

<a id="equation-a-hyperbolic-strip-why-one-endpoint-is-enough"></a>

$$
|A_i|+|T_i|\le C,\qquad
         \sum_i \left(|C_i|+|L_i|+|D_i A_i T_i|\right)\le C .
\tag{17.3.7}
$$

 For the first product let $u_i=|1-U_i|+a_i$ and $H_i=\sum_{k>i}u_k$. By [(17.3.6)](#equation-a-hyperbolic-strip-bounds-on-all-suffixes-and-prefixes) and $\log t\le t-1$,

$$
|A_i|\le \exp(C_0-c H_i),\qquad c=\min(c_0,c_1).
$$

 Moreover $u_i\le (C_0+1+H_i)/c$, since the summand in [(17.3.6)](#equation-a-hyperbolic-strip-bounds-on-all-suffixes-and-prefixes) is at least $c u_i-1$ and the later summands are bounded below by $-u_k$. Therefore

$$
u_i e^{-c H_i}
       \le C e^{-c H_i/2}\min(1,u_i)
       \le C'\int_{H_i}^{H_i+u_i}e^{-ct/2}{\,d} t .
$$

 These intervals have disjoint interiors. This proves $\sum (|C_i|+a_i|A_i|)\le C$. The reversed argument gives $\sum (|L_i|+b_i|T_i|)\le C$ and proves [(17.3.7)](#equation-a-hyperbolic-strip-why-one-endpoint-is-enough).

<a id="subsection-a-hyperbolic-strip-the-four-sums"></a>

### (v) The four sums

Using $1-A_i=\sum_{k>i} C_k$ and $1-T_i=\sum_{l<i} L_l$, expand to get

<a id="equation-a-hyperbolic-strip-the-four-sums"></a>

$$
\begin{aligned}
 h={}&\sum_i D_i A_i T_i
     +\sum_k C_k\sum_{i<k}D_i+\sum_l L_l\sum_{i>l}D_i\\
    &\hspace{9mm}-\sum_{l+1<k} C_k L_l\sum_{l<i<k}D_i .
 \end{aligned}
\tag{17.3.8}
$$

 The sum of the moduli in the four outer sums is bounded by [(17.3.7)](#equation-a-hyperbolic-strip-why-one-endpoint-is-enough) and the common bound on consecutive sums of $D_i$.

Summing geometric series in [(17.3.3)](#equation-a-hyperbolic-strip-the-fourier-conditions-on-the-measures-2) gives the following lower bounds on the frequencies.

$$
\begin{array}{c|cc}
      &z&w\\ \hline
  A_i&0&-\sigma q_i\\
  T_i&-\sigma p_i&0\\
  C_k&\sigma p_k&-2\sigma q_k\\
  L_l&-2\sigma p_l&\sigma q_l .
 \end{array}
$$

 Assign the first sum to $i$, the second to $k$ and the third to $l$. Each resulting term has lower bounds at least $c(p_j,q_j)$ at the assigned index $j$, with $c=\sigma/2$, using [(17.3.2)](#equation-a-hyperbolic-strip-the-fourier-conditions-on-the-measures). For example in the second sum the prefix starts at $2a q_k$ in $w$.

Assign the fourth sum to $k$. Since $p_k\ge4p_l$, $\sigma p_k-2\sigma p_l\ge\sigma p_k/2$, and the intervening sum also starts at $2a q_k$ in $w$. Thus all terms are analytic polynomials. Group and divide by the monomial at the assigned index. The absolute sum bound on the torus persists after division and extends inside by the maximum principle for the sum norm. This proves [Theorem 17.3.2](#theorem-exact-decomposition-in-a-hyperbolic-strip) assuming the measure lemma. $\square$

**The task remaining.** We prove [(17.3.5)](#equation-a-hyperbolic-strip-the-fourier-conditions-on-the-measures-4) next. The first stage concerns only one of the families in [(17.3.4)](#equation-a-hyperbolic-strip-the-fourier-conditions-on-the-measures-3) and does not use $h$.

<a id="subsection-a-hyperbolic-strip-averages-in-the-second-coordinate"></a>

### (vi) Averages in the second coordinate

It suffices in [(17.3.5)](#equation-a-hyperbolic-strip-the-fourier-conditions-on-the-measures-4) to treat smooth densities, by convolving all measures with a common smooth approximate identity. The convolution of $X_i\wedge Y_i$ is dominated by the minimum of the convolutions. All Fourier and order conditions persist, and $|D_i|$ is continuous. Below we freely use the same symbol for a measure and its density.

For an interval $J$ and nonnegative $u$ on it, put $A_J(u)=\operatorname{avg}_J\sqrt u$. We need a concave substitute for $A_J(u)^2$ that is Lipschitz in $L^1$. Fix $\epsilon=1/8$ and let

$$
\begin{aligned}
   f(v,t)&=\begin{cases}
    2\sqrt{vt}-t,&v\ge\epsilon^2 t,\\
    v/\epsilon-(1-\epsilon)t,&v\le\epsilon^2 t ,
             \end{cases}\quad (v,t\ge0),\\
   B_J(u)&=\sup_{t\ge0}\operatorname{avg}_J f(u,t).
 \end{aligned}
$$

 The second formula for $f$ extends the first by a tangent line in $v$. The function is jointly concave as the perspective $t f(v/t,1)$ of a concave function with the continuous extension at $t=0$. Hence $B_J$ is concave by taking convex combinations of the choices of $t$. It is increasing in $u$, with

<a id="equation-a-hyperbolic-strip-averages-in-the-second-coordinate"></a>

$$
|B_J(u)-B_J(v)|\le 8\operatorname{avg}_J|u-v|,\qquad
         A_J(u)^2\le B_J(u)\le (1-\epsilon)^{-1} A_J(u)^2.
\tag{17.3.9}
$$

 For the last two bounds maximize the averages of $2\sqrt{ut}-t$ and $2\sqrt{ut}-(1-\epsilon)t$, which bound $f$ from below and above.

A maximizing $t$ exists. Writing $A=A_J(u)$, the upper comparison and $B_J\ge A^2$ show

$$
A/2\le\sqrt t\le 3 A .
$$

 This includes $A=0$. We use a common maximizing parameter on a large interval and compare to the individual choices on its subintervals.

<a id="subsection-a-hyperbolic-strip-a-large-interval-and-its-smaller-pieces"></a>

### (vii) A large interval and its smaller pieces

Partition an interval $P$ into intervals $L$. With $t$ maximizing for $P$, if $A_L(u)\le A_P(u)/16$ then

$$
\operatorname{avg}_L f(u,t)\le 2\sqrt t A_L(u)-(1-\epsilon)t
                                   \le -c A_P(u)^2 .
$$

 Subtract from the separate suprema. We have

<a id="equation-a-hyperbolic-strip-a-large-interval-and-its-smaller"></a>

$$
\sum_{L:\ A_L\le A_P/16}|L| A_P^2
          \le C\left(\sum_L |L| B_L(u)-|P|B_P(u)\right).
\tag{17.3.10}
$$

 In particular the right side is nonnegative for every such partition.

Use a fixed translated dyadic grid in $y$, and write $\mathcal B_v(u)=\int\sum_{J:\,\mathrm{depth}\ v}  |J|B_J(u(x,\cdot)){\,d} x$, with depth zero for $v\le0$. The integral is over the first circle. Let $\mathsf P_t$ denote the circle Poisson operator of radius $\exp(-2\pi t)$, $t>0$. For a consecutive list of indices $i$, take

$$
u_i=\mathsf P^x_{2^{-j}} X_s,\qquad
               j=i+d,\quad s=i-D,\quad v_i=v_0-i ,
$$

 where $d,D,v_0$ are fixed integers, $j\ge0,\ 0\le s\le n$. For every integer $e\ge1$,

<a id="equation-a-hyperbolic-strip-a-large-interval-and-its-smaller-2"></a>

$$
\sum_i \left(\mathcal B_{v_i}(u_i)
                  -\mathcal B_{v_i-e}(u_i)\right)\le C e .
\tag{17.3.11}
$$

 Indeed $\mathcal B_v$ is bounded by 8 here and increases under Poisson averaging in $x$ by concavity. For $i+e$ still on the list, average $u_{i+e}$ in $x$ to the smoothing parameter $2^{-j}$ using the semigroup. The result differs from $u_i$ in $L^1$ by ${\left\|X_{s+e}-X_s\right\|}$. Hence by [(17.3.9)](#equation-a-hyperbolic-strip-averages-in-the-second-coordinate)

$$
\mathcal B_{v_i-e}(u_i)
       \ge \mathcal B_{v_{i+e}}(u_{i+e})-8{\left\|X_{s+e}-X_s\right\|}.
$$

 The sum of these last norms is at most $e$ by monotonicity. Telescoping gives [(17.3.11)](#equation-a-hyperbolic-strip-a-large-interval-and-its-smaller-2).

<a id="subsection-a-hyperbolic-strip-small-intervals-with-large-neighboring-means"></a>

### (viii) Small intervals with large neighboring means

Keep $u_i$ as above. At each index let $K$ run over arcs of a common length $l_i=2^{i-v_0}\le1$, with bounded overlap, allowing repetitions counted in the overlap. Write $2^t K$ for concentric dilation, capped at the circle. For every integer $t\ge0$ we have

<a id="equation-a-hyperbolic-strip-small-intervals-with-large-neighboring-means"></a>

$$
\sum_i\int\sum_K |K|
    {\left( A_{2^{t+2}K}(u_i)^2
                         -C\operatorname{avg}_{3K}u_i\right)_{\!+}}{\,d} x \le C'(1+t).
\tag{17.3.12}
$$

 The means here and below are in $y$, at the indicated $x$. Constants may depend on the overlap bound.

To prove this, use the three translated dyadic grids with origins $0,1/3,2/3$. At a given positive depth their endpoints alternate with spacing one third the cell length. Thus some such grid has a cell $P$ containing $2^{t+2}K$ of length at most $C|2^{t+2}K|$, using the whole circle if necessary. Take its depth to be $\max(v_0-i-t-5,0)$. In that grid take a cell $L$ at depth $v_0-i+2$ containing the center of $K$, so $L\subset K$. We have

$$
A_{2^{t+2}K}\le C A_P,\qquad
                    A_L^2\le C\operatorname{avg}_{3K}u_i .
$$

 If $A_L>A_P/16$, the positive part in [(17.3.12)](#equation-a-hyperbolic-strip-small-intervals-with-large-neighboring-means) vanishes for a sufficiently large constant. Otherwise bound its contribution by $C|L|A_P^2$.

Each $L$ is used with bounded multiplicity since it lies in all the $K$'s assigned to it. Apply [(17.3.10)](#equation-a-hyperbolic-strip-a-large-interval-and-its-smaller) in each $P$ to all its cells of the finer depth, and then [(17.3.11)](#equation-a-hyperbolic-strip-a-large-interval-and-its-smaller-2) with $e=t+7$, for each of the three grids. This proves [(17.3.12)](#equation-a-hyperbolic-strip-small-intervals-with-large-neighboring-means). $\square$

This estimate will account for the portion of a Poisson integral coming from points outside a prescribed interval. In particular it uses the order of the $X_s$ before averaging in either variable.

<a id="subsection-a-hyperbolic-strip-a-function-with-a-large-initial-zero"></a>

### (ix) A function with a large initial zero

Suppose for each fixed $x$ a smooth complex function $g_i(x,y)$ is analytic in $y$ with Fourier indices at least $Q_i\ge1$, and $|g_i|\le u_i$. Keep the intervals of [(17.3.12)](#equation-a-hyperbolic-strip-small-intervals-with-large-neighboring-means). For each $K$ let $\zeta_K$ be Lipschitz, supported in $K$, with ${\left\|\zeta'_K\right\|_{\infty}}\le C/l_i$. For any $\eta>0$, provided $Q_i l_i\ge C_\eta$,

<a id="equation-a-hyperbolic-strip-a-function-with-a-large-initial"></a>

$$
\sum_i\int\sum_K
   {\left({\left|\int\zeta_K g_i{\,d} y\right|}-\eta\int_{3K}u_i{\,d} y\right)_{\!+}}
                                                     {\,d} x\le C_\eta'.
\tag{17.3.13}
$$

 The bound is independent of the offsets $d,D,v_0$. It also holds if $u_i$ on the right of the domination of $|g_i|$ is multiplied by a fixed constant, with adjusted constants in [(17.3.13)](#equation-a-hyperbolic-strip-a-function-with-a-large-initial).

**Proof.** Suppress $x,i$ and put $l=|K|,\ Q=Q_i$. At height $s>0$ in the upper half-plane, by subharmonicity of the square root of the modulus after removing the initial zero, we have

$$
|g(y+is)|\le e^{-2\pi Q s}(\mathsf P_s\sqrt u)^2(y).
$$

 Here $Q$ may be taken integer. The extension is periodic in $y$. Integrate the vertical derivative from zero to infinity. The value there tends uniformly to zero, and integration by parts in $y$ gives

<a id="equation-a-hyperbolic-strip-a-function-with-a-large-initial-2"></a>

$$
{\left|\int\zeta_K g{\,d} y\right|}
    \le \frac{C}{l}\int_0^\infty e^{-2\pi Q s}
                           \int_K(\mathsf P_s\sqrt u)^2{\,d} y{\,d} s .
\tag{17.3.14}
$$

 The part of $\sqrt u$ supported in $3K$ contributes at most $C (Ql)^{-1}\int_{3K}u$ by the $L^2$ contraction, using twice the sum of the two squares.

<a id="subsection-a-hyperbolic-strip-paying-for-the-part-outside-the-interval"></a>

### (x) Paying for the part outside the interval

For $y\in K$, the part outside $3K$ satisfies

$$
\mathsf P_s(\mathbf1_{(3K)^c}\sqrt u)(y)
       \le C\frac{s}{l}\sum_{t\ge0} 2^{-t} A_{2^{t+2}K}(u).
$$

 Indeed at distances comparable to $2^t l$ from $y$ use the bound $Cs/(2^t l)^2$ on the Poisson kernel. One may use rings about the center of $K$, since outside $3K$ the distances are comparable. The bound on the kernel holds also for $s\ge1$. Cauchy–Schwarz and [(17.3.14)](#equation-a-hyperbolic-strip-a-function-with-a-large-initial-2) give the additional term

$$
\frac{C |K|}{(Q l)^3}\sum_{t\ge0}2^{-t}
                                       A_{2^{t+2}K}(u)^2 .
$$

 Replace each square by $C\operatorname{avg}_{3K}u$ plus its excess in [(17.3.12)](#equation-a-hyperbolic-strip-small-intervals-with-large-neighboring-means). With $Ql$ large enough the terms involving $\int_{3K}u$ are covered by the term with $\eta$ in [(17.3.13)](#equation-a-hyperbolic-strip-a-function-with-a-large-initial). The other terms sum by [(17.3.12)](#equation-a-hyperbolic-strip-small-intervals-with-large-neighboring-means) and $\sum_{t\ge0}2^{-t}(1+t)<\infty$. This proves [(17.3.13)](#equation-a-hyperbolic-strip-a-function-with-a-large-initial). $\square$

**How [(17.3.3)](#equation-a-hyperbolic-strip-the-fourier-conditions-on-the-measures-2) enters.** If $\phi$ has only positive frequencies at least $\sigma p_s$, the smooth function

<a id="equation-a-hyperbolic-strip-paying-for-the-part-outside-the"></a>

$$
g(\xi,y)=\int\phi(x-\xi)N_s(x,y){\,d} x
\tag{17.3.15}
$$

 has only $y$ frequencies strictly above $\sigma q_s$. Indeed testing it with $\mathrm e^{2\pi i l y}$ for integer $l\ge-\sigma q_s$ gives zero by [(17.3.3)](#equation-a-hyperbolic-strip-the-fourier-conditions-on-the-measures-2) and uniform approximation in $x$. In the application $|\phi|\le C\mathsf P_{2^{-j}}$, identifying the operator with its kernel. Thus $|g|\le 2C u_i$ for $s=i-D,\ j=i+d$.

A two-sided bound on $l$ in [(17.3.3)](#equation-a-hyperbolic-strip-the-fourier-conditions-on-the-measures-2) would leave possible negative frequencies of large absolute value in [(17.3.15)](#equation-a-hyperbolic-strip-paying-for-the-part-outside-the). The argument by subharmonicity needs the one-sided bound.

<a id="subsection-a-hyperbolic-strip-the-comparison-to-be-proved"></a>

### (xi) The comparison to be proved

In $y$ at index $i$, take a translated grid of intervals $J$ of length $h_i=2^{i-v_0}\le1$. Let $H_J$ be 1 on $J$, decreasing linearly to zero on either side by distance $h_i$, and zero beyond, using circle distance to $J$. It is supported on $3J$. For $h_i=1$ take $H_J=1$.

Let $\psi$ be even, nonnegative and smooth on the line, supported in $[-2,2]$, with integral one and bounded below by $c>0$ on $[-1,1]$. For $j\ge1$ let $\psi_j$ be the periodization of $2^j\psi(2^j x)$, and put $\psi_0=1$. For fixed $i,J$ and center $\xi$ put

$$
\begin{aligned}
     A_j&=\int\psi_j(x-\xi)H_J(y){\,d} X_i(x,y),\\
     M_j&=\max_{0\le k\le j}\lambda^{j-k} A_k,\quad
                                        \lambda=2^{-1/2}.
 \end{aligned}
$$

 These $A_j$ denote local averages only in this section. We will use

<a id="equation-a-hyperbolic-strip-the-comparison-to-be-proved"></a>

$$
\int \mathsf P_{2^{-j}}(x-\xi)H_J(y){\,d} X_i
                     \le C\sum_{k=0}^j 2^{k-j} A_k\le C' M_j .
\tag{17.3.16}
$$

 For the first bound use the dyadic rings of the Poisson kernel and the lower bounds on the respective $\psi_k$.

**Comparison.** For any fixed integer $d$, set $j=i+d$ and assume $v_0\le n$. For a sufficiently small absolute $\eta_0>0$, we have

<a id="equation-a-hyperbolic-strip-the-comparison-to-be-proved-2"></a>

$$
\sum_{i:\, j\ge1}\int\sum_J
       {\left(|A_j-A_{j-1}|-\eta_0 M_{j-1}\right)_{\!+}}{\,d}\xi
                         \le C(1+|d|){\mathcal B} .
\tag{17.3.17}
$$

 The sums include just the indices with $0\le i\le v_0$. Constants in [(17.3.17)](#equation-a-hyperbolic-strip-the-comparison-to-be-proved-2) are independent of $v_0,d,n$. We will choose $\kappa_0$ in [(17.3.4)](#equation-a-hyperbolic-strip-the-fourier-conditions-on-the-measures-3) small enough for this.

<a id="subsection-a-hyperbolic-strip-removing-a-short-initial-interval-of-powers"></a>

### (xii) Removing a short initial interval of powers

Fix $\eta_0=1/100$. Discard $j\le L+2$, where $L$ is a large integer to be fixed. This costs $C(L+2)$ in [(17.3.17)](#equation-a-hyperbolic-strip-the-comparison-to-be-proved-2), since the $H_J$'s have bounded overlap and $\int\psi_j=1$. For all other $j$ decompose

$$
\psi_j-\psi_{j-1}=2{\operatorname{Re}}\phi_j+R_j
$$

 where $\phi_j$ has frequencies at least $2^{j-L}$ and

<a id="equation-a-hyperbolic-strip-removing-a-short-initial-interval-of"></a>

$$
|\phi_j|\le C\mathsf P_{2^{-j}},\qquad
         |R_j|\le C\,2^{-2L}\mathsf P_{2^{-(j-L)}} .
\tag{17.3.18}
$$

 Constants here are independent of $L$.

In fact the symbol before removal is ${\widehat{\psi}}(t)-{\widehat{\psi}}(2t)$ at $t=k/2^j$, vanishing to second order at zero. For the remainder use a smooth even cutoff of this symbol equal to one as a multiplier through $|t|\le2^{-L}$ and zero for $|t|\ge2^{1-L}$. After scaling to unit support its derivatives through order two are $O(2^{-2L})$. Inverse transformation and periodization give the bound for $R_j$. For the positive half of the symbol before removal, the function and its first derivative are continuous through zero and its second derivative is integrable. Two integrations by parts and periodization bound its kernel by $C\mathsf P_{2^{-j}}$. The positive half of the removed symbol has the same bound as for $R_j$, which is at most $C\mathsf P_{2^{-j}}$ by comparison of Poisson kernels. This proves [(17.3.18)](#equation-a-hyperbolic-strip-removing-a-short-initial-interval-of).

Since $M_{j-L}\le\lambda^{1-L}M_{j-1}$, the integrated remainder in the difference of averages costs at most $C 2^{-2L}\lambda^{1-L}M_{j-1}$ by [(17.3.16)](#equation-a-hyperbolic-strip-the-comparison-to-be-proved). Choose $L$ so that this is below $\eta_0 M_{j-1}/4$. Also $A_j\le C A_{j-1}$ by the supports and lower bounds for $\psi_{j-1}$. Thus [(17.3.16)](#equation-a-hyperbolic-strip-the-comparison-to-be-proved) at $j$ can always use $C M_{j-1}$ on the right.

<a id="subsection-a-hyperbolic-strip-localizing-up-to-the-ends-of-the-tent"></a>

### (xiii) Localizing up to the ends of the tent

We describe a decomposition of $H_J$ to handle its ends. Write it as a sum of nonnegative Lipschitz functions $h_K$, grouped by $\ell\ge0$, with

<a id="equation-a-hyperbolic-strip-localizing-up-to-the-ends-of"></a>

$$
\begin{gathered}
       |K|=2^{-\ell-b_0}h_i,\qquad
       {\operatorname{supp}} h_K\subset K,\qquad
       |h_K|+|K||h_K'|\le C 2^{-\ell},\\
       \sum_{\ell,K}2^{-\ell}\mathbf1_{3K}\le C H_J .
 \end{gathered}
\tag{17.3.19}
$$

 Here $b_0$ is a fixed integer and at each $\ell$ the overlap of $K$ over all $J$ is bounded. For instance use a nonnegative smooth partition on $0<H_J\le1$ at dyadic sizes $2^{-\ell}$, supported where $2^{-\ell-1}\le H_J\le 2^{1-\ell}$ with derivative at most $C2^\ell$ in the value variable. Such a partition follows by differencing decreasing cutoffs. Multiply $H_J$ by these functions. At each size further multiply by a partition of linear hat functions on the grid of mesh $2^{-\ell-b_0-1}h_i$, keeping just the hats that meet the indicated portion. Take $K$ to be the support of the hat. For $b_0\ge6$, $H_J$ is comparable to $2^{-\ell}$ on $3K$, by its Lipschitz bound. These observations prove [(17.3.19)](#equation-a-hyperbolic-strip-localizing-up-to-the-ends-of).

**Moving to an earlier measure.** For each $\ell$ set

$$
D=|d|+L+\ell+C_*,\qquad s=i-D
$$

 with a fixed large integer $C_*$. When $s<0$ use zero for $X_s,N_s,E_s$. For the term with $h_K$ in $\int\phi_j H_J{\,d} X_i$ we may replace $X_i$ by $X_s$, at a total integrated absolute cost over $\xi,i,J,K$ of at most

$$
C\sum_{\ell\ge0}2^{-\ell} D\le C'(1+|d|).
$$

 Indeed $\left\|\phi_j\right\|_1\le C$, the overlap is bounded and $\sum_i{\left\|X_i-X_{i-D}\right\|}\le D$.

<a id="subsection-a-hyperbolic-strip-the-small-factor-in-the-main-term"></a>

### (xiv) The small factor in the main term

Next replace $X_s$ by $N_s$. The errors from $E_s$ cost at most $C{\mathcal B}$ after the same integrations and sums. At each $i,J,\xi$, the rest costs at most

$$
C\kappa_0\int\mathsf P_{2^{-j}}(x-\xi) H_J(y){\,d} X_i
                         \le C'\kappa_0 M_{j-1},
$$

 since $X_s\le X_i$ and $\sum h_K=H_J$.

For $s\ge0$, apply [(17.3.15)](#equation-a-hyperbolic-strip-paying-for-the-part-outside-the) with $\phi_j$. Its first frequency is at least $2^{j-L}\ge\sigma p_s$ by the choice of $D$. We can thus use $Q_i=\lfloor\sigma q_s\rfloor+1$ in [(17.3.13)](#equation-a-hyperbolic-strip-a-function-with-a-large-initial), and

$$
Q_i |K|\ge
       \sigma 2^{n-i+D} 2^{i-v_0-\ell-b_0}
                         \ge \sigma 2^{C_*-b_0}.
$$

 Use [(17.3.13)](#equation-a-hyperbolic-strip-a-function-with-a-large-initial) separately for each $\ell$ and $\zeta_K=2^\ell h_K$. The offset in the lengths of the $K$'s is now $v_0+\ell+b_0$ in [(17.3.12)](#equation-a-hyperbolic-strip-small-intervals-with-large-neighboring-means)–[(17.3.13)](#equation-a-hyperbolic-strip-a-function-with-a-large-initial). Take $C_*$ large enough for a small fixed $\eta>0$. The excesses after multiplication by $2^{-\ell}$ cost at most $C_\eta\sum_\ell 2^{-\ell}$. The main terms at $i,J,\xi$ add up to at most

$$
\eta\sum_{\ell,K}2^{-\ell}\int_{3K}\mathsf P^x_{2^{-j}} X_s(\xi,y){\,d} y
                    \le C\eta M_{j-1}
$$

 by [(17.3.19)](#equation-a-hyperbolic-strip-localizing-up-to-the-ends-of), monotonicity and [(17.3.16)](#equation-a-hyperbolic-strip-the-comparison-to-be-proved).

Choose $\kappa_0,\eta$ small enough that the bounds proportional to these parameters, including the factor two in [(17.3.18)](#equation-a-hyperbolic-strip-removing-a-short-initial-interval-of), together use at most half of $\eta_0 M_{j-1}$. All the other costs have bounded total as required in [(17.3.17)](#equation-a-hyperbolic-strip-the-comparison-to-be-proved-2). This proves the comparison. $\square$

The move to $s<i$ had two uses. It made the initial gap required of $\phi_j$ small, and gave enough initial zeros in $y$ to use [(17.3.13)](#equation-a-hyperbolic-strip-a-function-with-a-large-initial) even on the narrow portions of the tent.

<a id="subsection-a-hyperbolic-strip-small-intervals-carry-enough-mass"></a>

### (xv) Small intervals carry enough mass

Write $e_j={\left(|A_j-A_{j-1}|-\eta_0 M_{j-1}\right)_{\!+}}$, $b_j={\left(M_j/2-A_j\right)_{\!+}}$. We have $b_0=0$ and

<a id="equation-a-hyperbolic-strip-small-intervals-carry-enough-mass"></a>

$$
b_j\le\theta b_{j-1}+e_j,\qquad
                       \theta=\lambda+2\eta_0<1 .
\tag{17.3.20}
$$

 In fact when $M_j=A_j$ this is automatic. Otherwise $M_j=\lambda M_{j-1}$, and

$$
M_j/2-A_j\le (\lambda/2+\eta_0)M_{j-1}-A_{j-1}+e_j
                                 \le\theta b_{j-1}+e_j .
$$

 Consequently, for $j=i+d\ge0$ and the same $J$'s as in [(17.3.17)](#equation-a-hyperbolic-strip-the-comparison-to-be-proved-2),

<a id="equation-a-hyperbolic-strip-small-intervals-carry-enough-mass-2"></a>

$$
\sum_i\int\sum_J b_{i+d}{\,d}\xi
                              \le C(1+|d|){\mathcal B} .
\tag{17.3.21}
$$

 Indeed iterate [(17.3.20)](#equation-a-hyperbolic-strip-small-intervals-carry-enough-mass) and use [(17.3.17)](#equation-a-hyperbolic-strip-the-comparison-to-be-proved-2) with offsets $d-t$ against the summable coefficients $\theta^t$.

For $r\ge0$ integer and $r\le i\le n-r$, use a grid of rectangles $R=I\times J$ of side lengths

<a id="equation-a-hyperbolic-strip-small-intervals-carry-enough-mass-3"></a>

$$
2^r/p_i,\qquad 2^r/q_i .
\tag{17.3.22}
$$

 Translations are allowed. Take the earlier $v_0=n-r$. Fix $0<\omega<1/100$. We claim that for each $R$ there is an error $e_R^x\ge0$ so that for *every* interval $I'$ of length $\omega/p_i$ in $2I$,

<a id="equation-a-hyperbolic-strip-small-intervals-carry-enough-mass-4"></a>

$$
\begin{aligned}
 X_i(I'\times3J)&\ge c_\omega 2^{-2r} X_i(R)-e_R^x,\\
                     \sum_{i,R} e_R^x&\le C_\omega{\mathcal B} .
 \end{aligned}
\tag{17.3.23}
$$

 The sum bound is for each fixed $r$. There is a reversed estimate, with $Y_i(3I\times J')$ for $J'\subset 2J$ of length $\omega/q_i$.

<a id="subsection-a-hyperbolic-strip-one-error-for-every-choice-in-a-cell"></a>

### (xvi) One error for every choice in a cell

Take $j=i+d$ with $d=d(\omega)$ large enough that the radius of the support of $\psi_j$ is at most $\omega/(8 p_i)$. For $\xi$ in the middle half of $I'$, take $k=\max(0,i-r-2)$. Then

$$
A_k\ge c X_i(R)/|I|,\qquad
       A_j\ge \tfrac12 \lambda^{j-k} A_k-b_j .
$$

 Indeed $H_J=1$ on $J$, and the lower bound for $\psi_k$ covers $I$ from such a center. When $k=0$, $|I|\ge1/4$, so the constant kernel suffices.

Integrate over that middle half. The integral of $A_j$ is at most $X_i(I'\times3J)$ by support and normalization. The positive term on the right after integration is at least $c_\omega 2^{-r}\lambda^r X_i(R)$ since $j-k\le d+r+2$. Use the weaker lower bound in [(17.3.23)](#equation-a-hyperbolic-strip-small-intervals-carry-enough-mass-4) and take

$$
e_R^x=\int_{2I} b_j{\,d}\xi .
$$

 For each fixed $J$, the $2I$'s have bounded overlap, so [(17.3.21)](#equation-a-hyperbolic-strip-small-intervals-carry-enough-mass-2) proves [(17.3.23)](#equation-a-hyperbolic-strip-small-intervals-carry-enough-mass-4). Interchange the two coordinates, reverse the list by $i\mapsto n-i$ and use the other half of [(17.3.4)](#equation-a-hyperbolic-strip-the-fourier-conditions-on-the-measures-3) for its counterpart. $\square$

**Interpretation.** At index $i$ we can now take mass from $X_i$ near any specified first coordinate in $I$, and mass from $Y_i$ near any specified second coordinate in $J$. We only need to pay errors with bounded total, provided the relative sizes of the desired subintervals are fixed at the scales $1/p_i,1/q_i$.

In the next step both measures will be submeasures of a single measure independent of $i$. This will let us use successive changes of the two coordinates without any accumulation in the total mass.

<a id="subsection-a-hyperbolic-strip-a-sum-over-rectangles-of-different-sizes"></a>

### (xvii) A sum over rectangles of different sizes

For each $i,r$ as in [(17.3.22)](#equation-a-hyperbolic-strip-small-intervals-carry-enough-mass-3), use all nine grids obtained from the three choices of translation on each circle in the proof of [(17.3.12)](#equation-a-hyperbolic-strip-small-intervals-with-large-neighboring-means). For $R$ from one of these grids put $m_{i,R}=\min(X_i(R),Y_i(R))$. For a list of continuous functions $f=(f_i)$ write

<a id="equation-a-hyperbolic-strip-a-sum-over-rectangles-of-different"></a>

$$
\mathcal S_r(f)=\sum_{i=r}^{n-r}\sum_R m_{i,R}\sup_R |f_i|,\qquad
      {\mathfrak S}(f)=\sum_{r\ge0}2^{-8r}\mathcal S_r(f).
\tag{17.3.24}
$$

 A supremum can use the closure of the rectangle. Empty sums are zero. We use the following bookkeeping fact for lists with ${\left\|f_i\right\|_{\infty}}\le C$.

Fix an integer $d$, put $j=i+d$, and omit terms outside $0\le j\le n$. Replace the supremum in $\mathcal S_r$ by

$$
\sup_{(\xi,\eta)\in 4R}|f_j(\xi,\eta)|.
$$

 The resulting sum is at most

<a id="equation-a-hyperbolic-strip-a-sum-over-rectangles-of-different-2"></a>

$$
C'\left(\mathcal S_{r+|d|+6}(f)+r+|d|+1\right).
\tag{17.3.25}
$$

 In fact the two side lengths for $j$ at $r'=r+|d|+6$ are at least 64 times the original ones. When $r'\le j\le n-r'$, one of the new rectangles contains $4R$, by the three choices of translation. Charge $R$ to one such rectangle. Within each old grid the old rectangles are disjoint, so the masses charged to a new rectangle $S$ sum to at most $\min(X_i(S),Y_i(S))$. Replacing the two measures by those at $j$ costs at most $C|d|$ altogether by monotonicity, since the norms of their differences sum to at most $2|d|$ before counting grids. The excluded end indices cost $C(r+|d|+1)$, proving [(17.3.25)](#equation-a-hyperbolic-strip-a-sum-over-rectangles-of-different-2).

Likewise for $d=0$, a dilation by $2^{t+2}$ instead of 4 costs at most $C'(\mathcal S_{r+t+6}(f)+r+t+1)$, for $t\ge0$.

<a id="subsection-a-hyperbolic-strip-a-mixed-difference-with-vanishing-moments"></a>

### (xviii) A mixed difference with vanishing moments

Fix $K=20$. Take a real smooth function $\alpha$ supported in $[-1/16,1/16]$, with

$$
\int t^l\alpha(t){\,d} t=0\quad(0\le l<K),\qquad
                {\widehat{\alpha}}(t)\ne0\quad(a/2\le t\le 2b).
$$

 Take the $K$-th derivative of a sufficiently narrow nonnegative bump of integral one, so that before differentiation its Fourier transform on this interval is close to one. Define

$$
W_i(\xi,\eta)=\int h(\xi+u/p_i,\eta+v/q_i)
                                   \alpha(u)\alpha(v){\,d} u{\,d} v .
$$

 We view $h,D_i$ as periodic functions of their angles.

With $d_{\mathbb T}$ the circle distance define

$$
d_i(x,y)=\max_{\xi,\eta}
    \frac{|D_i(\xi,\eta)|}
     {(1+p_i d_{\mathbb T}(\xi,x))^{20}(1+q_i d_{\mathbb T}(\eta,y))^{20}} .
$$

 These functions are bounded by a fixed constant. We have

<a id="equation-a-hyperbolic-strip-a-mixed-difference-with-vanishing-moments"></a>

$$
{\mathfrak S}(d)\le C_2(1+{\mathfrak S}(W)).
\tag{17.3.26}
$$

Indeed the multiplier from $h$ to $D_i$ on the spectrum of $h$ can be written as a fixed smooth function $\varphi(k/p_i,l/q_i)$ with support in $[a/2,2b]^2$, by [(17.3.2)](#equation-a-hyperbolic-strip-the-fourier-conditions-on-the-measures) and cutoffs equal to 1 on $[a,b]$. Divide this symbol by ${\widehat{\alpha}}(-k/p_i){\widehat{\alpha}}(-l/q_i)$ to express $D_i$ as a smooth localized multiplier of $W_i$. The negative arguments are allowed since $\alpha$ is real. Its kernel is bounded by

$$
C_N p_i q_i(1+p_i d_{\mathbb T}(x,0))^{-N}(1+q_i d_{\mathbb T}(y,0))^{-N}
$$

 for every $N$ by periodization.

<a id="subsection-a-hyperbolic-strip-comparing-different-indices"></a>

### (xix) Comparing different indices

Taking $N=24$ and using $1+p_i d_{\mathbb T}(x,z)\le (1+p_i d_{\mathbb T}(x,y))(1+p_i d_{\mathbb T}(y,z))$, we see that $d_i$ is bounded by $C$ times the same weighted maximum with $W_i$ replacing $D_i$. On a rectangle $R$ of [(17.3.22)](#equation-a-hyperbolic-strip-small-intervals-carry-enough-mass-3), this gives

$$
\sup_R d_i\le C\sum_{t\ge0}2^{-20t}
                                   \sup_{2^{t+2}R}|W_i|.
$$

 In fact group the two distances from the evaluation point by the larger scaled distance, using one group through 1. Use the last bound in [§17.3(xvii)](#subsection-a-hyperbolic-strip-a-sum-over-rectangles-of-different-sizes), and sum in $r,t$. Replacing $r$ by $r+t+6$ costs at most $2^{8(t+6)}$ in the weighted sum. This proves [(17.3.26)](#equation-a-hyperbolic-strip-a-mixed-difference-with-vanishing-moments).

The same kernel argument with a smooth reproducing multiplier for $D_j$, differentiated in the two variables, gives for all $a',b'\ge0$

<a id="equation-a-hyperbolic-strip-comparing-different-indices"></a>

$$
|\partial_x^{a'}\partial_y^{b'}D_j(x,y)|
                     \le C_{a',b'}p_j^{a'}q_j^{b'}d_j(x,y).
\tag{17.3.27}
$$

 We use only fixed orders.

**An estimate for a change of test.** Put $\alpha_0=\alpha(u){\,d} u$. Suppose $\mu,\nu$ are real signed measures on $[-1/4,1/4]$ of bounded total variation, both annihilating the powers of orders $0,\ldots,K-1$, and each satisfying

<a id="equation-a-hyperbolic-strip-comparing-different-indices-2"></a>

$$
{\left|\int f{\,d}(\mu-\alpha_0)\right|}\le \tau\left\|f\right\|_{\rm Lip}
\tag{17.3.28}
$$

 or its counterpart for $\nu$. Use the supremum plus the Lipschitz constant as the norm in [(17.3.28)](#equation-a-hyperbolic-strip-comparing-different-indices-2). The common variation bound below can be fixed depending only on $\alpha,K$, independently of $\tau$. For a point $(\xi,\eta)$ in $R$, we want to use $\mu\otimes\nu$ instead of $\alpha_0\otimes\alpha_0$ in the definition of $W_i$.

<a id="subsection-a-hyperbolic-strip-how-the-moments-control-the-error"></a>

### (xx) How the moments control the error

The difference in these two integrals is at most

<a id="equation-a-hyperbolic-strip-how-the-moments-control-the-error"></a>

$$
\mathcal E_{i,R}=
   C_3\sum_{0\le j\le n}
    \min\left(\tau 2^{|i-j|},\,2^{-K|i-j|}\right)
                                                 \sup_{4R}d_j .
\tag{17.3.29}
$$

 For the first bound apply [(17.3.28)](#equation-a-hyperbolic-strip-comparing-different-indices-2) in each variable by changing the two factors successively. On the scaled interval the Lipschitz constants of $D_j(\xi+u/p_i,\eta+v/q_i)$ are at most $C 2^{|i-j|}\sup_{4R} d_j$ by [(17.3.27)](#equation-a-hyperbolic-strip-comparing-different-indices). All points used lie in $4R$ since $r\ge0$.

For the second bound consider the two integrals separately. If $j>i$ subtract the Taylor polynomial in $v$ through order $K-1$ at zero. Its integral vanishes by the moments. By [(17.3.27)](#equation-a-hyperbolic-strip-comparing-different-indices) the remainder is bounded by $C(q_j/q_i)^K\sup_{4R}d_j$. If $j<i$ use the other variable, with $(p_j/p_i)^K$. At equal indices use the variation bounds. This proves [(17.3.29)](#equation-a-hyperbolic-strip-how-the-moments-control-the-error).

It follows that

<a id="equation-a-hyperbolic-strip-how-the-moments-control-the-error-2"></a>

$$
\sum_{r\ge0}2^{-8r}\sum_{i=r}^{n-r}\sum_R
           m_{i,R}\mathcal E_{i,R}
                    \le \varepsilon(\tau)(1+{\mathfrak S}(d)),
\tag{17.3.30}
$$

 where $\varepsilon(\tau)\to0$ as $\tau\downarrow0$. Indeed, use [(17.3.25)](#equation-a-hyperbolic-strip-a-sum-over-rectangles-of-different-2) for each offset $l=j-i$. Summing in $r$ after this change costs at most $C 2^{8|l|}(1+{\mathfrak S}(d))$, including the end terms. The remaining sum is controlled by

$$
C\sum_{l\in\mathbb Z}2^{8|l|}
                           \min(\tau 2^{|l|},2^{-20|l|}),
$$

 which tends to zero by dominated convergence.

This is why the moments of the alternative tests must vanish exactly. Closeness for Lipschitz functions alone would leave a growing factor at distant indices.

<a id="subsection-a-hyperbolic-strip-signed-combinations-of-nearby-samples"></a>

### (xxi) Signed combinations of nearby samples

We now obtain the measures in [(17.3.28)](#equation-a-hyperbolic-strip-comparing-different-indices-2) by varying positive couplings. First we record an elementary observation.

Fix $\tau>0$. Take a sufficiently small mesh $\omega<1/100$, partitioning $[-1/8,1/8]$ into $N$ intervals $I_l$ of equal length $\omega$. Suppose $\gamma_l$ are any probabilities supported within distance $\omega$ of the respective intervals. There are real $c_l$ of bounded absolute sum such that

$$
\mu=\sum_l c_l\gamma_l
$$

 satisfies [(17.3.28)](#equation-a-hyperbolic-strip-comparing-different-indices-2) and annihilates the powers of orders $0,\ldots,K-1$. The bound on the absolute sum can be taken to be $1+\int|\alpha|$ independently of $\tau$.

Indeed start with $c_l=\int_{I_l}\alpha$. The error in [(17.3.28)](#equation-a-hyperbolic-strip-comparing-different-indices-2) is at most $C\omega\left\|f\right\|_{\rm Lip}$. In particular the first $K$ moments have errors $O_K(\omega)$. Fix $K$ distinct interior points of the partitioned interval, independent of mesh, and use one cell containing each of them. The matrix of the first $K$ moments of their $\gamma_l$'s approaches the Vandermonde matrix of the fixed points, uniformly in the probabilities as the mesh tends to zero. Thus it has bounded inverse. Correct the $K$ moments by changing those $K$ coefficients by $O_K(\omega)$. For sufficiently small mesh this gives the assertions. In particular $\sum_l c_l=0$. $\square$

**Reserving mass for a rectangle.** Fix $r$, and for each $i,R$ in [(17.3.24)](#equation-a-hyperbolic-strip-a-sum-over-rectangles-of-different) choose a point $(\xi,\eta)$ in its closure maximizing $|W_i|$. Write $I\times J=R$. Take $N$ probability measures $\alpha_l^R$ by normalizing the restrictions of $X_i$ to

$$
(\xi+I_l/p_i)\times 3J .
$$

 Take $\beta_l^R$ by normalizing the restrictions of $Y_i$ to $3I\times(\eta+I_l/q_i)$. The construction is used only if the mass specified in [§17.3(xxii)](#subsection-a-hyperbolic-strip-a-common-measure-at-every-stage) is positive.

<a id="subsection-a-hyperbolic-strip-a-common-measure-at-every-stage"></a>

### (xxii) A common measure at every stage

With the errors of [(17.3.23)](#equation-a-hyperbolic-strip-small-intervals-carry-enough-mass-4) and its reverse put

$$
b_R={\left(c_\omega 2^{-2r}m_{i,R}-e_R^x-e_R^y\right)_{\!+}}.
$$

 Each of the $2N$ restrictions just defined has mass at least $b_R$. The required small intervals lie in $2I,2J$. Discard rectangles with $b_R=0$ in the construction. Use the averages

$$
P_R=N^{-1}\sum_l\alpha_l^R,\qquad Q_R=N^{-1}\sum_l\beta_l^R .
$$

 For the common measure $\rho=X_n+Y_0$, of mass at most two, and a fixed $c_*>0$ small enough,

<a id="equation-a-hyperbolic-strip-a-common-measure-at-every-stage"></a>

$$
c_*\sum_R b_R(P_R+Q_R)\le\rho
\tag{17.3.31}
$$

 at each $i$. Indeed each normalized restriction times $b_R$ is dominated by the corresponding measure on $3R$. Use the bounded overlap of the $3R$'s over all nine grids and $X_i\le X_n,\ Y_i\le Y_0$.

A coupling of $\rho$ is a positive measure on pairs of states in $\mathbb T^2$ with both marginals $\rho$. A baseline coupling at $i$ is the sum

<a id="equation-a-hyperbolic-strip-a-common-measure-at-every-stage-2"></a>

$$
c_*\sum_R b_R (Q_R\otimes P_R+P_R\otimes Q_R)
\tag{17.3.32}
$$

 plus the unused measure from [(17.3.31)](#equation-a-hyperbolic-strip-a-common-measure-at-every-stage) placed on the diagonal. The first state is the incoming one. Such a coupling gives a transition probability from the incoming state to the outgoing state, and also a reverse transition. Here this follows directly by taking densities against $\rho$ of the first or the second factors, using the identity transition in the diagonal part. Both directions preserve $\rho$.

We will vary only the first product in [(17.3.32)](#equation-a-hyperbolic-strip-a-common-measure-at-every-stage-2), leaving its marginals unchanged. All transitions in either direction move the first and second coordinates by at most $3\cdot 2^r/p_i,\ 3\cdot 2^r/q_i$, respectively, since both factors are supported on $3R$.

<a id="subsection-a-hyperbolic-strip-the-two-endpoint-coordinates-of-a-path"></a>

### (xxiii) The two endpoint coordinates of a path

Separate the indices into classes modulo $r+L_0$, with $L_0=L_0(\omega)$ a large integer. In one class, in increasing order of $i$, apply the baseline transitions to $\rho$. This defines a measure on paths of mass at most two, with marginal $\rho$ at every stage. If $\rho=0$ there is nothing to prove.

The observable on paths is $h(x_{\rm last},y_{\rm first})$, using the *last* first coordinate and the *first* second coordinate. Its integral has modulus at most two. We replace the couplings in increasing order, so at each replacement the past has already been chosen and the future is still given by the baseline transitions.

Fix a stage $i$. From its outgoing state, all subsequent movements of the first coordinate have sum at most

$$
\frac{3\cdot 2^r}{p_i}\sum_{l\ge1}2^{-l(r+L_0)}
                    \le\frac{6\cdot 2^{-L_0}}{p_i}.
$$

 In reverse order the analogous sum of movements of the second coordinate before $i$ is at most $6\cdot 2^{-L_0}/q_i$. Use $6\cdot 2^{-L_0}<\omega$.

Start the future from $\alpha_l^R$. The distribution of $p_i(x_{\rm last}-\xi)$, using a local lift of the angle difference, is within distance $\omega$ of $I_l$ in the support sense used above. Likewise start the reversed past from $\beta_l^R$ and consider $q_i(y_{\rm first}-\eta)$. All these local lifts take values in $[-1/4,1/4]$, and the two sets of distributions are well defined because the starting measures are absolutely continuous with respect to $\rho$.

By the observation on signed combinations choose two lists of real coefficients giving measures $\mu_R,\nu_R$ as in [(17.3.28)](#equation-a-hyperbolic-strip-comparing-different-indices-2) on the two scaled endpoint coordinates. Write $P'_R,Q'_R$ for the corresponding signed combinations of the $\alpha_l^R,\beta_l^R$ on the original state space.

<a id="subsection-a-hyperbolic-strip-detecting-one-mixed-difference"></a>

### (xxiv) Detecting one mixed difference

Both $P'_R,Q'_R$ have total mass zero, with

$$
|P'_R|\le C_\omega P_R,\qquad
                              |Q'_R|\le C_\omega Q_R .
$$

 Thus for real $\theta_R$ of modulus at most one we may replace the first product in [(17.3.32)](#equation-a-hyperbolic-strip-a-common-measure-at-every-stage-2) by

<a id="equation-a-hyperbolic-strip-detecting-one-mixed-difference"></a>

$$
Q_R\otimes P_R+c'\theta_R Q'_R\otimes P'_R,
\tag{17.3.33}
$$

 where $c'>0$ is small enough depending only on the mesh and $\alpha$. This remains positive, with unchanged marginals and the same bounds on the movements. It gives transitions as before, since it is a finite linear combination of products, dominated in absolute value by twice the original product.

The resulting change in the integral of the observable is

<a id="equation-a-hyperbolic-strip-detecting-one-mixed-difference-2"></a>

$$
c_*c'\sum_R b_R\theta_R
       \int h(\xi+u/p_i,\eta+v/q_i){\,d}\mu_R(u){\,d}\nu_R(v).
\tag{17.3.34}
$$

 To verify this, integrate the past backwards from the incoming state and the future forwards from the outgoing one. These integrations are independent given the two states of the stage. The change of coupling is a sum of products, so its integral uses precisely the two indicated endpoint laws with their signs. Both laws were chosen using other stages only.

Fix one of the real linear functionals $\ell={\operatorname{Re}},{\operatorname{Im}}$. Choose $\theta_R$ to be the sign of $\ell(W_i(\xi,\eta))$. By [(17.3.29)](#equation-a-hyperbolic-strip-how-the-moments-control-the-error), the $\ell$-component of [(17.3.34)](#equation-a-hyperbolic-strip-detecting-one-mixed-difference-2) is bounded below by

$$
c_*c'\sum_R b_R
            \left(|\ell(W_i(\xi,\eta))|-\mathcal E_{i,R}\right).
$$

 Complete all the replacements in the class. The sum of the changes in this real component is at most four in absolute value, since it is the difference of the final and initial integrals of the observable.

<a id="subsection-a-hyperbolic-strip-summing-over-the-grids-and-the-indices"></a>

### (xxv) Summing over the grids and the indices

Run the argument separately for the two real functionals. The couplings can differ between the two runs. Using $|z|\le |{\operatorname{Re}} z|+|{\operatorname{Im}} z|$ and summing over the $r+L_0$ classes gives

$$
\sum_{i,R}b_R\sup_R |W_i|
       \le C_\omega(r+L_0)+2\sum_{i,R} b_R\mathcal E_{i,R}.
$$

 Recall that $W_i$ are bounded by a fixed constant. By [(17.3.23)](#equation-a-hyperbolic-strip-small-intervals-carry-enough-mass-4) and the choice of $b_R$, including discarded rectangles, we get

<a id="equation-a-hyperbolic-strip-summing-over-the-grids-and-the"></a>

$$
\mathcal S_r(W)\le C_\omega 2^{2r}(r+L_0+{\mathcal B})
                         +2\sum_{i,R}m_{i,R}\mathcal E_{i,R}.
\tag{17.3.35}
$$

 In fact the factor $c_\omega^{-1}2^{2r}$ used to recover $m_{i,R}$ cancels against $b_R\le c_\omega 2^{-2r}m_{i,R}$ in the error term. In particular its coefficient in [(17.3.35)](#equation-a-hyperbolic-strip-summing-over-the-grids-and-the) does not depend on the mesh.

Multiply by $2^{-8r}$, sum and use [(17.3.30)](#equation-a-hyperbolic-strip-how-the-moments-control-the-error-2). This gives

$$
{\mathfrak S}(W)\le C_\omega'{\mathcal B}+
                              2\varepsilon(\tau)(1+{\mathfrak S}(d)).
$$

 Choose $\tau>0$ so small that $2C_2\varepsilon(\tau)<1/2$ with $C_2$ from [(17.3.26)](#equation-a-hyperbolic-strip-a-mixed-difference-with-vanishing-moments). All constants used in [(17.3.26)](#equation-a-hyperbolic-strip-a-mixed-difference-with-vanishing-moments) and [(17.3.30)](#equation-a-hyperbolic-strip-how-the-moments-control-the-error-2) were fixed before the mesh, using the common variation bound for the signed combinations. Choose $\omega$ for this $\tau$ and then $L_0$. Combining the preceding inequality with [(17.3.26)](#equation-a-hyperbolic-strip-a-mixed-difference-with-vanishing-moments) yields

$$
{\mathfrak S}(d)\le C{\mathcal B} .
$$

 Finally $d_i\ge |D_i|$, and at $r=0$ even one choice of grid suffices to dominate the integral in [(17.3.5)](#equation-a-hyperbolic-strip-the-fourier-conditions-on-the-measures-4) by $\mathcal S_0(d)$. This proves [(17.3.5)](#equation-a-hyperbolic-strip-the-fourier-conditions-on-the-measures-4) and hence [Theorem 17.3.2](#theorem-exact-decomposition-in-a-hyperbolic-strip). $\square$

The construction made no assumption on small individual bands or on gaps between the smooth cutoffs. It did use both comparisons in [(17.3.2)](#equation-a-hyperbolic-strip-the-fourier-conditions-on-the-measures) to obtain [(17.3.26)](#equation-a-hyperbolic-strip-a-mixed-difference-with-vanishing-moments)–[(17.3.30)](#equation-a-hyperbolic-strip-how-the-moments-control-the-error-2).

<a id="subsection-a-hyperbolic-strip-several-functions-and-a-common-lower-bound"></a>

### (xxvi) Several functions and a common lower bound

<a id="theorem-several-functions-and-a-common-lower-bound"></a>

#### Theorem 17.3.4.

 For $\delta\le |F|\le1$ the conclusion of [Theorem 17.3.1](#theorem-uniform-inversion-on-a-hyperbolic-strip) holds more generally when

<a id="equation-a-hyperbolic-strip-several-functions-and-a-common-lower"></a>

$$
F=\sum_{s=1}^d u_s(z)v_s(w)+\sum_{s=1}^d h_s,
\tag{17.3.36}
$$

 where $u_s,v_s$ are bounded analytic scalar and row functions, and each row $h_s$ has its own strip $R_s\le kl\le B R_s$. Assume a common norm bound $B\ge1$ for the factors and the $h_s$. The solution bound depends only on $m,\delta,B,d$. Taking a constant background row and $h=F-F(0,0)$ proves [Theorem 17.3.1](#theorem-uniform-inversion-on-a-hyperbolic-strip), with $B$ enlarged to at least 2.

We give the character argument here. Its application to oppositely ordered blocks appears in [§22.4](fourier-projections-and-rectangles.md#section-oppositely-ordered-blocks). By [Theorem 17.3.2](#theorem-exact-decomposition-in-a-hyperbolic-strip) applied entry by entry, every $h=h_s$ can be written as

<a id="equation-a-hyperbolic-strip-several-functions-and-a-common-lower-2"></a>

$$
h=\sum_\nu z^{a_\nu}w^{b_\nu}g_\nu,\qquad
                      \sup_{\mathbb D^2}\sum_\nu |g_\nu|\le B',
\tag{17.3.37}
$$

 where $a_\nu,b_\nu$ are positive integers. At every index there is also a splitting of the whole row

<a id="equation-a-hyperbolic-strip-several-functions-and-a-common-lower-3"></a>

$$
h=u_\nu+v_\nu,\qquad
      \deg_z u_\nu\le H'a_\nu,\qquad
      \deg_w v_\nu\le H'b_\nu
\tag{17.3.38}
$$

 with the norms of the two pieces at most $B'$. Here $B',H'$ depend only on $m,B$. Indeed use the cutoff $\chi(k/p_i)$ at the relevant index of [(17.3.1)](#equation-a-hyperbolic-strip) for the first piece and its complement for the second. The second piece has $k>p_i/2$ and hence $l\le 2 q_i$. The smooth cutoff gives the norm bounds.

The next argument applies to arbitrary finite lists [(17.3.37)](#equation-a-hyperbolic-strip-several-functions-and-a-common-lower-2) with analytic coefficients and [(17.3.38)](#equation-a-hyperbolic-strip-several-functions-and-a-common-lower-3), assuming the indicated uniform bounds. In this generality allow dependence also on $B',H'$.

<a id="subsection-a-hyperbolic-strip-a-character-on-a-sequence-of-bidisks"></a>

### (xxvii) A character on a sequence of bidisks

For a countable index set $I$, let $\mathfrak A_I=\ell^\infty(I,A)$. An enlargement replaces $I$ by a countable set $I'$ with a surjection $I'\to I$, and pulls functions back by repetition. An extension of a character is understood with this pullback. There need not be a unique extension. All equations and bounds on functions in $\mathfrak A_I$ are uniform over its components.

Suppose [Theorem 17.3.4](#theorem-several-functions-and-a-common-lower-bound) is false. Take a sequence of rows of unbounded cost, including repeated copies if one row has infinite cost. Then in $\mathfrak A_I$ they form a row $F$ whose entries generate a proper ideal. Take a character $\chi$ with $\chi(F)=0$. This property passes to all extensions. Use the one-variable corona theorem [[11]](../references.md#ref-carleson-corona) in its uniform form, including on disjoint unions of disks by solving on each component.

**A dichotomy.** For every sequence $M$ of positive integers, even after enlargement and extension,

<a id="equation-a-hyperbolic-strip-a-character-on-a-sequence-of"></a>

$$
|\chi(z^M)|\in\{0,1\}.
\tag{17.3.39}
$$

 Indeed if $\chi(z^M)=\beta$, $0<|\beta|<1$, consider the equation $z^M=\beta$ on each component. At each root $\lambda$ solve the row in $w$ with a common bound by the disk theorem. Interpolate these solutions with weights

$$
\left(\frac1M\sum_{k=0}^{M-1}
                               (z/\lambda)^k\right)^2 .
$$

 The sum over the roots of their absolute values is at most $|\beta|^{-2}$ by discrete Parseval. For the resulting bounded column $Y$, $1-FY$ is divisible by $z^M-\beta$ with quotient in $\mathfrak A_I$. Use the simple zeros, then the maximum principle on circles tending to the boundary in $z$ for the uniform bound. This contradicts $\chi(F)=0$. The same proof applies to $w$.

**An index selection.** At all stages we can restrict to a set of components on which the indicator has character value one. In a finite partition exactly one piece has this property. Equivalently the character acts on the smaller product by extending by zero. Extensions there define extensions on the original product by ignoring the discarded components.

<a id="subsection-a-hyperbolic-strip-when-can-an-index-be-selected"></a>

### (xxviii) When can an index be selected?

Call a list [(17.3.37)](#equation-a-hyperbolic-strip-several-functions-and-a-common-lower-2) available if after some enlargement and extension one can select an index $\nu$ on each component so that the character of $z^{a_\nu}w^{b_\nu}$ is nonzero. By [(17.3.39)](#equation-a-hyperbolic-strip-a-character-on-a-sequence-of) both individual powers then have character values of modulus one. We can always use one zero summand for the zero list. For that summand choose powers $1,1$ and use the zero splitting.

**A consequence of unavailability.** If a list is unavailable then $\chi(h)=0$. To see this, take as larger index set all pairs of an original component and an index $\nu$ in its list. Let $m_*$ on this set be the selected monomial. In the larger algebra form the closed ideal $J_0$ generated by the pullback of $\ker\chi$. For each coordinate $i$ of $h$ the functional

$$
a\ \longmapsto\ \chi\left(\sum_\nu (g_\nu)_i a_\nu\right)
$$

 has norm at most $B'$ by [(17.3.37)](#equation-a-hyperbolic-strip-several-functions-and-a-common-lower-2), and kills $J_0$ by multiplicativity on the original algebra. If $\chi(h_i)\ne0$, it takes a nonzero value on $m_*$.

This alone would allow a nonzero element in the radical. For $r\ge1$ expand $h_i^{2r}$. In each term fewer than $r$ positions have $a_\nu$ larger than the total $z$ degree of its monomial divided by $r$. The same count holds in $w$. At some position the whole monomial is thus divisible by the $r$-th power of the monomial at that position. Assign the term to the first such position and remove this power. Grouping by the selected index gives [(17.3.37)](#equation-a-hyperbolic-strip-several-functions-and-a-common-lower-2) for $h_i^{2r}$ with the $r$-th powers and bound $(B')^{2r}$. Use these coefficients in the functional to get

$$
|\chi(h_i)|^{2r}\le (B')^{2r}
                         \left\|m_*^r+J_0\right\|_{\mathfrak A_{I'}/J_0}.
$$

 Unavailability means every character of the quotient vanishes on the class of $m_*$. The spectral radius formula gives $\chi(h_i)=0$. If $J_0$ is the entire algebra the functional already vanishes. $\square$

<a id="subsection-a-hyperbolic-strip-freezing-the-slow-coordinate"></a>

### (xxix) Freezing the slow coordinate

Select an available list, extend the character accordingly, and keep its selected index. Repeat on the remaining lists until none is available. This takes at most $d$ selections. Unavailability persists under extension by composition. Let $P,Q$ be the componentwise maxima of the selected $a_\nu,b_\nu$, respectively. When any lists were selected,

<a id="equation-a-hyperbolic-strip-freezing-the-slow-coordinate"></a>

$$
|\chi(z^P)|=|\chi(w^Q)|=1
\tag{17.3.40}
$$

 since each maximum is one of finitely many choices. Use [(17.3.38)](#equation-a-hyperbolic-strip-several-functions-and-a-common-lower-3) for each selected list.

We can extend again to choose $\xi\in{\mathbb T}$ per component such that for every bounded family $u$ of degree at most $H'P$ in $z$,

<a id="equation-a-hyperbolic-strip-freezing-the-slow-coordinate-2"></a>

$$
\chi(u)={\widetilde\chi}(u(\xi,w)).
\tag{17.3.41}
$$

 Moreover the extension has value one on

$$
a_\xi(z)=\frac{1-r}{1-r\bar\xi z},\qquad r=1-1/(2P).
$$

 This constraint will realize the freezing at ordinary points also. There is a simultaneous analogous choice of $\eta$ for $w,Q$.

**The averaging maps.** Enlarge the indices to include all $k\ge1$ and all pairs of grid points. For the first circle take $L=kP$, grid size $N=8L$ and all $N$-th roots of unity $\xi$. Let $\mathsf J_L$ be the square of the Fejér kernel of order $L$, normalized to have mean one. With $d_{\mathbb T}$ the circle distance in radians,

<a id="equation-a-hyperbolic-strip-freezing-the-slow-coordinate-3"></a>

$$
\mathsf J_L(\mathrm e^{ix})\le C L(1+L d_{\mathbb T}(x,0))^{-4},
                       \qquad \deg \mathsf J_L\le 2L-2 .
\tag{17.3.42}
$$

 For this bound sum a geometric progression and use an arc of length $1/L$ about zero for a lower bound on the normalizing integral. The weights

$$
N^{-1} z^{2L}\mathsf J_L(z\bar\xi)
$$

 are analytic polynomials, and their sum is $z^{2L}$. Their absolute values add to one on the circle. Use the corresponding construction with $Q,w,\eta$.

<a id="subsection-a-hyperbolic-strip-two-constraints-in-a-larger-algebra"></a>

### (xxx) Two constraints in a larger algebra

For each fixed $k$, multiply the two sets of weights and sum over the grids against an input from the enlarged algebra. This defines a contraction $\Gamma_k$ into the original algebra, commuting with multiplication by original functions. The norm follows by the maximum principle applied to the absolute sum of the weights. Also

<a id="equation-a-hyperbolic-strip-two-constraints-in-a-larger-algebra"></a>

$$
|\chi(\Gamma_k 1)|=1,\qquad
   {\left\|\Gamma_k((1-a_\xi)b)\right\|_{\infty}}
                                \le (C/k){\left\|b\right\|_{\infty}}.
\tag{17.3.43}
$$

 The first assertion follows from [(17.3.40)](#equation-a-hyperbolic-strip-freezing-the-slow-coordinate). On the circle $|1-a_\xi|\le2P |z-\xi|$, so the second follows by [(17.3.42)](#equation-a-hyperbolic-strip-freezing-the-slow-coordinate-3) and the grid first moment bound $C/L$, first for the weights times $1-a_\xi$, then throughout the disk. There is the same estimate for the other coordinate.

If the pullbacks of $\ker\chi$, together with $1-a_\xi$ and the second constraint, generated the unit ideal, applying $\chi\Gamma_k$ to an identity for 1 and letting $k\to\infty$ would contradict [(17.3.43)](#equation-a-hyperbolic-strip-two-constraints-in-a-larger-algebra). A character killing these generators is the desired extension ${\widetilde\chi}$.

**Freezing the value.** We have

$$
|1-r\bar\xi z|^2\ge (1-r)^2+r|z-\xi|^2.
$$

 Thus on $|a_\xi|\ge1-\tau$ with $0<\tau<1/2$, $P|z-\xi|\le C\sqrt{\tau}$. By the circle Bernstein inequality and integration on a segment,

$$
|u(z,w)-u(\xi,w)|\le C H'{\left\|u\right\|_{\infty}}\sqrt{\tau}
$$

 on this set. Multiply the difference by $a_\xi^l$. Outside the set the new bound is $2{\left\|u\right\|_{\infty}}(1-\tau)^l$. Take the character, let $l\to\infty$, then let $\tau\to0$. This proves [(17.3.41)](#equation-a-hyperbolic-strip-freezing-the-slow-coordinate-2), and the simultaneous construction proves its counterpart for $w$. $\square$

If no lists were selected skip the grid construction and both constraints. Below use $\chi$ for the resulting character on the last index set.

<a id="subsection-a-hyperbolic-strip-choosing-the-two-radii-independently"></a>

### (xxxi) Choosing the two radii independently

Call a set of components large when its indicator has character value one. We use finite intersections and the fact that a finite union is large only if one member is large.

For a small tolerance $\tau>0$ ask in each coordinate that the following one-variable functions be within $\tau$ of their character values. Include the factors in the first sum of [(17.3.36)](#equation-a-hyperbolic-strip-several-functions-and-a-common-lower), the functions from [(17.3.41)](#equation-a-hyperbolic-strip-freezing-the-slow-coordinate-2) and its counterpart applied to [(17.3.38)](#equation-a-hyperbolic-strip-several-functions-and-a-common-lower-3), and both phase constraints if present. This is a fixed finite number of tests.

For each coordinate separately the admissible set is nonempty on a large set of components. Indeed if any finite one-variable tuple misses the simultaneous tolerances on a large set, subtract the character values. The resulting tuple has a common positive lower bound there and hence a bounded inverse on that set by the disk theorem. This contradicts the character identities.

Choose $z,w$ separately in their admissible sets with $-\log|z|,-\log|w|$ at least half their respective suprema when finite. For infinite suprema choose strictly more than $R$, with $R>1$ fixed for now. We claim that on a large set of components every monomial in every unavailable list has modulus below $\exp(-R)$ at these choices.

Otherwise on a large set choose one such list, fixed by finiteness, and a violating monomial $z^a w^b$ per component. Then both logarithmic suprema are finite. Every admissible $z$ has $|z^a|\ge\exp(-2R)$ and every admissible $w$ has $|w^b|\ge\exp(-2R)$. Choose indices arbitrarily off the large set. The disk argument with the extra test $z^a$ shows $\chi(z^a)\ne0$, and similarly $\chi(w^b)\ne0$. This contradicts unavailability.

The unavailable rows thus have norm at most $B'\exp(-R)$ at the chosen points by [(17.3.37)](#equation-a-hyperbolic-strip-several-functions-and-a-common-lower-2), and have character value zero. For the selected rows, the phase tests and [§17.3(xxx)](#subsection-a-hyperbolic-strip-two-constraints-in-a-larger-algebra) show that freezing one variable in each term in [(17.3.38)](#equation-a-hyperbolic-strip-several-functions-and-a-common-lower-3) costs at most $C B'H'\sqrt{\tau}$. The frozen functions have the correct character values by [(17.3.41)](#equation-a-hyperbolic-strip-freezing-the-slow-coordinate-2). The separated products have errors at most $2B\tau$ each. On a large set,

$$
|F(z,w)|\le |\chi(F)|+
                 C(m,d,B,B',H')(\sqrt\tau+\exp(-R)).
$$

 Take $R$ sufficiently large and $\tau$ sufficiently small. This contradicts $\chi(F)=0$ and $|F|\ge\delta$. $\square$

<a id="subsection-a-hyperbolic-strip-what-remains-for-the-full-problem"></a>

### (xxxii) What remains for the full problem

The estimate treats a strip of any fixed multiplicative width. Such a strip can meet arbitrarily many dyadic rectangles, with no gaps and no smallness on consecutive intervals of rectangles. All scales in the proof of [(17.3.5)](#equation-a-hyperbolic-strip-the-fourier-conditions-on-the-measures-4) were summed with constants independent of $n$.

There are two different uses of the strip assumption. In [(17.3.26)](#equation-a-hyperbolic-strip-a-mixed-difference-with-vanishing-moments) the test reproducing $D_i$ needs a gap from zero in the second frequency at the scale $q_i$. In [(17.3.29)](#equation-a-hyperbolic-strip-how-the-moments-control-the-error) frequencies in that coordinate must also be bounded above by a constant times $q_i$ in order to control interactions with distant tests. Both facts enter the absolute decomposition.

The upper bound on $kl$ enters again in [(17.3.38)](#equation-a-hyperbolic-strip-several-functions-and-a-common-lower-3). For a general analytic row, splitting at $p_i$ need not leave a second piece of degree $O(q_i)$ in $w$. Thus a bounded absolute sum alone would not justify that localization argument.

**Why a finite polynomial approximation does not finish it.** For each polynomial the mixed terms with $k,l>0$ can be put in a strip. The ratio of the largest product $kl$ to the smallest can grow without bound in an approximating sequence. Splitting into several narrower strips may require an unbounded number of them, with no common bound on their norms. Neither use of [Theorem 17.3.4](#theorem-several-functions-and-a-common-lower-bound) gives a uniform solution by this procedure.

In particular, with $S(z,w)=\exp(-(1+zw)/(1-zw))$, the result does not establish solvability for general normalized rows $(S,f_1,\ldots,f_m)$. [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices) would give the full bidisk corona theorem from that qualitative assertion. A proof that keeps the bounds uniform across unrestricted ranges of $kl$, or another way to address the augmented rows, is still needed.

<a id="section-interpolation-on-a-hyperbolic-strip"></a>

## 17.4. Interpolation on a hyperbolic strip

The interpolation argument isolates the coefficient problem behind the strip estimate. It gives a polynomial representative modulo terms above the larger cutoff with control of an absolute sum. One must distinguish such a representative from the original function outside the prescribed indices.

Work in $H^\infty(\mathbb D^2)$, with $z,w$ the variables. For $R\ge1$ let $\mathcal J_R$ consist of functions with Taylor indices in $kl\ge R$. Write $\mathcal J_{>R}$ for the version with strict inequality. These are ideals since the product of the indices increases under addition of nonnegative indices to a pair with $kl>0$.

<a id="theorem-interpolation-modulo-higher-frequencies-on-a-hyperbolic-strip"></a>

#### Theorem 17.4.1. Interpolation modulo higher frequencies on a hyperbolic strip

 Fix $1\le A\le B<\infty$. Let ${\left\|h\right\|_{\infty}}\le1$ and suppose that every Taylor index of $h$ satisfies

$$
R\le kl\le A R .
$$

 There is a polynomial $H$ with

<a id="equation-interpolation-on-a-hyperbolic-strip"></a>

$$
h-H\in\mathcal J_{>B R},
\tag{17.4.1}
$$

 which admits the following bounded absolute sum. Set $n=\lceil\log_2(B R)\rceil,\ p_i=2^i,\ q_i=2^{n-i}$ for $0\le i\le n$. For constants $c=c(B)>0,\ C=C(B)$,

<a id="equation-interpolation-on-a-hyperbolic-strip-2"></a>

$$
\boxed{\begin{gathered}
   H=\sum_{i=0}^n z^{\lceil c p_i\rceil} w^{\lceil c q_i\rceil} g_i,
        \qquad  \sup_{\mathbb D^2}\sum_{i=0}^n |g_i|\le C .
 \end{gathered}}
\tag{17.4.2}
$$

 The $g_i$ may also be taken polynomial. There is no smallness assumption on consecutive bands. This interpolation allows an unrestricted error above $BR$ in [(17.4.1)](#equation-interpolation-on-a-hyperbolic-strip). The exact single-strip decomposition is [Theorem 17.3.2](#theorem-exact-decomposition-in-a-hyperbolic-strip).

<a id="theorem-interpolation-for-products-with-a-lower-frequency-constraint"></a>

#### Theorem 17.4.2. Interpolation for products with a lower frequency constraint

 For $a,b\in\mathcal J_R$ of norm at most one, [(17.4.1)](#equation-interpolation-on-a-hyperbolic-strip)–[(17.4.2)](#equation-interpolation-on-a-hyperbolic-strip-2) hold with $h=ab$, without any upper support assumption on $a,b$.

The first result uses a linear packing estimate and the second uses its square version. We prove both and apply them to the bidisk corona equation. We do not obtain an identity for $h$ itself with the bound in [(17.4.2)](#equation-interpolation-on-a-hyperbolic-strip-2).

<a id="subsection-interpolation-on-a-hyperbolic-strip-why-the-remainder-matters"></a>

### (i) Why the remainder matters

Let $F$ be a bounded analytic row with $0<\delta\le |F|\le1$ throughout the bidisk. The full corona problem asks for a bounded analytic column $G$ such that $FG=1$. By [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices) it suffices to solve the augmented problems there with a fixed singular inner generator.

Consider first $F=F(0,0)+h$ with $h$ supported on $R\le kl\le A R$, using Euclidean norms for rows. A representation [(17.4.2)](#equation-interpolation-on-a-hyperbolic-strip-2) for $h$ itself, uniformly in $R$, would prove the corona bound for these data by the character argument in [§22.4(ii)](fourier-projections-and-rectangles.md#subsection-oppositely-ordered-blocks-the-character-argument-for-a-finite-family) and [§17.3(xxviii)](#subsection-a-hyperbolic-strip-when-can-an-index-be-selected)–[§17.3(xxxi)](#subsection-a-hyperbolic-strip-choosing-the-two-radii-independently). Indeed, splitting $h$ at $z$ degree $p_i$ by a smooth cutoff gives a part of $z$ degree at most $p_i$ and a part of $w$ degree at most $2A R/p_i$, with both norms bounded. These are exactly the low degree pieces needed at the monomials in [(17.4.2)](#equation-interpolation-on-a-hyperbolic-strip-2).

**The difference in [(17.4.1)](#equation-interpolation-on-a-hyperbolic-strip).** For any fixed $B$, [(17.4.1)](#equation-interpolation-on-a-hyperbolic-strip) preserves all the coefficients in the original strip as well as the zero coefficients below it and through the larger strip. It can change $h$ elsewhere. The proof also allows independent changes in the signs of the original smooth bands, as explained in [§17.4(x)](#subsection-interpolation-on-a-hyperbolic-strip-prescribing-each-band-separately).

For general support one has the elementary inclusion

$$
(\mathcal J_R)^d\subseteq\mathcal J_{d^2 R}.
$$

 In fact $(\sum k_j)(\sum l_j)\ge(\sum\sqrt{k_j l_j})^2$. For $B\ge4$, [Theorem 17.4.2](#theorem-interpolation-for-products-with-a-lower-frequency-constraint) goes further for products of two functions, by extracting [(17.4.2)](#equation-interpolation-on-a-hyperbolic-strip-2) through the level $BR$.

**Plan.** [§17.4(ii)](#subsection-interpolation-on-a-hyperbolic-strip-counting-rectangles-near-the-edge)–[§17.4(v)](#subsection-interpolation-on-a-hyperbolic-strip-why-the-upper-support-bound-gives-a-first-power) establish the packing estimates. [§17.4(vi)](#subsection-interpolation-on-a-hyperbolic-strip-the-input-to-the-construction)–[§17.4(ix)](#subsection-interpolation-on-a-hyperbolic-strip-keeping-the-analytic-gap-and-the-second-degree) turn them into analytic weights. [§17.4(x)](#subsection-interpolation-on-a-hyperbolic-strip-prescribing-each-band-separately)–[§17.4(xi)](#subsection-interpolation-on-a-hyperbolic-strip-why-a-square-estimate-suffices-for-products) prove the theorems. The last part gives a corona consequence and an estimate along intervals of indices that is useful in trying to remove the remainder.

<a id="subsection-interpolation-on-a-hyperbolic-strip-counting-rectangles-near-the-edge"></a>

### (ii) Counting rectangles near the edge

Use normalized angles of period one and normalized measure. Let $\mathcal R_i$ be the dyadic grid of rectangles $I\times J$ of side lengths $1/p_i,1/q_i$. For any subcollection of the union of these grids, let $\Omega$ be its union. For a rectangle $D$, $tD$ denotes concentric dilation by $t$ in both coordinates. An interval of length at least one covers the circle. Endpoints of grid intervals can be ignored in measure statements.

We need an enlargement $\Omega^*$, of measure at most $C|\Omega|$, such that for every integer $k\ge0$

<a id="equation-interpolation-on-a-hyperbolic-strip-counting-rectangles-near-the-edge"></a>

$$
\sum_{D\,:\,2^kD\not\subset\Omega^*}|D|
                             \le C(k+1)|\Omega|.
\tag{17.4.3}
$$

 Here and below the rectangles in the sum are from the chosen subcollection. This is a special case of the covering argument of Journé. Compare Section 3 of Cabrelli, Lacey, Molter and Pipher [[9]](../references.md#ref-cabrelli-journe). We give the proof for this grid.

Let ${\mathsf M}$ be the uncentered strong maximal operator, using products of arcs, and set $E(U)=\{{\mathsf M}\mathbf1_U>1/16\}$. The iteration of the two one-variable maximal inequalities bounds ${\mathsf M}$ on $L^2$, so $|E(U)|\le C|U|$.

**One side.** Among rectangles in $U$ from grids of one fixed area, those whose dilation in $x$ alone by $2^k$ escapes $E(U)$ have total area at most $C(k+1)|U|$. To see this, split into $k+2$ classes by first side length exponent modulo $k+2$. In one class, consider $I\times J$ and earlier rectangles in order of decreasing first side length. Each earlier intersecting rectangle has first side containing $I$ of length at least $2^{k+2}|I|$, and second side contained in $J$.

<a id="subsection-interpolation-on-a-hyperbolic-strip-passing-to-dilation-in-both-coordinates"></a>

### (iii) Passing to dilation in both coordinates

If those earlier rectangles cover half of $I\times J$, their second sides cover at least half of $J$. They share the first dyadic ancestor of $I$ of length $2^{k+2}|I|$. That ancestor and $2^k I$ lie in an arc of length at most twice the ancestor length. Using its product with $J$ in the maximal function shows that $2^k I\times J\subseteq E(U)$. If there are no earlier intersecting rectangles, no such argument is needed.

Thus every rectangle under consideration has at least half its area outside the earlier ones in its class. This proves the one-side bound, including the version interchanging the coordinates.

**Both sides.** Take $\Omega^*=E(E(\Omega))$. Discard the rectangles failing the first-side test with exponent $k+3$ in $\Omega$. Their total area is already bounded as in [(17.4.3)](#equation-interpolation-on-a-hyperbolic-strip-counting-rectangles-near-the-edge).

For each remaining $I\times J$, cover $2^k I$ by the dyadic ancestor of length $2^k|I|$ and its two neighbors, taking just the circle if the length is at least one. These intervals times $J$ all lie in $E(\Omega)$. For first sides of length strictly less than one in this new grid, the rectangles have the same area $2^k/(p_i q_i)$ at all the indices. Remove duplicates and apply the one-side bound in $y$ to this collection in $E(\Omega)$. A failure in [(17.4.3)](#equation-interpolation-on-a-hyperbolic-strip-counting-rectangles-near-the-edge) requires a failure for one of the covering rectangles. At most $3\cdot 2^k$ original rectangles can charge a given new rectangle, and each has $2^{-k}$ times its area. This gives the stated bound.

The case of new first sides equal to the whole circle uses only the indices $i\le k$. Each original grid has disjoint rectangles, so these indices cost at most $(k+1)|\Omega|$ altogether. This proves [(17.4.3)](#equation-interpolation-on-a-hyperbolic-strip-counting-rectangles-near-the-edge). $\square$

<a id="subsection-interpolation-on-a-hyperbolic-strip-two-powers-of-the-local-maximum"></a>

### (iv) Two powers of the local maximum

Let $P_i$ be a Fourier multiplier with smooth symbol $\psi(k/p_i,l/q_i)$ supported in $[a,b]^2$ for $0<a<b<\infty$. Constants can depend on this symbol and on $a,b,B$. For a scalar $f$ of norm at most one in $L^\infty(\mathbb T^2)$ put

$$
d_D=\max_{\overline D}|P_i f|,\quad D\in\mathcal R_i.
$$

 For every subcollection with union $\Omega$ we have

<a id="equation-interpolation-on-a-hyperbolic-strip-two-powers-of-the-local-maximum"></a>

$$
\begin{array}{ll}
    \displaystyle\sum_D |D|\,d_D^2\le C|\Omega|&
                                    \text{for arbitrary \(f\)},\\[4pt]
    \displaystyle\sum_D |D|\,d_D\le C|\Omega|&
                \text{if \({\operatorname{supp}}{\widehat{f}}\subset
                    \{k,l\ge1,\ kl\le 2^n\}\).}
 \end{array}
\tag{17.4.4}
$$

 In particular the second bound does not require a lower support condition. The scalar estimates give finite vector versions by summation.

**Test functions.** For $u_D$ attaining the maximum, take $K_D$ so that $\int f K_D=|D|d_D$. Use the multiplier kernel at $u_D$ against the integration variable, times $|D|$ and a unit scalar adjusting the phase. Its frequencies lie in the negative of the symbol box at scale $i$. For any fixed $N$ it satisfies

<a id="equation-interpolation-on-a-hyperbolic-strip-two-powers-of-the-local-maximum-2"></a>

$$
|K_D(x,y)|\le C_N
       (1+p_i d(x,u_D^1))^{-N}(1+q_i d(y,u_D^2))^{-N},
\tag{17.4.5}
$$

 by periodizing a Schwartz kernel. Here $d$ is arc distance. At each individual index the absolute kernels therefore have sum bounded by $C$. Also

<a id="equation-interpolation-on-a-hyperbolic-strip-two-powers-of-the-local-maximum-3"></a>

$$
\sum_D\int_{(\Omega^*)^c}|K_D|\le C|\Omega|.
\tag{17.4.6}
$$

 Indeed, sum on the rings $2^{k+1}D\setminus 2^kD$, using [(17.4.3)](#equation-interpolation-on-a-hyperbolic-strip-counting-rectangles-near-the-edge) with $k+1$ and decay in [(17.4.5)](#equation-interpolation-on-a-hyperbolic-strip-two-powers-of-the-local-maximum-2) with $N=8$. The first two rings cost a constant by [(17.4.3)](#equation-interpolation-on-a-hyperbolic-strip-counting-rectangles-near-the-edge) as well.

<a id="subsection-interpolation-on-a-hyperbolic-strip-why-the-upper-support-bound-gives-a-first-power"></a>

### (v) Why the upper support bound gives a first power

Write $S=\sum_D |D|d_D^2$. Then

$$
S=\int f\sum_D d_D K_D,\qquad
             \left\|\sum_D d_D K_D\right\|_2^2\le C S .
$$

 For the second claim use Plancherel and bounded overlap of the symbol boxes over $i$. At one index use $|\sum d_D K_D|^2\le\sum |K_D|\sum d_D^2 |K_D|$ and [(17.4.5)](#equation-interpolation-on-a-hyperbolic-strip-two-powers-of-the-local-maximum-2). Since $d_D\le C$, [(17.4.6)](#equation-interpolation-on-a-hyperbolic-strip-two-powers-of-the-local-maximum-3) and Cauchy–Schwarz on $\Omega^*$ give $S\le C|\Omega|+C|\Omega|^{1/2}S^{1/2}$. This proves the first bound of [(17.4.4)](#equation-interpolation-on-a-hyperbolic-strip-two-powers-of-the-local-maximum).

Now suppose the upper support bound holds. Take $g_i=c\,{\operatorname{Re}}\sum_{D\in\mathcal R_i} K_D$ for the chosen rectangles, with $c>0$ small enough that $|g_i|\le1/2$. Split the indices into residue classes modulo a large integer $L=L(a,b)$. Within one class use $Z=\prod_i(1+g_i)$. In a product of at least two distinct factors $g_i$, let $u,v$ be the least and greatest indices. Every resulting frequency satisfies

$$
|k|\ge a p_v/2,\qquad |l|\ge a q_u/2,
                    \qquad |k l|>2^n .
$$

 In fact choose $b/(2^L-1)<a/2$ and $a^2 2^L/4>1$. The smaller scales in each coordinate cannot cancel the largest one.

It follows that $\int Z=1$ and

$$
\int f(Z-1)=\frac c2\sum_{i,D\in\mathcal R_i}|D|d_D ,
$$

 summing within the class. Here $\int f\bar K_D=0$ by support. Since $Z\ge0$,

$$
\int|Z-1|=2\int (1-Z)_+
       \le 2|\Omega^*|+2\int_{(\Omega^*)^c}\sum_i|g_i|
       \le C|\Omega|
$$

 by [(17.4.6)](#equation-interpolation-on-a-hyperbolic-strip-two-powers-of-the-local-maximum-3) and $1-\prod_i(1-|g_i|)\le\sum_i|g_i|$. Sum over the fixed number of classes to finish [(17.4.4)](#equation-interpolation-on-a-hyperbolic-strip-two-powers-of-the-local-maximum). $\square$

<a id="subsection-interpolation-on-a-hyperbolic-strip-the-input-to-the-construction"></a>

### (vi) The input to the construction

Let $u_i$ be trigonometric polynomials with support in

<a id="equation-interpolation-on-a-hyperbolic-strip-the-input-to-the-construction"></a>

$$
[a p_i,b p_i]\times[a q_i,b q_i].
\tag{17.4.7}
$$

 Assume $0<a<1<b$. Let $m_i$ be a nonnegative step function constant on $\mathcal R_i$ and majorizing $|u_i|$. Write $m_D$ for its value on $D\in\mathcal R_i$. Suppose

<a id="equation-interpolation-on-a-hyperbolic-strip-the-input-to-the-construction-2"></a>

$$
\sum_{D\in\mathcal U} |D|m_D\le K\left|\bigcup_{D\in\mathcal U}D\right|
                             \qquad\text{for every subcollection.}
\tag{17.4.8}
$$

 In particular $0\le m_i\le K$.

<a id="lemma-weight-lemma"></a>

#### Lemma 17.4.3. Weight lemma

 There are continuous functions $A_i,T_i$ with

<a id="equation-interpolation-on-a-hyperbolic-strip-the-input-to-the-construction-3"></a>

$$
\begin{array}{ll}
  A_i-1:\quad k\ge M p_i,\quad |l|\le a q_i/4,\\
  T_i-1:\quad l\ge M q_i,\quad |k|\le a p_i/4 ,
 \end{array}
\tag{17.4.9}
$$

 where these inequalities specify the Fourier supports. Here $M$ can be any positive integer. With constants depending only on $K,a,M$,

<a id="equation-interpolation-on-a-hyperbolic-strip-the-input-to-the-construction-4"></a>

$$
{\left\|A_i\right\|_{\infty}}+{\left\|T_i\right\|_{\infty}}\le C,\qquad
                  \sum_i m_i |A_i T_i|\le C\quad\text{a.e.}
\tag{17.4.10}
$$

 The weights depend on the majorants, so one choice works simultaneously for all inputs bounded by those majorants.

The products $u_i A_i T_i$ in [(17.4.7)](#equation-interpolation-on-a-hyperbolic-strip-the-input-to-the-construction) are analytic since the losses permitted by [(17.4.9)](#equation-interpolation-on-a-hyperbolic-strip-the-input-to-the-construction-3) leave positive exponents in both variables. The new terms in $u_i(A_iT_i-1)$ all have $kl\ge (3aM/4)\,2^n$. We first build real functions controlling both coordinates, then produce the factors [(17.4.9)](#equation-interpolation-on-a-hyperbolic-strip-the-input-to-the-construction-3) separately.

<a id="subsection-interpolation-on-a-hyperbolic-strip-a-positive-operator-on-the-torus"></a>

### (vii) A positive operator on the torus

Let $\mathsf K_p$ denote convolution in one variable with the probability kernel proportional to $p(1+p d(x,0))^{-6}$. The normalization constants are bounded above and below. Put $L_i=\mathsf K_{p_i}^x\mathsf K_{q_i}^y$. For nonnegative $v$ and $s,t\in\mathbb T^2$ with coordinates numbered 1 and 2,

<a id="equation-interpolation-on-a-hyperbolic-strip-a-positive-operator-on-the-torus"></a>

$$
L_i v(s)\le
    (1+p_i d(s_1,t_1))^6(1+q_i d(s_2,t_2))^6 L_i v(t) .
\tag{17.4.11}
$$

 This follows from the triangle inequality in the kernels. Also $L_i |v|\le C{\mathsf M} v$ by summing on dyadic rings.

The positive operator ${\mathsf T} v=\sum_i L_i(m_i L_i v)$ satisfies $\left\|{\mathsf T}\right\|_{2\to2}\le C K$. Indeed if $L_i|v|>t$ anywhere in $D\in\mathcal R_i$, then ${\mathsf M} v>c t$ throughout $D$ by [(17.4.11)](#equation-interpolation-on-a-hyperbolic-strip-a-positive-operator-on-the-torus). By [(17.4.8)](#equation-interpolation-on-a-hyperbolic-strip-the-input-to-the-construction-2) and the layer cake formula,

$$
\sum_i\int m_i|L_i v|^2
             \le C K\int|{\mathsf M} v|^2\le C' K\left\|v\right\|_2^2 .
$$

 Use symmetry of the kernels and Cauchy–Schwarz for the operator bound. For $D_0=2+2C' K$ take the $L^2$ sum

$$
H_0=\sum_{j\ge0}({\mathsf T}/D_0)^j1,\quad
  w_i=L_i H_0,\quad v_i=L_i(m_i w_i).
$$

 Thus $H_0\ge1$, $w_i\ge1$, and

<a id="equation-interpolation-on-a-hyperbolic-strip-a-positive-operator-on-the-torus-2"></a>

$$
\sum_i v_i\le D_0 H_0,\qquad
                 m_i w_i\le C v_i\le C' D_0 w_i .
\tag{17.4.12}
$$

 For the first comparison with $v_i$, integrate on the same grid rectangle and use [(17.4.11)](#equation-interpolation-on-a-hyperbolic-strip-a-positive-operator-on-the-torus) for $w_i$. For the second use $L_i v_i\ge c v_i$ from [(17.4.11)](#equation-interpolation-on-a-hyperbolic-strip-a-positive-operator-on-the-torus), then apply $L_i$ to the sum bound. The functions $w_i,v_i$ are Lipschitz for the fixed list.

<a id="subsection-interpolation-on-a-hyperbolic-strip-the-two-ratios"></a>

### (viii) The two ratios

Write $V=\sum_j v_j$, and

$$
V_i^x=\sum_{j>i} v_j,\qquad V_i^y=\sum_{j<i} v_j,
        \qquad G_i^x=V_i^x/w_i,\quad G_i^y=V_i^y/w_i .
$$

 We seek

<a id="equation-interpolation-on-a-hyperbolic-strip-the-two-ratios"></a>

$$
|A_i|\le C/(1+G_i^x),\qquad
             |T_i|\le C/(1+G_i^y).
\tag{17.4.13}
$$

 Indeed $V=V_i^x+V_i^y+v_i$, so [(17.4.12)](#equation-interpolation-on-a-hyperbolic-strip-a-positive-operator-on-the-torus-2) would give

$$
m_i |A_iT_i|\le
          \frac{C m_i w_i}{w_i+V_i^x+V_i^y}\le C'\frac{v_i}{V}
$$

 where $V>0$. This proves [(17.4.10)](#equation-interpolation-on-a-hyperbolic-strip-the-input-to-the-construction-4) by summation, including the zero case by [(17.4.12)](#equation-interpolation-on-a-hyperbolic-strip-a-positive-operator-on-the-torus-2).

**The first ratio.** For $j>i$ one has $q_j\le q_i$. Thus $V_i^x$ varies in the second variable by at most the factor $(1+q_i d(y,t))^6$ of [(17.4.11)](#equation-interpolation-on-a-hyperbolic-strip-a-positive-operator-on-the-torus). It follows by integration over distance at most $1/q_i$ that $\mathsf K_{q_i}^y V_i^x\ge c V_i^x$. Consequently

<a id="equation-interpolation-on-a-hyperbolic-strip-the-two-ratios-2"></a>

$$
\mathsf K_{p_i}^x V_i^x\le C L_i V_i^x
                                        \le C D_0 w_i.
\tag{17.4.14}
$$

 Fix $x,y$, and for $s\ge1$ take the arc $J$ about $x$ of radius $s/p_i$, capped at the circle. By [(17.4.14)](#equation-interpolation-on-a-hyperbolic-strip-the-two-ratios-2) and [(17.4.11)](#equation-interpolation-on-a-hyperbolic-strip-a-positive-operator-on-the-torus) on $w_i$,

$$
\operatorname{avg}_J G_i^x(\cdot,y)\le C D_0(1+s)^{12}.
$$

 In fact the average of $V_i^x$ is at most $C D_0(1+s)^6 w_i(x,y)$ by the kernel lower bound. Concavity of the logarithm gives a bound $C(K)(1+\log(1+s))$ for the average of $\log(1+G_i^x)$ on the same arc.

<a id="subsection-interpolation-on-a-hyperbolic-strip-keeping-the-analytic-gap-and-the-second-degree"></a>

### (ix) Keeping the analytic gap and the second degree

Put $N=M p_i,\ r=\exp(-1/N)$. The Poisson average in $x$ of $\log(1+G_i^x)$ at radius $r$ is bounded by $C(K,M)$. Indeed use the preceding arc estimate with $s=2^j$; the Poisson kernel is bounded by $C M$ times a sum of the corresponding normalized arc indicators with coefficients $2^{-j}$.

For each $y$ use the outer function $O$ in the first disk of boundary modulus $1/(1+G_i^x)$, positive at zero. Explicitly exponentiate minus the analytic Schwarz integral of $\log(1+G_i^x)$. The Lipschitz condition for each fixed list gives joint continuity up to the circle. In the conjugate integral one can subtract the value at the evaluation angle, leaving a bounded integrand and using dominated convergence. The Poisson bound gives ${\left\|1/O(r\,\cdot)\right\|_{\infty}}\le C(K,M)$.

Choose a fixed smooth compactly supported cutoff $\phi$ equal to one on $[-1,1]$. Form the polynomial $P$ from the Taylor coefficients of $1/O$ by the multiplier $\phi(k/N)$. It is bounded by $C(K,M)$ on the circle, since from $1/O(r\,\cdot)$ its multiplier is $\phi(k/N)\exp(k/N)$, of uniformly bounded kernel $L^1$ norm by periodization. Hence $OP-1$ starts above degree $N$ and $OP$ satisfies the first bound in [(17.4.13)](#equation-interpolation-on-a-hyperbolic-strip-the-two-ratios).

Finally convolve $OP$ in $y$ with a trigonometric kernel of integral one of degree $\le a q_i/4$, with bound $C(a)q_i(1+q_i d(y,0))^{-16}$. Use a smooth Fourier cutoff equal to one at zero, supported inside $(-a/4,a/4)$ at scale $q_i$. By [(17.4.11)](#equation-interpolation-on-a-hyperbolic-strip-a-positive-operator-on-the-torus) for the numerator and denominator, changing $y$ to $t$ costs at most $(1+q_i d(y,t))^{12}$ in the first bound of [(17.4.13)](#equation-interpolation-on-a-hyperbolic-strip-the-two-ratios). Thus the convolution $A_i$ retains that bound with a new constant. It also retains the gap since the constant one is preserved. Interchange the variables and reverse the list to get $T_i$. This proves the weight lemma. $\square$

<a id="subsection-interpolation-on-a-hyperbolic-strip-prescribing-each-band-separately"></a>

### (x) Prescribing each band separately

Let $\chi$ be a smooth even cutoff equal to one through absolute value $1/2$, zero from one onward. Write $\mathsf D_i^x$ for the multiplier

$$
\chi(k/(2p_i))-\chi(k/p_i).
$$

 Its positive frequencies satisfy $p_i/2<k<2p_i$. These multipliers sum to one for $1\le k\le 2^n$ by telescoping. For $h$ of [Theorem 17.4.1](#theorem-interpolation-modulo-higher-frequencies-on-a-hyperbolic-strip), take $u_i=\mathsf D_i^x h$. On the support we have

$$
l\ge R/(2p_i)\ge q_i/(4B),\qquad
                                  l\le 2 A R/p_i\le 2q_i .
$$

 Here $B R\le2^n<2 B R$. We may insert a smooth cutoff in $l/q_i$ equal to one on $[1/(4B),2]$ and supported inside $[1/(8B),4]$. Likewise the negative part of the first multiplier can be removed. Thus [(17.4.4)](#equation-interpolation-on-a-hyperbolic-strip-two-powers-of-the-local-maximum) gives [(17.4.8)](#equation-interpolation-on-a-hyperbolic-strip-the-input-to-the-construction-2) for $m_D=\max_{\overline D}|u_i|$, since $AR\le2^n$.

Apply [(17.4.9)](#equation-interpolation-on-a-hyperbolic-strip-the-input-to-the-construction-3)–[(17.4.10)](#equation-interpolation-on-a-hyperbolic-strip-the-input-to-the-construction-4), taking $M>4/a$ and $a$ small enough for [(17.4.7)](#equation-interpolation-on-a-hyperbolic-strip-the-input-to-the-construction). Then $\sum u_i A_i T_i$ agrees with $\sum u_i=h$ through $BR$, and each summand has initial degrees at least $a p_i/2,a q_i/2$ in its two variables. Divide by the corresponding monomial with rounded-up degrees. On the torus the absolute sum stays bounded by [(17.4.10)](#equation-interpolation-on-a-hyperbolic-strip-the-input-to-the-construction-4), and the maximum principle for the sum norm proves [(17.4.2)](#equation-interpolation-on-a-hyperbolic-strip-2). The polynomial version follows by the cutoff in [§17.4(xii)](#subsection-interpolation-on-a-hyperbolic-strip-a-residual-above-a-prescribed-level). $\square$

In fact we can replace every $u_i$ in the conclusion by $\alpha_i u_i$, $|\alpha_i|\le1$, using the very same weights. The resulting sum agrees through $BR$ with $\sum\alpha_i u_i$, even if this last polynomial has much larger norm. One may also multiply the individual weighted terms by arbitrary analytic contractions, preserving the bound and all the corresponding coefficient identities through $BR$.

<a id="subsection-interpolation-on-a-hyperbolic-strip-why-a-square-estimate-suffices-for-products"></a>

### (xi) Why a square estimate suffices for products

For a fixed $B$ larger than or equal to one let $\theta$ be a smooth function equal to one on $[1/(8B^2),4B]$, supported in $[1/(16B^2),8B]$. Use the two multipliers

$$
\begin{aligned}
      P_i(k,l)&=(\chi(k/(2p_i))-\chi(k/p_i))\,
                             \mathbf1_{\{k>0\}}\theta(l/q_i),\\
      Q_i(k,l)&=\theta(k/p_i)\theta(l/q_i).
 \end{aligned}
$$

 The first symbol is smooth in the scaled variables since the difference vanishes near zero.

We claim that for $a_1,a_2\in\mathcal J_R$ the sum of $u_i=(P_i a_1)(Q_i a_2)$ agrees with $a_1a_2$ through $BR$. Consider a contributing pair of indices $(k',l'),(k'',l'')$ whose sum $(k,l)$ has $kl\le B R$. Then $k',k'',l',l''\ge1$ and $k'\le2^n$. For every nonzero band difference at $k'$,

$$
l\le 2q_i,\quad
   l'\ge q_i/(4B),\quad k\le4B p_i,\quad
   k''\ge p_i/(4B),\quad l''\ge q_i/(8B^2).
$$

 Indeed the first two inequalities follow as in [§17.4(x)](#subsection-interpolation-on-a-hyperbolic-strip-prescribing-each-band-separately). The third follows from $kl\le2^n$ and the second, and the last two use $k''l''\ge R$. All inserted $\theta$'s thus equal one, so telescoping proves the claim.

For inputs of norm at most one use the first bound of [(17.4.4)](#equation-interpolation-on-a-hyperbolic-strip-two-powers-of-the-local-maximum) on each factor and $2st\le s^2+t^2$. This gives [(17.4.8)](#equation-interpolation-on-a-hyperbolic-strip-the-input-to-the-construction-2) for the maxima of the products, with a bound depending only on $B$. The support condition [(17.4.7)](#equation-interpolation-on-a-hyperbolic-strip-the-input-to-the-construction) holds with constants depending on the same parameter. Apply [§17.4(vi)](#subsection-interpolation-on-a-hyperbolic-strip-the-input-to-the-construction)–[§17.4(ix)](#subsection-interpolation-on-a-hyperbolic-strip-keeping-the-analytic-gap-and-the-second-degree) and divide by the monomials as in [§17.4(x)](#subsection-interpolation-on-a-hyperbolic-strip-prescribing-each-band-separately). Use [§17.4(xii)](#subsection-interpolation-on-a-hyperbolic-strip-a-residual-above-a-prescribed-level) to finish. $\square$

For general $H^\infty$ inputs it suffices to apply [(17.4.4)](#equation-interpolation-on-a-hyperbolic-strip-two-powers-of-the-local-maximum) to radial dilations and pass to the limit in the finitely many coefficients. No boundary regularity is required.

<a id="subsection-interpolation-on-a-hyperbolic-strip-a-residual-above-a-prescribed-level"></a>

### (xii) A residual above a prescribed level

We can choose polynomials in both theorems. After forming all the summands before division in [(17.4.2)](#equation-interpolation-on-a-hyperbolic-strip-2), apply to each the same product of smooth cutoffs in $k/2^n,l/2^n$ equal to one through one in absolute value. The kernels have uniformly bounded $L^1$ norm. The absolute sum bound changes by at most a fixed factor, the lower degrees are preserved, and all required nonzero coefficients lie in the part retained. No new terms are introduced by the cutoffs.

**A consequence for arbitrary higher terms.** Suppose $F=F_0+f$ is a row of norm at most one with $|F_0|\ge\delta>0$, $F_0$ constant and $f\in\mathcal J_R^m$, meaning each entry belongs to $\mathcal J_R$. There is a column $G_0$ and a scalar $t$ given by

$$
G_0=F_0^*/|F_0|^2,\qquad t=fG_0 .
$$

 For every fixed $B\ge1$ there is a polynomial $H$ of the form [(17.4.2)](#equation-interpolation-on-a-hyperbolic-strip-2) with bound depending only on $B,\delta$ for which

<a id="equation-interpolation-on-a-hyperbolic-strip-a-residual-above-a-prescribed-level"></a>

$$
G=G_0(1-t+H),\qquad 1-FG\in\mathcal J_{>BR}.
\tag{17.4.15}
$$

 Thus, apart from the linear correction, the required terms have the bounded absolute sum even for unrestricted higher Taylor terms in $F$.

Indeed ${\left\|t\right\|_{\infty}}\le2/\delta$. Take $d\ge2$ with $(d+1)^2>B$. Use [Theorem 17.4.2](#theorem-interpolation-for-products-with-a-lower-frequency-constraint) on $t$ and $t^{j-1}$ after scaling, for $2\le j\le d$, and add with alternating signs. This gives [(17.4.2)](#equation-interpolation-on-a-hyperbolic-strip-2) for a polynomial $H$ agreeing with $\sum_{j=2}^d(-t)^j$ through $BR$. Now use $FG_0=1+t$ and $t^{d+1}\in\mathcal J_{>BR}$. When $f$ has support in $R\le kl\le A R$, $A\le B$, [Theorem 17.4.1](#theorem-interpolation-modulo-higher-frequencies-on-a-hyperbolic-strip) treats the linear term too.

The calculation requires the lower bound only at the origin. It gives no small norm for $1-FG$, even under the full pointwise hypothesis.

<a id="subsection-interpolation-on-a-hyperbolic-strip-two-estimates-with-a-moving-endpoint"></a>

### (xiii) Two estimates with a moving endpoint

Here is a further consequence of packing [(17.4.8)](#equation-interpolation-on-a-hyperbolic-strip-the-input-to-the-construction-2). Normalize to $K=1$, so $m_i\le1$. Give the torus its product probability, and write $E_i$ for averaging on the rectangles of $\mathcal R_i$. A function of the whole first coordinate and the second coordinate through depth $n-i$ is allowed arbitrary dependence on $x$, but must be constant in $y$ on each second interval of $\mathcal R_i$. We call these the first functions at $i$. The second functions at $i$ have the reversed rule.

<a id="theorem-two-estimates-with-a-moving-endpoint"></a>

#### Theorem 17.4.4.

 There are nonnegative first and second functions $B_i^x,B_i^y$ at each $i$ such that

<a id="equation-interpolation-on-a-hyperbolic-strip-two-estimates-with-a-moving-endpoint"></a>

$$
\begin{aligned}
          E_i\exp(c B_i^x),\ E_i\exp(c B_i^y)&\le C,\\
          \Lambda_{s,t}:=\sum_{s\le j\le t}m_j
                                  &\le B_s^x+B_t^y\quad(s\le t).
 \end{aligned}
\tag{17.4.16}
$$

 Here $c>0,C<\infty$ are absolute. Thus two separate conditional bounds control *every* interval, even if its endpoints are chosen after both coordinates are known.

**A sharper description.** There is a pointwise split $m_i=a_i+b_i$, with nonnegative measurable terms, such that

<a id="equation-interpolation-on-a-hyperbolic-strip-two-estimates-with-a-moving-endpoint-2"></a>

$$
\sum_{i\ge s}a_i\le B_s^x,\qquad
                            \sum_{i\le t} b_i\le B_t^y.
\tag{17.4.17}
$$

 In fact take $r=\max_s(\Lambda_{s,n}-B_s^x)_+$. Lay out the $m_i$'s as successive intervals of these lengths and put the final length $r$ into the $b_i$'s. Then the first sum in [(17.4.17)](#equation-interpolation-on-a-hyperbolic-strip-two-estimates-with-a-moving-endpoint-2) is $(\Lambda_{s,n}-r)_+$. The second is $(r-\Lambda_{t+1,n})_+\le B_t^y$ by [(17.4.16)](#equation-interpolation-on-a-hyperbolic-strip-two-estimates-with-a-moving-endpoint), with an empty sum equal to zero. The split itself may depend on both complete coordinates.

<a id="subsection-interpolation-on-a-hyperbolic-strip-an-estimate-for-increasing-chains-of-indices"></a>

### (xiv) An estimate for increasing chains of indices

Use the positive operator $Tv=\sum_i m_i E_i v$. The proof in [§17.4(vii)](#subsection-interpolation-on-a-hyperbolic-strip-a-positive-operator-on-the-torus) with the dyadic averages in place of $L_i$ gives an absolute bound on $\left\|T\right\|_{2\to 2}$. Here $m_i$ is constant on the grid, so $E_i(m_i E_i v)=m_i E_i v$. Choose $D>1$ larger than twice that bound, and take $H=\sum_{j\ge0}(T/D)^j 1,\ w_i=E_i H$. These $w_i$ are new weights for this section. Then $w_i\ge1$ and

<a id="equation-interpolation-on-a-hyperbolic-strip-an-estimate-for-increasing-chains-of"></a>

$$
E_i\sum_j m_j w_j\le D w_i .
\tag{17.4.18}
$$

Fix a rectangle at $s$, with $y$ through depth $n-s$ and $x$ through $s$ known. As $i$ increases from $s$, keep this information and reveal $x$ through $i$. Values of $m_i,w_i$ are then known. For an expression involving only $m_j,w_j$ with $j\ge i$, the conditional average at this point is exactly $E_i$ of that expression. Indeed the extra known bits in $y$ are unused and the remaining $x$ bits are independent and uniform. This explains why [(17.4.18)](#equation-interpolation-on-a-hyperbolic-strip-an-estimate-for-increasing-chains-of) can be iterated even though the rectangle grids themselves are not nested.

For a sufficiently small absolute $\gamma>0$ put

$$
Z_i^x=\sum_{j\ge i} m_j\,\frac{w_j}{w_i}
                               \exp(\gamma\Lambda_{i,j}).
$$

 Then $E_i Z_i^x\le C$. To see this, bound the exponential by $e^\gamma\prod_{i\le l<j}(1+2\gamma m_l)$. On expanding, the terms with $k$ intermediate indices are increasing chains of length $k+1$, with the final weight $w_j$. At the last intermediate index average the sum over $j$ using [(17.4.18)](#equation-interpolation-on-a-hyperbolic-strip-an-estimate-for-increasing-chains-of), then repeat for each earlier index. Before division by $w_i$ the bound is $D^{k+1}w_i$, excluding the factor $e^\gamma (2\gamma)^k$. Sum for $2\gamma D<1$. Likewise $E_i Z_i^y\le C$ for the sum over $j\le i$ with $\Lambda_{j,i}$.

<a id="subsection-interpolation-on-a-hyperbolic-strip-comparison-on-the-first-and-last-units-of-mass"></a>

### (xv) Comparison on the first and last units of mass

For $i\ge s$ define $a_{s,i}$ as the portion of $m_i$ in the first unit of mass starting at $s$. That is,

$$
a_{s,i}=\min(m_i,(1-\Lambda_{s,i-1})_+),\qquad
                     L_s^x=\sum_{i\ge s} a_{s,i} Z_i^x.
$$

 Use $b_{t,j}$ from the last unit ending at $t$ and $L_t^y=\sum_{j\le t}b_{t,j} Z_j^y$ in reverse. Since $a_{s,i}$ is known when $x$ through $i$ has been revealed in the procedure in [§17.4(xiv)](#subsection-interpolation-on-a-hyperbolic-strip-an-estimate-for-increasing-chains-of-indices),

$$
E_s L_s^x\le C E_s\sum_{i\ge s} a_{s,i}\le C,\qquad
                            E_t L_t^y\le C .
$$

Suppose $\Lambda_{s,t}=M_0\ge2$. Then the portions $a_{s,i}, b_{t,j}$ are each probability weights, supported in $[s,t]$. For each pair of positive portions $i\le j$ and $\Lambda_{i,j}\ge M_0-2$. Since $b_{t,j}\le m_j,\ a_{s,i}\le m_i$,

$$
\begin{aligned}
 L_s^x&\ge e^{\gamma(M_0-2)}
                    \sum_{i,j}a_{s,i} b_{t,j} w_j/w_i,\\
 L_t^y&\ge e^{\gamma(M_0-2)}
                    \sum_{i,j}a_{s,i} b_{t,j} w_i/w_j .
 \end{aligned}
$$

 The product of the sums is at least one by Cauchy–Schwarz. Take

$$
B_s^x=1+\frac{1}{2\gamma}\log(1+L_s^x)
$$

 and similarly $B_t^y$. This proves [(17.4.16)](#equation-interpolation-on-a-hyperbolic-strip-two-estimates-with-a-moving-endpoint), including the case $M_0<2$ and the exponential bounds. $\square$

<a id="remark-exact-decomposition-and-the-number-of-strips"></a>

#### Remark 17.4.5. Exact decomposition and the number of strips

 The functions in [(17.4.16)](#equation-interpolation-on-a-hyperbolic-strip-two-estimates-with-a-moving-endpoint) are real majorants. The analytic weights in [(17.4.9)](#equation-interpolation-on-a-hyperbolic-strip-the-input-to-the-construction-3) interpolate through a prescribed level but can create higher coefficients. This construction alone need not give the exact sum $h$. For data in a single strip the decomposition [Theorem 17.3.2](#theorem-exact-decomposition-in-a-hyperbolic-strip) gives the exact sum with the bound in [(17.4.2)](#equation-interpolation-on-a-hyperbolic-strip-2). For finitely many strips the constants in [§17.3(xxvi)](#subsection-a-hyperbolic-strip-several-functions-and-a-common-lower-bound) can depend on their number. Uniform estimates for arbitrary collections do not follow.

<a id="section-a-holomorphic-gauge-for-boundary-distance"></a>

## 17.5. A holomorphic gauge for boundary distance

A holomorphic function with positive real part can serve as a gauge for distance to the boundary where a row component is small. The necessary comparison region depends on how many entries are in the row. This gives a sufficient condition for the correction argument.

Let $F=(f,f_2,\ldots,f_m)$ be a bounded analytic row on $\mathbb D^2$ with $\delta\le |F|\le1$, using Euclidean norms. Write $d(t)=1-|t|$. The following sufficient condition involves only one entry. There is no restriction on the other functions beyond the row bounds.

<a id="theorem-a-holomorphic-gauge-for-boundary-distance"></a>

#### Theorem 17.5.1.

 Let $0<r<\delta/4$, and suppose $P$ is holomorphic on the bidisk with positive real part. Assume

<a id="equation-a-holomorphic-gauge-for-boundary-distance"></a>

$$
\boxed{\quad c\, d(t)\le{\operatorname{Re}} P(z,t)\le |P(z,t)|
                        \le C\,d(t) \quad}
\tag{17.5.1}
$$

 for some $c,C>0$, on the indicated set.

- For $m=2$ it suffices to assume [(17.5.1)](#equation-a-holomorphic-gauge-for-boundary-distance) on the band

  $$
  r<|f(z,t)|<2r .
  $$

- For any finite $m$ it suffices to assume [(17.5.1)](#equation-a-holomorphic-gauge-for-boundary-distance) on

  $$
  |f(z,t)|<3r .
  $$

Then $FG=1$ for a bounded analytic column $G$, with

$$
{\left\|G\right\|_{\infty}}\le K(m,\delta,r,c,C).
$$

 The estimate allows moving zeros, multiple zeros and arbitrarily many boundary scales. No norm bound on $P$ is required off the indicated set.

For a pair, the main step is a Cauchy integral whose kernel is holomorphic in the parameter $z$ and in the integration variable near the support of a derivative. For longer rows we also use a division estimate from the proof of [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices) and its power variants. [§17.5(xviii)](#subsection-a-holomorphic-gauge-for-boundary-distance-how-the-extended-tests-differ) and [§17.5(xix)](#subsection-a-holomorphic-gauge-for-boundary-distance-a-band-containing-an-entire-analytic-disk) give examples and a limitation of [(17.5.1)](#equation-a-holomorphic-gauge-for-boundary-distance).

<a id="subsection-a-holomorphic-gauge-for-boundary-distance-interpolating-a-bounded-function-modulo"></a>

### (i) Interpolating a bounded function modulo $f$

Let $O\subset\mathbb D_z$ be open. Fix $r<a<b<2r$, with $b-a$ bounded below by a fixed multiple of $r$. Assume [(17.5.1)](#equation-a-holomorphic-gauge-for-boundary-distance) on

$$
{\mathcal T}=\{(z,t)\in O\times{\mathbb D}:a<|f(z,t)|<b\}.
$$

 Suppose also that $|t|\ge s>0$ there. We remove this last restriction by using two choices of band.

<a id="lemma-interpolating-a-bounded-function-modulo"></a>

#### Lemma 17.5.2.

 For any bounded holomorphic $h$ on $\{(z,t)\in O\times{\mathbb D}:|f(z,t)|<b\}$ there is $H\in{H^\infty}(O\times{\mathbb D})$ with

<a id="equation-a-holomorphic-gauge-for-boundary-distance-interpolating-a-bounded-function-modulo"></a>

$$
{\left\|H\right\|_{\infty}}\le K{\left\|h\right\|_{\infty}},\qquad
              H=h-f U\quad\text{where }|f|\le a,
\tag{17.5.2}
$$

 with $U$ bounded by $K{\left\|h\right\|_{\infty}}$ on $O\times{\mathbb D}$ and holomorphic where $|f|<a$. In particular this interpolates at zeros with multiplicities. Here $K$ depends only on $r,c,C,s$ and the relative band width. The construction is linear in $h$.

**Cutoff.** Choose a smooth function $\chi$ of a complex number, one on a neighborhood of $\{|v|\le a\}$ and zero on a neighborhood of $\{|v|\ge b\}$, with gradient bounded by $K/r$. Set $A=\chi(f) h$, extended by zero. Consider

$$
h_1=\frac{\partial_{\bar z}A}{f},\qquad
       h_2=\frac{\partial_{\bar t}A}{f}
$$

 with both defined as zero off the band. These functions are smooth, supported in the band relative to $O\times{\mathbb D}$, and

<a id="equation-a-holomorphic-gauge-for-boundary-distance-interpolating-a-bounded-function-modulo-2"></a>

$$
\partial_{\bar z} h_2=\partial_{\bar t}h_1,\qquad
    |h_1|\le\frac{K{\left\|h\right\|_{\infty}}}{1-|z|},\qquad
    |h_2|\le\frac{K{\left\|h\right\|_{\infty}}}{d(t)} .
\tag{17.5.3}
$$

 Indeed the estimates use only derivatives of the bounded bidisk function $f$ and the cutoff. A bounded solution of ${\bar\partial} U=h_1\,d\bar z+h_2\,d\bar t$ gives $H=A-fU$.

<a id="subsection-a-holomorphic-gauge-for-boundary-distance-an-angular-estimate-and-a-sum-over-scales"></a>

### (ii) An angular estimate and a sum over scales

For $(z,t)\in{\mathcal T},\ w\in{\mathbb D}$, write $p=P(z,t)$, $q=P(z,w)$. Choose $L$ so large that $s L c\ge 3$ and set

<a id="equation-a-holomorphic-gauge-for-boundary-distance-an-angular-estimate-and-a-sum"></a>

$$
R=t(1+L p),\qquad
   k(z,t,w)=
         \frac{R-t}{R-w}
           \frac{4\sqrt p\,\sqrt q}{(\sqrt p+\sqrt q)^2}.
\tag{17.5.4}
$$

 Both square roots are principal. All three complex variables enter holomorphically on this open set. In fact

$$
|R|\ge |t|(1+L c\,d(t))\ge 1+2d(t),\qquad
                    |R-t|\le LC\,d(t).
$$

 Thus the first denominator has no zero there, and the angles of the roots lie in $(-\pi/4,\pi/4)$. In particular $k(z,w,w)=1$ when $(z,w)\in{\mathcal T}$.

We have $|R-w|\ge2d(t)$ and $|w-t|\le |R-w|+LC\,d(t)$. Also $|\sqrt p+\sqrt q|\ge (|\sqrt p|+|\sqrt q|)/\sqrt2$. Consequently

<a id="equation-a-holomorphic-gauge-for-boundary-distance-an-angular-estimate-and-a-sum-2"></a>

$$
|k(z,t,w)|\le K\frac{d(t)}{d(t)+|w-t|}
       \min\left\{\sqrt{\frac{|q|}{d(t)}},
                        \sqrt{\frac{d(t)}{|q|}}\right\}.
\tag{17.5.5}
$$

 For fixed $w$, the minimum in [(17.5.5)](#equation-a-holomorphic-gauge-for-boundary-distance-an-angular-estimate-and-a-sum-2) is summable over the dyadic scales of $d(t)$ with an absolute bound, regardless of how small or large $|q|>0$ is.

The first factor in [(17.5.5)](#equation-a-holomorphic-gauge-for-boundary-distance-an-angular-estimate-and-a-sum-2) is needed even when there is just one scale. It makes the angular integral summable far from $w$. In particular we have not assumed that the projection of the band onto the $t$-disk has small angular measure.

**Where [(17.5.4)](#equation-a-holomorphic-gauge-for-boundary-distance-an-angular-estimate-and-a-sum) is used.** Only points of the band in the integration variable will enter the integral. A pole as a function of $t$ elsewhere is harmless. This is important, for instance, when a component of $\{|f|<a\}$ contains $t=0$.

<a id="subsection-a-holomorphic-gauge-for-boundary-distance-estimating-the-area-integral"></a>

### (iii) Estimating the area integral

Use ordinary planar area $dA(t)$ and put

<a id="equation-a-holomorphic-gauge-for-boundary-distance-estimating-the-area-integral"></a>

$$
U(z,w)=\frac1\pi\int_{{\mathbb D}}
                    \frac{k(z,t,w)\,h_2(z,t)}{w-t}\,dA(t),
\tag{17.5.6}
$$

 where the numerator is zero outside the band. For $d_0=2^{-j}$, $j\ge0$, let $S$ be the annulus $d_0/2<d(t)\le d_0$. By [(17.5.3)](#equation-a-holomorphic-gauge-for-boundary-distance-interpolating-a-bounded-function-modulo-2) and [(17.5.5)](#equation-a-holomorphic-gauge-for-boundary-distance-an-angular-estimate-and-a-sum-2), on this annulus the absolute integrand is bounded by

$$
K{\left\|h\right\|_{\infty}}\,
       \min\left\{\sqrt{|q|/d_0},\sqrt{d_0/|q|}\right\}
       \frac{1}{|w-t|(d_0+|w-t|)} .
$$

 The last fraction has integral at most an absolute constant on $S$, uniformly in $w$. Indeed, for $|w-t|\le d_0$ use the planar integral of $1/(d_0|w-t|)$. For $D\ge d_0$,

$$
\operatorname{area}\{t\in S: |w-t|\le 2D\}\le K D d_0 .
$$

 Each centered circle in the annulus has intersection of arc length at most $K D$ with the disk of radius $2D$. Integrate in the radius. The contribution of $D<|w-t|\le2D$ is therefore at most $K d_0/D$. Take $D=2^k d_0,\ k\ge0$, and sum.

The two geometric sums over $d_0$ on either side of $|q|$ now give

<a id="equation-a-holomorphic-gauge-for-boundary-distance-estimating-the-area-integral-2"></a>

$$
{\left\|U\right\|_{\infty}}\le K{\left\|h\right\|_{\infty}} .
\tag{17.5.7}
$$

 This bound uses no derivatives of $P$.

It remains to check both components of the equation for $U$. An ordinary choice of Cauchy kernel depending on the geometry of each individual slice could give the wrong derivative in $z$. Formula [(17.5.4)](#equation-a-holomorphic-gauge-for-boundary-distance-an-angular-estimate-and-a-sum) will allow integration by parts in $t$ without introducing any extra term from that dependence.

<a id="subsection-a-holomorphic-gauge-for-boundary-distance-no-boundary-term-or-extra-residue"></a>

### (iv) No boundary term or extra residue

For $0<\epsilon<1/8$, multiply the integrand in [(17.5.6)](#equation-a-holomorphic-gauge-for-boundary-distance-estimating-the-area-integral) by a smooth radial cutoff $\rho_\epsilon(t)$ which vanishes for $d(t)\le\epsilon$, equals one for $d(t)\ge2\epsilon$, and has gradient at most $K/\epsilon$. Call the result $U_\epsilon$. By the fundamental solution $1/(\pi(w-t))$ of $\partial_{\bar w}$, and since the diagonal kernel equals one on the support of $h_2$, we have

$$
\partial_{\bar w}U_\epsilon
                              =\rho_\epsilon(w) h_2(z,w).
$$

 These identities may all be read in distributions. The integrands with the cutoff have compact support in $t$, and the kernel singularity is locally integrable.

For the other derivative use [(17.5.3)](#equation-a-holomorphic-gauge-for-boundary-distance-interpolating-a-bounded-function-modulo-2) and holomorphy in $z$ to replace $\partial_{\bar z} h_2$ by $\partial_{\bar t} h_1$. Integrate by parts in $t$. This gives

<a id="equation-a-holomorphic-gauge-for-boundary-distance-no-boundary-term-or-extra-residue"></a>

$$
\partial_{\bar z} U_\epsilon
     =\rho_\epsilon(w)h_1(z,w)
       -\frac1\pi\int_{{\mathbb D}}
         \frac{(\partial_{\bar t}\rho_\epsilon) k(z,t,w)h_1(z,t)}
                    {w-t}\,dA(t) .
\tag{17.5.8}
$$

 The sign in the first term comes from $\partial_{\bar t}(1/(\pi(w-t)))=-\delta_w(t)$. There is no derivative of $k$ on the support, by [(17.5.4)](#equation-a-holomorphic-gauge-for-boundary-distance-an-angular-estimate-and-a-sum). Products with $h_j$ can be extended by zero, since the cutoff defining them has its derivative supported strictly inside the band.

On compact subsets of $O\times{\mathbb D}$ the last integral tends to zero. In its support $|w-t|$ is bounded below for small $\epsilon$, $h_1$ is bounded there by [(17.5.3)](#equation-a-holomorphic-gauge-for-boundary-distance-interpolating-a-bounded-function-modulo-2), and $|k|\le K' d(t)$ by [(17.5.5)](#equation-a-holomorphic-gauge-for-boundary-distance-an-angular-estimate-and-a-sum-2). The area is $O(\epsilon)$. The same bounds and [(17.5.3)](#equation-a-holomorphic-gauge-for-boundary-distance-interpolating-a-bounded-function-modulo-2) show that $U_\epsilon\to U$ locally uniformly. We obtain both derivative identities for $U$. Thus $H=A-fU$ is holomorphic and [(17.5.7)](#equation-a-holomorphic-gauge-for-boundary-distance-estimating-the-area-integral-2) proves [(17.5.2)](#equation-a-holomorphic-gauge-for-boundary-distance-interpolating-a-bounded-function-modulo). $\square$

<a id="subsection-a-holomorphic-gauge-for-boundary-distance-two-cutoffs-and-one-disk-partition"></a>

### (v) Two cutoffs and one disk partition

Suppose first that a bounded analytic column $Y$ solving $FY=1$ is available on $\{|f|<2r\}$, with a uniform bound. It is enough to have such columns separately over the open sets $O$ in the $z$-disk used below. For $m=2$ use $Y=(0,1/f_2)^t$, with norm at most $2/\delta$ since $|f|<2r<\delta/2$.

Use two choices of closed intervals $[a,b]$ in the range $(r,2r)$, namely

$$
[9r/8,10r/8],\qquad [14r/8,15r/8].
$$

 On a set where $|f(z,0)|$ has oscillation less than $r/32$, one of these intervals has distance more than $r/8$ from the range there. The same choice gives distance more than $r/10$ on an open neighborhood $O$ of the set. For $(z,t)\in{\mathcal T}$ we then have $|t|\ge r/20$, since $|f(z,t)-f(z,0)|\le2|t|$ by Schwarz's lemma.

Apply [Lemma 17.5.2](#lemma-interpolating-a-bounded-function-modulo) to the entries of $Y$. Its extension $H$ satisfies $1-FH=f F U$ where $|f|<a$. Hence

$$
D=(1-FH)/f
$$

 is holomorphic on $O\times{\mathbb D}$, using $F U$ where needed, and uniformly bounded by [(17.5.2)](#equation-a-holomorphic-gauge-for-boundary-distance-interpolating-a-bounded-function-modulo) there and by division where $|f|\ge a$. If $f$ is identically zero on a component, use $D=0$ on that component. Thus $H+e_1 D$ is the desired local solution, where $e_1$ is the first coordinate column.

Take a smooth partition of unity in $z$ on whose supports $f(z,0)$ has oscillation less than $r/32$, as in the disk partition lemma of [§6.5(ii)](structured-data-and-the-singular-reduction.md#subsection-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives). The partition can have any smaller fixed oscillation bound needed below. [§17.5(vi)](#subsection-a-holomorphic-gauge-for-boundary-distance-joining-the-local-solutions) recalls why these local solutions suffice.

<a id="subsection-a-holomorphic-gauge-for-boundary-distance-joining-the-local-solutions"></a>

### (vi) Joining the local solutions

For precision the disk fact used here is the following consequence of [(6.5.2)](structured-data-and-the-singular-reduction.md#equation-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives), [(6.5.3)](structured-data-and-the-singular-reduction.md#equation-monomial-parameters-and-analytic-partitions-partitions-with-controlled-derivatives-2), [(6.5.5)](structured-data-and-the-singular-reduction.md#equation-monomial-parameters-and-analytic-partitions-a-disk-integral-on-a-parameterized). For the chosen oscillation, one has a locally finite smooth partition $(\omega_\lambda)$ such that

$$
\sum_\lambda |\nabla\omega_\lambda(z)|\le\sigma(z),\qquad
 (1-|z|)\sigma(z)\le K,\qquad \int_{Q_I}\sigma\,dA\le K |I|,
$$

 where $Q_I$ is the boundary square over an arc $I$ of normalized length $|I|$, of radial depth $|I|$. For data bounded by $\sigma$ there is a bounded linear disk solution of the $\partial_{\bar z}$ equation with norm bound depending only on $K$, preserving holomorphic dependence on $w$. The kernel may be chosen for the common density $\sigma$.

Let $Y^\lambda$ denote the local solutions just obtained, on open neighborhoods of the supports times ${\mathbb D}$, and form

$$
A=\sum_\lambda\omega_\lambda Y^\lambda,\qquad
                     b=\partial_{\bar z} A .
$$

 Then $F A=1,\ F b=0$, and $|b|\le K'\sigma$. In particular

$$
h_{ij}=A_i b_j-A_j b_i,\qquad
                        \sum_i f_i h_{ij}=b_j
$$

 are controlled by a fixed multiple of the same density. Here $f_1=f$. Apply the linear construction to obtain a bounded skew-symmetric matrix $V$, holomorphic in $w$, such that $\partial_{\bar z}V_{ij}=h_{ij}$. Then

$$
G_j=A_j-\sum_i f_i V_{ij}
$$

 satisfies $FG=1$ by skew symmetry, and has zero $\partial_{\bar z}$ derivative. This proves the desired uniform estimate on the bidisk.

This finishes the proof of [Theorem 17.5.1](#theorem-a-holomorphic-gauge-for-boundary-distance) for a pair. For longer rows we have reduced the assertion to constructing $Y$ on the indicated sublevel sets. We will use the full strength of [(17.5.1)](#equation-a-holomorphic-gauge-for-boundary-distance) there.

<a id="subsection-a-holomorphic-gauge-for-boundary-distance-equations-for-successive-powers"></a>

### (vii) Equations for successive powers

We use the following fact for the full row $F$ without any condition on $P$. For each $n\ge1$ there exist $E_n$ and a column $V_n$ on the bidisk with

<a id="equation-a-holomorphic-gauge-for-boundary-distance-equations-for-successive-powers"></a>

$$
|1-E_n|\le C_0 |w|^{8n},\qquad
        F V_n=w^{2n} E_n,\qquad
        {\left\|V_n\right\|_{\infty}}\le C_0,
\tag{17.5.9}
$$

 where $C_0$ depends only on $m,\delta$. This is [(10.1.2)](cofactors-and-the-analytic-correction.md#equation-contour-formulas-and-determinant-splitting-a-second-use-of-the-contour-2) in [§10.1(i)](cofactors-and-the-analytic-correction.md#subsection-contour-formulas-and-determinant-splitting-a-second-use-of-the-contour-argument) and [§10.1(v)](cofactors-and-the-analytic-correction.md#subsection-contour-formulas-and-determinant-splitting-the-corresponding-exterior-algebra-test), with coordinates interchanged. It follows from the interpolation on $w^n=\beta$ with bound $1/|\beta|$ and the contour argument for [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices).

For every fixed power of two $J\ge1$ we may consequently take bounded analytic columns $X_0$, $X_n$ for $n\ge1$, with

<a id="equation-a-holomorphic-gauge-for-boundary-distance-equations-for-successive-powers-2"></a>

$$
FX_0=E_J,\qquad FX_n=w^{2n}E_{J n},\qquad
                       \sup_{n\ge0}{\left\|X_n\right\|_{\infty}}\le C_J .
\tag{17.5.10}
$$

 Indeed at each doubling use

$$
\begin{aligned}
    E_{2l}-E_l&=F D_l,\\
    D_l&=w^{4l} U_l V_{2l}-w^{14l} U_{2l}V_l,\qquad
                              U_l=(1-E_l)/w^{8l}.
 \end{aligned}
$$

 This follows by expanding $E_{2l}(1-E_l)-E_l(1-E_{2l})$. All $U_l$ are uniformly bounded. For $n\ge1$ start with $V_n$ and add $w^{2n}D_l$ at $l=n,2n,\ldots,J n/2$. For $n=0$ first take a bounded disk corona column $B(z)$ at $w=0$. Write $1-F B=w b$ with $b$ bounded. Then

$$
F\big(E_1(1+w b)B+b^2 V_1\big)=E_1 .
$$

 Add the corrections from $l=1$ to $J/2$. Empty sums are understood when $J=1$.

The important independence in [(17.5.10)](#equation-a-holomorphic-gauge-for-boundary-distance-equations-for-successive-powers-2) is that the error constant $C_0$ in [(17.5.9)](#equation-a-holomorphic-gauge-for-boundary-distance-equations-for-successive-powers) does not grow with $J$, although the column bounds may do so.

<a id="subsection-a-holomorphic-gauge-for-boundary-distance-a-bounded-substitute-for"></a>

### (viii) A bounded substitute for $1/w$

For each partition support in [§17.5(v)](#subsection-a-holomorphic-gauge-for-boundary-distance-two-cutoffs-and-one-disk-partition) shrink $O$ if necessary so that the oscillation of $|f(z,0)|$ there is less than $r/16$. Thus either

$$
|f(z,0)|>9r/4\text{ on }O
                 \quad\text{or}\quad |f(z,0)|< 5r/2\text{ on }O .
$$

 We work on

$$
{\mathcal U}=\{(z,w)\in O\times{\mathbb D}: |f(z,w)|<2r\}.
$$

 There is a holomorphic scalar $b$ on ${\mathcal U}$ such that

<a id="equation-a-holomorphic-gauge-for-boundary-distance-a-bounded-substitute-for"></a>

$$
|b|\le1,\qquad |1-wb|\le K d(w) .
\tag{17.5.11}
$$

In the first case $|w|\ge r/8$ on ${\mathcal U}$. Take $B=1/w$. In the second case [(17.5.1)](#equation-a-holomorphic-gauge-for-boundary-distance) at zero gives $|P(z,0)|\ge c$ and we take

$$
B=\frac{1-P(z,w)/P(z,0)}{w}.
$$

 The numerator vanishes at $w=0$, giving a removable singularity. On $|w|\le 1/2$, the disk map

$$
\frac{P(z,w)-P(z,0)}
                    {P(z,w)+\overline{P(z,0)}}
$$

 has modulus at most $|w|$ by Schwarz's lemma. Thus $|P(z,w)-P(z,0)|\le4|w|{\operatorname{Re}} P(z,0)$ there, so $|B|\le4$. Away from zero use [(17.5.1)](#equation-a-holomorphic-gauge-for-boundary-distance) directly.

In either case $|1-wB|\le C_1 d(w)$ and $|B|\le1+C_2 d(w)$ on ${\mathcal U}$. For the second bound on $|w|\ge1/2$, divide $1+C_1d(w)$ by $|w|$. On $|w|<1/2$ increase $C_2$ using the uniform bound. Now $b=B/(1+L P)$ with $L c\ge C_2$ satisfies [(17.5.11)](#equation-a-holomorphic-gauge-for-boundary-distance-a-bounded-substitute-for), using $|P|\le C d(w)$ once more. $\square$

<a id="subsection-a-holomorphic-gauge-for-boundary-distance-a-holomorphic-solution-on-the-sublevel-set"></a>

### (ix) A holomorphic solution on the sublevel set

Choose a large parameter $A>1$ and let $n$ run over the powers of two starting at $1$. On ${\mathcal U}$ put

$$
v_0=1-\exp(-A P),\qquad
              v_n=\exp(-A n P)-\exp(-2A n P).
$$

 The sum of all weights is one by telescoping. With $d=d(w)$,

<a id="equation-a-holomorphic-gauge-for-boundary-distance-a-holomorphic-solution-on-the-sublevel"></a>

$$
|v_0|\le\min(2,AC d),\qquad
                |v_n|\le A n C d\exp(-A n c d).
\tag{17.5.12}
$$

 In particular the sum of the absolute values is uniformly bounded by summing a geometric progression for $A n d\le1$ and an exponentially decreasing tail afterwards.

Use $b$ from [(17.5.11)](#equation-a-holomorphic-gauge-for-boundary-distance-a-bounded-substitute-for) and the columns from [(17.5.10)](#equation-a-holomorphic-gauge-for-boundary-distance-equations-for-successive-powers-2). The column

$$
Y_0=v_0 X_0+\sum_{n=1,2,4,\ldots}
                                      v_n b^{2n}X_n
$$

 is bounded and holomorphic on ${\mathcal U}$, by [(17.5.12)](#equation-a-holomorphic-gauge-for-boundary-distance-a-holomorphic-solution-on-the-sublevel) and convergence on compact sets. The error coming from replacing $(w b)^{2n}$ by one is bounded by

$$
\sum_{n=1,2,4,\ldots}|v_n|\, 2n Kd\le K_1/A ,
$$

 using [(17.5.11)](#equation-a-holomorphic-gauge-for-boundary-distance-a-bounded-substitute-for), [(17.5.12)](#equation-a-holomorphic-gauge-for-boundary-distance-a-holomorphic-solution-on-the-sublevel) and summability of $(A n d)^2\exp(-c A n d)$. The errors from the factors $E$ together cost at most

$$
C_0\left(ACd\exp(-8Jd)+
      \sum_{n=1,2,4,\ldots} A n C d\exp(-8J n d)\right)
                                                    \le K_2 A/J .
$$

 This time use [(17.5.9)](#equation-a-holomorphic-gauge-for-boundary-distance-equations-for-successive-powers), $|w b|\le1$ and the same dyadic sum. Thus $|1-FY_0|\le K_1/A+K_2 A/J$. Taking $A$ large and then $J$ a sufficiently large fixed power of two gives $|FY_0|\ge1/2$. Use $Y=Y_0/(FY_0)$ on ${\mathcal U}$. [§17.5(v)](#subsection-a-holomorphic-gauge-for-boundary-distance-two-cutoffs-and-one-disk-partition) and [§17.5(vi)](#subsection-a-holomorphic-gauge-for-boundary-distance-joining-the-local-solutions) now give the global solution. This proves [Theorem 17.5.1](#theorem-a-holomorphic-gauge-for-boundary-distance). $\square$

<a id="subsection-a-holomorphic-gauge-for-boundary-distance-zeros-following-a-moving-direction"></a>

### (x) Zeros following a moving direction

The choice $P(z,t)=1-a(z)t$ works whenever $a$ is a disk Schur function and

$$
|1-a(z)t|\le C(1-|t|)
$$

 on the required set. The lower bound in [(17.5.1)](#equation-a-holomorphic-gauge-for-boundary-distance) is automatic. Here is a family with uniform constants and motion around the entire circle.

For each $n\ge1$ put

$$
\begin{gathered}
       \epsilon=2^{-n}/100,\qquad Q(z)=(1+z)/(1-z),\\
       a(z)=\exp\{-\epsilon(1+(i/2)\log Q(z))\},\\
       \lambda_j=1-2^{-j},\qquad
       B_n(u)=\prod_{j=1}^n\frac{\lambda_j-u}{1-\lambda_j u}.
 \end{gathered}
$$

 The logarithm is principal. Then $1-2\epsilon\le|a(z)|<1$, and the argument of $a$ on the real diameter has an unbounded continuous lift. Consider, for any fixed integer $l\ge1$,

<a id="equation-a-holomorphic-gauge-for-boundary-distance-zeros-following-a-moving-direction"></a>

$$
f(z,t)=B_n(a(z)t)^l +h(z,t) .
\tag{17.5.13}
$$

 Below we specify an allowed fixed small norm for an arbitrary holomorphic perturbation $h$. Constant rescaling to normalize a row is harmless.

For the unperturbed examples the roots are $t=\lambda_j/a(z)$, of multiplicity $l$. They remain in the disk and have distances to the boundary comparable to $2^{-j}$. For each $j$ their arguments run through every angle. In particular, a single fixed cone pointing to a fixed boundary point cannot account for these trajectories with a constant independent of $n$.

We verify the estimate on a sublevel of [(17.5.13)](#equation-a-holomorphic-gauge-for-boundary-distance-zeros-following-a-moving-direction) independently of both $n$ and the perturbation. For clarity this does not require following or labeling the zeros after perturbation.

<a id="subsection-a-holomorphic-gauge-for-boundary-distance-a-uniform-band-for-all-the-products"></a>

### (xi) A uniform band for all the products

Write $\rho(u,v)=|u-v|/|1-\bar v u|$. There is a number $\kappa>0$, independent of $n$, such that

<a id="equation-a-holomorphic-gauge-for-boundary-distance-a-uniform-band-for-all-the"></a>

$$
|B_n(u)|<\kappa
                   \quad\Longrightarrow\quad
              \rho(u,\lambda_j)<1/4\text{ for some }j .
\tag{17.5.14}
$$

 In fact

$$
1-\rho(u,\lambda_j)^2
   =\frac{(1-|u|^2)(1-\lambda_j^2)}{|1-\lambda_j u|^2}
 \le 4\min\left\{\frac{d(u)}{2^{-j}},\,\frac{2^{-j}}{d(u)}\right\}.
$$

 The denominator before squaring is at least $\max(d(u),2^{-j})$. Summing gives an absolute bound. When all distances are at least $1/4$, use $-\log x\le K(1-x^2)$ for $1/4\le x\le1$ to get [(17.5.14)](#equation-a-holomorphic-gauge-for-boundary-distance-a-uniform-band-for-all-the).

If $\rho(u,\lambda_j)<1/4$, the lower bound $d(u)\ge(3/5) 2^{-j}$ follows by taking the largest modulus on the pseudohyperbolic disk. Also $|1-u|\le K 2^{-j}$ by the formula $u=(\lambda_j-v)/(1-\lambda_j v)$ for $|v|<1/4$. With $u=a(z)t$ this gives

$$
d(t)\ge d(u)-2\epsilon\ge \tfrac12 2^{-j},\qquad
                       |1-a(z)t|\le K' d(t).
$$

 Thus ${\left\|h\right\|_{\infty}}\le\kappa^l/4$ and $3r\le\kappa^l/2$ suffice for [(17.5.1)](#equation-a-holomorphic-gauge-for-boundary-distance) on $|f|<3r$. If the row is normalized by a fixed common factor, shrink $r$ correspondingly. [Theorem 17.5.1](#theorem-a-holomorphic-gauge-for-boundary-distance) applies to [(17.5.13)](#equation-a-holomorphic-gauge-for-boundary-distance-zeros-following-a-moving-direction) and arbitrary remaining bounded entries satisfying the joint lower bound.

For a pair another simple choice is $P=1/N$ when the transition band lies at distances between $c_1/N$ and $C_1/N$ from the boundary. This includes $f=t^N$. The interior of the sublevel can then contain a disk tending to the full unit disk, so requiring [(17.5.1)](#equation-a-holomorphic-gauge-for-boundary-distance) only on the band is useful.

<a id="subsection-a-holomorphic-gauge-for-boundary-distance-even-allowing-linear-combinations"></a>

### (xii) Even allowing linear combinations

We show that the special rows from the fixed-monomial reduction in [§9.1](curves-graphs-and-singular-inner-functions.md#section-an-atomic-singular-inner-function) need not admit [(17.5.1)](#equation-a-holomorphic-gauge-for-boundary-distance) with uniform constants. This fact continues to hold if one may choose any normalized constant linear combination of the two entries for the band.

Fix $0<\eta<1/10$, $0<\epsilon<\min(10^{-3},\eta/4)$, and an integer $k\ge\max(10,2/\eta)$. For $M\to\infty$, put $y=w^M$, $N=kM$, and

<a id="equation-a-holomorphic-gauge-for-boundary-distance-even-allowing-linear-combinations"></a>

$$
\begin{aligned}
   A(w)&=w^2+1/4,\qquad B(w)=w,\\
   f_M&=y^k+\epsilon^2 A(w),\\
   g_M&=y^k+\epsilon y+\epsilon^2 B(w).                         \end{aligned}
\tag{17.5.15}
$$

 These entries have exactly the form [(9.1.3)](curves-graphs-and-singular-inner-functions.md#equation-an-atomic-singular-inner-function-a-single-high-power-of-one). Their norms are bounded by two. For large $M$ the maximum of their moduli is at least $\epsilon^2/20$. Indeed on $|w|\le3/4$ use $\max(|A|,|B|)\ge1/8$ and uniform decay of $y$. On $|w|\ge3/4$, use $|A|\ge5/16$ if $|y|<4\epsilon$, and otherwise

$$
|g_M-f_M|\ge\epsilon |y|-\tfrac94\epsilon^2.
$$

 These rows have uniform corona estimates by the disk theorem.

<a id="claim-an-obstruction-uniform-over-linear-combinations"></a>

#### Claim 17.5.3. An obstruction uniform over linear combinations

 Fix any $0<r<\epsilon^2/200$. For each $M$ consider any $f^*=\lambda f_M+\mu g_M$ with $|\lambda|^2+|\mu|^2=1$. There are no constants $c,C>0$ and holomorphic functions $P_M$ of positive real part satisfying [(17.5.1)](#equation-a-holomorphic-gauge-for-boundary-distance) on $r<|f^*|<2r$ for an unbounded sequence of $M$. The coefficients can change with $M$. Fixing $z=0$ reduces the claim to $P_M$ on a single disk.

<a id="subsection-a-holomorphic-gauge-for-boundary-distance-a-bounded-depth-and-a-dense-array-near-an-arc"></a>

### (xiii) A bounded depth and a dense array near an arc

Put $L(w)=\lambda A(w)+\mu B(w)$. It has a zero in $|w|\le1/2$ by the product of its roots if $\lambda\ne0$, and by inspection otherwise. On $|w|\le3/4$ its maximum modulus is at least $1/3$ by the coefficients of $w,w^2$. Since $f^*-\epsilon^2 L\to0$ uniformly there, the band meets $|w|\le3/4$ for all sufficiently large $M$.

There is an arc of length at least an absolute constant on which $|L|\ge1/3$, by the same coefficient estimate at radius 1 and the uniform derivative bound. At each $M$-th root of unity $\xi$ in that arc consider

$$
q(Y)=(\lambda+\mu)Y^k+\epsilon\mu Y+
                                             \epsilon^2 L(\xi).
$$

 This polynomial has a root $Y_0$ with

$$
\epsilon^2/10\le|Y_0|\le a_k:=1-1/(5k)<1 .
$$

 If $|\lambda+\mu|\ge3\epsilon|\mu|$, the leading term dominates on $|Y|=a_k$, since $a_k^k\ge4/5$ and $|\lambda+\mu|\ge\epsilon$ in this case. The latter follows immediately if $|\mu|\ge1/3$, and otherwise by the reverse triangle inequality. If $|\lambda+\mu|<3\epsilon|\mu|$, then $|\mu|>1/2$ and the linear term dominates at radius $1/4$. Apply Rouché's theorem. The lower bound for every root in the unit disk follows from $|L(\xi)|\ge1/3$.

Take a logarithm of $Y_0$ with imaginary part of modulus at most $\pi$. For $\epsilon^2/100\le s\le1$, put

$$
w_s=\xi\exp\big((\log s+\log Y_0)/M\big).
$$

 Then $f^*(w_s)=q(sY_0)+O_{\epsilon,k}(1/M)$, uniformly. At $s=1$ the first term vanishes, and at the other end its modulus exceeds $\epsilon^2/4$. Hence the band contains a point within $K/M$ of $\xi$ at depth between $1/(K M)$ and $K/M$ for some fixed $K=K(\epsilon,k)$.

<a id="subsection-a-holomorphic-gauge-for-boundary-distance-a-positive-real-part-cannot-do-both"></a>

### (xiv) A positive real part cannot do both

At every point just obtained the supposed $P_M$ has $|P_M|\le CK/M$. On a subarc of fixed positive length at radius $1-1/M$ it follows that

<a id="equation-a-holomorphic-gauge-for-boundary-distance-a-positive-real-part-cannot-do"></a>

$$
|P_M|\le K'/M .
\tag{17.5.16}
$$

 Indeed shorten the original arc by a fixed fraction on both ends. Every point on the shorter concentric arc at this radius is within $K''/M$ of one of the band points, with both depths comparable to $1/M$. Their pseudohyperbolic distance is bounded away from one by

$$
1-\rho(u,v)^2=
          \frac{(1-|u|^2)(1-|v|^2)}{|1-\bar v u|^2}.
$$

 The half-plane Schwarz–Pick estimate then compares the two moduli up to a fixed factor, proving [(17.5.16)](#equation-a-holomorphic-gauge-for-boundary-distance-a-positive-real-part-cannot-do).

The function $H=P_M/(1+P_M)$ has modulus at most one and no zeros. On the shorter arc $\log |H|\le\log(K'/M)$. The Poisson formula on the disk of radius $1-1/M$ gives

$$
\sup_{|w|\le3/4}|H(w)|\longrightarrow0 ,
$$

 since the harmonic measure of that arc has a common positive lower bound there. Thus $P_M$ tends uniformly to zero on $|w|\le3/4$. At the first band point of [§17.5(xiii)](#subsection-a-holomorphic-gauge-for-boundary-distance-a-bounded-depth-and-a-dense-array-near-an-arc), ${\operatorname{Re}} P_M\ge c/4$, a contradiction. $\square$

**Conclusion.** The holomorphic estimate [(17.5.1)](#equation-a-holomorphic-gauge-for-boundary-distance) gives a direct solution in a class allowing branches to move and merge. The obstruction in [(17.5.15)](#equation-a-holomorphic-gauge-for-boundary-distance-even-allowing-linear-combinations) is only to that sufficient condition. In particular it would be incorrect to infer [(17.5.1)](#equation-a-holomorphic-gauge-for-boundary-distance) just from separation of a pair and the common leading monomial. The full bidisk corona problem requires a further argument.

<a id="subsection-a-holomorphic-gauge-for-boundary-distance-two-directions-and-several-components"></a>

### (xv) Two directions and several components

Return to a pair $F=(f,g)$, with the initial hypotheses on $\delta,r$. Fix $r<a<b<2r$ and put

$$
{\mathcal T}=\{(z,w)\in\mathbb D^2:a<|f(z,w)|<b\}.
$$

 Take $\chi$ as in [Lemma 17.5.2](#lemma-interpolating-a-bounded-function-modulo). We will use the smooth scalar $A=\chi(f)/g$, extended by zero, and the closed form

$$
\omega={\bar\partial} A/f .
$$

 It vanishes outside the band, and each component is bounded by a constant divided by the distance of its own variable to the circle. A bounded $U$ with ${\bar\partial} U=\omega$ gives the solution

$$
(\, (1-gH)/f,\ H\,)^t,\qquad H=A-fU ,
$$

 using $g U$ for the first entry where $|f|\le a$. The constants below may depend on the band width as well.

**First extension.** Partition the band into $l$ disjoint relatively open sets $T_1,\ldots,T_l$. Each may contain any number of components. For each set separately choose the coordinate $u=z$ or $w$. Suppose on that set one of the following holds, with fixed positive constants.

1. $d(u)\ge s$.

2. $|u|\ge s$, and [(17.5.1)](#equation-a-holomorphic-gauge-for-boundary-distance) holds with $t$ replaced by $u$ for a chosen positive-real-part function $P_j$ on the bidisk.

Then the pair is solvable with a uniform estimate which may also depend on $l$ and these constants.

Indeed restrict $\omega$ to each piece by extension by zero. The result is still smooth and closed, since the pieces are also relatively closed and the form vanishes near both edges of the band. In the first case use the ordinary area Cauchy integral in $u$, with no boundary term by compact support in $u$. In the second use [(17.5.4)](#equation-a-holomorphic-gauge-for-boundary-distance-an-angular-estimate-and-a-sum)–[(17.5.8)](#equation-a-holomorphic-gauge-for-boundary-distance-no-boundary-term-or-extra-residue) in that coordinate. Sum the bounded primitives.

<a id="subsection-a-holomorphic-gauge-for-boundary-distance-an-identity-with-analytic-coefficients"></a>

### (xvi) An identity with analytic coefficients

Here is a version permitting overlap and infinitely many indices. For each index $\nu$ select a coordinate $u_\nu$ equal to $z$ or $w$ and an integer $N_\nu\ge0$. Write $D_\nu=1-|u_\nu|$, $L_\nu=\max(1,N_\nu)$. Suppose there are functions $p_\nu$ holomorphic on the bidisk and $q_\nu$ holomorphic just on the band, satisfying

<a id="equation-a-holomorphic-gauge-for-boundary-distance-an-identity-with-analytic-coefficients"></a>

$$
\begin{aligned}
       &\sup_{\mathbb D^2}\sum_\nu |p_\nu|\le M,\qquad
                    \sum_\nu p_\nu q_\nu=1\quad\text{on }{\mathcal T},\\
       &|q_\nu|\le M(L_\nu D_\nu)^\alpha
                       |u_\nu|^{2N_\nu}\quad\text{on }{\mathcal T}
 \end{aligned}
\tag{17.5.17}
$$

 for some $M<\infty,\ \alpha>0$. A zeroth power is one.

<a id="theorem-an-identity-with-analytic-coefficients"></a>

#### Theorem 17.5.4.

 Under [(17.5.17)](#equation-a-holomorphic-gauge-for-boundary-distance-an-identity-with-analytic-coefficients), $F$ has a bounded analytic solution with bound depending only on $\delta,a,b,M,\alpha$. The identity in [(17.5.17)](#equation-a-holomorphic-gauge-for-boundary-distance-an-identity-with-analytic-coefficients) can describe a different choice of scales at different points of the band. Its use of holomorphic coefficients is essential in the following proof.

**Proof.** The form $q_\nu\omega$ is closed and extends smoothly by zero off the band. We seek $U_\nu$ with ${\bar\partial} U_\nu=q_\nu\omega$, of norm bounded independently of the index. It will then suffice to take $U=\sum p_\nu U_\nu$. The sum converges absolutely and locally uniformly since $\sum|p_\nu|$ does. For the latter fact apply the submean inequality to the tails on slightly larger compact subsets and use dominated convergence.

Work in $u=u_\nu$, omit the parameter, and put $N=N_\nu$. Use the area integral [(17.5.6)](#equation-a-holomorphic-gauge-for-boundary-distance-estimating-the-area-integral) with the appropriate component of $q_\nu\omega$ and kernel

<a id="equation-a-holomorphic-gauge-for-boundary-distance-an-identity-with-analytic-coefficients-2"></a>

$$
k_N(t,u)=\frac{1}{N}\sum_{j=0}^{N-1}(u/t)^j
                   \quad(N\ge1),\qquad k_0=1.
\tag{17.5.18}
$$

 At $t=0$ any singularity in the product with $q_\nu$ is removable by the vanishing in [(17.5.17)](#equation-a-holomorphic-gauge-for-boundary-distance-an-identity-with-analytic-coefficients).

<a id="subsection-a-holomorphic-gauge-for-boundary-distance-the-sum-near-and-far-from-the-chosen-scale"></a>

### (xvii) The sum near and far from the chosen scale

For $N\ge1$, the geometric sum and the individual terms of [(17.5.18)](#equation-a-holomorphic-gauge-for-boundary-distance-an-identity-with-analytic-coefficients-2) give

<a id="equation-a-holomorphic-gauge-for-boundary-distance-the-sum-near-and-far-from"></a>

$$
|q_\nu k_N(t,u)|
      \le 2 M (N d(t))^\alpha \exp(-N d(t))
                   \min\{1,(N |u-t|)^{-1}\}.
\tag{17.5.19}
$$

 For $N=0$ use $M d(t)^\alpha$. The cutoff argument in [§17.5(iv)](#subsection-a-holomorphic-gauge-for-boundary-distance-no-boundary-term-or-extra-residue) applies to the products with both components of $\omega$. At a point $t=0$ of the band the extended product is holomorphic in the parameter and $t$, as follows by Taylor expansion. Its diagonal value is $q_\nu$, including at zero by continuity. In the error term of [(17.5.8)](#equation-a-holomorphic-gauge-for-boundary-distance-no-boundary-term-or-extra-residue) the factor $O_\nu(d(t)^\alpha)$ on compact sets of the evaluation variables suffices to give convergence to zero.

On $d_0/2<d(t)\le d_0$, $d_0=2^{-j}$, the integral of

$$
\frac{1}{d(t)|u-t|}\min\{1,(L |u-t|)^{-1}\},
                    \qquad L=\max(1,N),
$$

 is bounded by $K(1+\log^+(1/(L d_0)))$. Use the planar estimate for $|u-t|\le d_0$ as in [§17.5(iii)](#subsection-a-holomorphic-gauge-for-boundary-distance-estimating-the-area-integral). Each larger dyadic distance $R$ contributes at most $K\min(1,1/(L R))$, by the same annular area bound. For $N=0$, dropping this minimum changes the bound by at most an absolute factor since $|u-t|\le2$.

For $N\ge1$, [(17.5.19)](#equation-a-holomorphic-gauge-for-boundary-distance-the-sum-near-and-far-from) thus bounds the resulting integral by a constant times

$$
M\sum_{j\ge0}
      (N2^{-j})^\alpha \exp(-N2^{-j}/2)
                            (1+\log^+(2^j/N)).
$$

 This is bounded uniformly in $N$, by a geometric sum with one linear factor in the small range and an exponential tail in the large range. For $N=0$ the sum is bounded by $K M\sum_{j\ge0}(1+j)2^{-\alpha j}$. This proves the required uniform bound on $U_\nu$ and finishes the proof. $\square$

<a id="subsection-a-holomorphic-gauge-for-boundary-distance-how-the-extended-tests-differ"></a>

### (xviii) How the extended tests differ

Take the pair [(17.5.15)](#equation-a-holomorphic-gauge-for-boundary-distance-even-allowing-linear-combinations) and choose $f_M$ itself for the band. Use $a,b$ as in [§17.5(xv)](#subsection-a-holomorphic-gauge-for-boundary-distance-two-directions-and-several-components) with $2r<\epsilon^2/100$, allowing a fixed normalization of the pair. For large $M$ the part of the band with $|w|\le3/4$ has $d(w)\ge1/4$. On the rest, $|A(w)|\ge5/16$, so

$$
\epsilon^2/4\le |w|^{kM}\le2\epsilon^2 .
$$

 Thus $d(w)$ is between fixed positive multiples of $1/(kM)$. In particular the band misses $|w|=3/4$. The two pieces satisfy the first extension with the second choice $P=1/(kM)$. They also satisfy [(17.5.17)](#equation-a-holomorphic-gauge-for-boundary-distance-an-identity-with-analytic-coefficients) with two constant $p_\nu=1$, the indicators of the two pieces as $q_\nu$, and $N_\nu=0,kM$ respectively. The assertions stay valid with any sufficiently small uniform holomorphic perturbation of $f_M$, now depending on $z,w$, by relaxing the two displayed constants. The second entry can be arbitrary subject to the row bounds.

**Overlapping weights from [(17.5.1)](#equation-a-holomorphic-gauge-for-boundary-distance).** Suppose on ${\mathcal T}$ that $|w|\ge s>0$ and [(17.5.1)](#equation-a-holomorphic-gauge-for-boundary-distance) holds. Use the $w$ direction. For $N=1,2,4,\ldots$ set

$$
p_N=\frac{\sqrt{NP}}{1+NP},\qquad
      q_N=\frac{\exp(-A NP)-\exp(-2A NP)}{p_N},
                  \quad p_0=1,\quad q_0=1-\exp(-A P).
$$

 Since ${\operatorname{Re}} P>0$, $|p_N|\le\min(\sqrt{N|P|},1/\sqrt{N|P|})$ on the whole bidisk. This gives the required absolute sum, and the products in [(17.5.17)](#equation-a-holomorphic-gauge-for-boundary-distance-an-identity-with-analytic-coefficients) telescope. On the band, [(17.5.1)](#equation-a-holomorphic-gauge-for-boundary-distance) gives

$$
|q_N|\le K_A\sqrt{N d(w)}(1+N d(w))
                        \exp(-A c N d(w)) .
$$

 Taking $A c\ge 2/s+1$ and using $-\log |w|\le d(w)/s$ proves [(17.5.17)](#equation-a-holomorphic-gauge-for-boundary-distance-an-identity-with-analytic-coefficients) with $\alpha=1/2$. The zeroth term satisfies the estimate by $|q_0|\le A C d(w)$. Thus these weights recover the kernel conclusion without partitioning the band into disjoint scales.

<a id="subsection-a-holomorphic-gauge-for-boundary-distance-a-band-containing-an-entire-analytic-disk"></a>

### (xix) A band containing an entire analytic disk

There is a specific obstruction to the analytic identity [(17.5.17)](#equation-a-holomorphic-gauge-for-boundary-distance-an-identity-with-analytic-coefficients) even when one may switch directions. Suppose the band contains the image of a disk

$$
t\longmapsto (B(t),D(t))
$$

 where $B,D$ are nonconstant inner functions. For every fixed $\nu$, the function $q_\nu(B(t),D(t))$ is bounded and holomorphic on the disk. Its radial limit is zero almost everywhere by [(17.5.17)](#equation-a-holomorphic-gauge-for-boundary-distance-an-identity-with-analytic-coefficients), since the distance of each coordinate to its circle tends to zero. Thus it vanishes identically, contradicting the sum in [(17.5.17)](#equation-a-holomorphic-gauge-for-boundary-distance-an-identity-with-analytic-coefficients).

<a id="example-an-explicit-example"></a>

#### Example 17.5.5. An explicit example

 On ${\mathbb D}$ let $Q(z)=(1+z)/(1-z)$, with principal square root, and put

$$
f(z,w)=\frac{\sqrt{Q(z)}-\sqrt{Q(w)}}
                              {\sqrt{Q(z)}+\sqrt{Q(w)}} .
$$

 This is a disk map, as the real part of the product of the first square root with the conjugate of the second is positive. For every $0<x<1$ the whole disk

$$
w=t,\qquad z=Q^{-1}
                         \left(\left(\frac{1+x}{1-x}\right)^2 Q(t)\right)
$$

 lies in $f=x$. Both coordinates are automorphisms. Consequently no band $a<|f|<b$, $0<a<b<1$, admits [(17.5.17)](#equation-a-holomorphic-gauge-for-boundary-distance-an-identity-with-analytic-coefficients). For instance the pair $(f,1)$ has an immediate solution. A fixed scalar normalization rescales the admissible bands.

This example concerns choosing $f$ for the cutoff. It shows why the weighted identity cannot simply be asserted for every bounded holomorphic function. It does not exclude more general ways to split the closed form, nor does it contradict the corona assertion. The full problem remains unresolved by these estimates.

<a id="section-disk-tests-with-bounded-levi-control"></a>

## 17.6. Disk tests with bounded Levi control

For mixed polynomials in $\bar z,w$, analytic approximation along each disk can be uniformly inexpensive while a bidisk quantity grows like a square root. The examples test the strength of the proposed Levi control. They concern approximation of symbols.

For a continuous function $B$ on ${\mathbb T^2}$ set

$$
{\mathcal Q}(B)={\operatorname{dist}}(B,A({\mathbb D^2})),\qquad
   {\mathcal D}(B)=\sup_{Z,W}{\operatorname{dist}}(B(Z,W),A({\mathbb D})).
$$

 Use uniform boundary distance. The supremum uses finite Blaschke products of arbitrary degrees in both coordinates, including unimodular constants.

<a id="theorem-disk-tests-with-bounded-levi-control"></a>

#### Theorem 17.6.1.

 There are explicit polynomials $V_n$ in $\bar z,w$, using only strictly positive powers of each, such that

<a id="equation-disk-tests-with-bounded-levi-control"></a>

$$
\boxed{\quad {\mathcal D}(V_n)\asymp 1,\qquad
                          {\mathcal Q}(V_n)\asymp\sqrt n .\quad}
\tag{17.6.1}
$$

 Even on every holomorphic map $\gamma:{\mathbb D}\to{\mathbb D^2}$ there is an analytic function within an absolute constant of $V_n\circ\gamma$ throughout the disk. In particular the unrestricted disk comparison proposed in [§18.2](selection-composition-and-retractions.md#section-powers-of-a-coordinate-and-analytic-disks) fails.

**A differential consequence.** There is a smooth function $V$ on ${\mathbb D^2}$ and a bounded smooth plurisubharmonic function $\Psi$ there such that

<a id="equation-disk-tests-with-bounded-levi-control-2"></a>

$$
|{\bar\partial} V(\bar v)|^2+|\mathcal L_V(v)|\le C\mathcal L_\Psi(v)
                              \qquad(v\in\mathbb C^2),
\tag{17.6.2}
$$

 where ${\mathcal L}$ denotes the Levi form. Nevertheless the equation ${\bar\partial} u=f{\bar\partial} V$ has no bounded solution for *any* nonzero $f\in{H^\infty({\mathbb D^2})}$, even in distributions. All holomorphic disks still admit a uniform bound for $f=1$.

**Relation to corona division.** The example eliminates a sufficient estimate for pairs. A separate estimate in [§17.6(iv)](#subsection-disk-tests-with-bounded-levi-control-the-additional-lower-bound-survives) shows why these same polynomials cannot give a counterexample to the corona theorem.

<a id="subsection-disk-tests-with-bounded-levi-control-reversing-the-order-inside-each-group"></a>

### (i) Reversing the order inside each group

Take integers $n\ge2,\ m\ge0$. The offset $m$ can be arbitrarily large. Put $R=16$ and for $1\le r,i\le n$ set

$$
\begin{aligned}
     p_{ri}&=R^{m+(r-1)n+i},&
     q_{ri}&=R^{m+rn+1-i},&
     X_{ri}(z,w)&=\bar z^{p_{ri}}w^{q_{ri}},\\
     B_r&=\sum_{i=1}^n X_{ri},&
     V_{n,m}&=\frac1n\sum_{r=1}^n B_r,&
     V_n&=V_{n,0}.
 \end{aligned}
$$

 Within one group $p$ increases and $q$ decreases, with

<a id="equation-disk-tests-with-bounded-levi-control-reversing-the-order-inside-each-group"></a>

$$
p_{ri} q_{ri}=R^{2m+(2r-1)n+1}=:N_r.
\tag{17.6.3}
$$

 The groups increase in both coordinates. The estimates of [(17.6.1)](#equation-disk-tests-with-bounded-levi-control) will hold uniformly in $m$.

For the lower disk estimate, put $Z(t)=t,\ W(t)=1$. All $n^2$ terms have distinct negative powers with coefficient $1/n$. Their sum has $L^2$ norm one and is orthogonal to analytic polynomials.

For the upper bidisk estimate apply the projection argument of [§22.5(viii)](fourier-projections-and-rectangles.md#subsection-analytic-disks-on-separated-groups-two-nested-families-of-projections) to each group, giving ${\mathcal Q}(B_r)\le2\sqrt n$. A proof is included in [§17.6(v)](#subsection-disk-tests-with-bounded-levi-control-a-projection-argument-for-one-group). Summing gives ${\mathcal Q}(V_{n,m})\le2\sqrt n$.

**The two substantive bounds.** The bidisk lower bound uses a probability representing the origin, built by multiplying matrices along each group and then multiplying scalar densities over groups. The disk upper bound uses just two scalar potentials. One controls the first derivatives, the other the mixed second derivatives. The constant product in [(17.6.3)](#equation-disk-tests-with-bounded-levi-control-reversing-the-order-inside-each-group) is used for the second one.

<a id="subsection-disk-tests-with-bounded-levi-control-building-one-probability-per-group"></a>

### (ii) Building one probability per group

Set $b=1/\sqrt n,\ a=\sqrt{1-b^2}$. For each group let $G_r$ be the upper right entry of the following product in increasing order of $i$:

$$
\prod_{i=1}^n
          \begin{pmatrix} a&b X_{ri}\\-b\overline{X_{ri}}&a
                                  \end{pmatrix}.
$$

 The factors are unitary on ${\mathbb T^2}$, hence $|G_r|\le1$. Every term in $G_r$ uses a word

$$
X_{ri_1}\overline{X_{ri_2}}X_{ri_3}
                    \cdots\overline{X_{ri_{2k}}}X_{ri_{2k+1}},
                            \qquad i_1<\cdots<i_{2k+1} .
$$

 The last index dominates all the earlier ones in the first coordinate, the first dominates all later ones in the second. Thus every word has strictly negative first frequency and strictly positive second frequency. Each individual $X_{ri}$ has coefficient $d_n=b a^{n-1}$. No longer word has its frequencies.

All these claims about frequencies use the following elementary observation. No nonempty sum of distinct powers of 16 with nonzero integer coefficients of absolute value at most 3 can vanish. The largest power exceeds three times the sum of all smaller ones. This applies also to comparisons of words and to the products below after collecting terms.

Write $d{m_2}$ for product Haar probability on ${\mathbb T^2}$. Then

<a id="equation-disk-tests-with-bounded-levi-control-building-one-probability-per-group"></a>

$$
d\mu_r=(1+{\operatorname{Re}} G_r){\,d}{m_2},\qquad
              d\mu=\prod_{r=1}^n(1+{\operatorname{Re}} G_r){\,d}{m_2}
\tag{17.6.4}
$$

 are probabilities representing evaluation at the origin on the bidisk algebra. In the product, the largest group used in a nonconstant term dominates in both coordinates. The resulting signs are opposite, so no analytic monomial can pair with such a term to give a constant.

<a id="subsection-disk-tests-with-bounded-levi-control-the-mean-and-the-fluctuation"></a>

### (iii) The mean and the fluctuation

In taking the first and second moments of the $B_r$'s under [(17.6.4)](#equation-disk-tests-with-bounded-levi-control-building-one-probability-per-group), the expectations factor over the groups. Indeed a term in the density times at most two of the $X_{ri}$'s or their conjugates has integer multiplicities at most 3 in absolute value. To have zero first frequency its multiplicities must vanish index by index. This is also sufficient and it makes the second frequency zero as well. Hence only terms constant separately in every group contribute.

It follows that

$$
\int B_r{\,d}\mu= n d_n/2,\qquad
              \int |B_r|^2{\,d}\mu=n .
$$

 For the second identity each off-diagonal product $X_{ri}\overline{X_{rj}}$ is a nonconstant analytic monomial or its conjugate, by the opposite orders in the group. The distinct groups have zero covariance. Consequently, with $B=V_{n,m}$,

<a id="equation-disk-tests-with-bounded-levi-control-the-mean-and-the-fluctuation"></a>

$$
\lambda_n:=\int B{\,d}\mu
          =\frac{\sqrt n}{2}(1-1/n)^{(n-1)/2}\ge\frac{\sqrt n}{2\sqrt e},
             \qquad \int|B-\lambda_n|^2{\,d}\mu\le1.
\tag{17.6.5}
$$

 For the inequality use $(1+1/(n-1))^{n-1}\le e$. Also $\int B{\,d}{m_2}=0$.

The signed measure $\mu-{m_2}$ annihilates the bidisk algebra and has total variation at most 2. Thus

<a id="equation-disk-tests-with-bounded-levi-control-the-mean-and-the-fluctuation-2"></a>

$$
{\mathcal Q}(V_{n,m})\ge\lambda_n/2 .
\tag{17.6.6}
$$

 A single group gives a mean of the order of its square-sum norm. In [(17.6.4)](#equation-disk-tests-with-bounded-levi-control-building-one-probability-per-group) the group means add with the same sign, whereas the variances add before taking a square root. The consequent bound on the fluctuation in [(17.6.5)](#equation-disk-tests-with-bounded-levi-control-the-mean-and-the-fluctuation) will be important for the corona question.

<a id="subsection-disk-tests-with-bounded-levi-control-the-additional-lower-bound-survives"></a>

### (iv) The additional lower bound survives

Let $F$ be any bidisk algebra row, with ${\left\|F\right\|_{\infty}}\le1$, and use Euclidean norms. Write ${\mathcal Q}$ also for column distance. For $B=V_{n,m}$,

<a id="equation-disk-tests-with-bounded-levi-control-the-additional-lower-bound-survives"></a>

$$
\boxed{\quad
               2{\mathcal Q}(F^{\mathsf T}B)\ge |F(0,0)|\lambda_n-1.
                    \quad}
\tag{17.6.7}
$$

 Indeed $\int FB{\,d}{m_2}=0$ since every second exponent of $B$ is strictly positive. The integral against $\mu$ is within 1 of $F(0,0)\lambda_n$, by [(17.6.5)](#equation-disk-tests-with-bounded-levi-control-the-mean-and-the-fluctuation), Cauchy–Schwarz, and the representing property. Use $\mu-{m_2}$ as before.

For comparison, a general reverse bound ${\mathcal Q}(B)\le C{\mathcal D}(B)$ on polynomials in $\bar z,w$ would imply for all such $B$

<a id="equation-disk-tests-with-bounded-levi-control-the-additional-lower-bound-survives-2"></a>

$$
{\mathcal Q}(B)\le C_\delta{\mathcal Q}(F^{\mathsf T}B)
                        \qquad(\delta\le |F|\le1).
\tag{17.6.8}
$$

 This uses disk corona division on each disk tested by ${\mathcal D}$. For pairs [(17.6.8)](#equation-disk-tests-with-bounded-levi-control-the-additional-lower-bound-survives-2) is equivalent to the full corona theorem, as proved in [§18.2](selection-composition-and-retractions.md#section-powers-of-a-coordinate-and-analytic-disks). To see the notation match, let $N$ dominate the first exponents and take $U=z^N B$. Then

$$
{\mathcal Q}(B)=\inf_{H\in A({\mathbb D^2})}{\left\|U+z^N H\right\|_{\infty}}
$$

 by unimodular multiplication on ${\mathbb T^2}$, also for the column in [(17.6.8)](#equation-disk-tests-with-bounded-levi-control-the-additional-lower-bound-survives-2).

The estimates [(17.6.1)](#equation-disk-tests-with-bounded-levi-control) contradict the general reverse disk bound. But [(17.6.7)](#equation-disk-tests-with-bounded-levi-control-the-additional-lower-bound-survives) gives the desired order in [(17.6.8)](#equation-disk-tests-with-bounded-levi-control-the-additional-lower-bound-survives-2) on this very family for $n$ sufficiently large depending on $\delta$. For bounded $n$, disk division and ${\mathcal D}(B)\ge1$ suffice. Thus this obstruction to disk testing leaves [(17.6.8)](#equation-disk-tests-with-bounded-levi-control-the-additional-lower-bound-survives-2) open.

<a id="subsection-disk-tests-with-bounded-levi-control-a-projection-argument-for-one-group"></a>

### (v) A projection argument for one group

For completeness fix a group, suppress $r$ and write $X_i=\bar z^{p_i} w^{q_i}$. Test against an arbitrary complex measure $d\nu$ of variation 1 annihilating the bidisk algebra. Put $h=1,\ g=\overline{d\nu/d|\nu|}$ in $L^2(|\nu|)$, using an inner product linear in the first variable. Let ${\mathcal H}$ be the closure of the bidisk algebra there. We have $g\perp{\mathcal H}$.

Put $p_0=0$ and write $P_i$ for orthogonal projection onto $z^{-p_i}{\mathcal H}$. These spaces increase and contain $X_i h$ at the indicated indices. Hence

$$
\int X_i{\,d}\nu
       =\langle X_i h,(P_i-P_{i-1})g\rangle
                              +\langle h,\bar X_i P_{i-1}g\rangle .
$$

 The first list has $\ell^2$ norm at most one by orthogonality of the projection differences. For $j>i$,

$$
X_i\bar X_j P_{j-1}g
                    \in z^{p_j-p_i-p_{j-1}} w^{q_i-q_j}{\mathcal H}
                    \subset{\mathcal H} .
$$

 Since $P_{i-1}g\perp{\mathcal H}$, the vectors $\bar X_i P_{i-1}g$ are mutually orthogonal, each of norm at most one. Bessel's inequality gives the same square-sum bound for the second list.

Summing over $i$, Cauchy–Schwarz gives $\left|\int B_r{\,d}\nu\right|\le2\sqrt n$. The Hahn–Banach distance formula now gives the claim in [§17.6(i)](#subsection-disk-tests-with-bounded-levi-control-reversing-the-order-inside-each-group). Together with [(17.6.6)](#equation-disk-tests-with-bounded-levi-control-the-mean-and-the-fluctuation-2) this proves the asserted order of the bidisk norm without any disk upper estimate. $\square$

The proof uses only $p_{i+1}\ge2p_i$ and $q_i$ weakly decreasing within the group. The full argument below also uses the constant product [(17.6.3)](#equation-disk-tests-with-bounded-levi-control-reversing-the-order-inside-each-group).

<a id="subsection-disk-tests-with-bounded-levi-control-controlling-the-antiholomorphic-derivative"></a>

### (vi) Controlling the antiholomorphic derivative

For smooth $u$ on the open bidisk define

$$
\mathcal L_u(v)=\sum_{i,j=1}^2
               \frac{\partial^2u}{\partial z_i\partial\bar z_j}
                                  v_i\bar v_j,\qquad (z_1,z_2)=(z,w).
$$

 For complex-valued $u$ this need not be real. We will exhibit $\Psi_{n,m}$ continuous on the closed bidisk, smooth and plurisubharmonic inside, with $0\le\Psi_{n,m}\le2$ and

<a id="equation-disk-tests-with-bounded-levi-control-controlling-the-antiholomorphic-derivative"></a>

$$
|{\bar\partial} V_{n,m}(\bar v)|^2+|\mathcal L_{V_{n,m}}(v)|
                            \le C\mathcal L_{\Psi_{n,m}}(v).
\tag{17.6.9}
$$

The first potential is

$$
U=\frac1{n^2}\sum_{r,i}|z|^{2p_{ri}} .
$$

 It lies between 0 and 1. For the first derivative estimate use the elementary bound, over the full list of exponents,

<a id="equation-disk-tests-with-bounded-levi-control-controlling-the-antiholomorphic-derivative-2"></a>

$$
\left(\sum_p p t^{p-1}\right)^2
                                     \le C\sum_p p^2 t^{2p-2}
                                                \quad(0\le t\le1).
\tag{17.6.10}
$$

 For $0<t<1$ let $s=-\log t$ and cancel $t^{-1}$ from each term before squaring. For $sp\le1$, the sum of $p e^{-sp}$ is at most a fixed multiple of the last term of that part by geometric growth. For $sp>1$, successive ratios are at most $16 e^{-15}$, so this sum is bounded by a constant times its first term. Omit empty parts and take limits for the endpoints.

Since $|w|\le1$, [(17.6.10)](#equation-disk-tests-with-bounded-levi-control-controlling-the-antiholomorphic-derivative-2) gives

$$
|{\bar\partial} V_{n,m}(\bar v)|^2
                   \le\frac C{n^2}\sum_{r,i} p_{ri}^2
                             |z|^{2p_{ri}-2}|v_1|^2
                   =C\mathcal L_U(v).
$$

<a id="subsection-disk-tests-with-bounded-levi-control-a-potential-for-a-constant-product"></a>

### (vii) A potential for a constant product

Set $x=1-|z|^2,\ y=1-|w|^2,\ \gamma=1/4$. For $N=N_r$ put

$$
s=(Nxy)^\gamma,\qquad P_N=\exp(-s).
$$

 These functions $P_N$ lie between 0 and 1. For $A=\bar z v_1/x,\ B'=\bar w v_2/y$, differentiation gives

$$
\begin{aligned}
   -\mathcal L_s(v)
     &=s\left(\gamma\frac{|v_1|^2}{x}
                +\gamma\frac{|v_2|^2}{y}
                +\gamma(|A|^2+|B'|^2)
                            -\gamma^2|A+B'|^2\right)\\
     &\ge\gamma(1-2\gamma)s(|A|^2+|B'|^2).
 \end{aligned}
$$

 Indeed $\partial\log x(v)=-A$ and $\mathcal L_{\log x}(v)=-|v_1|^2/x-|A|^2$, and similarly for $y$. Thus $P_N$ is plurisubharmonic and

<a id="equation-disk-tests-with-bounded-levi-control-a-potential-for-a-constant-product"></a>

$$
\mathcal L_{P_N}(v)\ge
                       c s e^{-s}\frac{|zw|\,|v_1v_2|}{xy} .
\tag{17.6.11}
$$

For an individual term in group $r$, the absolute Levi form is $p q |z|^{p-1}|w|^{q-1}|v_1 v_2|$. All exponents are at least 16. Factoring out $|zw|$ and using $1-u\le e^{-u}$ gives the bound

$$
N |zw|\,|v_1v_2|\,\exp\big(-(p x+q y)/4\big).
$$

 Write $T=Nxy$. The numbers $a_i=p_{ri}x$ increase by a factor of 16 and $q_{ri}y=T/a_i$. To dominate the whole sum by [(17.6.11)](#equation-disk-tests-with-bounded-levi-control-a-potential-for-a-constant-product) we need only the scalar estimate in [§17.6(viii)](#subsection-disk-tests-with-bounded-levi-control-summing-the-terms-of-one-group).

<a id="subsection-disk-tests-with-bounded-levi-control-summing-the-terms-of-one-group"></a>

### (viii) Summing the terms of one group

For any positive finite list $a_i$ increasing by factors of 16 and any $T>0$,

<a id="equation-disk-tests-with-bounded-levi-control-summing-the-terms-of-one-group"></a>

$$
T\sum_i\exp\big(-(a_i+T/a_i)/4\big)
                         \le C T^{1/4} \exp(-T^{1/4}).
\tag{17.6.12}
$$

 For $T\le1$, the terms with $T\le a_i\le1$ are at most $1+\log(1/T)/\log16$ in number. Beyond this interval on either side, the exponential tails have bounded sum. Now use boundedness of $T^{3/4}(1+\log(1/T))$ for $0<T\le1$.

For $T>1$, split at $a_i=\sqrt T$. On the upper side use $a_i$, and on the lower side use $T/a_i$, each starting at least at $\sqrt T$ and growing geometrically away from the split. The sum is at most $C e^{-\sqrt T/4}$. This gives [(17.6.12)](#equation-disk-tests-with-bounded-levi-control-summing-the-terms-of-one-group) because $T^{3/4}\exp(T^{1/4}-\sqrt T/4)$ is bounded for $T\ge1$.

It follows from [(17.6.11)](#equation-disk-tests-with-bounded-levi-control-a-potential-for-a-constant-product)–[(17.6.12)](#equation-disk-tests-with-bounded-levi-control-summing-the-terms-of-one-group) that

$$
\sum_i |\mathcal L_{X_{ri}}(v)|\le C\mathcal L_{P_{N_r}}(v),\qquad
                  \Psi_{n,m}=U+\frac1n\sum_{r=1}^n P_{N_r}
$$

 has the properties asserted in [(17.6.9)](#equation-disk-tests-with-bounded-levi-control-controlling-the-antiholomorphic-derivative), with the same absolute constant for every offset and size. In particular this potential is continuous even where $x y=0$.

**The role of the two normalizations.** The first derivatives use the squared factor $1/n^2$ in $U$. For the mixed derivatives the whole reversed group is covered by one potential of size one, so the factor $1/n$ in the definition of $V_{n,m}$ suffices. Using just the individual monomial potentials for the mixed terms would cost a factor of order $n$.

<a id="subsection-disk-tests-with-bounded-levi-control-a-subharmonic-support-function"></a>

### (ix) A subharmonic support function

Here is a direct argument for the disk estimate. It is related to the disk-valued multifunction method of Berndtsson and Ransford [[2]](../references.md#ref-berndtsson-ransford). We include the proof needed here, including the control in the interior of the disk.

Suppose $u$ is complex and $\Psi$ real, smooth on the open bidisk, $0\le\Psi\le2$, with

$$
|{\bar\partial} u(\bar v)|^2+|\mathcal L_u(v)|\le C\mathcal L_\Psi(v).
$$

 Put $\phi=-\log(3-\Psi)$ and $L=K e^\phi$ with $K$ a sufficiently large constant depending only on $C$. Then $K/3\le L\le K$, and

<a id="equation-disk-tests-with-bounded-levi-control-a-subharmonic-support-function"></a>

$$
{\operatorname{Re}}(a u)+L|a|
\tag{17.6.13}
$$

 is plurisubharmonic in the point of the bidisk and $a\in{\mathbb C}$.

To check this restrict to a holomorphic disk in the product and use $t$ for its variable. We keep the same symbols for the compositions. Then $H=\phi_{t\bar t}$ satisfies $H\ge\Psi_{t\bar t}/3$ and $H\ge|\phi_t|^2$, and

$$
|u_{t\bar t}|\le3CH,\qquad |u_{\bar t}|\le\sqrt{3CH}.
$$

 Where $a\ne0$, write $b=a'/a,\ D=\phi_t+b/2$. The mixed derivative of $L|a|$ is $L|a|(H+|D|^2)$. The absolute mixed derivative of ${\operatorname{Re}}(a u)$ is at most

$$
|a|\left(3CH+|b|\sqrt{3CH}\right)
                        \le C' |a|(H+|D|^2),
$$

 since $|b|\le2|D|+2\sqrt H$. Choose $K\ge3C'$. Continuity gives subharmonicity at isolated zeros, and the identically zero case is immediate.

<a id="subsection-disk-tests-with-bounded-levi-control-one-bound-throughout-any-analytic-disk"></a>

### (x) One bound throughout any analytic disk

First let the disk $\gamma$ take a neighborhood of ${\overline{\mathbb D}}$ into ${\mathbb D^2}$. Put $u_0=u\circ\gamma,\ L_0=L\circ\gamma$. Use [(17.6.13)](#equation-disk-tests-with-bounded-levi-control-a-subharmonic-support-function) with an analytic polynomial $a$ vanishing at zero. Taking circle means and varying a constant phase gives

$$
{\left|\int_{\mathbb T} a u_0{{\,d} m_{{\mathbb T}}}\right|}
                                  \le K\int_{\mathbb T}|a|{{\,d} m_{{\mathbb T}}} .
$$

 Thus the boundary distance of $u_0$ to the disk algebra is at most $K$. Indeed every measure annihilating that algebra can be convolved with Fejér kernels to give such analytic polynomial densities with $L^1$ norm at most the original variation. They converge weakly against continuous functions, so apply Hahn–Banach.

With $a$ constant unimodular, subharmonicity and Poisson extension give, throughout the disk,

$$
|u_0-{\mathcal P}[u_0|_{{\mathbb T}}]|
                            \le{\mathcal P}[L_0|_{{\mathbb T}}]-L_0\le K .
$$

 Here ${\mathcal P}$ denotes the Poisson integral. Consequently a disk algebra approximant with boundary error $K+\epsilon$ has error at most $2K+\epsilon$ throughout the disk.

For an arbitrary holomorphic $\gamma:{\mathbb D}\to{\mathbb D^2}$, apply this to $\gamma(rt)$ as $r\uparrow1$ and pass to a locally uniform subsequential limit of the approximants with $\epsilon\downarrow0$. They are locally bounded by the interior estimate. We get an analytic $h$ with

<a id="equation-disk-tests-with-bounded-levi-control-one-bound-throughout-any-analytic-disk"></a>

$$
\sup_{{\mathbb D}}|u\circ\gamma-h|\le2K .
\tag{17.6.14}
$$

 For $u=V_{n,m}$ apply also the boundary estimate to the disk $(rZ,rW)$ and pass uniformly to $(Z,W)$ for any two finite Blaschke products. This includes constant products. We obtain ${\mathcal D}(V_{n,m})\le K$, proving [(17.6.1)](#equation-disk-tests-with-bounded-levi-control). $\square$

<a id="subsection-disk-tests-with-bounded-levi-control-disjoint-intervals-of-powers"></a>

### (xi) Disjoint intervals of powers

For $j\ge1$, put

$$
n_j=2^{4j},\qquad m_j=\sum_{i<j} n_i^2,\qquad
        \beta_j=2^{-j},\qquad U_j=V_{n_j,m_j}.
$$

 The intervals of powers of 16 in the two coordinates agree for each $j$, and are disjoint for different $j$'s. Set

$$
V=\sum_{j\ge1}\beta_j U_j,\qquad
                      \Psi=\sum_{j\ge1}\beta_j\Psi_{n_j,m_j}.
$$

 Both series converge with all derivatives on compact subsets of the open bidisk. Indeed one can sum the monomial derivatives on any compact subbidisk by comparison with $\sum_{p,q\ge1}(1+p+q)^k r^{p+q}$ for some $r<1$. The same argument in one variable applies to the terms in the first potential. In the second potential, $x,y$ are bounded away from zero there. Each fixed derivative of $\exp(-(Nxy)^{1/4})$ is bounded by a polynomial in $N$ times $\exp(-cN^{1/4})$, uniformly bounded in $N$.

The potential extends continuously to the closed bidisk by uniform convergence of its series. It is plurisubharmonic, $0\le\Psi\le2$, and [(17.6.9)](#equation-disk-tests-with-bounded-levi-control-controlling-the-antiholomorphic-derivative) implies [(17.6.2)](#equation-disk-tests-with-bounded-levi-control-2) by the triangle inequality for the Levi term and convexity for the squared derivative, since $\sum_j\beta_j=1$.

Consequently [(17.6.14)](#equation-disk-tests-with-bounded-levi-control-one-bound-throughout-any-analytic-disk) holds for $V$ with the same uniform bound. Equivalently the pullback of ${\bar\partial} V$ to every holomorphic disk has a bounded primitive for ${\bar\partial}$. For $f{\bar\partial} V$, multiplying the primitive on the disk by $f\circ\gamma$ gives the bound $2K{\left\|f\right\|_{\infty}}$. We show next that no such primitive exists on the bidisk for any nonzero $f$.

<a id="subsection-disk-tests-with-bounded-levi-control-testing-any-nonzero-multiplier"></a>

### (xii) Testing any nonzero multiplier

Suppose ${\bar\partial} u=f{\bar\partial} V$ with $u$ bounded and $f\ne0$ bounded holomorphic. Then $H=fV-u$ is holomorphic, also if the equation is interpreted in distributions, by the distributional Cauchy–Riemann theorem. Use the smooth representative of $u=fV-H$. Choose any nonzero Taylor coefficient $f_{ab}$ and put $\eta=\bar z^a\bar w^b$ on ${\mathbb T^2}$.

Let $\nu_j$ be the probability [(17.6.4)](#equation-disk-tests-with-bounded-levi-control-building-one-probability-per-group) for $U_j$. Every nonconstant frequency in its density has opposite signs and both magnitudes at least $R^{m_j+1}$, by divisibility and nonvanishing. For large $j$ the measure

$$
\eta(\nu_j-{m_2})
$$

 therefore annihilates the bidisk algebra. Test against it on the radius $t<1$, using $f_t(z,w)=f(tz,tw)$ and the same notation for other functions. Then

<a id="equation-disk-tests-with-bounded-levi-control-testing-any-nonzero-multiplier"></a>

$$
{\left|\int \eta f_t V_t{\,d}(\nu_j-{m_2})\right|}
                                             \le 2{\left\|u\right\|_{\infty}}.
\tag{17.6.15}
$$

 Here $H_t$ is in the bidisk algebra.

Terms $U_k$ with $k>j$ give zero in [(17.6.15)](#equation-disk-tests-with-bounded-levi-control-testing-any-nonzero-multiplier), since even the smallest of their $w$-exponents exceeds $b$ plus the sum of all the powers in the density of $\nu_j$. For $k<j$, both $L^2(\nu_j)$ and $L^2({m_2})$ norms of $(U_k)_t$ are at most one. Indeed distinct terms are orthogonal, since any difference of their first exponents is smaller in magnitude than every nonzero first frequency in the density. Thus the entire earlier contribution is bounded in modulus by $2{\left\|f\right\|_{\infty}}$.

The remaining integral concerns $U_j$ alone. Its Haar part vanishes by the large positive second exponents. Also $\int \eta f_t{\,d}\nu_j=t^{a+b}f_{ab}$.

<a id="subsection-disk-tests-with-bounded-levi-control-why-the-multiplier-cannot-remove-the-obstruction"></a>

### (xiii) Why the multiplier cannot remove the obstruction

The bound [(17.6.5)](#equation-disk-tests-with-bounded-levi-control-the-mean-and-the-fluctuation) and uniform convergence of $(U_j)_t$ to $U_j$ for each fixed $j$ give

$$
\limsup_{t\uparrow1}
  {\left|\int\eta f_t (U_j)_t{\,d}\nu_j-\lambda_{n_j} f_{ab}\right|}
                                                    \le{\left\|f\right\|_{\infty}} .
$$

 Using this in [(17.6.15)](#equation-disk-tests-with-bounded-levi-control-testing-any-nonzero-multiplier) and the preceding bounds gives

$$
\beta_j\lambda_{n_j}|f_{ab}|
                                 \le 2{\left\|u\right\|_{\infty}}+3{\left\|f\right\|_{\infty}} .
$$

 This is impossible since $\beta_j\sqrt{n_j}=2^j$. This proves the assertion following [(17.6.2)](#equation-disk-tests-with-bounded-levi-control-2). $\square$

**A particularly simple form.** The coefficient of ${\bar\partial} V$ in $d\bar w$ vanishes. Its coefficient in $d\bar z$ is antiholomorphic in $z$ and holomorphic in $w$. The squared first-derivative estimate even uses a bounded potential depending on $z$ alone. It is the estimate for the mixed derivative that used both variables.

**The structural distinction for pairs.** For a corona pair $F=(f,g)$ let $p=(\bar f,\bar g)^{\mathsf T}/(|f|^2+|g|^2)$. The form $\alpha=p_1{\bar\partial} p_2-p_2{\bar\partial} p_1$ satisfies

$$
f\alpha={\bar\partial} p_2,\qquad
                     g\alpha=-{\bar\partial} p_1,
$$

 by $Fp=1$. These are already bounded primitives after multiplication, and at least one multiplier is nonzero. A bounded primitive for $\alpha$ itself would give the usual corona solution $p-(-g,f)^{\mathsf T}u$. The example [(17.6.2)](#equation-disk-tests-with-bounded-levi-control-2) lacks this extra relation, just as [(17.6.7)](#equation-disk-tests-with-bounded-levi-control-the-additional-lower-bound-survives) prevents [(17.6.1)](#equation-disk-tests-with-bounded-levi-control) from violating the needed estimate [(17.6.8)](#equation-disk-tests-with-bounded-levi-control-the-additional-lower-bound-survives-2).

The general bidisk corona question, including its equivalent form with a fixed singular generator in [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices), remains open in this argument.

<a id="section-fractional-kernels-and-disk-images"></a>

## 17.7. Fractional kernels and disk images

A fractional factor in a finite kernel test is governed by the hyperbolic movement of disk images. A lower bound on movement at one fixed radius gives quantitative upper estimates. When that condition fails, a substitution recovers the difficulty of the original tests.

Let $p=z,w$ or $zw$ on the bidisk. Let ${\mathcal F}$ be a nonempty family of analytic maps $\Phi$ of the disk to open Hilbert balls. We allow different target dimensions, including infinite dimension. Think of $\Phi$ as a row. In the usual finite kernel tests for the corona problem, insert the factor

<a id="equation-fractional-kernels-and-disk-images"></a>

$$
\left(1-\Phi(p_i)\Phi(p_j)^*\right)^{-\alpha},
              \qquad p_i=p(\lambda_i),\quad\alpha>0 .
\tag{17.7.1}
$$

 Use the analytic branch with value one at zero inner product. There is a dichotomy for this modification.

**Uniform movement.** If the images of all source disks of some fixed hyperbolic radius have hyperbolic diameters uniformly bounded below, the modified tests hold with quantitative bounds for all bidisk rows bounded away from zero. This includes the identity map used in [§8.4](delayed-division-and-powers.md#section-slower-growth-for-fractional-tests) and [§7.6](right-sides-and-the-small-exponent-limit.md#section-resolvent-averages-and-power-estimates).

**Collapse.** Otherwise the family of modified tests recovers the full bidisk inverse cost after a single change of the row. The same change works for every $\alpha>0$. Even one map can have this property.

The proof uses a division estimate with a second row depending on $p$. Its coefficient has a uniform bound independent of the number of components and of the size of the sublevel set. The other coefficient retains a power of a Carleson embedding constant. This distinction is needed to sum the fractional series.

The second case is a reduction in the sense of [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices). We have no uniform estimate for it in general.

<a id="subsection-fractional-kernels-and-disk-images-the-two-coordinates-of-the-kernel"></a>

### (i) The two coordinates of the kernel

Take an analytic row $F$ of finite length with $\delta\le |F|\le1$ on ${\mathbb D^2}$, $0<\delta<1$. Let $M(F)$ be the least uniform norm of a bounded analytic solution of $FG=1$, with value $+\infty$ if none exists. Use Euclidean and operator norms.

For a finite list $\lambda_i=(z_i,w_i)\in{\mathbb D^2}$, call a positive semidefinite matrix $K$ admissible if

$$
[(1-z_i\bar z_j)K_{ij}]\ge0,\qquad
        [(1-w_i\bar w_j)K_{ij}]\ge0.
$$

 Let $C_{\Phi,\alpha}(F)$ be the infimum of $C>0$ for which all such tests satisfy

<a id="equation-fractional-kernels-and-disk-images-the-two-coordinates-of-the-kernel"></a>

$$
\boxed{\quad
 \left[(F(\lambda_i)F(\lambda_j)^*-C^{-2})
         \frac{K_{ij}}{(1-\Phi(p_i)\Phi(p_j)^*)^\alpha}\right]
                                    \ge0 .\quad}
\tag{17.7.2}
$$

 Set the infimum to infinity if necessary. The factor [(17.7.1)](#equation-fractional-kernels-and-disk-images) is positive semidefinite by the binomial series and the Schur product theorem. It therefore preserves admissibility.

We use the ordinary bidisk interpolation test, with the argument recalled in [§17.7(xv)](#subsection-fractional-kernels-and-disk-images-the-input-from-the-previous-disk-model). The cost for [(17.7.2)](#equation-fractional-kernels-and-disk-images-the-two-coordinates-of-the-kernel) with factor one is $M(F)$. In particular

$$
C_{\Phi,\alpha}(F)\le M(F).
$$

 For fixed $\Phi$ the left side is nonincreasing in $\alpha$, since extra positive powers of the reciprocal denominator preserve positivity. Any bound independent of $\alpha\downarrow0$ would give the same bound for $M(F)$ by taking limits of finite matrices.

<a id="subsection-fractional-kernels-and-disk-images-movement-on-a-fixed-disk"></a>

### (ii) Movement on a fixed disk

Write $\rho$ for pseudohyperbolic distance, using

$$
1-\rho(v,w)^2=
          \frac{(1-|v|^2)(1-|w|^2)}{|1-vw^*|^2}
$$

 in the open Hilbert ball and the scalar formula in the disk. Put $u(t)=1-|t|^2$ and use normalized area $dA$. Let ${\mathfrak C}(g)$ be the least constant in $\int |f|^2g{\,d} A\le{\mathfrak C}(g)\left\|f\right\|_{H^2}^2$, $g\ge0$. For a fixed absolute $r_0<1$ chosen in [§17.7(vi)](#subsection-fractional-kernels-and-disk-images-a-bound-independent-of-target-dimension) put

<a id="equation-fractional-kernels-and-disk-images-movement-on-a-fixed-disk"></a>

$$
\Lambda=1+\sup_{\Phi\in{\mathcal F},\ v\in{\mathbb B}}
      {\mathfrak C}\left(\frac{\mathbf{1}_{\{\rho(\Phi(t),v)<r_0\}}}{u(t)}\right).
\tag{17.7.3}
$$

 Here and below $v$ ranges over the ball for the corresponding map. Then $\Lambda<\infty$ if and only if there are $r<1,\ c>0$ with

<a id="equation-fractional-kernels-and-disk-images-movement-on-a-fixed-disk-2"></a>

$$
\sup_{\rho(t,a)<r}\rho(\Phi(t),\Phi(a))\ge c
                       \qquad(\Phi\in{\mathcal F},\ a\in{\mathbb D}).
\tag{17.7.4}
$$

<a id="theorem-movement-on-a-fixed-disk"></a>

#### Theorem 17.7.1.

 If [(17.7.4)](#equation-fractional-kernels-and-disk-images-movement-on-a-fixed-disk-2) holds, there is $0<\gamma<1$ depending only on $\delta$ such that

<a id="equation-fractional-kernels-and-disk-images-movement-on-a-fixed-disk-3"></a>

$$
\sup_{\Phi\in{\mathcal F}} C_{\Phi,\alpha}(F)
                 \le C_\delta(\Lambda/\alpha)^\gamma,
                                      \qquad 0<\alpha\le1.
\tag{17.7.5}
$$

 If [(17.7.4)](#equation-fractional-kernels-and-disk-images-movement-on-a-fixed-disk-2) fails, there is a holomorphic self-map $\Psi$ of the bidisk, independent of the row, such that for every admissible row $R$ and every $\alpha>0$,

<a id="equation-fractional-kernels-and-disk-images-movement-on-a-fixed-disk-4"></a>

$$
\sup_{\Phi\in{\mathcal F}} C_{\Phi,\alpha}(R\circ\Psi)
                        =M(R\circ\Psi)=M(R).
\tag{17.7.6}
$$

 The proofs of the two alternatives are independent.

<a id="subsection-fractional-kernels-and-disk-images-small-images-and-large-preimages"></a>

### (iii) Small images and large preimages

For an arc $I$ of normalized length $|I|$, let $Q_I$ be the set over it of depth $d(t)=1-|t|\le |I|$. We use the disk Carleson embedding theorem in its box form. For a positive measure $\nu$ its squared embedding norm is comparable to each of

<a id="equation-fractional-kernels-and-disk-images-small-images-and-large-preimages"></a>

$$
\sup_I\frac{\nu(Q_I)}{|I|},\qquad
    \sup_{a\in{\mathbb D}}\int \frac{1-|a|^2}{|1-\bar a t|^2}{\,d}\nu(t).
\tag{17.7.7}
$$

 The second expression uses normalized Szegő kernels, which give the box lower bounds by taking $a$ at the midpoint at depth $|I|$. For the upper bound in the box criterion, use the nontangential maximal function of $f$ with a fixed wide aperture. Where $|f(t)|>s$, a boundary interval of length $d(t)$ under $t$ belongs to the level set of this maximal function at $s$. The corresponding component boxes cover the interior level set. Integrate in $s$ and use the $L^2$ maximal inequality, since the Poisson majorant of $|f|$ bounds the nontangential maximal function by a constant times the boundary Hardy–Littlewood maximal function.

If [(17.7.4)](#equation-fractional-kernels-and-disk-images-movement-on-a-fixed-disk-2) fails, there are maps and centers for which the preimage in [(17.7.3)](#equation-fractional-kernels-and-disk-images-movement-on-a-fixed-disk), with $v=\Phi(a)$, contains disks $\rho(t,a)<r$ with $r\uparrow1$. Testing [(17.7.7)](#equation-fractional-kernels-and-disk-images-small-images-and-large-preimages) at $a$ and changing variables by the disk automorphism taking zero to $a$ gives the lower bound

$$
\int_{|t|<r}\frac{{{\,d} A}(t)}{u(t)}
                              =\log\frac1{1-r^2}.
$$

 Indeed the kernel density times $dA/u$ is transformed to $dA/u$. Hence $\Lambda=\infty$.

<a id="subsection-fractional-kernels-and-disk-images-an-oscillation-estimate"></a>

### (iv) An oscillation estimate

A ball automorphism sending $v$ to zero is

$$
L_v(y)=\frac{v-P_v y-\sqrt{1-|v|^2}\,(I-P_v)y}{1-yv^*},
$$

 where $P_v$ is orthogonal projection onto ${\mathbb C} v$. Take $P_0=0$. Direct expansion gives

<a id="equation-fractional-kernels-and-disk-images-an-oscillation-estimate"></a>

$$
1-L_v(y)L_v(x)^*
     =\frac{(1-|v|^2)(1-yx^*)}{(1-yv^*)(1-vx^*)}.
\tag{17.7.8}
$$

 Thus it preserves $\rho$ and $|L_v(y)|=\rho(y,v)$. If $|x|\le r_0$, the formula and $L_x(x)=0$ give $\rho(x,y)\le |x-y|/(1-r_0)$.

Assume [(17.7.4)](#equation-fractional-kernels-and-disk-images-movement-on-a-fixed-disk-2) and put $f=L_v\circ\Phi$. At every $a$ with $|f(a)|<r_0$ its oscillation from $f(a)$ on $\rho(t,a)<r$ is at least $c(1-r_0)$. For $r'=(1+r)/2$ we have

$$
\int_{\rho(t,a)<r'} |f'(t)|^2{\,d} A(t)\ge c'>0 .
$$

 Move $a$ to zero, use the derivative along a radius to a witnessing point, and the submean inequality there. The derivative area is invariant under the change of variable. The bound is independent of dimension.

For every disk map to a Hilbert ball, $|f'|^2d(t){\,d} A$ has absolute box bound. Indeed the integral with weight $u$ is at most one by Taylor coefficients. Precompose by the automorphism centered under each box as in [(17.7.7)](#equation-fractional-kernels-and-disk-images-small-images-and-large-preimages), using $1-\rho(t,a)^2\gtrsim d(t)/|I|$ in that box.

<a id="subsection-fractional-kernels-and-disk-images-a-positive-harmonic-function"></a>

### (v) A positive harmonic function

Integrate the derivative lower bound over $a$ in one box with $|f(a)|<r_0$, against $dA(a)/u(a)$. For each $t$, the possible $a$'s are within $C_{r'}d(t)$ of $t$ and have comparable depth. They cost at most $C_{r'}d(t)$. All $t$'s lie in an enlarged box, so the preceding derivative upper bound gives $C_{r,c,r_0}|I|$. This proves [(17.7.3)](#equation-fractional-kernels-and-disk-images-movement-on-a-fixed-disk) from [(17.7.4)](#equation-fractional-kernels-and-disk-images-movement-on-a-fixed-disk-2).

To pass from balls to annuli, write $W_I$ for the part of $Q_I$ with $d(t)>|I|/2$. Subdivide any test arc into its own dyadic tree. Suppose $U$ is nonnegative harmonic, $a_I\in W_I$, and a disjoint family of subarcs $J$ has $a_J\in W_J$ with $U(a_J)\ge1/2$. Then

<a id="equation-fractional-kernels-and-disk-images-a-positive-harmonic-function"></a>

$$
\sum_J |J|\le C_* |I|\,U(a_I)
\tag{17.7.9}
$$

 for an absolute constant $C_*$.

Here is a proof as in [§6.2(vii)](structured-data-and-the-singular-reduction.md#subsection-quotient-ideals-and-bounded-approximate-identities-a-cutoff-for-small-values-on-disks). Use a finite family. Harnack's inequality gives $U\ge1/6$ in the closed disks of pseudohyperbolic radius $1/2$ about $a_J$. Outside their interiors,

$$
-\log\rho(t,a_J)\le C\frac{u(t)|J|}{|1-\bar a_J t|^2}
             \le C'\int_J\frac{u(t)}{|1-\bar\zeta t|^2}{{\,d} m}(\zeta).
$$

 The last inequality uses $|1-\bar\zeta t|\le C|1-\bar a_J t|$ for $\zeta\in J$. Thus the sum of the Green functions is bounded there. The minimum principle bounds it by $C U$ on the same set. At $a_I$ each term is at least $c|J|/|I|$ by the distance formula. If $a_I$ is in one of the disks, use disjointness and $U(a_I)\ge1/6$ directly.

<a id="subsection-fractional-kernels-and-disk-images-a-bound-independent-of-target-dimension"></a>

### (vi) A bound independent of target dimension

Take $L>2C_*+10$ and fix $r_0<1$ large enough that

$$
1-r_0^2<\min\{1/(2L),\ 1/[4(4L+1)^2]\}.
$$

 For every $0<h\le1$ we claim

<a id="equation-fractional-kernels-and-disk-images-a-bound-independent-of-target-dimension"></a>

$$
{\mathfrak C}\left(\frac{\mathbf{1}_{\{h/2<1-|\Phi|^2\le h\}}}{u}\right)
                                                     \le C\Lambda .
\tag{17.7.10}
$$

 For $h\ge1/(2L)$ enlarge $r_0$, if needed, so that $1-r_0^2<1/(4L)$, and use the ball about zero.

For smaller $h$ start with the first boxes $W_I$ in the testing tree hitting the shell. In each choose a witness $a_I$ and write $V=\Phi(a_I)$, $\xi=V/|V|$. Begin again at the first descendant boxes $W_J$ containing a shell point $a_J$ such that

$$
|1-\Phi(a_J)\xi^*|>4Lh .
$$

 Use the new witness at that stopping box. Put $s=Lh<1/2$. The function

$$
U(t)={\operatorname{Re}}\left(1-\frac{s}{1-(1-s)\Phi(t)\xi^*}\right)
$$

 is nonnegative harmonic. At the starting point $U(a_I)\le (1-|V|)/s\le1/L$. At every new stopping box it is at least $1/2$, by the triangle inequality. By [(17.7.9)](#equation-fractional-kernels-and-disk-images-a-positive-harmonic-function) the total length of the next stops is at most $|I|/2$.

For shell points with this reference and before the subsequent stops, $|1-\Phi(t)V^*|\le(4L+1)h$. Both target defects are at least $h/2$. Thus $\rho(\Phi(t),V)<r_0$. By [(17.7.3)](#equation-fractional-kernels-and-disk-images-movement-on-a-fixed-disk) and [(17.7.7)](#equation-fractional-kernels-and-disk-images-small-images-and-large-preimages) this part costs at most $C\Lambda |I|$. Sum the geometric series across generations of stops and the disjoint initial intervals. This proves [(17.7.10)](#equation-fractional-kernels-and-disk-images-a-bound-independent-of-target-dimension), with no covering number for the ball.

<a id="subsection-fractional-kernels-and-disk-images-a-logarithm-of-the-degree"></a>

### (vii) A logarithm of the degree

Suppose $\Phi=P/q$ has common denominator free of zeros on ${\overline{\mathbb D}}$, degrees at most $d\ge1$, and $|\Phi|=1$ on ${\mathbb T}$. The vector $P$ takes values in a finite-dimensional subspace. These conditions are preserved by source and target automorphisms, after clearing denominators. We claim

<a id="equation-fractional-kernels-and-disk-images-a-logarithm-of-the-degree"></a>

$$
\Lambda\le C\log(2d)
\tag{17.7.11}
$$

 for the family of all such maps.

For a scalar polynomial $g$, use $g^\#(t)=t^d\overline{g(1/\bar t)}$ and reflect $P$ componentwise in orthonormal coordinates. Put $\widetilde\Phi=P^\#/q,\ b=q^\#/q$. On the circle $\widetilde\Phi=b\,\overline\Phi$. For a rational analytic vector $f=\sum f_k t^k$ regular on ${\overline{\mathbb D}}$ write

$$
D(f)=\int_{\mathbb T} \zeta f'(\zeta)f(\zeta)^*{{\,d} m}(\zeta)
                                =\sum_{k\ge0} k |f_k|^2 .
$$

 Angular differentiation gives $D(\widetilde\Phi)=D(b)-D(\Phi)$. The argument principle gives $D(b)=d$, so $D(\Phi)\le d$.

Consequently the circular mean at radius $r$ of $1-|\Phi|^2$ is at most $d(1-r^2)$ by Taylor coefficients. To test [(17.7.3)](#equation-fractional-kernels-and-disk-images-movement-on-a-fixed-disk) in [(17.7.7)](#equation-fractional-kernels-and-disk-images-small-images-and-large-preimages), precompose at the testing point and use [(17.7.8)](#equation-fractional-kernels-and-disk-images-an-oscillation-estimate) in the target. For the resulting map the fraction of angles with modulus below $r_0$ is at most $\min(1,Cd(1-r^2))$. Integrating against $2r\,dr/(1-r^2)$ proves [(17.7.11)](#equation-fractional-kernels-and-disk-images-a-logarithm-of-the-degree). For $t^d$ the ball at zero and the constant test give $\log(1/(1-r_0^{2/d}))$, of the same order.

<a id="subsection-fractional-kernels-and-disk-images-the-second-row-has-a-uniform-coefficient"></a>

### (viii) The second row has a uniform coefficient

<a id="theorem-the-second-row-has-a-uniform-coefficient"></a>

#### Theorem 17.7.2.

 Let $b$ be an analytic row on the disk with $|b|\le1$, $0<\eta<1$, and put $E=\{t:|b(t)|<\eta\}$. Let $F,\Theta$ be analytic rows on the bidisk of norm at most one, with

$$
|F|\ge d>0\quad\text{where }p\in E.
$$

 The row lengths can all be different. Set

$$
q(t)=\sup_{p=t}|\Theta|,\qquad
              N=1+{\mathfrak C}(q\mathbf{1}_E/u).
$$

 If $N<\infty$, then there are bounded analytic matrices with

<a id="equation-fractional-kernels-and-disk-images-the-second-row-has-a-uniform"></a>

$$
\boxed{\quad FG+b(p)H=\Theta,\qquad
        {\left\|G\right\|_{\infty}}\le C_{d,\eta}N^\gamma,\qquad
                       {\left\|H\right\|_{\infty}}\le C_{d,\eta}.\quad}
\tag{17.7.12}
$$

 Here $0<\gamma<1$ depends only on $d$. All constants are independent of the three row lengths. For the kernel theorem we use a fixed $\eta$, for example $1/2$.

For a scalar $b$, [(17.7.12)](#equation-fractional-kernels-and-disk-images-the-second-row-has-a-uniform) removes the factor $J^\gamma$ in [(7.6.17)](right-sides-and-the-small-exponent-limit.md#equation-resolvent-averages-and-power-estimates-the-two-separate-coefficient-bounds). The vector version allows all tensor powers of a row. Two ingredients are needed in addition to the disk complex estimates of [§7.2](right-sides-and-the-small-exponent-limit.md#section-right-sides-for-a-fixed-generator) and [§7.6](right-sides-and-the-small-exponent-limit.md#section-resolvent-averages-and-power-estimates). First choose a cutoff with a Carleson bound on the absolute gradient. Second use an exterior product in the coordinates of $b$ to control derivatives of its inverse outside the small-value set.

We prove the estimate first for finite rows. As before, the disk and bidisk multipliers act on vector-valued spaces, with inner products linear in the first argument.

<a id="subsection-fractional-kernels-and-disk-images-a-bound-on-the-absolute-gradient"></a>

### (ix) A bound on the absolute gradient

There is a smooth $W:{\mathbb D}\to[0,1]$ and $a_\eta>0$ depending only on $\eta$, such that

<a id="equation-fractional-kernels-and-disk-images-a-bound-on-the-absolute-gradient"></a>

$$
\begin{aligned}
   W&=1\text{ on }\{|b|\le a_\eta\},&
   W&=0\text{ on }\{|b|\ge\eta/2\},\\
   u|\nabla W|&\le C_\eta,&
   {\mathfrak C}(|\nabla W|)&\le C_\eta .
 \end{aligned}
\tag{17.7.13}
$$

 For scalar examples this is the type of separation given by Carleson contours, as in Nikolski and Vasyunin, pp. 263–264 [[32]](../references.md#ref-nikolski-vasyunin). Here is the construction for the Hilbert norm.

Apply [Lemma 6.2.4](structured-data-and-the-singular-reduction.md#lemma-a-cutoff-for-small-values-on-disks), to the nonnegative superharmonic function $-\log|b|$, with threshold $\log(4/\eta)$. The zero row is handled by $W=1$. The lemma gives a smooth $\theta$ between zero and one, vanishing where $|b|>\eta/4$, with both gradient bounds in [(17.7.13)](#equation-fractional-kernels-and-disk-images-a-bound-on-the-absolute-gradient) and

$$
\theta(t)<1\ \Longrightarrow\
        \sup_{\rho(v,t)<r}|b(v)|>(\eta/4)^{A_0}
$$

 for absolute $r<1,\ A_0>1$. The pointwise gradient bound follows from smoothing at radius $u/100$ in that proof. To recall the lemma, label a dyadic box by one when the infimum of the superharmonic function on its enlarged disk exceeds $A_0$ times the threshold, and zero below the threshold. In between retain the parent's label. From a zero stop to the next one stops the total length falls by a factor two, using the Green function argument of [§17.7(v)](#subsection-fractional-kernels-and-disk-images-a-positive-harmonic-function) on the enlarged disks. The reverse step costs at most the starting length. Thus the boundaries of changed boxes have Carleson length, also after smoothing.

<a id="subsection-fractional-kernels-and-disk-images-zeros-on-smaller-disks"></a>

### (x) Zeros on smaller disks

Take $a_\eta=(\eta/4)^{A_0}/8$. Let $\chi$ be smooth between zero and one, equal to one through $a_\eta^2$ and zero from $4a_\eta^2$ on. Set

$$
W=\theta+(1-\theta)\chi(|b|^2).
$$

 Where the derivative of $\chi(|b|^2)$ contributes, $|b|\le2a_\eta$ and $\theta<1$. Thus $b$ oscillates by at least $6a_\eta$ on the indicated disk of radius $r$. The derivative argument in [§17.7(iii)](#subsection-fractional-kernels-and-disk-images-small-images-and-large-preimages) and [§17.7(v)](#subsection-fractional-kernels-and-disk-images-a-positive-harmonic-function) shows that the indicator of this set divided by $u$ has Carleson constant $C_\eta$. Since $u|b'|\le C$ by Cauchy's estimate, [(17.7.13)](#equation-fractional-kernels-and-disk-images-a-bound-on-the-absolute-gradient) follows.

Put $\ell=\log(1/|t|^2)$. The cutoff has radial limits almost everywhere since its gradient is integrable. For analytic or anti-analytic vectors $Y$,

<a id="equation-fractional-kernels-and-disk-images-zeros-on-smaller-disks"></a>

$$
\int_{\mathbb D} \ell\,(|\nabla W|^2+|b'|^2)|Y|^2{{\,d} A}
                                          \le C_\eta\left\|Y\right\|_2^2.
\tag{17.7.14}
$$

 For $W$ use $\ell\le C u$ near the boundary, [(17.7.13)](#equation-fractional-kernels-and-disk-images-a-bound-on-the-absolute-gradient) and a compact disk estimate near zero. For $b$ use the derivative bound on boxes in [§17.7(iii)](#subsection-fractional-kernels-and-disk-images-small-images-and-large-preimages), with the same compact disk argument. The scalar embedding applies componentwise.

We next prove the analogue of [(7.6.16)](right-sides-and-the-small-exponent-limit.md#equation-resolvent-averages-and-power-estimates-checking-the-cancellation-in-the-identity), with $b$ vector valued and without a derivative loss multiplying the $b$ term.

<a id="subsection-fractional-kernels-and-disk-images-one-term-involving-both-rows"></a>

### (xi) One term involving both rows

Use the setup of [§7.6(xiv)](right-sides-and-the-small-exponent-limit.md#subsection-resolvent-averages-and-power-estimates-how-the-two-estimates-enter-division). Let ${\mathcal D}$ be a bounded analytic differential lowering degree on a finite graded Hilbert space, $\mathcal D^2=0$, and put

$$
K_0={\mathcal D}+\mathcal D^*,\qquad K_0^2\le I,\qquad
                                  K_0^2\ge\kappa^2 I\text{ on }E .
$$

 Write $A,D_2$ for its first two maps down, and put $a=[K_0^{-1}]_{10}$ on $E$. Then

$$
Aa=I,\qquad {\bar\partial} a=D_2 e,\qquad
              e=-[K_0^{-2}({\bar\partial} K_0)K_0^{-1}]_{20} .
$$

 These are the block identities proved in [§7.6(xiv)](right-sides-and-the-small-exponent-limit.md#subsection-resolvent-averages-and-power-estimates-how-the-two-estimates-enter-division). For $Z=Qg,\ {\left\|Q(t)\right\|}\le q(t)$, with $Q$ analytic and $g,x$ analytic polynomial vectors, set

$$
\begin{array}{ll}
 y=M_A^*x,& R=A^*x-y,\\
 y_j=M_{b_j}^*x,& R_j=\bar b_j x-y_j,\qquad y_b=(y_j)_j .
 \end{array}
$$

 Here $M$ denotes multiplication on Hardy space. The $R$'s have strictly negative boundary frequencies. So do the functions

$$
\begin{aligned}
   V&=D_2^*y=-D_2^*R,\\
   U_j&=A^*R_j-\bar b_j R=\bar b_j y-A^*y_j,\\
   T&=\bar b\wedge(R_j)_j=-\bar b\wedge y_b .
 \end{aligned}
$$

 View $\bar b$ as a column in the wedge. Thus $\left\|V\right\|_2\le\left\|y\right\|_2,\ \left\|U\right\|_2\le\left\|y\right\|_2+\left\|y_b\right\|_2,\ \left\|T\right\|_2\le\left\|y_b\right\|_2$, with no length factor.

<a id="subsection-fractional-kernels-and-disk-images-separating-the-two-derivatives"></a>

### (xii) Separating the two derivatives

For a negative function $R$ write $R^\#(t)=\sum_{k\ge1}\widehat R(-k)\bar t^{k-1}$. It has the same $L^2$ norm, and the operation commutes with anti-analytic multiplication. Put

$$
v=b^*/|b|^2,\qquad L=v\wedge{\bar\partial} v
$$

 where $1-W$ is supported, using zero products elsewhere. Contraction by the row $b$ sends $L$ to ${\bar\partial} v$ since $bv=1$. Insert the smooth columns $aWZ,\ (1-W)v\otimes Z$ into the pairing of $Z,x$. The two boundary terms involving $y,y_b$ cost at most $C_{\kappa,\eta}\left\|g\right\|_2(\left\|y\right\|_2+\left\|y_b\right\|_2)$.

For the other terms use Stokes in the form $\int_{\mathbb T}\langle f,R\rangle{{\,d} m}=\int_{\mathbb D}\langle{\bar\partial} f,R^\#\rangle{{\,d} A}$. The three area terms are

<a id="equation-fractional-kernels-and-disk-images-separating-the-two-derivatives"></a>

$$
\begin{aligned}
     &-\int_{\mathbb D}\langle e W Z,V^\#\rangle{{\,d} A},\\
     &-\int_{\mathbb D}\sum_j\langle v_j a({\bar\partial} W) Z,U_j^\#\rangle{{\,d} A},\\
     &\phantom{-}\int_{\mathbb D}\langle (1-W)L\otimes Z,T^\#\rangle{{\,d} A} .
 \end{aligned}
\tag{17.7.15}
$$

 For the middle identity use $Aa=I$ and $bv=1$ where the derivative is present. This is crucial because the negative parts $R_j,R$ individually have no bound in terms of $y,y_b$. For the last identity the adjoint of contraction by $b$ is exterior multiplication by $\bar b$. Work first on disks of radius $r<1$ with the Stokes boundary differential $dt/(2\pi i)$; take the limit after combining the terms. All boundary products have bounded radial limits almost everywhere.

<a id="subsection-fractional-kernels-and-disk-images-keeping-the-second-coefficient-bounded"></a>

### (xiii) Keeping the second coefficient bounded

For the first integral in [(17.7.15)](#equation-fractional-kernels-and-disk-images-separating-the-two-derivatives), use [(7.6.10)](right-sides-and-the-small-exponent-limit.md#equation-resolvent-averages-and-power-estimates-separating-the-two-inverse-factors). It requires $|W|\le1$, support in the gap region, and its derivative estimate [(17.7.8)](#equation-fractional-kernels-and-disk-images-an-oscillation-estimate), supplied by [(17.7.14)](#equation-fractional-kernels-and-disk-images-zeros-on-smaller-disks). With $\gamma=2\arccos(\kappa)/\pi$, reducing $\kappa$ if necessary to lie strictly between zero and one, this gives

$$
C_{\kappa,\eta} N^\gamma\left\|g\right\|_2\left\|V\right\|_2 .
$$

 The estimate there uses two independent real resolvents of $K_0$ and the analytic input $Q$. In particular no commutation of $Q$ with the complex is assumed. Absolute convergence here follows from $N<\infty$, ${\left\|e\right\|}\le C_\kappa/u$ on $E$, and bounded tests.

For the middle integral use $|v|\le1/a_\eta$, ${\left\|a\right\|}\le1/\kappa$ and the absolute gradient bound in [(17.7.13)](#equation-fractional-kernels-and-disk-images-a-bound-on-the-absolute-gradient). The cost is at most $C_{\kappa,\eta}\left\|g\right\|_2\left\|U\right\|_2$ by Cauchy–Schwarz in this Carleson measure.

For the last integral write $D=(1-W)L$. The explicit expression $L=b^*\wedge(b')^*/|b|^4$ shows that

$$
|D|\le C_\eta |b'|,\qquad
       |\partial D|\le C_\eta(|b'|^2+|\nabla W|\,|b'|).
$$

 With $f=\langle D\otimes Z,T^\#\rangle$, integrate by parts to obtain

$$
\int_{|t|<r} f{{\,d} A}
     =\int_{|t|<r}\log(r^2/|t|^2)\,\partial(tf){{\,d} A} .
$$

 The weight vanishes on $|t|=r$. Its derivative gives the left side, with zero contribution from the origin by deleting a small disk and passing to the limit.

<a id="subsection-fractional-kernels-and-disk-images-green-estimates-in-the-last-term"></a>

### (xiv) Green estimates in the last term

A derivative on $D$ costs at most $C_\eta\left\|Z\right\|_2\left\|T\right\|_2$ by [(17.7.14)](#equation-fractional-kernels-and-disk-images-zeros-on-smaller-disks) and Cauchy–Schwarz. For a derivative on $tZ$, use $\int_{\mathbb D}\ell|(tZ)'|^2{{\,d} A}\le\left\|Z\right\|_2^2$ from the Hardy coefficient identity, and [(17.7.14)](#equation-fractional-kernels-and-disk-images-zeros-on-smaller-disks) on $T^\#$. For a derivative on the conjugate of $T^\#$, reverse the roles. These integrable bounds also justify taking $r\uparrow1$ on the integrated side. The last term in [(17.7.15)](#equation-fractional-kernels-and-disk-images-separating-the-two-derivatives) thus costs at most $C_\eta\left\|g\right\|_2\left\|y_b\right\|_2$.

Combining the estimates and taking a supremum over polynomial $g$ proves

<a id="equation-fractional-kernels-and-disk-images-green-estimates-in-the-last-term"></a>

$$
\boxed{\quad
   {\left\|M_Q^*x\right\|}\le C_{\kappa,\eta}
         \left(N^\gamma{\left\|M_A^*x\right\|}+{\left\|M_b^*x\right\|}\right).
                      \quad}
\tag{17.7.16}
$$

 Here $b$ acts componentwise on copies of the degree zero space, so $M_b^*x=y_b$. Density gives [(17.7.16)](#equation-fractional-kernels-and-disk-images-green-estimates-in-the-last-term) for all $x$ in the Hardy space. This step uses no bidisk structure.

<a id="proposition-a-further-version"></a>

#### Proposition 17.7.3. A further version

 If $Q=\theta^\lambda I$, where $\theta$ admits a logarithm with real part nonpositive and imaginary part bounded by $M$, [(17.7.16)](#equation-fractional-kernels-and-disk-images-green-estimates-in-the-last-term) also holds for $\lambda\ge\gamma$ with $q=|\theta|$ in $N$. Indeed the first integral has the estimate in [§7.6(xii)](right-sides-and-the-small-exponent-limit.md#subsection-resolvent-averages-and-power-estimates-an-endpoint-for-sector-valued-inputs). Use its regularizing factor there in the entire boundary identity. All other estimates above require only a contractive input multiplier and [(17.7.14)](#equation-fractional-kernels-and-disk-images-zeros-on-smaller-disks). Take the limit on the polynomial boundary pairings as in that argument. The constants may also depend on $M$.

<a id="subsection-fractional-kernels-and-disk-images-the-input-from-the-previous-disk-model"></a>

### (xv) The input from the previous disk model

We specify the earlier results used in passing from [(17.7.16)](#equation-fractional-kernels-and-disk-images-green-estimates-in-the-last-term) to [(17.7.12)](#equation-fractional-kernels-and-disk-images-the-second-row-has-a-uniform). For a finite commuting pair $S,T$ of contractions with spectra in the open disk, use the isometry into vector Hardy space in [§7.2(xiii)](right-sides-and-the-small-exponent-limit.md#subsection-right-sides-for-a-fixed-generator-two-pencils-with-product-equal-to-the-variable) and [§7.2(xiv)](right-sides-and-the-small-exponent-limit.md#subsection-right-sides-for-a-fixed-generator-a-disk-multiplier-for-the-second-operator). It intertwines the adjoint of $p(S,T)$ with the backward shift on its image. [§7.2(xv)](right-sides-and-the-small-exponent-limit.md#subsection-right-sides-for-a-fixed-generator-extending-an-annulus-with-an-absolute-bound)–[§7.2(xviii)](right-sides-and-the-small-exponent-limit.md#subsection-right-sides-for-a-fixed-generator-a-bound-at-every-finite-pair) there construct a finite complex as in [§17.7(xi)](#subsection-fractional-kernels-and-disk-images-one-term-involving-both-rows) above and a right-side multiplier $Q$ with the following properties.

- The gap $\kappa$ on $E$ depends only on $d$. For a coordinate the fibers use disk solutions. For $p=zw$ the two linear pencils have product $tI$; the annulus inverse and its bounded bidisk extension supply the gap of the Koszul differential.

- ${\left\|Q(t)\right\|}\le C_0 q(t)$ with absolute $C_0$. Apply [(17.7.16)](#equation-fractional-kernels-and-disk-images-green-estimates-in-the-last-term) after dividing $Q$ by $C_0$. The adjoint multipliers of $A,Q$ on the isometric image act there as $F(S,T)^*,\Theta(S,T)^*$, with the fixed normalizations of that construction.

- For each $j$, $M_{b_j}^*$ on the image acts as $b_j(p(S,T))^*$. This follows first for powers and then by bounded radial approximation. Squaring and summing gives the vector version without changing the constant.

Consequently for positive constants $C_1=C_{d,\eta} N^\gamma,\ C_2=C_{d,\eta}$ we obtain

<a id="equation-fractional-kernels-and-disk-images-the-input-from-the-previous-disk"></a>

$$
\left\|\Theta(S,T)^*x\right\|^2\le
       C_1^2\left\|F(S,T)^*x\right\|^2+C_2^2\left\|b(p(S,T))^*x\right\|^2 .
\tag{17.7.17}
$$

 We have used the bound for the square of a sum by twice the sum of the squares.

<a id="subsection-fractional-kernels-and-disk-images-separate-constants-in-one-column"></a>

### (xvi) Separate constants in one column

Write $R=(C_1 F,C_2 b(p))$. For a finite list $\lambda_i$ and admissible $K$ choose Gram vectors with $K_{ij}=\langle v_j,v_i\rangle$. The assignments $S^*v_i=\bar z_i v_i,\ T^*v_i=\bar w_i v_i$ are well-defined commuting contractions by admissibility. They have spectra in the open disk. Hence by [(17.7.17)](#equation-fractional-kernels-and-disk-images-the-input-from-the-previous-disk)

$$
K\circ H\ge0,\qquad
  H_{ij}=R(\lambda_i)R(\lambda_j)^*-
                       \Theta(\lambda_i)\Theta(\lambda_j)^* ,
$$

 where $\circ$ is entrywise multiplication.

As in [§7.2(xix)](right-sides-and-the-small-exponent-limit.md#subsection-right-sides-for-a-fixed-generator-separate-suprema-for-the-coefficients), this implies

$$
H_{ij}=(1-z_i\bar z_j)P_{ij}+(1-w_i\bar w_j)Q_{ij}
                              \qquad(P,Q\ge0).
$$

 Indeed the cone on the right is closed by diagonal bounds. Its dual under the pairing $\sum K_{ij}H_{ij}$ is exactly the admissible cone by rank-one tests and the Szegő kernel. Evaluate $K\circ H$ on ones.

Join the Gram vectors of $P,Q$ into $u_i$ and put $Z(z,w)={\operatorname{diag}}(z I,w I)$. The map sending $(R(\lambda_i)^*,Z(\lambda_i)^*u_i)$ to $(\Theta(\lambda_i)^*,u_i)$ is isometric on spans. Extend it by zero and write its adjoint as $\left(\begin{smallmatrix}A&B\\C&D\end{smallmatrix}\right)$. Then $g=A+BZ(I-DZ)^{-1}C$ is contractive by applying this adjoint to $(v,Z(I-DZ)^{-1}Cv)$. Pairing with the displayed vectors gives $R g=\Theta$ on the list. Exhaust a dense set and pass to a normal limit. Scaling the two blocks proves [(17.7.12)](#equation-fractional-kernels-and-disk-images-the-second-row-has-a-uniform).

The same argument with $R=C F,\ \Theta=1$ gives the sufficiency in [§17.7(i)](#subsection-fractional-kernels-and-disk-images-the-two-coordinates-of-the-kernel). Necessity uses the bidisk contraction inequality on $S,T$ for a solution.

<a id="subsection-fractional-kernels-and-disk-images-keeping-the-sublevel-set-under-control"></a>

### (xvii) Keeping the sublevel set under control

For [(17.7.5)](#equation-fractional-kernels-and-disk-images-movement-on-a-fixed-disk-3) it suffices to allow infinite length for $b$ and $\Theta$, with $F$ finite. We keep the bidisk row $F$ finite. An analytic row has separable range, so take countably many coordinates in fixed orthonormal bases.

Project $\Theta$ onto its first $j$ coordinates. The function $q$ in [(17.7.12)](#equation-fractional-kernels-and-disk-images-the-second-row-has-a-uniform) can only decrease. Write $b=(b^{(j)},b_{\rm tail})$ with the first $j$ coordinates first. Append to $b^{(j)}$ one scalar outer function $a_j$ with boundary modulus $|b_{\rm tail}|$, using zero for the zero tail. The logarithm is integrable in the nonzero case since a nonzero coordinate is a lower bound in modulus. The outer function majorizes the tail norm throughout the disk, by the scalar maximum principle for a bounded analytic numerator over an outer denominator, applied to all constant unit-vector pairings.

The new finite row is contractive by its boundary norm. Its sublevel set is contained in $E$. Thus the gap persists and the same $N$ is valid. Also $\left\|a_j\right\|_2=\left\|b_{\rm tail}\right\|_2\to0$, so $a_j\to0$ uniformly on compact subsets.

Drop the last output coordinate of the second coefficient and extend the finite matrices by zeros. Extract a subsequence converging entrywise on compact subsets. The uniform operator bounds pass to the limit by testing on finitely supported vectors. The dropped product tends to zero on compact sets, and the tails of $b$ tend to zero locally in norm. Hence [(17.7.12)](#equation-fractional-kernels-and-disk-images-the-second-row-has-a-uniform) holds with the original rows. Bounded weak analyticity gives analytic operator functions by Cauchy's formula. $\square$

<a id="subsection-fractional-kernels-and-disk-images-two-tensor-powers-of-the-same-row"></a>

### (xviii) Two tensor powers of the same row

Assume $\Lambda<\infty$. For an integer $D\ge1$ and $n\ge0$, take in [(17.7.12)](#equation-fractional-kernels-and-disk-images-the-second-row-has-a-uniform)

$$
b(t)=\Phi(t)^{\otimes D},\quad
         \Theta=\Phi(p)^{\otimes n},\quad \eta=1/2,
$$

 using the scalar one for tensor degree zero. The gap $d=\delta$ holds everywhere. Then

<a id="equation-fractional-kernels-and-disk-images-two-tensor-powers-of-the-same"></a>

$$
N\le C\Lambda
                    \left(1+\log\left(1+\frac D{n+1}\right)\right).
\tag{17.7.18}
$$

 Indeed $|\Phi|^D<1/2$ implies $1-|\Phi|^2>1-2^{-2/D}\ge c/D$. Split into shells of [§17.7(vi)](#subsection-fractional-kernels-and-disk-images-a-bound-independent-of-target-dimension) with $h=2^{-j}$, $j\ge0$, stopping at $h\ge c/D$. On one such shell $|\Phi|^n\le\exp(-nh/4)$. For $h\le1/(n+1)$ count the shells. The remaining exponential factors have bounded sum, by summing along a doubling sequence when $n\ge1$. Use [(17.7.10)](#equation-fractional-kernels-and-disk-images-a-bound-independent-of-target-dimension) and subadditivity of the embedding constant to get [(17.7.18)](#equation-fractional-kernels-and-disk-images-two-tensor-powers-of-the-same).

Consequently there are coefficients with

<a id="equation-fractional-kernels-and-disk-images-two-tensor-powers-of-the-same-2"></a>

$$
\begin{gathered}
     F G+\Phi(p)^{\otimes D}H=\Phi(p)^{\otimes n},\\
     {\left\|H\right\|_{\infty}}\le C_\delta,\qquad
     {\left\|G\right\|_{\infty}}\le C_\delta
     \left[\Lambda\left(1+\log\left(1+\frac D{n+1}\right)\right)
     \right]^\gamma .
  \end{gathered}
\tag{17.7.19}
$$

 The term $\Lambda$ occurs only for $G$. A dependence on it for $H$ as well would incur an additional cost when absorbing the last term below.

<a id="subsection-fractional-kernels-and-disk-images-an-inequality-for-each-integer"></a>

### (xix) An inequality for each integer

Return to the finite list and an admissible $K$. Write $P_{ij}=\Phi(p_i)\Phi(p_j)^*$, $L_{ij}=F(\lambda_i)F(\lambda_j)^*$ and

$$
K_j=K\circ P^{\circ j},\qquad
     u_j^2=x^* K_j x,\qquad v_j^2=x^*(K_j\circ L)x
$$

 for a fixed vector $x$, with entrywise powers of order zero equal to the all-ones matrix. The matrices $K_j$ are admissible by the Schur product theorem. Both sequences are nonnegative and nonincreasing since multiplication by the contractive row $\Phi(p)$ is a contraction on the finite test. Equivalently, $K_j-K_{j+1}\ge0$ by the bidisk contraction inequality on the Gram space. One may also apply the ordinary disk inequality to $p(S,T)$.

Fix an integer $B\ge2$. For $j\ge0$ use

$$
k=\lfloor j/2\rfloor,\quad n=j-k,\quad D=B(j+1)-k
$$

 in [(17.7.19)](#equation-fractional-kernels-and-disk-images-two-tensor-powers-of-the-same-2), and apply that identity on the Gram space for $K_k$, taking adjoints on the vector formed from $x$. The squared output norm of the adjoint of the tensor row of degree $n$ is $u_{k+n}^2$, since the Gram factor for that row is $P^{\circ n}$. The other two rows give $v_k^2,u_{k+D}^2$. Thus

<a id="equation-fractional-kernels-and-disk-images-an-inequality-for-each-integer"></a>

$$
u_j\le C_\delta[\Lambda(1+\log(1+2B))]^\gamma\,v_k
                         +C_\delta\,u_{B(j+1)} .
\tag{17.7.20}
$$

 Here $D/(n+1)\le2B$. The matrix norms of $G,H$ enter through contractivity of the bidisk calculus. Infinite inputs follow by testing finite coordinate compressions and taking limits.

<a id="subsection-fractional-kernels-and-disk-images-the-uniform-coefficient-is-enough"></a>

### (xx) The uniform coefficient is enough

For $0<\alpha\le1$, put $c_j=(\alpha)_j/j!$, the Taylor coefficients of $(1-t)^{-\alpha}$. They decrease, and

$$
b_N=\sum_{j<N}c_j=\prod_{j=1}^{N-1}(1+\alpha/j)
                          \asymp N^\alpha,\qquad N\ge1 .
$$

 Use the binomial recursion for the identity and $0\le x-\log(1+x)\le x^2/2$ for the absolute constants. We have

$$
\begin{aligned}
    \sum_j c_j v_{\lfloor j/2\rfloor}^2
                                  &\le2\sum_j c_j v_j^2,\\
    \sum_j c_j u_{B(j+1)}^2
                                  &\le C B^{-\alpha}
                                              \sum_j c_j u_j^2.
 \end{aligned}
$$

 For the second bound it suffices by positive superposition to take $u_j^2=\mathbf{1}_{\{j<N\}}$. At most $N/B$ terms contribute, so compare the two partial sums. For our finite list both sums converge because the entries of $P$ have modulus strictly below one.

Take the weighted square norm in [(17.7.20)](#equation-fractional-kernels-and-disk-images-an-inequality-for-each-integer) and choose $B=\lceil\exp(C'_\delta/\alpha)\rceil$ with $C'_\delta$ large. The last term costs at most half the norm on the left. Absorbing it gives

$$
\sum_j c_j u_j^2
            \le C_\delta^2(\Lambda/\alpha)^{2\gamma}
                                               \sum_j c_j v_j^2 .
$$

 Insert the definitions and sum the binomial series at each matrix entry. This is [(17.7.2)](#equation-fractional-kernels-and-disk-images-the-two-coordinates-of-the-kernel) with the bound [(17.7.5)](#equation-fractional-kernels-and-disk-images-movement-on-a-fixed-disk-3). It proves the first alternative of [Theorem 17.7.1](#theorem-movement-on-a-fixed-disk). $\square$

<a id="subsection-fractional-kernels-and-disk-images-removing-the-kernel-factor"></a>

### (xxi) Removing the kernel factor

If [(17.7.4)](#equation-fractional-kernels-and-disk-images-movement-on-a-fixed-disk-2) fails, choose $\Phi_j\in{\mathcal F},\ a_j\in{\mathbb D}$ and $r_j\uparrow1$ so that

<a id="equation-fractional-kernels-and-disk-images-removing-the-kernel-factor"></a>

$$
\sup_{\rho(t,a_j)<r_j}
                  \rho(\Phi_j(t),\Phi_j(a_j))\longrightarrow0 .
\tag{17.7.21}
$$

 We may normalize each target by $L_{\Phi_j(a_j)}$. Indeed [(17.7.8)](#equation-fractional-kernels-and-disk-images-an-oscillation-estimate) multiplies the matrix in [(17.7.2)](#equation-fractional-kernels-and-disk-images-the-two-coordinates-of-the-kernel) on its two sides by an invertible diagonal and its adjoint, with entries formed from $(1-\Phi_j(p_i)\Phi_j(a_j)^*)^\alpha$ and a common positive factor. The identity for the branches follows by continuity and agreement at equal arguments. Thus each cost is unchanged. Call the normalized maps $\widetilde\Phi_j$.

If the centers stay in a compact disk along a subsequence, the normalized maps tend to zero in norm locally uniformly by [(17.7.21)](#equation-fractional-kernels-and-disk-images-removing-the-kernel-factor). Take $\Psi$ to be the identity. For every fixed finite test the factors [(17.7.1)](#equation-fractional-kernels-and-disk-images) tend entrywise to one. Any common bound therefore implies the same bound for $M(R)$, proving [(17.7.6)](#equation-fractional-kernels-and-disk-images-movement-on-a-fixed-disk-4) in this case.

Otherwise pass to a subsequence with $a_j\to\tau\in{\mathbb T}$. Take a coordinatewise automorphism $A_j$ of the bidisk with $p(A_j(0,0))=a_j$. For a product, both base coordinates can be a square root of $a_j$. By Schwarz's lemma,

$$
\rho\big(p(A_j(z,w)),a_j\big)\le\max(|z|,|w|).
$$

 Apply the scalar lemma on the disk through the origin and the indicated point. In particular $\widetilde\Phi_j\circ p\circ A_j\to0$ locally uniformly. We need to recover one and the same row on these copies.

<a id="subsection-fractional-kernels-and-disk-images-change-of-row-for-the-singular-reduction"></a>

### (xxii) Change of row for the singular reduction

Put $l=1-\bar\tau p,\ d_j=|1-\bar\tau a_j|$. Thin the subsequence so $d_j\downarrow0$ and $d_{j+1}/d_j\to0$. Let $c_0=3,\ c_j=\sqrt{d_jd_{j+1}}$ and define, componentwise,

<a id="equation-fractional-kernels-and-disk-images-change-of-row-for-the-singular"></a>

$$
u_j=\frac l{l+c_j}-\frac l{l+c_{j-1}},\qquad
                     \Psi=\sum_{j\ge1}u_j^2 A_j^{-1}.
\tag{17.7.22}
$$

 Since ${\operatorname{Re}} l>0$, direct inversion gives ${\operatorname{Re}}(1/u_j)>1$. Hence $\sum |u_j|^2\le\sum{\operatorname{Re}} u_j<1$ by telescoping, with tails tending to zero locally uniformly. The map is holomorphic with values in the bidisk.

On each compact set, $|l\circ A_j|\asymp d_j$. Indeed the preceding distance bound puts $p\circ A_j$ in a fixed pseudohyperbolic disk about $a_j$. This comparison follows at once by writing its points as $(a_j+t)/(1+\bar a_j t)$ with $|t|\le r<1$. Therefore $u_j\circ A_j\to1$ locally uniformly and all the other squared weights together have modulus sum tending to zero there. Thus $\Psi\circ A_j\to{\operatorname{id}}$, where ${\operatorname{id}}$ denotes the identity map.

Put $F=R\circ\Psi$. Test [(17.7.2)](#equation-fractional-kernels-and-disk-images-the-two-coordinates-of-the-kernel) for $F,\widetilde\Phi_j$ at $A_j(\lambda_i)$ with the original $K$. It remains admissible, since each coordinate defect changes by an invertible diagonal congruence. The factors tend to one and the rows tend to $R(\lambda_i)$. Taking limits gives $M(R)\le\sup_{\Phi\in{\mathcal F}} C_{\Phi,\alpha}(F)$. The reverse inequalities follow from [§17.7(i)](#subsection-fractional-kernels-and-disk-images-the-two-coordinates-of-the-kernel) and composition with $\Psi$. This proves [(17.7.6)](#equation-fractional-kernels-and-disk-images-movement-on-a-fixed-disk-4). $\square$

<a id="subsection-fractional-kernels-and-disk-images-separating-degree-from-the-exponent"></a>

### (xxiii) Separating degree from the exponent

For $\Phi$ as in [§17.7(vii)](#subsection-fractional-kernels-and-disk-images-a-logarithm-of-the-degree), there is a refinement of [(17.7.5)](#equation-fractional-kernels-and-disk-images-movement-on-a-fixed-disk-3) and [(17.7.11)](#equation-fractional-kernels-and-disk-images-a-logarithm-of-the-degree). For $0<\alpha\le1$,

<a id="equation-fractional-kernels-and-disk-images-separating-degree-from-the-exponent"></a>

$$
\boxed{\quad C_{\Phi,\alpha}(F)\le C_\delta
                      \big(\log(2d)+1/\alpha\big)^\gamma .\quad}
\tag{17.7.23}
$$

 The two parameters contribute additively inside the power. We prove this by sharpening [(17.7.18)](#equation-fractional-kernels-and-disk-images-two-tensor-powers-of-the-same) to

<a id="equation-fractional-kernels-and-disk-images-separating-degree-from-the-exponent-2"></a>

$$
N\le C\left(1+\log(2d)+\log\left(1+\frac D{n+1}\right)
                     \right) .
\tag{17.7.24}
$$

 Test $N$ by [(17.7.7)](#equation-fractional-kernels-and-disk-images-small-images-and-large-preimages), moving the testing point to zero. Denote the precomposed row by $f=P/q$, of degree at most $d$ as before.

There is a vector $g(t)$ of dimension at most $d$ with

$$
1-f(t) f(s)^*=(1-t\bar s)\langle g(t),g(s)\rangle.
$$

 Indeed the quotient kernel is positive by contractivity of Hardy multiplication by $f$. Multiplying it by $q(t)\overline{q(s)}$ gives a polynomial of degree at most $d-1$ in each variable. The numerator vanishes when $t\bar s=1$, first on the circle and then by Laurent polynomial uniqueness. Thus $1-t\bar s$ divides it in the polynomial ring. Factor the resulting positive finite rank kernel and divide back by $q$.

The vectors $(1,tg(t))$ have the same Gram matrices as $(f(t),g(t))$, interpreting the entries of $f$ as a vector. Extend the resulting isometry by zero. Its lower blocks give

$$
g(t)=g(0)+tT g(t),\qquad {\left\|T\right\|}\le1 .
$$

 The norm of $g(0)$ may be arbitrarily small.

<a id="subsection-fractional-kernels-and-disk-images-two-bounds-with-the-same-scale"></a>

### (xxiv) Two bounds with the same scale

Write $a=|g(0)|^2=1-|f(0)|^2>0$. The identity $g(t)=(I-tT)^{-1}g(0)$ implies $|g(t)|\ge\sqrt a/2$. Also, uniformly in $0<r<1$,

<a id="equation-fractional-kernels-and-disk-images-two-bounds-with-the-same-scale"></a>

$$
\int_{\mathbb T} |g(r\zeta)|^{1/2}{{\,d} m}(\zeta)\le C d\,a^{1/4}.
\tag{17.7.25}
$$

 For the proof, the matrix $P(t)=(I-tT)^{-1}$ has positive real part by multiplying through by $I-tT$ and its adjoint. For a constant vector $v$ the function $h=\langle P(t)v,v\rangle$ therefore satisfies $\int |h(r\zeta)|^{1/2}{{\,d} m}\le\sqrt2|v|$. Use the mean value formula for the real part of the principal square root. Polarization bounds the circular mean of $|\langle P(t)v,y\rangle|^{1/2}$ absolutely for each pair of unit vectors. Use $v=g(0)/\sqrt a$, sum over an orthonormal basis for $y$, and use $|x|^{1/2}\le\sum |x_i|^{1/2}$. This proves [(17.7.25)](#equation-fractional-kernels-and-disk-images-two-bounds-with-the-same-scale).

Write $u=1-r^2$. We have

$$
|f(r\zeta)|^n\le\exp(-n a u/8),\qquad
 m\{\zeta:|f(r\zeta)|^D<1/2\}\le
                         \min\{1,Cd(Da u)^{1/4}\}.
$$

 The first bound uses $1-|f|^2=u|g|^2$ and the lower bound for $|g|$. For the second, on the relevant set $u|g|^2\ge c/D$, so apply [(17.7.25)](#equation-fractional-kernels-and-disk-images-two-bounds-with-the-same-scale). The same small number $a$ occurs in both estimates.

<a id="subsection-fractional-kernels-and-disk-images-cancelling-the-initial-scale"></a>

### (xxv) Cancelling the initial scale

By [(17.7.7)](#equation-fractional-kernels-and-disk-images-small-images-and-large-preimages), it remains to integrate

$$
\int_0^1 \exp(-n a u/8)
                         \min\{1,Cd(Da u)^{1/4}\}\,\frac{du}{u}.
$$

 Use $y=a u$ and $a\le1$. Up to $1/(D d^4)$ the power bound integrates to an absolute constant. From $1/(n+1)$ to one the exponential does the same when $n\ge1$; for $n=0$ this interval is empty. Any gap costs at most

$$
\max\{0,\log(Dd^4/(n+1))\}.
$$

 This proves [(17.7.24)](#equation-fractional-kernels-and-disk-images-separating-degree-from-the-exponent-2). Repeat [(17.7.19)](#equation-fractional-kernels-and-disk-images-two-tensor-powers-of-the-same-2)–[(17.7.20)](#equation-fractional-kernels-and-disk-images-an-inequality-for-each-integer), replacing the product involving $\Lambda$ by the sum in [(17.7.24)](#equation-fractional-kernels-and-disk-images-separating-degree-from-the-exponent-2). The uniform coefficient of the last shift still gives the same $B$. Since $D/(n+1)\le2B$ at that step, this proves [(17.7.23)](#equation-fractional-kernels-and-disk-images-separating-degree-from-the-exponent). $\square$

**What the degree dependence means.** Take just $\Phi_d(t)=t^d$ for $d\ge1$. For every fixed $\alpha>0$, the family recovers the unweighted cost already on the original row:

$$
\sup_{d\ge1} C_{\Phi_d,\alpha}(F)=M(F).
$$

 Indeed $p_i^d\to0$ on every finite list, so take the limit in [(17.7.2)](#equation-fractional-kernels-and-disk-images-the-two-coordinates-of-the-kernel). Thus a uniform estimate replacing the right side of [(17.7.23)](#equation-fractional-kernels-and-disk-images-separating-degree-from-the-exponent) by a function of $\delta,\alpha$ alone would give the full theorem. This observation is about the implication of such an estimate. It supplies no lower bound growing with $d$ for the actual inverse cost.

<a id="subsection-fractional-kernels-and-disk-images-a-positive-matrix-version"></a>

### (xxvi) A positive matrix version

Let $S,T$ be commuting strict contractions of finite size. Put $A_i=F_i(S,T)$, $P=p(S,T)$ and

$$
\mathcal L(X)=\sum_\ell \Phi_\ell(P)X\Phi_\ell(P)^*,\qquad
                      W_\alpha(Q)=\sum_{j\ge0} c_j\mathcal L^j(Q).
$$

 The series converges in norm. On a circle of radius $r$ enclosing the spectrum of $P$ inside the disk, $\sup_{|t|=r}|\Phi(t)|=\tau<1$. Cauchy's matrix integral bounds the norm of the row of all tensor monomials of degree $j$ at $P$ by $C_{P,r}\tau^j$.

For $Q\ge0$ with $SQS^*,TQT^*\le Q$ and $0<\alpha\le1$, [(17.7.4)](#equation-fractional-kernels-and-disk-images-movement-on-a-fixed-disk-2) yields

<a id="equation-fractional-kernels-and-disk-images-a-positive-matrix-version"></a>

$$
W_\alpha(Q)\le C_\delta^2(\Lambda/\alpha)^{2\gamma}
                         \sum_i A_i W_\alpha(Q)A_i^* .
\tag{17.7.26}
$$

 The improvement of [(17.7.23)](#equation-fractional-kernels-and-disk-images-separating-degree-from-the-exponent) also applies here. Indeed for $Q=I$ apply [(17.7.19)](#equation-fractional-kernels-and-disk-images-two-tensor-powers-of-the-same-2) to the pair and use $u_j^2=\langle\mathcal L^j(I)x,x\rangle$, $v_j^2=\sum_i\langle A_i\mathcal L^j(I)A_i^*x,x\rangle$. Use [(17.7.19)](#equation-fractional-kernels-and-disk-images-two-tensor-powers-of-the-same-2) on every adjoint tensor word of length $k$ applied to $x$, then take the square sum. This gives [(17.7.20)](#equation-fractional-kernels-and-disk-images-an-inequality-for-each-integer) by commutation. Repeat [§17.7(xix)](#subsection-fractional-kernels-and-disk-images-an-inequality-for-each-integer). For general $Q$, conjugate by $(Q+\varepsilon I)^{-1/2}$ and its inverse. The transformed pair is strictly contractive by the assumptions. Undo the similarity and let $\varepsilon\downarrow0$.

For $\Phi(t)=t$, [(17.7.26)](#equation-fractional-kernels-and-disk-images-a-positive-matrix-version) is the fractional test in [§8.4](delayed-division-and-powers.md#section-slower-growth-for-fractional-tests) and [§7.6](right-sides-and-the-small-exponent-limit.md#section-resolvent-averages-and-power-estimates). The proof here allows nontrivial sums of conjugations in place of a single conjugation.

<a id="subsection-fractional-kernels-and-disk-images-what-is-still-missing"></a>

### (xxvii) What is still missing

For $p=zw$, [(17.7.22)](#equation-fractional-kernels-and-disk-images-change-of-row-for-the-singular) uses the same rescaling principle as the singular generator in [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices). If in addition the centers in [(17.7.21)](#equation-fractional-kernels-and-disk-images-removing-the-kernel-factor) satisfy

$$
{\operatorname{Re}}\frac{1+a_j}{1-a_j}\longrightarrow\infty ,
$$

 then $h(p)=\exp(-(1+p)/(1-p))$ tends to zero after composition with $A_j$, locally uniformly. Indeed the positive real part changes by a bounded factor on each fixed pseudohyperbolic disk by Harnack's inequality. In this case adjoining $h(p)$ to $R\circ\Psi$ in [(17.7.6)](#equation-fractional-kernels-and-disk-images-movement-on-a-fixed-disk-4) has no effect on the conclusion. The same proof works because the limiting row merely acquires a zero entry. The collapse hypothesis alone does not require this extra behavior of the centers.

For the uniform estimate the two costs in [(17.7.12)](#equation-fractional-kernels-and-disk-images-the-second-row-has-a-uniform) play different roles. The first grows with the embedding constant on the sublevel set. The second can be kept fixed by [(17.7.13)](#equation-fractional-kernels-and-disk-images-a-bound-on-the-absolute-gradient) and the exterior product in [(17.7.15)](#equation-fractional-kernels-and-disk-images-separating-the-two-derivatives). As a consequence the latter cost introduces no extra dependence on the geometry of $\Phi$ in the choice of $B$ after [(17.7.20)](#equation-fractional-kernels-and-disk-images-an-inequality-for-each-integer).

To obtain the full bidisk bound using these tests one would still need uniform control in a collapsing family, or uniformity as $\alpha\downarrow0$ for a single map. The growth permitted by [(17.7.5)](#equation-fractional-kernels-and-disk-images-movement-on-a-fixed-disk-3) and [(17.7.23)](#equation-fractional-kernels-and-disk-images-separating-degree-from-the-exponent) leaves both steps open. No inverse for unrestricted rows follows by taking either limit in these estimates.

---

[Previous · Mixed products in arbitrary length](mixed-products-in-arbitrary-length.md) | [Next · Selection, composition and retractions](selection-composition-and-retractions.md)
