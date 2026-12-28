# R352. An explicit exponent for delayed division and a cost of dominating ordered laws

27 December 2026, endpoint. Working proof. We compute the optimal two scalar coefficients for the binary recursion of [P01 (17)–(18)](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex) when the coefficients need not add to one. Their logarithms give an obstruction to common domination of the separated laws of [R347](2026-12-27-r347-a-mixed-test-on-interior-circles.md), even after replacing each law by any probability with approximately the same analytic moments. The obstruction holds for unbounded grid sizes with no rate relative to the errors.

## 1. Binary coefficients

Use \(s=S_z(m,\delta)\), \(A=A(\mathbb D^2)\), fixed \(m,\delta\), \(0<\delta<1\), and \(\delta\le |F|\le1\) on the closed bidisk. The case \(s<1\) gives uniform inversion by scalar correction. In the remaining cases put
\[
       R(s)=1+\sqrt{1-s^{-2}},\qquad
                  \gamma(s)=\log_2 R(s),\quad s\ge1.
\]
For \(S>1\) write \(\tau=1/S,\ d=\sqrt{1-\tau^2},\ b=\tau/(1+d)\), so that \(b\tau=1-d\). Define on the closed disk of radius \(S\), using \(y=x/S\),
\[
         h_0(x)=\left(\frac{1-\tau y}{1-b y}\right)^2,\qquad
         h_1(x)=\left(\frac{d}{1-b y}\right)^2 .                  \tag{BCD1}
\]
They are analytic and zero-free on a neighborhood of this disk, \(h_0(0)=h_1(1)=1\), and
\[
                    |h_0(x)|+|h_1(x)|\le R(S).
                                                                    \tag{BCD2}
\]
Indeed on \(|y|=1\) the sum is \((2-2\tau\Re y)/|1-b y|^2=1+d\). Use subharmonicity or test against all constant scalar phases.

This bound is optimal for that disk and those two normalizations. On the unit circle write \(p_0=1,\ p_1=P_\tau\) for the Poisson densities relative to normalized Haar. The moduli in (BCD1) are \(R(S)p_j/(p_0+p_1)\). Their logarithms have integral zero against the respective \(p_j\), by harmonicity. For any competing pair \(f_j\) analytic in the disk and continuous up to its circle, the integrals of \(\log|f_j(Sy)|\) against the same measures are nonnegative by the submean inequality (use a decreasing regularization if needed). Pointwise
\[
 \frac{\sum_j p_j\log(|f_j|/|h_j|)}{p_0+p_1}
              \le \log\frac{|f_0|+|f_1|}{R(S)} .
\]
Integrate with weight \((p_0+p_1)/2\). This proves optimality for these two coefficients, without a claim for division or larger branching.

## 2. Delayed division

For every \(\gamma>\gamma(s)\) and \(\epsilon>0\), uniformly for integers \(D>n\ge0\),
\[
 \begin{split}
     z^n&=FG+z^D H,\qquad \|H\|_\infty\le s+\epsilon,\\
     \|G\|_\infty&\le C_{m,\delta,\epsilon,\gamma}
                   (1+\log(1+D/(n+1)))^\gamma .                 \tag{BCD3}
 \end{split}
\]
In fact one may use \(\gamma=\gamma(S)\) for any \(s<S\le s+\epsilon\). This uses (11) of P01 **only at bounded ratios**.

For each \(a\ge1\) take \(P_a=z^a H_a,\ z^a(1-P_a)=F G_a\) with \(\|H_a\|\le S\) and uniformly bounded \(G_a\), from (11) at \(a,2a\). Put \(P_0=H_0=1,\ G_0=0\). For \(i\ge j\) the cost of \(P_i(1-P_j)\) as a parent product is bounded by the norm of \(z^{i-j}H_i G_j\). For \(a<c\le2(a+1)\) the cost of \(P_a-P_c\) is also bounded. Use \(z^a=FX+z^cY\) from (11), so \(P_a(1-P_c)=F H_a(X(1-P_c)+YG_c)\), then subtract \(P_c(1-P_a)\).

