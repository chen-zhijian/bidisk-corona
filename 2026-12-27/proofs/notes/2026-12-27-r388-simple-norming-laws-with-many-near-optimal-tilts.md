# R388. Simple norming laws with many near-optimal tilts

27 December 2026, endpoint. Working proof. We give an exact obstruction and its relative spectral version for [R380](2026-12-27-r380-positive-tilts-with-relative-cost-and-common-moments.md), then an example testing how much uniformity the obstruction needs. Even with an algebra minimizer, a unique norming law on the **entire closed bidisk** and an isolated simple smallest singular value, arbitrarily many positive tilts can share arbitrarily many exact moments and have first-norm constants arbitrarily close to optimal. The example has a fixed strict separation between the parent gap and the reciprocal inverse cost. Its latter parameter stays positive, so the example does not concern failure of uniform division.

## 1. Exact positivity and a quantitative obstruction

Let \(A=A(\mathbb D^2)\), with Euclidean norms, closed-bidisk parents \(\delta\le |F|\le1\) of length \(m\), and \(\lambda^{-1}=\inf_{FG=1}\|G\|_\infty\). Let \(\nu\) be a probability on the closed bidisk satisfying
\[
       \left|\int FY\,d\nu\right|\le\lambda\int|Y|\,d\nu
                                 \quad(Y\in A^m).                  \tag{SNL1}
\]
Call these exact norming laws. On \(X=\overline A^{L^2(\nu)}\) put \(R=M_F\), \(D=RR^*\), and use first-argument linear pairings. By [R099 (EN1)–(EN2)](2026-12-26-exact-norming-law-and-defects.md),
\[
   D\ge\lambda^2 I,\quad D1=\lambda^2 1,\quad
   R^*1=\lambda g,\quad |g|=1\quad\nu\text{-a.e.},\quad
   M_g:X\to X^m\ \text{is isometric}.
\]
For the stated closed-bidisk form, (SNL1) makes the infimum of the second norm at \(FY=\lambda\) equal to one by uniform near-minimizers. The norm is unchanged in the closure by approximation and correction with a fixed inverse. Thus the orthogonal minimization in R099 applies verbatim.

Write \(P\) for orthogonal projection onto \(X\), also componentwise. For \(C\in X\),
\[
 \begin{split}
      R^*P\bar C&=\lambda P(\bar Cg),\\
      0\le\big\langle (D/\lambda^2-I)P\bar C,P\bar C\big\rangle
             &\le\|(I-P)\bar C\|_2^2 .
 \end{split}                                                        \tag{SNL2}
\]
Indeed for \(C\in A\) use the adjoint of multiplication by \(C\) on \(1\) and commute it through \(R^*\). Approximate in \(X\), using \(|g|=1\) for the right side. Then subtract \(\|P\bar C\|^2\) from both squared estimates.

Suppose \(w\ge0\) integrable has a representative \(C\in X\) with \(\int a w=\int a C\) against \(\nu\) for all \(a\in A\). If \(|C|\le w\) pointwise almost everywhere, then **\(C=w\)** by the test \(a=1\). In particular (SNL2) puts \(w\) in the bottom eigenspace. A simple bottom forces a constant. The same conclusion follows for any real \(w\in X\) directly from (SNL2). The precise domination matters. If just \(|C|\le(1+\eta)w\), one gets
\[
             \int_{\{w>0\}}|C-w|^2/w\,d\nu
                     \le(2\eta+\eta^2)\int w\,d\nu .
\]
The example below shows why the zero-error inference can fail dramatically with this slack.

