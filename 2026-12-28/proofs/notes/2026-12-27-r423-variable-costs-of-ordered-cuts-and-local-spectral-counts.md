# R423. Variable costs of ordered cuts and local spectral counts

27 December 2026. Endpoint. Working proof. We track the cost of [R418](2026-12-27-r418-sublinear-gluing-by-ordered-cuts-of-a-carleson-density.md) as the exponent approaches its lower limit. The first method groups the exponential weights of [R353](2026-12-27-r353-exponential-weights-at-many-ordered-cuts.md) into shells and sums the ordered lifts by parts. Their number can now vary without a hidden branching constant. A second, binary method does better close to the non-strict endpoint. We apply it to power transfer with an explicit dependence on the **original** one-slice budget. The last sections give a spectral comparison for arbitrary increasing power-transfer costs, including costs slower than every positive power.

## 1. Statements and inputs

Fix \(m\ge1,\ 0<\delta<1\). Use \(A=A(\mathbb D^2)\) and all rows \(F\in A^{1\times m}\) with \(\delta\le |F|\le1\) throughout the closed bidisk. Norms of vectors are Euclidean. Constants may depend on \(m,\delta\). Write \(s=S_z(m,\delta)\) as in [P01](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex). For \(0<\tau\le1\) put
\[
 \begin{split}
 Q(\tau)&=1+\inf\{K\ge1:\ \forall F\ \exists V\in A^m,\
      \|V\|_\infty\le K,\ 1-FV\in zA,\ \|1-FV\|_\infty\le s+\tau\},\\
 \Lambda_\tau&=Q(\tau/16)+\log(e/\tau).
 \end{split}                                                     \tag{QOC1}
\]
This is finite at each positive tolerance by definition and the finite slice bound. If \(s<1\), uniform inversion follows from \(V/(FV)\). Consider \(s\ge1\) for the statements involving \(Q\).