For \(a<b'<c\) and lifts \(J_{a b'},J_{b' c}\) of the two differences use
\[
           h_0(P_{b'})J_{a b'}+h_1(P_{b'})J_{b' c}.
\]
The discrepancy from lifting \(P_a-P_c\) is the sum of \((1-h_0(P_{b'}))(P_a-P_{b'})\) and \((1-h_1(P_{b'}))(P_{b'}-P_c)\). Factor out \(P_{b'}\) in the first coefficient and \(1-P_{b'}\) in the second, leaving bounded analytic factors by (BCD1). The products with the respective differences are differences of the bounded-cost terms already proved. Thus one step costs at most \(R(S)\) times the larger child cost plus a fixed constant. No identity \(h_0+h_1=1\) is needed.

Balance the chain \(n,2n,4n,\ldots,D\), starting at \(0,1\) for \(n=0\) and stopping at \(D\) without overshoot. For \(l\) intervals the height is at most \(\lceil\log_2 l\rceil\). Sum the geometric bound with \(R(S)>1\) to obtain a lift \(J_{nD}\) of cost at most \(C_S l^{\gamma(S)}\). Finish with \(G=G_n+z^n J_{nD}, H=z^n H_D\), and use \(l\le C(1+\log(1+D/(n+1)))\). Constants may diverge as \(S\downarrow s\). In particular (BCD3) at \(s=1\) recovers all strictly positive exponents.

## 3. The information in the ordered laws

Use \(k=2^h,\ h\ge1\), with \(k\) probability laws \(\sigma_i\) on the closed bidisk. Suppose there are \(P_j\in A\), \(\|P_j\|\le S\), one for each cut \(1\le j<k\), such that, for \(\ell=0\) when \(i\le j\) and \(\ell=1\) when \(i>j\),
\[
        \left|\int \log |h_\ell(P_j)|\,d\sigma_i\right|\le u .  \tag{BCD4}
\]
This is an analytic moment test since (BCD1) has bounded analytic logarithms for fixed \(S\). Use the complete balanced binary tree with leaves \(1,\ldots,k\). For each leaf form
\[
       W_i=\prod_{\text{cuts }j\text{ on its path}}
                            \frac{h_\ell(P_j)}{R(S)}
\]
with the corresponding directions. Then
\[
      \sum_i|W_i|\le1,\qquad
      \int\log |W_i|\,d\sigma_i\ge-h(\log R(S)+u).               \tag{BCD5}
\]
Only the integrals of the separate logarithms are needed.

For any common probability \(\omega\), if \(\int |J|\,d\sigma_i\le D\int |J|\,d\omega\) for every \(J\in A\) and every \(i\), then
\[
       D\ge \sum_i\int|W_i|\,d\sigma_i
            \ge k^{\,1-\gamma(S)-u/\log 2}.                     \tag{BCD6}
\]
Only the specified \(k\) test functions are needed. This includes domination as measures. For squared norms the same assertion holds for the constant on the **integrals of squares**, by using analytic square roots of these products. Such roots exist by the explicit formulas.

Let \(I\) be the uniform index and \(X\) the sample conditionally drawn from \(\sigma_I\). Write \(\bar\sigma=k^{-1}\sum_i\sigma_i\) and \(\pi_i=d\sigma_i/(k\,d\bar\sigma)\). With natural logarithms the mutual information satisfies
\[
      \int\sum_i\pi_i\log(k\pi_i)\,d\bar\sigma
         \ge (1-\gamma(S)-u/\log 2)\log k .                      \tag{BCD7}
\]
Indeed \(\sum_i\pi_i\log(\pi_i/|W_i|)\ge0\) by concavity of the logarithm and \(\sum|W_i|\le1\), using zero contributions for \(\pi_i=0\). Integrate and apply (BCD5). If both coordinate marginals are constant across labels, neither coordinate separately carries information about \(I\). This applies to Haar angular marginals on the torus, not to the variable radii of (ICT2).

## 4. Shifted laws and their replacements

Use probabilities \(\nu_i=\rho_i\,dm_2\) with trigonometric polynomial densities of degrees at most \(D_i\) in both coordinates, with positive integers \(D_i<L_{i+1}\le D_{i+1}\). Suppose
\[
       \left|\int z^{-L_i} F J\,d\nu_i\right|
                      \le e\|J\|_\infty\quad(J\in A^m).          \tag{BCD8}
\]
These conditions follow from (ICT5) with \(e=\lambda+\text{slack}\) and need no Haar marginal assumption. For each cut put \(n_j=D_j+1\), and use \(P_j=z^{n_j}H_{n_j}\) from §2 (indexed here by the cut). For \(i\le j\), the mean of any analytic function of \(P_j\) regular on a neighborhood of \(|x|\le S\) is its constant value at zero by the delay and the degree. For \(i>j\) we have
\[
       \left|\int (1-P_j) J\,d\nu_i\right|
                  \le C_S e\|J\|_\infty\quad(J\in A)
\]
by (BCD8) and \(n_j\le L_i\). The analytic logarithm of \(h_1\) chosen to vanish at one has bounded quotient by \(1-x\). Hence (BCD4) holds with \(u=C_S e\). Constants here also depend on \(m,\delta\).

Any probability replacement of each law with error at most \(\xi\) on the algebra unit ball retains (BCD4) with \(u=C_S(e+\xi)\). This includes the interior law at radius \(\exp(-\theta/D_i)\) in both coordinates with the same angular density, at \(\xi\le C\theta(1+|\log\theta|)\) for \(0<\theta<1\). Move the two Poisson convolutions to \(\rho_i\) as in (ICT7). The estimate is independent of all degrees of the analytic tests and of \(k\).

Thus for any \(\beta<1-\gamma(s)\) and sufficiently small \(e,\xi\) fixed before the number of cells, every such common domination costs at least \(k^\beta\). First choose \(S>s\) sufficiently close, then the two errors. Under hypothetical failure and \(s\le1\) this permits every \(\beta<1\). Mixture domination always costs at most \(k\). For a non-dyadic list apply the estimate to its first \(2^{\lfloor\log_2 k\rfloor}\) members with the resulting fixed factor. On a grid of two independent ordered **indices** as in [R307 (JL1)–(JL2)](2026-12-27-r307-prescribing-the-joint-law-of-the-two-orders.md), take the products of the two systems of \(W_i\) with their corresponding parameters, giving the sum of the two logarithmic lower bounds. The common domination cost then has the corresponding product lower bound. No independence of the physical coordinates is required.

This obstructs one way to sum the analytic coefficients of [R348](2026-12-27-r348-mixed-inverses-on-arbitrarily-placed-radial-bands.md) against different cells. It does not estimate the smaller class of correlations with \(F\) itself. A separate issue is whether using several cuts at the same recursion step improves the binary exponent. The optimality in §1 does not give a lower bound on the exponent for the parent problem.
