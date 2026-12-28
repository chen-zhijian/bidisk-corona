# R459. Positive analytic tests and the cost of covering negative values

28 December 2026. Endpoint. Working proof for relative norming laws. This strengthens [R441](2026-12-28-r441-negative-pluriharmonic-part-of-a-relative-norming-law.md) from a constant correction to an optimally chosen positive pluriharmonic correction in each fixed exponent strictly between one and two. It also produces a second positive law on which both signs of the canonical real part must have large integral. It does not exclude all such laws.

## 1. A bound using the same row

Let \(A=A(\mathbb D^2)\), use normalized product Haar \(m_2\), take \(m\ge1,\ 0<\delta<1\) and \(F\in A^{1\times m}\) with \(\delta\le|F|\le1\) on the entire closed bidisk. Suppose a probability \(\sigma\) on the torus satisfies
\[
    \left|\int FJ\,d\sigma\right|\le h\int |J|d\sigma
                       \qquad(J\in A^m),\qquad 0<h\le1 .       \tag{PAT1}
\]
In particular the exact inverse norming law of R099 has this property at \(h=1/C_F\), by (EN1)–(EN2). Define
\[
 N_r(\sigma)=\sup_{\|X\|_{r,m_2}\le1,\ X\in A}
                       \left|\int X\,d\sigma\right|.
\]
Use any fixed \(2\le r<\infty,\ 0<\theta<1\). Then for every \(T\in A\) with \(\Re T\ge0\), principal powers, and every contraction \(B\in A\),
\[
 \boxed{\quad
 \left|\int T^\theta B\,d\sigma\right|
 \ \le\ \int |T|^\theta d\sigma
 \ \le\ C e^{-c/\sqrt h} N_r(\sigma)
                              \|T^\theta\|_{r,m_2}.\quad}        \tag{PAT2}
\]
Constants may depend on \(m,\delta,r,\theta\) only. We use the assertion for finite \(N_r\). In particular it applies to smooth relative laws. Such laws are available after averaging small simultaneous coordinate rotations of any law in (PAT1) with a smooth kernel, at cost \(h+\eta\) for any \(\eta>0\), by uniform continuity of the fixed row, as in R441. There is no uniform norm comparison between laws before and after smoothing.

