# Chapter 15. Fourier support and analytic square functions

[The bidisk corona problem](../README.md) · Volume III. Approximation and weighted division

[Online chapter](https://chen-zhijian.github.io/bidisk-corona/volumes/weighted-division.html#chapter-fourier-support-and-analytic-square-functions) · [PDF](../books/weighted-division.pdf#page=355) · [LaTeX](../books/weighted-division.tex) · [Bibliography](../references.md)

For boundary laws with mixed Fourier support, the position of the spectrum relative to the coordinate axes is significant. A single relative frequency band, two separated mixed cones and a doubling law on the whole torus lead to different estimates. The chapter ends with the square function bound that supplies an input to exact pair division.

- [§15.1 Smoothed kernels and conditional division](#section-smoothed-kernels-and-conditional-division)
- [§15.2 Weighted Hardy projections](#section-weighted-hardy-projections)
- [§15.3 One angular band and mixed Schur polynomials](#section-one-angular-band-and-mixed-schur-polynomials)
- [§15.4 Separation of mixed cones](#section-separation-of-mixed-cones)
- [§15.5 Doubling laws and square functions](#section-doubling-laws-and-square-functions)

<a id="section-smoothed-kernels-and-conditional-division"></a>

## 15.1. Smoothed kernels and conditional division

Smoothed kernels on product levels allow a bounded column to solve a conditional integral equation. Equality after averaging in the second coordinate is weaker than the pointwise Bézout equation. The bound is uniform over the two integer exponents and the kernel scale.

Let $F$ be a bounded holomorphic row of length $m$ on $\mathbb D^2$ with $\delta\le |F|\le1$. For a positive integer $p$ put $\mathsf B_l=\binom{l+p}{p}$ for $l\ge0$, and

$$
\mathsf K_{N,p}(\xi)=
           \sum_{j=-N}^N \frac{\mathsf B_{N-|j|}}{\mathsf B_N}\,\xi^j
                          \qquad(\xi\in{\mathbb T},\ N\ge0).
$$

 For $p=1$ these are the Fejér kernels. For every $p$ the kernels are nonnegative with mean one.

<a id="theorem-smoothed-kernels-and-conditional-division"></a>

#### Theorem 15.1.1.

 For any positive integers $a,b$, any $\lambda\in{\mathbb T}$ and $N\ge0$, there is a bounded holomorphic column $G$ on the bidisk such that

<a id="equation-smoothed-kernels-and-conditional-division"></a>

$$
\boxed{\quad
       \int_{\mathbb T} F(t,w)G(t,w)\,
         \mathsf K_{N,p}(\lambda t^a w^b){{\,d} m_{{\mathbb T}}}(w)=1
                          \quad\text{for a.e. }t\in{\mathbb T},\quad}
\tag{15.1.1}
$$

 and ${\left\|G\right\|_{\infty}}\le C(\delta,p)$. The constant is uniform in $N,a,b,\lambda$ and in the finite row length. Here $m_{{\mathbb T}}$ denotes normalized arc length. For bidisk algebra data the column can be taken in that algebra and the identity holds at every $t$.

A column may depend on the kernel. The opposite order of averaging, fixing the level $\lambda t^a w^b$ and averaging over $t$, was treated in [§11.3(xiv)](semigroup-curves-and-concentrated-measures.md#subsection-monomial-curves-and-the-inverse-radius-one-column-for-a-full-disk-of-linear-tests).

**Why this family matters.** For $p=a=b=1$ the family of conditional functionals cannot be approximated uniformly by a fixed number of constant functionals, by [(38.4.26)](power-tests-and-norming-laws.md#equation-zero-removal-in-the-scalar-tests-a-simple-family-requires-arbitrarily-large). The proof below allows its full span.

<a id="subsection-smoothed-kernels-and-conditional-division-only-a-finite-list-of-coefficients-enters"></a>

### (i) Only a finite list of coefficients enters

Write $u=\lambda z^a w^b$. For $H\in{H^\infty}(\mathbb D^2)$ use $H_j(z)=[w^j]H(z,w)$, and set

<a id="equation-smoothed-kernels-and-conditional-division-only-a-finite-list-of-coefficients"></a>

$$
\mathcal T_N H(t)=\sum_{j=0}^N
       \frac{\mathsf B_{N-j}}{\mathsf B_N}
            (\lambda t^a)^{-j}H_{bj}(t) .
\tag{15.1.2}
$$

 This is the average in [(15.1.1)](#equation-smoothed-kernels-and-conditional-division) with integrand $H$. It belongs to $t^{-aN}{H^\infty}({\mathbb T})$, where ${H^\infty}({\mathbb T})$ denotes boundary values of bounded analytic disk functions.

For almost every $t$ the boundary coefficients $H_j(t)$ define a bounded analytic disk function of the second coordinate of norm at most ${\left\|H\right\|_{\infty}}$. Indeed take the radial limit in $z$ simultaneously for the countable list of coefficients, and use normal families in $w$. The circle boundary function has the specified coefficients, in agreement with the product boundary trace by Fourier uniqueness. Averaging over $b$-th roots gives the disk function

<a id="equation-smoothed-kernels-and-conditional-division-only-a-finite-list-of-coefficients-2"></a>

$$
h_t(v)=\frac1b\sum_{w^b=v/(\lambda t^a)}H(t,w)
                =\sum_{j\ge0}(\lambda t^a)^{-j} H_{bj}(t)v^j,
\tag{15.1.3}
$$

 of norm at most ${\left\|H\right\|_{\infty}}$, with roots counted with multiplicity. In particular [(15.1.2)](#equation-smoothed-kernels-and-conditional-division-only-a-finite-list-of-coefficients) applies the weights $\mathsf B_{N-j}/\mathsf B_N$ to the initial coefficients of $h_t$ and adds the results.

For positivity of the kernel, set $c_j=\mathsf B_{N-j}/\mathsf B_N$ for $0\le j\le N$ and zero afterwards. The sequence is convex, by the binomial difference identities including the last difference. Summation twice expresses the kernel as the sum over $0\le j\le N$ of the degree-$j$ Fejér kernel multiplied by $(j+1)(c_j-2c_{j+1}+c_{j+2})$. All coefficients are nonnegative and sum to $c_0=1$. Thus $\left\|\mathcal T_N H\right\|_\infty\le{\left\|H\right\|_{\infty}}$.

<a id="subsection-smoothed-kernels-and-conditional-division-the-value-to-be-recovered"></a>

### (ii) The value to be recovered

We first show that, given any $0<\eta<1$, there is an analytic column $G_L$ with

<a id="equation-smoothed-kernels-and-conditional-division-the-value-to-be-recovered"></a>

$$
{\left\|G_L\right\|_{\infty}}\le C(\eta,\delta,p),\qquad
                  {\left\|1-\mathcal T_L(FG_L)\right\|_{\infty}}\le\eta
\tag{15.1.4}
$$

 for every $L\ge0$, uniformly in $a,b,\lambda$. We will use this estimate several times with different orders $L$. For $L=0$, solve $F(z,0)G_0(z)=1$ by the Hilbert space disk corona theorem. This is exact.

For $L\ge1$ and $0<r<1$, [Theorem 11.3.1](semigroup-curves-and-concentrated-measures.md#theorem-linear-extension-from-monomial-curves)–[Theorem 11.3.2](semigroup-curves-and-concentrated-measures.md#theorem-comparison-of-full-and-restricted-inverse-costs) give a bounded analytic column $Y$ with

$$
FY=1\quad\text{on }u=r,\qquad
                                   {\left\|Y\right\|_{\infty}}\le C_\delta/r .
$$

 The constant is uniform in the two exponents, by the extension on the compact group of all components of the curve. By [(11.3.9)](semigroup-curves-and-concentrated-measures.md#equation-monomial-curves-and-the-inverse-radius-the-upper-bound-in) there, applied after rotation,

<a id="equation-smoothed-kernels-and-conditional-division-the-value-to-be-recovered-2"></a>

$$
FY-1=\frac{u-r}{1-ru}\,W,\qquad
                          {\left\|W\right\|_{\infty}}\le1+C_\delta/r .
\tag{15.1.5}
$$

 Consequently for $H=FY$ in [(15.1.3)](#equation-smoothed-kernels-and-conditional-division-only-a-finite-list-of-coefficients-2),

<a id="equation-smoothed-kernels-and-conditional-division-the-value-to-be-recovered-3"></a>

$$
h_t(r)=1,\qquad
                        {\left\|h_t\right\|_{\infty}}\le C_\delta/r
\tag{15.1.6}
$$

 for almost every $t$. This follows also at $z=t$ by taking the simultaneous radial limits in [(15.1.5)](#equation-smoothed-kernels-and-conditional-division-the-value-to-be-recovered-2) for the coefficients of $Y,W,F$. The extension in [(15.1.3)](#equation-smoothed-kernels-and-conditional-division-only-a-finite-list-of-coefficients-2) then preserves [(15.1.5)](#equation-smoothed-kernels-and-conditional-division-the-value-to-be-recovered-2), since the Blaschke factor depends only on $u$.

We will multiply $Y$ by a polynomial $A(u)$ chosen to make $\mathcal T_L(A(u)H)$ approximate $h_t(r)$. The multiplier is scalar, analytic, and independent of $F,a,b,\lambda$. Its norm need only be bounded in terms of $\eta,\delta,p$.

<a id="subsection-smoothed-kernels-and-conditional-division-reversing-the-cesaro-weights"></a>

### (iii) Reversing the Cesàro weights

For prescribed multipliers $\psi_0,\ldots,\psi_L$, set $\psi_j=0$ for $j>L$. There is a polynomial $A(v)=\sum_{k=0}^L A_k v^k$ with

<a id="equation-smoothed-kernels-and-conditional-division-reversing-the-cesaro-weights"></a>

$$
\begin{aligned}
     \mathcal T_L(A(u)H)(t)&=\sum_{j=0}^L \psi_j [v^j]h_t(v),\\
     A_k&=\mathsf B_L \sum_{\ell=0}^{p+1}(-1)^\ell
                          \binom{p+1}\ell\,\psi_{L-k+\ell}.
 \end{aligned}
\tag{15.1.7}
$$

 Indeed the multiplier on the $j$-th coefficient is $\mathsf B_L^{-1}\sum_{k=0}^{L-j}\mathsf B_{L-j-k} A_k$. The generating series for the sequence $\mathsf B_l$ is $(1-v)^{-p-1}$. Multiplication by the inverse series $(1-v)^{p+1}$ gives the formula.

Choose one fixed smooth function $\chi$ on $\mathbb R$ equal to one on $(-\infty,1/2]$, zero on $[3/4,\infty)$, with $0\le\chi\le1$. For the large orders use, with $D>0$ fixed later,

$$
r=e^{-D/(L+1)},\qquad
          \psi_j=e^{-D j/(L+1)}\chi(j/(L+1))\quad(j\ge0).
$$

 These vanish for $j>L$, including at $L+1$. By the integral formula for finite differences,

$$
|A_k|\le\mathsf B_L (L+1)^{-p-1}
         \sup_{x\ge0}|({\,d}/{\,d} x)^{p+1}(e^{-Dx}\chi(x))|.
$$

 It follows that

<a id="equation-smoothed-kernels-and-conditional-division-reversing-the-cesaro-weights-2"></a>

$$
\sum_{k=0}^L |A_k|\le C(D,p).
\tag{15.1.8}
$$

 Here $\mathsf B_L\le C_p (L+1)^p$. The sum starts at $k=0$, so in particular the choice near the far endpoint of the multiplier matters. A sharp truncation of $r^j$ there would not give this argument.

<a id="subsection-smoothed-kernels-and-conditional-division-controlling-the-long-and-the-short-sums"></a>

### (iv) Controlling the long and the short sums

The operator $S_L$ multiplying nonnegative Taylor frequencies by $\chi(j/(L+1))$ has norm at most an absolute constant $C_\chi$ on ${H^\infty}({\mathbb D})$. Indeed extend the cutoff smoothly and compactly to negative real inputs, keeping it unchanged on the nonnegative half-line. Use the integrable inverse Fourier kernel to average rotations through angles $t/(L+1)$. This proves the uniform bound.

Now $h_t-S_L h_t$ vanishes to order at least $(L+1)/2$ at zero. For $L\ge3$, [(15.1.6)](#equation-smoothed-kernels-and-conditional-division-the-value-to-be-recovered-3)–[(15.1.8)](#equation-smoothed-kernels-and-conditional-division-reversing-the-cesaro-weights-2) and Schwarz's lemma give

$$
\begin{aligned}
       |\mathcal T_L(A(u)FY)(t)-1|
          &= |(S_L h_t)(r)-h_t(r)|\\
          &\le (1+C_\chi) C_\delta r^{(L+1)/2-1}
                 \le (1+C_\chi) C_\delta e^{-D/4}.
 \end{aligned}
$$

 Choose $D$ large enough to make this at most $\eta$. Since $r\ge e^{-D/4}$ for $L\ge3$, [(15.1.8)](#equation-smoothed-kernels-and-conditional-division-reversing-the-cesaro-weights-2) and the norm of $Y$ give the desired bound for $G_L=A(u)Y$.

For $L=1,2$ use instead $\psi_j=r^j$ for $j\le L$ and zero afterwards in [(15.1.7)](#equation-smoothed-kernels-and-conditional-division-reversing-the-cesaro-weights). The finite sum of absolute coefficients is bounded in terms of $p$. The tail at $r$ has size at most

$$
(C_\delta/r)\sum_{j>L} r^j
                       =C_\delta r^L/(1-r).
$$

 Choose $r>0$ small enough in terms of $\eta,\delta$. This proves [(15.1.4)](#equation-smoothed-kernels-and-conditional-division-the-value-to-be-recovered), including the short sums. $\square$

If $F$ is in the bidisk algebra, the columns in [(15.1.4)](#equation-smoothed-kernels-and-conditional-division-the-value-to-be-recovered) can be taken in that algebra. Start with accuracy $\eta/2$. Dilate $Y$ slightly in both variables. On $u=r$, [(15.1.5)](#equation-smoothed-kernels-and-conditional-division-the-value-to-be-recovered-2) shows that the error of the dilated product tends uniformly to zero, and uniform continuity restores $F$. Thus $h_t(r)$ is within $\eta/2$ of one, and the other estimates apply unchanged. For $L=0$ use an exact disk algebra solution by dilation and division.

<a id="subsection-smoothed-kernels-and-conditional-division-a-remaining-set-of-negative-frequencies"></a>

### (v) A remaining set of negative frequencies

The following identity allows a geometric correction. Take $K,L\ge0$ with $K+L\le N$, and let $E\in(\lambda t^a)^{-K}{H^\infty}({\mathbb T})$. Then $e(t)=(\lambda t^a)^K E(t)$ is the boundary trace of an analytic function $e$ with ${\left\|e\right\|_{\infty}}={\left\|E\right\|_{\infty}}$. For any $H\in{H^\infty}(\mathbb D^2)$ we have

<a id="equation-smoothed-kernels-and-conditional-division-a-remaining-set-of-negative-frequencies"></a>

$$
\boxed{\quad
    \mathcal T_N\left(
     \frac{\mathsf B_N}{\mathsf B_L}\,u^{N-K-L} w^{bK} e(z)H
                    \right)= E\,\mathcal T_L H .\quad}
\tag{15.1.9}
$$

 Indeed $w^{bK}=(\lambda t^a)^{-K} u^K$ at $z=t$, so the power of $u$ inside [(15.1.3)](#equation-smoothed-kernels-and-conditional-division-only-a-finite-list-of-coefficients-2) is $N-L$. In [(15.1.2)](#equation-smoothed-kernels-and-conditional-division-only-a-finite-list-of-coefficients) the coefficient attached to the original index $j$ therefore becomes $\mathsf B_{N-(N-L+j)}/\mathsf B_L=\mathsf B_{L-j}/\mathsf B_L$ for $0\le j\le L$, and zero thereafter.

Start at $E=1,\ K=0$. If $E$ is the desired residual and $K$ bounds its negative frequencies as above, add the column

$$
Z=\frac{\mathsf B_N}{\mathsf B_L}\,
                       u^{N-K-L}w^{bK}e(z)G_L .
$$

 Then the new residual is

$$
E-\mathcal T_N(FZ)=E(1-\mathcal T_L(FG_L)),\qquad
                      {\left\|E_{\rm new}\right\|_{\infty}}\le\eta{\left\|E\right\|_{\infty}} .
$$

 It lies in $(\lambda t^a)^{-(K+L)}{H^\infty}({\mathbb T})$, by [(15.1.2)](#equation-smoothed-kernels-and-conditional-division-only-a-finite-list-of-coefficients). The norm cost is at most $C(\eta,\delta,p)(\mathsf B_N/\mathsf B_L){\left\|E\right\|_{\infty}}$. For $L=0$ the last correction is exact, but its ratio can be large. It will be used only after the residual has decayed sufficiently.

<a id="subsection-smoothed-kernels-and-conditional-division-a-target-with-a-prescribed-number-of-negative-modes"></a>

### (vi) A target with a prescribed number of negative modes

In fact for $0\le K_0\le N$ and $E_0\in(\lambda t^a)^{-K_0}{H^\infty}({\mathbb T})$ there is a column $G$ satisfying

<a id="equation-smoothed-kernels-and-conditional-division-a-target-with-a-prescribed-number"></a>

$$
\boxed{\quad
      \mathcal T_N(FG)=E_0,\qquad
       {\left\|G\right\|_{\infty}}\le C(\delta,p)
                      \frac{\mathsf B_N}{\mathsf B_{N-K_0}}{\left\|E_0\right\|_{\infty}} .\quad}
\tag{15.1.10}
$$

 To prove this let $n=N-K$ at each step. If $n\ge2$, use $L=\lfloor n/2\rfloor$ and replace $K$ by $K+L$. For $n=1$ or $0$ use $L=0$ and the exact correction from [(15.1.9)](#equation-smoothed-kernels-and-conditional-division-a-remaining-set-of-negative-frequencies). Before the $j$-th correction, indexing from zero, $n\ge2^{-j}(N-K_0)$ and ${\left\|E\right\|_{\infty}}\le\eta^j{\left\|E_0\right\|_{\infty}}$. In all cases $L+1\ge(n+1)/2$. Since $\mathsf B_l$ is comparable to $(l+1)^p$ with constants depending only on $p$, the norm of the $j$-th correction is at most

$$
C(\eta,\delta,p)\,
          (\eta\,2^p)^j\,\frac{\mathsf B_N}{\mathsf B_{N-K_0}}{\left\|E_0\right\|_{\infty}}.
$$

 Fix $\eta<2^{-p-1}$ and sum. This proves [(15.1.10)](#equation-smoothed-kernels-and-conditional-division-a-target-with-a-prescribed-number) and [Theorem 15.1.1](#theorem-smoothed-kernels-and-conditional-division) on taking $E_0=1,\ K_0=0$. Algebra data with $e_0=(\lambda t^a)^{K_0}E_0$ in the disk algebra give algebra columns, since all subsequent residuals retain that regularity after the indicated shifts. $\square$

**A stronger conclusion.** A target $E_0=\mathcal T_N H$ need not have a short negative spectrum. We will show that a uniform bound $C(\delta,p) {\left\|H\right\|_{\infty}}$ holds even then. This requires combining the corrections in a different way. The crude use of [(15.1.10)](#equation-smoothed-kernels-and-conditional-division-a-target-with-a-prescribed-number) at $K_0=N$ would cost a factor of order $(N+1)^p$.

<a id="subsection-smoothed-kernels-and-conditional-division-the-ratio-in-is-necessary"></a>

### (vii) The ratio in [(15.1.10)](#equation-smoothed-kernels-and-conditional-division-a-target-with-a-prescribed-number) is necessary

Take $E_0(t)=(\lambda t^a)^{-K}$, $0\le K\le N$. We claim

<a id="equation-smoothed-kernels-and-conditional-division-the-ratio-in-is-necessary"></a>

$$
\inf_{\mathcal T_N H=E_0}{\left\|H\right\|_{\infty}}=
                                  \frac{\mathsf B_N}{\mathsf B_{N-K}} .
\tag{15.1.11}
$$

 For the upper bound use $H=(\mathsf B_N/\mathsf B_{N-K})w^{bK}$. For the lower bound, take the coefficient of $t^{-aK}$ in [(15.1.2)](#equation-smoothed-kernels-and-conditional-division-only-a-finite-list-of-coefficients). Writing $h_{i,j}$ for the Taylor coefficients of $H$, this gives

$$
1=\frac{\mathsf B_{N-K}}{\mathsf B_N}\sum_{l=0}^{N-K}
                         \frac{\mathsf B_{N-K-l}}{\mathsf B_{N-K}}\,
                              \lambda^{-l} h_{al,b(K+l)} .
$$

 The function

$$
B(v)=\sum_{l\ge0} h_{al,b(K+l)}v^l
$$

 has norm at most ${\left\|H\right\|_{\infty}}$. To check this first average $H(\zeta z,\omega w)\omega^{-bK}$ over the compact group $\zeta^a\omega^b=1$. The averaging leaves exactly the monomials with indices $(al,bK+bl)$, $l\ge0$, because the annihilator of the group consists of multiples of $(a,b)$. The result is $w^{bK}B(z^a w^b)$. Approach the circle in $w$ with $z^a w^b=v$ fixed to get the asserted bound.

The sum in the display for $1$ is a Cesàro average of $B$ at $\bar\lambda$, of norm at most ${\left\|H\right\|_{\infty}}$ by positivity. This proves [(15.1.11)](#equation-smoothed-kernels-and-conditional-division-the-ratio-in-is-necessary). $\square$

Since ${\left\|FG\right\|_{\infty}}\le{\left\|G\right\|_{\infty}}$, the same ratio gives a lower bound for every row in [(15.1.10)](#equation-smoothed-kernels-and-conditional-division-a-target-with-a-prescribed-number) at that particular target. Thus the cost there cannot be made uniform just by measuring ${\left\|E_0\right\|_{\infty}}$ when $K$ is allowed to approach $N$.

<a id="subsection-smoothed-kernels-and-conditional-division-uniform-division-for-the-entire-range"></a>

### (viii) Uniform division for the entire range

<a id="theorem-uniform-division-for-the-entire-range"></a>

#### Theorem 15.1.2.

 There is a bounded linear operator $\mathcal L:{H^\infty}(\mathbb D^2)\to{H^\infty}(\mathbb D^2)^m$ satisfying

<a id="equation-smoothed-kernels-and-conditional-division-uniform-division-for-the-entire-range"></a>

$$
\boxed{\quad
       \mathcal T_N(F\mathcal L H)=\mathcal T_N H,\qquad
                 {\left\|\mathcal L H\right\|_{\infty}}\le C(\delta,p){\left\|H\right\|_{\infty}}
                                    \quad(H\in{H^\infty}(\mathbb D^2)).\quad}
\tag{15.1.12}
$$

 The constant is independent of $a,b,N,\lambda,m$. For bidisk algebra data one may arrange that the operator preserves the corresponding boundary continuity. We first improve the form of the column used in [(15.1.4)](#equation-smoothed-kernels-and-conditional-division-the-value-to-be-recovered).

**A vanishing factor.** For $L\ge1$ multiply $A(v)$ in [(15.1.7)](#equation-smoothed-kernels-and-conditional-division-reversing-the-cesaro-weights) by $1-v^{L+1}$. The first $L+1$ coefficients of $A(v)h_t(v)$ do not change. For the same reason when $L=0$ we may multiply the exact column for the slice by $1-u$. We can therefore impose, in addition to [(15.1.4)](#equation-smoothed-kernels-and-conditional-division-the-value-to-be-recovered),

<a id="equation-smoothed-kernels-and-conditional-division-uniform-division-for-the-entire-range-2"></a>

$$
|G_L(z,w)|\le C(\eta,\delta,p)
                  \min\left\{(L+1)|1-u|,
                           \frac1{(L+1)|1-u|}\right\}
                         \qquad((z,w)\in\mathbb D^2).
\tag{15.1.13}
$$

 For the first term use [(15.1.8)](#equation-smoothed-kernels-and-conditional-division-reversing-the-cesaro-weights-2) and $|1-u^{L+1}|\le(L+1)|1-u|$. For the second term when $L\ge3$, the differences of successive coefficients $A_k$ in [(15.1.7)](#equation-smoothed-kernels-and-conditional-division-reversing-the-cesaro-weights) have order at most $C(D,p)/(L+1)^2$. This follows from the same derivative bound with order $p+2$. The two endpoint coefficients have size at most $C(D,p)/(L+1)$. Hence

$$
|(1-u)A(u)|\le C(D,p)/(L+1).
$$

 Now use $|1-u^{L+1}|\le2$ and the uniform bound on $Y$. For the three smaller orders the same estimates follow by enlarging the constant, since $|1-u|\le2$.

<a id="subsection-smoothed-kernels-and-conditional-division-grouping-the-coefficients-near-the-far-end"></a>

### (ix) Grouping the coefficients near the far end

Set $n_j=\lfloor (N+1)/2^j\rfloor$, $0\le j\le J$, ending with $n_J=1$. Set $n_{J+1}=n_{J+2}=0$. Use a smooth cutoff $\omega(x)$ equal to one for $x\le1$ and zero for $x\ge2$. For $0\le l\le N$ define

$$
\theta_j(l)=
         \omega((l+1)/n_j)-\omega((l+1)/n_{j+1}),
$$

 where the second term means zero if $n_{j+1}=0$. Their sum is one. With $h_t$ from [(15.1.3)](#equation-smoothed-kernels-and-conditional-division-only-a-finite-list-of-coefficients-2), put

$$
E_j(t)=\sum_{l=0}^N \theta_j(l)
                    \frac{\mathsf B_l}{\mathsf B_N}[v^{N-l}]h_t(v).
$$

 Then

<a id="equation-smoothed-kernels-and-conditional-division-grouping-the-coefficients-near-the-far"></a>

$$
\begin{aligned}
     &\mathcal T_N H=\sum_{j=0}^J E_j,\quad
        E_j\in(\lambda t^a)^{-K_j}{H^\infty}({\mathbb T}),\qquad K_j=N-n_{j+1},\\
     &{\left\|E_j\right\|_{\infty}}\le C_p
                        \left(\frac{n_j}{N+1}\right)^p{\left\|H\right\|_{\infty}} .
 \end{aligned}
\tag{15.1.14}
$$

 The frequency statement uses $l\ge n_{j+1}$ on the support and [(15.1.2)](#equation-smoothed-kernels-and-conditional-division-only-a-finite-list-of-coefficients). For the bound, for $j<J$ set $x=(l+1)/n_j$. The weight divided by $(n_j/(N+1))^p$ is a smooth multiplier of $x$ with uniformly bounded first two derivatives and support in $[1/3,2]$. Indeed $2\le n_j/n_{j+1}\le3$, and $\mathsf B_l=(l+1)\cdots(l+p)/p!$ is a polynomial. The multiplier vanishes also for $l<0$. The rotation argument in [§15.1(iv)](#subsection-smoothed-kernels-and-conditional-division-controlling-the-long-and-the-short-sums) applies to this translated and reflected scale of the index $N-l$, with the translation changing only a phase in the integral kernel. Evaluate the resulting polynomial at $v=1$. For $j=J$ the single index $l=0$ gives the bound directly.

<a id="subsection-smoothed-kernels-and-conditional-division-keeping-the-sum-of-the-norms-bounded-pointwise"></a>

### (x) Keeping the sum of the norms bounded pointwise

At step $j$, add the target $E_j$ to the residual left by the previous step. Call this sum $R_j$, so $R_0=E_0$. Use [(15.1.9)](#equation-smoothed-kernels-and-conditional-division-a-remaining-set-of-negative-frequencies) with $E=R_j$, $K=K_j$, and $L=L_j=n_{j+1}-n_{j+2}$. For $j<J$, the new residual belongs to $(\lambda t^a)^{-K_{j+1}}{H^\infty}({\mathbb T})$ and has norm at most $\eta{\left\|R_j\right\|_{\infty}}$. Thus the next step is legal. For $j=J$, $L_J=0$, so the last correction is exact.

Fix $\eta<3^{-p}/2$. By [(15.1.14)](#equation-smoothed-kernels-and-conditional-division-grouping-the-coefficients-near-the-far) and the recursion,

$$
{\left\|R_j\right\|_{\infty}}\le C_p{\left\|H\right\|_{\infty}}
                     \left(\frac{n_j}{N+1}\right)^p
                                  \sum_{l=0}^j(3^p\eta)^l .
$$

 Here $n_{j-l}/n_j\le3^l$. Moreover $L_j+1$ is comparable to $n_j$ by absolute constants, including the last two terms. Hence $(\mathsf B_N/\mathsf B_{L_j}){\left\|R_j\right\|_{\infty}}\le C_p{\left\|H\right\|_{\infty}}$. Every correction $Z_j$ has the form in [§15.1(v)](#subsection-smoothed-kernels-and-conditional-division-a-remaining-set-of-negative-frequencies), with an analytic factor of norm bounded by $C_p{\left\|H\right\|_{\infty}}$ multiplying the column from [(15.1.13)](#equation-smoothed-kernels-and-conditional-division-uniform-division-for-the-entire-range-2). Thus

$$
\sum_{j=0}^J |Z_j(z,w)|
      \le C(\delta,p){\left\|H\right\|_{\infty}}
         \sum_{j=0}^J \min\{n_j x,(n_j x)^{-1}\},
                            \qquad x=|1-u|>0.
$$

 The last sum is absolutely bounded, by two geometric sums since $n_{j+1}\le n_j/2$. Taking $\mathcal L H=\sum_j Z_j$ proves [(15.1.12)](#equation-smoothed-kernels-and-conditional-division-uniform-division-for-the-entire-range).

The columns $G_L$ can all be fixed before $H$ is given. Every operation on $H$ in [(15.1.14)](#equation-smoothed-kernels-and-conditional-division-grouping-the-coefficients-near-the-far), the update of $R_j$, and the recovery of the analytic function $e$ in [(15.1.9)](#equation-smoothed-kernels-and-conditional-division-a-remaining-set-of-negative-frequencies) is linear. These operations preserve algebra data as in [§15.1(vi)](#subsection-smoothed-kernels-and-conditional-division-a-target-with-a-prescribed-number-of-negative-modes). This proves all assertions. $\square$

<a id="subsection-smoothed-kernels-and-conditional-division-the-linear-map-acts-at-each-first-coordinate"></a>

### (xi) The linear map acts at each first coordinate

The operator in [(15.1.12)](#equation-smoothed-kernels-and-conditional-division-uniform-division-for-the-entire-range) can be taken to satisfy

<a id="equation-smoothed-kernels-and-conditional-division-the-linear-map-acts-at-each"></a>

$$
\mathcal L(a(z)H)=a(z)\mathcal L H
                        \qquad(a\in{H^\infty}({\mathbb D})).
\tag{15.1.15}
$$

 Indeed the decomposition [(15.1.14)](#equation-smoothed-kernels-and-conditional-division-grouping-the-coefficients-near-the-far), the multipliers producing $e$ in [(15.1.9)](#equation-smoothed-kernels-and-conditional-division-a-remaining-set-of-negative-frequencies), and all the updates of the residual commute with multiplication by an analytic scalar in $z$. Only the coefficients of $H$ in degrees $0,b,\ldots,bN$ of $w$ enter the construction. In particular, with $U_k=\mathcal L(w^{bk})$,

$$
(\mathcal L H)(z,w)=
                      \sum_{k=0}^N H_{bk}(z) U_k(z,w).
$$

 For every fixed $z$, the linear operator on ${H^\infty}(\mathbb D_w)$ in this formula has norm at most $C(\delta,p)$ by applying [(15.1.12)](#equation-smoothed-kernels-and-conditional-division-uniform-division-for-the-entire-range) to functions independent of $z$. The coefficients $U_k$ are jointly holomorphic.

For $z\in{\mathbb D}$ use the polynomial family of functionals

$$
q(z)h=\sum_{j=0}^N \frac{\mathsf B_{N-j}}{\mathsf B_N}
                       (\lambda z^a)^{N-j} [w^{bj}]h(w).
$$

 Multiplying the equality in [(15.1.12)](#equation-smoothed-kernels-and-conditional-division-uniform-division-for-the-entire-range) by $(\lambda t^a)^N$ and using analytic uniqueness now gives

<a id="equation-smoothed-kernels-and-conditional-division-the-linear-map-acts-at-each-2"></a>

$$
q(z)\left(F_z\sum_{k=0}^N ([w^{bk}]h) U_k(z,\cdot)\right)
                             =q(z)h\qquad(h\in{H^\infty}(\mathbb D_w)).
\tag{15.1.16}
$$

 This is a simultaneous linear choice for every right side of this form. It imposes a single functional at each $z$.

**Where commutation stops.** The operator in [(15.1.12)](#equation-smoothed-kernels-and-conditional-division-uniform-division-for-the-entire-range) annihilates $w^{b(N+1)}$ and sends $1$ to a column with nonzero averaged product. It cannot commute with multiplication by $w$. An operator on polynomials commuting with both coordinates would be multiplication by its value at $1$. The construction does not provide such a multiplier.

<a id="subsection-smoothed-kernels-and-conditional-division-any-signed-weight-in-the-first-coordinate"></a>

### (xii) Any signed weight in the first coordinate

For $h\in L^1({\mathbb T})$ let

$$
\ell(H)=\int_{\mathbb T^2} h(t)H(t,w)
                    \mathsf K_{N,p}(\lambda t^a w^b){{\,d} m_{{\mathbb T}}}(w){{\,d} m_{{\mathbb T}}}(t).
$$

 By [(15.1.12)](#equation-smoothed-kernels-and-conditional-division-uniform-division-for-the-entire-range),

<a id="equation-smoothed-kernels-and-conditional-division-any-signed-weight-in-the-first"></a>

$$
\boxed{\quad \sup_{{\left\|H\right\|_{\infty}}\le1}|\ell(H)|
                   \le C(\delta,p)\sup_{{\left\|G\right\|_{\infty}}\le1}
                                             |\ell(FG)| .\quad}
\tag{15.1.17}
$$

 Here the suprema use bounded analytic functions and columns. The right side controls the norm of the test on the full algebra, including when $h$ has mean zero. For algebra data and algebra suprema one can replace $h(t){{\,d} m_{{\mathbb T}}}(t)$ by any finite complex measure, using the continuity assertion of [Theorem 15.1.2](#theorem-uniform-division-for-the-entire-range).

To see the restriction in this result, write $h_l=\int t^l h(t){{\,d} m_{{\mathbb T}}}(t)$ for all integers $l$. Then for nonnegative $i,j$,

$$
\ell(z^i w^j)=
   \begin{cases}
       \lambda^{-k}\dfrac{\mathsf B_{N-k}}{\mathsf B_N}\,h_{i-ak},
                                      &j=bk,\ 0\le k\le N,\\[5pt]
       0,                             &\text{otherwise}.
   \end{cases}
$$

 Thus for $k<N$ the moments at $(i,bk)$ and $(i+a,b(k+1))$ are constrained by a fixed ratio. An arbitrary linear test on the bidisk algebra need not have this relation. Varying the parameters permits many different tests, but bounds on individual tests need not give the same bound on sums because the norm on the right side of [(15.1.17)](#equation-smoothed-kernels-and-conditional-division-any-signed-weight-in-the-first) can decrease by cancellation.

For the full corona estimate it would suffice that $\sup_{{\left\|G\right\|_{\infty}}\le1}|\int FG{\,d}\mu|$ be bounded below for every probability on $\mathbb T^2$ and every algebra row as here, by [(18.4.12)](selection-composition-and-retractions.md#equation-banach-space-data-and-analytic-averages-passing-to-the-boundary-and-measuring). The present family covers arbitrary first marginals with the particular conditional kernels in [(15.1.1)](#equation-smoothed-kernels-and-conditional-division).

<a id="section-weighted-hardy-projections"></a>

## 15.2. Weighted Hardy projections

For a positive weight the mixed Fourier energy of its logarithm measures an overlap of two weighted Hardy subspaces. The Hilbert–Schmidt identity and the fourth-power formula quantify that overlap before it is used in division.

Use normalized Haar measure on ${\mathbb T^2}$. Let $W,W^{-1}\in L^\infty$, $W>0$, and write $A,B$ for the subspaces of $L^2(W)$ with nonnegative Fourier indices in $z,w$, respectively. Write $H=A\cap B$. All three projections below are orthogonal in the weighted metric. Set

$$
{U_W}=P_A P_B-P_H,\qquad
     {E(W)}=\sum_{k,l\ge1}kl\,|{\widehat{\log W}}(k,-l)|^2.
$$

<a id="theorem-a-hilbertschmidt-identity-for-the-mixed-energy"></a>

#### Theorem 15.2.1. A Hilbert–Schmidt identity for the mixed energy

 If ${E(W)}<\infty$, then

<a id="equation-weighted-hardy-projections"></a>

$$
\boxed{\quad\left\|{U_W}\right\|_{\mathfrak S_2}^2={E(W)}.\quad}
\tag{15.2.1}
$$

 Thus the mixed Fourier energy of $\log W$ is exactly the sum of the squared singular values measuring the overlap of $A\ominus H$ and $B\ominus H$. [§15.2(v)](#subsection-weighted-hardy-projections-the-effect-of-large-phase-differences) also gives an integral for their fourth powers.

<a id="theorem-division-on-a-weighted-hardy-space"></a>

#### Theorem 15.2.2. Division on a weighted Hardy space

 Let $F$ be a holomorphic row of length $m$ with $0<\delta\le |F|\le1$ in ${\mathbb D^2}$. Put

$$
{K_W}(F)=
       \sup_{0\ne h\in H}\ \inf_{\substack{Y\in H^m\\ FY=h}}
                         \frac{\left\|Y\right\|_W}{\left\|h\right\|_W}.
$$

 There exist $C=C(m,\delta)$ and $0<\alpha=\alpha(m,\delta)<1$ such that

<a id="equation-weighted-hardy-projections-2"></a>

$$
\boxed{\quad{K_W}(F)\le C\big(1+\log(1+{E(W)})\big)^\alpha.\quad}
\tag{15.2.2}
$$

 The estimate is independent of $\left\|W\right\|_\infty\left\|1/W\right\|_\infty$. For powers $W^n$ of a fixed weight of finite energy it grows at most as $(1+\log n)^\alpha$. Uniformity over all smooth positive weights would solve the full bidisk problem.

<a id="subsection-weighted-hardy-projections-changing-one-coordinate"></a>

### (i) Changing one coordinate

First let $W$ be smooth and strictly positive. Splitting the Fourier series of its real logarithm gives

$$
W(z,w)=|a(z,w)p(z,\bar w)|^2,\qquad
       p(x,y)=\exp L(x,y),\quad
       L=\sum_{k,l\ge1}{\widehat{\log W}}(k,-l)x^ky^l .
$$

 Here $a$ is the exponential of the part with both indices nonnegative, using half the constant term. Both $a,p$ are holomorphic and smooth on the closed bidisk, as are their reciprocals. Multiplication by $a$ removes its factor from the weight while preserving both subspaces.

Write $x=z,\ y=\bar w$ on the torus. Send $f$ in the remaining weighted space to $y^{-1}p(x,y)f(x,\bar y)$ in ordinary $L^2$. Denote by $P,R$ the commuting unweighted Hardy projections in $x,y$. Put

$$
S=PR,\quad {\mathcal X}=S L^2,\qquad q=1/p,\qquad r=p/\bar p .
$$

 We use scalar symbols also for multiplication operators. The images of $A,B$ are respectively

$$
P L^2,\qquad r(I-R)L^2 .
$$

 Indeed the monomial $y^{-1}$ changes nonpositive to strictly negative indices in the reflected variable. Multiplication by $p$ preserves $P L^2$ onto itself, and $\bar p$ does the same for $(I-R)L^2$.

The map

$$
T=R\bar r P\colon P L^2\longrightarrow R L^2
$$

 has kernel equal to the image of $H$. On the complement of this kernel the operator $I-T^*T$ represents ${U_W} U_W^*$ on $A\ominus H$. This follows because $rR\bar r$ is the projection onto the orthogonal complement of the image of $B$.

<a id="subsection-weighted-hardy-projections-a-trace-on-the-ordinary-hardy-space"></a>

### (ii) A trace on the ordinary Hardy space

Factor $T=D J$, with

$$
J=S q P\colon P L^2\to{\mathcal X},\qquad
  D=R\bar p S\colon{\mathcal X}\to R L^2 .
$$

 Indeed $qP=PqP$ and $R\bar p=R\bar pR$. The map $J$ is onto, with right inverse multiplication by $p$ on ${\mathcal X}$. The map $D$ is bounded below since $R\bar p R$ is invertible on $R L^2$ with inverse $R\bar q R$. Hence $\ker J=\ker T$. On ${\mathcal X}$ put

$$
G=JJ^*=S q P\bar q S,\qquad
           C=D^*D=S p R\bar p S .
$$

 The map $G^{-1/2}J$ takes $(\ker T)^\perp$ unitarily onto ${\mathcal X}$. In this representation $I-T^*T$ becomes $I-G^{1/2}CG^{1/2}$, similar to $I-GC$. It suffices to show that the latter is trace class and compute its trace.

**The cancellation.** Since $P\bar qP=P\bar q$ and $RpR=pR$, we have

$$
GC=S q P\bar q S p R\bar p S
                 =S q P r R\bar p S .
$$

 Also $S q P r\bar p S=S q P p S=S$, while $S q r(I-R)=S\bar q(I-R)=0$. Consequently on ${\mathcal X}$

<a id="equation-weighted-hardy-projections-a-trace-on-the-ordinary-hardy"></a>

$$
\begin{aligned}
            I-GC&=S q P r(I-R)\bar p S\\
                &=-S q(I-P)r(I-R)\bar p S .
 \end{aligned}
\tag{15.2.3}
$$

 The two negative projections in [(15.2.3)](#equation-weighted-hardy-projections-a-trace-on-the-ordinary-hardy) impose finite restrictions in different coordinates on every term of the Fourier expansion. That is what makes the full trace computable.

<a id="subsection-weighted-hardy-projections-counting-the-diagonal-entries"></a>

### (iii) Counting the diagonal entries

For $u\in\mathbb Z^2$ let $M_u$ multiply by $x^{u_1}y^{u_2}$. Expand $q,r,\bar p$ in [(15.2.3)](#equation-weighted-hardy-projections-a-trace-on-the-ordinary-hardy). For $u,v\in\mathbb N_0^2$ and $j\in\mathbb Z^2$ the term with coefficient $-q_u r_j\overline{p_v}$ is

$$
S M_u (I-P) M_j (I-R) M_{-v} S .
$$

 It has norm at most one and rank at most $u_1 v_2$. An input monomial with index $(a,b)$ must have $0\le b<v_2$, and the first output index lies between $0$ and $u_1-1$. For these fixed shifts the latter condition permits at most $u_1$ values of $a$. The series converges in trace norm by smoothness.

A diagonal term requires $j=v-u$. In that case precisely the monomials with $0\le a<u_1,\ 0\le b<v_2$ survive and each contributes one. With $D_x=x\partial_x$ and $D_y=y\partial_y$, it follows that

<a id="equation-weighted-hardy-projections-counting-the-diagonal-entries"></a>

$$
\begin{aligned}
    {\operatorname{Tr}}(I-GC)
     &=-\sum_{u,v\in\mathbb N_0^2} u_1v_2 q_u r_{v-u}\overline{p_v}\\
     &=-\int_{{\mathbb T^2}}(D_xq)r\,\overline{D_yp}\\
     &=\int_{{\mathbb T^2}}D_xL\,\overline{D_yL}\\
     &=\sum_{k,l\ge1}kl\,|{\widehat{\log W}}(k,-l)|^2 .
 \end{aligned}
\tag{15.2.4}
$$

 The third equality uses $q=e^{-L},\ p=e^L,\ qr=1/\bar p$. Trace invariance under bounded invertible similarity and [§15.2(ii)](#subsection-weighted-hardy-projections-a-trace-on-the-ordinary-hardy-space) prove [(15.2.1)](#equation-weighted-hardy-projections) for smooth weights. $\square$

<a id="example-counting-the-diagonal-entries"></a>

#### Example 15.2.3.

 For $W=|1-\lambda z\bar w|^2,\ |\lambda|<1$, the answer is $\sum_{j\ge1}|\lambda|^{2j}=|\lambda|^2/(1-|\lambda|^2)$. Replacing $z,w$ by $z^a,w^b$ multiplies this trace by $ab$.

<a id="subsection-weighted-hardy-projections-four-points-on-a-rectangle"></a>

### (iv) Four points on a rectangle

In the original coordinates put

$$
\psi(z,w)=2{\operatorname{Im}} L(z,\bar w),\qquad \rho=e^{i\psi}.
$$

 For a function $g$ set

$$
\begin{aligned}
  \Delta g &=g(z',w)-g(z',w')-g(z,w)+g(z,w'),\\
  d\nu&=\frac{dm(z)\,dm(z')\,dm(w)\,dm(w')}
                   {|z-z'|^2\,|w-w'|^2}.
 \end{aligned}
$$

 For $g\in L^2$, translation invariance and Parseval give

<a id="equation-weighted-hardy-projections-four-points-on-a-rectangle"></a>

$$
\int|\Delta g|^2\,d\nu
            =\sum_{k,l\in\mathbb Z}|kl|\,|{\widehat{g}}(k,l)|^2 .
\tag{15.2.5}
$$

 Indeed, fix $z'/z,w'/w$, use Parseval in $z,w$, then integrate the two squared geometric sums. In particular $\int|\Delta\psi|^2 d\nu=2{E(W)}$.

For smooth $W$, multiply by $a(z,w)p(z,\bar w)$ to move to unweighted $L^2$. Now $P_A,P_B$ become $P_z,\rho P_w\bar\rho$ since $\overline{p(z,\bar w)}$ and its inverse preserve $B$. Their commutator $J_W$ has kernel

<a id="equation-weighted-hardy-projections-four-points-on-a-rectangle-2"></a>

$$
\frac{\rho(z',w)\overline{\rho(z',w')}-\rho(z,w)\overline{\rho(z,w')}}
      {(1-z\bar z')(1-w\bar w')}.
\tag{15.2.6}
$$

 To verify this, first replace both one-variable projections by the multipliers $t^k{\bf1}_{k\ge0}$, $1/2<t<1$. The resulting commutator has [(15.2.6)](#equation-weighted-hardy-projections-four-points-on-a-rectangle-2) with $t$ in each denominator before the product of coordinates. These operators converge strongly. Their kernels converge in $L^2$ by [(15.2.5)](#equation-weighted-hardy-projections-four-points-on-a-rectangle), $|1-ts|^2\ge t|1-s|^2$ for $|s|=1$, and the bound $|e^{i\Delta\psi}-1|\le|\Delta\psi|$ for the numerator.

<a id="subsection-weighted-hardy-projections-the-effect-of-large-phase-differences"></a>

### (v) The effect of large phase differences

For two projections $P_A,P_B$ and their intersection projection, the identity

$$
\left\|[P_A,P_B]\right\|_{\mathfrak S_2}^2
          =2\big(\left\|{U_W}\right\|_{\mathfrak S_2}^2-\left\|{U_W}\right\|_{\mathfrak S_4}^4\big)
$$

 follows by writing the commutator in the two blocks for $P_A$ and $I-P_A$. Its upper off-diagonal block is $P_A P_B(I-P_A)$, whose product with its adjoint is ${U_W} U_W^*-({U_W} U_W^*)^2$. Thus [(15.2.1)](#equation-weighted-hardy-projections), [(15.2.5)](#equation-weighted-hardy-projections-four-points-on-a-rectangle), [(15.2.6)](#equation-weighted-hardy-projections-four-points-on-a-rectangle-2) give

<a id="equation-weighted-hardy-projections-the-effect-of-large-phase-differences"></a>

$$
\boxed{\displaystyle
     \left\|{U_W}\right\|_{\mathfrak S_4}^4
       =\frac12\int\big((\Delta\psi)^2
                   -4\sin^2(\Delta\psi/2)\big)\,d\nu .}
\tag{15.2.7}
$$

 Both sides are comparable with absolute constants to $\int\min\{|\Delta\psi|^4,|\Delta\psi|^2\}\,d\nu$. This follows from Taylor expansion at zero, strict positivity off zero, and quadratic growth at infinity.

**Consequence for counting.** Writing $s_j$ for the singular values of ${U_W}$ and $0<t<1$, the multiplicity of $s_j>t$ is at most

<a id="equation-weighted-hardy-projections-the-effect-of-large-phase-differences-2"></a>

$$
\min\{t^{-2}{E(W)},\ t^{-4}\left\|{U_W}\right\|_{\mathfrak S_4}^4\}.
\tag{15.2.8}
$$

 The second bound can be smaller if the phase differences are uniformly small. For example, with $W=\exp(\epsilon g)$ for a fixed smooth real $g$, the fourth-power sum is $O_g(\epsilon^4)$, while the second-power sum is $\epsilon^2 E(e^g)$.

[§15.2(vi)](#subsection-weighted-hardy-projections-convergence-of-the-commutators) and [§15.2(vii)](#subsection-weighted-hardy-projections-recovering-the-products-from-commutators) justify these identities without smoothness when ${E(W)}<\infty$ and $W$ is bounded above and away from zero. The point is to retain the entire trace through the passage to the limit.

<a id="subsection-weighted-hardy-projections-convergence-of-the-commutators"></a>

### (vi) Convergence of the commutators

Suppose $0<c\le W\le C$ almost everywhere and ${E(W)}<\infty$. Smooth $\log W$ by the product Poisson kernels with both radii $t\uparrow1$, then exponentiate to obtain $W_t$. These weights satisfy the same bounds. Use subscripts $t$ for the corresponding factors and phases from [§15.2(i)](#subsection-weighted-hardy-projections-changing-one-coordinate) and [§15.2(iv)](#subsection-weighted-hardy-projections-four-points-on-a-rectangle). The logarithms of $a_t,p_t$ converge in $L^2$ by the Fourier projections. Hence $u_t=a_t(z,w)p_t(z,\bar w)$ and $1/u_t$ converge in measure and are uniformly bounded. Write $u$ for the limit, so $|u|^2=W$. Their multiplication operators and adjoints converge strongly on $L^2$.

For each of the three fixed unweighted spaces $V=A,B,H$ the projection on $u_t V$ is

$$
u_t P_V^0 (P_V^0 W_t|_V)^{-1}P_V^0\bar u_t ,
$$

 where $P_V^0$ is the unweighted projection. The inverses are uniformly bounded and converge strongly by the resolvent identity. Thus all three projections converge strongly to the transported weighted projections under $f\mapsto uf$. In particular the limits for the first two are $P_z,\rho P_w\bar\rho$.

By [(15.2.5)](#equation-weighted-hardy-projections-four-points-on-a-rectangle), $\Delta\psi_t\to\Delta\psi$ in $L^2(d\nu)$. The numerators in [(15.2.6)](#equation-weighted-hardy-projections-four-points-on-a-rectangle-2) factor as

$$
\rho_t(z,w)\overline{\rho_t(z,w')}\big(e^{i\Delta\psi_t}-1\big).
$$

 The second factors converge in $L^2(d\nu)$ by the Lipschitz bound. For the first factors use convergence in measure for Haar measure, their uniform bound and the finite measure $|e^{i\Delta\psi}-1|^2d\nu$ absolutely continuous with respect to Haar measure. It follows that $J_{W_t}\to J_W$ in Hilbert–Schmidt norm, with [(15.2.6)](#equation-weighted-hardy-projections-four-points-on-a-rectangle-2) as limit kernel.

<a id="subsection-weighted-hardy-projections-recovering-the-products-from-commutators"></a>

### (vii) Recovering the products from commutators

On $A$, the two weighted distances satisfy

$$
\operatorname{dist}_W(f,B)\ge\sqrt c\,\operatorname{dist}_2(f,B)
       =\sqrt c\,\operatorname{dist}_2(f,H)\ge\sqrt{c/C}\,\operatorname{dist}_W(f,H).
$$

 The equality is unweighted Fourier orthogonality. In particular $\left\|{U_W}\right\|^2\le1-c/C$, with the same bound for $W_t$.

Use the transported projections on the fixed $L^2$ space, denoting them again by $P_A,P_B,P_H$. Direct multiplication gives

$$
P_A J_W P_B=(I-{U_W} U_W^*){U_W} .
$$

 The first factor on the right is invertible with inverse norm at most $C/c$. The same holds for each approximant and the inverses converge strongly. We therefore have

$$
U_{W_t}\longrightarrow{U_W}
                        \quad\text{in }\mathfrak S_2 .
$$

 Indeed left and right multiplication of a fixed Hilbert–Schmidt operator by bounded strongly convergent families is continuous in that norm if the adjoints on the right also converge strongly. This follows first on finite ranks and then by approximation.

As $E(W_t)\to {E(W)}$ by monotone convergence, this proves [(15.2.1)](#equation-weighted-hardy-projections) for the stated class. It also proves [(15.2.7)](#equation-weighted-hardy-projections-the-effect-of-large-phase-differences), either by passage to the limit or directly by the block identity of [§15.2(v)](#subsection-weighted-hardy-projections-the-effect-of-large-phase-differences). $\square$

**Why use the commutator?** Strong convergence of projections on its own gives only an upper bound for the limiting Hilbert–Schmidt norm. Formula [(15.2.6)](#equation-weighted-hardy-projections-four-points-on-a-rectangle-2) supplies convergence of the commutators in that norm. The uniform angle bound is used here only to recover the products. The constants $c,C$ disappear from both exact identities.

<a id="subsection-weighted-hardy-projections-a-large-subspace-with-bounded-division-cost"></a>

### (viii) A large subspace with bounded division cost

We use [Lemma 22.1.3](fourier-projections-and-rectangles.md#lemma-two-one-variable-inverses). For the row in [Theorem 15.2.2](#theorem-division-on-a-weighted-hardy-space) that lemma gives bounded fields $H_z\in A^m,\ H_w\in B^m$ and $d$ valued in $\bigwedge^2\mathbb C^m$, satisfying

<a id="equation-weighted-hardy-projections-a-large-subspace-with-bounded-division"></a>

$$
\begin{gathered}
    FH_z=FH_w=1,\qquad H_w-H_z=D_F d,\qquad
    {\widehat{d}}(k,l)=0\quad(k<0,\ l<0),\\
    {\left\|H_z\right\|_{\infty}}+{\left\|H_w\right\|_{\infty}}+{\left\|d\right\|_{\infty}}\le C_\delta .
 \end{gathered}
\tag{15.2.9}
$$

 Here $D_F$ is contraction by $F$, with $D_F(e_i\wedge e_j)=f_i e_j-f_j e_i$, $F D_F=0$ and pointwise operator norm at most one. The support condition on the bivector is essential here. A pointwise decomposition of the difference by itself would give no such Fourier information.

For $h\in H$, decompose

<a id="equation-weighted-hardy-projections-a-large-subspace-with-bounded-division-2"></a>

$$
d h=u+v,\qquad
        u\in(A\ominus H)^{b},\quad v\in B^{b},\quad
        b=\binom m2.
\tag{15.2.10}
$$

 Indeed $dh$ has the same Fourier exclusion as $d$ by polynomial approximation of $h$. The sum $A+B$ is closed, being the ordinary Fourier support space with that exclusion in an equivalent norm. An initial splitting by frequencies can be adjusted by moving the weighted $P_H$ part of the first term to the second. This gives the unique decomposition [(15.2.10)](#equation-weighted-hardy-projections-a-large-subspace-with-bounded-division-2), linear and bounded for fixed $W$.

<a id="subsection-weighted-hardy-projections-counting-exceptional-directions"></a>

### (ix) Counting exceptional directions

Let $N_W(t)=\#\{j:s_j>t\}$ for $0<t<1$. Require each component of $u$ in [(15.2.10)](#equation-weighted-hardy-projections-a-large-subspace-with-bounded-division-2) to be orthogonal to the spectral subspace of ${U_W} U_W^*$ above $t^2$. This defines a closed subspace $L_t\subset H$ of codimension at most $b N_W(t)$. For $h\in L_t$,

$$
\begin{aligned}
    (1-t^2)\left\|u\right\|_W^2
       &\le \left\|u\right\|_W^2-\left\|P_Bu\right\|_W^2
        =\left\|(I-P_B)d h\right\|_W^2\\
       &\le C_\delta^2\left\|h\right\|_W^2 .
 \end{aligned}
$$

 Indeed $U_W^*u=P_Bu$ on $A\ominus H$ componentwise. The two expressions

$$
Y= H_z h+D_F u=H_w h-D_F v
$$

 show membership in $A^m$ and $B^m$, respectively. Thus $Y\in H^m$, $FY=h$ and

$$
\left\|Y\right\|_W\le C_\delta\big(1+(1-t^2)^{-1/2}\big)\left\|h\right\|_W
                    =:L_\delta(t)\left\|h\right\|_W .
$$

 Write $T_F=M_F\colon H^m\to H$. Pairing $T_FY=h$ against $h$ gives

<a id="equation-weighted-hardy-projections-counting-exceptional-directions"></a>

$$
\left\|h\right\|_W\le L_\delta(t)\left\|T_F^*h\right\|_W\quad(h\in L_t).
\tag{15.2.11}
$$

 In particular the spectral subspace of $(T_FT_F^*)^{1/2}$ below $1/L_\delta(t)$ has dimension at most $b N_W(t)$, by its trivial intersection with $L_t$.

It remains to cover the exceptional directions. The next step uses one finite Blaschke product depending on the vector being tested. It requires no invariance of $L_t$.

<a id="subsection-weighted-hardy-projections-removing-the-exceptions"></a>

### (x) Removing the exceptions

Let $d_0=\operatorname{codim} L_t$, $x\in H$. There exists a finite Blaschke product $B_0(z)$ of degree at most $d_0$ with $v=M_{B_0}^*x\in L_t$. To see this, for a polynomial $p$ on the coefficient unit sphere in degree at most $d_0$, write $p=B_p O_p$ by reflecting the interior zeros, with $O_p(0)>0$ and $O_p$ zero-free in ${\mathbb D}$. The factor $B_p$ is odd in $p$ and continuous for local uniform convergence. In fact $|O_p|=|p|$ on the circle bounds its coefficients, and every subsequential limit has the required modulus and normalization by Hurwitz and uniqueness. Boundary zeros cancel with their multiplicities for uniqueness.

For bounded disk functions, local uniform convergence implies weak-star convergence of boundary values by testing Fourier coefficients, then $L^1$ functions. Thus $p\mapsto P_{L_t^\perp} M_{B_p}^*x$ is continuous into $\mathbb C^{d_0}$. It is odd on $S^{2d_0+1}$, so the Borsuk–Ulam theorem supplies a zero.

The second estimate we use is [Theorem 33.1.2](size-and-rank-in-finite-tests.md#theorem-a-generator-of-arbitrary-finite-degree). It gives

$$
B_0 a+F G=1,\qquad
       {\left\|(a,G)\right\|_{\infty}}\le C_{m,\delta}
                 (1+\log(1+d_0))^\alpha=:\Lambda ,
$$

 where $0<\alpha<1$ depends only on $m,\delta$. The lower bound hypothesis there holds because $|F|\ge\delta$. By [(15.2.11)](#equation-weighted-hardy-projections-counting-exceptional-directions) and commutation of the adjoints, $\left\|v\right\|_W\le L_\delta(t)\left\|T_F^*x\right\|_W$. The adjoint of the displayed identity now gives

$$
\left\|x\right\|_W\le\Lambda(\left\|v\right\|_W+\left\|T_F^*x\right\|_W)
              \le\Lambda (1+L_\delta(t))\left\|T_F^*x\right\|_W .
$$

<a id="subsection-weighted-hardy-projections-consequences-and-scope"></a>

### (xi) Consequences and scope

The minimum modulus of $T_F^*$ is $1/{K_W}(F)$. This follows from the right inverse $T_F^*(T_FT_F^*)^{-1}$ when $T_F^*$ is bounded below, and from pairing a solution with its right side in the converse direction. We have proved

<a id="equation-weighted-hardy-projections-consequences-and-scope"></a>

$$
{K_W}(F)\le C_{m,\delta}
       \frac{\big(1+\log(1+b N_W(t))\big)^\alpha}{\sqrt{1-t^2}} .
\tag{15.2.12}
$$

 Taking $t=1/\sqrt2$ and using [(15.2.8)](#equation-weighted-hardy-projections-the-effect-of-large-phase-differences-2) proves [Theorem 15.2.2](#theorem-division-on-a-weighted-hardy-space). It also permits replacing ${E(W)}$ in [(15.2.2)](#equation-weighted-hardy-projections-2) by the fourth-power integral on the right of [(15.2.7)](#equation-weighted-hardy-projections-the-effect-of-large-phase-differences), up to a change of the constant. For $W^n$ use $E(W^n)=n^2{E(W)}$. $\square$

**The remaining uniformity.** For any bounded analytic row $F$, the infimum ${\mathfrak M}(F)$ of the uniform norms of bounded holomorphic inverses equals $\sup_W K_W(F)$ over smooth positive weights. One inequality follows by multiplication. For the other suppose the supremum is $M<\infty$, and use $h=1$. On any finite list of smooth positive probability weights, including Haar measure, one can simultaneously achieve costs at most $M$. Indeed the upward closure of the vectors of squared costs is convex and closed by weak compactness in ordinary $H^2$. Separation from the constant vector $M^2$ would give a nonnegative combination, after normalization a single allowed weight, contradicting its bound.

Weak compactness in the fixed Haar ball now gives one solution for all such weights. Testing smooth probability densities shows its boundary norm is at most $M$ almost everywhere, hence so is its interior norm. This proves the claim. By [§6.4(i)](structured-data-and-the-singular-reduction.md#subsection-a-singular-inner-function-and-a-why-one-singular-function-suffices) one may work with a prescribed singular generator $\exp(-(1+zw)/(1-zw))$ in the full problem. The trace argument still leaves the dependence on $N_W(t)$ for those rows.

<a id="section-one-angular-band-and-mixed-schur-polynomials"></a>

## 15.3. One angular band and mixed Schur polynomials

One relative band can be placed at arbitrarily high frequency. The resulting approximation includes singular laws through sampling. The bandwidth example identifies a limitation of the paraproduct bound used in the proof.

<a id="proposition-two-independent-poisson-parameters"></a>

### Proposition 15.3.1. Two independent Poisson parameters

The complementary factors in [Proposition 25.1.2](stopped-histories-and-physical-laws.md#proposition-entropy-factorization-of-the-unrestricted-weights) give a Markov operator with a frequency restriction on its **output** and a fixed-budget transference in the opposite direction.

Use normalized Haar throughout. We take $p>0$ trigonometric polynomial, $p\,dm_2$ representing the origin for $A=A(\mathbb D^2)$, and $q>0$ the real part of an analytic polynomial with mean one. By [(25.1.7)](stopped-histories-and-physical-laws.md#equation-entropy-factorization-of-the-unrestricted-weights-worst-error-at-a-fixed-budget) in its point version, these products still test the worst quadratic error over arbitrary laws at fixed $F,K$. In the first factor the only nonconstant frequencies have opposite nonzero signs. Consequently

<a id="equation-two-independent-poisson-parameters"></a>

$$
p=P_{v(z,\bar w)}(1),\qquad q=P_{u(z,w)}(1),\qquad
       P_a(\xi)=(1-|a|^2)/|\xi-a|^2,\quad |\xi|=1,
\tag{15.3.1}
$$

 where $u,v\in A$ are strict contractions, $u(0,0)=0$, $v\in zw A$. Write each positive polynomial as a real part after the indicated choice of variables, normalize the imaginary constant to zero and take the Cayley transform $(H-1)/(H+1)$. Positivity in the closed bidisk follows by separate harmonic extension.

<a id="part-two-independent-poisson-parameters-the-two-kernels"></a>

#### (i) The two kernels

The following works for all $u,v$ satisfying the conditions just stated, even if the boundary densities are not polynomials. Put $p_\eta=P_{v(z,\bar w)}(\eta), q_\xi=P_{u(z,w)}(\xi)$. Then

<a id="equation-two-independent-poisson-parameters-the-two-kernels"></a>

$$
\int p_\eta q_\xi\,dm_2=1\quad\text{for all }\xi,\eta,
   \qquad {\cal C}h(\xi,\eta)=\int h\,p_\eta q_\xi\,dm_2 .
\tag{15.3.2}
$$

 Indeed each $p_\eta\,dm_2$ represents the origin by the Poisson expansion. All nonconstant powers of $u$ have mean zero for that law. The joint probability with density $p_\eta q_\xi$ relative to Haar on the four circles has Haar product marginal on **each pair** of circles. Thus $\xi,\eta$ are independent, conditionally on $z,w$ and unconditionally. In the reverse direction the law of $(z,w)$ given $(\xi,\eta)$ is $p_\eta q_\xi\,dm_2$, generally not a product. The operator ${\cal C}$ is contractive in every $L^p,\ 1\le p\le\infty$ by Jensen. For any $h\in A$ its output is analytic in $\xi$, with

<a id="equation-two-independent-poisson-parameters-the-two-kernels-2"></a>

$$
{\cal C}h(0,\eta)=h(0,0),\qquad
       [\xi^i]{\cal C}h=\int h\,\bar u^i p_\eta\,dm_2
                                  \quad(i\ge1).
\tag{15.3.3}
$$

 This follows from the same expansion. All series here converge absolutely in the norms needed for fixed strict maps.

More precisely for $h=z^a w^b$, $a,b\ge0$, a nonzero coefficient at $(i,j)\ne(0,0)$ requires $i>0$ and

$$
\begin{array}{ll}
  |j|\le a&\text{if }j>0,\\
  |j|\le b&\text{if }j<0 .
 \end{array}
$$

 If $u\in z^r w^s A$ with $r,s\ge0,\ r+s>0$, the following stronger restrictions hold:

<a id="equation-two-independent-poisson-parameters-the-two-kernels-3"></a>

$$
\begin{array}{ll}
    ri+j\le a& (j>0),\\
    si+|j|\le b& (j<0),\\
    ri\le a,\quad si\le b&(j=0).
 \end{array}
\tag{15.3.4}
$$

 For $j>0$ integrate against $\bar u^i\bar v^j$ with $v$ in the mixed variables, using the minimum first exponent. For $j<0$ use $v^{|j|}$ and the minimum second exponent. In particular a function of $z$ alone has analytic output in both variables, and a function of $w$ alone has analytic output in $\xi,\bar\eta$. These are dependence statements for averages. There is no multiplicativity assumption.

<a id="part-two-independent-poisson-parameters-a-budget-inequality"></a>

#### (ii) A budget inequality

Let $b_K(F,\lambda)$ denote the minimum error in the analytic closure for $1-FG$ with $\|G\|_{L^2(\lambda)}\le K$. The row has $\delta\le|F|\le1$ on the full closed bidisk. For every $K>0,\ 0<\tau<1$, every $\eta$,

<a id="equation-two-independent-poisson-parameters-a-budget-inequality"></a>

$$
\begin{aligned}
   m\{\xi:\ b_{K/\sqrt{\tau}}(F,p_\eta q_\xi\,dm_2)>a\}
       &\le \tau+a^{-2} b_K(F,p_\eta\,dm_2)^2,\qquad a>0 .
 \end{aligned}
\tag{15.3.5}
$$

 Indeed use a single almost minimizing column for $p_\eta$, then integrate its squared cost and error in $\xi$. Apply Chebyshev separately and decrease the slack. The sets are measurable by the strict slack characterization with a countable dense polynomial family. In particular at $S_z\le1$ the left side can be made arbitrarily small for any accuracy $a>0$ at one finite enlarged budget, uniformly in the maps, the fixed second phase and the parent. For the same proof with the roles exchanged, use $b_K(F,q_\xi\,dm_2)$ on the right, which need not be a slice test.

These inequalities allow a single exceptional phase. A uniform strict bound below one at **all** phases and one fixed budget is equivalent to full uniform division by [(15.3.1)](#equation-two-independent-poisson-parameters), [(25.1.7)](stopped-histories-and-physical-laws.md#equation-entropy-factorization-of-the-unrestricted-weights-worst-error-at-a-fixed-budget) and its minimax consequence. Thus merely discarding small sets of phases cannot complete the proof.

<a id="part-two-independent-poisson-parameters-which-limits-preserve-the-statements"></a>

#### (iii) Which limits preserve the statements?

For a fixed $h\in A$, [(15.3.3)](#equation-two-independent-poisson-parameters-the-two-kernels-2) also gives a bound $\|{\cal C}h(\xi,\eta)\|\le\|h\|_\infty$ up to the phase circle, with an obvious vector version. For arbitrary sequences of strict maps the functions at fixed $\eta$ are a normal family in the open $\xi$-disk, with values fixed at zero for fixed $h$. This does not give convergence uniform up to the circle. For example take $u=t zw,\ v=0$, $0<t<1$. On the single moment $h=(zw)^N$ the output is $t^N\xi^N$. With $t=1-1/N^2$ these moments vanish locally uniformly in the open disk and have boundary norm tending to one. A passage to boundary point estimates with varying tests would require additional control.

<a id="proposition-a-laplace-test-and-its-loss-at-all-scales"></a>

### Proposition 15.3.2. A Laplace test and its loss at all scales

This concerns in particular the analytic real-part factor from [Proposition 15.3.1](#proposition-two-independent-poisson-parameters). We give a sufficient test for a strict quadratic estimate and a counterexample to a uniform lower bound for one natural choice of the test. The example itself permits bounded-budget exact weighted division in the Hilbert completion.

<a id="part-a-laplace-test-and-its-loss-an-analytic-multiplier-test"></a>

#### (i) An analytic multiplier test

Take any positive continuous probability density $q$ on $\mathbb T^2$, $P$ the unweighted bidisk Hardy projection. Set

<a id="equation-a-laplace-test-and-its-loss-at-an-analytic-multiplier-test"></a>

$$
\mathcal L(q)=\sup\left\{\sum_j\|P(q\bar b_j)\|_2^2:
   b_j\in A(\mathbb D^2),\quad q\sum_j |b_j|^2\le1\right\}
\tag{15.3.6}
$$

 using finite lists. Then $0\le\mathcal L(q)\le1$. For a row $F$ of length $m$ with $\delta\le|F|\le1$ on the closed bidisk there is an absolute budget depending only on the corona parameters such that

<a id="equation-a-laplace-test-and-its-loss-at-an-analytic-multiplier-test-2"></a>

$$
b_{K_0}(F,q\,dm_2)^2\le 1-\mathcal L(q),\qquad
     \mathcal L(q)\le K_0^2\|M_F^*1\|_{q}^2 .
\tag{15.3.7}
$$

 The adjoint here is in the analytic closure for the weight.

Indeed take $f_j=P(q\bar b_j)$ and denote the sum in [(15.3.6)](#equation-a-laplace-test-and-its-loss-at-an-analytic-multiplier-test) by $E$ for this list. Use the unweighted bidisk $H^2$ theorem of [Theorem 22.1.2](fourier-projections-and-rectangles.md#theorem-logarithmic-dependence-on-the-number-of-distinct-rows-or-columns) with $k=1$ (see [§22.1(xviii)](fourier-projections-and-rectangles.md#subsection-fourier-subspaces-and-finite-sections-two-projections-that-fail-to-commute)) with scalar output, decreasing the fixed gap if necessary to meet the normalization. Solve $F g_j=f_j$ with $\sum\|g_j\|_2^2\le K_0^2 E$. The analytic column $G=\sum_j b_j g_j$ satisfies

$$
\|G\|_q^2\le K_0^2 E,\quad
       \|FG\|_q^2\le E,\qquad \int FG q\,dm_2=E .
$$

 These are pointwise Cauchy–Schwarz and the projection identity. Expanding the residual and pairing with the adjoint give [(15.3.7)](#equation-a-laplace-test-and-its-loss-at-an-analytic-multiplier-test-2). Density of polynomial columns with a small rescaling justifies use of algebra infima.

For comparison, if $q=|a|^2$ with $a,1/a\in A$, then $b_1=1/a$ gives $\mathcal L(q)=1$. In the opposite direction, for $q=P_t(z\bar w),\ 0<t<1$, a representing density for the origin, $P(q\bar b_j)$ is the constant $\overline{b_j(0,0)}$. Restrict the list to the analytic diagonal $z=w$ and evaluate at zero. This gives $\mathcal L(q)\le(1-t)/(1+t)$, attained by a constant. Thus [(15.3.6)](#equation-a-laplace-test-and-its-loss-at-an-analytic-multiplier-test) cannot have a positive uniform lower bound on all the laws of [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies).

<a id="part-a-laplace-test-and-its-loss-a-specific-continuous-list"></a>

#### (ii) A specific continuous list

Now suppose $q=\Re H>0$ for $H\in A$, $H(0,0)=1$. For $t>0$ put $b_t=\sqrt2 e^{-tH}$. We have

<a id="equation-a-laplace-test-and-its-loss-at-a-specific-continuous-list"></a>

$$
q\int_0^\infty |b_t|^2\,dt=1,\qquad
 E(H)=\int_0^\infty\|P(\sqrt2 q e^{-t\bar H})\|_2^2\,dt
                             \le \mathcal L(q).
\tag{15.3.8}
$$

 To see the inequality take finite Riemann sums on bounded intervals with square-root length factors, then rescale by a factor tending to one to enforce [(15.3.6)](#equation-a-laplace-test-and-its-loss-at-an-analytic-multiplier-test). The integrands are continuous in the uniform norm on each such interval. Increase the upper endpoint using positivity. The total energy without projection is exactly one.

There exist analytic polynomials $H_j$ in $zw$ alone with $H_j(0)=1,\ \Re H_j>0$ on the closed bidisk and

<a id="equation-a-laplace-test-and-its-loss-at-a-specific-continuous-list-2"></a>

$$
E(H_j)\to0,\qquad \mathcal L(\Re H_j)=1.
\tag{15.3.9}
$$

 Thus the entire analytic Laplace list can lose asymptotically all its useful energy. This conclusion concerns its projection, even though the pointwise squared partition in [(15.3.8)](#equation-a-laplace-test-and-its-loss-at-a-specific-continuous-list) is exact.

<a id="part-a-laplace-test-and-its-loss-proof-of"></a>

#### (iii) Proof of [(15.3.9)](#equation-a-laplace-test-and-its-loss-at-a-specific-continuous-list-2)

Use a disk variable $\zeta$ and substitute $\zeta=zw$ at the end. Haar norms and the projection onto the nonnegative frequencies of this variable are preserved by the substitution. Start with the unbounded disk functions

$$
H_\alpha(\zeta)=
       \left(\frac{1+\zeta}{1-\zeta}\right)^\alpha,\qquad
        3/4\le\alpha<1,\qquad
        c=\cos(\pi\alpha/2),\quad T=\tan(\pi\alpha/2).
$$

 Use the principal power. The real part has mean one and the imaginary constant at zero is zero. Indeed for a fixed $\alpha<1$ the radial boundary functions converge in first norm by the integrable majorant $C_\alpha|\theta|^{-\alpha}$ on $-\pi<\theta<\pi$, as the radius increases to one. It suffices first to prove $E(H_\alpha)\to0$ for the boundary formula in [(15.3.8)](#equation-a-laplace-test-and-its-loss-at-a-specific-continuous-list).

Use $\zeta=(x-i)/(x+i)$ for real $x$, with the unitary change $f\mapsto f((x-i)/(x+i))/(\sqrt\pi(x+i))$ into $L^2(\mathbb R,dx)$. The analytic disk Hardy space maps into nonnegative Fourier frequencies for the transform with kernel $e^{-i x\xi}$. Indeed the images of the nonnegative powers are linear combinations of $(x+i)^{-k}$, $k\ge1$, which are inverse transforms of functions supported on the positive half-line by the Laplace integral. This inclusion suffices for the upper bound.

On this line $H_\alpha=(-i x)^\alpha$ and $q=c|x|^\alpha$. After the unitary change the vector in [(15.3.8)](#equation-a-laplace-test-and-its-loss-at-a-specific-continuous-list) becomes

$$
f_t(x)=\sqrt{2/\pi}\,
  \frac{c|x|^\alpha}{x+i}
       \exp[-ct|x|^\alpha(1+iT\,\operatorname{sgn} x)].
$$

 Its total squared norm in $x,t$ is one. Discard $t>1/c$. The discarded squared norm is

$$
\frac{c}{\pi}\int_{\mathbb R}
              \frac{|x|^\alpha e^{-2|x|^\alpha}}{1+x^2}\,dx
                         =O(c).
$$

 For $0<t\le1/c$ replace $x+i$ by $x$ in the denominator, denoting the result by $g_t$. The integrated squared error is

<a id="equation-a-laplace-test-and-its-loss-at-proof-of"></a>

$$
\frac{c}{\pi}\int_{\mathbb R}
        \frac{|x|^\alpha(1-e^{-2|x|^\alpha})}{x^2(1+x^2)}\,dx
                         =O(c).
\tag{15.3.10}
$$

 Both constants are uniform for the stated $\alpha$: at zero the second integrand after removing the prefactor is $O(|x|^{2\alpha-2})$, and at infinity it is $O(|x|^{\alpha-4})$. The finite time cutoff is important.

For every remaining $t$, up to scalar multiplication and positive dilation by $(ct)^{1/\alpha}$, $g_t$ is

$$
G_\alpha(y)=\operatorname{sgn}(y)|y|^{\alpha-1}e^{-|y|^\alpha}
                  e^{-iT\operatorname{sgn}(y)|y|^\alpha}.
$$

 Consequently the fraction of its squared norm in nonnegative frequencies is independent of $t$. This fraction tends to zero. In fact $T\to\infty,\ (1-\alpha)T\to2/\pi$, and

<a id="equation-a-laplace-test-and-its-loss-at-proof-of-2"></a>

$$
e^{iTy}G_\alpha(y)\ \longrightarrow\
      \operatorname{sgn}(y)e^{-|y|}
                   \exp\big((2i/\pi)y\log|y|\big)
                       \quad\text{strongly in }L^2(\mathbb R).
\tag{15.3.11}
$$

 Pointwise convergence off zero follows by expanding $|y|^\alpha$ at $\alpha=1$. For domination use $|y|^{-1/4}$ near zero and $e^{-|y|^{3/4}}$ at infinity. The limit is nonzero. By Plancherel the frequency mass of $G_\alpha$ on $[0,\infty)$ equals that of the modulated function on $[T,\infty)$, which tends to zero by strong convergence. Integrate this common fraction over the cutoff times using the bounded integrated norm from [(15.3.10)](#equation-a-laplace-test-and-its-loss-at-proof-of). Restore the discarded errors by the triangle inequality. This proves $E(H_\alpha)\to0$.

Finally for fixed $\alpha$ the vectors in [(15.3.8)](#equation-a-laplace-test-and-its-loss-at-a-specific-continuous-list) for radial dilates converge strongly in $L^2(dm\,dt)$ to those for $H_\alpha$. They converge almost everywhere and all squared norms equal one, including the limit. For instance use local weak convergence by the uniform second norm bound and almost everywhere convergence on finite measure sets, then density and equality of norms. The same reasoning or uniform approximation with positive real part applies to Taylor polynomials of each fixed dilate, preserving the constant term. Projection is contractive throughout. Choose the radii and degrees separately for each $\alpha$ and then substitute $zw$. Each strictly positive trigonometric polynomial in that single variable is $|a|^2$ with $a,1/a$ in the disk algebra by exterior-root factorization. Thus $\mathcal L=1$, as asserted in [(15.3.9)](#equation-a-laplace-test-and-its-loss-at-a-specific-continuous-list-2). The example has both marginals Haar. It does not decide whether the optimized $\mathcal L$ stays positive on the whole real-part class.

<a id="proposition-two-terms-at-the-critical-input-scale"></a>

### Proposition 15.3.3. Two terms at the critical input scale

This complements [Proposition 13.3.1](conditional-clusters-and-ambient-bounds.md#proposition-a-dyadic-polynomial-transfer-for-concentrated-weights). Within the same class of analytic real parts that permits uniform division for 1, **two monomials** at the right input scale suffice to test unrestricted weighted division. This also tests [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies) with an extra moment restriction on the amplitude. The result is an equivalence and supplies no estimate at the critical scale.

<a id="part-two-terms-at-the-critical-input-a-uniform-finite-budget-comparison"></a>

#### (i) A uniform finite-budget comparison

Write $m_2$ for normalized Haar on the two-torus and $A=A(\mathbb D^2)$. For a weight $a$, not necessarily of mean one, put

$$
r_K(F,a;h)=\inf\{\|h-FG\|_{a\,dm_2}:
       G\in A^m,\ \|G\|_{a\,dm_2}\le K\},\quad
 b_K(F,a)=r_K(F,a;1).
$$

 Use second norms and a fixed length with $\delta\le |F|\le1$ on the closed bidisk.

Take **any** strictly positive trigonometric polynomial probability density $p$ of rectangular degrees at most $n,n$, $n\ge1$. Set

<a id="equation-two-terms-at-the-critical-input-scale-a-uniform-finite-budget-comparison"></a>

$$
\begin{aligned}
  &e=z^L w^J,\quad L,J>3n,\quad 0<t\|p\|_\infty=\epsilon<1,
        \quad u=e(1-tp),\\
  &q_t=\Re\frac{1+u}{1-u},\qquad
         h_t=\frac{1-e}{\sqrt{2t}} .
 \end{aligned}
\tag{15.3.12}
$$

 One may always use consecutive $L,J$. Here $u$ is an analytic strict Schur polynomial satisfying [(13.3.8)](conditional-clusters-and-ambient-bounds.md#equation-a-dyadic-polynomial-transfer-for-concentrated-weights-real-parts-with-a-relative-degree-2) with $a=2$, uniformly in all parameters. Then

<a id="equation-two-terms-at-the-critical-input-scale-a-uniform-finite-budget-comparison-2"></a>

$$
\|h_t\|_{q_t}=1,\qquad
 \left|r_K(F,q_t;h_t)-b_K(F,p)\right|
 \le\sqrt{\epsilon/2}+1-\sqrt{1-\epsilon/2}.
\tag{15.3.13}
$$

 This holds at **the same budget** for every $K\ge0$.

Indeed $q_t=1+2\Re\sum_{j\ge1}u^j$ converges uniformly for each fixed choice. Only $u$ contributes to the coefficient at $(L,J)$ and that coefficient is $1-t$. Also $\int p^2 q_t\,dm_2=\int p^2\,dm_2$ by the frequency gap. Hence

<a id="equation-two-terms-at-the-critical-input-scale-a-uniform-finite-budget-comparison-3"></a>

$$
\|1-e\|_{q_t}^2=2t,\qquad
 \left\|h_t-\frac{1-u}{\sqrt{2t}}\right\|_{q_t}^2
      =\frac t2\int p^2\,dm_2\le\epsilon/2 .
\tag{15.3.14}
$$

 Multiplication by $(1-u)/\sqrt{2t}$ carries the weighted space with density $\ell=p(1-tp/2)$ unitarily onto that for $q_t$, on scalar functions and on columns. It maps $A$ onto $A$ and commutes with the row. This follows from

<a id="equation-two-terms-at-the-critical-input-scale-a-uniform-finite-budget-comparison-4"></a>

$$
q_t |1-u|^2/(2t)=p(1-tp/2).
\tag{15.3.15}
$$

 Thus changing the target to $(1-u)/\sqrt{2t}$ leaves the error exactly $b_K(F,\ell)$. Put $c=\sqrt{1-\epsilon/2}$. Since $c^2p\le\ell\le p$, we have

$$
b_K(F,\ell)\le b_K(F,p)\le b_K(F,\ell)+1-c .
$$

 The second inequality uses $cG$ in place of each competitor $G$ for $\ell$ and the identity $1-F(cG)=c(1-FG)+1-c$. This proves [(15.3.13)](#equation-two-terms-at-the-critical-input-scale-a-uniform-finite-budget-comparison-2).

For any nonempty class of amplitudes $p$ as above and any nonempty class of parents, the limit as $\eta\downarrow0$ of the supremum on the left test $r_K(F,q_t;h_t)$ over $0<t\|p\|_\infty\le\eta$ and the displayed choices of $L,J$ equals the supremum of $b_K(F,p)$. One may prescribe $L,J$ as arbitrarily large functions of $p,F$ or let them diverge with $t$. The estimate is uniform already before the limit.

<a id="part-two-terms-at-the-critical-input-two-distinct-uses"></a>

#### (ii) Two distinct uses

- With arbitrary amplitudes the latter supremum equals the one over all probability laws. With $p\,dm_2\in\mathcal P_z$ it equals the one over all slice moment laws. To justify these assertions for fixed $F,K>0$, convolve any test law by rectangular Fejér kernels and add a vanishing amount of Haar, preserving the moment condition if imposed. If the smoothed weights admit competitors, translate each competitor by the same phase shifts as in the convolution and average in those shifts. Vector Jensen bounds the budget in the initial law up to the factor from the added Haar, removed by rescaling. To control the error, one must also freeze the row. A full Fejér average with the translated column of uncontrolled size on large shifts need not do this. Use only shifts within a fixed small neighborhood of the identity and renormalize by their mass. The mass tends to one, so this costs another factor tending to one. On the retained shifts the change in the row costs at most its uniform modulus of continuity times the adjusted budget. Take the smoothing limit first and then shrink the neighborhood. The zero-budget case is immediate.

- Thus the limit in [(15.3.13)](#equation-two-terms-at-the-critical-input-scale-a-uniform-finite-budget-comparison-2) for moment amplitudes, followed by $K\to\infty$, is $B_z$, the target of [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies). With arbitrary amplitudes a strict bound below one at one fixed $K$ is equivalent to uniform full corona division. Indeed, for an error bound $b<1$ with a little slack use the convex averages of $|1-FG|^2+\tau|G|^2$ with $b^2+\tau K^2<1$. Separation from the open pointwise upper bound below one would give a probability contradicting the hypothesis. Convexity permits one column, which is bounded and gives an invertible $FG$. Uniform full division gives the converse directly.

- In particular, all-input division on **pure** $q_t$ with a uniform constant would imply full corona. Only the two terms $1-e$ with column budget $K\sqrt{2t}$ and error at most $b\sqrt{2t}$, $b<1$, are needed in that argument. Here [(13.3.6)](conditional-clusters-and-ambient-bounds.md#equation-a-dyadic-polynomial-transfer-for-concentrated-weights-a-transfer-with-one-analytic-product-5) gives an absolute budget for $1-e$ on these pure weights and the correct relative budget for every input on $1+q_t$. The Haar norm of $1-e$ is $\sqrt2$ for every $t$.

For fixed $L,J,p$, $q_t\,dm_2$ tends weakly as $t\downarrow0$ to normalized Haar on the compact subgroup $e=1$. Indeed each fixed Fourier coefficient involves only finitely many terms in the expansion, which tend termwise to those from the powers of $e$. The subgroup has those coefficients by elementary integration, or by using the primitive character and averaging the root phases. All the information about $p$ in [(15.3.13)](#equation-two-terms-at-the-critical-input-scale-a-uniform-finite-budget-comparison-2) survives despite this common weak limit. Setting $t=0$ in the unnormalized input would lose it.

<a id="part-two-terms-at-the-critical-input-a-check-on-the-method"></a>

#### (iii) A check on the method

A version of [(13.3.3)](conditional-clusters-and-ambient-bounds.md#equation-a-dyadic-polynomial-transfer-for-concentrated-weights-a-transfer-with-one-analytic-product-2) with $Q+8M$ replaced by $C Q$ and $Q\sum |b_j|^2\le C$ with uniform $C$ is impossible even on the class [(15.3.12)](#equation-two-terms-at-the-critical-input-scale-a-uniform-finite-budget-comparison). In fact [(15.3.15)](#equation-two-terms-at-the-critical-input-scale-a-uniform-finite-budget-comparison-4) would transfer such lists to $\ell$ by multiplying $b_j$ by $(1-u)/\sqrt{2t}$ and dividing $f_j$ by that factor. The bounds on $\ell/p$ would then give lists for $p$ with $p\sum |b_j|^2\le 2C,\ \sum |f_j|^2\le C p$. Integration and analytic projection as in [(13.3.5)](conditional-clusters-and-ambient-bounds.md#equation-a-dyadic-polynomial-transfer-for-concentrated-weights-a-transfer-with-one-analytic-product-4) force $\mathcal L(p)\ge1/(2C^2)$. For $p$ the Fejér kernel of order $n$ at $z\bar w$ averaged with density 1 in equal parts, $p$ represents the origin, so the projections in [(15.3.6)](#equation-a-laplace-test-and-its-loss-at-an-analytic-multiplier-test) are constants. On $z=w$ the weight is at least $n/2$. Integration on the diagonal bounds the test by $2/n$, a contradiction. This is an obstruction for those scalar lists, independent of any putative inverse of $F$.

Numerical checks of [(15.3.14)](#equation-two-terms-at-the-critical-input-scale-a-uniform-finite-budget-comparison-3) on grids of side 529 used $p=1+.34\Re(z\bar w)+.22\Re((z\bar w)^n)$, $n=1,2,5,\ L=3n+2,\ J=3n+3,\ t=.08,.17$. The two discrepancies in [(15.3.14)](#equation-two-terms-at-the-critical-input-scale-a-uniform-finite-budget-comparison-3) after normalizing the first by $2t$ were below $9\cdot10^{-12}$. The pointwise discrepancy in [(15.3.15)](#equation-two-terms-at-the-critical-input-scale-a-uniform-finite-budget-comparison-4) was below $5\cdot10^{-14}$.

<a id="proposition-mixed-schur-polynomials-in-one-frequency-band"></a>

### Proposition 15.3.4. Mixed Schur polynomials in one frequency band

We prove [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies) on a subclass of unrestricted height. The argument does not handle arbitrarily large ratios of last to first frequency.

<a id="part-mixed-schur-polynomials-in-one-frequency-the-result"></a>

#### (i) The result

Write $A=A(\mathbb D^2)$, $m_2$ for normalized product Haar measure and $dm(z)$ for circle Haar. Fix $A_0\ge1$, a gap $\delta>0$, length $m$ and $\epsilon>0$. Let $1\le s\le D\le A_0s$ and

$$
\Theta(z,\bar w)=\sum_{j=s}^D a_j(z)\bar w^j,\qquad
       a_j\in A(\mathbb D),\quad \|\Theta\|_\infty<1,\qquad
 p=\Re\frac{1+\Theta}{1-\Theta}.
$$

 Use $F\in A^{1\times m}$ with $\delta\le|F|\le1$ on the whole closed bidisk. There is a single $K$ depending only on the four fixed parameters such that

<a id="equation-mixed-schur-polynomials-in-one-frequency-band-the-result"></a>

$$
\exists G\in A^m:\quad
   \|G\|_{L^2((1+p)m_2)}\le K,\qquad
   \|1-FG\|_{L^2((1+p)m_2)}\le\epsilon.
\tag{15.3.16}
$$

 In particular $p\,dm_2\in\mathcal P_z$, by expansion of the geometric series, and its peaks have no height restriction. The number of moving poles and the absolute degrees can grow. No divisibility of the exponents by a common integer greater than one, or analytic labeling of roots, is used. This is simultaneous approximation in the moment law and Haar. The sign of $\bar w$ in this assertion is essential to the proof.

<a id="part-mixed-schur-polynomials-in-one-frequency-two-earlier-approximation-inputs"></a>

#### (ii) Two earlier approximation inputs

We give the exact forms used here.

(i) For any $\xi>0$ one can find $U\in A^m$ with

<a id="equation-mixed-schur-polynomials-in-one-frequency-band-two-earlier-approximation-inputs"></a>

$$
H=1-FU,\quad \|H\|_\infty\le C_0,\quad
     \|H\|_{L^2(m_2)}\le\xi,\quad \|U\|_\infty\le C_\xi .
\tag{15.3.17}
$$

 Here $C_0$ depends only on the length and gap. This is [(13.2.6)](conditional-clusters-and-ambient-bounds.md#equation-a-small-target-on-an-analytic-set-product-estimate-at-the-size-of) at target 1, or [§11.1(xxvi)](semigroup-curves-and-concentrated-measures.md#subsection-reduction-to-moving-fibers-from-the-decomposition-to-a-bounded-column). For an $H^\infty$ column use radial approximation with a little slack and the uniform continuity of each $F$. The radial difference between the two residuals costs at most the row modulus of continuity times $C_\xi$.

(ii) Let $\sigma$ be a probability on $\mathbb T\times\overline{\mathbb D}$ with at most $d$ conditional points in the second variable. For every $\tau>0$ there is $V\in A^m$ with

<a id="equation-mixed-schur-polynomials-in-one-frequency-band-two-earlier-approximation-inputs-2"></a>

$$
\|V\|_\infty\le C(d,\tau,m,\delta),\qquad
             \|1-FV\|_{L^2(\sigma)}\le\tau.
\tag{15.3.18}
$$

 Here is the justification for allowing points in the open second disk. Use the arbitrary-first-marginal version of [(11.6.21)](semigroup-curves-and-concentrated-measures.md#equation-approximation-when-the-row-has-few-conditional-result) from [Proposition 11.6.5(ii)](semigroup-curves-and-concentrated-measures.md#part-homogeneous-moment-estimates-and-exact-restricted-normalizing-the-analytic-observations)–[Proposition 11.6.5(iii)](semigroup-curves-and-concentrated-measures.md#part-homogeneous-moment-estimates-and-exact-restricted-homogeneous-approximation-at-rank-changes), with the finite matrix argument in [Proposition 11.6.4](semigroup-curves-and-concentrated-measures.md#proposition-approximation-when-the-row-has-few-conditional-values). In that proof the conditional measures can be on the closed second disk throughout. Conditional pairing is bounded by Cauchy–Schwarz, and each disk algebra function in the pairing has norm there at most its boundary norm. The measures annihilating the first-variable algebra and the outer normalization [(11.6.31)](semigroup-curves-and-concentrated-measures.md#equation-homogeneous-moment-estimates-and-exact-restricted-inverses-normalizing-the-analytic-observations) involve the boundary of the **first** disk only. The freezing formula [(11.6.23)](semigroup-curves-and-concentrated-measures.md#equation-approximation-when-the-row-has-few-conditional-bounded-analytic-observations-of-a-hypothetical-2) uses uniform polynomial approximation on the closed second disk. The determinant error at the boundary uses only the covering error of the row values and the bound on the testing functions. The interior seminorm quotient and the disk inverses use the gap on the whole parent, which is retained here. The compact matrix and maximum arguments therefore do not change. This yields the small-covering-error statement for measures on the indicated larger compact space. To get [(15.3.18)](#equation-mixed-schur-polynomials-in-one-frequency-band-two-earlier-approximation-inputs-2) apply [Proposition 13.2.8(i)](conditional-clusters-and-ambient-bounds.md#part-a-uniform-ambient-bound-for-approximation-an-ambient-bound), mixing $\sigma$ with a small fixed fraction of an arbitrary boundary law. The original covering error is zero and the error after mixing is at most twice the new fraction. The separation gives the ambient supremum bound exactly as there.

<a id="part-mixed-schur-polynomials-in-one-frequency-approximation-at-a-thin-family-of-interior-points"></a>

#### (iii) Approximation at a thin family of interior points

Here $D$ can be arbitrary and the lists can be merely measurable. For almost every $z\in\mathbb T$ suppose there are at most $d$ points $b$ in each of the $D$ equal angular cells, all with $e^{-2c/D}\le|b|\le1$. Set

$$
\|h\|_{\mathcal B}^2=
                  \int \frac1D\sum_{b}|h(z,b)|^2\,dm(z) .
$$

 Given $\eta>0$ and any prescribed $c_{\max}>0$, choose $0<c\le c_{\max}$ depending only on $\eta,d,m,\delta,c_{\max}$. For every such list and every $\xi>0$ there is $G_0\in A^m$ with

<a id="equation-mixed-schur-polynomials-in-one-frequency-band-approximation-at-a-thin-family-of"></a>

$$
\|G_0\|_\infty\le C_{\eta,\xi},\qquad
      \|1-FG_0\|_{2}\le C_\eta \xi,\qquad
      \|1-FG_0\|_{\mathcal B}\le\eta+C_\eta\xi .
\tag{15.3.19}
$$

 The unmarked 2-norm uses product Haar. The constants in the last two inequalities are independent of $\xi,D$ and of the particular points.

For the proof choose $U,H$ by [(15.3.17)](#equation-mixed-schur-polynomials-in-one-frequency-band-two-earlier-approximation-inputs). For each angular cell $I_j$ use the sample measure on it and its two neighbors, normalized when nonzero. It has at most $3d$ conditional points. Use [(15.3.18)](#equation-mixed-schur-polynomials-in-one-frequency-band-two-earlier-approximation-inputs-2) at tolerance $\tau$ to get $V_j$ with common supremum bound $B_\tau$, using zero columns for empty patches. With a positive normalized Fejér kernel $\Phi_L$ of degree at most $L$ let $\psi_j={\bf1}_{I_j}*\Phi_L$, viewed as Laurent polynomials, and put

$$
Q=\sum_j\psi_j V_j .
$$

 On the outer circle these masks sum to one and are nonnegative. At $\omega=b/|b|$, the sum over patches missing $\omega$ is at most $C D/L$ by the Fejér tail outside angular distance $2\pi/D$, and is zero if the enlarged arcs cover the entire circle individually. Using the weights $\psi_j(\omega)$ with the actual interior values $V_j(z,b)$, convexity bounds the squared sample error by

$$
3d\tau^2+ C d(1+B_\tau)^2 D/L .
$$

 Indeed the total measure of samples counted in all enlarged patches is at most $3d$. The change to $\psi_j(b)$ costs at most $B_\tau\sqrt d(e^{2c L/D}-1)$ in sample norm. To prove the last bound, apply the circle Bernstein inequality repeatedly to $\sum\gamma_j\psi_j$ with $|\gamma_j|\le1$, which has supremum at most one. Expand at the real angle of $\omega$ by its entire Taylor series in the angle. The imaginary increment is at most $2c/D$. Taking the supremum over the phases gives the sum of the absolute mask differences. Choose $\tau$ small, then $L=\lceil C_\tau D\rceil$ large enough, then $c$ sufficiently small so that

$$
\|1-FQ\|_{\mathcal B}\le\eta/(1+C_0),\qquad
                       \|Q\|_{\infty,\mathbb T^2}\le B_\tau.
$$

 All these choices precede that of the Haar tolerance $\xi$.

As in [Proposition 13.2.9](conditional-clusters-and-ambient-bounds.md#proposition-weighted-approximation-from-local-counts-and-conditional-mass-tails), use a smooth two-sided Fourier cutoff $T_L$ in the second variable equal to one for frequencies in $[-L,L]$ and zero outside $[-2L,2L]$, with a uniform kernel first norm. For instance use a difference of two Fejér means giving the de la Vallée Poussin multiplier. Set

$$
J=T_L(HQ),\qquad G_0=U+HQ-J .
$$

 All negative powers cancel. The result is in $A^m$, by multiplying first by $w^L$ and subtracting the low terms before division by $w^L$. Its supremum has the claimed bound. Also

$$
1-FG_0=H(1-FQ)+FJ,\qquad \|J\|_2\le C B_\tau\xi .
$$

 On the sample set $\|J\|_{\mathcal B}\le C_\eta\xi$. Indeed $w^{2L}J$ is polynomial of degree at most $4L$ in $w$ and the factor removed costs at most $e^{4cL/D}$ at the samples. For each $z$, the mean of the squared cell suprema of this polynomial in the thin annulus is at most $C_\eta$ times its squared circle norm. Use disks of radius $1/(10D)$ at maximizing points and bounded overlap, with the polynomial growth bound in the surrounding annulus as in the proof of [(13.3.16)](conditional-clusters-and-ambient-bounds.md#equation-a-positive-factor-and-a-moving-polynomial-only-the-roots-near-the-outer). We may take $c_{\max}\le1/10$ by reduction before the construction. This proves [(15.3.19)](#equation-mixed-schur-polynomials-in-one-frequency-band-approximation-at-a-thin-family-of).

<a id="part-mixed-schur-polynomials-in-one-frequency-removing-the-polynomial-remainder"></a>

#### (iv) Removing the polynomial remainder

Apply [(13.3.11)](conditional-clusters-and-ambient-bounds.md#equation-a-positive-factor-and-a-moving-polynomial-weighted-base-estimate-3)–[(13.3.16)](conditional-clusters-and-ambient-bounds.md#equation-a-positive-factor-and-a-moving-polynomial-only-the-roots-near-the-outer), on each fiber to $P=w^D(1-\Theta)$. These estimates supply $d=d(A_0)$, $c_{\max}=c_0(A_0)$ and the constants in [(13.3.16)](conditional-clusters-and-ambient-bounds.md#equation-a-positive-factor-and-a-moving-polynomial-only-the-roots-near-the-outer). The roots in its thin annulus give the lists of [Proposition 15.3.4(iii)](#part-mixed-schur-polynomials-in-one-frequency-approximation-at-a-thin-family-of-interior-points). Measurability follows from continuity of the root multiset of a monic polynomial, then measurable ordering, for example lexicographic sorting of the real and imaginary parts. No such ordering is used in a holomorphic expression.

Put $h=1-FG_0,\ R=R_P h$, varying on these fibers. By [(15.3.19)](#equation-mixed-schur-polynomials-in-one-frequency-band-approximation-at-a-thin-family-of), [(13.3.14)](conditional-clusters-and-ambient-bounds.md#equation-a-positive-factor-and-a-moving-polynomial-boundary-norm-of-the-polynomial-part-3) and [(13.3.16)](conditional-clusters-and-ambient-bounds.md#equation-a-positive-factor-and-a-moving-polynomial-only-the-roots-near-the-outer),

<a id="equation-mixed-schur-polynomials-in-one-frequency-band-removing-the-polynomial-remainder"></a>

$$
\|R\|_{1+p}\le C(A_0)\eta+C(c,\eta,A_0)\xi .
\tag{15.3.20}
$$

 In particular the first coefficient is fixed before $\eta$ or $c$. First choose $\eta$ small, then use [Proposition 15.3.4(iii)](#part-mixed-schur-polynomials-in-one-frequency-approximation-at-a-thin-family-of-interior-points) to fix $c$, and finally choose $\xi$ small. This yields $\|R\|_{1+p}<\epsilon/2$ without an implicit inequality involving any unknown growth of the approximation budgets.

Both $R$ and $g=(h-R)/P$ are in the bidisk algebra. For polynomial $h$ in $w$ this follows by monic division, since the $a_j(z)$ are analytic. For a general $h\in A$ use uniform approximation. At fixed data [(13.3.13)](conditional-clusters-and-ambient-bounds.md#equation-a-positive-factor-and-a-moving-polynomial-boundary-norm-of-the-polynomial-part-2) is continuous in the uniform norm since the projections are finite and $1-\Theta$ is bounded away from zero, and division by $P$ on the boundary also preserves this convergence. With the product solution on cycles $\mathcal T$ of [(11.5.13)](semigroup-curves-and-concentrated-measures.md#equation-a-common-weighted-solution-operator-and-variable-division), use

$$
G=G_0+P\,\mathcal T g .
$$

 Here $g$ is a scalar target. Then $1-FG=R$ and [(13.3.11)](conditional-clusters-and-ambient-bounds.md#equation-a-positive-factor-and-a-moving-polynomial-weighted-base-estimate-3) gives

$$
\|P\mathcal T g\|_{1+p}=\|\mathcal T g\|_W
     \le C_{m,\delta} A_0\|g\|_W
     = C_{m,\delta} A_0\|h-R\|_{1+p}.
$$

 The right side is bounded using $\|G_0\|_\infty$, [(15.3.20)](#equation-mixed-schur-polynomials-in-one-frequency-band-removing-the-polynomial-remainder) and total mass two. At fixed data $1+p$ is bounded so the product Hardy column can be approximated in this weighted norm by polynomial columns. Use the error slack and increase the budget by one. This proves [(15.3.16)](#equation-mixed-schur-polynomials-in-one-frequency-band-the-result).

<a id="part-mixed-schur-polynomials-in-one-frequency-what-is-and-is-not-uniform"></a>

#### (v) What is and is not uniform

The same proof covers $a_j\in H^\infty(\mathbb D)$ with a common strict bound on $\Theta$ for each instance. Indeed the monic division then yields $H^\infty$ remainders and quotients and the same Hardy approximation at the end. The strict bound may depend on the instance. We have not passed to a singular law by taking weak limits of these solutions.

The new estimate includes arbitrary exponents between $s$ and $D$ with $D/s\le A_0$. For example use three coefficients at $s,s+1,2s$ with a common analytic factor in $z$, and positive scalar coefficients summing to a number tending to one. The first conditional moments vanish to order $s-1$ and the peak at aligned phases can be arbitrarily high. A representation using $w^s$ alone is not required. The proof does not bound $A_0\to\infty$, and an arbitrary law of [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies) need not admit such a Schur representation. It does not imply $B_z=0$ or strictness under failure.

<a id="proposition-singular-bands-and-direct-semigroup-sampling"></a>

### Proposition 15.3.5. Singular bands and direct semigroup sampling

This extends [(15.3.16)](#equation-mixed-schur-polynomials-in-one-frequency-band-the-result), to the closed parameter ball and supplies explicit tests on the curves of [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies). We include a family escaping the uniform tail condition in [(11.1.10)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-the-order-of-the-choices-2) at every fixed threshold.

<a id="part-singular-bands-and-direct-semigroup-sampling-singular-conditional-laws"></a>

#### (i) Singular conditional laws

Keep $s,D,A_0,m,\delta$ as in [(15.3.16)](#equation-mixed-schur-polynomials-in-one-frequency-band-the-result), but now take $a_j\in H^\infty(\mathbb D)$ and

$$
\Theta(z,\bar w)=\sum_{j=s}^D a_j(z)\bar w^j,\quad
                  \|\Theta\|_\infty\le1 .
$$

 At almost every first coordinate define $\nu_z$ as the probability in $w$ with positive moments determined by the power series in $v$

$$
1+2\sum_{j\ge1}\nu_z(w^j)v^j
                 =\frac{1+\Theta(z,v)}{1-\Theta(z,v)} .
$$

 It exists by taking the weak limit for the strict parameters $r\Theta,\ r\uparrow1$. The coefficients converge because each uses only finitely many powers. Uniqueness and weak measurability follow from polynomial density. The full law $\nu=dm(z)d\nu_z(w)$ is in $\mathcal P_z$. For every $\epsilon>0$ there is one budget $K=K(\epsilon,A_0,m,\delta)$ for

<a id="equation-singular-bands-and-direct-semigroup-sampling-singular-conditional-laws"></a>

$$
G\in A^m,\qquad
     \|G\|_{L^2(m_2+\nu)}\le K,\qquad
     \|1-FG\|_{L^2(m_2+\nu)}\le\epsilon .
\tag{15.3.21}
$$

Use $P=w^D(1-\Theta)$ and $W=2(1-\Re\Theta)$. The proof of [(13.3.12)](conditional-clusters-and-ambient-bounds.md#equation-a-positive-factor-and-a-moving-polynomial-boundary-norm-of-the-polynomial-part) by passage to weak limits gives the measure identity

<a id="equation-singular-bands-and-direct-semigroup-sampling-singular-conditional-laws-2"></a>

$$
|P|^2(dm(w)+d\nu_z)= W\,dm(w)
\tag{15.3.22}
$$

 on each such fiber, since the corresponding factors converge uniformly in $w$. The low moments still vanish, giving [(13.3.14)](conditional-clusters-and-ambient-bounds.md#equation-a-positive-factor-and-a-moving-polynomial-boundary-norm-of-the-polynomial-part-3). The outer zeros, now including those of modulus one, are simple by the same chart argument. Inequality [(13.3.16)](conditional-clusters-and-ambient-bounds.md#equation-a-positive-factor-and-a-moving-polynomial-only-the-roots-near-the-outer) holds for every **polynomial** $h$ using those outer roots. Indeed take the remainders for $r\Theta$, which converge coefficientwise by ordinary monic division. Every limit of outer roots belongs to the closed annulus in question. By simplicity, after extraction, no root is counted twice. This gives the required upper bound even at the inner rim of the annulus. A bound on the Haar norm alone for evaluation at a boundary root is not used.

Apply [(15.3.19)](#equation-mixed-schur-polynomials-in-one-frequency-band-approximation-at-a-thin-family-of) with these lists, to get $G_0$ and $h=1-FG_0$. Approximate $h$ uniformly by a bidisk polynomial $h_0$ to accuracy at most $\xi$, decreasing it as needed. The change in the sample norm is at most $\sqrt d\,\xi$. Use exact polynomial division $h_0=R+P g$ in the second variable, with bounded analytic coefficients in the first. The same order of choices as in [(15.3.20)](#equation-mixed-schur-polynomials-in-one-frequency-band-removing-the-polynomial-remainder) makes $\|R\|_{m_2+\nu}$ small. The $L^2$ norm with measure $m_2+\nu$ is meant here and below. Every such polynomial with $H^\infty$ coefficients is in the analytic closure since the first marginal is twice Haar and only finitely many powers occur.

The map $Y\mapsto P Y$ from product Hardy space to this closure is defined by polynomial approximation, with $\|P Y\|_{m_2+\nu}=\|Y\|_{Wm_2}\le2\|Y\|_2$ by [(15.3.22)](#equation-singular-bands-and-direct-semigroup-sampling-singular-conditional-laws-2). It commutes with $F$ by density and uniform approximation, and agrees with multiplication on the finite polynomial $g$ above by approximation of the first-variable coefficients. In [(13.3.11)](conditional-clusters-and-ambient-bounds.md#equation-a-positive-factor-and-a-moving-polynomial-weighted-base-estimate-3) take the product solution $\mathcal T g$. Then $G_0+P\mathcal T g$ has residual $h-h_0+R$ in the closure, with the same uniform norm control as in [(15.3.16)](#equation-mixed-schur-polynomials-in-one-frequency-band-the-result). Use slack and pass to an algebra column. This proves [(15.3.21)](#equation-singular-bands-and-direct-semigroup-sampling-singular-conditional-laws) without tracing any arbitrary product Hardy function onto a singular fiber.

<a id="part-singular-bands-and-direct-semigroup-sampling-a-local-condition-for-sampling"></a>

#### (ii) A local condition for sampling

Let $N\ge2$, and $\lambda$ be **any** probability carried on $w^N=z^{N+1}$ with first marginal Haar. Write $\lambda_z$ for its conditional law on that grid. Use angular distance and the kernel

$$
J_M(x)=M(1+M\,\operatorname{dist}(x,1))^{-2}
                       \qquad (x\in\mathbb T,\ M\ge1).
$$

 Suppose that for some $1\le M\le N$, some fixed $C_1$ and a band law $\nu$ of [Proposition 15.3.5(i)](#part-singular-bands-and-direct-semigroup-sampling-singular-conditional-laws),

<a id="equation-singular-bands-and-direct-semigroup-sampling-a-local-condition-for-sampling"></a>

$$
(J_N*\lambda_z)(w)\le
                   C_1(1+J_M*\nu_z(w))
\tag{15.3.23}
$$

 for almost every $z$ and every $w$. Convolution is in the angular variable only. Then for every $\epsilon>0$ one has a column $g\in A_{\Gamma_N}^m$ with

<a id="equation-singular-bands-and-direct-semigroup-sampling-a-local-condition-for-sampling-2"></a>

$$
\|g\|_\lambda\le K',\qquad
         \|1-\widetilde Fg\|_\lambda\le\epsilon,\qquad
       K'=K'(\epsilon,A_0,C_1,m,\delta).
\tag{15.3.24}
$$

 As usual use the parametrization $(t^N,t^{N+1})$. All gaps are on the full parent row $F$.

In fact $J_M$ is comparable by absolute constants to the Poisson kernel at radius $r=1-1/M$, by the elementary denominator formula (separating $1\le M\le2$). The Poisson convolution of $\nu_z$ is the strict band density $p_r$ for $\Theta(z,r\bar w)$. At $M=1$ take the constant density. Use [(15.3.16)](#equation-mixed-schur-polynomials-in-one-frequency-band-the-result) for $1+p_r$. Let $T$ be the second-variable smooth multiplier equal to one through absolute index $N$, zero from $2N$, as in [(11.4.2)](semigroup-curves-and-concentrated-measures.md#equation-concentrated-densities-on-the-numerical-semigroup-curves-a-finite-two-space-estimate-2). Its kernel is bounded in modulus by $C J_N$ and has bounded first norm. Cauchy–Schwarz and [(15.3.23)](#equation-singular-bands-and-direct-semigroup-sampling-a-local-condition-for-sampling) give

$$
\|T f\|_\lambda
                  \le C\sqrt{C_1}\|f\|_{(1+p_r)m_2}
$$

 for continuous $f$. For the algebra column $G$ in [(15.3.16)](#equation-mixed-schur-polynomials-in-one-frequency-band-the-result) set $U=T G,\ H=T(1-FG),\ k=1-FU-H$. The analytic Taylor coefficients through $w^N$ cancel, so $k\in w^{N+1}A$. Choose a uniformly bounded ordinary disk algebra inverse $Y$ of the restricted row by the disk theorem and radial approximation with correction. Then $g=\widetilde U+Y\widetilde k$ has the required spectrum, since $(N+1)^2\ge N(N-1)$ and all integers from $N(N-1)$ belong to $\Gamma_N$. The residual is $\widetilde H$ and the norm of $k$ on the curve is bounded by $1+\|U\|_\lambda+\|H\|_\lambda$. Choose the tolerance in [(15.3.16)](#equation-mixed-schur-polynomials-in-one-frequency-band-the-result) with the sampling constant included. This proves [(15.3.24)](#equation-singular-bands-and-direct-semigroup-sampling-a-local-condition-for-sampling-2) without requiring a bound on the degree or continuity modulus of $F$.

<a id="part-singular-bands-and-direct-semigroup-sampling-examples-and-the-tails-in"></a>

#### (iii) Examples and the tails in [(11.1.10)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-the-order-of-the-choices-2)

Condition [(15.3.23)](#equation-singular-bands-and-direct-semigroup-sampling-a-local-condition-for-sampling) permits rounding every point in $\nu_z$ to a grid point at distance at most $C_2/N$, with any randomization within that distance. Take $M=N$ and compare the kernels by the triangle inequality. It also permits the conditional grid masses

<a id="equation-singular-bands-and-direct-semigroup-sampling-examples-and-the-tails-in"></a>

$$
\lambda_z(\{\omega\})=\rho(z,\omega)/N,\qquad
 \rho(z,w)=a+(1-a)(\Phi_{M-1}*\nu_z)(w),\quad 0\le a\le1,
\tag{15.3.25}
$$

 where $M$ is an integer in $[1,N]$ and $\Phi_{M-1}$ is the normalized Fejér kernel of degree $M-1$. Their sum is one. Indeed $\Phi_{M-1}\le C J_M$, and for grid points $\omega$,

$$
\frac1N\sum_\omega J_N(w/\omega)J_M(\omega/u)
                                       \le C J_M(w/u).
$$

 For the proof put $d=\operatorname{dist}(w,u)$. The averages of each kernel alone on the grid are uniformly bounded by shell summation. If $Md\le1$, use $J_M\le M$. Otherwise the terms with distance from $\omega$ to $u$ at least $d/2$ admit $J_M(\omega/u)\le C J_M(w/u)$. For the others $J_N(w/\omega)\le C/(Nd^2)\le C J_M(w/u)$. Integrate against $\nu_z$. This proves the claim. For polynomial $a_j(z)$, [(15.3.25)](#equation-singular-bands-and-direct-semigroup-sampling-examples-and-the-tails-in) is a trigonometric polynomial with the required slice moments. In using the envelope in [Theorem 11.1.2](semigroup-curves-and-concentrated-measures.md#theorem-equally-spaced-fibers-suffice) one imposes its size and degree bounds as well.

For clarity, the following choices within that envelope show genuine escape. Fix $A_0=2$, let $s\to\infty$ through integers at least two, and use $a=1/2$ with

<a id="equation-singular-bands-and-direct-semigroup-sampling-examples-and-the-tails-in-2"></a>

$$
\Theta_s(z,v)=z v^s(1-\gamma_s+\gamma_s v),
          \quad M=s^3,\quad \gamma_s=M^{-3}.
\tag{15.3.26}
$$

 Here the mass which stays near the $s$ moving roots can be checked without any pole calculation. The $s$-th moment is $z(1-\gamma_s)$, so $\int |w^s-z|^2\,d\nu_z(w)=2\gamma_s$. Thus all but $O(\gamma_s M^2/s^2)$ lie within angular distance $1/(100M)$ of an $s$-th root of $z$, uniformly in $z$, by the elementary chord bound. The first $s-1$ moments vanish. Consequently each such arc has mass at most $C/s$, by integrating the Fejér kernel of order $s-1$ centered at the root. At least a fixed positive total mass therefore lies in arcs with individual mass at least $1/(4s)$. For each of these, [(15.3.25)](#equation-singular-bands-and-direct-semigroup-sampling-examples-and-the-tails-in) has $\rho\ge c M/s$ throughout the concentric arc of radius $1/(100M)$, using the lower Fejér bound on the inner part. If $N/M\to\infty$, the union of these arcs has $\lambda_z$-mass bounded below by a fixed positive constant by counting grid nodes. Thus for any fixed threshold the tail of $N\lambda_z(\{\omega\})$ above it retains a positive mass for all sufficiently large $s$. This is the failure of uniform integrability in [(11.1.10)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-the-order-of-the-choices-2). The $w$-degree is below $M$ and the $z$-degree at most $M/s$ by expanding the moments. For any divergent envelope choose $N$ large enough that $L(N)\ge M$ and $N/M\to\infty$. The lower and upper pointwise bounds then hold as well. The common budget of [(15.3.24)](#equation-singular-bands-and-direct-semigroup-sampling-a-local-condition-for-sampling-2) does not depend on these choices.

No dominating band law with fixed $D/s$ in [(15.3.23)](#equation-singular-bands-and-direct-semigroup-sampling-a-local-condition-for-sampling) has been constructed for an arbitrary density in [(11.1.3)](semigroup-curves-and-concentrated-measures.md#equation-reduction-to-moving-fibers-one-variable-with-missing-frequencies).

<a id="proposition-necessity-of-bandwidth-for-the-paraproduct"></a>

### Proposition 15.3.6. Necessity of bandwidth for the paraproduct

A lower bound for the operator [(11.5.8)](semigroup-curves-and-concentrated-measures.md#equation-a-common-weighted-solution-operator-and-variable-a-smooth-replacement-for-a-negative) in the weight used to prove [(13.3.11)](conditional-clusters-and-ambient-bounds.md#equation-a-positive-factor-and-a-moving-polynomial-weighted-base-estimate-3). This concerns the particular linear estimate on arbitrary symbols, with no conclusion against the corona estimates.

Take $n\ge2,\ D=n^2,\ \lambda=1/D,\ \alpha=1-\lambda$. With $\Phi_{D-1}$ the Fejér kernel of integral one, put

$$
\phi(x)=x\frac{\alpha-x}{1-\alpha x},\quad
  \theta=\Phi_{D-1}*\phi,\quad
  \Theta(z,\bar w)=\theta(z\bar w),\quad
  W=2(1-\Re\Theta).
$$

 Then $\theta$ is a strict Schur polynomial by positivity of the convolution and nonconstancy of the inner function. Its lowest frequency is 1 and its last is $D-1$. Take $B=z^n\bar w^n,\ u=z^{6n} h(w/z)$, where

$$
h(x)=(1-x)(1+x+\cdots+x^{2n-1})^3.
$$

 The column here is scalar, $u$ is product analytic, and $B$ is bounded by one with only a mixed frequency. For any of the cutoffs in [(11.5.8)](semigroup-curves-and-concentrated-measures.md#equation-a-common-weighted-solution-operator-and-variable-a-smooth-replacement-for-a-negative) with $0\le\beta\le1$,

<a id="equation-necessity-of-bandwidth-for-the-paraproduct"></a>

$$
\|T_B u\|_{L^2(Wm_2)}
           \ge c D^{1/4}\|u\|_{L^2(Wm_2)} .
\tag{15.3.27}
$$

 Indeed all integrals reduce to $x=w/z=e^{it}$ because $\theta$ has real coefficients. Up to unimodular factors, the output has coefficients $\beta((k+1-n)/(k+1))h_k$ at $k\ge0$. These are nonnegative, equal to $k+1$ for $k<n$ since $h=(1-x^{2n})^3/(1-x)^2$, and vanish from $2n-1$ onwards. On $|t|\le c_0\lambda$, $c_0$ sufficiently small absolute, its modulus is at least $c n^2$.

Writing

$$
1-\phi(x)=\frac{(1-x)^2+2\lambda x}{1-\alpha x}
$$

 shows that $|1-\phi|^2$ is bounded below by an absolute positive constant on $|t|\le2c_0\lambda$, and everywhere bounded above by $C(t^2+\lambda^2/(\lambda+|t|)^2)$, $|t|\le\pi$. Convolution gives $W=\Phi_{D-1}*|1-\phi|^2$ with

$$
\inf_{|t|\le c_0\lambda} W\ge c,\qquad
 W\le C\big(t^2+\lambda+\lambda^2/(\lambda+|t|)^2\big).
$$

 For the lower bound integrate the central Fejér lobe. For the upper bound use $\Phi_{D-1}\le C\lambda/(\lambda+|t|)^2$, which has second moment $O(\lambda)$. In convolving two such majorants split according to which of the two arguments has circle distance at least $|t|/2$. The other has bounded integral.

Now $|h|\le C\min(n^3|t|,|t|^{-2})$. On $0\le t\le1/n$ the three integrals are bounded by $C n^6(n^{-5}+\lambda n^{-3}+\lambda^2 n^{-1})$. On $1/n\le t\le\pi$ they are bounded by $C(n+\lambda n^3+\lambda^2 n^5)$. Thus input norm squared is $O(n)$, whereas output norm squared is at least $c\lambda n^4=c n^2$, proving [(15.3.27)](#equation-necessity-of-bandwidth-for-the-paraproduct).

For an arithmetic check, correlate the real coefficient lists of $h$ and the filtered $h$ separately with themselves. For each list with autocorrelations $r_k$, the squared norm is $2(r_0-\sum_{k\ge1}\theta_k r_k)$, with $\theta_k=(1-k/D)_+[\alpha{\bf1}_{k=1} -(1-\alpha^2)\alpha^{k-2}{\bf1}_{k\ge2}]$. Using the cutoff $1/(1+\exp(-1/t+1/(1/2-t)))$ in the transition, at $n=128,512,1024$ the computed ratios of norms divided by $\sqrt n$ were 0.109910, 0.109412 and 0.109164. The proof uses no numerical asymptotic.

A bound on the particular Koszul symbols paired with actual remainders, or a different analytic correction, could still be uniform. The example does not exclude either possibility.

<a id="section-separation-of-mixed-cones"></a>

## 15.4. Separation of mixed cones

Cutting at a common frequency separates two high coordinate ranges. For measures on strictly mixed cones the margin from the axes permits a logarithmic splitting and a square function argument at fixed ratio. An estimate that allows the margin to shrink would require further control.

<a id="lemma-one-cut-for-both-high-coordinate-ranges"></a>

### Lemma 15.4.1. One cut for both high coordinate ranges (conditional)

We transfer a scalar cut to homogeneous degree for any row length and any doubling angular law of bounded doubling constant. At $S_z=1$ the cuts on near-null adjoint vectors act as the corresponding projections in homogeneous degree, even in the ambient second norm. The same cuts have prescribed first and second moments on singular partners.

<a id="part-one-cut-for-both-high-coordinate-two-coordinate-masks"></a>

#### (i) Two-coordinate masks

Fix $m,\delta,F$ as in [Proposition 26.1.4](ordered-weights-and-exponents.md#proposition-exponential-weights-at-many-ordered-cuts), and $s=S_z\ge1$. Take integers $a\ge0,\ b>0$ and set $L=1+\log(1+(a+b)/(a+1))$. The ideal $\mathfrak m^b$ means vanishing of total degrees below $b$. For each $S>s,\ \gamma>1-(2/\pi)\arcsin(1/s)$, there are algebra functions with

<a id="equation-one-cut-for-both-high-coordinate-ranges-two-coordinate-masks"></a>

$$
\begin{aligned}
     p&\in\mathfrak m^b,\qquad \|p\|_\infty\le S^2,\\
     z^a(1-p)&=F G_z,\qquad w^a(1-p)=F G_w,\qquad
                 \max_i\|G_i\|_\infty\le C_{S,\gamma}L^\gamma .
 \end{aligned}
\tag{15.4.1}
$$

 Constants allow $m,\delta$. Indeed by [(26.1.21)](ordered-weights-and-exponents.md#equation-exponential-weights-at-many-ordered-cuts-results) use separate $u\in z^b A,\ v\in w^b A$ of bound $S$ with $z^a(1-u)$ and $w^a(1-v)$ so divisible. For $T>1$ put $\phi_T(x)=(1-x)/(1-x/T^2)$. It maps the disk of radius $T$ onto itself interchanging 0 and 1. Take

$$
p=\phi_{S^2}(\phi_S(u)\phi_S(v)).
$$

 It vanishes to the specified order since the two inner factors start at 1. The quotient of $1-p$ by either $1-u$ or $1-v$ is rational with removable factors canceled and bounded on the two disks, since all remaining denominators are separated from zero. This proves [(15.4.1)](#equation-one-cut-for-both-high-coordinate-ranges-two-coordinate-masks).

The constant $S^2$ is sharp for a universal scalar joining function holomorphic on the product of the two open disks of radius $S$ with value 0 at $(0,0)$ and value 1 on $u=1$ and on $v=1$. If its bound is $T>1$, compose with $\phi_T$, obtaining value 1 at the origin and zeros on both hypersurfaces. Division by $\phi_S(u)/S$ and then $\phi_S(v)/S$ preserves the bound $T$ by the one-disk Schwarz lemma. Evaluate at the origin to get $T\ge S^2$. This tests only that scalar construction.

At $s=1$, for every $0<e<1$ and every $\gamma>0$ we can require instead

<a id="equation-one-cut-for-both-high-coordinate-ranges-two-coordinate-masks-2"></a>

$$
\operatorname{dist}(p,[0,1])\le e,\qquad
             \max_i\|G_i\|_\infty\le C_{e,\gamma} L^\gamma
\tag{15.4.2}
$$

 with the same divisibility and order. Apply to the disk bound in [(15.4.1)](#equation-one-cut-for-both-high-coordinate-ranges-two-coordinate-masks) a polynomial fixing 0 and 1 and mapping a disk of radius slightly above 1 to this neighborhood ([Proposition 3.5.7(i)](finite-budgets-and-relaxed-moments.md#part-binary-division-with-a-nearly-real-budget-and-conclusion)), choosing $S$ sufficiently close to 1. The polynomial quotients after taking out $p$ and $1-p$ are bounded for fixed $e$. For bounded $b/(a+1)$ one may also combine the short cuts from [(3.5.60)](finite-budgets-and-relaxed-moments.md#equation-binary-division-with-a-nearly-real-slice-short-intervals-from) by $1-(1-u)(1-v)$ at a smaller tolerance.

<a id="part-one-cut-for-both-high-coordinate-divisibility-of-homogeneous-tails"></a>

#### (ii) Divisibility of homogeneous tails

Use the rotating-line law and $X_\beta$ of [Lemma 14.3.1](angular-interpolation.md#lemma-a-common-angular-operator-for-pairs-and-doubling-laws) with full-support doubling constant $\le D$. Write $P_{\ge l}$ for the orthogonal projection onto the sum of degrees $\ge l$. For every $a\ge1$, each $g=P_{\ge 3a}g$ admits a linear decomposition

<a id="equation-one-cut-for-both-high-coordinate-ranges-divisibility-of-homogeneous-tails"></a>

$$
g=z^a g_z+w^a g_w,\qquad
              \|g_z\|_\beta+\|g_w\|_\beta\le C_D\|g\|_\beta.
\tag{15.4.3}
$$

 For $a=0$ use $g_z=g,\ g_w=0$ with the bound valid for any law. Indeed in degree $n\ge3a$ use a smooth angular multiplier $\chi(k/n)$ equal to 1 on $[0,1/3]$, zero on $[2/3,\infty)$, compactly supported. The first piece has $z$-powers $\ge a$, the complementary piece $w$-powers $\ge a$. Its kernel bound is $C_B k_n$ in the notation of [Lemma 14.3.1](angular-interpolation.md#lemma-a-common-angular-operator-for-pairs-and-doubling-laws). By Cauchy–Schwarz the squared norm of the first piece is at most $C_B\int|g_n|^2 w_n\,dm_\lambda$, bounded by $C_D\|g_n\|_\beta^2$ by [(14.3.12)](angular-interpolation.md#equation-a-common-angular-operator-for-pairs-and-doubling-verification). The complementary estimate follows by subtraction. Division by the corresponding power preserves the second norms and the pieces retain different total degrees. Sum the squares. The proof requires only this scale-uniform angular multiplier bound.

Put $R=M_F:X_\beta^m\to X_\beta$. By [(15.4.1)](#equation-one-cut-for-both-high-coordinate-ranges-two-coordinate-masks) and [(15.4.3)](#equation-one-cut-for-both-high-coordinate-ranges-divisibility-of-homogeneous-tails),

<a id="equation-one-cut-for-both-high-coordinate-ranges-divisibility-of-homogeneous-tails-2"></a>

$$
\|P_{\ge3a}x\|_\beta\le S^2\|P_{\ge b}x\|_\beta
                     + C_{S,\gamma,D} L^\gamma\|R^*x\|_\beta .
\tag{15.4.4}
$$

 Indeed for any $g=P_{\ge3a}g$, $(1-p)g=F(G_z g_z+G_w g_w)$ and $pg$ has order at least $b+3a$, so that index could even replace $b$ on the right. In particular there is a right inverse on targets in degrees $[3a,3a+b)$ modulo all degrees $\ge3a+b$, of cost $C_{S,\gamma,D}L^\gamma$, with no constraint on the lower degrees of the column. The resulting pairing vanishes below $3a$.

There is a separate check on a fixed-ratio interval which even restricts the column to that interval. For $a\ge1,\ a\le n\le C_0a$, write $W_a(\lambda)=a\beta(I_a(\lambda))$ as in [Lemma 14.3.1](angular-interpolation.md#lemma-a-common-angular-operator-for-pairs-and-doubling-laws). Uniformly on polynomials of degree $\le C_0a$ in $\lambda$, the norms for $\beta$ and $W_a\,dm_\lambda$ are equivalent with constants depending on $D,C_0$. One direction uses [(14.3.12)](angular-interpolation.md#equation-a-common-angular-operator-for-pairs-and-doubling-verification) and doubling to compare the scales $a,\lceil C_0a\rceil$. For the other use a smooth reproducing cutoff at that higher scale and Cauchy–Schwarz as above. Choose a positive trigonometric polynomial $q$ of degree $\le a$ comparable to $1/W_a$. To see existence, convolve $1/W_a$ with the normalized power $|1+\cdots+\lambda^{l-1}|^{2J}$, $l=1+\lfloor a/J\rfloor$, $2J>s(D)+2$ in [Lemma 14.3.1(vii)](angular-interpolation.md#part-a-common-angular-operator-for-pairs-doubling-verification). The normalized kernel is bounded by $C_J l(1+l d(\lambda,1))^{-2J}$ and bounded below by $c_J l$ on an arc of radius $1/l$, by the geometric sum and the integral of its power. The weight comparison of [Lemma 14.3.1](angular-interpolation.md#lemma-a-common-angular-operator-for-pairs-and-doubling-laws) gives the assertion since $a/l\le J$ and $l/a\le2$. Normalize $q^{-1}\,dm_\lambda$ to probability. By scalar Fejér–Riesz factorization $q$ is the squared modulus of a polynomial of degree at most $a$ with no zeros on the closed disk. Its reversal at degree $a$, times a positive normalization after fixing the phase, is the orthonormal polynomial at $a$ for the normalized reciprocal law, and subsequent polynomials are its monomial shifts by the integral in [Proposition 14.1.4(iv)](angular-interpolation.md#part-exact-division-on-intervals-of-the-passing-to-actual-intervals). Thus [Proposition 14.1.4(iii)](angular-interpolation.md#part-exact-division-on-intervals-of-the-a-tail-with-zero-later-parameters) gives a bounded right inverse on this interval, restricting the column to the interval. Norm equivalence transfers back, as both input and output are in those degrees and truncation in total degree is identical. This argument gives no uniform constant for arbitrary $C_0$.

<a id="part-one-cut-for-both-high-coordinate-the-same-projection-in-the-physical-norm"></a>

#### (iii) The same projection in the physical norm

Assume now $s=1,\ \|x\|_\beta=1,\ \|R^*x\|_\beta=h$. For $b\ge3a$, $b>0$, let $p$ be from [(15.4.2)](#equation-one-cut-for-both-high-coordinate-ranges-two-coordinate-masks-2), and put $t=P_{\ge3a}x,\ u=x-t$. With $K=C_{e,\gamma,D}L^\gamma$, enlarging the constant if needed,

<a id="equation-one-cut-for-both-high-coordinate-ranges-the-same-projection-in-the-physical"></a>

$$
\boxed{\quad
    \|(1-p)t\|_\beta^2+\|pu\|_\beta^2\le C(e+K h),
    \qquad \|p x-t\|_\beta+\|\bar p x-t\|_\beta
                          \le C\sqrt{e+K h}.
          \quad}
\tag{15.4.5}
$$

 Here $\bar p x$ is not projected. We have $|p|^2\le\Re p+Ce$, $|1-p|^2\le\Re(1-p)+Ce$ by [(15.4.2)](#equation-one-cut-for-both-high-coordinate-ranges-two-coordinate-masks-2). Since $pt$ is a tail, $\langle(1-p)t,t\rangle=\langle(1-p)t,x\rangle$ is bounded by $Kh$ by [(15.4.3)](#equation-one-cut-for-both-high-coordinate-ranges-divisibility-of-homogeneous-tails). Since $u$ has degrees below $3a$, $\langle pu,u\rangle=0$. Apply the two pointwise inequalities and then $|p-\bar p|\le2e$. This proves [(15.4.5)](#equation-one-cut-for-both-high-coordinate-ranges-the-same-projection-in-the-physical), including $a=0$ where there is no $u$.

In particular the entire interval $[3a,3a+b)$ has

<a id="equation-one-cut-for-both-high-coordinate-ranges-the-same-projection-in-the-physical-2"></a>

$$
\|P_{[3a,3a+b)}x\|_\beta^2\le C(e+Kh),
\tag{15.4.6}
$$

 by the order of $pt$ and the first bound in [(15.4.5)](#equation-one-cut-for-both-high-coordinate-ranges-the-same-projection-in-the-physical). As $h\to0$, [(15.4.6)](#equation-one-cut-for-both-high-coordinate-ranges-the-same-projection-in-the-physical-2) vanishes uniformly when $b/(a+1)\le\exp(h^{-A})$ for any **fixed** $A>0$. First fix $e,\ \gamma<1/A$, then take $h\to0$ before $e\downarrow0$. In the same range the two errors of [(15.4.5)](#equation-one-cut-for-both-high-coordinate-ranges-the-same-projection-in-the-physical) tend to zero with a sufficiently slow choice of $e\downarrow0$. Moreover, in physical measure,

$$
\int |t|\,|u|\le C\sqrt{e+K h}.
$$

 Use $1=(1-p)+p$ and Cauchy–Schwarz. The modulus is inside the integral.

<a id="part-one-cut-for-both-high-coordinate-the-other-singular-vector"></a>

#### (iv) The other singular vector

Suppose additionally $R^*x=h V,\ \|V\|_\beta=1,\ R V=h x$ with $h>0$. This can also be used for a pair of singular vectors in an initial truncation through any degree, with $RV=h x$ then understood after truncation. The adjoint on such vectors is unchanged. For every analytic scalar $q\in A$,

<a id="equation-one-cut-for-both-high-coordinate-ranges-the-other-singular-vector"></a>

$$
\int q|V|^2=\int q|x|^2
\tag{15.4.7}
$$

 by pairing $FqV$ with $x$ in both ways. Higher-degree errors are orthogonal. In the range of [(15.4.5)](#equation-one-cut-for-both-high-coordinate-ranges-the-same-projection-in-the-physical) where $e+K h\to0$, use $q=p,p^2$ there. Then

<a id="equation-one-cut-for-both-high-coordinate-ranges-the-other-singular-vector-2"></a>

$$
\begin{aligned}
        \|pV\|_\beta^2&=\|t\|_\beta^2+o(1),&
        \quad \int |p(1-p)|\,|V|^2&=o(1),\\
        \|P_{\ge b}V\|_\beta^2&\ge \|t\|_\beta^2-o(1).
 \end{aligned}
\tag{15.4.8}
$$

 Indeed $p^2=|p|^2+O(e)$ and $p(1-p)$ is within $O(e)$ of the nonnegative real axis. Use [(15.4.5)](#equation-one-cut-for-both-high-coordinate-ranges-the-same-projection-in-the-physical), orthogonality of $t,u$, and [(15.4.7)](#equation-one-cut-for-both-high-coordinate-ranges-the-other-singular-vector). For the last estimate $\langle pV,V\rangle=\langle pV,P_{\ge b}V\rangle=\|t\|^2+o(1)$ and apply Cauchy–Schwarz, separating the case of small $\|t\|$ if necessary. This lower bound does not establish the reverse inequality for the second tail.

For $a=0$ all conclusions in this section use no doubling. For fixed $b=1$, $p$ then has squared mean at most $Ce$ in each ray by its zero constant and near reality. Since $x-px$ and $V-pV$ tend to zero, both $x,V$ have joint first norm tending to zero. Indeed $\|p x\|_1,\|p V\|_1\le\|p\|_2$. This is consistent with concentration of normalized disk kernels and does not alone preclude small singular values. The remaining difficulty is summing across an unbounded number of degree ranges. One can ask whether the near disjointness in [(15.4.5)](#equation-one-cut-for-both-high-coordinate-ranges-the-same-projection-in-the-physical) can control transfers on many ranges in a single column, taking account also of [(15.4.7)](#equation-one-cut-for-both-high-coordinate-ranges-the-other-singular-vector) on products of the cuts.

<a id="lemma-separated-high-degree-perturbations-of-singular-partners"></a>

### Lemma 15.4.2. Separated high-degree perturbations of singular partners (conditional)

We test the missing upper bound in [(15.4.8)](#equation-one-cut-for-both-high-coordinate-ranges-the-other-singular-vector-2). The conclusion below is an implication **if** a full-support doubling angular class has unbounded adjoint division costs. We do not know such a class. The perturbation preserves the row length, the angular law and any prescribed strictly smaller positive gap.

<a id="part-separated-high-degree-perturbations-of-singular-a-finite-statement"></a>

#### (i) A finite statement

Fix $m,\delta,D$ as in [Lemma 15.4.1](#lemma-one-cut-for-both-high-coordinate-ranges) and let $0<\varepsilon<1/2$. Let $F$ be a polynomial row with $\delta\le |F|\le1$ on the closed bidisk, and let $\beta$ be doubling on the full circle with constant $\le D$. For $n\ge0$ take the adjoint on the initial homogeneous degrees through $n$, and write $h_n(F)>0$ for its smallest singular value. More explicitly this is the minimum norm of $M_F^*x$ for unit scalar $x$ of degrees at most $n$. The adjoint maps the initial space into itself.

Put $d=m^2$. For any integer $N>\max(n,\deg F,1)$ and $L=(2d+2)N$, there is a polynomial row $\widetilde F$ with

$$
\|\widetilde F-F\|_\infty\le2\varepsilon,\qquad
     \delta'=\frac{1-\varepsilon}{1+\varepsilon}\delta
                    \le|\widetilde F|\le1
$$

 such that for $R$ its multiplication truncated through $L$, $h=h_L(\widetilde F)\le h_n(F)/(1+\varepsilon)$, **every** pair

$$
R^*x=h V,\quad R V=h x,\quad \|x\|_\beta=\|V\|_\beta=1
$$

 at this minimum has

<a id="equation-separated-high-degree-perturbations-of-singular-partners-a-finite-statement"></a>

$$
\boxed{\quad
       \|P_{\ge N}x\|_\beta\le C_{m,\delta,D} h,\qquad
       \|P_{\ge N}V\|_\beta+h
           \ge\frac{\varepsilon\delta}{d(1+\varepsilon)}
                         \|P_{<N}V\|_\beta .
        \quad}
\tag{15.4.9}
$$

 The constant can use the common lower gap $\delta/3$.

<a id="part-separated-high-degree-perturbations-of-singular-verification"></a>

#### (ii) Verification

List all matrix units $B_1,\ldots,B_d$ of size $m$. Set

$$
A(z)=\frac{\varepsilon}{d}\sum_{j=1}^d z^{2jN} B_j,\qquad
                  \widetilde F=F(I+A)/(1+\varepsilon).
$$

 The norm and gap claims follow from $\|A\|_\infty\le\varepsilon$. On the initial degrees through $n$ every added term vanishes after truncation. This gives the bound on $h$ by testing the old minimum.

The interval $[N,L]$ has ratio $2d+2$. By the fixed-ratio comparison in [Lemma 15.4.1(ii)](#part-one-cut-for-both-high-coordinate-divisibility-of-homogeneous-tails) with [Proposition 14.1.4(iii)](angular-interpolation.md#part-exact-division-on-intervals-of-the-a-tail-with-zero-later-parameters) the multiplication restricted and compressed to that interval has a right inverse of cost $C_{m,\delta,D}$. Its adjoint applied to $P_{\ge N}x$ is $P_{\ge N}R^*x$ by the forward triangular action. Hence the first inequality. Here the fact that the columns of that inverse start at $N$ is essential.

Put $U=P_{<N}V,\ W=P_{\ge N}V$. Each $F B_j U$ has degrees strictly below $2N$. In $\widetilde F U$ the unshifted term and all shifted terms occupy disjoint degree intervals and nothing is lost at $L$. Thus

$$
\begin{aligned}
   \|R U\|_\beta^2
   &\ge \frac{\varepsilon^2}{d^2(1+\varepsilon)^2}
                    \sum_j\|F B_j U\|_\beta^2\\
   &= \frac{\varepsilon^2}{d^2(1+\varepsilon)^2}
                          \int |F|^2|U|^2
     \ \ge\ \frac{\varepsilon^2\delta^2}{d^2(1+\varepsilon)^2}
                                      \|U\|_\beta^2 .
 \end{aligned}
$$

 The middle identity is pointwise before integration. This part holds for all angular laws. Since $\|R U\|_\beta\le h+\|W\|_\beta$, [(15.4.9)](#equation-separated-high-degree-perturbations-of-singular-partners-a-finite-statement) follows. In particular if $h\to0$ the lower limit of $\|W\|$ is at least $c/\sqrt{1+c^2}$ for $c=\varepsilon\delta/(d(1+\varepsilon))$. The argument uses multiplication by a uniformly invertible matrix. No extra generator has been appended.

<a id="part-separated-high-degree-perturbations-of-singular-conditional-consequence-and-scope"></a>

#### (iii) Conditional consequence and scope

Suppose for one $m,\delta_0,D$ the row adjoint estimate in [(14.1.9)](angular-interpolation.md#equation-finite-angular-duality-and-a-scalar-recurrence-equivalence)(ii) fails to be uniform on the indicated doubling laws. For any $0<\delta_1<\delta_0$, approximate the rows by polynomials with norms rescaled to at most one and gaps at least $\delta=(\delta_0+\delta_1)/2$, taking the uniform error tending to zero. Truncate the test vectors by density so $h_n(F)\to0$. Fix $\varepsilon>0$ small enough that $\delta'\ge\delta_1$. Choose $N$ a multiple of three as large as desired for each parent. Then [(15.4.9)](#equation-separated-high-degree-perturbations-of-singular-partners-a-finite-statement) produces examples with $\|P_{\ge N}x\|\to0$ and $\liminf\|P_{\ge N}V\|>0$. For $S_z(m,\delta_1)=1$ the cuts in [(15.4.5)](#equation-one-cut-for-both-high-coordinate-ranges-the-same-projection-in-the-physical)–[(15.4.8)](#equation-one-cut-for-both-high-coordinate-ranges-the-other-singular-vector-2) with $3a=b=N$ would have $\|pV\|\to0$. Thus even the conclusion that the physical cut is small on $V$ would coexist with large high-degree mass on that vector. We do not assume stability of $S_z=1$ under reducing a gap.

This identifies a difficulty with a reverse bound asserted solely from the two singular equations and a small cut on $V$. It gives no failing sequence without the hypothesis. One possible way to avoid this obstruction is to impose an additional minimality condition on the degree of a parent or to measure the high part after removing the response of the low column to high terms of the row. The scalar near-null direction $x$ remains controlled by the fixed-ratio compression independently of that response.

<a id="proposition-logarithmic-splitting-on-two-strictly-mixed-cones"></a>

### Proposition 15.4.3. Logarithmic splitting on two strictly mixed cones

We test an additive Fourier splitting approach for pairs. A fixed positive angular margin inside a half-plane does not even improve the logarithmic order of the worst additive splitting cost. The example comes with a simultaneous estimate **after every corona multiplier**. That estimate prevents its use as a near kernel in [Proposition 21.2.3](local-cells-and-extension-metrics.md#proposition-scalar-disk-distances-for-a-single-operator-observation).

<a id="part-logarithmic-splitting-on-two-strictly-mixed-statement"></a>

#### (i) Statement

Use normalized Haar $dm_2$ and $A=A(\mathbb D^2)$ on the torus. Write $X_w=C(\mathbb T_z,A(\mathbb D_w))$, $X_z$ for its transpose. Let $P_-$ be projection onto strictly negative $z$ indices on trigonometric polynomials. Fix $0<\theta<1$. Use only frequencies $(u,v)$ with

<a id="equation-logarithmic-splitting-on-two-strictly-mixed-cones-statement"></a>

$$
uv<0,\qquad u+v\ge\theta(|u|+|v|).
\tag{15.4.10}
$$

 In particular these are analytic with positive order on every rotating line $z=\zeta,\ w=\lambda\zeta$. They can be restricted further to arbitrarily small fixed conical neighborhoods of two rays, one on each side, strictly inside [(15.4.10)](#equation-logarithmic-splitting-on-two-strictly-mixed-cones-statement).

For each $0<\delta<1$, every sufficiently large integer $N$, there is a polynomial $B$ supported there of absolute degrees $\le N$, $\|B\|_\infty\le1$, with $P=P_-B\in X_w$ and $B-P\in X_z$, for which

<a id="equation-logarithmic-splitting-on-two-strictly-mixed-cones-statement-2"></a>

$$
\boxed{\quad
  \operatorname{dist}_{C(\mathbb T^2)}(F P,A^{1\times m})
               \ \ge\ c_{\theta,\delta}\log N
     \quad\text{for every analytic algebra row }\|F\|_\infty\le1,\
                              |F(0,0)|\ge\delta .
           \quad}
\tag{15.4.11}
$$

 Allow dependence on the chosen neighborhoods when prescribed. The constants do not depend on $m$. Taking $F=1$ gives the lower bound for splitting $B=H_w+H_z$, $H_i\in X_i$, since $H_w-P\in X_z\cap X_w=A$. The intersection follows by product Fejér approximation. The corresponding upper bound is $C\log(2+N)$: the kernel of projection onto $[-N,-1]$ in $z$ is bounded by $C\min(N,d(z,1)^{-1})$, and the complementary part costs at most one more.

For motivation, in the pair setting take bounded disk inverses $H_w,H_z$ in these spaces. Write their difference $H_w-H_z=D_F B$, $D_F=(-F_2,F_1)^{\mathsf T}$. The scalar $B$ is bounded by the difference bound divided by $\delta$ and has no strictly negative-negative Fourier coefficient. Indeed with any algebra inverse $J$, $B=\det(J,H_w)-\det(J,H_z)$. Bounded splitting of this particular $B$ would give an algebra inverse with the corresponding bound by subtracting its two pieces with the appropriate signs. For a polynomial $B$ as above representing this difference, $H_w-D_F P=H_z+D_F(B-P)\in A^2$, so $\operatorname{dist}(FP,A^{1\times2})\le\|H_w\|_\infty$. Thus [(15.4.11)](#equation-logarithmic-splitting-on-two-strictly-mixed-cones-statement-2) detects an incompatibility with this application. We prove the estimate without assuming any algebra division theorem.

<a id="part-logarithmic-splitting-on-two-strictly-mixed-frequencies-and-the-representing-law"></a>

#### (ii) Frequencies and the representing law

Choose two integer vectors $b_1,b_2$ strictly inside [(15.4.10)](#equation-logarithmic-splitting-on-two-strictly-mixed-cones-statement), the first with negative $z$ index and the second with positive $z$ index. Repeat them periodically, and put

$$
k_i=R^i b_i,\qquad v_i(z,w)=z^{k_{i,1}}w^{k_{i,2}},\qquad
              d\mu=\prod_{i=1}^{n}(1+\tfrac12\Re v_i)\,dm_2 ,
$$

 with $n$ even. The integer $R$ is sufficiently large depending only on the vectors and desired margins. Write $C_0=\max_i |b_i|_\infty$ where the norm on an index is the maximum absolute coordinate. A nonzero sum with coefficients in $\{0,\pm1\}$ has opposite index signs, since the leading summand dominates $C_0 R^i/(R-1)$ from earlier ones. Thus $\mu$ is a strictly positive polynomial probability representing the origin for $A$. The same domination with coefficients of modulus $\le2$ gives

<a id="equation-logarithmic-splitting-on-two-strictly-mixed-cones-frequencies-and-the-representing-law"></a>

$$
\int v_i\,d\mu=r=1/4,\qquad
              \int v_i\bar v_j\,d\mu=r^2\quad(i\ne j).
\tag{15.4.12}
$$

 We also have

<a id="equation-logarithmic-splitting-on-two-strictly-mixed-cones-frequencies-and-the-representing-law-2"></a>

$$
\int v_i Q\,d\mu=r\int Q\,d\mu
\tag{15.4.13}
$$

 for every polynomial $Q$ of absolute degrees $\le 6 C_0 R^{i-1}$. Expand the factors. A nonzero coefficient at a later index cannot contribute to the constant. At index $i$ the factor must cancel $v_i$ in the first integral and be constant in the second. This proves [(15.4.13)](#equation-logarithmic-splitting-on-two-strictly-mixed-cones-frequencies-and-the-representing-law-2) without independence assumptions on the monomials. One can take $R>100 C_0+10$ and further increase it for the angular margins below.

<a id="part-logarithmic-splitting-on-two-strictly-mixed-a-bounded-recursion-with-a-persistent-mean"></a>

#### (iii) A bounded recursion with a persistent mean

Use a fixed $0<a\le 1/100$, to be made small depending only on $\delta$. Put $S_0=0,\ \tau_i=(-1)^{i-1}/2$ and

<a id="equation-logarithmic-splitting-on-two-strictly-mixed-cones-a-bounded-recursion-with-a-persistent"></a>

$$
s_i=|S_i|^2,\qquad
      S_i=S_{i-1}+ a(1-s_{i-1})(\tau_i-S_{i-1})v_i .
\tag{15.4.14}
$$

 Since the increment has modulus at most $3a(1-|S_{i-1}|)$, all values stay strictly inside the unit disk. If the absolute degree of $S_{i-1}$ is at most $2 C_0 R^{i-1}$, its new increment lies within $6 C_0 R^{i-1}$ of $k_i$ in maximum norm. This both proves the degree bound at $i$ by induction and ensures the increment stays in the chosen cone with the indicated signs. Thus $B=S_n$ is admissible and

$$
P=\sum_{i\ {\rm odd}}(S_i-S_{i-1}).
$$

We need a quantitative control keeping the recursion near the origin on average. Write $s=|S|^2,\ S=S_{i-1}$ at one step. The ratio of successive deficits is

$$
\frac{1-s_i}{1-s}
      =1+2a\Re[(s-\bar S\tau_i)v_i]
                            -a^2(1-s)|\tau_i-S|^2 .
$$

 Its logarithm is at least $2a\Re[(s-\bar S\tau_i)v_i]-20a^2$. Indeed the deviation from 1 has modulus at most $3a+(9/4)a^2$, so $\log(1+x)\ge x-x^2$ applies. Sum, integrate, and use [(15.4.13)](#equation-logarithmic-splitting-on-two-strictly-mixed-cones-frequencies-and-the-representing-law-2) on $s,\bar S$, which have the required degrees. Since $\log(1-s_n)\le0$, we get

<a id="equation-logarithmic-splitting-on-two-strictly-mixed-cones-a-bounded-recursion-with-a-persistent-2"></a>

$$
\sum_i\int s_{i-1}\,d\mu
          \le\Re\sum_i\tau_i\int\bar S_{i-1}\,d\mu+40a n
          \le 41a n .
\tag{15.4.15}
$$

 For the last step pair successive terms and use $|S_i-S_{i-1}|\le3a/2$. The logarithm itself has not been replaced by a polynomial nor averaged as an independent-variable function.

Consequently

$$
\left\|P-\frac a2\sum_{i\ {\rm odd}}v_i\right\|_{2,\mu}
       \le\frac{3a}2\sum_i\|S_{i-1}\|_{2,\mu}
       \le 10a\sqrt a\, n .
$$

 Here $|(1-s)(1/2-S)-1/2|\le(3/2)|S|$. By [(15.4.12)](#equation-logarithmic-splitting-on-two-strictly-mixed-cones-frequencies-and-the-representing-law),

<a id="equation-logarithmic-splitting-on-two-strictly-mixed-cones-a-bounded-recursion-with-a-persistent-3"></a>

$$
\boxed{\quad \|P-a n/16\|_{2,\mu}
                              \le 10a\sqrt a\,n+a\sqrt n .\quad}
\tag{15.4.16}
$$

 The mean on the right scale comes only from the odd powers. In particular the logarithmic growth can use the same ratio $R$ at every step.

<a id="part-logarithmic-splitting-on-two-strictly-mixed-multiplication-test"></a>

#### (iv) Multiplication test

Choose $10\sqrt a\le\delta/64$ and $n^{-1/2}\le\delta/64$. For every row in [(15.4.11)](#equation-logarithmic-splitting-on-two-strictly-mixed-cones-statement-2), the origin property and [(15.4.16)](#equation-logarithmic-splitting-on-two-strictly-mixed-cones-a-bounded-recursion-with-a-persistent-3) imply

$$
\left|\int F P\,d\mu\right|\ge \delta a n/32 .
$$

 Since all frequencies of $P$ have strictly positive $w$ index, $\int FP\,dm_2=0$. The signed measure $\mu-m_2$ annihilates $A$ and has variation at most two. Pairing with a constant unit column norming the vector integral proves the distance bound $\delta a n/64$. Take $n$ the largest even integer with $2C_0 R^n\le N$. This proves [(15.4.11)](#equation-logarithmic-splitting-on-two-strictly-mixed-cones-statement-2).

The example rules out a universal improvement based only on a strict angular margin and the norm of the unsplit transition. To evade the multiplication estimate, a large average for the scalar piece on origin laws must be accompanied by variation of that piece comparable to the average or by a nonzero analytic mean of the product. One can ask whether a large splitting distance with small product distances can always be detected on some law where both of those alternatives are controlled.

<a id="lemma-analytic-square-functions-at-a-fixed-frequency-ratio"></a>

### Lemma 15.4.4. Analytic square functions at a fixed frequency ratio

We strengthen [Proposition 16.1.2](mixed-products-in-arbitrary-length.md#proposition-boundary-discrepancy-under-analytic-levi-control) in two ways. The spacing can be chosen once independently of the length. For smooth analytic columns the right side can use the squared norm for the final product, even if the column has very large uniform norm. The main point is a dual test which removes just the density factors near one degree band. We allow any finite base list. As in [Proposition 16.1.2](mixed-products-in-arbitrary-length.md#proposition-boundary-discrepancy-under-analytic-levi-control), all torus integrals use normalized product Haar $dm$ unless indicated.

<a id="part-analytic-square-functions-at-a-fixed-setup-and-claim"></a>

#### (i) Setup and claim

Use a finite set of strictly positive real trigonometric polynomials of mean one with all nonconstant frequencies $(p,q)$ strictly mixed, $pq<0$. Choose one such polynomial $r^{(i)}$ per step and put

$$
r_i=r^{(i)}(z^{M_i},w^{M_i}),\qquad
 \rho_j=\prod_{i=1}^j r_i,\qquad \rho_0=1.
$$

 There is $R_0\ge2$ depending only on the list such that the results below hold for every length $n$, positive integers $M_1,\ldots,M_n$, $M_{i+1}\ge R_0 M_i$. All constants can depend on the list. Use $\|f\|_a^2=\int |f|^2 a\,dm$ for positive densities $a$. For a Hilbert-valued analytic polynomial $P$ and $u\in C^2(\overline{\mathbb D}^2)$ complex satisfying [(16.1.6)](mixed-products-in-arbitrary-length.md#equation-boundary-discrepancy-under-analytic-levi-control-statement), we claim

<a id="equation-analytic-square-functions-at-a-fixed-frequency-setup-and-claim"></a>

$$
\boxed{\quad
       \left|\int u\rho_n\,dm-u(0,0)\right|
                      \le C\|P-P(0,0)\|_{\rho_n}^2 .
        \quad}
\tag{15.4.17}
$$

 The analytic column need only be smooth on the closed bidisk. For bounded analytic $P$ one can always use $C\|P\|_\infty^2$ by simultaneous dilation. In fact the right side of [(15.4.17)](#equation-analytic-square-functions-at-a-fixed-frequency-setup-and-claim) holds with the ordinary $H^2$ boundary values for each fixed finite product and $P\in H^2$, by convergence of dilations and boundedness of that density. The constants do not use its individual maximum or minimum.

Write $D\ge1$ for a bound on the absolute degrees of the base list and $K\ge2$ for a common bound on all $r^{(i)},1/r^{(i)}$. Take $R_0>8D+8$. Every nonconstant frequency in every subproduct has opposite signs and both magnitudes in $[M_i/2,2D M_i]$, where $i$ is the last nonconstant contributing factor. This follows by summing earlier degrees. Each subproduct represents the origin. Two analytic polynomials in total degrees $[L/2,2L]$, $[J/2,2J]$ are orthogonal for any such subproduct if $L/J$ or $J/L$ exceeds a list-dependent constant. Indeed in a mixed difference one sign has magnitude at most twice the smaller scale, forcing the other to be at most $8D$ times that scale. The sum of the two signed indices cannot then be the difference of the total degrees.

<a id="part-analytic-square-functions-at-a-fixed-slow-factors"></a>

#### (ii) Slow factors

For dyadic $L=1,2,4,\ldots$ take

$$
A_L=\prod_{M_i\le eL} r_i,\qquad
   B_L=\prod_{eL<M_i\le 16L} r_i ,
$$

 where $0<e<1$ is a sufficiently small fixed real parameter, not the exponential base. Write $a$ for any subproduct with $M_i\le H$. At torus distance $d$ between $x,y$, using maximum angular distance,

<a id="equation-analytic-square-functions-at-a-fixed-frequency-slow-factors"></a>

$$
\frac{a(x)}{a(y)}\le C(1+Hd)^C,\qquad
 |\log a(x)-\log a(y)|\le C H d.
\tag{15.4.18}
$$

 The second bound follows by differentiation and the geometric sum. For the first, use the second on factors through $1/d$. Each remaining ratio costs at most $K^2$ and there are at most $1+\log_2^+(Hd)$ of them. Both bounds are uniform in $e$ and all $R_0$ as above.

Choose a smooth real function $t$ supported in $[1/2,2]$ giving a dyadic partition of unity at all positive integers. For instance subtract two adjacent low cutoffs. On analytic frequencies let $T_L$ be the multiplier $t((p+q)/L)$. Use a real smooth compactly supported extension in $(p/L,q/L)$, equal to this on the positive quadrant, vanishing for total degree outside $[L/2,2L]$. It defines a self-adjoint multiplier on unweighted $L^2$. Its kernel is bounded by $C_b L^2(1+Ld)^{-b}$ for every fixed $b$, by periodizing the scaled inverse Fourier transform. Consequently

<a id="equation-analytic-square-functions-at-a-fixed-frequency-slow-factors-2"></a>

$$
\|T_L f\|_{A_L}\le C\|f\|_{A_L},\qquad
  \|A_L^{-1/2}[T_L,A_L]A_L^{-1/2}\|_{2\to2}\le C e .
\tag{15.4.19}
$$

 For the second estimate the normalized weight difference in the kernel is at most $C e Ld(1+Ld)^C$ by [(15.4.18)](#equation-analytic-square-functions-at-a-fixed-frequency-slow-factors) and the mean value estimate in log coordinates. Integrate the kernel in each variable. These constants are independent of $e$.

<a id="part-analytic-square-functions-at-a-fixed-removing-the-factors-near-each-band"></a>

#### (iii) Removing the factors near each band

For any analytic polynomial $P$,

<a id="equation-analytic-square-functions-at-a-fixed-frequency-removing-the-factors-near-each-band"></a>

$$
\boxed{\quad
   \|P\|_{\rho_n}^2 \asymp
       |P(0,0)|^2+\sum_L\|T_L P\|_{A_L}^2 .
   \quad}
\tag{15.4.20}
$$

 For the upper bound on the left, reconstruct by the partition and use the orthogonality in [Lemma 15.4.4(i)](#part-analytic-square-functions-at-a-fixed-setup-and-claim) for separated bands. The constant is orthogonal to all positive degrees. In the square of a single band one may drop the product past $16L$ by frequency separation. The remaining $B_L$ is bounded above and below by constants depending on $e$ and the list.

For the converse subtract the constant and denote the square root of the sum on the right by $X$. Put $W_L=T_L^2P,\ V_L=W_L/B_L$. In the pairing

<a id="equation-analytic-square-functions-at-a-fixed-frequency-removing-the-factors-near-each-band-2"></a>

$$
\langle P,V_L\rangle_{\rho_n}=\langle P,W_L\rangle_{A_L}
\tag{15.4.21}
$$

 every term from a later factor has a mixed frequency with **both** magnitudes greater than $8L$, including the effect of $A_L$. It cannot pair, as one sign of a difference between an analytic index of $P$ and one of $W_L$ has magnitude at most $2L$. Thus arbitrary high terms in $P$ are allowed. Also $\|V_L\|_{\rho_n}\le C_e\|W_L\|_{A_L}\le C_e'\|T_LP\|_{A_L}$, bounding $1/B_L$ first and dropping the future product. For $J/L$ large enough depending on $e,D$, $B_L,B_J$ are disjoint subproducts. In the cross pairing of the two $V$'s they cancel completely, leaving a subproduct against $W_L,W_J$. This vanishes by [Lemma 15.4.4(i)](#part-analytic-square-functions-at-a-fixed-setup-and-claim). Finite overlap now gives $\|\sum_L V_L\|_{\rho_n}\le C_e X$.

Move one $T_L$ in [(15.4.21)](#equation-analytic-square-functions-at-a-fixed-frequency-removing-the-factors-near-each-band-2) across $A_L$. The principal term is $\|T_LP\|_{A_L}^2$. In the commutator pairing against $T_LP$ we may replace $P$ by $\sum_{1/8\le J/L\le8}T_JP$: the total frequencies of $A_L$ have magnitude $<L/8$ for $e$ small, by the degree sum. For such neighboring bands $A_J/A_L$ and its reciprocal are bounded independently of $e$, since the number of differing factors is bounded. By [(15.4.19)](#equation-analytic-square-functions-at-a-fixed-frequency-slow-factors-2) and Cauchy–Schwarz the sum of absolute errors is at most $C e X^2$. Hence

$$
X^2\le C_e\|P\|_{\rho_n} X+C e X^2 .
$$

 Fix $e$ so the last term absorbs. This proves [(15.4.20)](#equation-analytic-square-functions-at-a-fixed-frequency-removing-the-factors-near-each-band) without requiring the constants involving $B_L$ to be small. In particular no product of error constants over the length is used.

For an infinite sequence of factors every fixed Fourier coefficient stabilizes, so the probability measures converge weakly by polynomial density. For analytic polynomials [(15.4.20)](#equation-analytic-square-functions-at-a-fixed-frequency-removing-the-factors-near-each-band) passes to this limit. This statement concerns closure of the polynomials and requires no assertion about radial traces of arbitrary bounded analytic functions for a singular limiting law.

<a id="part-analytic-square-functions-at-a-fixed-summing-the-energies"></a>

#### (iv) Summing the energies

With the notation in [Proposition 16.1.2(ii)](mixed-products-in-arbitrary-length.md#part-boundary-discrepancy-under-analytic-levi-control-local-analytic-energy-at-all-factor-scales) we show for any fixed $c>0$

<a id="equation-analytic-square-functions-at-a-fixed-frequency-summing-the-energies"></a>

$$
\sum_i M_i^2\iint_{x,y>0} e^{-cM_i(x+y)}
       \sum_{j=1}^2\|x_j(D_jP)_{x,y}\|_{\rho_{i-1}}^2\,dx\,dy
          \ \le\ C_c\sum_L\|T_LP\|_{A_L}^2 .
\tag{15.4.22}
$$

 Here $x_1=x,\ x_2=y,\ D_1=z\partial_z,\ D_2=w\partial_w$ and $P_{x,y}$ denotes evaluation at $(e^{-x}z,e^{-y}w)$. Put $M=M_i,\ s=Mx,\ t'=My,\ l=L/M$. Enlarge the fixed ratio so $\eta=\log K/\log R_0<1/2$. Pointwise,

<a id="equation-analytic-square-functions-at-a-fixed-frequency-summing-the-energies-2"></a>

$$
\rho_{i-1}/A_L\le C_e\max(l,l^{-1})^\eta.
\tag{15.4.23}
$$

 Indeed factors that differ lie between $eL$ and $M$, with endpoint inclusion handled by allowing one extra factor. Use [(15.4.23)](#equation-analytic-square-functions-at-a-fixed-frequency-summing-the-energies-2) on the output when $L\le M$, working first in $A_L$. When $L>M$ work in $\rho_{i-1}$, using [(15.4.23)](#equation-analytic-square-functions-at-a-fixed-frequency-summing-the-energies-2) on the input. In either intermediate norm $a$, [(15.4.18)](#equation-analytic-square-functions-at-a-fixed-frequency-slow-factors) applies with $H=\min(L,M)$.

On a band $P_L=T_LP$ the intermediate multiplier bound is

<a id="equation-analytic-square-functions-at-a-fixed-frequency-summing-the-energies-3"></a>

$$
\|x_j(D_jP_L)_{x,y}\|_a
   \le C(1+s+t')^C
       \min(1,l(s+t'))e^{-c_1 l\min(s,t')}\|P_L\|_a
\tag{15.4.24}
$$

 for an absolute $c_1>0$. Here are kernel details. If $L(x+y)\le1$, use a smooth compact cutoff in the two scaled frequencies equal to one on the band in the positive quadrant. All fixed orders of derivatives of the scaled symbol are $O(L(x+y))$. Kernel integration with [(15.4.18)](#equation-analytic-square-functions-at-a-fixed-frequency-slow-factors) gives the claim. Otherwise put $d_0=\min(x,y)/2$. On the same band factor out $\exp(-d_0(p+q))$, using a cutoff supported where the scaled total frequency is at least $1/4$. Each finite collection of scaled derivatives is bounded by $C\exp(-c_1 L\min(x,y))$, absorbing polynomial factors in the exponential. For the remaining separate dampings take smooth Schwartz extensions of $e^{-v}$ or $v e^{-v}$ from $v\ge0$ on each real line. Use the scales $x-d_0,y-d_0$, and a prefactor at most two for the derivative. Their periodic convolution kernels have weighted $L^1$ norms with weight $(1+H d)^b$ bounded by $C_b(1+H(x+y))^b$ in each coordinate, by scaling and periodization. The factor with the band cutoff has the same bound with $1/L$ in place of $x+y$. Apply [(15.4.18)](#equation-analytic-square-functions-at-a-fixed-frequency-slow-factors) to each convolution. Since $H\le L,M$, this proves [(15.4.24)](#equation-analytic-square-functions-at-a-fixed-frequency-summing-the-energies-3), including $x\gg y$ and $y\gg x$.

After squaring and integrating in $s,t'$ against $e^{-c(s+t')}$, the multiplier in [(15.4.24)](#equation-analytic-square-functions-at-a-fixed-frequency-summing-the-energies-3) costs $C_c l^2$ for $l\le1$ and $C_c/l$ for $l>1$, the latter by splitting according to which variable is smaller. Thus each block from the $L$-input into the $i$-output of [(15.4.22)](#equation-analytic-square-functions-at-a-fixed-frequency-summing-the-energies) costs in norm at most

$$
C_c\begin{cases}
      l^{1-\eta/2},&l\le1,\\
      l^{-(1-\eta)/2},&l>1 .
    \end{cases}
$$

 Both row and column sums are bounded by geometric series, giving [(15.4.22)](#equation-analytic-square-functions-at-a-fixed-frequency-summing-the-energies). The choice of intermediate norm avoids a large ratio cost at either end of the range. Constants of $P$ contribute nothing.

<a id="part-analytic-square-functions-at-a-fixed-completing-the-discrepancy-estimate"></a>

#### (v) Completing the discrepancy estimate

In [(16.1.10)](mixed-products-in-arbitrary-length.md#equation-boundary-discrepancy-under-analytic-levi-control-a-radial-identity) use $\nu_i=\rho_i-\rho_{i-1}$. For [(16.1.13)](mixed-products-in-arbitrary-length.md#equation-boundary-discrepancy-under-analytic-levi-control-the-mixed-remainder-3) one needs uniform complex shift estimates for $\rho_{i-1}$. At signed imaginary angular shifts of lengths $a,b$ the ratio of the shifted $r_j$ in modulus to the unshifted one is at most

$$
1+C M_j(a+b)e^{C M_j(a+b)}
                         \le e^{C' M_j(a+b)} .
$$

 Use the finite expansion, the lower bound and integration of the derivative along the shift. The analogous shifted derivatives of orders $k=1,2$, divided by unshifted $r_j$, cost $C M_j^k e^{C'M_j(a+b)}$. By the product rule the bounds for $\rho_{i-1}$, divided by itself before shifting, are therefore

$$
C\left(\sum_{j<i}M_j\right)^k
                \exp\!\left(C'(a+b)\sum_{j<i}M_j\right),
                       \qquad k=0,1,2 ,
$$

 with the zeroth power one. Since $\sum_{j<i}M_j\le M_i/(R_0-1)$, one fixed increase of $R_0$ gives the damping in [(16.1.13)](mixed-products-in-arbitrary-length.md#equation-boundary-discrepancy-under-analytic-levi-control-the-mixed-remainder-3). The sign condition there is exactly the one in [Lemma 15.4.4(i)](#part-analytic-square-functions-at-a-fixed-setup-and-claim) here.

Now [(16.1.11)](mixed-products-in-arbitrary-length.md#equation-boundary-discrepancy-under-analytic-levi-control-the-mixed-remainder)–[(16.1.14)](mixed-products-in-arbitrary-length.md#equation-boundary-discrepancy-under-analytic-levi-control-the-mixed-remainder-4) and [(15.4.22)](#equation-analytic-square-functions-at-a-fixed-frequency-summing-the-energies) bound $\sum_i |E_i(u)|$ by $C\|P-P(0,0)\|_{\rho_n}^2$. Apply the same estimate to $u_0=|P-P(0,0)|^2$. Its boundary discrepancy is precisely the squared norm on the right. By [(16.1.10)](mixed-products-in-arbitrary-length.md#equation-boundary-discrepancy-under-analytic-levi-control-a-radial-identity) its nonnegative radial Levi integral is bounded by the same quantity up to a constant. Positivity of the interpolated density in [(16.1.10)](mixed-products-in-arbitrary-length.md#equation-boundary-discrepancy-under-analytic-levi-control-a-radial-identity) and [(16.1.6)](mixed-products-in-arbitrary-length.md#equation-boundary-discrepancy-under-analytic-levi-control-statement) for $u$ prove [(15.4.17)](#equation-analytic-square-functions-at-a-fixed-frequency-setup-and-claim). The analytic energy estimates first pass from polynomials to dilates by smooth approximation. This justifies their use without approximating a pair $(u,P)$ in a way that might destroy [(16.1.6)](mixed-products-in-arbitrary-length.md#equation-boundary-discrepancy-under-analytic-levi-control-statement).

The products detecting [(15.4.16)](#equation-logarithmic-splitting-on-two-strictly-mixed-cones-a-bounded-recursion-with-a-persistent-3) can use such a fixed ratio. In particular if the scalar $P_-\!B$ there is given any smooth extension satisfying [(16.1.6)](mixed-products-in-arbitrary-length.md#equation-boundary-discrepancy-under-analytic-levi-control-statement) with a bounded analytic column, the squared uniform norm of that column is at least $c\log N$, by comparison with product Haar as in [Proposition 16.1.2](mixed-products-in-arbitrary-length.md#proposition-boundary-discrepancy-under-analytic-levi-control). One can ask whether exact division on the products can use [(15.4.20)](#equation-analytic-square-functions-at-a-fixed-frequency-removing-the-factors-near-each-band) directly, eliminating the length-dependent separation in [Proposition 16.1.4](mixed-products-in-arbitrary-length.md#proposition-second-norm-division-for-pairs-on-long-mixed-products). A bound for every mixed origin law has not been proved here.

<a id="section-doubling-laws-and-square-functions"></a>

## 15.5. Doubling laws and square functions

Under full support, doubling and the mixed support condition with fixed margin, [Theorem 15.5.5](#theorem-the-analytic-square-function-for-doubling-cone-laws) supplies the analytic square function estimate assumed in [Theorem 15.5.2](#theorem-exact-pair-division-under-an-analytic-square-function-bound). Thus the pair result applies to all right sides in the indicated space. The higher exterior equation proved here is a component of the argument for longer rows.

<a id="lemma-localized-analytic-energy-for-doubling-measures"></a>

### Lemma 15.5.1. Localized analytic energy for doubling measures

We prepare a replacement for the length-dependent smoothing and radial choices of [Proposition 16.1.3](mixed-products-in-arbitrary-length.md#proposition-local-energy-and-the-mixed-terms-at-each-factor)–[Proposition 16.1.4](mixed-products-in-arbitrary-length.md#proposition-second-norm-division-for-pairs-on-long-mixed-products). There are two inputs, doubling of a torus measure and one analytic square function inequality. The latter is an explicit hypothesis. Both hold for the products in [Lemma 15.4.4](#lemma-analytic-square-functions-at-a-fixed-frequency-ratio). In this argument we do not require a restriction on the signs of the measure's Fourier coefficients.

<a id="part-localized-analytic-energy-for-doubling-measures-hypotheses"></a>

#### (i) Hypotheses

Use the maximum angular distance $d$ on the two-torus, product Haar $dm$, a probability $\mu$ of full support satisfying

$$
\mu(B(a,2r))\le D_0\mu(B(a,r))
$$

 for all centers and radii, and dyadic $L\ge1$. Set

$$
w_L(x)=L^2\mu(B(x,1/L)),\qquad
       K_L(x)=L^2(1+L d(x,1))^{-b}.
$$

 Here $1=(1,1)$ on the torus. The exponent $b$ is sufficiently large in terms of $D_0$. The convolution of functions uses $dm$. Allow increasing the exponent when bounding smooth kernels. Assume for analytic polynomials $P$

<a id="equation-localized-analytic-energy-for-doubling-measures-hypotheses"></a>

$$
\sum_L\int |T_L P|^2w_L\,dm\le D_1\|P\|_{L^2(\mu)}^2,
\tag{15.5.1}
$$

 where $T_L$ are the analytic dyadic band cutoffs of [Lemma 15.4.4](#lemma-analytic-square-functions-at-a-fixed-frequency-ratio). Orthogonal components show that the same constant works for Hilbert columns. In [Lemma 15.4.4](#lemma-analytic-square-functions-at-a-fixed-frequency-ratio) the norm notation with a density means integration against the density times $dm$.

Here and below the measures in [Lemma 15.4.4](#lemma-analytic-square-functions-at-a-fixed-frequency-ratio) include their infinite weak limits. For them

<a id="equation-localized-analytic-energy-for-doubling-measures-hypotheses-2"></a>

$$
w_L\asymp A_L.
\tag{15.5.2}
$$

 To verify this first take finite products. Split off the factors past $C_0L$ for a sufficiently large absolute $C_0$. The tail probability has no nonzero frequency of maximum coordinate magnitude $\le C_0L/2$. Its mass on any ball of radius $1/L$ is comparable to $L^{-2}$. For the upper bound use a probability kernel with Fourier support of size $O(L)$ and values $\ge cL^2$ on the ball, centered there. One choice is the product of the one-circle Fejér kernels of order $L$, with the constant kernel at $L=1$. For the lower bound take a nonnegative probability kernel of degree $O(AL)$ bounded by $C(AL)^2(1+ALd)^{-6}$, where $A$ is a large fixed integer. Normalized products of fourth powers of the one-circle Fejér kernels work by the geometric sum estimate and integration near zero. The tail integral equals one for $C_0$ sufficiently large. Outside the ball it is $O(A^{-4})$ by covering the annulus of radius $2^j/L$ by $O(2^{2j})$ balls and using the upper bound. The kernel supremum gives the lower mass estimate. The proof works also with any fixed constant multiple of $1/L$ as radius by adjusting constants. The earlier factors are $A_L$ times a product of uniformly bounded length, bounded above and below, and $A_L$ varies by a bounded factor on the ball by [(15.4.18)](#equation-analytic-square-functions-at-a-fixed-frequency-slow-factors). This proves [(15.5.2)](#equation-localized-analytic-energy-for-doubling-measures-hypotheses-2), including at neighboring radii, hence doubling and full support. The argument passes to the infinite product by using the weak limit of the tail measure and multiplying by the fixed earlier polynomial. Now [(15.4.20)](#equation-analytic-square-functions-at-a-fixed-frequency-removing-the-factors-near-each-band) gives [(15.5.1)](#equation-localized-analytic-energy-for-doubling-measures-hypotheses).

<a id="part-localized-analytic-energy-for-doubling-measures-estimates-for-band-limited-functions"></a>

#### (ii) Estimates for band-limited functions

Iteration of doubling gives, for some $a,C$ depending only on $D_0$, the ratio estimates

$$
w_L(x)/w_L(y)\le C(1+L d(x,y))^a,\qquad
       w_L(x)/w_J(x)\le C\max(L/J,J/L)^a .
$$

 For trigonometric polynomials $V$ with absolute degrees $\le c_0 J$, fixed $c_0$, one has

<a id="equation-localized-analytic-energy-for-doubling-measures-estimates-for-band-limited-functions"></a>

$$
\begin{aligned}
        &\|V\|_{L^2(\mu)}^2\asymp\int |V|^2 w_J\,dm,\\
        &\int |V|^2 w_L\,dm\le C\int |V|^2 w_J\,dm\qquad(L\ge J).
 \end{aligned}
\tag{15.5.3}
$$

 For the upper bounds use a smooth reproducing cutoff at $J$, giving $|V|^2\le C K_J*|V|^2$. Then $K_J*\mu\le Cw_J$ by annuli. Also $K_J*w_L\le C K_J*\mu$ for $L\ge J$ by averaging translations of the kernel by distances $\le 1/J$. For the reverse inequality, the differentiated reproducing kernel bounds the difference of values on $d(x,y)<\epsilon/J$ by $C\epsilon K_J*|V|(x)$, $0<\epsilon<1$. Square, average over $y$ in that ball against normalized $\mu$ and integrate in $x$ against $w_J\,dm$. The averaged squares cost $C_\epsilon\|V\|_{L^2(\mu)}^2$ by doubling and Fubini. The error costs $C\epsilon^2\|V\|_{w_J}^2$, using the kernel and the ratio bound. Absorb. The proof gives uniform constants for fixed $c_0$, including Hilbert-valued $V$.

<a id="part-localized-analytic-energy-for-doubling-measures-derivatives-at-the-local-scale"></a>

#### (iii) Derivatives at the local scale

Use $D_1=z\partial_z,\ D_2=w\partial_w,\ |DP|^2=\sum |D_jP|^2$, with $P_{s,t}$ evaluated at $(e^{-s}z,e^{-t}w)$. Throughout, $(DP)_{s,t}$ acts before evaluation. Fix any $c>0$. Define

<a id="equation-localized-analytic-energy-for-doubling-measures-derivatives-at-the-local-scale"></a>

$$
\begin{aligned}
 E_L(P)={}&L^{-2}\int_{1/2}^2 |(DP)_{v/L,v/L}|^2\,dv\\
   &+L^{-2}\iint_{v,w\ge1/2}
               e^{-c(v+w)} |(DP)_{v/L,w/L}|^2\,dv\,dw .
 \end{aligned}
\tag{15.5.4}
$$

 In the integral $w$ is a real variable. The lower cutoff $1/2$ may be replaced throughout by any fixed positive constant, and the upper cutoff of the first term by a larger fixed number. Then

<a id="equation-localized-analytic-energy-for-doubling-measures-derivatives-at-the-local-scale-2"></a>

$$
\boxed{\quad
        \sum_L\int E_L(P)w_L\,dm\le C\|P\|_{L^2(\mu)}^2 .
              \quad}
\tag{15.5.5}
$$

 To see this, let $P_J=T_J P$. At $v,w\ge1/2$ consider $L^{-1}D_j$ followed by radial evaluation on $P_J$. With $r=J/L$, the multiplier is $r X_j e^{-r(vX_1+wX_2)}$ on the nonnegative quadrant in frequencies scaled by $J$, with $1/2\le X_1+X_2\le2$. It admits smooth cutoff extensions with kernel bounded by

$$
C r(1+r+v+w)^C e^{-c' r} K_J
$$

 for suitable $c'>0$, for any needed fixed kernel order. For clarity, factor off $e^{-r(X_1+X_2)/4}$ on a compact band supported where the sum is $>1/4$. Extend each remaining exponential from its nonnegative half-line by a fixed smooth bounded extension of $e^{-u}$, with argument $u=r(v-1/4)X_1$ or $r(w-1/4)X_2$. The derivative costs are polynomial and the first factor supplies the exponential. Apply [(15.5.3)](#equation-localized-analytic-energy-for-doubling-measures-estimates-for-band-limited-functions) for $L\ge J$ to the band output, or the weight ratio for $L<J$, and use the convolution bound in $w_J$. After integration in [(15.5.4)](#equation-localized-analytic-energy-for-doubling-measures-derivatives-at-the-local-scale) the norm from band $J$ to scale $L$ is $O(J/L)$ for $J\le L$, exponentially small for $J>L$. Both sums converge, so [(15.5.5)](#equation-localized-analytic-energy-for-doubling-measures-derivatives-at-the-local-scale-2) follows by [(15.5.1)](#equation-localized-analytic-energy-for-doubling-measures-hypotheses). Smooth analytic data follow by polynomial approximation of dilates or by uniform convergence through the needed derivatives. For the proof below all analytic data can initially be taken to extend to a larger bidisk.

<a id="part-localized-analytic-energy-for-doubling-measures-a-positive-bilinear-estimate"></a>

#### (iv) A positive bilinear estimate

For a column $F$ of uniform norm at most one and any column $P$, both analytic as above,

<a id="equation-localized-analytic-energy-for-doubling-measures-a-positive-bilinear-estimate"></a>

$$
\boxed{\quad
   \left\|\sum_L K_L*\sqrt{E_L(F) E_L(P)}\right\|_{L^2(\mu)}
                     \le C\|P\|_{L^2(\mu)} .
       \quad}
\tag{15.5.6}
$$

 The same bound holds for finite nonnegative sums of terms of this form with corresponding sums of norms.

First, for a ball $B=B(x_0,r)$, $0<r\le1$, take $N=1/r$, and the analytic scalar

$$
b_0(z,w)=\big[(1+N(1-\bar x_{0,1}z))
                       (1+N(1-\bar x_{0,2}w))\big]^{-A}
$$

 with a sufficiently large integer $A$. Then $\|b_0\|_{L^2(\mu)}^2\le C\mu(B)$ by annuli and doubling. On $B$ and $L\ge N$, its modulus at $(v/L,w/L)$ in the evaluation notation is bounded below by $C(1+v+w)^{-2A}$, by the triangle inequality. Use

$$
|b_0 DF|\le |D(b_0 F)|+|D b_0|
$$

 at those evaluations. Applying [(15.5.5)](#equation-localized-analytic-energy-for-doubling-measures-derivatives-at-the-local-scale-2) with the smaller damping $c/2$ to both functions gives

<a id="equation-localized-analytic-energy-for-doubling-measures-a-positive-bilinear-estimate-2"></a>

$$
\sum_{1/L\le r}\int_B E_L(F)w_L\,dm
                                      \le C\mu(B).
\tag{15.5.7}
$$

 For radii larger than one use the global bound and doubling.

To prove [(15.5.6)](#equation-localized-analytic-energy-for-doubling-measures-a-positive-bilinear-estimate), test a finite sum against $g\ge0$ in $L^2(\mu)$. Set

$$
G_L(x)=\sup_{r\ge1/L}\frac{1}{\mu(B(x,r))}
                                      \int_{B(x,r)}g\,d\mu .
$$

 By annuli $K_L*(g\mu)\le C w_L G_L$. Cauchy–Schwarz and [(15.5.5)](#equation-localized-analytic-energy-for-doubling-measures-derivatives-at-the-local-scale-2) reduce the assertion to

$$
\sum_L\int E_L(F)G_L^2w_L\,dm
                                      \le C\|g\|_{L^2(\mu)}^2 .
$$

 For each threshold $\alpha>0$ select disjoint balls from the family of witnessing averages $>\alpha$ for $G_L(x)>\alpha$, so that each original ball meets a selected one of at least half its radius. This is obtained greedily by dyadic radius ranges, capping radii above the torus diameter by a fixed larger radius. Each pair $(x,1/L)$ above the threshold therefore has $x$ in a fivefold expanded selected ball and $1/L$ at most the expanded radius. Apply [(15.5.7)](#equation-localized-analytic-energy-for-doubling-measures-a-positive-bilinear-estimate-2) there, then doubling and disjointness. The resulting total mass is bounded by $C\mu\{Mg>c_0\alpha\}$, where $M$ is the unrestricted centered maximal operator of $\mu$, since each point of a selected ball has an average on a doubled radius at least $c_0\alpha$. The same disjoint selection gives $\mu\{Mf>\alpha\}\le C\|f\|_1/\alpha$ for $f\ge0$. Applying it to $g\mathbf1_{g>\alpha/2}$ at level $\alpha/2$ and integrating the distribution proves $\|Mg\|_2\le C\|g\|_2$. Integration of the preceding threshold bound proves the required estimate. Monotone convergence gives [(15.5.6)](#equation-localized-analytic-energy-for-doubling-measures-a-positive-bilinear-estimate).

The weights in this lemma occur at the radial scale itself. The positive estimate pays for products of two derivatives, with one analytic factor bounded uniformly. It does not sum general first derivatives absolutely. One possibility is to separate the latter into bands orthogonal across large ratios using the spectrum of the law.

<a id="theorem-exact-pair-division-under-an-analytic-square-function-bound"></a>

### Theorem 15.5.2. Exact pair division under an analytic square function bound

We solve the weighted analytic equation for **every** right-hand side under one frequency restriction, doubling and the analytic square function bound in [Lemma 15.5.1](#lemma-localized-analytic-energy-for-doubling-measures). This includes the products of [Lemma 15.4.4](#lemma-analytic-square-functions-at-a-fixed-frequency-ratio) with one frequency ratio fixed independently of the length. The construction of the inverse operator is independent of the particular measure in the class. The result replaces the gap and low-error choices of [Proposition 16.1.4](mixed-products-in-arbitrary-length.md#proposition-second-norm-division-for-pairs-on-long-mixed-products).

<a id="part-exact-pair-division-under-an-analytic-statement"></a>

#### (i) Statement

Fix $D_0,D_1$, $0<\kappa<1/\sqrt2$, and $0<\delta<1$. Let $\mu$ be a full-support doubling probability on $\mathbb T^2$ as in [Lemma 15.5.1](#lemma-localized-analytic-energy-for-doubling-measures) with [(15.5.1)](#equation-localized-analytic-energy-for-doubling-measures-hypotheses). Require that its nonzero frequencies other than the constant lie in

<a id="equation-exact-pair-division-under-an-analytic-square-statement"></a>

$$
\mathcal C=\{(p,q):pq<0,\quad
                       \min(|p|,|q|)\ge\kappa |(p,q)|\},
\tag{15.5.8}
$$

 where the vector length is Euclidean. Put $A=A(\mathbb D^2)$ and $X_\mu=\overline A^{L^2(\mu)}$. For every $F\in A^{1\times2}$ with $\delta\le |F|\le1$ on the closed bidisk,

<a id="equation-exact-pair-division-under-an-analytic-square-statement-2"></a>

$$
\boxed{\quad M_F:X_\mu^2\longrightarrow X_\mu
        \text{ has a linear right inverse of norm }\le C .
           \quad}
\tag{15.5.9}
$$

 The constant depends only on the displayed parameters and the fixed cutoff of [(15.5.1)](#equation-localized-analytic-energy-for-doubling-measures-hypotheses). For each polynomial $h$ one can take a common algebra solution $FG=h$ with

<a id="equation-exact-pair-division-under-an-analytic-square-statement-3"></a>

$$
\|G\|_{L^2(\mu)}\le C\|h\|_{L^2(\mu)}
\tag{15.5.10}
$$

 simultaneously for the entire class. Thus [(15.5.9)](#equation-exact-pair-division-under-an-analytic-square-statement-2) also holds for any probability mixture. The same construction works on each fixed finite-dimensional polynomial space with one linear choice of $G$ and one uniform norm bound. We prove these claims by estimating the correction before analytic approximation.

<a id="part-exact-pair-division-under-an-analytic-differential-estimates-for-the-scalar"></a>

#### (ii) Differential estimates for the scalar

First use $F$ and some inverse $J$ extending analytically to a larger bidisk, and polynomial $h$. Define

$$
C_F=F^*/|F|^2,\quad D_F=(-F_2,F_1)^{\mathsf T},\quad
 u=\det(C_F,J),\quad U=h u,\qquad hJ=hC_F+U D_F .
$$

 Use the Euler derivatives $D_j$ of [Lemma 15.5.1](#lemma-localized-analytic-energy-for-doubling-measures) and their conjugates $\bar D_j=\bar z_j\bar\partial_j$. Write $W=|D(hF)|+|Dh|$ and $\Lambda=\sum_{j,k}D_j\bar D_k U$. Then

<a id="equation-exact-pair-division-under-an-analytic-square-differential-estimates-for-the-scalar"></a>

$$
|D_j\bar D_k U|\le C_\delta |DF|\,W .
\tag{15.5.11}
$$

 Indeed $\bar D_k u=-\overline{\det(F,D_kF)}/|F|^4$ by [(21.2.24)](local-cells-and-extension-metrics.md#equation-one-analytic-inverse-with-variance-control-at-the-derivative-which-is-analytic-in). The $D_j$ derivative hits only the scalar denominator. Use $|h||DF|\le W$ in the product rule.

Let $\partial_{\theta_j}$ be angular differentiation. For either chosen coordinate $l$ there is a field $a_{j,l}$ analytic in coordinate $l$, continuous on the closed bidisk, such that

<a id="equation-exact-pair-division-under-an-analytic-square-differential-estimates-for-the-scalar-2"></a>

$$
\left|\frac{1}{i}\partial_{\theta_j} U-a_{j,l}\right|
                                                 \le C_\delta W .
\tag{15.5.12}
$$

 To see this take a bounded continuous disk inverse $Y$ of $F$ analytic in $l$ by disk corona and a finite partition of unity in the other variable. Set

$$
a_{j,l}=h\{\det(J,D_j J)+\det(J,Y)(D_j F)(J+Y)\}
                              +(D_j h)\det(Y,J).
$$

 The expression in braces differs from $D_j u$ by at most $C_\delta|D_j F|$ by the algebraic identity [(21.2.24)](local-cells-and-extension-metrics.md#equation-one-analytic-inverse-with-variance-control-at-the-derivative-which-is-analytic-in) with direction $D_j$. It differentiates no part of $Y$, including when $j\ne l$. Also $u-\det(Y,J)=\det(C_F,Y)$ is bounded. Subtract $\bar D_j U=h\bar D_j u$ to obtain [(15.5.12)](#equation-exact-pair-division-under-an-analytic-square-differential-estimates-for-the-scalar-2). Dependence of the fields on $J$ is permitted. All the errors are independent of its norm.

<a id="part-exact-pair-division-under-an-analytic-sum-the-radial-remainders-before-taking-norms"></a>

#### (iii) Sum the radial remainders before taking norms

For $s\ge0$ let $U_s=U_{s,s}$ on the torus with the radial evaluation of [Lemma 15.5.1](#lemma-localized-analytic-energy-for-doubling-measures). A hat denotes a Fourier coefficient at $\xi=(p,q)$ and $d=p+q$ in the next formulas. Then

$$
\widehat U_s''-d^2\widehat U_s=4\widehat\Lambda_s .
$$

 Put $S_d(t)=\sinh(dt)/d$, with value $t$ at zero. For $t>0$

$$
\widehat U_0=\cosh(dt)\widehat U_t-S_d(t)\widehat U'_t
                       +4\int_0^t S_d(s)\widehat\Lambda_s\,ds.
$$

 Average in $t$ with $\psi_L(t)=L\psi(Lt)$, where $\psi\ge0$ is smooth of integral one supported in $(1,2)$, and integrate the middle term by parts. Write $\eta(r)=\int_r^\infty\psi(v)\,dv$. Use a smooth even radial cutoff $\chi$, one on the Euclidean half-unit ball and zero for $|\xi|\ge1$, and set $\phi(\xi)=\chi(\xi/2)-\chi(\xi)$. The $\phi(\xi/L)$ over dyadic $L\ge1$ sum to one at nonzero integer frequencies. The boundary value, modulo constants, is therefore

<a id="equation-exact-pair-division-under-an-analytic-square-sum-the-radial-remainders-before-taking"></a>

$$
U_0\equiv \sum_L B_L + E,\qquad
 \widehat B_L=\phi(\xi/L)
        \int [2\psi_L(t)\cosh(dt)+\psi_L'(t) S_d(t)]\widehat U_t\,dt ,
\tag{15.5.13}
$$

 where $E$ is obtained by integrating $4s\Lambda_s$ for $0<s<2$ after applying the multiplier

<a id="equation-exact-pair-division-under-an-analytic-square-sum-the-radial-remainders-before-taking-2"></a>

$$
\frac{S_d(s)}s
           \left[\chi(\xi)\eta(s)+
                      \sum_L \phi(\xi/L)\eta(Ls)\right].
\tag{15.5.14}
$$

 At $\xi=0$ we added a constant Fourier mode, which is analytic. In particular no projection on the sign of $d$ occurs.

The bracket telescopes into a bounded number of smooth cutoffs $\chi(\xi/(2L))$ with coefficients $\eta(Ls)-\eta(2Ls)$, supported in $1/2\le Ls\le2$. The other factor is smooth in $s\xi$ on their support. On $1/(2J)<s\le1/J$, dyadic $J\ge1$, the kernel is bounded by $C K_J$ with the exponent of [Lemma 15.5.1](#lemma-localized-analytic-energy-for-doubling-measures). The interval $1<s<2$ can use $J=1$. Thus [(15.5.11)](#equation-exact-pair-division-under-an-analytic-square-differential-estimates-for-the-scalar), Cauchy–Schwarz on each interval and [(15.5.6)](#equation-localized-analytic-energy-for-doubling-measures-a-positive-bilinear-estimate) give

<a id="equation-exact-pair-division-under-an-analytic-square-sum-the-radial-remainders-before-taking-3"></a>

$$
\|E\|_{L^2(\mu)}
                    \le C_\delta C_{D_0,D_1}
                \left(\|hF\|_{L^2(\mu)}+\|h\|_{L^2(\mu)}\right).
\tag{15.5.15}
$$

 Indeed the pointwise bound is $C_\delta$ times the sum of the left expressions in [(15.5.6)](#equation-localized-analytic-energy-for-doubling-measures-a-positive-bilinear-estimate) with $P=hF,h$ and the first term of [(15.5.4)](#equation-localized-analytic-energy-for-doubling-measures-derivatives-at-the-local-scale). Estimating the radial remainders before summing their multipliers would repeat the same low-frequency energy at many scales.

<a id="part-exact-pair-division-under-an-analytic-terms-near-the-two-mixed-cones"></a>

#### (iv) Terms near the two mixed cones

Choose a smooth angular cutoff $\sigma$, homogeneous of degree zero off the origin, equal to one on an open conical neighborhood of [(15.5.8)](#equation-exact-pair-division-under-an-analytic-square-statement), supported where $pq<0$ and both magnitudes are at least $(\kappa/2)|\xi|$. Split $B_L=B_L^{\rm mix}+B_L^{\rm rem}$ by $\sigma$ and $1-\sigma$. On the first support with $p>0,q<0$, the identity [(16.1.11)](mixed-products-in-arbitrary-length.md#equation-boundary-discrepancy-under-analytic-levi-control-the-mixed-remainder) is

$$
\widehat U_t=4\int_t^\infty\int_t^\infty
        e^{-p(x-t)+q(y-t)}
                 \widehat{(D_1\bar D_2 U)_{x,y}}\,dx\,dy .
$$

 Use $D_2\bar D_1$ in the opposite quadrant. This follows by integrating the two first order Fourier equations toward infinity. The signs are fixed on each support. The coefficient of $\widehat U_t$ in [(15.5.13)](#equation-exact-pair-division-under-an-analytic-square-sum-the-radial-remainders-before-taking), times the angular cutoff and damping above, has a convolution kernel bounded by

$$
C L e^{-c L(x+y)} K_L
                      \qquad(1\le Lt\le2,\ x,y\ge t).
$$

 Indeed in the scaled frequencies all derivatives through any fixed order have the same bound without $K_L$, absorbing powers of $L(x+y)$ in the exponential and using the two lower frequency bounds. This gives the kernel bound by scaling and periodization. After integration in $t$, [(15.5.11)](#equation-exact-pair-division-under-an-analytic-square-differential-estimates-for-the-scalar) yields

<a id="equation-exact-pair-division-under-an-analytic-square-terms-near-the-two-mixed-cones"></a>

$$
|B_L^{\rm mix}|
       \le C_\delta C_\kappa K_L*
          \left(\sqrt{E_L(F)E_L(hF)}+\sqrt{E_L(F)E_L(h)}\right),
\tag{15.5.16}
$$

 where in [(15.5.4)](#equation-localized-analytic-energy-for-doubling-measures-derivatives-at-the-local-scale) the damping is chosen sufficiently small depending on $\kappa$. In fact $Lx,Ly\ge1$ and the area element supplies $L^{-2}$. Apply [(15.5.6)](#equation-localized-analytic-energy-for-doubling-measures-a-positive-bilinear-estimate) to bound the sum of these terms even in absolute value.

<a id="part-exact-pair-division-under-an-analytic-the-remaining-bands"></a>

#### (v) The remaining bands

Use a smooth angular partition of the remaining support into pieces each having a chosen coordinate $j$ of fixed sign and $|\xi_j|\ge c|\xi|$. In [(15.5.13)](#equation-exact-pair-division-under-an-analytic-square-sum-the-radial-remainders-before-taking) recover the band on each piece by applying the multiplier divided by $\xi_j$ to $\partial_{\theta_j}U_t/i$. When the chosen sign is negative, subtract $a_{j,j}$ of [(15.5.12)](#equation-exact-pair-division-under-an-analytic-square-differential-estimates-for-the-scalar-2) inside this derivative expression. It gives zero under the multiplier. When the sign is positive, subtract $a_{j,l}$ for the other coordinate $l$. Its contribution is analytic in both coordinates since the chosen index is positive. Thus after both changes the resulting $C_L$ agrees with $B_L^{\rm rem}$ modulo analytic polynomials, with unchanged support restrictions.

The kernels after division by $\xi_j$ are bounded by $C K_L$ on $1\le Lt\le2$. By [(15.5.12)](#equation-exact-pair-division-under-an-analytic-square-differential-estimates-for-the-scalar-2), a change of variable $v=Lt$ and Cauchy–Schwarz,

$$
|C_L|^2\le C K_L*(E_L(hF)+E_L(h)).
$$

 Since $K_L*\mu\le C w_L$, [(15.5.5)](#equation-localized-analytic-energy-for-doubling-measures-derivatives-at-the-local-scale-2) gives

<a id="equation-exact-pair-division-under-an-analytic-square-the-remaining-bands"></a>

$$
\sum_L\|C_L\|_{L^2(\mu)}^2
                                   \le C\|h\|_{L^2(\mu)}^2 .
\tag{15.5.17}
$$

 The closed frequency directions used here have positive distance from [(15.5.8)](#equation-exact-pair-division-under-an-analytic-square-statement). If $L/J$ is larger than a fixed constant the differences between the $C_L,C_J$ supports are nonzero and remain outside [(15.5.8)](#equation-exact-pair-division-under-an-analytic-square-statement), by compactness of the unit circle of directions and the annular bounds. Therefore these polynomials are orthogonal under $\mu$. Finite overlap and [(15.5.17)](#equation-exact-pair-division-under-an-analytic-square-the-remaining-bands) bound the sum.

<a id="part-exact-pair-division-under-an-analytic-exact-solutions-and-uniformity"></a>

#### (vi) Exact solutions and uniformity

Let $Q=E+\sum_L(B_L^{\rm mix}+C_L)$. We have proved $\|Q\|_{L^2(\mu)}\le C\|h\|_{L^2(\mu)}$. In this construction the fields $Y$ and cutoffs are independent of the measure. For the current smooth data all sums converge uniformly. Indeed [(15.5.4)](#equation-localized-analytic-energy-for-doubling-measures-derivatives-at-the-local-scale) gives $E_L(P)=O_P(L^{-2})$ for these fixed analytic functions, giving $O(L^{-2})$ terms in [(15.5.15)](#equation-exact-pair-division-under-an-analytic-square-sum-the-radial-remainders-before-taking-3)–[(15.5.16)](#equation-exact-pair-division-under-an-analytic-square-terms-near-the-two-mixed-cones) and $O(L^{-1})$ for $C_L$ in supremum norm, summable dyadically. The original $B_L$ also sum uniformly by smoothness of $U$, or the same angular derivative argument without the subtraction. The Fourier identities give $H=U_0-Q\in A$, by uniform approximation of continuous functions with nonnegative quadrant spectrum by product Fejér means. Now

$$
G=hJ-D_F H=h C_F+D_F Q
$$

 is an algebra column solving $FG=h$ with [(15.5.10)](#equation-exact-pair-division-under-an-analytic-square-statement-3). This uses a linear construction in $h$. Neither $J$ nor the analytic subtraction is estimated separately in a uniform norm.

For general $F$ take an individual algebra inverse $J^0$, and dilate $F,J^0$ together until $\|J^0\|_\infty\|F_\lambda-F\|_\infty\le1$. Apply the smooth construction and use

$$
G=G_\lambda+J^0(F_\lambda-F)G_\lambda .
$$

 This at most doubles the cost and the dilation may be fixed independently of $h,\mu$. By density the bounded linear map on polynomials extends to $X_\mu$. This proves all the assertions, with a common map on polynomials also for mixtures. Uniformity for the products of [Lemma 15.4.4](#lemma-analytic-square-functions-at-a-fixed-frequency-ratio) follows by [(15.5.2)](#equation-localized-analytic-energy-for-doubling-measures-hypotheses-2), [(15.4.20)](#equation-analytic-square-functions-at-a-fixed-frequency-removing-the-factors-near-each-band) and their frequency signs.

The spectral exclusion in [Theorem 15.5.2(v)](#part-exact-pair-division-under-an-analytic-the-remaining-bands) and the choice of one common neighborhood in [Theorem 15.5.2(iv)](#part-exact-pair-division-under-an-analytic-terms-near-the-two-mixed-cones) use the positive margin $\kappa$. The constants are not proved uniform as it tends to zero. We have not shown [(15.5.1)](#equation-localized-analytic-energy-for-doubling-measures-hypotheses) for every doubling measure with [(15.5.8)](#equation-exact-pair-division-under-an-analytic-square-statement). The scalar derivative identity in [Theorem 15.5.2(ii)](#part-exact-pair-division-under-an-analytic-differential-estimates-for-the-scalar) uses length two. A separate question is how to obtain the analogous estimates for the earlier degrees of the exterior complex when the row has more generators.

<a id="proposition-the-top-exterior-equation-on-mixed-cone-measures"></a>

### Proposition 15.5.3. The top exterior equation on mixed cone measures

A direct check of [Theorem 15.5.2](#theorem-exact-pair-division-under-an-analytic-square-function-bound) removes the length restriction for a particular exterior equation. We use precisely the class of measures in [(15.5.8)](#equation-exact-pair-division-under-an-analytic-square-statement)–[(15.5.10)](#equation-exact-pair-division-under-an-analytic-square-statement-3), including [(15.5.1)](#equation-localized-analytic-energy-for-doubling-measures-hypotheses) and doubling. This generalizes the last conclusion of [Proposition 14.3.3](angular-interpolation.md#proposition-the-angular-column-quotient-for-doubling-laws) to this class.

<a id="part-the-top-exterior-equation-on-mixed-statement"></a>

#### (i) Statement

Let $m\ge2,\ F\in A^{1\times m},\ \delta\le |F|\le1$ on the closed bidisk. Use the Hilbert exterior powers of $\mathbb C^m$, write $d=\iota_F$, and identify the top power with scalars in the standard oriented basis. For any $K\in X_\mu(\wedge^{m-2})$ with $dK=0$,

<a id="equation-the-top-exterior-equation-on-mixed-cone-statement"></a>

$$
\boxed{\quad
        dG=K,\qquad G\in X_\mu(\wedge^{m-1}),\qquad
                       \|G\|_{L^2(\mu)}\le C\|K\|_{L^2(\mu)}
       \quad}
\tag{15.5.18}
$$

 is solvable. The constant may also depend on $m$. For closed $K\in A(\wedge^{m-2})$ there is a common algebra solution with the estimate for all these measures. A mixture is therefore allowed. The case $m=2$ is the original scalar right-hand side. For $m>2$ we do not prove $dG=h$ for scalar $h$.

<a id="part-the-top-exterior-equation-on-mixed-top-degree-removes-the-dependence-on-the-large-inverse"></a>

#### (ii) Top degree removes the dependence on the large inverse

First assume $F,K$ and an inverse $J$ extend to a larger bidisk, with the same identities. Write $C=F^*/|F|^2,\ N=d|_{\wedge^m}$, and put $H=J\wedge K,\ U=C\wedge H$. Then $dH=K$ and

<a id="equation-the-top-exterior-equation-on-mixed-cone-top-degree-removes-the-dependence-on"></a>

$$
H=C\wedge K+N U,\qquad
              U-Y\wedge H=C\wedge Y\wedge K
\tag{15.5.19}
$$

 for any inverse $Y$. The first follows by contracting $C\wedge H$ and the second by contracting $C\wedge Y\wedge H=0$. This also checks the signs for $m=2$.

Use the Euler derivatives in [Theorem 15.5.2](#theorem-exact-pair-division-under-an-analytic-square-function-bound). Since $d\bar D_k C=0$, contracting $(\bar D_k C)\wedge U=0$ gives $(\bar D_k C)\wedge N U=0$. Hence

<a id="equation-the-top-exterior-equation-on-mixed-cone-top-degree-removes-the-dependence-on-2"></a>

$$
\bar D_k U=(\bar D_k C)\wedge C\wedge K,\qquad
       |D_j\bar D_k U|\le C_\delta |DF|\big(|D K|+|D F||K|\big).
\tag{15.5.20}
$$

 Indeed differentiating the rational formula gives $|D_j\bar D_k C|\le C_\delta|D_j F||D_k F|$. These estimates do not use a norm of $J$.

For either choice of analytic coordinate $l$, use a bounded inverse $Y$ analytic in that coordinate. A field with the required analyticity in [(15.5.12)](#equation-exact-pair-division-under-an-analytic-square-differential-estimates-for-the-scalar-2) is

$$
a_{j,l}=Y\wedge D_j H-(D_j F\,Y)\,Y\wedge H .
$$

 In fact $Y\wedge N$ is identity on the top degree and $Y\wedge(D_j N)=(D_j F\,Y)I$ there. Differentiating the first equation in [(15.5.19)](#equation-the-top-exterior-equation-on-mixed-cone-top-degree-removes-the-dependence-on),

$$
a_{j,l}=D_j U+Y\wedge D_j(C\wedge K)
                                +(D_j F\,Y)(U-Y\wedge H).
$$

 Use [(15.5.19)](#equation-the-top-exterior-equation-on-mixed-cone-top-degree-removes-the-dependence-on)–[(15.5.20)](#equation-the-top-exterior-equation-on-mixed-cone-top-degree-removes-the-dependence-on-2) to get the angular derivative estimate [(15.5.12)](#equation-exact-pair-division-under-an-analytic-square-differential-estimates-for-the-scalar-2) with

$$
W=|DK|+|D(F\otimes K)|
$$

 and an adjusted constant, since $|DF||K|\le W$. The same $W$ suffices in [(15.5.11)](#equation-exact-pair-division-under-an-analytic-square-differential-estimates-for-the-scalar). There is no derivative of $Y$. The calculation takes place at the point of evaluation. It is the exterior version of the scalar identity [(14.3.17)](angular-interpolation.md#equation-the-angular-column-quotient-for-doubling-laws-a-derivative-of-the-scalar-input-2).

Apply [Theorem 15.5.2(iii)](#part-exact-pair-division-under-an-analytic-sum-the-radial-remainders-before-taking-norms)–[Theorem 15.5.2(vi)](#part-exact-pair-division-under-an-analytic-exact-solutions-and-uniformity) with these estimates and the analytic columns $K,F\otimes K$ in place of $h,hF$. It gives a continuous top-degree $Q$ on the torus with $U-Q\in A(\wedge^m)$ and $\|Q\|_{L^2(\mu)}\le C\|K\|_{L^2(\mu)}$. The common algebra solution is $H-N(U-Q)=C\wedge K+N Q$.

<a id="part-the-top-exterior-equation-on-mixed-exactness-after-approximation"></a>

#### (iii) Exactness after approximation

For general algebra $F,K$, let $J$ be any fixed algebra inverse. Apply the smooth proof to simultaneous dilations by $\lambda<1$ of $F,K,J$ to obtain $G_\lambda$, and define

$$
G=G_\lambda+J\wedge(K-d G_\lambda).
$$

 The expression in parentheses is closed, so $dG=K$. Its norm in any of the second norms is at most $\|K-K_\lambda\|_\infty+\|F-F_\lambda\|_\infty\|G_\lambda\|_{L^2(\mu)}$. If $K\ne0$, then $\inf_\mu\|K\|_{L^2(\mu)}>0$ for this fixed continuous $K$ by the common doubling bound and a ball where its norm is positive. Thus one can choose a single sufficiently close dilation to ensure [(15.5.18)](#equation-the-top-exterior-equation-on-mixed-cone-statement) with a fixed slack factor even after multiplication by $J$. For zero take zero.

Finally for general closed $K$ in $X_\mu$ or for a mixture, approximate by algebra columns $K_i$ and use $d(J\wedge K_i)$ to stay in the closed subspace. These converge to $K$. A weak limit of a bounded subsequence of the corresponding solutions proves [(15.5.18)](#equation-the-top-exterior-equation-on-mixed-cone-statement). The solution of minimum Hilbert norm supplies a linear right inverse on the indicated closed subspace.

At lower exterior degrees $(\bar D_k C)\wedge U$ need not vanish. The additional term in [(15.5.20)](#equation-the-top-exterior-equation-on-mixed-cone-top-degree-removes-the-dependence-on-2) is an exterior contraction of a field containing the initial inverse. Estimating that field by its size would lose uniformity. One possible test is to retain the contraction until after the analytic projection and examine its commutator with the local Fourier cutoffs.

<a id="lemma-an-injectivity-lemma-for-transverse-fourier-supports"></a>

### Lemma 15.5.4. An injectivity lemma for transverse Fourier supports

We work on the plane, for testing [(15.5.1)](#equation-localized-analytic-energy-for-doubling-measures-hypotheses) by rescaling. The key issue is that an analytic distribution need not be a function at any boundary point. Full support of a measure alone would not justify canceling it in a distributional equation. We use both Fourier signs and give the continuation argument.

<a id="part-an-injectivity-lemma-for-transverse-fourier-statement-and-conventions"></a>

#### (i) Statement and conventions

Let $Q=[0,\infty)^2$. Fix $0<\kappa<1/\sqrt2$ and put

$$
C_+=\{\xi:\ \xi_1\ge\kappa|\xi|,\ -\xi_2\ge\kappa|\xi|\},
       \qquad C_-=-C_+,\qquad C=C_+\cup C_- .
$$

 For tempered distributions $P,\nu$ on $\mathbb R^2$ suppose

$$
\operatorname{supp}\widehat P\subset Q,\qquad
   \operatorname{supp}\widehat\nu\subset C,\qquad
   \nu\text{ is real and }\operatorname{supp}\nu=\mathbb R^2 .
$$

 The product $P\nu$ here is defined by convolution of their Fourier transforms. Then

<a id="equation-an-injectivity-lemma-for-transverse-fourier-supports-statement-and-conventions"></a>

$$
\boxed{\quad P\nu=0\ \Longrightarrow\ P=0.\quad}
\tag{15.5.21}
$$

 Positivity and doubling are not needed for this lemma. We use the Fourier convention in which $e^{ix\cdot\xi}$ has transform the unit point mass at $\xi$.

Here are details about the distribution operations used below. By compactness and $Q\cap(-C)=\{0\}$,

<a id="equation-an-injectivity-lemma-for-transverse-fourier-supports-statement-and-conventions-2"></a>

$$
|\xi+\eta|\ge c_\kappa(|\xi|+|\eta|)
                         \quad(\xi\in Q,\ \eta\in C).
\tag{15.5.22}
$$

 Thus to pair the convolution against a Schwartz function $b$, pair the tensor product against $b(\xi+\eta)$ times a smooth cutoff equal to one near $Q\times C$, supported outside a fixed ball only where [(15.5.22)](#equation-an-injectivity-lemma-for-transverse-fourier-supports-statement-and-conventions-2) holds with half the constant. One may take a homogeneous angular cutoff there. This is a Schwartz test and the result is independent of the cutoff. In particular the product agrees with ordinary multiplication for finite exponential sums $P$. With these fixed support restrictions the product passes to limits in tempered distributions for sequences converging weakly and bounded by common Schwartz seminorms. Indeed tensor products then converge on separated tests with common seminorm bounds on the full space, by applying the two bounds in succession. Finite sums of separated tests approximate each Schwartz test, first by smooth compact cutoff and then by the Fourier series on a larger box multiplied by separate smooth cutoffs. This also explains why both signs must be bounded away from the axes in [(15.5.22)](#equation-an-injectivity-lemma-for-transverse-fourier-supports-statement-and-conventions-2).

For a distribution $V$ with Fourier support in one of the closed convex cones $Q,C_+,C_-$, write its holomorphic representative on the tube

$$
\{Z:\ \Im Z\cdot \xi>0\text{ for every nonzero }\xi
                                      \text{ in that cone}\}
$$

 as $\langle\widehat V(\xi),e^{i Z\cdot\xi}\rangle$. Use a smooth cutoff equal to one near the cone and vanishing at large radii outside a slightly larger cone where there is still strict exponential damping, locally uniformly in the tube. This defines a holomorphic function by differentiation on Schwartz tests. It has distributional boundary $V$ along every fixed interior direction by damping the Fourier test and taking the limit, using the cutoff and Schwartz decay. Hence it cannot vanish identically for $V\ne0$. On overlaps, products of representatives agree with the representative of the convolution product whenever the sum support is in the asserted cone and the direction is strictly positive on both original cones. Indeed the exponential on $\xi+\eta$ factors and decays in both variables there. These facts also follow by smooth compact spectral truncations.

<a id="part-an-injectivity-lemma-for-transverse-fourier-two-analytic-continuations"></a>

#### (ii) Two analytic continuations

Write $\nu=H_++H_-$, with $H_-=\overline{H_+}$ and Fourier supports in $C_+,C_-$, respectively. To split at zero take a smooth homogeneous degree-zero cutoff off zero equal to one near the first cone and zero near the second. In pairing $\widehat\nu$ against the cutoff times a test, first subtract from the test its Taylor polynomial at zero through order $k$ times a bump equal to one near zero. Choose $k$ larger than a finite order bound for $\widehat\nu$ in the unit ball. The cutoff product then extends with the required derivatives zero at the origin and can be tested by approximation. This produces a tempered extension supported in $C_+$, agreeing with the desired piece away from zero. Take its reflected conjugate for the other piece. Split the residual at frequency zero equally between the two, which preserves the symmetry.

Assume $P\nu=0,\ P\ne0$. Put

$$
A=P H_+=-P H_- .
$$

 The first expression has Fourier support in the half-space $\xi_1\ge0$ and the second in $\xi_2\ge0$. Consequently $A$ has support in Fourier space in $Q$. Use the same symbols for holomorphic representatives. On the upper product tube $\Im z,\Im w>0$ define a meromorphic function $B=A/P$. It agrees with $H_+$ on the overlap with its tube and with $-H_-$ on the other overlap. These equalities are meromorphic identities, following from the product rule in [Lemma 15.5.4(i)](#part-an-injectivity-lemma-for-transverse-fourier-statement-and-conventions). The tubes of $C_+$ and $C_-$ are disjoint. On the lower product tube put

$$
B(z,w)=-\overline{B(\bar z,\bar w)} .
$$

 Since $H_-=\overline{H_+}$ on the real plane in distribution sense, this agrees with the mixed tubes. The resulting meromorphic function is defined on all of

$$
\mathbb C^2\setminus\mathbb R^2 .
$$

 Indeed if the imaginary parts have opposite signs, or just one is zero and the other nonzero, one of the mixed tubes applies. The positive angle margin is used at the axes.

<a id="part-an-injectivity-lemma-for-transverse-fourier-extension-across-a-real-open-set"></a>

#### (iii) Extension across a real open set

We give a disk argument to show that $B$ extends holomorphically near some nonempty open part of the real plane. In the coordinates

$$
z=x_0+t,\qquad w=y_0+u+i t^2
$$

 with $x_0,y_0$ real, the missing set is

<a id="equation-an-injectivity-lemma-for-transverse-fourier-supports-extension-across-a-real-open-set"></a>

$$
t\text{ real},\qquad \Im u=-t^2 .
\tag{15.5.23}
$$

 On the slice $u=0$, choose $x_0,y_0$ so that neither of the denominators used for $B$ in the upper and lower product tubes vanishes identically on any component of its part of this slice. Indeed the upper region in $t$ is $\Im t>0,\ \Re(t^2)>0$ and the lower region is $\Im t<0,\ \Re(t^2)<0$. Pick one fixed $t$ in each of the finitely many sectors, of modulus less than $1/4$. For that $t$ the translated denominator is a nonzero real analytic function of the two real translations, by holomorphic uniqueness on an open totally real rectangle. Finitely many open dense conditions can be met together.

Avoiding the countable sets of absolute radii of their isolated zeros, take $1/2<r<1$. On $|t|=r,u=0$, the product formulas where both imaginary parts have the same strict sign and the mixed tubes everywhere else give holomorphic germs. By compactness there is an annulus about $|t|=r$ and $|u|<b$ on which $B$ in these coordinates is holomorphic. Write $B_0(t,u)$ for it. For $u=i\epsilon,\ 0<\epsilon<b$ sufficiently small, this function on the annulus extends meromorphically through the $t$-disk by the already constructed $B$, since [(15.5.23)](#equation-an-injectivity-lemma-for-transverse-fourier-supports-extension-across-a-real-open-set) is absent. To check restriction of denominators, the regions of equal strict signs now have $\Im t>0,\ (\Im t)^2<(\Re t)^2+\epsilon$, or $\Im t<0,\ (\Im t)^2>(\Re t)^2+\epsilon$. Each is connected inside the disk and contains a previously selected point with denominator still nonzero. Hence the slice has only isolated poles and finitely many inside the circle, using holomorphy on the annulus.

Consider holomorphic functions of $u$

$$
b_j(u)=\frac{1}{2\pi i}\int_{|t|=r} t^j B_0(t,u)\,dt,
                                \qquad j\ge0 .
$$

 For each of the preceding $i\epsilon$, the Hankel matrix $(b_{j+k})_{j,k\ge0}$ has finite rank: multiplying by the polynomial killing all the poles makes all nonnegative moments vanish and gives a constant-coefficient recurrence at that parameter. On an uncountable subset of the interval the rank has a common finite upper bound. All minors one size higher vanish identically on $|u|<b$, by the one-variable identity theorem. Thus there is a polynomial $Q_0(t,u)$ in $t$ with holomorphic coefficients in $u$, not identically zero, whose multiplication kills all the moments for all $u$. Explicitly, take a largest minor not identically zero and add one further column. Use that minor and its column replacements as coefficients on these columns, with the Cramer signs. Vanishing of each extended minor gives the relation in every row. For rank zero take $Q_0=1$.

The negative Laurent coefficients of $Q_0 B_0$ in $t$ now vanish. Its remaining series extends holomorphically to $|t|<r,\ |u|<b$, by Cauchy estimates on the circle. Division by $Q_0$ gives a meromorphic extension agreeing with $B$ wherever originally defined in this box. Indeed the overlap off [(15.5.23)](#equation-an-injectivity-lemma-for-transverse-fourier-supports-extension-across-a-real-open-set) is connected, since each $t$-disk with $u$ fixed loses at most two points and meets the annulus. Some nonempty real open patch in the original coordinates here avoids the zeros of $Q_0$, again by uniqueness on real rectangles.

On that patch the boundary values of $H_+$ and $-H_-$ are the same holomorphic trace, by the meromorphic identities and [Lemma 15.5.4(i)](#part-an-injectivity-lemma-for-transverse-fourier-statement-and-conventions). Thus $\nu=H_++H_-$ vanishes on the patch, contradicting full support. This proves [(15.5.21)](#equation-an-injectivity-lemma-for-transverse-fourier-supports-statement-and-conventions).

<a id="part-an-injectivity-lemma-for-transverse-fourier-mean-zero-averages-on-transverse-scales"></a>

#### (iv) Mean-zero averages on transverse scales

Without full support one can take length measure on $x=y$, with Fourier support on the opposite diagonal, and $P=e^{ix}-e^{iy}$. Without transversality, even the distributional product used in [(15.5.21)](#equation-an-injectivity-lemma-for-transverse-fourier-supports-statement-and-conventions) may have no canonical definition via proper convolution. The present lemma says nothing quantitative yet. For a failed [(15.5.1)](#equation-localized-analytic-energy-for-doubling-measures-hypotheses), one needs a rescaling with nonzero analytic band, uniformly tempered control and vanishing product modulo a constant multiple of the measure. Small total norm alone need not be small compared with one selected band. The intended additional tests are localized mean-zero averages against the measure at every dyadic scale.

<a id="theorem-the-analytic-square-function-for-doubling-cone-laws"></a>

### Theorem 15.5.5. The analytic square function for doubling cone laws

We use [Lemma 15.5.4](#lemma-an-injectivity-lemma-for-transverse-fourier-supports). The square function assumption in [Theorem 15.5.2](#theorem-exact-pair-division-under-an-analytic-square-function-bound)–[Proposition 15.5.3](#proposition-the-top-exterior-equation-on-mixed-cone-measures) follows from the other hypotheses. We localize both in scale and position, using cancellation relative to the actual measure before rescaling. No uniform lower bound on an individual dyadic band's share of the square function is assumed.

<a id="part-the-analytic-square-function-for-doubling-statement-and-normalization"></a>

#### (i) Statement and normalization

Use $D_0,\kappa,\mu$ of [Lemma 15.5.1](#lemma-localized-analytic-energy-for-doubling-measures)–[Theorem 15.5.2](#theorem-exact-pair-division-under-an-analytic-square-function-bound), assuming full support doubling and [(15.5.8)](#equation-exact-pair-division-under-an-analytic-square-statement), with no [(15.5.1)](#equation-localized-analytic-energy-for-doubling-measures-hypotheses) assumption. For the fixed dyadic analytic cutoffs $T_L$ of [Lemma 15.4.4](#lemma-analytic-square-functions-at-a-fixed-frequency-ratio) and all analytic polynomials $P$,

<a id="equation-the-analytic-square-function-for-doubling-cone-statement-and-normalization"></a>

$$
\boxed{\quad
       |P(0,0)|^2+\sum_L \|T_L P\|_{L^2(\mu)}^2
               \asymp_{D_0,\kappa}\|P\|_{L^2(\mu)}^2 .
          \quad}
\tag{15.5.24}
$$

 The constant term is evaluation at the center of the bidisk. By [(15.5.3)](#equation-localized-analytic-energy-for-doubling-measures-estimates-for-band-limited-functions) this proves [(15.5.1)](#equation-localized-analytic-energy-for-doubling-measures-hypotheses). It suffices to treat scalar polynomials and to sum components afterwards. Analytic bands of sufficiently different scales are orthogonal since their frequency differences are outside [(15.5.8)](#equation-exact-pair-division-under-an-analytic-square-statement), as in [Lemma 15.4.4(i)](#part-analytic-square-functions-at-a-fixed-setup-and-claim). Constants are orthogonal to all positive analytic degrees. Hence the upper bound on the right in [(15.5.24)](#equation-the-analytic-square-function-for-doubling-cone-statement-and-normalization) follows by summing the partition. We prove the other bound by contradiction.

Suppose there exist laws $\mu_i$ and polynomials $f_i$, with constant removed, such that

<a id="equation-the-analytic-square-function-for-doubling-cone-statement-and-normalization-2"></a>

$$
\sum_L\int |T_L f_i|^2d\mu_i=1,\qquad
                            \|f_i\|_{L^2(\mu_i)}\longrightarrow0 .
\tag{15.5.25}
$$

 We may require the least active scale to tend to infinity. Replace $f_i$ by $f_i(z^q,w^q)$ for $q=2^i$, and the law by the law of uniform independent choices of the two $q$-th roots of its coordinates. The spectrum restriction and both quantities in [(15.5.25)](#equation-the-analytic-square-function-for-doubling-cone-statement-and-normalization-2) are unchanged, with bands relabeled $L\mapsto qL$. At distances $r\le1/q$ the lifted ball mass is $q^{-2}$ times the original ball mass at radius $qr$. For $1/q\le r\le\pi$ the mass is comparable to $r^2$, by counting grid points for $r\ge 4\pi/q$ and using the uniform lower bound on original radius-one masses and the grid upper bound in the intervening range. Thus the new doubling constant is controlled independently of $i$.

<a id="part-the-analytic-square-function-for-doubling-centered-tests-of-the-small-total-function"></a>

#### (ii) Centered tests of the small total function

Write $m_L(x)=\mu(B(x,1/L))$, using maximum angular distance. For $\phi\in C_c^\infty(\mathbb R^2)$ use

$$
\phi_{x,L}(y)=\sum_{k\in\mathbb Z^2}
                              \phi(L(y-x+2\pi k))
$$

 in angles. Fix $\phi_0\ge0$ of this class at least one on the unit square $[-1,1]^2$. Define

$$
\begin{aligned}
  D_{\phi,L}f(x)=\frac{1}{m_L(x)}\int
       \left[\phi_{x,L}(y)-
           \frac{\int\phi_{x,L}\,d\mu}{\int(\phi_0)_{x,L}\,d\mu}
                                  (\phi_0)_{x,L}(y)\right] f(y)\,d\mu(y).
 \end{aligned}
$$

 For each fixed $\phi$,

<a id="equation-the-analytic-square-function-for-doubling-cone-centered-tests-of-the-small-total"></a>

$$
\sum_L\|D_{\phi,L} f\|_{L^2(\mu)}^2
                            \le C_{\phi,D_0}\|f\|_{L^2(\mu)}^2 .
\tag{15.5.26}
$$

 Indeed the kernels $K_L(x,y)$ have integral zero in $y$, support $d(x,y)\le C_\phi/L$, magnitude at most $C/m_L(x)$, and first derivatives in $y$ bounded by $CL/m_L(x)$. Constants may also depend on $\phi_0$. For $L\ge J$, in $D_{\phi,L}D_{\phi,J}^*$ subtract $\overline{K_J(y,x)}$ from $\overline{K_J(y,z)}$ in the integral in $z$. The resulting kernel has support $d(x,y)\le C/J$ and magnitude at most $C(J/L)/m_J(y)$. Doubling bounds its two absolute integrals by $C J/L$. Taking adjoints covers the other order. Apply these estimates to the block matrix of the operator times its adjoint for finite families of scales. The dyadic row and column sums are bounded, proving [(15.5.26)](#equation-the-analytic-square-function-for-doubling-cone-centered-tests-of-the-small-total).

<a id="part-the-analytic-square-function-for-doubling-a-simultaneous-selection"></a>

#### (iii) A simultaneous selection

Write $f_J=T_J f$ temporarily. For a sufficiently large fixed $a$ take

$$
M_J f(x)=\sup_y\frac{|f_J(y)|}{(1+Jd(x,y))^a}.
$$

 Then

<a id="equation-the-analytic-square-function-for-doubling-cone-a-simultaneous-selection"></a>

$$
\int |M_J f|^2d\mu\le C\int |f_J|^2d\mu .
\tag{15.5.27}
$$

 To see this reproduce $f_J$ by a smooth band cutoff as in [(15.5.3)](#equation-localized-analytic-energy-for-doubling-measures-estimates-for-band-limited-functions). Cauchy–Schwarz yields $|f_J(y)|^2\le C\int J^2(1+Jd(y,v))^{-2a}|f_J(v)|^2 dm(v)$. Divide by the squared denominator, use the triangle inequality in multiplicative form and integrate in $x$. The resulting weight is bounded by $Cw_J$ by annuli. Use [(15.5.3)](#equation-localized-analytic-energy-for-doubling-measures-estimates-for-band-limited-functions). The same reproducing formula, differentiated, gives

$$
|\nabla f_J(y)|\le C J M_J f(x)(1+Jd(x,y))^a .
$$

Choose countably many smooth compactly supported tests $\phi_j$ dense in the test function topology on increasing compact sets. For example use countable smooth approximations on boxes by finite trigonometric sums times cutoffs. Pick positive numbers $\lambda_j$ so the weighted sum of their constants in [(15.5.26)](#equation-the-analytic-square-function-for-doubling-cone-centered-tests-of-the-small-total) is finite. With $f=f_i,\ \mu=\mu_i$ define on the product of dyadic scales (counting measure) and positions (law $\mu_i$)

$$
\begin{aligned}
       A(L,x)&=|f_L(x)|^2,\\
       B(L,x)&=\sum_{k\in\mathbb Z}(1+|k|)^{-4}
                                       (M_{2^k L} f(x))^2,\\
       E(L,x)&=\sum_j\lambda_j |D_{\phi_j,L} f(x)|^2,
 \end{aligned}
$$

 omitting scales below one. Their integrals are $1,\ O(1),\ o(1)$ by [(15.5.25)](#equation-the-analytic-square-function-for-doubling-cone-statement-and-normalization-2)–[(15.5.27)](#equation-the-analytic-square-function-for-doubling-cone-a-simultaneous-selection). With respect to the probability having density $A$, the expectations of $B/A,E/A$ are at most the respective integral bounds. Hence there are $L_i,x_i$ with $\alpha_i=f_{L_i}(x_i)\ne0$ and

<a id="equation-the-analytic-square-function-for-doubling-cone-a-simultaneous-selection-2"></a>

$$
B(L_i,x_i)\le C|\alpha_i|^2,\qquad
                     E(L_i,x_i)=o(|\alpha_i|^2).
\tag{15.5.28}
$$

 This uses no lower bound on $|\alpha_i|$. We have $L_i\to\infty$ by [Theorem 15.5.5(i)](#part-the-analytic-square-function-for-doubling-statement-and-normalization).

<a id="part-the-analytic-square-function-for-doubling-limits-on-the-tangent-plane"></a>

#### (iv) Limits on the tangent plane

Extend each $\mu_i$ periodically to the plane by copying its mass in each fundamental domain, counting points on boundaries just once. Translate by $-x_i$, dilate by $L_i$, and divide by $m_{L_i}(x_i)$, obtaining $\nu_i$. These locally finite measures have uniformly bounded polynomial growth on centered balls of radii at least one. For radii up to $\pi L_i$ this follows from doubling, and beyond use a covering by period squares and $1/m_{L_i}(x_i)\le C L_i^{C}$. Every fixed nonempty ball has a positive uniform lower bound for all sufficiently large $i$, by comparing the unit ball at the origin to that ball using doubling. Therefore after a subsequence the measures converge on compactly supported continuous tests, and as tempered distributions, to a positive measure $\nu$ of full support. For the lower bound on the limit use a continuous test supported in the given ball and equal to one on a smaller ball. Their Fourier supports lie in $C$ of [Lemma 15.5.4](#lemma-an-injectivity-lemma-for-transverse-fourier-supports) by [(15.5.8)](#equation-exact-pair-division-under-an-analytic-square-statement) and the rescaled lattice Fourier series, so the same holds for $\nu$.

In angles define

$$
P_i(y)=\frac{1}{\alpha_i}
       \left[f_i(x_i+y/L_i)
                    -\sum_{J<L_i}(T_J f_i)(x_i)\right].
$$

 These finite exponential sums have Fourier support in $Q$ of [Lemma 15.5.4](#lemma-an-injectivity-lemma-for-transverse-fourier-supports). We give the bounds ensuring tempered compactness. For $J=2^k L_i,\ k<0$, each rescaled term after subtraction of its value at zero has modulus at most

$$
C 2^k (1+|k|)^2 |y|(1+2^k |y|)^a
$$

 by [(15.5.28)](#equation-the-analytic-square-function-for-doubling-cone-a-simultaneous-selection-2) and the differentiated estimate after [(15.5.27)](#equation-the-analytic-square-function-for-doubling-cone-a-simultaneous-selection). Thus their sum has uniform polynomial growth. For $k\ge0$ the term has size at most $C(1+k)^2(1+2^k|y|)^a$, with Fourier support on an annulus of radii comparable to $2^k$. Pairing against a Schwartz function gains $2^{-2b k}$ with any fixed integer $b$: first invert the multiplier $|\xi/2^k|^{2b}$ on that annulus by a smooth scaled cutoff, and put $(-\Delta)^b$ on the test. The inverse cutoff convolution preserves the indicated growth bound up to a fixed factor, by its rapidly decreasing scaled kernel. Taking $2b>a+2$ gives a common Schwartz seminorm bound for the full sum. Thus a subsequence converges weakly in tempered distributions to $P$, by a countable dense family and these bounds.

Use the compactly supported smooth extension of $T_1$ in [Lemma 15.4.4](#lemma-analytic-square-functions-at-a-fixed-frequency-ratio) applied to the plane frequencies. Point evaluation after this cutoff is a Schwartz test, and

<a id="equation-the-analytic-square-function-for-doubling-cone-limits-on-the-tangent-plane"></a>

$$
(T_1 P_i)(0)=1 .
\tag{15.5.29}
$$

 Indeed the subtracted constants are killed and the original band at $L_i$ has value $\alpha_i$. Consequently $P$ has Fourier support in $Q$ and is nonconstant.

<a id="part-the-analytic-square-function-for-doubling-the-product-identity-and-conclusion"></a>

#### (v) The product identity and conclusion

At finite $i$ the product $P_i\nu_i$ is ordinary multiplication. By the uniform seminorm bounds, [(15.5.22)](#equation-an-injectivity-lemma-for-transverse-fourier-supports-statement-and-conventions-2) and [Lemma 15.5.4(i)](#part-an-injectivity-lemma-for-transverse-fourier-statement-and-conventions), it converges in tempered distributions to $P\nu$. For each of the selected tests [(15.5.28)](#equation-the-analytic-square-function-for-doubling-cone-a-simultaneous-selection-2) gives

$$
\langle P_i\nu_i,\phi_j\rangle
        -\frac{\langle\nu_i,\phi_j\rangle}{\langle\nu_i,\phi_0\rangle}
                         \langle P_i\nu_i,\phi_0\rangle=o(1).
$$

 This follows exactly by the periodic definition and cancellation of the subtracted constants. The denominator is at least one. Passage to the limit and density show that $P\nu=c\nu$ for one complex constant $c$. Apply [(15.5.21)](#equation-an-injectivity-lemma-for-transverse-fourier-supports-statement-and-conventions) to $P-c$. It must vanish, which contradicts [(15.5.29)](#equation-the-analytic-square-function-for-doubling-cone-limits-on-the-tangent-plane). This proves [(15.5.24)](#equation-the-analytic-square-function-for-doubling-cone-statement-and-normalization).

Thus for **every** full-support doubling law with [(15.5.8)](#equation-exact-pair-division-under-an-analytic-square-statement), [Theorem 15.5.2](#theorem-exact-pair-division-under-an-analytic-square-function-bound) gives [(15.5.9)](#equation-exact-pair-division-under-an-analytic-square-statement-2)–[(15.5.10)](#equation-exact-pair-division-under-an-analytic-square-statement-3) for pairs, and [Proposition 15.5.3](#proposition-the-top-exterior-equation-on-mixed-cone-measures) gives [(15.5.18)](#equation-the-top-exterior-equation-on-mixed-cone-statement) for any row length. The compactness argument supplies no explicit dependence on $\kappa,D_0$. The proof uses doubling to control both the integrals of the suprema in [(15.5.27)](#equation-the-analytic-square-function-for-doubling-cone-a-simultaneous-selection) and full support after rescaling. In particular it gives no estimate uniform in narrow approximations to graph-supported laws. One possibility is to separate the cost of losing full support from the freedom in choosing the analytic correction on such laws.

<a id="proposition-finite-local-tests-for-square-functions-without-doubling"></a>

### Proposition 15.5.6. Finite local tests for square functions without doubling

We keep the Fourier support [(15.5.8)](#equation-exact-pair-division-under-an-analytic-square-statement) and remove all regularity requirements on the measure in a square function estimate with an additional term. This term uses only those bands and positions failing one of finitely many relative mass tests. The list is uniform over the laws once the angle and the schedule of mass thresholds are fixed. The proof is nonconstructive.

<a id="part-finite-local-tests-for-square-functions-statement"></a>

#### (i) Statement

Fix $0<\kappa<1/\sqrt2$ and $a>2$. Use dyadic $L\ge1$, maximum angular distance, and set

$$
K_{L,a}(x)=L^2(1+L d(x,1))^{-a},\quad
       W_L=K_{L,a}*\mu,\qquad n_L=L^{-2}W_L .
$$

 Here $\mu$ is any torus probability with nonconstant frequencies in [(15.5.8)](#equation-exact-pair-division-under-an-analytic-square-statement). In angular coordinates let $\mu^{\rm per}$ be its periodic lift to the plane, assigning to each fundamental domain the torus mass, with boundary points counted once. Let $B_j$ be an enumeration of all bounded open squares with rational centers and rational positive radii on $\mathbb R^2$, and choose **any** numbers $\epsilon_j>0$. For each integer $s$ define

$$
E_L(s)=\left\{x:\ \exists j\le s,\quad
       \mu^{\rm per}(x+L^{-1} B_j)<\epsilon_j n_L(x)\right\}.
$$

 There exist finite $s,C$ depending only on these choices, $\kappa,a$, and the analytic cutoff of [Lemma 15.4.4](#lemma-analytic-square-functions-at-a-fixed-frequency-ratio), such that

<a id="equation-finite-local-tests-for-square-functions-without-statement"></a>

$$
\boxed{\quad
    \sum_L\int |T_L f|^2 W_L\,dm
     \le C\left[\|f\|_{L^2(\mu)}^2+
                  \sum_L\int_{E_L(s)} |T_L f|^2 W_L\,dm\right]
           \quad}
\tag{15.5.30}
$$

 for every analytic polynomial $f$. The statement gives no explicit maximum index $s$. Thresholds may be taken as small as desired in advance, with changes to $s,C$. For example one can make every test pass for laws in a given full-support doubling class if $a$ exceeds its doubling growth exponent, by annuli and comparison of balls. The estimate also holds for columns and data smooth through a larger bidisk by summation and rapid convergence. Neither direction of [(15.5.3)](#equation-localized-analytic-energy-for-doubling-measures-estimates-for-band-limited-functions) is assumed here.

<a id="part-finite-local-tests-for-square-functions-relative-tests-for-the-small-function"></a>

#### (ii) Relative tests for the small function

Use the periodized test notation $\phi_{x,L}$ and $\phi_0$ of [Theorem 15.5.5(ii)](#part-the-analytic-square-function-for-doubling-centered-tests-of-the-small-total-function). For any smooth compactly supported $\phi$ put

$$
R_{\phi,L} f(x)=\frac{1}{n_L(x)^2}
         \int\left[
          \phi_{x,L}(y)\int(\phi_0)_{x,L}\,d\mu
          -(\phi_0)_{x,L}(y)\int\phi_{x,L}\,d\mu
                  \right] f(y)\,d\mu(y).
$$

 The second reference average may vanish. We claim

<a id="equation-finite-local-tests-for-square-functions-without-relative-tests-for-the-small-function"></a>

$$
\sum_L\int |R_{\phi,L} f|^2 W_L\,dm
                       \le C_{\phi,a}\|f\|_{L^2(\mu)}^2.
\tag{15.5.31}
$$

 The kernels relative to $\mu$ have integral zero, support at distance $O_\phi(1/L)$ and absolute bounds $C_\phi/n_L(x)$, with one derivative in the input variable costing a further $L$. Indeed every fixed multiple of the scale has mass at most $C_\phi n_L$. The same is true for the periodic repetitions within the fixed test supports, including small $L$. As in [(15.5.26)](#equation-the-analytic-square-function-for-doubling-cone-centered-tests-of-the-small-total), the block $R_{\phi,L}R_{\phi,J}^*$ for $L\ge J$ has kernel relative to $W_J\,dm$ bounded by

$$
C_\phi (J/L)\frac{J^2}{W_J(y)}
                               \mathbf1_{d(x,y)\le C_\phi/J}.
$$

 The integral in $y$ against $W_J\,dm$ is $O_\phi(J/L)$. For the integral in $x$ against $W_L\,dm$ use

<a id="equation-finite-local-tests-for-square-functions-without-relative-tests-for-the-small-function-2"></a>

$$
K_{J,a}*W_L\le C_a W_J \qquad(L\ge J).
\tag{15.5.32}
$$

 Indeed $K_{J,a}*K_{L,a}\le C_a K_{J,a}$. For distance $\le1/J$ use the larger-scale spatial supremum $J^2$ and the first norm of the other kernel. At larger distances split according to which of the two distances is at least half the given distance, using $a>2$. This proves the second integral bound. Block summation proves [(15.5.31)](#equation-finite-local-tests-for-square-functions-without-relative-tests-for-the-small-function). The ordinary supremum estimate [(15.5.27)](#equation-the-analytic-square-function-for-doubling-cone-a-simultaneous-selection) with $W_J\,dm$ on both sides follows by its same proof and [(15.5.32)](#equation-finite-local-tests-for-square-functions-without-relative-tests-for-the-small-function-2), without any doubling requirement.

<a id="part-finite-local-tests-for-square-functions-contradiction-and-rescaling"></a>

#### (iii) Contradiction and rescaling

If [(15.5.30)](#equation-finite-local-tests-for-square-functions-without-statement) fails, let $s=i\to\infty$ and choose polynomials $f_i$ and laws $\mu_i$ with left side one and both terms in brackets tending to zero. Use $A,B$ in [(15.5.28)](#equation-the-analytic-square-function-for-doubling-cone-a-simultaneous-selection-2) with product reference measure now $W_L(x)dm(x)$ at scale $L$. For the error $E$ of that selection use the sum with $R_{\phi_j,L}$ instead of $D_{\phi_j,L}$. The smooth tests here are a countable dense family as in [Theorem 15.5.5](#theorem-the-analytic-square-function-for-doubling-cone-laws), separate from the squares in the statement. Equations [(15.5.31)](#equation-finite-local-tests-for-square-functions-without-relative-tests-for-the-small-function)–[(15.5.32)](#equation-finite-local-tests-for-square-functions-without-relative-tests-for-the-small-function-2) give the same bounds. The probability of $x\in E_L(i)$ under the density $A$ tends to zero, hence the simultaneous selection [(15.5.28)](#equation-the-analytic-square-function-for-doubling-cone-a-simultaneous-selection-2) can impose $x_i\notin E_{L_i}(i)$ as well.

Use $\nu_i$ as in [Theorem 15.5.5(iv)](#part-the-analytic-square-function-for-doubling-limits-on-the-tangent-plane), normalized by $n_{L_i}(x_i)$, and the same $P_i$, subtracting also the original constant coefficient of $f_i$ if nonzero. The rescaled measures have

$$
\nu_i(B(0,R))\le C(1+R)^{a+2}
$$

 for all $R$, directly from the kernel definition and the number of period copies. Every fixed $B_j$ has mass at least $\epsilon_j$ for all $i\ge j$. Thus every weak limit on compactly supported tests has full support, by using smaller squares with closure in any prescribed open set. In this proof $L_i$ need not tend to infinity. The periodic lifts are defined on the whole plane even at bounded scales. The tempered estimates for $P_i$ in [Theorem 15.5.5(iv)](#part-the-analytic-square-function-for-doubling-limits-on-the-tangent-plane) use only the pointwise supremum bounds of the selection, so they hold unchanged. In particular $(T_1 P)(0)=1$ in the limit.

The kernel in [(15.5.31)](#equation-finite-local-tests-for-square-functions-without-relative-tests-for-the-small-function) gives for each fixed smooth test from the dense list

$$
\langle P_i\nu_i,\phi\rangle\langle\nu_i,\phi_0\rangle
       -\langle P_i\nu_i,\phi_0\rangle\langle\nu_i,\phi\rangle
                   \longrightarrow0 .
$$

 Here both normalized integrals use precisely $n_{L_i}(x_i)$. As in [Theorem 15.5.5(v)](#part-the-analytic-square-function-for-doubling-the-product-identity-and-conclusion), transversality allows passage to products, and the limit has $\langle\nu,\phi_0\rangle>0$. Thus $(P-c)\nu=0$ for a constant $c$, contradicting [(15.5.21)](#equation-an-injectivity-lemma-for-transverse-fourier-supports-statement-and-conventions). This proves [(15.5.30)](#equation-finite-local-tests-for-square-functions-without-statement).

In applying this to the exact division problem, the unbounded contribution at a failing box for a bounded function can be replaced by the mass of the box, using the uniform first norm of the band kernel. Controlling the **second norm** of the sum of the positive terms in [(15.5.15)](#equation-exact-pair-division-under-an-analytic-square-sum-the-radial-remainders-before-taking-3) and [(15.5.16)](#equation-exact-pair-division-under-an-analytic-square-terms-near-the-two-mixed-cones) still requires localization across scales.

<a id="proposition-a-second-moment-cost-for-exceptional-mixed-scales"></a>

### Proposition 15.5.7. A second moment cost for exceptional mixed scales

We derive a sufficient condition for uniform second-norm inversion of pairs on arbitrary probabilities with the mixed Fourier support [(15.5.8)](#equation-exact-pair-division-under-an-analytic-square-statement). This uses the finite tests in [Proposition 15.5.6](#proposition-finite-local-tests-for-square-functions-without-doubling) and keeps a second moment of the number of failed tests, smoothed over the natural boxes. The measure need not be doubling. The right-hand side for the inversion estimate here is one.

<a id="part-a-second-moment-cost-for-exceptional-result"></a>

#### (i) Result

Fix $a>2,\ \kappa$, the squares and thresholds of [Proposition 15.5.6](#proposition-finite-local-tests-for-square-functions-without-doubling), and take $s$ supplied by [(15.5.30)](#equation-finite-local-tests-for-square-functions-without-statement). Let $E_L=E_L(s)$ there and put

$$
B(x)=\sum_L (K_{L,a}*\mathbf1_{E_L})(x),
                  \qquad b_\mu=\|B\|_{L^2(\mu)} .
$$

 The convolutions against the indicators use Haar. For every algebra pair with $0<\delta\le|F|\le1$ on the closed bidisk one has

<a id="equation-a-second-moment-cost-for-exceptional-mixed-result"></a>

$$
\boxed{\quad FG=1,\quad G\in A^2,\qquad
                      \|G\|_{L^2(\mu)}\le C_\delta(1+b_\mu).
                \quad}
\tag{15.5.33}
$$

 The constant may depend also on the parameters in [(15.5.30)](#equation-finite-local-tests-for-square-functions-without-statement). The same $G$ can be used for all these laws, with their respective costs. The statement is informative for $b_\mu<\infty$. In particular it includes mixtures when the squared costs are integrable. We do not claim a uniform operator estimate on the entire space $X_\mu$ with just this error term.

Use $W_L=K_{L,a}*\mu$. For a scalar or finite column $P$, analytic through the closed bidisk and bounded by one, let $e_J=E_J(P)$ of [(15.5.4)](#equation-localized-analytic-energy-for-doubling-measures-derivatives-at-the-local-scale), using $J$ as scale. In the remainder we distinguish $e_J$ from the exceptional set $E_J$. Allow any fixed damping $c>0$ in that formula and its stated fixed changes of integration limits. Cauchy estimates give

<a id="equation-a-second-moment-cost-for-exceptional-mixed-result-2"></a>

$$
0\le e_J\le C,\qquad
              \sum_J\int e_J W_J\,dm\le C(1+\|B\|_{L^1(\mu)}).
\tag{15.5.34}
$$

 In detail, the proof of [(15.5.5)](#equation-localized-analytic-energy-for-doubling-measures-derivatives-at-the-local-scale-2) bounds the left energy by the square sum on the left of [(15.5.30)](#equation-finite-local-tests-for-square-functions-without-statement). Indeed $W_J$ has the required spatial and scale ratios by the explicit kernels, and $\int |V|^2 W_L\,dm\le C\int |V|^2 W_J\,dm$ for $L\ge J$ and trigonometric degree $O(J)$, by a smooth reproducing kernel and [(15.5.32)](#equation-finite-local-tests-for-square-functions-without-relative-tests-for-the-small-function-2). The reverse estimate in [(15.5.3)](#equation-localized-analytic-energy-for-doubling-measures-estimates-for-band-limited-functions) is unnecessary. The band multipliers applied to bounded $P$ have uniformly bounded supremum norm by their first kernel norms. Apply [(15.5.30)](#equation-finite-local-tests-for-square-functions-without-statement) and Fubini.

For a fixed $b>a$ we will need

<a id="equation-a-second-moment-cost-for-exceptional-mixed-result-3"></a>

$$
\boxed{\quad
            \left\|\sum_J K_{J,b}* e_J\right\|_{L^2(\mu)}
                            \le C(1+b_\mu).
                \quad}
\tag{15.5.35}
$$

 A first moment bound such as [(15.5.34)](#equation-a-second-moment-cost-for-exceptional-mixed-result-2) alone would not prove this.

<a id="part-a-second-moment-cost-for-exceptional-localization-on-one-ball"></a>

#### (ii) Localization on one ball

Use a fixed $b'>b$. For every dyadic $N\ge1$ and $y\in\mathbb T^2$,

<a id="equation-a-second-moment-cost-for-exceptional-mixed-localization-on-one-ball"></a>

$$
N^2 \sum_{J\ge N}\int_{d(x,y)\le1/N} e_J(x)W_J(x)\,dm(x)
        \le C\big[W_N(y)+K_{N,b'}*(B\mu)(y)\big].
\tag{15.5.36}
$$

 Take the analytic peak $p$ of [Lemma 15.5.1(iv)](#part-localized-analytic-energy-for-doubling-measures-a-positive-bilinear-estimate) centered at $y$, with parameter $N$ and a large exponent $A$. The lower bound at the needed radial evaluations on the ball and the inequality $|p DP|\le |D(pP)|+|Dp|$ reduce the left side to the global energies of $pP,p$ with damping halved, times $CN^2$. Bound them as in [(15.5.34)](#equation-a-second-moment-cost-for-exceptional-mixed-result-2) but retain the original exceptional terms in [(15.5.30)](#equation-finite-local-tests-for-square-functions-without-statement). For either $V=pP,p$, the ordinary term $N^2\int |V|^2d\mu$ costs $C W_N(y)$. We claim for $H>a+2$ fixed and $A$ sufficiently large,

<a id="equation-a-second-moment-cost-for-exceptional-mixed-localization-on-one-ball-2"></a>

$$
N^2 |T_J V(x)|^2
                    \le C\min(1,J/N)^H K_{N,b'}(x-y).
\tag{15.5.37}
$$

 Here differences denote angular differences. Evaluate $V$ first at the common radius $e^{-1/J}$, compensating in $T_J$ by the smooth multiplier $\exp((p_1+p_2)/J)$ on the band, where $p_1,p_2$ are frequency coordinates. The new kernel still has arbitrary rapid decay at scale $J$. The evaluated peak costs $C(1+N/J+N d(x,y))^{-A}$ by its explicit denominators. Its decay envelope at an integration point relative to the one at $x$ costs at most $C(1+Jd)^A$ with $d$ the displacement, since $N/(1+N/J)\le J$. Integrating with a sufficiently high kernel order and choosing $2A\ge b'+H$ proves [(15.5.37)](#equation-a-second-moment-cost-for-exceptional-mixed-localization-on-one-ball-2).

For $J<N$ the bound [(15.5.37)](#equation-a-second-moment-cost-for-exceptional-mixed-localization-on-one-ball-2), integrated even off the exceptional set, costs at most $C(J/N)^H W_J(y)$ by [(15.5.32)](#equation-finite-local-tests-for-square-functions-without-relative-tests-for-the-small-function-2). Use $W_J\le (N/J)^{a-2}W_N$ and sum. For $J\ge N$, insert $W_J(x)=\int K_{J,a}(x-v)\,d\mu(v)$. Divide into two regions:

- If $1+N d(y,v)\le2(1+N d(y,x))$, then $K_{N,b'}(x-y)\le C K_{N,b'}(v-y)$. Integrating over $x\in E_J$ and summing gives at most $C K_{N,b'}*(B\mu)(y)$.

- Otherwise $d(x,v)\ge (1+N d(y,v))/(2N)$, so

  $$
  K_{J,a}(x-v)\le C(N/J)^{a-2}K_{N,a}(v-y).
  $$

   Drop the exceptional restriction and use the first norm of $K_{N,b'}$. The sum costs at most $C W_N(y)$.

This proves [(15.5.36)](#equation-a-second-moment-cost-for-exceptional-mixed-localization-on-one-ball). The second region is where using a simple spatial weight ratio on the exceptional term could have lost a nonsummable factor.

<a id="part-a-second-moment-cost-for-exceptional-summation"></a>

#### (iii) Summation

The ball estimate implies for every dyadic $L$

<a id="equation-a-second-moment-cost-for-exceptional-mixed-summation"></a>

$$
\sum_{J\ge L}\int K_{L,b}(x-y)e_J(x)W_J(x)\,dm(x)
        \le C\big[ W_L(y)+K_{L,b}*(B\mu)(y)\big].
\tag{15.5.38}
$$

 Indeed majorize $K_{L,b}$ by a constant times the sum of $(N/L)^{b-2}N^2\mathbf1_{d\le1/N}$ for dyadic $1\le N\le L$, enlarging the $N=1$ ball to the whole torus. For that one term [(15.5.34)](#equation-a-second-moment-cost-for-exceptional-mixed-result-2) gives [(15.5.36)](#equation-a-second-moment-cost-for-exceptional-mixed-localization-on-one-ball) with this enlargement since both kernels at scale one have a positive lower bound. Use [(15.5.36)](#equation-a-second-moment-cost-for-exceptional-mixed-localization-on-one-ball), enlarge the inner range to $J\ge N$, and sum. One has

$$
\sum_{N\le L}(N/L)^{b-2} W_N\le C W_L,\qquad
   \sum_{N\le L}(N/L)^{b-2} K_{N,b'}\le C K_{L,b}.
$$

 The first follows from the scale ratio since $b>a$, the second by dividing the sum at the reciprocal distance and using $b'>b$.

Put $V_L=K_{L,b}* e_L$, and take a finite sum $V=\sum_L V_L$. By nonnegativity

$$
\int V^2 d\mu\le2\sum_L\int e_L(y)
               \sum_{J\ge L}\int K_{L,b}(x-y)V_J(x)\,d\mu(x)\,dm(y)
$$

 where the outer sum is restricted to the chosen scales. Write $V_J(x)$ as an integral in $v$. If $1+L d(y,v)\le2(1+L d(y,x))$, replace $K_{L,b}(x-y)$ by $C K_{L,b}(v-y)$, and integrate $K_{J,b}(x-v)$ against $\mu$, at cost $\le W_J(v)$. The inner sum here costs at most the right side of [(15.5.38)](#equation-a-second-moment-cost-for-exceptional-mixed-summation). On the other region $K_{J,b}(x-v)\le C(L/J)^{b-2}K_{L,b}(v-y)$. Use $e_J\le C$, integrate in $v$ and sum to bound this part by $C W_L(y)$. Hence

$$
\|V\|_{L^2(\mu)}^2
       \le C\sum_L\int e_L W_L\,dm+C\int V B\,d\mu
       \le C(1+b_\mu)+C b_\mu\|V\|_{L^2(\mu)}.
$$

 This proves [(15.5.35)](#equation-a-second-moment-cost-for-exceptional-mixed-result-3) by monotone convergence, independent of the selected truncation.

<a id="part-a-second-moment-cost-for-exceptional-applying-the-signed-band-construction"></a>

#### (iv) Applying the signed-band construction

Use [Theorem 15.5.2](#theorem-exact-pair-division-under-an-analytic-square-function-bound) with $h=1$ and smooth data. In [(15.5.15)](#equation-exact-pair-division-under-an-analytic-square-sum-the-radial-remainders-before-taking-3)–[(15.5.16)](#equation-exact-pair-division-under-an-analytic-square-terms-near-the-two-mixed-cones) all positive errors are now bounded by $C K_{L,b}* e_L$ per scale, $P=F$. Thus [(15.5.35)](#equation-a-second-moment-cost-for-exceptional-mixed-result-3) controls their sum. For [(15.5.17)](#equation-exact-pair-division-under-an-analytic-square-the-remaining-bands) the pointwise bounds give after integration a constant times $\sum_L\int e_L W_L$ since $K_{L,b}\le K_{L,a}$. Use [(15.5.34)](#equation-a-second-moment-cost-for-exceptional-mixed-result-2) and the unchanged orthogonality by [(15.5.8)](#equation-exact-pair-division-under-an-analytic-square-statement). The algebra column was constructed independently of the law in [Theorem 15.5.2](#theorem-exact-pair-division-under-an-analytic-square-function-bound) and the same dilation correction works. This proves [(15.5.33)](#equation-a-second-moment-cost-for-exceptional-mixed-result).

Although the constants are qualitative, the hypothesis allows the measured cost to be small on the average despite many exceptional locations. For graph-supported laws [(15.5.30)](#equation-finite-local-tests-for-square-functions-without-statement) can charge every scale, with $b_\mu=\infty$, including cases where a disk inverse suffices. To use such laws one needs a different comparison or control of the actual fields at exceptional scales. The argument here does not pass directly to [(15.5.9)](#equation-exact-pair-division-under-an-analytic-square-statement-2) with arbitrary right-hand side, since [(15.5.34)](#equation-a-second-moment-cost-for-exceptional-mixed-result-2) used a supremum bound on $P$.

<a id="proposition-exponential-integrability-on-doubling-mixed-cone-laws"></a>

### Proposition 15.5.8. Exponential integrability on doubling mixed cone laws

Consider pairs. We obtain one exact inverse with uniform exponential estimates on each full-support doubling class with mixed Fourier margin. The scalar coefficient in the kernel direction, before the final dilation correction, has bounded mean oscillation with respect to each such law. No uniform bound for its means on small balls is asserted.

<a id="part-exponential-integrability-on-doubling-mixed-cone-statement-and-the-choice-common-to-all-margins"></a>

#### (i) Statement and the choice common to all margins

Fix $0<\delta<1$. For every algebra pair $F$ with $\delta\le |F|\le1$ on the closed bidisk there exists a single algebra inverse $G$ such that for all $D_0,\kappa$ of [Theorem 15.5.5](#theorem-the-analytic-square-function-for-doubling-cone-laws)

<a id="equation-exponential-integrability-on-doubling-mixed-cone-laws-statement-and-the-choice-common-to"></a>

$$
\boxed{\quad
      \sup_{\mu}\int \exp(c_{\delta,D_0,\kappa}|G|)\,d\mu
                             \le C_{\delta,D_0,\kappa}.
          \quad}
\tag{15.5.39}
$$

 Here $\mu$ ranges over full-support probabilities of doubling constant $\le D_0$ satisfying [(15.5.8)](#equation-exact-pair-division-under-an-analytic-square-statement). The positive constants depend also on the fixed smooth cutoffs. They do not use the particular law or the row. In particular $\|G\|_{L^p(\mu)}\le C_{\delta,D_0,\kappa}p$ for every $p\ge1$. A single choice works for all $\kappa>0$, without asserting that the bounds are uniform in $\kappa$.

Use the smooth construction in [Theorem 15.5.2](#theorem-exact-pair-division-under-an-analytic-square-function-bound) with $h=1$. In [Theorem 15.5.2(v)](#part-exact-pair-division-under-an-analytic-the-remaining-bands) there first fix a smooth partition on the **whole** circle of directions, with each piece having one signed coordinate bounded away from zero as described there. Then multiply it by $1-\sigma$. In fact the resulting scalar $Q$ of [Theorem 15.5.2(vi)](#part-exact-pair-division-under-an-analytic-exact-solutions-and-uniformity) is independent of the choice of $\sigma$ in [Theorem 15.5.2(iv)](#part-exact-pair-division-under-an-analytic-terms-near-the-two-mixed-cones). Before discarding analytic polynomials one just adds back the two bands in [(15.5.13)](#equation-exact-pair-division-under-an-analytic-square-sum-the-radial-remainders-before-taking). Every nonzero discarded coefficient has both indices nonnegative, and there $1-\sigma=1$. Thus only the estimates depend on the margin. The disk fields and partitions can be fixed without specifying any measure or class.

<a id="part-exponential-integrability-on-doubling-mixed-cone-a-local-mean-estimate"></a>

#### (ii) A local mean estimate

We claim, for this scalar $Q$,

<a id="equation-exponential-integrability-on-doubling-mixed-cone-laws-a-local-mean-estimate"></a>

$$
\int |Q|d\mu\le C,\qquad
       \sup_B\inf_{c_B\in\mathbb C}
          \frac1{\mu(B)}\int_B |Q-c_B|\,d\mu\le C,
\tag{15.5.40}
$$

 with the dependence in [(15.5.39)](#equation-exponential-integrability-on-doubling-mixed-cone-laws-statement-and-the-choice-common-to) and angular balls $B$. The first follows from [(15.5.15)](#equation-exact-pair-division-under-an-analytic-square-sum-the-radial-remainders-before-taking-3)–[(15.5.17)](#equation-exact-pair-division-under-an-analytic-square-the-remaining-bands) by [(15.5.24)](#equation-the-analytic-square-function-for-doubling-cone-statement-and-normalization). For the second decompose $Q$ as in [Theorem 15.5.2](#theorem-exact-pair-division-under-an-analytic-square-function-bound), combining [(15.5.14)](#equation-exact-pair-division-under-an-analytic-square-sum-the-radial-remainders-before-taking-2) for $1/(2L)<s\le1/L$ with the scale $L$ (also $1<s\le2$ at $L=1$). Write $Q=\sum_L (A_L+C_L)$ where $A_L$ consists of that integral and $B_L^{\rm mix}$, and $C_L$ is the remaining corrected band of [Theorem 15.5.2(v)](#part-exact-pair-division-under-an-analytic-the-remaining-bands) there. With $e_L=E_L(F)$ of [(15.5.4)](#equation-localized-analytic-energy-for-doubling-measures-derivatives-at-the-local-scale), and sufficiently large $b$ as in [Lemma 15.5.1](#lemma-localized-analytic-energy-for-doubling-measures),

<a id="equation-exponential-integrability-on-doubling-mixed-cone-laws-a-local-mean-estimate-2"></a>

$$
|A_L|+|C_L|^2\le C K_{L,b}*e_L,\qquad
                      e_L\le C .
\tag{15.5.41}
$$

 This follows from [(15.5.11)](#equation-exact-pair-division-under-an-analytic-square-differential-estimates-for-the-scalar), [(15.5.14)](#equation-exact-pair-division-under-an-analytic-square-sum-the-radial-remainders-before-taking-2)–[(15.5.17)](#equation-exact-pair-division-under-an-analytic-square-the-remaining-bands) and Cauchy's derivative estimates. The two summands have absolute degrees $\le C L$. Hence their first angular derivatives are $O(L)$ by a differentiated smooth reproducing kernel. The $C_L$ have the additional annular support away from [(15.5.8)](#equation-exact-pair-division-under-an-analytic-square-statement).

Take $B=B(y,r)$ with $0<r\le1$, and $N$ dyadic with $1/N\le r<2/N$. The terms with $L<N$ change by $O(1)$ in sum on $B$, by the derivative estimates, so use their summed value at $y$ as $c_B$. To bound the remaining terms choose a nonnegative trigonometric polynomial $V$ of degrees $O(N)$, with $V\ge1$ on $B$, and $V(x)\le C_M(1+N d(x,y))^{-M}$ for a fixed sufficiently large $M$ in terms of doubling. Such polynomials are given by powers of products of centered Fejér kernels of order comparable to $N/4$ divided by their maxima and multiplied by a constant, taking a constant function for bounded $N$. For $L\ge N$, increasing $b$ if needed,

$$
K_{L,b}*(V\mu)(x)
           \le C(1+N d(x,y))^{-M} w_L(x)
$$

 by the triangle inequality and annular integration against the doubling law, with $w_L$ of [Lemma 15.5.1](#lemma-localized-analytic-energy-for-doubling-measures). By [(15.5.7)](#equation-localized-analytic-energy-for-doubling-measures-a-positive-bilinear-estimate-2) for $F$, summing over expanding balls about $y$ and using doubling yields

<a id="equation-exponential-integrability-on-doubling-mixed-cone-laws-a-local-mean-estimate-3"></a>

$$
\sum_{L\ge N}\int V(|A_L|+|C_L|^2)d\mu\le C\mu(B).
\tag{15.5.42}
$$

 Indeed on radius $2^j/N$ the scale restriction in [(15.5.7)](#equation-localized-analytic-energy-for-doubling-measures-a-positive-bilinear-estimate-2) includes every $L\ge N$, and the decay $2^{-jM}$ absorbs the growth of the ball masses.

The $C_L$ with $L\ge N$ remain orthogonal for sufficiently large scale ratios under $V\mu$. If $L\gg J\ge N$, the difference of frequencies belongs to the high band perturbed by $O(J)$, and the additional shifts from $V$ cost $O(N)$. For a uniform sufficiently large ratio all such shifts still avoid the origin and [(15.5.8)](#equation-exact-pair-division-under-an-analytic-square-statement), by the angular margin of this band. Thus [(15.5.42)](#equation-exponential-integrability-on-doubling-mixed-cone-laws-a-local-mean-estimate-3) and finite overlap give

$$
\int_B\left|\sum_{L\ge N}C_L\right|^2d\mu
                               \le C\mu(B).
$$

 Together with the absolute first norm bound for the other pieces, this proves [(15.5.40)](#equation-exponential-integrability-on-doubling-mixed-cone-laws-a-local-mean-estimate). Larger balls use the first estimate in [(15.5.40)](#equation-exponential-integrability-on-doubling-mixed-cone-laws-a-local-mean-estimate) and doubling.

<a id="part-exponential-integrability-on-doubling-mixed-cone-exponential-estimate"></a>

#### (iii) Exponential estimate

For clarity one can deduce exponential integrability directly on the dyadic subcubes of a torus fundamental square. Their masses and those of comparable centered balls are comparable by doubling, and the parent-to-child mass ratio is bounded by $C_{D_0}$. The coordinate marginals are Haar by [(15.5.8)](#equation-exact-pair-division-under-an-analytic-square-statement), so cube boundaries have zero mass. By [(15.5.40)](#equation-exponential-integrability-on-doubling-mixed-cone-laws-a-local-mean-estimate) the mean absolute deviation from each cube average is bounded by a uniform $K\ge1$, replacing the constant by the average at cost at most two. On any cube $I$, take maximal dyadic descendants with average of $|Q-Q_I|$ greater than $2K$. Their total mass is at most $\mu(I)/2$, and their averages of $Q$ differ from $Q_I$ by at most $2K C_{D_0}$ by the parent bound. Off their union $|Q-Q_I|\le2K$ by continuity. Iterate on the selected cubes. The mass at depth $j$ is $\le2^{-j}$ and the threshold grows at most linearly in $j$. The initial mean has bounded modulus, proving $\int\exp(c|Q|)d\mu\le C$ for a sufficiently small uniform $c>0$.

Use $|G|\le\delta^{-1}+|Q|$ for smooth data, and then the fixed dilation correction of [Theorem 15.5.2(vi)](#part-exact-pair-division-under-an-analytic-exact-solutions-and-uniformity), of norm at most two pointwise on the column. This proves [(15.5.39)](#equation-exponential-integrability-on-doubling-mixed-cone-laws-statement-and-the-choice-common-to). In particular for any $p\ge0$ measurable with $\int p\log^2(2+p)d\mu<\infty$,

<a id="equation-exponential-integrability-on-doubling-mixed-cone-laws-exponential-estimate"></a>

$$
\int p |G|^2 d\mu
                     \le C\left[1+\int p\log^2(2+p)d\mu\right].
\tag{15.5.43}
$$

 On $|G|\le 2c^{-1}\log(2+p)$ use the stated weight directly, and elsewhere use $p|G|^2\le C_c \exp(c|G|)$. This also holds for mixtures by integration. The result does not replace bounded algebra division: the estimate can lose arbitrarily much on very small sets.

---

[Previous · Angular interpolation](angular-interpolation.md) | [Next · Mixed products in arbitrary length](mixed-products-in-arbitrary-length.md)