For the quantitative statement use \(k\) representatives \(C_i\in X\) and real indicators \(1_{E_i}\), writing \(C(t)=\sum_i t_i C_i\), \(V(t)=\sum_i t_i1_{E_i}\). Suppose
\[
     k\|C(t)\|_2^2\ge (1-a)|t|^2,\qquad
     k\|C(t)-V(t)\|_2^2\le b |t|^2,\qquad a+4b<1                  \tag{SNL3}
\]
for every complex \(t\), with \(a,b\ge0\). Since \(C(\bar t)\in X\),
\(\|(I-P)\overline{C(t)}\|_2\le 2\sqrt{b/k}|t|\). Hence \(x(t)=P\overline{C(t)}\) has squared norm at least \((1-a-4b)|t|^2/k\), and its complex span has dimension \(k\). Throughout this span,
\[
      \boxed{\quad
          \langle D x,x\rangle
               \le \lambda^2\left(1+\frac{4b}{1-a-4b}\right)\|x\|^2 .
              \quad}                                             \tag{SNL4}
\]
Moreover if the representatives give common moments on specified \(y\in X\), in the sense \(\int y C_i\,d\nu\) is independent of \(i\), then the \((k-1)\)-dimensional span from \(\sum_i t_i=0\) is orthogonal to all such \(y\). In particular one may test any prescribed finite-dimensional collection of singular vectors up to the test count in R380. Every spectral projection of \(D\) up to a threshold strictly above the right-hand Rayleigh quotient has rank at least \(k\), by injectivity of the projection on this span. This uses the actual singular directions synthesized by the tilted laws.

At \(S_z\le1\), R380 (VCT11) gives (SNL3) with \(a=o(1)\), \(b=d^{-2}-1+o(1)\) for arbitrary fixed \(d\) sufficiently close to one at sufficiently small \(\lambda\). A uniform relative gap above a simple bottom would contradict these directions. This rank consequence alone is consistent with the much more general interval comparisons of [R365](2026-12-27-r365-rank-growth-in-every-fixed-relative-interval.md). The question here is what happens when one knows exact uniqueness without such a gap.

## 2. An example with independent accuracy and list lengths

Fix
\[
           \lambda=1/3,\qquad \delta=9/25,\qquad m=3.
\]
For every \(k\ge2,\ n\ge1,\ 0<\epsilon,\tau<1/4\) there is an algebra parent \(F\) of this class with inverse infimum \(1/\lambda\) attained by an algebra column, a unique exact norming law \(\nu\) on the closed bidisk, and a simple isolated eigenvalue \(\lambda^2=\min\operatorname{spec}D\) on its analytic space. There are at least \(k\) dimensions at Rayleigh quotient \(\le(1+\tau)^2\lambda^2\). The law is supported on the diagonal torus, equivalent there to Haar measure.

For this **fixed parent and law** prescribe any \(n\) bounded Borel tests \(f\) and \(n\) continuous complex linear functionals \(\ell\) on \(X\), without common norm bounds. There are strictly positive densities \(w_i\) with respect to \(\nu\), a Borel partition \(E_i\) on the support, and \(C_i\in A\), \(1\le i\le k\). Put \(\mu_i=w_i\nu\). They satisfy
\[
 \boxed{\begin{aligned}
 &\sum_i\mu_i=\nu,\qquad \sum_i C_i=1\quad\text{in }A,\qquad \mu_i(1)=1/k,\\
 &k\int f\,d\mu_i=\int f\,d\nu,\qquad k\ell(C_i)=\ell(1),\\
 &\left|\int FY\,d\mu_i\right|
           \le(1+\tau)\lambda\int |Y|\,d\mu_i\qquad(Y\in A^m),\\
 &\int a C_i\,d\nu=\int a\,d\mu_i\quad(a\in A),\qquad
                         |C_i-w_i|\le\epsilon w_i\quad\text{on }\operatorname{supp}\nu,\\
 &k\sum_i\|\mu_i-1_{E_i}\nu\|_{\rm TV}\le\epsilon,\\
 &k\Big\|\sum_i t_i(C_i-1_{E_i})\Big\|_{2,\nu}^2
                                 \le\epsilon^2 |t|^2\quad(t\in\mathbb C^k).
 \end{aligned}}                                                   \tag{SNL5}
\]
Total variation uses full mass. The functions \(C_i\) can be taken to be polynomials satisfying \(\sum_i|C_i|\le1+\epsilon\) throughout the closed bidisk. The relative slack \(\tau\) can be made arbitrarily small even after all other parameters of the construction except a final scalar perturbation have been fixed. In particular this gives exact common means **at the original law** and exact analytic sum simultaneously. This goes beyond what is proved for general laws in R380. No hypothesis on \(S_z\) is used to construct the example.

