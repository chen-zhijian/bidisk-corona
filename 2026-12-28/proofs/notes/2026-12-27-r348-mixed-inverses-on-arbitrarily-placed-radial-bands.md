# R348. Mixed inverses on arbitrarily placed radial bands

27 December 2026, endpoint. Conditional working proof under \(S_z(m,\delta)\le1\). This gives the lower exponent matching [R347 (ICT4)](2026-12-27-r347-a-mixed-test-on-interior-circles.md) up to every positive power. Only negative powers in the sense of **conjugated monomials in one coordinate** are used. There is no angular assumption and no restriction on the other coordinate. The error can decay as any prescribed power with the same exponent for the cost.

## 1. Statement

Let \(A=A(\mathbb D^2)\), and \(F\in A^{1\times m}\) with \(\delta\le |F|\le1\) on the closed bidisk. Fix \(a>0\) and \(M>0\). For any integer \(k\ge1\) and any
\[
                1\ge t_1\ge t_2\ge\cdots\ge t_k>0
\]
set \(E=\{z\in\overline{\mathbb D}:t_i/2\le1-|z|\le 2t_i\text{ for some }i\}\). There exist positive integers \(n_j\), an integer \(L\le C\log(2k)\) and analytic columns \(U,V_{j\ell}\in A^m\) such that
\[
 \begin{split}
  G(z,w)&=U(z,w)+\sum_{j=1}^k\sum_{\ell=1}^L
                         \bar z^{\ell n_j}V_{j\ell}(z,w),\\
  \sup_{\overline{\mathbb D}^2}\left(|U|+\sum_{j,\ell}|V_{j\ell}|\right)
                 &\le C(2k)^a,\\
  \sup_{E\times\overline{\mathbb D}}|1-FG|&\le (2k)^{-M}.
 \end{split}                                                     \tag{RBI1}
\]
Here \(C\) depends only on \(m,\delta,a,M\). The second line is a pointwise sum under one supremum. In particular for any probability on \(E\times\overline{\mathbb D}\), taking \(M=1\) and allowing an arbitrarily small increase of \(a\),
\[
     \sup_{\|H\|_\infty,\|b\|_\infty\le1}
         \left|\int F H(z,w)\overline{b(z)}\,d\nu\right|
                \ge c_{m,\delta,a}(2k)^{-1/2-a}.                  \tag{RBI2}
\]
Use a disk algebra column and a bidisk algebra analytic matrix with operator norm, of unrestricted finite compatible sizes. Indeed the column of the monomials and \(1\) costs at most \(\sqrt{1+kL}\). The matrix of the coefficients costs at most the second line of (RBI1). Apply (RBI1) at \(a/2\), absorbing the logarithm in the remaining power. Taking \(t_i=1-r_i\) gives this bound for (ICT2). Conversely under hypothetical failure (ICT4) gives an upper bound \(2/\sqrt k\) for the infimum, even with both coordinates available in the tensor test. These statements concern the infimum as the parent varies.

## 2. Delays and the tree

Fix \(\eta>0\) small. Use [R306 (SFR5)](2026-12-27-r306-separated-fourier-rectangles-for-the-singular-tests.md) at fixed parameters. More explicitly, for any fixed integer \(B\ge1\), all \(n\ge1\) admit
\[
 q\in z^{Bn}A,\qquad z^n(1-q)=FJ,\qquad
       |q|+|1-q|\le1+\eta,\qquad \|J\|_\infty\le C_{B,\eta}.      \tag{RBI3}
\]
Also \(q_*\in z^BA,\ 1-q_*=FJ_*\) with the same bounds. Indeed use [P01 (11), (16)](../../output/pdf/moving-fibers-and-the-bidisk-corona-endpoint.tex) with \(D=(1+B)n\), or \(n=0,D=B\) for the starred case. The division by \(z^n\) of the delayed residual is exact and leaves a multiple of \(z^{Bn}\). Apply the polynomial \(h\) in (16) at slack below its allowed disk enlargement, multiplying the original column by \((1-h(v))/(1-v)\) at the untransformed residual \(v\) after division. This has a fixed bound because it is a polynomial and the logarithm in (11) is bounded at these ratios. Write \(P=1+\eta\).

