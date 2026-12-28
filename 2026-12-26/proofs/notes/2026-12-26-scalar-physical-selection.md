# Scalar selection in both coordinates at the non-strict endpoint

26 December 2026. Endpoint track. Use (PF1)–(PF8) of [Positive index tests](2026-12-26-positive-frequency-tests.md). Assume **both**
\(S_z\le1\) at the fixed gap for pairs and \(d>0\) in (PF2).
The second assumption says that (SA6) fails, a potentially stronger assumption than failure of the full corona assertion. This note states necessary conditions only.

Let \(F,\sigma,\widetilde\sigma\) be any sequences as in (PF4) with \(\epsilon\downarrow0\), \(\int B\sigma\to d\), and let \(d\mu=|\sigma|\,d\omega\). For an integer \(n\ge1\) write \(P_n\) for Poisson convolution in \(z\) at radius \(e^{-1/n}\). All scales below may depend on the index of the sequence.

## 1. Statement

For each \(n\) there are measurable sets \(E_n\) and analytic functions \(A_n\) in the bidisk algebra, of norm at most \(1+o(1)\) and of \(z\)-order at least \(L n\) with \(L\to\infty\), such that
\[
 \begin{split}
  \int |A_n-\mathbf1_{E_n}|\,d\mu&=o(1),\\
  \|P_n\sigma-\mathbf1_{E_n^c}\sigma\|_1&=o(1),\\
  \|P_n(\mathbf1_{E_n}\sigma)\|_1&=o(1),\qquad
  \|(I-P_n)(\mathbf1_{E_n^c}\sigma)\|_1=o(1).                  
 \end{split}                                                     \tag{SP1}
\]
All errors tend to zero uniformly for \(1\le n<\infty\), but the sets and functions may vary. The same conclusions hold in \(w\) with the same density \(\sigma\), by symmetry since \(\|\sigma-\widetilde\sigma\|_1=o(1)\). Here and below the sets denoted by \(E_n\) are the **high** portions.

The estimates are scalar and use the original product Fourier variable, not the abstract Wold coordinate of a weighted space. The limits are unchanged if \(P_n\) in (SP1) is replaced by Poisson convolution at radius \(e^{-c/n}\) for any fixed \(c>0\). The substitutions also hold with any fixed smooth even compactly supported multiplier \(S_n\) equal to one near the origin in the rescaled frequency \(k/n\).

## 2. Producing a high analytic multiplier

We give the proof in \(z\). Abbreviate \(\ell(a)=\int B a\). Let \(L\to\infty\) be integers tending to infinity sufficiently slowly. Put
\[
                  k=\lfloor n/L\rfloor,\qquad D=(L+1)n .
\]
Apply (11) of [Moving fibers](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex) with the same **parent row**, fixed slack \(L^{-3}\) at each fixed \(L\), and with \(D/(k+1)\le L(L+1)\). It gives
\[
       1-h=z^{-k}F G,\qquad h\in z^{Ln}\mathcal A,\qquad
       \|h\|_\infty\le1+L^{-3},\qquad \|G\|_\infty\le C_L .      \tag{SP2}
\]
The bounds \(C_L\) are uniform in the row and \(n\). Choose \(L\) slowly enough that \(L C_L\epsilon\to0\). Write \(H=h/(1+L^{-3})\). For \(1\le M\le L\), let
\[
                     A=\frac1M\sum_{l=1}^M H^l .
\]
Then \(\|A\|_\infty\le1\), it has order at least \(Ln\), and for any \(\alpha\in z^k Z_1^+\) of bounded norm and distance \(O(\epsilon)\) from \(W_1^+\),
\[
                          \ell((1-A)\alpha)=o(1) .              \tag{SP3}
\]
Indeed telescope \(1-H^l\). Each step uses (PF8) on \(H^i\alpha\), with the extra normalization costing \(O(L^{-3})\). Multiplication by \(H^i\) preserves the required indices and the distance bound. No estimate on a product of many row inverse norms is needed.