* The graph estimate (SCG11) of R418 holds with \(C_\gamma M^\gamma\) replaced by
\[
       C M^{1-a_0}\log(eM)\,[\log(e\log(eM))]^2,\qquad
             a_0=\frac4\pi\arctan(1/S_0),                       \tag{QOC2}
\]
where \(S_0>1\) is the fixed centered disk bound from (SCG5). Under \(s\le1\) there is also the bound
\[
          C\,\gamma^{-1}(1+K_{c\gamma}) M^\gamma
                      \qquad(0<\gamma\le1).                     \tag{QOC3}
\]
Here \(K_\epsilon\) is the **mask adjustment** cost in R418 §8. We do not identify it with \(Q(\epsilon)\).
* For \(D>n\ge0\) integers put \(L=1+\log(1+D/(n+1))\). At \(s=1\), for every \(0<\eta,\gamma\le1\) there are \(G\in A^m,H\in A\) with
\[
 z^n=FG+z^D H,\qquad \|H\|_\infty\le 1+\eta,\qquad
 \|G\|_\infty\le C(\Lambda_\eta+\gamma^{-2}\Lambda_{c\gamma^2} L^\gamma).
                                                                    \tag{QOC4}
\]
The corresponding estimate at \(s>1\) is (QOC15) below. These delay bounds use only (QOC1) for the variable budget.
* Suppose for all \(n,D,F\) the same power equation is available with terminal norm \(\le M_*\) fixed and column bound \(\mathcal B(L)\), where \(\mathcal B:[1,\infty)\to[1,\infty)\) is nondecreasing. For arbitrary finite commuting contractions \(S_1,S_2\), write \(R=F(S_1,S_2)\) and \(d(h)=\operatorname{rank}\mathbf1_{[0,h^2]}(RR^*)\). We obtain
\[
 \boxed{\quad d(h)\le e^{-T}d(L_0h)\quad
      \text{if } T\ge1,\quad 0<h\le c/\mathcal B(C T).\quad}     \tag{QOC5}
\]
The constants \(c,C,L_0>0\) can be chosen using only \(M_*\) and a fixed bound for the short lifts at \(D\le2(n+1)\), besides \(m,\delta\). We can always use [P01 (11)](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex#L530) at slack one for the short lifts. No regular variation of \(\mathcal B\) or positive lower growth exponent is required. At \(s\le1\) there is a variant for every fixed \(L_0>1\), with a near-contraction requirement on \(M_*\).

For example, if \(s=1\) and **additionally** \(Q(\tau)\le C_\beta\tau^{-\beta}\) for some \(\beta>0\), then on all such pairs of dimension \(d\ge1\),
\[
             \|(RR^*)^{-1/2}\|\le
                C_\beta'[\log(e+\log d)]^{2+2\beta}.            \tag{QOC6}
\]
In (QOC4)–(QOC6) the notation \(c,C\) allows different fixed positive constants at different occurrences. Section 7 gives estimates without any rate assumption on \(Q\).

## 2. Summation over shells of ordered pairs

Work in \(A\) or in \(H^\infty(\mathbb D^2)\). Suppose a finite scalar list \(p_0,\ldots,p_n\), \(n\ge2\), satisfies
\[
     p_j(1-p_i)=FW_{ij},\qquad \|W_{ij}\|_\infty\le B
                                  \qquad (0\le i<j\le n).
\]
No diagonal products are assumed. Take a scalar function \(b\) holomorphic on a neighborhood of the closed ranges and of \(0,1\), with \(b(1)=a,\ b(0)=-a,\ 0<a\le1\). On the ranges assume
\[
   |\Re b|\le1,\qquad |b|\le U,\qquad
     \left|\frac{b-a}{1-p}\right|,\quad
     \left|\frac{b+a}{p}\right|\le V,\qquad U,V\ge1 ,
\]
where \(p\) is the argument and the quotients have their removable values. Then
\[
 \begin{split}
 p_0-p_n&=FW+\sum_{j=1}^n h_j(p_{j-1}-p_j),\\
 \sum_j|h_j|&\le C n^{1-a}\log(en),\\
 \|W\|_\infty&\le C BUV n^{1-a}\log(en)
                     \min\{\log(en),(1-a)^{-1}\}.
 \end{split}                                                     \tag{QOC7}
\]
At \(a=1\) interpret the last inverse as infinity. Constants here are absolute. If every input product is given only up to scalar errors of norms at most \(e_0\), the output identity is valid up to an error bounded by the last expression with \(B\) replaced by \(e_0\).

Take the least dyadic integer \(N\ge n\). Write \(u_i=b(p_i)\) for \(0\le i\le n\) and extend it by \(a\) on the left and \(-a\) on the right. Set
\[
 h_j=\exp\left(\frac12\sum_{\ell=2}^{2N-1}
              \frac{u_{j-\ell}-u_{j+\ell-1}-2a}{\ell}\right).
\]
The omission of \(\ell=1\) also occurs in [R377 §4](2026-12-27-r377-ordered-cuts-by-effective-graph-count.md) and R418 §4. For \(q\in\{2,4,\ldots,N\}\) let \(E_{jq}\) be the exponent restricted to \(q\le\ell<2q\), and \(H_{jq}\) the exponential of the part with \(\ell\ge2q\). Thus \(H_{j1}=h_j\) with the same tail convention. Then
\[
     h_j-1=\sum_{q\ge2} H_{jq} D_{jq} E_{jq},\qquad
          D_{jq}=\int_0^1 \exp(t E_{jq})\,dt                    \tag{QOC8}
\]
by telescoping from outside in. All sums over \(q\) here are dyadic through \(N\).

We first check the two tail bounds
\[
  |H_{jq}|\le C(N/q)^{1-a},\qquad
  \sum_{j=1}^n |H_{jq}|\le C N(q/N)^a\log(eN/q).                \tag{QOC9}
\]
The first follows from \(|\Re u_i|\le1\). For the second, take the real step function \(u\) with values \(\Re u_i\) on the intervals of length one centered at the integers \(-2N,\ldots,3N\), zero elsewhere. Evaluate all scalar functions at one fixed bidisk point. Set \(d=2q,\ Z(z)=\int_{\mathbb R}u(t)/(z-t)\,dt\) on the upper half-plane. For \(j-1\le x\le j\),
\[
 \Re Z(x+\mathrm i d)=
          \sum_{\ell=d}^{2N-1}\frac{\Re u_{j-\ell}-\Re u_{j+\ell-1}}{\ell}
              +O(1).
\]
The \(O(d)\) nearest intervals have coefficients bounded by \(1/d\), the paired coefficients for \(\ell\ge d\) have errors \(O(\ell^{-2}+d^2\ell^{-3})\), and the remaining intervals have distance \(\gtrsim N\). This proves the comparison also for \(d=2N\). In particular \(|\Re Z|\le C\log(eN/q)\) there. Since \(|\Im Z|\le\pi\), the positive harmonic function \(\Re e^{\lambda Z}\) dominates \(\cos(\pi\lambda)e^{\lambda\Re Z}\) for \(\lambda=1/2-1/(4\log(eN/q))\). At \(\mathrm i(d+N)\) its value is bounded by an absolute constant by support length. Use the Poisson integral from the line of height \(d\), with density at least \(c/N\) on \([0,n]\), as in R353 (EOC3). This bounds the integral of \(e^{\lambda\Re Z}\) on that segment of the line by \(C N\log(eN/q)\). Replacing \(\lambda\) by \(1/2\) costs an absolute factor by the bound for \(\Re Z\). Multiplication by \(\exp(-a\sum_{\ell=d}^{2N-1}1/\ell)\le C(q/N)^a\) proves (QOC9).

For a fixed shell set \(A_j=H_{jq}D_{jq}\). With \(\Delta_j\) the forward difference,
\[
       |A_j|\le C|H_{jq}|,\qquad
       |\Delta_j A_j|\le C(U/q)|H_{jq}|.
\]
Indeed the sequences of coefficients \(1/\ell\) restricted to the shell or the outer tail, extended by zero, have total variation at most \(C/q\). Thus the exponents change by \(O(U/q)\) and their real parts change by \(O(1/q)\). The real part of \(E_{jq}\) is bounded absolutely. The integral formula for differences of exponentials gives the two assertions without an exponential cost in \(U\).

Let \(d_j=p_{j-1}-p_j\). Every nonzero contribution to \(E_{jq}d_j\) uses one of the identities
\[
 \begin{array}{ll}
 (u_i-a)d_j=\dfrac{u_i-a}{1-p_i}F(W_{i,j-1}-W_{i,j})
                                            & (i\le j-2),\\[4pt]
 (-u_i-a)d_j=\dfrac{-u_i-a}{p_i}F(W_{j,i}-W_{j-1,i})
                                            & (i\ge j+1).
 \end{array}
\]
Terms outside the original list vanish. For either side use \(c_{ji}=\mathbf1_{q\le\ell<2q}/(2\ell)\) on the indicated pairs with \(\ell=j-i\) or \(i-j+1\), zero otherwise. Then \(\sum_i c_{ji}\le C,\ \sum_i|\Delta_j c_{ji}|\le C/q\). For **fixed** \(i\), sum the displayed first differences of lifts against \(A_j c_{ji}\) by parts over \(1\le j\le n\), extending absent lifts by zero. The divided factor depends only on \(i\). Thus summing the costs over \(i\) on both sides gives at most
\[
  C B V\left(|H_{1q}|+|H_{nq}|+\frac Uq\sum_j |H_{jq}|\right)
         \le C B U V (N/q)^{1-a}\log(eN/q).
\]
Here the absolute values are taken pointwise before taking the supremum. Summing in \(q\) gives the last bound in (QOC7) by the geometric series or the number of shells. Use the negative of this lift of \(\sum_j(h_j-1)d_j\) in (QOC7). The same linear calculation acts on scalar errors. This proves the claim.

## 3. Binary splitting and graph consequences

For strict products there is a useful binary alternative. At an interval \([a',c']\) of at least two differences take \(j=\lfloor(a'+c')/2\rfloor\). Retain \(p_{j-1}-p_{j+1}\) as two adjacent differences without weights. Give \(p_{a'}-p_{j-1}\) weight \(h_0(p_j)\), and \(p_{j+1}-p_{c'}\) weight \(h_1(p_j)\). Suppose the analytic scalar functions satisfy
\[
   |h_0|+|h_1|\le R_0,\qquad
   |(1-h_0(p))/p|,\quad |(1-h_1(p))/(1-p)|\le D_0,\qquad
   R_0,D_0\ge1
\]
on the ranges. The left discrepancy lifts by \(W_{j-1,j}-W_{a',j}\) times the first divided factor. The right discrepancy uses \(W_{j,j+1}-W_{j,c'}\) times the second. Empty sides cost zero. Thus all products are strict. Child intervals have at most half the original length. At length one use the single adjacent difference without recursion. The path weights at depth \(l\) sum in modulus to at most \(R_0^l\) pointwise, so there is a representation of the form (QOC7) with
\[
   \sum_j |h_j|\le C\log(en)R_0^{\lceil\log_2 n\rceil},\qquad
   \|W\|_\infty\le C B D_0\log(en)R_0^{\lceil\log_2 n\rceil}.
                                                                  \tag{QOC10}
\]
Here \(h_j\) in the displayed estimate denotes the resulting coefficient of the \(j\)-th difference.

For \(|2p-1|\le1+\epsilon,\ 0<\epsilon\le1\), put \(r=(1+\epsilon)^{-1},\ y=(2p-1)r\). Take
\[
      h_0=\left(\frac{1-y}{1+r}\right)^2,\qquad
      h_1=\left(\frac{1+y}{1+r}\right)^2 .
\]
They take value one at \(p=0,1\), respectively. Their divided factors are bounded by an absolute constant by polynomial factorization. By \(|y|\le1\) one can use \(R_0=4/(1+r)^2\le e^\epsilon\), the last inequality following by differentiation in \(\epsilon\) from zero.

**Applying both estimates.** Recall the hypotheses of R418 §5. There \(f,G_0,D_0\) have bound \(A_0>0\), \(FG_0=f+D_0(x,y,B(x))\), \(D_0(x,y,t(y))=0\), and the summed \(\bar\partial_x\) derivatives of \(G_0,D_0\) are bounded by \(A_0\sigma(x)\). The pointwise cost of \(\sigma\) is one against \(1-|x|\) and its disk Carleson cost is \(M\ge1\). Use the regularity and instance-dependent continuation in the last variable specified in that section. Here \(B(x)\) denotes the Blaschke product. Take \(n=\lceil\max(2,M)\rceil\), using (SCG2) for this integer. The masks (SCG5) have endpoints 1 and 0 and strict lifts (SCG6) with a fixed bound. Every adjacent target \(f(p_{j-1}-p_j)\) has a pair of cost \(C A_0\) in (SCG11) by the derivative correction there. Therefore in a representation as in (QOC7), the total cost is at most
\[
           C A_0\left(\|W\|_\infty+\sup_{x,y}\sum_j|h_j|\right).
\]
Use the same last-variable continuation, dilation and individual correction as in R418 §5 to obtain algebra outputs for \(f\in A\), allowing an additional \(O(A_0)\). This works also for unimodular constant \(t\).

Take \(S=S_0(1+1/\log(en))\) and \(b(p)=(4/\pi)\arctan((2p-1)/S)\). On the disk (SCG5), the arctangent branch at zero gives \(|\Re b|\le1\), with
\[
       a=(4/\pi)\arctan(1/S)\ge a_0-C/\log(en),\qquad
       U,V\le C\log(e\log(en)).
\]
Indeed use the logarithmic formula for arctangent at radius \(S_0/S\), and bounded derivatives on fixed neighborhoods of \(0,1\) in the \(p\)-plane, since the singularities are \((1\pm\mathrm i S)/2\). Away from those neighborhoods divide by the fixed lower bound on the distance to the relevant point. Now \(a\le a_0<1\), so (QOC7) proves (QOC2).

Under \(s\le1\) let \(K_\epsilon\ge1\) be any common finite bound for the columns \(Y_i\) in the truncated mask adjustment in R418 §8 at tolerance \(\epsilon\). To recall the uniformity, [R342 (MCB2)](2026-12-27-r342-sharp-mixed-calculus-with-arbitrary-analytic-coefficients.md) applies with the independent disk variable in both \(F\) and the analytic part of (SCG14), keeping the second coordinate free. The mixed symbol then approximates \(2\chi-1\), and only **after** substitution does the correcting analytic term have the original row as a factor. The singular-space normality hypothesis holds for the moving coordinate automorphisms by the slice identity with every positive slack, as in R418 §8. The quotient estimate from [R339 (UAL1)](2026-12-27-r339-universal-analytic-lifts-of-normal-adjoints.md) applied to sequences of individual masks supplies the common bound. The passage to untruncated masks increases it by at most a fixed constant, using agreement of derivatives on each compact subdisk before passing to a Montel subsequence. This avoids an estimate of the original density on the omitted collar.

For the adjusted \(U_i\) one has \(\|U_i\|\le C(1+K_\epsilon)\), with unchanged \(\bar\partial_x U_i\), and \(|2p_i-1|\le1+\epsilon\). The cost of (SCG6) is at most **linear** in \(1+K_\epsilon\). Indeed the preliminary column \(\chi_j U_i-(1-p_i)U_j\) has this bound, and its derivative costs the same factor times \(|\nabla\chi_i|+|\nabla\chi_j|\) since the new \(p_i\) is bounded holomorphic. The correcting Jones integral is linear in that derivative with uniformly bounded coefficients. In the adjacent pairs of R418 §5 only the term \(-f(U_{j-1}-U_j)\) changes, so their bounds are at most \(C A_0(1+K_\epsilon)\) with the old derivative bounds. Applying (QOC10) thus gives the factor
\[
          C(1+K_\epsilon)\log(eM)\exp(C\epsilon\log M)
\]
in place of \(C_\gamma M^\gamma\). Choose \(\epsilon=c\gamma\) with \(c\) small, using \(\log(eM)\le C\gamma^{-1} M^{\gamma/2}\), to prove (QOC3).

In particular the same replacements hold for (SCG1) with \(M=1/p\) for targets bounded by \(L_B^p\), or \(M=M_B=1+\log(1/\inf L_B)\) for all unit targets, by R418 §6 with fixed multiplicative changes of \(M\). No estimate on the degree of the last-variable polynomial is obtained.

## 4. What the single slice pays for a bounded ratio

For \(D>n\ge0,\ D\le2(n+1),\ 0<\eta\le1\), there are algebra coefficients
\[
          z^n=FG+z^D H,\qquad
        \|H\|_\infty\le s+\eta,\quad \|G\|_\infty\le C\Lambda_\eta .
                                                                  \tag{QOC11}
\]
Here the only use of power transfer with a constant left unspecified is P01 (11) at **fixed** slack one. We specify the dependence in the [power transfer argument of 24 December](2026-12-24-power-transfer.md).

Put \(d=D-n,\ \theta=c_s\eta,\ r=\exp(-\theta/d)\), with \(0<c_s<1/2\) small enough that \(e^\theta(s+\eta/8)\le s+\eta/2\). For \(a=r\xi\), \(|\xi|=1\), take
\[
 c_a=1-FW_a\in(z-a)A,\quad
             \|c_a\|\le s+\eta/8,\qquad \|W_a\|\le 2Q(\eta/16)
\]
continuously in \(a\). Indeed use (QOC1) after a disk automorphism for each starting choice at \(a_0\). For \(a\) close to \(a_0\), divide that column by its scalar pairing with \(F\) at \(z=a\), uniformly close to one. This preserves the slice condition and gives the stated slack. Use a finite partition of unity on the parameter circle. Vanishing on the interior slice gives divisibility in \(A\) by the local analytic difference quotient, continuous also in the parameter on each sufficiently small arc.

On \(|z|=1\) use \(P_a(z)=(1-r^2)z/((z-a)(1-\bar a z))\), the nonnegative Poisson density. As in [Powers and projections (29)](../../outputs/powers-and-projections.tex#L679), take normalized Haar averages in \(\xi\),
\[
 T=\int(z/a)^d P_a(z)c_a\,dm(\xi),\qquad
 V_j=\int (z^{d+j}/a^d-a^j)P_a(z)W_a\,dm(\xi).
\]
Both poles at \(z=a\) cancel in the respective formulas. This gives \(T\in z^{d+1}A,\ V_j\in A^m\), with norms bounded by \(s+\eta/2,\ C Q(\eta/16)\) by the torus test. Since \(\int(z/a)^dP_a(z)\,dm(\xi)=1\) there by the Fourier coefficients of the Poisson kernel, the algebra error
\[
 E_j=z^j(1-T)-FV_j=\int a^jP_a(z)(1-c_a)\,dm(\xi)
                           \quad (|z|=1)
\]
satisfies \(\|E_j\|\le C_s\exp(-\theta j/d)\). Take \(j=\lceil C_s' d\,\eta^{-1}\log(e/\eta)\rceil\) sufficiently large for \((s+1)\|E_j\|\le\eta/2\). By P01 (11) take
\[
          z^n=FX+z^{D+j}Y,\qquad
           \|Y\|\le s+1,\quad \|X\|\le C\log(e/\eta),
\]
using \((D+j)/(n+1)\le C_s\eta^{-1}\log(e/\eta)\). Then
\[
             G=X(1-T)+z^D Y V_j,\qquad H=T/z^d+Y E_j
\]
give (QOC11) by direct multiplication. The norm of the quotient follows from the torus and its analyticity from the vanishing order.

## 5. Independent tolerances in the delay equation

Fix \(0<\eta,\tau\le1\), the first for the output coefficient and the second for intermediate masks. As in [R352 §2](2026-12-27-r352-binary-coefficients-and-the-cost-of-common-domination.md), form the increasing list from \(n\) to \(D\) by doubling, using \(0\to1\) when needed and ending at \(D\) without overshoot. It has \(l\le C L\) intervals. For each positive index \(i\) in the list use (QOC11) at \(i,2i\) with tolerance \(\tau\), writing
\[
     P_i=z^i H_i,\qquad z^i(1-P_i)=F G_i,\qquad
          \|H_i\|\le s+\tau,\quad \|G_i\|\le C\Lambda_\tau.
\]
Use \(P_0=H_0=1,\ G_0=0\) if needed. For \(i\le j\), \(P_j(1-P_i)\) lifts by \(z^{j-i}H_j G_i\), of cost \(C\Lambda_\tau\). For adjacent \(i<j\) use \(z^i=FX+z^jY\) from (QOC11), whence
\[
       P_i(1-P_j)=F H_i[X(1-P_j)+YG_j].
\]
Thus \(P_i-P_j\) lifts at the same order by subtracting the reverse product. All costs are linear in \(\Lambda_\tau\).

Apply the ordered estimates to \(P_n-P_D\) with the list reindexed consecutively. If \(l=1\) use just the adjacent lift. Take a fresh \(P_D'=z^D H_D'\) at tolerance \(\eta\), with its own \(G_D'\). The difference \(P_D-P_D'\) lifts by \(H_D G_D'-H_D'G_D\), of cost \(C(\Lambda_\eta+\Lambda_\tau)\). Thus for a lift \(J\) of \(P_n-P_D'\) the outputs
\[
                 G=G_n+z^nJ,\qquad H=z^n H_D'                   \tag{QOC12}
\]
give the power equation and \(\|H\|\le s+\eta\). No factor depending on \(L\) multiplies \(\Lambda_\eta\).

For \(s=1\) take \(S=1+\tau,\ \alpha=1/S,\ d=(1-\alpha^2)^{1/2},\ b=\alpha/(1+d)\). For \(|p|\le S,\ y=p/S\), use R352 (BCD1)
\[
 h_0(p)=\left(\frac{1-\alpha y}{1-by}\right)^2,\qquad
 h_1(p)=\left(\frac{d}{1-by}\right)^2 .
\]
Here \(R_0=1+d\), by checking the sum of moduli on \(|y|=1\). Take \(D_0=C/\sqrt\tau\) in (QOC10). For \(h_0\), use \(h_0(0)=1\), its uniform norm bound and the disk Schwarz estimate. For \(h_1\), use \(1-by-d=b\alpha(1-p)\) and \(1-b\ge c d\), so
\[
         \left|\frac{1-h_1(p)}{1-p}\right|
                \le b\alpha\,\frac{|1-by|+d}{|1-by|^2}\le C/d .
\]
Since \(d\asymp\sqrt\tau\), (QOC10)–(QOC12) give
\[
 \|G\|\le C\left(\Lambda_\eta+
          \Lambda_\tau\,\tau^{-1/2}\log(eL)
                          \exp(C\sqrt\tau\log L)\right).         \tag{QOC13}
\]
Taking \(\tau=c\gamma^2\) for sufficiently small fixed \(c\) proves (QOC4) by absorbing the logarithm at cost \(C/\gamma\). Taking \(\tau=(\log(eL))^{-2}\) instead gives
\[
       \|G\|\le C\left(\Lambda_\eta+
             [\log(eL)]^2\Lambda_{1/[\log(eL)]^2}\right).        \tag{QOC14}
\]
In particular, on any regular law with \(T_z=M_z^*\) and unit \(x\) with \(\|M_F^*x\|=h\), (QOC12) at \(n=0\) gives
\[
             (1+\eta)\|T_z^D x\|\ge1-h\|G\|.
\]
This follows by applying the adjoint of the equation to \(x\). For variable \(D\), if \(h\to0\) and \(h[\log(eL)]^2\Lambda_{1/[\log(eL)]^2}\to0\), (QOC14) forces \(\|T_z^D x\|\to1\), first fixing \(\eta\) then decreasing it. With the extra polynomial hypothesis of (QOC6) this includes \(\log\log(e^e+D)=o(h^{-1/(2+2\beta)})\).

For fixed \(s>1\), apply (QOC7) with \(S=s+2\tau\) and \(b\) the strip map of R353 §3,
\[
 b(p)=\frac4\pi\arctan\left(\frac{p/S-r}{1-rp/S}\right),\qquad
             r=\frac{1/S}{1+\sqrt{1-S^{-2}}}.
\]
Thus \(a=a(S)=(2/\pi)\arcsin(1/S)\ge a(s)-C_s\tau\). The argument of arctangent has modulus at most \(1-c_s\tau\) on \(|p|\le s+\tau\) by the automorphism formula and \(r\le r(s)<1\). The derivative is uniformly bounded in fixed neighborhoods of \(p=0,1\) since \(s>1\). As in §3 this gives \(U,V\le C_s\log(e/\tau)\). Since \(1-a\ge1-a(s)>0\), (QOC7) and (QOC12) give
\[
       \|G\|\le C_s\left(\Lambda_\eta+
        \Lambda_\tau[\log(e/\tau)]^2 L^{1-a(s)+C_s\tau}\log(eL)\right).
                                                                    \tag{QOC15}
\]
In particular \(\tau=1/\log(eL)\) retains \(L^{1-a(s)}\) up to a fixed factor and the displayed separate costs. All formulas include a constant to account for \(l\le C L\). The estimates may be minimized over \(\tau\) with a fixed factor by choosing within twice the infimum.

## 6. Local rank with no power lower bound on the cost function

We give the changes to [R359 §§2–6](2026-12-27-r359-a-localized-rank-estimate-at-the-reciprocal-power-transfer-exponent.md) in detail. The polynomial degree and **number of short corrections** there must now both be allowed to grow. Simply replacing the fixed exponent by an exponent tending to zero in that proof gives no uniform result.

We prove (QOC5) also for separable Hilbert spaces and the enlarged square
\[
    A'=RR^*+B',\qquad B'\ge0\ \text{bounded},\qquad
           N_i^*B'N_i\le B',\quad N_i=S_i^*,\quad i=1,2 ,
\]
with \(d(h)\) the count for \(A'\). As in [R363 §2](2026-12-27-r363-weighted-singular-counts-and-one-hankel-orbit.md), a statement with infinite count on the right is void. We first work with strict first contraction \(\|S_1\|<1\). Use the dilation estimates (LRC5)–(LRC14) of R359 with its \(A\) replaced by \(A'\). In particular \(P_u=\mathbf1_{[0,u^2]}(A')\), \(D=\phi(A'/u^2)\), \(\phi(v)=\log((v+2)/(v+1))\), \(B=D^4,\ a=\phi(1)^4>0\). Here \(u\) denotes the current short spectral threshold and \(D\) in the rank argument denotes the filter. The shift in R359 is \(N=N_1\). The signed metric formula there applies to \(D^j\) for every finite \(j\). Contractivity in the added form implies \(\widehat b^* A'\widehat b\le \|b\|_\infty^2 A'\) for the adjoint of any scalar bidisk algebra multiplier, as proved in R363 by the matrix calculus on the completion for the \(B'\)-form and the original row commutation.

**A step at a prescribed order.** Let \(0<d(u)\le d(H)<\infty\), \(H\ge2u\), and take any sufficiently large integer \(p\). Use
\[
     K=\lceil e^{p^2}d(H)/d(u)\rceil,\qquad
     \epsilon=u\mathcal B(1+\log(2+2K))+u/H .
\]
At indices \(i=0,1,2,4,\ldots,\ l_i=\max(1,i)\) take the long equation at \(n=i,\ D_{\rm power}=i+k l_i,\ K\le k\le2K\). Its parameter \(L\) is at most \(1+\log(2+2K)\). For \(i>0\) take separate short equations at \(i,2i\) with both coefficients uniformly bounded by fixed constants. Thus \(T_i=N^i\widehat b_i,\ V_i=I-T_i,\ N^i V_i=\widehat J_i R^*\), with \(T_0=I\), for short terminal and column coefficients \(b_i,J_i\). As in (LRC5) use \(C_{ik}=N^{k l_i}P_H\widehat b_{ik}\) for the long terminal coefficient, selecting \(k_i\) there. We claim there are fixed \(u_*,\epsilon_*>0,\ p_*\) such that
\[
   u\le u_*,\quad \epsilon\le\epsilon_*,\quad p\ge p_*
       \quad\Longrightarrow\quad
       d((1+e^{-p/2})u)\ge (1+1/288)d(u).                       \tag{QOC16}
\]

Here are the uniformity checks for the growing order.

1. Put \(r=p,\ J_0=2p\) in (LRC8). For the polynomial \(f\) there, fix the required small tolerance \(\eta'>0\) and choose a fixed integer \(b_0\) with \(b_0\eta'\ge4\). Use
\[
       f(t)=\sum_{k=p}^{b_0p}\binom{b_0p}k t^k(1-t)^{b_0p-k}.
\]
Then \(0\le f\le1\) on \([0,1]\) and \(t(1-f(t))\le\eta'\) for sufficiently large \(p\). For \(t\ge\eta'\) the complementary sum is at most \(2^p(1-t/2)^{b_0p}\) by weighting its terms by \(2^{p-k}\); for \(t<\eta'\) the assertion is immediate. The absolute coefficient sum is at most \(3^{b_0p}\) by expansion, and
\[
           0\le f(t)\le 2^{b_0p}t^p\quad(0\le t\le1).
\]
Thus the degree \(m_1=b_0p\) grows linearly and the factor in front of \(t^p\) grows at most exponentially in \(p\). The former polynomial choice in R359 with \(r=p\) would give a bound of order \((C p t)^p\), unusable here when \(p u\) is large.

2. In the signed metric representation before (LRC5), the degree \(m_0=4p+2+b_0p\) still gives masses and densities \(\exp(O_{b_0}(p\log(2+p)))\), by the bound \((Cj)^j\) for the absolute integral of the \(j\)-th jump density. In the proof of (LRC5) we have \(K\ge2^{J_0}\) for \(p\) large, and an individual slot costs at most \(4\cdot2^{J_0}\) choices of indices and shifts. Hence, with \(\|Y\|_\Sigma^2=\sum_i\|Y_i\|_{\rm HS}^2\), the negligible errors after (LRC5)–(LRC7) are still bounded by
\[
           \sqrt{d(u)}\,\exp(-p^2/2+O_{b_0}(p\log(2+p))).
\]
Indeed \((d(H)/K)^{1/2}\le \sqrt{d(u)}e^{-p^2/2}\). The same estimate with changed fixed constants survives summing the \(2p\) corrections, the polynomial expansion, all words of length \(O(p)\) in uniformly bounded families, and multiplication by any fixed exponential in \(p\). We only apply the large signed-density bounds to errors with this small factor. The principal terms after shifting in (LRC7) use \(D^j\) of norm at most one. For (LRC6), the loss from \(P_H\) is at most \(C u/H\) on input \(D\) by the enlarged form inequality, and the long equation costs \(C u\mathcal B(1+\log(2+2K))\) there. The comparison \(T_i-C_{ik}^0=T_i(I-C_{ik}^0)-C_{ik}^0(I-T_i)\) before the insertion, \(C_{ik}^0=N^{k l_i}\widehat b_{ik}\), uses only the two equations, commutation and the delay \(k l_i\ge i\). The comparison at zero uses \(T_0=I\).

3. For (LRC8) the bound is \(\|g_j\|\le C u(C\sqrt u)^j,\ 0\le j\le2p\), because \(\|R^*P_{\sqrt u}\|\le\sqrt u\). We may keep \(C\sqrt u\le1/2\). In particular the corrected \(U'\) still differs from \(VD\) by \(O(u)\). In the shifted expansion proving (LRC9), the terms with \(I-P_{\sqrt u}\) have multiplier norm at most \(2^{b_0p}u^p\), since \(\|D(I-P_{\sqrt u})\|\le u\). Sum the geometric bound on \(g_j\), and use \(C u(C^2 u)^p\) for \(g_{2p}\). Consequently the principal bound in (LRC9), and then for \(XB^jY\) in (LRC10), is \(C u(C_1u)^p\) with a constant \(C_1\) depending on \(b_0\) and the fixed coefficient norms. It is uniform in all the tested powers \(j\). The shifts reach at most \(2^{2p}l_i\), within (LRC5). All \(X,Y,G=B-X,Z=G-Y\) from R359 §4 have fixed sup bounds since \(0\le f\le1\). In particular their bounds may be fixed before choosing \(b_0\).

4. The first estimate of (LRC10) is unchanged, with principal error at most \(C(\epsilon+\eta'+u)\). Fix \(\eta'\) and the admissible bounds on \(\epsilon,u\) small enough that \(Z=Z_0+Z_1\) with \(\|Z_0\|_{\rm sup}\le a/(2e)\) and \(Z_1\) negligible. In the expansion for \(XW\), \(W_i=\mathbf1_{[a/2,\infty)}(G_i)\), the \(Z_0^p\) term after multiplying by \(G^{-p}W\) costs at most \(C e^{-p}\). The terms with \(X(B-X)^jY\) cost at most \(C u(C_2 u)^p\) in all, including the number of words, the other bounded factors, and \((2/a)^p\) from the spectral inverse. Every word contains a factor \(XB^kY\) with \(k\le p\). Now fix \(u_*\) sufficiently small that \(C_2 u_*\le e^{-1}\). This proves
\[
         [B,W]=[X,W]\ \text{has sup bound } C e^{-p}
                       \text{ up to negligible error}.
\]
Thus one can separate \(P_u\) and \(I-P_{(1+e^{-p/2})u}\) in R359 §6 with gap at least \(c e^{-p/2}\) in \(B\) by the derivative of \(\phi^4\) on \([1,4]\). The projected error in \(W P_u\) is at most \(C e^{-p/2}\) up to negligible error, by the separated integral there.

5. On the normalized families of R359 §5, the estimates (LRC12)–(LRC14) have error bounded by
\[
          C(\sqrt u+\epsilon+e^{-p/2})\sqrt{d(u)} .
\]
Indeed the negligible errors are bounded by \(e^{-3p}\sqrt{d(u)}\) after choosing \(p_*\) large enough. In the first pairing of (LRC12) they may enter before a square root, still within this bound. The other tests of that section use the original short \(V_i\), fixed powers of \(D\) and a fixed separation \(a/2\). The shrinking separation enters only in step 4 above. The estimate on the dyadic pieces \(D_i'=E_i-E_{i^+}\) in R359 §6 costs \(C(\epsilon+e^{-p/2})\sqrt{d(u)}\), by (LRC5)–(LRC6). Thus the trace calculation there with \(P'=P_{(1+e^{-p/2})u}-P_u\) gives
\[
    \left(\frac16-C(u+\epsilon^2+e^{-p})\right)d(u)
                           \le\sqrt{2d(u)\operatorname{rank}P'}.
\]
The finite-rank conditions needed for this calculation follow from \(d(H)<\infty\). In the infinite-dimensional case, the integrated estimates above can be taken on finite initial segments and passed by monotone convergence as in R363 §2. Choosing the left coefficient at least \(1/12\) proves (QOC16).

**Iteration.** Choose \(L_0>4\) large enough that \(2/L_0\le\epsilon_*/2\). Suppose \(d(h)>e^{-T}d(L_0h)\) with the upper rank finite. Set \(H=L_0h\) and
\[
                 p=p_*+\lceil4\log(e+T)\rceil .
\]
At each threshold \(u\in[h,2h]\), recompute \(K\) with \(u\). Then
\[
       1+\log(2+2K)\le C(1+p^2+T)\le C' T .
\]
Here \(T\ge1\), and \(p_*\) is fixed before \(T\). Taking \(h\le c/\mathcal B(C'T)\) with sufficiently small fixed \(c\) ensures both smallness conditions of (QOC16). Iterate up to the first crossing of \(2h\), still below \(H\). At least \((\log2)e^{p/2}\) steps are needed. Each increases the logarithm of rank by at least \(\log(1+1/288)\), contradicting the bound \(T\) on their total after enlarging \(p_*\) once. This proves (QOC5) for strict first contraction. In general replace \(S_1\) by \(r S_1,\ r\uparrow1\), keeping \(B'\). Polynomial approximation and contractivity give norm convergence of the enlarged squares. By the variational principle the limiting count at \(h\) is at most the approximating count at \(h'>h\), and the approximating count at \(L_0 h'\) at most the limiting one at \(L_0 h''\) for \(h''>h'\), eventually. Taking \(h<h'<h''<2h\) gives (QOC5) on doubling \(L_0\) and halving \(c\). This needs no uniform spectral gap.

**Closer relative thresholds.** Under \(s\le1\), given \(0<\alpha\le1\), the comparison (QOC5) holds at \(L_0=1+\alpha\) provided \(M_*\le1+\eta_0(\alpha)\) for some fixed positive \(\eta_0(\alpha)\). Now constants may also depend on \(\alpha\) and the costs of the fixed near-real short masks of [R269 §2](2026-12-27-r269-ranks-in-narrow-singular-value-intervals.md). We detail the interaction with [R365 §§2–4](2026-12-27-r365-rank-growth-in-every-fixed-relative-interval.md).

For strict first contraction and \(H\ge(1+\alpha/2)u\), replace \(D\) by \(d_l(A'/u^2)\), \(d_l(v)=1-(1-\phi(v)^l)^{\lceil\phi(1)^{-l}\rceil}\). Here \(l\) is fixed before \(p\). Use R269 short masks at tolerance \(\eta_0\), of bound \(1+\eta_0\) and within \(\eta_0\) of \([0,1]\) on the bidisk. As in R365 the two adjoint coordinates are contractions for both metrics \(I\) and \(M=I+A'(A'+u^2 I)^{-1}\). Their calculus gives \(\|[M,T_i]\|\le8\eta_0\) by the near-reality estimate in both metrics. This remains valid for the enlarged \(A'\) since \(N_i^* A' N_i\le A'\) is the only form condition needed. Put
\[
        V=N^{k l_i},\quad U=\widehat b_{ik},\quad X=T_iD,\quad Y=UX .
\]
Using \(\|R^*D\|\le3u\) from the scalar filter bound in R365, one has \(\|VY-X\|\le e_0=C u\mathcal B(1+\log(2+2K))\) by the long equation and the delay in \(T_i\), also at \(i=0\). The backward comparison of R365 (NRI3) gives \(\|[M,Y]\|\le C\sqrt{\eta_0+e_0}\). Indeed in either metric \(M'\) use \(\|Yv\|_{M'}\le(1+\eta_0)\|Xv\|_{M'}\) and expand the squared norm of \(Yv-V^\dagger Xv\) for unit \(v\), with the adjoint in that metric. It is \(O(\eta_0+e_0)\). Use both comparisons and \([M,X]=[M,T_i]D\) to obtain the commutator.

Consequently \(C_{ik}=V P_H U T_i\) gives the (LRC6) comparisons with error bounded by
\[
     C_{\eta_0}u+e_0+C\alpha^{-1}\sqrt{\eta_0+e_0}
              +8\left(\frac{\phi((1+\alpha/4)^2)}{\phi(1)}\right)^l .
\]
This is (NRI4), by separating the \(M\) spectra below \((1+\alpha/4)u\) and above \(H\), using the filter on the rest. In (LRC5) the extra factor \(T_i\) has norm at most two. In step 2 above the signed metric degree changes by the fixed factor \(\deg_\phi d_l\), hence the negligible bound retains its form with constants depending on \(l\). In step 3 the bound on \(g_j\) uses \(C_{\eta_0}\) and \(\|D(I-P_{\sqrt u})\|\le C u\), still giving a principal bound \(C_{\eta_0}u(C_{1,\eta_0}u)^p\). In step 4 now \(a=d_l(1)^4\ge1/16\) and the last separation is at least \(c_l e^{-p/2}\) since \((d_l^4)'<0\) on \([1,4]\). In step 5 one can use \(C\sqrt{C_{\eta_0}u}+C_l e^{-p/2}\) in place of \(C(\sqrt u+e^{-p/2})\). The coefficient multiplying the (LRC6) error remains absolute, by the norm bounds on \(D,T_i,C_i\), the fixed lower bound for \(a\) and the fixed separation \(a/2\) in (LRC13).

Thus first fix the small tolerances in steps 1 and 4 and the required fixed smallness of the (LRC6) error. Take \(l\) large, then \(\eta_0\) and the permitted \(e_0\) small, then \(u_*\) small and \(p_*\) large. With \(H=(1+\alpha)h\) iterate to the first crossing of \((1+\alpha/4)h\), so \(H\ge(1+\alpha/2)u\) at every input. The number of steps is at least \(c_\alpha e^{p/2}\) and the contradiction is the same. For a general pair start with \(\alpha/2\) in this strict argument and use \(h<h'<h''\) with \((1+\alpha/2)h''<(1+\alpha)h\) in the limiting comparison. No uniformity as \(\alpha\downarrow0\) is asserted.

## 7. Consequences and limitations

For finite dimension \(d\), use \(T=1+\log d\) in (QOC5). Since the count is integral, \(d(h)=0\) for the indicated \(h\). Thus
\[
              \|(RR^*)^{-1/2}\|
                   \le C\mathcal B(C(1+\log d)).                 \tag{QOC17}
\]
The same profile gives a weighted Schatten comparison. Use \(N_i=S_i^*\) on a separable Hilbert space, a bounded \(H\) mapping into it and \(D_0=HH^*\). For \(1\le p<\infty\),
\[
      \|U\|_{\mathcal S_p}\le C\mathcal B(Cp)\|V\|_{\mathcal S_p},
   \quad
 \begin{array}{c|c|c}
   \text{condition for both }i&U&V\\ \hline
   N_i D_0 N_i^*\le D_0&H&R^*H\\
   S_i D_0 S_i^*\le D_0&(RR^*)^{-1/2}H&H .
 \end{array}                                                    \tag{QOC18}
\]
Indeed use R363 §3 with (QOC5) in place of (WSC4). Writing \(n_U(t)\) for the count of singular values at least \(t\), this gives
\[
    n_U(t)\le n_V(\lambda)+e^{-T}n_U(t/L_1)
           \quad\text{if }t/\lambda\ge C\mathcal B(C T).
\]
For the first line use \(B'=\lambda^2(D_0+t^2 I/(4L_0^2))^{-1}\) and \(h=\sqrt2\lambda/t\) there. For the second line use the changed representation for \(\lambda^2 D_0(\lambda^2 I+D_0)^{-1}\) in R363 §3 with the first comparison at \(t/\sqrt2,2\lambda\). These changes cost only fixed factors in \(L_1\) and in the threshold for \(t/\lambda\). Take \(T=1+p\log L_1\) with \(L_1>1\), and \(\lambda=t/(C\mathcal B(C T))\). Integrate against \(p t^{p-1}dt\) and absorb \(e^{-T}L_1^p<1/2\). As in R363 the left norm is finite whenever the right one is, by individual inversion. The same argument with a supremum gives the weak Schatten estimate.

At \(s=1\) take (QOC13) with \(\eta=1\) for the profile in (QOC17)–(QOC18). In particular, for every \(0<\gamma\le1\) the factors on the right can be taken to be
\[
     C\,\gamma^{-2}\Lambda_{c\gamma^2}\,(1+\log d)^\gamma,\qquad
     C\,\gamma^{-2}\Lambda_{c\gamma^2}\,p^\gamma ,
\]
respectively. Constants outside \(\Lambda\) are uniform in \(\gamma\). This follows because the short coefficients in (QOC5) are fixed separately. Taking (QOC14) yields (QOC6) under the additional rate assumption there. At fixed \(s>1\) one can instead take the profile (QOC15), for example with \(\eta=1,\ \tau=1/\log(eL)\). The profiles used for these conclusions are nondecreasing, or one can minimize the nondecreasing profiles at constant \(\tau\) pointwise and allow a factor of two for attainment. In the variable choice for (QOC15) the factor \(L^{C_s\tau}\) can simply be replaced by \(e^{C_s}\).

**Checks.** For a pair with \(S_1^D=0\), the power equation at \(n=0\) already gives \(\|(RR^*)^{-1/2}\|\le \mathcal B(1+\log(1+D))\) by evaluating the right inverse. The rank calculation removes the nilpotence hypothesis at the cost of replacing \(D\) by a dimension parameter inside the logarithm. For the commutator calculation the degree of the polynomial in step 1 and the largest shift \(2^{2p}l_i\) both vary, while the length \(K\) satisfies \(\log K=O(T)\). An order proportional to \(T\) instead of \(\log(e+T)\) with the same \(K\) prescription would fail this check. In the graph application, replacing \(p_j\) by an adjusted mask does not justify a diagonal lift \(p_j(1-p_j)\), which is why both (QOC7) and (QOC10) avoid it.

No rate for \(Q(\tau)\) or \(K_\epsilon\) has been established here. Even under the polynomial assumption of (QOC6), the bound grows with dimension and allows the least singular value of a growing family of matrices to tend to zero. The first remaining issue for a bounded delayed cost at \(s=1\) is control of the accumulated discrepancies in (QOC10) as the levels increase. A specific next test is to use the special factorization \(W_{ij}=z^{j-i}H_jG_i\) of §5 in the summation by parts of §2, in place of an independent supremum estimate of each term. Neither the non-strict slice bound nor strictness under hypothetical failure follows from these estimates.
