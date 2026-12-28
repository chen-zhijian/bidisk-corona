# Two nearby sets of roots and inverse agreement

26 December 2026. Approximation and endpoint. Notation as in [the last gap](2026-12-26-last-gap-moments.md). Fix \(a=1/4,\ 0<\theta\le\pi/3,\ r=\cos\theta\). Write \(s=z^N,t=w^N\), \(N\ge3\). For \(\zeta=e^{i\theta},e^{-i\theta}\) take \(\lambda_{\zeta,N}\) to have Haar \(z\) and uniform roots \(w\) subject to \(s=\zeta t\). Let \(E\) denote the average over the signs. The probability
\[
            \nu_N=p E\lambda_{\zeta,N},\qquad
            p=1+a zw\bar s+a\bar z\bar w s                       \tag{SA1}
\]
represents the origin. Indeed \(\widehat\lambda(kN,-kN)=\bar\zeta^k\) for \(k\in\mathbb Z\) and the other coefficients vanish. Translation by either of the two nonconstant frequencies of \(p\) still has strictly mixed signs. Each \(p\lambda_{\zeta,N}\) converges weakly to product Haar \(\omega\).

Let \(M_N\) denote the infimum of the \(L^\infty(\nu_N)\) norms of measurable columns \(Z\) satisfying \(FZ=1\) and \(\int hZ\,d\nu_N=0\) for \(h\in\mathcal A,\ h(0)=0\). In the following infimum the norms are in \(L^\infty(\omega)\), and analyticity in a variable means having no negative frequencies in it. Define
\[
 L_\theta(F)=\inf\max\{\|U\|,\|V\|,\theta^{-1}\|U-V\|\},
 \quad FU=FV=1,\quad U\ \text{analytic in } w,\quad
 V\ \text{analytic in } z .                                    \tag{SA2}
\]
Then for each **fixed** row \(F\) and angle,
\[
        c L_\theta(F)\le\liminf_N M_N\le\limsup_N M_N
                            \le C L_\theta(F),                  \tag{SA3}
\]
with constants depending only on \(m,\delta\). No uniform rate in \(N\) is asserted. Here a fixed algebra inverse exists by the maximal ideal space description of the bidisk algebra, with no control needed on its norm.

## Proof

Take columns on a sequence realizing the lower limit \(M\). Extract both weak limits
\[
   aU\omega=\lim s\bar z\bar w Z\nu_N,\qquad
   arV\omega=\lim t\bar z\bar w Z\nu_N .
\]
Their densities have norm at most \(M\). Multiplication by \(F\) gives \(FU=FV=1\), using the weak limit \(s\bar z\bar w p\lambda_{\zeta,N}\to a\omega\) and \(t/s=\bar\zeta\) on each component. The first column has no negative \(w\)-frequencies, since for \(j<0\) and fixed \(i\) the monomial \(z^{N-1-i}w^{-1-j}\) is analytic with zero constant for large \(N\). Exchange variables for the second column. On both components \(|1-\bar\zeta/r|=\tan\theta\), hence \(a\|U-V\|\le M\tan\theta\). This proves the lower bound.

Conversely choose admissible \(U,V\). We may assume that both are continuous with all frequencies in each variable bounded below by \(-D\), for some \(D\) depending on the row, angle and accuracy. In fact apply product Fejér convolution to each column \(S\), getting \(S_d\) with \(\|1-F S_d\|_\infty\to0\) by uniform continuity of \(F\) and \(FS=1\). Add \(G(1-FS_d)\) with a fixed algebra inverse \(G\). This maintains the lower frequency bounds, the designated analyticity and exactly restores division. It increases each norm and the norm of the difference over the initial bounds by arbitrarily little. This argument uses the same convolution for both columns and does not require uniform approximation of the original measurable functions.

Choose an algebra inverse \(A(z)\) of \(F(z,0)\) with norm at most \(C_{m,\delta}\) by the one-disk theorem, dilation and scalar correction. Put
\[
              H=U+(I-UF)A .                                    \tag{SA4}
\]
Then \(FH=1,\ H(z,0)=A(z)\) and \(H\) is analytic in \(w\). In particular \(H\) has the required product Haar moments, the same lower frequency bound, and norm at most \(C'_{m,\delta}\|U\|\) since \(\|U\|\ge1\).

Set \(c(e^{\pm i\theta})=\pm i\cot\theta\),
\(X_\zeta=U+c(\zeta)(V-U)\). Then \(Ec=0,\ E\bar\zeta c=r\).
On the two disjoint components use
\[
       Z=\frac{H(1+a\bar z\bar w s)+a zw\bar s X_\zeta}{p}.      \tag{SA5}
\]
This has \(FZ=1\), with the required bound since \(p\ge1/2\) and \(\theta|\cot\theta|\le1\). To check the moments, let \(-D\) be a common lower bound for both coordinates of the spectra of \(U,V,H\). For \(N>D+2\), every nonzero shift \((kN,-kN)\) of \(H\) has a strictly positive coordinate. Its zero shift has the product Haar moments by (SA4). Every shift of \(\bar z\bar w s H\) has a strictly positive coordinate. For \(zw\bar s X_\zeta\) the only shifts to examine are \(k=0,1\). After averaging these are \(zw\bar s U\) and \(r zw\bar t V\), respectively, and each has a strictly positive coordinate. The Fourier computations hold by polynomial approximation of the columns with the indicated supports (or by Fejér means). Thus the construction works for every sufficiently large \(N\). Take the infimum and let the accuracy tend to zero.

## Quantifiers

For fixed \(m,\delta\), the cost \(\sup_F L_\theta(F)\) is at most \(C_{m,\delta}/\theta\) by the separate disk theorems. It is bounded as \(\theta\downarrow0\) exactly when there is a uniform bidisk inverse bound. Indeed take weak-star cluster points at each fixed row, then use dilation and correction. It is \(o(1/\theta)\) precisely if
\[
          \lim_{K\to\infty}\sup_F\
          \inf_{\substack{FU=FV=1,\ U\ {\rm analytic\ in}\ w,\
                                    V\ {\rm analytic\ in}\ z\\
                            \|U\|,\|V\|\le K}}\|U-V\|=0 .       \tag{SA6}
\]
For the reverse implication first fix an error and budget, then take \(\theta\) small. This intermediate condition itself remains to be investigated. It does not follow from (SA3) that there is one threshold \(N\) independent of the data or an estimate for all smaller \(N\).