One can choose \(M\) with \(L^{1/4}\le M\le L\) for which \(A\) is close in \(L^1(\mu)\) to an indicator. Here is an explicit choice. Let \(b=\lfloor\sqrt{\log L}\rfloor\) and take a list of integers in this range with ratios greater than \(e^{3b}\), with length tending to infinity. The annuli
\[
                  e^{-b}/M<|1-H|<e^b/M
\]
are disjoint. Select one of \(\mu\)-mass \(o(1)\) and put \(E_n=\{|1-H|\le e^{-b}/M\}\). On this set \(|1-A|\le e^{-b}\) by telescoping. Outside the larger threshold, \(|A|\le2 e^{-b}\) by summing powers. This proves the first line of (SP1), and
\[
    \|A(1-A)\sigma\|_1=o(1),\qquad
    \|A\sigma\|_1+\|(1-A)\sigma\|_1=1+o(1).                    \tag{SP4}
\]
The construction works uniformly in \(n\).

## 3. Elimination on the low part

For \(P=P_n\), positivity of its kernel gives for every \(a\in L^1\)
\[
            \|A P a\|_1\le\|a\|_1\|P |A|^2\|_\infty^{1/2}
                   \le \|a\|_1(1/M+4e^{-L})^{1/2}.              \tag{SP5}
\]
In fact the squared modulus of \(q_M(t)=M^{-1}\sum_{l=1}^M t^l\) has a harmonic majorant in the disk with value \(1/M\) at zero, given by its Poisson integral on the boundary. Compose this majorant with \(H(z,w)\) in the \(z\)-disk for each fixed \(w\). It dominates \(|A|^2\) up to the boundary, and at radius \(e^{-1/n}\) one has \(|H|\le e^{-L}\). The Poisson kernel bound gives (SP5). It also follows directly that \(\|P(A\sigma)\|_1\le e^{-L}\) by analytic evaluation on the slices.

Put \(\tau=(1-A)\sigma\). The two terms \(A\sigma,\tau\) are in \(Z_1^+\) and have distance \(\le2\epsilon\) from \(W_1^+\). By (PF5), (SP4), taking real parts and using \(\ell(\sigma)\to d\), we have
\[
                \Re\ell(\tau)=d\|\tau\|_1+o(1).                \tag{SP6}
\]
We claim that \(\ell((I-P)\tau)=o(1)\). For \(k=0\), (SP3) applies directly to \((I-P)\tau\) because convolution in \(z\) preserves \(W_1^+\). When \(k\ge1\), cut off the frequencies through \(k\) of \((I-P)\tau\) with a smooth cutoff \(S_k\) having bounded convolution norm and support through \(2k\). The removed part has \(L^1\) norm \(O(k/n)\|\tau\|_1=o(1)\). Indeed \(S_k\tau\) is analytic of degree \(\le 2k\) in \(z\), so integrate its radial derivative using the circle Bernstein inequality in \(L^1\) and radial contraction. The remainder belongs to \(z^kZ_1^+\), with norm bounded and distance \(O(\epsilon)\) from \(W_1^+\). Apply (SP3) to this remainder, **before** adding the small cutoff term back. Thus
\[
       \ell((I-P)\tau)=\ell(A(I-P)\tau)+o(1)=o(1)
\]
by (SP4)–(SP5) and the fixed bound on \(B\).

Now (PF5), applied to \(P\tau\), yields
\[
                   d\|\tau\|_1\le d\|P\tau\|_1+o(1).
\]
Since \(d>0\) and \(P\) is contractive, the loss of norm is \(o(1)\).

## 4. Why nearly preserving norm here gives convergence

On each \(z\) fiber factor \(\tau=b c\) analytically by the disk \(H^1\) factorization with \(\|b\|_2^2=\|c\|_2^2=\|\tau\|_1\) on that fiber. Denote the fiber norm by \(a\), the loss by \(u=a-\|P\tau\|_1\), and the radius by \(r\). Then
\[
       a-u\le\|b_r\|_2\|c_r\|_2,\qquad
       \|b-b_r\|_2^2\le a-\|b_r\|_2^2\le 2u ,
\]
and similarly for \(c\), with the zero fiber trivial. The first estimate uses analyticity and the second uses \(0\le r^j\le1\) on each coefficient. It follows that \(\|\tau-P\tau\|_1\le2\sqrt{2au}\) on the fiber. Integrate this numerical estimate using Cauchy–Schwarz. There is no need to choose the factorizations measurably. We conclude \(\|\tau-P\tau\|_1=o(1)\). Together with the estimate for \(P(A\sigma)\) and (SP4), this proves all of (SP1).

