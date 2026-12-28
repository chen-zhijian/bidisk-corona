# Every annihilator by two families of circles

26 December 2026. Approximation and endpoint. Write \(A=A(\mathbb D^2)\), \(m_2\) for Haar probability, \(P_0\) for probabilities on the torus representing the origin, and \(A^\perp\) for the complex measures there annihilating \(A\). This resolves the **phase and norm** issue for arbitrary origin laws mentioned at the end of [060, §6](../../output/pdf/bidisk-corona-2026-12-24/notes/060-transport-through-representing-measures.tex). The bounded inverse with analytic moments for these laws remains a hypothesis.

## 1. A weighted difference of powers

Every \(\tau\in A^\perp\) is a weak-star limit of
\[
                h_N\nu_N,\qquad h_N=(z^N-w^N)/\epsilon,\qquad
                   \nu_N\in P_0,\qquad
       \int |h_N|\,d\nu_N\le 2\|\tau\|_{\rm TV}+o(1).          \tag{TC1}
\]
The laws are carried by \(w^{2N}=z^{2N}\). They may be required to approach the uniform law on \(w^N=z^N\) in variation at any prescribed positive rate. The parameter \(\epsilon>0\) can be taken as small as desired for each fixed \(N\) after it has been selected. More precisely \(|h_N|\nu_N\) can be made to converge weak-star to \(2|\tau|\).

To prove this, first take \(\tau=q\,m_2\) for a trigonometric polynomial \(q\) annihilating the algebra. Split
\[
                    q=A_1-B_1,\qquad
 A_1\text{ has }j>0,\qquad B_1\text{ has }i>0                  \tag{TC2}
\]
in the two Fourier indices \((i,j)\). This is possible since \(q\) has no coefficient with \(i,j\le0\). No bound is needed on the norms of the pieces. Choose a real polynomial \(P\ge|q|\) with arbitrarily small uniform error, using Fejér approximation followed by a small constant. Put \(s=z^N,\ t=w^N\). Let \(\lambda_\pm\) denote Haar in \(z\) with the uniform choices \(w=\omega z,\ \omega^N=\pm1\). Their only frequencies are \((kN,-kN)\) with coefficients \((\pm1)^k\). Set
\[
 \begin{split}
 D_-&=\epsilon(P+\Re(\bar s q)),\\
 D_+&=1-\epsilon P+\epsilon\Re(\bar s(A_1+B_1)),\\
                      \nu_N&=D_+\lambda_+ + D_-\lambda_- .     \tag{TC3}
 \end{split}
\]
Both weights are nonnegative, taking \(\epsilon>0\) sufficiently small. Choose \(N>4d+4\) for a common degree bound \(d\) on \(P,A_1,B_1\).

The \(P\) terms have opposite signs so their central terms cancel, leaving only strictly mixed frequencies. The terms with \(\bar s\) before low shifts have frequencies \(((k-1)N,-kN)\). At \(k=0,1\) the combined terms are precisely
\[
              \epsilon\bar z^N A_1,\qquad
              \epsilon\bar w^N B_1                             \tag{TC4}
\]
respectively. Both have strictly mixed frequencies by (TC2). All the other terms and their complex conjugates are strictly mixed by the degree restriction. Thus \(\nu_N\) has constant coefficient one and belongs to \(P_0\).

On the plus family \(h_N\) is zero, and on the minus family it is \(2s/\epsilon\). Consequently
\[
       h_N\nu_N=(2sP+q+s^2\bar q)\lambda_-,\qquad
                    \int|h_N|\,d\nu_N=2\int P\,dm_2 .           \tag{TC5}
\]
Every coefficient with \(|i|,|j|<N-d\) of the first measure equals that of \(q\,m_2\). Indeed the frequencies for \(s,s^2\) times \(\lambda_-\) have at least one absolute index at least \(N\). Also \(|h_N|\nu_N=2(P+\Re(\bar s q))\lambda_-\) agrees with \(2P\,m_2\) on that same box. The variation distance of \(\nu_N\) to \(\lambda_+\) is at most \(\epsilon(2\|P\|_\infty+\|q\|_\infty+\|A_1+B_1\|_\infty)\). Its smallness does not change (TC5).

For general \(\tau\), convolve with positive product Fejér kernels. The resulting \(q_jm_2\) annihilate \(A\), converge weak-star to \(\tau\) and have norms at most \(\|\tau\|\). Also \(|q_j|m_2\to|\tau|\) weak-star, since every cluster point dominates \(|\tau|\) and has no larger total mass. Choose \(P_j\) with uniform error tending to zero, and \(N_j\to\infty\) as large as needed at each stage. Formula (TC5), uniform norm bounds and polynomial density prove all assertions of (TC1). One can simultaneously take \(d_j/N_j\to0\).

