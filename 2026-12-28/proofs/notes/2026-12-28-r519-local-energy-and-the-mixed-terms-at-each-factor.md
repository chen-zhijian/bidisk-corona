# R519. Local energy and the mixed terms at each factor

28 December 2026. Endpoint, using R518. We strengthen (BD3)–(BD5) in two directions for the separated products. The positive energies can be summed in second norm after smoothing at the appropriate earlier scales. Also they bound an individual low projection after multiplication by the oscillatory part of the current density. The proof will be used for the scalar correction of pairs.

## 1. Parameters and statement

Keep \(r,r_i,\rho_i,\nu_i,M_i\) from R518 and put \(R_i=\rho_{i-1}\). Choose successive large integers
\[
               L_1\ll M_1\ll L_2\ll M_2\ll\cdots\ll L_n\ll M_n
\]
by lower bounds on each new integer, depending on \(r,i\) and earlier choices. Extra lower bounds may be imposed. We use \(L_i>100(1+\deg R_i)\), where degree is the largest absolute coordinate frequency. Use any real numbers
\[
 t_0>t_1>\cdots>t_n=0,\qquad
       4/M_i\le t_{i-1}\le 1/L_i,\quad 0\le t_i\le 1/(10 M_i)
                           \quad(1\le i\le n).
\]
For any analytic column \(P\) with \(\|P\|_\infty\le1\), let
\[
 \begin{split}
 e_i={}&\int_{t_i}^{t_{i-1}} a |(\mathcal R P)_{a,a}|^2\,da\\
 &+ M_i^2\int_0^\infty\int_0^\infty e^{-c M_i(x+y)}
              \left(|x(D_1 P)_{x,y}|^2+|y(D_2 P)_{x,y}|^2\right)\,dx\,dy .
 \end{split}                                                     \tag{LE1}
\]
Here \(\mathcal R=D_1+D_2\), the radial evaluations use \(e^{-x},e^{-y}\), and take \(c=1/8\). Use convolution on \(\mathbb T^2\). Write \(K_L\) for the tensor product of two normalized copies of
\[
            \left|\sum_{j=0}^{L} e^{-j/L}\zeta^j\right|^2 .
\]
The normalized one-circle kernel has integral one, is comparable to \(L/(1+L^2|1-\zeta|^2)\) by the geometric series, and has degree \(L\). Set \(b_i=K_{L_i}*e_i\). Then
\[
 \boxed{\quad
      \sum_i\int e_i R_i\,dm\le C_r,\qquad
          \left\|\sum_i b_i\right\|_{L^2(\rho_n m)}\le C_r .
       \quad}                                                    \tag{LE2}
\]

Let \(T_L\) be a smooth compactly supported Fourier cutoff of the form
\(\phi(p/L)\phi(q/L)\) at indices \(p,q\), with fixed real even smooth \(\phi\) supported on \([-8,8]\). It acts by convolution. For \(u\) satisfying (BD1) of R518,
\[
 \boxed{\quad
    |T_{L_i}[(r_i-1)u_{t_i,t_i}]|\le C_{r,\phi} b_i .
       \quad}                                                    \tag{LE3}
\]
In particular neither estimate depends on the number of factors or on a prescribed inverse. Fixed finite lists of cutoffs may be used.

## 2. Conditional estimate with an arbitrary earlier density

For each starting index \(i\) and **any** nonnegative trigonometric polynomial \(H\) with integral one and degree at most \(10L_i\),
\[
       \sum_{j\ge i}\int e_j H\prod_{i\le h<j}r_h\,dm\le C_r .   \tag{LE4}
\]
The constant in this estimate does not depend on \(H\). It suffices by positivity to treat \((1+H)/2\) in place of \(H\). This makes the family uniformly positive for fixed \(L_i\). The family before this replacement is compact in the finite polynomial space since every coefficient has modulus at most one.

To prove (LE4), use the proof of (BD3) with \(H\) as the initial density before factor \(i\). Only the newly inserted factors must have strictly mixed nonconstant frequencies. Require every new power to exceed the degree bounds of all earlier densities including this initial one, with the band and sign margins of R518 §§2–3. The cancellation in (BD4) then works against the full probability \(H\prod_{h\ge i}r_h\). The bands, commutators and weight estimates may all be chosen uniformly for these initial densities. In detail, at step \(j\) the possible past polynomials form a finite union over \(i\le j\) of compact sets with positive minima, after the replacement. The bounds on norms, degree, and reciprocal minima are finite before choosing \(M_j\). The square roots have a uniform trigonometric approximation for the commutator, by a finite net or by polynomial approximation on the common interval of values. Choose the profile cutoffs in (BD3) with the largest required margins for this union. The shift bounds in (BD8) likewise use only the degree, coefficients and minimum. This proves the second term estimate in (LE4).