## 3. A one-variable row and its large norming face

Write \(z\) here for a disk variable. At the end use \((z_1,z_2)\mapsto(z_1+z_2)/2\). Put
\[
        q=1/2,\qquad b=1/2,\qquad a=\sqrt{1-b^2},\qquad
        d\nu_0=\frac{1-q^2}{|1-q z^{2N}|^2}\,dm
\]
on the circle, with \(m\) normalized Haar and \(N\) a large integer. Thus \(\int z^l d\nu_0\) is \(q^{|j|}\) if \(l=2Nj\), zero otherwise. Define
\[
  F^0=\left(\frac{\lambda}{a}(1-b^2 z^{2N}/q),
                          \frac{\lambda b}{q}z^N,0\right),
          \qquad g^0=(a,b z^N,0)^{\mathsf T}.
\]
Then \(F^0g^0=\lambda,\ |g^0|=1\) on the circle. With \(x=|z|^{2N}\) on the disk,
\[
       4\ \ge\ |F^0|^2/\lambda^2
          \ \ge\ \frac43(1-x/2)^2+x
          =\frac43-\frac x3+\frac{x^2}3\ \ge\ \frac54 .
\]
In particular \(\delta<\sqrt{5/4}\,\lambda\) and \(2\lambda<1\).

For every nonnegative trigonometric polynomial \(W\) of degree at most \(N-1\),
\[
      \int F^0 Y W\,d\nu_0
                   =\lambda\int (g^0)^*Y W\,d\nu_0                 \tag{SNL6}
\]
for disk-algebra columns. Indeed for each integer \(l\ge1-N\), integrating \(z^{2N+l}\) against \(\nu_0\) gives \(q\) times the integral of \(z^l\). Integrating \(z^{N+l}\) gives \(q\) times the integral of \(z^{l-N}\), since \(l-N>-2N\). Apply these two identities to the terms in \(Y W\) for polynomials, then approximate. Thus all such weighted laws pass the first-norm test at \(\lambda\) before perturbation.

Choose a polynomial \(A_0\) of degree \(<N\), zero-free on the closed disk, normalized by \(\int |A_0|^2dm=1\), and with no common root with \(1-q z^{2N}\). We specify it later. Set
\[
    A_0^\#=z^{2N-1}\overline{A_0(1/\bar z)},\quad
    I=A_0^\#/A_0,\quad \nu=|A_0|^2\nu_0,\qquad
    h=\sqrt{1-q^2}\,A_0/(1-q z^{2N}).
\]
Here \(I\) is inner, \(d\nu=|h|^2 dm\), and \(\nu\) is a probability by the moments above. Since \(h\) and \(1/h\) are disk-algebra functions, multiplication by \(h\) identifies the analytic closure on \(\nu\) unitarily with ordinary Hardy space \(H^2\), intertwining all disk multipliers.

## 4. Making the law unique and the bottom simple