## 2. A sufficient and necessary moment estimate for pairs

For a fixed \(m\) and \(0<\delta<1\) keep the gap \(\delta\le|F|\le1\) on the **closed bidisk**, \(F\in A^{1\times m}\). Suppose the following estimate holds with \(K\) depending only on \(m,\delta\). For every such polynomial \(F\) and every polynomial choice in (TC2)–(TC3) there exist arbitrarily large \(N\), with some admissible \(\epsilon\), and measurable columns \(Z_N\) such that
\[
      F Z_N=1\ \ \nu_N\text{-a.e.},\qquad
      \int a h_N Z_N\,d\nu_N=0\quad(a\in A),\qquad
      \int |h_N|\,|Z_N|\,d\nu_N\le K\int |h_N|\,d\nu_N.           \tag{TC6}
\]
The \(N\)'s may depend on all the fixed inputs. Thresholds such as \(N\gg\deg F\) and any prescribed smallness of \(\epsilon\) are harmless. This estimate is weaker than asking for bounded solutions with all the moments of (LC2). Only the minus family enters (TC6). Even vanishing of the moments in the limit, for each fixed analytic polynomial \(a\), suffices with the other conditions unchanged.

Then for each \(\tau\in A^\perp\) there is a column measure \(Y\) such that
\[
     F Y=\tau,\qquad Y\perp A,\qquad
                 \|Y\|_{\rm TV}\le 2K\|\tau\|_{\rm TV}.           \tag{TC7}
\]
Indeed use (TC1) with (TC6) and take a weak-star limit of \(h_N Z_N\nu_N\), using a diagonal for finitely many moment tests at each stage if necessary. Multiplication by the fixed \(F\) is weak-star continuous. Under the stronger hypothesis \(\|Z_N\|_\infty\le K\), one obtains \(|Y|\le2K|\tau|\) by the positive-measure limit above.

For \(m=2\), (TC6) is equivalent, for all fixed gaps, to the uniform corona theorem for pairs. To see the forward implication use the determinant argument of [060, §6]. For an individual algebra inverse \(G\), put \(p=F^*/|F|^2,\ J=(-F_2,F_1)^{\mathsf T}\) and write \(G=p+J b\) on the torus with \(b\) continuous. Then
\[
          0=\int\det(G,dY)=\int\det(p,dY)-\int b\,d\tau .
\]
Thus \(\operatorname{dist}(b,A)\le 2K/\delta\), and subtracting \(J\) times an approximant from \(G\) gives an inverse of norm at most \((1+2K)/\delta+o(1)\). Existence of an individual inverse uses the closed bidisk gap and the character space of \(A\), whose characters are evaluations by polynomial density. Dilation, polynomial approximation with slack in the gap and normal limits give the bounded analytic assertion. Conversely the corona bound supplies a uniform algebra inverse for the polynomial rows by dilation and scalar correction. It gives (TC6) since \(h_N(0)=0\). In particular, for pairs it would suffice to have (LC2) for all origin probabilities. No reduction from (TC7) to arbitrary row lengths is used here.

## 3. Exact location of the additional terms

Take Fourier indices \(|i|<N/2,\ j\le0\). For an analytic polynomial tensor \(R\), the argument of (LC4) now gives
\[
       \widehat{R\nu_N}(i,j)=
          \widehat R(i,j)+\epsilon\widehat{R\,\bar w^N B_1}(i,j)
                 +\epsilon\widehat{R\,z^N\overline{A_1}}(i,j)
                 \quad (|i|<N/2,\ j\le0).                       \tag{TC8}
\]
The last term is identically zero because its first index is at least \(N-d\). The displayed nontrivial error has positive first index, potentially as low as 1. All other nonconstant terms either have positive second index or have first index at least \(N-d\). For instance the conjugate of \(\bar w^N B_1\) has positive second index. In the other coordinate the analogous defect involves \(A_1\). A simple size estimate using only the smallness of \(\epsilon\) would be invalid. Taking \(R=h_N\) leaves the entire low-frequency part of \(q\,m_2\) by (TC5), while the first norm of \(R\) stays \(2\int P\) in the sampling law.

This is precisely where the proof of (LC2) needs a new input. In particular the mixed perturbations in (MP2) leave a low rectangle unchanged. The terms (TC4) can enter that rectangle. Neither (TC6) nor the general corona conclusion has been proved here.