For the change of radius use the same argument, with \(cL\) in the exponent of (SP5) and \(O(ck/n)\) in the cutoff error. For a smooth cutoff, \(S_n(A\sigma)=0\) eventually by the lower index support. On the low part \(S_n\tau=\tau+o_{L^1}(1)\). To see this, take any large fixed \(c\) and first replace \(\tau\) by its radius \(e^{-c/n}\) value. The multiplier of \(I-S_n\) after this smoothing has convolution norm tending to zero as \(c\to\infty\), uniformly in \(n\). Indeed the real-line symbol \((1-\chi(x))e^{-c|x|}\) vanishes near zero, and its Fourier transform has first norm controlled by the first norms of the function and its second derivative, which both tend to zero. Use Fourier inversion by rotations. First take the sequence limit at fixed \(c\), then let \(c\to\infty\).

## 5. Consequences across scales

For fixed \(C\ge1\) the difference of the indicators for \(n\le n'\le C n\) tends to zero in \(L^1(\mu)\), uniformly. For the high part use the \(z\)-order of \(A_n\sigma\) and Poisson contraction at \(e^{-1/n'}\), at most \(e^{-L/C}\). For the low part use the factorization in Section 4. At a larger radius its two squared differences only decrease. Thus the two smoothings have the same limit in first norm. This proves the indicator assertion and shows, in particular, that every smooth band supported on a fixed positive multiple of an octave has \(L^1\) norm \(o(1)\) on \(\sigma\).

For **arbitrary** \(n\le n'\), one has \(\mu(E_{n'}\setminus E_n)=o(1)\). Indeed \(\tau\) from Section 3 is reproduced to small error by \(P_{n'}\) as just proved, hence \(\|A_{n'}\tau\|_1=o(1)\) by (SP5) at \(n'\). Apply (SP4) at both scales. The constants in these assertions do not count the number of intervening octaves. For \(n=1\) we have \(\mu(E_1)\to1\), since \(\|P_1\tau\|_1\le e^{-1}\|\tau\|_1\) by strict positivity of the \(z\) index. For sufficiently large \(n\) depending on the density, \(\mu(E_n)\) is arbitrarily small up to the uniform error in (SP1), by Poisson convergence. Thus any fixed finite number of quantiles strictly between zero and one can be chosen with consecutive ratios tending to infinity.

The mechanism also gives simultaneous subsets in the two variables. If \(A=A_n^z,\ C=A_l^w\) are the scalar selectors constructed for either variable, the four products of \(A,1-A\) and \(C,1-C\) times \(\sigma\) belong to \(Z_1^+\) and are within \(4\epsilon\) of \(W_1^+\). Each differs in first norm by \(o(1)\) from the restriction of \(\sigma\) to its corresponding measurable rectangle of events. As in (SP6) each is norming in real part up to \(o(1)\) on its own mass. This argument extends to a **fixed** number of conditions, or to normalized pieces whose masses are bounded below by a fixed constant. It does not justify summing errors over an unbounded partition.

Finally \(\mu\) cannot stay uniformly absolutely continuous with respect to any sequence \(\nu\) of probabilities representing zero, in either (SP1) or its symmetric version. For this assertion use the actual averages \(A_1=q_M(H)\) of Section 2. The harmonic majorant in (SP5) has integral \(1/M\) after composition with \(H\) against \(\nu\), since \(H(0,0)=0\) and the majorant is harmonic polynomial. Hence
\[
                    \int |A_1|^2\,d\nu\le1/M,\qquad
                    \int |A_1-1|\,d\mu=o(1) .                  \tag{SP7}
\]
In particular there are sets of \(\mu\)-mass tending to one whose \(\nu\)-mass tends to zero **uniformly over all such \(\nu\)**. The same applies to \(\mathcal P_z\), since \(H\) is divisible by \(z\), with variables exchanged for \(\mathcal P_w\).

This places an additional restriction beyond concentration of the original signed densities. The example in Section 3 of [Positive index tests](2026-12-26-positive-frequency-tests.md) has normalized absolute density depending only on \(z\bar w\), so its own positive law represents zero. The scalar Fourier example cannot be norming in the setting of the present note.