The following polynomial \(L\) can have arbitrarily large norm. We only use it multiplied by an arbitrarily small positive number. On ordinary \(H^2\), with \(S\) the shift, choose
\[
                            M_L^*h=\lambda I h .                  \tag{SNL7}
\]
To see that this is possible, the functions \(S^{*j}h\), \(0\le j<2N\), span the space of numerators of degree \(<2N\) over \(1-qz^{2N}\). In fact \(h\) has a partial fraction decomposition with \(2N\) distinct simple poles and every coefficient nonzero by the noncancellation assumption. Each fraction \(1/(1-c z)\), \(c^{2N}=q\), is a backward shift eigenvector of eigenvalue \(c\). Use the Vandermonde determinant. Since \(I h\) has numerator proportional to \(A_0^\#\), this proves (SNL7) using a polynomial with conjugated coefficients. In particular
\(\int LY\,d\nu=\lambda\int\bar I Y\,d\nu\) for disk-algebra scalars \(Y\).

For \(0<e<b\) put \(b_e=(b^2-e^2)^{1/2}\) and set
\[
 \begin{split}
     g&=(a,b_e z^N,e I)^{\mathsf T},\\
     F_1&=\lambda b_e z^N/q,\qquad F_2=eL,\qquad
     F_0=(\lambda-b_e z^N F_1-e I F_2)/a,\qquad F=(F_0,F_1,F_2).
 \end{split}                                                       \tag{SNL8}
\]
Thus \(Fg=\lambda\), and \(|g|=1\) on the circle with \(|g|<1\) in the open disk. The components \(F_1,F_2\) have the moment identities with the respective components of \(\lambda g^*\) under \(\nu\), by §3 and (SNL7). The identity for \(F_0\) follows by its formula, testing the other components against \(z^N Y\) and \(IY\) and using \(|I|=1\). This proves (SNL1) under \(\nu\). Choose \(e>0\) sufficiently small that the gap and norm bounds of §2 hold and
\[
                             \|F-F^0\|_\infty\le\tau\lambda .
\]
The strict margins of §3 and convergence for each fixed \(N,A_0,L\) ensure this. By (SNL6), every \(W\nu_0\) from §3 now has first-norm constant at most \((1+\tau)\lambda\). Neither the gap nor the choice of \(e\) depends on the tests in (SNL5).

On \(H^2\), \(M_g\) is an isometry, \(M_F M_g=\lambda I_{H^2}\), and
\[
      M_F M_F^*-\lambda^2 I_{H^2}
             =(M_F^*-\lambda M_g)^*(M_F^*-\lambda M_g).
\]
The bottom eigenspace contains \(h\) by the moment identities. For any vector \(u\) in that space, the middle component forces \(S^{*N}u=q z^N u\), equivalently
\[
                    u=P/(1-q z^{2N}),\qquad \deg P<N .
\]
Indeed \(S^{*N}u=(u-P_{<N}u)/z^N\). The third component now implies \(Iu\) lies in the space of numerators of degree \(<2N\) over \(1-q z^{2N}\), since \(M_L^*\) preserves it. Thus \(A_0\) divides \(P\), as \(A_0,A_0^\#\) are coprime. If \(P=A_0 T\), the numerator of \(Iu\) is \(A_0^\# T\), and \(A_0^\#\) has degree exactly \(2N-1\) because \(A_0(0)\ne0\). Consequently \(T\) is constant. This makes \(u\) proportional to \(h\).

For isolation, the middle component is a nonzero multiple of \(S^{*N}(1-q S^{2N})\), surjective with a bounded right inverse \((1-q S^{2N})^{-1} S^N\). If there were unit vectors orthogonal to \(h\) with \((M_F^*-\lambda M_g)u\to0\), their distances to the finite-dimensional middle-component kernel would tend to zero by that right inverse. A converging subsequence would contradict simplicity. This proves a strictly positive gap for this individual example.

The same middle-component kernel has dimension \(N\), and for \(F^0\) it is a bottom subspace. Indeed the first component of \((M_{F^0}^*-\lambda M_{g^0})u\) vanishes there by \(S^{*2N}u=q u\), which follows directly from the displayed rational expression. Thus the norm of \(M_F^*\) on this entire subspace is at most \((1+\tau)\lambda\), proving the asserted near-bottom count for \(N\ge k\).

To verify uniqueness, let \(\sigma\) be any exact norming law, first on the circle. Equality on \(g\) forces
\[
                       \int FY\,d\sigma
                    =\lambda\int g^*Y\,d\sigma                    \tag{SNL9}
\]
for every analytic column. For example apply (SNL1) to \(g+tY\) with real \(t\) of both signs, differentiate at zero and repeat for \(iY\), using \(|g|=1\). Its middle component gives
\[
             \int z^{2N+l}d\sigma=q\int z^l d\sigma\quad(l\ge0).
\]
Hence the measure \(|1-qz^{2N}|^2\sigma\) has all Fourier coefficients of absolute index at least \(2N\) zero, by the recurrence in each direction. It is therefore a nonnegative trigonometric polynomial density by uniqueness of Fourier coefficients. Factor it as \(|P|^2\) with \(P\) a scalar polynomial having no disk zeros, via the scalar Fejér–Riesz factorization. One can obtain this by pairing reciprocal conjugate roots and splitting circle zeros evenly. Thus \(d\sigma=|u|^2dm\) for \(u=P/(1-qz^{2N})\). The multiples of \(u\) by analytic polynomials are dense in \(H^2\). For a direct check, factors of \(P\) invertible in the closed disk and the denominator preserve density. For a boundary factor \(1-\bar\xi z\), multiply by \(1/(1-r\bar\xi z)\) and let \(r\uparrow1\). The ratios converge almost everywhere to one, bounded by two. Use the finite product and polynomial approximation at each \(r\). Now (SNL9) implies \(M_F^*u=\lambda M_g u\) on ordinary \(H^2\), by testing against analytic multiples of \(u\). The simple kernel just proved gives \(\sigma=\nu\).

Finally compose \(F,g\) with \(x=(z_1+z_2)/2\) on the bidisk. The bounds and identity persist, and the diagonal image of \(\nu\) is an exact norming law by restriction of tests. This yields the exact inverse cost, with \(g/\lambda\) attaining it. Any law on the closed bidisk satisfying (SNL1) must have \(|g(x)|=1\) almost everywhere, by testing \(g(x)\). This requires \(|x|=1\), hence \(z_1=z_2\in\mathbb T\). All disk tests occur upon restriction, proving uniqueness on the entire closed bidisk. The analytic closure on this support is exactly the one used above. We continue to describe laws and functions there in the single variable, extending analytic functions by composition with \(x\).

## 5. Exact representatives for a partition

We build simultaneously a positive trigonometric partition of unity \(p_j\), \(0\le j\le M\), and an analytic polynomial partition of unity \(c_j\) close to it in uniform norm. A carefully chosen \(A_0\) concentrates the initial law near the \(M\) equally spaced points \(\zeta_j=\exp(2\pi i j/M)\), \(1\le j\le M\). Let \(J_j\) be the half-open sectors of length \(1/M\) in turns centered at those points and let \(J_0=\emptyset\). For every fixed \(M\ge2\) and arbitrary \(\eta,\sigma>0\) one can arrange
\[
 \begin{aligned}
    &\nu(J_j)=1/M\quad(1\le j\le M),\qquad
              \sum_{j=0}^M\int |p_j-1_{J_j}|\,d\nu\le\eta,\\
    &p_j\ge0,\quad\sum_{j=0}^M p_j=\sum_{j=0}^M c_j=1,\qquad
             \sum_{j=0}^M\|c_j-p_j\|_{\infty,\mathbb T}\le\sigma,\\
    &\deg p_j+\deg A_0<N,\qquad
           \int a' c_j\,d\nu=\int a' p_j\,d\nu
                       \quad(a'\text{ in the disk algebra}).       \tag{SNL10}
 \end{aligned}
\]
We use trigonometric degree for \(p_j\). The choice of \(N\) can exceed any prescribed threshold.

**Uniform approximation before moment correction.** For \(1\le j\le M\) consider the disk-algebra functions
\[
     H_j(z)=\frac{\log(2/(1-r\bar\zeta_j z))}{\log(2/(1-r))},
                              \qquad 0<r<1 .
\]
Use the logarithm real at zero. On the circle \(0\le\Re H_j\le1\), \(H_j(\zeta_j)=1\), and \(\|\Im H_j\|_\infty\le\pi/(2\log(2/(1-r)))\). Outside \(J_j\) the sup norm of \(H_j\) tends to zero as \(r\uparrow1\). Since \(M\) is fixed, \(\sum_{j=1}^M\Re H_j\le 1+o(1)\) uniformly. Approximate the \(H_j\) by analytic polynomials of sup error at most \(\omega\), add the constant \(\omega\) to each and divide them all by \(1+2M\omega+\max(0,\|\sum_j\Re H_j\|_\infty-1)\). Call the results \(G_j\). Set \(G_0=1-\sum_{j=1}^M G_j\) and \(p_j=\Re G_j\) on the circle, including index zero. Thus the \(p_j\) are nonnegative with sum one. Taking \(r\) close to one and \(\omega\) sufficiently small gives
\[
      2(1-p_j(\zeta_j))<\eta/4\quad(1\le j\le M),\qquad
           \sum_{j=0}^M\|G_j-p_j\|_{\infty,\mathbb T}<\sigma/20 .
\]
Here the imaginary part of \(G_0\) is bounded by the sum of the corresponding errors at the other indices.

**Concentration.** Choose \(A_0\) to be a positive scalar multiple of \((1+z^M/2)^d\) normalized in Haar second norm. It is zero-free on the closed disk. Off any prescribed neighborhoods of the \(\zeta_j\) the probability \(|A_0|^2dm\) has mass tending to zero as \(d\to\infty\). Indeed \(|1+z^M/2|\) has its strict global maxima precisely at those points, and one can lower bound the normalizing integral on smaller neighborhoods with a strictly larger minimum than the maximum on the complement. Near \(\zeta_j\) in \(J_j\) the sum \(\sum_{l=0}^M|p_l-1_{J_l}|\) is \(2(1-p_j)\), less than \(\eta/2\) in small neighborhoods by continuity. Elsewhere it is at most two. Since \(\nu\le3|A_0|^2dm\) and is a probability as soon as \(N>\deg A_0\), sufficiently large \(d\) gives the first-line error of (SNL10) uniformly for such \(N\). Take \(N\) a sufficiently large multiple of \(M\). This ensures the equal masses of the sectors by symmetry and the required degree condition. The zeros of \(A_0\) have modulus \(2^{1/M}>2^{1/(2N)}\), the latter being the modulus of every pole of \(1/(1-q z^{2N})\). Thus the noncancellation assumption of §3 holds.

**Correcting all analytic moments.** Use the Laurent polynomial continuation of \(p_j\) off the circle. At the nodes \(z^{2N}=q\), demand \(c_j(z)=p_j(z)\). These equations suffice. In fact the density of \(a'(c_j-p_j)\nu\) relative to Haar on the circle is
\[
       (1-q^2)\,\frac{a'(c_j-p_j)\,z^{2N}|A_0|^2}
                              {(1-qz^{2N})(z^{2N}-q)} .
\]
Here \(|A_0|^2\) is also continued as a Laurent polynomial. At the nodes the poles are removable by interpolation, and at zero the expression vanishes by the degree condition. The integrand thus has zero mean.

Write \(D_0=2N,\ t=q^{1/D_0}\). For the \(D_0\)-th roots of unity \(\xi\), the polynomials
\[
           L_\xi(z)=D_0^{-1}\sum_{l=0}^{D_0-1}(\bar\xi z/t)^l
\]
equal one at \(t\xi\) and vanish at the other nodes. On the closed disk,
\[
      \sum_\xi |L_\xi(z)|^2
          =D_0^{-1}\sum_{l=0}^{D_0-1}|z/t|^{2l}\le q^{-2}=4 .
\]
Consequently the linear interpolation \(u\mapsto\sum_\xi u_\xi L_\xi^2\) has sup norm at most four. All \(p_j,G_j\) are fixed before \(N\). Since \(t\to1\), by increasing \(N\) along its multiples one has
\[
       \sum_{j=0}^M \max_{\xi}|p_j(t\xi)-G_j(t\xi)|<\sigma/10 .
\]
Add the displayed linear interpolant of these differences to each \(G_j\) to obtain \(c_j\). Their sum stays one, since both original sums are one identically, including the Laurent continuation of the sum of the \(p_j\). The resulting uniform error is below \(\sigma/20+4\sigma/10<\sigma\). This proves (SNL10).

## 6. Balancing after fixing the parent

Given \(k,n,\epsilon,\tau\), set
\[
       s=4n+1,\qquad \eta=\epsilon^2/(100 k),\qquad
       \sigma=\epsilon\eta/k .
\]
Choose \(M\) so large that \(2ks/M\le\eta\). Obtain (SNL10) with \(N\ge k\), then make the choices of §4 for this \(N,A_0,\tau\). None of the Borel or functional tests in §2 has yet been specified. We interpret each \(c_j\) on the bidisk by composition with the average of the two coordinates.

For the received lists form the \(s\) real numbers per index \(j\) consisting of
\[
     \int p_j\,d\nu,\qquad
     \Re\int f p_j\,d\nu,\quad \Im\int f p_j\,d\nu,\qquad
     \Re\ell(c_j),\quad\Im\ell(c_j)
\]
with all the designated \(f,\ell\). Denote the resulting real vectors by \(v_j\). Use the polytope of real matrices \(b_{ij}\), \(1\le i\le k,\ 0\le j\le M\), with
\[
            b_{ij}\ge0,\qquad \sum_i b_{ij}=1,\qquad
                  \sum_j b_{ij}v_j=k^{-1}\sum_j v_j
                                   \quad(1\le i\le k).
\]
Uniform entries \(1/k\) are feasible. At an extreme point at most \(M+1+ks\) entries are positive. Otherwise a nonzero perturbation on the positive entries preserves all homogeneous equations and is possible in both signs. Thus at most \(ks\) columns have more than one positive entry. Give each sector \(J_j,\ j\ge1\), a single color among its positive entries, and take \(E_i\) to be the unions so assigned. Put
\[
    \widetilde w_i=\sum_j b_{ij}p_j,\qquad
    w_i=(1-\eta)\widetilde w_i+\eta/k,\qquad
    C_i=(1-\eta)\sum_j b_{ij}c_j+\eta/k .
\]
By the equations on the \(v_j\), these satisfy all prescribed exact tests in (SNL5), including mass and the two sums. By (SNL10) the analytic moment identities hold, and on the circle
\[
       |C_i-w_i|\le\sigma\le\epsilon w_i .
\]
In particular \(\sum |C_i|\le1+\epsilon\) there. This upper bound persists on the disk by the maximum principle on every scalar linear combination with coefficients of modulus at most one, hence on the bidisk by composition. The trigonometric polynomial \(W=|A_0|^2 w_i\) is nonnegative with degree \(<N\) by (SNL10). Thus (SNL6) and the perturbation estimate of §4 give precisely the first-norm bound in (SNL5) for \(\mu_i=W\nu_0\).

The sum of the first-norm errors from \(\widetilde w_i\) to \(\sum_j b_{ij}1_{J_j}\) is at most \(\eta\) by (SNL10). Rounding to the \(E_i\) adds at most \(2ks/M\) by the equal sector masses. Adding the uniform floor changes the sum of errors by at most \(2\eta\). Consequently
\[
         \sum_i\int |w_i-1_{E_i}|d\nu\le4\eta .
\]
This proves the variation estimate. Since \(0\le w_i\le1\),
\[
    k\sum_i\|C_i-1_{E_i}\|_{2,\nu}^2
               \le 2k^2\sigma^2+8k\eta<\epsilon^2 .
\]
Cauchy–Schwarz now gives the stated synthesis bound. This proves (SNL5), including its quantifier order.

## 7. Scope and remaining obstruction

Exact pointwise domination of the analytic representative by its positive density forces reality and a genuine bottom eigenvector by (SNL2). But even the conjunction of a unique exact norming law on the closed bidisk, an isolated simple bottom, an exact positive barycenter, an exact analytic sum, exact common means on arbitrary finite lists and arbitrarily small **pointwise relative** representative errors is compatible with many nearly disjoint near-optimal tilts. The small perturbation selects one bottom vector from a large subspace at the unperturbed row. Qualitative simplicity does not supply a uniform relative spectral gap.

The example has \(\lambda=1/3\), an attained inverse and a one-disk realization. It does not characterize the behavior as \(\lambda\downarrow0\) with fixed \(\delta\). Nor does it construct an exact barycenter in R380 for general laws. For an obstruction to an actual failure sequence one would need extra rigidity involving the small reciprocal cost or new exact identities. One next test is to impose a zero of the nonnegative aggregate defect \(\sum_i\int(|C_i|-\Re C_i)\,d\nu\) for the analytic representatives in R380. The equality of integrated means alone is automatic there. The missing implication is absolute domination or another way to force reality. Even exact uncentered balance and positivity of the tilted laws with their original barycenter cannot force it in the setting of (SNL5).