Choose \(0<c<1/4\) later, put \(n_j=\lceil c/t_j\rceil\), and take (RBI3) at these indices, denoting the data by \(q_j,J_j\). Set \(q_0=1\). Use an ordered binary tree on leaves \(1,\ldots,k+1\) obtained by splitting every interval into two halves of sizes differing by at most one. Its height is at most \(h=\lceil\log_2(k+1)\rceil\). At the split just after position \(j\), place \(1-q_j\) on the earlier edge and \(q_j\) on the later one. Each \(j\) occurs at exactly one split, the lowest common ancestor of \(j,j+1\). Let \(g_j\) be the product down to leaf \(j\). We have
\[
                    \sum_j g_j=1,\qquad \sum_j|g_j|\le P^h .
\]
For \(j>1\) delete the factor \(q_{j-1}\) to form \(g_j^-\). For \(j\le k\) delete \(1-q_j\) to form \(g_j^+\). These are polynomial products even at zeros, with no division by the factors. Pointwise
\[
             \sum_{j>1}|g_j^-|+\sum_{j\le k}|g_j^+|
                           \le 2h P^h .                          \tag{RBI4}
\]
For either sum group by the depth \(d\) of the deleted split. Each split occurs at most once in that sum. Its prefix products have total modulus at most \(P^d\) at that depth, and each remaining suffix costs at most \(P^{h-d-1}\). This controls the growth even when many masks are close to zero.

## 3. Two corrections at a leaf

With \(S_L(v)=\sum_{u=0}^{L-1}v^u\), use
\[
 \begin{split}
 U&=J_* S_L(q_*)+
       q_*^L\sum_{j=2}^{k+1}g_j^-
                \frac{q_{j-1}}{z^{n_{j-1}}}J_{j-1} S_L(q_{j-1}),\\
 V_{j\ell}&=(-1)^{\ell+1}\binom L\ell\,
            q_*^L g_j^+ q_{j-1}^L z^{(\ell-1)n_j}J_j .
 \end{split}                                                     \tag{RBI5}
\]
The first quotient belongs to \(A\) and has norm at most \(P\), by the delay and the torus maximum principle. Hence all coefficients are analytic. The identities in (RBI3) imply
\[
 \begin{split}
  1-FU&=q_*^L\sum_{j=1}^{k+1}g_j q_{j-1}^L,\\
  1-FG&=\sum_{j=1}^k g_j
          \big[q_*q_{j-1}(1-|z|^{2n_j})\big]^L
                      +g_{k+1}(q_* q_k)^L .                     \tag{RBI6}
 \end{split}
\]
In the first line \(q_{j-1}(1-q_{j-1}^L)\) is corrected analytically using the factor already on that path. In the second line the inserted sum pairs to \(1-(1-|z|^{2n_j})^L\) times \(q_*^L g_j q_{j-1}^L\), by the binomial theorem and \(FJ_j=z^{n_j}(1-q_j)\). This step retains the conjugated powers.

For \(z\in E\) put \(y=1-|z|\) and choose any witnessing \(i\). If \(y>c\) we have \(|q_*|\le P e^{-Bc}\) by divisibility. If \(y\le c\), for \(j\le i\),
\[
                 1-|z|^{2n_j}\le 2y(c/t_j+1)\le6c .
\]
For \(j>i\), including \(j=k+1\), we have \(n_{j-1}y\ge c/2\), so \(|q_{j-1}|\le P e^{-Bc/2}\). Thus (RBI6) gives
\[
         \sup_{E\times\overline{\mathbb D}}|1-FG|
                 \le P^h [P^2\max(6c,e^{-Bc/2})]^L .              \tag{RBI7}
\]
The coefficient cost on the full bidisk is at most
\[
                C_{B,\eta}\,(1+2h)(1+L)P^{h+2L+1}2^L             \tag{RBI8}
\]
by (RBI4)–(RBI5). The two estimates use no bounds on the ratios of the \(t_i\).

First choose \(1<P\le2\) so \(\log_2 P<a/4\). Then put \(L=\lceil b\log(2k)\rceil\) with \(b>0\) so small that \(b\log(2P^2)<a/4\). The logarithmic factors in (RBI8) are absorbed in the remaining \(a/2\). Since \(h\le2\log_2(2k)\), choose \(c\) small and then \(B\) large to make
\[
             P^2\max(6c,e^{-Bc/2})
                 \le\exp(-(M+2\log_2 P)/b).
\]
These choices precede \(k,F\) and the bands. This proves (RBI1).

## 4. Limits of the estimate

In the correlation bound the analytic coefficients have small pointwise total size, but the column containing their conjugated monomials still costs the square root of the number of entries. Scaling the entries separately by constant weights would require a new estimate on the corresponding larger analytic coefficients. Even an improvement from \(k^{1/2+a}\) to \(\sqrt k\) would be compatible with (ICT4) under failure. A test for further progress is to exploit the exact identities (RBI5) before taking a supremum, or replace these conjugate powers by analytic corrections on the same failure laws. No strictness or unrestricted division follows from the present estimate.