For the first term, use the identity (BD5) for \(|P|^2\) with the density path
\[
 q_H(a)=\chi(L_i a)H+
    \sum_{j\ge i}\chi(M_j a)H\left(\prod_{i\le h<j} r_h\right)(r_j-1).
\]
This is nonnegative by the ordering, with terminal value zero for large \(a\). The contribution at infinity in (BD5) now vanishes. The initial cutoff's remainder costs at most an absolute constant since \(\int H=1\),
\(\|\mathcal A^2H\|_1\le C L_i^2\), and
\(\int_0^\infty a\chi(L_i a)\,da=O(L_i^{-2})\).
The derivative norm follows by convolving with a smooth multiplier equal to one through degree \(10L_i\), whose twice differentiated kernel has first norm \(O(L_i^2)\) by summation by parts. The other remainders are bounded by the second term just proved exactly as in (BD6)–(BD9). This gives the total positive energy estimate with \(q_H\). On \(a\in[t_j,t_{j-1}]\), \(j\ge i\), all preceding cutoffs are one, all subsequent ones zero, and the current factor is interpolated between one and \(r_j\). Thus \(q_H(a)\ge\min(1,\min r)\,H\prod_{i\le h<j} r_h\). This proves (LE4). Smooth approximation of \(P\) follows by dilation and Fatou.

## 3. Smoothing and second norms

The first assertion of (LE2) follows from (LE4) with \(i=1,\ H=1\). Since every translate of \(K_{L_i}\) is an allowed initial probability, \(\|b_i\|_\infty\le C_r\). The polynomials \(b_i\) have degrees at most \(L_i\). The frequency gaps imply
\[
 \int b_i\rho_n\,dm=\int b_i R_i\,dm,\qquad
 \int b_i b_j\rho_n\,dm=\int b_i b_j R_j\,dm\quad(i<j).
\]
The last nonconstant new factor cannot be canceled by the preceding frequencies. Increase \(L_j\) so that \(K_{L_j}*R_j\le2R_j\) and for every \(i<j\) and every nonnegative polynomial \(B\) of degree \(\le L_i\) with \(\int B R_{i+1}\,dm=1\),
\[
        |K_{L_j}*(B R_j)-B R_j|\le R_j .
\]
These are uniform approximate identity bounds on compact sets fixed before \(L_j\), using positivity of each past density. It follows that \(\sum_i\int b_i\rho_n\,dm\le C_r\). For the cross terms take \(B=b_i/\int b_i R_{i+1}\,dm\) when the denominator is positive, and otherwise skip the zero polynomial. Then
\[
 \sum_{j>i}\int B b_j R_j\,dm
   \le\sum_{j>i}\int e_j(BR_j+R_j)\,dm\le C_r .
\]
Indeed use (LE4) starting at \(i+1\) with \(H=B R_{i+1}\), and use the first estimate of (LE2). Its degree condition follows from the ordering of the integers. Finally \(\int b_i R_{i+1}=\int b_i R_i\), with integrations against \(m\), by the same gap. Multiplying back and summing, together with the diagonal bound from \(\|b_i\|_\infty\), proves the second assertion of (LE2).

## 4. A localized mixed test

Fix a target point of the torus. In the left side of (LE3) the functional applied to \(U(t_i)=u_{t_i,t_i}\) has density \(W=(r_i-1)J\), where \(J\) is the translated convolution kernel of \(T_{L_i}\). Put \(M=M_i,\ L=L_i\), and use \(K\) for the corresponding translate of \(K_L\). By summation by parts twice in each variable,
\[
         |\mathcal A^h J|\le C_\phi L^h K\qquad(0\le h\le2).
\]
The same holds under angular complex shifts of magnitudes \(a,b\ge0\) with an extra factor \(C\exp(C L(a+b))\). Indeed multiplication of the coefficients by \(e^{\pm ap\pm bq}\) costs this factor on the support, including the scaled finite differences up to order two in each variable. The factors polynomial in \(La,Lb\) are absorbed by increasing the exponential constant. Thus for the two orientations of \(W\), shifting the lower frequencies and damping the high monomial as in (BD8) gives, for \(x,y\ge t\ge t_i\), \(t-t_i\le2/M\), a bound
\[
       C_{r,\phi} M^h e^{-cM(x+y)} K
\]
for the damped \(\mathcal A^h W\), \(h=0,2\). Here the damping is by \(e^{-|p|(x-t)-|q|(y-t)}\) on the indicated frequencies. We used \(M\) sufficiently large compared with \(L\) and \(Mt\le 2+1/10\).

Apply the radial integration by parts in (BD5) from \(t_i\) upward, with weight \((t-t_i)\chi(M(t-t_i))W\). The boundary term is \(\int U(t_i)W\,dm\). The Levi integral is bounded by \(C_{r,\phi}\) times the convolution of the first term of (LE1) against \(K\), since \(t_i+2/M\le t_{i-1}\). For the remainder apply (BD6)–(BD7) and the preceding damping bound. The scalar factor is at most \(C M^2(t-t_i)\), including the cutoff derivatives, and integration over \(t\le\min(x,y)\) gives at most \(C M^2xy\). This yields precisely the second term of (LE1) convolved with \(K\), up to the fixed constant. This proves (LE3).

The estimates control energies rather than all first order terms. In using them for a difference of radial traces, the linear term at the earlier radius needs a separate bound or a choice of radius. High frequencies outside the mixed windows require a separate analytic correction.