Here is a localized form of the approximation in [R440 §2](2026-12-28-r440-same-parent-exclusion-for-analytic-poisson-models.md). For every scalar contraction \(v\in A\) and \(P\ge\max(4,r)\),
\[
   \|J\|_\infty\le C P^2,\qquad
   \|v-FJ\|_{r,m_2}^r\le C_r e^{-c P}\int |v|^Pdm_2+\eta,
                         \qquad J\in A^m .                      \tag{PAT3}
\]
Here \(\eta>0\) is arbitrary. Indeed [Treil and Wick, Theorem 0.2](https://arxiv.org/pdf/math/0409494#page=5) gives \(FY=v,\ \|Y\|_P\le C_0 P^2\|v\|_P\). Truncate at \(L=4C_0 P^2\). The squared second norm above the cutoff is at most \(L^2 4^{-P}\int |v|^Pdm_2\). Apply the fixed closedness constant for \((H^2,H^\infty)\) inside \((L^2,L^\infty)\) on the bidisk [as in Kislyakov and Zlotnikov, introduction (i) and §2.1.2](https://arxiv.org/pdf/1903.09959#page=4), component by component. The bounded analytic part has norm \(O(L)\) and the remaining analytic part obeys this second norm estimate up to a constant. The analytic error after applying \(F\) has in addition supremum \(O(L)\). Interpolation by the pointwise power inequality, absorption of the polynomial in \(P\) and radial dilation at fixed data prove (PAT3).

## 2. Integration over all scales

First take \(\Re T>0\) on the closed bidisk. Set
\[
      b_t=\frac{tT}{(t+T)^2},\qquad v_t=\frac T{t+T},\qquad
      d\ell(t)=dt/t,\qquad t>0.
\]
The inequalities \(|b_t|\le\min(|T|/t,t/|T|)\), \(|v_t|\le\min(1,|T|/t)\) give
\[
 \int_0^\infty |b_t|d\ell(t)\le C,\qquad
 \int_0^\infty t^\theta |b_t|d\ell(t)\le C_\theta |T|^\theta,
 \qquad
 \int_0^\infty t^\theta b_t v_t\,d\ell(t)=c_\theta T^\theta.       \tag{PAT4}
\]
Here \(c_\theta=\int_0^\infty x^\theta(1+x)^{-3}dx>0\). The last equality holds first at positive real arguments by scaling and then on the right half-plane by holomorphy and locally uniform integrability.

Use positive Riemann weights \(d_i\) on a finite interval of the logarithmic coordinate with mesh at most one, sampling at \(t_i\). For each sample take \(J_i\) as in (PAT3) with \(v=v_{t_i}\). For the finite sum the total of the added errors below can be made arbitrarily small. By Hölder with weights \(d_i|b_{t_i}|\),
\[
 \begin{split}
 \left\|\sum_i d_i t_i^\theta b_{t_i}(v_{t_i}-FJ_i)\right\|_r^r
 &\le C_r\sum_i d_i t_i^{r\theta}
                          \|v_{t_i}-FJ_i\|_r^r\\
 &\le C_r e^{-cP}\int\sum_i d_i t_i^{r\theta}
              \min(1,|T|/t_i)^P dm_2+o(1)\\
 &\le C_{r,\theta} e^{-cP}\int |T|^{r\theta}dm_2+o(1).
 \end{split}                                                     \tag{PAT5}
\]
In the last sum use any fixed power \(P_0\ge r\) below or equal to \(P\), for example \(P_0=r\). The positive exponents \(r\theta\) and \(r(1-\theta)\) ensure geometric summability on the two sides. The first line uses \(\sum_i d_i |b_{t_i}|\le C\) pointwise by the same geometric bounds. All norms without a law here use \(m_2\).

Apply \(N_r\) to this scalar analytic error. Use (PAT1) on the column \(\sum_i d_i t_i^\theta b_{t_i}J_i\) and the absolute bound of (PAT4). Passing through finer sums and exhausting the logarithmic axis gives
\[
  c_\theta\left|\int T^\theta d\sigma\right|
    \le C_\theta h P^2\int |T|^\theta d\sigma+
          C_{r,\theta} e^{-c_r P}N_r(\sigma)\|T^\theta\|_r .
\]
Uniform convergence for the scalar expressions in (PAT4) at fixed \(T\) suffices. The chosen columns need no measurability or compactness in the scale. Since \(\Re T^\theta\ge \cos(\pi\theta/2)|T|^\theta\), choose \(P=c_1/\sqrt h\) with sufficiently small fixed \(c_1>0\) and \(h\) sufficiently small. Absorb the first term. For larger \(h\) use \(N_r\) directly on \(T^\theta\) and adjust constants. Replacing \(T\) by \(T+\eta\) and taking \(\eta\downarrow0\) finishes (PAT2). This integration uses a common \(F\) in every term.

## 3. The covering cost in the dual exponent

Take smooth \(\sigma\) and define
\[
 H(z,w)=2\int\frac{d\sigma(\zeta,\omega)}
                {(1-z\bar\zeta)(1-w\bar\omega)}-1,\qquad
 q=\Re H\big|_{\mathbb T^2}.
\]
Thus \(H\in A,\ H(0,0)=1\) and \(\int Xd\sigma=\int X q\,dm_2\) for \(X\in A\). Fix \(1<p<2\), put \(r=p/(p-1)\) and \(\theta=p-1\). In particular \(N_r(\sigma)\le\|q\|_p,\ r\theta=p\). Write \(\mathcal R=\{\Re V:V\in A\}\) on the torus and \(q^-=\max(0,-q)\). Then
\[
 \boxed{\quad D_p(q):=\inf_{d\in\mathcal R,\ d\ge q^-}\|d\|_p,
 \qquad
   1+D_p(q)/\|q\|_p \ \ge\ c_p\exp(c_p/\sqrt h).\quad}          \tag{PAT6}
\]
The constants still depend on \(m,\delta\). In particular corrections with a fixed relative \(L^p\) bound exclude small \(h\) regardless of height.

To prove it, take a competitor \(d=\Re V\), normalizing \(V(0,0)\) real. Set
\[
         U=1+V+H,\qquad W=1+V,\qquad
         T=U+W+\sqrt U\sqrt W.
\]
Both \(U,W\) have real part at least one by the Poisson formula. The product of the principal square roots has nonnegative real part and makes an angle at most \(\pi/2\) with each summand. Consequently \(|T|\ge\max(|U+W|,\sqrt{|U||W|})\ge c(|U|+|W|)\), by separating the cases of a ratio of moduli larger than two and comparable moduli. Thus
\[
         |H|\le C |T|,\qquad
         \|T\|_p\le C_p(\|q\|_p+\|d\|_p).
\]
For the norm estimate, any \(Z=U,W\) has \(\|Z\|_p\le C_p\|\Re Z\|_p\). Indeed \(\Re Z^p\) is at most \(-c_p |Z|^p\) when \(|\arg Z|\) is sufficiently near \(\pi/2\). On the complementary sector \(|Z|\le C_p\Re Z\). Integrate and use \(\int \Re Z^p=\Re Z(0,0)^p\ge0\). We used \(\|q\|_p\ge1\) as well.

Apply (PAT2) to the bounded analytic multiplier \(H/(CT)\) with this \(T\). The real part of the pairing has no cancellation problem, since
\[
 \begin{split}
  \Re\int H T^{\theta-1}d\sigma
  &=\tfrac12 T(0,0)^{\theta-1}
            +\tfrac12\int |H|^2\Re T^{\theta-1}\,dm_2\\
  &\ge c_p\int |H|^2 |T|^{p-2}\,dm_2
      \ \ge\ c_p\,\|q\|_p^2/\|T\|_p^{2-p}.
 \end{split}
\]
The equality uses \(q=(H+\bar H)/2\) against an analytic test. The first inequality uses \(|\theta-1|<1\) and the last follows by Hölder applied to \(|H|^p=(|H|^2|T|^{p-2})^{p/2}|T|^{(2-p)p/2}\). The upper bound from (PAT2) is \(C_p e^{-c_p/\sqrt h}\|T\|_p^{p-1}\|q\|_p\). Rearrangement and the infimum give (PAT6).

## 4. A positive test of both signs

The dual form of \(D_p\) is
\[
 D_p(q)=\sup\left\{\int q^- u\,dm_2:
     u\ge0\text{ a trigonometric polynomial},\
     \left|\int u a\,dm_2\right|\le\|a\|_p
                                      \quad(a\in\mathcal R)\right\}.   \tag{PAT7}
\]
One inequality is immediate by testing \(d\). For the other let \(0<b<D_p(q)\) and separate in the real space of continuous functions the ball \(\{a\in\mathcal R:\|a\|_p\le b\}\) from the open convex set of functions strictly above \(q^-\). The separating functional is a nonzero positive measure \(\tau\), with sign chosen so the open upper set has larger values. Its norm on the \(\mathcal R\) unit ball in \(L^p\) is positive by constants and finite by separation. Normalize this norm to one. Then \(\int q^-d\tau\ge b\). Product Fejér convolution preserves the unit bound by positivity, invariance of \(\mathcal R\) under rotations and \(L^p\) contraction. It gives the required polynomial tests in the limit by continuity of \(q^-\). If \(D_p=0\) the equality already holds.

In particular for \(h\) sufficiently small a polynomial \(u\) as above exists with \(\int u\le1\) and
\[
     \min\left(\int q^-u,\int q^+u\right)
                    \ge c_p e^{c_p/\sqrt h}\|q\|_p .
\]
Indeed \(|\int qu|\le\|q\|_p\). Both signs are large on a common positive test which is controlled on real parts. All these conclusions apply anew in every disk automorphism coordinate system after testing (PAT1) there.

The condition in (PAT7) is weaker than a bound on \(\|u\|_{p/(p-1)}\). For example a positive polynomial in \(z\bar w\) of integral one satisfies it by the analytic moments, even when concentrated in a very short arc. The next test is whether such concentration can produce large values of both signs of a canonical \(q\) of an actual positive law. This issue arises before using the row identity a second time. A small absolute pairing against the uniform ball alone would not give the absorption in §2. The full inversion problem and exclusion of equality under failure remain open.
