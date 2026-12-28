# R522. An angular square sum test with arbitrarily high dimension

28 December 2026. Endpoint. The extra square sum in R521 can grow to the full number of active scales in squared norm, even on a single fixed non-atomic angular probability of full support with upper mass bounds of every order below one. The rows can have a constant bounded inverse. We also give a sufficient condition using only the mass at exceptional locations and scales.

## 1. A fixed law

Use \(B>2\) fixed in R521 and its kernels \(k_l\). There is a circle probability \(\beta\), non-atomic and of full support, such that for every \(0<s<1\),
\[
             \beta(I)\le C_s |I|^s
\]
on all arcs, but for each positive integer \(N\) some algebra pair \(F\) with \(\delta\le|F|\le1\), for any preassigned \(0<\delta<1\), satisfies
\[
                 Q_\beta(F)^2\ge c_{\delta,B}N .                 \tag{ASQ1}
\]
Use an increasing sequence of integers \(M_j\), \(j\ge1\), with \(M_{j+1}\) divisible by \(M_j\) and arbitrarily large relative to earlier choices. Set
\[
             b_j=2^{-j-10},\qquad
             E=\{\lambda:|1-\lambda^{M_j}|\le b_j
                                      \text{ for all }j\}.
\]
We describe a probability \(\sigma\) on \(E\). At step \(j\) use closed arcs of radius \(a_j=b_j/(2M_j)\) centered at \(M_j\)-th roots of unity. Use all arcs at step one, and inside each retained arc keep all the next arcs entirely contained there. Every parent has at least \(c a_j M_{j+1}\) children for an absolute \(c>0\). Split masses equally among children, starting with equal masses. This defines a probability on the nested intersection. If \(m_j\) is the largest interval mass, then
\[
       m_j\le M_j^{-1} C^j\prod_{h<j}b_h^{-1}.
\]
Require, for instance, \(\log M_j\ge j^4+100j\), in addition to the separation below. Then \(m_j\le C_s a_j^s\) for each \(s<1\). For \(a_{j+1}\le |I|\le a_j\), the arc meets at most a constant number of level \(j\) parents. For \(|I|<1/M_{j+1}\), use \(C m_{j+1}\). Otherwise use the number of children met and the equal splitting to bound the mass by \(C m_j |I|/a_j\le C_s |I|^s\). Increasing constants for large arcs proves the claimed estimates for \(\sigma\), hence also for \(\beta=(\sigma+m)/2\), where \(m\) is angular Haar.

## 2. Bounded analytic data

On the angular circle use real polynomials
\[
        A_j(\lambda)=|1-\lambda^{M_j}|^2/4,\qquad
        p_j=A_j\prod_{h<j}(1-A_h),\qquad D_j=\sum_{h\le j} M_h .
\]
These are nonnegative with \(\sum_{j\le N}p_j\le1\) by telescoping. The angular coefficient \(\lambda^{D_j}p_j(\lambda)\) is a polynomial with powers between zero and \(2D_j\). Thus
\[
       P_N(\zeta,\zeta\lambda)
               =\sum_{j\le N}\zeta^{2D_j}\lambda^{D_j}p_j(\lambda)
\]
defines an analytic bidisk polynomial of norm at most one. For \(\lambda\in E\), and \(1/M_j\le t\le2/M_j\), the factor \(A_j(\lambda e^{it})\) is bounded below absolutely. Each earlier defect satisfies
\[
        |1-(\lambda e^{it})^{M_h}|
                        \le b_h+2M_h/M_j .
\]
Taking the ratios large ensures \(\sum_{h<j} A_h(\lambda e^{it})\le1/4\), so \(p_j(\lambda e^{it})\ge c>0\). Since \(2D_j\asymp M_j\), integrating over these shifts against \(k_{2D_j}\) gives a positive contribution bounded below independently of \(j\). Integrate next over \(\sigma\). The pair
\[
                  F=(\delta,\sqrt{1-\delta^2}\,P_N)
\]
proves (ASQ1), and \((1/\delta,0)^{\mathsf T}\) inverts it. In particular bounds on the size of small arcs without lower bounds on neighboring arcs do not suffice for the square sum criterion. For every finite test one can also approximate \(\beta\) weakly by strictly positive trigonometric polynomial densities preserving half the lower bound, since the finitely many kernel averages are continuous.

## 3. A sufficient condition with exceptional mass

Here is one useful variant in the other direction. For dyadic \(L\) define \(w_L=k_L*\beta\) as in R521. Fix \(B>2\) and \(a>0\) sufficiently small depending on \(B\). For \(A>0\) set
\[
   E_L=\{v:\ w_L(v)> A L\,\beta(I(v,a/L))\},\qquad
             \mathcal E=\sum_{L=1,2,4,\ldots}\int_{E_L} w_L\,dm .
\]
Use open arcs, immaterial for Haar integration at the centers. For any bounded analytic column \(f\),
\[
        Q_\beta(f)^2
          \le C_B A\|f\|_\beta^2+
                                  C_B\mathcal E\|f\|_\infty^2.   \tag{ASQ2}
\]
Indeed \(w_L(v)\le (1+L d(v,u))^B w_L(u)\) by the kernel formula, without doubling. For any polynomial \(Q\) of degree at most \(2L\), the maximal estimate in the proof of (AO12) therefore applies with \(w_L\), taking a sufficiently large decay exponent and maximal exponent. It gives
\[
 \int_{E_L^c}|Q|^2 w_L\,dm
       \le C A\int |Q|^2d\beta+C_B a^2\int |Q|^2w_L\,dm .
\]
For this calculation average \(|Q(u)|^2\) on \(I(v,a/L)\) as in (AO12) and use the defining bound on \(E_L^c\) for the first term. The error is absorbed after adding the integral on \(E_L\) to both sides. Apply to each coefficient with \(L\le l<2L\), using comparability of the weights in that group and \(\sum_l |f_l(v)|^2\le\|f\|_\infty^2\) by ray Parseval. This proves (ASQ2). In particular if \(\mathcal E\) is bounded the estimate in R521 gives a bounded second-norm inverse for \(h=1\), with constants allowed to depend on \(A,B,\mathcal E,\delta\). The cost for a general \(h\) under this criterion can include its supremum norm, so (AO2) does not follow by the same argument.

The example in §2 suggests a separate treatment of scales where the angular law lives on very small parts of reciprocal-degree intervals. Failure of (ASQ2) to give a uniform cost at those scales says nothing by itself about the actual inverse.
